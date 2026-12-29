'use strict';

// Shared, locally drawn atlas. Geometry is merged per block, not per window.
// Cell 0 is white for vertex-coloured solids. Other cells include their own
// recess shade, frame, reflections and a small border for linear filtering.
function createStreetPalette(T){
  const c=document.createElement('canvas'),g=c.getContext('2d');
  c.width=c.height=2048;
  const slots=new Map();
  let n=0;
  function paint(name,w,h,fn,atX,atY){
    const x=atX??n%16*128,y=atY??Math.floor(n/16)*128;
    if(atX===undefined)n++;
    g.save();g.translate(x,y);
    g.beginPath();g.rect(0,0,w,h);g.clip();
    fn(w,h);
    g.restore();
    slots.set(name,[(x+2)/2048,1-(y+h-2)/2048,(x+w-2)/2048,1-(y+2)/2048]);
  }
  function rect(x,y,w,h,color){g.fillStyle=color;g.fillRect(x,y,w,h)}
  function vertical(x,y,w,h,a,b){
    const grad=g.createLinearGradient(0,y,0,y+h);
    grad.addColorStop(0,a);grad.addColorStop(1,b);rect(x,y,w,h,grad);
  }
  function text(s,x,y,size,color,limit,font='Arial'){
    g.textAlign='center';g.textBaseline='middle';g.font='bold '+size+'px '+font;
    g.fillStyle=color;g.fillText(s,x,y,limit);
  }
  function circle(x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill()}
  paint('',128,128,()=>rect(0,0,128,128,'#ffffff'));
  for(let i=0;i<8;i++)paint('window'+i,128,128,()=>{
    rect(0,0,128,128,'#716960');
    rect(5,5,120,121,i===6?'#77594d':'#e9e9de');
    vertical(11,11,108,105,i%2?'#8597a1':'#6d7f87',i%3?'#293940':'#536066');
    g.fillStyle='#d5e0dc35';g.beginPath();g.moveTo(11,11);g.lineTo(115,11);
    g.lineTo(114,20);g.lineTo(11,75);g.fill();
    if(i===2||i===4||i===7)for(let k=0;k<8;k++)rect(12+4*k,13,4,102,k%2?'#bbc2ba99':'#d7cdbda0');
    const t=i===6?'#95715a':'#e6e5d9';
    if(i===3||i===5){rect(45,10,5,107,t);rect(81,10,5,107,t)}
    else rect(i===1?73:58,10,6,107,t);
    if(i>2)rect(10,36,110,5,t);
    rect(3,121,123,6,'#f8f6e8');
  });
  paint('door',128,128,()=>{
    rect(0,0,128,128,'#453f3a');rect(6,5,116,123,'#dcdace');
    for(let i=0;i<2;i++){
      vertical(11+56*i,9,50,106,'#68838b','#202c2e');
      rect(53+16*i,56,4,21,'#dddac9');
    }
    rect(5,33,117,4,'#ece8da');
  });
  paint('garage',128,128,()=>{
    rect(0,0,128,128,'#443e39');vertical(6,6,116,122,'#534f49','#888782');
    for(let i=8;i<128;i+=4)rect(6,i,116,1,'#302e2e');
  });
  paint('balcony',128,128,()=>{
    vertical(0,0,128,128,'#abaea7','#e7e7e0');
    for(let x=0;x<128;x+=6)rect(x,0,1.8,128,'#80868188');
    rect(0,7,128,4,'#f2f0e5');rect(0,116,128,4,'#939793');
  });
  paint('brick',128,128,()=>{
    rect(0,0,128,128,'#fffdf9');
    for(let y=0;y<128;y+=8){
      rect(0,y,128,1,'#d7d1ca');
      for(let x=y%16?0:12;x<128;x+=24)rect(x,y,1,8,'#e1dcd5');
    }
  });
  paint('school',128,128,()=>{
    vertical(0,0,128,128,'#d1cfc3','#f0ece1');
    g.fillStyle='#605959';g.beginPath();g.arc(64,46,34,Math.PI,0);g.lineTo(98,120);g.lineTo(30,120);g.fill();
    g.fillStyle='#a5bbc4';g.beginPath();g.arc(64,46,28,Math.PI,0);g.lineTo(92,114);g.lineTo(36,114);g.fill();
    rect(62,17,4,98,'#675d5d');rect(31,43,66,5,'#675d5d');rect(32,79,64,3,'#696361');
  });
  paint('ac',128,128,()=>{
    rect(0,0,128,128,'#d0cfc9');circle(78,61,44,'#4e5559');
    for(let i=15;i<108;i+=6)rect(25,i,101,2,'#acb0af');rect(3,8,27,9,'#788d95');
  });
  paint('forty',128,128,()=>{
    rect(0,0,128,128,'#eaeceb');circle(64,64,61,'#aa1c22');circle(64,64,53,'white');
    text('40',64,69,67,'#132128',101);
  });
  function triangle(x,y,r,color){
    g.beginPath();g.moveTo(x,y-r*.98);g.lineTo(x+r,y+r*.86);g.lineTo(x-r,y+r*.86);g.closePath();g.fillStyle=color;g.fill();
  }
  for(const name of ['cross','bump','children'])paint(name,128,128,()=>{
    rect(0,0,128,128,name==='cross'?'#204f8e':'#d8d6ca');
    if(name!=='cross')triangle(64,64,62,'#bb2420');
    triangle(64,64,name==='cross'?58:49,'#faf9ef');
    if(name==='bump'){g.fillStyle='#16252c';g.beginPath();g.ellipse(64,100,26,14,0,Math.PI,Math.PI*2);g.fill()}
    else{
      for(const x of (name==='children'?[53,77]:[63])){
        const y=name==='children'?56:46;
        circle(x+3,y,6,'#0e2031');g.beginPath();g.moveTo(x+3,y+8);g.lineTo(x-3,y+25);
        g.lineTo(x-15,y+39);g.moveTo(x-3,y+25);g.lineTo(x+12,y+40);g.moveTo(x-11,y+19);
        g.lineTo(x,y+9);g.lineTo(x+13,y+20);g.lineWidth=5;g.strokeStyle='#142530';g.stroke();
      }
      if(name==='cross')for(let x=26;x<=95;x+=14)rect(x,96,10,6,'#1b2431');
    }
  });
  paint('poster',128,128,()=>{
    vertical(0,0,128,128,'#193141','#37627b');circle(63,68,35,'#c7c4a0');circle(77,59,32,'#172632');
    for(let i=0;i<24;i++)circle((i*37)%120,i*i%100,1,'#fff5b4');
    text('ГРАВИТАЦИЯ',64,113,13,'#fff5cb',118);
  });
  paint('poster2',128,128,()=>{
    vertical(0,0,128,128,'#b07556','#452f38');
    for(const i of [45,80]){circle(i,47-(i%3)*6,14,'#dbc295');circle(i,92,24,'#1a2833')}
    text('ВЕЧЕР В КИНО',64,113,13,'#fff2c8',119);
  });
  const panels=[
    ['ДЕНЬГИ СРАЗУ','#308a82','white'],['ДИКСИС','#be403a','white'],['ЭЛСИ','#265580','white'],
    ['КОЖА И МЕХА','#964a3b','white'],['ЗОЛОТО  ЧАСЫ','#bb4232','#ffde79'],['НОТАРИУС','#944439','white'],
    ['Акварель','#805d8b','white'],['ЕВРОСЕТЬ','#f3c52f','#292627'],['АПТЕКА','#3a8959','white'],['СТОМАТОЛОГИЯ','#eae9d9','#287259'],
    ['САЛОН КРАСОТЫ','#77333f','#fae2ad'],['МТС','#c42e2e','white'],['СВЯЗНОЙ','#585c5f','white'],
    ['Ригла','#1e9455','white'],['СБЕРБАНК','#efede0','#2c7556'],['Магазин','#578a6c','white'],
    ['МЕБЕЛЬ','#29598b','white'],['АЙСБЕРГ','#e5e9e9','#315683'],['Билайн','#f4e3a9','#201d20'],
    ['ДАМСКОЕ СЧАСТЬЕ','#f5eee7','#9c2935'],['КОСМОС','#505d64','#fa5737'],['К И Н О Т Е А Т Р','#fff1d3','#a8372c'],
    ['РОСПЕЧАТЬ','#294e78','white'],['Б. ХМЕЛЬНИЦКОГО','#eceadf','#233444'],['ШКОЛА № 4','#255790','white'],
    ['ЖЕНСКАЯ ОДЕЖДА','#f5ece6','#922739'],['ЛОМБАРД','#7f2826','#ffc433'],['ВНИМАНИЕ','#e2ae27','#282726']
  ];
  let count=0;
  function sign(s,bg,fg){
    if(slots.has(s))return;
    if(count>=112)throw new Error('Street sign atlas full');
    const x=(count%4)*512,y=256+Math.floor(count/4)*64;count++;
    paint(s,512,64,()=>{
      rect(0,0,512,64,bg);
      if(s==='СВЯЗНОЙ')['#00a4ae','#fb8954','#d2556d','#baeb6b','#656596'].forEach((c,i)=>rect(i*102,54,102,10,c));
      text(s,256,33,s.length<8?53:43,fg,482,s.includes('СЧАСТЬЕ')?'Georgia':'Arial');
    },x,y);
  }
  panels.forEach(p=>sign(...p));
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
  const material=new T.MeshBasicMaterial({map,vertexColors:true,side:T.DoubleSide});
  const colorCache=new Map();
  function color(hex){
    if(!colorCache.has(hex))colorCache.set(hex,new T.Color(hex));
    return colorCache.get(hex);
  }
  return {material,slots,color,sign,refresh(){map.needsUpdate=true}};
}

