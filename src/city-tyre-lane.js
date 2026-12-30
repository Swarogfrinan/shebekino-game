'use strict';

// The bend by no. 172. The garage entrance between the two rows of
// half-buried tyres is a separate drive from the wet, wider one nearby.
function detailTyreLane(ctx){
  const {lot,cottage,apron,patches,tree,bush,sheet,garden,gate,panel,path}=ctx;
  const {put,car,point,poly}=lot;
  const gable={shape:'gabled',ridge:0,closedGable:true};
  const garage={garage:true,noReturns:true,flatRoof:true};
  const ash='#6a6960',rust='#a45b40',grey='#848379',stone='#d0cab7';
  const blue='#3177a7',pine='#335e4c',clay='#a35237',red='#8f422b';
  cottage(-597,1,'riverMint','#89b1aa','#757465',3.263,2.964,{plastered:true});
  cottage(-598,1,'ochrePipes','#d19772',ash,3.349,2.938,{returns:'#ad6a4d'});
  cottage(-599,1,'firEnd',rust,'#77776c',3.137,2.989,
    {...gable,gableColor:'#236451',noReturns:true});
  cottage(-600,1,'royalSills','#a96441','#645d51',3.206,2.64);
  cottage(-601,1,'doubleClay',clay,grey,5.972,3.744,
    {...gable,gableColor:clay,noReturns:true,floors:2});
  cottage(-602,1,'cedarGate','#966343','#7c736b',2.638,.882,{garage:true,noReturns:true});
  cottage(-603,1,'pairCornice','#9d5238',ash,3.36,2.381,{brightSeams:true});
  cottage(-604,3,'linenLanding',stone,'#706c63',3.889,4.983,
    {...gable,gableColor:stone});
  cottage(-605,3,'twinVents','#c9c4af',grey,3.692,4.593,
    {...gable,gableColor:'#c9c4af'});
  cottage(-606,3,'steppedBond','#a24e35','#807e71',3.648,4.714,
    {...gable,gableColor:stone,noReturns:true});
  cottage(-607,3,'octagonDoors',clay,ash,2.874,.248,garage);
  cottage(-608,3,'sunkenPorch','#aa593b','#7b796e',3.766,3.16);
  cottage(-609,3,'blueTwoLeaf',rust,'#938d7f',2.834,.184,garage);
  cottage(-610,3,'lintelSite','#b3593f','#84847a',3.056,.139,garage);
  cottage(-611,3,'vineFlank','#ac5e40','#847969',3.211,.687,garage);
  cottage(-612,3,'barn',stone,ash,2.679,.946,{garage:true,noReturns:true});
  cottage(-613,3,'barnDoor','#bfbcb1',grey,2.531,1.237,{...gable,garage:true});
  cottage(-614,1,'framedDormer','#d2c6af','#88847d',3.707,2.974);
  cottage(-615,1,'barn','#b17b59','#686356',2.812,1.508,{garage:true});
  cottage(-616,1,'barn','#786e58','#6d6960',2.473,1.185,{garage:true});
  cottage(-617,1,'barn','#775639','#805344',2.761,1.396,{garage:true});
  cottage(-618,1,'barn',rust,grey,2.646,1.518,{garage:true,shape:'gabled',ridge:3});
  cottage(-619,1,'loftRounds','#a25b3d','#564b41',3.077,2.194,{...gable,gableColor:rust,garage:true});
  cottage(-620,3,'barn','#9b6d59','#7b7060',2.618,.957,{garage:true});
  cottage(-621,1,'houseLight','#9e523d',ash,3.049,.628,{noReturns:true});
  const rut=(x,z,u,v)=>westWheelTracks(lot,patches,x,z,u,v);

  // The cut-up cab sits on its side beside the concrete lamp standard.
  // The tail panel and door skins are at different angles under the hedge.
  gate(1145.29,3.56,1150.054,3.776,'#639888',{rim:'#467e80',inset:true});
  sheet(1150.054,3.776,1153.103,3.67,'#789999');
  poly('gravel',[1145.197,3.243],[1150.233,3.616],[1152.133,12.803],[1152.303,18.915],
    [1141.354,17.356],[1145.022,10.789]);
  poly('gravel',[1133.47,12.765],[1140.167,12.271],[1145.157,11.148],[1149.228,14.249],
    [1148.684,18.324],[1131.665,15.955]);
  poly('puddle',[1132.753,15.758],[1134.045,14.621],[1136.758,13.711],[1140.153,13.995],
    [1142.092,13.584],[1144.171,14.426],[1146.487,14.305],[1147.938,15.483],
    [1147.229,17.505],[1142.488,17.739],[1136.836,16.788],[1134.107,16.135]);
  put('titWestCabShell',1141.488,10.813,-.677,{step:1.923,fenceWidth:1.61});
  put('titWestCabSkins',1142.733,8.917,-.257,{step:2.379,fenceWidth:1.617});
  put('titWestIronSteps',1148.48,4.431,-.076,{step:.84,fenceWidth:1.194});
  put('titWestSlatBench',1151.647,4.707,-.047,
    {step:2.192,paint:'#44716a',back:true,fenceWidth:.465});
  put('titWestCabPanel',1150.139,9.047,.195,{step:1.514,fenceWidth:.51,paint:'#617978'});
  put('titWestCabPanel',1153.336,13.311,-.354,{step:1.556,fenceWidth:.708,paint:'#38595d'});
  tree(1138.086,7.23,4.465);
  for(const [x,z,h] of [[1135.893,4.068,2.513],[1138.984,6.177,3.315],[1137.178,6.909,2.95],
    [1134.339,4.01,1.779],[1143.833,6.072,2.544],[1154.142,14.113,.884]])bush(x,z,h);

  // Three cut-outs in each blue upright, with cream rods between.
  panel('EyeRail',1153.11,3.713,1152.966,6.768,blue,{count:3});
  panel('EyeRail',1152.966,6.768,1161.727,7.119,blue,{count:8});
  panel('EyeRail',1161.727,7.119,1161.89,3.95,blue,{count:3});
  gate(1161.498,3.923,1167.861,4.651,'#a45234',{rim:'#853835',inset:true,mail:'#394578'});
  sheet(1167.861,4.651,1167.949,6.157,red);
  rut(1164.723,4.209,1164.216,13.478);
  rut(1164.216,13.478,1163.04,20.381);
  for(const [x,z,a] of [[1154.044,7.412,.296],[1155.236,7.657,-.201]]){
    put('titWestLeaning',x,z,a,{step:.922,fenceWidth:.411});
  }
  for(const [x,z,a,n,depth] of [[1162.634,6.685,-.023,8,.35],[1166.959,6.669,-.045,9,.29],
     [1153.169,8.879,-.147,6,.118]]){
    for(let i=0;i<n;++i){
      const v=z+1.336*i,u=x+(v-z)*a;
      put('titWestTyre',u,v,Math.PI*.5-a+.036*Math.cos(i*1.17),
        {step:.953,fenceWidth:.256,top:depth+.057*Math.cos(i*1.34)});
    }
  }
  tree(1162.164,10.246,2.316);
  tree(1169.847,12.954,5.234);tree(1171.278,12.598,4.664);
  put('titWestSlatBench',1173.428,8.96,-.089,
    {step:1.876,paint:'#726950',back:false,fenceWidth:.43});
  gate(1175.743,6.516,1181.482,6.445,pine,{rim:'#255944',inset:true});
  sheet(1181.482,6.445,1184.251,6.637,'#6c6857');
  rut(1178.254,6.637,1177.837,22.341);

  // The blue timber rail closes the garden but stops before the tracks.
  const cobalt='#2b5794',mint='#578142',galv='#888e89';
  garden(1184.211,6.767,1183.384,11.346,cobalt);
  garden(1183.384,11.346,1190.325,12.747,cobalt);
  garden(1190.325,12.747,1191.505,8.314,cobalt);
  gate(1191.502,8.208,1197.411,9.084,'#2d6a9c',{rim:'#315178',inset:true});
  sheet(1197.411,9.084,1197.14,10.433,'#35618d');
  sheet(1197.14,10.433,1200.514,10.422,galv);
  // A low green pair, welded grille and a wicket with a short roof.
  gate(1200.534,10.448,1204.537,10.666,mint,{rim:'#506c3e'});
  panel('ParkLattice',1204.537,10.666,1204.18,15.77,'#566542',{count:2});
  panel('ParkLattice',1204.18,15.77,1215.838,15.56,'#486947',{count:5});
  panel('ParkLattice',1215.838,15.56,1215.914,13.787,'#68725c',{count:1});
  panel('CoveredWicket',1215.914,13.787,1217.163,13.873,'#508149');
  put('titWestFarmTyre',1199.154,11.826,-.059,{step:1.689,fenceWidth:1.692});
  apron(1202.423,10.441,1202.635,26.555,4.496);
  poly('pavers',[1200.572,10.469],[1204.567,10.659],[1204.726,13.119],[1200.422,13.265]);
  poly('gravel',[1193.204,22.218],[1194.501,15.425],[1200.318,15.396],
    [1202.381,22.469],[1201.421,26.644],[1192.576,25.907]);
  poly('puddle',[1192.631,23.614],[1193.766,22.807],[1195.601,22.64],
    [1197.283,22.98],[1198.81,24.047],[1199.627,25.338],[1197.29,25.986],
    [1194.032,25.624],[1191.728,24.741]);
  // One silver estate on the grass, one rounded charcoal hatch further in.
  car(1197.417,18.783,Math.PI-.381,'#c8c8c3','wagon',
    {rack:true,longRoof:true,l:4.54,w:1.745,h:1.507,byTyres:true});
  car(1202.047,17.793,Math.PI-.208,'#424649','hatch',
    {l:4.238,w:1.768,h:1.481,byTyres:true,smallHatch:true,roundBack:true});
  poly('puddle',[1206.429,26.208],[1207.847,25.488],[1212.729,25.573],
    [1218.84,27.298],[1219.661,28.255],[1216.443,28.402],[1209.177,27.068]);
  tree(1210.862,13.124,4.299);
  path(1216.538,13.831,1215.366,19.254,.488);
  path(1215.366,19.254,1213.561,24.685,.399);
  path(1213.561,24.685,1217.303,28.974,.345);
  for(const [x,z,height] of [[1180.757,8.739,4.303],[1190.644,9.867,4.133],[1198.272,10.083,3.376],
    [1206.774,21.443,2.088],[1213.48,20.447,2.966],[1219.65,19.345,3.872],[1174.139,14.148,2.46]])
    tree(x,z,height);
  for(let i=0;i<17;i++){
    bush(1178.633+i*.932,18.996+.197*i+.582*Math.sin(i*1.293),1.644+.487*Math.cos(i*.803));
    if(i<14)bush(1179.639+i*.966,16.755+.213*i,1.975+.391*Math.sin(i));
    bush(1205.511+i*.91,23.384+.153*i+.184*Math.sin(i),.535+.069*Math.cos(i*1.534));
    if(i<8)bush(1205.051+.108*i,16.646+.893*i,.644+.233*Math.sin(i));
  }
  for(const [x,z,height] of [[1181.275,15.531,1.327],[1183.447,8.031,2.872],[1196.644,9.97,1.471],
    [1197.668,10.976,1.191],[1209.184,14.903,.906],[1215.14,12.666,1.151],[1221.603,15.879,1.493],
    [1232.239,17.91,2.24],[1235.533,19.878,1.516],[1216.424,23.968,.797]])bush(x,z,height);

  const poles=[[1175.825,13.371],[1208.024,17.247],[1241.236,28.852],[1262.862,37.325]];
  for(const [i,[x,z]] of poles.slice(0,-1).entries())
    put('borPole',x,z,-.139,{index:114+i,num:i===1?8:0,next:poles[i+1]&&point(...poles[i+1])});
  detailBlueWings(ctx);
}


