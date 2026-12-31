'use strict';

// Rasterise the complete set of intersecting streets into metric patches.
// All adjoining roads share one surface, including bends, driveways and T mouths.
// The border texel gutter keeps the mip levels continuous across patch edges.
function createStreetGround(T,world,renderer,phone) {
  const size=world.tileSize;
  const colors={running:'#77746b',water:'#719596',wood:'#677849',bor:'#6d7045',pine:'#6f7545',wetland:'#778652',green:'#809356',pitch:'#98a566',
    gravel:'#887e71',paint:'#ede6ce',parking:'#797674',square:'#c1ac96',flowers:'#705239',pavers:'#ada69a',sand:'#c4b48d'};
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
  // A second, seamless scale of detail belongs to the terrain, not to the
  // 96 m road tiles. Re-use one small texture across all quality levels.
  const aggregate=document.createElement('canvas');
  aggregate.width=aggregate.height=512;
  const mix=aggregate.getContext('2d'),samples=mix.createImageData(512,512);
  for(let i=0;i<samples.data.length;i+=4){
    const c=48+rand()*152+rand()*13;
    samples.data.set([c,c,c,255],i);
  }
  mix.putImageData(samples,0,0);
  for(let i=0;i<480;i++){
    const x=rand()*512,y=rand()*512,r=.55+rand()*1.25;
    mix.fillStyle=i%2?'#ffffff56':'#10101063';
    mix.beginPath();mix.ellipse(x,y,r,r*.75,rand()*3,0,2*Math.PI);mix.fill();
  }
  const scatter=new T.CanvasTexture(aggregate);
  scatter.wrapS=scatter.wrapT=T.RepeatWrapping;
  scatter.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());
  function groundDetail(shader){surfaceDetail(shader,false)}
  function pondDetail(shader){surfaceDetail(shader,true)}
  function forecourtDetail(shader){
    surfaceDetail(shader,true,[...agrosnabReflection(),...overpassReflection(world.span),...pineBayReflection(),...dokYardReflection()]);
  }
  function surfaceDetail(shader,pond,local=[]){
    // One world-aligned texture, including two longer scales of ripples
    // on tiles with ponds. The reflection falls off at the near bank.
    const detail=pond?[
      'float water = 1.0 - smoothstep(.44,.94,diffuseColor.a);',
      'diffuseColor.a = 1.0;',
      'diffuseColor.rgb *= 1.0 + (fine * .87 + coarse * .24) * (1.0-water);',
      'if(water>.001){',
      '  vec2 rel = cameraPosition.xz - streetXZ;',
      '  float horizon = clamp(dot(rel,rel) / max(.05, dot(vViewPosition,vViewPosition)),0.0,1.0);',
      '  float eddy = texture2D(streetAggregate, streetXZ * vec2(.003,.043)).g-.5;',
      '  float stripe = texture2D(streetAggregate, streetXZ.yx * vec2(.016,.00097) + eddy*.001).r-.5;',
      '  vec3 shine = vec3(.34,.45,.48) * (.79 + stripe*.55 + eddy*.32);',
      '  float mirror = clamp(horizon*horizon*(.34+coarse*.325+eddy*.31)+stripe*.26,.02,.68);',
      ...local,
      '  diffuseColor.rgb = mix(diffuseColor.rgb,shine,water*mirror);',
      '}'
    ]:['diffuseColor.rgb *= 1.0 + fine * .87 + coarse * .24;'];
    shader.uniforms.streetAggregate={value:scatter};
    shader.vertexShader='varying vec2 streetXZ;\n'+shader.vertexShader.replace(
      '#include <begin_vertex>','#include <begin_vertex>\n streetXZ=position.xz;');
    shader.fragmentShader='uniform sampler2D streetAggregate; varying vec2 streetXZ;\n'+
      shader.fragmentShader.replace('#include <map_fragment>',[
        '#include <map_fragment>',
        'float fine = texture2D(streetAggregate, streetXZ * .139).r - .50;',
        'float coarse = texture2D(streetAggregate, streetXZ.yx * .037).g - .50;',
        ...detail
      ].join('\n'));
  }
  function paint(cell,quality) {
    const {x,z,areas,paint:marks}=cell;
    const roads=cell.roads.filter(s=>s.deck==null&&!s.apron);
    const px=quality===2?(phone?10:16):quality===1?6:2,gutter=4;
    const canvas=document.createElement('canvas');
    const res=canvas.width=canvas.height=size*px+2*gutter;
    const ctx=canvas.getContext('2d',{alpha:areas.some(o=>o.finish?.pond)||pineForkRain(cell)||agrosnabRain(cell)||overpassRain(cell)||pineBayWet(cell)||dokWet(cell)});
    ctx.setTransform(px,0,0,px,gutter-x*px,gutter-z*px);
    ctx.fillStyle='#79864a';ctx.fillRect(x-4,z-4,size+8,size+8);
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
    for(const o of areas)if(!['parking','gravel','square','pavers','water','puddle','flowers','paint','wornGrass'].includes(o.kind))drawArea(o);
    // Mottled grass using the same deterministic world patch on every visit.
    if(quality){
      let r=cell.id;
      const random=()=>((r=Math.imul(1664525,r)+1013904223>>>0)/4294967296);
      for(let i=0;i<1150;i++){
        ctx.fillStyle=i%2?'#3628120b':'#ece09d12';
        ctx.beginPath();ctx.ellipse(x+random()*size,z+random()*size,.18+random()*2,.18+random(),random()*3,0,Math.PI*2);ctx.fill();
      }
    }
    for(const o of areas)if(o.kind==='wornGrass'){
      poly(o.p);
      if(o.finish.roughField)paintRoughField(ctx,o.finish,quality);
      else if(o.finish.firebreak)paintPineRuts(ctx,o.finish,quality);
      else if(o.finish.ruts)paintWestRuts(ctx,o.finish,quality);
      else if(o.finish.forest)paintForestVerge(ctx,o.finish,quality);
      else paintMeadowWear(ctx,o.finish,quality);
    }
    for(const s of roads)if(s.level<2&&s.name&&!s.interchange){
      const center=s.id===201483133&&s.z>-120&&(s.z<1338||(s.z>1400&&s.z<2681));
      const gap=s.width/2+(s.level===0?4.7:3.35);
      if(s.id===60228845&&s.x>-660&&s.x< -544||s.id===154319938||s.id===248990797||s.id===60228865||
        s.id===147248697||s.id===147248700||s.id===1549283405||s.id===44948985&&s.x>-421&&s.x< -230||s.id===201394133||s.id===248990141&&s.x>-675||s.id===201972170||s.id===364460501||s.id===223729668||
        s.id===201483134||s.id===1549030969||s.id===1549030970||s.id===160468987&&s.x>-964||
        s.id===160393867||s.id===992753201||s.id===992753202||
        s.id===60228853||s.openVerge||s.id===60228869||s.id===160393868||s.id===154319945&&s.z>1940)continue;
      if(s.name==='улица Богдана Хмельницкого'){
        if(s.x>-60)edgeLines(s,6.65,2.4,'#aea69b');
      }else if(!center||s.x>35)edgeLines(s,gap,s.level===0?2.45:1.75,'#aea89e');
    }
    for(const o of areas)if(o.kind==='square'||o.kind==='pavers'){
      drawArea(o);
      if(o.finish?.fanTiles){paintFanTiles(ctx,o,quality);continue}
      if(o.finish?.wall109){paint109Apron(ctx,o,quality);continue}
      if(o.finish?.row&&quality){paintLinkApron(ctx,o,quality);continue}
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
    paintStadium(ctx,cell,quality);
    for(const s of roads)if(s.level===4||s.level===5){
      if(s.id===-150||s.id===-131||s.id===992753204||s.id===810112722||s.id===992753205){
        patch(s,.021,s.id===-131?'#afa896':s.id===992753204?'#bcb09d':'#aa9d92');
        if(s.id===-150||s.id===810112722||s.id===992753205)edgeLines(s,s.width*.485,.087,'#786e63');
        if(quality)paintMochalinaPath(ctx,s,line);
      }else if(s.id===849922004)patch(s,-.86,'#989562');
      else patch(s,.05,s.level===5?'#b4a280':'#bcb3a7');
    }
    paintLeninaSquare(ctx,quality,areas,poly);
    paintSchoolPlaza(ctx,cell,quality);
    for(const o of areas)if(o.kind==='water'){
      if(o.finish?.pond)paintForestPond(ctx,o,quality);
      else drawArea(o);
    }
    for(const s of roads)if(s.level===6){
      if(overpassTrack(s)){
        paintSpanTrack(ctx,s,quality,x+size/2,z+size/2,size/2);
        edgeLines(s,.76,.101,'#a69b90');
        continue;
      }
      if(s.id===474201707&&s.atStart>1190&&s.atStart<1540){
        paintPineBallast(ctx,s,quality);
        edgeLines(s,.76,.119,'#b3ada3');
        continue;
      }
      patch(s,1.38,'#87796b');
      patch(s,.7,'#716558');
      ctx.setLineDash([.2,.51]);patch(s,.04,'#463c31');ctx.setLineDash([]);
      edgeLines(s,.76,.14,'#b3ada3');
    }
    for(const s of roads)if(s.level<4){
      if(s.flags&1){patch(s,1.52,'#605551');patch(s,1.22,'#cac4b4')}
      if(s.level===3){
        if(s.id===201972157){
          patch(s,.31,'#827566');
          edgeLines(s,1.3,1.07,'#716356');
          edgeLines(s,.58,.52,'#9b8a78');
          if(quality)drawSouthRuts(ctx,s);
        }else{
          patch(s,.2,'#a69579');
          edgeLines(s,.81,.55,'#c0af95');
        }
        continue;
      }
      if(s.openVerge||s.id===60228853){
        patch(s,.79,'#857866');patch(s,.35,'#766d60');
        if((s.id===325356394&&s.atStart>1091.9)||(s.id===1004345731&&s.atStart<130))
          paintTitovkaSand(ctx,s,quality);
        continue;
      }
      if(s.id===160393867){patch(s,.29,'#948671');continue}
      // Open verge to the houses, flush pavers on the parking side.
      if(s.id===60228845&&s.atStart>=316&&s.atStart<607.7){
        patch(s,.23,'#8a806e');continue;
      }
      if(s.id===201394133){patch(s,.291,'#8e8879');continue}
      if(s.id===201483134){
        // Past the wash the southeast side is a dirt shoulder. The
        // narrow sidewalk on the other side is the mapped way 270221534.
        if(s.atStart>100)patch(s,s.atStart>280?2.36:1.55,'#8e8577');
        continue;
      }
      if(s.id===147248697||s.id===44948985&&s.x>-421&&s.x< -230){
        patch(s,.84,'#897f73');continue;
      }
      const central=s.level<2&&Math.abs(s.x)<1200&&s.z<3000&&s.id!==60228865&&s.id!==248990797;
      patch(s,.5,central?'#484747':'#a39888');
      if(central&&quality&&!(s.id===60228869&&s.x< -824)){
        ctx.lineCap='butt';ctx.lineDashOffset=-s.atStart;ctx.setLineDash([1.66,.92]);
        patch(s,.43,'#e1ded1');ctx.setLineDash([]);ctx.lineCap='round';
      }
    }
    // The triangular gore is paved through to the island on the eastern side.
    // Gravel has no painted outline. Draw planting beds after the paved
    // apron they interrupt and before laying down carriageways.
    for(const o of areas)if(o.kind==='gravel'){
      drawArea(o);
      if(o.finish?.service)paintServiceYard(ctx,o.finish,quality);
      if(o.finish?.titovka)paintTitovkaVerge(ctx,o.finish,quality);
      if(o.finish?.meadow)paintMeadowSurface(ctx,o.finish,quality);
      if(o.finish?.turnout)paintTitovkaTurnout(ctx,o.finish,quality);
      if(o.finish?.drive)paintMochalinaDrive(ctx,o.finish,quality);
      if(o.finish?.forest)paintForestVerge(ctx,o.finish,quality);
    }
    // The narrow concrete footway crosses the gravel drives in Titovka.
    for(const s of roads)if(s.id===-160||s.id===-161||s.id===-162||s.id===-164||s.id===-165){
      patch(s,.044,'#91887a');patch(s,-.056,s.id===-165&&s.atStart>13?'#a16c59':'#bbb2a1');
      if(quality&&(s.id===-162||s.id===-164||s.id===-165))paintMochalinaPath(ctx,s,line);
    }
    // Wheel marks continue out across the earth apron, but do not
    // extend into the foot-only portion of the path at the forest edge.
    for(const s of roads)if(s.level===3&&(s.id===806174172||s.id===1004345741||s.id===231218932||s.id===231218933)){
      patch(s,.23,'#8e806e');patch(s,-.18,'#8d8276');
      edgeLines(s,.848,.69,'#aea191');
      edgeLines(s,.848,.37,'#a39686');
      if(quality)drawSouthRuts(ctx,s);
    }
    for(const o of areas)if(o.kind==='parking'){
      drawArea(o,o.finish?.bypass||o.finish?.busYard?0:.19);
      if(o.finish?.busYard)paintLukoshkoBay(ctx,o.finish,quality);
    }
    for(const o of areas)if(o.kind==='flowers'){
      drawArea(o,.24);
      if(quality===2){
        ctx.save();ctx.clip();
        const {p}=o;
        // A rounded island can have many more than four corners. Sample
        // its whole bounding rectangle and clip against the actual border.
        let minX=p[0],minZ=p[1],maxX=p[0],maxZ=p[1];
        for(let i=2;i<p.length;i+=2){
          minX=Math.min(minX,p[i]);maxX=Math.max(maxX,p[i]);
          minZ=Math.min(minZ,p[i+1]);maxZ=Math.max(maxZ,p[i+1]);
        }
        const u=maxX-minX,v=maxZ-minZ,n=u*v*8;
        for(let i=1;i<n;i++){
          const l=(i*.4179)%1,r=(i*.29664)%1;
          ctx.fillStyle=['#687636','#929343','#864432','#c69235','#a64f33','#606d33'][i%6];
          ctx.fillRect(minX+l*u,minZ+r*v,.193,.193);
        }
        ctx.restore();
      }
    }
    for(const s of roads)if(s.level===2){
      if(s.id===1004345733)continue;
      if(s.id===201776848||s.id===-88||s.id===-89||s.id===1549283406){
        patch(s,0,'#74716e');
        edgeLines(s,s.width*.326,.35,'#493f382e');
        if(s.id===-88||s.id===-89)for(let j=2.86;j<s.d;j+=3.21){
          const x=s.x+j*s.dx,z=s.z+j*s.dz,t=s.width/2;
          line(x-s.dz*t,z+s.dx*t,x+s.dz*t,z-s.dx*t,.046,'#554d43');
        }
        continue;
      }
      if(s.id===537907199){
        patch(s,.061,'#6e6862');patch(s,-.36,'#797672');
        edgeLines(s,.79,.53,'#544e493e');
        if(quality)drawSouthRuts(ctx,s);
        continue;
      }
      if(s.id!==1004345748){patch(s,0,'#817e79');continue}
      patch(s,0,'#a5a095');
      for(let j=0;j<s.d;j+=3.21){
        const x=s.x+j*s.dx,z=s.z+j*s.dz,t=s.width/2;
        line(x-s.dz*t,z+s.dx*t,x+s.dz*t,z-s.dx*t,.057,'#56514a');
      }
    }
    paintStadiumParking(ctx,cell,quality);
    for(const o of areas)if(o.kind==='paint')drawArea(o);
    for(const s of roads)if(s.level<2){
      if(s.id===160393867){patch(s,0,'#8e867e');continue}
      const open=s.id===325356394&&s.atStart>1527||s.id===1004345731&&s.atStart<28;
      if(!open)patch(s,0,'#575656');
      patch(s,-.46,s.level===0?'#696868':'#777473');
    }
    const bays=areas.filter(o=>o.kind==='parking'||o.kind==='gravel');
    paintStreetCorners(ctx,cell.corners,quality,bays,world.inPolygon);
    // Same edge-to-edge surface at junctions. Reflect apron and wheel wear.
    for(const s of roads)if(s.level<2){
      if(s.id===160393867){
        patch(s,-.38,'#898380');
        edgeLines(s,.79,.51,'#8d8882');
        continue;
      }
      patch(s,-.5,s.level===0?'#696868':'#777473');
      if(quality){
        ctx.globalAlpha=.07;
        edgeLines(s,s.width*.31,.75,'#211d1c');
        edgeLines(s,s.width*.105,.78,'#211d1c');
        ctx.globalAlpha=1;
      }
    }
    if(roads.some(s=>s.id===867289120))paintBorFork(ctx,line);
    for(const s of roads)if(s.id===325356394&&s.atStart>642&&s.atStart<922.25){
      // A faded white edge, with interruptions at the dirt mouths.
      const k=s.width/2-.133;
      const d=Math.min(2.34,s.d*.22);
      line(s.x+d*s.dx-k*s.dz,s.z+d*s.dz+k*s.dx,s.X-d*s.dx-k*s.dz,s.Z-d*s.dz+k*s.dx,.082,'#dcd7c896');
    }
    // The thin white line on the forest side stops at the driveways.
    for(const s of roads)if(s.id===325356394&&s.openVerge&&s.atStart>1091.9){
      const k=s.width/2-.138;
      for(const [a,b] of [[1096.82,1107.79],[1113.22,1125.23],[1131.1,1140.91]]){
        const l=Math.max(0,a-s.atStart),r=Math.min(s.d,b-s.atStart);
        if(r>l)line(s.x+l*s.dx+k*s.dz,s.z+l*s.dz-k*s.dx,s.x+r*s.dx+k*s.dz,s.z+r*s.dz-k*s.dx,.078,'#dcd7c892');
      }
    }
    for(const s of roads){
      if(s.id===866328551||s.id===231217073)paintForestLane(ctx,quality,s);
      else if(s.id===255254162&&s.atStart<619)paintPineLane(ctx,quality,s);
    }
    if(x< -3730&&x+size> -5740&&z<4620&&z+size>3670)
      paintPineSouth(ctx,quality,roads,patch,x+size/2,z+size/2,size/2);
    if(x< -4796&&x+size> -5007&&z<3760&&z+size>3683)paintPineClearing(ctx);
    // Lay all shoulders first, so that a round cap at a bend cannot
    // leave a transverse band of dirt across the next strip of asphalt.
    const western=roads.filter(s=>s.id===311490650||s.id===301248745||s.id===301248709);
    for(const s of western){
      const lane=isWesternPavement(s);
      patch(s,lane?1.279:.752,lane?'#785a42be':'#886c50bf');
      patch(s,.535,lane?'#8f765c':'#a98c69');
    }
    // A round cap is wider than a wheel track. Lay every surface before
    // drawing the narrower continuous tracks across the shared vertices.
    for(const s of western){
      const paved=s.id===311490650?'#777578':s.id===301248745?'#928e8b':'#868687';
      patch(s,0,isWesternPavement(s)?paved:'#b29877');
    }
    for(const s of roads){
      if(s.id===230625199)paintBorSiding(ctx,quality,s,x+size/2,z+size/2);
      if(s.id===230625198)paintSpurRise(ctx,quality,s,x+size/2,z+size/2);
      if(s.id===311490650||s.id===301248745||s.id===301248709)
        paintWesternTrack(ctx,quality,s,x+size/2,z+size/2,western);
      if(s.id!==255254162)continue;
      if(!s.atStart)paintForestFork(ctx,quality,s);
      const t=579-s.atStart;
      if(t>=0&&t<s.d){
        ctx.save();ctx.globalAlpha*=.78;
        paintForestFork(ctx,quality,{x:s.x+t*s.dx,z:s.z+t*s.dz,dx:s.dx,dz:s.dz});
        ctx.restore();
      }
    }
    if(Math.abs(x+size/2+4817.5)<size/2+17&&Math.abs(z+size/2-3737.19)<size/2+17)
      paintNezhegolTurn(ctx);
    if(Math.abs(x+size/2+4981.48)<size/2+40&&Math.abs(z+size/2-3710.15)<size/2+40)
      paintPineY(ctx,quality);
    // Pool in the wheel tracks as well as on the shoulder. Draw over the
    // asphalt, in world coordinates, so a puddle can cross a tile boundary.
    for(const o of areas)if(o.kind==='puddle'){
      if(o.p.length>8){paintVergePool(ctx,o.p,quality);continue}
      const [x,z,u,v,,,a,b]=o.p;
      ctx.save();ctx.transform(u-x,v-z,a-x,b-z,x,z);
      const wet=ctx.createLinearGradient(0,.1,.24,1);
      wet.addColorStop(0,'#343331');wet.addColorStop(.58,'#494c4e');
      wet.addColorStop(.73,'#656c6e');wet.addColorStop(1,'#363534');
      for(const inset of [0,.064]){
        ctx.beginPath();
        for(let i=0;i<42;i++){
          const phi=i*Math.PI/21,k=.43+.04*Math.cos(phi*5+x)+.037*Math.sin(phi*11+z)-inset;
          const px=.5+k*Math.cos(phi),py=.5+k*Math.sin(phi);
          if(i)ctx.lineTo(px,py);else ctx.moveTo(px,py);
        }
        ctx.closePath();ctx.fillStyle=inset?wet:'#453e38bc';ctx.fill();
      }
      if(quality){
        ctx.clip();
        for(let i=0;i<13;i++){
          const u=.47+.33*Math.sin(i*3.51+z),v=.5+.3*Math.cos(i*2.7+x);
          ctx.fillStyle=i%4?'#aab4bb41':'#3737359b';
          ctx.fillRect(u,v,.066+(i%3)*.035,.013);
        }
      }
      ctx.restore();
    }
    if(quality>0){
      // Seams, small asphalt repairs and the dark gutter below each kerb.
      ctx.lineCap='butt';
      for(const s of roads){
        if(s.level>1&&s.id!==201776848&&s.id!==1549283406&&s.id!==-88&&s.id!==-89)continue;
        const seed=(s.id%349)*.139+s.x*.342;
        const n=Math.floor(s.d/(s.level===2?3.6:9))+1;
        for(let i=0;i<n;i++){
          const a=((i+.3)/n)*s.d;
          let state=Math.abs(Math.floor(seed*367+i*73));
          const value=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296);
          const b=(value()-.5)*(s.width-2.1);
          const u=s.x+s.dx*a+s.dz*b,v=s.z+s.dz*a-s.dx*b;
          ctx.save();ctx.translate(u,v);ctx.rotate(Math.atan2(s.dz,s.dx)+value()*.3-.15);
          if(state%5===0){
            ctx.fillStyle='#4b433c4d';ctx.fillRect(-.85,-.41,1.52+value()*.67,.65+value()*.37);
          }
          let k=-.65,l=0;
          for(let j=0;j<12;j++){
            const t=k+.08+value()*.19,r=l+value()*.19-.095;
            line(k,l,t,r,.03+value()*.028,'#342B2a70');k=t;l=r;
          }
          if(state%7===0&&!s.interchange&&s.id!==866328551&&s.id!==231217073&&s.id!==311490650&&s.id!==301248745&&s.id!==301248709&&s.id!==230625198&&s.id!==230625199&&s.id!==255254162&&!isPineSouth(s)){
            ctx.beginPath();ctx.arc(0,0,.33,0,Math.PI*2);ctx.fillStyle='#484340';ctx.fill();
            ctx.lineWidth=.039;ctx.strokeStyle='#87827b';ctx.stroke();
            for(let j=-2;j<=2;j++)line(-.175,.07*j,.175,.07*j,.031,'#918372');
          }
          ctx.restore();
        }
      }
      ctx.lineCap='round';
    }
    if(x< -2250&&x+size> -3750&&z<3730&&z+size>2820)
      paintPineTrails(ctx,quality,roads,patch,x+size/2,z+size/2,size/2);
    if(x< -3060&&x+size> -3808&&z<3344&&z+size>2900)
      paintShishkina(ctx,quality,roads,patch,x+size/2,z+size/2,size/2);
    for(const s of roads)if(s.level===0&&s.width>6&&s.id!==201483134&&s.id!==223729668&&s.id!==364460501&&s.id!==248990797&&(!(s.flags&2)||s.flags&128)&&!s.interchange&&!s.name.includes('Хмельницкого')){
      if(s.id===136993565||s.id===44948983||s.id===44948984||
        s.id===60228869||s.id===60228865||s.id===44948985&&s.x>-421&&s.x< -230)continue;
      ctx.lineCap='butt';
      ctx.lineDashOffset=-s.atStart;
      ctx.setLineDash(s.width>10||s.id===201483133&&s.z>=2491?[]:[3.8,5.1]);
      if(s.id===1004345736&&s.atStart<77){
        ctx.setLineDash([]);
        line(s.x,s.z,s.X,s.Z,.104,'#e1ddc99c');
        edgeLines(s,s.width*.5-.163,.113,'#dfdac8a0');
      }else if(s.id===1004345736&&s.atStart+s.d>pineTrailStation+12){
        const d=Math.max(0,pineTrailStation+12-s.atStart);
        if(d>0)line(s.x,s.z,s.x+s.dx*d,s.z+s.dz*d,.129,'#dfdcd2');
        ctx.setLineDash([]);
        line(s.x+s.dx*d,s.z+s.dz*d,s.X,s.Z,.122,'#e1ded1');
      }else if(s.id===154319938){
        const d=Math.min(s.d,Math.max(0,182-s.atStart));
        line(s.x,s.z,s.x+s.dx*d,s.z+s.dz*d,.122,'#dcd7ca99');
        if(d<s.d){
          ctx.setLineDash([]);
          line(s.x+s.dx*d,s.z+s.dz*d,s.X,s.Z,.125,'#e1dbcb');
        }
      }else line(s.x,s.z,s.X,s.Z,.135,'#dddacc');
      if(s.width>10){
        ctx.setLineDash([3.8,6]);edgeLines(s,s.width/4,.12,'#ccc9b8');
      }
      ctx.setLineDash([]);ctx.lineDashOffset=0;
    }
    if(x< -2240&&x+size> -2680&&z<3822&&z+size>3392)
      paintPineFork(ctx,quality,x+size/2,z+size/2,size/2);
    if(x< -2200&&x+size> -2540&&z<3970&&z+size>3612)
      paintAgrosnab(ctx,quality,x+size/2,z+size/2,size/2);
    if(roads.some(s=>s.id===1004345735||s.id===146623628||s.id===1004345734))
      paintIcebergJunction(ctx,line);
    // A roundabout has an island, not a branch through its centre. Render
    // arrows on its approaches only, leaving small circles free of clutter.
    if(quality)for(const s of roads){
      if(!(s.flags&2)||s.flags&32||s.level>2||s.deck!=null||s.d<11||s.id===1004345733||s.interchange)continue;
      ctx.save();
      const n=Math.max(1,Math.floor(s.d/45));
      for(let j=0;j<n;j++){
        const d=(j+.5)*s.d/n;
        ctx.save();ctx.translate(s.x+s.dx*d,s.z+s.dz*d);ctx.rotate(Math.atan2(s.dz,s.dx));
        for(const v of (s.flags&128?[-s.width*.25,s.width*.25]:[0])){
          poly([-1.55,v-.097,.27,v-.097,.16,v-.49,1.56,v,.16,v+.49,.27,v+.097,-1.55,v+.097]);
          ctx.fillStyle='#d5d4cb';ctx.fill();
        }
        ctx.restore();
      }
      ctx.restore();
    }
    for(const s of roads)if(s.level===0&&s.width>6){
      // Terminate paint before entering a crossing street.
      for(const [x,z] of [[s.x,s.z],[s.X,s.Z]]){
        const roads=world.points.get(x+','+z);
        if(!roads?.some(t=>t.level<2&&t.key!==s.key))continue;
        const radius=Math.min(2.6,s.width*.42);
        ctx.beginPath();ctx.arc(x,z,radius,0,Math.PI*2);
        ctx.fillStyle='#686767';ctx.fill();
      }
    }
    paintParishRoad(ctx,x,z,size,quality);
    paintNezhegol(ctx,x,z,size,quality);
    paintFrunze(ctx,x,z,size,quality);
    paintFrunzeMill(ctx,x,z,size,quality);
    paintMuseumApron(ctx,world.museum,x,z,size,quality);
    if(x< -1990&&x+size> -2340&&z<3984&&z+size>3660)
      paintOverpass(ctx,quality,x+size/2,z+size/2,size/2);
    if(x< -1700&&x+size> -2220&&z<3840&&z+size>3500)
      paintPineBay(ctx,quality,x+size/2,z+size/2,size/2);
    if(x< -1208&&x+size> -1900&&z<3708&&z+size>3072)
      paintDokuchaeva(ctx,quality,x+size/2,z+size/2,size/2);
    for(const crossing of marks)if(crossing.track){
      if(crossing.road.id===866328551)paintPineDeck(ctx,quality,crossing);
      else paintLevelCrossing(ctx,quality,crossing);
    }
    for(const o of cell.humps){
      const s=o.road,span=o.flat+o.run;
      ctx.save();ctx.translate(o.x,o.z);ctx.rotate(Math.atan2(s.dz,s.dx));
      ctx.fillStyle='#25211d1d';
      ctx.fillRect(-span,-s.width*.5+.17,span*2,s.width-.34);
      const n=Math.floor((s.width-.53)/.29),step=(s.width-.53)/n;
      for(const dir of [-1,1]){
        for(let i=0;i<n;i++){
          ctx.fillStyle='#e3ded1bd';
          ctx.fillRect(dir*(span-.11-step*(i%2)),.265-s.width*.5+i*step,-dir*step,step);
        }
      }
      ctx.restore();
    }
    for(const {kind,road,left,right} of marks)if(kind==='crossing'){
      const {x,z,s}=road;
      // Only the north approach on Pugacheva and the fluorescent signs on
      // Frunze were marked by posts alone. No zebra on the side street.
      if(s.id===60228853||s.id===60228869&&x>-540||s.id===147248697&&x< -330||s.id===44948985&&x>-421&&x< -230)continue;
      ctx.save();ctx.translate(x,z);ctx.rotate(Math.atan2(s.dz,s.dx));
      if(s.id===201483133){
        ctx.fillStyle='#dedbcd';
        for(const d of [-1,1])ctx.fillRect(d*1.9,-.072,d*(s.apron?6.6:12.1),.144);
      }
      const width=left+right,whiteOnly=s.id===1004345736||s.id===201483134&&s.atStart>80||s.id===364460501||
        s.id===248990797||s.id===60228869;
      ctx.fillStyle='#77726b';ctx.fillRect(-2,-right,4,width);
      const n=Math.ceil((width-.3)/.48),step=(width-.3)/n;
      if(s.id===60228869&&x< -907)ctx.globalAlpha=.55;
      for(let i=0;i<n;i++){
        ctx.fillStyle=i%2?'#e7e5d6':s.level===0&&!whiteOnly?'#debc59':'#77726b';
        ctx.fillRect(-1.92,-right+.15+i*step,3.84,step);
      }
      ctx.restore();
    }
    for(const o of cell.solids){
      if(quality&&o.kind==='rail'){
        poly(o.p);ctx.lineWidth=.52;ctx.strokeStyle='#2820151d';ctx.stroke();
        ctx.lineWidth=.21;ctx.strokeStyle='#281c1757';ctx.stroke();
      }
      if(o.kind!=='house'&&o.kind!=='car')continue;
      poly(o.p);ctx.fillStyle='#47463e';ctx.fill();
      for(const w of (o.kind==='car'?[.75,.41,.19]:[3.4,1.45,.54])){
        ctx.lineWidth=w;ctx.strokeStyle='#1f181728';ctx.stroke();
      }
    }
    if(quality&&areas.some(o=>o.kind==='bor'))paintBorFloor(ctx,cell,quality);
    if(quality)for(const o of cell.props){
      if(!['tree','fir','globe','hedge','pole','topiary','lamp','bush','streetFlowers'].includes(o.kind))continue;
      const r=o.kind==='tree'||o.kind==='fir'?2.9:o.kind==='hedge'?.9:o.kind==='bush'&&o.wild?1.12:.56;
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
    const count=size/world.meshStep;
    const geo=new T.PlaneGeometry(size,size,count,count);
    geo.rotateX(-Math.PI/2);
    const p=geo.attributes.position;
    for(let i=0;i<p.count;i++){
      const x=cell.x+size/2+p.getX(i),z=cell.z+size/2+p.getZ(i);
      p.setXYZ(i,x,world.ground(x,z),z);
    }
    if(cell.humps.length||world.grids.some(g=>cell.x<g.X&&cell.x+size>g.x&&cell.z<g.Z&&cell.z+size>g.z))
      refineTerrain(T,world,geo,cell,count);
    geo.computeVertexNormals();
    const material=new T.MeshLambertMaterial({map:paint(cell,quality)});
    if(agrosnabRain(cell)||overpassRain(cell)||pineBayWet(cell)||dokWet(cell))material.onBeforeCompile=forecourtDetail;
    else if(cell.areas.some(o=>o.finish?.pond)||pineForkRain(cell))material.onBeforeCompile=pondDetail;
    else if(quality===2)material.onBeforeCompile=groundDetail;
    const mesh=new T.Mesh(geo,material);
    mesh.receiveShadow=quality>0;
    mesh.name='Поверхность городского квартала';
    return mesh;
  }
  return {create,paint};
}

