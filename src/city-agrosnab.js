'use strict';

// Lenina around the LPG forecourt. The local z axis points from the
// street into the yard. All positions, including vehicle axles, in metres.
const agrosnabOrigin=[-2373.62,3794.12,-1.0433115249188818];
const agrosnabGrid={x:-2512,X:-2256,z:3704,Z:3896,pitch:1};
const agrosnabApproach=[
  [41,28.919],[57,29.178],[79,29.304],[91,29.242],[110,28.816],
  [137,27.788],[151,27.101],[164.6,26.779],[180,26.634],[193,26.579],
  [211,26.534],[226,26.506],[260,26.613],[284,26.76],[314,27.027]
];

function agrosnabPoint(x,z){
  const [X,Z,a]=agrosnabOrigin,c=Math.cos(a),s=Math.sin(a);
  return [(x-X)*c-(z-Z)*s,(x-X)*s+(z-Z)*c];
}

function agrosnabGrade(x,z,h,cell,nearest,interpolate){
  const smooth=t=>t<=0?0:t>=1?1:t*t*(3-2*t);
  const [u,v]=agrosnabPoint(x,z);
  if(u< -153||u>118||v< -145||v>166)return h;
  const lane=nearest(x,z,cell.roads,s=>s.id===44948984);
  // A common, very shallow plane lets the puddles, the sloping plinth
  // and all wheel contact patches meet at the two unmarked entrances.
  const pad=26.56-.00317*v-.00079*u;
  const edge=Math.max(-20-u,u-46.28,-2.16-v,v-91);
  const corner=Math.max(-18-u,u-48,-32-v,v-12,-u-1.42*v+3.33);
  const tarmac=smooth((10-Math.min(edge,corner))/10);
  if(tarmac)h+=(pad-h)*tarmac;
  if(lane&&lane.dist<19.31){
    const t=lane.t+lane.s.atStart;
    if(t>41&&t<314){
      const d=lane.dist;
      const face=interpolate(agrosnabApproach,t);
      const verge=face-.012*Math.min(3.65,d)-.052*Math.min(Math.max(0,d-3.65),1.4);
      const depth=(1.61+.185*Math.sin(t*.072))*smooth((t-41)/13.8)*smooth((164-t)/43.64);
      const shoulder=smooth((d-4.82)/5.23)*depth*(1-tarmac);
      const blend=smooth((t-41)/19.35)*smooth((314-t)/27.7)*smooth((19.31-d)/7.71);
      h+=(verge-shoulder-h)*blend*(1-tarmac*smooth((d-3.75)/6.58));
    }
  }
  // Common formation from the blue cabinet back to the footpath,
  // with a shallow swale between the toes of the bank and the bend.
  if(u>33&&v<164&&v> -145){
    // The highway on the far side sits above the low raster cells.
    // Bring it up gradually along its axis, including its junctions.
    const apron=smooth((u-53.6)/12.6)*smooth((103-u)/19.35)*
      smooth((v+78)/93)*smooth((157-v)/62);
    h+=(26.173-.0028*v-h)*apron;
    const r=nearest(x,z,cell.roads,s=>s.level===6);
    if(r&&r.dist<7.03){
      const blend=smooth((7.03-r.dist)/5.01)*smooth((v+145)/45)*smooth((164-v)/82);
      const crest=27.562-.0027*v-.021*Math.min(4,Math.max(0,r.dist-1.21));
      h+=(crest-h)*blend;
    }
    // A fan of earth at the two pedestrian crossings continues up to
    // the sleepers. Feather each end outside the travelled width.
    if(v>45&&v<64&&u<69){
      const cross=nearest(x,z,cell.roads,s=>s.id===849577925);
      if(cross&&cross.dist<3.457){
        const t=cross.t+cross.s.atStart;
        const height=interpolate([[9,26.36],[12,26.36],[14,26.461],[21.98,27.385],
          [23.251,27.415],[30.91,27.415],[32.071,27.344],[41.81,26.045],[43.9,26.019]],t);
        const blend=smooth((3.457-cross.dist)/2.433)*smooth((t-11.71)/2.221)*smooth((43.764-t)/2.676);
        h+=(height-h)*blend;
      }
    }
  }
  return h;
}

function agrosnabOpening(x,z){
  const [u,v]=agrosnabPoint(x,z);
  if(u< -148||u>95)return false;
  if(v< -34.5)return v> -117.97&&u>16&&u<94;
  if(u< -25)return Math.abs(v-.113*u)<11.834+1.764*Math.sin(.124*u)||
    u> -60&&v>.113*u&&v<31;
  return v> -39.8&&v<164&&u<52.6;
}

function agrosnabRain(cell){
  return cell.x< -2208&&cell.x>=-2592&&cell.z>=3552&&cell.z<3936;
}

function detailAgrosnab(site,model){
  const s=site(...agrosnabOrigin);
  const {car,put,fence,point,zone}=s;
  model(-911,{agrosnab:true,floors:1});
  model(-912,{color:'#c2b9a8',roof:'#886e58',flatRoof:true,floors:2,ac:true,floorHeight:3.319});
  model(-913,{color:'#d2bc9f',roof:'#834240',shape:'gabled',floorHeight:3.37,pitch:.94});
  zone('«Агроснаб»',[-20.86,34.8],[45.51,30.4],[43.991,117.46],[-24.32,118.82]);
  zone('Склад под навесом',[-46.82,58.729],[-24.419,57.82],[-18.289,99.717],[-45.9,104.04]);
  zone('Газовая заправка',[-19.64,4.24],[12.38,4.376],[11.52,34.8],[-19.64,34.8]);
  zone('Металлопрокат',[14.451,118.1],[43.99,117.554],[48.089,164.623],[13.46,163.33]);
  const post={step:.106,fenceWidth:.106,meshSeat:true};
  const item=(kind,u,v,a,step,fenceWidth,extra={})=>
    put('agro'+kind,u,v,a,{meshSeat:true,step,fenceWidth,...extra});
  // Two lanes and a raised pump island. The darker car was stopped
  // at the window, with the driver's door open towards the yard.
  item('Ticket',-4.613,28.429,Math.PI,2.486,2.7);
  item('Pump',-4.64,21.422,Math.PI,.982,1.346);
  item('Price',-23.8,7.367,-1.714,.093,.092);
  item('Stock',15.434,48.826,Math.PI-.09,.147,.122);
  const park={agroPark:true};
  car(-7.534,23.871,.022,'#558391','gasTank',
    {...park,l:6.236,w:2.306,h:2.813,axles:[-1.721,2.076]});
  car(-2.496,23.147,.057,'#993e39','classic',
    {...park,l:4.245,w:1.647,h:1.422,axles:[-1.241,1.228],ajar:true});
  item('Door',-1.372,23.545,1.022,1.039,.111);
  car(41.224,49.83,1.182,'#2c619b','hatch',
    {...park,l:3.797,w:1.644,h:1.505,axles:[-1.173,1.138]});
  // Cars standing in line behind the gate. The pale saloon seen
  // out on the muddy apron is gone in the next view and is omitted.
  car(34.314,76.692,-1.426,'#d7d9de','hatch',
    {...park,l:3.899,w:1.662,h:1.524,axles:[-1.159,1.228]});
  car(34.489,79.726,1.612,'#bdb4a1','saloon',
    {...park,l:4.431,w:1.749,h:1.446,axles:[-1.316,1.328]});
  car(34.607,82.503,-1.499,'#585a59','saloon',
    {...park,l:4.453,w:1.762,h:1.443,axles:[-1.296,1.328]});
  car(35.413,85.478,-1.461,'#e1e2e4','van',
    {...park,l:5.426,w:2.034,h:2.322,axles:[-1.574,1.435]});
  car(37.831,113.294,-.114,'#a9663b','gasTank',
    {...park,l:6.236,w:2.306,h:2.813,axles:[-1.721,2.076],workTruck:true});
  item('Metal',38.135,141.772,.082,10.122,36.681);
  item('Bench',4.942,44.101,-.129,1.949,.412);
  item('Box',10.692,40.236,Math.PI,.461,.222);
  // A raised concrete pipe lies at each edge of the wet gravel.
  for(const [u,v,k] of [[-10.725,20.37,21.76],[10.183,47.87,15.46]])
    item('Pipe',u,v,1.571,k,.622);
  item('Board',37.333,51.036,2.915,4.773,.139);
  item('Lodge',32.628,64.821,.059,4.659,5.547);
  item('Store',-16.402,70.268,.038,13.246,10.58);
  // Delimit the open yards with short cast panels. Keep both vehicle
  // lanes and the path over the rails clear of the post footprints.
  const screen=(kind,u,v,U,V)=>fence('agro'+kind,u,v,U,V,{meshSeat:true,fenceWidth:.146});
  screen('Slab',-44.328,60.123,-18.751,59.123);
  screen('Blue',-18.751,59.123,-11.49,59.123);
  screen('Slab',-11.49,59.123,-5.787,59.086);
  screen('Bar',-5.787,59.086,21.866,59.735);
  screen('Bar',31.266,59.974,44.064,60.208);
  screen('Slab',43.522,68.043,42.41,112.76);
  screen('Leaf',21.866,59.735,23.688,61.867);
  screen('Leaf',31.266,59.974,29.995,62.119);
  // The mapped roof of the yard is open on its long side.
  model(-914,{agrosnab:'canopy',openSides:true,floors:1});
  const canopy=site(...point(-33.15,83.2),agrosnabOrigin[2]+.155);
  for(const u of [-9.197,9.197])for(const v of [-15.61,-7.804,0,7.804,15.61])
    canopy.put('agroSteel',u,v,0,{step:.33,fenceWidth:.32,meshSeat:true});
  for(const [u,v,w,d,h] of [[-5.643,-12.125,4.677,2.489,1.677],
    [-4.723,-7.111,5.634,2.431,2.773],[-5.34,-3.435,4.491,2.842,1.367],
    [5.126,-12.731,3.407,2.471,1.282],[5.331,4.67,4.711,2.661,1.809]])
    canopy.put('agroStack',u,v,0,{step:w,fenceWidth:d,height:h,meshSeat:true});
  const sn=site(...pineTrailOrigin);
  const {south}=pineForkPaths();
  const [du,dv,da]=south(61.32,9.79);
  sn.put('agroDirection',du,dv,da,{step:3.597,fenceWidth:.154,meshSeat:true});
  detailAgrosnabBanks(s,sn,south,post);
  detailAgrosnabBend(sn,south);
}

function detailAgrosnabBanks(s,sn,south,post){
  const {put,point}=s;
  const last=sn.point(123.865,-269.984);
  const poles=[[-78.931,3.737,-1.735],[-41.498,7.636,-1.69],[-10.711,10.884,-1.568],
    [13.726,44.083,-.629],[17.71,80.649,.002]];
  for(let i=0;i<poles.length;i++){
    const [u,v,a]=poles[i],prev=poles[i-1];
    put('pineTrailPole',u,v,a,{step:.19,fenceWidth:.171,meshSeat:true,
      next:prev?point(prev[0],prev[1]):last,
      nextHeading:prev?agrosnabOrigin[2]+prev[2]:pineTrailOrigin[2]-.53});
  }
  for(const [u,v,i] of [[-38.753,7.368,1],[-12.169,13.119,2]]){
    const j=poles[i];
    put('agroStay',u,v,0,{...post,step:.234,fenceWidth:.218,top:point(j[0],j[1])});
  }
  const conifer=(u,v,h)=>put('tree',u,v,u*.238+v*.345,{height:h,wild:true,bor:true,pine:true,meshSeat:true});
  const young=(u,v,h)=>put('tree',u,v,u*.18,{height:h,wild:true,birch:true,bor:true,young:true,meshSeat:true});
  const shrub=(u,v,h)=>put('bush',u,v,u*1.381,{height:h,bor:true,wild:true,meshSeat:true});
  for(const [u,v,h] of [
    [-3.491,42,18.028],[-5.963,45.015,21.23],[-3.16,48.04,18.534],[-6.094,55.68,22.335],
    [-.886,52.324,21.392],[2.925,46.94,15.137],[3.178,49.072,19.175],[1.999,55.414,16.894],
    [5.124,50.915,21.888],[-28.286,26.86,16.828],[-29.16,29.338,18.56],[-24.03,29.99,13.3],
    [-33.4,33.016,18.943],[-23.697,44.319,18.1],[-25.526,49.017,21.081],
    [-35.11,14.313,5.575],[-42.98,25.32,12.399],[-57.319,9.34,6.11],
    [-53.17,-16.81,10.5],[-40.13,-13.107,11.06],[-45.072,-15.99,14.81],
    [-31.431,-16.763,8.41],[-36.721,-20.71,14.412]])conifer(u,v,h);
  put('poplar',50.66,-19.77,0,{height:17.65,width:.26,meshSeat:true});
  const seedling=(i,k)=>.5+.5*Math.sin(i*18.729+k*3.39);
  for(const d of [-1,1]){
    for(let i=0;i<34;i++){
      const t=44+i*3.348+seedling(i,d)*1.462;
      if(d<0&&t>119||d>0&&t>142)break;
      const [u,v]=south(t,d*(12.67+seedling(i,d+2)*6.45));
      sn.put('tree',u,v,i*1.56,{height:13.231+seedling(i,d+1)*8.041,wild:true,pine:true,bor:true,meshSeat:true});
    }
    for(let i=0;i<9;i++){
      const [x,z,a]=south(49.17+i*11.272,d*(8.401+seedling(i,d)*1.167));
      sn.put('titWestShishWeeds',x,z,a-Math.PI*.5,
        {step:10.46,depth:3.37,height:.473+i%3*.081,skipBlock:true,meshSeat:true});
    }
  }
  for(const [u,v,h] of [[-74.317,.637,4.632],[-68.652,1.661,6.311],[-61.314,1.441,3.883],
    [-59.696,3.871,7.415],[-55.981,5.794,5.383],[-48.482,3.718,3.513],[-46.066,4.046,4.281],
    [-24.115,44.391,6.602],[-20.132,52.542,8.043],[-23.079,55.702,4.152]])young(u,v,h);
  for(const [u,v,h] of [[-104,-21.6,1.38],[-103.7,-20.9,1.9],[-91,-18.761,1.266],[-67,1.212,1.927],
    [-59.82,2.788,1.623],[-52.691,2.771,2.166],[-41.185,3.353,1.572],[-53.66,-10.841,1.341],
    [-59.114,-14.351,2.04],[-26.19,42.4,1.923],[-23.22,46.134,2.391]])shrub(u,v,h);
}