function createStreetMesh(T,palette,trees){
  const vertices=[],uv=[],rgb=[],elements=[],flats=new Map(),group=new T.Group();
  function vertex(p,s,t,c,f){
    vertices.push(...p);uv.push(s,t);rgb.push(c.r*f,c.g*f,c.b*f);
  }
  // Quad order is bottom left, bottom right, top right, top left.
  function quad(a,b,c,d,hex,m='',light=1){
    const idx=vertices.length/3,colour=palette.color(hex);
    const [u,v,U,V]=palette.slots.get(m)||palette.slots.get('');
    vertex(a,u,v,colour,light);vertex(b,U,v,colour,light);
    vertex(c,U,V,colour,light);vertex(d,u,V,colour,light);
    elements.push(idx,idx+1,idx+2,idx,idx+2,idx+3);
  }
  function tri(a,b,c,hex,light){
    const idx=vertices.length/3,col=palette.color(hex);
    for(const p of [a,b,c])vertex(p,.028,.97,col,light);
    elements.push(idx,idx+1,idx+2);
  }
  const shade=(dx,dz)=>.77+.13*dz-.13*dx;
  function frame(x,y,z,a=0){
    const u=Math.cos(a),v=Math.sin(a),s=shade(v,u);
    const p=(w,h,t=0)=>[x+w*u+t*v,y+h,z-w*v+t*u];
    function plane(w,h,t,width,height,color,m='',light=s){
      const l=w-width/2,r=w+width/2;
      quad(p(l,h,t),p(r,h,t),p(r,h+height,t),p(l,h+height,t),color,m,light);
    }
    function box(w,h,t,width,height,depth,hex,m=''){
      const l=w-width/2,r=w+width/2,f=t+depth/2,b=t-depth/2,H=h+height;
      plane(w,h,f,width,height,hex,m);
      plane(w,h,b,width,height,hex,m,shade(-v,-u));
      quad(p(r,h,f),p(r,h,b),p(r,H,b),p(r,H,f),hex,'',shade(u,-v));
      quad(p(l,h,b),p(l,h,f),p(l,H,f),p(l,H,b),hex,'',shade(-u,v));
      quad(p(l,H,f),p(r,H,f),p(r,H,b),p(l,H,b),hex,'',1.05);
      quad(p(l,h,b),p(r,h,b),p(r,h,f),p(l,h,f),hex,'',.46);
    }
    function disk(w,h,t,rad,hex,light=.8,N=12){
      const center=p(w,h,t);
      for(let i=0;i<N;i++){
        const a=i*2*Math.PI/N,b=(i+1)*2*Math.PI/N;
        tri(center,p(w+Math.sin(a)*rad,h+Math.cos(a)*rad,t),p(w+Math.sin(b)*rad,h+Math.cos(b)*rad,t),hex,light);
      }
    }
    function post(w,h,t,rad,height,hex,rTop=rad,N=6){
      for(let i=0;i<N;i++){
        const a=i*2*Math.PI/N,b=(i+1)*2*Math.PI/N;
        const pt=(q,r,Y)=>p(w+Math.sin(q)*r,Y,t+Math.cos(q)*r);
        quad(pt(a,rad,h),pt(b,rad,h),pt(b,rTop,h+height),pt(a,rTop,h+height),hex,'',.74+.23*Math.cos(a+.5));
      }
    }
    return {p,box,plane,disk,post,s,u,v,a};
  }
  function tree(index,x,y,z,height,angle,tint){
    const [ratio,mat]=trees[index];
    if(!flats.has(mat))flats.set(mat,{positions:[],uv:[],rgb:[],idx:[]});
    const geo=flats.get(mat),color=palette.color(tint);
    const dx=Math.cos(angle)*height*ratio/2,dz=Math.sin(angle)*height*ratio/2;
    const i=geo.positions.length/3;
    geo.positions.push(x-dx,y,z-dz,x+dx,y,z+dz,x+dx,y+height,z+dz,x-dx,y+height,z-dz);
    geo.uv.push(0,0,1,0,1,1,0,1);geo.idx.push(i,i+1,i+2,i,i+2,i+3);
    for(let j=0;j<4;j++)geo.rgb.push(color.r,color.g,color.b);
  }
  function mesh(v,t,c,i,m){
    if(!i.length)return;
    const geometry=new T.BufferGeometry();
    for(const [name,arr,k] of [['position',v,3],['uv',t,2],['color',c,3]])
      geometry.setAttribute(name,new T.Float32BufferAttribute(arr,k));
    geometry.setIndex(i);geometry.computeBoundingSphere();
    group.add(new T.Mesh(geometry,m));
  }
  function finish(){
    mesh(vertices,uv,rgb,elements,palette.material);
    for(const [mat,o] of flats)mesh(o.positions,o.uv,o.rgb,o.idx,mat);
    return group;
  }
  return {quad,tri,frame,tree,finish};
}

