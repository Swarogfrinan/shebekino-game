'use strict';

// Only a shared, drivable node can open a corner. Crossing lines in the
// projection, doorways, railways and two levels of a bridge stay separate.
// Corner radii are an estimate in metres from the widths of both streets.
function traceStreetCorners(points,at,lay,inPolygon){
  const PI=Math.PI,all=[];
  const ends=(s,x,z)=>s.x===x&&s.z===z?1:-1;
  function trim(arm,sign,t){
    const {s,d}=arm,k=sign*d<0?0:1;
    const cut=(s.trim??=[[0,s.d],[0,s.d]])[k];
    t=Math.min(t,s.d);
    if(d===1)cut[0]=Math.max(cut[0],t);
    else cut[1]=Math.min(cut[1],s.d-t);
  }
  for(const [key,list] of points){
    if(list.length<3||list.some(s=>s.apron))continue;
    const [x,z]=key.split(',').map(Number);
    const arms=list.filter(s=>s.level<=2&&s.deck==null&&!s.interchange&&!(s.flags&5)&&s.id!==160393867)
      .map(s=>{
        const d=ends(s,x,z),u=d*s.dx,v=d*s.dz;
        const far=d===1?s.X+','+s.Z:s.x+','+s.z;
        const next=points.get(far);
        const limit=next&&next.length>2?s.d*.491:s.d;
        return {s,d,u,v,a:Math.atan2(v,u),limit};
      }).sort((l,r)=>l.a-r.a);
    if(arms.length<3||arms.every(a=>a.s.level>1))continue;
    for(let i=0;i<arms.length;i++){
      const l=arms[i],r=arms[(i+1)%arms.length];
      if(l.s.flags&32&&r.s.flags&32)continue;
      const gap=(r.a-l.a+2*PI)%(2*PI);
      if(gap<PI*.216||gap>PI*.826)continue;
      const sin=Math.sin(gap),cos=Math.cos(gap);
      const h=l.s.width*.5,k=r.s.width*.5;
      const left=(k+h*cos)/sin,right=(h+k*cos)/sin;
      const bisect=(1+cos)/sin;
      const level=Math.max(l.s.level,r.s.level);
      const radius=Math.min((l.limit-left)/bisect,(r.limit-right)/bisect,
        level===2?1.72:Math.max(3.05,Math.min(5.62,(h+k)*.652)));
      const a=left+radius*bisect,b=right+radius*bisect;
      if(radius<1||Math.min(a,b)<.44||Math.max(a,b)>14)continue;
      // The centre is the intersection of both lines inset by one radius.
      const u=x+l.u*a-l.v*(h+radius),v=z+l.v*a+l.u*(h+radius);
      const start=l.a-PI*.5,sweep=gap-PI,end=start+sweep;
      const count=Math.max(4,Math.ceil(-radius*sweep/.72));
      const p=[x,z,x+l.u*a,z+l.v*a],arc=[];
      let blocked=false;
      for(let j=0;j<=count;j++){
        const theta=start+sweep*j/count,dx=Math.cos(theta),dz=Math.sin(theta);
        const X=u+radius*dx,Z=v+radius*dz;
        if(at(X,Z).solids.some(o=>inPolygon(X,Z,o.p))){blocked=true;break}
        p.push(X,Z);
        arc.push({x:X,z:Z,dx,dz});
      }
      if(blocked)continue;
      p.push(x+r.u*b,z+r.v*b);
      trim(l,-1,a);
      trim(r,1,b);
      const central=Math.abs(x)<1200&&z<3000;
      const major=Math.min(l.s.level,r.s.level)===0;
      const o={x,z,u,v,radius,start,end,arc,p,major,
        paved:major||central,painted:central&&z>-850,arms:[l.s.id,r.s.id]};
      lay(x,z,x,z,'corners',o,21);
      all.push(o);
    }
  }
  return all;
}

