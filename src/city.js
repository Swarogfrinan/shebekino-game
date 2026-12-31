'use strict';

// Equal substeps avoid a tiny floating point remainder being mistaken
// for a blocked step at the end of a long frame.
function advanceShopWalk(shop,world,elapsed){
  const duration=Math.min(.5,elapsed),n=Math.ceil(duration*10);
  for(let i=0;i<n&&shop.assisted;i++)shop.step(world,duration/n);
}

function createStreetMode(hooks){
  const {view,dialog,keys,held,clearInput,phone,runTouch}=hooks;
  const get=id=>document.getElementById(id);
  const hud=get('streetHUD'),rideButton=get('streetRide'),cameraButton=get('streetCamera');
  const label=get('streetName'),info=get('streetNext'),hint=get('streetHint');
  const player={x:0,z:0,a:-1.18,look:-1.18,pitch:.092,boom:4.7,
    speed:0,ride:false,walking:false,phase:0,steer:0,first:true,shopView:false};
  const shop=createGrillShop({player,purse:hooks.purse,save:hooks.savePurse,view,hud,reset,mount,getWorld:()=>world});
  let active=false,world,scene,atlas,changed=true,last=0,drag=null,noticeUntil=0;
  const clamp=(n,a,b)=>Math.max(a,Math.min(n,b));
  function reset(){
    clearInput();last=0;drag=null;player.speed=player.steer=0;player.walking=false;changed=true;
  }
  function status(text){
    noticeUntil=performance.now()+2600;hint.textContent=text;
  }
  function focus(){view.focus({preventScroll:true})}
  function updateButtons(){
    const p=player;
    cameraButton.textContent=p.first?'Вид сзади':'От первого лица';
    rideButton.textContent=p.ride?'Пешком':'На «Урал»';
    cameraButton.setAttribute('aria-pressed',String(!p.first));
    rideButton.setAttribute('aria-pressed',String(p.ride));
    document.body.classList.toggle('streetsRiding',p.ride);
  }
  let coldExit=false,leaving=false;
  function begin(){
    if(active)return;
    if(!world){
      const detail=shebekinoStreetDetails();
      world=createStreetWorld(townSurvey,detail);
      scene=makeStreetScene(world,detail,hooks);
      atlas=makeStreetMap(world,player,go,toggleMap);
    }
    coldExit=!document.documentElement.classList.contains('gameReady');
    active=true;
    if(dialog.open)dialog.close();
    reset();hooks.onEnter();
    document.body.classList.add('streets');
    document.documentElement.classList.add('gameReady');
    hud.hidden=false;updateButtons();focus();
  }
  function end(){
    if(!active||leaving)return;
    reset();atlas.close();shop.clear();
    if(!coldExit){finishExit();return}
    // A direct #city visit defers the first render of the quest until now.
    // Present a frame with the status before compiling the other scene.
    leaving=true;
    hint.textContent='Загружаем квесты…';
    hud.classList.add('leaving');
    requestAnimationFrame(()=>requestAnimationFrame(finishExit));
  }
  function finishExit(){
    active=false;leaving=false;reset();scene.release();hud.hidden=true;
    hud.classList.remove('leaving');hint.textContent='';noticeUntil=0;
    document.body.classList.remove('streets','streetsRiding');
    hooks.onExit();focus();
  }
  function toggleMap(){
    if(!active||leaving||shop.busy)return;
    shop.cancel();reset();
    if(atlas.active){atlas.close();focus()}else atlas.open();
  }
  function setView(){
    if(shop.busy||shop.inside)return;
    player.first=!player.first;player.pitch=player.first?.045:.21;
    updateButtons();focus();changed=true;
  }
  function openSpot(x,z,a,ride,deck){
    for(const delta of [0,.5,-.5,1,-1,2,-2,3,-3,5,-5,9,-9,14,-14]){
      const u=x+Math.sin(a)*delta,v=z+Math.cos(a)*delta;
      const upper=deck&&!!world.deckAt(u,v);
      if(!world.hit(u,v,a,ride,0,upper))return {x:u,z:v,a,deck:upper};
    }
    return null;
  }
  function mount(){
    if(!shop.canMount||shop.busy||shop.assisted)return;
    const p=player,ride=!p.ride,a=ride?p.look:p.a;
    const pos=openSpot(p.x,p.z,a,ride,p.deck);
    if(!pos||Math.hypot(p.x-pos.x,p.z-pos.z)>1.05){
      status('Для коляски нужно чуть больше места');return;
    }
    reset();Object.assign(p,pos,{ride,look:a});
    updateButtons();focus();
  }
  function go(x,z,a,deck=world.nearest(x,z)?.s.deck!=null,pitch=.055){
    const pos=openSpot(x,z,a,player.ride,deck);
    if(!pos){get('atlasHelp').textContent='Здесь тесно. Выбери соседнюю улицу.';return false}
    shop.clear();reset();scene.invalidate();Object.assign(player,pos,{look:a,pitch:player.first?pitch:.21});atlas.close();focus();
    return true;
  }
  function visitGrill(){
    begin();
    const {x,z,a,pitch}=streetGrill.arrival;
    player.ride=false;player.first=true;updateButtons();go(x,z,a,false,pitch);
  }
  function move(dt,elapsed){
    const p=player,f=hooks.forwardInput(),a=hooks.strafeInput(),turn=Number(held('KeyQ'))-Number(held('KeyX'));
    if(shop.assisted){
      if(a||f||turn||drag)shop.cancel();
      else{
        // A slow frame should not turn a short walk to the till into a
        // crawl. Keep collision sweeps small and stop at the last waypoint.
        advanceShopWalk(shop,world,elapsed);
        changed=true;return;
      }
    }
    const prev=p.walking;
    p.look+=turn*dt*1.76;
    p.walking=false;
    if(p.ride){
      const throttle=f*(f<0?4.1:18.9),rate=!f?6.6:p.speed*f<0?13:5.8;
      p.speed+=clamp(throttle-p.speed,-dt*rate,dt*rate);
      p.steer+=(a-p.steer)*(1-Math.exp(-9*dt));
      if(Math.abs(p.speed)<.002&&!a&&!f&&!turn&&Math.abs(p.steer)<.01)return;
      const d=p.speed*dt,angle=-p.steer*d*.48/(1+Math.abs(p.speed)*.105);
      const old=p.a;
      if(!world.advance(p,Math.sin(old+angle/2)*d,Math.cos(old+angle/2)*d,angle))p.speed=0;
      if(!drag&&!turn&&Math.abs(p.speed)>.025){
        p.look+=p.a-old;
        p.look+=Math.atan2(Math.sin(p.a-p.look),Math.cos(p.a-p.look))*(1-Math.exp(-4.6*dt));
      }
      p.phase+=d;
    }else if(a||f){
      const speed=(held('ShiftLeft','ShiftRight')||runTouch.getAttribute('aria-pressed')==='true'?5.4:1.75);
      const step=speed*dt/Math.max(1,Math.hypot(a,f));
      const u=Math.sin(p.look),v=Math.cos(p.look);
      const dx=(f*u-a*v)*step,dz=(f*v+a*u)*step;
      const oldX=p.x,oldZ=p.z;
      world.advance(p,dx,dz);
      const dist=Math.hypot(p.x-oldX,p.z-oldZ);
      p.phase+=dist;p.walking=dist>.0001;
      const angle=Math.atan2(dx,dz);
      p.a+=Math.atan2(Math.sin(angle-p.a),Math.cos(angle-p.a))*(1-Math.exp(-17*dt));
    }else if(!prev&&!turn)return;
    changed=true;
  }
  function describe(now){
    const p=player,cell=world.at(p.x,p.z);
    const closest=world.nearest(p.x,p.z,cell.roads,s=>s.name&&s.level<4&&s.deck==null);
    const local=world.nearest(p.x,p.z);
    const name=closest&&closest.dist<44?closest.s.name:local&&local.dist<15?'Проезд':'Шебекино';
    const match=closest&&world.numberAt(p.x,p.z,p.look,closest.s);
    let number=match?', '+match:'';
    if(name==='улица Ленина'&&Math.hypot(p.x,p.z)<7)number=', 8 и 9';
    let street=name[0].toUpperCase()+name.slice(1)+(closest&&closest.dist<44?number:'');
    street=p.deck?'Путепровод 14К-3':world.areaName(p.x,p.z)||street;
    if(label.textContent!==street)label.textContent=street;
    const compass=['Ю','ЮВ','В','СВ','С','СЗ','З','ЮЗ'][((Math.round(p.look*4/Math.PI)%8)+8)%8];
    const txt=compass+'  ·  '+(p.ride?Math.round(Math.abs(p.speed)*3.6)+' км/ч':'Пешком')+'  ·  1:1';
    if(info.textContent!==txt)info.textContent=txt;
    if(now>noticeUntil){
      const help=phone?'':(p.ride?'WASD — ехать':'WASD — идти · Shift — бег')+'  ·  Мышь — обзор  ·  M — карта';
      if(hint.textContent!==help)hint.textContent=help;
    }
    atlas.drawMini();
  }
  function frame(now){
    if(!active||leaving||atlas.active||shop.busy)return;
    const elapsed=last?Math.max(0,(now-last)/1000):0,dt=Math.min(.1,elapsed);last=now;
    move(dt,elapsed);if(changed)shop.update();scene.render(player,dt,changed);
    if(changed||noticeUntil&&now>noticeUntil){
      describe(now);if(now>noticeUntil)noticeUntil=0;
    }
    changed=false;
  }
  const motion=/^(Arrow(Up|Down|Left|Right)|Key[WASDQX]|Shift(Left|Right))$/;
  function key(e){
    if(leaving){e.stopImmediatePropagation();return}
    if(!active||e.ctrlKey||e.altKey||e.metaKey)return;
    if(shop.key(e)){e.stopImmediatePropagation();return}
    const down=e.type==='keydown';
    if(atlas.active&&e.code!=='Escape'&&(e.target===get('streetQuery')||e.code!=='KeyM')){
      // Allow typing and the search field's Enter handler, isolate the quest controls.
      return;
    }
    if((e.code==='Space'||e.code==='Enter'||e.code==='Tab')&&e.target.closest?.('button'))return;
    e.stopImmediatePropagation();
    if(motion.test(e.code)){
      e.preventDefault();if(down)keys.add(e.code);else keys.delete(e.code);
    }else if(down&&!e.repeat){
      const action={Escape:atlas.active?toggleMap:end,KeyM:toggleMap,KeyC:setView,KeyE:mount,KeyF:shop.interact,KeyJ:shop.interact}[e.code];
      if(action){e.preventDefault();action()}
    }
  }
  for(const type of ['keydown','keyup']){
    addEventListener(type,key,true);
    hud.addEventListener(type,e=>{if(active)e.stopPropagation()});
  }
  view.addEventListener('pointerdown',e=>{
    if(!active)return;
    e.stopImmediatePropagation();
    if(shop.busy||drag||e.button!==0)return;
    shop.cancel();
    drag={id:e.pointerId,x:e.clientX,y:e.clientY};view.setPointerCapture(e.pointerId);focus();
  },true);
  view.addEventListener('pointermove',e=>{
    if(!active||!drag||e.pointerId!==drag.id)return;
    e.stopImmediatePropagation();
    player.look-=(e.clientX-drag.x)*(phone?.006:.0044);
    player.pitch=clamp(player.pitch+(e.clientY-drag.y)*.0042,player.first?-1.31:-.085,player.first?1.26:1.06);
    drag.x=e.clientX;drag.y=e.clientY;changed=true;
  },true);
  for(const type of ['pointerup','pointercancel','lostpointercapture'])view.addEventListener(type,e=>{
    if(active&&drag?.id===e.pointerId){drag=null;e.stopImmediatePropagation()}
  },true);
  view.addEventListener('wheel',e=>{
    if(!active)return;
    e.preventDefault();e.stopImmediatePropagation();
    player.boom=clamp(player.boom+.008*e.deltaY,2.7,8.5);changed=true;
  },{capture:true,passive:false});
  addEventListener('resize',()=>{changed=true});
  addEventListener('blur',()=>{if(active)reset()});
  document.addEventListener('visibilitychange',()=>{if(active)reset()});
  view.addEventListener('webglcontextrestored',()=>{
    if(active){document.documentElement.classList.add('gameReady');changed=true}
  });
  get('enterStreets').onclick=begin;get('leaveStreets').onclick=end;
  get('streetCompass').onclick=toggleMap;rideButton.onclick=mount;cameraButton.onclick=setView;
  if(location.hash==='#grill')requestAnimationFrame(visitGrill);
  else if(location.hash==='#city'||new URLSearchParams(location.search).has('city'))requestAnimationFrame(begin);
  return {begin,end,frame,go,visitGrill,player,get active(){return active},get world(){return world},get scene(){return scene}};
}