function drawStreetBuilding(T,batch,world,h,model,quality){
  const {p,id,x,z,seed,type}=h, {frame,tri,quad}=batch;
  const walls=[];let area=0,base=0,longest=0;
  const ring=[];
  for(let i=0;i<p.length;i+=2){
    const j=(i+2)%p.length,u=p[i],v=p[i+1],U=p[j],V=p[j+1];
    const d=Math.hypot(U-u,V-v);
    ring.push(new T.Vector2(u,v));area+=u*V-U*v;
    base+=world.ground(u,v)*2/p.length;
    if(d>longest)longest=d;
    walls.push({u,v,U,V,d});
  }
  const winding=area<0?1:-1;
  area=Math.abs(area)/2;
  const wide=longest>19,low=area<56||type==='shed';
  const big=type==='hall'||area>1200;
  const floors=model.floors||h.levels||(type==='flat'?(wide?4:2):big||low?1:area>290?2:1);
  const privateHouse=floors<3&&!wide&&!model.shop&&area<300;
  const height=floors*(model.floorHeight||(low?2.45:type==='hall'?6:privateHouse?2.85:3.06))+.45;
  const wallColor=model.color||(privateHouse?
    ['#e7d6b3','#e5b694','#b47a52','#d0b38b','#e2dfd1','#b7c8b9','#d7caba'][seed%7]:
    ['#c7c1ad','#e6ceaa','#d9b393','#e0cfbd','#d5d3c7','#c99c78'][seed%6]);
  const roofColor=model.roof||['#87665e','#6d796f','#8b8b83','#98574b','#6d7f85','#9d9685'][seed%6];
  const flat=model.flatRoof||(!model.roof&&(floors>=4||big||type==='shop'||low));
  const top=base+height,highest=base+height+.2;
  const faces=T.ShapeUtils.triangulateShape(ring,[]);
  const principal=walls.find(w=>w.d===longest);
  const ux=(principal.U-principal.u)/longest,uz=(principal.V-principal.v)/longest;
  let l=Infinity,r=-Infinity,b=Infinity,f=-Infinity;
  for(const {x:u,y:v} of ring){
    l=Math.min(l,u*ux+v*uz);r=Math.max(r,u*ux+v*uz);
    b=Math.min(b,v*ux-u*uz);f=Math.max(f,v*ux-u*uz);
  }
  const roofHeight=flat?0:Math.min(3.2,(r-l)*.235,(f-b)*.224);
  const rise=Math.min(r-l,f-b)/2;
  function slope(u,v){
    const q=u*ux+v*uz,t=v*ux-u*uz;
    return [q-l,r-q,t-b,f-t];
  }
  function roofY(u,v){return top+.075+roofHeight*Math.max(0,Math.min(...slope(u,v)))/Math.max(.01,rise)}
  const peak=p=>[p.x,roofY(p.x,p.y),p.y];
  if(flat||!quality&&area<90){
    for(const [a,b,c] of faces){
      tri(...[a,b,c].map(i=>[ring[i].x,top+.075,ring[i].y]),flat?'#86837b':roofColor,.96);
    }
  }else{
    // Clip each roof triangle to the four hip planes. This works for L-shaped
    // and stepped plans without extending a rectangular roof over the street.
    for(const face of faces)for(let k=0;k<4;k++){
      let poly=face.map(i=>ring[i]);
      for(let j=0;j<4&&poly.length;j++){
        if(j===k)continue;
        const next=[];
        for(let i=0;i<poly.length;i++){
          const a=poly[i],b=poly[(i+1)%poly.length],A=slope(a.x,a.y),B=slope(b.x,b.y);
          const da=A[k]-A[j],db=B[k]-B[j];
          if(da<=0)next.push(a);
          if((da<0&&db>0)||(da>0&&db<0))next.push(a.clone().lerp(b,da/(da-db)));
        }
        poly=next;
      }
      for(let i=1;i<poly.length-1;i++)tri(peak(poly[0]),peak(poly[i]),peak(poly[i+1]),roofColor,[.93,.79,1.02,.86][k]);
    }
  }
  for(const [i,w] of walls.entries()){
    if(w.d<.08)continue;
    const cx=(w.u+w.U)/2,cz=(w.v+w.V)/2;
    const angle=Math.atan2((w.v-w.V)*winding,(w.U-w.u)*winding);
    const F=frame(cx,base,cz,angle),P=F.p, {plane,box,s}=F;
    const L=w.d,R=L/2,publicSide=i===model.front||i===model.bank||i===model.wrap;
    const bottom=Math.min(-.46,world.ground(w.u,w.v)-base-.25,world.ground(w.U,w.V)-base-.25);
    plane(0,bottom,0,L,height+.085-bottom,wallColor,'',s);
    plane(0,bottom,.018,L,.46-bottom,low?'#655b50':'#80473d','',s*.84);
    if(!flat&&(quality||area>=90)){
      const n=Math.max(2,Math.ceil(L/1.6));
      for(let j=0;j<n;j++){
        const a=P(-R+L*j/n,height),b=P(-R+L*(j+1)/n,height);
        const ay=roofY(a[0],a[2]),by=roofY(b[0],b[2]);
        if(ay<top+.09&&by<top+.09)continue;
        quad(a,b,[b[0],by,b[2]],[a[0],ay,a[2]],wallColor,'',s*.9);
      }
    }
    if(L<1.6)continue;
    if(quality){
      box(0,height-.15,.05,L+.17,.24,flat?.19:.54,flat?'#dad2c1':'#d0c6ae');
      plane(0,height-.28,.024,L,.15,'#463e39','',.52);
      if(!flat)box(0,height+.05,.13,L+.24,.105,.43,roofColor);
      if(L>5&&!low)box(0,.42,.04,L,.09,.13,'#e1d7bc');
      if(quality>1&&L>8)box(R-.29,.25,.08,.105,height-.44,.15,'#97816c');
    }
    if(model.cinema!==undefined){
      if(i===model.cinema){
        box(0,.3,.2,L-1.6,.24,3.8,'#a1937d');
        box(0,.12,.32,L-.8,.17,4.42,'#b1aa94');
        for(const sign of [-1,1]){
          box(sign*(R-.57),.47,.07,.7,height-.7,.35,'#9b4635');
          plane(sign*R*.68,4.09,.09,L*.192,4.25,'white',sign===1?'poster2':'poster',.96);
          plane(sign*1.6,.53,.18,3.15,2.77,'white','door');
        }
        plane(0,4,.1,L*.33,3.98,'white','window5');
        box(0,3.33,1.44,L*.62,.58,2.91,'#b19e88');
        plane(0,3.36,2.905,L*.615,.52,'white','К И Н О Т Е А Т Р',1.06);
        box(0,height-1.06,.2,L-.37,.81,.65,'#536260');
        plane(0,height-1,.54,8.75,.79,'white','КОСМОС',1.16);
      }else if(L>20){
        for(let j=0;j<4;j++)plane((j-1.5)*6.8,1.22,.07,5.9,6.7,'white',j%2?'poster':'poster2',.98);
      }
      continue;
    }
    if(i===model.school){
      const windows=Math.round(L/2.65);
      for(let j=0;j<windows;j++){
        const u=(j+.5)*L/windows-R;
        for(let k=0;k<2;k++)plane(u,.53+k*4.05,.05,2.04,2.55,'white','school',s);
        box(u-L/windows/2,.3,.04,.16,height-.97,.12,'#dad6cc');
        box(u-L/windows/2,height-1,.095,.64,.34,.2,'#efe7d6');
      }
      plane(0,height-1.91,.15,4,.54,'white','ШКОЛА № 4',1.02);
      continue;
    }
    if(low){
      if(w.d===longest)plane(0,.05,.04,Math.min(3.2,L*.8),2.14,'white','garage');
      continue;
    }
    const rows=Math.max(1,Math.round((L-.75)/(model.civic?4.7:model.block?2.85:big?3.5:2.83)));
    const span=L/rows,H=(height-.45)/floors;
    const tiles=quality>1&&floors<5&&!model.block&&L<48;
    const lowerStore=publicSide&&(model.retail||model.shop||model.bank!==undefined);
    const stores=i===model.wrap?model.sideShops:model.retail;
    const shopWidth=stores?L/stores.length:Math.min(10,L);
    const shopCenter=model.bank!==undefined?0:(model.far?1:-1)*(R-shopWidth/2);
    if(model.block){
      plane(0,height-H,.035,L,H-.27,'#f1f0df');
      if(!publicSide&&L<18){
        for(const side of [-1,1]){
          const u=side*L*.22;
          for(const j of [-1,1])plane(u+j*1.33,3.26,.084,.085,height-4.1,'#b6ad91');
          for(const j of [3.23,height-.87])plane(u,j,.084,2.67,.1,'#b6ad91');
        }
      }
    }
    for(let j=0;j<rows;j++){
      const u=(j+.5)*span-R;
      const color=model.accent&&Math.floor(j/2)%2?model.accent:wallColor;
      if(tiles||color!==wallColor)plane(u,.52,.025,span,height-.83,color,tiles?'brick':'');
      const shopBay=lowerStore&&(stores||Math.abs(u-shopCenter)<shopWidth/2+.64);
      for(let k=shopBay?1:0;k<floors;k++){
        const y=k*H+.45,windowWidth=Math.min(span*.63,privateHouse?1.19:model.ac?1.82:1.41);
        const door=k===0&&j===Math.floor(rows/2)&&(i===0&&!model.block||i===model.lobby&&!model.lobbyEnd)&&L>4;
        const style='window'+((j+3*k+seed)%8);
        if(door){
          plane(u,.26,.061,Math.min(span*.82,1.68),2.32,'white','door');
          if(quality){
            box(u,2.63,.65,2.03,.12,1.45,'#625f55');box(u,.08,.41,1.91,.19,1.06,'#afa28f');
          }
        }else if(!big||k>0||j%2||floors>1){
          const hh=Math.min(H*.6,1.68);
          plane(u,y+.45,.076,windowWidth,hh,'white',style,.89*s+.12);
          if(quality>1){
            box(u,y+.38,.104,windowWidth+.15,.085,.23,'#f0ece1');
            if(model.ac&&k===floors-1&&span>2.25)plane(u+span*.43,y+.68,.132,.57,.53,'white','ac');
          }
        }
        if(!k||!quality||span<1.75)continue;
        const bay=(model.balcony&&j%4===0&&(!model.block||L>20))||(floors>=4&&j%5===1&&!model.bank&&L>20);
        if(!bay)continue;
        const bw=Math.min(3.25,span*1.18);
        box(u,y-.31,.57,bw,.17,1.2,'#b7b4a9');
        box(u,y-.14,.54,bw,.93,1.09,'#e9e9db','balcony');
        if(!model.open&&((j+seed+k)%3||model.balcony)){
          box(u,y+.79,.51,bw,1.56,1.065,'#a4a8a0');
          plane(u,y+.8,1.053,bw-.02,1.52,'white','window5');
          box(u,y+2.35,.55,bw+.09,.08,1.23,'#b4b1a6');
        }
      }
    }
    if(lowerStore){
      const retail=stores||[model.shop||'СБЕРБАНК'];
      for(const [k,name] of retail.entries()){
        const u=stores?(k+.5)*shopWidth-R:shopCenter;
        box(u,.29,.15,shopWidth-.06,2.78,.44,model.block?'#f3efe0':'#d9c6a9');
        plane(u,.48,.393,1.63,2.14,'white','door');
        for(const side of [-1,1]){
          plane(u+side*shopWidth*.303,.81,.39,shopWidth*.31,1.63,'white',
            name==='ДАМСКОЕ СЧАСТЬЕ'?'garage':'window3');
        }
        box(u,2.62,.45,shopWidth-.015,.57,.71,'#a8a89b');
        plane(u,2.618,.82,shopWidth-.03,.57,'white',name,1.07);
        if(quality){
          box(u,.05,.78,2.53,.22,1.56,'#9d968a');
          box(u,.27,.54,2.22,.21,1.12,'#b9b2a1');
        }
      }
    }
    if(i===model.lobby){
      const o=P(model.lobbyEnd?R:0,0);
      const {plane,box,p:q}=frame(o[0],base,o[2],angle);
      box(0,.25,1.54,6.9,3.21,3.15,'#dcd3b9');
      for(let j=-1;j<=1;j++)plane(j*2.15,.42,3.131,2.08,2.73,'white',j?'window3':'door');
      box(0,3.39,1.72,7.53,.29,3.64,'#3e6e5f');
      for(let j=0;j<3;j++)box(0,j*.135,3.55,7-j*.42,.147,1.95-j*.48,'#ccc7b7');
      tri(q(-3.8,3.67,3.53),q(3.8,3.67,3.53),q(0,4.59,3.53),'#447968',.77);
    }
  }
  if(quality&&!flat&&longest>7&&area>70){
    const count=Math.max(1,Math.floor(longest/11));
    for(let i=0;i<count;i++){
      const u=l+(i+.5)*(r-l)/count,v=(b+f)/2,q=u*ux-v*uz,t=u*uz+v*ux;
      if(!world.inPolygon(q,t,p))continue;
      const chimney=frame(q,roofY(q,t)-.21,t,Math.atan2(-uz,ux));
      chimney.box(0,0,0,.81,1.25,.64,model.block?'#375875':'#8c5847');
      chimney.box(0,1.25,0,.98,.12,.77,'#504c47');
    }
  }
}

