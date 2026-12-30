'use strict';

// The vine-covered gardens on the bend. The numbers are legible on the
// gates. A small shed and a much larger house share the blue gable yard.
function detailVineyardRow(ctx){
  const {lot,cottage,apron,patches,tree,bush,sheet,garden,gate,panel,path}=ctx;
  const {put,car,point,poly}=lot;
  const brick='#a5583a',rust='#a45a3d',tin='#86847d',pale='#d1cdbd',slate='#6a6960';
  const blue='#375884',teal='#396b61',green='#4e7656',azur='#2868b6';
  const hip={brightSeams:true},gable={shape:'gabled',ridge:0,closedGable:true};
  const lean={garage:true,noReturns:true},shed={...lean,flatRoof:true};
  cottage(-622,1,'emptyBays','#cdc9bf',tin,4.582,2.127,
    {...gable,noReturns:true,gableColor:'#bfbdb1',plastered:true});
  cottage(-623,1,'brownEaves','#d3cfc6','#736a58',2.584,1.874,
    {...gable,plastered:true,noReturns:true,gableColor:'#754437'});
  cottage(-624,1,'shedGlass','#878977','#665f54',2.68,.741,shed);
  cottage(-625,1,'threeDiamonds',brick,'#706455',2.911,.316,shed);
  cottage(-626,1,'blueEnd',brick,'#999994',3.583,2.265,
    {...gable,ridge:3,noReturns:true,gableColor:'#1f4d94'});
  cottage(-627,1,'barn',brick,tin,2.89,1.951,lean);
  cottage(-628,1,'creamLintels',rust,'#746e65',3.496,2.739,hip);
  cottage(-629,1,'littlePlane','#b5a990','#756e63',2.931,.612,
    {...lean,plastered:true});
  cottage(-630,1,'looseAttic','#858675','#7c7568',3.739,3.892,
    {...gable,plastered:true,gableColor:'#998775'});
  cottage(-631,1,'loam','#a9a092','#817e71',3.474,2.486,hip);
  cottage(-632,3,'redKeystone',pale,'#837d76',3.657,3.678,
    {...gable,...lean,gableColor:pale});
  cottage(-633,3,'blueLoggia','#c5c6b7','#75716a',3.723,4.844,
    {...gable,gableColor:'#c5c6b7'});
  cottage(-634,3,'highBlue','#bfbeb1','#6b7a82',3.12,.317,shed);
  cottage(-635,3,'vineDoor',pale,'#486689',2.926,.728,lean);
  cottage(-636,3,'barn',brick,slate,3.011,1.996,{...lean,shape:'gabled',ridge:3});
  cottage(-637,3,'barn',brick,slate,2.521,.918,lean);
  cottage(-638,3,'barnDoor','#beab91',tin,2.745,1.546,{...gable,...lean});
  cottage(-639,3,'barn','#af8871',slate,2.691,1.685,lean);
  cottage(-640,3,'barnDoor','#87847c','#837c6a',2.762,1.087,lean);
  cottage(-641,3,'ivoryNiche','#cdc7b7','#838078',3.655,4.968,
    {...gable,gableColor:'#cbc9be'});
  cottage(-642,3,'shadedTable','#b7b3a5','#837e76',3.235,.741,shed);
  cottage(-643,3,'largeCourse','#c1bdaf','#777771',3.562,4.797,
    {...gable,gableColor:'#bebbae',plastered:true});
  cottage(-644,1,'doubleClay',brick,'#8e7754',5.876,3.471,{floors:2,brightSeams:true});
  for(const [i,t] of [[-645,slate],[-646,'#664c3d'],[-647,'#989587'],[-648,brick],[-649,slate]])
    cottage(i,1,'barn',t,slate,2.476,1.311,lean);

  const rut=(x,z,u,v)=>westWheelTracks(lot,patches,x,z,u,v);
  // A low tap at the end of the narrow footway, with an irregular planted
  // strip separating the turn into the house from the lane behind.
  put('titWestPump',1221.856,27.031,-.709,{step:.204,fenceWidth:.2});
  path(1221.841,26.788,1216.89,23.743,.329);
  path(1221.967,27.133,1221.682,30.798,.374);
  gate(1226.961,15.175,1232.655,17.465,'#527c77',
    {rim:'#6b5c45',inset:true,mail:'#255f5b'});
  panel('ParkLattice',1217.245,14.028,1216.867,17.945,green,{count:2});
  panel('ParkLattice',1216.867,17.945,1223.822,18.792,'#666951',{count:3});
  panel('ParkLattice',1223.822,18.792,1224.22,15.204,'#5d655b',{count:2});
  for(const [x,z,h] of [[1217.429,15.515,1.452],[1217.97,16.978,1.527],[1220.527,17.106,1.578],
      [1223.129,17.459,1.466],[1220.373,19.696,.67],[1221.212,25.358,1.411],
      [1222.108,24.482,2.126],[1223.763,24.125,1.642],[1232.554,18.979,1.166]])bush(x,z,h);
  for(let j=0;j<14;j++){
    bush(1217.684+.381*j,19.513+.17*j+.388*Math.cos(j*.568),.514+.165*Math.cos(j*.663));
    if(j<9)bush(1216.114+.111*j,17.996+.722*j,.497+.253*Math.sin(j));
  }
  tree(1228.628,13.778,4.57);tree(1230.629,17.868,4.073);
  put('titWestLine',1237.118,22.128,-.271,
    {step:.155,fenceWidth:.181,next:point(1241.236,28.852)});
  rut(1226.934,17.176,1225.665,26.742);
  rut(1225.665,26.742,1228.454,31.613);
  car(1226.076,20.498,.231,'#dfdfdf','wagon',
    {laneLada:true,l:4.118,w:1.62,h:1.452,vineYard:true});

  // Keep the paths on opposite sides of the garage distinct all the
  // way from the shoulder to the sheds. Neither is a through street.
  gate(1239.762,11.704,1245.862,12.747,azur,{rim:'#e1ddc6',inset:true});
  sheet(1245.859,12.734,1245.183,22.222,'#245daa');
  panel('BackWall',1245.296,22.267,1250.051,23.408,'#3f77a3',{count:3});
  panel('BackWall',1250.051,23.408,1248.741,34.546,brick,{count:5,bricks:true});
  rut(1242.579,12.671,1240.798,21.116);
  rut(1240.798,21.116,1235.402,32.957);
  rut(1246.807,22.627,1238.855,28.721);
  for(const [x,z,h] of [[1238.79,19.752,1.925],[1239.964,15.964,1.913],
      [1244.176,15.445,1.931],[1244.567,19.331,1.589],[1246.704,24.133,1.868]])bush(x,z,h);
  for(const [i,[x,z]] of [[1247.973,25.242],[1247.592,27.765],[1247.491,30.596],
    [1247.104,33.223],[1247.534,35.131],[1254.549,36.964],[1255.997,37.215],
    [1257.496,37.573]].entries())
    put('titWestWrap',x,z,.581*i,{step:.441,fenceWidth:.416,tip:.503+Math.cos(i)*.138});
  for(const [x,z,h] of [[1258.956,37.451,1.491],[1260.153,37.771,1.347],[1247.521,23.163,2.157]])
    put('fir',x,z,0,{height:h});
  tree(1254.691,36.341,4.011);tree(1261.384,36.99,5.431);
  put('titWestSleeper',1257.457,36.874,-.143,{step:.203,fenceWidth:.208});
  detailMochalinaGates(ctx);
  detailVineParking(ctx);
}