// From the other side the blue double doors flank a boarded wall. A
// greenhouse frame is visible over the panels in front of the balcony.
function detailBlueWings({lot,patches,tree,bush,sheet,garden,gate,panel,path,apron}){
  const {put,car,point,poly}=lot;
  const rut=(x,z,u,v)=>westWheelTracks(lot,patches,x,z,u,v);
  const dark='#3c4850',blue='#3679a7',sky='#57a6ca',pale='#b7b7ad',red='#a5553b';
  panel('Netting',1138.584,27.298,1135.812,26.963,'#715c44',{count:1});
  gate(1144.949,28.246,1138.584,27.298,sky,{rim:dark,tall:true});
  panel('YardSlate',1160.33,30.462,1144.949,28.246,pale,{count:12});
  panel('YardSlate',1157.006,54.697,1160.33,30.462,pale,{count:18});
  sheet(1157.006,54.697,1152.049,54.267,'#82837b');
  put('titWestGreenFrame',1147.439,43.676,Math.PI-.118,
    {step:5.362,fenceWidth:6.873});
  rut(1141.493,27.639,1140.494,23.192);
  rut(1141.526,27.708,1136.947,52.372);
  tree(1137.514,40.602,7.218);tree(1141.998,45.533,6.097);
  tree(1154.917,39.46,6.213);tree(1153.882,32.747,5.194);
  bush(1153.744,30.159,2.127);bush(1150.067,37.491,2.806);
  bush(1155.998,32.942,2.836);bush(1149.609,29.936,2.908);
  for(let i=0;i<9;i++)bush(1134.419+i*.564,27.623+.334*Math.cos(i),2.109+.459*Math.sin(i));
  for(let i=0;i<5;i++)bush(1155.15+.595*i,28.877+.337*Math.cos(i*1.193),2.026+.376*Math.sin(i));
  put('titWestSand',1161.317,29.821,-.164,
    {step:3.935,fenceWidth:1.877,paint:'#513f32'});
  car(1160.541,44.627,-.414,'#c8cbcb','saloon',{orchardSide:true,l:4.331,w:1.696,h:1.425});
  rut(1158.674,51.58,1163.073,38.421);
  rut(1163.073,38.421,1165.857,26.936);
  tree(1165.295,36.211,4.963);tree(1167.112,47.87,2.892);
  tree(1164.927,39.141,2.061);
  for(let i=0;i<5;i++){
    const u=1165.903+i*1.486;
    path(u,46.533+i*.155,u+.814,40.996+i*.172,.782);
    for(let j=0;j<3;j++)bush(u+.16*j,45.627-j*1.8+i*.167,.46+.11*Math.cos(i+j));
  }
  gate(1178.866,50.282,1174.518,50.867,blue,{rim:'#37669a',mail:'#5e5449',inset:true});
  rut(1176.718,50.342,1171.593,28.017);

  // The frame at the front of the work site stops short of an actual
  // driveway. Different posts carry the mesh and the high overhead cover.
  const rail=(x,z,u,v,n)=>panel('SiteRail',x,z,u,v,blue,{count:n});
  rail(1177.134,39.017,1178.818,50.298,4);
  rail(1187.347,40.454,1181.937,39.725,2);
  rail(1196.018,41.751,1187.347,40.454,3);
  rail(1200.7,42.446,1200.493,52.845,4);
  rail(1200.696,42.47,1200.692,39.441,1);
  panel('PartGate',1198.923,42.263,1200.696,42.47,blue,{fenceWidth:.085});
  put('titWestSiteAwning',1198.494,48.061,Math.PI-.009,{step:4.227});
  for(const z of [43.346,47.959,51.877]){
    for(const x of [1196.518,1200.487])put('titWestSolid',x,z,0,{step:.092,fenceWidth:.092});
  }
  apron(1198.408,52.879,1198.263,37.86,3.825,'pavers');
  apron(1198.263,37.86,1197.564,32.39,3.721,'pavers');
  apron(1180.943,50.535,1179.362,39.414,3.518);
  apron(1179.362,39.414,1176.143,28.071,3.413);
  put('titWestSand',1182.694,36.959,-.072,{step:3.423,fenceWidth:2.156,paint:'#73757b'});
  for(const [x,z,height] of [[1177.522,44.168,1.794],[1177.281,42.173,2.007],
    [1181.907,44.934,1.538],[1195.078,44.085,2.187],[1195.314,45.202,2.537]])bush(x,z,height);
  for(let i=0;i<6;i++)put('titWestBlocks',1183.383+1.549*i,41.186+.248*i,-.156,
    {step:1.421,fenceWidth:1.111,paint:i%3===2?'#b56850':'#c59488',count:1+(i%3===0?1:0)});
  put('titWestSiteTub',1190.463,34.997,-.218,{step:1.818,fenceWidth:.873});
  put('titWestMixer',1189.825,35.907,-.387,{step:1.31,fenceWidth:.886,paint:'#bd6f64'});
  put('titWestSand',1190.037,38.134,-.196,{step:4.18,fenceWidth:3.01,paint:'#bda486'});
  put('titWestMortar',1192.857,36.254,.064,{step:1.389,fenceWidth:.911});
  tree(1187.123,35.913,6.977);
  put('titWestLine',1193.223,43.513,Math.PI-.076,
    {step:.214,fenceWidth:.199,next:point(1227.637,51.756)});
  put('titWestLine',1157.844,39.494,Math.PI-.153,
    {step:.213,fenceWidth:.199,next:point(1193.223,43.513)});
  put('titWestLine',1227.637,51.756,Math.PI-.173,{step:.212,fenceWidth:.181,next:point(1269.447,51.872)});
  panel('BrickTulips',1204.673,45.482,1200.557,45.031,red,{count:1,double:true});
  panel('BrickTulips',1216.439,47.423,1204.673,45.482,red,{count:4});
  panel('BrickTulips',1215.195,54.479,1216.439,47.423,red,{count:3});
  rut(1202.614,45.211,1205.307,34.03);
  for(let i=0;i<5;i++){
    const u=1207.572+i*1.98;
    path(u,44.667+i*.281,u+.983,38.667+i*.273,.773);
    for(let j=0;j<4;j++)bush(u+j*.238,44.443+i*.295-1.446*j,.573+.133*Math.cos(i*j));
  }
  tree(1218.43,40.664,5.188);tree(1223.517,47.831,4.522);
  bush(1214.953,38.027,1.431);bush(1215.832,37.728,.801);
}


