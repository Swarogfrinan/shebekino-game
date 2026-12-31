'use strict';

// Both street edges beyond the unfinished arches. The fronts of the
// three numbered houses and the side gates are separate surfaces.
function detailBeyondArches(context){
  const {lot,cottage,path,tree,bush,sheet,gate,panel,lamps,wire,patches}=context;
  const {put,car,poly,point}=lot;
  const apron=(x,z,u,v,width=3.12,surface='gravel')=>{
    if(surface!=='gravel')return context.apron(x,z,u,v,width,surface);
    const start=point(x,z),end=point(u,v),a=Math.atan2(u-x,v-z);
    const dx=Math.cos(a)*width/2,dz=-Math.sin(a)*width/2;
    const corner=(s,t)=>point(x+(u-x)*t+s*dx,z+(v-z)*t+s*dz);
    patches.push(['gravel',[...corner(-1,0),...corner(1,0),...corner(.986,.482),...corner(1.364,1),
      ...corner(-1.336,1),...corner(-.968,.716)],{drive:true,start,end,seed:Math.round(x*594)}]);
  };
  const fire='#aa5440',cream='#d8d1b8',ash='#a6a399',green='#34654c',sea='#307d7b';
  const low={flatRoof:true,noReturns:true},garage={garage:true,shape:'gabled',ridge:0};
  cottage(-503,1,'plumLintels','#994b36','#615e58',3.641,2.733,{brightSeams:true});
  cottage(-504,1,'ashWing','#bc7962','#716d68',2.782,1.793);
  cottage(-505,1,'mintWing','#aed3c9','#939087',2.785,.52,low);
  cottage(-506,1,'blueTransom','#ae5941','#625e58',3.608,2.801,{brightSeams:true});
  cottage(-507,1,'paleHouse','#b8ae98','#99978d',3.59,2.718,{brightSeams:true});
  cottage(-508,3,'broadFan','#b05c47','#625e56',3.576,3.051,{brightSeams:true});
  cottage(-509,3,'fourthWindow',fire,'#6c6860',3.727,.45,low);
  cottage(-510,3,'darkPorch',green,'#585d52',2.854,.46,low);
  cottage(-511,3,'cutCorners','#9a4f3d','#534f4a',2.72,.14,{...low,garage:true});
  cottage(-512,3,'tallSashes','#a65a42','#635e5b',3.72,2.98,{brightSeams:true});
  cottage(-513,3,'wideWindow','#b76146','#6c6861',3.47,.56,low);
  cottage(-514,3,'barn','#b99574','#716c62',2.43,1.207,garage);
  cottage(-515,3,'peachEnd','#a5533c','#716c62',3.683,3.415,{brightSeams:true,returns:'#c8856b'});
  cottage(-516,3,'blueLeaf',cream,'#959288',2.691,1.868,{...garage,gableColor:'#bfbbae'});
  cottage(-517,3,'roadBench','#964931','#7d796e',2.65,.267,low);

  // The concrete walk is continuous across these entrances. Vary the
  // width of the rolled-out shoulders independently of the carriageway.
  const wall=(a,b,c,d,high=1.821)=>panel('YardWall',a,b,c,d,cream,{high});
  wall(720.548,.448,724.412,.708);
  gate(729.056,.863,724.412,.708,'#8eaca1',{inset:true,rim:'#6b7b71'});
  wall(729.056,.863,732.511,.989);
  put('titWestPostBox',729.26,.905,-.048,{paint:ash,step:.348,fenceWidth:.353});
  apron(726.519,.818,725.122,9.283,3.593);
  put('titWestHeap',730.129,3.522,-.147,{step:2.689,fenceWidth:1.946,paint:'#baa37b'});
  path(727.826,.862,727.116,6.311,.796);
  const iron='#403c32';
  sheet(740.877,2.252,744.32,2.973,'#187259');
  sheet(744.32,2.973,751.949,4.211,'#1b745e');
  put('titWestArchTop',742.798,1.132,-.16,{step:3.385,paint:'#278169'});
  panel('Loops',732.581,1.075,732.14,6.277,iron);
  panel('Loops',732.14,6.277,742.493,7.237,iron,{wicket:true});
  panel('Loops',742.493,7.237,743.644,2.872,iron);
  path(742.883,2.953,741.24,8.589,.929);
  put('titWestFlowers',737.017,6.378,-.103,{step:7.414,paint:'#d37e28'});
  poly('gravel',[743.647,2.783],[748.747,3.642],[747.28,9.251],[742.035,8.635]);
  apron(745.785,3.237,744.701,12.148,3.078);
  car(745.77,5.74,2.909,'#423548','classic',{l:4.181,w:1.641,h:1.456,repaired:'#45374a'});
  panel('Laths',751.982,4.268,751.251,8.987,ash);
  panel('Laths',751.251,8.987,759.141,10.181,ash);
  panel('Laths',759.141,10.181,759.866,5.417,ash);
  gate(759.867,5.441,764.501,6.103,'#dcd8c8',{inset:true,rim:'#b5b3ab'});
  gate(764.501,6.103,770.339,7.105,'#92543e',{inset:true,rim:'#824734',mail:'#807d74'});
  apron(762.537,5.824,761.406,14.934,3.404);
  apron(767.973,6.758,766.19,15.389,3.174);
  panel('Chain',770.382,7.171,769.926,10.697,green);
  panel('Chain',769.926,10.697,778.722,12.517,green);
  panel('Chain',778.722,12.517,779.391,8.576,green);
  wall(778.356,8.322,780.117,8.633,1.98);
  gate(780.117,8.633,782.614,9.066,'#265b41',{inset:true,rim:'#1e4537'});
  gate(782.614,9.066,787.822,9.959,'#305e49',{rim:'#1e4537'});
  path(768.75,11.021,779.883,13.314,.533);
  panel('Tyres',769.271,14.235,771.769,14.662,'#44413b',{fenceWidth:.181});
  apron(784.212,9.315,784.561,18.506,4.681);
  car(784.341,11.987,3.54,'#ded9c8','wagon',{l:4.214,w:1.64,h:1.475,highTail:true});
  for(const p of [[733.662,4.702,4.331],[739.68,5.347,3.063],[751.111,13.053,9.851],
    [753.983,7.711,4.256],[758.534,7.718,3.027],[772.587,9.572,4.311],[777.239,10.347,4.687]])tree(...p);
  for(const p of [[730.225,1.474,1.341],[735.835,5.762,1.37],[741.379,4.822,1.12],[750.663,5.314,1.279],
    [755.68,8.177,1.128],[778.255,11.19,.673],[780.742,11.467,1.987]])bush(...p);

  // Far verge. The narrow grass footpath bends around the two stacks
  // of brick before meeting the worn earth beside the lean-to.
  gate(721.854,29.011,717.171,28.33,'#7c674e',{inset:true});
  sheet(717.171,28.33,710.796,27.333,'#837762');
  apron(719.633,28.608,721.087,14.25);
  apron(723.651,29.295,725.811,14.796);
  const waved=(l,b,r,f,count)=>panel('WaveRail',l,b,r,f,'#9cc6bc',{pillar:'#d8e2d9',count});
  waved(735.735,30.77,736.18,26.762,2);
  waved(736.18,26.762,726.145,25.279,5);
  waved(726.145,25.279,725.611,29.394,2);
  gate(741.839,31.799,737.604,31.166,'#325695',{inset:true,rim:'#294c77'});
  apron(739.7,31.48,741.521,17.274,3.817);
  path(736.76,31.173,737.826,25.112,.839);
  panel('Tyres',733.215,25.937,730.964,25.659,'#383835',{fenceWidth:.185});
  sheet(748.403,32.679,741.839,31.799,'#636d59');
  const pickets=(l,b,r,f,c=sea)=>panel('Picket',l,b,r,f,c);
  pickets(746.021,27.681,745.305,32.234);
  pickets(761.572,30.038,746.021,27.681);
  pickets(760.951,34.772,761.572,30.038);
  put('titWestFlowers',755.372,29.392,Math.PI-.155,{step:8.725,paint:'#d19895'});
  gate(764.505,35.484,761.055,34.907,'#326b65',{rim:'#2c564d',mail:'#674131'});
  apron(762.899,35.106,765.17,21.144,3.337);
  put('titWestPallet',762.459,30.588,Math.PI-.17,{step:1.211,fenceWidth:.888,paint:'#ba6144'});
  put('titWestPallet',762.201,31.738,Math.PI-.212,{step:1.234,fenceWidth:.917,paint:'#a8573d',short:true});
  put('titWestHeap',766.207,32.814,-.185,{step:2.782,fenceWidth:1.563,paint:'#d0c3a9',boards:true});
  put('titWestSeat',766.523,35.086,Math.PI-.163,{step:1.719,fenceWidth:.428,paint:'#36774f'});
  wall(769.172,36.121,768.007,36.028,1.846);
  const blue='#284f74';
  pickets(769.157,36.032,770.056,32.088,blue);
  pickets(770.056,32.088,778.784,33.688,blue);
  pickets(778.784,33.688,778.147,37.635,blue);
  gate(782.942,38.731,778.201,37.747,'#306197',{inset:true,rim:'#2a5289',enamel:'63'});
  apron(780.592,38.229,783.128,24.076,3.786);
  apron(785.032,39.191,787.61,24.744,3.197);
  for(const p of [[712.645,23.561,5.675],[727.869,27.363,5.802],[735.058,28.15,3.512],
    [744.123,30.392,3.73],[748.605,30.81,7.52],[751.31,29.352,3.664],[770.541,34.159,4.351],
    [775.175,35.218,3.116]])tree(...p);
  for(const p of [[715.678,26.649,1.493],[732.438,28.949,.921],[747.009,28.396,1.167],
    [759.895,31.253,1.328],[771.337,33.155,1.518],[769.391,30.61,.91],[771.33,30.968,1.43],
    [774.777,31.282,1.184],[778.252,32.253,1.299]])bush(...p);
  put('titWestFlowers',771.634,33.038,Math.PI-.164,{step:3.172,paint:'#eee6d4'});
  for(const [u,v,l] of [[722.926,5.977,2.257],[737.127,9.893,5.344],[752.234,12.684,4.163],
    [771.121,14.853,2.741],[732.396,25.316,2.241],[750.628,28.164,3.164],
    [758.742,29.385,2.362],[765.856,31.473,2.917],[776.423,33.761,3.122]]){
    put('titWestStems',u,v,-.159,{step:l});
  }
  wire.push([729.28,8.739],[764.992,13.417]);
  lamps.push([702.58,13.86,7],[734.99,19.83,6],[767.122,25.737,5]);
  detailBlueGates({...context,apron});
  // Low spots follow the outside of the bend and break at garden drives.
  const wet=(u,v)=>[u,5.74+.15945*(u-685.54)+v];
  for(const [u,len,w,d] of [[712.66,6.91,.612,1],[720.16,1.266,.405,1],[737.18,4.93,.498,1],
    [742.59,3.883,.624,1],[747.269,5.51,.815,1],[754.743,3.53,.551,1],[765.713,6.138,.487,1],
    [772.604,3.431,.521,1],[773.153,6.344,.71,-1]]){
    const pts=(l,h)=>wet(u+l*len,d*(3.092+h*w));
    poly('gravel',pts(-.027,-.316),pts(1.037,-.35),pts(.97,1.24),pts(.23,1.48),pts(-.03,.82));
    poly('puddle',pts(0,.35),pts(.197,.05),pts(.58,.13),pts(.94,0),pts(1,.472),
      pts(.894,.82),pts(.72,.659),pts(.462,1.06),pts(.24,.757),pts(.049,.91));
  }
}

