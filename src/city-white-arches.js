'use strict';

// Beyond the open brick shell there are two white gables in a row.
// The first entrance, the step rails and the path use the same local datum.
const fanDoor=-1.477;
const fanStair={half:1.324,rise:1.282,landing:1.172,run:2.678};

function detailWhiteArches(ctx){
  const {cottage,grades,stairs}=ctx;
  const chalk='#d4cebb',tin='#89857e',sage='#4e8071',peach='#ad674a';
  const gable={shape:'gabled',ridge:0,closedGable:true,gableColor:chalk};
  const shed={garage:true,noReturns:true},lean={...shed,flatRoof:true};
  const face=cottage(-702,3,'fanDoor',chalk,'#53846e',7.162,2.638,
    {...gable,floors:2,noReturns:true});
  const u=face.length*.5+fanDoor,{half,rise,landing,run}=fanStair;
  const anchor=face.point(face.length*.5,.84);
  grades.push({x:anchor[0],z:anchor[1],a:face.a,anchor,half:4.7,fade:1.58,
    profile:[[-1.147,0],[landing+run-.61,0]]});
  raisedShop(face,stairs,u,rise,8,half,landing,{run,iron:'#383432'});
  for(const d of [-1,1])face.put('titWestSolid',u+d*(half-.06),.5*(landing+run),Math.PI/2,
    {step:landing+run-.108,fenceWidth:.065});
  cottage(-703,3,'twoDishes','#d7d0bc',tin,3.985,3.416,gable);
  cottage(-704,3,'fanBalcony','#bcb7a3','#498463',3.715,3.114,
    {...gable,gableColor:'#bfb99f',plastered:true});
  cottage(-705,3,'umberTrim','#c5c6af','#58494b',6.109,3.864,
    {...gable,gableColor:'#baba9d',floors:2,brightSeams:true});
  cottage(-706,3,'appleGarage',chalk,tin,2.877,.371,lean);
  cottage(-707,3,'appleLean','#a0a999',sage,2.935,.737,lean);
  cottage(-711,1,'plumCottage',peach,'#969591',3.126,2.52);
  cottage(-713,1,'brownGates','#ad5d40','#786357',2.416,2.016,
    {...gable,gableColor:'#b96e4f',garage:true});
  cottage(-714,1,'slabYard',peach,tin,3.106,1.955,{...gable,gableColor:'#bcb5a1'});
  cottage(-715,1,'seaHip','#a75a3a','#4d817c',3.093,1.99);
  cottage(-716,1,'oldLean','#ac6847','#726d65',2.721,.639,lean);
  cottage(-717,1,'slateHip','#aa613e','#77726c',3.144,2.252,{brightSeams:true});
  cottage(-718,1,'pinkWing','#ac6344','#847971',3.116,2.668);
  for(const id of [-708,-709,-710,-712,-719,-720,-721,-722,-723,-724,-725])
    cottage(id,id>-711?3:1,'barn',id%2?'#9f7158':'#8c826d',tin,2.597,1.424,shed);
  detailFanDoor(ctx,face);
  detailAppleParking(ctx);
  detailBlockStack(ctx);
}

function detailFanDoor({lot,patches,bush,sheet,gate,panel},face){
  const {put,point,poly}=lot;
  const x=face.length*.5+fanDoor;
  const green='#1f6656',iron='#363c37',leaf='#538a5d';
  const rail=(a,b,c,d)=>{
    face.put('titWestLowIvy',(a+c)/2,(b+d)/2,Math.atan2(b-d,c-a),{
      step:Math.hypot(a-c,b-d),fenceWidth:.067,paint:iron});
  };
  // Two independent beds leave room for the eight steps and for
  // a narrow walkway between the street edge and the railing.
  for(const [a,b] of [[-x+.031,-1.433],[1.439,5.095]]){
    const l=x+a,r=x+b;
    rail(l,4.212,r,4.212);
    for(const u of [l,r])rail(u,.32,u,4.212);
    face.poly('flowers',[l,.299],[r,.299],[r,4.175],[l,4.175]);
    const n=Math.ceil((r-l)/.484);
    for(let i=0;i<n;i++){
      const u=l+(i+.5)*(r-l)/n;
      face.put('titWestFlower',u,3.838+.134*Math.sin(i),i*1.891,{step:.502,i:7*i+2});
      if(a>0)face.put('bush',u,2.88+.261*Math.cos(i),.18,{height:.812+.16*Math.cos(i),wild:true});
    }
  }
  face.put('fir',x-3.59,2.413,0,{height:7.836});
  face.put('bush',x+1.81,1.23,0,{height:1.435,wild:true});
  face.put('bush',x-1.837,2.11,0,{height:1.276,wild:true});
  const paver=(...corners)=>patches.push(['pavers',corners.flatMap(t=>point(...t)),{fanTiles:true}]);
  paver([1416.277,62.199],[1441.902,64.515],[1441.566,66.566],[1416.031,63.957]);
  paver([1416.427,62.889],[1422.97,63.386],[1422.131,69.627],[1416.127,68.781]);
  paver([1427.987,63.816],[1431.302,64.117],[1430.576,70.754],[1427.473,70.236]);
  paver([1435.116,64.211],[1441.648,64.643],[1441.558,71.637],[1434.968,71.114]);
  poly('pavers',[1422.044,63.032],[1436.568,64.217],[1436.38,67.906],[1421.866,65.912]);
  sheet(1416.024,66.333,1415.84,68.646,leaf);
  sheet(1415.84,68.646,1419.103,69.104,green);
  gate(1441.512,71.632,1435.961,71.511,green,{inset:true,tall:true,rim:'#20584e'});
  panel('WashedSlab',1446.088,68.177,1441.604,67.712,'#8e887e',{fenceWidth:0,depth:7.88});
  poly('gravel',[1441.337,64.121],[1446.561,64.647],[1445.917,72.12],[1441.541,71.584]);
  bush(1439.128,72.83,3.687);
  bush(1437.946,74.632,3.218);
  for(const [u,v] of [[1422.954,63.674],[1435.588,64.79]])
    put('titWestStake',u,v,-.181,{step:.057,fenceWidth:.059});
  put('titWestLine',1416.519,61.75,Math.PI-.091,
    {step:.214,fenceWidth:.191,next:point(1455.76,68.1)});
}

