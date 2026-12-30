'use strict';

// The bend approaching the old junction. Several lean-tos share a
// roofline on the plan but have separate heights and differently set doors.
function detailBlueGates(context){
  const {lot,cottage,path,tree,bush,sheet,gate,panel,lamps,wire,apron}=context;
  const {put,poly}=lot;
  const brick='#a9583c',clay='#b76647',iron='#66635f',silver='#a7aaa6';
  const pine='#2b604a',leaf='#36765e',spruce='#28634a',sea='#549d96',blue='#2b5594';
  const hip={brightSeams:true},low={flatRoof:true,noReturns:true},garage={...low,garage:true};
  const mould={...hip,plastered:true},wing={...low,plastered:true};
  cottage(-518,1,'twin134','#ab593a','#797771',3.529,2.721,hip);
  cottage(-519,1,'brickLeaf','#9b4d38','#494d46',2.867,.33,garage);
  cottage(-520,1,'appleTree',brick,'#706c65',3.624,2.801,hip);
  cottage(-521,1,'appleWing',brick,'#aaa9a1',3.741,1.821,
    {shape:'gabled',ridge:0,gableColor:'#bfb395',noReturns:true});
  cottage(-522,1,'ivoryLeaf','#c3beae','#534f4a',2.778,.21,garage);
  cottage(-523,1,'skyTrim','#a75539',silver,3.456,2.418,{...hip,metalStep:.68});
  cottage(-524,1,'skyExtension','#a6533d','#918a7f',3.435,.28,low);
  cottage(-525,1,'kitchen134',brick,iron,2.947,.68,low);
  cottage(-526,1,'blueShed','#477490','#73756f',2.884,1.617,
    {shape:'gabled',ridge:0,gableColor:'#477490',garage:true});
  cottage(-527,3,'redRender','#777c65','#6e6c63',3.696,3.043,mould);
  cottage(-528,3,'renderWing','#83846b','#615745',3.528,.29,wing);
  cottage(-529,3,'creamRender','#7b7765','#64615a',3.581,2.89,mould);
  cottage(-530,3,'creamWing','#887762','#817e75',3.518,.148,wing);
  cottage(-531,3,'steepGarage','#bab7a3','#705444',2.611,.01,garage);
  cottage(-532,3,'orchardWalk',clay,'#73716c',3.606,2.821,hip);

  const laths=(l,b,r,f,c)=>panel('Laths',l,b,r,f,c);
  const seat=(x,z,a,c,step=1.584)=>put('titWestSeat',x,z,a,{step,paint:c,fenceWidth:.428});
  const mailbox=(x,z,a,paint,pair=false)=>put('titWestLetter',x,z,a,
    {step:pair?.67:.382,fenceWidth:.191,paint,pair});
  // 134. The low fence ends before the sheet metal gates. The post box
  // is attached to a separate thin post, not to the garden fence.
  sheet(787.822,9.959,790.394,12.027,pine);
  laths(790.393,12.089,789.956,14.831,sea);
  laths(789.956,14.831,797.226,15.891,sea);
  laths(797.226,15.891,797.611,13.114,sea);
  mailbox(793.276,15.529,-.144,'#88b7b2');
  seat(798.198,15.856,-.134,'#645a4f',1.392);
  put('titWestIronCover',792.967,16.305,-.153,{step:.66});
  gate(796.72,12.986,801.813,13.669,pine,{inset:true,rim:'#295241',mail:'#2b593e'});
  put('titWestLeanRoof',798.523,11.347,-.142,{step:2.739,paint:'#878982'});
  apron(799.948,13.486,798.796,20.617,3.148);
  apron(803.799,13.99,802.371,21.115,3.142);
  sheet(805.782,14.255,807.223,14.47,'#286842');
  path(806.681,14.406,806.118,17.625,.871);
  put('titWestTarp',803.687,20.216,-.192,{step:.862,paint:'#405984',fenceWidth:.618});
  for(const [x,z,len,tint] of [[805.831,20.852,2.146,'#bd5940'],[808.313,21.176,2.69,'#e1ba4a'],
    [810.411,21.664,1.511,'#dedccb']]){
    put('titWestFlowers',x,z,-.159,{step:len,paint:tint});
    put('titWestStems',x+.123,z+.271,-.159,{step:len});
  }
  // The concrete slabs run across both gravel drives. A short tile
  // path turns into the green wicket next to the vegetable garden.
  laths(807.135,14.421,806.619,17.02,spruce);
  laths(806.619,17.02,815.659,18.469,spruce);
  laths(815.659,18.469,816.172,15.337,spruce);
  seat(814.844,18.36,-.16,'#807863',1.205);
  poly('pavers',[815.651,18.366],[816.557,15.123],[818.164,15.396],
    [817.609,18.794],[817.342,19.653],[815.223,19.32]);
  gate(817.009,15.275,819.486,15.693,leaf,{inset:true,rim:'#245a44'});
  apron(821.359,16.083,820.138,23.857,3.197);
  sheet(823.582,16.352,824.297,16.601,'#908c82');
  // 138, burgundy pickets and a sheet fence beyond the entrance.
  const wine='#8c4c41';
  laths(824.133,16.601,823.624,20.064,wine);
  laths(823.624,20.064,832.855,21.643,wine);
  laths(832.855,21.643,833.243,18.047,wine);
  put('titWestOffcuts',832.531,20.879,-.181,{paint:'#86857b',step:1.04,fenceWidth:.414});
  gate(833.145,17.999,838.008,18.783,'#813738',{inset:true,mail:'#b99539',rim:'#653334'});
  sheet(838.008,18.783,840.249,19.169,'#94958e');
  apron(836.165,18.632,835.431,26.101,3.419);
  for(const p of [[788.749,12.186,7.844],[791.398,17.693,2.428],[805.307,15.991,4.117],
    [808.632,15.414,5.451],[812.638,16.397,4.04],[825.641,18.618,3.598]])tree(...p);
  for(const p of [[791.147,13.697,.78],[795.937,14.175,.93],[803.097,19.851,1.472],
    [805.184,19.787,1.997],[807.419,16.339,1.114],[809.714,16.393,.839],[824.42,19.25,1.31],
    [828.429,19.5,1.331],[830.128,18.995,1.416],[831.317,19.784,.926]])bush(...p);
  for(const [u,v,l,c] of [[793.815,14.918,4.252,'#dec15b'],[825.498,19.768,2.836,'#ad3f3c'],
    [828.451,20.255,2.463,'#ecdbbc'],[830.719,20.548,1.659,'#bf5162']])
    put('titWestFlowers',u,v,-.159,{step:l,paint:c});

  // 65 and the blue gate across the road. The rendered walls stop where
  // the single storey extensions begin; the left bays are visibly wider.
  const neutral='#69846f',navy='#28518c';
  sheet(787.018,39.461,788.638,38.914,neutral);
  laths(788.585,38.966,789.348,35.059,'#44805d');
  laths(789.348,35.059,801.384,37.204,'#44805d');
  laths(801.384,37.204,800.61,41.104,'#44805d');
  mailbox(790.058,34.648,Math.PI-.177,'#96aa91',true);
  gate(805.613,41.757,800.513,41.123,neutral,{inset:true,rim:'#497456',mail:'#426c48'});
  sheet(805.613,41.757,809.741,42.254,'#577762');
  apron(803.012,41.48,804.496,27.807,3.54);
  const mesh=(l,b,r,f)=>panel('Chain',l,b,r,f,'#477daa',{mesh:'#497798',high:.824});
  mesh(809.767,42.238,810.441,38.089);
  mesh(810.441,38.089,821.624,39.681);
  mesh(821.624,39.681,820.813,43.917);
  gate(825.216,44.475,820.786,43.938,blue,{inset:true,rim:'#20416a',oval:true});
  put('titWestBlueAwning',822.025,43.669,Math.PI-.151,{step:2.043,paint:'#387cbd'});
  put('titWestLetter',824.523,44.223,Math.PI-.143,{paint:navy,step:.348,mounted:true});
  seat(823.377,42.926,Math.PI-.143,'#467257',1.588);
  put('fir',821.773,41.309,0,{height:2.273,width:.655});
  apron(826.917,44.793,828.627,31.011,3.861);
  path(824.498,44.126,826.234,31.113,.987);
  sheet(828.884,45.004,830.142,44.339,'#72796a');
  const pointed=(l,b,r,f)=>panel('Picket',l,b,r,f,'#45745a');
  pointed(830.143,44.318,830.735,41.111);
  pointed(830.735,41.111,840.712,42.741);
  pointed(840.712,42.741,840.149,45.978);
  for(const p of [[793.775,37.565,7.833],[799.867,36.211,3.448],[812.547,39.623,4.418],
    [816.948,40.377,3.676],[814.344,36.392,2.669],[819.785,37.475,3.104],[831.707,42.722,5.984],
    [836.799,44.328,3.38]])tree(...p);
  for(const p of [[790.904,36.044,1.232],[791.978,36.197,1.219],[796.748,37.91,.891],
    [798.426,37.932,1.124],[810.984,39.371,1.227],[814.27,40.482,1.287],
    [819.977,40.26,.727],[831.914,40.075,1.496],[833.121,40.177,1.31],
    [836.231,41.265,.951],[838.736,41.942,1.229]])bush(...p);
  for(const [x,z,len] of [[789.758,34.136,1.354],[794.826,36.55,7.193],[816.142,39.427,9.236],
    [830.463,40.416,3.12],[836.463,41.284,5.641],[793.871,18.461,3.362]])
    put('titWestStems',x,z,-.159,{step:len});
  wire.push([804.256,20.402],[840.377,26.192]);
  lamps.push([800.91,31.59,4]);
  detailIceberg(context);

  // Long shallow wheel ruts collect water in separate pools. The near
  // shoulder stays dry at the entrances to the two apple orchards.
  for(const [u,len,w,d] of [[776.628,5.179,.458,1],[782.256,9.822,1.994,1],
    [786.596,3.504,.821,-1],[812.414,8.361,1.442,1],[830.881,5.42,1.17,-1]]){
    const pts=(l,h)=>{
      const x=u+len*l,z=x<826.67?5.74+.15945*(x-685.54):28.25+.14317*(x-826.67);
      return [x,z+d*(3.073+w*h)];
    };
    poly('gravel',pts(-.07,-.15),pts(1.037,-.138),pts(1.08,.96),pts(.537,1.254),pts(-.091,.63));
    poly('puddle',pts(0,.27),pts(.268,.06),pts(.412,.094),pts(.545,-.015),pts(.936,.108),
      pts(1,.476),pts(.818,.76),pts(.655,.708),pts(.591,1.01),pts(.404,.862),pts(.276,.49),pts(.105,.531));
  }
}