// From east to west on the orchard side there are a short blue gate,
// a balcony under vines and the tall garage flanked by red brick quoins.
function detailMochalinaGates({lot,patches,tree,bush,sheet,garden,gate,panel,path,apron}){
  const {put,car,point,poly}=lot;
  const rut=(x,z,u,v)=>westWheelTracks(lot,patches,x,z,u,v);
  const iron='#3c4848',pale='#bbc3b6',teal='#49887e',green='#4f795a';
  panel('OrchardDoors',1220.873,48.095,1216.439,47.423,'#3280b6',{rim:'#dddacc'});
  panel('ArchNet',1222.884,48.435,1220.873,48.095,teal,{count:1,diamond:true});
  // Gravel between the gates, with a footpath of spaced pairs of white slabs.
  apron(1219.085,47.675,1219.462,53.102,2.788);
  apron(1221.023,35.481,1220.683,41.056,2.971);
  apron(1220.683,41.056,1219.03,47.925,2.971);
  for(let i=0;i<22;i++){
    const u=1216.595+.063*i,v=46.962-.46*i;
    for(const d of [-1,1])path(u+.213*d,v,u+.213*d+.029,v-.366,.366);
  }
  put('titWestSlatBench',1215.259,46.368,Math.PI-.162,
    {step:1.824,paint:'#346e9c',back:true,fenceWidth:.436});
  panel('ArchNet',1224.038,50.119,1222.884,48.435,teal,{count:1,diamond:true});
  panel('ArchNet',1229.174,51.016,1224.038,50.119,green,{count:2});
  panel('ArchNet',1230.051,46.809,1229.174,51.016,green,{count:2});
  panel('OrchardDoors',1235.6,47.644,1231.564,47.006,'#397ab5',{plate:true,rim:'#e6e2d9'});
  panel('ArchNet',1231.564,47.006,1230.051,46.809,iron,{count:1});
  panel('ArchNet',1235.966,54.211,1235.6,47.644,iron,{count:3,diamond:true});
  // One strip of pavement runs from the road to the garage, and a
  // separate, unpaved drive continues past the other side of the tree.
  poly('pavers',[1231.326,46.841],[1233.116,40.595],[1238.605,41.555],
    [1240.439,45.647],[1235.611,47.692]);
  apron(1239.194,54.582,1239.561,46.085,5.908,'pavers');
  apron(1239.561,46.085,1236.777,41.314,5.889,'pavers');
  apron(1233.453,47.167,1232.669,53.908,2.561);
  path(1233.511,41.288,1232.977,47.143,.552);
  tree(1242.524,50.315,4.889);tree(1241.057,46.022,2.418);
  for(const [x,z,height] of [[1229.548,48.062,2.399],[1225.189,48.126,2.658],[1225.875,46.811,2.049],
      [1230.153,44.907,2.755],[1227.646,42.611,2.359],[1228.386,45.328,2.996],
      [1223.179,46.566,1.928],[1225.563,51.683,3.456],
      [1242.196,53.274,3.166],[1242.282,47.269,1.871],[1241.801,44.511,1.269]])bush(x,z,height);
  for(const [x,z,h] of [[1227.63,46.176,4.273],[1229.616,43.455,3.145],
     [1224.252,54.746,4.31],[1228.28,56.665,4.405]])tree(x,z,h);
  // Only the two supports at the ends block the passage under a vine.
  const arch=(l,b,r,f)=>{
    put('titWestArbour',(l+r)/2,(b+f)/2,Math.atan2(b-f,r-l),{step:Math.hypot(r-l,f-b)});
    for(const [x,z] of [[l,b],[r,f]])put('titWestSolid',x,z,0,{step:.072,fenceWidth:.072});
  };
  arch(1230.81,49.286,1224.192,48.119);
  for(let i=0;i<10;i++)bush(1241.062+.094*i,43.903+.274*i,.324+.107*Math.sin(i*2.17));

  // Three backing directions can be seen here. The burgundy car is
  // further down the grassy drive, beyond the two separate street bays.
  rut(1247.223,42.793,1245.621,55.324);
  rut(1245.621,55.324,1243.485,70.993);
  rut(1243.485,70.993,1241.116,75.617);
  car(1245.826,47.282,-.129,'#bdbdbc','saloon',
    {vineSedan:'silver',l:4.526,w:1.736,h:1.431,vineYard:true});
  car(1243.583,69.443,Math.PI-.155,'#87484a','classic',
    {l:4.166,w:1.629,h:1.46,vineYard:true});
  car(1252.667,47.338,-.176,'#b4a58c','saloon',
    {vineSedan:'sand',l:4.541,w:1.76,h:1.485,vineYard:true});
  rut(1253.393,43.852,1251.363,55.072);
  panel('ArchNet',1248.15,57.539,1247.026,65.41,iron,{count:3});
  panel('ArchNet',1249.059,50.491,1248.15,57.539,iron,{count:3});
  panel('ArchNet',1255.214,51.657,1249.059,50.491,iron,{count:3});
  const edging=(u,v,x,z)=>put('titWestPebble',(u+x)/2,(v+z)/2,Math.atan2(v-z,x-u),
    {step:Math.hypot(u-x,v-z)});
  edging(1248.819,50.291,1249.552,44.539);
  edging(1249.552,44.539,1251.506,45.012);
  edging(1251.506,45.012,1250.542,50.527);
  tree(1249.987,47.717,4.606);
  for(const [x,z,h] of [[1250.183,45.537,.58],[1250.03,49.264,.806],
    [1249.441,52.699,1.65],[1247.58,58.948,1.473],[1248.397,60.334,2.077]])bush(x,z,h);
  // Offset of the line of stone flower borders from the white edge paint.
  edging(1254.814,51.518,1255.902,45.817);
  edging(1255.902,45.817,1260.953,46.883);
  edging(1260.953,46.883,1270.452,48.337);
  panel('ArchNet',1270.352,54.116,1255.214,51.657,iron,{count:6,fancy:true});
  panel('ArchNet',1270.893,55.271,1270.352,54.116,iron,{count:1});
  arch(1254.405,55.001,1249.477,54.187);
  arch(1272.007,56.596,1265.361,55.525);
  for(let j=0;j<14;j++){
    const x=1256.193+.991*j,z=46.269+.17*j;
    for(const k of [0,1,2]){
      const u=x-.136*k+.131*Math.sin(j+k*3.1),v=z+1.482*k;
      put('titWestFlower',u,v,.4*j,{step:.434,i:j+7*k});
      bush(u+.229,v+.413,.31+.286*Math.sin(j*3.226+k*2.803)**2);
    }
  }
  for(const [u,v,h] of [[1266.521,51.658,2.99],[1268.928,51.073,3.413],[1269.7,51.883,2.597],
    [1258.447,51.599,2.196]])tree(u,v,h);
  put('titWestSand',1258.667,55.803,-.156,{step:3.294,fenceWidth:1.787,paint:'#bfa17e'});
  put('titWestLine',1269.447,51.872,Math.PI-.082,{step:.216,fenceWidth:.187,
    next:point(1301.512,53.731)});
  // Looking back, the rear doors of the van are visible through a pair
  // of low iron gates. The masonry wing meets the western gable.
  panel('Lark',1274.624,50.217,1271.391,49.691,iron,{count:2});
  panel('Lark',1271.391,49.691,1270.352,54.116,iron,{count:3,plain:true});
  panel('Lark',1283.396,51.401,1274.624,50.217,iron,{count:5,plain:true});
  panel('Lark',1283.018,57.43,1283.396,51.401,iron,{count:3,plain:true});
  put('titWestStoneWing',1270.721,60.639,Math.PI+.016,
    {step:4.246,fenceWidth:6.074});
  apron(1272.967,49.997,1271.007,57.534,2.911,'gravel');
  for(const [x,z,height] of [[1275.836,52.159,2.72],[1277.442,53.01,2.454],
    [1279.876,52.802,2.345],[1280.78,54.503,2.781]])put('fir',x,z,0,{height});
  for(let i=0;i<16;i++){
    bush(1274.817+.541*i,49.914+.08*i,1.076+.224*Math.cos(i));
    bush(1275.108+.537*i,48.729+.089*i,.459+.139*Math.sin(i));
    if(i%2)put('titWestFlower',1275.037+.532*i,48.493+.089*i,.26*i,{step:.452,i});
  }
  car(1272.462,53.335,-.163,'#dcdeda','van',
    {l:5.314,w:1.981,h:2.396,orchardVan:true,vineYard:true});
}