// The original sign frames have different lettering on each side.
// Paint the readable parts here. Marks too small to read from the road
// are represented by bars, without inventing phone numbers or names.
function paintAgrosnabSigns({g,rect,circle,paint,reserve,text,vertical}){
  const r=(name,w,h,body)=>paint('agro'+name,w,h,body,...reserve(w,h));
  const white='#fbfaf0',blue='#163e81',green='#12563f';
  r('Belgorod',208,40,()=>{
    rect(0,0,208,40,blue);
    text('Б Е Л Г О Р О Д',91,21,29,white,121);
    rect(15,15,5,21,white);
    g.fillStyle=white;g.beginPath();g.moveTo(8,19);g.lineTo(17.5,4);g.lineTo(27,19);g.fill();
  });
  r('Nezhegol',208,64,()=>{
    rect(0,0,208,64,blue);
    text('В О Л О К О Н О В К А',95,17,25,white,139);
    text('ст. НЕЖЕГОЛЬ',91,46,25,white,132);
    rect(173,29,18,6,white);
    g.fillStyle=white;g.beginPath();g.moveTo(187,21);g.lineTo(201,32);g.lineTo(187,43);g.fill();
  });
  r('East',224,64,()=>{
    rect(0,0,224,64,blue);
    text('В О Л О К О Н О В К А',85,13,19,white,158);
    text('Б Е Л Г О Р О Д',65,32,19,white,115);
    text('ст. НЕЖЕГОЛЬ',77,51,19,white,141);
    rect(174,28,30,7,white);
    g.fillStyle=white;g.beginPath();g.moveTo(196,20);g.lineTo(216,32);g.lineTo(196,44);g.fill();
  });
  r('Rate',96,40,()=>{
    rect(0,0,96,40,'#fcf3d9');text('16-00',48,22,34,'#8e2923',84);
  });
  r('Left',120,40,()=>{
    rect(0,0,120,40,green);
    text('СВХ',61,13,22,white,68);
    rect(14,28,95,3,white);
    g.fillStyle=white;g.beginPath();g.moveTo(19,22);g.lineTo(6,29.5);g.lineTo(19,37);g.fill();
  });
  r('Firm',192,40,()=>{
    text('АГРОСНАБ',97,24,34,'#4e4442',179,'Georgia');
    text('АГРОСНАБ',95,21,34,white,179,'Georgia');
  });
  r('Spare',128,40,()=>{
    rect(0,0,128,40,'#e6ca55');
    text('ЗАПЧАСТИ',64,19,23,'#4e331f',114);
    rect(22,31,86,3,'#a85e26');
  });
  r('Metal',224,40,()=>{
    rect(0,0,224,40,'#e7e2c6');
    text('МЕТАЛЛОПРОКАТ',108,13,22,'#4f3d37',201,'Georgia');
    rect(4,22,216,2,'#ac593c');
    for(let i=0;i<8;i++)rect(8+26*i,29,18+i%3*3,5,'#61544a');
  });
  const stock=['АГРОСНАБ','ТРУБА','ПРОФИЛЬНАЯ','ШВЕЛЛЕР','УГОЛОК','КВАДРАТ','ПОЛОСА','КАРБИД','ЭЛЕКТРОДЫ','УГОЛЬ'];
  stock.forEach((s,i)=>r('Stock'+i,104,40,()=>{
    rect(0,0,104,40,'#f3dd6a');
    rect(0,36,104,3,'#937639');
    text(s,52,21,i===2?23:29,i?'#302e24':'#913823',90);
  }));
  r('Card',80,40,()=>{
    vertical(0,0,80,40,'#fae15d','#f1c133');
    for(let i=0;i<4;i++)rect(10,19+i*4,51+i%3*6,1.8,'#72503c');
    rect(6,6,68,9,'#932e2c');
  });
  r('Board',176,64,()=>{
    rect(0,0,176,64,'#eadfbd');
    rect(3,3,114,11,'#aa4030');
    rect(4,49,111,12,'#993831');
    for(let i=0;i<4;i++)rect(32-i*2,19+i*6,67+i*4,3,i===2?'#7b6648':'#ac864f');
    for(let i=0;i<3;i++){
      rect(121,3+i*20,52,18,'#739298');
      rect(121,15+i*20,52,6,'#465b57');
      rect(145-i*7,8+i*20,21,10,'#c89d6d');
      rect(143-i*7,8+i*20,24,3,'#643e33');
    }
    for(let j=0;j<4;j++)circle(16+j*2,20+j*4,3,'#9b5545');
  });
  r('Meter',80,40,()=>{
    rect(0,0,80,40,'#d7cdb5');
    rect(6,6,68,26,'#474941');
    text('0 0 0 0',40,20,19,'#cacab9',51);
  });
  r('Tank',208,64,()=>{
    rect(0,0,208,64,'#e1e2dd');
    rect(41,23,166,19,'#b13a34');
    rect(41,46,166,5,'#c14b34');
    circle(26,32,22,'#1d4571');circle(27,32,15,'#e1e2dd');
    rect(25,23,25,20,'#e1e2dd');
    text('ГАЗ',32,32,17,'#184884',33);
    text('ПРОПАН',121,13,16,'#323b42',94);
    text('ОГНЕОПАСНО',123,33,13,'#fff2e4',113);
  });
}

function drawAgrosnabProp(B,F,o,q,world){
  const {p,box,plane,post,disk}=F;
  const steel='#938d80',soot='#383637',cream='#e9e3cf',red='#863a32',honey='#dea635';
  const face=(u,y,v,w,h,name,b=1)=>plane(u,y,v,w,h,'white','agro'+name,b);
  const line=(u,y,v,U,Y,V,r,c,n=6)=>B.rod(p(u,y,v),p(U,Y,V),r,c,n);
  if(o.kind==='agroEast'){
    const w=o.step;
    for(const d of [-1,1]){
      const x=d*(w*.5-.059);
      post(x,-.226,0,.074,3.346,cream,.076,8);
      post(x,-.218,0,.079,1.298,'#464848',.078,8);
    }
    box(0,1.806,.006,w-.092,1.285,.076,'#85837e');
    box(0,1.827,.054,w-.151,1.239,.031,cream);
    face(0,1.852,.073,w-.216,1.183,'East',1.056);
    if(q){
      for(const d of [-1,1])box(d*w/6,1.822,-.039,.044,1.266,.024,'#726e67');
      for(const d of [1.829,3.063])box(0,d,-.044,w-.155,.044,.036,'#565955');
    }
    return;
  }
  if(o.kind==='agroElectric')return agrosnabElectric(B,F,o,q,world);
  if(o.kind==='agroCabinet'){
    box(0,-.139,0,.731,.259,.548,'#918777');
    box(0,.091,0,.683,1.316,.477,'#1d4b78');
    box(0,1.401,0,.742,.047,.515,'#284965');
    box(0,.157,.234,.629,1.184,.028,'#205385');
    if(q){
      box(-.219,.756,.259,.04,.119,.022,soot);
      for(const d of [.251,1.266])box(.312,d,.241,.021,.12,.028,steel);
      for(let i=0;i<5;i++)box(.112,.286+i*.033,.252,.189,.014,.011,'#0e395c');
    }
    return;
  }
  if(o.kind==='agroDirection'){
    const w=3.588;
    for(const d of [-1,1]){
      const x=d*(w*.5-.07),a=p(x,0);
      a[1]=world.surface(a[0],a[2])-.234;
      B.rod(a,p(x,3.717),.071,cream,8);
      B.rod(a,p(x,.698),.074,'#47464a',8);
    }
    box(0,1.351,.013,w,2.351,.083,'#827f79');
    box(0,1.353,.062,w-.016,2.342,.037,cream);
    face(0,1.403,.085,w-.13,1.421,'Nezhegol',1.056);
    face(0,2.862,.085,w-.13,.781,'Belgorod',1.056);
    for(const y of [1.357,2.85,3.683])box(0,y,-.066,w,.043,.082,'#6a6865');
    if(q)for(let j=-1;j<2;j++)box(j*.942,1.408,-.038,.052,2.223,.022,'#73716c');
    return;
  }
  if(o.kind==='agroStay'){
    const [x,z]=o.top;
    if(o.power){
      const a=p(0,-.217),b=[x,world.surface(x,z)+7.891,z];
      B.rod(a,b,.099,'#635749',7,.073);
      B.rod(a,a.map((v,i)=>v+.239*(b[i]-v)),.103,'#dedbd0',7,.096);
    }else B.rod(p(0,-.211),[x,world.surface(x,z)+6.04,z],.111,'#978f82',6,.093);
    return;
  }
  if(o.kind==='agroPrice'){
    post(0,-.162,0,.043,2.694,honey,.041,10);
    box(-.954,.956,0,1.266,1.673,.047,'#d59f35');
    for(const d of [-1,1]){
      box(-.211,1.751+d*.737,0,.451,.05,.05,honey);
      box(-.955,1.77+d*.854,0,1.319,.043,.082,'#b67d36');
      const [x,y,z]=p(-.952,0,0),P=B.frame(x,y,z,o.a+(d<0?Math.PI:0));
      for(let j=0;j<3;j++){
        for(const a of [-1,1])P.box(0,1.231+j*.509+a*.161,.031,.491,.024,.044,'#a4793c');
      }
      P.plane(0,1.59,.058,.448,.291,'white','agroRate',.993);
      if(d>0)P.plane(-.067,1.143,.062,.741,.363,'white','agroLeft',1.023);
    }
    return;
  }
  if(o.kind==='agroStock'){
    post(0,-.144,0,.071,4.527,steel);
    box(0,1.057,.059,1.046,3.792,.049,'#bcaf69');
    for(let i=0;i<10;i++)face(0,4.437-i*.374,.089,1.011,.376,'Stock'+i);
    for(const y of [1.448,3.021,4.543])box(0,y,-.013,.917,.045,.086,steel);
    return;
  }
  if(o.kind==='agroBoard'){
    for(const d of [-1,1])post(d*1.567,-.125,0,.068,3.52,'#9b9587');
    box(0,1.53,0,o.step,2.434,.126,'#918d7e');
    face(0,1.606,.066,o.step-.125,2.301,'Board');
    for(const y of [1.761,3.714])box(0,y,-.093,o.step-.193,.091,.092,'#706c65');
    return;
  }
  if(o.kind==='agroPipe'){
    const n=Math.ceil(o.step/3.765),step=o.step/n;
    for(let i=0;i<n;i++){
      const left=-o.step*.5+i*step+.021,right=left+step-.032;
      const c=i%2?'#968d7b':'#aa9f89';
      line(left,.28,0,right,.28,0,.322,c,q?16:9);
      if(i)line(left-.033,.28,0,left+.013,.28,0,.31,'#706758',10);
      if(q)for(const edge of [left,right]){
        const [x,y,z]=p(edge,0,0),end=B.frame(x,y,z,o.a+(edge===left?-1:1)*Math.PI*.5);
        end.disk(0,.28,.002,.318,'#b8aa94',.847,16);
        end.disk(0,.28,.004,.237,'#3f3d35',.86,16);
      }
    }
    return;
  }
  if(o.kind==='agroTicket'||o.kind==='agroPump')return drawAgrosnabFuel(B,F,o,q);
  if(o.kind==='agroDoor')return drawAgrosnabDoor(B,F,o,q);
  return drawAgrosnabYard(B,F,o,q);
}