// White pressed lintels, painted gas line, original stamped address sign.
function drawTyreLaneFront(B,F,L,H,q,m,{window,rod,chimney,door,relief,hipVent}){
  const {p,box,plane,post}=F,r=L/2;
  const pale='#dededa',ink='#302f2b',sky='#a3bfca',teal='#489794',blue='#2b5595',iron='#5f594e';
  const pipe='#d09a37',brick='#af6141',glass='#35434a',paper='#e2d9c5';
  const architrave=(x,y,w=1.032,h=1.423,color=pale,bay=1)=>{
    window(x,y,w,h,pale,false,5);
    for(const d of [-1,1])box(x+d*(w*.5+.089),y-.036,.092,.104,h+.105,.086,color);
    box(x,y+h+.063,.102,w+.393,.134,.138,color);
    box(x,y-.178,.108,w+.359,.077,.222,color);
    if(!q)return;
    for(const k of [-1,1]){
      box(x,y+h+.165+.046*k,.126,w+.526+.097*k,.057,.154,color);
      box(x+k*(w*.5+.05),y-.251,.121,.133,.107,.099,color);
    }
    for(let i=1;i<bay;i++)box(x+w*(i/bay-.5),y,.13,.057,h,.059,pale);
  };
  const course=(x,y,w,h,c,depth=.03)=>plane(x,y,depth,w,h,c,'brick');
  const gable=c=>{
    if(!q)return;
    for(let k=0;k<m.pitch-.291;k+=.359){
      const w=(r-.039)*(1-(k+.156)/m.pitch);
      if(w>0)course(0,H+k+.034,2*w,.368,c);
    }
  };
  const pane=(x,y,w,h,n=2,brow=pale)=>{
    window(x,y,w,h,pale,false,5);
    box(x,y-.121,.106,w+.188,.069,.189,'#b7bcb8');
    if(q){
      box(x,y+h+.079,.079,w+.171,.103,.071,brow);
      for(let i=1;i<n;i++)box(x+w*(i/n-.5),y,.096,.062,h,.053,pale);
    }
  };
  const dish=(x,y)=>{
    if(!q)return;
    rod(x,y-.079,.078,x,y+.015,.393,.027,iron);
    F.disk(x,y,.366,.345,'#c7c7bc');
    F.disk(x,y,.373,.303,'#cfcfc3');
    rod(x,y-.213,.334,x+.074,y-.093,.622,.017,iron);
    box(x+.078,y-.15,.621,.097,.083,.167,paper);
  };
  switch(m.tit){
    case 'riverMint':
      for(const x of [-3.351,-1.138,1.098,3.349]){
        architrave(x,1.003,1.183,1.388,'#8eaea4',2);
        box(x,2.117,.12,1.18,.06,.062,pale);
        box(x,2.62,.078,1.517,.088,.107,'#4c7473');
      }
      if(q)for(let j=0;j<7;j++)for(const d of [-1,1]){
        const w=j%2?.343:.217;
        box((r-w*.5-.017)*d,.485+j*.358,.049,w,.319,.081,'#6a958d');
      }
      chimney(1.748,-5.813,2.746,'#92866f');
      break;
    case 'ochrePipes':{
      const plate=r-.461;
      for(const x of [-1.719,.267,2.179])architrave(x,1.02,1.061,1.432);
      plane(0,.162,.055,L,.471,'#883b32');
      rod(-r,2.736,.119,-2.712,2.736,.119,.024,pipe);
      rod(-2.712,2.736,.119,-2.712,2.244,.119,.023,pipe);
      rod(-3.172,2.245,.121,-2.621,2.245,.121,.025,pipe);
      rod(-3.172,.153,.12,-3.172,2.245,.12,.021,pipe);
      box(-2.649,1.736,.172,.618,.439,.323,pipe);
      if(q){
        for(let i=-1;i<2;++i)plane(-2.649+i*.079,2.039,.335,.027,.059,'#947026');
        rod(plate-.368,2.277,.081,plate-.368,H-.176,.081,.017,'#624034');
        for(const y of [2.351,2.609,2.873])rod(plate-.559,y,.092,plate-.163,y,.092,.014,'#5e3a32');
      }
      F.disk(plate,2.304,.106,.302,'#3f5470');
      F.disk(plate,2.304,.111,.258,'#e0e6dc');
      F.disk(plate,2.304,.115,.228,'#254a88');
      plane(plate,2.162,.119,.32,.227,'white','172',1.076);
      box(plate,2.068,.123,.259,.041,.013,pale);
      const h=H+m.pitch,t=-r*.705;
      B.tri(p(-1.342,h-.944,t),p(1.342,h-.944,t),p(0,h+.072,t),ink,.893);
      for(const d of [-1,1]){
        B.tri(p(0,h+.078,t),p(d*1.375,h-.945,t),p(0,h+.082,-r),m.roof,.891);
        rod(d*1.397,h-.979,t+.06,0,h+.089,t+.051,.058,m.roof);
      }
      chimney(-2.18,-5.219,2.698,'#867968');
      dish(r-.047,1.94);
      break;
    }
    case 'firEnd':
      for(const x of [-2.476,-.643,2.447])pane(x,.996,1.119,1.384,2);
      if(q){
        for(let i=0;i<35;i++){
          const x=(i-17)*.207;
          box(x,H+.056,.053,.024,m.pitch*(1-Math.abs(x)/r)-.052,.049,'#285749');
        }
        box(.451,2.521,.084,6.569,.081,.093,brick);
      }
      break;
    case 'royalSills':
      for(const x of [-2.385,.057,2.428])architrave(x,1.083,1.129,1.312,blue,2);
      plane(0,.15,.062,L,.324,'#785243');
      box(-.089,H-.238,.082,L-.022,.152,.073,'#693b29');
      chimney(.225,-3.182,2.745,'#775845');
      break;
    case 'doubleClay':
      gable(m.color);
      for(const x of [-2.134,2.006]){
        pane(x,1.081,1.789,1.449,3,'#ac5636');
        pane(x,4.118,1.671,1.413,2,'#ac5636');
      }
      for(let j=0;j<6;j++){
        const t=j/6,dx=(1-Math.sqrt(t))*.982;
        for(const d of [-1,1])course(d*(r-.5*dx),.513+j*.179,dx,.182,'#754a3b');
      }
      for(const d of [-1,1])rod(d*(r-.055),.438,.101,d*(r-.055),H-.11,.103,.057,'#7c3f31');
      break;
    case 'cedarGate':
      door(-.14,.073,L-.611,2.219,'#426e4e','#708a61');
      break;
    case 'pairCornice':
      for(const x of [-1.375,1.263]){
        architrave(x,1.126,1.013,1.499,pale,2);
        box(x,2.273,.156,1.064,.079,.04,pale);
      }
      chimney(1.389,-3.872,2.97,'#865038');
      break;
    case 'houseLight':
      pane(-.048,1.118,2.692,1.415,5);
      box(-.044,2.146,.117,2.705,.074,.071,pale);
      break;
    case 'loftRounds':
      door(0,.069,3.703,2.607,'#346191','#73899b');
      box(0,H+.125,.084,1.136,1.521,.089,'#214977');
      for(const d of [-1,1]){
        F.disk(d*1.194,H+.582,.072,.288,paper);
        F.disk(d*1.194,H+.582,.081,.207,ink);
      }
      break;
    case 'framedDormer':
      pane(-2.154,.858,1.621,1.667);
      pane(1.864,.858,1.632,1.667);
      for(const d of [-1,1]){
        B.quad(p(d*1.464,H+.512,-1.005),p(d*1.464,H+1.746,-1.005),
          p(d*1.464,H+1.734,-4.189),p(d*1.464,H+.508,-4.189),paper);
        B.quad(p(d*1.642,H+1.628,-.839),p(0,H+2.538,-.839),
          p(0,H+2.538,-5.063),p(d*1.642,H+1.628,-5.063),m.roof);
      }
      B.tri(p(-1.477,H+1.676,-1),p(0,H+2.473,-1),p(1.477,H+1.676,-1),paper,.963);
      box(0,H+.466,-1.21,2.935,1.28,.473,paper);
      box(0,H+.644,-.961,1.494,.973,.036,glass);
      box(0,H+.627,-.909,.067,.985,.056,pale);
      break;

    case 'linenLanding':{
      gable(m.color);
      for(const x of [-3.418,.149,3.396])pane(x,.926,1.653,1.693);
      pane(-.879,4.027,2.067,1.586);
      pane(1.034,3.718,.931,1.891,1);
      box(.017,3.674,1.016,4.746,.236,1.809,'#705a4c');
      box(.017,3.825,1.016,4.871,.087,1.869,'#bab7a6');
      const rail=(x,z,u,v,n)=>{
        for(const y of [3.974,4.733,4.991])rod(x,y,z,u,y,v,.027,paper);
        for(let i=0;i<=n;i++){
          const a=x+(u-x)*i/n,b=z+(v-z)*i/n;
          rod(a,3.901,b,a,4.99,b,i%5?.016:.029,paper);
        }
      };
      rail(-2.328,1.891,2.328,1.891,25);
      for(const d of [-1,1])rail(2.328*d,.106,2.328*d,1.891,10);
      chimney(3.502,-4.111,3.807,'#945041');
      dish(-3.573,5.064);
      if(q){
        rod(-1.728,H,-5.074,-1.728,H+7.13,-5.074,.042,iron);
        for(let i=0;i<6;i++)rod(-2.368+i*.223,H+6.833,-4.621,-2.368+i*.223,H+6.833,-5.591,.019,iron);
        rod(-2.485,H+6.832,-5.105,-.801,H+6.832,-5.105,.019,iron);
      }
      break;
    }
    case 'twinVents':
      gable(m.color);
      for(const d of [-1,1]){
        pane(d*1.234,H+.667,1.867,1.55);
        const x=d*3.727;
        B.tri(p(x,H+.62,.079),p(x+1.052*d,H+.62,.079),p(x,H+1.469,.079),ink,.963);
        rod(x,H+1.469,.097,x+d*1.052,H+.62,.097,.043,paper);
        for(let i=0;i<3;i++)course(d*(r-.427),.875+i*1.17,.348,.156,brick);
      }
      pane(-.318,1.201,2.981,1.523,3,'#4e8494');
      pane(3.92,1.204,2.743,1.534,3,'#884c38');
      dish(1.798,3.203);
      plane(-4.335,.826,.065,2.414,2.357,'#4a4540');
      box(-4.335,.761,.182,2.486,.928,.344,'#9b6151');
      box(-5.644,.297,.221,.374,2.931,.407,m.color);
      plane(-4.378,1.722,.081,1.903,1.439,'#333a3c');
      box(-4.914,1.666,.098,.493,1.47,.128,'#57787d');
      box(-4.335,3.225,.249,2.917,.139,.597,m.color);
      chimney(-2.336,-5.176,4.576,'#995744');
      break;
    case 'steppedBond':
      // One half of the masonry is still red. An unglazed pocket under
      // the roof returns above the new front wall.
      gable('#c9c4b8');
      course(0,H-.645,L,.687,'#c9c4b8');
      for(let j=0;j<4;j++)for(const d of [-1,1]){
        const w=.793+j*.376;
        course(d*(2.596+j*.036),H-.678-j*.093,w,.103,'#c9c4b8');
      }
      pane(-1.177,H+.733,1.228,1.693);
      plane(1.339,H+.051,.076,2.211,2.326,'#5e5e58');
      box(.395,H,.133,.323,2.358,.127,'#b3b0a7');
      box(.975,H+.056,.125,.763,2.142,.075,pale);
      plane(1.035,H+.776,.171,.62,1.373,glass);
      plane(1.82,H+.776,.167,.706,1.373,glass);
      pane(2.731,1.035,2.034,1.428,3);
      box(.105,3.257,.118,5.943,.093,.173,'#645f54');
      chimney(2.415,-7.933,3.899,'#a55936');
      break;
    case 'lintelSite':
      plane(.249,1.181,.097,L-.722,1.326,'#5c413a');
      pane(-.456,1.317,2.049,1.243,2);
      for(const d of [-1,1])box(d*(r-.205),.259,.095,.371,H-.25,.367,brick);
      box(.133,2.796,.263,L+.221,.187,.624,'#78736c');
      plane(-.009,.352,.102,L-.58,.636,'#9b4a31','brick');
      break;
    case 'octagonDoors':{
      const R=r-.18,cream='#ddd9cb';
      box(0,.071,.053,2*R,2.261,.081,cream);
      for(const d of [-1,1]){
        const u=(R*.5)*d,b=R*.5-.056;
        const pts=[[-b+.217,.162],[b-.217,.162],[b,.392],[b,2.012],[b-.215,2.236],
          [-b+.217,2.236],[-b,2.012],[-b,.392]];
        for(let i=0;i<8;i++){
          const [x,y]=pts[i],[s,t]=pts[(i+1)%8];
          B.tri(p(u+x,y,.106),p(u+s,t,.106),p(u,1.227,.106),'#287aba',.963);
        }
      }
      box(0,2.477,.178,L+.251,.108,.41,'#755946');
      box(0,2.317,.173,.147,.147,.128,cream);
      F.disk(0,1.134,.126,.107,cream);
      break;
    }
    case 'sunkenPorch':
      pane(-3.023,1.121,2.098,1.579);
      box(1.553,.652,.153,4.617,2.552,.304,'#5f4537');
      box(1.347,1.237,.329,2.907,1.538,.038,pale);
      for(const x of [.343,1.35,2.364])plane(x,1.373,.351,.839,1.326,'#4e6165');
      box(1.583,.783,.419,4.573,.754,.243,'#9b9587');
      if(q)for(let i=0;i<9;i++)box(1.583,.798+i*.082,.556,4.539,.019,.027,'#d4cfc5');
      box(1.583,3.118,.338,4.688,.169,.687,m.roof);
      chimney(3.21,-4.536,2.886,'#87422c');
      break;
    case 'blueTwoLeaf':
      door(-.07,.164,L-.489,2.203,'#3979ad','#305275');
      box(0,2.543,.146,L+.175,.155,.558,'#924b34');
      break;
    case 'vineFlank':
      door(.269,.173,1.107,2.056,iron,'#94704b');
      break;
    default:return false;
  }
  return true;
}


