'use strict';

// The single gravel lane is a through connection. The upper end is
// bounded by gardens, not a row of driveways across the carriageway.
function detailNezhuryLink(ctx){
  const {lot,cottage,apron,patches,tree,bush,sheet,garden,gate,panel,path}=ctx;
  const {put,car,point,poly}=lot;
  const brick='#ae5438',tin='#86837f',white='#d4cfc5',slate='#6d6c68';
  const blue='#375884',teal='#396b61',green='#276243',sky='#438db2',pine='#36735d';
  const gable={shape:'gabled',ridge:0,closedGable:true};
  const lean={garage:true,noReturns:true},shed={...lean,flatRoof:true};
  cottage(-650,3,'redCourses',white,'#8e989c',3.872,3.78,
    {...gable,noReturns:true,gableColor:'#d3cfc3',brightSeams:true});
  cottage(-651,3,'limeDoors','#c7c3b9','#7f898d',3.252,.451,shed);
  cottage(-652,3,'turquoisePorch','#c4c6b8','#778b89',3.083,.419,shed);
  cottage(-653,3,'barn',tin,slate,2.489,.661,lean);
  cottage(-654,3,'barn',white,slate,2.7,1.321,lean);
  cottage(-655,3,'tinAwning','#bdb8a8','#8e8d86',2.465,.22,shed);
  cottage(-656,1,'darkMasonry','#925033','#696257',3.091,2.117,{});
  cottage(-657,1,'blueSashes','#9b644f','#716d68',3.282,2.184,{});
  cottage(-658,1,'barn','#b2a581',tin,2.652,.812,lean);
  cottage(-659,1,'barn','#ad9b85',slate,2.324,1.213,lean);
  cottage(-660,1,'threeTriples',brick,'#706c66',3.872,4.271,
    {...gable,gableColor:'#a85238'});
  cottage(-661,1,'barn',tin,slate,2.46,.651,lean);
  cottage(-662,1,'pottery',white,'#904538',3.247,2.843,{brightSeams:true});
  cottage(-663,1,'barn','#9b8c75',slate,2.626,1.15,lean);
  cottage(-664,3,'barn','#aa886f',slate,2.613,1.443,lean);
  cottage(-665,3,'emeraldCrown',brick,'#347452',4.044,4.432,
    {...gable,gableColor:'#ab523c',noReturns:true,brightSeams:true});
  cottage(-666,3,'portholes','#cdbfa5','#628173',3.415,.568,shed);
  cottage(-667,3,'winterRoom',brick,'#3f7a58',3.544,.721,shed);
  cottage(-668,3,'ashDoor','#bb8e81','#386a4c',3.04,.421,shed);
  cottage(-669,1,'blueLintel','#bcc0b3',tin,2.979,1.68,
    {...gable,...lean,gableColor:'#b9b9ae'});
  cottage(-670,3,'twinDishes','#c5c6b7','#6b6861',3.458,3.521,
    {...gable,gableColor:'#bfbdaf'});
  cottage(-671,3,'vinePorch',white,'#844738',2.825,.974,lean);
  for(const [i,t] of [[-672,tin],[-673,'#93745b'],[-676,white],[-677,'#7f7970']])
    cottage(i,1,'barn',t,slate,2.521,1.402,lean);
  for(const [id,front,t,c,r] of [
    [-674,1,'blueSashes','#b8b2a1','#79776b'],[-675,1,'darkMasonry','#a76a48',slate],
    [-678,3,'blueSashes','#c5b59f','#615f57'],[-679,3,'pottery','#ac6243','#797973'],
    [-680,1,'pottery','#c3b9a7','#7f6761'],[-681,3,'darkMasonry','#a56344',tin]
  ])cottage(id,front,t,c,r,3.242,2.545);

  const rut=(x,z,u,v)=>westWheelTracks(lot,patches,x,z,u,v);
  const tile=(row,...corners)=>patches.push(['pavers',corners.flatMap(t=>point(...t)),{row}]);
  panel('Stone',1287.664,52.147,1283.396,51.401,'#aaa79a');
  sheet(1287.664,52.147,1287.636,53.819,'#959791');
  panel('Hoops',1292.151,54.526,1287.636,53.819,sky);
  panel('BandWall',1291.925,60.351,1292.151,54.526,white,{fenceWidth:.239});
  apron(1289.912,54.125,1290.514,48.92,3.291);
  apron(1293.794,60.765,1295.451,49.356,3.404);
  panel('Needle',1307.096,55.264,1297.6,53.759,green);
  sheet(1297.6,53.759,1295.59,60.374,green);
  // Raised beds are low enough to see the corrugated screening and the
  // roof of the grape trellis through the conifers.
  poly('flowers',[1296.883,52.347],[1306.822,53.831],[1307.096,55.264],[1297.6,53.759]);
  panel('FlowerBorder',1306.822,53.831,1296.883,52.347,'#6b5140');
  panel('FlowerBorder',1296.883,52.347,1297.6,53.759,'#745440');
  for(let i=0;i<24;i++){
    const u=1297.656+i*.385,v=52.729+i*.058+.181*(i%3)-(i===10?.24:0);
    put('titWestFlower',u,v,.4*i,{step:.452,i:(i*17)%5});
    if(i===3||i===15||i===20)put('fir',u,v+.31,0,{height:1.425+.027*i});
    else if(i%3===0)bush(u,v+.422,.542+.023*i);
  }
  panel('MailGreen',1312.312,55.982,1307.096,55.264,green);
  sheet(1312.312,55.982,1312.514,57.545,'#888886');
  tile(1,[1306.822,53.831],[1307.48,50.066],[1312.611,50.582],[1312.47,57.606],
    [1312.468,63.577],[1307.632,63.043]);
  car(1310.287,60.422,-.13,'#898d90','wagon',
    {l:4.331,w:1.757,h:1.57,smallHatch:true,longRoof:true,linkRow:true});
  put('titWestLine',1301.512,53.731,Math.PI-.082,{step:.216,fenceWidth:.187,
    next:point(1333.142,54.62)});
  for(const [x,z,h] of [[1286.883,52.761,.966],[1287.421,52.617,1.25],
    [1297.614,51.641,.784],[1305.652,52.526,1.534],[1306.23,52.074,1.186]])bush(x,z,h);
  tile(2,[1312.581,50.661],[1317.051,51.109],[1316.458,58.336],[1312.434,57.951]);
  tile(3,[1317.051,51.109],[1332.736,52.681],[1331.655,61.029],[1316.458,58.336]);
  panel('Heart',1326.37,54.759,1316.85,53.845,brick,{fenceWidth:.363});
  panel('VineTable',1331.883,56.894,1326.36,56.244,green,{fenceWidth:0});
  for(const [u,v] of [[1326.36,56.244],[1331.883,56.894]]){
    put('titWestSolid',u,v,-.124,{step:.088,fenceWidth:.09});
  }
  panel('BrickCheek',1331.889,60.87,1331.883,56.894,'#947c73');
  panel('BrickCheek',1326.36,56.244,1326.358,54.747,'#ab573b');
  for(let i=0;i<3;i++){
    const u=1318.445+i*3.167,v=55.064+.34*i;
    put('titWestGrate',u,v,-.091,{step:.901});
    bush(u,v,1.064+.309*i);
  }
  bush(1327.344,57.883,1.192);
  bush(1331.453,57.912,1.622);
  tree(1330.286,53.675,3.71);
  for(const [u,v,h] of [[1332.692,55.651,1.868],[1332.631,56.723,1.603],
    [1332.591,57.896,1.866],[1332.391,59.393,2.144],[1332.193,60.473,1.736]])bush(u,v,h);
  put('titWestLine',1333.142,54.62,Math.PI-.133,{step:.203,fenceWidth:.187,
    next:point(1379.41,57.713)});
  detailBluePickets(ctx,rut);
  detailNezhuryTrack(ctx);
}


