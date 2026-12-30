'use strict';

// Heading west from the gravel lane. The house with number 109 is
// the one with a glazed timber gable behind the high concrete screen.
// The other plate, 202, is on the wall behind the low blue pickets.
function detailArcadeShell(ctx){
  const {cottage,site,grades,model}=ctx;
  const red='#a85a40',old='#985036',white='#cdcabc',grey='#898984',tin='#767770';
  const gable={shape:'gabled',ridge:0,closedGable:true};
  const lean={garage:true,noReturns:true},shed={...lean,flatRoof:true};
  cottage(-682,3,'vinePorch','#c4bcaa',tin,2.828,.496,shed);
  cottage(-683,3,'glazedTriangle','#a29776','#5a4741',3.743,3.834,
    {...gable,gableColor:'#9e926f',plastered:true});
  for(const [id,c] of [[-684,tin],[-685,'#8e775e'],[-689,'#9a6952'],[-690,'#988573']])
    cottage(id,3,'barn',c,tin,2.681,1.287,lean);
  cottage(-686,3,'splitSlope',white,'#aa4e4b',3.695,4.981,
    {...gable,noReturns:true,gableColor:white});
  cottage(-687,3,'shadeStep',white,'#a24a42',3.087,1.053,lean);
  const shell={floors:2,brickShell:true};
  const front=streetFront(site,-688,3),body=streetFront(site,-688,0);
  // Keep the cut faces square to the actual surveyed street wall.
  const length=front.length,origin=front.point(length*.5,0);
  model(-688,{...shell,front:3,tit:'openRibs',origin,a:front.a,length,
    depth:body.length,sill:levelFront(front,grades,length*.5,-body.length,.25,1.77),noChimney:true});
  cottage(-691,1,'lemonBoard','#d4c396','#ae492d',3.241,2.566,{plastered:true,brightSeams:true});
  cottage(-693,1,'whitewash','#d7d4ca','#706e66',2.918,2.862,{plastered:true});
  cottage(-695,1,'smallHipped','#ac6046','#79746d',3.076,2.957,{noReturns:true});
  cottage(-696,1,'oxideGarage','#a96348','#675f57',2.915,.46,shed);
  cottage(-697,1,'home202','#9e5e3f','#abb2b0',3.119,2.034,{flatRoof:true});
  cottage(-698,1,'plainBoard','#cdb78c',tin,2.827,.513,shed);
  cottage(-699,1,'creamGarage','#d8cda7',tin,2.801,1.644,
    {...gable,...lean,plastered:true,gableColor:'#c3c0ad'});
  for(const [i,t] of [[-692,grey],[-694,old],[-700,'#906546'],[-701,red]])
    cottage(i,1,'barn',t,tin,2.578,1.449,lean);
  detailGreyScreen(ctx);
  detailBlueTruck(ctx);
}