function drawBlueGateFace(B,F,L,H,q,m,{window,rod,chimney,door,plate,relief,hipVent}){
  if(drawBypassHouse(B,F,L,H,q,m,{window,rod,chimney,door,relief,hipVent}))return true;
  const {p,box,plane,post}=F,r=L/2,k=m.tit;
  const white='#ede9dd',cream='#dcd7c2',powder='#80b7cc',rust='#914737',ink='#45433b',zinc='#acafa8';
  const loop=(x,y,n=15)=>{
    for(let i=0;i<n;i++){
      const point=j=>[x-.185*Math.cos(2*Math.PI*j/n),y-.251*Math.sin(2*Math.PI*j/n),.215+.041*j/n];
      rod(...point(i),...point(i+1),.012,ink);
    }
    rod(x-.186,y,.212,x-.448,H+.057,.136,.014,ink);
  };
  const course=(w,y,c,depth=.104)=>{
    box(0,y,.041,w,.066,depth,c);
  };
  const corner=(x,y,h)=>{
    box(x,y,.042,.261,h,.085,'#bf7259');
    if(q)for(let j=y+.197;j<y+h-.145;j+=.292)box(x,j,.057,.342,.115,.122,'#d58c78');
  };
  const broad=(x,clr)=>{
    window(x,1.008,1.862,1.624,clr,false,5);
    if(q){
      box(x,1.03,.095,.082,1.593,.074,white);
      box(x,2.669,.091,2.136,.122,.18,clr);
      for(const d of [-1,1])box(x+d*.939,1.006,.095,.067,1.619,.075,white);
    }
  };
  switch(k){
    case 'twin134':
      for(const x of [-1.352,1.295]){
        window(x,1.121,1.262,1.364,white,false,x<0?2:4);
        if(!q)continue;
        box(x,1.123,.091,.072,1.353,.052,white);
        box(x,2.539,.112,1.658,.119,.131,white);
        box(x,2.663,.097,1.574,.052,.091,cream);
        for(const d of [-1,1]){
          box(x+d*.641,2.411,.108,.152,.118,.074,cream);
          box(x+d*.648,.921,.09,.139,.118,.121,cream);
          if(q>1)for(let j=0;j<4;j++)box(x+d*(.18+.107*j),1.163,.066,.013,1.21,.012,'#ccccba');
        }
      }
      plate(r-.432,H-.811,'134');
      chimney(-.598,-4.579,3.407,'#b2c6af');
      if(q){
        loop(r-.544,H-.373);
        orchardAntenna(F,.615,H+2.406,-3.827);
        rod(r-.587,H-.106,.12,r-.588,H+.916,.038,.022,ink);
      }
      break;
    case 'kitchen134':
      window(.332,1.131,.756,1.118,cream,false,2);
      break;
    case 'brickLeaf':
    case 'ivoryLeaf':{
      const pale=k==='ivoryLeaf',w=L-(pale?.616:.793),h=pale?2.301:2.318;
      const trim=pale?'#aca48e':'#654f41',leaf=pale?'#286047':'#26533e';
      door(0,.085,w,h,trim,leaf);
      box(0,h+.062,.086,w+.31,.139,.221,trim);
      box(0,H-.145,.157,L+.144,.16,.443,pale?'#89867c':'#383e38');
      box(0,H-.099,.369,L+.268,.084,.173,pale?'#6c6862':'#515249');
      if(!q)break;
      for(const d of [-1,1]){
        box(d*(w*.5+.047),0,.066,.105,h+.096,.129,pale?cream:ink);
        rod(d*(r-.155),H-.226,.122,d*(r-.155),H-.11,.61,.039,ink);
        if(pale)rod(d*(r-.261),H-.143,.341,d*(r-.018),H-.364,.153,.045,trim);
        else box(d*w*.25,.145,.131,w*.487,h-.115,.026,leaf);
      }
      for(let j=-r+.014;j<r;j+=.134)rod(j,H+.081,-.11,j,H+.042,.526,.025,pale?zinc:'#65655b');
      box(.15,1.071,.177,.14,.054,.06,ink);
      break;
    }
    case 'appleTree':
      for(let j=-1;j<=1;j++)relief(j*2.045,1.163,1.033,1.621,white,white,j+5);
      course(L,H-.312,'#ca7351');
      chimney(-.481,-4.668,3.095,'#9b5442');
      break;
    case 'appleWing':
      relief(-.035,1.164,.929,1.6,white,white,3);
      box(-r-.052,0,.063,.278,H-.208,.182,m.color);
      break;
    case 'skyTrim':
      for(const d of [-1,1]){
        const x=d*1.322;
        relief(x,1.064,1.042,1.483,white,powder,d+3);
        if(q){
          box(x,2.798,.145,1.209,.09,.117,powder);
          box(x,2.06,.105,1.032,.053,.041,white);
        }
      }
      for(const d of [-1,1])box(d*(r-.115),.458,.038,.193,H-.634,.094,'#bd6d52');
      post(.183,H+2.31,-3.638,.069,.658,'#635a4e');
      post(.183,H+2.921,-3.638,.105,.069,ink);
      if(q){
        const rise=m.pitch/Math.min(m.depth/2,r);
        for(let j=1;j<=4;j++)for(const d of [-1,1]){
          const x=j*.64;
          rod(d*x,H+.105,.121,d*x,H+.111+rise*(r-x),x-r,.021,'#d7d9d4');
        }
      }
      break;
    case 'skyExtension':
      relief(-.17,1.054,.873,1.394,white,powder,1);
      box(0,H-.329,.067,L+.158,.106,.166,cream);
      box(-r-.03,.041,.045,.243,H-.325,.166,m.color);
      plane(r-.359,1.418,.062,.371,.507,'#cfb397');
      plate(r-.326,2.328,'138');
      chimney(r-.431,-2.324,.916,rust);
      if(q){
        for(let i=0;i<11;i++){
          const x=-r+.132+i*.216,y=H-.382-.048*Math.cos(i*1.812);
          plane(x,y-.071,.061,.225,.109,i%2?'#b98068':'#be9178');
        }
        rod(.392,H-.241,.078,.164,2.901,.079,.012,'#764638');
        rod(.164,2.901,.079,.216,2.704,.08,.011,'#764638');
      }
      break;
    case 'blueShed':
      plane(0,.172,.051,L-.18,H-.351,'#44748c','fluted');
      window(-.217,H+.352,.59,.63,cream,false,6);
      if(q)orchardAntenna(F,.89,H+.717,-2.387);
      break;
    case 'redRender':
    case 'creamRender':{
      const salmon=k==='redRender',trim=salmon?'#ce8370':white,step=salmon?2.333:2.159;
      corner(r-.14,.427,H-.511);
      corner(-r+.141,.427,H-.511);
      box(0,.558,.045,L,.301,.104,salmon?'#ad5850':'#94654d');
      course(L,.859,salmon?'#a7c7ac':'#cdc4a4');
      course(L,H-.329,trim);
      for(let j=-1;j<=1;j++){
        relief(j*step,1.132,1.092,1.682,white,trim,j+4);
        if(!q)continue;
        if(!salmon)box(j*step,3.142,.091,1.304,.106,.163,white);
        box(j*step,2.232,.101,1.024,.071,.047,white);
      }
      if(salmon){
        chimney(-1.248,-3.365,3.088,'#99b69a');
        for(const d of [-1,1])post(-1.248+d*.124,H+3.156,-3.335,.06,.648,'#928b7b');
      }else{
        hipVent(1.583,1.008,'#295843',.801);
        chimney(1.465,-4.398,2.874,'#674c40');
        chimney(-1.592,-4.811,2.925,'#795a49');
        if(q)orchardAntenna(F,.482,H+2.238,-4.417);
      }
      break;
    }
    case 'renderWing':
    case 'creamWing':{
      const salmon=k==='renderWing';
      corner(-r+.133,.518,H-.661);
      box(r+.02,.03,.067,.25,H-.135,.124,m.color);
      box(0,.558,.043,L,.301,.101,salmon?'#ad5850':'#95644d');
      course(L,.859,salmon?'#a7c7ac':'#cdc4a4');
      broad(.067,salmon?'#c37860':white);
      if(salmon){
        plate(-r+.269,2.289,'65');
        if(q){
          loop(-r+.391,H-.464);
          rod(-r+.391,H-.106,.133,-r+.357,H+.928,.169,.026,ink);
        }
      }
      break;
    }
    case 'steepGarage':
      door(0,.065,L-.341,2.314,ink,'#254e80');
      drawBentGable(B,F,L,H,m.depth,q,rod);
      break;
    case 'orchardWalk':
      for(const [j,x] of [-3.589,-1.202,1.211,3.571].entries()){
        window(x,1.161,1.091,1.642,white,false,[5,6,2,4][j]);
        if(!q)continue;
        box(x,1.163,.075,.059,1.642,.044,white);
        box(x,1.006,.103,1.333,.078,.186,cream);
        for(const d of [-1,1])box(x+d*.466,.91,.081,.184,.128,.144,cream);
      }
      hipVent(1.337,.766,'#726559',.862);
      chimney(1.896,-4.526,2.882,'#924b36');
      break;
    default:return false;
  }
  return true;
}