function paintStreetCorners(ctx,corners,quality){
  for(const o of corners){
    const {p,u,v,radius,start,end}=o;
    ctx.beginPath();
    ctx.moveTo(p[0],p[1]);ctx.lineTo(p[2],p[3]);
    ctx.arc(u,v,radius,start,end,true);
    ctx.lineTo(p[p.length-2],p[p.length-1]);
    ctx.closePath();
    ctx.fillStyle=o.major?'#696868':'#777473';ctx.fill();
    ctx.beginPath();ctx.arc(u,v,radius+.106,start,end,true);
    ctx.lineWidth=.25;ctx.strokeStyle='#4b4945';ctx.stroke();
    if(o.paved&&quality){
      ctx.beginPath();ctx.arc(u,v,radius-.094,start,end,true);
      ctx.lineWidth=.203;ctx.strokeStyle=o.painted?'#e1dfd5':'#b0a89a';ctx.stroke();
    }
  }
}

function drawCurvedStreetKerbs(batch,world,cell,quality,terrains){
  const inside=(x,z)=>cell.x<=x&&x<cell.x+world.tileSize&&cell.z<=z&&z<cell.z+world.tileSize;
  for(const o of cell.corners){
    if(!o.paved)continue;
    const edge=(c,t,dy)=>[c.x-c.dx*t,world.surface(c.x,c.z)+dy,c.z-c.dz*t];
    for(let i=1;i<o.arc.length;i++){
      const l=o.arc[i-1],r=o.arc[i],x=(l.x+r.x)/2,z=(l.z+r.z)/2;
      if(!inside(x,z)||terrains.some(t=>world.inPolygon(x,z,t.p)))continue;
      const shade=o.painted?i%3?'#e1dfd5':'#47484a':'#b0a89a';
      const face=(a,b,c,d,light)=>batch.quad(edge(l,a,b),edge(r,a,b),edge(r,c,d),edge(l,c,d),shade,'',light);
      face(-.003,-.035,-.003,.096,.76);
      if(quality>1)face(-.003,.096,.023,.126,.97);
      face(quality>1?.023:-.003,.126,.2,.126,1);
      face(.2,.126,.2,-.032,.76);
    }
  }
}


// Preserve the coarse triangle diagonal and the atlas UVs. Only subdivide
// four-metre cells immediately around a speed table. Refining a whole city
// block at the same pitch would also change the surrounding car heights.
function refineSpeedTables(T,world,geometry,cell,count){
  const pos=Array.from(geometry.attributes.position.array),uv=Array.from(geometry.attributes.uv.array);
  const old=geometry.index.array,idx=[],size=world.tileSize,step=world.meshStep,N=12;
  for(let j=0;j<count;j++)for(let i=0;i<count;i++){
    const x=cell.x+i*step,z=cell.z+j*step,offset=(j*count+i)*6;
    if(!cell.humps.some(o=>{
      const dx=x+step*.5-o.x,dz=z+step*.5-o.z,s=o.road;
      const margin=(Math.abs(s.dx)+Math.abs(s.dz))*step*.5+.01;
      return Math.abs(dx*s.dx+dz*s.dz)<o.flat+o.run+margin&&Math.abs(dx*s.dz-dz*s.dx)<s.width*.5+margin;
    })){
      for(let k=0;k<6;k++)idx.push(old[offset+k]);
      continue;
    }
    const start=pos.length/3;
    for(let b=0;b<=N;b++)for(let a=0;a<=N;a++){
      const X=x+step*a/N,Z=z+step*b/N;
      pos.push(X,world.surface(X,Z)+world.trafficRise(X,Z),Z);
      uv.push((X-cell.x)/size,1-(Z-cell.z)/size);
      if(a<N&&b<N){
        const l=start+b*(N+1)+a,f=l+N+1;
        idx.push(l,f,l+1,f,f+1,l+1);
      }
    }
  }
  geometry.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  geometry.deleteAttribute('normal');
  geometry.setIndex(idx);
}