// The upper windows are genuine holes, including the two much smaller
// arches on the return. There is no glazing or finished roof in 2013.
function drawBrickShell(B,world,m,q){
  const [x,z]=m.origin,base=world.ground(...m.sill);
  const F=B.frame(x,base,z,m.a),{p,box,plane}=F;
  const {length:L,depth:D}=m,r=L/2,T=.373,H=7.788,top=4.108;
  const brick='#a6593e',dark='#693d31',tan='#96513b',sill='#a67255',mortar='#a99e87';
  const shadow='#322921',wall='#614235',inside='#805442',rust='#684333';
  const build=(g,l,r,y,h,c=brick)=>{
    if(r-l<.012||h<=y)return;
    const w=r-l,n=q?Math.ceil(w/2.857):1;
    g.box((l+r)*.5,y,-T/2,w,h-y,T,c,'brick');
    if(q&&n>1)for(let i=0;i<n;i++)
      g.plane(l+(i+.5)*w/n,y,.006,w/n+.002,h-y,c,'brick');
  };
  const pointed=(g,u,width,b,shoulder,rise,cap)=>{
    // Two circular segments meet at the apex. Join their soffits to
    // the inner and outer faces, leaving the jambs clear of the arch.
    const half=width*.5,R=(rise*rise+half*half)/(2*half);
    const n=q?8:4;
    for(const d of [-1,1]){
      const at=(i,t=0)=>{
        const h=rise*i/n;
        return g.p(u+d*(Math.sqrt(R*R-h*h)-R+half),shoulder+h,t);
      };
      for(let j=0;j<n;j++){
        const a=at(j),b=at(j+1),c=at(j+1,-T),e=at(j,-T);
        const outer=g.p(u+d*half,shoulder+rise,0),inner=g.p(u+d*half,shoulder+rise,-T);
        B.tri(outer,a,b,tan,g.s);
        B.tri(inner,c,e,dark,.72);
        B.quad(a,b,c,e,dark,'',.632);
        B.rod(a,b,.055,j%3===0?'#87422c':'#a96146',5);
        if(q){
          const h=rise*(j+.5)/n;
          const i=u+d*(Math.sqrt(R*R-h*h)-R+half);
          B.rod(g.p(i,shoulder+h,.046),g.p(i+d*.061,shoulder+h+.063*j/n,.047),.012,mortar,4);
        }
      }
      g.box(u+d*(half+.036),b,-.014,.086,shoulder-b,.073,tan);
    }
    build(g,u-half,u+half,shoulder+rise,cap);
    g.box(u,b-.077,-.129,width+.154,.085,.407,tan);
  };
  // Walls, exposed slab, unfinished central partition and plinth.
  box(0,-1.37,-D/2,L,1.533,D,'#827765');
  box(-2.005,.117,-D*.5,L-4.01,.571,D,'#a29786');
  box(0,3.911,-D*.5,L-.237,.206,D-.292,wall);
  box(0,.164,-D+.217,L,6.722,.438,inside,'brick');
  box(0,.156,-D*.729,L-.62,7.308,.291,wall);
  box(-2.771,.689,-D*.384,.209,6.824,D*.581,wall);
  box(2.799,.59,-D*.538,.243,6.871,D*.716,inside);
  box(r-T*.5,.152,-D*.5,T,H-.214,D,brick);
  const side=B.frame(...p(-r,0,-D*.5),m.a-Math.PI/2);
  build(side,-D*.5,D*.5,.169,5.055);
  const sideHoles=[[-.157,1.174,7.026],[2.011,.922,7.285],[3.364,.906,7.285]];
  let left=-D*.5;
  for(const [u,w,y] of sideHoles){
    const l=u-w/2;
    build(side,left,l,5.055,y+.568);
    if(u<0){
      build(side,l,u+w/2,6.746,y+.568);
      side.box(u,4.976,-.046,w+.215,.088,.375,sill);
    }else{
      build(side,l,u+w/2,5.055,6.046);
      pointed(side,u,w,6.046,6.347,.639,y+.568);
    }
    left=u+w/2;
  }
  build(side,left,D*.5,5.055,H);
  side.box(2.341,7.787,-.205,1.823,.618,.381,tan,'brick');
  side.disk(2.337,7.959,.175,.427,'#abaea7',.852,14);
  if(q){
    B.rod(side.p(2.345,7.64,.211),side.p(2.375,7.796,.571),.024,'#615949',5);
    side.box(2.379,7.786,.583,.119,.078,.099,'#dddacb');
    const back=B.frame(...p(r,0,-D*.5),m.a+Math.PI/2);
    for(let i=0;i<5;i++){
      const u=-D/2+(i+.5)*D/5;
      back.plane(u,.153,.008,D/5,H-.214,brick,'brick');
    }
  }
  // The upper row is unevenly spaced. The close pair over the stair
  // shares one sill. The bottom row has individual iron bars.
  const bays=[-5.451,-3.142,-.818,1.526,4.102,5.879];
  left=-r;
  for(const [i,u] of bays.entries()){
    const width=i<4?1.314:1.168,a=u-width/2,b=u+width/2;
    if(i===4){
      build(F,left,3.319,.653,H);
      build(F,3.319,a,2.573,H);
    }else build(F,left,a,i>4?2.573:.653,H);
    if(i<4){
      build(F,a,b,.665,1.259);
      build(F,a,b,3.199,top);
      box(u,1.151,.053,width+.232,.104,.211,tan,'brick');
      box(u,3.177,.043,width+.282,.093,.173,'#ab9b88');
      box(u,3.267,.034,width+.512,.091,.169,'#b39d86');
      if(q){
        for(let j=0;j<7;j++)box(u+(j-3)*.174,1.239,-.138,.023,1.971,.023,'#4e3a32');
        box(u,2.966,-.143,width,.038,.049,'#614235');
        for(let v=0;v<(i===0?4:i+1);v++)box(u-.194+.116*i,1.268+.085*v,-.16,.268,.083,.192,mortar);
      }
    }else{
      build(F,a,b,2.577,2.779);
      build(F,a,b,3.784,top);
      box(u,2.718,-.07,width+.192,.092,.244,tan);
    }
    pointed(F,u,width,top,6.618,.921,H);
    left=b;
  }
  build(F,left,r,.153,H);
  box(4.991,4.03,.024,3.345,.087,.234,'#999890');
  box(-2.107,.632,.026,L-4.214,.157,.111,'#92543e','brick');
  // Concrete lintel propped by three posts. Recessed steps and a
  // stack of blocks can be seen as the eye passes the open bay.
  box(4.906,2.348,-.119,4.007,.239,.451,'#b09f8b');
  box(4.955,2.171,-.072,3.618,.182,.234,rust);
  for(const u of [3.516,4.721,5.993])box(u,.044,-.143,.106,2.136,.174,'#634438');
  box(3.631,.104,-2.721,.165,3.916,4.656,wall);
  box(5.427,.161,-5.491,3.16,3.998,.384,shadow);
  for(let i=0;i<9;i++)box(5.063,.118+i*.187,-1.25-i*.344,1.677,.199,.365,'#766556');
  for(const [u,num,z] of [[6.123,3,-.56],[3.874,6,-.863]]){
    for(let j=0;j<num;j++)for(let i=0;i<2;i++)
      box(u+i*.377+(j%2?.062:0),.161+j*.193,z,.364,.184,.539,j%3?'#aea79a':'#958977');
  }
  if(q){
    for(let i=0;i<28;i++){
      const u=-6.903+i*.357;
      for(let j=0;j<3;j++){
        const w=i%2===0&&j!==1?.244:.149;
        plane(u+(j===1?.121:0),3.523+j*.093,.014,w,.08,i%2?'#b49e84':'#c6b59b');
      }
    }
    for(let i=0;i<22;i++){
      const u=-6.861+i*.594,y=7.807+.075*Math.cos(i*1.517);
      box(u,7.777,-.177,.529,.068+Math.abs(Math.sin(i))*.133,.342,i%2?tan:dark);
      if(i%4===0)B.rod(p(u,y,-.106),p(u+.071,y+.217,-.082),.018,rust,5);
    }
    for(let j=0;j<4;j++)box(-3.245,.071,-1.032-j*3.418,.162,6.874,.156,'#6d5645');
    for(let j=0;j<5;j++)box(-3.211+j*1.785,7.561,-D*.417,.149,.153,D*.823,'#624935');
  }
}


