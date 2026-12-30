'use strict';

// The walk and the quest share a purse. Old, unseasoned portions remain
// available even after a legacy save has been reopened.
const grillMenu=(()=>{
  const cuts=[
    {name:'Окорочок',price:1,icon:'leg'},
    {name:'Половинка',price:2,icon:'half'},
    {name:'Целая курица',price:4,icon:'whole'}
  ];
  const spices=['Классический','Чесночный','Острый'];
  const recipes=cuts.flatMap((cut,i)=>spices.map((spice,j)=>({
    ...cut,spice,cut:i,flavour:j,hp:cut.price,key:'grilled'+i+j,
    item:cut.name+' '+['гриль','с чесноком','с перцем'][j]
  })));
  const list=purse=>recipes.filter(r=>purse[r.key]>0);
  function restore(purse,saved){
    purse.grillVisit=saved?.grillVisit===true;
    for(const {key} of recipes){
      const qty=saved?.[key];
      if(Number.isSafeInteger(qty)&&qty>0)purse[key]=qty;
    }
  }
  // The one-time welcome credit lets an explorer arriving directly via
  // #grill buy a first meal without starting combat. It survives mode changes.
  function visit(purse,save){
    if(purse.grillVisit)return 0;
    const credit=Math.min(4,Number.MAX_SAFE_INTEGER-purse.coins);
    purse.coins+=credit;purse.grillVisit=true;save();return credit;
  }
  function purchase(purse,save,id,quantity){
    const food=recipes.find(r=>r.key===id);
    if(!food||!Number.isInteger(quantity)||quantity<1||quantity>9)return null;
    const total=food.price*quantity,next=(purse[id]||0)+quantity;
    if(!Number.isSafeInteger(next)||total>purse.coins)return null;
    purse.coins-=total;purse[id]=next;save();
    return {food,total,quantity};
  }
  return {cuts,spices,recipes,list,restore,visit,purchase};
})();

