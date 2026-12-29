'use strict';

// Rasterise the complete set of intersecting streets into metric patches.
// All adjoining roads share one surface, including bends, driveways and T mouths.
// The border texel gutter keeps the mip levels continuous across patch edges.
function createStreetGround(T,world,renderer,phone) {
  const size=world.tileSize;
  const colors={water:'#719596',wood:'#677849',green:'#809356',pitch:'#98a566',
    parking:'#797674',square:'#c1ac96',pavers:'#ada69a',sand:'#c4b48d'};
  const grain=document.createElement('canvas');
  grain.width=grain.height=256;
  const noise=grain.getContext('2d'),img=noise.createImageData(256,256);
  let seed=2503;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  for(let i=0;i<img.data.length;i+=4){
    const c=rand()<.49?0:255;
    img.data.set([c,c,c,rand()*22],i);
  }
  noise.putImageData(img,0,0);
  function paint(cell,quality) {
    const {x,z,areas,roads,marks}=cell;
    const px=quality===2?(phone?10:16):quality===1?6:2,gutter=4;
    const canvas=document.createElement('canvas');
    const res=canvas.width=canvas.height=size*px+2*gutter;
    const ctx=canvas.getContext('2d',{alpha:false});
    ctx.setTransform(px,0,0,px,gutter-x*px,gutter-z*px);
    ctx.fillStyle='#889756';ctx.fillRect(x-4,z-4,size+8,size+8);
    ctx.lineJoin=ctx.lineCap='round';
    function line(u,v,U,V,w,color){
      ctx.beginPath();ctx.moveTo(u,v);ctx.lineTo(U,V);
      ctx.strokeStyle=color;ctx.lineWidth=w;ctx.stroke();
    }
    function poly(p){
      ctx.beginPath();ctx.moveTo(p[0],p[1]);
      for(let i=2;i<p.length;i+=2)ctx.lineTo(p[i],p[i+1]);
      ctx.closePath();
    }
    function drawArea(o,edge=0){
      poly(o.p);
      if(edge){ctx.strokeStyle='#c9c4ae';ctx.lineWidth=edge;ctx.stroke()}
      ctx.fillStyle=colors[o.kind];ctx.fill();
    }
    const patch=(s,w,c)=>line(s.x,s.z,s.X,s.Z,s.width+w,c);
    function edgeLines(s,offset,w,c){
      const u=s.dz*offset,v=-s.dx*offset;
      line(s.x+u,s.z+v,s.X+u,s.Z+v,w,c);
      line(s.x-u,s.z-v,s.X-u,s.Z-v,w,c);
    }
    for(const o of areas)if(!['parking','square','pavers','water'].includes(o.kind))drawArea(o);
    // Mottled grass using the same deterministic world patch on every visit.
    if(quality){
      let r=cell.id;
      const random=()=>((r=Math.imul(1664525,r)+1013904223>>>0)/4294967296);
      for(let i=0;i<1150;i++){
        ctx.fillStyle=i%2?'#3628120b':'#ece09d12';
        ctx.beginPath();ctx.ellipse(x+random()*size,z+random()*size,.18+random()*2,.18+random(),random()*3,0,Math.PI*2);ctx.fill();
      }
    }
    for(const s of roads)if(s.level<2&&s.name){
      const center=s.id===201483133&&s.z<430&&s.z>-120;
      const gap=s.width/2+(s.level===0?4.7:3.35);
      if(!center||s.z>135||s.x>35)edgeLines(s,gap,s.level===0?2.45:1.75,'#aea89e');
      if(s.name==='улица Богдана Хмельницкого')edgeLines(s,6.65,2.4,'#aea69b');
    }
    for(const o of areas)if(o.kind==='square'||o.kind==='pavers'){
      drawArea(o);
      if(quality===2){
        ctx.save();ctx.clip();
        for(let i=-1;i<=(size+1)*2;i++)line(x-1,z+.5*i,x+size+1,z+.5*i,.03,'#63534a55');
        for(let i=-1;i<=(size+1)*3;i++)line(x+i/3,z-1,x+i/3,z+size+1,.023,'#63534a4d');
        if(o.kind==='square')for(let i=0;i<size;i+=4){
          line(x+i,z-1,x+i,z+size+1,.36,'#a6644e');
          line(x-1,z+i,x+size+1,z+i,.36,'#a6644e');
        }
        ctx.restore();
      }
    }
    for(const s of roads)if(s.level===4||s.level===5)patch(s,.05,s.level===5?'#b4a280':'#bcb3a7');
    for(const o of areas)if(o.kind==='water')drawArea(o);
    for(const s of roads)if(s.level===6){
      patch(s,.7,'#716558');
      ctx.setLineDash([.2,.51]);patch(s,.04,'#463c31');ctx.setLineDash([]);
      edgeLines(s,.76,.14,'#b3ada3');
    }
    for(const s of roads)if(s.level<4){
      if(s.flags&1){patch(s,1.52,'#605551');patch(s,1.22,'#cac4b4')}
      if(s.level===3){patch(s,.2,'#a69579');edgeLines(s,.81,.55,'#c0af95');continue}
      const central=s.level<2&&Math.abs(s.x)<1200&&s.z<3000;
      patch(s,.5,central?'#484747':'#a39888');
      if(central&&quality){
        ctx.lineCap='butt';ctx.lineDashOffset=-s.atStart;ctx.setLineDash([1.66,.92]);
        patch(s,.43,'#e1ded1');ctx.setLineDash([]);ctx.lineCap='round';
      }
    }
    for(const o of areas)if(o.kind==='parking')drawArea(o,.26);
    for(const s of roads)if(s.level===2)patch(s,0,'#817e79');
    for(const s of roads)if(s.level<2){
      patch(s,0,'#575656');patch(s,-.46,s.level===0?'#696868':'#777473');
    }
    // Same edge-to-edge surface at junctions. Reflect apron and wheel wear.
    for(const s of roads)if(s.level<2){
      patch(s,-.5,s.level===0?'#696868':'#777473');
      if(quality){
        ctx.globalAlpha=.07;
        edgeLines(s,s.width*.31,.75,'#211d1c');
        edgeLines(s,s.width*.105,.78,'#211d1c');
        ctx.globalAlpha=1;
      }
    }
    for(const s of roads)if(s.level===0&&s.width>6&&!s.name.includes('Хмельницкого')){
      ctx.lineCap='butt';
      ctx.lineDashOffset=-s.atStart;
      ctx.setLineDash(s.width>10?[]:[3.8,5.1]);
      line(s.x,s.z,s.X,s.Z,.135,'#dddacc');
      if(s.width>10){
        ctx.setLineDash([3.8,6]);edgeLines(s,s.width/4,.12,'#ccc9b8');
      }
      ctx.setLineDash([]);ctx.lineDashOffset=0;
    }
    for(const {kind,road} of marks)if(kind==='crossing'){
      const {x,z,s}=road;
      ctx.save();ctx.translate(x,z);ctx.rotate(Math.atan2(s.dz,s.dx));
      ctx.fillStyle='#77726b';ctx.fillRect(-2,-s.width/2,4,s.width);
      const n=Math.ceil((s.width-.3)/.48),step=(s.width-.3)/n;
      for(let i=0;i<n;i++){
        ctx.fillStyle=i%2?'#e7e5d6':s.level===0?'#debc59':'#77726b';
        ctx.fillRect(-1.92,-s.width/2+.15+i*step,3.84,step);
      }
      ctx.restore();
    }
    // Painted ambient shadows keep doors, the tree line and parked vehicles grounded.
    for(const o of cell.solids){
      if(o.kind==='water')continue;
      poly(o.p);ctx.fillStyle='#47463e';ctx.fill();
      for(const w of (o.kind==='car'?[.75,.41,.19]:[3.4,1.45,.54])){
        ctx.lineWidth=w;ctx.strokeStyle='#1f181728';ctx.stroke();
      }
    }
    if(quality)for(const o of cell.props){
      if(!['tree','fir','globe','hedge','pole','topiary','lamp','bush'].includes(o.kind))continue;
      const r=o.kind==='tree'||o.kind==='fir'?2.9:o.kind==='hedge'?.9:.56;
      const g=ctx.createRadialGradient(o.x,o.z,0,o.x,o.z,r);
      g.addColorStop(0,'#191a0da0');g.addColorStop(.3,'#201e0e45');g.addColorStop(1,'#1c201000');
      ctx.fillStyle=g;ctx.fillRect(o.x-r,o.z-r,2*r,2*r);
    }
    ctx.resetTransform();ctx.fillStyle=ctx.createPattern(grain,'repeat');ctx.fillRect(0,0,res,res);
    const texture=new T.CanvasTexture(canvas);
    texture.colorSpace=T.SRGBColorSpace;
    texture.anisotropy=Math.min(quality===2?8:2,renderer.capabilities.getMaxAnisotropy());
    texture.repeat.setScalar(1-2*gutter/res);texture.offset.setScalar(gutter/res);
    return texture;
  }
  function create(cell,quality){
    const count=size/4;
    const geo=new T.PlaneGeometry(size,size,count,count);
    geo.rotateX(-Math.PI/2);
    const p=geo.attributes.position;
    for(let i=0;i<p.count;i++){
      const x=cell.x+size/2+p.getX(i),z=cell.z+size/2+p.getZ(i);
      p.setXYZ(i,x,world.ground(x,z),z);
    }
    const material=new T.MeshBasicMaterial({map:paint(cell,quality)});
    const mesh=new T.Mesh(geo,material);
    mesh.name='Поверхность городского квартала';
    return mesh;
  }
  return {create,paint};
}