function paintAgrosnab(g,q,cx,cz,reach){
  const [x,z,a]=agrosnabOrigin,[U,V]=agrosnabPoint(cx,cz);
  const clip=1.415*reach+7;
  if(U+clip< -112||U-clip>65||V-clip>166||V+clip< -98)return;
  const near=(u,v,r=0)=>Math.abs(u-U)<clip+r&&Math.abs(v-V)<clip+r;
  const {stroke,path,fill,line}=pineRoadPaint(g);
  const [X,Z,A]=pineTrailOrigin,c=Math.cos(A),s=Math.sin(A);
  const {south}=pineForkPaths();
  const road=(t,b=0)=>{
    const [u,v]=south(t,b);
    return agrosnabPoint(X+c*u+s*v,Z-s*u+c*v);
  };
  g.save();g.translate(x,z);g.rotate(-a);
  g.lineJoin='round';g.lineCap='butt';
  if(near(11,58,112)){
    const apron=[...path(road,144,234.763,-3.527),
      [41.38,-26.173],[43.829,-22.973],[46.973,-25.266],[49.773,-22.741],[47.818,-19.381],
      [46.623,-16.251],[47.219,-11.241],[47.13,5.172],[46.402,16.738],[45.392,28.423],
      [44.632,40.572],[42.629,46.733],[40.992,48.484],[37.765,49.184],[30.543,48.837],
      [29.435,54.831],[29.21,60.822],[29.723,78.255],[29.45,79.7],[29.876,90.948],
      [25.193,91.279],[24.774,86.134],[24.217,71.411],[23.732,55.36],[22.414,48.031],
      [19.396,44.573],[16.77,42.331],[10.521,39.987],[3.648,40.822],[-3.986,39.413],
      [-9.978,39.265],[-10.6,42.392],[-10.297,48.287],[-9.822,59.967],[-18.749,60.3],
      [-18.978,49.111],[-18.168,41.329],[-19.622,32.141],[-18.961,16.953],
      [-19.649,9.609],[-20.73,6.872],[-22.666,5.07],[-28.68,3.664]];
    stroke([...apron,apron[0]],1.73,'#564c3e3a');
    stroke([...apron,apron[0]],.79,'#89806d5d');
    fill(apron,'#897d6d');
    fill([[-17.96,59.08],[-12.68,59.27],[-9.886,66.07],[-20.566,66.21]],'#938976');
    fill([[21.124,57.49],[21.203,63.996],[20.174,67.919],[15.027,69.413],[-5.875,68.04],
      [-6.91,60.681],[12.784,61.064],[13.336,59.15],[19.942,60.237]],'#9e9384');
    // The parking bay runs up to the verge of the narrow footpath.
    const bay=[[29.168,41.59],[42.512,39.522],[45.387,43.621],[44.363,52.46],
      [42.538,53.42],[33.494,52.768],[27.428,50.494]];
    stroke([...bay,bay[0]],1.37,'#90775265');
    fill(bay,'#8e8272');
    stroke([[30.845,52.861],[38.971,53.976],[44.981,54.819]],1.109,'#ac997d');
    stroke([[31.352,53.526],[43.385,54.929],[43.056,59.553],[31.308,59.953],
      [28.299,55.757]],.964,'#7f705c68');
    fill([[30.24,54.63],[43.397,55.381],[43.19,59.942],[26.857,60.87]],'#998b78');
    for(const d of [-1,1]){
      const track=[[42.476+d*.784,37.926],[43.751+d*.645,44.747],
        [42.653+d*.523,47.893+d*.67],[39.316+d*.221,49.781+d*.733]];
      stroke(track,.385,'#463c3343');stroke(track,.147,'#604e3e5b');
    }
    fill([[31.241,59.402],[41.991,59.886],[43.483,70.346],[38.223,70.983],
      [31.462,68.622],[26.829,65.435]],'#968671');
    fill([[-45.959,65.789],[-26.349,63.978],[-20.306,98.881],[-40.23,101.27]],'#887b64');
    stroke([[10.926,47.82],[15.773,50.441],[17.138,57.613],[16.483,67.217]],1.332,'#ab9b81');
    stroke([[27.777,68.392],[38.293,70.096],[39.261,78.412]],4.891,'#988872');
    // Two traversable lanes around the arched cash booth. Preserve
    // exposed masonry on the island, and the plant strip to its right.
    fill([[-10.462,8.086],[-8.688,7.27],[-2.119,8.882],[1.776,9.944],
      [2.229,32.071],[-1.489,35.682],[-10.422,34.41]],'#716e68');
    fill([[-5.399,19.372],[-3.869,19.497],[-3.09,26.857],[-2.649,31.186],[-6.43,31.121],
      [-5.206,26.151]],'#999387');
    const strip=[[-11.976,11.971],[-10.548,10.367],[-10.445,34.133],[-11.267,36.131],[-11.8,29.338]];
    fill(strip,'#777544');stroke(strip,.45,'#84736569');
    const through=[[-19.731,.544],[-13.86,8.59],[-14.595,21.04],[-14.49,34.621],[-14.426,56.452]];
    const byBooth=[[-16.514,1.002],[-10.271,6.734],[-7.983,12.715],[-7.413,23.829],[-7.628,31.223],
      [-5.419,34.051],[1.268,35.678],[12.431,36.235],[23.659,35.584]];
    const redCar=[[-6.842,1.313],[-3.582,7.73],[-2.925,12.312],[-2.453,23.135],
      [-2.167,30.095],[.399,34.019],[7.323,34.626],[17.391,35.034],[26.184,35.845]];
    const cross=[[6.176,.363],[17.338,5.679],[21.777,12.839],[23.338,21.45],
      [25.645,35.861],[26.276,47.86],[27.972,80.03]];
    const loop=[[22.351,36.243],[30.13,36.55],[36.658,36.747],[41.029,35.222],[42.576,30.087],
      [44.23,18.761],[44.991,.268],[44.08,-11.237],[42.821,-16.461],[36.573,-22.722],[32.128,-29.07]];
    const access=[[25.11,-9.957],[32.896,-6.788],[38.872,-1.276],[40.346,8.982],
      [38.067,26.772],[35.341,33.174],[26.235,35.911]];
    const across=[[.721,.976],[1.531,12.992],[1.274,25.223],[1.084,29.268],
      [.146,32.592],[1.483,36.208],[26.371,35.073]];
    g.save();
    g.beginPath();
    for(const [u,v] of apron)g.lineTo(u,v);
    g.closePath();g.clip();
    g.lineJoin='round';g.lineCap='round';
    const routes=[through,byBooth,redCar,cross,loop,access,across];
    for(const pts of routes){
      stroke(pts,4.822,'#332d281b');
      stroke(pts,3.29,'#47423e34');
      stroke(pts,2.273,'#b2a49726');
    }
    let seed=298647;
    const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
    for(let i=0;i<498;i++){
      const u=random()*74-22,v=random()*83-22;
      const r=random()**2*.773+.043,l=r*(1+random()*1.723),a=random()*6.28;
      if(!near(u,v,l))continue;
      g.beginPath();g.ellipse(u,v,r,l,a,0,6.284);
      g.fillStyle=['#d9c69035','#6d573142','#49393453','#5943353f','#dbc9ab46'][i%5];
      g.fill();
    }
    for(const pts of routes){
      for(const d of [-1,1]){
        const edge=pts.map(([x,z],i)=>{
          const [l,h]=pts[i-1]||pts[0],[r,k]=pts[i+1]||pts[i],a=Math.atan2(r-l,k-h);
          return [x+d*.794*Math.cos(a),z-d*.794*Math.sin(a)];
        });
        stroke(edge,.559,'#261e1924');
        stroke(edge,.272,'#55493959');
        stroke(edge,.138,'#ac988748',[.771,.241]);
        for(const s of [-1,1])
          stroke(edge.map(([u,v])=>[u+s*.117,v+.061]),.071,'#201e1c47',[.123,.067]);
      }
    }
    if(q){
      // A stable field of gravel and chips shared across texture seams.
      for(let i=0;i<4177;i++){
        const u=random()*74-22,v=random()*96-31,s=random()*.091+.041;
        if(!near(u,v))continue;
        g.fillStyle=['#ccbea579','#34312886','#36342d6e','#f3e8cd73'][i%4];
        g.fillRect(u,v,s,s*.741);
      }
    }
    g.restore();
  }
  agrosnabShoulder(g,near,road,{line,fill,path,stroke});
  g.lineCap='butt';
  const worn='#e5dfcba9',rubber='#302e2c29';
  for(const d of [-1,1]){
    for(const b of [.933,2.587])line(road,81.89,253.702,d*b,.357,rubber);
    line(road,81.89,d<0?151.19:224.1,d*3.393,.114,worn);
    if(d>0)line(road,224.1,253.702,3.393,.104,'#ece7d453',[3.482,.819]);
    line(road,87.115,135.702,d*3.43,.063,'#e6dfd3a9',[.74,2.25]);
  }
  line(road,81.89,167.103,0,.118,worn);
  line(road,167.118,223.63,0,.126,'#dbd5c490',[1.046,1.01]);
  line(road,223.631,253.702,0,.112,'#dcd5c140',[1.913,3.951]);
  line(road,212.021,233.621,-3.347,.103,'#dedac182',[.958,.996]);
  line(road,233.622,253.702,-3.347,.112,'#d9d4c248',[2.863,.641]);
  g.setLineDash([]);g.lineDashOffset=0;
  if(near(14,22,55))agrosnabRuts(g,near,stroke);
  g.restore();
}

function agrosnabRuts(g,near,stroke){
  // Wide pools on the apron and small depressions along individual
  // wheel tracks. Shore and reflected sky use the same heightfield.
  const pools=[
    [10.796,23.12,4.131,6.407,-.282],[16.661,22.578,5.374,3.19,-.866],
    [19.897,24.38,2.536,2.175,.708],[22.857,12.612,4.439,1.158,-.198],
    [10.513,12.901,3.316,1.814,-.851],[16.966,9.918,2.133,1.353,-.231],
    [24.293,29.673,2.116,2.949,-.969],[27.271,30.553,3.134,1.829,-.771],
    [31.421,31.624,1.381,.929,-.294],[37.158,28.452,2.121,1.042,.415],
    [22.531,-1.433,1.082,1.337,.811],[25.463,-3.127,3.127,1.612,-.991],
    [28.641,-5.572,1.823,.893,-.754],[29.184,2.823,1.831,.697,.312],
    [36.792,-12.843,4.692,2.724,-.342],[38.192,-17.553,1.424,1.649,.568],
    [33.451,-13.183,2.003,1.395,.322],[29.479,-9.207,1.343,.723,-.938],
    [13.728,20.36,2.366,1.487,-.087],[14.641,24.772,2.913,.654,-.422],
    [-14.115,16.6,2.345,1.345,.174],[-13.755,14.322,1.155,.682,.369],
    [-13.909,10.334,1.665,.517,.064],[-15.335,20.639,2.658,.417,.023],
    [-10.131,6.676,2.393,1.315,.792],[-5.595,8.311,2.843,.546,1.072],
    [3.949,12.785,1.811,.547,.153],[5.41,8.713,2.446,.913,.087],
    [7.166,16.371,1.018,.543,.245],[33.166,18.053,3.313,1.577,-.445],
    [35.423,14.883,2.393,.546,-.052],[30.352,6.314,1.937,1.041,-.358],
    [32.993,-4.431,2.263,.981,-.698],[44.122,-1.213,1.762,.923,.231],
    [20.052,18.737,1.376,.221,.141],[12.446,30.262,2.391,.967,1.096]];
  for(let i=0;i<75;i++){
    const u=-16.6+Math.abs(Math.sin(i*37.522))**1.5*56.019;
    const v=4.702+31.507*Math.sin(i*1.713+.273)**2;
    if(v>17&&v<31&&u<3&&u> -10.3||u>32&&v>26&&v<29)continue;
    pools.push([u,v,.219+.862*Math.sin(1.33*i)**2,.134+.315*Math.cos(i*.631)**2,1.357*Math.sin(i*.987)]);
  }
  for(const [u,v,l,r,b] of pools){
    if(!near(u,v,l+r))continue;
    const x=Math.sin(b)*l,z=Math.cos(b)*l;
    stroke([[u-x,v-z],[u+x,v+z]],2.741*r,'#352f2d53');
    wetPineRut(g,u,v,l,r,b);
  }
}