function detailAppleParking({lot,patches,tree,bush,sheet,gate,panel,path}){
  const {put,car,point,poly}=lot;
  const teal='#346f75',pale='#bdb3a3',green='#215b52',plum='#716571';
  const paving=(...pts)=>patches.push(['pavers',pts.flatMap(t=>point(...t)),{fanTiles:true,rose:true}]);
  const bed=(x,z,u,v,count)=>{
    const a=Math.atan2(z-v,u-x);
    const s=.343*Math.sin(a),c=.343*Math.cos(a);
    poly('flowers',[x-s,z-c],[u-s,v-c],[u+s,v+c],[x+s,z+c]);
    for(let i=0;i<count;i++){
      const m=(i+.5)/count;
      put('titWestFlower',x+(u-x)*m,z+(v-z)*m+.112*Math.sin(1.569*i),2.011*i+a,
        {step:.428,i:i*7+Math.floor(x)});
    }
  };
  // The concrete step at the garage stops at the wire fence. The
  // second gate behind the garden belongs to the silver hatchback.
  panel('ChainYard',1455.901,67.829,1446.495,66.799,teal,{n:5});
  panel('ChainYard',1446.495,66.799,1445.954,72.114,teal,{n:3});
  panel('ChainYard',1455.293,72.932,1455.901,67.829,teal,{n:3});
  bed(1446.731,66.096,1455.171,67.094,15);
  panel('FlowerBorder',1455.396,66.548,1446.337,65.567,'#b3a995');
  for(const [x,z,h] of [[1447.134,70.268,3.862],[1454.243,70.087,2.964],
    [1461.832,70.442,2.748],[1483.571,72.735,4.453],[1492.893,73.633,4.096],
    [1495.419,77.929,5.028]])tree(x,z,h);
  for(const [x,z,h] of [[1447.181,68.428,1.129],[1452.716,71.248,1.48],[1454.812,71.805,1.286],
    [1459.652,76.466,2.852],[1452.571,67.991,.957],[1461.582,74.911,1.427],
    [1463.417,74.824,1.421],[1467.079,75.437,1.026],[1476.887,76.217,1.533]])bush(x,z,h);
  put('titWestLine',1455.76,68.1,Math.PI-.107,{step:.219,fenceWidth:.22,next:point(1492.034,69.861)});
  gate(1460.776,73.504,1455.189,73.027,green,{inset:true,tall:true,mail:'#222c27'});
  sheet(1460.776,73.504,1460.556,75.117,green);
  paving([1455.757,65.364],[1461.315,65.925],[1460.773,73.507],[1455.331,73.042]);
  poly('puddle',[1453.716,65.084],[1455.673,64.968],[1457.488,65.529],[1456.178,65.693],
    [1455.292,65.532],[1454.347,65.669],[1453.625,65.354]);
  car(1458.936,69.698,-.067,'#d7cdb9','hatch',
    {smallHatch:true,longRoof:true,highLamps:true,l:4.135,w:1.715,h:1.592,fanParking:true});
  // The low return has its own brick pillars and a shaped green coping.
  panel('CapWall',1477.635,77.427,1460.556,75.117,pale,{n:5,fenceWidth:.246});
  panel('CapWall',1478.058,75.159,1477.635,77.427,pale,{n:1,fenceWidth:.224});
  panel('StonePrint',1482.959,75.693,1478.058,75.159,'#817964',{fenceWidth:.178});
  sheet(1482.959,75.693,1484.316,75.831,plum);
  panel('Galvanised',1489.041,76.502,1484.316,75.831,plum);
  sheet(1489.041,76.502,1494.026,77.324,plum);
  panel('WestPillarGate',1499.674,78.142,1494.026,77.324,'#553c38',{fenceWidth:.236});
  sheet(1499.674,78.142,1501.763,78.387,plum);
  sheet(1501.763,78.387,1500.492,83.789,plum);
  for(const [u,v] of [[1483.128,75.713],[1489.036,76.493]])
    put('titWestCapPier',u,v,Math.PI-.134,{step:.336,fenceWidth:.361,paint:pale});
  // Rust-red perimeter beds, a detached oval bed and the post-box lamp.
  bed(1461.693,74.512,1476.736,76.396,33);
  bed(1461.792,67.822,1461.349,73.765,10);
  bed(1477.488,68.942,1476.781,75.276,11);
  const island=Array.from({length:16},(_,i)=>[1469.588+1.768*Math.sin(i*Math.PI/8),
    71.534+.961*Math.cos(i*Math.PI/8)+.237*Math.sin(i*Math.PI/8)]);
  poly('flowers',...island);
  for(let i=0;i<island.length;i++)put('titWestFlower',...island[i],i*.429,{step:.472,i:i*11});
  put('titWestLetterLight',1462.513,68.228,Math.PI-.14,{step:.117,fenceWidth:.133});
  panel('FlowerBorder',1477.986,68.317,1461.377,66.583,'#bbb3a8');
  panel('FlowerBorder',1461.377,66.583,1460.809,73.342,'#b1aa9c');
  panel('FlowerBorder',1477.124,75.115,1477.986,68.317,'#b5ada4');
  // The two cars ahead are in separate bays, with a tree and flowers
  // between them. The apron continues along the road across both drives.
  paving([1477.983,68.316],[1483.042,68.896],[1482.959,75.693],[1477.908,75.164]);
  paving([1484.901,69.079],[1489.826,69.536],[1489.042,76.495],[1484.316,75.831]);
  paving([1477.959,66.81],[1504.088,69.338],[1503.947,70.94],[1477.786,68.404]);
  paving([1493.547,69.796],[1501.491,70.391],[1499.812,78.127],[1493.983,77.319]);
  car(1480.473,72.426,-.056,'#363e60','jeep',
    {compact4x4:true,l:3.74,h:1.64,w:1.686,fanParking:true});
  car(1486.772,73.106,-.179,'#9babb0','saloon',
    {l:4.211,h:1.405,w:1.651,fanParking:true});
  bed(1483.798,69.486,1483.488,74.793,9);
  bush(1483.515,70.594,1.462);
  put('titWestLine',1492.034,69.861,Math.PI-.104,{step:.215,fenceWidth:.204,
    next:point(1525.481,73.724)});
  for(const [x,z,h] of [[1490.666,71.513,1.61],[1492.031,70.872,1.271],[1492.696,75.841,3.06]])bush(x,z,h);
  poly('puddle',[1481.318,66.39],[1483.927,66.481],[1484.622,66.273],[1486.137,66.588],
    [1488.734,67.123],[1488.235,67.293],[1486.635,67.271],[1482.702,66.973]);
}