function detailBluePickets({lot,gate,garden,panel,sheet,tree,bush,path,apron},rut){
  const {put,car,point,poly}=lot;
  put('borPole',1296.772,38.338,-.151,{index:118,num:7,next:point(1325.3,41.3)});
  put('borPole',1325.3,41.3,-.094,{index:119,num:8,next:point(1357.17,44.795)});
  const rust='#773f32',sky='#3b74a1';
  rut(1295.116,41.92,1296.744,24.105);
  poly('puddle',[1294.679,38.14],[1295.237,38.281],[1295.982,40.172],
    [1295.744,41.114],[1293.311,40.939],[1293.173,39.899]);
  panel('Pickets',1297.942,23.211,1297.416,27.544,rust);
  panel('Pickets',1297.416,27.544,1303.508,29.313,rust,{low:true});
  gate(1303.508,29.313,1305.026,29.729,'#923d32',{rim:'#693627'});
  path(1304.255,29.543,1303.012,37.064,.911);
  for(let i=0;i<8;i++){
    const u=1304.196-.153*i,v=29.972+.861*i;
    poly('pavers',[u-.433,v-.297],[u+.456,v-.135],[u+.383,v+.46],[u-.522,v+.279]);
  }
  panel('Pickets',1305.026,29.729,1314.138,32.28,sky);
  panel('Pickets',1314.138,32.28,1314.87,29.182,sky);
  panel('Pickets',1314.87,29.182,1316.741,29.332,sky);
  apron(1318.644,29.411,1317.926,36.625,3.55);
  rut(1316.506,44.628,1318.614,29.493);
  rut(1313.898,44.423,1315.936,30.493);
  poly('puddle',[1315.846,38.682],[1316.428,38.193],[1316.831,39.53],
    [1317.194,42.805],[1316.571,43.152],[1315.761,42.05]);
  put('titWestPostbox',1310.616,36.39,-.259,{step:.591,fenceWidth:.315,paint:sky});
  car(1315.728,33.113,Math.PI-.118,'#acb1b2','hatch',
    {l:4.209,w:1.695,h:1.402,smallHatch:true,linkRow:true});
  for(const [x,z] of [[1312.394,34.116],[1312.251,35.599],[1312.023,36.943],
    [1311.757,38.978],[1311.438,40.196],[1311.147,41.741],[1320.49,32.674],
    [1320.259,34.806],[1320.086,36.514],[1319.957,38.279],[1319.71,40.48],
    [1319.434,42.728]])put('titWestStake',x,z,.71*x,{step:.074,fenceWidth:.076});
  for(const [u,v,h] of [[1299.452,30.143,4.234],[1302.529,32.809,4.113],
    [1300.421,38.025,5.018],[1306.672,34.109,5.333],[1309.903,32.767,3.592],
    [1311.826,37.628,4.357],[1321.359,36.225,4.178],[1331.052,36.309,4.648],
    [1342.72,37.98,5.346],[1344.04,40.744,4.722]])tree(u,v,h);
  for(const [u,v,h] of [[1299.263,29.041,1.252],[1298.832,29.692,1.428],[1300.651,30.304,1.097],
    [1300.344,37.028,1.074],[1306.797,33.095,1.33],[1308.079,33.036,1.854],
    [1312.992,32.996,1.256],[1312.612,33.392,1.115],[1342.213,37.422,1.127],
    [1341.091,37.163,1.566],[1344.241,37.193,1.889]]){
    bush(u,v,h);
    if(u<1313)put('titWestBerry',u,v,1.23*u,{height:h});
  }

  panel('LowTin',1320.449,29.933,1320.964,33.786,'#8e928d');
  panel('LowTin',1320.964,33.786,1332.603,35.194,'#989d96');
  sheet(1332.603,35.194,1334.553,35.529,'#8b918c');
  gate(1334.553,35.529,1339.482,36.147,'#388d94',
    {rim:'#246d73',inset:true,mail:'#2b3637'});
  panel('ArchNet',1339.482,36.147,1346.093,36.836,'#667575',{count:3,fancy:true});
  rut(1335.426,46.224,1337.026,35.883);
  put('titWestPostbox',1332.957,39.336,-.139,{step:.463,fenceWidth:.246,paint:'#3c64a0',slant:true});
  put('titWestGrate',1325.899,37.171,-.102,{step:1.397,cover:true});
  path(1338.676,36.007,1337.986,41.331,.448);
}