function agrosnabShoulder(g,near,road,{line,fill,path,stroke}){
  if(near(6,-16,48)){
    // Along the outside of the bend, a thin pale fringe next to the
    // white line gives way to a dark wheel rut and then a grassy bank.
    const strip=(left,right,from,to,col)=>
      fill([...path(road,from,to,left),...path(road,to,from,right)],col);
    strip(3.66,11.72,144.93,236.71,'#94826c');
    strip(7.216,19.388,160,227,'#7c7954');
    strip(9.095,17.886,156.81,223.6,'#7f8647');
    line(road,147.81,237.412,3.892,.526,'#7a7261');
    line(road,148.39,231.13,4.632,.687,'#51403156');
    line(road,163.37,227.904,6.487,.883,'#4c3a2f5b');
    for(let i=0;i<42;i++){
      const t=143.5+i*2.013;
      const b=7.76+Math.sin(.783*i+1)*1.038+Math.cos(i*.162)*.976;
      line(road,t,t+4.62,b,2.4,'#7e764667',[.974,.326]);
      line(road,t,t+2.874,b-.433,.654,'#797240a3',[.513,.109]);
    }
    for(let i=0;i<16;i++){
      const t=181.43+i*2.395;
      const [u,v]=road(t,4.444+.319*Math.sin(i*9.219));
      const [x,z]=road(t+.672,4.444+.319*Math.sin(i*9.219));
      const a=Math.atan2(x-u,z-v);
      if(!near(u,v,3))continue;
      wetPineRut(g,u,v,.462+.908*Math.sin(i*1.846)**2,.227+.176*Math.cos(i*1.05)**2,a);
    }
    for(const [t,length,b,w] of [[171.38,4.23,1.92,.351],[178.61,4.32,2.966,.29],
      [182.67,4.186,2.814,.349],[188.64,4.609,1.516,.277]]){
      const marks=[road(t,b),road(t+length*.64,b-.459),road(t+length,b-1.11)];
      stroke(marks,w,'#28201d48');
    }
    for(const d of [-1,1]){
      const marks=[road(175.932,-1.624+.816*d),road(181.459,-2+.816*d),
        road(187.21,-3.726+1.142*d),[15.662-.726*d,5.23+1.077*d],[18.759-.821*d,6.519+.626*d]];
      stroke(marks,.396,'#47342a50');
      stroke(marks,.164,'#95816b41',[.252,.132]);
    }
  }
  if(near(43,-58,48)){
    for(const b of [-1,1]){
      line(road,233.607,289.933,4.51*b,1.666,'#96857483');
      line(road,233.45,291.709,3.872*b,.576,'#776b5e49');
      line(road,235.971,291.703,4.197*b,.28,'#695b4d60',[4.39,.613]);
    }
    fill([...path(road,230.963,242.36,-3.652),road(246.916,-5.414),road(241.693,-6.541),
      road(235.722,-7.782),road(230.262,-9.991)],'#786854');
    for(let i=0;i<5;i++){
      const [u,v]=road(225.374+3.475*i,-5.513-.521*Math.cos(i));
      wetPineRut(g,u,v,1.671+.744*Math.cos(i*1.333),1.095-.141*i,2.892+.053*i);
    }
    line(road,236.61,260.072,4.589,.376,'#5b514898');
    for(let i=0;i<6;i++){
      const [u,v]=road(225.913+i*3.48,4.691+.291*Math.sin(i));
      wetPineRut(g,u,v,.781+.812*Math.sin(.851*i)**2,.286+.08*Math.sin(i),2.814);
    }
    for(let i=0;i<19;i++){
      const t=246.31+i*2.238;
      line(road,t,t+3.743,-9.441-2.793*Math.sin(i*1.234),4.386,'#6a5a394d');
    }
    // A broad pair of parallel black marks leading from the inner lane
    // into the gravel, visible when looking back at the cash booth.
    for(const b of [-.795,.795]){
      const left=[road(168.738,1.261+b),road(183.76,1.679+b),
        road(194.851,1.881+b),road(201.242,1.204+b),road(210.739,-.483+b),
        road(216.842,-2.458+b),road(220.552,-6.273+b)];
      stroke(left,.213,'#312c2843');
      stroke(left,.134,'#28221f27');
    }
  }
  if(near(31.3,112.3,59)){
    const loading=[[25.259,65.27],[37.488,64.483],[43.226,69.273],[42.251,97.816],
      [42.52,110.038],[44.08,122.04],[45.997,159.663],[34.987,161.774],[30.066,159.724],
      [28.944,129.472],[23.177,125.347],[19.736,116.96],[18.702,96.987],[19.638,73.94]];
    stroke([...loading,loading[0]],2.385,'#71605246');
    fill(loading,'#958774');
    const shadow=[[30.36,122.579],[42.917,121.577],[45.754,160.644],[33.544,161.259]];
    stroke([...shadow,shadow[0]],1.534,'#51443952');
    fill(shadow,'#53463e');
    stroke([[30.284,122.134],[44.93,120.813]],1.974,'#a39888');
    stroke([[30.218,90.746],[40.446,91.534],[41.435,102.532]],5.844,'#806e60a6');
    for(const b of [-.79,.79]){
      const main=[[26.433+b,54.32],[27.113+b,66.722],[27.924+b,83.592],
        [28.52+b,98.004],[30.192+b,134.119],[31.571+b,158.401]];
      stroke(main,.523,'#4039305b');stroke(main,.17,'#53403958');
      for(const v of [75.71,80.023,85.831,115.776]){
        const marks=[[27.144+b,v-7.281],[28.114+b*.884,v-2.773-.619*b],[30.621,v-.788-b],[36.47,v-b]];
        stroke(marks,.424,'#55433752');
        stroke(marks,.173,'#6455476b',[.368,.142]);
      }
    }
  }
}

// The ticket booth has three vaulted sections. All three are curved
// front to back. The two end caps on the central arch are blue.
function drawAgrosnabFuel(B,F,o,q){
  const {p,box,plane,post}=F;
  const enamel='#275790',blue='#244884',trim='#e1b035',dark='#292b2e';
  const cream='#eae5d8',shadow='#6a6963',steel='#a7a5a0',white='#e1e2dd';
  const rod=(a,b,r,c)=>B.rod(p(...a),p(...b),r,c,q?7:4);
  if(o.kind==='agroPump'){
    box(0,-.116,0,1.048,.247,1.419,'#817e75');
    box(0,.122,0,.998,.053,1.374,'#b3a995');
    box(0,.167,0,.714,.086,.836,'#312f30');
    box(0,.242,0,.648,1.224,.776,enamel);
    box(0,1.458,0,.719,.067,.853,'#2b65a0');
    box(0,1.521,0,.748,.031,.87,'#1c406b');
    for(const d of [-1,1]){
      const side=B.frame(...p(0,0),o.a+d*Math.PI/2);
      side.box(0,1.081,.333,.592,.296,.052,'#303a43');
      side.plane(0,1.109,.364,.514,.237,cream,'agroMeter');
      side.box(.14,.987,.331,.156,.064,.039,white);
      side.box(-.126,1.003,.335,.078,.046,.048,'#a84432');
      if(!q)continue;
      for(let j=0;j<5;j++)side.plane(.037,.309+j*.033,.332,.368,.017,'#1c3157');
    }
    // A single black hose lies on the gravel beyond the short pad.
    box(-.133,1.282,.414,.114,.146,.069,'#163353');
    box(.092,.507,.439,.121,.092,.116,dark);
    const hose=[[-.125,1.283,.436],[-.077,1.233,.57],[-.113,.978,.732],
      [-.201,.623,.864],[-.258,.38,.911],[-.275,.14,.945],[-.259,.041,.991],
      [-.176,.04,1.027],[-.025,.04,1.041],[.089,.046,1.021],[.129,.097,.94],
      [.137,.271,.83],[.091,.531,.511]];
    for(let i=1;i<hose.length;i++)rod(hose[i-1],hose[i],.016,'#212327');
    rod([-.125,1.23,.421],[-.181,1.014,.516],.027,shadow);
    rod([-.171,1.062,.492],[-.12,.976,.536],.021,dark);
    return;
  }
  box(0,-.201,0,2.514,.421,2.752,'#615f57');
  box(0,.188,0,2.472,2.18,2.666,enamel);
  box(0,.183,0,2.491,.117,2.698,blue);
  box(0,.296,1.333,1.739,1.998,.048,trim);
  box(0,.293,-1.333,1.725,1.992,.048,trim);
  box(0,2.277,0,2.558,.081,2.736,dark);
  for(const d of [-1,1]){
    for(const t of [-1,1])box(1.206*d,.231,1.314*t,.081,2.131,.094,blue);
    const S=B.frame(...p(0,0),o.a+d*Math.PI/2);
    if(d<0){
      S.box(.283,-.044,1.442,1.086,.242,.356,'#a69b83');
      S.box(.273,.207,1.254,.911,1.974,.08,'#9b9993');
      S.box(.273,.218,1.296,.823,1.89,.041,cream);
      S.box(-.047,1.123,1.343,.138,.032,.066,shadow);
      S.plane(.34,1.58,1.326,.383,.226,white,'agroCard');
      if(q)for(const y of [.569,1.405,2.002])S.box(.711,y,1.319,.031,.087,.033,steel);
    }else{
      S.box(.13,1.242,1.244,1.386,.973,.066,trim);
      S.box(.118,1.263,1.274,.827,.866,.06,'#c59832');
      S.box(-.689,.417,1.248,.571,.407,.066,steel);
      for(let i=0;i<6;i++)S.box(-.67,.454+.056*i,1.282,.481,.028,.045,shadow);
    }
    box(d*.632,1.098,1.473,.592,.049,.289,'#453735');
    for(const z of [-1.124,.962])S.box(z,.304,1.243,.039,1.96,.041,'#285188');
  }
  box(0,1.231,1.355,.717,.865,.086,'#736c64');
  box(0,1.278,1.399,.639,.766,.046,'#dbd7c7');
  plane(0,1.318,1.427,.561,.666,dark);
  plane(0,1.545,1.438,.559,.441,'#54585a');
  box(0,1.286,1.459,.632,.039,.127,cream);
  box(0,1.503,1.442,.579,.043,.047,cream);
  box(0,1.324,1.496,.165,.027,.063,shadow);
  if(q){
    for(let j=-4;j<=4;j++)box(j*.059,1.546,1.453,.011,.451,.017,'#858984');
    box(-.591,1.819,1.372,.369,.223,.051,'#94783e');
    plane(-.591,1.856,1.403,.303,.145,cream,'agroCard');
    plane(-.591,1.638,1.391,.272,.109,'#bc5143');
    plane(-.604,1.679,1.396,.228,.029,'#f1ccac');
  }
  const n=q?18:8;
  const sections=[[-1.322,-.906,.69,blue],[-.906,-.425,.844,trim],
    [-.425,.425,1.012,'#e3b945'],[.425,.906,.844,trim],[.906,1.322,.69,blue]];
  for(const [idx,[l,r,h,col]] of sections.entries()){
    const arch=(x,j,t=0)=>p(x,2.329+(h+t)*Math.sin(j*Math.PI/n),1.498*Math.cos(j*Math.PI/n));
    for(let i=0;i<n;i++){
      B.quad(arch(l,i),arch(r,i),arch(r,i+1),arch(l,i+1),col,'',.838+.216*Math.sin((i+.5)*Math.PI/n));
      for(const [x,other] of [[l,idx-1],[r,idx+1]]){
        if(!sections[other])B.tri(arch(x,i),arch(x,i+1),p(x,2.324,0),col,.911);
        else if(sections[other][2]<h){
          const delta=sections[other][2]-h;
          B.quad(arch(x,i,delta),arch(x,i+1,delta),arch(x,i+1),arch(x,i),col,'',.853);
        }
      }
    }
  }
  // Narrow seams between sections and small rectangular lamp above the window.
  for(const [x,h] of [[-1.323,.69],[-.906,.844],[-.425,1.012],[.425,1.012],[.906,.844],[1.323,.69]]){
    const arch=i=>[x,2.329+h*Math.sin(i*Math.PI/n),1.498*Math.cos(i*Math.PI/n)];
    for(let i=0;i<n;i++)rod(arch(i),arch(i+1),.012,Math.abs(x)>1?'#254679':'#b38a27');
  }
  box(0,2.781,1.369,.112,.094,.093,shadow);
  box(0,2.817,1.413,.098,.039,.027,dark);
}

function drawAgrosnabCar(B,F,o,q){
  if(o.shape==='gasTank')return drawAgrosnabTanker(B,F,o,q);
  if(o.shape==='van')return drawLaneVan(B,F,o,q);
  if(o.ajar)return drawAgrosnabSaloon(B,F,o,q);
  if(o.shape==='hatch')return drawPineTrailCar(B,F,o,q);
  if(o.shape==='saloon')return drawVineSedan(B,F,o,q);
  return drawPineClassic(B,F,o,q);
}