function detailGreyScreen({lot,cottage,apron,patches,tree,bush,sheet,garden,gate,panel,path}){
  const {put,car,point,poly}=lot;
  const grey='#909798',steel='#727975',white='#ccc7bc',blue='#71848d';
  // The two canopies are separate. One is above the small wicket,
  // the other shelters a path that runs back beneath the vines.
  panel('Galvanised',1354.711,56.195,1349.846,55.788,grey);
  panel('TinPlate',1355.884,56.308,1354.711,56.195,grey,{wicket:true});
  put('titWestRoseTile',1352.07,59.073,Math.PI-.096,{step:1.927,inner:true});
  panel('Galvanised',1356.423,56.362,1355.884,56.308,grey);
  panel('TinPlate',1360.712,56.756,1356.423,56.362,grey,{rust:true});
  panel('Galvanised',1362.21,56.884,1360.712,56.756,grey);
  panel('FieldCanopy',1361.389,57.1,1356.762,56.689,'#463835',{fenceWidth:0});
  for(const u of [1356.762,1361.389]){
    for(const z of [57.581,61.286])put('titWestSolid',u,z,-.107,{step:.115,fenceWidth:.129});
  }
  for(const [x,z,height] of [[1344.391,58.676,2.613],[1346.082,58.213,1.961],
    [1350.61,58.691,2.692],[1353.478,57.797,2.561],[1354.309,58.744,2.869]])bush(x,z,height);
  apron(1358.625,56.511,1358.92,53.552,3.885);
  path(1355.325,56.364,1355.488,53.589,.854);

  // The rendered wall doglegs inwards to the parcel gate. The grate
  // and a band of grey bricks interrupt the red paving on the apron.
  panel('GreyScreen',1372.32,57.868,1362.21,56.884,'#acaa9d',{n:3,fenceWidth:.289});
  panel('GreyScreen',1373.914,59.258,1372.32,57.868,'#a8a496',{n:1,fenceWidth:.294});
  panel('Gate109',1379.263,59.794,1373.914,59.258,'#b5b7b2',{fenceWidth:.315});
  panel('GreyScreen',1379.094,68.016,1379.263,59.794,'#b8b2a1',{n:3,fenceWidth:.257});
  const paving=[[1362.21,56.884],[1362.408,54.584],[1379.566,56.182],[1379.263,59.794],[1373.914,59.258],[1372.32,57.868]];
  patches.push(['pavers',paving.flatMap(t=>point(...t)),{wall109:true}]);
  put('titWestDrain109',1369.817,56.389,-.092,{step:.794});
  put('titWestLine',1379.41,57.713,Math.PI-.127,{step:.216,fenceWidth:.184,next:point(1416.519,61.75)});
  panel('ChainYard',1389.365,58.228,1383.231,57.584,blue,{n:3});
  panel('ChainYard',1383.231,57.584,1382.764,61.997,blue,{n:2});
  panel('ChainYard',1388.877,62.872,1389.365,58.228,blue,{n:2});
  tree(1384.366,59.238,4.319);
  tree(1386.805,59.835,4.081);
  bush(1388.14,61.156,1.503);
  apron(1381.184,62.144,1381.594,56.557,2.871,'pavers');
  put('titWestGrate',1381.387,59.023,-.157,{cover:true,step:.848});
  panel('TinPlate',1395.747,61.934,1390.146,61.319,'#77909f',{mail:true});
  panel('Galvanised',1395.526,64.088,1395.747,61.934,'#8a9498');
  panel('Galvanised',1390.146,61.319,1389.946,63.043,'#778991');
  panel('FlowerBorder',1391.748,60.221,1389.971,60.018,white);
  panel('FlowerBorder',1389.971,60.018,1390.146,61.319,white);
  for(let j=0;j<5;j++)put('titWestFlower',1390.269+.303*j,60.473+j*.041,.248*j,{step:.439,i:7*j});
  tree(1393.814,63.717,5.379);
  for(let i=0;i<3;i++)bush(1395.872+.219*i,61.662+.493*i,1.987+.261*i);
  apron(1393.713,61.703,1394.428,57.325,3.36);
  put('titWestGrate',1393.719,59.742,-.155,{cover:true,step:1.328});

  // A low, unfinished garden fence. Keep the tread in front of the
  // open shell separate from the adjacent paved driveway.
  apron(1397.811,64.287,1398.467,57.463,2.714);
  poly('flowers',[1399.317,59.157],[1409.728,60.201],[1409.306,61.907],[1399.602,60.417]);
  for(let j=0;j<6;j++)put('titWestSteelRod',1399.54+2.01*j,60.31+.193*j,.1,
    {step:.062,fenceWidth:.071});
  for(let j=0;j<14;j++){
    const u=1399.622+.745*j,v=59.707+j*.074+.239*Math.sin(2.16*j);
    bush(u,v,.789+.156*Math.sin(j));
    put('titWestFlower',u-.13,v-.236,j*.52,{step:.476,i:4*j});
  }
  panel('BlockPier',1410.645,65.508,1410.921,62.111,'#807e77',{fenceWidth:.234});
  gate(1415.391,62.518,1410.921,62.111,'#90999d',{rim:'#777e7e'});
  panel('BlockPier',1416.024,66.333,1415.391,62.518,'#83827a',{fenceWidth:.245});
  apron(1413.223,62.308,1413.632,58.749,3.602);
  bush(1411.276,61.96,2.182);
  bush(1415.391,61.833,2.478);
  bush(1416.387,62.473,2.711);
}


