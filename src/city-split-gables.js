'use strict';

// The mosaic house, the recessed balcony, and the five white eyebrows
// opposite. Fronts are measured separately from the roof footprints.
function detailSplitGables(ctx){
  const {lot,cottage,apron,panel,sheet,gate,tree,bush}=ctx;
  const {put,point,poly}=lot;
  const earth='#ae6947',pink='#bb7c70',sea='#2b679b',silver='#a7a5a2',pine='#245944';
  const ash='#796e5f',olive='#8c805e',tin='#86837d',tile='#824334';
  const gable={shape:'gabled',ridge:0,closedGable:true,continuousFront:true};
  const flat={flatRoof:true,noReturns:true,continuousFront:true};
  cottage(-729,3,'mosaicWall','#d1c5b7','#bcb7aa',6.986,3.407,
    {...gable,floors:2,gableColor:'#d1c5b7',plastered:true,noReturns:true});
  cottage(-730,3,'horseVane',olive,'#7f4338',3.24,4.291,{...flat,plastered:true});
  cottage(-731,3,'stoneWing',ash,tin,4.559,1.08,{...flat,plastered:true});
  cottage(-732,3,'fourLights',olive,'#7f4338',3.69,.783,{...flat,plastered:true});
  cottage(-737,1,'fiveBrows',earth,tile,3.656,2.911,{brightSeams:true});
  cottage(-738,1,'pinkPair',pink,tin,3.184,2.407,{plastered:true,brightSeams:true});
  cottage(-739,1,'aquaHip',earth,'#629691',3.494,2.739,{brightSeams:true});
  cottage(-740,1,'swingBay','#b27950','#43484e',2.598,1.068,
    {...gable,garage:true,gableColor:'#aa6439',noReturns:true});
  cottage(-741,1,'ironChair',earth,'#706c61',3.224,2.388);
  cottage(-742,1,'highBlocks','#b9b8ae','#533d34',5.612,1.326,{...flat,floors:2});
  cottage(-743,1,'seaFoam','#8bb0a6','#5f5a53',3.346,2.14,{plastered:true});
  cottage(-751,1,'hazelPair',earth,'#66584e',3.717,2.318);
  for(const [id,H,t] of [
    [-733,2.612,1.38],[-734,2.174,1.116],[-735,2.563,1.356],[-736,2.62,.692],
    [-744,2.395,1.218],[-745,2.222,.617],[-746,2.395,1.173],[-747,2.631,1.172],
    [-748,2.553,1.428],[-749,2.479,.92],[-750,2.16,.728],[-752,2.384,1.633],
    [-753,2.062,1.315],[-754,2.618,.896]])
    cottage(id,id>=-736?3:1,'barn',id%2?ash:earth,id%4?tin:tile,H,t,
      {garage:true,shape:'gabled',ridge:id%3?0:3});

  // The former pair of paved aprons extends up to the corrugated fence.
  const gateA=(x,z,u,v,withDoor)=>panel('CutCorners',x,z,u,v,'#824332',
    {wicket:withDoor,fenceWidth:.123});
  sheet(1504.193,70.707,1502.346,77.849,'#997760');
  gateA(1508.187,71.115,1504.193,70.707,true);
  sheet(1518.314,72.107,1508.187,71.115,silver);
  gateA(1522.712,72.682,1518.314,72.107,true);
  sheet(1522.712,72.682,1521.67,80.547,silver);
  sheet(1521.67,80.547,1525.621,81.058,silver);
  apron(1505.961,70.577,1506.646,67.119,3.996,'pavers');
  poly('pavers',[1517.805,72.175],[1522.737,72.752],[1522.11,79.057],[1527.276,79.668],
    [1528.294,70.622],[1518.317,69.627]);
  panel('Sheared',1518.226,71.217,1508.423,70.382,'#354129',{fenceWidth:1.04});
  for(const [x,z] of [[1508.633,69.436],[1517.567,70.312],[1518.541,71.603]])
    put('titWestBloomTyre',x,z,-.11,{step:.691,fenceWidth:.672});
  put('titWestIceBox',1523.016,77.824,1.446,{step:.755,fenceWidth:.644});
  tree(1499.128,82.314,5.668);
  tree(1503.642,76.818,6.759);
  tree(1514.069,77.773,3.914);
  tree(1516.478,80.14,3.195);
  for(const p of [[1500.923,82.719,1.653],[1502.043,78.159,2.178],[1503.464,78.051,2.238],
    [1508.886,72.616,3.483],[1510.177,72.863,2.626],[1511.482,73.527,2.763],
    [1513.483,75.641,3.381],[1515.853,74.883,3.024],[1516.679,74.387,2.889],
    [1517.662,74.139,2.826],[1518.587,73.606,2.721]])bush(...p);
  put('titWestLine',1528.132,71.891,Math.PI-.104,
    {step:.214,fenceWidth:.216,next:point(1566.148,74.327)});
  // Four green bays with white rings and stretched lozenges below.
  panel('GreenRings',1538.731,73.635,1528.467,72.508,'#52733f',{count:4});
  panel('GreenRings',1528.467,72.508,1527.526,78.024,'#52733f',{count:2});
  sheet(1538.731,73.635,1537.741,81.211,pine);
  sheet(1542.014,73.984,1538.731,73.635,pine);
  gate(1547.292,74.589,1542.014,73.984,pine,{rim:'#e7e5d7',inset:true,tall:true});
  sheet(1554.134,75.399,1547.292,74.589,pine);
  sheet(1550.16,95.899,1554.134,75.399,'#888d86');
  sheet(1550.16,95.899,1548.642,101.221,'#85887e');
  put('titWestVineTable',1528.882,78.073,Math.PI-.159,{step:5.457});
  for(const [x,z] of [[1526.178,77.675],[1531.574,78.51]])
    put('titWestSolid',x,z,0,{step:.103,fenceWidth:.103});
  const vineAngle=Math.PI-.168,dx=Math.cos(vineAngle),dz=Math.sin(vineAngle);
  put('titWestVineWalk',1548.273,83.142,vineAngle,{step:2.564});
  // Eight thin piers. The centre of the passage and the overhead arches
  // have no ground-level obstruction.
  for(const x of [-1.282,1.282])for(let i=0;i<4;i++){
    const z=(i/3-.5)*7.021;
    put('titWestSolid',1548.273+x*dx+z*dz,83.142-x*dz+z*dx,vineAngle,
      {step:.072,fenceWidth:.072});
  }
  for(const [u,v,h] of [[1547.161,80.751,.734],[1546.496,85.728,.981],[1545.564,89.426,1.485],
    [1549.689,86.303,1.879],[1549.164,90.155,2.082],[1548.853,92.902,2.278],
    [1550.504,83.642,2.141]])bush(u,v,h);
  pathUnderVines();
  function pathUnderVines(){
    const at=(x,z)=>[1548.273+x*dx+z*dz,83.142-x*dz+z*dx];
    poly('pavers',at(-.52,3.713),at(.52,3.713),at(.52,-6.314),at(-.52,-6.314));
    for(let i=0;i<2;i++)for(const d of [-1,1]){
      const z=4.686+i*2.626;
      poly('gravel',at(d*.56,-z+1.18),at(d*1.313,-z+.977),at(d*1.289,-z-.966),at(d*.56,-z-1.153));
    }
  }
  for(const p of [[1552.389,77.109,5.93],[1541.553,77.478,3.926],[1536.683,79.684,4.109],
    [1534.321,76.456,2.731],[1550.806,79.671,3.174],[1551.349,81.355,4.125],
    [1541.792,93.872,5.694],[1548.461,101.098,4.447]])tree(...p);
  for(const p of [[1528.601,73.966,1.157],[1529.268,74.606,1.459],[1531.515,76.259,1.772],
    [1533.831,74.232,.936],[1534.647,74.431,1.028],[1535.078,75.61,1.943],
    [1535.841,75.217,.819],[1537.127,75.716,.835],[1537.736,76.264,.945],
    [1540.126,76.522,2.475],[1541.018,75.781,2.827],[1548.914,75.821,2.363]])bush(...p);
  apron(1544.644,74.214,1545.351,70.423,4.411,'pavers');
  // The street drain is flush at driveways, and open by the turn.
  panel('RackDrain',1520.883,69.789,1551.861,72.592,'#744f3d',{fenceWidth:0});
  panel('RackDrain',1551.861,72.592,1555.206,74.247,'#63402d',{open:true,fenceWidth:0});
  panel('RackDrain',1555.206,74.247,1551.916,91.153,'#63402d',{open:true,fenceWidth:0});
  panel('TinyKerb',1538.63,73.049,1528.442,71.969,'#6a89ad',{fenceWidth:0});
  detailSwingVerge(ctx);
}