function detailNezhuryTrack({lot,patches,tree,bush,apron,sheet,gate,garden,panel}){
  const {put,point,poly}=lot;
  const grey='#909798',slate='#6d7472';
  // The straight edge of the gravel lane flares at the asphalt on
  // both ends. Ditches, gates and poles stay clear of both approaches.
  poly('gravel',[1330.941,51.231],[1340.461,52.261],[1337.742,55.127],
    [1335.751,65.374],[1331.85,64.496],[1333.046,55.381]);
  poly('gravel',[1317.426,153.636],[1319.402,150.828],[1321.351,140.736],
    [1325.036,141.206],[1323.936,151.482],[1326.517,154.872]);
  const track=(z,d=0)=>[1336.22-(z-49.06)*.14022+d,z];
  panel('Galvanised',1346.368,55.458,1339.053,54.763,grey);
  panel('TinPlate',1349.846,55.788,1346.368,55.458,'#9b9f9e');
  apron(1348.13,55.622,1348.451,53.242,3.244);
  panel('Galvanised',1339.053,54.763,1338.196,60.741,grey);
  put('titWestFork',1340.172,54.11,-.29,{step:.248,fenceWidth:.261});
  // No Street View down the inside of this block. Only the known
  // building outlines and an open, unmarked right of way are fixed.
  for(const [a,b,d] of [[60.741,79.18,3.66],[83.038,105.551,3.83],
    [105.551,125.395,3.83],[129.641,146.362,4.127],[70.486,85.471,-3.501],
    [85.471,101.813,-3.501],[101.813,114.273,-3.501],[118.481,135.083,-3.676]]){
    garden(...track(a,d),...track(b,d),d>0?'#81614a':'#847565');
  }
  for(const [z,d] of [[81.109,3.71],[127.489,3.927],[116.387,-3.613]]){
    const l=track(z-1.824,d),u=track(z+1.846,d);
    gate(...l,...u,slate,{rim:'#524b46'});
    apron(...track(z,d),...track(z,d*.29),3.369);
  }
  for(const [z,d,h] of [[69,4.86,5.214],[74.73,6.821,6.743],[77.451,-8.948,5.517],
    [82.645,-8.441,5.144],[94,-4.32,6.253],[91.6,5.59,6.257],
    [106.753,7.357,5.518],[115.028,6.537,4.461],[130.748,-6.431,5.81],
    [135.856,8.429,4.626],[148.138,-11.52,5.118]])tree(...track(z,d),h);
  for(let j=0;j<20;j++){
    const z=71.623+j*3.397,d=j%3?-2.918:3.025;
    if(Math.abs(z-81)<3||Math.abs(z-127)<3||Math.abs(z-116)<3)continue;
    bush(...track(z,d),.845+.52*Math.sin(1.909*j));
  }
  const lines=[[1298.662,146.491],[1319.141,148.844],[1325.495,149.788],
    [1348.711,153.397],[1353.581,154.039]];
  garden(...lines[0],...lines[1],'#756557');
  garden(...lines[2],...lines[3],'#828071');
  gate(...lines[3],...lines[4],grey,{rim:slate});
  for(const [l,b,r,f] of [[1302.414,159.391,1317.468,161.296],[1322.426,161.856,1336.668,164.14],
    [1341.419,164.822,1353.885,166.471]])garden(l,b,r,f,'#847365');
  for(const [x,z,u,v] of [[1317.468,161.296,1322.426,161.856],[1336.668,164.14,1341.419,164.822]])
    gate(x,z,u,v,'#5b756d',{rim:'#495a50'});
}


