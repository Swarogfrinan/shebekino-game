'use strict';

// The orchard side sits several metres closer to the road. Across it,
// the gravel strip, rail, stone wall and the actual houses of the same
// frontage each follow a different line. Coordinates in the meadow frame.
function detailStoneYards(ctx){
  const {lot,cottage,apron,patches,tree,bush,sheet,garden,gate,panel,path}=ctx;
  const {put,point,car,poly,fence}=lot;
  const red='#a85f42',blue='#244c85',aqua='#47888a',iron='#75443a',ash='#827e71';
  const gable={shape:'gabled',ridge:0,closedGable:true};
  const garage={garage:true,noReturns:true};
  cottage(-574,1,'orchardRed',red,'#736d60',3.382,2.526,{brightSeams:true});
  cottage(-575,1,'orchardPorch',red,'#817964',3.184,1.036,{noReturns:true});
  cottage(-576,1,'smallStucco','#dad6bf','#82806f',3.236,2.282,{plastered:true});
  cottage(-577,1,'darkCanopy','#5f5c53','#807767',2.716,.433,{...garage,flatRoof:true});
  cottage(-578,1,'blueCoursing','#ae6950',ash,3.456,2.399,{brightSeams:true});
  cottage(-579,1,'backRoom','#ab6f54','#7e7c69',2.944,1.27,{noReturns:true});
  cottage(-580,1,'porcelainTrim','#d7ccb7','#aea99b',3.276,2.49,
    {...gable,gableColor:'#467083',returns:'#bc776d'});
  cottage(-581,1,'cobaltWicket',blue,'#34436a',2.617,.13,{...garage,flatRoof:true});
  cottage(-582,1,'blankBoards',red,'#806a68',3.599,2.922,
    {...gable,gableColor:'#a89992',noReturns:true});
  cottage(-583,1,'skyPickets','#a6c0b9','#6e6c63',3.29,2.35,{plastered:true});
  cottage(-584,1,'barn','#716258',ash,2.352,1.21,{...garage,shape:'gabled',ridge:3});
  // Narrow low wing, house with the glazed loggia, shaded gateway.
  cottage(-585,3,'seaLean','#d1c5a4','#616464',2.752,.16,{...garage,flatRoof:true});
  cottage(-586,3,'tripleVent','#d4c6a7','#899295',3.634,4.039,
    {...gable,gableColor:'#c6ab7b',noReturns:true});
  cottage(-587,3,'awningDoor','#aaa991','#555b58',2.772,.511,{...garage,flatRoof:true});
  cottage(-588,3,'dishBrick','#a74e2f','#40594c',6.525,3.288,
    {...gable,gableColor:'#a45237',floors:2,returns:'#ad5435'});
  cottage(-589,3,'archWorkshop','#d0ccb7','#425649',5.987,1.876,
    {...gable,gableColor:'#cfcebf',floors:2,garage:true});
  cottage(-590,3,'unfinishedGable','#bbbeb0','#7e7e73',4.052,4.123,
    {...gable,gableColor:'#b9bdb3',noReturns:true});
  cottage(-591,3,'barnDoor','#b8b8ac',ash,2.591,.188,{...garage,flatRoof:true});
  cottage(-592,3,'sheetFlank','#a2a094','#828175',2.691,.399,{...garage,flatRoof:true});
  cottage(-593,3,'lintelRed','#c6c3a9','#747269',3.943,3.878,
    {...gable,gableColor:'#c1bfa9'});
  cottage(-594,3,'barn','#998576',ash,2.275,1.409,{...garage,shape:'gabled',ridge:3});
  cottage(-595,3,'threeBays',red,'#617164',3.424,2.671);
  cottage(-596,3,'barnDoor','#9f764d','#7a7068',2.585,.377,{...garage,flatRoof:true});

  // The paint changes twice along this picket fence. The green gate is
  // next to a bench, and the blue box stands separately in the grass.
  const rut=(x,z,u,v)=>westWheelTracks(lot,patches,x,z,u,v);
  gate(1046.862,-3.484,1052.071,-3.537,'#50923d',{inset:true,rim:'#3f7237'});
  garden(1052.071,-3.537,1052.278,1.919,'#486e43');
  garden(1052.278,1.919,1061.41,1.52,'#415e46');
  garden(1061.41,1.52,1061.163,-5.353,'#45634c');
  garden(1052.071,-3.537,1051.988,-6.013,'#54614f');
  put('titWestSlatBench',1045.884,2.713,.017,{step:1.946,paint:'#a5643c',back:false,fenceWidth:.47});
  put('titWestLetterPost',1053.844,6.712,.006,{step:.34,fenceWidth:.156,paint:'#385677'});
  put('titWestRuralBox',1068.167,5.336,-.494,{step:.638,fenceWidth:.382,paint:'#767a70'});
  poly('pavers',[1046.918,-3.39],[1051.865,-3.432],[1052.011,.983],[1047.153,1.032]);
  rut(1049.737,.791,1049.046,8.981);
  gate(1064.171,-5.423,1067.86,-5.576,'#528f88',{rim:'#4d837c'});
  sheet(1061.352,-5.267,1064.183,-5.443,'#487d73');
  garden(1068.157,-5.189,1068.41,4.609,'#776952');
  garden(1068.41,4.609,1075.907,4.317,'#736d54');
  garden(1075.907,4.317,1075.479,-5.562,'#af903d');
  gate(1076.256,-4.917,1081.368,-5.103,'#415a42',{rim:'#304150',inset:true});
  sheet(1081.368,-5.103,1082.714,-2.123,'#385745');
  rut(1078.803,-4.975,1079.552,11.144);
  poly('gravel',[1076.107,10.919],[1078.562,8.49],[1081.279,9.266],[1084.395,11.588]);
  poly('puddle',[1077.184,10.961],[1078.346,10.654],[1081.564,10.602],[1081.981,11.206]);
  // One uninterrupted stretch of lawn between these two drives.
  panel('Scallops',1091.052,-2.683,1096.959,-3.041,'#315689',{inset:true});
  sheet(1096.959,-3.041,1100.689,-2.12,'#254f85');
  rut(1093.555,-2.711,1092.993,11.736);
  const c='#30497b';
  for(const [x,z,u,v,count] of [[1100.706,-1.837,1100.53,2.279,2],
    [1100.53,2.279,1108.849,2.931,4],[1108.849,2.931,1109.129,-1.365,2]])
    panel('NavyRail',x,z,u,v,c,{count});
  gate(1109.176,-1.56,1114.951,-1.22,'#1c3980',{inset:true,rim:'#47607d'});
  apron(1111.855,-1.102,1110.668,13.61,4.026);
  poly('puddle',[1107.03,12.598],[1108.841,10.819],[1110.047,11.921],[1110.114,13.367],
    [1109.47,13.402],[1107.729,13.326]);
  put('titWestLetterPost',1101.31,9.13,-.227,{step:.363,fenceWidth:.196,paint:'#907343'});
  car(1111.998,2.077,Math.PI-.086,'#d7d4cb','spare',{l:4.349,spareCover:true});
  sheet(1119.729,-.843,1120.847,1.274,'#8b958d');
  gate(1120.847,1.274,1125.983,1.398,'#66aabb',{rim:'#507e8c'});
  sheet(1125.983,1.398,1126.011,1.149,'#7c847d');
  apron(1123.289,1.396,1123.779,14.995,4.982);
  car(1123.227,4.744,Math.PI+.297,'#878999','hatch',
    {smallHatch:true,l:4.021,w:1.658,h:1.405});
  put('titWestPlankPile',1129.272,3.944,-.144,{step:3.383,fenceWidth:1.488});
  put('titWestIronBin',1129.96,9.005,-.191,{step:2.584,fenceWidth:2.096});
  path(1119.172,6.798,1113.826,7.035,.316);

  const poles=[[1073.439,6.163,4],[1105.11,6.452,0],[1140.137,10.087,2],[1175.825,13.371,0]];
  for(const [j,[x,z,num]] of poles.slice(0,-1).entries()){
    const next=poles[j+1]&&point(...poles[j+1]);
    if(num)put('borPole',x,z,-.107,{index:110+j,next,num});
    else put('titWestLine',x,z,-.127,{step:.225,fenceWidth:.197,next,tag:true});
  }
  for(const [x,z,h] of [
    [1052.968,4.492,4.37],[1056.984,4.035,4.181],[1058.476,5.785,3.619],[1060.635,4.996,4.391],
    [1062.331,4.369,3.77],[1065.853,4.724,4.192],[1069.055,3.951,4.449],
    [1083.146,4.199,3.649],[1086.493,5.579,3.939],[1087.82,.515,3.497],
    [1099.247,3.769,3.992],[1104.006,3.914,9.813],[1117.781,6.933,5.225],
    [1134.027,3.164,4.257],[1128.854,-10.475,5.217]])tree(x,z,h);
  for(const [x,z,h] of [
    [1061.563,-4.214,2.492],[1062.519,-4.239,2.148],[1063.801,-4.383,1.955],
    [1067.298,3.284,2.694],[1068.118,2.407,2.536],[1070.042,2.563,2.047],
    [1073.104,3.278,1.244],[1075.044,3.122,1.393],[1082.736,-.922,2.797],
    [1087.581,2.537,2.22],[1098.242,5.837,2.81],[1099.569,4.288,2.097],
    [1101.507,7.927,1.528],[1102.757,6.727,2.459],[1103.192,7.409,2.239],
    [1116.921,3.869,2.144],[1119.026,1.069,2.693],[1121.367,1.486,1.849],
    [1132.468,2.621,2.227],[1134.613,1.965,2.794]])bush(x,z,h);
  detailStoneFront(ctx);
}