function createGrillShop({player,purse,save,view,hud,reset,mount,getWorld}){
  const el=id=>document.getElementById(id);
  const bar=el('grillActions'),order=el('grillOrder'),door=el('grillLeave');
  const panel=el('grillSale'),receipt=el('grillReceipt'),form=el('grillChoose');
  const {local,a,indoor}=streetGrill;
  const {spices,recipes}=grillMenu,cutButtons=[...el('grillCuts').querySelectorAll('button')];
  const spiceButtons=[...el('grillSpices').querySelectorAll('button')];
  const pay=el('grillPay'),credit=el('grillBonus'),amount=el('grillAmount');
  const exit=el('grillDone'),closeButton=el('grillCancel');
  let qty=1,cut=1,taste=0,mode='',inside=false,path=null;
  const selected=()=>recipes[cut*spices.length+taste];
  const nCoins=n=>n+' '+(n%10===1&&n%100!==11?'монета':
    n%10>=2&&n%10<=4&&(n%100<12||n%100>14)?'монеты':'монет');
  const current=()=>local(player.x,player.z);
  function action(){
    const [u,t]=current();
    if(indoor(u,t))return player.ride?'':'menu';
    const porch=t>=0&&t<4.13&&u>=-.78&&u<3.86;
    const path=t>=3.37&&t<12.86&&u>=-5.3&&u<5.13;
    return porch||path?player.ride?'dismount':'enter':'';
  }
  function update(){
    const next=action();
    inside=next==='menu';
    const [u,t]=current();
    // Prevent the chase camera from being trapped under the canopy.
    player.shopView=!player.ride&&(inside||u>-.86&&u<3.58&&t>-.25&&t<2.2);
    hud.classList.toggle('insideGrill',inside);
    mode=next;
    bar.hidden=!mode||!!path||!panel.hidden;
    door.hidden=!inside;
    const label=mode==='menu'?'Выбрать курицу':mode==='dismount'?'Спешиться у магазина':'Войти в «Куры гриль»';
    if(order.firstElementChild.textContent!==label)order.firstElementChild.textContent=label;
  }
  function clear(){
    path=null;panel.hidden=true;bar.hidden=true;mode='';inside=false;player.shopView=false;
    hud.classList.remove('insideGrill','orderingGrill');
  }
  function close(){
    panel.hidden=true;hud.classList.remove('orderingGrill');
    reset();view.focus({preventScroll:true});update();
  }
  function walk(out){
    const waypoints=streetGrill.route(getWorld(),player,out);
    if(!waypoints.length)return;
    reset();
    path={out,waypoints};bar.hidden=true;
    view.focus({preventScroll:true});
  }
  function step(world,dt){
    if(!path)return false;
    const [x,z]=path.waypoints[0],dx=x-player.x,dz=z-player.z,d=Math.hypot(dx,dz);
    const target=a-(path.out?0:Math.PI),factor=1-Math.exp(-7.3*dt);
    player.look+=Math.atan2(Math.sin(target-player.look),Math.cos(target-player.look))*factor;
    player.pitch+=((path.out?.059:.155)-player.pitch)*factor;
    const k=Math.min(1,dt*3.28/Math.max(.00001,d));
    const X=player.x,Z=player.z;
    if(d>.001)world.advance(player,dx*k,dz*k);
    const travel=Math.hypot(X-player.x,Z-player.z);
    player.walking=travel>.0001;player.phase+=travel;player.a=player.look;
    if(d<.015||Math.hypot(player.x-x,player.z-z)<.013)path.waypoints.shift();
    else if(k>0&&travel<d*k*.1){path=null;player.walking=false;return true}
    if(!path.waypoints.length){player.walking=false;path=null}
    return true;
  }
  function paint(){
    const dish=selected(),cost=dish.price*qty,short=cost-purse.coins;
    cutButtons.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===cut)));
    spiceButtons.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===taste)));
    el('grillBalance').textContent=nCoins(purse.coins);
    amount.textContent=qty;
    el('grillLess').disabled=qty<=1;el('grillMore').disabled=qty>=9;
    pay.disabled=short>0;
    pay.textContent='Купить за '+nCoins(cost);
    el('grillMessage').textContent=short>0?'Не хватает монет. Их можно заработать за задания и победы во дворе.':
      'В сумке '+grillMenu.list(purse).reduce((n,j)=>n+purse[j.key],purse.chicken)+' шт.   ·   Еда восстанавливает здоровье в квестах';
    el('grillMessage').classList.toggle('short',short>0);
  }
  function choose(){
    receipt.hidden=true;form.hidden=false;qty=1;paint();
    cutButtons[cut].focus({preventScroll:true});panel.scrollTop=0;
  }
  function show(){
    if(action()!=='menu'||path)return;
    reset();bar.hidden=true;panel.hidden=false;hud.classList.add('orderingGrill');
    const welcome=grillMenu.visit(purse,save);
    credit.hidden=!welcome;
    credit.textContent=welcome?'+'+nCoins(welcome)+' за первый визит':'';
    cut=purse.coins>=2?1:0;choose();
  }
  function buy(){
    if(panel.hidden||form.hidden||action()!=='menu'||pay.disabled)return;
    const result=grillMenu.purchase(purse,save,selected().key,qty);
    if(!result){paint();return}
    const {food,total,quantity}=result;
    form.hidden=true;receipt.hidden=false;credit.hidden=true;
    el('grillBalance').textContent=nCoins(purse.coins);
    el('grillMeal').textContent=food.name+' × '+quantity;
    el('grillMarinade').textContent=food.spice+' маринад';
    el('grillTotal').textContent='−'+nCoins(total);
    el('grillStock').textContent='В сумке '+purse[food.key]+' шт.  ·  +'+food.hp+' ОЗ за порцию';
    exit.focus({preventScroll:true});panel.scrollTop=0;
  }
  function interact(){
    if(path||!panel.hidden)return;
    const state=action();
    if(state==='dismount')mount();
    else if(state==='enter')walk(false);
    else if(state==='menu')show();
  }
  function key(e){
    if(panel.hidden)return false;
    if(e.type==='keydown'){
      if(e.code==='Escape'){e.preventDefault();close()}
      else if(e.code==='Tab'){
        const buttons=[...panel.querySelectorAll('button:not(:disabled)')].filter(o=>o.offsetWidth);
        if(e.shiftKey&&document.activeElement===buttons[0]){e.preventDefault();buttons.at(-1).focus()}
        else if(!e.shiftKey&&document.activeElement===buttons.at(-1)){e.preventDefault();buttons[0].focus()}
      }else if(!form.hidden&&/^Digit[123]$/.test(e.code)){
        e.preventDefault();cut=Number(e.code.slice(-1))-1;paint();cutButtons[cut].focus();
      }else if(!form.hidden&&['ArrowLeft','ArrowRight'].includes(e.code)){
        e.preventDefault();const incr=e.code==='ArrowRight'?1:-1;
        if(spiceButtons.includes(e.target)){taste=(taste+incr+3)%3;paint();spiceButtons[taste].focus()}
        else{cut=(cut+incr+3)%3;paint();cutButtons[cut].focus()}
      }else if(e.repeat&&(e.code==='Enter'||e.code==='Space'))e.preventDefault();
    }
    return true;
  }
  cutButtons.forEach((b,i)=>{
    const item=grillMenu.cuts[i],label=document.createElement('strong'),meta=document.createElement('span');
    label.textContent=item.name;meta.textContent=item.price+' мон. · +'+item.price+' ОЗ';
    b.append(label,meta);b.onclick=()=>{cut=i;paint()};
  });
  spiceButtons.forEach((b,i)=>{b.textContent=spices[i];b.onclick=()=>{taste=i;paint()}});
  el('grillLess').onclick=()=>{qty=Math.max(1,qty-1);paint()};
  el('grillMore').onclick=()=>{qty=Math.min(9,qty+1);paint()};
  pay.onclick=buy;closeButton.onclick=exit.onclick=close;
  el('grillAgain').onclick=choose;
  order.onclick=interact;door.onclick=()=>{if(action()==='menu')walk(true)};
  panel.onclick=e=>{if(e.target===panel)close()};
  return {interact,clear,key,step,update,cancel(){path=null},get busy(){return !panel.hidden},
    get assisted(){return !!path},get inside(){return inside},get canMount(){return !player.shopView}};
}