// The blue garage has a broken slope with a boarded attic on both ends.
// Build the four roofing planes over the flat wall cap, independently
// of the much wider, hipped house beside it.
function drawBentGable(B,F,L,H,depth,q,rod){
  const {p,box,plane}=F,r=L/2+.116,run=depth+.231;
  const outline=[[-r,-.016],[-r*.648,1.437],[0,2.047],[r*.648,1.437],[r,-.016]];
  const board='#765139',slate='#737471',zinc='#acaca3';
  const face=([x,h],z)=>p(x,H+h,z);
  for(let i=0;i<4;i++){
    const a=outline[i],b=outline[i+1];
    B.quad(face(a,.222),face(b,.222),face(b,-run),face(a,-run),slate,'',[.692,.939,1.062,.796][i]);
    for(const z of [.064,-depth-.039]){
      B.tri(p(0,H,z),face(a,z),face(b,z),board,F.s);
      rod(a[0],H+a[1],z+.017,b[0],H+b[1],z+.017,.038,zinc);
    }
    if(q)for(let z=.189;z>=-run;z-=.177)
      rod(a[0],H+a[1]+.014,z,b[0],H+b[1]+.014,z,.015,'#9b9d96');
  }
  if(q)for(let x=-r+.043;x<r;x+=.122){
    const t=Math.abs(x)/r,y=t<.648?2.047-.61*t/.648:1.437*(1-t)/.352;
    if(y>.104)box(x,H+.018,.081,.017,y-.04,.022,'#523c30');
  }
  box(0,H-.104,.079,L+.169,.182,.284,'#583f31');
  plane(0,H+.519,.104,.997,.771,'#cec7ad');
  plane(0,H+.581,.117,.882,.658,'#394242');
  for(const d of [-1,1])box(d*.153,H+.567,.131,.039,.693,.027,'#b3b0a1');
  box(0,H+.494,.124,1.064,.06,.114,'#a49d88');
}