function detailBlueTruck({lot,apron,patches,tree,bush,sheet,garden,gate,panel,path}){
  const {put,car,point,poly}=lot;
  const rut=(x,z,u,v)=>westWheelTracks(lot,patches,x,z,u,v);
  const c='#7e827e',iron='#565d62';
  put('borPole',1357.17,44.795,-.079,{index:120,num:13,next:point(1386.918,48.362)});
  put('borPole',1386.918,48.362,-.128,{index:121,num:14,next:point(1416.831,51.358)});
  put('borPole',1416.831,51.358,-.137,{index:122,num:15,next:point(1448.531,53.337)});
  panel('ArchNet',1346.093,36.836,1355.299,38.126,'#467657',{count:4,fancy:true});
  gate(1355.299,38.126,1359.612,38.795,'#3f9178',{rim:'#cfd6c8',inset:true,silverRoof:true});
  panel('BlockPier',1359.612,38.795,1365.881,39.161,'#984733',{fenceWidth:.169,low:true});
  apron(1357.395,38.488,1356.489,41.823,3.546,'pavers');
  rut(1354.277,47.875,1357.164,38.689);
  for(let i=0;i<10;i++)put('titWestFlower',1347.109+.799*i,37.248+.12*i,.3*i,{step:.477,i:1+5*i});
  for(const [x,z,height] of [[1347.341,40.86,3.099],[1352.171,43.38,4.603],
    [1359.447,43.93,2.788],[1361.798,43.279,2.67],[1363.842,43.741,1.874],
    [1365.533,43.81,1.987],[1366.71,44.291,1.567],[1371.031,41.65,1.447],
    [1379.379,44.964,1.841],[1380.785,46.552,1.223]])bush(x,z,height);
  for(const [u,v,h] of [[1348.101,39.687,4.766],[1351.63,41.823,4.143],
    [1360.385,42.391,4.371],[1362.072,45.768,4.664],[1366.39,38.73,3.743],
    [1378.239,42.282,2.278],[1381.373,45.011,2.487]])tree(u,v,h);
  sheet(1373.59,35.6,1374.416,37.842,c);
  gate(1374.416,37.842,1378.293,38.676,'#969b99',{rim:'#747672'});
  sheet(1378.293,38.676,1379.332,36.293,c);
  rut(1373.273,49.854,1376.424,37.991);
  for(let j=0;j<7;j++)put('titWestStake',1377.184+.794*j,43.436+.166*j,.4*j,
    {step:.062,fenceWidth:.066});
  tree(1391.766,40.421,6.886);
  tree(1393.445,44.037,4.723);
  tree(1389.776,48.811,3.746);
  sheet(1390.056,38.661,1392.81,39.054,c);
  apron(1387.833,38.242,1385.653,50.636,3.573);
  rut(1385.257,50.603,1387.874,37.967);
  car(1387.816,43.127,Math.PI-.207,'#dadcd7','classic',
    {l:4.173,w:1.634,h:1.426,arcadeRow:true});
  poly('puddle',[1382.712,49.239],[1383.506,49.466],[1385.55,49.198],
    [1386.37,49.869],[1388.664,50.063],[1386.722,50.999],[1383.011,50.283]);
  panel('Pickets',1392.884,39.028,1392.373,41.773,'#245296');
  panel('Pickets',1392.373,41.773,1401.589,42.917,'#23499e');
  panel('Pickets',1401.589,42.917,1401.748,40.293,'#234996');
  gate(1401.771,40.273,1406.949,40.954,'#838687',{rim:'#656563'});
  sheet(1406.949,40.954,1406.971,38.246,c);
  rut(1402.879,52.394,1404.252,40.631);
  apron(1409.116,38.417,1408.273,43.595,3.314);
  put('titWestSand',1408.032,49.057,-.184,{step:2.517,fenceWidth:1.792,paint:'#c8b698'});
  tree(1398.981,46.864,2.36);
  tree(1403.221,45.974,2.583);
  poly('puddle',[1404.285,52.276],[1405.381,51.427],[1406.162,51.821],
    [1406.613,52.263],[1405.615,52.779],[1404.328,52.981]);
  // The cab points back towards the village. Only the end of the bed
  // is visible through the bushes on the far approach.
  car(1413.651,46.572,-1.955,'#578aa5','flatbed',
    {l:6.472,w:2.326,h:2.337,branchTruck:true,axles:[-1.88,1.925],arcadeRow:true});
  for(const [u,v,h] of [[1409.149,45.06,2.694],[1410.722,47.879,2.35],
    [1411.533,48.671,1.936],[1412.991,49.36,2.33],[1414.612,49.608,2.741],
    [1414.794,50.554,1.564],[1416.493,49.862,1.379]])bush(u,v,h);
  tree(1411.891,49.527,3.708);
  tree(1414.246,40.779,3.881);
}