function drawAgrosnabTanker(B,F,o,q){
  const {p,box,disk,plane,post}=F;
  const iron='#524d4a',metal='#8a8b86',silver='#b8b8b1',white=o.workTruck?'#bd662f':'#e1e2dd';
  const blue=o.color,top='#7b9fa6',low='#446d7c',ink='#242426',red='#aa372b';
  const glass='#303e46',brass='#ce7736',rubber='#242325';
  const strut=(a,b,c,r=.021)=>B.rod(p(...a),p(...b),r,c,q?6:4);
  const lip=(s,v,h,r,d,c)=>B.rod(p(0,h,v),p(0,h,v+d),r,c,s);
  const y=1.86,n=q?28:16;
  box(0,.492,-.027,1.197,.319,5.956,iron);
  for(const z of o.axles){
    strut([-1.083,.473,z],[1.083,.473,z],iron,.081);
    box(0,.317,z,.431,.287,.36,'#413e3a');
  }
  box(0,.997,-1.118,2.218,.108,3.54,metal);
  box(0,.852,-1.161,1.62,.147,3.491,'#817568');
  box(0,.805,-2.898,2.271,.133,.323,iron);
  // The two facets on either flank give way to a recessed enamel panel.
  // Its four vertices are shared with the rings at both ends.
  const circle=(v,r,t)=>p(r*Math.sin(t),y+r*Math.cos(t),v);
  const rings=[[-2.764,.022],[-2.745,.244],[-2.695,.435],[-2.623,.601],[-2.545,.703],
    [-2.471,.76],[-2.338,.781],[.183,.781],[.219,.762],[.331,.681],[.417,.548],[.471,.251],[.479,.025]];
  for(let i=0;i<n;i++){
    const a=2*Math.PI*i/n,b=2*Math.PI*(i+1)/n,light=.81+.216*Math.cos(a);
    for(let j=1;j<rings.length;j++){
      const [v,r]=rings[j-1],[V,R]=rings[j];
      if(j===7&&Math.abs((i+.5)%(n/2)-n/4)<1)continue;
      B.quad(circle(v,r,a),circle(v,r,b),circle(V,R,b),circle(V,R,a),white,'',light+.026*Math.sin(i+j));
    }
  }
  for(const v of [-2.356,.167])lip(n,v,y,.791,.031,'#a09f95');
  for(const v of [-2.156,-.087]){
    lip(n,v,y,.789,.051,'#d7d4ca');
    box(0,1.088,v,1.506,.32,.14,metal);
  }
  post(0,2.548,-.65,.257,.16,'#7c7970',.257,12);
  box(0,2.684,-.65,.483,.064,.553,'#858984');
  strut([-.27,2.76,-.913],[.27,2.76,-.913],metal,.022);
  // Angular fenders around the rear bogie, double tyres and step.
  for(const d of [-1,1]){
    const side=B.frame(...p(0,0),o.a+d*Math.PI/2);
    const pt=(x,h,t)=>p(x*d,h,t);
    const line=(a,b,c,r=.017)=>B.rod(pt(...a),pt(...b),r,c,q?6:4);
    for(const z of o.axles){
      const x=-d*z,r=.457,h=.473,t=z<0?1.12:1.074;
      const wheel=t=>{
        B.rod(pt(t-.243,h,z),pt(t-.012,h,z),r,rubber,q?20:11);
        B.rod(pt(t-.012,h,z),pt(t,h,z),r,rubber,q?20:11,r-.017);
        side.disk(x,h,t,r-.014,'#28282a',.789,q?20:11);
        side.disk(x,h,t+.004,.31,'#151616',.79,q?18:10);
      };
      if(z<0)wheel(t-.261);
      wheel(t);
      side.disk(x,h,t+.008,.285,'#918d88',.912,q?18:10);
      side.disk(x,h,t+.011,.238,'#575656',.931,q?16:9);
      side.disk(x,h,t+.014,.167,metal,.816,q?14:8);
      B.rod(pt(t,h,z),pt(t+.048,h,z),.114,iron,9);
      side.disk(x,h,t+.051,.119,'#706c64',.753,9);
      if(q)for(let k=0;k<8;k++){
        const a=k*Math.PI/4,b=a+.196;
        side.disk(x+.204*Math.sin(a),h+.204*Math.cos(a),t+.016,.035,ink,.737,7);
        side.disk(x+.135*Math.sin(b),h+.135*Math.cos(b),t+.019,.015,silver,.886,6);
      }
    }
    box(.876*d,.917,-1.726,.534,.142,.921,metal);
    box(.904*d,.176,-2.267,.482,.724,.045,'#443f39');
    box(.949*d,.174,-2.295,.423,.361,.014,'#958672');
    box(.905*d,.392,.927,.464,.104,1.142,'#544f49');
    box(.932*d,.501,.949,.423,.037,1.147,metal);
    box(.806*d,.405,-.429,.46,.54,1.008,iron);
    for(const v of [-.728,-.14])box(.837*d,.441,v,.455,.493,.051,'#8e8b81');
    B.quad(pt(.77,.927,-2.141),pt(1.13,.927,-2.141),pt(1.13,.754,-2.312),pt(.77,.754,-2.312),metal);
    B.quad(pt(.77,.927,-1.286),pt(1.13,.927,-1.286),pt(1.13,.754,-1.12),pt(.77,.754,-1.12),metal);
    const bot=Math.PI/2+2*Math.PI/n,hig=Math.PI/2-2*Math.PI/n;
    B.quad(circle(-1.0775+d*1.2605,.781,d*bot),circle(-1.0775-d*1.2605,.781,d*bot),
      circle(-1.0775-d*1.2605,.781,d*hig),circle(-1.0775+d*1.2605,.781,d*hig),white,o.workTruck?'':'agroTank',1);
    // Thin belt around each end of the pressure vessel.
    for(const j of [1,2,3,4,5,6,8,9,10,11]){
      const [v,r]=rings[j-1],[V,R]=rings[j];
      const A=(v,r,s)=>circle(v,r+.003,d*Math.PI/2+s*d*Math.min(.61,.061/r));
      B.quad(A(v,r,1),A(V,R,1),A(V,R,-1),A(v,r,-1),red,'',.987);
    }
    for(const v of [-2.834,-.181]){
      box(d*1.075,1.105,v,.063,.331,.074,metal);
      box(d*1.071,1.408,v,.095,.064,.112,brass);
    }
    // Top and bead of the mudguard are separate rolled steel surfaces.
    for(let j=0;j<12;j++){
      const t=(k,r,x)=>pt(x,.531+r*Math.sin(Math.PI*k/12),2.076+r*Math.cos(Math.PI*k/12));
      const b=j+1;
      B.quad(t(j,.551,.52),t(j,.551,1.141),t(b,.551,1.141),t(b,.551,.52),blue,'',.8+Math.sin(j*.26)*.181);
      B.quad(t(j,.556,1.141),t(j,.491,1.141),t(b,.491,1.141),t(b,.556,1.141),low);
      if(q)B.rod(t(j,.49,1.143),t(b,.49,1.143),.014,'#74909a',4);
    }
    box(d*.878,.293,1.47,.467,.481,.028,ink);
    box(d*.915,.564,2.754,.371,.416,.46,blue);
    side.box(-d*1.063,.904,.916,1.196,.721,.052,blue);
    side.plane(-d*1.012,1.624,.851,1.015,.608,glass);
    B.quad(pt(.959,1.581,.565),pt(.959,1.581,1.67),pt(.847,2.205,1.535),pt(.847,2.205,.563),glass,'',.943);
    for(const z of [.526,1.412,1.708])line([.969,1.569,z],[.853,2.231,z-(z>1?.141:0)],blue,.043);
    line([.968,1.581,.538],[.97,1.581,1.703],top,.031);
    line([.859,2.202,.545],[.856,2.202,1.559],low,.033);
    box(d*.953,1.483,.743,.039,.037,.163,silver);
    // Mirror arms fold down towards the front hinge.
    line([.981,1.467,1.589],[1.19,1.809,1.771],ink,.014);
    line([.931,1.688,1.617],[1.195,1.853,1.768],ink,.018);
    box(d*1.183,1.795,1.756,.127,.258,.081,ink);
    box(d*1.183,1.823,1.71,.105,.209,.017,metal);
    if(q){
      for(const z of [.517,1.661])line([.949,.884,z],[.949,1.544,z],low,.011);
      for(let j=0;j<4;j++)side.box(-d*(1.942+j*.092),1.133,.636,.056,.183,.068,low);
      for(const z of [1.029,1.311,.677])side.box(-d*z,.61,1.019,.051,.041,.018,'#5e6263');
      for(const z of [-2.775,-2.57])line([1.088,1.078,z],[1.088,1.403,z],silver);
      line([1.092,1.402,-2.889],[1.092,1.402,-2.529],silver);
    }
  }
  drawAgrosnabCab(B,F,q,{iron,metal,silver,white,blue,top,low,ink,red,glass,brass,strut,y,workTruck:o.workTruck});
}

function drawAgrosnabCab(B,F,q,colors){
  const {p,box,disk,post}=F;
  const {iron,metal,silver,white,blue,top,low,ink,red,glass,brass,strut,y}=colors;
  const rear=B.frame(...p(0,0),F.a+Math.PI);
  const piece=(a,b,c,d,e,t)=>B.quad(p(...a),p(...b),p(...c),p(...d),e,'',t);
  box(0,.847,1.036,1.86,.743,1.216,blue);
  box(0,1.568,1.002,1.663,.676,1.073,glass);
  box(0,1.57,.458,1.838,.705,.092,blue);
  box(0,1.743,.389,1.076,.374,.071,ink);
  box(0,2.214,.996,1.787,.097,1.236,low);
  box(0,2.279,.994,1.69,.09,1.163,top);
  box(0,2.356,.964,1.529,.041,.978,'#7699a5');
  for(const d of [-1,1]){
    const pt=(x,h,t)=>[x*d,h,t];
    piece(pt(0,1.59,1.803),pt(.908,1.59,1.696),pt(.829,2.205,1.548),pt(0,2.21,1.654),glass,.984+d*.064);
    strut(pt(.918,1.605,1.685),pt(.826,2.229,1.546),top,.051);
    strut(pt(0,2.225,1.665),pt(.836,2.227,1.556),top,.032);
    strut(pt(0,1.585,1.81),pt(.918,1.583,1.705),low,.034);
    piece(pt(0,1.406,2.964),pt(.579,1.406,2.892),pt(.597,1.575,1.677),pt(0,1.591,1.748),top,1.013);
    piece(pt(.624,1.074,2.88),pt(.681,1.078,1.609),pt(.596,1.582,1.679),pt(.584,1.414,2.888),blue,.999);
    piece(pt(.616,1.07,2.885),pt(.963,.974,2.88),pt(.965,1.443,1.643),pt(.657,1.57,1.66),blue,.944);
    piece(pt(.941,1.594,1.708),pt(.96,1.443,1.644),pt(.623,1.529,1.804),pt(.623,1.605,1.727),low,.977);
    box(d*.839,.829,2.964,.506,.192,.113,blue);
    box(d*.851,.612,2.958,.464,.243,.097,low);
    disk(d*.874,.845,3.027,.149,ink,.851,14);
    disk(d*.874,.845,3.035,.136,silver,1.045,14);
    disk(d*.874,.845,3.044,.117,'#ddd6bd',1.148,14);
    disk(d*.841,1.062,2.98,.067,brass,1.216,10);
    if(q){
      strut(pt(.572,1.55,1.757),pt(.224,1.669,1.805),ink,.012);
      strut(pt(.146,1.671,1.815),pt(.664,1.661,1.761),ink,.013);
      box(d*.199,1.064,3.012,.025,.303,.028,'#bfc4bc');
      box(d*.851,.424,3.097,.166,.183,.053,iron);
      box(d*.887,.46,3.123,.042,.035,.01,metal);
    }
  }
  strut([0,1.567,1.809],[0,2.234,1.671],blue,.032);
  strut([0,1.415,2.978],[0,1.597,1.781],'#94afb5',.022);
  post(-.426,2.374,1.163,.126,.069,ink,.121,10);
  post(-.426,2.441,1.163,.094,.132,'#ed9236',.087,11);
  post(-.426,2.571,1.163,.087,.032,'#efa243',.01,11);
  box(0,.594,2.206,1.243,.683,1.479,blue);
  box(0,.617,2.963,1.196,.776,.074,low);
  box(0,.675,3.011,1.087,.655,.029,'#27272a');
  for(let i=0;i<8;i++)box(0,.698+i*.081,3.038,1.104,.031,.034,blue);
  for(const d of [-1,1])box(d*.556,.659,3.032,.053,.678,.057,metal);
  box(0,1.249,3.077,.232,.078,.031,silver);
  box(0,.414,3.002,2.219,.21,.195,'#635f58');
  box(0,.433,3.103,.506,.124,.026,'#e1dac6');
  // Rear manifold, narrow lid, reflectors and pale rear valance.
  rear.disk(0,y,2.77,.326,iron,.954,18);
  rear.disk(0,y,2.79,.301,metal,.982,18);
  rear.disk(0,y,2.809,.246,'#b6b7af',.883,18);
  rear.disk(0,y,2.829,.134,iron,.799,14);
  rear.box(0,y-.078,2.873,.164,.149,.112,'#686664');
  const skin=colors.workTruck?metal:'#d4d2cc';
  rear.box(0,.718,2.884,2.203,.741,.312,iron);
  rear.box(0,.741,3.051,2.294,.631,.085,skin);
  rear.box(0,1.382,2.792,2.252,.081,.567,silver);
  rear.box(0,1.312,3.103,2.245,.044,.026,red);
  rear.box(0,.464,2.982,2.282,.148,.104,iron);
  rear.box(0,.875,3.104,.529,.172,.028,'#dfd9cd');
  for(const d of [-1,1]){
    rear.box(d*.887,.916,3.109,.281,.212,.036,'#e6d7bd');
    rear.box(d*.623,.916,3.109,.247,.213,.042,d>0?red:brass);
    rear.box(d*.894,.575,2.983,.248,.083,.051,'#7c3d37');
    strut([d*1.081,1.42,-2.524],[d*1.078,1.125,-2.119],metal,.018);
    strut([d*1.047,1.476,-2.397],[d*.849,1.401,-1.964],brass,.019);
    rear.box(d*1.05,.842,2.571,.145,.519,.378,'#353638');
    for(let i=0;i<3;i++)rear.box(d*1.124,.907+i*.152,2.56,.022,.023,.383,iron);
  }
  for(const v of [-1.76,-.218]){
    for(const z of [-.057,.057])
      strut([0,2.581,v+z],[0,2.749,v+z],white,.017);
    strut([0,2.749,v-.058],[0,2.749,v+.058],white,.019);
  }
  if(!q)return;
  for(let i=0;i<12;i++){
    const a=2*Math.PI*i/12;
    rear.disk(.269*Math.sin(a),y+.269*Math.cos(a),2.823,.019,'#4c4644',.773,6);
    rear.disk(.269*Math.sin(a),y+.269*Math.cos(a),2.827,.012,'#8e867c',.942,6);
  }
}