// Custom fronts along the last bend before the junction. The three
// little circular lights of the garage are in its east return wall.
function drawNezhuryLinkFront(B,F,L,H,q,m,{window,rod,chimney,door,hipVent}){
  const {p,box,post,plane}=F,r=L/2;
  const white='#e1ddcf',sill='#c7c7bd',iron='#363832',ink='#272827',glass='#354651';
  const blue='#375b8b',red='#a34e32',wood='#785038',dark='#4c332a',grey='#89877b';
  const triple=(x,y,w,h,t=white,n=3)=>{
    window(x,y,w,h,t,false,5);
    for(let i=1;i<n;i++)box(x+(i/n-.5)*w,y,.092,.057,h,.056,t);
    if(q)box(x,y-.125,.106,w+.283,.048,.231,sill);
  };
  const trim=(c,v=.136)=>{
    for(const d of [-1,1]){
      rod(0,H+m.pitch+.063,v,d*(r+.345),H-.226,v,.087,c);
      if(q)rod(0,H+m.pitch-.052,v+.023,d*(r+.315),H-.346,v+.023,.037,c);
    }
  };
  const brickRows=(x,y,w,count,c,depth=.089)=>{
    for(let i=0;i<count;i++){
      const t=y+i*.091;
      box(x,t,depth,w,.085,.064,c);
      if(!q)continue;
      for(let j=x-w*.5+(i%2?.13:.26);j<x+w*.5-.026;j+=.26)
        plane(j,t,depth+.033,.009,.085,'#bf9e86');
    }
  };
  const pendant=(x,y,z)=>{
    post(x,y-.333,z,.019,.356,iron);
    post(x,y-.441,z,.19,.139,iron,.043,7);
    post(x,y-.633,z,.093,.198,'#deb778',.128,7);
    post(x,y-.669,z,.104,.052,iron);
  };
  switch(m.tit){
    case 'redCourses':{
      const orange='#ab5137';
      for(const d of [-1,1]){
        triple(d*2.347,1.173,1.767,1.695);
        box(d*(r-.223),.317,.064,.423,H-.302,.126,orange,'brick');
        if(q)for(let y=.4;y<H-.265;y+=.536)box(d*(r-.307),y,.08,.596,.239,.123,orange,'brick');
      }
      box(0,.271,.046,L,.133,.123,'#8f7666');
      brickRows(0,H-.209,L,1,orange);
      brickRows(0,H-.656,L,1,orange);
      for(let j=-11;j<=11;j++)box(j*.427,H-.561,.092,.211,.339,.085,orange,'brick');
      brickRows(0,H+.071,L-.732,1,orange);
      for(const d of [-1,1])box(d*1.572,H+.209,.076,.183,.17,.106,orange);
      triple(0,H+.652,1.142,1.443,white,2);
      brickRows(0,H+2.252,1.693,2,orange);
      B.tri(p(0,H+m.pitch-.015,.035),p(-1.144,H+2.874,.035),
        p(1.144,H+2.874,.035),orange,.972);
      if(q)for(let j=0;j<7;j++)plane(0,H+2.924+.102*j,.039,2.088-j*.277,.009,'#bea98e');
      trim('#818c90');
      chimney(-2.506,-5.985,2.741,'#b3b0a5');
      break;
    }
    case 'limeDoors':
      door(-.012,.084,2.747,2.159,'#687963','#6d9052');
      brickRows(0,2.36,L,3,red,.106);
      for(const d of [-1,1])box(d*1.566,.346,.074,.206,2.032,.124,red,'brick');
      box(0,H-.104,.078,L+.214,.147,.45,grey);
      break;
    case 'turquoisePorch':
      plane(.185,.146,.039,1.645,2.263,'#303936');
      plane(.025,.219,.061,1.482,2.067,'#45655d','fluted');
      box(.041,2.757,1.149,L+.112,.098,2.387,'#477f83');
      for(const d of [-1,1]){
        post(d*1.495,.179,2.244,.053,2.614,iron);
        rod(d*1.495,2.278,2.244,d*1.495,2.727,1.853,.032,iron);
      }
      pendant(-.708,2.788,1.958);
      if(q)for(let i=-5;i<=5;i++)box(i*.289,2.729,1.098,.041,.039,2.453,'#90bdb3');
      for(let i=0;i<2;i++)box(.125,.03+i*.108,.727-.136*i,2.018,.117,1.434-.267*i,grey);
      break;
    case 'tinAwning':
      plane(0,.158,.061,L-.2,H-.319,'#585a51','fluted');
      for(const d of [-1,1])post(d*(r-.039),0,1.343,.046,H-.092,'#bdbdb0');
      box(0,H-.165,.825,L+.374,.086,1.814,'#bbbcb6');
      if(q)for(let i=-8;i<=8;i++)box(i*.177,H-.094,.828,.037,.039,1.866,'#90928a');
      break;
    case 'darkMasonry':
    case 'blueSashes':
    case 'pottery':{
      const tile=m.tit==='pottery',trim=m.tit==='blueSashes'?'#598d9c':'#d4cebb';
      const n=L>8?3:2;
      for(let i=0;i<n;i++){
        const x=L*((i+.5)/n-.5)*.873;
        window(x,.982,tile?1.371:1.021,1.473,trim,!tile,2);
        if(q){
          box(x,1.957,.079,tile?1.363:1.039,.061,.051,trim);
          box(x,.989,.083,.061,1.443,.044,trim);
          if(!tile)box(x,2.737,.124,1.468,.069,.235,'#594538');
        }
      }
      if(!tile)box(0,.409,.061,L,.111,.14,'#74543d');
      chimney(r*.427,-m.depth*.53,m.pitch+.849,tile?red:'#9b765b');
      if(L>7.662&&q){
        box(-r+.069,.253,.118,.111,H-.196,.123,'#706954');
        rod(-r+.065,.271,.157,-r+.065,.131,.362,.063,'#786952');
      }
      break;
    }
    case 'blueLintel':
      door(0,.06,3.043,2.307,'#b5b3a5','#345a94');
      trim('#405e83');
      box(0,H+.293,.061,.664,.758,.082,blue);
      plane(0,H+.354,.107,.547,.647,'#253648');
      box(0,H+.354,.132,.066,.661,.048,blue);
      for(const d of [-1,1]){
        box(0,H-.054,.052,L,.104,.127,blue);
        box(d*1.494,.136,.148,.064,2.251,.032,'#254372');
        box(d*.063,1.173,.167,.044,.118,.069,'#9b9b84');
      }
      break;
    case 'threeTriples':
      for(const d of [-1,1]){
        triple(2.308*d,1.116,1.865,1.569);
        box(d*(r-.154),.271,.045,.311,H-.283,.079,'#b56341','brick');
      }
      triple(0,H+.648,1.872,1.583);
      trim('#7f7a72');
      brickRows(0,H-.192,L,2,'#9b5039');
      box(0,.419,.038,L,.101,.121,grey);
      chimney(1.742,-7.277,3.951);
      if(q){
        rod(-r,3.215,.264,r,3.215,.264,.04,'#ba9339');
        rod(r-.367,.418,.27,r-.367,3.254,.27,.043,'#bb9030');
        for(let i=0;i<5;i++)box((i-2)*1.985,3.138,.118,.043,.172,.291,iron);
      }
      break;
    case 'emeraldCrown':{
      const green='#266e51',terracotta='#a54b34';
      const x=2.312,w=3.692,y=2.966,top=H+m.pitch;
      trim(green,.231);
      for(const d of [-1,1]){
        rod(0,top-.185,.244,d*(r-.176),H-.076,.244,.065,'#be6746');
        box(d*(r-.187),.377,.094,.36,H-.397,.178,terracotta,'brick');
      }
      brickRows(0,H-.21,L+.182,2,terracotta,.176);
      box(0,.388,.096,L,.192,.204,'#513830');
      triple(-2.346,1.178,1.885,1.706);
      triple(.023,H+.894,1.11,1.742,white,1);
      brickRows(.02,H+2.777,1.992,1,'#be654a',.179);
      brickRows(.02,H+2.651,1.725,1,terracotta,.143);
      plane(.023,H+1.414,.116,.991,1.157,'#c7c3b4');
      if(q)for(let i=0;i<13;i++)plane(.023,H+1.438+i*.086,.122,.988,.013,'#87796c');
      plane(x,.621,.038,w,y-.616,'#3b2b26');
      plane(x+.558,.809,.048,1.454,2.095,'#463b32','fluted');
      plane(x-.918,1.363,.061,1.162,1.387,'#384038','window2');
      for(const d of [-1,1]){
        box(x+d*(w*.5+.119),.465,.139,.273,2.585,.343,'#98432c','brick');
        box(x+d*(w*.5+.127),y-.113,.191,.422,.142,.408,'#c26d48');
      }
      const arc=(j,t)=>p(x+w*(j/16-.5),y+.416*Math.sin(Math.PI*j/16),t);
      for(let i=0;i<16;i++){
        B.tri(p(x,y-.01,.036),arc(i,.046),arc(i+1,.046),'#342a22',.891);
        B.rod(arc(i,.155),arc(i+1,.155),.103,'#b45d40',5);
      }
      box(x,.496,.284,w,.341,.286,'#98422f','brick');
      for(let i=0;i<=10;i++)box(x+(i/10-.5)*(w-.18),.823,.26,.159,.593,.201,terracotta,'brick');
      box(x,1.391,.269,w+.065,.143,.32,'#b35937','brick');
      if(q){
        box(x,1.083,.262,w,.087,.234,'#b75e42');
        pendant(x-.401,3.327,.267);
        for(let j=0;j<21;j++){
          const u=3.236+.72*Math.cos(j*.782),h=1.613+j*.068;
          B.rod(p(u,h,.432),p(u-.182,h+.171,.378),.07,j%2?'#475729':'#536b34',5);
        }
      }
      chimney(-2.716,-3.451,3.608,red);
      box(-2.716,H+3.966,-3.451,.747,.106,.836,green);
      break;
    }
    case 'portholes':{
      door(0,.077,3.141,2.388,'#c4c6bf','#969d99');
      box(0,2.574,.081,2.593,.462,.137,'#cbc6b5');
      for(let j=-1;j<2;j++)plane(j*.826,2.631,.166,.741,.337,glass);
      // The road-side return, facing the silver car.
      const side=B.frame(...p(r,0,0),F.a+Math.PI/2);
      for(const x of [1.525,3.346,5.167]){
        side.disk(x,2.289,.056,.371,white,.956,15);
        side.disk(x,2.289,.082,.281,'#40505a',.956,15);
        if(q)side.box(x,2.034,.112,.049,.517,.028,'#b7b9b5');
      }
      if(q)for(let i=0;i<11;i++)plane(0,.174+.208*i,.135,3.072,.017,'#747f7e');
      box(0,H-.126,.095,L+.118,.142,.428,'#829b8f');
      break;
    }
    case 'winterRoom':
      triple(.014,1.07,2.257,1.79,white,4);
      box(0,.437,.089,L,.122,.189,dark);
      brickRows(.014,2.962,2.619,2,'#bd603f');
      box(0,H-.104,.105,L+.201,.105,.42,'#407354');
      break;
    case 'greyEntry':
    case 'ashDoor':{
      const ash=m.tit==='ashDoor';
      const w=ash?1.286:1.034;
      plane(0,.211,.046,w+.239,2.312,ash?'#6d5851':dark);
      plane(0,.253,.083,w,2.137,ash?'#6d7372':'#697168','fluted');
      for(let i=0;i<2;i++)box(.031,i*.121,.491-.129*i,w+.429,.128,.968-.245*i,grey);
      if(ash){
        box(.307,1.352,.135,.388,.318,.106,'#274c38');
        plane(.307,1.573,.191,.309,.035,'#181e1c');
        box(.307,1.685,.137,.429,.027,.198,'#396449');
      }
      box(-.41,1.211,.117,.18,.042,.087,iron);
      box(.019,H-.065,.499,L+.105,.093,1.154,ash?'#326e4e':'#8c4938');
      break;
    }
    case 'twinDishes':
      trim('#4e493f');
      for(const u of [-2.841,.032,2.875])triple(u,1.043,1.427,1.497,white,2);
      triple(.032,H+.418,1.531,1.658,'#443e39',2);
      for(const [x,y,a] of [[-4.219,3.542,.678],[-2.745,3.092,.25]]){
        const d=B.frame(...p(x,y,.58),F.a+a);
        rod(x,y-.367,.044,x,y-.111,.557,.046,iron);
        d.disk(0,0,0,.393,'#cdcac1',.937,16);
        if(q){
          B.rod(d.p(0,-.339,.031),d.p(0,-.151,.43),.022,sill,5);
          d.disk(0,-.141,.435,.072,iron);
          d.disk(0,0,.013,.342,'#bfc4bc',.913,16);
        }
      }
      chimney(2.438,-5.66,3.243);
      break;
    default:return false;
  }
  return true;
}