function drawBlueGateProp(B,F,o,q,rod,relief,k){
  if(drawIcebergProp(B,F,o,q,rod,k))return true;
  const {p,box,plane,post}=F,{paint,step:L}=o,r=L/2;
  const iron='#3c4642',white='#e1dfd2',zinc='#acaca1';
  switch(k){
    case 'Letter':{
      const h=o.pair?.552:.419;
      if(!o.mounted)for(const d of o.pair?[-.236,.236]:[0]){
        post(d,-.083,0,.033,.852,white);
        post(d,.754,0,.031,.496,iron);
      }
      box(0,1.052,.049,L,h,.183,paint);
      box(0,1.049+h,.062,L+.051,.048,.221,o.pair?'#697968':iron);
      box(0,1.05+h*.722,.152,L*.755,.033,.019,'#262d28');
      if(q){
        for(const x of [-r+.047,r-.046])box(x,1.084,.146,.014,h-.044,.013,'#585f5b');
        box(r-.077,1.119,.158,.039,.049,.015,iron);
        if(!o.mounted)box(0,1.051+h,.113,L*.791,.012,.131,zinc);
      }
      break;
    }
    case 'IronCover':
      post(0,-.041,0,r,.067,'#726b5e',r,18);
      post(0,.026,0,r-.028,.012,iron,r-.028,18);
      if(q)for(let j=-4;j<=4;j++)box(0,.038,j*.057,2*Math.sqrt(.078-j*j*.00325),.009,.019,'#746e61');
      break;
    case 'LeanRoof':
    case 'BlueAwning':{
      const canopy=k==='BlueAwning',n=canopy?(q?16:6):1;
      const front=canopy?.673:1.079,back=canopy?-1.26:-1.146;
      const u=i=>(2*i/n-1)*r,h=i=>2.41+(canopy?.517*Math.sin(Math.PI*i/n):0);
      for(let j=0;j<n;j++){
        const a=u(j),b=u(j+1),y=h(j),z=h(j+1);
        B.quad(p(a,y,front),p(b,z,front),p(b,z+.14,back),p(a,y+.14,back),
          paint,'',canopy?.756+.386*j/n:.839);
        rod(a,y,front,b,z,front,.028,iron);
        if(q&&j%3===0)rod(a,y,front,a,y+.14,back,.018,'#44688a');
      }
      if(q&&!canopy)for(let x=-r+.048;x<r;x+=.142)rod(x,h(0),front,x,h(0)+.14,back,.019,zinc);
      for(const d of [-1,1]){
        post(d*(r-.119),-.041,front-.164,.038,2.446,iron);
        rod(d*(r-.123),1.959,front-.159,d*(r-.426),2.404,front-.16,.026,iron);
      }
      break;
    }
    case 'Offcuts':
      for(let j=0;j<(q?9:4);j++){
        const x=(j%(q?7:4))*L/(q?7:4)-r+.084;
        const y=.898+.12*Math.sin(j*1.633),z=.217+j*.032;
        B.quad(p(x,.021,-.131),p(x+.148,.021,-.131),p(x+.196,y,z),p(x+.048,y,z),
          j%2?'#929388':paint,'',.936);
        if(q)rod(x+.065,.021,-.117,x+.121,y,z+.016,.023,'#69665b');
      }
      break;
    case 'Tarp':
      for(const d of [-1,1])for(const s of [-1,1])box(d*(r-.047),-.05,s*.24,.06,.719,.061,iron);
      box(0,.431,0,L,.262,.63,'#78614d');
      box(-.084,.697,.04,L*.664,.233,.519,paint);
      for(const d of [-1,1]){
        B.quad(p(-r-.05,.565,d*.416),p(.234,.629,d*.416),p(.241,.957,d*.111),p(-r,.957,d*.111),
          d<0?'#344d73':paint,'',d<0?.837:1.017);
      }
      box(.199,.764,0,.366,.182,.344,'#856642');
      break;
    default:return false;
  }
  return true;
}