// The turn-off by the brown wicket opens into a small, unmarked bay.
// The three cars stand at separate angles on gravel and short grass.
function detailVineParking({lot,patches,tree,bush,sheet,gate,panel,path,apron}){
  const {put,car,point,poly}=lot;
  const rut=(x,z,u,v)=>westWheelTracks(lot,patches,x,z,u,v);
  const c='#543533';
  sheet(1263.174,27.414,1262.838,30.023,c);
  sheet(1262.838,30.023,1263.803,30.217,c);
  panel('CoffeeGate',1263.803,30.217,1267.954,30.996,c);
  sheet(1267.954,30.996,1268.301,25.09,c);
  sheet(1268.301,25.09,1270.383,21.069,c);
  apron(1265.643,30.568,1266.136,23.57,2.978);
  rut(1264.328,41.658,1265.413,30.371);
  path(1267.524,30.973,1266.514,40.076,.501);
  put('titWestSand',1274.129,31.356,-.165,{step:3.103,fenceWidth:2.482,paint:'#c1b292'});
  put('borPole',1262.862,37.325,-.147,{index:117,num:6,next:point(1296.772,38.338)});
  poly('gravel',[1270.145,34.298],[1276.23,31.997],[1277.113,27.924],
    [1283.211,29.695],[1286.319,28.894],[1291.123,30.778],
    [1293.778,36.131],[1291.033,40.738],[1286.752,41.973],
    [1275.117,40.414],[1271.65,38.322]);
  rut(1270.926,41.31,1278.334,33.089);
  rut(1285.018,42.293,1291.85,34.919);
  gate(1281.984,26.192,1288.402,25.163,'#7eada1',{inset:true,rim:'#426f67'});
  sheet(1281.901,26.036,1281.984,26.192,'#607e7a');
  car(1278.109,29.308,Math.PI+.38,'#4b565f','hatch',
    {l:4.119,w:1.742,h:1.46,smallHatch:true,vineYard:true});
  car(1282.649,29.557,.178,'#dcdedc','hatch',
    {l:4.178,w:1.749,h:1.495,smallHatch:true,vineYard:true});
  car(1287.127,32.686,-.54,'#829090','wagon',
    {l:4.521,w:1.792,h:1.488,longRoof:true,smallHatch:true,vineYard:true});
  for(const [x,z,h] of [[1269.201,30.794,3.718],[1271.023,29.064,4.264],
    [1273.36,26.361,4.952],[1292.541,29.154,4.812],[1275.36,57.141,4.172],
    [1283.576,52.345,5.511],[1286.96,50.823,4.724]])tree(x,z,h);
  for(const [x,z,h] of [[1271.22,52.816,1.411],[1274.571,51.016,1.283],
    [1276.531,51.174,1.871],[1277.739,52.128,1.124],[1279.735,51.354,1.773],
    [1282.986,52.341,1.266],[1286.473,50.196,1.721],[1269.088,30.195,2.057],
    [1270.499,31.004,1.062],[1271.33,26.236,1.421],[1274.822,25.027,1.271],
    [1291.171,29.89,1.672],[1293.199,29.778,1.817],[1293.73,29.943,1.622]])bush(x,z,h);
  for(const [x,z,height] of [[1269.438,32.372,2.598],[1275.787,27.678,2.231],
    [1278.282,55.185,3.262],[1285.148,52.049,2.314]])put('fir',x,z,0,{height});
}