// Short shoulders protrude from the earth. The other tyres stand loose
// against the pickets, or lie flat with the tread blocks exposed.
function drawLaneTyre(B,F,o,q,flat,leaning){
  const {p}=F,outer=o.step*.488,inner=outer*(flat?.54:.592);
  const half=o.fenceWidth*(flat?.174:.466),n=q>1?24:q?16:9;
  const top=leaning?outer*2-.016:flat?2*half-.031:o.top;
  const at=(i,t,v)=>{
    const a=2*Math.PI*i/n,x=Math.sin(a)*t,z=Math.cos(a)*t;
    if(flat)return p(x,top-half+v,z);
    return p(x,top-outer+z,v-(leaning?z*.195:0));
  };
  for(let i=0;i<n;++i){
    const a=2*Math.PI*(i+.5)/n;
    if(!flat&&!leaning&&top-outer+Math.cos(a)*outer<-.179)continue;
    const strip=(x,v,y,h,color,b)=>B.quad(at(i,x,v),at(i+1,x,v),at(i+1,y,h),at(i,y,h),color,'',b);
    const tint=.774+.228*Math.cos(a+.543);
    strip(outer,-half*.79,outer,half*.79,'#27282a',tint);
    strip(inner,-half,inner,half,'#191a1b',.786);
    for(const d of [-1,1]){
      strip(outer,.79*d*half,outer*.917,d*half,'#3b3b39',tint);
      strip(outer*.917,d*half,inner,d*half,'#303033',.913);
      if(q>1)strip(inner,d*half,inner+.023,1.02*d*half,'#41403e',.776);
      if(flat&&q){
        const tread=(j,v)=>at(i+j,outer+.027,v*d*half);
        B.quad(tread(0,.01),tread(.463,.01),tread(.958,.836),tread(.442,.836),'#424141','',tint);
      }
    }
  }
}