function drawNezhuryLinkProp(B,F,o,q,rod,relief,k){
  const {p,box,post,plane}=F,{paint:c,step:L}=o,r=L*.5;
  const steel='#5d6563',iron='#363b37',black='#252b28',cream='#d0cfc4',white='#e1ddcf';
  const loop=(x,y,z,rx,ry,c,m=.012,n=q?12:6)=>{
    const at=i=>p(x+rx*Math.sin(2*i*Math.PI/n),y+ry*Math.cos(2*i*Math.PI/n),z);
    for(let i=0;i<n;i++)B.rod(at(i),at(i+1),m,c,4);
  };
  const leaf=(x,y,z,i)=>{
    const col=['#a2bf4f','#bdba54','#97ad37','#87a84c','#c49249'][i%5];
    const pos=p(x,y-.371-.136*Math.cos(i),z+.04);
    B.tree(i%5,...pos,q?.712:.955,i*2.39+F.a,col,1.14);
    if(q&&i%3===0){
      B.tree((i+3)%5,...pos,.829,i*2.39+F.a+1.567,col,1.26);
      rod(x,y+.046,z,x+.14*Math.sin(i),y-.253,z+.079,.014,'#604536');
    }
  };
  const mailbox=(x,y,z,t)=>{
    box(x,y,z,.348,.258,.115,t);
    box(x,y+.261,z,.375,.039,.159,t);
    plane(x,y+.182,z+.063,.275,.023,black);
    box(x,y+.081,z+.066,.026,.033,.024,cream);
  };
  switch(k){
    case 'Hoops':
    case 'MailGreen':{
      const no=k==='MailGreen',edge=no?'#244a35':'#346887',h=no?1.976:1.591;
      const b=r-1.071,a=(b-r)/2;
      for(const [l,f] of [[-r,a],[a,b],[b,r]]){
        const x=(l+f)*.5,w=f-l;
        box(x,.086,0,w-.017,h-.084,.074,c,'fluted');
        for(const y of [.105,h-.059])box(x,y,.053,w-.044,.063,.071,edge);
        for(const d of [-1,1])box(x+d*(w*.5-.028),.123,.059,.054,h-.155,.056,edge);
        if(q){
          box(x,.786,.06,w-.089,.047,.051,edge);
          if(no)for(let u=l+.149;u<f-.069;u+=.137)box(u,.181,.045,.016,h-.248,.019,'#386947');
          else{
            rod(l+.069,.182,.087,f-.063,.783,.087,.016,edge);
            rod(l+.069,.783,.087,f-.063,.182,.087,.016,edge);
          }
        }
      }
      for(const x of [-r,b,r]){
        const v=relief(x);
        box(x,v-.093,.002,.131,h+.307,.159,edge);
        post(x,v+h+.167,0,.117,.103,no?'#949269':edge,.086,7);
        if(no)post(x,v+h+.247,0,.084,.093,'#aba78c',.042,7);
      }
      if(no){
        const x=r-.531;
        plane(x,1.421,.104,.575,.329,'white','plaque103',1.093);
        mailbox(x,1.057,.129,'#1c462f');
        box(x+.341,.965,.13,.109,.029,.081,'#a8a397');
      }else{
        mailbox(r-.561,1.037,.14,'#93998e');
        // Five hoops run across the entrance and back into the yard.
        for(let i=0;i<5;i++){
          const z=.102-i*.812,at=j=>p(-r+j*L/12,h+.146+Math.sin(j*Math.PI/12)*.976,z);
          for(const d of [-1,1])post(d*r,0,z,.037,h+.179,edge);
          for(let j=0;j<12;j++)B.rod(at(j),at(j+1),.033,'#3f858d',5);
          if(q&&i<4)for(let j=2;j<12;j+=2)B.rod(at(j),p(-r+j*L/12,h+.146+
            Math.sin(j*Math.PI/12)*.976,z-.815),.014,'#438a8f',4);
        }
        for(let i=0;i<(q?32:11);i++){
          const s=.513+.517*Math.sin(i*2.881);
          leaf(r-.901*s,h+.33+.46*s+.235*Math.cos(i*.91),.148-i%4*.281,i);
        }
      }
      break;
    }
    case 'BandWall':
    case 'BrickCheek':{
      const high=k==='BandWall',h=high?1.788:1.625;
      box(0,-.191,0,L,.372,.215,'#807866');
      box(0,.141,0,L,h-.111,.191,c,'brick');
      if(high)box(0,.153,0,L,.448,.209,'#a44f35','brick');
      box(0,h,0,L+.059,.071,.256,'#927b6b');
      break;
    }
    case 'Needle':
    case 'LowTin':
    case 'Galvanised':{
      const frame=k==='Needle',high=k==='Galvanised',h=frame?1.925:high?1.963:1.302;
      const n=Math.ceil(L/2.6),t=frame?'#204c36':'#797f7c';
      for(let j=0;j<n;j++){
        const w=L/n,x=w*(j+.5)-r,y=relief(x);
        box(x,y-.103,0,w+.006,h+.089,.073,c,'fluted');
        box(x,y+h-.032,0,w+.008,.055,.096,t);
        if(q)for(let i=0;i<14;i++)box(x+(i/14-.464)*w,y+.019,.037,.021,h-.077,.022,t);
      }
      for(let j=0;j<=n;j++){
        const x=L*j/n-r,y=relief(x);
        box(x,y-.073,.019,.081,h+.151,.106,t);
        if(high)box(x,y+h+.056,.019,.112,.057,.137,cream);
      }
      if(frame)for(const d of [-1,1]){
        const x=d*L*.235;
        for(const u of [-1,1])post(x+u*1.954,.413,-.256,.033,2.658,steel);
        box(x,3.015,-.256,3.996,.047,.049,steel);
        if(q){
          for(let j=1;j<=7;j++)post(x-1.953+.488*j,1.865,-.251,.012,1.168,iron);
          for(let j=1;j<=3;j++)box(x,1.924+.287*j,-.251,3.911,.014,.017,iron);
        }
      }
      break;
    }
    case 'FlowerBorder':{
      const n=Math.ceil(L/2);
      for(let j=0;j<n;j++){
        const w=L/n,x=w*(j+.5)-r,y=relief(x);
        box(x,y-.069,0,w+.017,.245,.068,c);
        box(x-w/2,y-.086,.043,.063,.353,.054,'#59422e');
      }
      break;
    }
    case 'Heart':{
      const w=L/3;
      for(let i=0;i<=3;i++){
        const x=i*w-r,h=relief(x);
        box(x,h-.202,0,.376,2.342,.373,c,'brick');
        box(x,h+2.118,0,.459,.091,.47,'#923d2b');
        const summit=p(x,h+2.387,0);
        const ring=[[-1,-1],[-1,1],[1,1],[1,-1]].map(([u,v])=>p(x+.251*u,h+2.206,.251*v));
        for(let j=0;j<4;j++)B.tri(ring[j],ring[(j+1)%4],summit,'#af543c',[.72,.829,1,.861][j]);
      }
      for(let i=0;i<3;i++){
        const x=(i+.5)*w-r,y=relief(x),d=w-.341;
        box(x,y-.111,0,d,.426,.198,c,'brick');
        box(x,y+.301,0,d,.072,.258,'#a96950');
        for(const h of [.391,.662,1.497])box(x,y+h,0,d,.041,.045,black);
        const n=q?12:8;
        const level=t=>y+1.654+.328*Math.sin(Math.PI*t);
        for(let j=0;j<=n;j++){
          const u=x+d*(j/n-.5),v=level(j/n);
          post(u,y+.368,0,.023,v-y-.272,black);
          if(j===n)continue;
          const a=u+d*.5/n,t=level((j+1)/n);
          rod(u,v,0,u+d/n,t,0,.024,black);
          if(!q)continue;
          post(u,v+.057,0,.055,.127,black,.006,5);
          if(j%2)loop(a,y+.529,.014,.079,.089,iron,.011,7);
          for(const dir of [-1,1]){
            const s=a+.053*dir;
            rod(a,y+.967,.014,s+.052*dir,y+1.176,.014,.013,black);
            loop(s,y+1.203,.014,.047,.071,black,.012,7);
          }
          if(j%2)loop(u,y+1.638,.014,.077,.096,iron,.014,7);
        }
      }
      break;
    }
    case 'VineTable':
      for(const d of [-1,1]){
        post(d*r,-.074,0,.048,2.878,iron);
        box(d*r,2.676,-.537,.084,.093,2.742,iron);
      }
      for(let j=0;j<4;j++)box(0,2.768,.794-.877*j,L+.291,.061,.061,iron);
      if(q)for(let i=0;i<18;i++)box(L*(i/17-.5),2.785,-.523,.026,.032,2.664,'#525840');
      for(let i=0;i<(q?67:26);i++){
        const s=Math.sin(i*3.47);
        leaf(s*r,2.933-.362*s*s+.211*Math.sin(i),.801-.491*(i%6),i);
      }
      for(let i=0;i<15;i++)leaf(-r+.321*Math.sin(i*2.7),2.922-.127*i,.41,i);
      break;
    case 'Grate':{
      const cover=!!o.cover,w=cover?1.455:.868;
      box(0,-.076,0,w,.127,w,cover?'#c3c0b9':'#81756a');
      if(cover){
        post(0,.028,0,.461,.057,iron,.461,16);
        post(0,.066,0,.393,.029,'#544f46',.393,16);
        if(q)for(let i=-2;i<=2;i++)box(.111*i,.093,0,.021,.014,.489,'#635e51');
      }else if(q)for(let i=-3;i<=3;i++)box(.104*i,.054,0,.057,.032,.7,iron);
      break;
    }
    case 'Postbox':{
      const y=o.slant?.943:.883;
      for(const d of [-1,1])rod(d*.137,-.047,0,d*.137+(o.slant?.149:0),y+.112,.002,.023,steel);
      const x=o.slant?.149:0;
      box(x,y,0,L,.448,.244,c);
      box(x,y+.448,0,L+.055,.038,.303,'#416482');
      for(const d of [-1,1]){
        const u=x+d*L*.231;
        box(u,y+.041,.132,L*.403,.372,.026,'#35618d');
        plane(u,y+.326,.151,L*.328,.029,black);
        plane(u,y+.217,.151,L*.209,.061,cream);
      }
      break;
    }
    case 'Stake':
      rod(0,-.074,0,.066,.379,.014,.035,'#64473a');
      post(.066,.379,.014,.039,.037,'#84604b');
      break;
    case 'Pickets':{
      const h=o.low?.927:1.168;
      const n=Math.ceil(L/(q?.145:.193)),t=o.low?'#57392d':'#545c5c';
      for(const y of [.309,h-.233])rod(-r,y+relief(-r),-.039,r,y+relief(r),-.039,.041,t);
      for(let i=0;i<n;i++){
        const x=L*((i+.5)/n-.5),y=relief(x),f=h+.024*Math.sin(i*37.31);
        box(x,y+.047,0,.104,f-.054,.041,c);
        if(q)B.tri(p(x-.052,y+f-.007,.021),p(x+.052,y+f-.007,.021),p(x,y+f+.074,.021),c,.91);
      }
      for(let j=0;j<=Math.ceil(L/2.5);j++){
        const x=-r+j*L/Math.ceil(L/2.5);
        box(x,relief(x)-.098,-.103,.091,h+.261,.104,t);
      }
      break;
    }
    case 'Berry':
      if(q)for(let j=0;j<11;j++){
        const x=.385*o.height*Math.cos(j*2.39),y=o.height*(.601+.262*Math.sin(j));
        const z=o.height*(.28+.248*Math.sin(j*3.65));
        post(x,y,z,.052,.086,j%2?'#a23222':'#b85523',.041,5);
      }
      break;
    case 'Fork':
      rod(0,-.123,0,-.142,.763,.065,.123,'#625542');
      for(const i of [-1,1]){
        rod(-.142,.735,.065,.692*i,3.027,.058,.081,'#635849');
        for(let j=0;j<3;j++){
          rod(.631*i,2.733,.054,(.591+.248*j)*i,3.682,.401*(j-1),.039,'#65563f');
          B.tree((i+2+j)%5,...p((.61+.111*j)*i,2.194,.164*j),2.956,.267*i+1.231*j,'#c2af65',.853);
        }
      }
      break;
    default:return false;
  }
  return true;
}