// Short bevelled kerbs stop at the union of driveways, parking pockets and
// adjoining lanes. Derive their elevations from both ends of each unit so
// sloping streets do not produce floating or stair-stepped kerbs.
function drawStreetKerbs(batch,world,cell,quality){
  if(quality<1)return;
  const {roads,areas}=cell,terrains=areas.filter(o=>o.kind==='parking'||o.kind==='gravel');
  const lanes=roads.filter(s=>s.level<=3&&s.deck==null);
  const railways=roads.filter(s=>s.level===6&&!(s.flags&1));
  const x0=cell.x,z0=cell.z,x1=x0+world.tileSize,z1=z0+world.tileSize;
  function blocked(x,z,s){
    if(s.id===60228845&&z>1925&&z<1950){
      const [u,t]=streetGrill.local(x,z);
      if(u> -7.86&&u<3.52&&t<11)return true; // facing kerb and ramp belong to the shop
    }
    if(railways.length&&world.nearest(x,z,railways,()=>true)?.dist<2.53)return true;
    for(const r of lanes){
      if(r===s)continue;
      const radius=.055+r.width/2;
      if(Math.min(r.x,r.X)>x+radius||Math.max(r.x,r.X)<x-radius||
         Math.min(r.z,r.Z)>z+radius||Math.max(r.z,r.Z)<z-radius)continue;
      const a=x-r.x,b=z-r.z,t=Math.min(r.d,Math.max(0,a*r.dx+b*r.dz));
      if((a-t*r.dx)**2+(b-t*r.dz)**2<radius*radius)return true;
    }
    // Some mapped aprons stop a few decimetres short of the survey edge.
    // Test a point just inside the bay, too. Avoid a kerb across its mouth.
    const sign=Math.sign((x-s.x)*s.dz-(z-s.z)*s.dx);
    return terrains.some(o=>world.inPolygon(x,z,o.p)||
      world.inPolygon(x+s.dz*sign*.61,z-s.dx*sign*.61,o.p));
  }
  drawCurvedStreetKerbs(batch,world,cell,quality,terrains);
  drawMuseumKerbs(batch,world,cell);
  if(overpassRain(cell))drawSpanBeds(batch,world,cell,quality);
  for(const s of lanes){
    if(s.apron||s.openVerge||s.flags&1||s.level>=2&&!s.kerbed||s.interchange||s.id===160393867||s.id===201972170||s.id===201394133)continue;
    const central=Math.abs(s.x)<1200&&s.z<3000;
    if(!central&&s.level!==0)continue;
    const n=Math.max(1,Math.round(s.d*1.14)),unit=s.d/n;
    const painted=central&&s.z>-850&&s.id!==248990797&&s.id!==60228865&&s.id!==147248697&&s.id!==1549283405;
    const begin=Math.max(0,Math.floor(((x0-s.x)*s.dx+(z0-s.z)*s.dz-
      world.tileSize*(Math.max(0,-s.dx)+Math.max(0,-s.dz))-10)/unit));
    for(let k=begin;k<n;k++){
      const m=(k+.5)*unit,cx=s.x+s.dx*m,cz=s.z+s.dz*m;
      if(cx<x0-12||cx>x1+12||cz<z0-12||cz>z1+12||s.id===60228853&&m>14.27)continue;
      for(const side of [-1,1]){
        if(s.id===60228845&&side<0&&s.atStart+m>335&&s.atStart+m<607.7)continue;
        if(s.id===201483134&&(s.atStart+m>286||side>0&&s.atStart+m>55))continue;
        if(s.id===60228865&&Math.abs(s.atStart+m-40.72)<8.7||
          s.id===147248697&&s.atStart+m>54||s.id===44948985&&s.x>-421&&s.x< -230)continue;
        const inset=s.width/2+.102,dx=s.dz*side,dz=-s.dx*side;
        const cut=s.trim?.[side<0?0:1];
        const from=Math.max(k*unit,cut?.[0]??0),to=Math.min((k+1)*unit,cut?.[1]??s.d);
        if(to-from<.019)continue;
        const shift=(from+to)*.5-m;
        const x=cx+dx*inset+s.dx*shift,z=cz+dz*inset+s.dz*shift;
        if(x<x0||x>=x1||z<z0||z>=z1||blocked(x,z,s))continue;
        const h=(to-from)/2-.005,l=x-h*s.dx,b=z-h*s.dz,r=x+h*s.dx,f=z+h*s.dz;
        const y=world.surface(l,b),Y=world.surface(r,f);
        const point=(a,c,d)=>a?[r+dx*c,Y+d,f+dz*c]:[l+dx*c,y+d,b+dz*c];
        // A broken concrete lip runs past the lodge to the waiting area.
        const west=s.id===60228869&&cx< -824&&cx> -940;
        if(west&&side>0&&Math.sin((s.atStart+m)*1.253)>.57)continue;
        const plain=west||s.id===60228869&&side<0&&cx< -586&&cx> -678;
        const shade=painted&&!plain?(Math.round(s.atStart/.88)+k)%3?'#e1dfd5':'#47484a':'#b0a89a';
        const near=(a,b,c,d,light)=>batch.quad(point(0,a,b),point(1,a,b),
          point(1,c,d),point(0,c,d),shade,'',light);
        near(-.105,-.027,-.105,.096,.76);
        if(quality>1)near(-.105,.096,-.079,.126,.97);
        near(quality>1?-.079:-.105,.126,.098,.126,1);
        near(.098,.126,.098,-.021,.76);
      }
    }
  }
}