function detailSwingVerge({lot,patches,tree,bush,sheet,garden,gate,panel,path}){
  const {put,point,poly,car}=lot;
  const rut=(u,v,x,z)=>westWheelTracks(lot,patches,u,v,x,z);
  const brown='#78442f',slate='#827e74',blue='#266297',teal='#60838a';
  // The gaps between the five-bay concrete panel and the light-blue roof
  // are a children's swing, a garage entrance, and finally the blue gate.
  sheet(1492.686,48.851,1498.659,46.224,teal);
  panel('Galvanised',1498.659,46.224,1503.045,46.672,teal);
  garden(1503.045,46.672,1502.395,48.163,'#7b816d');
  garden(1502.395,48.163,1508.296,48.774,'#72765e');
  garden(1508.296,48.774,1508.722,44.946,'#83634e');
  gate(1508.722,44.946,1513.558,45.447,brown,{rim:'#663425'});
  panel('ConcreteLilies',1513.362,48.844,1523.522,50.333,'#9b9686',{count:5,fenceWidth:.169});
  panel('ConcreteLilies',1523.522,50.333,1524.23,46.539,'#8e8a7e',{count:2,fenceWidth:.158});
  panel('Galvanised',1524.23,46.539,1525.938,46.287,'#797971');
  put('titWestRopeSwing',1525.611,49.172,-.164,{step:1.886,fenceWidth:1.319,paint:'#60959d'});
  panel('CapGate',1530.128,46.347,1533.646,46.648,blue,{plate:'218'});
  garden(1533.646,46.648,1533.279,49.072,'#506135');
  panel('SunSlat',1533.279,49.072,1543.299,50.101,'#586832');
  garden(1543.299,50.101,1543.864,45.485,'#656849');
  sheet(1543.864,45.485,1545.983,47.688,'#6d6c60');
  gate(1545.983,47.688,1550.494,48.132,'#777c7d',{rim:'#53585a'});
  panel('CapGate',1550.494,48.132,1551.673,48.261,'#1c5084',{single:true});
  put('titWestVergeSeat',1549.668,48.911,.177,{step:.723,fenceWidth:.711,paint:'#b1653d'});
  put('titWestVergeSeat',1547.859,48.754,.095,{step:.987,fenceWidth:.539,bench:true,paint:'#92746c'});
  panel('SunSlat',1551.673,48.261,1551.273,51.287,'#746448');
  panel('SunSlat',1551.273,51.287,1557.211,51.826,'#78674a');
  panel('SunSlat',1557.211,51.826,1557.651,48.395,'#65563f');

  // The white car on the main carriageway changed position between
  // views. Only the charcoal hatchback on the grass belongs here.
  car(1552.088,62.479,2.426,'#34393c','hatch',
    {l:4.026,w:1.659,h:1.4,smallHatch:true,roofBasket:true});
  put('titWestPrunings',1556.348,62.374,-.42,{step:2.328,fenceWidth:1.729});
  put('titWestSand',1557.697,56.417,.181,{step:2.33,fenceWidth:1.72,paint:'#696e71'});
  poly('gravel',[1556.199,55.55],[1558.452,55.209],[1559.223,56.174],
    [1559.13,57.368],[1556.071,57.27]);
  panel('CapGate',1562.931,48.663,1566.278,49.015,'#6d372c',{plate:'222'});
  panel('SunSlat',1566.278,49.015,1565.979,52.415,'#684d41');
  panel('SunSlat',1565.979,52.415,1572.319,53.188,'#765c49');
  panel('SunSlat',1572.319,53.188,1572.518,50.738,'#795d49');
  put('titWestSand',1569.142,55.962,-.221,{step:3.765,fenceWidth:2.452,paint:'#d3b89b'});
  put('titWestSand',1571.001,55.683,-.263,{step:2.216,fenceWidth:1.978,paint:'#bdb5a8'});
  poly('sand',[1566.886,54.749],[1570.09,53.718],[1572.664,54.507],
    [1571.646,56.547],[1569.465,57.381],[1567.384,57.285]);
  gate(1572.804,53.634,1576.161,54.187,'#41675c',{rim:'#3a6055'});
  panel('SunSlat',1576.161,54.187,1580.533,54.91,'#5b7560');
  // The two dirt approaches merge before crossing the sandy shoulder.
  rut(1493.511,60.647,1497.302,46.874);
  rut(1510.629,61.217,1511.243,45.301);
  rut(1529.991,63.231,1530.169,53.639);
  rut(1530.169,53.639,1528.007,46.112);
  rut(1530.169,53.639,1531.912,46.648);
  rut(1545.738,64.713,1547.008,52.138);
  rut(1547.008,52.138,1547.352,48.05);
  rut(1563.483,66.042,1564.904,48.918);
  poly('pavers',[1558.379,48.089],[1561.91,48.429],[1561.823,50.623],[1558.221,50.314]);
  rut(1573.836,66.572,1574.333,53.663);
  poly('puddle',[1573.114,62.774],[1573.694,62.632],[1573.815,63.453],
    [1573.67,64.771],[1573.261,64.982],[1573.079,63.777]);
  path(1542.889,65.217,1550.99,48.237,.457);
  for(const [x,z] of [[1513.062,53.498],[1513.39,58.991],[1514.785,55.607],
    [1516.346,55.645],[1519.853,56.273],[1522.732,56.724],[1525.814,57.158],
    [1525.145,60.781],[1524.642,62.066],[1534.316,60.439],[1538.121,59.832]])
    put('titWestStake',x,z,x*.33,{step:.069,fenceWidth:.067});
  const poles=[[1507.103,59.15],[1543.44,60.525],[1571.166,64.465]];
  for(const [j,[x,z]] of poles.entries())put('borPole',x,z,-.107,
    {index:125+j,num:18+j,next:poles[j+1]?point(...poles[j+1]):point(1601.591,66.431)});
  for(const t of [[1494.451,49.221,4.418],[1499.703,50.576,2.749],
    [1534.481,52.971,2.954],[1538.527,54.061,3.319],[1540.756,56.035,2.392],
    [1554.889,59.032,4.821],[1553.839,53.125,3.777],[1574.649,58.145,3.289],
    [1576.145,59.805,4.38],[1580.119,58.721,3.523],[1578.376,61.186,4.511]])tree(...t);
  for(const p of [[1494.951,47.489,1.598],[1500.923,52.338,1.027],
    [1533.446,57.13,1.227],[1535.971,60.504,1.417],[1537.072,59.584,1.174],
    [1542.67,53.162,.919],[1541.859,53.764,1.749],[1555.629,52.663,1.207],
    [1567.126,57.385,1.025],[1566.783,58.619,.944],[1566.435,59.894,1.183],
    [1566.161,61.063,1.322],[1570.332,59.588,1.877],[1572.169,60.266,2.016],
    [1576.444,61.243,2.636],[1578.283,62.098,2.863],[1581.497,61.852,2.113]])
    bush(...p);
}