// The upper ends vary almost as much as the buildings below them. The
// shallow roof over the paired doors is independent of the house ridge.
function drawVineyardFront(B,F,L,H,q,m,{window,rod,chimney,door,hipVent}){
  const {p,box,post,plane}=F,r=L/2;
  const white='#e1ddcf',sill='#c7c7bd',iron='#363832',ink='#272827',glass='#354651';
  const blue='#375b8b',red='#a34e32',wood='#785038',dark='#4c332a',grey='#89877b';
  const rows=(y,end,width,step,depth,col)=>{
    if(!q)return;
    for(let i=0,v=y;v<end-.064;v+=step,i++){
      const top=Math.min(v+step,end),w=width(top);
      if(w<.081)continue;
      plane(0,v,depth,w,top-v-.014,col);
      for(let x=i%2?.483:0;x<w*.5-.028;x+=.966){
        plane(x,v,depth+.003,.014,top-v,'#a39888');
        if(x)plane(-x,v,depth+.003,.014,top-v,'#a39888');
      }
    }
  };
  const split=(x,y,w,h,n=2,t=white)=>{
    window(x,y,w,h,t,false,5);
    for(let k=1;k<n;k++)box(x+(k/n-.5)*w,y,.092,.057,h,.052,t);
    if(q)box(x,y-.097,.103,w+.274,.053,.233,sill);
  };
  const dish=(x,y)=>{
    const g=B.frame(...p(x,y,.553),F.a+.473);
    rod(x,y-.406,.047,x,y,.543,.035,iron);
    g.disk(0,0,0,.382,'#cdcac1',.897,16);
    if(q){
      B.rod(g.p(0,-.349,.027),g.p(0,-.193,.387),.022,sill,5);
      g.disk(0,-.189,.394,.071,iron);
      g.disk(0,0,.012,.27,'#c7c3b9',.854,16);
    }
  };
  const barge=t=>{
    for(const d of [-1,1]){
      rod(0,H+m.pitch+.089,.152,d*(r+.357),H-.219,.152,.093,t);
      if(q)rod(0,H+m.pitch-.02,.162,d*(r+.318),H-.322,.162,.034,t);
    }
  };
  const balcony=(width,y,d,t,depth=.99)=>{
    box(0,y-.126,depth/2,width+.068,.145,depth+.021,d);
    for(const end of [-1,1]){
      box(end*width/2,y,depth/2,.045,.926,depth,t);
      for(const z of [.083,depth])box(end*width/2,y,z,.063,1.072,.061,t);
    }
    const n=Math.ceil(width/.136);
    if(q)for(let i=1;i<n;i++)box(width*(i/n-.5),y,depth,.021,1.013,.028,t);
    for(const h of [.044,.891,1.014])box(0,y+h,depth,width+.085,.046,.054,t);
  };
  switch(m.tit){
    case 'emptyBays':
      rows(.74,H,()=>L,.429,.027,'#c0bdad');
      for(const x of [-3.418,-.624,2.597]){
        plane(x,1.265,.046,1.425,1.838,ink);
        box(x,1.147,.111,1.81,.131,.217,grey);
        box(x,3.126,.067,1.88,.261,.115,sill);
      }
      plane(.124,4.114,.042,1.814,1.404,'#35352f');
      box(0,3.779,.035,L+.063,.233,.081,grey);
      break;
    case 'brownEaves':
      split(.036,1.034,1.393,1.027,2,dark);
      barge(wood);
      if(q)for(let i=-6;i<=6;i++)box(i*.361,H+.067,.039,.037,
        m.pitch*(.966-Math.abs(i*.361)/r),.039,'#5d352c');
      plane(-.046,H+.31,.087,.749,.794,ink);
      box(-.046,H+.297,.109,.064,.859,.067,wood);
      break;
    case 'shedGlass':
      split(-.357,1.282,2.557,1.045,4,dark);
      break;
    case 'threeDiamonds':
      door(-.07,.116,L-.551,2.087,'#655347','#744230');
      box(0,2.256,.112,L,.117,.219,'#ad9d86');
      for(const x of [-1.025,0,1.025]){
        const v=(dx,dy,z)=>p(x+dx,2.561+dy,z);
        const tile=(w,h,z,col)=>B.quad(v(-w,0,z),v(0,h,z),v(w,0,z),v(0,-h,z),col,'',.936);
        tile(.41,.174,.035,'#c3c1a6');
        tile(.314,.149,.046,'#35745d');
        if(q)tile(.097,.058,.051,'#71a398');
      }
      for(const d of [-1,1])box(d*(r-.151),.027,.058,.266,.441,.128,'#95866f');
      break;
    case 'blueEnd':
      for(const x of [-3.44,.32,1.846,3.502])split(x,1.218,.972,1.576);
      box(0,.09,.017,L,.479,.106,'#75695d');
      if(q)for(let i=0;i<12;i++)
        box((i-5.5)*L/12,.077,.083,L/12-.024,.419,.068,i%2?'#918b7d':'#888174');
      box(0,H-.192,.126,L+.209,.113,.154,'#234987');
      box(0,H-.056,.072,L+.245,.035,.317,'#b3b4b1');
      chimney(-2.057,-1.62,1.854,red);
      break;
    case 'creamLintels':
      for(const x of [-2.149,-.169,1.943]){
        split(x,1.086,1.139,1.494,2,'#674130');
        box(x,2.673,.094,1.664,.179,.172,white);
        box(x,2.848,.102,1.744,.091,.189,white);
        if(q)for(const d of [-1,1]){
          box(x+d*.663,2.47,.062,.105,.221,.109,white);
          box(x+d*.535,.904,.078,.134,.142,.135,white);
        }
      }
      chimney(2.027,-3.762,2.931,red);
      break;
    case 'littlePlane':
      door(-.046,.137,.845,2.095,grey,wood);
      break;
    case 'looseAttic':
      split(-3.113,1.132,2.104,1.635,3);
      for(const x of [.78,3.243])split(x,1.132,1.243,1.632);
      plane(.258,H+.233,.047,1.603,1.964,ink);
      for(let j=0;j<7;j++)
        box((j-3)*.204+.258,H+.171,.069,.189,1.986,.051,j===2||j===4?'#7c715d':'#89765e');
      rod(-.533,H+.284,.125,1.08,H+1.864,.125,.061,'#5e4433');
      if(q)for(const d of [-1,1])box(d*(r-.108),.38,.092,.127,H-.458,.165,'#635a4e');
      chimney(2.803,-5.511,3.943,red);
      break;
    case 'loam':
      door(-2.878,.34,1.013,2.136,grey,'#715646');
      for(const x of [-.426,2.514])split(x,1.15,1.577,1.431);
      break;
    case 'redKeystone':
      barge('#933829');
      door(.023,.132,4.608,2.807,grey,'#81342c');
      box(.045,1.307,.158,.776,.098,.067,'#482b21');
      box(.157,1.223,.188,.095,.152,.091,iron);
      box(0,3.105,.298,5.21,.094,.712,'#833224');
      for(const d of [-1,1]){
        rod(2.424*d,2.638,.105,2.424*d,3.092,.566,.028,dark);
        for(let i=0;i<10;i++){
          const w=i%2?.587:.349;
          box(d*(r-w*.5),.211+i*.326,.058,w,.31,.097,i%2?'#b35737':'#a4492b');
        }
        box(.788*d,H+.238,.063,.199,1.543,.095,red);
        for(let j=0;j<4;j++)box(d*(.797-j*.188),H+1.763+j*.067,.083,.237,.194,.096,red);
      }
      window(0,H+.275,1.252,1.439,dark,false,5);
      box(0,H+.249,.091,.061,1.498,.061,dark);
      for(const y of [.738,1.216])box(0,H+y,.102,1.29,.047,.054,dark);
      box(0,H+1.944,.115,.284,.329,.123,'#8e3b2b');
      box(0,H+.049,.114,1.873,.164,.195,red);
      break;

    case 'blueLoggia':
      barge('#264974');
      for(const x of [-3.261,-1.099,2.638])split(x,1.121,1.325,1.538);
      box(0,H-.223,.094,L,.143,.274,blue);
      plane(-.222,H+.035,.045,2.452,2.151,'#514538');
      plane(-.82,H+.082,.086,1.015,2.003,ink);
      window(.361,H+.845,.868,1.162,dark,false,2);
      box(-.16,H+2.142,.092,2.943,.148,.166,white);
      balcony(4.397,H+.034,'#839091','#6499b1',1.064);
      box(0,H+.152,1.074,4.319,.648,.031,'#6b9bab','fluted');
      dish(3.229,3.151);
      post(.898,H+3.954,-1.786,.026,3.476,iron);
      for(let j=0;j<4;j++)box(.896,H+6.608+j*.215,-1.781,1.476-.18*j,.033,.041,iron);
      break;
    case 'highBlue':
      door(-.031,.127,L-.355,2.461,grey,'#255d92');
      box(0,2.764,.291,L+.153,.093,.691,blue);
      box(0,2.901,.211,.242,.106,.183,white);
      break;
    case 'vineDoor':
      door(-.305,.257,1.122,2.131,sill,'#58818c');
      split(.767,1.268,.658,1.119);
      break;
    case 'ivoryNiche':{
      const y=H+.029;
      // The corner bricks above the rail step inward towards the lintel.
      plane(0,y,.048,5.87,1.703,'#555349');
      for(let j=0;j<6;j++)plane(0,y+1.689+j*.134,.049,5.872-j*.324,.139,'#555349');
      for(const x of [-1.724,-.569,.589,1.752]){
        const base=x>0&&x<1?.087:.844;
        box(x,y+base,.114,1.059,2.047-base,.103,'#bfbbae');
        plane(x,y+base+.073,.187,.901,1.875-base,glass);
        if(q)box(x,y+1.542,.21,.91,.057,.063,'#c6c6bf');
      }
      for(const d of [-1,1]){
        for(let i=0;i<6;i++)box((2.989-i*.16)*d,y+1.696+.134*i,.067,.25,.123,.082,white);
        box(2.99*d,y,.057,.143,1.69,.122,white);
      }
      box(0,y+2.495,.056,4.47,.128,.116,white);
      balcony(6.149,y,sill,'#3f4948',.953);
      for(const x of [-3.291,2.227]){
        plane(x,.719,.047,3.458,2.316,'#787363');
        split(x,1.088,2.778,1.767,3);
        box(x,2.977,.132,3.593,.221,.263,sill);
      }
      dish(3.784,4.565);
      if(q)for(const d of [-1,1])rod(d*(r-.138),.468,.135,d*(r-.138),H-.048,.11,.056,'#8e928d');
      break;
    }
    case 'shadedTable':
      plane(0,.248,.041,L-.063,2.668,'#463f36');
      box(0,2.982,.473,L,.11,1.396,'#766851','fluted');
      for(const d of [-1,1]){
        post(d*(r-.14),.054,1.053,.066,2.985,'#695843');
        post(d*.693,1.913,.998,.195,.227,'#ad623f',.251);
        for(const t of [-1,1])rod(d*.693+t*.22,2.118,.998,d*.693,3.016,.995,.012,ink);
        for(let j=0;j<8;j++){
          const x=d*.69+.296*Math.cos(j*2.849);
          rod(d*.694,2.06,1.022,x,2.202+.119*Math.sin(j),1.129,.026,'#496136');
          F.disk(x,2.202+.119*Math.sin(j),1.126,.067,j%2?'#bc383d':'#dad7bb');
        }
      }
      box(.014,.713,.566,1.787,.1,.699,'#90735a');
      for(const x of [-.648,.649])box(x,.067,.556,.08,.723,.542,'#675444');
      break;
    case 'largeCourse':
      rows(.728,H,()=>L,.452,.033,'#766f62');
      rows(H+.047,H+m.pitch,v=>L*(1-(v-H)/m.pitch),.449,.044,'#766f62');
      for(const x of [-2.942,2.824]){
        split(x,1.108,2.506,1.612,3,sill);
        split(x,H+.337,.766,1.354,2,sill);
      }
      split(.035,H+.314,3.416,1.783,3,sill);
      box(0,H-.212,.123,L+.074,.163,.241,'#a49d90');
      box(0,H+2.168,.072,3.865,.174,.179,grey);
      break;
    default:return false;
  }
  return true;
}


