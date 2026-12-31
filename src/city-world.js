'use strict';

// Ground coordinates are metres. Positive X is east, positive Z south.
// Keep shared junctions and the full bend geometry for walking, riding and the map.
function createStreetWorld(survey, detail) {
  const {roads, houses, areas, marks, elevation: dem, names, limits}=survey;
  const tileSize=96, index=new Map(), segments=[], addresses=[], byName=new Map();
  const towns=new Map(), points=new Map(), size=tileSize;
  const clamp=(v,l,h)=>Math.max(l,Math.min(v,h));
  const mix=(a,b,t)=>a+(b-a)*t;
  function sample(x,z) {
    const u=clamp((x-dem.x)/dem.step,0,dem.width-1.00001);
    const v=clamp((z-dem.z)/dem.step,0,dem.height-1.00001);
    const i=Math.floor(u),j=Math.floor(v),k=i+j*dem.width,l=k+dem.width,h=dem.samples;
    return mix(mix(h[k],h[k+1],u-i),mix(h[l],h[l+1],u-i),v-j)*.1;
  }
  // A 32 m elevation sample can straddle the foot and top of an embankment.
  // Local profiles keep forecourts and stair landings level. The same
  // surface drives the building foundation, the ground mesh and the player's feet.
  const grades=(detail.grades||[]).map(o=>({
    ...o,c:Math.cos(o.a),s:Math.sin(o.a),base:sample(...o.anchor)+(o.offset||0),
    first:o.profile[0][0],last:o.profile[o.profile.length-1][0],
    range:o.half+Math.max(Math.abs(o.profile[0][0]),Math.abs(o.profile[o.profile.length-1][0]))+o.fade
  }));
  function interpolate(profile,v){
    for(let i=1;i<profile.length;i++){
      const [d,h]=profile[i];
      if(v>d)continue;
      const [b,t]=profile[i-1];
      return mix(t,h,clamp((v-b)/(d-b),0,1));
    }
    return profile[profile.length-1][1];
  }
  // The forest ponds sit on slopes on the coarser DEM.
  // Flatten all four support vertices of each shoreline cell, then bring
  // the terrain back to the hillside over a broad dry strip.
  const ponds=areas.filter(a=>a[2]?.seat).map(a=>a[2].seat);
  function pondGrade(x,z,h){
    for(const [cx,cz,c,s,w,l,level,apron] of ponds){
      const X=x-cx,Z=z-cz;
      if(Math.abs(X)>w+l+apron||Math.abs(Z)>w+l+apron)continue;
      const side=Math.max(0,Math.abs(X*c+Z*s)-w);
      const end=Math.max(0,Math.abs(Z*c-X*s)-l);
      const d=Math.hypot(side,end)-5.68;
      if(d<0)return level;
      if(d>=apron)continue;
      const k=d/apron,r=Math.min(d/5.45,1);
      const bank=level+.297*r*r*(3-2*r);
      h=mix(bank,h,k*k*(3-2*k));
    }
    return h;
  }
  let earthworks=null;
  function ground(x,z){
    let h=sample(x,z);
    if(x>-527&&x< -56&&z>1260&&z<2446){
      const rail=nearest(x,z,at(x,z).roads,s=>s.id===1004345725);
      if(rail&&rail.dist<8.5)h=railwayGrade(rail,h,sample);
    }
    if(x< -3620&&x> -4120&&z>3159&&z<3604)
      h=pineCrossingGrade(x,z,h,at(x,z),nearest);
    if(x< -3660&&x> -5660&&z>3030&&z<4610)h=pineLaneGrade(x,z,h);
    if(x< -3730&&x> -5610&&z>3844&&z<4620)h=pineSouthGrade(x,z,h);
    if(x> -3742&&x< -3058&&z>2913&&z<3335)
      h=shishkinaGrade(x,z,h,sample,at(x,z),nearest);
    if(x> -3746&&x< -2240&&z>2895&&z<3720)
      h=pineTrailGrade(x,z,h,sample,at(x,z),nearest);
    if(x> -2680&&x< -2240&&z>3392&&z<3770)
      h=pineForkGrade(x,z,h,at(x,z),nearest,sample,interpolate);
    if(x> -2560&&x< -2200&&z>3596&&z<3954)
      h=agrosnabGrade(x,z,h,at(x,z),nearest,interpolate);
    if(x> -2330&&x< -1990&&z>3610&&z<4032)
      h=overpassGrade(x,z,h,at(x,z),nearest,interpolate,earthworks);
    if(x> -2220&&x< -1700&&z>3512&&z<3820)
      h=pineBayGrade(x,z,h,at(x,z),nearest,interpolate);
    if(x> -1900&&x< -1176&&z>3024&&z<3708)
      h=dokGrade(x,z,h,interpolate);
    if(x< -5130&&x> -5690&&z>3890&&z<4340)h=twoRiversGrade(x,z,h);
    if(x< -5040&&x> -5740&&z>3150&&z<3640||x< -2573&&x> -2659&&z>3484&&z<3568)
      h=pondGrade(x,z,h);
    for(const g of grades){
      const X=x-g.x,Z=z-g.z;
      if(Math.abs(X)>g.range||Math.abs(Z)>g.range)continue;
      const u=Math.abs(g.c*X-g.s*Z),v=g.s*X+g.c*Z;
      const e=Math.hypot(Math.max(0,u-g.half),Math.max(0,g.first-v,v-g.last))/g.fade;
      if(e>=1)continue;
      h=mix(g.base+interpolate(g.profile,v),h,e*e*(3-2*e));
    }
    return h;
  }
  function tile(i,j){
    const id=i*8192+j;
    if(!index.has(id))index.set(id,{i,j,id,x:i*size,z:j*size,roads:[],houses:[],areas:[],props:[],marks:[],paint:[],solids:[],fronts:[],corners:[],humps:[]});
    return index.get(id);
  }
  const at=(x,z)=>tile(Math.floor(x/size),Math.floor(z/size));
  function put(a,b,c,d,slot,obj,margin) {
    const x0=Math.floor((a-margin)/size),x1=Math.floor((c+margin)/size);
    const z0=Math.floor((b-margin)/size),z1=Math.floor((d+margin)/size);
    for(let i=x0;i<=x1;i++)for(let j=z0;j<=z1;j++)tile(i,j)[slot].push(obj);
  }
  function bounds(p){
    let u=Infinity,v=u,w=-u,y=-v;
    for(let i=0;i<p.length;i+=2){
      u=Math.min(u,p[i]);v=Math.min(v,p[i+1]);w=Math.max(w,p[i]);y=Math.max(y,p[i+1]);
    }
    return [u,v,w,y];
  }
  function inPolygon(x,z,p){
    let inside=false;
    for(let i=0,j=p.length-2;i<p.length;j=i,i+=2){
      if((p[i+1]>z)!==(p[j+1]>z)&&x<(p[j]-p[i])*(z-p[i+1])/(p[j+1]-p[i+1])+p[i])inside=!inside;
    }
    return inside;
  }
  // Concave blocks often have their bounding-box centre in a courtyard.
  // Choose an interior map label. Refine the cell with greatest clearance
  // only for the few labels which actually need relocating.
  function interiorLabel(h){
    const {x,z}=h;
    let {p}=h;
    if(h.passage){
      // A perimeter bounding box can centre the number in the schoolyard.
      // Choose the largest ground-level wing and find an interior point.
      const area=t=>Math.abs(t.reduce((sum,v,i)=>i%2?sum:
        sum+v*t[(i+3)%t.length]-t[i+1]*t[(i+2)%t.length],0));
      p=h.passage.walls.reduce((a,b)=>area(a)>area(b)?a:b);
    }
    if(inPolygon(x,z,p))return {x,z};
    let [a,b,c,d]=bounds(p),u=x,v=z,radius=0;
    for(let pass=0;pass<4;pass++){
      const dx=(c-a)/16,dz=(d-b)/16;
      for(let j=0;j<16;j++)for(let k=0;k<16;k++){
        const X=a+dx*(j+.5),Z=b+dz*(k+.5);
        if(!inPolygon(X,Z,p))continue;
        let clearance=Infinity;
        for(let l=0,r=p.length-2;l<p.length;r=l,l+=2){
          const ex=p[l]-p[r],ez=p[l+1]-p[r+1],qx=X-p[r],qz=Z-p[r+1];
          const t=clamp((ex*qx+ez*qz)/(ex*ex+ez*ez||1),0,1);
          clearance=Math.min(clearance,(qx-ex*t)**2+(qz-ez*t)**2);
        }
        if(clearance>radius){radius=clearance;u=X;v=Z}
      }
      a=u-dx;b=v-dz;c=u+dx;d=v+dz;
    }
    return {x:u,z:v};
  }
  function solid(p,kind){
    const [x0,z0,x1,z1]=bounds(p),obj={p,x0,z0,x1,z1,kind};
    put(x0,z0,x1,z1,'solids',obj,3);
    return obj;
  }
  function addArea([kind,p,finish]){
    const b=bounds(p);
    put(...b,'areas',{kind,p,finish},6);
    if(kind==='water')solid(p,kind);
  }
  areas.forEach(addArea);
  detail.patches.forEach(addArea);
  for(const [id,key,level,width,flags,p] of roads){
    let atStart=0;
    for(let i=0;i<p.length-2;i+=2){
      const x=p[i],z=p[i+1],X=p[i+2],Z=p[i+3],dx=X-x,dz=Z-z,d=Math.hypot(dx,dz);
      if(!d)continue;
      const s={id,key,name:names[key],level,width,flags,x,z,X,Z,dx:dx/d,dz:dz/d,d,atStart};
      // The kerb turns off Lenina and stops at the mouth, well before
      // the first gate. The descent and forest bend have grass shoulders.
      if(id===60228853&&atStart>14||id===457326478||id===867289121||id===867289120||
        id===992753206||id===270221503||id===537907199||id===537907200||
        id===325356394||id===1004345731||id===146623628||id===1004345734||
        id===866328549||id===866328551||id===446901350||id===231217073||id===311490650||id===301248745||id===301248709||
        id===230625198||id===230625199||id===255254162||id===255254169||
        id===867516432||id===866328553||id===600561269||
        id===255265943||id===492286207||id===-166||
        id===136993565||id===44948983||id===44948984||id===1004292898||
        id===1004292899||id===1004292900||id===223729668&&atStart>196||id===270221543||id===270221547||
        id===201972147&&atStart<85||id===1004345764||
        id===1004345752||id===1004345753||id===1004345754||id===1004345755||id===1004345756||
        id===1004345735||id===1004345736)s.openVerge=true;
      // Only the asphalt narrows beyond the branch to the river.
      // Keep the entire length under one road ID for distance along it.
      if(id===255254162&&atStart>619)s.width=3.21;
      if(id===-166&&atStart>55)s.width=2.37;
      // The short passage on the railway side of the concrete island.
      if(id===325356744&&atStart>2840&&atStart<2925)s.width=4.748;
      // Paved court lanes which have a full-height kerb along the verge.
      // Keep level 2 for driving, directions and lane clearance calculations.
      if(level===2&&(id===1549030973||id===201483118||id===201483110||
          id===201483111||id===154319942||id===201483114))s.kerbed=true;
      // The crossing in the south is bordered by ballast and grass, with
      // slip lanes and embankments right up to the edge of the carriageway.
      const k=clamp((-2204-x)*s.dx+(3824-z)*s.dz,0,s.d);
      s.interchange=(x+k*s.dx+2204)**2+(z+k*s.dz-3824)**2<154**2;
      // Several directed centrelines can share the same asphalt apron.
      if(detail.museum?.covers(s))s.apron=true;
      if(s.id===154319938&&s.apron)s.width=7.3;
      segments.push(s);
      put(Math.min(x,X),Math.min(z,Z),Math.max(x,X),Math.max(z,Z),'roads',s,22);
      if(level<=3){
        if(key){
          if(!byName.has(s.name))byName.set(s.name,[]);
          byName.get(s.name).push(s);
        }
        for(const tag of [x+','+z,X+','+Z]){
          if(!points.has(tag))points.set(tag,[]);
          points.get(tag).push(s);
        }
      }
      atStart+=d;
    }
  }
  function nearest(x,z,list=at(x,z).roads,filter=s=>s.level<=3) {
    let best=null,dist=Infinity;
    for(const s of list){
      if(!filter(s))continue;
      const t=clamp((x-s.x)*s.dx+(z-s.z)*s.dz,0,s.d);
      const qx=s.x+t*s.dx,qz=s.z+t*s.dz,d=(x-qx)**2+(z-qz)**2;
      if(d<dist){dist=d;best={s,x:qx,z:qz,t,dist:Math.sqrt(d)}}
    }
    return best;
  }
  // The regional road rises over three separate corridors. Mark its two
  // approaches along the surveyed bends. A road crossing the span in plan
  // has no shared junction and remains on the lower level.
  const span=segments.find(s=>s.id===44948981);
  if(span){
    const chain=tag=>points.get(tag).filter(s=>s.level===0&&s.width===span.width);
    const south=chain(span.X+','+span.Z).find(s=>s!==span);
    const ramp=chain(span.x+','+span.z).find(s=>s!==span);
    const north=ramp&&chain(ramp.x+','+ramp.z).find(s=>s!==ramp);
    if(north&&south){
      span.deck=0;ramp.deck=-ramp.d;north.deck=-ramp.d-north.d;south.deck=span.d;
      const before=-north.deck,after=south.d;
      const elevation=Math.max(ground(span.x,span.z),ground(span.X,span.Z))+6.7;
      overpassStructure(span,solid);
      const smooth=t=>t*t*(3-2*t);
      const n=ground(north.x,north.z),s=ground(south.X,south.Z);
      span.profile=t=>t<0?mix(n,elevation,smooth(clamp(1+t/before,0,1))):
        t>span.d?mix(elevation,s,smooth(clamp((t-span.d)/after,0,1))):elevation;
      span.before=before;span.after=after;
      earthworks=span;
    }
  }
  function deckAt(x,z){
    if(!span?.profile||Math.abs(x-span.x)>166||Math.abs(z-span.z)>258)return null;
    const q=nearest(x,z,at(x,z).roads,s=>s.deck!=null);
    if(!q||q.dist>6.15)return null;
    const {s}=q,t=s.deck+q.t,lat=(x-s.x)*s.dz-(z-s.z)*s.dx;
    const end=t<=-span.before+.001||t>=span.d+span.after-.001;
    if(end&&q.dist>Math.abs(lat)+.008)return null;
    const y=span.profile(t),entry=t<-span.before+6||t>span.d+span.after-6;
    return {s,t,lat,y,entry};
  }
  // The clinic has two flights and an intermediate paved terrace. A
  // smooth eye path follows the same landings as the visible step geometry.
  const terraces=detail.props.filter(o=>o.kind==='clinicTerrace');
  const steps=(detail.stairs||[]).map(o=>({...o,c:Math.cos(o.a),s:Math.sin(o.a),
    base:ground(...o.anchor)+(o.offset||0)}));
  function travelHeight(p,x=p.x,z=p.z){
    const q=p.deck&&deckAt(x,z);
    if(q)return q.y;
    const floor=(fineGrid(x,z)?surface(x,z):ground(x,z))+trafficRise(x,z);
    for(const o of steps){
      const X=x-o.x,Z=z-o.z,u=X*o.c-Z*o.s,v=X*o.s+Z*o.c;
      if(Math.abs(u)>o.half||v<o.profile[0][0]||v>o.profile[o.profile.length-1][0])continue;
      return Math.max(floor,o.base+interpolate(o.profile,v));
    }
    for(const o of terraces){
      const X=x-o.x,Z=z-o.z;
      if(X*X+Z*Z>45*45)continue;
      const s=Math.sin(o.a),c=Math.cos(o.a),u=Math.abs(X*c-Z*s),d=-X*s-Z*c;
      if(u>o.half||d<0||d>18.8)continue;
      const y=ground(o.x,o.z);
      const first=1.84*clamp(d/4.83,0,1),second=.92*clamp((d-10.6)/2.76,0,1);
      return Math.max(floor,y+first+second);
    }
    return floor;
  }
  function bridgeContact(x,z,r,upper){
    const q=deckAt(x,z);
    if(!q||q.entry)return null;
    const {lat,s,t}=q;
    if(upper){
      if(Math.abs(lat)+r<(s===span?4:5.07))return null;
      const dir=-Math.sign(lat);
      return {nx:s.dz*dir,nz:-s.dx*dir,kind:'rail'};
    }
    if(t>r&&t<span.d-r)return null;
    if(t>=-r&&t<=span.d+r){
      const dir=t<span.d/2?1:-1;
      return {nx:s.dx*dir,nz:s.dz*dir,kind:'abutment'};
    }
    const dir=Math.sign(lat);
    return {nx:s.dz*dir,nz:-s.dx*dir,kind:'slope'};
  }
  for(const [id,key,number,levels,type,footprint,gate] of houses){
    const model=detail.buildings?.get(id),p=model?.outline||footprint;
    const passage=gate?survey.passages[gate]:null;
    if(model?.walls){
      for(const wall of model.walls)solid(wall,'house');
    }else if(passage){
      for(const wing of passage.walls)solid(wing,'house');
    }else if(!model?.openSides)solid(p,'house');
    const [x0,z0,x1,z1]=bounds(p),x=(x0+x1)/2,z=(z0+z1)/2;
    const seed=Math.abs(Math.round(x*397+z*787));
    // The atlas and the facade use the same floor count on surveyed blocks.
    const h={id,key,number,levels:model?.floors||levels,type,p,x,z,seed,passage,style:survey.styles?.[id]};
    at(x,z).houses.push(h);
    if(id)towns.set(id,h);
    if(number)h.label=interiorLabel(h);
    if(key&&number){
      addresses.push(h);
      const street=byName.get(names[key]);
      if(!street)continue;
      let best=Infinity;
      for(let i=0,j=p.length-2;i<p.length;j=i,i+=2){
        const dx=p[i]-p[j],dz=p[i+1]-p[j+1],len=Math.hypot(dx,dz);
        if(len<.32)continue;
        const u=(p[i]+p[j])*.5,v=(p[i+1]+p[j+1])*.5;
        const loc=nearest(u,v,street);
        if(!loc)continue;
        const along=Math.abs((dx*loc.s.dx+dz*loc.s.dz)/len);
        const score=loc.dist+5.4*(1-along)-Math.min(len*.086,3.8);
        if(score<best){
          best=score;
          h.front={u,v,loc};
        }
        if(along<.49||loc.dist>83)continue;
        const item={key,number,x:p[j],z:p[j+1],dx:dx/len,dz:dz/len,len,
          maxGap:Math.min(66,Math.max(14.5,loc.dist+loc.s.width*.5+4.8))};
        put(Math.min(p[i],p[j]),Math.min(p[i+1],p[j+1]),
          Math.max(p[i],p[j]),Math.max(p[i+1],p[j+1]),'fronts',item,item.maxGap);
      }
    }
  }
  const levelCrossings=[];
  for(const [kind,x,z,name] of marks){
    if(kind==='foot_rail'||kind==='rail_crossing'){
      // Use the two actual bearings. For oblique crossings the rubber panels
      // run parallel to the rails and their ends follow the road shoulders.
      const list=at(x,z).roads,foot=kind==='foot_rail';
      const track=nearest(x,z,list,s=>s.level===6);
      const path=nearest(x,z,list,s=>foot?s.level===4||s.level===5:s.level<4);
      if(!track||!path||track.dist>.25||path.dist>.25)continue;
      const b=track.s,r=path.s,sin=b.dx*r.dz-b.dz*r.dx,cos=b.dx*r.dx+b.dz*r.dz;
      // One marked foot crossing is the end of a bridge nearly parallel
      // to the track. Projecting that path would cover the railway.
      if(path.s.flags&1||track.s.flags&1||Math.abs(sin)<.16)continue;
      const half=(r.width*.5+.197)/Math.abs(sin);
      const crossing={kind,x,z,track:b,road:r,half,skew:cos/sin,angle:Math.atan2(b.dz,b.dx),foot};
      levelCrossings.push(crossing);
      put(x,z,x,z,'paint',crossing,half+Math.abs(crossing.skew)*1.84+3);
      continue;
    }
    let road=nearest(x,z,at(x,z).roads,s=>s.level<3);
    if(!road)continue;
    // At a split/merge the crossing spans the unsplit street. Choosing
    // either one-way segment puts both signs inside the carriageway.
    if(kind==='crossing'&&road.s.apron&&road.s.flags&2){
      const merge=nearest(x,z,at(x,z).roads,s=>s.level===0&&!(s.flags&2));
      if(merge&&merge.dist<.06)road=merge;
    }
    const mark={kind,x,z,name,road};
    at(x,z).marks.push(mark);
    // Geometry belongs to one tile. Road paint must continue into the next tile.
    if(kind==='crossing'){
      // Where a lay-by continues underneath the zebra, the far kerb
      // is the edge for both the last stripe and the sign. Use the same
      // cross section in the two renderers, including at a tile seam.
      const {x:X,z:Z,s}=road;
      const edge=side=>{
        const half=s.width/2;
        if(s.id===201483134&&s.atStart>80)return half;
        for(let i=1;i<=55;i++){
          const d=side*(half+i*.1),u=X+d*s.dz,v=Z-d*s.dx;
          if(!at(u,v).areas.some(a=>a.kind==='parking'&&inPolygon(u,v,a.p)))
            return half+(i-1)*.1;
        }
        // A parking lot with an unbounded forecourt is not a lay-by.
        return half;
      };
      mark.left=edge(-1);mark.right=edge(1);
      mark.posts=[-1,1].map(side=>{
        // On the approach through Titov Bor, blue signs are clamped to
        // lighting columns. One of these is well before the gate itself.
        if(side<0&&s.id===325356394){
          const pole=detail.props.find(o=>o.zebra&&Math.hypot(X-o.x,Z-o.z)<22);
          if(pole)return {x:pole.x-s.dx*.137,z:pole.z-s.dz*.137,
            a:Math.atan2(-s.dx,-s.dz),attached:true};
        }
        // A flared exit can be wider at the sign than at the stripes.
        // The southern crossing on Michurina is just downstream of
        // the side road. The west post is before the turn on the verge.
        const nursery=s.id===60228845&&Z>1700;
        const shift=nursery&&side<0?-12.47:side*2.52;
        const position=d=>[X+side*s.dz*d+s.dx*shift,Z-side*s.dx*d+s.dz*shift];
        const apron=detail.museum,kerb=side<0?mark.left:mark.right;
        let d=kerb;
        if(apron&&Math.hypot(X-apron.island[0],Z-apron.island[1])<80){
          while(d<kerb+6&&inPolygon(...position(d),apron.outline))d+=.05;
        }
        // The rough shoulder runs behind the marking at the forest stop.
        const shoulder=s.id===1004345736?(side<0?6.916:3.34):.86;
        const [x,z]=position(d+(nursery&&side>0?1.87:shoulder));
        return {x,z,a:Math.atan2(s.dx*side,s.dz*side)};
      });
      put(X,Z,X,Z,'paint',mark,16);
    }
    if(kind==='hump'&&road.dist<1&&road.s.deck==null){
      const o={x:road.x,z:road.z,road:road.s,flat:name==='table'?1.93:0,
        run:name==='table'?1.22:1.75,rise:name==='table'?.09:.068};
      put(o.x,o.z,o.x,o.z,'humps',o,12);
    }
  }
  function prop(o){
    at(o.x,o.z).props.push(o);
    if(o.fenceWidth){
      const {x,z,a,step,fenceWidth}=o,dx=Math.sin(a),dz=Math.cos(a),p=[];
      for(const [u,v] of [[-1,-1],[-1,1],[1,1],[1,-1]])
        p.push(x+dz*u*step/2+dx*v*fenceWidth/2,z-dx*u*step/2+dz*v*fenceWidth/2);
      const rail=solid(p,'rail');
      if(o.underpass)rail.underpass=true;
      if(o.address){
        // The number painted on a gate can be closer to a neighbouring
        // cottage than to its own facade. Count it as a street frontage.
        const h=addresses.find(h=>h.id===o.address);
        if(h)put(x,z,x,z,'fronts',{key:h.key,number:h.number,
          x:x-dz*step/2,z:z+dx*step/2,dx:dz,dz:-dx,len:step,maxGap:10.4},14);
      }
    }
    if(o.kind==='car'){
      const {x,z,a,w=1.74,l=4.36}=o,dx=Math.sin(a),dz=Math.cos(a),p=[];
      for(const [u,v] of [[-1,-1],[-1,1],[1,1],[1,-1]]){
        p.push(x+dz*u*w/2+dx*v*l/2,z-dx*u*w/2+dz*v*l/2);
      }
      solid(p,'car');
    }
  }
  detail.props.forEach(prop);
  const corners=traceStreetCorners(points,at,put,inPolygon);
  const bends=traceStreetBends(points,put,contact);
  // Narrow circles follow the individual wheels, cylinders and sidecar, so
  // a clear strip through a junction stays usable even at an oblique angle.
  const bikeHull=[[0,1.05,.26],[0,.49,.42],[0,-.12,.41],[0,-.74,.33],[0,-1.05,.22],
                  [.79,.66,.36],[.8,.12,.43],[.84,-.56,.46],[.84,-.94,.26]];
  function contact(x,z,r,upper=false){
    if(span?.profile&&Math.abs(x-span.x)<166&&Math.abs(z-span.z)<258){
      const c=bridgeContact(x,z,r,upper);
      if(c)return c;
    }
    const cell=at(x,z);
    for(const o of cell.solids){
      if(upper&&(o.kind==='pier'||o.underpass))continue;
      if(x+r<o.x0||x-r>o.x1||z+r<o.z0||z-r>o.z1)continue;
      if(o.kind==='water'){
        // At a junction the nearest centreline may be a narrow footbridge.
        // Test the union of the road surfaces, including their end caps.
        if(cell.roads.some(s=>{
          if(s.level===6)return false;
          const t=clamp((x-s.x)*s.dx+(z-s.z)*s.dz,0,s.d);
          return (x-s.x-s.dx*t)**2+(z-s.z-s.dz*t)**2<(s.width*.5)**2;
        }))continue;
      }
      const p=o.p;
      for(let i=0,j=p.length-2;i<p.length;j=i,i+=2){
        const dx=p[i]-p[j],dz=p[i+1]-p[j+1],rx=x-p[j],rz=z-p[j+1];
        const f=clamp((rx*dx+rz*dz)/(dx*dx+dz*dz||1),0,1);
        const u=rx-dx*f,v=rz-dz*f,dd=u*u+v*v;
        if(dd<r*r){
          const d=Math.sqrt(dd)||1;
          return {nx:u/d,nz:v/d,kind:o.kind};
        }
      }
      if(inPolygon(x,z,p))return {nx:0,nz:0,kind:o.kind};
    }
    // The generated roads extend 90 m past the boundary. Keep their endpoints
    // and one full vehicle length open, even when approaching in reverse.
    if(x<limits[0]-100||x>limits[2]+100||z<limits[1]-100||z>limits[3]+100)return {nx:0,nz:0,kind:'edge'};
    return null;
  }
  function hit(x,z,a,ride,margin=0,upper=false){
    if(!ride)return contact(x,z,.24+margin,upper);
    const u=Math.sin(a),v=Math.cos(a);
    for(const [w,l,r] of bikeHull){
      const c=contact(x-v*w+u*l,z+u*w+v*l,r+margin,upper);
      if(c)return c;
    }
    return null;
  }
  // A motorcycle's reference point lies between its wheels. A sidecar is on
  // its right. At tight entrances, allow both wheels to use the available
  // carriageway instead of insisting that the bike stay on the centre line.
  // A service way may run across a wider paved court. Parked cars can
  // straddle its mapped axis. Pick one continuous clear line on the actual
  // apron rather than snapping sideways between the bumpers every metre.
  function courtLane(s){
    const x=(s.x+s.X)/2,z=(s.z+s.Z)/2,cell=at(x,z);
    if(!cell.areas.some(o=>o.kind==='parking'&&inPolygon(x,z,o.p)))return 0;
    const a=Math.atan2(s.dx,s.dz);
    function fits(shift){
      for(let j=0,n=Math.ceil(s.d*2);j<=n;j++){
        const d=s.d*j/n,X=s.x+d*s.dx+shift*s.dz,Z=s.z+d*s.dz-shift*s.dx;
        for(const edge of [-.9,.9]){
          const u=X+edge*s.dz,v=Z-edge*s.dx;
          if(Math.abs(shift+edge)>s.width/2&&!at(u,v).areas.some(o=>o.kind==='parking'&&inPolygon(u,v,o.p)))return false;
        }
        for(const dir of [-1,1]){
          const b=.445*dir;
          if(hit(X+s.dz*b,Z-s.dx*b,a+(dir===1?0:Math.PI),true,.18))return false;
        }
      }
      return true;
    }
    for(let i=0;i<=60;i++){
      const shift=(i%2?-1:1)*Math.ceil(i*.5)*.12;
      if(fits(shift))return shift;
    }
    return 0;
  }
  function lanePoint(s,t,direction=1,ride=true){
    const a=Math.atan2(s.dx*direction,s.dz*direction),cx=s.x+s.dx*t,cz=s.z+s.dz*t;
    const min=(ride?1.31:.24)-s.width/2,max=s.width/2-(ride?.42:.24);
    const mid=ride?.445:0;
    if(s.level===2&&ride){
      if(s.court===undefined)s.court=courtLane(s);
      if(s.court){
        const lateral=mid+s.court*direction;
        return {x:cx+s.dz*direction*lateral,z:cz-s.dx*direction*lateral,a,lateral,deck:false};
      }
    }
    // Prefer a small steering margin, then try the physical hull at very
    // tight doorways. This margin is not used for player collisions.
    for(const margin of [.17,0])for(let i=0;i<1+Math.ceil((max-min)/.11);i++){
      const lateral=mid+(i%2?1:-1)*Math.ceil(i*.5)*.11;
      if(lateral<min||lateral>max)continue;
      const x=cx+s.dz*direction*lateral,z=cz-s.dx*direction*lateral;
      if(!hit(x,z,a,ride,margin,s.deck!=null))return {x,z,a,lateral,deck:s.deck!=null};
    }
    return null;
  }
  function advance(p,dx,dz,turn=0){
    const steps=Math.max(1,Math.ceil((Math.hypot(dx,dz)+Math.abs(turn)*1.6)/.11));
    const u=dx/steps,v=dz/steps;
    for(let i=0;i<steps;i++){
      let x=p.x+u,z=p.z+v,a=p.a+turn/steps;
      const q=deckAt(x,z),upper=!!q&&(p.deck||q.entry&&Math.abs(q.lat)<5.05);
      let c=hit(x,z,a,p.ride,0,upper);
      if(c&&turn){a=p.a;c=hit(x,z,a,p.ride,0,upper)}
      if(c){
        const d=u*c.nx+v*c.nz;
        if(!c.nx&&!c.nz||Math.abs(d)>.997*Math.hypot(u,v))return false;
        x-=c.nx*(d-.0002);z-=c.nz*(d-.0002);
        if(hit(x,z,a,p.ride,0,upper))return false;
      }
      p.x=x;p.z=z;p.a=a;p.deck=upper;
    }
    return true;
  }
  // Match the exact diagonal and vertex pitch of the rendered terrain.
  // Sample the contact patches instead of levelling a car on its centre.
  const meshStep=4;
  const grids=detail.fineGrids||[];
  function fineGrid(x,z){
    for(const g of grids)if(x>=g.x&&x<g.X&&z>=g.z&&z<g.Z)return g;
  }
  function fineVertex(x,z,g){
    // Along a coarse edge extra vertices must lie on the same straight
    // segment as the old triangles. This also applies at a tile seam.
    if(x===g.x||x===g.X){
      const b=Math.floor(z/meshStep)*meshStep;
      return mix(ground(x,b),ground(x,b+meshStep),(z-b)/meshStep);
    }
    if(z===g.z||z===g.Z){
      const l=Math.floor(x/meshStep)*meshStep;
      return mix(ground(l,z),ground(l+meshStep,z),(x-l)/meshStep);
    }
    return ground(x,z);
  }
  function surface(x,z){
    const g=fineGrid(x,z),step=g?g.pitch:meshStep;
    const l=Math.floor(x/step)*step,b=Math.floor(z/step)*step;
    const r=l+step,f=b+step,u=(x-l)/step,v=(z-b)/step;
    const atVertex=g?fineVertex:ground;
    return u+v<=1?atVertex(l,b,g)*(1-u-v)+atVertex(r,b,g)*u+atVertex(l,f,g)*v:
      atVertex(r,f,g)*(u+v-1)+atVertex(r,b,g)*(1-v)+atVertex(l,f,g)*(1-u);
  }
  // A low continuous profile leaves the gutters open. Use the same
  // function for the rendered tarmac, walking height and contact patches.
  function trafficRise(x,z){
    for(const o of at(x,z).humps){
      const {road:s,flat,run}=o,dx=x-o.x,dz=z-o.z;
      const d=Math.max(0,Math.abs(s.dx*dx+s.dz*dz)-flat);
      if(d>=run)continue;
      const w=s.width/2-Math.abs(s.dz*dx-s.dx*dz);
      if(w>.12)return o.rise*(1+Math.cos(Math.PI*d/run))*.5*clamp((w-.12)/.51,0,1);
    }
    return 0;
  }
  function bikePlane(p){
    const {x,z,a}=p,u=Math.sin(a),v=Math.cos(a);
    // The Ural rig has a 1.74 m wheelbase, with the third wheel 1.21 m
    // to the rider's right and just forward of the rear hub.
    const wheel=(w,l)=>{
      const X=x+u*l-v*w,Z=z+v*l+u*w;
      const h=travelHeight(p,X,Z);
      return p.deck?h:h+surface(X,Z)-ground(X,Z);
    };
    const f=wheel(0,.93),r=wheel(0,-.81),t=wheel(1.21,-.24);
    const slope=clamp((f-r)/1.74,-.45,.45),y=r+.81*slope;
    const pitch=-Math.atan(slope);
    const roll=-Math.atan(clamp((t-(y-.24*slope))*Math.cos(pitch)/1.21,-.33,.33));
    return {y,pitch,roll};
  }
  function carPlane({x,z,a,w,l,shape,axles}){
    const c=Math.cos(a),s=Math.sin(a),truck=shape==='flatbed';
    const van=shape==='van'||shape==='minibus'||shape==='boxVan';
    const semi=shape==='semi',sleeper=shape==='sleeper',bus=shape==='bus41';
    const trailer=shape==='trailer',light=shape==='yardTruck';
    const width=(shape==='boxVan'?.94:w*.5)-(semi||sleeper||bus?.18:truck||trailer?.15:light?.103:van?.118:.094);
    const rear=axles?axles[0]:trailer?-3.41:light?-1.511:semi?-6.71:sleeper?-7.97:bus?-1.963:truck?-2.84:-l*.5+(van?1.13:.77);
    const front=axles?axles[1]:trailer?3.08:light?1.727:semi?6.86:sleeper?8.07:bus?1.657:truck?2.55:l*.5-(van?.931:.77);
    const support=(u,v)=>surface(x+c*u+s*v,z-s*u+c*v);
    const rl=support(-width,rear),rr=support(width,rear);
    const fl=support(-width,front),fr=support(width,front);
    const across=(rr+fr-rl-fl)/(4*width),along=(fl+fr-rl-rr)/(2*(front-rear));
    const dx=c*across+s*along,dz=c*along-s*across;
    const y=(rl+rr)*.5-rear*along;
    // Allow a few millimetres of tyre compression at the highest corner.
    const warp=Math.abs(rr-rl-fr+fl)*.25;
    return {dx,dz,y:y-Math.min(.034,warp)-(van?.01:truck?.009:.019),warp};
  }
  // Read the actual frontage on the current street. A distant building
  // across a junction must not keep its number in the HUD. A sideways
  // view favours the side being looked at, even on a broad forecourt.
  function numberAt(x,z,view,s){
    let best=Infinity,result='';
    const vx=Math.sin(view),vz=Math.cos(view),across=Math.abs(s.dx*vz-s.dz*vx);
    for(const f of at(x,z).fronts){
      if(f.key!==s.key)continue;
      const t=(x-f.x)*f.dx+(z-f.z)*f.dz;
      if(t< -5||t>f.len+5)continue;
      const u=clamp(t,0,f.len),dx=f.x+u*f.dx-x,dz=f.z+u*f.dz-z;
      const dist=Math.hypot(dx,dz);
      if(dist>f.maxGap||Math.abs(dx*s.dx+dz*s.dz)>Math.max(6,dist*.18))continue;
      const dot=(vx*dx+vz*dz)/(dist||1);
      if(across>.79&&dot<-.45)continue;
      const score=dist*(1-.45*dot*across)+Math.abs(t-u)*2;
      if(score<best){best=score;result=f.number}
    }
    return result;
  }
  function areaName(x,z){
    const zone=detail.zones?.find(o=>inPolygon(x,z,o.p));
    if(zone)return zone.name;
    if(x> -3746&&x< -1990&&z>2820&&z<3940||x>=-1990&&x< -1730&&z>3530&&z<3770){
      const roads=at(x,z).roads;
      // Trail endpoints share the highway centreline. Keep its label
      // while on the carriageway, even where the shoulder is crossed.
      const main=nearest(x,z,roads,s=>s.level===0&&s.deck==null);
      if(main&&main.dist<=main.s.width*.5+1.86)return pineTrailName(main);
      const road=nearest(x,z,roads,s=>s.deck==null);
      if(road&&road.dist<=road.s.width*.5+1.86)return pineTrailName(road);
      return pineTrailName(nearest(x,z,roads,s=>s.level<=5&&s.deck==null));
    }
  }
  return {museum:detail.museum,levelCrossings,tileSize,at,tile,ground,meshStep,grids,fineGrid,fineVertex,surface,trafficRise,bikePlane,carPlane,nearest,segments,corners,bends,placements:detail.props,addresses,byName,towns,points,prop,areaName,numberAt,
          inPolygon,solid,contact,hit,advance,lanePoint,survey,span,deckAt,travelHeight};
}