// From the road the white panels look like the driveway wall. Only the
// side is white. The front is irregular stonework and wrought iron.
function detailStoneFront({lot,patches,apron,tree,bush,panel,gate,sheet,path}){
  const {put,car,point,poly}=lot;
  const steel='#55534c',lime='#427069',chalk='#c7c9c1',slate='#6d685a',iron='#573d37';
  const rut=(x,z,u,v)=>westWheelTracks(lot,patches,x,z,u,v);
  // Distinct pale tracks lead to the two doorways and outline the lawn.
  rut(1055.872,36.033,1058.037,15.48);
  poly('pavers',[1057.892,39.889],[1053.753,39.47],[1053.651,35.506],
    [1056.736,33.807],[1057.949,35.643]);
  panel('Lawn',1058.253,39.807,1060.714,20.816,chalk,{count:11});
  panel('Lawn',1070.152,21.955,1060.714,20.816,chalk,{count:6});
  panel('Lawn',1070.152,21.955,1067.551,40.933,chalk,{count:11});
  gate(1074.749,40.419,1067.612,40.861,'#31857d',{rim:'#2c726c'});
  sheet(1075.01,40.672,1074.749,40.419,steel);
  rut(1071.465,39.971,1073.439,16.56);
  put('titWestLine',1064.737,37.915,Math.PI-.096,
    {step:.214,fenceWidth:.186,next:point(1103.447,34.937)});
  put('titWestWallRoof',1070.163,40.523,Math.PI-.03,{step:6.617,paint:'#395759'});
  put('titWestSolid',1066.985,39.773,-.039,{step:.085,fenceWidth:.08});
  put('titWestSolid',1073.335,39.526,-.039,{step:.085,fenceWidth:.08});
  // Corner pier, white side panels, and shallow waves of rubble masonry.
  const side=(l,b,r,f,n)=>panel('WhiteCaps',l,b,r,f,chalk,{count:n,fenceWidth:.18});
  side(1076.921,40.898,1076.424,21.294,10);
  sheet(1076.921,40.898,1075.01,40.672,'#79796f');
  side(1094.238,22.64,1092.697,41.648,10);
  panel('Rubble',1089.617,22.29,1076.424,21.294,slate,{count:6,fenceWidth:.347});
  panel('Forged',1094.238,22.64,1089.617,22.29,iron,{fenceWidth:.122});
  panel('Rubble',1095.836,22.761,1094.238,22.64,slate,{count:1,fenceWidth:.367});
  poly('pavers',[1088.606,17.796],[1094.954,18.384],[1095.347,20.185],
    [1094.334,22.67],[1089.696,22.286],[1088.841,20.148]);
  // The door is offset from the drive. The vine runs along a steel arch
  // over the space in front of the garage.
  apron(1093.993,42.189,1091.815,22.648,3.713,'pavers');
  path(1090.187,22.524,1081.336,39.007,1.173);
  poly('pavers',[1080.284,41.561],[1080.883,38.867],[1085.132,39.223],[1084.806,41.979]);
  put('titWestVine',1091.926,33.66,Math.PI-.106,{step:4.276});
  for(let i=0;i<4;i++)for(const d of [-1,1]){
    const v=26.819+i*4.527,u=1091.259+.107*(v-26.819)+d*2.091;
    put('titWestSolid',u,v,-.107,{step:.082,fenceWidth:.082});
    if(d===-1&&i<3)bush(u-.269,v,1.395+i*.263);
  }
  put('titWestPassage',1089.231,45.641,-.098,{step:3.72});
  put('titWestSolid',1084.792,41.224,-.094,{step:3.268,fenceWidth:1.394});
  poly('gravel',[1071.378,16.553],[1090.687,17.986],[1091.731,21.509],
    [1085.087,21.302],[1079.307,20.849],[1074.804,19.534]);
  car(1086.529,19.015,Math.PI/2-.081,'#a33539','van',
    {l:5.483,w:1.976,h:2.432,plumbingVan:true});
  // The next two wings stand open at the road, facing each other.
  panel('OpenMesh',1095.836,22.761,1094.561,21.19,iron,{plate:false});
  panel('OpenMesh',1101.648,21.645,1099.989,23.068,iron,{plate:true});
  panel('Netting',1117.051,24.849,1099.989,23.068,'#695644',{count:7});
  panel('Netting',1117.051,24.849,1114.268,46.725,'#695644',{count:9});
  put('titWestScrap',1095.37,30.224,-.06,{step:2.526,fenceWidth:3.477});
  rut(1102.716,45.106,1098.103,22.755);
  rut(1098.103,22.755,1097.248,18.37);
  put('titWestLine',1103.447,34.937,Math.PI-.127,
    {step:.21,fenceWidth:.207,next:point(1138.804,33.106)});
  put('titWestLine',1138.804,33.106,Math.PI-.123,
    {step:.206,fenceWidth:.18,next:point(1157.844,39.494)});
  rut(1123.203,51.683,1119.573,26.021);
  rut(1119.573,26.021,1119.071,19.859);
  panel('Netting',1135.812,26.963,1121.701,25.279,'#684c3c',{count:6});
  for(const [x,z,h] of [
    [1075.757,22.854,2.088],[1084.882,39.106,3.687],[1088.128,38.502,2.759],
    [1098.318,37.693,4.163],[1101.172,28.246,3.855],[1104.744,23.979,4.013],[1107.718,26.929,3.772],
    [1112.077,26.103,4.503],[1110.618,33.104,4.611],[1117.077,33.863,5.138],
    [1128.726,44.866,5.177],[1127.801,35.81,5.182],[1133.439,30.79,4.605]])tree(x,z,h);
  for(const [x,z,h] of [[1082.961,34.324,2.49],[1081.978,32.098,1.551],[1080.232,32.539,1.799],
    [1093.692,21.602,.803],[1102.419,22.307,1.535],[1104.029,22.349,1.574],[1105.446,22.798,1.818],
    [1106.921,23.013,2.421],[1107.798,21.759,2.824],[1108.886,23.177,2.444],[1110.576,22.579,2.694],
    [1112.141,23.198,2.077],[1113.88,23.76,1.911],[1115.06,22.848,1.438],
    [1115.72,24.013,1.321],[1122.354,24.642,2.744],[1124.471,23.324,1.976],[1127.739,24.787,2.404],
    [1126.636,26.664,1.945],[1129.655,28.848,2.312],[1131.955,25.106,2.53],
    [1134.837,25.373,1.699],[1138.799,26.705,1.252]])bush(x,z,h);
}