function drawBranchFace(B,F,L,H,q,m,{window,rod,chimney,door,arc}){
  const {p,box,plane,post}=F,k=m.tit,r=L/2;
  const white='#e8e4d7',oyster='#d8d1bc',slate='#6d6a64',zinc='#b5b7b0';
  const green='#31594a',rust='#87503e',shade='#5a4438',red='#a85a40',blue='#315a8a';
  const plate=(x,y,n)=>{
    box(x,y,.089,.323,.224,.036,'#e1e3d8');
    plane(x,y+.005,.111,.301,.214,'white',n,1);
    if(q>1)for(const d of [-1,1])box(x+d*.147,y+.108,.116,.013,.014,.017,slate);
  };
  const relief=(x,y,w,h,wood,tint=white,n=5)=>{
    window(x,y,w,h,tint,true,n);
    if(!q)return;
    for(const d of [-1,1]){
      box(x+d*(w/2-.022),y,.077,.055,h,.046,wood);
      box(x+d*(w/2+.102),y+h-.145,.073,.117,.259,.138,tint);
      for(let j=0;j<3;j++)
        box(x+d*(w/2-.046),y-.268+.058*j,.102,.127+.082*j,.052,.149,tint);
    }
    box(x,y,.077,.053,h,.053,wood);
    box(x,y+h*.675,.086,w,.063,.056,wood);
    box(x,y+.027,.087,w,.047,.045,wood);
    if(q>1)for(let j=-2;j<=2;j++)box(x+j*w*.211,y+h+.197,.132,.029,.064,.017,oyster);
  };
  const hipVent=(w,h,board,base=.81)=>{
    // Small triangular attic window projects from the ridge. Its cheeks
    // run into the hip so that the light gap changes when approached.
    const tip=H+m.pitch+.341,slope=Math.min(r,m.depth/2),z=-slope*base;
    const a=tip-h;
    B.tri(p(-w/2,a,z),p(w/2,a,z),p(0,tip,z),board,.831);
    for(const d of [-1,1]){
      const x=d*(w/2+.13);
      B.quad(p(x,a-.08,z+.157),p(0,tip+.05,z+.157),
        p(0,tip-.153,-slope-.34),p(x,a,-slope-.34),m.roof,'',d===1?.767:1.04);
      rod(x,a-.109,z+.169,0,tip+.05,z+.169,.055,zinc);
    }
    plane(0,a+.052,z+.038,w*.314,h*.494,'#352f27');
    if(q)for(let j=0;j<7;j++)box(0,a+.051+j*h*.065,z+.065,w*.327,.029,.045,board);
  };
  if(drawBlueGateFace(B,F,L,H,q,m,{window,rod,chimney,door,arc,plate,relief,hipVent}))return true;
  const ridgeStrip=(d,c,start,end,w)=>{
    const t=Math.min(r,m.depth/2);
    const pt=(i,f)=>p(d*(r-t*f-i),H+.135+m.pitch*f,-t*f+.077);
    B.quad(pt(0,start),pt(w,start),pt(w,end),pt(0,end),c,'',1);
  };
  switch(k){
    case 'mintWing':
      window(.464,1.55,1.106,.84,'#bdc9b8',false,2);
      for(const d of [-1,1])rod(d*(r-.123),2.388,.085,d*(r-.123),2.566,.736,.041,slate);
      B.quad(p(-r,2.553,.814),p(r,2.553,.814),p(r,H+.08,-.355),p(-r,H+.08,-.355),'#888982','',1);
      box(0,2.501,.811,L,.064,.071,zinc);
      break;
    case 'ashWing':
      window(-1.032,1.054,1.14,1.068,oyster,false,3);
      door(1.811,.051,1.126,2.088,red,'#966a40');
      break;
    case 'plumLintels':
      plane(0,-.441,.022,L,1.071,'#613c31');
      for(const x of [-r+.153,r-.159,1.774]){
        box(x,.24,.036,.286,3.257,.081,'#773d36');
        if(q)for(let i=0;i<8;i++)box(x,.433+i*.382,.089,.299,.127,.048,'#864c42');
      }
      for(const [j,x] of [-2.919,-1.099,.719,2.987].entries())
        relief(x,1.083,j===3?.877:1.031,1.659,shade,white,[1,5,4,0][j]);
      if(q){
        for(let i=0;i<3;i++)box(0,H-.357+i*.078,.033,L,.046,.078,'#bf795a');
        rod(r-.316,.767,.143,r-.316,3.598,.144,.032,'#673d34');
      }
      chimney(-1.356,-3.681,2.838,'#91392a');
      break;
    case 'blueTransom':
      for(let i=0;i<3;i++){
        const x=(i-1)*2.281;
        relief(x,1.106,1.256,1.613,white,white,4-i);
        plane(x,2.241,.077,1.203,.387,'#506a7b');
        if(q){
          box(x,2.623,.091,1.262,.053,.041,white);
          box(x,2.227,.092,1.258,.048,.045,white);
          for(const d of [-1,1])box(x+d*.266,1.118,.095,.044,1.514,.039,white);
        }
      }
      box(r-.361,1.974,.081,.271,.192,.032,'#d7d4be');
      ridgeStrip(-1,'#c7c9c4',.113,.842,.689);
      ridgeStrip(1,'#bbbcb0',.522,.794,.288);
      chimney(1.793,-3.808,2.764,rust);
      break;
    case 'paleHouse':
      for(const x of [-2.352,-.006,2.374]){
        window(x,1.147,1.06,1.603,white,false,x<0?1:6);
        box(x,2.811,.074,1.476,.181,.113,'#dbd6c6');
        if(q)for(const d of [-1,1])box(x+d*.537,2.653,.095,.119,.182,.128,'#dfd9c9');
      }
      for(let j=0;j<3;j++)ridgeStrip(j===2?1:-1,['#77766d','#adafa5','#666459'][j],
        [.101,.322,.314][j],[.32,.831,.724][j],[.29,.54,.24][j]);
      if(q){
        const y=H-.507;
        rod(-r-.083,y,.102,2.81,y,.102,.018,'#52483c');
        rod(2.81,y,.102,3.103,y-.18,.102,.019,'#51473c');
        rod(3.103,y-.18,.102,3.125,1.413,.098,.017,'#51473c');
        box(-r+.322,1.519,.115,.346,.43,.207,'#818480');
        box(-r+.322,1.673,.222,.153,.102,.016,'#383935');
        for(const x of [-2.183,-1.594]){
          post(x,H+1.12,-2.698,.091,1.873,'#dedfd8');
          post(x,H+2.982,-2.698,.131,.089,slate);
        }
      }
      break;
    case 'broadFan':
      box(0,.841,.025,L,.239,.062,'#c68f5f');
      for(let j=-1;j<=1;j++){
        relief(2.228*j,1.207,1.339,1.584,shade,white,j+5);
        if(q)for(const d of [-1,1])box(2.228*j+.379*d,1.215,.103,.041,1.508,.046,white);
      }
      hipVent(1.469,.985,'#6c5342',.811);
      chimney(-.968,-4.852,3.126,'#a04536');
      if(q)orchardAntenna(F,1.651,H+1.828,-3.062);
      break;
    case 'fourthWindow':
      relief(.085,1.207,.826,1.581,shade);
      if(q)for(let j=0;j<12;j++)box(-r+.106,.525+j*.238,.078,.208,.069,.154,'#bc6b50');
      break;
    case 'darkPorch':
      plane(0,.213,.043,L,2.553,green,'fluted');
      for(const d of [-1,1])box(d*(r-.068),.044,.061,.084,H-.084,.133,shade);
      box(0,H-.092,.24,L+.211,.113,.64,'#466048');
      plate(-r+.329,1.932,'59');
      break;
    case 'cutCorners':{
      door(0,.08,L-.44,2.31,shade,'#305943');
      for(const d of [-1,1])for(const y of [.649,1.817]){
        const x=d*(L-.441)*.249,w=.578,t=.457;
        const pts=[[-w,-t+.109],[-w+.12,-t],[w-.12,-t],[w,-t+.109],[w,t-.109],[w-.12,t],[-w+.12,t],[-w,t-.109]];
        for(let j=0;j<8;j++){
          const [a,b]=pts[j],[c,f]=pts[(j+1)%8];
          rod(x+a,y+b,.163,x+c,y+f,.163,.028,'#dfdecb');
        }
      }
      box(0,H-.097,.233,L+.223,.171,.599,'#493f36');
      break;
    }
    case 'tallSashes':
      for(const [i,x] of [-3.47,-1.195,1.133,3.412].entries())
        relief(x,1.127,1.008,1.761,i<2?shade:white,white,[4,3,6,2][i]);
      box(0,H-.372,.046,L,.061,.088,'#c27a5c');
      if(q)orchardAntenna(F,-1.349,H+1.622,-3.466);
      chimney(2.623,-4.567,2.344,red);
      break;
    case 'wideWindow':
      window(-.181,1.153,1.364,1.718,white,false,5);
      plate(-r+.236,2.484,'61');
      if(q){
        for(let j=0;j<3;j++)box(-r+.147,H-.194*j-.289,.033,.269,.093,.069,'#8e4432');
        for(const d of [-1,1])rod(.945+d*.241,.038,.973,1.115+d*.241,3.584,.151,.049,'#8a6c4a');
        for(let j=1;j<=10;j++){
          const k=j/11;
          rod(.718+.17*k,.034+3.546*k,.972-.822*k,1.192+.17*k,.034+3.546*k,.972-.822*k,.037,'#a18a69');
        }
      }
      break;
    case 'peachEnd':
      for(let j=-1;j<=1;j++)relief(j*2.569,1.108,1.124,1.701,shade,white,6-Math.abs(j)*3);
      hipVent(1.921,1.206,'#355349',.813);
      for(const x of [-r+.18,r-.173]){
        box(x,.412,.035,.275,H-.494,.091,'#bf7b5c');
        if(q)for(let j=0;j<9;j++)box(x,.438+.323*j,.069,.318,.118,.121,'#ae6349');
      }
      chimney(1.727,-5.012,3.068,'#9b533b');
      break;
    case 'blueLeaf':
      door(-.058,.068,L-.712,2.201,shade,blue);
      box(.017,H-.293,.128,L-.166,.141,.231,'#dfdcca');
      if(q){
        box(.064,1.002,.145,.263,.093,.065,'#445056');
        for(let i=0;i<3;i++)box(.915,H+.244+i*.092,.045,.346,.062,.047,'#686358');
      }
      break;
    case 'roadBench':
      for(const d of [-1,1])post(d*(r-.084),-.088,1.143,.041,2.572,'#5a5146');
      B.quad(p(-r-.198,H-.266,1.247),p(r+.198,H-.266,1.247),p(r+.198,H+.113,-.439),
        p(-r-.198,H+.113,-.439),'#a6a296','',1);
      box(0,H-.343,1.193,L+.397,.089,.109,'#6b6c68');
      if(q)for(let j=0;j<24;j++){
        const x=(j/23-.5)*(L+.327);
        rod(x,H-.253,1.234,x,H+.125,-.412,.023,'#b7b9af');
      }
      break;
    default:return false;
  }
  return true;
}