function drawStreetProp(B,world,o,quality){
  const {kind,x,z,a=0}=o, y=world.ground(x,z), f=B.frame(x,y,z,a),{box,post,plane,p}=f;
  const seed=Math.abs(Math.round(x*703+z*359)),height=o.height||7.2+seed%42*.1;
  if(kind==='tree'||kind==='fir'){
    const fir=kind==='fir',k=fir?5+seed%2:seed%5;
    const tint=fir?'#d8e1de':['#f4daac','#eee4ae','#c9d3a8','#daca8c','#ffbe7b','#f4e1b5'][seed%6];
    const count=quality?3:2;
    for(let i=0;i<count;i++)B.tree(k,x,y-.08,z,height,seed*.21+i*Math.PI/count,tint);
    if(quality&&!fir){
      post(0,-.18,0,.16,2.77,'#504334',.11);
      post(0,-.17,0,.17,1.18,'#e1ddc8',.15);
    }
    return;
  }
  if(kind==='bush'||kind==='topiary'||kind==='hedge'){
    const tall=kind==='topiary',h=tall?1.84:.83;
    box(0,.1,0,tall?.88:1.55,h*.75,.9,'#516439');
    box(0,h*.73,0,tall?.58:1.39,h*.32,.75,'#60723c');
    if(tall)post(0,1.42,0,.39,.68,'#526838',.11);
    return;
  }
  if(kind==='globe'){
    post(0,0,0,.078,2.58,'#292d29',.046);
    post(0,2.54,0,.075,.22,'#f8f4dc',.215,9);post(0,2.76,0,.215,.24,'#fcfbed',.035,9);
    return;
  }
  if(kind==='lamp'||kind==='pole'){
    post(0,-.2,0,.163,7.23,'#9b9485',.093);post(0,0,0,.179,1.12,'#e8e7d9',.151);
    post(0,6.96,0,.046,.73,'#504d46');box(0,7.6,.59,.056,.069,1.28,'#494c48');
    box(0,7.56,1.47,.38,.16,.95,'#6f736e');box(0,7.48,1.47,.31,.095,.74,'#efe8c9');
    return;
  }
  if(kind==='bench'){
    for(const dir of [-1,1])box(.86*dir,0,0,.089,.51,.51,'#343733');
    for(let i=0;i<3;i++)box(0,.47,(i-1)*.178,2.16,.066,.15,'#914532');
    for(let i=0;i<2;i++)box(0,.69+i*.16,.23,2.16,.14,.08,'#9b4c37');
    return;
  }
  if(kind==='planter'){
    post(0,0,0,.32,.49,'#f0e5c7',.58,9);post(0,.48,0,.51,.15,'#697c46',.31,9);return;
  }
  if(kind==='rail'){
    const w=o.step||2.6;
    box(-w/2,-.05,0,.1,1.12,.1,'#eee2b8');
    for(const j of [.18,.87,1.01])box(0,j,0,w,.055,.05,'#dbd6a4');
    if(quality)for(let i=0;i<15;i++)box((i-7)*w/15,.11,0,.033,.89,.036,'#57847c');
    return;
  }
  if(kind==='cross'||kind==='speed'||kind==='streetName'||kind==='caution'){
    if(kind==='streetName'||kind==='caution'){
      for(const s of [-1,1])post(s*.96,0,0,.03,2.5,'#92958c');
      box(0,1.87,0,2.6,.65,.085,'#96938b');
      plane(0,1.89,.054,2.57,.61,'white',o.label||'ВНИМАНИЕ',1);
    }else{
      post(0,-.02,0,.039,2.91,'#919491');
      for(const [i,name] of (kind==='speed'?['children','forty','bump']:['cross']).entries()){
        const h=kind==='speed'?.96+i*.76:2.22;
        box(0,h,.04,.73,.73,.054,'#8a8b83');plane(0,h,.075,.715,.715,'white',name,1);
      }
    }
    return;
  }
  if(kind==='stop'){
    for(const s of [-1,1]){
      post(s*2.08,0,-.66,.066,2.52,'#286674');
      post(s*2.08,0,.65,.066,2.52,'#286674');
      box(s*2.08,.22,0,.065,1.67,1.26,'#678d8b');
    }
    box(0,.1,-.66,4.12,2.08,.053,'#719898');box(0,.5,-.4,3.54,.12,.43,'#814d36');
    for(let j=0;j<7;j++)box(0,2.35+.3*Math.cos((j-3)*.51),(j-3)*.28,4.61,.14,.32,'#377988');
    return;
  }
  if(kind==='slide'){
    for(const dx of [-.61,.61])for(const dz of [-.61,.61])post(dx,0,dz,.065,2.75,'#a04732');
    box(0,1.33,0,1.37,.13,1.37,'#e3ac37');box(0,2.69,0,1.71,.19,1.71,'#a93c2a');
    B.quad(p(-.53,0,2.57),p(.53,0,2.57),p(.53,1.45,.67),p(-.53,1.45,.67),'#e3ad38');
    return;
  }
  if(kind==='kiosk'){
    box(0,0,0,4.56,2.78,2.92,'#e7d9b7');plane(0,.79,1.49,4.27,1.32,'white','window5');
    box(0,2.18,0,4.78,.53,3.12,'#325480');plane(0,2.21,1.57,4.55,.47,'white','РОСПЕЧАТЬ',1);
    return;
  }
  if(kind!=='car')return;
  const {w,l,h,shape,color}=o,L=l/2,W=w/2,H=h*.594;
  const high=shape==='jeep',wagon=high||shape==='wagon'||shape==='hatch',classic=shape==='classic';
  const hood=high?.64:classic?.7:.61,front=L-1.09;
  const glass='#324550',frame='#171d21';
  const ring=(r,k,n,t)=>[p(-r,k,n),p(r,k,n),p(r,k,t),p(-r,k,t)];
  function wrap(A,B0,c,tints){
    for(let j=0;j<4;j++)B.quad(A[j],A[(j+1)%4],B0[(j+1)%4],B0[j],c,'',tints[j]);
  }
  const sill=ring(W-.086,.20,L-.07,-L+.07),belt=ring(W,hood,L,-L);
  const waist=ring(W-.046,H,L-.19,-L+.12);
  wrap(sill,belt,color,[.58,.51,.46,.56]);wrap(belt,waist,color,[.84,.77,.71,.67]);
  B.quad(...waist,color,'',1.14);
  const rear=wagon?-L+.17:-L+.68,roofRear=rear+(wagon?.16:classic?.3:.54),roofFront=front-(classic?.35:.64);
  const cabin=ring(W-.053,H+.005,front,rear),roof=ring(W-.17,h-.05,roofFront,roofRear);
  wrap(cabin,roof,glass,[1.32,.93,1,.75]);
  const crown=ring(W-.21,h,roofFront-.04,roofRear+.04);
  wrap(roof,crown,color,[1,.92,.92,.87]);B.quad(...crown,color,'',1.21);
  for(const s of [-1,1]){
    const face=B.frame(x,y,z,a+(s===1?0:Math.PI));
    face.box(0,.248,L-.037,w-.11,.14,.155,classic?'#ababaa':color);
    face.plane(0,.357,L+.006,.49,.119,'#d7d6c6');
    if(s===1)face.plane(0,.505,L+.01,w*.49,.153,'#262a29');
    for(const side of [-1,1]){
      face.plane(side*w*.35,.49,L+.026,.389,.15,s===1?'#e1e2cf':'#ae2721');
      face.plane(side*w*.431,.49,L+.029,.093,.15,'#ef9534');
    }
    const edge=s*(W-.05),topSide=s*(W-.165);
    for(const [low,up] of [[front,roofFront],[-.18,-.21],[rear,roofRear]]){
      const dw=low===front?-.07:.08;
      B.quad(p(edge,H,low),p(edge,H,low+dw),p(topSide,h-.048,up+dw),p(topSide,h-.048,up),low===-.18?frame:color,'',.87);
    }
    const side=B.frame(x,y,z,a+s*Math.PI/2);
    side.box(-s*front*.83,H+.034,W+.022,.2,.11,.21,color);
    for(const end of [-1,1]){
      const r=high?.345:.303,t=end*(L-.77);
      const n=quality?12:7;
      for(let j=0;j<n;j++){
        const angle=j*Math.PI*2/n,next=angle+Math.PI*2/n;
        const pt=(q,u)=>side.p(t+Math.sin(q)*r,.014+r+Math.cos(q)*r,u);
        B.quad(pt(angle,W-.21),pt(next,W-.21),pt(next,W+.019),pt(angle,W+.019),'#202120');
      }
      side.disk(t,r+.014,W+.019,r,'#222426',.85,n);
      side.disk(t,r+.014,W+.024,r*.68,'#a3a29d',.94,n);
      side.disk(t,r+.014,W+.029,r*.37,'#5e6060',.85,n);
      if(quality)side.plane(t*.37,H-.14,W+.02,.14,.045,'#bfb9ac');
    }
  }
}