function drawVineyardProp(B,F,o,q,rod,relief,k){
  const {p,box,post,plane}=F,{paint:c,step:L}=o,r=L*.5;
  const steel='#5d6563',mail='#285a91',iron='#343532',cream='#d4cebb',white='#e1ddcf';
  const loop=(x,y,t,R,c,w,n=q?12:7)=>{
    const vertex=i=>p(x+R*Math.sin(2*i*Math.PI/n),y+R*Math.cos(2*i*Math.PI/n),t);
    for(let i=0;i<n;i++)B.rod(vertex(i),vertex(i+1),w,c,4);
  };
  switch(k){
    case 'Pump':
      post(0,-.074,0,.142,.248,'#9b9080',.136);
      post(0,.134,0,.097,.94,'#79796e',.092,9);
      post(0,1.051,0,.113,.148,'#2d6d89',.131);
      box(0,1.191,0,.276,.061,.257,'#3b7195');
      rod(.002,1.162,.109,.002,1.081,.425,.033,white);
      rod(.002,1.082,.425,.002,1.016,.428,.032,white);
      rod(-.113,1.142,.038,-.135,1.317,-.311,.018,cream);
      box(-.133,1.308,-.344,.067,.041,.201,steel);
      rod(0,.88,.064,0,1.091,.267,.019,steel);
      box(0,.419,.173,.076,.049,.186,steel);
      break;
    case 'Wrap':{
      const h=o.tip;
      post(0,.002,0,.166,h*.535,'#ccc9bc',.231,7);
      post(0,h*.535,0,.231,h*.416,'#dcd7ca',.043,7);
      post(0,h*.933,0,.045,h*.072,'#816e51',.044);
      post(0,h,0,.044,h*.181,'#d9d3c7',.103,5);
      if(q)for(const d of [-1,1])rod(d*.023,h*.91,.061,d*.116,h*.119,.172,.012,'#b7b1a3');
      break;
    }
    case 'Sleeper':
      rod(0,-.071,.009,.054,.954,-.192,.134,'#68533d');
      box(.054,.849,-.19,.18,.07,.186,'#998266');
      break;
    case 'BackWall':{
      const h=o.bricks?2.36:2.197;
      for(let j=0;j<o.count;j++){
        const w=L/o.count,x=-r+w*(j+.5),y=relief(x);
        box(x,y-.157,0,w+.006,.373,.172,'#8a806f');
        box(x,y+.216,0,w+.003,h-.179,.14,c,o.bricks?'brick':'fluted');
        box(x,y+h,.01,w+.01,.074,.27,'#69665b');
        if(!o.bricks)box(x-w*.5,y+.186,.077,.064,h-.098,.071,steel);
      }
      break;
    }
    case 'CoffeeGate':{
      const t=r-.957;
      for(const [a,b] of [[-r,t*.5-r*.5],[t*.5-r*.5,t],[t,r]]){
        const x=(a+b)*.5,w=b-a;
        box(x,.094,0,w-.016,1.873,.082,c,'fluted');
        for(const y of [.137,1.865])box(x,y,.056,w-.032,.065,.044,'#3d2927');
        for(const d of [-1,1])box(x+d*(w*.5-.026),.089,.046,.039,1.868,.037,'#3c2626');
      }
      for(const x of [-r,t,r]){
        box(x,-.098,.013,.224,2.184,.253,'#c7b59d','brick');
        box(x,2.054,.013,.286,.081,.323,cream);
        post(x,2.135,.013,.206,.098,white,.014,4);
      }
      box(r,1.127,.189,.354,.302,.163,'#7f8482');
      box(r,1.429,.195,.386,.033,.179,'#a4a8a7');
      plane(r,1.338,.278,.23,.033,iron);
      box(t-.45,1.429,.078,.571,.323,.039,'#663e30');
      plane(t-.45,1.437,.102,.555,.312,'white','plaque184',1);
      box(t+.203,1.036,.092,.159,.039,.096,steel);
      break;
    }
    case 'OrchardDoors':{
      const rim=o.rim,b=r-1.024,a=(b-r)/2,grid='#7f3930';
      for(const [l,f] of [[-r,a],[a,b],[b,r]]){
        const x=(l+f)*.5,w=f-l;
        box(x,.087,0,w-.017,1.676,.081,c);
        for(const y of [.107,.946,1.629])box(x,y,.052,w-.034,.058,.061,rim);
        for(const d of [-1,1])box(x+d*(w*.5-.028),.132,.047,.049,1.59,.05,rim);
        if(q){
          for(let j=1;j<=4;j++)box(l+j*w/5,.141,.064,.021,.789,.033,'#376593');
          for(let j=0;j<4;j++)loop(l+(j+.5)*w/4,1.484,.109,.089,rim,.011);
          box(x,1.336,.068,w,.023,.051,rim);
        }
      }
      for(const x of [-r,b,r]){
        const w=o.plate&&x!==b?.278:.115;
        box(x,-.077,.003,w,2.185,w,o.plate?'#ad5339':'#326392',o.plate?'brick':'');
        box(x,2.088,.003,w+.106,.072,w+.115,rim);
      }
      for(const [l,f] of [[-r,b],[b,r]]){
        const rise=o.plate?.347:.163,n=q?14:7,t=o.plate?grid:rim;
        for(let i=0;i<n;i++){
          const top=j=>1.746+Math.sin(j*Math.PI/n)*rise;
          const x=l+(f-l)*i/n,u=l+(f-l)*(i+1)/n;
          rod(x,top(i),.004,u,top(i+1),.004,.033,t);
          if(q&&o.plate){
            rod(x,1.746,.004,u,top(i+1),.004,.012,t);
            rod(x,top(i),.008,u,1.746,.008,.012,t);
          }else if(!o.plate)B.quad(p(x,1.743,.007),p(u,1.743,.007),
            p(u,top(i+1),.007),p(x,top(i),.007),c,'',.887);
        }
      }
      box(b+.826,1.047,.098,.066,.136,.097,iron);
      if(o.plate){
        box(b+.518,1.022,.127,.393,.298,.111,mail);
        box(b+.518,1.317,.136,.405,.043,.157,'#204775');
        plane(b+.518,1.234,.187,.246,.027,'#1c344b');
        plane(b+.518,1.418,.139,.264,.187,'white','gate97',1.112);
      }
      break;
    }
    case 'ArchNet':{
      const n=o.count,w=L/n;
      for(let j=0;j<=n;j++){
        const x=-r+w*j,y=relief(x);
        box(x,y-.067,0,.065,1.556,.07,c);
        post(x,y+1.482,0,.061,.071,c,.013,4);
        if(j===n)break;
        const t=relief(x+w),a=(y+t)/2;
        for(const h of [.142,.983,1.219])
          rod(x,y+h,0,x+w,t+h,0,.026,c);
        if(o.diamond){
          box(x+w/2,a+.126,0,w,.691,.043,c,'fluted');
          const v=(u,h)=>p(x+w/2+u,a+h,.035);
          B.quad(v(-.326,.483),v(0,.728),v(.326,.483),v(0,.238),white,'',.868);
          B.quad(v(-.241,.483),v(0,.651),v(.241,.483),v(0,.315),c,'',.953);
        }
        const count=q?Math.round(w/.127):7;
        for(let i=0;i<count;i++){
          const X=i/count,U=(i+1)/count,h=y+(t-y)*X,u=y+(t-y)*U;
          const top=v=>1.288+.262*Math.sin(Math.PI*v);
          rod(x+w*X,h+top(X),.007,x+w*U,u+top(U),.007,.019,c);
          if(!i)continue;
          rod(x+w*X,h+(o.diamond?.812:.106),.001,x+w*X,h+top(X)+.019,.001,.012,c);
          if(o.fancy&&q){
            post(x+w*X,h+top(X)+.014,.001,.026,.068,c,.002,4);
            if(i%2!==0&&i!==count-1)loop(x+w*X,h+1.098,.004,.094,c,.011,7);
          }
        }
      }
      break;
    }

    case 'Arbour':{
      const leaf='#47753a',vine='#645135',n=Math.ceil(L*(q?3.7:2.1));
      for(const x of [-r,r]){
        post(x,relief(x)-.098,0,.044,2.542,steel);
        box(x,2.417,0,.063,.061,1.646,steel);
        rod(x,1.772,0,x,2.409,.787,.023,steel);
      }
      for(const t of [-.784,-.408,0,.403,.784])
        rod(-r,2.449,t,r,2.449,t,.018,steel);
      for(let i=0;i<n;i++){
        const x=L*((i+.5)/n-.5),a=i*2.39,y=2.515+.203*Math.sin(a),z=.537*Math.cos(a);
        rod(x,2.448,0,x+.324,y-.265,z,.022,vine);
        const [u,h,v]=p(x,y,z);
        const tint=['#8caa4a','#a7ae55','#748953','#b79d3f','#799342'][i%5];
        B.tree(i%5,u,h-.333,v,q?.889:1.215,o.a+a,tint,1.126);
        if(q){
          B.tree((i+1)%5,u,h-.616,v,.745,o.a+a+1.583,tint,1.357);
          if(i%4===2)for(let j=0;j<4;j++)F.disk(x+.048*j,y-.344-.043*j,z,.07,leaf);
        }
      }
      break;
    }
    case 'Lark':{
      const w=L/o.count;
      for(let j=0;j<=o.count;j++){
        const x=-r+w*j,y=relief(x);
        box(x,y-.07,.014,.078,1.465,.074,iron);
        if(j===o.count)break;
        const h=relief(x+w);
        for(const t of [.128,.789,1.251])rod(x,y+t,0,x+w,h+t,0,.021,iron);
        const n=q?11:6;
        for(let i=0;i<n;i++){
          const a=x+i*w/n,b=x+(i+1)*w/n,t=y+(h-y)*i/n,u=y+(h-y)*(i+1)/n;
          rod(a,t+.144,.007,b,u+.797,.007,.008,steel);
          rod(a,t+.796,.011,b,u+.139,.011,.008,steel);
          if(o.plain)rod(a,t+.114,0,a,t+1.274,.003,.01,iron);
        }
        if(!o.plain){
          for(let i=0;i<2;i++){
            const mid=x+(.25+i*.5)*w;
            for(const d of [-1,1]){
              const u=mid+d*w*.104;
              loop(u,y+1.239,.014,.12,iron,.014);
              rod(mid,y+.793,.014,u+d*.116,y+1.193,.014,.014,iron);
            }
            rod(mid,y+.799,.017,mid,y+1.491,.017,.016,iron);
            post(mid,y+1.424,.017,.064,.136,iron,.005,4);
          }
        }else if(q){
          for(let i=0;i<4;i++){
            const a=(i+.5)*w/4,m=y+(h-y)*(i+.5)/4;
            B.tree((j+i)%5,...p(x+a,m+.49+.162*Math.sin(x*6+a),.03),1.164,
              x+o.a+i*1.692,['#778e33','#b8bd64','#9fa947','#a3ac4e'][i],1.29);
          }
        }
      }
      break;
    }
    case 'StoneWing':{
      const d=o.fenceWidth*.5,col='#817c6c';
      box(0,-.139,0,L,2.953,d*2,col);
      for(const f of [-d,d])B.tri(p(-r,2.811,f),p(r,2.811,f),p(-r,3.682,f),col,.841);
      B.quad(p(-r-.107,3.729,-d-.207),p(r+.161,2.814,-d-.207),
        p(r+.161,2.814,d+.244),p(-r-.107,3.729,d+.244),'#6b6a60','fluted',.985);
      if(q)for(let y=.427;y<3.51;y+=.416){
        const w=L*Math.min(1,(3.697-y)/.89);
        plane((w-L)*.5,y,d+.023,w,.038,cream);
      }
      box(.017,.041,d+.062,L-.671,2.153,.125,'#aaa9a1','fluted');
      box(.017,.041,d+.14,.053,2.138,.051,steel);
      break;
    }
    case 'Pebble':{
      const n=Math.max(2,Math.round(L/(q?.245:.633)));
      for(let j=0;j<n;j++){
        const x=((j+.5)/n-.5)*L,b=j*4.456;
        const g=B.frame(...p(x,relief(x)-.043,.021*Math.cos(b)),F.a+.117*Math.cos(b));
        g.box(0,0,0,L/n-.006,.147+.031*Math.sin(b),.145,'#b3a087');
        if(q)g.box(.006,.107+.032*Math.sin(b),.003,L/n-.026,.055,.128,j%3?cream:'#bcae93');
      }
      break;
    }
    case 'Flower':
      if(q)for(let j=0;j<7;j++){
        const a=j*2.399,x=.205*Math.sin(a),z=.186*Math.cos(a);
        const h=.271+.236*Math.cos(a+o.i)**2;
        rod(0,.038,0,x,h,z,.008,'#4e6535');
        const t=['#cf4d59','#dab54b','#99558a','#ded7bc','#ea9144'][o.i%5];
        const g=B.frame(...p(x,h,z),F.a+.516*j);
        g.disk(0,0,0,.061,t,1.013,7);
        g.disk(0,0,.007,.021,cream,1,6);
      }
      break;
    default:return false;
  }
  return true;
}