function splitStoneBand(B,F,L,y,h,q,jagged){
  const n=Math.ceil(L/4.85),m=Math.ceil(h/1.741);
  for(let i=0;i<n;i++)for(let j=0;j<m;j++)
    F.plane(((i+.5)/n-.5)*L,y+j*h/m,.029,L/n+.004,h/m+.004,'white','ochreStone');
  if(!jagged||!q)return;
  // Irregular top of the facing just above the lower lintels.
  const at=x=>F.p(x,y+h+.09+.071*Math.sin(x*5.472)+.084*Math.sin(13.71*x),.033);
  for(let i=0,n=Math.round(L/.147);i<n;i++){
    const a=L*(i/n-.5),b=L*((i+1)/n-.5);
    B.quad(F.p(a,y+h-.026,.033),F.p(b,y+h-.026,.033),at(b),at(a),i%2?'#806a54':'#756047','',F.s);
  }
}

function splitDish(B,F,x,y,R,a,q){
  const f=B.frame(...F.p(x,y,.467),F.a+a),milk='#d9dbd8';
  f.disk(0,0,0,R,milk,.961,q?18:9);
  if(!q)return;
  f.disk(.014,-.021,.009,R*.897,'#bec3bf',.974,17);
  B.rod(F.p(x,y-.178,.039),F.p(x,y,.428),.033,'#474941',6);
  B.rod(f.p(0,-R,.046),f.p(0,-.074,R*.938),.019,'#797c71',5);
  f.post(0,-.123,R*.945,.053,.114,milk);
  B.rod(F.p(x,y-.123,.097),F.p(x+.169,y-1.153,.103),.011,'#5b5952',4);
}

// Custom pitched planes meet at a single ridge, including the long
// asymmetrical run above the low garage to the right of the balcony.
function splitSlope(B,F,x,y,u,v,front,back,paint,metal,q){
  const {p}=F;
  const n=q===2?Math.ceil(Math.abs(u-x)/.207):Math.max(1,Math.ceil(Math.abs(u-x)/1.44));
  const point=(i,d,k=0)=>p(x+(u-x)*i/n,y+(v-y)*i/n+k,d);
  for(let i=0;i<n;i++){
    B.quad(point(i,front),point(i+1,front),point(i+1,back),point(i,back),paint,'',i%2?.936:.98);
    B.quad(point(i,front),point(i+1,front),point(i+1,front,-.116),point(i,front,-.116),paint,'',F.s*.946);
    if(q===2)B.rod(point(i,front,.011),point(i,back,.011),.019,paint,4);
  }
  for(const z of [front,back])B.rod(p(x,y-.133,z),p(u,v-.133,z),.083,metal,5);
  B.quad(point(0,front,-.121),point(n,front,-.121),point(n,.026,-.121),point(0,.026,-.121),metal,'',.761);
}