function drawArcadeShellFront(B,F,L,H,q,m,{window,rod,chimney,door,hipVent}){
  const {p,box,post,plane}=F,r=L/2;
  const white='#e1ddcf',dark='#4f3a2f',blue='#5d737e',wood='#77513a';
  const ash='#796e5e',steel='#8e9793',slate='#6d706e',red='#a55439';
  const split=(x,y,w,h,n=2,brow=false)=>{
    window(x,y,w,h,white,brow,5);
    for(let i=1;i<n;i++)box(x+(i/n-.5)*w,y,.091,.058,h,.071,white);
    if(q)box(x,y-.127,.132,w+.227,.054,.27,'#c1c2ba');
  };
  switch(m.tit){
    case 'vinePorch':
      for(let j=0;j<3;j++){
        const w=(L-.417)/3;
        box((j-1)*w,1.15,.058,w-.073,1.309,.047,'#35433d');
        if(q)plane((j-1)*w,1.196,.099,w-.151,1.191,'#71695e','window2');
      }
      break;
    case 'glazedTriangle':{
      const O='#53392b';
      split(-1.102,H+.623,1.382,1.614);
      split(-1.177,1.135,2.426,1.683,3);
      if(q){
        for(let i=0;i<2;i++)box(-4.784+.134*i,1.041,.046,.09,1.471,.113,wood);
        for(let j=0;j<3;j++)post(-4.211+j*.221,3.682,.221,.053,.166,dark,.084);
      }
      // A room at the right half of the gable, timber boards below
      // the glass, trapezoidal last panes falling with the eaves.
      const left=.081,end=r-.604;
      const roof=u=>H+m.pitch-.155-u*m.pitch/r;
      box((left+end)/2,H-.233,.178,end-left,.923,.23,wood,'sidings');
      for(let j=0;j<6;j++){
        const u=left+(end-left)*j/6,v=left+(end-left)*(j+1)/6;
        const y=H+.648,a=Math.max(y+.019,Math.min(roof(u),H+2.661));
        const b=Math.max(y+.018,Math.min(roof(v),H+2.661));
        B.quad(p(u,y,.173),p(v,y,.173),p(v,b,.173),p(u,a,.173),j%2?'#7b8282':'#666e70','',.934);
        if(roof(u)>a)B.quad(p(u,a,.175),p(v,b,.175),p(v,Math.max(b,roof(v)),.175),p(u,roof(u),.175),wood,'sidings',.911);
        box(u,H-.219,.249,.087,a-H+.311,.09,j?wood:O);
        rod(u,a,.228,v,b,.228,.043,wood);
        if(q&&j<4)box((u+v)/2,H+1.94,.229,v-u,.042,.08,wood);
      }
      const y=H+.675;
      box((left+end)/2,y,.264,end-left,.097,.128,O);
      if(q)for(let j=0;j<32;j++)box(.138+j*(end-.13)/32,H-.23,.301,.025,.902,.026,dark);
      for(const d of [-1,1])rod(0,H+m.pitch+.042,.354,d*(r+.271),H-.082,.351,.087,O);
      box(-4.482,.122,.057,1.774,2.621,.083,'#342c27');
      box(-4.482,2.871,1.164,2.696,.117,2.539,white);
      for(const u of [-5.721,-3.263])post(u,0,2.359,.041,2.871,steel);
      chimney(2.918,-5.447,3.372,'#807870');
      break;
    }
    case 'splitSlope':{
      // The top half of each red slope is covered in pale folded sheet.
      const top=H+m.pitch+.148;
      for(const d of [-1,1]){
        const end=d*(r+.111),near=.242,back=-m.depth-.118;
        const u=.47*end,y=top-.47*m.pitch;
        B.quad(p(0,top,near),p(u,y,near),p(u,y,back),p(0,top,back),'#b2b5b2','',d<0?.94:1.027);
        if(q){
          for(let j=0;j<17;j++){
            const t=near-j*(near-back)/16;
            rod(0,top+.018,t,u,y+.016,t,.021,'#a4a8a4');
          }
          for(let j=0;j<11;j++){
            const z=.491+j*.048;
            rod(z*end,top-m.pitch*z,near,z*end,top-m.pitch*z,back,.028,'#863e36');
          }
        }
        rod(0,top,near,u,y,near,.055,'#878785');
        rod(u,y,near,end,H-.052,near,.062,'#893e31');
      }
      for(const x of [-2.496,1.114]){
        split(x,4.267,1.679,1.39,3);
        split(x,1.041,1.612,1.544,3);
      }
      door(3.819,.035,2.832,2.364,slate,blue);
      box(2.251,1.844,.143,.421,.247,.202,'#a69370');
      plane(2.251,2.026,.251,.354,.031,'#61513e');
      post(1.994,2.028,.137,.018,.611,ash);
      if(q){
        F.disk(.174,3.993,.419,.298,'#c0c4bd',.973,13);
        rod(.196,3.593,.067,.196,3.98,.431,.033,ash);
        box(-r+.469,2.561,.153,.39,.14,.262,'#383835');
      }
      chimney(1.413,-4.119,4.712,red);
      chimney(4.286,-9.821,2.846,red);
      break;
    }
    case 'shadeStep':
      box(-.49,.192,.081,1.115,2.294,.112,'#4e4f45');
      window(1.305,1.12,.876,1.221);
      box(-.297,2.525,.878,L+.035,.083,1.993,'#9b493e');
      post(-r+.134,0,1.867,.061,2.565,'#653d30');
      break;
    case 'lemonBoard':
    case 'plainBoard':{
      if(q)for(let y=.511;y<H;y+=.158)plane(0,y,.024,L,.014,'#877f6a');
      if(m.tit==='plainBoard')break;
      split(-2.611,1.033,1.453,1.384);
      split(.404,1.045,1.444,1.368);
      box(2.804,.12,.485,3.477,2.593,1.104,'#d7c7a6','sidings');
      box(2.804,2.703,.585,3.551,.099,1.377,white);
      plane(2.804,1.089,1.054,1.774,1.344,'white','window5');
      box(2.804,1.054,1.081,.074,1.405,.062,white);
      chimney(-1.277,-4.25,2.989,'#868781');
      break;
    }
    case 'whitewash':
    case 'smallHipped':{
      const pale=m.tit==='whitewash';
      for(const x of [-1.271,1.28]){
        split(x,.968,1.153,1.368);
        if(q)box(x-.292,1.905,.117,.578,.055,.034,white);
      }
      if(pale)box(0,.202,.059,L,.356,.128,'#766858');
      else box(0,.172,.042,L,.321,.096,'#99523b');
      chimney(.415,-4.657,2.604,'#857365');
      break;
    }
    case 'oxideGarage':
      door(0,.118,3.187,2.214,'#8e775e','#86443b');
      box(0,H,.133,L+.264,.11,.288,slate);
      break;
    case 'creamGarage':
      if(q)for(let y=.46;y<H;y+=.162)box(0,y,.031,L,.019,.051,'#bdb497');
      box(0,.122,.043,L,.348,.099,'#a26548');
      door(0,.156,3.336,2.239,'#a8a397','#848c8b');
      box(0,H+.072,.034,L,.121,.126,white);
      for(const d of [-1,1])rod(0,H+m.pitch,.137,d*(r+.196),H-.082,.137,.064,slate);
      break;
    case 'home202':{
      const pale='#aeb5b0',lead='#868e8e',drip='#666963',D=m.depth;
      // The short hipped roof over the projecting bay is higher than
      // the long rear ridge and has a sheet-metal finial.
      const hip=(a,b,t,z,u,v,y,h)=>{
        const pa=p(a,y,z),pb=p(b,y,z),pc=p(b,y,t),pd=p(a,y,t);
        const mid=(t+z)/2,l=p(u,y+h,mid),r=p(v,y+h,mid);
        if(u===v){
          B.tri(pa,pb,l,pale,1);
          B.tri(pc,pd,l,lead,.87);
        }else{
          B.quad(pa,pb,r,l,pale,'',.987);
          B.quad(pc,pd,l,r,lead,'',.883);
          rod(u,y+h,mid,v,y+h,mid,.062,drip);
        }
        B.tri(pb,pc,r,pale,.846);
        B.tri(pd,pa,l,pale,.914);
        for(const [x,w] of [[a,u],[b,v]])
          for(const d of [t,z])rod(x,y,d,w,y+h,mid,.053,lead);
        for(const d of [t,z])box((a+b)/2,y-.121,d,b-a,.152,.174,drip);
        if(q){
          for(let x=a+.28;x<b;x+=.342){
            const s=x<u?(x-a)/(u-a):x>v?(b-x)/(b-v):1;
            rod(x,y+.011,z,x,y+h*s+.012,z-(z-mid)*s,.014,lead);
          }
          for(let x=t+.28;x<z;x+=.35){
            const s=1-Math.abs(x-mid)/(z-mid);
            rod(b,y+.011,x,b-(b-v)*s,y+h*s+.011,x,.013,lead);
          }
        }
      };
      hip(-r-.246,r+.232,-D-.24,.266,-r+2.35,r-2.612,H+.009,2.094);
      const left=-r+2.47;
      hip(left-2.731,left+2.731,-5.511,.79,left,left,H+.138,2.487);
      post(left,H+2.588,-2.36,.096,.313,slate,.012);
      box(left,.082,.23,4.935,H-.074,.486,'#ad633f','brick');
      box(left,.073,.245,4.952,.391,.526,'#693e33');
      for(const x of [left-1.159,left+1.159]){
        box(x,.951,.491,1.241,1.35,.122,white);
        plane(x,1.031,.561,1.082,1.179,'white','window5');
        box(x,1.013,.587,.068,1.21,.055,white);
        box(x,.924,.578,1.384,.078,.297,'#c2bdb2');
      }
      split(2.369,1.035,1.188,1.23);
      box(r-.327,2.516,.035,.561,.297,.039,'#655c53');
      plane(r-.327,2.535,.058,.512,.259,'white','202',1.033);
      box(r-.333,1.31,.119,.282,.425,.232,lead);
      if(q){
        post(3.69,H+.492,-2.159,.022,2.937,drip);
        for(const v of [-1,1])rod(3.69,H+3.352,-2.159,3.69+.783*v,H+3.581,-2.16,.021,drip);
        box(r-.333,1.481,.24,.191,.08,.019,slate);
        rod(r-.333,1.71,.123,r-.333,H-.11,.113,.028,ash);
      }
      chimney(1.688,-5.647,2.774,'#975537');
      break;
    }
    default:return false;
  }
  return true;
}