// A booted car with the front left door left open. Omit the faces
// between the A and B pillars, including the trim and the side glass.
// The door leaf has its own footprint, picked up by both riders and walkers.
function drawAgrosnabSaloon(B,F,o,q){
  const {p,box}=F,{color,h:height}=o,W=o.w/2,L=o.l/2;
  const dark='#222429',seat='#393638',trim='#474548',chrome='#b2b1ad';
  const window='#2c353e',red='#a52625',amber='#d97738';
  const line=(u,v,c,r=.012)=>B.rod(p(...u),p(...v),r,c,5);
  const corners=(hw,front,rear,y,Y=y,b=.094)=>[
    p(-hw+b,y,front),p(hw-b,y,front),p(hw,y,front-b),p(hw,Y,rear+b),
    p(hw-b,Y,rear),p(-hw+b,Y,rear),p(-hw,Y,rear+b),p(-hw,y,front-b)];
  const floor=corners(.717,1.97,-1.993,.201,.254);
  const lip=corners(.804,2.053,-2.047,.453,.48);
  const mid=corners(W,2.015,-2.032,.644,.709);
  const arch=corners(.807,1.972,-2.004,.698,.812);
  const waist=corners(.77,1.025,-1.24,.853,.877);
  const edge=corners(.664,.386,-.976,1.359,1.36);
  const top=corners(.617,.267,-.875,1.398,1.399);
  const bridge=(lo,hi,col,k)=>{
    for(let i=0;i<8;i++){
      const n=(i+1)%8;
      if(i===2)continue;
      B.quad(lo[i],lo[n],hi[n],hi[i],col,'',k*[1,.872,.94,.839,.794,.782,.854,.961][i]);
    }
  };
  bridge(floor,lip,color,.8);bridge(lip,mid,color,1);bridge(mid,arch,color,1.18);
  bridge(arch,waist,color,1.294);bridge(waist,edge,window,1.02);bridge(edge,top,color,1.22);
  for(let i=0;i<8;i++)B.tri(top[i],top[(i+1)%8],p(0,height,-.326),color,1.302);
  for(const d of [1,-1]){
    const i=d>0?2:3,z=d>0?.876:-.137,sill=p(.725,.234,z),rail=p(.803,.465,z),ridge=p(W,.681,z);
    const flange=p(.807,.747,z),bottom=p(.772,.866,z),roof=p(.666,1.36,d>0?.301:-.157);
    B.quad(floor[i],sill,rail,lip[i],color,'',.733);
    B.quad(lip[i],rail,ridge,mid[i],color,'',.946);
    B.quad(mid[i],ridge,flange,arch[i],color,'',1.076);
    B.quad(arch[i],flange,bottom,waist[i],color,'',1.161);
    B.quad(waist[i],bottom,roof,edge[i],window,'',.955);
    B.rod(rail,bottom,.038,color,5);
    B.rod(bottom,roof,.041,color,6);
    B.rod(roof,edge[i],.023,trim,5);
    B.rod(bottom,waist[i],.019,dark,5);
  }
  B.quad(edge[2],edge[3],top[3],top[2],color,'',1.146);
  box(0,.204,0,1.481,.101,3.519,dark);
  box(0,.291,.325,1.532,.029,1.093,'#29282c');
  box(.73,.219,.334,.129,.114,1.089,'#803731');
  box(0,.684,.866,1.448,.153,.187,dark);
  box(0,.364,-.172,1.451,.368,.114,seat);
  box(-.744,.329,.32,.052,.513,1.163,'#313132');
  box(0,1.33,-.234,1.198,.032,1.109,'#6c6862');
  for(const d of [-1,1]){
    box(d*.376,.342,.166,.446,.14,.481,seat);
    box(d*.376,.397,-.053,.473,.487,.133,trim);
    box(d*.376,.894,-.069,.298,.167,.102,seat);
    if(q){
      box(d*.376,.442,.165,.312,.062,.39,'#53484a');
      box(d*.374,.508,.014,.317,.307,.041,'#524748');
      for(const e of [-1,1]){
        box(d*.376+.191*e,.472,.163,.068,.07,.421,trim);
        line([d*.376+e*.083,.824,-.069],[d*.376+e*.083,.929,-.069],chrome);
      }
    }
  }
  // Inclined steering rim with three spokes.
  const hub=p(.392,.761,.622);
  const rim=a=>p(.392+.167*Math.sin(a),.761+.131*Math.cos(a),.622+.077*Math.cos(a));
  for(let i=0;i<18;i++){
    B.rod(rim(i*.3491),rim((i+1)*.3491),.012,dark,5);
    if(!(i%6))B.rod(hub,rim(i*.3491),.021,dark,6);
  }
  B.rod(hub,p(.392,.634,.791),.046,trim,7);
  box(0,.326,.56,.14,.147,.593,seat);
  line([-.009,.44,.536],[.021,.584,.473],dark,.017);
  box(.021,.565,.471,.046,.048,.044,'#c7c1af');
  box(0,.277,L-.061,1.613,.184,.146,trim);
  box(0,.498,L-.082,.803,.135,.071,dark);
  box(0,.271,-L+.068,1.591,.186,.154,trim);
  box(0,.498,-L+.074,1.548,.193,.111,'#5b2226');
  box(0,.807,-1.693,1.461,.047,.586,color);
  box(0,.833,-1.393,1.419,.045,.287,color);
  for(const d of [-1,1]){
    const S=B.frame(...p(0,0),F.a+d*Math.PI/2);
    const pt=(x,y,t)=>[x*d,y,t];
    box(0,d>0?.333:.506,d*(L+.032),.517,.123,.017,'#d7d2c8');
    box(d*.561,.48,L-.083,.341,.174,.102,'#cfcac0');
    box(d*.746,.484,L-.091,.073,.159,.108,amber);
    box(d*.489,.492,-L+.018,.38,.187,.066,red);
    box(d*.705,.517,-L+.027,.083,.162,.067,amber);
    box(d*.391,.568,-L-.017,.103,.057,.024,'#bbb69d');
    box(d*.684,.725,-1.647,.189,.101,.669,color);
    box(d*.769,.535,-1.958,.06,.114,.21,red);
    box(d*.782,.525,1.982,.068,.074,.11,amber);
    line(pt(.701,.859,-1.222),pt(.621,1.356,-.943),color,.062);
    line(pt(.739,.863,-.934),pt(.663,1.369,-.849),dark,.037);
    line(pt(.673,1.378,-.888),pt(.673,1.366,.318),color,.029);
    line(pt(.691,.855,1.01),pt(.611,1.362,.357),color,.046);
    line(pt(.718,.873,-1.226),pt(.776,.862,-.141),dark,.023);
    line(pt(.826,.699,-1.911),pt(.827,.679,-.123),chrome,.009);
    box(d*.811,.736,-.753,.051,.056,.213,dark);
    if(d<0){
      line(pt(.775,.861,-.121),pt(.774,.844,.929),dark,.023);
      line(pt(.774,.866,-.14),pt(.664,1.368,-.156),trim,.044);
      line(pt(.826,.674,-.129),pt(.824,.667,.899),chrome,.009);
      box(-.803,.726,.043,.058,.06,.216,dark);
      box(-.868,.844,.741,.191,.105,.094,trim);
      line(pt(.763,.804,.815),pt(.871,.857,.729),dark,.036);
    }
    if(q){
      box(d*.816,.644,1.624,.029,.038,.106,amber);
      for(const z of [-1.019,-.132,.887]){
        line(pt(.78,.846,z),pt(.83,.667,z),dark,.005);
        line(pt(.83,.667,z),pt(.802,.314,z+(z<-.5?.198:0)),dark,.005);
      }
      line(pt(.762,.301,-.902),pt(.762,.306,.914),trim,.016);
      line(pt(.618,.727,1.95),pt(.626,.852,1.021),'#552e2a',.009);
      line(pt(.047,.869,1.006),pt(.461,.927,.919),dark,.012);
      for(const z of o.axles)box(d*.731,.093,z-.332,.193,.211,.024,dark);
    }
    drawPineWheels(B,S,d,{...o,samara:true},q,.293);
  }
}

function drawAgrosnabDoor(B,F,o,q){
  const {p,box,plane}=F,color='#993e39',dark='#29282b',metal='#acaba8';
  const line=(x,y,z,X,Y,Z,c,r=.019)=>B.rod(p(x,y,z),p(X,Y,Z),r,c,5);
  box(0,.312,0,1.039,.519,.096,color);
  box(.008,.376,-.054,.931,.392,.031,'#474142');
  box(.086,.548,-.094,.324,.044,.058,'#292427');
  box(-.16,.692,-.089,.168,.044,.041,'#262327');
  box(.336,.728,.052,.185,.054,.029,dark);
  box(.345,.757,.069,.151,.02,.012,metal);
  line(-.507,.68,.052,.504,.68,.052,metal,.011);
  line(-.503,.849,.023,.507,.859,.023,dark,.026);
  line(-.521,.816,0,.041,1.322,-.047,color,.037);
  line(.041,1.322,-.047,.501,1.337,-.055,color,.032);
  line(.501,1.337,-.055,.513,.817,0,color,.035);
  B.quad(p(-.47,.86),p(.476,.865),p(.47,1.313,-.05),p(.058,1.289,-.046),'#354047','',.902);
  line(-.363,.84,.026,-.386,.877,.136,dark,.026);
  box(-.377,.858,.139,.11,.109,.131,dark);
  box(-.314,.869,.139,.018,.089,.111,'#717a7c');
  if(q){
    plane(0,.802,-.057,.947,.016,metal);
    line(-.204,.872,.005,.173,1.211,-.025,'#4d5b68',.009);
    box(.413,.727,-.067,.048,.032,.024,'#8e2921');
  }
}

// Ribbed roofs, with optional exposed trusses under the long open shed.
function agrosnabRidge(B,F,q,w,d,eave,rise,red,sheet=false){
  const {p,box}=F,half=w*.5,edge=d*.5;
  const dark=sheet?'#615a53':'#673435',trim=sheet?'#8f8980':'#713935';
  const slope=(x,z)=>p(x,eave+rise*(1-Math.abs(x)/half),z);
  for(const s of [-1,1]){
    B.quad(slope(0,-edge),slope(s*half,-edge),slope(s*half,edge),slope(0,edge),
      red,'',s>0?1.103:.872);
    box(s*(half-.039),eave-.103,0,.104,.121,d+.034,dark);
    if(!sheet)B.tri(p(-half,eave-.02,s*(edge-.243)),p(half,eave-.02,s*(edge-.243)),
      p(0,eave+rise,s*(edge-.243)),red,.911);
    for(const j of [-1,1]){
      B.rod(slope(j*half,s*edge),slope(0,s*edge),.072,trim,6);
      if(!sheet&&q)B.rod(p(j*(half-.318),eave+.041,s*(edge-.231)),
        p(0,eave+rise-.131,s*(edge-.231)),.046,'#d7c1af',5);
    }
    const n=Math.ceil(w/(sheet?1.023:.918));
    for(let i=1;i<n;i++){
      const x=half*s*i/n;
      B.rod(slope(x,-edge),slope(x,edge),.022,trim,5);
    }
    if(q>1&&!sheet){
      const n=Math.round(d/.377);
      for(let j=1;j<n;j++){
        const z=d*j/n-edge;
        B.rod(slope(0,z),slope(s*half,z),.015,'#803735',4);
      }
    }
  }
  B.rod(slope(0,-edge-.079),slope(0,edge+.079),.104,trim,7);
}

function agrosnabWindow(B,F,x,b,t,w,h,q,shade=false){
  const {box,plane}=F,col='#e9e2d4';
  box(x,b-.042,t+.027,w+.114,h+.082,.093,'#827566');
  box(x,b-.021,t+.077,w+.071,h+.048,.043,col);
  plane(x,b+.043,t+.105,w-.083,h-.084,shade?'#e1dbd0':'#394347');
  box(x,b-.067,t+.113,w+.196,.086,.219,'#d4cfc5');
  if(shade){
    if(q)for(let y=.071;y<h-.031;y+=.085)
      plane(x,b+y,t+.109,w-.081,.013,'#afa89f');
    box(x,b+h-.061,t+.149,w+.068,.142,.133,'#c7c2b9');
    return;
  }
  box(x,b,t+.112,.069,h,.035,col);
  box(x,b+h-.495,t+.117,w-.042,.044,.036,col);
  if(q){
    for(let i=0;i<6;i++)box(x+(i-2.5)*(w-.114)/5,b+.044,t+.156,.016,h-.087,.018,'#676b63');
    for(let i=1;i<=2;i++)box(x,b+h*i/3,t+.159,w-.085,.019,.019,'#676b63');
  }
}