function drawSplitGablesFront(B,F,L,H,q,m,{window,rod,chimney,door}){
  const {p,box,post,plane}=F,r=L/2;
  const light='#e0dbca',milk='#e4e6df',clay='#ab6446',dark='#39332c',brown='#85583f';
  const blue='#245991',silver='#a6a7a3',tint='#405663',oak='#532f1c',lip='#ad917a';
  const plain=(x,y,w,h,panes=2,c=milk)=>{
    window(x,y,w,h,c,false,4);
    if(q){
      for(let j=1;j<panes;j++)
        box(x+(j/panes-.5)*w,y+.019,.105,.069,h-.029,.075,c);
      box(x,y-.091,.095,w+.225,.078,.199,silver);
    }
  };
  const framed=(x,y,w,h)=>{
    box(x,y-.117,.033,w+.338,h+.239,.033,lip);
    plane(x,y,.081,w,h,'white','window5');
    for(const d of [-1,1])box(x+d*(w/2+.033),y-.053,.105,.089,h+.067,.081,milk);
    box(x,y,.095,.073,h,.068,milk);
    box(x,y+h,.081,w+.286,.11,.149,light);
    if(!q)return;
    box(x,y+h+.128,.103,w+.479,.078,.239,lip);
    box(x,y+h+.204,.106,w+.563,.081,.224,'#aa8e76');
    box(x,y-.147,.154,w+.288,.124,.279,'#b3987f');
    box(x,y-.037,.139,w+.244,.038,.19,milk);
  };
  const brow=(x,y,w,h)=>{
    plain(x,y,w,h,2,milk);
    const v=y+h+.045;
    for(const d of [-1,1]){
      const x0=x+d*(.5*w+.034);
      B.tri(p(x0,v+.212,.129),p(x0,v-.012,.129),p(x0+.192*d,v+.212,.129),light,F.s);
      if(q)box(x0,y-.027,.109,.063,h+.044,.174,milk);
    }
    box(x,v+.195,.079,w+.519,.104,.206,light);
    if(q)box(x,v+.29,.096,w+.576,.08,.23,milk);
  };
  switch(m.tit){
    case 'mosaicWall':{
      splitStoneBand(B,F,L,.002,3.456,q,true);
      for(const x of [-3.675,.321,3.761])for(const y of [1.207,4.458])framed(x,y,1.411,1.583);
      framed(.078,7.452,.767,1.003);
      const crest=9.146;
      for(const j of [-1,1])for(const d of [-1,1])
        rod(0,crest+j*.231,.081,d*.148,crest,.081,.042,dark);
      splitDish(B,F,2.597,3.281,.37,.474,q);
      box(-1.765,5.57,.213,.932,.613,.411,'#bfbeb6');
      F.disk(-1.939,5.884,.43,.229,'#494c4a',.82,13);
      if(q){
        for(let j=0;j<7;j++)box(-1.931,5.691+.064*j,.438,.459,.021,.029,silver);
        for(const x of [-2.034,-1.517])box(x,5.513,.256,.052,.061,.578,dark);
        rod(-1.345,5.799,.214,-1.217,5.804,.035,.02,milk);
      }
      const top=H+m.pitch-.004;
      box(-4.449,top-3.512,-7.314,.632,3.344,1.951,silver);
      box(-4.449,top-.176,-7.314,.79,.119,2.118,'#656765');
      for(const d of [-1,1]){
        const face=B.frame(...p(-4.449+d*.323,top-.743,-7.314),F.a+d*Math.PI/2);
        for(let i=-3;i<=3;i++)face.plane(i*.233,0,0,.104,.193,'#444443');
      }
      break;
    }
    case 'stoneWing':
      splitStoneBand(B,F,L,.023,H-.024,q);
      plain(.011,1.973,2.242,1.488,3);
      splitSlope(B,F,-r-.07,H+1.297,r+.34,H+.146,.569,-m.depth-.024,m.roof,silver,q);
      B.tri(p(-r,H,.026),p(r,H,.026),p(-r,H+1.208,.026),'#7a634c',F.s);
      break;
    case 'horseVane':{
      const O=-1.873,high=H+m.pitch,eave=H+.117,shade='#6e6348';
      const profile=[[-r,eave+.828],[-5.475,eave+1.297],[-3.997,high-.842],[O,high],[r,eave]];
      for(let j=1;j<profile.length;j++){
        const [x,y]=profile[j-1],[u,v]=profile[j];
        const tint=j===1?'#adaea6':m.color;
        for(const z of [.027,-m.depth-.035])
          B.quad(p(x,H-.031,z),p(u,H-.031,z),p(u,v,z),p(x,y,z),tint,'',F.s);
        const d0=j===1?.325:0,d1=j===profile.length-1?.345:0,dy=(v-y)/(u-x);
        splitSlope(B,F,x-d0,y-d0*dy+.134,u+d1,v+d1*dy+.134,.796,-m.depth-.397,m.roof,light,q);
      }
      plain(-3.951,1.291,1.419,1.622);
      plain(.361,1.291,1.419,1.622);
      splitDish(B,F,-5.911,2.966,.443,-.344,q);
      splitStoneBand(B,F,L,.025,.366,q);
      // The balcony is set into the attic. The rail projects in front of
      // the shadowed glass, with an intermediate handrail on each return.
      box(O,3.519,.063,3.743,2.229,.132,shade);
      plane(O,3.586,.139,3.512,2.136,'#342b23','sidings');
      box(O,3.494,.327,3.676,.164,.841,light);
      for(let i=0;i<4;i++){
        const x=O+(i-1.5)*.568;
        box(x,3.672,.149,.565,1.529,.041,'#71482b');
        plane(x,3.783,.188,.488,1.263,'#2e3c3f');
        if(q)box(x,4.676,.206,.484,.063,.059,brown);
      }
      for(const d of [-1,1]){
        const x=O+1.817*d;
        box(x,3.629,.34,.103,2.211,.772,m.color);
        box(x,4.538,.364,.099,.098,.716,oak);
        for(let i=0;i<3;i++)box(x-d*.047*i,5.447+.114*i,.389,.166,.134,.823,'#615039');
      }
      box(O,5.734,.34,3.611,.087,.882,'#554234');
      box(O,4.527,.681,3.654,.104,.118,oak);
      box(O,3.667,.681,3.601,.081,.099,oak);
      for(let j=0;j<=18;j++){
        const x=O+1.744*(j/9-1);
        post(x,3.688,.681,.03,.881,oak);
        if(q){
          post(x,3.834,.681,.056,.182,'#4c311f',.018,6);
          post(x,4.125,.681,.015,.188,oak,.059,6);
          post(x,4.307,.681,.058,.103,oak,.022,6);
        }
      }
      for(const [x,y] of [[-4.285,4.783],[.693,4.762],[2.537,4.183],[4.231,3.605],[5.843,3.114]]){
        F.disk(x,y,.067,.228,dark,F.s,16);
        F.disk(x,y,.081,.199,'#384449',.732,16);
      }
      // The garage is largely hidden by the vine canopy from the east.
      door(5.472,.016,4.259,2.388,silver,'#6faca7');
      box(5.472,2.412,.136,4.527,.119,.367,'#6f543b');
      // Cross ridge with its own little window, and a horse weather vane.
      const u=-4.186,v=-4.911;
      const side=B.frame(...p(-r,0,v),F.a-Math.PI/2);
      side.plane(0,3.968,.092,4.476,1.282,'#c7c7b9','sidings');
      B.tri(side.p(-2.234,5.187,.092),side.p(2.234,5.187,.092),side.p(0,6.821,.092),'#c3c4b8',side.s);
      for(const d of [-1,1])splitSlope(B,side,0,6.869,d*2.444,5.146,.382,-4.319,m.roof,light,q);
      side.plane(0,4.844,.131,1.262,1.117,'white','window5');
      side.box(0,4.802,.132,.069,1.196,.036,milk);
      side.box(0,4.734,.131,1.427,.111,.169,'#9b6351');
      if(q){
        const x=u-2.116,iron='#2e3031';
        post(x,6.706,v,.025,1.123,iron);
        rod(x-.489,7.138,v,x+.49,7.138,v,.025,iron);
        rod(x+.127,7.426,v,x-.186,7.482,v,.109,iron);
        rod(x-.169,7.444,v,x-.23,7.675,v,.062,iron);
        rod(x-.23,7.676,v,x-.352,7.628,v,.061,iron);
        rod(x+.172,7.508,v,x+.347,7.352,v,.044,iron);
        for(const d of [-1,1])for(const j of [-1,1])
          rod(x+d*.129,7.479,v,x+d*.197+j*.067,7.238,v,.023,iron);
      }
      break;
    }
    case 'fourLights':
      plain(0,1.212,3.382,1.967,4);
      splitDish(B,F,1.409,3.297,.214,.732,q);
      splitSlope(B,F,-r-.864,H+.104,r+.104,H+.577,.962,-m.depth-.126,m.roof,light,q);
      B.tri(p(-r,H,.026),p(r,H,.026),p(r,H+.491,.026),'#b2b4a9',F.s);
      post(-r-.614,-.246,.662,.043,H+.209,'#5a554a');
      break;

    case 'fiveBrows':{
      const O=-r+.951;
      for(const x of [O,-2.047,-.382,1.311,2.994])brow(x,1.301,.93,1.39);
      box(-r+1.013,H-.086,.15,2.137,.128,.415,'#876652');
      for(const d of [-1,1])box(O+d*.943,.393,.049,.18,H-.461,.097,clay,'brick');
      if(q){
        rod(-1.438,3.456,1.338,-1.438,6.615,1.338,.029,'#4e4636');
        for(const y of [6.179,6.629])for(const d of [-1,1])for(const s of [-1,1])
          rod(-1.438,y+d*.223,1.338,-1.438+s*.178,y,1.338,.016,'#38372f');
        post(.656,H+2.151,-4.922,.153,1.656,'#7f482d');
        post(.656,H+3.711,-4.922,.298,.186,dark,.061,6);
      }
      break;
    }
    case 'pinkPair':
      for(const x of [-.978,.934])brow(x,1.025,.929,1.218);
      chimney(1.05,-4.749,2.201,brown);
      break;
    case 'aquaHip':
      box(-2.911,.031,.019,2.675,H-.113,.04,'#b77959','brick');
      plain(-2.872,1.016,1.569,1.214);
      brow(.174,1.025,1.021,1.253);
      brow(2.126,1.025,1.032,1.254);
      box(-1.537,.252,.088,.059,H-.272,.097,'#665348');
      box(-2.944,3.191,.087,2.613,.091,.217,'#6d958f');
      if(q){
        box(-.824,H+1.844,-3.711,.348,1.165,.473,light);
        post(-1.48,H+1.035,-4.02,.022,2.621,dark);
      }
      break;
    case 'swingBay':
      door(-.026,.018,2.986,2.027,milk,blue);
      box(0,2.121,.097,3.206,.119,.212,light);
      for(const d of [-1,1])box(d*1.561,-.043,.089,.129,2.24,.148,light);
      break;
    case 'ironChair':
    case 'hazelPair':
      for(const x of [-1.093,.912]){
        brow(x,1.075,1.011,1.301);
        box(x,2.001,.154,1.052,.049,.066,milk);
      }
      chimney(1.152,-3.668,2.588,'#826153');
      break;
    case 'seaFoam':
      for(const x of [-2.235,0,2.235])plain(x,1.063,1.201,1.362);
      if(q)for(let y=.737;y<H-.076;y+=.179)
        plane(0,y,.024,L,.017,'#597b6e');
      break;
    case 'highBlocks':{
      const lightGrey='#c1c0b9',lead='#847d6b';
      splitSlope(B,F,-r-.278,H+m.pitch,r+.29,H+.126,.463,-m.depth-.296,'#655046',dark,q);
      for(const z of [.021,-m.depth-.018]){
        B.tri(p(-r,H-.052,z),p(r,H-.052,z),p(-r,H+1.164,z),'#884d33',F.s);
        if(q)for(let j=1;j<=6;j++){
          const l=L*(1-j/7);
          plane(l*.5-r,H+j*.154,z+.026,l,.019,'#633f2b');
        }
      }
      plane(0,2.66,.067,L,2.969,lightGrey);
      if(q)for(let j=0;j<8;j++){
        const y=2.733+j*.377;
        plane(0,y,.078,L,.025,'#7b786e');
        for(let x=-r+(j%2?.368:.032);x<r;x+=.854)plane(x,y,.078,.018,.37,lead);
      }
      box(.012,3.934,.104,1.504,1.262,.093,milk);
      plane(.012,4.007,.158,1.352,1.112,'white','window5');
      for(const d of [-1,1])box(.012+d*.219,3.976,.181,.074,1.184,.057,milk);
      door(-.212,.013,3.46,2.318,'#8e7962','#81412e');
      for(const d of [-1,1]){
        const x=-.212+2.077*d;
        box(x,-.151,.12,.593,2.934,.283,'#756d60','rubble');
        splitSlope(B,F,-.211,3.092,x,2.661,1.174,-.049,'#785243',brown,q);
        rod(x*.83,2.034,.217,x*.86,2.704,.972,.031,dark);
      }
      break;
    }
    default:return false;
  }
  return true;
}
function drawSplitReturn(B,F,L,H,q,i,m,window,rod){
  const k=m.tit,r=L/2,{p,box,plane}=F;
  if(k==='umberTrim'&&i===2){
    for(const y of [1.052,4.065])window(r-2.835,y,1.338,1.499,'#b26a4f',false,5);
    splitDish(B,F,r-1.511,4.611,.401,.761,q);
    return true;
  }
  if(k==='mosaicWall'&&i%2===0){
    splitStoneBand(B,F,L,.001,3.375,q,true);
    if(i===2)box(r-.039,.467,.061,.092,H-.537,.141,'#7f7765');
    for(const x of [-r*.646,.593,r*.683])window(x,4.472,1.172,1.592,'#b09986',false,3);
    return true;
  }
  if(k==='stoneWing'&&i===0){
    splitStoneBand(B,F,L,.001,H,q);
    box(0,H,.021,L,.073,.251,m.roof);
    return true;
  }
  if(k==='horseVane'&&i===2){
    box(0,H-.046,.011,L,.892,.112,m.color);
    return true;
  }
  if(k==='highBlocks'&&i===0){
    box(0,H-.001,.02,L,1.249,.106,'#985d3e','brick');
    plane(0,2.698,.088,L,2.904,'#a4a39f','brick');
    return true;
  }
  return false;
}