// Short brick courses continue over the doors and turn at the lintels.
// All measurements here are local to the individual front wall.
function drawStoneYardFace(B,F,L,H,q,m,{window,rod,chimney,door,hipVent}){
  const {p,box,plane,post}=F,r=L/2;
  const red='#a25138',stone='#d7cfba',white='#ebe9dc',ink='#33312c',glass='#354a51';
  const blue='#245591',metal='#758381',aqua='#429898',steel='#3c4243';
  const trim=(x,y,w,h,t=white,n=2,brow=true)=>{
    window(x,y,w,h,t,false,5);
    if(brow)box(x,y+h+.134,.084,w+.343,.112,.156,t);
    box(x,y-.162,.11,w+.316,.075,.195,t);
    if(!q)return;
    for(const d of [-1,1]){
      box(x+d*(w*.5+.057),y-.043,.104,.081,h+.082,.074,t);
      box(x+d*(w*.5+.043),y-.239,.103,.106,.133,.123,t);
    }
    for(let i=1;i<n;i++)box(x+(i/n-.5)*w,y+.023,.104,.06,h-.046,.051,t);
  };
  const course=(y,h,c=red,w=L)=>plane(0,y,.031,w,h,c,'brick');
  const brickGable=(color,stripes=false)=>{
    // Taper the courses as the slope closes. Short bands avoid stretching
    // an entire rectangular brick texture up to a single roof vertex.
    if(!q)return;
    for(let k=0;k<m.pitch-.11;k+=.37){
      const w=(r-.053)*(1-(k+.09)/m.pitch);
      if(w<.127)continue;
      plane(0,H+k+.042,.027,2*w,.368,color,'brick');
    }
    if(stripes)for(const y of [.775,1.96,2.994]){
      const w=L*(1-(y+.18)/m.pitch);
      if(w>.2)course(H+y,.133,red,w);
    }
  };
  const triangle=(x,y,w,h,c)=>{
    B.tri(p(x-w*.5,y,.074),p(x+w*.5,y,.074),p(x,y+h,.074),c,F.s);
    if(q)for(const d of [-1,1])rod(x,y+h,.097,x+d*w*.5,y,.097,.025,'#afaa95');
  };
  switch(m.tit){
    case 'orchardRed':
      for(const x of [-2.814,-.197,2.747]){
        trim(x,.934,1.036,1.463,white,2,false);
        box(x,2.009,.095,1.069,.06,.076,white);
      }
      chimney(1.48,-4.59,2.915,'#87412c');
      break;
    case 'orchardPorch':
      trim(-.004,1.114,1.143,1.214,white,2,false);
      box(.08,.516,.117,L-.163,.113,.144,'#ba8267');
      break;
    case 'smallStucco':
      for(const x of [-2.749,-.567])trim(x,1.015,1.115,1.356,'#d7d4be',2,false);
      trim(2.506,1.295,1.269,.936,'#c7c6b6',2,false);
      box(2.506,1.723,.118,1.254,.059,.046,'#c6c5b0');
      box(-1.122,2.645,.135,4.994,.071,.213,'#69685a');
      chimney(.844,-4.1,2.658,'#854b32');
      break;
    case 'darkCanopy':
      plane(.03,.125,.049,L-.232,2.541,'#393c34');
      break;
    case 'blueCoursing':
      for(const y of [.744,1.35,2.832])course(y,.102,'#c1c4ae');
      for(const d of [-1,1]){
        plane(d*(r-.206),.46,.043,.388,H-.542,stone,'brick');
        trim(d*2.52,1.132,1.144,1.264,blue,2,false);
        box(d*2.52,1.008,.141,1.413,.098,.202,white);
      }
      trim(.216,1.153,1.069,1.237,blue,2,false);
      break;
    case 'porcelainTrim':
      for(const y of [.69,2.561,2.932])course(y,.098);
      for(const x of [-2.63,-.047,2.508]){
        trim(x,1.047,1.11,1.314,'#3673a2',2,false);
        box(x,.906,.153,1.44,.102,.136,'#2c78a7');
      }
      for(const d of [-1,1])plane(d*(r-.185),.475,.041,.332,H-.565,blue,'brick');
      if(q)for(let x=-r+.447;x<r-.33;x+=.151)box(x,H+.074,.035,.017,(r-Math.abs(x))*.56,.027,'#355775');
      break;
    case 'cobaltWicket':
      door(-.142,.092,L-.997,2.138,blue,'#344e87');
      B.tri(p(-r,H,.143),p(r,H,.143),p(-r,H+.57,.143),blue,F.s);
      for(const i of [-1,0,1])box(i*1.381-.123,.115,.129,.072,2.166,.094,'#72a5ac');
      rod(-r-.107,H+.581,.19,r+.133,H+.079,.19,.075,steel);
      break;
    case 'blankBoards':
      for(const x of [-3.022,-1.294,1.811])window(x,1.034,1.159,1.433,'#dfded6');
      if(q)for(let y=.12;y<m.pitch-.068;y+=.31)box(0,H+y,.041,L*(1-y/m.pitch),.023,.022,'#695f55');
      box(0,H+.051,.076,.056,m.pitch,.052,'#706455');
      break;
    case 'skyPickets':
      for(const x of [-2.596,-.49,2.381])trim(x,1.216,1.104,1.381,'#477774',2,false);
      box(-r+.971,.418,.15,1.655,2.23,.107,'#7f847e','sidings');
      box(-r+.955,2.647,.198,1.797,.101,.239,'#5c655d');
      break;
    case 'seaLean':
      door(-.17,.029,L-1.128,2.162,aqua,aqua);
      for(const y of [2.335,.306])course(y,.103);
      B.tri(p(-r,H,.05),p(r,H,.05),p(-r,H+.967,.05),m.color,F.s);
      B.quad(p(-r-.15,H+1.031,.247),p(r+.13,H+.11,.247),
        p(r+.13,H+.11,-m.depth),p(-r-.15,H+1.031,-m.depth),m.roof,'',.995);
      rod(-r-.183,H+1.032,.267,r+.118,H+.111,.267,.076,steel);
      break;
    case 'tripleVent':{
      brickGable('#cfb588',true);
      course(.494,.177);course(H-.329,.143);
      const x=-1.477;
      trim(x,1.168,1.392,1.516,white,2,false);
      box(x,2.855,.124,1.858,.098,.183,red);
      box(x,.981,.157,1.658,.098,.191,red);
      for(const u of [-2.66,-.28,4.287])for(let i=0;i<5;i++){
        const w=i%2?.325:.176;
        plane(u,.974+.418*i,.051,w,.139,red,'brick');
      }
      plane(-r+.833,1.863,.066,1.449,1.319,steel);
      plane(-r+.848,1.997,.07,1.246,1.102,ink);
      const left=.299,width=3.831;
      box(left+width/2,.661,.121,width,.717,.209,'#879595','sidings');
      plane(left+width/2,1.384,.147,width,1.597,white);
      let edge=left+.049;
      for(const [j,w] of [1.046,.725,.736,1.051].entries()){
        plane(edge+w/2,1.434,.152,w,1.485,j===1?'#445961':glass,'window3');
        box(edge-.036,1.365,.174,.064,1.639,.056,white);
        edge+=w+.06;
      }
      box(left+width/2,3.027,.158,width+.153,.098,.198,white);
      if(q)for(let i=0;i<7;i++)box(left+width/2,.705+i*.098,.227,width,.022,.03,metal);
      for(const d of [-1,1])triangle(3.604*d,H+.204,1.04,.815,ink);
      triangle(0,H+2.908,1.159,.544,ink);
      plane(0,H+.883,.071,1.772,1.213,'#615043');
      for(const d of [-1,0,1])plane(.548*d,H+.939,.085,.494,1.088,'#333f44');
      box(-3.13,1.985,.044,.796,.603,.083,'#e1e3d6');
      plane(-3.13,2.013,.09,.766,.567,'white','moch81',1.06);
      post(2.743,H+1.421,-6.283,.127,2.559,'#847e70',.127,9);
      break;
    }
    case 'awningDoor':
      plane(0,.194,.04,L-.169,2.449,'#395347');
      box(0,2.664,.065,L+.354,.107,.317,'#514c39');
      break;
    case 'dishBrick':{
      const pale='#ded9c8';
      brickGable(m.color);
      for(const d of [-1,1]){
        plane(d*(r-.251),.451,.043,.492,H-.454,pale,'brick');
        if(q)for(let i=.72;i<H-.7;i+=.476)
          box(d*(r-.249),i,.08,.51,.068,.07,'#8e4a36');
        trim(d*2.459,4.079,2.11,1.516,pale,3);
      }
      course(H-.19,.271,pale);
      trim(0,H+.387,1.526,1.596,white,2);
      trim(2.439,1.103,2.071,1.552,pale,3);
      // Projecting porch with a smaller, crosswise gable.
      const x=-1.863,t=1.722;
      box(x,.1,.79,3.222,2.581,1.712,m.color,'brick');
      B.tri(p(x-1.632,2.673,t-.064),p(x+1.632,2.673,t-.064),p(x,3.676,t-.064),m.color,F.s);
      for(const d of [-1,1]){
        B.quad(p(x+d*1.825,2.638,t+.203),p(x,3.791,t+.203),p(x,3.791,-.042),p(x+d*1.825,2.638,-.042),m.roof,'',d>0?.822:1.021);
        rod(x+d*1.825,2.638,t+.21,x,3.793,t+.21,.082,pale);
      }
      box(x-.705,.118,t-.043,1.117,2.238,.142,'#463934');
      plane(x+.618,1.015,t-.055,1.102,1.27,'white','window5');
      for(const [x,y,z,rad] of [[4.483,5.069,.628,.532],[4.651,4.198,.476,.248]]){
        rod(x-.064,y-.469,.093,x,y-.102,z,.052,metal);
        const frame=B.frame(...p(x,y,z),F.a+.376);
        frame.disk(0,0,.033,rad,'#c5c6bb',.868,13);
        if(q)B.rod(frame.p(.013,-rad*.895),frame.p(.06,-.142,.318),.024,'#5f6054');
      }
      chimney(-1.706,-4.897,m.pitch+.209,'#98472d');
      break;
    }
    case 'archWorkshop':{
      brickGable('#d5d0ba');
      course(H-.398,.314);course(3.094,.171);
      for(const d of [-1,1]){
        plane(d*(r-.411),.203,.048,.694,H-.572,red,'brick');
        for(let i=1;i<10;i++)box(d*(r-.411),i*.558,.055,.73,.079,.065,stone);
      }
      door(0,.122,L-1.773,2.696,'#63534a','#716564');
      const y=x=>4.063+1.061*Math.sqrt(Math.max(0,1-x*x/3.96));
      for(let j=0;j<20;j++){
        const a=-1.988+j*.1988,b=a+.1988;
        B.quad(p(a,3.407,.071),p(b,3.407,.071),p(b,y(b),.071),p(a,y(a),.071),glass,'',.841+j%4*.067);
        rod(a,y(a),.116,b,y(b),.116,.061,white);
      }
      for(let i=-3;i<=3;i++)box(i*.661,3.382,.123,.078,y(i*.661)-3.348,.095,white);
      box(0,3.331,.113,4.118,.117,.208,white);
      B.quad(p(-r,2.892,3.422),p(r,2.892,3.422),p(r,3.324,.102),p(-r,3.324,.102),'#8e928a','',.989);
      box(0,2.781,3.363,L,.123,.151,'#626458');
      break;
    }
    case 'unfinishedGable':
      brickGable('#babdab');
      for(const x of [-4.11,-.383,3.847]){
        trim(x,1.35,2.352,1.805,white,3,false);
        box(x,2.791,.133,2.321,.055,.045,white);
        box(x,1.224,.134,2.544,.073,.156,red);
      }
      for(const d of [-1,1]){
        plane(2.162*d,H+.377,.077,1.564,1.697,'#3b3731');
        plane(2.162*d,H+.388,.089,.092,1.713,'#b3b0a3');
      }
      box(0,H+2.248,.092,5.336,.14,.203,metal);
      triangle(0,H+2.538,2.482,1.216,ink);
      for(const d of [-1,1])rod(0,H+m.pitch+.127,.143,d*(r+.18),H+.07,.143,.111,metal);
      B.quad(p(-r-.112,H+.191,.162),p(0,H+m.pitch+.18,.162),
        p(0,H+m.pitch+.18,-1.753),p(-r-.112,H+.191,-1.753),'#aeada3','',1.064);
      break;
    case 'sheetFlank':
      plane(.057,.381,.048,L-.207,1.987,'#867d6a','fluted');break;
    case 'lintelRed':
      brickGable('#bdb9ac');
      for(const x of [-4.265,-1.532,1.524,4.251])trim(x,1.16,1.359,1.533);
      for(const d of [-1,1])window(d*.63,H+.79,1.149,1.388,'#c9cfbd',false,2);
      triangle(0,H+2.814,2.485,.881,ink);
      course(H+2.613,.152,red,4.06);
      if(q)for(let j=-1;j<2;j++)box(j*.14,H+2.878,.093,.042,.492,.048,'#966847');
      break;
    default:return false;
  }
  return true;
}