function detailBlockStack({lot,patches,tree,bush,sheet,gate,panel,path}){
  const {put,point,poly}=lot;
  const rut=(x,z,u,v)=>westWheelTracks(lot,patches,x,z,u,v);
  const dark='#1c5e40',blue='#548b93',teal='#4a8781',lavender='#6f678e';
  // The poles here carry the lighting circuit; the poles at the
  // other edge of the road are positioned independently.
  put('borPole',1448.531,53.337,-.106,{index:123,num:16,next:point(1477.77,56.15)});
  put('borPole',1477.77,56.15,-.151,{index:124,num:17,next:point(1507.103,59.15)});
  sheet(1415.413,38.364,1415.217,41.275,teal);
  panel('TinPlate',1415.217,41.275,1425.224,42.151,'#2a705e');
  sheet(1425.224,42.151,1425.638,38.971,teal);
  gate(1425.638,38.971,1430.553,39.347,dark,{inset:true,rim:'#3f693f'});
  sheet(1436.954,40.571,1440.811,40.679,'#867b5e');
  sheet(1440.811,40.679,1441.813,37.971,'#847558');
  path(1430.488,55.879,1434.621,40.049,.859);
  for(const [x,z,height] of [[1418.712,46.552,3.951],[1423.34,52.066,4.432],
    [1428.356,48.629,3.207],[1420.128,44.922,3.678],[1437.762,49.368,4.083],
    [1438.899,43.72,4.401],[1441.055,49.971,3.548],[1440.512,53.45,3.091],
    [1455.623,50.254,2.553],[1459.038,44.573,4.982],[1468.054,49.593,4.886],
    [1466.665,51.572,3.106],[1470.332,51.557,3.871],[1489.288,54.437,4.306]])
    tree(x,z,height);
  for(const [x,z,h] of [[1419.534,47.947,2.231],[1426.48,51.381,1.815],
    [1428.434,43.365,2.142],[1434.187,52.294,1.563],[1438.193,42.938,2.613],
    [1442.517,44.819,1.835],[1455.097,52.313,1.147],[1457.881,48.297,1.452],
    [1460.918,48.469,1.695],[1464.971,47.671,1.419],[1468.347,47.573,1.367],
    [1472.543,56.453,2.073],[1473.866,50.893,2.045],[1478.188,51.006,2.449],
    [1476.196,53.719,2.121],[1478.259,54.823,2.747],[1478.813,52.593,2.846]])
    bush(x,z,h);
  for(const u of [1426.664,1430.921,1435.573])put('titWestBent',u,
    54.028+.092*(u-1426),.036*u,{step:.076,fenceWidth:.087});
  // Three uneven courses of precast blocks lie next to the sand,
  // clear of the two muddy wheel tracks.
  put('titWestRoughStack',1446.561,51.103,-.147,
    {step:3.665,fenceWidth:2.156,paint:'#8d8677'});
  put('titWestSand',1444.923,48.724,-.377,{step:3.974,fenceWidth:2.162,paint:'#d5b789'});
  poly('sand',[1442.54,48.182],[1445.802,47.115],[1448.673,50.102],
    [1448.776,52.584],[1444.033,52.197]);
  gate(1445.783,42.367,1451.607,43.306,blue,{rim:'#53686f',inset:true,mail:'#694f41'});
  sheet(1451.607,43.306,1451.726,42.22,teal);
  rut(1451.539,57.503,1448.819,42.956);
  put('titWestClean',1454.294,45.115,-.024,{step:.154,fenceWidth:.157});
  sheet(1457.483,42.819,1458.698,43.205,'#828295');
  panel('IrisGate',1458.698,43.205,1464.337,43.715,lavender);
  sheet(1464.337,43.715,1465.219,43.32,'#717ca2');
  path(1462.829,57.358,1461.131,43.782,.55);
  path(1463.003,57.517,1462.501,47.104,.356);
  panel('Galvanised',1473.484,44.013,1480.82,45.706,'#569898');
  panel('Galvanised',1480.82,45.706,1480.737,47.791,blue);
  gate(1480.737,47.791,1486.135,48.104,'#72a3b6',{rim:'#a2b3b0',inset:true});
  panel('Galvanised',1486.135,48.104,1492.686,48.851,'#83a3b1');
  rut(1484.463,59.987,1483.487,47.859);
}