// Bind the small tyre grooves to the same entry points as their driveway.
// Work in metres and clip to the gravel, never paint over either road.
function paintMochalinaDrive(g,{start,end,seed},q){
  const [x,z]=start,[u,v]=end,w=Math.hypot(u-x,v-z);
  g.save();g.clip();g.translate(x,z);g.rotate(-Math.atan2(u-x,v-z));
  g.fillStyle='#50422c1b';g.fillRect(-4,0,8,w);
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  if(q)for(let j=0;j<w*23;j++){
    const s=rand()*6.222-3.111,d=rand()*w;
    g.beginPath();g.ellipse(s,d,.036+rand()*.29,.037+rand()*.136,rand()*3,0,Math.PI*2);
    g.fillStyle=j%3?'#3f2f2732':'#c6af8a67';g.fill();
  }
  const drift=.673*rand()-.34;
  for(const d of [-.743,.743]){
    g.beginPath();g.moveTo(d,0);
    g.bezierCurveTo(d+.18*drift,w*.429,d+drift,w*.798,d+drift*2,w);
    for(const [t,color] of [[.71,'#8864465e'],[.439,'#d7c6a674'],[.226,'#66504084']]){
      g.lineWidth=t;g.strokeStyle=color;g.stroke();
    }
    if(q>1){
      g.setLineDash([.071,.153]);g.strokeStyle='#4b372a3e';g.lineWidth=.178;g.stroke();g.setLineDash([]);
    }
  }
  g.restore();
}

