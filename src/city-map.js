'use strict';

function makeStreetMap(world,player,go,leave){
  const el=id=>document.getElementById(id);
  const panel=el('streetAtlas'),canvas=el('streetAtlasPlan'),mini=el('streetMini');
  const query=el('streetQuery'),results=el('streetResults'),scale=el('streetScale');
  const {names,limits}=world.survey;
  const normalize=s=>s.toLowerCase().replace(/ё/g,'е').replace(/(^|\s)(улица|ул\.?|дом|д\.)(?=\s)/g,' ')
    .replace(/[^а-яa-z0-9/]+/gi,' ').trim();
  const suggestions=[];
  for(const [name,list] of world.byName){
    const text=normalize(name);
    if(!text)continue;
    const length=list.reduce((v,s)=>v+s.d,0);
    let at=length/2,s;
    for(s of list){if(at<s.d)break;at-=s.d}
    suggestions.push({name,text,x:s.x+s.dx*at,z:s.z+s.dz*at,street:name});
  }
  for(const h of world.addresses){
    if(h.id===-406466363)continue; // Wing of school No. 4 shares its postal address.
    if(h.id===160393863)continue; // Use the museum entrance below.
    const street=names[h.key],name=street+', '+h.number+(h.id===1349756718?' · жилой дом':'');
    suggestions.push({name,text:normalize(name),x:h.label.x,z:h.label.z,street,front:h.front});
  }
  const shortcuts=[
    {name:'Ленина, 9 · начало прогулки',x:-.5,z:-3.9,a:-1.188},
    {...streetGrill.arrival},
    {name:'Кинотеатр «Космос»',x:-130,z:65,a:-2.28},
    {name:'Богдана Хмельницкого · к школе',x:-125,z:136,a:-2.19},
    {name:'Площадь у Дворца культуры',x:256,z:-45,a:-1.12},
    {name:'Ленина · к переулку Ломоносова',x:-207.64,z:184.08,a:-.725},
    {name:'Аллея Славы · вход из города',x:-325.51,z:341.49,a:.8466},
    {name:'Вечный огонь',x:-188.69,z:463.84,a:.8466},
    {name:'Поликлиника · Ленина, 46',x:-606.46,z:647.03,a:.8466},
    {name:'Площадь Ленина · администрация',x:-744.63,z:919.94,a:1.3731},
    {name:'Храм «Всех скорбящих Радость» · Ленина, 60а',x:-842.63,z:1286.35,a:1.29,pitch:-.24},
    {name:'Клуб «Айсберг» · Ленина, 57А',x:-902.11,z:1681.63,a:-1.7685,pitch:-.093},
    {name:'Тихвинский храм · Мочалина, 33',x:-2721.37,z:2519.78,a:-2.858,pitch:-.284},
    {name:'Супермаркет «Айсберг» · Мочалина, 144',x:-3149.85,z:2780.34,a:-.0359,pitch:.05},
    {name:'Дом с башней · Ленина, 74',x:-922.43,z:1747.93,a:1.6205,pitch:-.251},
    {name:'Бассейн «Дельфин» · Ленина, 69',x:-918.38,z:1754.86,a:-1.6685,pitch:-.101},
    {name:'Школа № 1 · улица Мичурина',x:-571.8,z:1387.85,a:1.2587,pitch:-.069},
    {name:'Стадион «Юность» · вход с Мичурина',x:-584.06,z:1542.32,a:1.3367,pitch:.009},
    {name:'Детский сад № 2 · улица Мичурина',x:-606.48,z:1788.29,a:1.2867,pitch:.017},
    {name:'Спортзал «Юность» · Железнодорожная, 5А',x:-441.86,z:1501.5,a:-.2413,pitch:-.12},
    {name:'Историко-художественный музей · Ленина, 93',x:-917.93,z:2668.55,a:-2.231,pitch:-.14}
  ];
  for(const q of shortcuts)q.text=normalize(q.name);
  let cx=player.x,cz=player.z,zoom=1,drag=null;
  function showResults(){
    const text=normalize(query.value);
    const list=text?suggestions.concat(shortcuts).filter(o=>o.text.includes(text))
      .sort((a,b)=>Number(b.text===text)-Number(a.text===text)||Number(b.text.startsWith(text))-Number(a.text.startsWith(text))||
        a.text.length-b.text.length||a.name.localeCompare(b.name,'ru',{numeric:true})).slice(0,40):shortcuts;
    results.replaceChildren();
    if(!list.length){
      const p=document.createElement('p');p.textContent='Такого адреса в карте нет. Выбери точку на плане.';results.append(p);
    }
    for(const entry of list){
      const button=document.createElement('button');
      button.type='button';button.textContent=entry.name;
      button.onclick=()=>{
        if(entry.a!==undefined)go(entry.x,entry.z,entry.a,undefined,entry.pitch);
        else jump(entry.x,entry.z,entry.street,entry.front);
      };
      results.append(button);
    }
    results.scrollTop=0;
  }
  function jump(x,z,street,front){
    const location=front?.loc||world.nearest(x,z,world.byName.get(street)||world.segments,s=>s.level<=3);
    if(!location)return;
    const {s}=location;
    const drive=world.lanePoint(s,location.t,1,player.ride);
    if(front&&!player.ride){
      const {x,z}=drive||location;
      go(x,z,Math.atan2(front.u-x,front.v-z),s.deck!=null,-.102);
    }else if(drive)go(drive.x,drive.z,drive.a,drive.deck);
    else go(location.x,location.z,Math.atan2(s.dx,s.dz),s.deck!=null);
  }
  function marker(g,x,z,a,mag){
    g.save();g.translate(x,z);g.rotate(-a);g.scale(mag,mag);
    g.strokeStyle='#fff7da';g.lineWidth=2.8;g.lineJoin='round';
    g.beginPath();g.moveTo(0,13);g.lineTo(-8,-9);g.lineTo(0,-5);g.lineTo(8,-9);g.closePath();
    g.fillStyle='#be532f';g.fill();g.stroke();g.restore();
  }
  function plot(ctx,w,h,x,z,m,small){
    const width=w/m,height=h/m;
    ctx.fillStyle=small?'#d1cdac':'#e7dfc7';ctx.fillRect(0,0,w,h);
    const cells=[],roads=new Set(),areas=new Set();
    const [x0,z0,x1,z1]=limits;
    const first=world.at(Math.max(x0-120,x-width/2-50),Math.max(z0-120,z-height/2-50));
    const last=world.at(Math.min(x1+120,x+width/2+50),Math.min(z1+120,z+height/2+50));
    for(let i=first.i;i<=last.i;i++)for(let j=first.j;j<=last.j;j++){
      const c=world.tile(i,j);cells.push(c);
      c.roads.forEach(s=>roads.add(s));c.areas.forEach(o=>areas.add(o));
    }
    ctx.save();ctx.translate(w/2,h/2);ctx.scale(m,m);ctx.translate(-x,-z);
    function poly(points){
      ctx.beginPath();ctx.moveTo(points[0],points[1]);
      for(let j=2;j<points.length;j+=2)ctx.lineTo(points[j],points[j+1]);
      ctx.closePath();ctx.fill();
    }
    ctx.lineJoin=ctx.lineCap='round';
    // Land cover may enclose a smaller lake or a clearing.
    for(const o of [...areas].sort((a,b)=>Number(a.kind==='water')-Number(b.kind==='water'))){
      ctx.fillStyle=({running:'#999481',gravel:'#b8ac90',paint:'#f9f0d7',water:'#71aaba',green:'#afbf8c',wood:'#95af79',bor:'#7d9d72',pine:'#86a374',wetland:'#9dac84',pitch:'#c3cf8f',square:'#dfbb88',
        sand:'#f3d9a8',parking:'#c8c0ab',puddle:'#8a8480',flowers:'#9e9561',pavers:'#dad0b9'})[o.kind];
      poly(o.p);
    }
    if(Math.abs(x+512)<width/2+74&&Math.abs(z-1627)<height/2+106)mapStadium(ctx,m);
    if(m>.38)for(const c of cells)for(const b of c.houses){
      ctx.fillStyle=b.id===60236649?'#ad5d40':b.id===-406466363?'#688683':b.levels>=3?'#ac8c75':'#b9a58b';
      if(b.passage)for(const wall of b.passage.walls)poly(wall);
      else poly(b.p);
    }
    const visible=[...roads].filter(s=>s.level<2||s.level===6||s.level<=3&&m>.23||m>1.3);
    // Draw the edge of the upper road after both sides of the lower one.
    const layers=[visible.filter(s=>s.deck==null),visible.filter(s=>s.deck!=null)];
    for(const layer of layers)for(const outline of [true,false]){
      for(const s of layer){
        const motorway=s.level===0,path=s.level>=4,track=s.level===6;
        if(outline&&path)continue;
        if(track)ctx.setLineDash([6/m,4/m]);
        ctx.strokeStyle=outline?'#b4a489':track?'#716756':motorway?'#ffe3a3':s.level===3?'#cabb95':path?'#f6ead1':'#fff9e6';
        ctx.lineWidth=Math.max(s.width,(motorway?3:path?.83:s.level===1?1.58:.75)/m)+(outline?1.7/m:0);
        ctx.beginPath();ctx.moveTo(s.x,s.z);ctx.lineTo(s.X,s.Z);ctx.stroke();
        if(track)ctx.setLineDash([]);
      }
    }
    if(m>.35)mapMuseumCircle(ctx,world.museum,x,z,width,height);
    ctx.restore();
    if(!small){
      const labels=[],used=new Set();
      ctx.font='600 12px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';
      for(const s of visible.sort((a,b)=>a.level-b.level||b.d-a.d)){
        if(!s.name||used.has(s.key)||s.level>2)continue;
        const u=(s.x+s.dx*s.d/2-x)*m+w/2,v=(s.z+s.dz*s.d/2-z)*m+h/2;
        if(u<44||u>w-48||v<18||v>h-22||s.d*m<42)continue;
        if(labels.some(([a,b])=>Math.abs(u-a)<139&&Math.abs(v-b)<64))continue;
        labels.push([u,v]);used.add(s.key);ctx.save();ctx.translate(u,v);
        let a=Math.atan2(s.dz,s.dx);if(Math.abs(a)>Math.PI/2)a+=Math.PI;
        ctx.rotate(a);ctx.lineWidth=3.1;ctx.strokeStyle='#f8efd9';ctx.fillStyle='#463d2d';
        ctx.strokeText(s.name,0,0);ctx.fillText(s.name,0,0);ctx.restore();
      }
      if(m>3){
        ctx.font='600 10px system-ui';ctx.fillStyle='#48301e';
        for(const cell of cells)for(const b of cell.houses){
          if(b.number)ctx.fillText(b.number,(b.label.x-x)*m+w/2,(b.label.z-z)*m+h/2);
        }
      }
    }
    marker(ctx,(player.x-x)*m+w/2,(player.z-z)*m+h/2,player.look,small?2:1.04);
  }
  function draw(){
    if(panel.hidden)return;
    const w=canvas.clientWidth,h=canvas.clientHeight,ratio=Math.min(devicePixelRatio,2);
    canvas.width=w*ratio;canvas.height=h*ratio;
    const ctx=canvas.getContext('2d');ctx.scale(ratio,ratio);
    plot(ctx,w,h,cx,cz,zoom,false);
    const step=[.5,1,2,5,10,20,50,100,200,500,1000,2000].find(v=>v*zoom>=55)||2000;
    scale.textContent=step<1000?step+' м':step/1000+' км';scale.style.width=step*zoom+'px';
  }
  let miniState='';
  function drawMini(){
    const key=[Math.round(player.x*2),Math.round(player.z*2),Math.round(player.look*32)].join(':');
    if(miniState===key)return;
    miniState=key;
    const ctx=mini.getContext('2d');
    plot(ctx,300,300,player.x,player.z,1.58,true);
    ctx.fillStyle='#233b30';ctx.font='bold 22px system-ui';ctx.textAlign='center';ctx.fillText('С',150,31);
  }
  function changeZoom(v,u=canvas.clientWidth/2,w=canvas.clientHeight/2){
    const prev=zoom;zoom=Math.max(.045,Math.min(11,zoom*v));
    cx+=(u-canvas.clientWidth/2)*(1/prev-1/zoom);cz+=(w-canvas.clientHeight/2)*(1/prev-1/zoom);
    draw();
  }
  function open(){
    panel.hidden=false;cx=player.x;cz=player.z;zoom=innerWidth<600?1.08:1.55;
    query.value='';showResults();draw();
    if(innerWidth>740)query.focus({preventScroll:true});
  }
  function close(){panel.hidden=true;drag=null;query.blur()}
  el('streetClose').onclick=leave;
  el('streetPlus').onclick=()=>changeZoom(1.7);
  el('streetMinus').onclick=()=>changeZoom(1/1.7);
  el('streetHere').onclick=()=>{cx=player.x;cz=player.z;zoom=1.6;draw()};
  canvas.onwheel=e=>{e.preventDefault();changeZoom(Math.exp(-e.deltaY*.002),e.clientX,e.clientY)};
  canvas.onpointerdown=e=>{
    if(drag||e.button!==0)return;
    drag={id:e.pointerId,x:e.clientX,z:e.clientY,cx,cz,moved:false};canvas.setPointerCapture(e.pointerId);
  };
  canvas.onpointermove=e=>{
    if(!drag||drag.id!==e.pointerId)return;
    const dx=e.clientX-drag.x,dz=e.clientY-drag.z;
    if(Math.hypot(dx,dz)>4)drag.moved=true;
    if(!drag.moved)return;
    cx=Math.min(limits[2],Math.max(limits[0],drag.cx-dx/zoom));
    cz=Math.min(limits[3],Math.max(limits[1],drag.cz-dz/zoom));draw();
  };
  canvas.onpointerup=e=>{
    if(!drag||drag.id!==e.pointerId)return;
    const click=!drag.moved;drag=null;
    if(click)jump(cx+(e.clientX-canvas.clientWidth/2)/zoom,cz+(e.clientY-canvas.clientHeight/2)/zoom);
  };
  canvas.onpointercancel=canvas.onlostpointercapture=()=>{drag=null};
  query.oninput=showResults;
  query.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();results.firstElementChild?.click()}};
  addEventListener('resize',draw);
  return {open,close,draw,drawMini,get active(){return !panel.hidden}};
}