// Align the apron with the gate. Derive the pattern from absolute
// metre coordinates so that the brick joints cross terrain tiles.
function paintLinkApron(ctx,o,quality){
  const n=o.finish.row,[x,z,u,v]=o.p;
  const angle=Math.atan2(v-z,u-x)+(n===1?Math.PI/4:0);
  ctx.save();ctx.clip();ctx.translate(x,z);ctx.rotate(angle);
  const c=Math.cos(angle),s=Math.sin(angle);
  let l=0,r=0,b=0,t=0;
  for(let i=2;i<o.p.length;i+=2){
    const dx=o.p[i]-x,dz=o.p[i+1]-z;
    const a=dx*c+dz*s,h=dz*c-dx*s;
    l=Math.min(l,a);r=Math.max(r,a);b=Math.min(b,h);t=Math.max(t,h);
  }
  ctx.fillStyle=n===2?'#a2a19a':'#928476';
  ctx.fillRect(l,b,r-l,t-b);
  const step=n===2?1.033:n===1?.488:.569;
  for(let i=Math.floor(l/step);i*step<r;i++)for(let j=Math.floor(b/step);j*step<t;j++){
    const dx=i*step,dz=j*step;
    const red=n===1?(i-j+57)%4===1:n===3&&(i+j)%2===0;
    ctx.fillStyle=red?'#ae745e':n===2?'#b8b8b1':'#c3b9ab';
    if(quality===1||n===2)ctx.fillRect(dx,dz,step-.04,step-.04);
    else for(let k=0;k<2;k++){
      const d=k*step/2;
      if((i+j)%2===0)ctx.fillRect(dx+d,dz,step/2-.022,step-.022);
      else ctx.fillRect(dx,dz+d,step-.022,step/2-.022);
    }
  }
  ctx.restore();
}