// Short three-box car and the longer, sand-coloured four-door. The
// window line, rear lights, grille and wheels differ on the two cars.
function drawVineSedan(B,F,o,q){
  const {p,box}=F,{l,w,h,color}=o,L=l/2,W=w/2;
  const sand=o.vineSedan==='sand',rubber='#242427',rim='#b8b8b2',trim='#bebcaf',bulb='#f4edd4';
  const blue='#40505a',red='#a82c23',dark='#292d2e';
  const waist=sand?.906:.867,bonnet=sand?.762:.733;
  const ring=(y,front,rear,hw,cut)=>[
    p(-hw+cut,y,front),p(hw-cut,y,front),p(hw,y,front-cut),p(hw,y,rear+cut),
    p(hw-cut,y,rear),p(-hw+cut,y,rear),p(-hw,y,rear+cut),p(-hw,y,front-cut)];
  const band=(l,u,t,shadow=1)=>{
    for(let i=0;i<8;i++){
      const n=(i+1)%8;
      B.quad(l[i],l[n],u[n],u[i],t,'',shadow*[.85,.78,.7,.76,.83,.73,.77,.815][i]);
    }
  };
  const top=(l,y,t)=>{
    for(let i=0;i<8;i++)B.tri(l[i],l[(i+1)%8],p(0,y,-.395),t,1.093);
  };
  const R0=ring(.178,L-.071,-L+.112,W-.068,.174),R1=ring(.433,L,-L,W,.163);
  const R2=ring(.65,L-.019,-L+.027,W-.016,.177);
  const R3=ring(bonnet,L-.161,-L+.108,W-.083,.171);
  const R4=ring(waist,sand?1.013:.951,-L+.226,W-.113,.122);
  const fr=sand?.978:.903,rr=sand?-1.637:-1.577,roofFr=sand?.251:.138,roofR=sand?-.972:-.907;
  const R5=ring(waist+.004,fr,rr,W-.117,.096);
  const R6=ring(h-.071,roofFr,roofR,W-.234,.074);
  const R7=ring(h-.014,roofFr-.136,roofR+.116,W-.296,.054);
  band(R0,R1,color,.692);band(R1,R2,color,1.048);
  band(R2,R3,color,1.107);band(R3,R4,color,1.225);top(R4,waist,color);
  band(R5,R6,blue,1.11);band(R6,R7,color,1.17);top(R7,h+.022,color);
  const left=B.frame(...p(0,0,0),F.a+Math.PI);
  const lights=(g,d)=>{
    const x=(W-.235)*d;
    if(sand){
      g.box(d*(W-.19),.448,L-.019,.174,.322,.111,red);
      g.box(d*(W-.261),.607,L-.023,.313,.163,.107,red);
      g.box(d*(W-.265),.636,L+.036,.128,.077,.022,bulb);
    }else{
      const a=g.p(d*(W-.067),.727,L-.036),b=g.p(d*(W-.515),.637,L+.008);
      const c=g.p(d*(W-.089),.491,L+.014),e=g.p(d*(W-.42),.521,L+.017);
      B.quad(a,b,e,c,red,'',.987);
      for(let j=0;j<3;j++)
        g.box(x,.537+j*.052,L+.027,.3-.028*j,.021,.022,j===1?'#e1b599':'#cc5140');
    }
    g.box(x,.348,L-.016,.114,.033,.031,red);
  };
  box(0,.378,L+.022,.387,.104,.033,bulb);
  left.box(0,.508,L+.018,.46,.115,.033,'#e1dcd4');
  left.box(0,.678,L+.003,.821,.034,.057,trim);
  box(0,.547,L+.011,.694,.222,.036,dark);
  for(let j=0;j<4;j++)box(0,.562+.061*j,L+.034,.629,.021,.03,trim);
  if(q){
    left.disk(0,.755,L-.039,.049,trim);
    F.disk(0,.681,L+.055,.057,trim);
    box(0,.279,L+.004,.92,.097,.022,rubber);
    if(sand){
      const a=(h-.071-waist)/(roofR-rr),v=rr+.208;
      B.quad(p(-.464,waist+.161*a+.016,v-.066),p(-.182,waist+.161*a+.016,v-.066),
        p(-.182,waist+.351*a+.016,v+.126),p(-.464,waist+.351*a+.016,v+.126),'#dbded4','',1.117);
    }
  }
  for(const d of [-1,1]){
    lights(left,d);
    const side=B.frame(...p(0,0,0),F.a+d*Math.PI/2);
    const bar=(a,b,r,t)=>B.rod(a,b,r,t,5);
    if(sand){
      box(d*.585,.521,L-.015,.366,.138,.093,bulb);
      box(d*.734,.521,L+.017,.069,.119,.052,'#d7a552');
    }else{
      F.disk(d*.536,.616,L+.031,.108,rim);
      F.disk(d*.711,.594,L-.006,.087,rim);
      F.disk(d*.536,.616,L+.038,.089,bulb);
      F.disk(d*.711,.594,L+.001,.071,bulb);
    }
    for(const i of d===1?[2,3]:[7,6])bar(R5[i],R6[i],i===3||i===6?.084:.046,color);
    const line=(y,z,x)=>p(d*x,y,z);
    bar(line(waist,-.405,W-.108),line(h-.071,-.394,W-.23),.054,dark);
    bar(line(waist,fr-.079,W-.109),line(waist,rr+.076,W-.109),.017,trim);
    box((W+.019)*d,.922,.753,.196,.096,.142,color);
    bar(p(d*(W-.141),waist,.735),p(d*W,.937,.767),.034,rubber);
    if(q){
      box(d*(W-.009),.451,-.067,.021,.033,l-.644,trim);
      for(const z of [-1.219,-.217])box(d*(W-.021),.68,z,.077,.04,.173,sand?trim:color);
      for(const z of [-1.532,-.342,.789]){
        const x=d*(W+.005);
        bar(p(x,.441,z),p(x-d*.016,.659,z),.009,'#6a6560');
        bar(p(x-d*.016,.659,z),p(x-d*.108,waist,z+.027),.009,'#6a6560');
      }
    }
    for(const z of [-L+.939,L-.888]){
      const x=d*(W-.107),radius=.319;
      B.rod(p(x-d*.134,radius,z),p(x+d*.136,radius,z),radius,rubber,q?18:9);
      const g=B.frame(...p(x,radius,z),side.a);
      g.disk(0,0,.137,radius,rubber,.892,q?18:9);
      g.disk(0,0,.143,.216,sand?rim:'#8b8e91',.981,q?16:9);
      if(q){
        g.disk(0,0,.147,.175,'#444443');
        const n=sand?5:7;
        for(let i=0;i<n;++i){
          const a=i*2*Math.PI/n;
          const at=(d,t)=>g.p(d*Math.cos(a+t),d*Math.sin(a+t),.15);
          B.quad(at(.05,-.42),at(.176,-.165),at(.176,.165),at(.05,.42),rim,'',.913);
        }
        g.disk(0,0,.156,.071,rim);
        g.disk(0,0,.163,.042,'#717679');
      }
    }
  }
}