function drawArcadeShellProp(B,F,o,q,rod,relief,k){
  const {p,box,post,plane}=F,{paint:c,step:L}=o,r=L*.5;
  const white='#e3e1d6',slate='#63696a',iron='#3f4341',old='#874c33';
  function canopy(r,silver=false){
    const y=silver?2.185:2.123,h=silver?.164:.524;
    const a=silver?.439:.718,b=o.inner?-2.91:-.75;
    const color=silver?'#b4b8af':'#a84838',t=silver?slate:'#76372b';
    box(0,y-.126,0,L-.168,.113,.082,t);
    for(const d of [-1,1]){
      B.quad(p(0,y+h,a),p(d*r,y,a),p(d*r,y,b),p(0,y+h,b),color,'',d<0?.89:1.04);
      rod(d*r,y,a,0,y+h,a,.056,t);
      rod(d*r,y,a,d*r,y,b,.054,t);
      rod(d*r*.77,y-.476,-.034,d*r*.77,y,a-.074,.029,t);
      if(o.inner)box(d*(r-.145),-.176,-.022,.114,y+.235,.091,old);
      if(q)for(let j=1;j<12;j++){
        const x=j/12;
        rod(d*r*x,y+h*(1-x),a,d*r*x,y+h*(1-x),b,.022,t);
      }
    }
    if(o.inner)for(let j=0;j<7;j++){
      B.tree((j+2)%5,...p(Math.sin(j*1.643)*.991,1.823+.271*Math.sin(j),-.422*j),
        1.114,F.a+2.297*j,j%2?'#91a341':'#617d37',1.68);
    }
  }
  if(k==='Gate'&&o.silverRoof)canopy(2.389,true);
  switch(k){
    case 'RoseTile':
      canopy(r);
      break;
    case 'TinPlate':{
      if(o.wicket)canopy(.912);
      const wicket=o.mail?r-1.228:r,side=o.mail?-.614:0;
      const posts=o.wicket?[-r,r]:o.mail?[-r,wicket,r]:[-r,r];
      box(0,.098,0,L,1.871,.065,c);
      const n=o.wicket?1:2;
      for(let j=0;j<=n;j++){
        const x=-r+(wicket+r)*j/n;
        box(x,.087,.044,.037,1.896,.044,slate);
        if(q&&j!==1)for(const y of [.283,1.58])box(x,y,.069,.203,.083,.058,iron);
      }
      for(const x of posts){
        box(x,relief(x)-.096,.003,.121,2.185,.146,slate);
        post(x,2.073,.003,.147,.117,white,.019,4);
      }
      for(const y of [.104,1.908])box(0,y,.054,L,.069,.047,slate);
      if(!o.wicket)box(side,.966,.061,.163,.052,.082,iron);
      if(o.mail){
        box(r-.61,.114,.046,1.071,1.772,.024,'#53717e');
        box(r-.451,1.359,.123,.448,.301,.175,'#79503a');
        box(r-.451,1.565,.219,.31,.033,.024,'#332e28');
        box(r-1.026,1.078,.118,.074,.114,.071,iron);
      }
      if(q&&o.rust)for(let j=0;j<21;j++){
        const x=r*Math.sin(j*3.721),h=.063+.217*Math.pow(Math.sin(j),4);
        plane(x,j%4?1.915-h:.156,.036,.023+.029*Math.abs(Math.cos(j)),h,j%3?old:'#a87453');
      }
      break;
    }
    case 'FieldCanopy':{
      const y=3.292,high=y+.516,b=-5.112,a=.538;
      const frame='#352f2d',lip='#624338';
      // Eaves run past both supports. The outer truss has no filled gable.
      for(const d of [-1,1]){
        for(const z of [-.677,-4.384]){
          const x=r*d+z*.098;
          box(x,-.25,z,.122,y+.248,.13,c);
          rod(x,y-.687,z,x-d*.699,y,z,.052,c);
          rod(x,y-.71,z,x,y,z<-2?z+.648:z-.648,.043,c);
        }
        const u=(r+.46)*d;
        B.quad(p(u,y,a),p(0,high,a),p(0,high,b),p(u,y,b),c,'',d<0?.931:1.055);
        box(u,y-.107,(a+b)*.5,.131,.126,a-b,lip);
        for(const z of [a,-.781,-2.681,-4.384,b]){
          rod(0,high,z,u,y,z,.058,lip);
          rod(0,y-.1,z,u,y-.1,z,.042,frame);
          if(q)for(let i=0;i<5;i++){
            const l=u*i/5,w=u*(i+1)/5;
            rod(l,y-.1,z,w,high-(i+1)*.516/5,z,.021,frame);
            rod(l,high-i*.516/5,z,l,y-.1,z,.021,c);
          }
        }
        if(q)for(let j=0;j<15;j++){
          const z=a-(a-b)*j/15;
          rod(u,y+.02,z,0,high+.022,z,.022,lip);
        }
      }
      break;
    }

    case 'GreyScreen':
    case 'Gate109':{
      const gate=k==='Gate109',pier=r-1.355;
      if(gate){
        box(0,.097,0,L,2.382,.139,c);
        box(r-.647,.137,.081,.955,2.323,.074,'#a8a9a0');
        const mid=(pier-r)*.5;
        box(mid,.075,.096,.053,2.417,.043,'#74736d');
        for(const y of [.153,1.121,2.35]){
          box(mid,y,.118,r+pier,.073,.044,y>1?white:'#99988d');
          box(r-.645,y,.143,.941,.067,.039,white);
        }
        box(r-1.012,.979,.166,.084,.173,.06,iron);
        if(q)for(const d of [-1,1])for(const y of [.393,1.898])
          box(mid+d*((r+pier)/2-.222),y,.149,.22,.07,.07,slate);
      }else{
        const w=L/o.n;
        for(let i=0;i<o.n;i++){
          const x=-r+(i+.5)*w,y=relief(x);
          box(x,y-.209,0,w,3.239,.222,i%2?c:'#b1ac9c');
          box(x,y+3.022,0,w+.062,.077,.338,'#746f68');
          box(x,y-.138,.115,w,.415,.077,'#86837e');
          if(q){
            for(let j=0;j<4;j++)plane(x+w*(.131*j-.41),y+2.895-.063*j,.114,.094,.133+.061*j,'#a5a08e');
            plane(x,y+.424,.113,w,.021,'#a7a291');
          }
        }
      }
      const joints=gate?[-r,pier,r]:Array.from({length:o.n+1},(_,i)=>-r+i*L/o.n);
      for(const x of joints){
        const y=relief(x),c=gate?'#bbb8ad':'#9e9989';
        box(x,y-.181,0,.389,3.363,.464,c);
        box(x,y+3.166,0,.463,.096,.555,'#77746c');
        if(q)box(x,y-.138,.009,.422,.473,.492,'#88837b');
      }
      if(gate){
        box(pier,1.579,.244,.446,.306,.031,slate);
        plane(pier,1.585,.269,.432,.294,'white','109',1.04);
        box(r,1.17,.304,.32,.467,.217,'#c7bd98');
        box(r,1.643,.305,.371,.038,.268,'#736959');
        box(r,1.506,.418,.23,.043,.018,iron);
        if(q){
          F.disk(r-.094,1.35,.429,.016,iron);
          for(const d of [-1,1])box(r+.093*d,1.242,.423,.034,.017,.024,old);
        }
      }
      break;
    }
    case 'Drain109':
      box(0,.043,0,L,.018,.429,'#444541');
      if(q){
        for(let i=0;i<14;i++)box(-r+.032+i*(L-.064)/13,.061,0,.025,.02,.427,'#8e8d81');
        for(const z of [-.205,0,.205])box(0,.062,z,L,.021,.029,slate);
      }
      break;
    case 'ChainYard':{
      const w=L/o.n;
      for(let j=0;j<=o.n;j++){
        const a=-r+j*w,b=a+w,y=relief(a),h=relief(b);
        box(a,y-.102,0,.057,1.414,.063,c);
        if(j===o.n)break;
        for(const t of [.125,1.12])rod(a,y+t,0,b,h+t,0,.029,c);
        if(q)for(let i=-5;i<w*5;i++){
          const u=Math.max(i*.2,0),v=Math.min(i*.2+.98,w);
          if(v<=u)continue;
          for(const d of [-1,1]){
            const at=x=>p(a+x,y+(h-y)*x/w+.62+d*(x-.2*i-.49),.002*d);
            B.rod(at(u),at(v),.007,'#819187',3);
          }
        }
      }
      break;
    }
    case 'SteelRod':
      post(0,-.076,0,.032,1.451,'#37362e');
      break;
    case 'BlockPier':{
      const height=o.low?1.672:2.679;
      box(0,-.143,0,L,height+.14,.206,c,o.low?'brick':'');
      box(0,height-.032,0,L+.047,.054,.226,o.low?'#79736c':'#716b60');
      if(q&&!o.low)for(let i=0;i<12;i++){
        plane(0,i*.218,.106,L,.018,'#b1aa9c');
        for(let j=-r+.273+i%2*.211;j<r;j+=.439)plane(j,.218*i,.107,.019,.214,'#b1aa9c');
      }
      break;
    }
    default:return false;
  }
  return true;
}