// Long shallow pools have a measured perimeter. A four-corner bounding
// box still denotes an irregular oval, as on the older service roads.
function paintVergePool(g,points,q){
  let a=0,d=0;
  for(let i=0;i<points.length;i+=2){
    const j=(i+2)%points.length,u=points[j]-points[i],v=points[j+1]-points[i+1];
    if(u*u+v*v>d){d=u*u+v*v;a=Math.atan2(v,u)}
  }
  const c=Math.cos(a),s=Math.sin(a),[x,z]=points;
  const local=[];
  for(let i=0;i<points.length;i+=2){
    const u=points[i]-x,v=points[i+1]-z;
    local.push([u*c+v*s,v*c-u*s]);
  }
  const l=Math.min(...local.map(p=>p[0])),r=Math.max(...local.map(p=>p[0]));
  const b=Math.min(...local.map(p=>p[1])),f=Math.max(...local.map(p=>p[1]));
  g.save();g.translate(x,z);g.rotate(a);
  const wet=g.createLinearGradient(0,b,0,f);
  for(const [t,color] of [[0,'#38322a'],[.25,'#4e4b46'],[.59,'#6d7170'],[.8,'#898c87'],[1,'#423b2f']])
    wet.addColorStop(t,color);
  g.beginPath();
  const end=local.at(-1);
  g.moveTo((end[0]+local[0][0])*.5,(end[1]+local[0][1])*.5);
  for(let i=0;i<local.length;i++){
    const [u,v]=local[i],[w,h]=local[(i+1)%local.length];
    g.quadraticCurveTo(u,v,(u+w)*.5,(v+h)*.5);
  }
  g.closePath();
  g.lineWidth=.211;g.strokeStyle='#4f3e3090';g.stroke();g.fillStyle=wet;g.fill();
  if(q){
    g.clip();
    for(let i=0;i<(r-l)*11;i++){
      const u=l+(.511+.501*Math.cos(i*2.444+z))*(r-l),v=b+(.563+.414*Math.sin(i*3.017+x))*(f-b);
      g.fillStyle=i%4?'#ccd2ce3b':'#352c23a2';
      g.fillRect(u,v,.052+.116*(i%3),.028+(i%2)*.037);
    }
  }
  g.restore();
}