function drawWhiteArchesFront(B,F,L,H,q,m,{window,rod,chimney,door}){
  const {p,box,post,plane}=F,r=L/2;
  const ivory='#e6e2d5',red='#a34d38',lead='#787b75',slate='#6c6d63',iron='#363635';
  const blue='#40515a',clay='#a16f55',green='#276051',cap='#47836c',cream='#c7bfae';
  const dots=(y,w=L-.16,c='#866551')=>{
    box(0,y-.084,.056,w,.068,.142,cream);
    if(!q)return;
    const n=Math.floor(w/.316);
    for(let i=0;i<n;i++)box((i-(n-1)*.5)*w/n,y,.053,.138,.093,.122,i%3?c:'#7d604e');
    box(0,y+.089,.052,w,.059,.137,ivory);
  };
  const rect=(x,y,w,h,n=2,trim=ivory)=>{
    window(x,y,w,h,trim,false,5);
    for(let j=1;j<n;j++)box(x+(j/n-.5)*w,y+.019,.103,.071,h-.023,.064,trim);
    if(q)box(x,y-.108,.076,w+.224,.076,.24,'#c7c5ba');
  };
  const dish=(x,y,z,rad,angle)=>{
    const g=B.frame(...p(x,y,z),F.a+angle);
    g.disk(0,0,0,rad,'#c6c6bc',.941,14);
    if(q){
      g.disk(.052,-.05,.011,rad*.48,'#aaa99f',.919,10);
      B.rod(g.p(0,-rad*.91,.06),g.p(0,-.064,rad*.891),.024,'#766858',5);
      g.box(0,-.092,rad*.826,.107,.079,.114,ivory);
      rod(x,y-.129,.032,x,y,z,.043,iron);
    }
  };
  // Only the two centre casements are rectangular. Above them is a
  // real glazed fanlight. Lay the brick ring along each individual arch.
  const head=(x,y,w,rise,thick,c,fill,frame)=>{
    const n=q?Math.max(14,Math.ceil(w*7)):9;
    const at=(i,t,z)=>{
      const a=i*Math.PI/n;
      return p(x+(.5*w+t)*Math.cos(a),y+(rise+t)*Math.sin(a),z);
    };
    for(let j=0;j<n;j++){
      const a=at(j,0,.088),b=at(j+1,0,.088);
      if(fill)B.tri(p(x,y,.088),a,b,fill,F.s);
      const l=at(j,0,.127),h=at(j+1,0,.127);
      B.quad(l,h,at(j+1,thick,.127),at(j,thick,.127),c,'',j%3===0?.89:1.04);
      B.quad(a,b,h,l,'#6b4c3b','',.82);
      if(q)B.rod(l,at(j,thick,.131),.011,cream,4);
      if(frame)B.rod(at(j,-.056,.139),at(j+1,-.056,.139),.049,frame,5);
    }
    if(fill&&frame){
      box(x,y-.051,.122,w,.079,.067,frame);
      box(x,y,.133,.079,rise-.051,.061,frame);
    }
  };
  switch(m.tit){
    case 'fanDoor':{
      const O=fanDoor;
      // The stone facing terminates at the garage jamb, without a
      // waist-high band across the leaves of the gate.
      for(const [l,b] of [[-r,4.52],[8.21,r]]){
        box((l+b)*.5,.028,.032,b-l,1.035,.112,'#bb9887');
        box((l+b)*.5,1.042,.118,b-l,.089,.129,'#a27e65');
      }
      if(q){
        for(let i=0;i<5;i++)for(let j=0;j<39;j++){
          const x=-r+(j+.327+.385*(i%2))*L/39;
          if(x>4.438||Math.abs(x-O)<1.351)continue;
          const h=.143+.066*Math.sin(5.107*j+2.142*i);
          const z=.111,y=.116+.19*i;
          const c=['#e6d8c8','#cac0b4','#ddd3c2','#c9ada1'][(i*5+j*7)%4];
          B.quad(p(x-.183,y,z),p(x+.203,y+.019,z),p(x+.173,y+h,z),p(x-.123,y+.155,z),c,'',F.s);
        }
      }
      dots(4.097,L-.181);
      dots(H+.058,L-.232,'#8e624c');
      for(const x of [-4.725,-1.457]){
        rect(x,4.822,1.143,.873);
        head(x,5.696,1.271,.599,.151,red,blue,ivory);
      }
      head(.156,H+.674,1.17,.529,.136,red,'#b7b3a5');
      rect(-4.627,1.862,1.243,1.544);
      head(-4.627,3.407,1.386,.655,.13,red,blue,ivory);
      for(const x of [.649,2.597]){
        rect(x,1.91,1.422,1.377);
        head(x,3.371,1.724,.753,.125,red);
        for(const d of [-1,1])box(x+d*.909,1.803,.082,.107,1.57,.108,red);
      }
      head(1.574,4.862,3.681,1.701,.275,red,'#4e6067',ivory);
      for(const d of [-1,1]){
        box(1.574+d*.93,4.857,.124,.069,1.424,.086,ivory);
        box(1.574+d*1.35,4.857,.123,.048,1.039,.061,'#a6b0ad');
      }
      box(1.574,4.731,.089,4.222,.12,.246,'#bdb9ac');
      rect(6.294,4.322,1.776,1.489);
      head(6.207,4.833,3.742,1.761,.177,red);
      for(const d of [-1,1])box(6.207+d*1.956,4.253,.101,.179,.592,.097,red);
      for(const x of [-r+.047,4.121,r-.047])post(x,.152,.113,.063,H-.166,'#918474');
      door(6.358,.039,3.543,2.391,'#235552','#236762');
      box(6.336,2.523,.174,4.115,.103,.393,'#4c6b65');
      const wood='#a76532',nut='#673820';
      box(O,1.291,.091,1.657,1.794,.156,wood);
      head(O,3.056,1.714,.83,.249,red,wood,nut);
      box(O,1.305,.198,.064,2.51,.053,nut);
      for(const d of [-1,1]){
        box(O+d*.867,1.266,.071,.165,1.816,.156,nut);
        if(q){
          box(O+d*.45,1.49,.182,.608,1.507,.039,'#8a4c24');
          box(O+d*.45,1.541,.208,.519,1.395,.031,'#ad703b');
          for(let j=0;j<3;j++)box(O+d*(.216+.187*j),1.552,.226,.016,1.364,.016,wood);
          box(O+d*.103,2.241,.224,.036,.189,.076,iron);
        }
        const u=O+d*1.286;
        box(u,2.988,.197,.193,.385,.24,iron);
        box(u,3.041,.217,.151,.272,.231,'#e1c47d');
        post(u,3.326,.203,.203,.166,iron,.043,4);
      }
      // Shallow curved canopy, wrought brackets and scrolls over the steps.
      const bend=(i,t)=>p(O+1.548*Math.cos(i*Math.PI/14),3.345+.693*Math.sin(i*Math.PI/14),t);
      for(let j=0;j<14;j++){
        B.quad(bend(j,.079),bend(j+1,.079),bend(j+1,1.565),bend(j,1.565),
          j%3?'#ae9f83':'#bcb298','',.921);
        B.rod(bend(j,1.579),bend(j+1,1.579),.034,iron,5);
        if(q&&j%2===0)B.rod(bend(j,.064),bend(j,1.592),.026,iron,5);
      }
      for(const d of [-1,1]){
        const x=O+1.539*d;
        rod(x,2.559,.081,x,3.319,1.413,.028,iron);
        rod(x,3.331,.042,x,3.333,1.562,.039,iron);
        const {half,rise,run,landing}=fanStair;
        const t=O+d*(half-.06);
        if(q)for(let j=0;j<8;j++){
          const a=j<6?(j+.5)/6:1;
          const z=j<6?landing+run*(1-a):landing*(.25+.5*(j-6));
          const y=.546+a*rise;
          for(let n=0;n<11;n++){
            const along=k=>{
              const phi=2*Math.PI*k/11,dz=.154*Math.cos(phi);
              return p(t,y+.173*Math.sin(phi)-(j<6?dz*rise/run:0),z+dz);
            };
            B.rod(along(n),along(n+1),.012,iron,4);
          }
        }
      }
      break;
    }
    case 'twoDishes':{
      box(0,.044,.036,L,.511,.112,'#968373');
      for(const x of [-2.341,2.243]){
        rect(x,1.087,2.011,1.472,3);
        dish(x+Math.sign(x)*1.231,3.047,.357,.33,x*.124);
      }
      rect(.033,H+.582,1.872,1.594,3);
      dots(3.233,L-.219,'#7c715d');
      box(-2.872,3.706,.097,.574,.094,.104,iron);
      for(let j=0;j<3;j++)post(-3.061+j*.171,3.724,.103,.034,.187,slate);
      for(const x of [-r+.047,r-.047])post(x,.137,.097,.058,H-.134,'#9b9891');
      break;
    }
    case 'appleGarage':
      for(const d of [-1,1])box(d*(r-.194),.036,.047,.388,.394,.11,'#897461');
      door(.023,.096,3.084,2.202,'#215652','#22645a');
      box(0,H-.037,.275,L+.205,.131,.625,lead);
      for(const d of [-1,1])rod(1.621*d,H-.571,.068,1.621*d,H-.054,.538,.036,iron);
      for(let j=0;j<3;j++)post(1.203+j*.135,H+.17,-3.579,.052,2.085,lead);
      box(1.324,H-.054,-3.57,.685,1.094,.854,red,'brick');
      break;
    case 'fanBalcony':{
      const gold='#b39c74';
      for(const x of [-3.247,3.122])rect(x,1.156,1.911,1.498,2);
      box(0,.111,.068,L,.571,.091,'#9e7a5a');
      box(0,.659,.119,L,.091,.146,gold);
      rect(.079,.703,1.418,2.006);
      box(.085,3.236,.624,4.19,.222,1.303,'#b3b0a7');
      box(.085,3.432,1.24,4.241,.135,.179,ivory);
      head(.092,3.629,3.919,1.743,.145,gold,'#40575c',ivory);
      for(const d of [-1,1]){
        const u=.085+d*.899;
        box(u,3.593,.141,.064,1.524,.083,ivory);
        box(.088+d*2.013,3.47,.651,.044,.761,1.127,cap);
        F.disk(.083+d*2.944,4.336,.087,.174,'#35352f',.877,10);
      }
      for(let j=0;j<21;j++)box(-1.904+j*.198,3.469,1.208,.037,.804,.046,green);
      box(.075,4.236,1.214,4.134,.057,.086,green);
      dish(1.183,4.071,1.279,.579,.384);
      dish(-2.513,4.187,.422,.329,-.465);
      chimney(3.686,-4.367,3.409,'#356c58');
      break;
    }
    case 'umberTrim':{
      for(const j of [1.052,4.065,H+1.08]){
        const w=j>H?2.459:1.923;
        for(const x of (j>H?[.021]:[-2.622,2.402])){
          box(x,j-.141,.026,w+.438,1.798,.027,'#a55b3e','brick');
          rect(x,j,w,1.484,3);
        }
      }
      box(0,3.288,.079,L,.114,.181,'#b4b1a1');
      box(0,.141,.044,L,.396,.104,'#7b543e');
      chimney(-1.786,-7.545,4.205,'#63544a');
      chimney(4.076,-7.02,2.813,'#66594d');
      if(q){
        for(const d of [-1,1])rod(.021,H+m.pitch+.065,.254,d*(r+.256),H-.099,.254,.096,'#3e3836');
        const pt=(x,z)=>p(x,H+(1-x/r)*m.pitch+.14,z);
        B.quad(pt(2.893,-4.241),pt(3.936,-4.241),pt(3.936,-3.297),pt(2.893,-3.297),'#a2aaa8','',.988);
      }
      break;
    }
    case 'appleLean':
      box(0,.053,.129,L-.336,2.696,.15,'#34302a');
      box(0,2.788,.226,L+.347,.121,.511,'#4d7365');
      for(const d of [-1,1])post(d*(r-.205),.091,.331,.077,H-.128,cream);
      break;
    case 'plumCottage':
    case 'slabYard':
    case 'seaHip':
    case 'slateHip':
    case 'pinkWing':{
      const pale=m.tit!=='pinkWing',trim=pale?ivory:'#5292a7';
      const n=L>7.93?3:2;
      for(let i=0;i<n;i++){
        const w=(i-(n-1)*.5)*L/(n+.583);
        rect(w,.986,1.156,1.439,2,trim);
        box(w,1.961,.11,1.121,.064,.043,trim);
        box(w,2.499,.074,1.473,.114,.127,pale?'#d5cdc0':'#e3cebe');
      }
      box(0,.241,.077,L,.409,.116,'#874626');
      if(m.tit==='slabYard'){
        F.disk(.028,H+.698,.044,.219,slate,.737,8);
        box(.011,H+.785,.068,.578,.163,.107,slate);
      }
      if(m.tit==='seaHip'||m.tit==='pinkWing')chimney(-1.634,-3.799,2.362,clay);
      break;
    }
    case 'brownGates':
      door(-.101,.086,3.718,2.031,'#375e47','#1b603d');
      box(0,H-.094,.113,L,.13,.256,clay);
      break;
    case 'oldLean':
      door(.107,.171,2.927,2.231,'#825840','#935434');
      break;
    default:return false;
  }
  return true;
}