function paint109Apron(ctx,o,quality){
  const [x,z,u,v,a,b]=o.p;
  ctx.save();
  ctx.clip();
  ctx.translate(x,z);
  ctx.rotate(Math.atan2(b-v,a-u));
  ctx.fillStyle='#965e4d';
  ctx.fillRect(-2,-6,23,11);
  ctx.fillStyle='#adaba0';
  ctx.transform(1,0,-.123,1,0,0);
  ctx.fillRect(11.938,-5,.904,9);
  if(quality===2){
    ctx.fillStyle='#5644376d';
    for(let i=-16;i<=11;i++){
      const z=.2*i;
      ctx.fillRect(-1,z,20,.022);
      for(let j=-1;j<48;j++)ctx.fillRect(j*.401+.198*(i%2),z,.021,.211);
    }
  }
  ctx.restore();
}

// The parked blue truck has a square bonnet, split cab
// glass and a heap of cut branches above the weathered green boards.
function drawBranchTruck(B,F,o,q){
  const {p,box,plane}=F,{l,w,color}=o,L=l/2,W=w/2;
  const rubber='#222423',iron='#363937',rust='#744630',hub='#6d7371';
  const blue='#447697',pale='#76a0af',ivory='#d7d4be',glass='#35464a';
  const boards=['#39685e','#456e60','#335c55','#597767'],bed='#574638';
  const link=(x,y,z,u,v,t,r,c)=>B.rod(p(x,y,z),p(u,v,t),r,c,5);
  const {axles}=o;
  box(0,.485,-.134,1.049,.366,l-.829,iron);
  for(const z of axles)B.rod(p(-.919,.476,z),p(.919,.476,z),.091,iron,6);
  // Engine, upper cab and the rounded lip around the bonnet.
  box(0,.883,1.317,1.802,.712,1.576,color);
  box(0,.796,L-.919,1.41,.648,1.455,color);
  box(0,1.423,L-.917,1.295,.091,1.427,blue);
  box(0,1.492,L-.909,1.198,.071,1.373,color);
  box(0,1.529,1.194,1.759,.698,1.186,blue);
  box(0,2.218,1.213,1.917,.093,1.403,pale);
  box(0,2.304,1.2,1.72,.033,1.346,color);
  B.quad(p(-.834,1.583,2.093),p(.834,1.583,2.093),p(.819,2.187,1.829),
    p(-.819,2.187,1.829),glass,'window2',.874);
  for(const d of [-1,0,1])
    link(.839*d,1.539,2.087,.839*d,2.223,1.83,d?.057:.026,color);
  box(0,.524,L-.102,w-.156,.175,.184,'#515752');
  box(0,.783,L-.202,1.945,.589,.109,blue);
  box(0,.839,L-.127,1.188,.493,.094,'#292f2e');
  for(let i=0;i<13;i++)box((i-6)*.09,.842,L-.079,.049,.491,.042,'#b3b8aa');
  box(0,1.234,L-.057,.251,.089,.033,'#9b5539');
  box(0,1.308,L-.042,.292,.039,.037,ivory);
  box(0,.51,L-.009,.401,.116,.017,'#cdc8b4');
  box(0,1.63,.589,.961,.456,.034,glass);
  box(0,1.626,.566,.038,.46,.017,rubber);
  const rear=B.frame(...p(0,0,-L),F.a+Math.PI);
  const fwd=B.frame(...p(0,0,L),F.a);
  for(const d of [-1,1]){
    const side=B.frame(...p(0,0,0),F.a+d*Math.PI/2);
    const x=.888*d;
    side.plane(-1.178*d,1.614,.886,.965,.497,glass,'window5',.772);
    side.box(-1.541*d,1.593,.899,.038,.551,.028,blue);
    side.box(-.812*d,1.411,.909,.187,.041,.045,hub);
    box(x,.62,1.017,.43,.089,.65,iron);
    box(x,1.056,2.083,.427,.309,1.319,color);
    if(q){
      box(x,1.318,2.077,.275,.093,1.176,pale);
      link(x,1.649,1.74,1.117*d,1.77,1.92,.025,iron);
      box(1.11*d,1.723,1.913,.156,.246,.059,rubber);
      box(1.11*d,1.744,1.876,.129,.207,.022,'#899fa1');
      for(let j=0;j<3;j++)side.box(-(.839+j*.391)*d,.909,.907,.014,.657,.016,blue);
    }
    for(const [i,t] of axles.entries()){
      const x=d*(W-.019-(i?.044:0));
      B.rod(p(x,.481,t),p(x-d*(i?.287:.49),.481,t),.473,rubber,q?18:10);
      side.disk(-t*d,.481,Math.abs(x)+.016,.299,hub,.826,14);
      side.disk(-t*d,.481,Math.abs(x)+.021,.224,'#484e49',.912,14);
      side.disk(-t*d,.481,Math.abs(x)+.026,.117,'#878780',.892,9);
      if(q)for(let j=0;j<6;j++){
        const a=j*Math.PI/3;
        side.disk(-t*d+.181*Math.cos(a),.481+.181*Math.sin(a),Math.abs(x)+.03,.026,rubber,.787,5);
      }
    }
    fwd.disk(d*.797,1.083,-.113,.171,'#848983',.997,12);
    fwd.disk(d*.797,1.083,-.091,.139,ivory,1.089,12);
    fwd.disk(d*.944,1.304,-.368,.069,'#e49341',.993,9);
  }
  // Three boards, drop hinges, latches, alignment marks, lamps and mudflaps.
  const tail=-L+.111,head=.426,mid=(tail+head)/2,size=head-tail;
  box(0,.965,mid,w-.05,.14,size,bed);
  for(const d of [-1,1]){
    box(.93*d,.266,-2.433,.447,.72,.064,rubber);
    box(.817*d,.757,tail,.393,.179,.172,rubber);
    rear.box(.834*d,.799,.009,.238,.099,.042,'#a43526');
    rear.box(.991*d,.799,.011,.078,.099,.043,'#d98132');
    for(let i=0;i<3;i++){
      const y=1.114+i*.231;
      box((W-.096)*d,y,mid,.096,.217,size,boards[i]);
      box(0,y,d>0?tail:head,w-.176,.217,.078,boards[3-i]);
    }
    for(let j=0;j<4;j++){
      const z=tail+.108+(size-.216)*j/3;
      box(d*(W-.042),1.04,z,.064,.827,.093,j%2?rust:'#3c5449');
      box(d*(W-.031),1.071,z,.082,.084,.173,iron);
    }
    for(const z of [tail,head]){
      for(const x of [.371,W-.214])box(x*d,1.055,z-.048,.067,.799,.059,iron);
    }
    if(q){
      rear.box(.873*d,1.498,-.019,.202,.048,.083,rust);
      rear.box(.95*d,1.498,-.001,.043,.225,.063,rust);
      for(let j=0;j<4;j++){
        const x=d*(.442+j*.099);
        rear.plane(x,1.28,-.056,.044,.189+.036*Math.cos(j),'#b2b4a1');
        rear.plane(x,1.463,-.055,.084,.037,'#b2b4a1');
      }
    }
  }
  // Crooked forked shoots, with their cut ends inside the bed.
  for(let j=0;j<(q?37:16);j++){
    const x=Math.sin(4.79*j)*.936,u=Math.cos(2.396*j)*.831;
    const z=tail+.332+(.547+.501*Math.cos(3.622*j))*.772;
    const h=1.517+.426*Math.sin(j*.961)**2,b=1.873+.446*Math.cos(j*2.519)**2;
    const top=head-.322-.75*Math.cos(j*1.633)**2;
    const tint=['#69513a','#483728','#746045','#785033','#554333'][j%5];
    link(x,h,z,u,b,top,.048-(j%5)*.006,tint);
    const t=.51+.214*Math.cos(j);
    const a=x+t*(u-x),v=z+(top-z)*t,y=h+(b-h)*t;
    const end=Math.min(1.111,Math.max(-1.111,a+.633*Math.cos(j)));
    link(a,y,v,end,y+.394,v+.521,.022,tint);
    if(q)link(end,y+.394,v+.521,end-.122,y+.508,v+.456,.012,'#8e6945');
  }
}