function drawAgrosnabBuilding(B,world,h,q){
  const [X,Z,a]=agrosnabOrigin,c=Math.cos(a),s=Math.sin(a);
  const local=(u,v,r=0)=>{
    const x=X+c*u+s*v,z=Z-s*u+c*v;
    return B.frame(x,world.surface(x,z),z,a+r);
  };
  if(h.id===-914){
    const R=local(-33.15,83.2,.155),{p,box}=R;
    agrosnabRidge(B,R,q,19.71,33.135,6.195,1.486,'#9b8a78',true);
    const iron='#814840';
    for(const d of [-1,1]){
      box(d*9.203,5.761,0,.261,.401,31.872,iron);
      box(d*9.203,5.73,0,.341,.062,31.885,'#663b35');
      for(const x of [3.206,6.51])
        box(d*x,7.631-.151*x-.142,0,.172,.132,32.893,iron);
    }
    for(const v of [-15.61,-7.804,0,7.804,15.61]){
      box(0,5.71,v,18.759,.214,.223,iron);
      for(const d of [-1,1]){
        B.rod(p(d*9.13,6.015,v),p(0,7.54,v),.157,iron,5);
        for(let i=0;i<6;i++){
          const x=d*1.52*i;
          B.rod(p(x,7.49-.251*i,v),p(x+1.516*d,5.837,v),.063,iron,5);
          B.rod(p(x,7.49-.251*i,v),p(x,5.809,v),.06,iron,5);
        }
      }
    }
    return;
  }
  // The mapped shape has a recess on both sides at the back. The
  // long front and the projecting gable use the same local datum.
  const A=local(6.641,68.821,Math.PI-.0721);
  const {p,box,plane}=A,plaster='#e6c6a5',peach='#d6ac8b',tile='#993e39',cream='#ead9bf';
  const oxide='#783d36',wood='#64473e',trim='#eae2d4',glass='#334044';
  const line=(u,y,v,U,Y,V,r,c)=>B.rod(p(u,y,v),p(U,Y,V),r,c,5);
  const wall=(x,t,w,d,h)=>{
    box(x,-.344,t,w+.085,.753,d+.104,'#76665b');
    box(x,.386,t,w,h-.386,d,plaster);
    box(x,.374,t,w+.112,.106,d+.136,peach);
    box(x,h-.202,t,w+.159,.196,d+.148,cream);
    box(x,h-.06,t,w+.264,.123,d+.218,wood);
  };
  wall(0,-.101,26.443,7.476,3.664);
  wall(.17,-6.736,11.452,6.506,3.586);
  const wing=B.frame(...p(.173,0,-5.122),A.a);
  agrosnabRidge(B,wing,q,12.143,10.288,3.638,1.944,tile);
  for(let i=-1;i<=1;i+=2){
    const d=B.frame(...p(.17,0,-6.756),A.a+i*Math.PI/2);
    agrosnabWindow(B,d,0,.989,5.714,1.369,1.88,q);
  }
  const main=B.frame(...p(0,0,-.101),A.a-Math.PI/2);
  agrosnabRidge(B,main,q,8.231,27.283,3.677,2.994,tile);
  // Maroon gable over the entrance and the two shuttered openings.
  const centre=-10.474;
  const G=B.frame(...p(centre,0,.756),A.a);
  agrosnabRidge(B,G,q,6.177,6.89,3.779,3.812,tile);
  B.tri(p(centre-2.919,3.514,4.012),p(centre+2.919,3.514,4.012),
    p(centre,7.44,4.012),peach,1.033);
  for(const d of [-1,1]){
    line(centre+d*2.914,3.794,4.029,centre,7.426,4.029,.064,cream);
    box(centre+d*2.673,.441,3.706,.243,3.314,.269,peach);
    box(centre+d*2.673,3.47,3.706,.341,.254,.321,trim);
    agrosnabWindow(B,A,centre+d*1.644,1.034,3.681,1.211,1.767,q,true);
  }
  box(centre,3.322,3.839,5.64,.451,.465,peach);
  box(centre,3.735,3.861,3.696,.13,.495,'#9b795a');
  plane(centre,3.797,4.135,3.526,.768,'white','agroFirm',1.125);
  box(centre,4.69,4.048,1.317,1.516,.08,'#b69074');
  box(centre,4.762,4.094,1.152,1.369,.047,'#dcba97');
  // Small board on the eaves, independent from the free-standing price list.
  box(-2.342,3.768,4.118,1.359,1.593,.062,'#e7d571');
  plane(-2.342,4.921,4.166,1.313,.396,'white','agroSpare');
  plane(-2.342,3.888,4.155,1.036,.689,trim,'agroCard');
  for(const d of [-1,1])line(-2.342+d*.51,3.834,4.066,-2.342+d*.51,4.517,2.704,.033,wood);
  // Inset doors, stepped concrete thresholds, smaller sheet canopy.
  for(const [x,w,hood] of [[centre,1.135,false],[-4.291,1.078,true]]){
    box(x,.306,3.727,w+.237,2.763,.277,'#92755e');
    box(x,.402,3.86,w+.057,2.582,.128,'#493531');
    box(x,.467,3.93,w-.027,2.123,.047,wood);
    box(x,2.656,3.935,w-.084,.267,.029,glass);
    if(q)for(const y of [.762,1.374,1.994]){
      box(x,y,3.954,w-.178,.467,.031,'#755143');
      box(x,y+.053,3.975,w-.249,.379,.017,'#624037');
    }
    box(x+w*.356,1.35,4.011,.036,.276,.074,trim);
    if(!hood){
      box(x,2.568,3.972,1.248,.756,.112,'#deb645');
      plane(x,2.729,4.038,1.214,.487,'white','agroSpare');
    }else plane(x,1.847,3.996,.338,.195,'white','agroCard',1.069);
    for(let j=0;j<3;j++)
      box(x,j*.135,4.412-j*.185,2.443-.19*j,.143,1.415-.329*j,j===2?'#b8aea0':'#918579');
    if(hood){
      for(const d of [-1,1]){
        const u=x+d*1.266;
        line(u,2.403,3.773,u,2.861,4.846,.035,wood);
        line(u,2.911,4.875,x,3.485,4.875,.049,oxide);
        B.quad(p(u,2.934,4.898),p(x,3.493,4.898),p(x,3.493,3.687),p(u,2.934,3.687),tile);
      }
      B.tri(p(x-1.278,2.91,4.88),p(x+1.278,2.91,4.88),p(x,3.492,4.88),oxide,1);
    }
  }
  for(const x of [-6.135,-.128,2.518,5.319,10.111])
    agrosnabWindow(B,A,x,1.073,3.664,1.33,1.569,q);
  for(const d of [-1,1]){
    const side=B.frame(...p(0,0),A.a+d*Math.PI/2);
    for(const x of [-2.149,.16,2.225])agrosnabWindow(B,side,x,1.269,13.229,1.226,1.5,q);
  }
  const back=B.frame(...p(0,0,-6.736),A.a+Math.PI);
  for(const x of [-3.875,-1.468,1.091,3.731])agrosnabWindow(B,back,x,1.017,3.267,1.196,1.697,q);
  for(const x of [-13.154,-7.632,13.151]){
    line(x,.262,3.78,x,3.391,3.78,.057,oxide);
    line(x,3.391,3.78,x,3.651,3.98,.058,oxide);
    line(x,.267,3.78,x,.121,4.131,.059,oxide);
  }
  // Compressor and surface conduit by the second entry.
  box(-2.369,2.391,3.871,.961,.693,.359,trim);
  A.disk(-2.481,2.737,4.056,.289,'#54585a',.908,14);
  if(q){
    for(let i=0;i<11;i++)box(-2.492,2.485+i*.047,4.063,.537,.013,.024,trim);
    line(-1.912,2.534,3.987,-1.719,1.918,3.985,.022,trim);
    line(-1.719,1.918,3.986,-1.719,1.553,3.7,.023,trim);
    for(const x of [-5.987,3.715,7.666,12.231]){
      box(x,3.218,3.781,.202,.1,.132,wood);
      box(x,3.244,3.851,.163,.061,.04,'#fff1c9');
    }
  }
}