function drawTyreLaneProp(B,F,o,q,rod,relief,k,world){
  const {p,box,post,plane}=F,{paint:c,step:L}=o,r=L*.5;
  const metal='#484843',white='#e1ddc8',blue='#315a91',wood='#957451',sky='#81afc7';
  const loop=(g,x,y,t,R,c,w,n=q?12:7)=>{
    const vertex=i=>g.p(x+R*Math.sin(2*i*Math.PI/n),y+R*Math.cos(2*i*Math.PI/n),t);
    for(let i=0;i<n;i++)B.rod(vertex(i),vertex(i+1),w,c,5);
  };
  switch(k){
    case 'CoveredWicket':
      box(0,.026,0,L,1.92,.093,c,'fluted');
      for(const d of [-1,1]){
        box(d*r,-.081,0,.117,2.18,.106,'#274934');
        B.quad(p(0,2.479,.776),p(d*(r+.196),2.079,.776),
          p(d*(r+.196),2.079,-.34),p(0,2.479,-.34),'#b2b1aa','fluted',.876);
        rod(d*r,1.824,.014,d*r,2.127,.701,.033,metal);
      }
      box(.184,1.26,.092,.331,.312,.106,'#b4b1a3');
      box(.184,1.563,.142,.345,.033,.18,metal);
      box(-.461,.991,.086,.055,.121,.038,metal);
      break;
    case 'Tyre':
    case 'Leaning':
    case 'FarmTyre':
      drawLaneTyre(B,F,o,q,k==='FarmTyre',k==='Leaning');
      break;
    case 'EyeRail':{
      const w=L/o.count;
      for(let j=0;j<=o.count;j++){
        const x=-r+w*j,y=relief(x),f=j%3===0;
        box(x,y-.07,0,.052,1.22,.048,white);
        box(x,y+1.143,0,.082,.084,.085,white);
        if(j===o.count)break;
        const t=relief(x+w);
        for(const h of [.127,1.086])rod(x,y+h,0,x+w,t+h,0,.025,white);
        if(!q){
          box(x+.152,y+.112,0,.245,1.009,.055,blue);
          continue;
        }
        const u=f?.304:.367;
        for(const d of [-1,1])box(x+.216+u*.481*d,y+.062,0,.062,1.087,.053,blue);
        for(let i=0;i<3;i++){
          const v=y+.277+i*.323;
          loop(F,x+.216,v,.012,.14,blue,.034,q>1?12:8);
          box(x+.216,v+.164,.001,u,.055,.039,blue);
        }
        for(let i=0;i<5;i++){
          const xx=x+w*(.461+.112*i);
          box(xx,relief(xx)+.039,0,.033,1.107,.023,white);
        }
      }
      break;
    }
    case 'ParkLattice':
    case 'SiteRail':{
      const frame=k==='SiteRail',low=frame?.061:.224,h=frame?1.538:1.602,w=L/o.count;
      for(let j=0;j<=o.count;j++){
        const x=-r+j*w,y=relief(x),v=x+w;
        box(x,y-.081,0,.096,h+.119,.088,c);
        if(j===o.count)break;
        const z=relief(v);
        for(const t of frame?[low,h]:[low,.769,h-.073])
          rod(x,y+t,0,v,z+t,0,.029,c);
        if(!frame){
          box(x+w/2,(y+z)*.5-.125,0,w,.378,.15,'#914532');
          if(q)for(let l=0;l<12;l++){
            const t=x+(l+.5)*w/12;
            box(t,relief(t)+low,0,.027,h-low-.064,.026,c);
          }
        }
      }
      break;
    }
    case 'YardSlate':{
      const w=L/o.count;
      for(let j=0;j<o.count;j++){
        const x=-r+j*w,y=relief(x),v=x+w,t=relief(v);
        const tile=j%3===1?'#a7a9a4':j%3===2?'#b3b3a9':c;
        for(const d of [-1,1]){
          const z=.037*d;
          B.quad(p(x,y-.119,z),p(v,t-.119,z),p(v,t+1.664,z),p(x,y+1.664,z),tile,'',.936);
        }
        rod(x,y+1.653,0,v,t+1.653,0,.027,tile);
        box(x,y-.125,0,.044,1.797,.092,'#959790');
        if(q&&j%2)box(x,y-.076,-.073,.064,1.671,.081,metal);
        if(q&&j===o.count-1){
          F.disk(x+.294,y+1.221,.049,.128,'#535254',.79,7);
          plane(x+.274,y+1.153,.063,.136,.107,'#877968');
        }
      }
      break;
    }
    case 'GreenFrame':{
      const R=o.fenceWidth*.5;
      for(const d of [-1,1]){
        for(const y of [.109,.911,1.623])rod(d*r,y,-R,d*r,y,R,.027,'#734a35');
        for(let i=0;i<6;i++){
          const z=(.4*i-1)*R;
          rod(r*d,-.085,z,r*d,1.613,z,.026,'#693e33');
          rod(r*d,1.613,z,0,2.273,z,.031,'#714632');
        }
        rod(0,-.077,R*d,0,2.277,R*d,.025,'#6a4330');
        rod(r*d,.001,R*d,0,1.326,R*d,.022,'#795544');
      }
      rod(0,2.272,-R,0,2.272,R,.035,'#633f3b');
      break;
    }
    case 'PartGate':
      box(0,.098,0,L-.119,1.593,.071,c);
      for(const x of [-r,0,r])box(x,.017,0,.074,1.823,.112,white);
      for(const y of [.073,1.672,1.837])box(0,y,0,L+.075,.084,.085,white);
      if(q)for(let i=0;i<9;i++)box((i-4)*L/9,1.721,0,.024,.153,.022,white);
      break;
    case 'SiteAwning':{
      for(const d of [-1,1]){
        B.quad(p(0,3.717,5.206),p(d*r,3.024,5.206),p(d*r,3.024,-4.587),p(0,3.717,-4.587),
          '#474547','fluted',d>0?.731:.913);
        B.quad(p(0,3.651,5.205),p(d*r,2.956,5.205),p(d*r,2.956,-4.586),p(0,3.651,-4.586),
          '#604f42','',.661);
        for(const z of [4.739,.102,-3.817]){
          rod(d*1.989,-.067,z,d*1.989,2.986,z,.052,metal);
          rod(d*r,2.957,z,0,3.646,z,.06,metal);
          rod(d*1.995,2.433,z,d*.961,3.282,z,.031,metal);
        }
        rod(d*r,2.972,5.21,0,3.676,5.21,.081,metal);
        rod(d*r,2.982,5.033,d*r,2.982,-4.594,.069,metal);
      }
      break;
    }
    case 'BrickTulips':{
      const w=L/o.count;
      for(let j=0;j<=o.count;j++){
        const x=-r+w*j,y=relief(x),mid=o.double&&j===0;
        box(x,y-.097,0,.327,1.596,.316,'#9b5137','brick');
        box(x,y+1.452,0,.409,.093,.423,'#9f9180');
        for(const d of [-1,1]){
          B.tri(p(x-.218,y+1.539,d*.226),p(x+.218,y+1.539,d*.226),p(x,y+1.661,0),white,.963);
          B.tri(p(x+d*.219,y+1.539,-.223),p(x+d*.219,y+1.539,.223),p(x,y+1.661,0),'#ada598',.963);
        }
        if(j===o.count)break;
        const v=relief(x+w),t=(y+v)/2;
        if(mid){
          box(x+w/2,t+.143,0,w,.509,.058,'#8f9995','sidings');
          box(x+w/2,t+.018,0,.095,1.311,.121,'#8d332b');
        }else box(x+w/2,t-.07,0,w,.653,.174,'#a55944','brick');
        for(const z of [.643,1.091,1.322])rod(x,y+z,0,x+w,v+z,0,.026,'#74453a');
        if(!q)continue;
        const n=Math.ceil(w/.297);
        for(let i=1;i<n;i++){
          const a=x+i*w/n,b=y+(v-y)*i/n;
          box(a,b+.641,0,.022,.696,.033,'#744339');
          loop(F,a,b+.897,.015,.091,'#9b6b40',.017,8);
          F.disk(a,b+1.341,.021,.051,'#ddb470',.865,7);
        }
      }
      break;
    }
    case 'SiteTub':{
      box(0,-.044,0,L-.278,.171,.608,metal);
      box(0,.113,0,L-.059,.104,.759,'#746354');
      for(const d of [-1,1]){
        box(d*(r-.06),.146,0,.067,.267,.788,'#8e8879');
        box(0,.113,d*.389,L-.067,.277,.057,'#73695c');
      }
      box(-.247,.182,.019,.814,.117,.417,'#938c85');
      rod(.459,.178,.13,.977,1.038,-.289,.026,wood);
      box(.455,.202,.144,.229,.11,.211,'#716255');
      break;
    }
    case 'Mortar':{
      for(const d of [-1,1]){
        rod(.481*d,-.053,.212,.481*d,.847,.212,.021,'#6b5543');
        rod(.481*d,.847,.212,.481*d,.847,-.216,.021,'#6b5543');
        rod(.481,.847,.212*d,-.481,.847,.212*d,.021,'#6b5543');
      }
      for(let i=0;i<3;i++){
        const D=B.frame(...p(.194*Math.cos(i*2.881),.093*i,.028*(i-1)),F.a+i*.499);
        D.box(0,0,0,.641,.118,.381,'#e1ddc8');
        D.box(-.066,.009,0,.098,.126,.402,'#bc5633');
      }
      break;
    }

    case 'CabShell':{
      // One side of the cab is missing. The windscreen seal and the door
      // bead meet at the rounded edge of the rusty gutter.
      const iron='#26302e',oxide='#825435',grey='#6c7d78',alum='#98a399';
      const glass='#323f43',gum='#282b27';
      box(-.084,-.085,-.027,1.658,1.454,1.396,iron);
      box(.068,.063,.029,1.709,1.381,1.419,grey);
      const seal=(g,a,z,b,h,r,c)=>{
        const vertex=([x,y])=>g.p(x,y,z);
        const t=a.map(([x,y])=>[x+b,y+h]);
        B.quad(...t.map(vertex),c,'',.936);
        if(q)for(let i=0;i<4;i++)B.rod(vertex(t[i]),vertex(t[(i+1)%4]),r,gum,6);
      };
      box(-.043,.113,.745,1.743,1.297,.067,'#71817b');
      const pane=[[-.745,.314],[-.194,.216],[-.117,1.146],[-.733,1.243]];
      seal(F,pane,.791,0,.033,.031,glass);
      box(-.447,.263,.803,.055,.967,.035,grey);
      box(.365,.216,.784,.754,1.008,.029,'#7b8986');
      if(q){
        for(const y of [.201,1.229])box(.371,y,.801,.808,.019,.016,iron);
        for(const x of [-.045,.775])box(x,.214,.799,.018,1.006,.021,iron);
        for(const y of [.269,.404,.521])box(.381,y,.805,.647,.028,.021,'#748078');
        box(.198,1.014,.823,.157,.157,.031,'#58635d');
        box(.19,1.04,.851,.034,.124,.038,'#bcc2be');
        box(.252,.324,.821,.419,.146,.019,'#455e6c');
        for(const y of [.211,.977])box(.754,y,.81,.106,.133,.037,oxide);
      }
      const A=B.frame(...p(-.902,0,0),F.a-Math.PI/2);
      A.box(.027,.024,0,1.428,1.311,.088,'#546460');
      A.box(.021,.305,.045,1.303,.93,.051,oxide);
      A.plane(-.041,.371,.078,.953,.758,iron);
      if(q){
        A.box(.474,.397,.077,.049,.718,.044,'#616760');
        for(let i=0;i<7;i++)A.box(.497-.177*i,.023,.064,.045,.243,.059,grey);
        for(const x of [-.602,.564])A.disk(x,1.178,.087,.052,'#393531',1,9);
        A.box(.027,.019,.043,1.381,.11,.14,oxide);
      }
      box(0,1.387,0,1.791,.077,1.481,alum);
      const upper=[p(-.689,1.476,-.579),p(-.14,1.476,-.552),p(-.222,1.476,.581),p(-.738,1.476,.594)];
      B.quad(...upper,glass);
      if(q){
        for(let i=0;i<4;i++)B.rod(upper[i],upper[(i+1)%4],.034,gum,6);
        for(const z of [-.634,.698])box(.283,1.462,z,1.132,.013,.024,grey);
        box(.159,1.461,-.41,.039,.037,.14,iron);
        box(.503,1.459,0,.438,.017,1.017,'#7f8e86');
      }
      box(.857,.029,0,.167,.08,1.586,oxide);
      const C=B.frame(...p(.922,0,0),F.a+Math.PI/2);
      C.plane(.037,.118,.004,1.228,1.187,'#394440');
      C.box(.064,.285,.051,.886,.721,.108,'#515e58');
      for(const d of [-1,1]){
        C.box(.573*d,.084,.03,.096,1.186,.069,d<0?'#364442':'#775942');
        C.box(.036,.677+.548*d,.036,1.289,.092,.057,'#49544d');
      }
      C.box(.032,1.217,.007,1.303,.072,.062,oxide);
      if(q){
        C.plane(.056,.373,.108,.728,.541,'#36433f');
        for(let i=0;i<5;i++)C.box(.042,.414+i*.104,.122,.662,.043,.039,'#6b7366');
        for(const x of [-.395,.424])C.disk(x,1.115,.022,.042,iron);
        rod(.977,.172,.606,1.012,.284,-.494,.037,'#764831');
        for(let j=0;j<7;j++){
          const x=.067+j*.111;
          box(x,.043+.029*Math.cos(j),.791,.072,.044,.024,oxide);
        }
      }
      break;
    }
    case 'CabSkins':{
      box(-.387,-.063,.227,1.529,.176,.982,'#3f5054');
      const A=B.frame(...p(-.033,.088,.259),F.a+.239);
      A.box(.117,0,0,1.764,.093,.847,'#72827c');
      A.box(-.357,.096,0,.416,.019,.749,'#2d393b');
      A.box(.471,.098,-.128,.48,.131,.48,'#62908a');
      const part=(x,h,t)=>p(x,h,t-h*.28);
      B.quad(part(-.893,0,-.272),part(.392,0,-.272),part(.328,.566,-.272),
        part(-.827,.566,-.272),'#4d716d');
      for(const x of [-.821,.326]){
        B.rod(part(x,.517,-.279),part(x,.948,-.278),.037,'#456565',5);
        rod(x,.104,.55,x+.281,.223,-.267,.046,'#7f5946');
      }
      B.rod(part(-.821,.949,-.281),part(.326,.946,-.28),.042,'#606d67',5);
      box(.927,.022,-.319,.423,.361,.609,'#454e45');
      if(q)for(let i=0;i<5;i++)box(.934,.088+i*.055,.002,.378,.024,.044,'#9b7959');
      break;
    }
    case 'CabPanel':{
      const R=o.fenceWidth*.47;
      box(.063,-.034,0,L-.15,.165,2*R,c);
      box(0,.097,0,L-.092,.065,1.588*R,metal);
      for(const d of [-1,1]){
        box(0,.118,d*R*.882,L-.077,.093,.054,c);
        rod(d*(r-.05),.128,.836*R,d*r,.327,-R,.035,'#694633');
      }
      if(q)for(let i=0;i<9;i++)box(.126*i-.504,.166,0,.039,.017,R*1.436,'#808a80');
      break;
    }
    case 'IronSteps':
      for(const d of [-1,1]){
        rod(.37*d,-.05,.553,.37*d,1.794,-.512,.041,'#715443');
        rod(.37*d,.026,-.495,.37*d,.186,.448,.024,'#66533c');
      }
      for(let j=0;j<6;j++){
        const y=.126+.307*j;
        box(0,y,.529-y*.585,.83,.049,.121,j===4?'#6d543e':'#8c785a');
      }
      break;
    default:return false;
  }
  return true;
}