function drawBranchProp(B,F,o,q,rod,relief,k){
  if(drawBlueGateProp(B,F,o,q,rod,relief,k))return true;
  const {p,box,plane,post}=F,{paint,step:L}=o,r=L/2;
  switch(k){
    case 'PostBox':
      box(0,-.116,0,L,2.008,.353,'#d3cbb6');
      box(0,1.874,0,L+.046,.086,.421,'#817765');
      box(0,1.103,.207,.284,.426,.161,paint);
      box(0,1.449,.29,.206,.038,.019,'#514c43');
      if(q)for(let i=0;i<4;i++)box(0,1.138+.026*i,.292,.147,.009,.014,'#6c6862');
      break;
    case 'Loops':{
      const n=Math.max(2,Math.round(L/1.738)),span=L/n;
      for(let j=0;j<=n;j++){
        const x=-r+j*span,y=relief(x);
        post(x,y-.124,.016,.034,1.322,paint);
        if(j===n)break;
        const top=relief(x+span);
        for(const h of [.149,.821])rod(x,y+h,0,x+span,top+h,0,.022,paint);
        if(o.wicket&&j===n-1)rod(x,y+.149,.026,x+span,top+.822,.026,.027,paint);
        const m=q?6:3;
        for(let i=0;i<m;i++){
          const start=x+i*span/m,end=start+span/m,base=relief(start);
          rod(start,base+.14,0,start,base+.943,0,.014,paint);
          const pt=(t,s)=>p((start+end)/2+(end-start)*.493*Math.cos(t),base+s+.132*Math.sin(t),.006);
          const seg=q?7:2;
          for(let a=0;a<seg;a++)B.rod(pt(Math.PI*a/seg,.933),pt(Math.PI*(a+1)/seg,.933),.017,paint,4);
          if(q>1&&i%2===0)for(let a=0;a<10;a++)
            B.rod(pt(Math.PI*a/5,.601),pt(Math.PI*(a+1)/5,.601),.012,paint,4);
        }
      }
      break;
    }
    case 'Chain':{
      const n=Math.ceil(L/2.158),c=o.mesh||'#3f6350',high=o.high||1.043;
      for(let i=0;i<=n;i++){
        const x=-r+L*i/n;
        post(x,relief(x)-.098,0,.039,high+.219,paint);
      }
      for(const h of o.mesh?[.054,high-.024,high+.082]:[.054,1.086])
        rod(-r,relief(-r)+h,0,r,relief(r)+h,0,.026,c);
      const gap=q>1?.182:.293;
      for(let x=-r-.765;x<r;x+=gap){
        const a=Math.max(x,-r),b=Math.min(x+.755,r);
        if(a+.018>b)continue;
        for(const dir of [-1,1]){
          const y=t=>relief(t)+.05+high*.5+dir*((t-x)/.755-.5)*high;
          rod(a,y(a),0,b,y(b),0,q>.5?.009:.013,c);
        }
      }
      break;
    }
    case 'ArchTop':{
      const n=q?16:8,curve=t=>2.474+.89*Math.sin(t*Math.PI);
      const pos=(i,v)=>p(-r+i*L/n,curve(i/n),v);
      for(let i=0;i<n;i++){
        B.quad(pos(i,1.783),pos(i+1,1.783),pos(i+1,-1.647),pos(i,-1.647),paint,'',.754+.27*Math.sin(i*Math.PI/n));
        for(const z of [-1.612,.037,1.784])
          B.rod(pos(i,z),pos(i+1,z),.026,'#274c37',5);
        if(q&&!(i%2))B.rod(pos(i,1.783),pos(i,-1.647),.022,'#69a285',4);
      }
      for(const d of [-1,1]){
        const x=d*(r-.04);
        post(x,.122,1.631,.044,2.376,'#38654a');
        rod(x,2.422,1.638,x,2.463,-1.574,.052,'#284537');
        rod(x,1.98,1.632,x,2.425,1.077,.027,'#2c5037');
      }
      break;
    }
    case 'Heap':{
      const n=q?15:8,h=o.boards?.843:.723;
      const pos=(i,d)=>{
        const a=i*2*Math.PI/n,dist=1-.773*d;
        return p(r*dist*Math.cos(a),d?h*(.765+.118*Math.sin(3.127*i)):-.146,
          o.fenceWidth*.521*dist*Math.sin(a));
      };
      for(let i=0;i<n;i++){
        B.quad(pos(i,0),pos(i+1,0),pos(i+1,1),pos(i,1),paint,'',.938+.106*Math.sin(i*2.581));
        B.tri(pos(i,1),pos(i+1,1),p(.049,h,.096),paint,1.074);
      }
      if(o.boards){
        for(let j=0;j<3;j++){
          box(0,j*.171,-.77,L,.149,.065,'#907458');
          for(const d of [-1,1])box(d*(r-.068),j*.171,0,.071,.149,1.583,'#877256');
        }
        for(const d of [-1,1])for(const t of [-1,1])box(d*(r-.14),-.13,t*.627,.069,.721,.079,'#786349');
      }
      break;
    }
    case 'Pallet':{
      const y=o.short?.773:1.021;
      for(const d of [-1,1])box(d*.429,-.043,0,.143,.221,.893,'#7c573c');
      box(0,.122,0,L+.053,.053,.936,'#ae9063');
      box(0,.176,0,L,y-.176,.833,paint);
      if(q>1){
        const n=o.short?7:10,t=(y-.176)/n;
        for(let i=0;i<n;i++)for(let j=0;j<5;j++){
          const x=(j-2)*L/5,c=['#be6846','#a2543e','#bb623d','#af5c41'][(i*3+j*5+i*j)%4];
          box(x,.178+t*i,.424,L/5-.011,t-.008,.061,c);
          if(j<4)for(const d of [-1,1])box(d*(r+.004),.178+t*i,(j-1.5)*.212,.024,t-.009,.205,c);
        }
      }
      if(q){
        for(const d of [-1,1]){
          plane(0,.177,d*.422,L,y-.177,paint,'brick');
          box(d*.362,.171,0,.037,y-.157,.869,'#65544b');
          box(d*.291,y+.012,.004,.137,.047,.963,'#987454');
        }
        for(let j=0;j<4;j++)box(.097,y+.073+j*.016,-.163+j*.086,L-.137,.024,.153,j%2?'#736249':'#54504a');
        for(let j=0;j<3;j++)box(-.309+j*.299,y-.019,.278,.276,.089,.129,j===1?'#a4624d':'#874133');
      }
      break;
    }
    case 'Seat':
      for(const d of [-1,1]){
        for(const s of [-1,1])post(d*(r-.282),-.093,.149*s,.032,.533,'#3b4839');
        rod(d*(r-.282),.381,-.154,d*(r-.282),.913,-.244,.031,'#404936');
        box(0,.398,.095*d,L,.053,.174,paint);
        box(0,.626+.067*d,-.203,L,.108,.053,paint);
      }
      break;
    case 'Flowers':
      if(q)for(let i=0;i<L*(q>1?12:6);i++){
        const x=(i*.618034%1)*L-r,t=.123*Math.cos(2.41*i),y=relief(x);
        const h=.327+.151*Math.cos(i*3.481),dx=.061*Math.cos(i*1.751);
        B.tri(p(x-.081,y-.082,t),p(x+.051,y-.073,t+.08),p(x+dx,y+h,t),'#4a602d',.872);
        B.tri(p(x,y+.031,t-.072),p(x,y+.08,t+.142),p(x+dx,y+h-.014,t),'#677038',1);
        for(let j=0;j<3;j++){
          const a=j*2.094,d=dx+.044*Math.cos(a),v=t+.043*Math.sin(a);
          B.tri(p(x+d,y+h+.047,v),p(x+d+.052,y+h+.038,v+.036),p(x+dx,y+h-.019,t),
            paint,1+.177*Math.cos(i*.924+j));
        }
      }
      break;
    default:return false;
  }
  return true;
}