// Gate to shoulder. Keep an unbroken grass strip between the paired ruts.
// The noise is local to each plot so the tread continues across tile seams.
function paintWestRuts(g,{start,end,seed},q){
  const [x,z]=start,[u,v]=end,w=Math.hypot(u-x,v-z);
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  g.save();g.clip();g.translate(x,z);g.rotate(-Math.atan2(u-x,v-z));
  g.fillStyle='#50402424';g.fillRect(-3,0,6,w);
  const d=(rand()-.5)*.49,a=rand()*6.28;
  const cross=(s,t)=>s*(.798+.09*t)+Math.sin(a+t*7)*.07+d*Math.sin(4*t);
  for(const s of [-1,1]){
    g.beginPath();
    for(let i=0;i<34;i++){
      const t=i/33,b=cross(s,t);
      if(!i)g.moveTo(b,0);else g.lineTo(b,t*w);
    }
    for(const [r,color] of [[.79,'#7c6a426c'],[.56,'#775f42aa'],[.416,'#523c2aaf'],[.311,'#bd986998']]){
      g.lineWidth=r;g.strokeStyle=color;g.stroke();
    }
    if(q>1){
      g.setLineDash([.061,.132]);g.strokeStyle='#48371f6c';g.lineWidth=.21;g.stroke();g.setLineDash([]);
    }
    if(q)for(let j=0;j<w*16;j++){
      const t=rand(),mud=(rand()-.5)*.73,r=rand()*.106+.041;
      g.beginPath();g.ellipse(cross(s,t)+mud,t*w,r,.093+rand()*.24,rand()*.45-.23,0,Math.PI*2);
      g.fillStyle=j%3?'#3f2a233e':'#cfa77068';g.fill();
      if(j%21===5&&Math.abs(mud)<.196){
        g.fillStyle='#3c3430c7';g.fill();
        g.fillStyle='#8c8a83c9';g.fillRect(cross(s,t)+mud-.04,t*w-.058,.074,.157);
      }
    }
  }
  g.restore();
}