// Short spans preserve the ground profile under every pier. In the gap,
// each door leaf has its own collider running along its actual angle.
function drawStoneYardProp(B,F,o,q,rod,relief,k,world){
  const {p,box,post,plane}=F,{paint:c,step:L}=o,r=L/2;
  const grey='#939287',pale='#dcdece',ink='#33312f',wine='#673d2e';
  const loop=(x,y,w,h,t,color)=>{
    const n=q>1?12:7;
    for(let i=0;i<n;i++){
      const a=i*2*Math.PI/n,b=(i+1)*2*Math.PI/n;
      rod(x+w*Math.sin(a),y+h*Math.cos(a),t,x+w*Math.sin(b),y+h*Math.cos(b),t,.015,color);
    }
  };
  switch(k){
    case 'LetterPost':
      post(0,-.17,0,.048,1.377,'#564d3d');
      box(0,.827,0,L,.412,.153,c);
      box(0,1.217,.026,L+.045,.045,.243,c);
      plane(0,1.127,.079,.257,.027,ink);
      box(0,.844,.081,L-.044,.193,.018,c);
      if(q)F.disk(.093,.966,.095,.023,'#b3a78a');
      break;
    case 'RuralBox':
      post(0,-.163,0,.058,1.112,'#65583e');
      box(0,.606,0,L,.431,.359,c);
      plane(0,.692,.181,L-.066,.268,ink);
      box(-.023,.739,.206,L-.204,.163,.099,'#65594a');
      B.quad(p(-r-.052,1.082,-.169),p(r+.052,1.082,-.169),
        p(r+.052,.806,.327),p(-r-.052,.806,.327),grey,'',1.05);
      break;
    case 'Lawn':
    case 'NavyRail':{
      const low=k==='Lawn',h=low?.359:.872;
      const n=o.count,w=L/n;
      for(let j=0;j<=n;j++){
        const a=-r+j*w,y=relief(a);
        post(a,y-.126,0,low?.023:.048,h+.201,c);
        if(j===n)continue;
        const b=a+w,v=relief(b),m=(v+y)/2;
        for(const z of [low?.078:.197,h])
          rod(a,y+z,0,b,v+z,0,low?.018:.034,c);
        if(!q)continue;
        if(!low){
          for(let i=0;i<11;i++)box(a+(i+.5)*w/11,m+.063,0,.085,.897,.046,c);
          const x=a+w/2;
          for(const d of [-1,1])for(const e of [-1,1])
            rod(x,m+.492+.358*d,.041,x+.564*e,m+.492,.041,.023,pale);
          box(x,m+.494,.049,.815,.044,.027,pale);
        }else{
          for(let i=0;i<3;i++){
            const mid=a+(i+.5)*w/3,bot=y+(v-y)*(i+.5)/3;
            for(const d of [-1,1]){
              rod(mid,bot+.367,0,mid+d*w/7,bot+.208,0,.014,c);
              rod(mid,bot+.081,0,mid+d*w/7,bot+.208,0,.014,c);
            }
          }
        }
      }
      break;
    }
    case 'WhiteCaps':{
      const w=L/o.count;
      for(let i=0;i<=o.count;i++){
        const x=-r+i*w,h=relief(x);
        box(x,h-.087,0,.145,2.025,.174,c);
        box(x,h+1.904,0,.183,.091,.206,pale);
        if(i===o.count)break;
        const y=relief(x+w/2);
        box(x+w/2,y-.081,0,w-.076,1.627,.101,c);
        box(x+w/2,y+1.841,0,w,.079,.113,c);
        const n=q?11:6;
        for(let j=0;j<n;j++)box(x+(j+.5)*w/n,y+1.514,0,.064,.331,.077,pale);
        if(q){
          for(const h of [.48,1.017,1.472])box(x+w/2,y+h,0,w-.116,.031,.13,pale);
          for(const h of [.128,.656,1.143])plane(x+w/2,y+h,.057,w-.218,.29,'#c1c6bd');
        }
      }
      break;
    }
    case 'Rubble':{
      const n=o.count,w=L/n;
      for(let j=0;j<=n;j++){
        const a=-r+j*w,h=relief(a);
        const tex=j%2?'fieldstoneB':'fieldstoneA';
        box(a,h-.172,0,.394,2.105,.368,'#c5b6a2');
        for(let i=0;i<5;i++){
          for(const d of [-1,1])plane(a,h-.109+i*.414,d*.186,.394,.416,'#d1c9bf',i%2?'fieldstoneB':tex);
        }
        box(a,h+1.916,0,.422,.097,.393,'#8e806b');
        const A=p(a-.218,h+2.013,-.202),C=p(a+.218,h+2.013,.202),M=p(a,h+2.164);
        const V=[A,p(a-.218,h+2.013,.202),C,p(a+.218,h+2.013,-.202)];
        for(let i=0;i<4;i++)B.tri(V[i],V[(i+1)%4],M,c,[.9,1.012,.756,.824][i]);
        if(j===n)break;
        const b=a+w,Y=relief(b),y=(Y+h)/2,base=Math.min(h,Y)-.143;
        box((a+b)/2,base,0,w-.12,y+1.604-base,.24,'#ccc4ae',tex);
        if(q){
          for(let i=0;i<10;i++){
            const t=(i+.5)/10,f=h+(Y-h)*t,top=f+1.782-.127*Math.sin(Math.PI*t);
            box(a+t*w,y+1.602,0,w*.102,Math.max(.024,top-y-1.602),.232,i%2?c:'#8e806d');
            box(a+t*w,top,0,w*.103,.07,.27,'#87796a');
          }
          for(let j=0;j<5;j++)loop(a+(j+.5)*w/5,y+1.835,w*.093,.099,0,'#453932');
          rod(a,h+1.918,0,b,Y+1.918,0,.019,'#49362d');
        }
      }
      break;
    }
    case 'Forged':{
      const start=-r+.161,split=r-1.214,end=r-.153;
      const y=relief(split);
      box(split,y-.19,0,.347,2.138,.334,'#cfc7bc','fieldstoneA');
      box(split,y+1.912,0,.392,.113,.366,'#8b7b6a');
      for(const [a,b,n] of [[start,split-.172,9],[split+.176,end,2]]){
        const x=(a+b)/2,h=relief(x),w=b-a;
        box(x,h+.231,0,w,1.281,.066,c,'fluted');
        for(const f of [.049,.246,1.48,1.813])box(x,h+f,0,w,.042,.118,ink);
        for(let j=0;j<=n;j++){
          const k=a+j*w/n;
          box(k,h+.051,.041,.047,1.811,.046,'#433734');
          if(!q||j===n)continue;
          const s=k+.5*w/n;
          for(const d of [-1,1]){
            rod(s,h+.634,.077,s+.155*d,h+.956,.077,.016,ink);
            rod(s,h+1.303,.077,s+.155*d,h+.956,.077,.016,ink);
            loop(s+.068*d,h+1.622,.067,.117,.013,ink);
          }
          if(q>1)loop(s,h+.156,.132,.093,.027,ink);
        }
      }
      box((start+split)/2,y+.193,.088,.05,1.612,.031,ink);
      box(split+.29,y+.987,.096,.173,.031,.048,'#282526');
      F.disk(split+.589,y+1.332,.079,.098,'#b37668',1.1,10);
      F.disk(split+.589,y+1.332,.084,.061,pale,.82,10);
      break;
    }
    case 'Netting':
    case 'OpenMesh':{
      const open=k==='OpenMesh',n=open?1:o.count,w=L/n,h=open?1.925:1.602;
      for(let i=0;i<=n;i++){
        const x=-r+i*w,y=relief(x);
        post(x,y-.162,0,.041,h+.259,c);
        if(i===n)break;
        const z=relief(x+w);
        for(const t of [.115,h*.53,h])rod(x,y+t,0,x+w,z+t,0,.024,c);
        if(q||open){
          const a=h-.115;
          for(let j=-10;j<=10;j++){
            const l=Math.max(0,j/10),u=Math.min(1,1+j/10);
            const m=l-j/10,t=u-j/10;
            if(u<=l)continue;
            for(const d of [-1,1])rod(x+w*l,y+(z-y)*l+.115+(d>0?m:1-m)*a,0,
              x+w*u,y+(z-y)*u+.115+(d>0?t:1-t)*a,0,.007,'#796f60');
          }
        }
      }
      if(o.plate){
        box(.064,1.067,0,.383,.409,.041,'#814426');
        for(const h of [1.209,1.289,1.383])box(.065,h,.034,.234,.031,.037,'#baa486');
      }
      break;
    }
    case 'Scallops':{
      let a=-r;
      for(const b of [-r+1.104,.562,r]){
        const w=b-a,y=relief((a+b)/2),x=(a+b)/2;
        box(x,y+.045,0,w-.029,1.704,.076,c,'fluted');
        box(a,y-.128,.011,.094,2.206,.116,'#254667');
        for(let i=0;i<12;i++){
          const h=.235*Math.sin(Math.PI*(i+.5)/12);
          box(a+(i+.5)*w/12,y+1.725,0,w/12+.002,h+.024,.081,c);
        }
        if(q)for(const d of [-1,1])loop(x+w*.109*d,y+1.517,.134,.108,.059,'#29506e');
        a=b;
      }
      box(r,relief(r)-.132,0,.081,2.203,.107,'#214567');
      break;
    }
    case 'Vine':{
      const dx=Math.cos(o.a),dz=Math.sin(o.a),root=(x,t)=>{
        const [u,,v]=p(x,0,t);
        return world.surface(u,v)-world.ground(o.x,o.z);
      };
      const green='#475448',iron='#575850';
      for(let j=0;j<4;j++){
        const t=-6.827+j*4.557;
        rod(-r,2.617,t,r,2.617,t,.056,iron);
        for(const d of [-1,1]){
          const x=d*(r-.04),h=root(x,t);
          rod(x,h-.139,t,x,2.615,t,.05,green);
          rod(x,2.601,t,0,3.187,t,.057,green);
          for(let i=0;i<3;i++){
            const a=x*i/3,b=x*(i+1)/3,y=2.618+(1-i/3)*.569;
            rod(a,y,t,b,2.622,t,.032,iron);
            rod(a,y,t,a,2.604,t,.029,iron);
          }
        }
      }
      for(const x of [-r,-r/2,0,r/2,r]){
        const y=2.631+.554*(1-Math.abs(x)/r);
        rod(x,y,-6.862,x,y,6.874,.037,c||green);
      }
      const n=q?53:21;
      for(let j=0;j<n;j++){
        const f=j/n,a=j*2.399,x=f<.38?-r+f*10:-1.46-.49*Math.sin(a),z=f<.38?6.683+.23*Math.cos(a):6.45-(f-.38)*19.694;
        const h=2.531+.411*(1-Math.abs(x)/r)+Math.cos(a)*.222,colour=j%3?'#d5c359':'#a9b749';
        const [u,y,v]=p(x,h,z);
        B.tree(j%5,u,y-.329,v,q?.823:1.021,a+o.a,colour,1.091);
        if(q&&j%4===0){
          rod(x,h-.056,z,x-.118,h-.773,z,.019,'#584831');
          B.tree(j%5,u-.118*dx,y-.847,v+.118*dz,.69,a+1.582,colour,.735);
        }
      }
      break;
    }
    case 'Passage':
      box(0,3.236,0,L,.258,1.987,'#60483a');
      box(0,3.467,0,L,.54,1.859,'#913d36','sidings');
      box(0,3.989,0,L,1.217,1.823,'#415058');
      box(0,5.173,0,L,.194,2.073,'#6f776d');
      for(const d of [-1,1])for(let i=-2;i<=2;i++)
        box(i*L/5,3.967,d*.918,.072,1.228,.072,pale);
      break;
    case 'WallRoof':
      for(const d of [-1,1])post(d*(r-.142),-.094,.872,.044,2.415,grey);
      B.quad(p(-r,2.673,-1.167),p(r,2.673,-1.167),p(r,2.31,.97),p(-r,2.31,.97),c,'',1.012);
      box(0,2.244,.961,L+.097,.085,.081,'#818474');
      for(const x of [-r+.081,r-.081]){
        rod(x,1.878,.671,x,2.687,-1.16,.033,grey);
        rod(x,2.311,.883,x,2.687,-1.149,.043,grey);
      }
      break;
    case 'Scrap':
      // Spare frames leaning against the panels of the unfinished lot.
      for(let i=0;i<4;i++){
        const x=-1.173+i*.104,z=-1.242+i*.631;
        box(x,.018,z,.104,1.128,.723,i%2?grey:'#6e5942');
        rod(x+.731,.028,z,x+.091,1.265,z,.048,'#938069');
      }
      box(.099,.014,.407,.739,1.091,.661,pale);
      box(.099,.512,.737,.51,.385,.031,'#52483b');
      for(let j=0;j<8;j++){
        const x=.56+.333*Math.cos(j*2.1);
        box(x,.028+(j%3)*.119,-1.222+j*.286,.574,.154,.223,j%2?'#615046':'#bcb8a9');
      }
      break;
    case 'PlankPile':
      for(let i=0;i<(q?43:13);i++){
        const t=Math.sqrt((i+.5)/(q?43:13)),a=i*2.4,x=t*Math.sin(a)*r*.911,z=t*Math.cos(a)*.621;
        const A=B.frame(...p(x,.414*(1-t*t)-.086,z),o.a+a);
        A.box(0,0,0,.371,.215,.254,['#884433','#bcb7a1','#796a54','#b56b40'][i%4]);
      }
      for(let i=0;i<3;i++)rod(-.996,.286,.395-.234*i,.775,.188,-.454,.082,'#865633');
      break;
    case 'IronBin':
      for(const d of [-1,1]){
        box(0,-.076,d*.972,L,1.727,.058,'#70422d','fluted');
        box(d*(r-.038),-.076,0,.071,1.702,1.977,'#73462c');
        for(const y of [.034,.684,1.306,1.623]){
          box(0,y,.992*d,L,.053,.054,'#513424');
          box(d*r,y,0,.051,.056,2.088,'#543326');
        }
        for(const x of [-r+.035,-.4,.4,r-.035])box(x,-.069,d*1.003,.054,1.762,.043,wine);
      }
      box(0,.026,0,L,.048,1.995,'#49362d');
      break;
    default:return false;
  }
  return true;
}


