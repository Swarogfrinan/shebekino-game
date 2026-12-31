'use strict';

function makeStreetScene(world,detail,hooks){
  const {T,renderer,hero,body,legs,arms,sword,bike,sky,parkTrees,phone}=hooks;
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(60,1,.05,480);
  scene.fog=new T.Fog(0xc5c9c4,phone?85:121,phone?226:315);
  const clouds=sky.clone();clouds.material=sky.material.clone();
  clouds.material.uniforms.weatherCloud.value=1;
  clouds.material.uniforms.evening.value=0;
  clouds.material.uniforms.goldenHour.value=0;
  clouds.material.uniforms.weatherMist.value=.26;
  clouds.material.uniforms.reliefMap.value=sky.material.uniforms.reliefMap.value;
  scene.add(clouds,new T.HemisphereLight(0xf7faff,0xd3cfc1,2.36));
  const sun=new T.DirectionalLight(0xffeed9,1.26);
  const reach=phone?34:66,shadowSize=phone?768:2048;
  sun.castShadow=true;
  sun.shadow.mapSize.set(shadowSize,shadowSize);
  Object.assign(sun.shadow.camera,{left:-reach,right:reach,bottom:-reach,top:reach,near:1,far:215});
  sun.shadow.camera.updateProjectionMatrix();
  sun.shadow.normalBias=.035;sun.shadow.bias=-.00014;
  scene.add(sun,sun.target);
  let shadowX=Infinity,shadowZ=Infinity,invalidShadows=false;
  // Only the static architecture and planting cast full shadows. Snap the
  // light in blocks, so a moving camera does not trigger an extra pass.
  function streetShadows(x,z){
    if(invalidShadows&&!queue.length||Math.hypot(x-shadowX,z-shadowZ)>reach*.26){
      shadowX=x;shadowZ=z;
      const y=world.ground(x,z);
      sun.position.set(x-48,y+86,z+35);sun.target.position.set(x,y,z);
      sun.target.updateMatrixWorld();
      renderer.shadowMap.needsUpdate=true;
      invalidShadows=!!queue.length;
    }
  }
  const skyline=dokHorizon(T,scene,world);
  const palette=createStreetPalette(T);
  const trees=parkTrees.map(([aspect,m])=>{
    const tint=m.clone();tint.vertexColors=true;
    return [aspect,tint];
  });
  for(const path of ['assets/fir-left.png','assets/fir-right.png']){
    const map=new T.TextureLoader().load(path,()=>{pending=true});map.colorSpace=T.SRGBColorSpace;
    trees.push([.58,new T.MeshBasicMaterial({map,alphaTest:.32,side:T.DoubleSide,vertexColors:true})]);
  }
  // Reuse the same painted clusters as the original park. A Scots pine
  // has an open trunk and irregular crown quite unlike a spruce.
  for(const m of [...forestCrownMats,leafGoldMat]){
    const basic=new T.MeshBasicMaterial({map:m.map,alphaTest:m.alphaTest,side:T.DoubleSide,vertexColors:true});
    trees.push([1.37,basic]);
  }
  const ground=createStreetGround(T,world,renderer,phone);
  const cache=new Map(),size=world.tileSize;
  let pending=true,queue=[],previous='';
  function plant(cell){
    if(cell.planted)return;
    cell.planted=true;
    const valid=(x,z,radius)=>{
      if(world.at(x,z)!==cell||world.contact(x,z,radius))return false;
      // Check the edges of every nearby way. A narrow path may be the
      // closest centreline while a wide road occupies the same verge.
      for(const s of cell.roads){
        const t=Math.max(0,Math.min(s.d,(x-s.x)*s.dx+(z-s.z)*s.dz));
        if((x-s.x-t*s.dx)**2+(z-s.z-t*s.dz)**2<(s.width*.5+radius)**2)return false;
      }
      if(cell.areas.some(o=>!['green','wood','pine','bor'].includes(o.kind)&&world.inPolygon(x,z,o.p)))return false;
      return !cell.props.some(p=>(p.x-x)**2+(p.z-z)**2<radius*radius*12);
    };
    for(const s of cell.roads){
      if(s.deck!=null||s.apron||s.interchange||s.flags&1||s.level>1||s.d<.2)continue;
      const gap=s.level===0?9.5:10.4;
      for(let d=(gap-(s.atStart%gap))%gap;d<s.d;d+=gap){
        const x=s.x+d*s.dx,z=s.z+d*s.dz;
        const seed=Math.abs(Math.floor(x*43+z*79));
        // In the surveyed blocks the rows, openings and setbacks are explicit.
        const historic=x>-180&&x<34&&z>-30&&z<136||
          (s.name==='улица Ленина'&&z<2980&&x<278)||
          s.id===201972170||s.id===364460501||s.id===248990797||s.id===60228865||s.id===147248697||s.id===147248700||
          s.id===1549283405||s.id===201483112||s.id===147248703||s.id===60228845||
          s.id===44948985&&x>-421&&x< -230||s.id===201394133||s.id===248990141&&x>-675||s.id===201972157&&(x>-824||z>2950)||
          s.id===1549030969||s.id===1549030970||s.id===160468987&&x>-964||
          s.id===60228853||s.openVerge||s.id===457326478&&z>2014||s.id===60228869||s.id===160393868||s.id===154319945&&z>1940||
          s.id===60228843||s.id===992753201||s.id===992753202||
          s.id===160393867&&x>-1020||
          s.id===60082791&&z>683&&z<847||
          (s.id===201776844||s.id===201483113)&&x<-704&&x>-925||
          s.name==='переулок Ломоносова'&&z>=155||
          s.name==='улица Карла Маркса'&&z<7||
          s.name==='Московская улица'&&z>-127&&z<-31;
        for(const side of [-1,1]){
          const lamp=(Math.round((s.atStart+d)/gap)%4===0&&side===1);
          if(historic||(!lamp&&(seed+side)%5===0))continue;
          const offset=s.width*.5+1.23+(seed%7)*.127;
          const u=x+side*s.dz*offset,v=z-side*s.dx*offset;
          if(!valid(u,v,.68))continue;
          world.prop({kind:lamp?'lamp':'tree',x:u,z:v,a:Math.atan2(-side*s.dz,side*s.dx)});
        }
      }
    }
    const woods=cell.areas.filter(o=>o.kind==='wood'||o.kind==='pine'||o.kind==='bor');
    const bor=woods.filter(o=>o.kind==='bor');
    let seed=(Math.imul(cell.i,73856093)^Math.imul(cell.j,19349663))>>>0;
    const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
    if(woods.length)for(let i=0;i<(bor.length?450:152);i++){
      const x=cell.x+random()*size,z=cell.z+random()*size;
      const grove=(i<152?woods:bor).find(o=>world.inPolygon(x,z,o.p));
      if(!grove)continue;
      if(x> -2702&&x< -2252&&z>3372&&z<3790&&pineForkOpening(x,z,cell.roads,world.nearest))continue;
      if(x> -2536&&x< -2232&&z>3600&&z<3914&&agrosnabOpening(x,z))continue;
      if(x> -2320&&x< -2020&&z>3672&&z<3990&&overpassClearing(x,z))continue;
      if(x> -2220&&x< -1700&&z>3512&&z<3820&&pineBayOpening(x,z))continue;
      if(x> -1900&&x< -1368&&z>3220&&z<3708&&dokClearing(x,z))continue;
      if(grove.kind==='bor'){
        const lane=x< -3730&&x> -5670&&z>3090&&z<4620;
        if(lane&&pineLaneOpening(x,z))continue;
        if(x> -2770&&x< -2460&&z>3240&&z<3590&&pineTrailOpening(x,z))continue;
        const stand=Math.sin(.088*x+.029*z)*Math.cos(.13*z-.025*x);
        if(!valid(x,z,.838+stand*.135))continue;
        // An open bole, broken crowns and some much lower deciduous groups.
        const pine=random()<(lane?.795:.62)+stand*.31,birch=!pine&&random()<(lane?.18:.45);
        const height=pine?14.8+random()*6.41+stand*1.72:birch?10+random()*5.2:5.52+random()*5.76;
        if(i%8===0&&stand>.05){
          world.prop({kind:'bush',x,z,wild:true,height:.49+random()*1.27,bor:true});
        }else world.prop({kind:'tree',x,z,wild:true,pine,height,birch,bor:true,a:random()*6.28});
        continue;
      }
      if(!valid(x,z,1.03))continue;
      const pine=grove.kind==='pine'&&i%6!==0;
      world.prop({kind:pine||i%4?'tree':'fir',x,z,wild:true,pine,height:(pine?12:8)+random()*6});
    }
  }
  function load(cell,quality){
    const old=cache.get(cell.id);
    plant(cell);
    const batch=createStreetMesh(T,palette,trees);
    for(const h of cell.houses){
      const specific=detail.buildings.get(h.id);
      drawStreetBuilding(T,batch,world,h,specific||h.style||{},quality);
    }
    for(const prop of cell.props){
      if(!quality&&!prop.kind.startsWith('span')&&!prop.kind.startsWith('agro')&&!prop.kind.startsWith('pineFork')&&!prop.kind.startsWith('pineTrail')&&!prop.kind.startsWith('may')&&!prop.kind.startsWith('svc')&&!prop.kind.startsWith('tit')&&!['tree','fir','car','stop','kiosk','clinicTerrace','monument','granite','poplar','redStop','blueTent','crest','parishStairs','flatStop','shopStairs','melonTent','matchGoal','yunostStand','playersBench','stadiumScore','yardLight','bayRoof','stadiumGate','bayTin','cutAsh','schoolRail','rink','yardSwitch','gardenGates','yardPanel','newsStop','busGlass','poolStairs','poolShelter','clubHut','towerPipe','waterTower','fmTank','fmVat','fmReservoir','fmManifold','noticeShelter','vergeWall','bhzStop','bhzSchoolGate','bhzKiosk','bhzWall','heatMain','coopScreen','railPower','railSteps','railSkip','siteHoard','fruitShade','supplyYard','skipBlue','ivoryWall','yardAwning','yardArt','yardDrying','yardGym','yardSwing','stationGate','binsYard','tinHut','pipeBridge','rampSurface','pipeSupport','whiteGarage','yardRoller','lowBrick','aggregate','drinksCabinet','borWall','borSign','borPole','borBranch','borShed'].includes(prop.kind))continue;
      if(prop.kind==='car')batch.park(world,prop,()=>drawStreetProp(batch,world,prop,quality));
      else drawStreetProp(batch,world,prop,quality);
    }
    for(const mark of cell.marks){
      if(mark.kind!=='crossing'||!quality)continue;
      const {z,s}=mark.road;
      if(s.id===147248697&&mark.road.x< -330)continue;
      const fluorescent=s.id===1004345736||s.id===325356394&&s.atStart>1315||s.id===60228845&&z>1700||s.id===60228869&&mark.road.x>-540||s.id===154319938||s.id===201483133&&(z>650&&z<1655||z>2214&&z<2406||z>2570&&z<2601);
      for(const post of mark.posts)drawStreetProp(batch,world,{kind:'cross',...post,fluorescent},quality);
    }
    for(const s of cell.roads){
      if(s.deck==null&&!(s.flags&1)||world.at((s.x+s.X)/2,(s.z+s.Z)/2)!==cell)continue;
      if(s.deck!=null){drawStreetOverpass(batch,world,s,quality);continue}
      const n=Math.ceil(s.d/2.5),a=Math.atan2(-s.dz,s.dx);
      for(const sign of [-1,1])for(let i=0;i<n;i++){
        const d=s.d*(i+.5)/n,u=(s.width*.5+.42)*sign;
        drawStreetProp(batch,world,{kind:'rail',x:s.x+d*s.dx+u*s.dz,z:s.z+d*s.dz-u*s.dx,a,step:s.d/n},quality);
      }
    }
    if(quality)drawStreetTrack(batch,world,cell,quality);
    drawStreetKerbs(batch,world,cell,quality);
    const group=batch.finish(),land=ground.create(cell,quality);
    if(quality>0){
      group.traverse(mesh=>{
        if(!mesh.geometry)return;
        mesh.castShadow=true;mesh.receiveShadow=mesh.material===palette.material;
      });
      invalidShadows=true;
    }
    group.add(land);scene.add(group);
    if(old)unload(old);
    cache.set(cell.id,{cell,group,land,quality});
  }
  function unload({cell,group,land}){
    scene.remove(group);group.traverse(m=>m.geometry?.dispose());
    land.material.map.dispose();land.material.dispose();cache.delete(cell.id);
  }
  function stream(x,z,dt){
    const chk=Math.floor(x/12)+','+Math.floor(z/12);
    if(chk!==previous){
      previous=chk;
      const main=world.at(x,z),range=phone?3:4;
      queue=[];
      for(let i=main.i-range;i<=main.i+range;i++)for(let j=main.j-range;j<=main.j+range;j++){
        const cell=world.tile(i,j);
        const d=Math.hypot(Math.max(0,Math.abs(cell.x+size/2-x)-size/2),Math.max(0,Math.abs(cell.z+size/2-z)-size/2));
        if(d>scene.fog.far+20)continue;
        const old=cache.get(cell.id);
        const quality=d<(phone?28:51)?2:d<(phone?107:151)?1:0;
        if(!old||old.quality<quality||old.quality>quality&&d>(old.quality===2?93:185))queue.push({cell,d,quality});
      }
      queue.sort((a,b)=>a.d-b.d);
      for(const item of cache.values()){
        if(Math.hypot(item.cell.x+size/2-x,item.cell.z+size/2-z)>scene.fog.far+120)unload(item);
      }
    }
    const start=performance.now();
    // With software WebGL a full redraw can cost more than building a
    // dozen distant tiles. Batch more of those tiles on a slow frame.
    const budget=dt>.05?Math.min(22,dt*225):5;
    while(queue.length&&(queue[0].d<20||performance.now()-start<budget)){
      const {cell,quality}=queue.shift();load(cell,quality);pending=true;
    }
  }
  // The park and all quest state stay live in the original scene. Clone just
  // the two rigs and rescale their metre-based dimensions for this survey.
  function copy(root){
    const clone=root.clone(true),originals=[],look=new Map();
    root.traverse(o=>originals.push(o));
    let i=0;clone.traverse(o=>{look.set(originals[i++],o)});
    return {root:clone,get:o=>look.get(o)};
  }
  const dwarf=copy(hero),motor=copy(bike.root),rider=dwarf.root,bicycle=motor.root;
  const scale=1.88/(1.747-.016);
  rider.scale.setScalar(scale);bicycle.scale.set(-1,1,1);
  for(const rig of [rider,bicycle])rig.traverse(o=>{o.castShadow=false});
  dwarf.get(sword).visible=false;
  motor.get(bike.lamp).intensity=0;motor.get(bike.lens).visible=false;
  scene.add(rider,bicycle);
  const shadow=new T.Mesh(new T.CircleGeometry(1,30),new T.MeshBasicMaterial({
    transparent:true,opacity:.27,color:0x201c15,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2
  }));
  shadow.rotation.x=-Math.PI*.5;scene.add(shadow);
  const oven=createStreetOven(T,palette,world);
  scene.add(oven.stack);
  function pose(p,dt){
    const {x,z,a,ride}=p,u=Math.sin(a),v=Math.cos(a),first=p.first||p.shopView;
    const rig=ride?world.bikePlane(p):{y:world.travelHeight(p),pitch:0,roll:0},y=rig.y;
    bicycle.visible=ride;
    bicycle.rotation.set(rig.pitch,a,rig.roll,'YXZ');
    // Hub height .42 minus tire radius .397 in the shared motorcycle model.
    bicycle.position.set(x,y-.023,z);
    motor.get(bike.steering).rotation.y=p.steer*.42;
    for(const wheel of bike.wheels)motor.get(wheel).rotation.x=p.phase/.395;
    rider.visible=!first;
    rider.rotation.set(rig.pitch*.48,a,rig.roll*.64,'YXZ');
    rider.position.set(x-(ride?u*.19:0),y+(ride?.832-.49*scale+.19*Math.sin(rig.pitch):-.015),z-(ride?v*.19:0));
    const stride=p.walking?Math.sin(p.phase*2.9):0;
    const torso=dwarf.get(body);
    torso.position.y=ride?0:Math.abs(stride)*.04;
    torso.rotation.set(ride?.115:0,0,0);
    for(const i of [0,1]){
      const side=i*2-1;
      dwarf.get(legs[i]).rotation.set(ride?-.82:side*stride*.57,0,0);
      dwarf.get(arms[i]).rotation.set(ride?-1.28:-side*stride*.37,ride?side*.14:0,ride?side*.19:0);
    }
    shadow.position.set(x-(ride?.4*v:0),y+.041,z+(ride?.4*u:0));
    shadow.scale.set(ride?1.18:.57,ride?1.54:.42,1);shadow.rotation.z=a;
    shadow.visible=!first||ride;
    camera.aspect=innerWidth/innerHeight;
    camera.fov=first?(camera.aspect<1?75:71):58;
    camera.updateProjectionMatrix();
    const dx=Math.sin(p.look),dz=Math.cos(p.look);
    let boom=first?0:p.boom;
    if(!first){
      for(let d=.28;d<boom;d+=.22){
        const hit=world.contact(x-dx*d,z-dz*d,.17,p.deck);
        if(hit&&['house','pier','abutment'].includes(hit.kind)){boom=Math.max(.15,d-.3);break}
      }
    }
    if(!first&&boom<1.1){rider.visible=false;bicycle.visible=false}
    const eye=first?(ride?1.67:1.75):1.23;
    const reach=boom*Math.cos(p.pitch);
    camera.position.set(x-dx*reach,y+eye+boom*Math.sin(p.pitch),z-dz*reach);
    camera.rotation.set(-p.pitch,Math.PI+p.look,0,'YXZ');
  }
  function render(p,dt,changed=false){
    stream(p.x,p.z,dt);
    const uniform=clouds.material.uniforms.reliefReady;
    if(uniform.value!==sky.material.uniforms.reliefReady.value){uniform.value=sky.material.uniforms.reliefReady.value;pending=true}
    if(!oven.tick(p,dt)&&!changed&&!pending)return;
    pending=false;pose(p,dt);streetShadows(p.x,p.z);
    skyline(camera.position);
    renderer.render(scene,camera);
  }
  function release(){
    for(const item of cache.values())unload(item);
    queue=[];previous='';pending=true;shadowX=Infinity;
  }
  return {render,release,scene,camera,cache,rider,bicycle,
    invalidate(){pending=true},
    get ready(){return !pending&&!queue.length}
  };
}