// Bare strip and remnants of the old field on the west side of 14К-3.
// Clip twice to keep all marks inside their source polygons at tile edges.
function paintForestVerge(g,{base,a,field},quality){
  g.save();g.clip();g.translate(...base);g.rotate(-a);
  let seed=field?1671:179;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  g.fillStyle=field?'#8f714357':'#563c3470';g.fillRect(914,-110,79,126);
  if(quality)for(let i=0;i<(field?892:1151);i++){
    const u=field?927+56*rand():919.67+11*rand(),v=field?-82+49*rand():-105+117*rand();
    g.fillStyle=field?(i%4?'#55432048':'#aba88163'):(i%4?'#49352940':'#b49a7e5d');
    g.beginPath();g.ellipse(u,v,.045+rand()*(field?.68:.33),.087+rand()*(field?1.771:.568),
      (rand()-.5)*.51,0,Math.PI*2);g.fill();
  }
  g.lineCap='round';
  if(!field){
    for(const [x,z,b,d,u,v] of [[926.49,13.418,925.991,-21.077,923.26,-57.021],
      [925.11,-8.25,925.502,-23.743,922.748,-31.199],[923.2,-61.448,923.96,-74.087,921.417,-95.51]]){
      for(const off of [-.815,.815]){
        g.beginPath();g.moveTo(x+off,z);
        g.quadraticCurveTo(b+off,d,u+off,v);
        for(const [w,c] of [[.783,'#3b2d2463'],[.427,'#8e775d85'],[.246,'#3823187c']]){
          g.strokeStyle=c;g.lineWidth=w;g.stroke();
        }
      }
    }
  }else if(quality){
    for(let i=0;i<31;i++){
      const u=938.7+i*1.14;
      g.beginPath();g.moveTo(u,-55.04);g.lineTo(u+3.13,-38.286);
      g.lineWidth=.68;g.strokeStyle=i%3?'#765a364a':'#40321929';g.stroke();
    }
  }
  g.restore();
}