// Paint small, original materials in the shared street atlas. Two
// different, chamfered sets of fieldstones alternate along the wall.
function paintStoneYards(g,{rect,text,circle,paint,reserve,vertical}){
  function rubble(tile){
    const tones=['#9c9688','#908879','#ad9478','#876c56','#8b8b7b','#8e7c6d','#9c7d62',
      '#a69a8b','#ae9a83','#8d7863','#8d8677','#b2a89a','#896b56'];
    const noise=(j,k)=>.5+.5*Math.sin(80.143*j+47.271*k+tile*109.46);
    paint(tile?'fieldstoneB':'fieldstoneA',96,64,()=>{
      rect(0,0,96,64,'#c7bdad');
      const points=[];
      for(let j=-1;j<7;j++)for(let i=-1;i<8;i++){
        const x=i*14+7*(j&1)+8*(noise(i*3+.4,j)-.5);
        const y=j*12+6*(noise(j+15,i)-.5);
        points.push([x,y]);
      }
      for(const [j,[x,y]] of points.entries()){
        let cell=[[-12,-11],[-12,77],[108,77],[108,-11]];
        for(const [u,v] of points){
          const dx=u-x,dy=v-y,d2=dx*dx+dy*dy;
          if(d2<.01||d2>900||!cell.length)continue;
          const clip=[];
          const side=([a,b])=>(a-x)*dx+(b-y)*dy-.5*d2;
          for(let i=0;i<cell.length;i++){
            const A=cell[i],C=cell[(i+1)%cell.length],a=side(A),b=side(C);
            if(a<=0)clip.push(A);
            if((a<0)!==(b<0))clip.push([A[0]+(C[0]-A[0])*a/(a-b),A[1]+(C[1]-A[1])*a/(a-b)]);
          }
          cell=clip;
        }
        if(cell.length<3)continue;
        function shape(scale,tone,offset){
          g.beginPath();
          const c=cell.map(([u,v])=>[x+(u-x)*scale,y+(v-y)*scale+offset]);
          for(let k=0;k<c.length;k++){
            const [a,b]=c[k],[u,v]=c[(k+1)%c.length];
            g.lineTo(.79*a+.21*u,.79*b+.21*v);
            g.lineTo(.21*a+.79*u,.21*b+.79*v);
          }
          g.closePath();g.fillStyle=tone;g.fill();
        }
        shape(.967,'#68594b',.442);
        shape(.868,'#c7b9a2',-.174);
        shape(.803,tones[(7*j+tile*3)%tones.length],.313);
        circle(x-1.42,y-1.996,.464,'rgba(244,239,214,.29)');
      }
    },...reserve(96,64));
  }
  rubble(0);rubble(1);
  paint('moch81',80,64,()=>{
    rect(0,0,80,64,'#bbd2d7');
    text('ул. МОЧАЛИНА',40,13,9,'#28518a',68);
    text('81',40,39,35,'#193d7d',58);
  },...reserve(80,64));
  // These are lettered panels of an already parked vehicle. None of the
  // telephone numbers, number plates or advertising photographs are used.
  paint('plumbTitle',208,40,()=>{
    rect(0,0,208,40,'#9b3536');
    text('м-н “САНТЕХНИКА”',104,21,23,'#f3efe0',201);
  },...reserve(208,40));
  // Two individual products on the rear panels.
  for(const tap of [false,true])paint(tap?'redTap':'redRadiator',64,64,()=>{
    vertical(0,0,64,64,'#647786','#81949d');
    if(tap){
      rect(18,9,15,51,'#444a4a');
      rect(19,9,11,49,'#c7c8bb');
      rect(20,10,5,47,'#e1e2d7');
      rect(22,9,31,9,'#b3b2ac');
      rect(44,14,9,9,'#9b9d98');
      rect(18,28,21,6,'#e6dfce');
    }else{
      rect(7,11,47,45,'#4a4952');
      for(let j=0;j<7;j++){
        rect(8+j*6,12,5,42,'#bcc6c7');
        rect(9+j*6,13,2,41,'#d3d5ca');
      }
      rect(48,18,8,7,'#c7c9bd');
      rect(42,5,5,7,'#adada6');
    }
  },...reserve(64,64));
  paint('plumbGlass',160,64,()=>{
    vertical(0,0,160,64,'#242f37','#16191b');
    for(let i=0;i<6;i++)rect(26*i,3,24,16,'#3a4242');
    text('ГРУЗОПЕРЕВОЗКИ',82,32,14,'#f5da5b',145);
    text('до 2 тонн',113,50,12,'#e1c856',72);
  },...reserve(160,64));
  paint('plumbDuo',112,64,()=>{
    rect(0,0,112,64,'#9b3536');
    text('ООО “Дуэт”',56,10,15,'#efe8d9',93);
    vertical(4,18,108,43,'#65bed5','#347b9c');
    for(let j=0;j<3;j++){
      const x=23+j*32;
      rect(x-12,21,23,36,j===1?'#eada68':'#87c6db');
      circle(x,41,9,'#42748c');
      circle(x,40,7,'#ebebd7');
      if(j===0)rect(x-9,24,18,10,'#dedfcb');
      else{
        rect(x-2,28,5,11,'#969fa0');
        rect(x-7,29,12,4,'#e9ebdd');
        rect(x-7,28,4,8,'#b4b1a3');
      }
    }
  },...reserve(112,64));
}