function drawSplitGablesProp(B,F,o,q,rod,relief,k,world){
  const {p,box,post,plane}=F,{paint:c,step:L}=o,r=L*.5;
  const steel='#60615d',ivory='#e2dcca',black='#34302d',wood='#785138',soil='#665341';
  const faceHeight=(x,z)=>{
    const [u,,v]=p(x,0,z);
    return world.surface(u,v)-world.ground(o.x,o.z);
  };
  const loop=(x,y,z,rad,w,color,n=q===2?10:7)=>{
    const f=i=>[x+rad*Math.sin(i*Math.PI*2/n),y+rad*Math.cos(i*Math.PI*2/n),z];
    for(let i=0;i<n;i++)rod(...f(i),...f(i+1),w,color);
  };
  const leaf=(x,y,z,h,i,color)=>{
    const [u,v,w]=p(x,y,z);
    B.tree(i%5,u,v,w,h,i*2.39+F.a,color,1.193);
  };
  switch(k){
    case 'CutCorners':{
      const pale='#bb8568',end=o.wicket?r-.98:r,width=end+r;
      // Four octagonal insets above, two broad panels below.
      const pane=(u,v,w,h)=>{
        const t=Math.min(h,w)*.167;
        const pts=[[-w/2+t,0],[w/2-t,0],[w/2,t],[w/2,h-t],
          [w/2-t,h],[-w/2+t,h],[-w/2,h-t],[-w/2,t]];
        for(const [j,[x,y]] of pts.entries()){
          const [a,b]=pts[(j+1)%pts.length];
          B.tri(p(u,v+h/2,.095),p(u+x,v+y,.095),p(u+a,v+b,.095),pale,F.s);
          if(q===2)rod(u+x,v+y,.111,u+a,v+b,.111,.016,'#a4674e');
        }
      };
      box(0,.026,0,L,1.906,.089,c);
      const posts=[-r,-r+width/2,end];
      if(o.wicket)posts.push(r);
      for(const [j,a] of posts.entries()){
        post(a,-.08,.011,.077,2.095,c,.077,6);
        if(!j)continue;
        const w=a-posts[j-1],x=a-w/2;
        if(j===3){
          pane(x,.15,w-.213,1.716);
          box(x-.346,1.021,.151,.146,.069,.076,black);
        }else{
          for(const d of [-1,1])pane(x+d*w*.245,1.041,.5*w-.148,.791);
          pane(x,.112,w-.171,.846);
        }
        if(q)for(const y of [.275,1.644])box(a-.063,y,.076,.187,.041,.092,'#703622');
      }
      break;
    }
    case 'Sheared':{
      const n=Math.ceil(L/.739),w=L/n;
      for(let j=0;j<n;j++){
        const x=w*(j+.5)-r,y=relief(x),mod=.063*Math.cos(j*.876);
        box(x,y-.13,0,w+.011,.911+mod,1.06,c);
        if(q){
          for(let i=0;i<5;i++){
            const t=j*5+i;
            leaf(x+w*(i*.241-.5),y+.081+mod,.313+.116*Math.cos(t*2.42),
              .813+.078*Math.sin(t*7.154),t,t%4?'#8a9e55':'#a0974e');
          }
        }
      }
      break;
    }
    case 'BloomTyre':{
      drawLaneTyre(B,F,o,q,true,false);
      post(0,.012,0,.19,.132,soil);
      for(let i=0;i<8;i++){
        const x=.119*Math.sin(2.4*i),z=.099*Math.cos(2.4*i),y=.24+.076*Math.sin(i);
        post(x,.109,z,.016,y-.099,'#62853b');
        post(x,y,z,.054,.072,i%2?'#e1cc91':'#d6dad1',.018);
      }
      break;
    }
    case 'IceBox':
      // Old white enamel appliance with a recessed open compartment.
      box(0,.065,-.076,L,1.398,.467,'#ded6c9');
      box(0,.156,.159,L-.053,1.284,.026,'#918978');
      plane(0,.493,.181,L-.116,.427,'#292929');
      for(const d of [-1,1]){
        box(d*(r-.033),.021,.173,.066,1.405,.274,'#dcd5c7');
        box(d*(r-.08),-.043,0,.06,.153,.378,steel);
      }
      box(0,.976,.257,L-.117,.427,.066,'#c9c4b8');
      box(0,.438,.25,L-.107,.043,.194,steel);
      box(0,1.017,.29,.215,.062,.047,ivory);
      break;
    case 'GreenRings':{
      const n=o.count,w=L/n;
      for(let j=0;j<=n;j++){
        const x=w*j-r,y=relief(x);
        box(x,y-.104,0,.053,1.381,.063,c);
        if(!j)continue;
        const m=x-w/2,t=relief(m);
        for(const h of [.129,1.031,1.239])
          rod(x-w,relief(x-w)+h,0,x,y+h,0,.027,c);
        for(const d of [-1,1])for(const a of [-1,1])
          rod(m,t+.56+a*.394,.047,m+d*(w*.464),t+.56,.047,.021,ivory);
        const bars=q?16:7;
        for(let i=1;i<bars;i++){
          const u=x-w*i/bars;
          post(u,relief(u)+.107,0,.013,.941,c);
        }
        if(q)for(let i=0;i<8;i++){
          const u=x-w*(i+.5)/8;
          loop(u,relief(u)+(i%2?1.115:1.162),.017,.059,.012,ivory);
        }
      }
      break;
    }
    case 'TinyKerb':{
      const n=Math.ceil(L/.432),w=L/n;
      for(let i=0;i<n;i++){
        const x=w*(i+.5)-r,y=relief(x);
        box(x,y-.097,0,w-.002,.262,.161,i%2?c:'#cab74d');
        if(!q)continue;
        const px=x-.13*Math.sin(i*3.411);
        leaf(px,y-.063,-.228,.557+.087*Math.cos(i),i,'#748642');
        for(let j=0;j<5;j++){
          const u=x+.145*Math.sin(j*2.416+i),v=y+.3+.094*Math.sin(i*j+1.53);
          post(u,y+.023,-.163,.015,v-y-.014,'#506033');
          post(u,v,-.163,.057,.061,i%3?'#d8d1d2':'#825580',.024,5);
        }
      }
      break;
    }

    case 'RackDrain':{
      const R=o.open?.437:.328,n=Math.ceil(L/1.065),dx=L/n;
      for(let j=0;j<n;j++){
        const a=-r+j*dx,b=a+dx;
        const pt=(x,z,h)=>p(x,faceHeight(x,z)+h,z);
        const patch=(u,v,l,h,c,y=.051)=>{
          B.quad(pt(u,l,y),pt(v,l,y),pt(v,h,y),pt(u,h,y),c,'',.936);
        };
        patch(a,b,-R,R,o.open?'#584d3e':'#564031',.034);
        for(const d of [-1,1])patch(a,b,d*R,d*(R+.079),o.open?'#886f47':'#867e70',.049);
        if(o.open){
          patch(a,b,-R*.358,R*.348,'#49423a',.046);
          if(q&&j%2)leaf(a,.014,.446,.379,j,'#939859');
        }else if(j===0||j===n-1||j%13===4){
          patch(a+.012,b-.012,-R,R,'#afa89c');
        }else if(q){
          const k=q>1?12:6;
          for(let i=0;i<k;i++)patch(a+dx*i/k,a+dx*(i+.58)/k,-R,R,c);
          for(const d of [-1,1])patch(a,b,d*(R-.087),d*R,c,.059);
        }else patch(a+.018,b-.018,-R,R,c);
      }
      break;
    }
    case 'VineWalk':{
      const end=7.021;
      for(let j=0;j<4;j++){
        const u=(j/3-.5)*end;
        for(const d of [-1,1]){
          const x=r*d;
          rod(x,faceHeight(x,u)-.081,u,x,2.284,u,.036,'#256353');
        }
        const at=i=>[r*Math.cos(i*Math.PI/12),2.284+.782*Math.sin(i*Math.PI/12),u];
        for(let i=0;i<12;i++){
          rod(...at(i),...at(i+1),.032,'#256353');
          if(i%3===0&&j<3){
            const [x,y,z]=at(i);
            rod(x,y,z,x,y,z+end/3,.022,steel);
          }
        }
      }
      const n=q?53:21;
      for(let i=0;i<n;i++){
        const x=r*Math.cos(i*2.347),t=end*(i/n-.5);
        leaf(x,2.751-.554*Math.abs(x),t,1.168,i,i%5?'#869657':'#b4a553');
        if(q&&i%7===0&&Math.abs(x)>1.11)leaf(x,1.591,t,.792,i+3,'#9b8054');
      }
      break;
    }
    case 'SunSlat':{
      const n=Math.ceil(L/(q?.128:.278)),dx=L/n;
      for(let i=0;i<n;i++){
        const x=-r+(i+.5)*dx,y=relief(x),h=.929+.037*Math.sin(i*2.39);
        box(x,y-.014,0,dx*.761,h,.047,c);
        if(q)B.tri(p(x-.363*dx,y+h,.021),p(x+.362*dx,y+h,.021),p(x,y+h+.066,.021),c,F.s);
      }
      for(const h of [.217,.739])rod(-r,relief(-r)+h,-.043,r,relief(r)+h,-.043,.031,wood);
      break;
    }
    case 'ConcreteLilies':{
      for(let i=0;i<=o.count;i++){
        const w=L/o.count,x=-r+i*w,y=relief(x);
        box(x,y-.061,0,.123,1.215,.134,steel);
        box(x,y+1.112,0,.151,.079,.153,'#a5a395');
        if(!i)continue;
        const u=x-.5*w,t=relief(u);
        box(u,t-.101,0,w-.098,.845,.087,c);
        for(const h of [.183,.402,.621,.729,.996])
          box(u,t+h,.028,w-.083,.057,.131,'#aaa598');
        if(q)for(let j=1;j<=9;j++){
          const a=x-j*w/10;
          box(a,t+.759,0,.034,.261,.073,c);
          for(const d of [-1,1])rod(a,t+.863,.033,a+d*.069,t+1.038,.033,.019,'#a3a190');
        }
      }
      break;
    }
    case 'CapGate':{
      const middle=o.single?null:r-.956;
      const posts=o.single?[-r,r]:[-r,(middle-r)/2,middle,r];
      for(const [j,x] of posts.entries()){
        const y=relief(x);
        box(x,y-.096,0,.08,2.071,.124,j===posts.length-1&&!o.single?ivory:c);
        if(!j)continue;
        const a=posts[j-1],w=x-a,u=(a+x)/2,t=relief(u);
        box(u,t+.061,0,w-.044,1.833,.071,c);
        box(u,t+1.903,0,w,.048,.144,steel);
        if(q){
          box(u,t+.142,.039,w-.018,.043,.024,c);
          for(const h of [.417,1.654])box(x-.059,y+h,.059,.127,.067,.067,steel);
          for(let i=1;i<5;i++)plane(a+i*w/5,t+.09,.045,.009,1.761,'#443f39');
          if(j===posts.length-1)box(a+.125,t+.993,.081,.146,.069,.081,black);
        }
      }
      if(o.plate)plane(r-.379,1.478,.086,.454,.206,'white',o.plate,1.068);
      break;
    }

    case 'RopeSwing':{
      const d=o.fenceWidth*.5;
      for(const s of [-1,1]){
        for(const z of [-d,d]){
          rod(r*s,faceHeight(r*s,z)-.06,z,r*s,2.178,0,.043,c);
          post(r*s,faceHeight(r*s,z)-.036,z,.08,.114,'#9b9485');
        }
        rod(r*s,.679,d*.712,r*s,.679,-d*.712,.023,c);
        const x=s*.347;
        rod(x,2.198,0,x,.434,.108,.014,'#574939');
        if(q>1){
          loop(x,2.177,0,.052,.013,steel);
          for(let j=0;j<20;j++)box(x,.487+j*.083,.105-j*.0049,.038,.049,.015,'#9c8975');
        }
        box(x,.403,.108,.046,.09,.349,'#3b5f63');
      }
      rod(-r-.052,2.177,0,r+.052,2.177,0,.048,c);
      for(let j=0;j<3;j++)box(0,.419,.015+j*.108,.759,.044,.099,'#5f9388');
      break;
    }
    case 'VergeSeat':{
      const d=o.fenceWidth*.5;
      for(const s of [-1,1]){
        const x=s*r*.82;
        for(const z of [-d*.72,d*.72]){
          rod(x,faceHeight(x,z)-.034,z,x*.957,.414,z*.887,.024,o.bench?steel:wood);
        }
        rod(x,.361,-d*.817,x,.361,d*.837,.021,steel);
        if(!o.bench){
          rod(x,.332,-d*.671,x,.819,-d*.86,.036,wood);
          box(x,.497,.011,.058,.128,.436,wood);
          box(x,.621,.024,.092,.041,.521,'#744833');
        }
      }
      if(o.bench){
        for(let j=-1;j<=1;j++)box(0,.381,j*d*.623,L,.055,d*.553,c);
      }else{
        box(0,.328,-.036,L*.949,.082,d*1.74,wood);
        box(0,.406,.01,L*.802,.113,d*1.572,c);
        box(0,.519,-d*.803,L*.807,.387,.136,c);
        box(0,.895,-d*.842,L*.772,.032,.119,'#97512e');
        for(const s of [-1,1])box(s*.112,.751,-d*.604,.023,.023,.018,'#773d2a');
      }
      break;
    }
    case 'Prunings':{
      const t=q>1?45:q?25:13;
      for(let j=0;j<t;j++){
        const s=Math.sin(j*23.561+1.062),a=.591+.384*Math.cos(j*2.013);
        const x=-r*(.733+.124*s),z=o.fenceWidth*.397*s;
        const u=r*(.592+.337*a),v=(a-.468)*.846+z*.592;
        const y=.061+.416*(1-Math.abs(s))*j/t,h=.073+.271*a*j/t;
        const branch=j%3===0?wood:j%4?'#5c503e':'#928274';
        rod(x,y+faceHeight(x,z),z,u,h+faceHeight(u,v),v,.025+Math.sin(j)*.011,branch);
        if(q)rod((x+u)*.5,(y+h)*.5+faceHeight((x+u)*.5,(z+v)*.5),(z+v)*.5,
          u*.843,h+.142+faceHeight(u,v),v+.231*s,.014,branch);
      }
      break;
    }
    default:return false;
  }
  return true;
}