function drawAgrosnabYard(B,F,o,q){
  const {p,box,plane}=F,w=o.step,k=o.kind;
  const brick='#9f5a46',cream='#d8d0b8',iron='#754239',red='#974d3f';
  const blue='#375c82',oxide='#533c34',shadow='#52504b',tin='#b6b0a5';
  const line=(u,y,v,U,Y,V,r,c)=>B.rod(p(u,y,v),p(U,Y,V),r,c,5);
  if(k==='agroBox'){
    box(0,-.116,0,.168,1.851,.152,'#dbd5c7');
    box(0,.914,0,w,.656,.283,blue);
    box(0,1.565,.019,w+.067,.064,.336,'#39495b');
    box(0,.951,.149,w-.031,.554,.044,'#366491');
    for(let i=0;i<4;i++)plane(0,1.026+i*.046,.178,.234,.017,'#234263');
    return;
  }
  if(k==='agroBench'){
    for(const d of [-1,1]){
      box(d*.685,-.153,0,.091,.578,.283,shadow);
      box(d*.685,.376,0,.079,.049,.428,iron);
    }
    for(let i=-1;i<2;i++)box(0,.416,.139*i,w,.074,.127,'#725742');
    return;
  }
  if(k==='agroMetal'){
    const d=o.fenceWidth,H=6.735;
    box(0,-.372,0,w,.943,d,'#615e5b');
    box(0,.534,0,w,H-.534,d,'#909193');
    box(0,H-.087,0,w+.142,.146,d+.213,'#656462');
    agrosnabRidge(B,F,q,w+.321,d+.416,H+.069,.753,'#848688',true);
    for(const sign of [-1,1]){
      const R=B.frame(...p(0,0),F.a+(sign<0?Math.PI:0));
      const face=d*.5;
      B.tri(R.p(-w*.5,H,face),R.p(w*.5,H,face),R.p(0,H+.798,face),'#929194',.936);
      R.box(0,.057,face,w*.726,4.667,.131,'#525357');
      const leaf=w*.357;
      for(const x of [-leaf/2,leaf/2]){
        R.box(x,.082,face+.083,leaf-.033,4.569,.059,'#828285');
        for(const y of [.191,2.4,4.592])R.box(x,y,face+.13,leaf,.063,.071,'#646468');
        if(q)for(let i=0;i<=19;i++)R.box(x+leaf*(i/19-.5),.099,face+.113,.023,4.508,.031,'#6f7072');
      }
      if(sign<0){
        R.box(0,4.97,face+.105,9.264,1.569,.125,shadow);
        R.plane(0,5.009,face+.18,9.151,1.478,'white','agroMetal');
      }
      const S=B.frame(...p(0,0),F.a+sign*Math.PI/2);
      for(let j=0;j<12;j++){
        const x=d*((j+.5)/12-.5);
        S.box(x-d/24,.511,w*.5,.119,H-.55,.111,'#707174');
        S.box(x,H-1.812,w*.5,2.213,1.044,.138,'#696867');
        S.plane(x,H-1.738,w*.5+.073,2.068,.885,'#424e54');
        for(const delta of [-.374,.374])S.box(x+delta,H-1.812,w*.5+.097,.041,1.015,.057,tin);
      }
    }
    return;
  }
  if(k==='agroSteel'){
    box(0,-.238,0,.435,.521,.439,'#a49d90');
    box(0,.271,0,.368,.057,.342,shadow);
    box(0,.291,0,.066,5.726,.275,iron);
    for(const d of [-1,1])box(0,.296,d*.121,.289,5.725,.038,iron);
    return;
  }
  if(k==='agroStack'){
    const d=o.fenceWidth,h=o.height,b=q?Math.ceil(h/.217):3;
    for(const x of [-.361,.361])box(w*x,-.23,0,.15,.391,d,'#716052');
    for(let i=0;i<b;i++){
      const n=(h-.149)/b;
      box(0,.134+n*i,Math.sin(i)*.041,w-.057*Math.sin(i),n-.013,d,
        ['#b49069','#b8a27b','#c0a57b','#ccaa78'][i%4]);
    }
    for(const x of [-.289,.289])box(w*x,.091,0,.051,h-.049,d+.135,'#675d53');
    return;
  }
  if(k==='agroSlab'){
    // Two rows of cast panels above a darker, continuous footing.
    box(0,-.24,0,w,.784,.185,'#a29f93');
    box(0,.513,0,w-.017,1.553,.139,'#d7d2c3');
    for(const d of [-1,1]){
      const R=B.frame(...p(0,0),F.a+(d<0?Math.PI:0));
      for(const y of [.533,1.271])
        R.plane(0,y,.081,w-.06,.738,cream,'castPanel',d<0?1.09:.931);
    }
    box(-w*.5,-.137,0,.117,2.276,.226,'#b7b2a7');
    box(0,2.021,0,w,.097,.192,'#c1baa7');
    return;
  }
  if(k==='agroBlue'){
    box(0,.116,0,w-.017,2.249,.097,blue);
    box(-w*.5,-.186,0,.113,2.643,.166,'#334956');
    for(const y of [.147,1.167,2.283])box(0,y,0,w,.074,.14,'#335370');
    if(q){
      const n=Math.ceil(w/.149);
      for(let j=0;j<n;j++)
        box(w*((j+.5)/n-.5),.173,-.053,.026,2.109,.021,'#44698b');
      line(-w*.48,.187,.066,w*.48,2.278,.066,.027,'#2d4057');
    }
    return;
  }
  if(k==='agroBar'||k==='agroLeaf'){
    const gate=k==='agroLeaf';
    for(const x of [-.492,.492]){
      box(x*w,-.213,0,.075,1.923,.074,iron);
      box(x*w,1.687,0,.093,.069,.096,red);
    }
    for(const y of [.183,.438,1.423])if(gate||y!==.438)box(0,y,0,w,.042,.062,iron);
    for(const d of [-1,1]){
      line(w*.493*d,1.421,0,0,1.063,0,.021,red);
      if(gate)line(w*.493*d,1.61,0,0,1.265,0,.018,iron);
    }
    const n=Math.ceil(w/(q?.191:.312));
    for(let j=1;j<n;j++)
      box(w*(j/n-.5),.204,0,.025,1.212,.029,gate?oxide:iron);
    return;
  }
  if(k!=='agroStore'&&k!=='agroLodge')return;
  const store=k==='agroStore',d=o.fenceWidth,h=store?4.514:3.379,half=d*.5;
  box(0,-.582,0,w+.047,.975,d+.063,shadow);
  box(0,.336,0,w,h-.336,d,store?brick:'#d8ba91');
  box(0,h-.204,0,w+.08,.176,d+.113,store?red:cream);
  agrosnabRidge(B,F,q,w+.726,d+.798,h,store?2.206:3.093,store?'#9b5147':'#91503e');
  const R=B.frame(...p(0,0),F.a+Math.PI);
  if(store){
    for(const x of [-3.141,3.149]){
      R.box(x,.018,half,4.63,3.936,.143,'#393c42');
      for(const d of [-1,1]){
        const mid=x+d*1.103;
        R.box(mid,.067,half+.1,2.175,3.756,.121,blue);
        R.box(mid-d*.997,.082,half+.168,.053,3.728,.073,'#263f57');
        if(q){
          for(let i=0;i<13;i++)R.box(mid+(i-6)*.16,.124,half+.167,.031,3.678,.025,'#315678');
          for(const y of [.133,2.052,3.746])R.box(mid,y,half+.19,2.083,.057,.051,'#4e7190');
          R.box(mid-d*.933,1.224,half+.234,.035,.272,.059,tin);
        }
      }
      R.box(x,4.069,half+.181,4.962,.136,.463,oxide);
    }
    for(const d of [-1,1]){
      const side=B.frame(...p(0,0),F.a+d*Math.PI/2);
      for(const x of [-3.41,0,3.41])agrosnabWindow(B,side,x,2.889,.5*w,1.612,1.017,q);
    }
    R.plane(0,h+.191,half+.176,1.207,.872,oxide);
    if(q)for(let y=h+.211;y<h+1.052;y+=.096)R.box(0,y,half+.187,1.176,.037,.039,iron);
    return;
  }
  // The gable facing the yard is blank. The door faces the lane.
  B.tri(R.p(-w*.5,3.211,half+.182),R.p(w*.5,3.211,half+.182),
    R.p(0,6.412,half+.182),'#d8ba91',1);
  R.box(0,3.237,half+.094,4.715,.204,.199,'#d8ba91');
  const G=B.frame(...p(0,0),F.a-Math.PI/2),edge=w*.5;
  G.box(-1.334,.096,edge+.041,1.128,2.591,.131,oxide);
  G.box(-1.332,.204,edge+.127,.983,2.329,.066,'#64513e');
  G.box(-1.332,.001,edge+.362,1.563,.189,.718,tin);
  G.box(-1.683,1.473,edge+.204,.036,.217,.063,cream);
  G.box(-1.34,2.631,edge+.23,1.896,.081,.701,iron);
  agrosnabWindow(B,G,.826,1.015,edge,1.282,1.422,q);
  agrosnabWindow(B,F,-.26,.967,half,1.627,1.506,q);
  for(const sign of [-1,1])R.box(sign*2.33,3.226,half+.076,.463,.17,.348,cream);
}

// The puddles are on one shallow plane. Trace the reflected sightline
// against the two roof profiles, pine trunks and booth on this site.
// This runs only for wet pixels; there is no second scene render.
function agrosnabReflection(){
  const [x,z,a]=agrosnabOrigin;
  const c=Math.cos(a).toFixed(8),s=Math.sin(a).toFixed(8);
  return [`
    mat2 toLocal = mat2(${c}, ${s}, -(${s}), ${c});
    vec2 puddle = toLocal * (streetXZ - vec2(${x},${z}));
    if (puddle.x > -22. && puddle.x < 48. && puddle.y > -55. && puddle.y < 39.) {
      vec2 eye = toLocal * rel + puddle;
      float alt = max(.08,cameraPosition.y - 26.56 + dot(eye, vec2(.00079,.00317)));
      vec2 dir = puddle - eye;
      float warp = eddy*.49 + stripe*.52 + fine*.77;
      shine = vec3(.656,.689,.72) * (.948 + coarse*.26 + stripe*.124);
      if (dir.y > .025) {
        float t = (65. - puddle.y)/dir.y;
        float u = puddle.x + dir.x*t + 1.77*warp;
        float h = alt*t + warp;
        float front = 3.64 + max(0.,3.84 - 1.252*abs(u-17.33));
        float ridge = 6.69 * (68.86-puddle.y)/(65.-puddle.y);
        bool inWing = u > -6.73 && u < 20.48;
        if (inWing && h < ridge) shine=vec3(.183,.063,.041);
        if (inWing && h < front) {
          shine=vec3(.54,.365,.238);
          if ((h<2.77 && abs(u-17.29)<.708) ||
              (u<14. && h>.98 && h<2.91 && fract(u/3.08)>.473))
            shine=vec3(.08,.063,.056);
          if (h>3.74 && abs(u-17.33)<(h-3.63)*.247) shine*=.72;
        }
        if (u>29.63 && u<35.53 && h<5.71-.671*abs(u-32.59))
          shine=h>3.4?vec3(.175,.074,.047):vec3(.433,.314,.208);
        if (u > 22. && u<29.96 && h<4.2) shine=vec3(.132,.126,.112);
        float ty = (48.5-puddle.y)/dir.y;
        vec2 grove = vec2(puddle.x+dir.x*ty+warp,alt*ty+warp);
        if (grove.x > -8.61 && grove.x < 6.31) {
          float stem = abs(fract((grove.x+.43)/3.126)-.5);
          if (grove.y < 19.5 && (stem<.057 || grove.y > 14.41+4.31*stem))
            shine = vec3(.048,.06,.021);
        }
        if (abs(grove.x-15.434)<.712 && grove.y>1.3 && grove.y<5.392) shine=vec3(.634,.427,.128);
      }
      if(dir.x < -.02 && puddle.x> -3.13){
        float t = (-3.377-puddle.x)/dir.x;
        float u = puddle.y + dir.y*t + warp;
        float h = alt*t + warp*.57;
        if (abs(u-28.429) < 1.45 && h < 3.36)
          shine = h<1.38 || h>2.36 ? vec3(.032,.096,.237) : vec3(.619,.422,.061);
        if (abs(u-23.147)<2.06 && h<1.32) shine=vec3(.157,.037,.026);
      }
      shine *= .917+stripe*.406+eddy*.311+fine*.137;
      mirror = clamp(horizon*horizon*(.796 + coarse*.36) + stripe*.362, .052, .874);
    }
  `];
}

// Looking back from the railway bridge. The blue direction board faces
// the bridge, the opposite white-and-blue posts face the forest fork.
function detailAgrosnabBend(site,axis){
  const at=(kind,t,b,turn,opts={})=>{
    const [u,v,a]=axis(t,b);
    site.put(kind,u,v,a+turn,{meshSeat:true,...opts});
  };
  at('agroEast',267.77,7.355,.022,{step:3.691,fenceWidth:.176});
  at('agroCabinet',245.383,-6.29,1.485,{step:.735,fenceWidth:.536});
  // Two ranks of black insulators. The line crosses the bend on a
  // chord, then follows the railway rather than the centre of Lenina.
  const posts=[[145.572,21.742],[203.762,11.721],[266.512,-9.273],[311.04,-9.053]];
  const end=posts.map(([t,b])=>site.point(...axis(t,b)));
  const heading=end.map(([x,z],i)=>{
    const [u,v]=end[Math.max(i-1,0)],[X,Z]=end[Math.min(i+1,end.length-1)];
    return Math.atan2(X-u,Z-v);
  });
  for(let i=0;i<end.length;i++){
    const [x,z]=end[i],a=heading[i],next=end[i+1];
    const [u,v]=axis(...posts[i]);
    site.put('agroElectric',u,v,a-pineTrailOrigin[2],
      {step:.195,fenceWidth:.194,meshSeat:true,next,nextHeading:heading[i+1]});
    if(i>=2){
      const offset=2.641;
      const U=u+offset*Math.sin(a-pineTrailOrigin[2]),V=v+offset*Math.cos(a-pineTrailOrigin[2]);
      site.put('agroStay',U,V,a-pineTrailOrigin[2],
        {step:.187,fenceWidth:.187,meshSeat:true,top:[x,z],power:true});
    }
  }
  // Pine crowns stop short of the gravel turn-out. The drooping willow
  // marks the point where the verge narrows again.
  for(let j=0;j<4;j++)for(let i=0;i<22;i++){
    const t=163.233+6.516*i+1.723*Math.sin(i*17+j*1.193);
    const gap=9.512+17.961/(1+Math.exp((t-231)/4.664));
    const b=gap+j*5.726+1.998*Math.cos(i*13.8+j*.83);
    if((t<221&&j>1)||(t<184&&i%2===0)||t>301.2)continue;
    at('tree',t,b,t*1.327,{height:12.027+7.13*Math.cos(i*.231+j*23.37)**2,
      bor:true,pine:true,wild:true});
  }
  for(const [t,b,h] of [[225.87,14.971,11.472],[227.41,12.282,9.026],
    [215.676,19.04,7.336],[220.291,16.413,8.371],[240.772,11.038,10.729],
    [257.723,12.029,7.819],[293.571,7.61,8.89]]){
    at('tree',t,b,t*.158,{height:h,bor:true,birch:true,wild:true,young:true});
  }
  for(let i=0;i<14;i++){
    const t=164.165+i*10.446;
    at('titWestShishWeeds',t,t<231?20.331:8.451,-Math.PI/2,
      {step:10.317,depth:3.368,height:.463+i%3*.081,skipBlock:true});
    if(t>244)at('titWestShishWeeds',t,-13.328,-Math.PI/2,
      {step:11.81,depth:6.942,height:.411+i%2*.151,skipBlock:true});
  }
}

function agrosnabElectric(B,F,o,q,world){
  const {p,box,post}=F;
  const dark='#3c3631',charcoal='#35312b',white='#e1ddd2';
  post(0,-.191,0,.101,1.948,white,.093,8);
  post(0,1.753,0,.092,6.672,'#655649',.073,8);
  const next=o.next&&B.frame(o.next[0],world.surface(...o.next),o.next[1],o.nextHeading);
  for(const [y,n] of [[7.154,4],[8.108,2]]){
    box(0,y,-.008,n*.721,.109,.104,dark);
    if(q){
      box(0,y-.045,.001,.207,.19,.212,charcoal);
      for(const d of [-1,1])B.rod(p(0,y-.276,.04),p(.523*d,y+.021,.04),.026,charcoal);
    }
    for(let i=0;i<n;i++){
      const dir=i&1?1:-1;
      const u=dir*(n===2?.475:i>1?1.241:.428);
      post(u,y+.073,0,.021,.214,charcoal);
      post(u,y+.249,0,.063,.151,'#24211f',.053);
      if(q>1)for(const h of [.264,.319])post(u,y+h,0,.082,.026,charcoal);
      if(next)B.wire(p(u,y+.351),next.p(u,y+.351),.777+.031*i,.0122,'#363532',q?16:6);
    }
  }
  if(q){
    for(const h of [1.761,5.451,5.78,7.648])post(0,h,0,.104,.038,'#453a33',.104,7);
    box(0,1.322,0,.189,.214,.173,'#dcd9ce');
    box(0,1.413,0,.191,.043,.175,dark);
  }
}
