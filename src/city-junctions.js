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
        // Short links (notably a court lane meeting a second parallel
        // road) have little space between the two turn radii. Share any
        // extra length *after* reserving each intersecting half width.
        let limit=s.d;
        if(next&&next.length>2){
          const reserve=arms=>Math.max(0,...arms.map(t=>t.level<3&&
            Math.abs(t.dx*v-t.dz*u)>.55?t.width*.5:0));
          const court=s.kerbed||list.some(t=>t.kerbed)||next.some(t=>t.kerbed);
          const allowance=court?(reserve(list)-reserve(next))*.5:0;
          limit=Math.min(s.d,Math.max(0,s.d*.491+allowance));
        }
        return {s,d,u,v,a:Math.atan2(v,u),limit};
      }).sort((l,r)=>l.a-r.a);
    if(arms.length<3||arms.every(a=>a.s.level>1&&!a.s.kerbed))continue;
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
      const tight=l.s.kerbed||r.s.kerbed||list.some(s=>s.kerbed);
      if(radius<(tight?.37:1)||Math.min(a,b)<.44||Math.max(a,b)>14)continue;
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
        paved:(major||central)&&!l.s.openVerge&&!r.s.openVerge&&l.s.id!==201776849&&r.s.id!==201776849,
        painted:central&&z>-850&&!(x< -824&&x> -940&&(l.s.id===60228869||r.s.id===60228869)),
        arms:[l.s.id,r.s.id]};
      lay(x,z,x,z,'corners',o,21);
      all.push(o);
    }
  }
  return all;
}

function paintStreetCorners(ctx,corners,quality,bays,inPolygon){
  // The actual kerbs are drawn as separate bevelled solids. Never leave
  // a second painted arc in the middle of a vehicle entrance.
  const flush=o=>bays.length&&o.arc.some(v=>bays.some(b=>inPolygon(v.x,v.z,b.p)));
  for(const o of corners){
    if(o.bend){
      if(flush(o))continue;
      const {arc}=o;
      ctx.beginPath();
      ctx.moveTo(arc[0].x,arc[0].z);
      for(const a of arc)ctx.lineTo(a.x,a.z);
      ctx.lineWidth=.25;ctx.strokeStyle='#4b4945';ctx.stroke();
      if(o.paved&&quality){
        ctx.lineWidth=.131;ctx.strokeStyle=o.painted?'#e1dfd5':'#b0a89a';ctx.stroke();
      }
      continue;
    }
    const {p,u,v,radius,start,end}=o;
    ctx.beginPath();
    ctx.moveTo(p[0],p[1]);ctx.lineTo(p[2],p[3]);
    ctx.arc(u,v,radius,start,end,true);
    ctx.lineTo(p[p.length-2],p[p.length-1]);
    ctx.closePath();
    ctx.fillStyle=o.major?'#696868':'#777473';ctx.fill();
    if(flush(o))continue;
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


// Preserve the coarse triangle diagonal and atlas UVs. Refine only the
// survey patches with short slopes, or the cells under raised crossings.
function refineTerrain(T,world,geometry,cell,count){
  const pos=Array.from(geometry.attributes.position.array),uv=Array.from(geometry.attributes.uv.array);
  const old=geometry.index.array,idx=[],size=world.tileSize,step=world.meshStep;
  for(let j=0;j<count;j++)for(let i=0;i<count;i++){
    const x=cell.x+i*step,z=cell.z+j*step,offset=(j*count+i)*6;
    const grid=world.fineGrid(x,z);
    const hump=cell.humps.some(o=>{
      const dx=x+step*.5-o.x,dz=z+step*.5-o.z,s=o.road;
      const margin=(Math.abs(s.dx)+Math.abs(s.dz))*step*.5+.01;
      return Math.abs(dx*s.dx+dz*s.dz)<o.flat+o.run+margin&&Math.abs(dx*s.dz-dz*s.dx)<s.width*.5+margin;
    });
    if(!grid&&!hump){
      for(let k=0;k<6;k++)idx.push(old[offset+k]);
      continue;
    }
    const start=pos.length/3,N=hump?12:step/grid.pitch;
    for(let b=0;b<=N;b++)for(let a=0;a<=N;a++){
      const X=x+step*a/N,Z=z+step*b/N;
      const height=hump?world.surface(X,Z)+world.trafficRise(X,Z):world.fineVertex(X,Z,grid);
      pos.push(X,height,Z);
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

// A two-arm bend does not create an intersection. Keep the centreline
// for the map and physics. Match the kerb ends on either side of the
// survey vertex, including changes in width at a street-name boundary.
function traceStreetBends(points,lay,contact){
  const all=[];
  for(const [key,list] of points){
    if(list.length!==2||list.some(s=>s.apron||s.openVerge||s.interchange||s.level>=2&&!s.kerbed||s.deck!=null||s.flags&37||
        [160393867,201394133,201972170,201483134].includes(s.id)))continue;
    const [x,z]=key.split(',').map(Number);
    const central=Math.abs(x)<1200&&z<3000,major=list.every(s=>s.level===0);
    if(!major&&!central)continue;
    const [a,b]=list.map((s,i)=>{
      const d=(s.x===x&&s.z===z?1:-1),f=i?d:-d;
      const limit=s.trim?.reduce((len,t)=>Math.min(len,d>0?t[1]:s.d-t[0]),s.d)??s.d;
      return {s,d,u:s.dx*f,v:s.dz*f,h:s.width/2,max:Math.min(limit-.03,s.d*.489)};
    });
    const dot=a.u*b.u+a.v*b.v;
    if(dot<-.28||dot>.99912&&a.h===b.h||Math.abs(a.h-b.h)>2.43)continue;
    const k=Math.sqrt(Math.max(0,(1-dot)/(1+dot)));
    const half=(a.h+b.h)/2;
    const t=Math.min(a.max,b.max,5.84,.913+k*(half+4.525)+Math.abs(a.h-b.h)*2.1);
    if(t<k*half+.175||t<.6||t<Math.abs(a.h-b.h)*1.12)continue;
    const count=Math.max(4,Math.ceil(t*2.48));
    const pieces=[];
    for(const side of [-1,1]){
      const sx=x-t*a.u+side*a.h*a.v,sz=z-t*a.v-side*a.h*a.u;
      const ex=x+t*b.u+side*b.h*b.v,ez=z+t*b.v-side*b.h*b.u;
      const cx=x+side*(a.v+b.v)*half/(1+dot),cz=z-side*(a.u+b.u)*half/(1+dot);
      const arc=[];
      for(let j=0;j<=count;j++){
        const w=j/count,h=1-w,dx=h*a.v+w*b.v,dz=-h*a.u-w*b.u;
        const X=h*h*sx+2*w*h*cx+w*w*ex,Z=h*h*sz+2*w*h*cz+w*w*ez;
        const n=-side/Math.hypot(dx,dz);
        if(contact(X,Z,.141))break;
        arc.push({x:X,z:Z,dx:dx*n,dz:dz*n});
      }
      if(arc.length!==count+1)break;
      pieces.push({x,z,bend:true,major,paved:true,painted:central&&z>-850,arms:[a.s.id,b.s.id],arc});
    }
    if(pieces.length!==2)continue;
    for(const {s,d} of [a,b]){
      const trims=(s.trim??=[[0,s.d],[0,s.d]]);
      for(const cut of trims){
        if(d>0)cut[0]=t;
        else cut[1]=s.d-t;
      }
    }
    for(const o of pieces){
      lay(x,z,x,z,'corners',o,18);
      all.push(o);
    }
  }
  return all;
}