// Short bonnet and tapered windscreen. The roof rises above the cab,
// then stays level all the way to the two vertical rear doors.
function drawPlumbingVan(B,F,o,q){
  const {p,box,plane}=F,W=o.w/2,L=o.l/2,c=o.color;
  const glass='#344449',shadow='#3b3232',trim='#38373a',red='#8f3233',edge='#72282b';
  box(0,.334,-.057,1.749,.276,o.l-.362,'#332f2c');

  const corners=[[-1,-1],[-1,1],[1,1],[1,-1]];
  const ring=(y,a,b,w,k)=>corners.flatMap(([dx,dz])=>{
    const v=dz>0?b:a;
    const A=p(dx*w,y,v-dz*k),C=p(dx*(w-k),y,v);
    return dx===dz?[C,A]:[A,C];
  });
  const shell=(A,C,shade)=>{
    for(let i=0;i<8;i++){
      const j=(i+1)%8;
      B.quad(A[i],A[j],C[j],C[i],shade,'',.754+.035*(i%4));
    }
  };
  const top=ring(o.h-.012,-L+.123,1.053,.844,.104);
  const sill=ring(.398,-L+.083,L-.081,W-.066,.133);
  const waist=ring(.493,-L+.009,L-.046,W,.145);
  const hood=ring(.941,-L+.009,L-.11,W,.127);
  const glassLine=ring(1.111,-L+.009,2.199,W,.081);
  const belt=ring(2.088,-L+.021,1.43,W-.014,.089);
  const shoulder=ring(2.289,-L+.045,1.259,.941,.111);
  shell(sill,waist,edge);shell(waist,hood,c);shell(hood,glassLine,c);
  shell(glassLine,belt,c);
  shell(belt,shoulder,c);shell(shoulder,top,c);
  for(let i=0;i<8;i++)B.tri(top[i],top[(i+1)%8],p(0,o.h,-.761),c,.974);
  if(q)for(const d of [-1,1]){
    box(d*.679,o.h-.014,-.87,.045,.034,3.396,red);
    box(d*(W-.027),2.073,-.751,.068,.047,3.746,red);
  }
  roadTyres(B,F,o,q,[-L+1.013,L-.868],.361,.115);
  // Upper cab, recessed gasket and bonnet.
  const wind=(w,l,h,f,b,tone)=>B.quad(p(-w,l,f),p(w,l,f),p(w-.016,h,b),p(-w+.016,h,b),tone,'',.952);
  wind(.895,1.108,2.067,2.225,1.466,trim);
  wind(.858,1.15,2.023,2.201,1.514,'#49616b');
  wind(.841,1.172,1.314,2.188,2.075,glass);
  wind(.799,1.886,2.011,1.632,1.535,'#4e6770');
  for(const d of [-1,1]){
    const side=B.frame(...p(d*W,0,0),F.a+d*Math.PI/2);
    B.rod(p(d*.924,1.098,2.175),p(d*.912,2.088,1.393),.055,c,6);
    B.rod(p(d*.951,.939,L-.181),p(d*.953,1.11,2.179),.03,red,6);
    B.quad(p(d*(W+.008),1.134,2.039),p(d*(W+.008),1.141,1.023),p(d*W,1.916,1.023),p(d*W,1.907,1.424),glass,'',.821);
    const sideX=v=>-v*d;
    side.box(sideX(-.786),.604,.01,L*2-1.912,.151,.056,trim);
    side.box(sideX(.991),.516,.02,.031,1.494,.052,edge);
    side.box(sideX(1.111),.975,.047,.118,.098,.055,trim);
    side.box(sideX(-.489),1.994,.009,3.974,.282,.066,c);
    side.plane(sideX(-.917),2.014,.046,2.872,.237,'white','plumbTitle',1.045);
    side.plane(sideX(-.062),1.081,.018,1.762,.921,'white','plumbGlass',1.004);
    side.plane(sideX(-1.809),1.015,.026,1.548,.951,'white','plumbDuo',1.043);
    side.box(sideX(1.964),1.101,.102,.116,.097,.241,trim);
    side.box(sideX(1.943),1.099,.244,.157,.363,.149,trim);
    side.box(sideX(1.937),1.151,.322,.111,.251,.021,'#47555a');
    for(const z of [-L+1.013,L-.868]){
      const flank=B.frame(...p(d*W,.359,z),F.a+d*Math.PI/2);
      for(let j=0;j<9;j++){
        const a=j*Math.PI/9,b=(j+1)*Math.PI/9;
        B.rod(flank.p(.393*Math.cos(a),.393*Math.sin(a),.016),
          flank.p(.393*Math.cos(b),.393*Math.sin(b),.016),.028,edge,4);
      }
    }
    if(q){
      side.box(sideX(-1.002),.879,.011,.021,1.095,.035,edge);
      side.box(sideX(1.969),.939,.023,.09,.062,.047,'#bf743a');
      B.rod(p(d*.428-.32,1.121,2.239),p(d*.391+.305,1.198,2.18),.019,trim,5);
    }
  }
  box(0,.534,L-.092,1.812,.409,.068,red);
  box(0,.339,L-.058,o.w-.191,.237,.125,trim);
  for(const d of [-1,1]){
    B.quad(p(.892*d,.338,L+.003),p(d*W,.341,L-.217),
      p(d*W,.581,L-.217),p(.892*d,.576,L+.003),trim,'',.895);
    B.quad(p(.891*d,.645,L-.041),p(d*.981,.656,L-.259),
      p(d*.978,.887,L-.271),p(.891*d,.893,L-.049),'#d0a462','',.94);
  }
  plane(0,.614,L-.026,.922,.296,'#2c3032');
  for(let j=0;j<4;j++)box(0,.647+j*.074,L-.018,.874,.021,.033,'#717574');
  F.disk(0,.761,L+.008,.075,'#983638',1,10);
  box(0,.394,L+.024,.501,.115,.019,'#a9a897');
  for(const d of [-1,1]){
    box(.681*d,.653,L-.041,.388,.246,.046,'#d7d9ca');
    box(.856*d,.665,L-.026,.048,.224,.036,'#c7af84');
  }
  const rear=B.frame(...p(0,0,-L),F.a+Math.PI);
  rear.box(0,.296,.014,o.w,.182,.123,trim);
  for(const d of [-1,1]){
    rear.box(d*.445,.524,.014,.85,1.693,.079,red);
    rear.plane(d*.445,1.091,.056,.704,.814,shadow);
    rear.plane(d*.445,1.124,.061,.639,.756,'white',d<0?'redRadiator':'redTap',.883);
    rear.plane(d*.445,1.969,.061,.403,.141,'white','plumbTitle',.869);
    rear.box(d*.445,.813,.066,.542,.061,.026,'#d4c8b3');
    rear.box(d*.924,.594,.019,.1,.636,.066,'#ac312c');
    rear.box(d*.924,.897,.052,.1,.117,.037,'#d3c9b0');
    rear.box(d*.161,.967,.079,.185,.049,.043,'#352f2e');
    if(q)for(const y of [.673,1.713])rear.box(d*.879,y,.066,.094,.079,.069,'#8f8580');
  }
  rear.box(-.421,.622,.074,.498,.121,.023,'#b5aea2');
}