function drawVineVan(B,F,o,q){
  drawLaneVan(B,F,o,q);
  const {p,box}=F,W=o.w/2,L=o.l/2;
  const rear=B.frame(...p(0,0,0),F.a+Math.PI);
  const paper='#deded7',grey='#c1bfba',trim='#4c4a48';
  for(const d of [-1,1]){
    const x=.418*d;
    rear.box(x,.641,L+.016,.806,1.62,.038,grey);
    rear.box(x,.674,L+.042,.756,1.544,.029,paper);
    rear.box(x,1.309,L+.067,.664,.799,.034,'#cfcec9');
    rear.box(x,1.345,L+.093,.604,.717,.021,'#deded9');
    rear.box(x,.74,L+.061,.645,.362,.024,'#cbc9c4');
    if(q)for(const y of [.821,1.877])rear.box(d*.807,y,L+.052,.158,.067,.067,trim);
    box(d*W,1.248,.233,.061,.783,1.132,trim);
    box(d*W,1.302,.236,.071,.679,1.026,'#47565e');
    box(d*W,.733,.794,.062,.395,.034,trim);
    box(d*W,1.161,L-1.433,.064,.046,.173,trim);
  }
  rear.box(-.128,1.146,L+.073,.18,.07,.092,trim);
  rear.box(.412,.824,L+.097,.412,.097,.037,'#eae2da');
  rear.box(0,2.273,L-.011,.342,.071,.059,'#902f2d');
}