// Low steel roof basket held by four gutter clamps. Its supports sit
// outside the roof pressings and terminate on the upper window rail.
function drawHatchBasket(B,F,h,q){
  const {box}=F,steel='#a1a5a1',bright='#c5c7bf';
  for(const s of [-1,1]){
    for(const z of [-1.141,-.317]){
      box(s*.593,h-.076,z,.089,.148,.073,'#292929');
      box(s*.622,h-.071,z,.035,.126,.069,steel);
      box(s*.612,h-.073,z,.062,.025,.113,bright);
    }
    box(.6*s,h+.057,-.716,.029,.037,1.254,steel);
    box(.646*s,h+.163,-.716,.028,.027,1.261,bright);
    for(const z of [-1.317,-.718,-.115])box(.63*s,h+.071,z,.035,.108,.029,steel);
  }
  for(const z of [-1.327,-.105]){
    box(0,h+.164,z,1.317,.026,.031,bright);
    box(0,h+.063,z,1.234,.032,.038,steel);
  }
  for(let j=1;j<=8;j++)box(0,h+.071,-1.327+j*.1358,1.224,.018,.024,j%2?steel:bright);
  if(q>1)for(const z of [-1.153,-.303])box(0,h+.03,z,1.266,.039,.037,'#6a706d');
}