function drawWhiteArchesProp(B,F,o,q,rod,relief,k,world){
  const {p,box,post,plane}=F,{paint:c,step:L}=o,r=L*.5;
  const white='#d9d3c4',slate='#6b6d64',dark='#343630',green='#4f8166';
  function pier(x,h,paint,cap){
    const y=relief(x);
    box(x,y-.13,0,.393,h+.13,.387,paint);
    box(x,y+h,0,.458,.106,.453,cap);
    post(x,y+h+.088,0,.321,.137,cap,.076,4);
    if(q>1)for(let i=1;i<Math.floor(h/.096);i++){
      const v=y+.096*i;
      plane(x,v,.195,.39,.01,'#8e8676');
      if(i%2===0)plane(x,v,.196,.011,.1,'#968f7d');
    }
  }
  switch(k){
    case 'LowIvy':{
      const n=Math.ceil(L/.57),w=L/n;
      for(let j=0;j<n;j++){
        const x=-r+w*(j+.5),y=relief(x);
        box(x,y-.095,0,w,.249,.115,white);
        box(x,y+.639,0,w+.006,.032,.039,c);
        box(x,y+.174,0,w+.008,.026,.031,c);
        post(x-w*.5,y+.105,0,.023,.606,c);
        if(!q)continue;
        const rad=w*.225;
        for(const d of [-1,1]){
          const xy=a=>[x+d*(rad+.01+rad*Math.cos(a)),y+.417+.208*Math.sin(a),.002];
          const count=q===2?10:6;
          for(let i=0;i<count;i++)rod(...xy(i*2*Math.PI/count),...xy((i+1)*2*Math.PI/count),.012,c);
          if(q===2){
            rod(x,y+.394,0,x+d*rad,y+.494,.012,.01,c);
            F.disk(x+d*rad,y+.48,.028,.038,c);
          }
        }
      }
      break;
    }
    case 'WashedSlab':{
      // Follow both the road crossfall and the rise towards the garage.
      const pt=(x,z,dy=0)=>{
        const [u,,v]=p(x,0,z);
        return [u,world.surface(u,v)+.045+dy,v];
      };
      const d=o.depth/6;
      for(let i=0;i<6;i++)for(let j=0;j<2;j++){
        const z=d*(i-3),x=(j-1)*r;
        const a=pt(x,z),b=pt(x+r,z),e=pt(x+r,z+d),f=pt(x,z+d);
        B.quad(a,b,e,f,c,'',1.045-.024*((i*j+i)%3));
        if(!q)continue;
        if(!j)B.rod(a,f,.018,slate,4);
        B.rod(a,b,.012,slate,4);
        if((i+j)%3===1){
          const m=pt(x+.246*r,z+.25*d,.014),n=pt(x+.627*r,z+.59*d,.018);
          B.rod(a,m,.019,slate,4);B.rod(m,n,.016,slate,4);
          B.rod(n,pt(x+.867*r,z+.63*d,.01),.01,slate,4);
        }
      }
      break;
    }
    case 'CapWall':{
      const n=o.n,w=L/n;
      for(let j=0;j<n;j++){
        const x=-r+w*(j+.5),y=relief(x);
        box(x,y-.157,0,w,2.184,.238,c);
        box(x,y+2.019,0,w,.09,.294,green);
        box(x,y+.025,0,w,.219,.262,'#948679');
        if(q){
          for(let i=1;i<20;i++)plane(x,y+.224+i*.089,.121,w,.009,'#9b9281');
          const tones=['#c9b698','#aea591','#c7b2a1','#bcb7a4'];
          for(let i=0;i<(q===2?53:15);i++){
            const t=((i*43+37*j)%89)/89;
            plane(x+(t-.5)*(w-.21),y+.228+.089*((47*i+j)%20),.124,.197,.078,tones[(i+j)%4]);
          }
        }
        pier(x-w*.5,2.092,'#c7af94',green);
      }
      if(n>1)pier(r,2.092,'#c7af94',green);
      break;
    }
    case 'CapPier':pier(0,2.091,c,green);break;
    case 'StonePrint':{
      for(const d of [-1,1]){
        const x=d*(r*.5+.013);
        box(x,.087,0,r-.026,1.982,.097,c);
        for(const y of [.103,2.03])box(x,y,.053,r,.044,.058,'#5e574a');
        box(d*.023,.086,.053,.041,1.972,.043,'#52483f');
        if(!q)continue;
        const colours=['#6c6858','#665a44','#9b8b73','#938773','#a69b86','#534d41'];
        for(let i=0;i<16;i++){
          const n=q===2?12:7;
          for(let j=0;j<n;j++){
            const s=.072+.182*Math.sin(i*717+j*21),w=(r-.109)/n;
            const u=x-(r-.14)/2+w*(j+(s+.28)*.52),y=.132+i*.117;
            const t=.1+.019*Math.cos(i*13.8+j);
            B.quad(p(u,y,.052),p(u+w*.83,y+s*.052,.052),
              p(u+w*(.87-s),y+t,.052),p(u+s*.22,y+t*.89,.052),colours[(i*i+17*j+i*3)%6],'',.91);
          }
        }
      }
      box(.157,1.049,.101,.161,.045,.086,dark);
      break;
    }

    case 'WestPillarGate':{
      const wicket=r-1.296,w=(L-1.296)*.5;
      for(const x of [-r+w*.5,-r+w*1.5,r-.648]){
        const size=x>r-1.29?1.289:w;
        box(x,.09,0,size-.038,2.033,.099,c);
        if(!q)continue;
        for(const y of [.133,1.951])box(x,y,.068,size,.048,.042,'#67443a');
        for(let i=1;i<Math.floor(size/.098);i++)
          plane(x-size*.5+i*.098,.136,.053,.024,1.815,'#633e33');
      }
      for(const x of [-r,wicket,r])pier(x,2.089,white,slate);
      box(wicket+.32,1.103,.073,.152,.04,.08,dark);
      break;
    }
    case 'LetterLight':{
      const oxide='#684438';
      post(0,-.168,0,.048,2.673,oxide);
      rod(0,2.494,0,-.219,2.659,.024,.036,oxide);
      rod(-.206,2.659,.024,-.845,2.678,.034,.032,oxide);
      rod(-.846,2.683,.034,-.848,2.578,.034,.027,dark);
      post(-.848,2.512,.034,.136,.094,slate,.056);
      post(-.848,2.436,.034,.039,.096,'#ddd2ae');
      if(q)rod(0,2.237,0,-.507,2.648,.028,.021,oxide);
      box(-.023,1.081,.036,.386,.333,.181,'#416478');
      box(-.022,1.343,.132,.308,.034,.052,dark);
      plane(-.022,1.308,.143,.274,.021,dark);
      F.disk(.064,1.168,.135,.021,white);
      break;
    }
    case 'Bent':
      rod(0,-.118,0,-.042,.413,.023,.032,'#6f4935');
      rod(-.042,.413,.023,.007,.615,.108,.031,'#6e563d');
      break;
    case 'RoughStack':{
      const tones=['#827c71','#979082','#8e8b82','#938879','#9b9383'];
      for(let i=0;i<3;i++)for(let j=0;j<2;j++)for(let t=0;t<3;t++){
        const d=3*i+5*j+t,x=(j-.5)*(r-.041)+.046*Math.sin(d),y=.493*i+.009*Math.sin(d*.814);
        const z=(t-1)*.674+.062*Math.cos(d*.617);
        box(x,y-.048,z,r-.112,.522,.656,tones[d%5]);
        if(!q)continue;
        if(t===2){
          const a=x+.107+.36*Math.cos(d*7),v=z+.332;
          B.tri(p(a-.116,y+.476,v),p(a+.164,y+.476,v),p(a,y+.328,v),slate,.83);
          rod(a,y+.365,v,a-.091,y+.235,v,.011,'#5e574c');
          rod(a-.091,y+.241,v,a+.015,y+.015,v,.009,slate);
          plane(x,y+.008,v,r-.16,.031,'#787061');
        }
        if(i===2)for(const u of [x-.55,x+.55]){
          rod(u-.049,y+.47,z,u-.031,y+.559,z,.014,dark);
          rod(u+.049,y+.47,z,u+.031,y+.559,z,.014,dark);
          rod(u-.033,y+.559,z,u+.033,y+.559,z,.014,dark);
        }
      }
      break;
    }
    case 'IrisGate':{
      const pine='#1e5843',w=(L-1.185)*.5;
      for(let i=0;i<3;i++){
        const b=i===2?1.185:w,x=-r+i*w+b*.5;
        box(x,.096,0,b-.046,1.937,.096,pine);
        if(i<2){
          const h=i?x-b*.5:x+b*.5;
          B.tri(p(x-b*.5,2.029,.021),p(x+b*.5,2.029,.021),p(h,2.203,.021),pine,.84);
          rod(h,2.201,.061,2*x-h,2.025,.061,.041,c);
        }else box(x,2.008,.051,b,.077,.081,c);
        box(x-b*.5,.029,.052,.098,2.045,.111,c);
        box(x,.168,.069,b,.059,.071,c);
        if(!q)continue;
        for(let j=0;j<3;j++){
          const y=.381+j*.706;
          box(x-b*.5+.109,y,.082,.217,.092,.047,c);
          post(x-b*.5+.045,y-.036,.123,.032,.138,slate);
        }
        box(x,1.747,.067,b,.068,.07,c);
        if(i===2)box(x+.412,.971,.096,.134,.073,.082,slate);
        if(q===2)for(let j=1;j<b/.26;j++)
          plane(x-b*.5+j*.26,.101,.051,.02,1.909,'#204b43');
      }
      box(r,.029,.052,.099,2.052,.108,c);
      break;
    }
    default:return false;
  }
  return true;
}

function paintFanTiles(ctx,o,quality){
  const [x,z,u,v]=o.p,rose=o.finish.rose;
  ctx.save();ctx.clip();ctx.translate(x,z);
  ctx.rotate(Math.atan2(v-z,u-x));
  ctx.fillStyle=rose?'#ad9c90':'#b7b09d';
  ctx.fillRect(-14,-14,44,28);
  if(quality===2){
    // Rows of square concrete pavers, inlaid with a brick-coloured lozenge.
    const n=Math.ceil(Math.hypot(u-x,v-z)/.295);
    for(let i=-5;i<48;i++){
      const dz=.295*i;
      ctx.fillStyle='#62584b75';
      ctx.fillRect(-2,dz,(n+11)*.295,.022);
      for(let j=-5;j<n+5;j++){
        const dx=.295*j;
        ctx.fillStyle='#64574860';
        ctx.fillRect(dx,dz,.026,.29);
        if(rose?((i+j)%5===0||(i-j)%5===0):((i+j)%21===0&&(i-j)%3===0)){
          ctx.fillStyle=rose?'#985f4f':'#a09886';
          ctx.fillRect(dx+.018,dz+.019,.269,.268);
        }
      }
    }
  }
  ctx.restore();
}
