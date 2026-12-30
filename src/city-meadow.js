'use strict';

// The meadow above the Nezhegol. The frontages turn independently of
// the carriageway. Positive v points from the cottages to the river.
function meadowSite(site){
  const bearing=-2.972894656329236+.221+.269;
  return {...site(...titovkaSite(site).point(155.03,-14.61),bearing),a:bearing};
}

function detailMeadow({site,grades,model,patches}){
  const yard=meadowSite(site),{point,car,poly,put,row,fence,rect}=yard;
  function house(key,tit,color,roof,h,pitch,extra={}){
    const face=streetFront(site,key,1),depth=streetFront(site,key,0).length;
    const floor=extra.floors||1;
    model(key,{tit,front:1,color,roof,floorHeight:(h-.45)/floor,floors:floor,noChimney:true,
      sill:levelFront(face,grades,face.length*.505,-depth-.824,.52,2.21),depth,pitch,...extra});
  }
  const brick='#ae6647',gray='#757776',coal='#565550',red='#8e4138';
  const face={meadow:true},asymmetric={...face,flatRoof:true};
  house(-405,'seams',brick,'#99554b',3.31,2.37,face);
  house(-406,'greenDoor','#857258',gray,2.74,1.28,{shape:'gabled',ridge:0});
  house(-407,'slateHip','#ae6846','#6b6d6c',3.45,3.55,face);
  house(-408,'wing','#9b5335','#656363',3.11,1.52,face);
  house(-409,'repair','#b9b7ac','#777770',3.19,3.43,face);
  house(-410,'lowGarage','#a16b4b',gray,2.75,.41);
  house(-411,'render','#b2a288','#569865',3.33,2.44,face);
  house(-412,'offset','#979488',coal,6.32,2.13,{...asymmetric,floors:2,apex:-1.52});
  house(-413,'blueFret',brick,'#558480',3.41,2.18,face);
  house(-414,'kiosk','#b61819','#982022',2.52,0,asymmetric);
  house(-415,'no36','#847b69','#b0aaa1',3.34,2.56,{...asymmetric,apex:-1.61});
  house(-416,'lowGarage','#926148',gray,2.66,1.22);
  house(-417,'orchard','#a55e42','#746658',3.48,2.49);
  house(-418,'wing','#9b5335','#75695d',2.8,.46,face);
  house(-419,'no40','#a75231','#ab4d4d',3.71,2.94,{...asymmetric,apex:-.38});
  house(-420,'porch','#754c34',red,2.91,0,{flatRoof:true});
  house(-421,'no42','#a55b3b','#696569',3.41,2.58,{...asymmetric,apex:-1.55});
  house(-422,'back','#97624d',gray,3.56,2.72);
  house(-423,'clad','#c9baa1','#b4b5af',3.19,2.23,face);
  house(-424,'work','#704a37','#656459',3.42,1.03);

  const sheet=(l,b,r,f,paint,extra)=>fence('svcSheet',l,b,r,f,{paint,fenceWidth:.085,...extra});
  const rail=(l,b,r,f,paint,style='Fence')=>fence('tit'+style,l,b,r,f,{paint,fenceWidth:.083});
  const gate=(u,v,step,paint,style='wicket',turn=0,extra={})=>
    put('titGate',u,v,turn,{step,paint,style,fenceWidth:.126,...extra});
  const blue='#1e5194',pine='#246549',reed='#83a588',ash='#939387';
  const custom=(kind,u,v,step,angle=0,more={})=>put('titMeadow'+kind,u,v,angle,{step,fenceWidth:.111,...more});
  // Birch and small fruit tree in the brown palisade, then a blue wicket
  // with a separate double gate and a row of narrow dark iron pickets.
  rail(17.46,-7.95,29.03,-7.43,'#6d4031');
  rail(29.03,-7.43,29.47,-12.1,'#6d4031');
  gate(32.22,-11.89,5.63,blue,'wicket',-.083);
  rail(35,-11.63,44.47,-11.14,'#33523a','MeadowWire');
  rail(44.47,-11.14,48.36,-11.25,'#355d48','MeadowWire');
  gate(50.96,-11.4,5.22,'#1e644f','wicket',.055);
  sheet(53.56,-11.54,57.22,-11.91,ash);
  sheet(57.22,-11.91,57.44,-9.41,ash);
  sheet(57.44,-9.41,65.19,-10.16,ash);
  sheet(65.19,-10.16,65.08,-12.59,ash);
  gate(68.22,-12.88,6.32,'#6e3c36','panel',.088);
  for(const [u,v] of [[65.16,-12.61],[69.42,-12.98],[71.31,-13.17]]){
    put('titMeadowPillar',u,v,.088,{step:.371,fenceWidth:.371});
  }
  // The tin kiosk is set forward of the fence. Leave access to the side door.
  sheet(80.48,-18.54,81.1,-13.07,pine);
  gate(84.03,-13.15,5.86,'#255842','wicket',.04);
  sheet(86.97,-13.27,92.9,-13.88,'#234f40');
  rail(92.9,-13.88,98.78,-14.31,pine);
  rail(98.78,-14.31,99.64,-21.42,pine);
  gate(102.02,-21.79,4.87,pine,'panel',.15);
  sheet(104.42,-22.16,106.27,-21.53,'#395c4a');
  // White scalloped fence, blue posts, gilt ironwork and blue garage.
  rail(107.55,-15.26,119.54,-15.89,'#ece8d9','MeadowScallop');
  rail(119.54,-15.89,119.41,-20.36,'#ece8d9','MeadowScallop');
  custom('Scroll',122.41,-18.52,4.39,.068);
  sheet(124.59,-18.67,129.44,-18.88,blue);
  sheet(129.44,-18.88,129.71,-22.94,blue);
  rail(129.44,-18.88,137.46,-19.35,'#655943');
  sheet(137.46,-19.35,139.26,-19.18,ash);
  gate(141.39,-19.47,4.29,'#275e5e','wicket',.123);
  sheet(143.52,-19.73,145.84,-19.83,ash);
  sheet(145.84,-19.83,147.09,-16.59,ash);
  rail(146.77,-11.69,155.43,-12.36,reed,'MeadowRing');
  rail(155.43,-12.36,155.09,-17.29,reed,'MeadowRing');
  gate(159.77,-16.48,5.83,'#87a888','panel',.096);
  sheet(162.68,-16.76,164.14,-16.84,'#898d86');
  rail(162.68,-15.19,166.1,-15.56,reed,'MeadowRing');
  rail(166.1,-15.56,174.59,-15.53,'#617160');
  rail(174.59,-15.53,174.73,-19.61,'#617160');
  sheet(174.73,-19.61,176.395,-19.49,pine);
  sheet(176.395,-19.49,178.06,-19.37,pine,{address:-421,plate:'meadow42',mailbox:'#596873',mailOffset:-.48});
  gate(181.48,-19.3,6.84,'#256d4d','panel',-.013);
  rail(184.9,-19.25,194.44,-19.34,'#674c41');
  sheet(194.44,-19.34,195.35,-21.81,'#7c5235');
  // The silver saloon faces the town. The short red hatch is nose in.
  car(42.39,-5.22,-1.91,'#bfc4c8','saloon',{sunStrip:true});
  car(67.27,-8.89,2.937,'#973532','hatch');
  put('tree',17.48,-7.39,.23,{height:13.33,birch:true,wild:true,lean:-2.06});
  put('titSand',15.84,-6.38,0,{radius:1.04});
  put('titSand',84.74,-8.77,0,{radius:1.77});
  put('titSand',189.42,-16.93,0,{radius:1.36});
  put('titMeadowScrap',155.45,-10.37,.132,{step:2.46,fenceWidth:1.17});
  put('titMeadowTimber',163.71,-13.62,-.09,{step:3.26,fenceWidth:.94});
  put('titMeadowSeat',118.91,-15.43,1.37,{step:1.66,fenceWidth:.39});
  for(const [u,v,h] of [[20.56,-9.69,5.37],[22.19,-9.68,7.53],[37.18,-10.67,5.21],
    [45.41,-10.11,8.35],[73.36,-13.72,4.23],[76.92,-13.82,3.79],[79.48,-14.76,5.26],
    [102.78,-8.07,8.96],[110.21,-17.94,6.01],[114.61,-18.19,4.13],[128.03,-9.72,4.28],
    [132.63,-18.41,7.26],[151.43,-12.94,7.84],[163.28,-16.36,5.61],[167.15,-14.83,10.43],
    [173.62,-14.91,4.41],[186.36,-16.91,4.71],[193.07,-17.2,5.74]]){
    put('tree',u,v,u,{height:h,wild:true,birch:u===132.63||u===151.43});
  }
  for(const [u,v,x,z,h] of [[18.51,-9.61,20.44,-8.56,2.12],[23.58,-8.5,26.99,-8.61,.62],
    [53.74,-10.95,56.12,-10.58,.65],[71.77,-14.14,74.9,-14.58,1.1],
    [76.93,-13.13,78.38,-13.05,1.15],[88.34,-12.65,89.41,-12.71,.69],
    [91.46,-6.17,93.89,-5.83,2.2],[96.52,-5.89,97.09,-6.91,1.48],[102.53,-10.21,105.13,-13.12,2.56],
    [107.67,-12.71,110.23,-10.82,2.95],[125.07,-17.45,126.59,-17.19,.79],[132.44,-19.64,138.71,-20.06,.92],
    [149,-13.1,153,-13.62,.66],[170.43,-16.32,173.87,-16.38,1.62],[188.48,-17.93,194.12,-16.98,2.4]]){
    row('bush',u,v,x,z,Math.min(h*.89,1.78),{height:h,wild:true});
  }
  for(let i=0;i<43;i++){
    const u=11.6+4.68*i,v=-64.81-4.41*Math.cos(i*1.41);
    put('tree',u,v,i,{height:14.66+Math.cos(i*3.94)*2.65,wild:true,pine:true,bor:true});
  }
  meadowShoulders(yard,patches);
  meadowBank(yard,grades);
}


// Worn gravel broadens into the garden drives. Tyre ruts are drawn in the
// local frame of the whole shoulder so they also meet on tile boundaries.
function meadowShoulders({poly,point,rect,a},patches){
  const shoulder=(track,...pts)=>patches.push(['gravel',
    pts.flatMap(([u,v])=>point(u,v)),{meadow:track,base:point(0,0),a}]);
  shoulder('porches',[9.7,-2.23],[26,-1.24],[55,.27],[79,-.08],[94.4,-.49],
    [89.91,-3.86],[87.18,-4.58],[85.39,-12.94],[81.72,-12.93],[79.34,-5.24],
    [72.93,-3.45],[71.43,-13.02],[64,-12.35],[64.37,-7.77],[56.59,-8.6],
    [53.35,-11.43],[49.14,-11.14],[38.33,-7.82],[35.21,-11.53],[29.21,-11.75],
    [29.18,-7.06],[32.71,-4.43],[17.71,-3.66]);
  shoulder('cottages',[90.01,-.71],[133.41,-.94],[162,-3.31],[185.05,-5.47],[211.84,-8.13],
    [202.41,-10.51],[190.7,-10.53],[185.33,-14.37],[184.18,-19.22],[177.41,-19.47],
    [173.64,-11.21],[166.63,-9.22],[161.96,-11.57],[161.67,-16.13],[157.78,-15.86],
    [156.63,-10.12],[147.17,-8.22],[140.83,-7.7],[137.47,-5.34],[134,-4.18],
    [128.74,-11.45],[126.33,-14.71],[123.92,-18.54],[120.38,-18.41],
    [120.48,-9.51],[117.85,-5.6],[110.39,-4.79],[100.17,-3.83],[98.26,-4.58]);
  poly('gravel',[77.79,-12.93],[86.94,-13.18],[91.32,-5.39],[82.24,-3.58]);
  poly('gravel',[98.24,-5.81],[98.29,-7.69],[99.91,-11.91],[100.17,-21.45],
    [104.41,-22.05],[104.02,-15.18],[103.31,-8.12],[100.47,-3.26],[98.61,-2.2]);
  for(const [u,v,w,d] of [[15.92,5.08,4.87,1.51],[36.79,5.88,8.47,1.53],
    [46.79,6.51,2.14,.91],[81.87,-2.19,2.56,.81],[162.37,12.08,1.74,.77],
    [177.81,10.96,2.58,1.41],[183.76,9.21,3.54,.81]]){
    rect('puddle',u-w/2,v-d/2,u+w/2,v+d/2);
  }
  shoulder('earth',[11.83,6.41],[19.71,7.19],[23.36,12.63],[35.78,14.01],[41.68,12.61],
    [42.21,6.92],[47.99,7.59],[47.02,17.92],[52.26,27.18],[53.83,37.14],[48.52,40.45],
    [32.06,39.76],[28.82,32.19],[29.62,21.03],[25.43,18.52],[18.86,16.81],[17.69,9.81]);
  poly('sand',[42.35,27.42],[48.18,30.22],[50.91,34.41],[48.78,36.7],[41.37,32.12]);
  // The mapped descent is the separate sandy turn, well past the foundation.
  poly('sand',[132.79,5.54],[137.73,3.07],[141.36,5.47],[142.41,10.01],
    [146.63,16.78],[139.84,21.76],[135.31,20.23],[136.17,13.61],[137.06,9.54]);
  patches.push(['wornGrass',[[149,6],[210,1.69],[235,1.67],[234,24.76],[158,25.37]]
    .flatMap(([u,v])=>point(u,v)),{base:point(0,0),a}]);
  // Twin narrow ruts leave a grass strip behind the red kiosk and at No. 36.
  for(const [x,z,u,v] of [[100.26,-5.31,102.41,-21.87],[124.57,-5.52,122.78,-18.36],
    [144.17,-5.49,141.55,-19.27],[180.03,-9.64,181.76,-19.59]]){
    for(const delta of [-.84,.84]){
      poly('sand',[x+delta-.256,z],[x+delta+.256,z],[u+delta+.213,v],[u+delta-.213,v]);
    }
  }
}

function paintMeadowSurface(g,{a,base,meadow},q){
  g.save();g.clip();g.translate(...base);g.rotate(-a);
  let seed=897;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const wet=meadow==='earth',east=meadow==='porches';
  const turn=meadow==='turn';
  const l=turn?200:wet?9:east?9:88,b=turn?-29:wet?4:-21,width=turn?114:wet?46:east?86:126;
  g.fillStyle=wet?'#7b695a':east?'#a69986':'#928676';g.fillRect(l,b,width,40);
  if(q)for(let i=0;i<Math.floor(width*12);i++){
    g.fillStyle=i%3?'#3e2d2424':'#e7d5ad42';
    g.beginPath();g.ellipse(l+rand()*width,b+rand()*(wet?38:22),.08+rand()*.71,.04+rand()*.322,rand()*3,0,Math.PI*2);g.fill();
  }
  const lines=turn?[[212,-9,209,-14,210,-21],[209,-9,240,-12.1,260,-14.37],
    [240,-11,254,-13,252,-25.1],[244,-12.75,264,-13.1,275,-16.03],
    [265.02,-15.27,267.76,-19,266.04,-28],[277.77,-15.68,280.96,-20.47,281.68,-27.91]]:
    wet?[[19,4,19,17,29,16],[44.56,6,48,17,37,17],[27,16,42,16,50,33],[51,34,40,25,29,29]]:
    east?[[19,-2.7,33,-2.38,32,-11.89],[30,-3.03,39,-6.76,47,-7.41],[72,-1.63,67,-5.71,68,-13.23],
    [56,-3.74,63,-5.25,69,-4.51],[35,-3,61,-2.86,86,-1.49],[21,-4.78,46,-2.01,70,-2.62]]:
    [[153,-4.83,123,-2.34,121.83,-19.1],[107,-3.14,153,-2.7,187,-8.37],
    [140,-5.89,158,-7.47,158.53,-16.24],[165,-6.92,183,-8.39,181.74,-20.47],[198,-8.54,175,-9.45,179.71,-19.66]];
  for(const [x,z,c,d,y,t] of lines){
    const ang=Math.atan2(y-x,t-z);
    for(const side of [-.79,.79]){
      const dx=side*Math.cos(ang),dz=-side*Math.sin(ang);
      g.beginPath();g.moveTo(x+dx,z+dz);g.quadraticCurveTo(c+dx,d+dz,y+dx,t+dz);
      g.lineWidth=wet?.66:.43;g.strokeStyle=wet?'#4b382f96':'#53463860';g.stroke();
      g.lineWidth=wet?.42:.26;g.strokeStyle=wet?'#332f2c83':'#ccb9957d';g.stroke();
      if(q>1){g.setLineDash([.055,.111]);g.strokeStyle='#35292050';g.stroke();g.setLineDash([])}
    }
  }
  g.restore();
}

function meadowBank(yard,grades){
  const {a,point,row,put,fence}=yard;
  // At the western end of the burgundy return the lot is still at footing
  // height. The hollow centre is crossed by two interior strip foundations.
  fence('svcSheet',19.47,31.34,15.7,47.73,{paint:'#643531',fenceWidth:.087});
  const pad=(u,v,half,depth,fade,turn=0)=>{
    const [x,z]=point(u,v);
    grades.push({x,z,a:a+turn,half,fade,anchor:[x,z],profile:[[-depth,0],[depth,0]]});
  };
  pad(31.62,31.19,5.87,6.47,4.84,.123);
  const frame=(u,v,w,b)=>put('titMeadowFoot',31.62+u*.9924+v*.1227,31.19-u*.1227+v*.9924,b+.123,
    {step:w,fenceWidth:.375});
  for(const v of [-5.59,0,5.59])frame(0,v,10.22,0);
  for(const u of [-4.94,.76,4.94])frame(u,0,11.38,Math.PI/2);
  for(const [u,v,r] of [[39.01,25.89,2.51],[40.17,29.03,2.67],[37.18,21.36,1.76],[46.09,33.73,1.67]]){
    put('titSand',u,v,0,{radius:r});
  }
  put('titMeadowElm',23.31,11.52,-.082,{step:.52,fenceWidth:.55});
  // A plateau around the play equipment gives way to a steeper descent.
  pad(185.71,14.27,13.76,7.29,7.41,.091);
  const play=(name,u,v,turn,step,w)=>put('titMeadow'+name,u,v,turn,{step,fenceWidth:w});
  play('Swing',181.74,12.36,.091,1.93,1.31);
  play('Slide',186.37,14.21,.554,.821,3.51);
  play('Balance',190.44,12.67,.451,3.24,.49);
  play('Bars',195.17,11.72,.092,2.93,.11);
  play('Sandpit',185.18,19.93,.091,2.36,2.36);
  for(const [u,v] of [[180.06,18.61],[190.08,18.04]])play('Bench',u,v,.091,2.23,.52);
  for(const [u,v,a] of [[201.31,7.36,1.14],[202.06,8.36,.74],[203.12,8.57,.14],[204.25,8.31,-.23],[205.46,7.95,-.37]]){
    play('Hoop',u,v,a,1.04,.264);
  }
  meadowTrees(yard);
}

// The opposite bank sits lower than the street. Layer the brown willow
// scrub, gaps and the crowns above it. Keep the sandy descent and little
// bays open, and leave the low ground before the playground unplanted.
function meadowTrees({put,row}){
  let seed=10572;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  function grove(start,end,z,h,count,spread){
    for(let i=0;i<count;i++){
      const u=start+(end-start)*(i+rand())/count;
      const v=z+spread*(rand()-.5)+Math.cos(.118*u)*2.8;
      put('tree',u,v,rand()*3.14,{height:h*(.66+.44*rand()),width:.88+.37*rand(),wild:true,bank:true});
    }
  }
  for(const [u,v,h] of [[13,81,5.12],[26,83,4.68],[56,91,5.2],[68,80,4.36],[79,82,6.42],
    [122,65,6.46],[137,76,7.72],[151,78,6.26],[159,76,7.68],[196,61,6.4],[216,48,6.1],[239,44,7.71],
    [241,49,6.66],[231,51,5.58],[256,54,9.54],[278,47,5.61],[284,45,5.67],[300,45,8.35]]){
    put('tree',u,v,v,{wild:true,willow:true,height:h});
  }
  for(const [u,v,x,z,h] of [[0,79,17,84,1.45],[32,86,42,88,1.96],[56,78,81,74,1.81],
    [64,46,74,55,1.38],[91,56,103,54,1.04],[126,58,139,62,1.53],[152,62,161,66,2.38],
    [174,61,191,63,1.38],[215,52,234,44,2.48],[19,49,32,55,2.7],[158,38,161,39,.677],
    [235,48,261,53,1.84],[268,47,289,39,2.63],[299,45,339,52,3.71]]){
    row('bush',u,v,x,z,Math.max(h*.826,1.15),{height:h,wild:true});
  }
  for(const args of [[-90,-10,152,14,18,14],[-65,42,160,20,28,21],[14,62,146,11,10,9],
    [-90,338,227,22.6,94,32],[-50,78,189,19.5,23,21],[133,197,186,16.3,17,9],
    [163,282,172,16.3,26,17],[203,360,144,14.4,28,15],[231,369,121,13.2,28,16],
    [256,311,111,9.51,13,6],[207,242,127,7.66,6,4],[177,213,151,9.4,7,6],
    [-55,9,67,10,16,12],[18,79,81,12.41,12,9],[61,82,70,6.3,9,9],
    [121,172,86,12.86,17,12],[116,159,73,9.33,10,11],[156,176,68,6.12,9,7],
    [189,203,51,8.35,6,8],[195,213,56,5.81,6,7],[227,241,51,5.43,5,4],
    [275,292,46,6.27,6,6],[325,358,43,9.47,6,5]]){
    grove(...args);
  }
  put('tree',196.54,39.86,.24,{height:11.35,width:1.04,wild:true,bank:true});
  put('tree',193.09,45.46,.86,{height:9.83,width:.825,wild:true,bank:true});
}

function paintMeadowPlates({g,rect,circle,paint,reserve,text}){
  paint('meadow36',112,64,()=>{
    g.scale(112/144,64/84);
    rect(2,2,140,51,'#204087');rect(4,4,136,47,'#9badd3');rect(6,6,132,43,'#193d88');
    circle(72,40,41,'#243d7c');circle(72,40,39,'#9badd3');circle(72,40,37,'#1b4089');
    rect(28,11,91,31,'#1b4089');
    text('МОЧАЛИНА',72,24,17,'white',120);
    text('36',72,56,30,'white',72);
  },...reserve(112,64));
  paint('gate97',56,40,()=>{
    g.scale(56/68,40/52);
    rect(0,0,68,52,'#dad8cd');
    text('97',34,27,42,'#202231',50);
  },...reserve(56,40));
  paint('plaque103',112,64,()=>{
    const white='#e9e9e7',blue='#253b7c';
    circle(56,34,29,white);circle(56,34,27,blue);
    rect(2,2,108,31,white);rect(4,4,104,27,blue);
    rect(31,24,50,12,blue);
    text('МОЧАЛИНА',56,18,16,white,97);
    text('103',56,42,22,white,45);
    for(let i=0;i<5;i++){
      const a=.307*(i-2);
      circle(56+24*Math.sin(a),34+24*Math.cos(a),1.18,white);
    }
  },...reserve(112,64));
  paint('plaque184',112,64,()=>{
    g.scale(112/144,64/84);
    const rim='#e6e3d6',face='#302533';
    circle(72,49,32,rim);circle(72,49,30,face);circle(72,49,28,rim);
    for(let i=0;i<2;i++){
      const c=i?face:rim,a=i*2;
      rect(3+a,23+a,138-2*a,28-2*a,c);
      rect(13+a,18+a,118-2*a,29-2*a,c);
      rect(25+a,12+a,94-2*a,19-2*a,c);
      rect(44+a,6+a,56-2*a,25-2*a,c);
    }
    text('У Л И Ц А',72,17,9,rim,54);
    text('МОЧАЛИНА',72,35,18,rim,126);
    text('184',72,62,20,face,44);
  },...reserve(112,64));
  paint('meadow42',64,40,()=>{
    rect(0,0,64,40,'#eee8d8');text('42',32,21,32,'#2c3033',52);
  },...reserve(64,40));
}

function drawMeadowFace(B,F,i,L,H,bottom,q,m,{window,chimney,rod,door}){
  const {p,box,plane,post,s}=F,kind=m.tit,r=L/2,street=i===1;
  const chalk='#eeecde',wood='#564237',zinc='#8a9290',dark='#322e2b';
  if(kind==='kiosk'){
    plane(0,bottom,-.035,L,.176-bottom,'#51453b');
    for(let n=0;n<3;n++)box((r-.171)*(n-1),-.204,.02,.162,.407,.132,'#413937');
    plane(0,.151,0,L,H-.104,m.color,'fluted');
    for(const x of [-r+.047,r-.047])box(x,.128,.021,.111,H-.104,.107,'#9e131c');
    box(0,.13,.021,L,.114,.104,'#ba1d24');
    box(0,H-.075,.047,L+.174,.153,.211,'#bc1726');
    if(street){
      const h=1.19,w=L-.53;
      box(0,.752,.033,w+.133,h+.177,.09,chalk);
      plane(0,.836,.097,w,h,'#393b3b');
      for(const x of [-w*.32,-.172,.274,w*.268])box(x,.836,.113,.054,h,.058,chalk);
      plane(.051,1.094,.147,.445,.501,'#352f2d');
      box(.051,1.093,.218,.534,.049,.223,chalk);
      box(.051,1.617,.136,.545,.057,.063,chalk);
      box(0,.743,.146,w+.21,.068,.254,zinc);
      box(0,H-.197,.085,L-.243,.049,.143,dark);
      for(const side of [-1,1])box(r*side*.89,H-.28,.115,.074,.263,.103,'#7c1d19');
    }else if(i===2){
      plane(0,.177,.058,.978,2.1,'#771621');
      plane(0,.197,.082,.909,2.017,'#85151d','fluted');
      box(-.331,1.13,.124,.14,.038,.117,'#503434');
    }
    return;
  }
  const clay=kind==='repair'||kind==='render'||kind==='no36'||kind==='offset';
  const skirt=kind==='no40'?'#873d29':kind==='blueFret'?'#336853':'#6d5747';
  plane(0,bottom,0,L,H+.079-bottom,m.color);
  plane(0,bottom,.013,L,.472-bottom,skirt);
  if(q){
    const n=Math.ceil(L/3.66);
    for(let k=0;k<n;k++){
      const x=-r+(k+.5)*L/n;
      for(let j=0;j<m.floors;j++)plane(x,.462+j*m.floorHeight,.019,L/n,m.floorHeight+.054,
        m.color,clay?'whitewash':'brick');
    }
    box(0,.451,.023,L,.061,.123,'#8a8477');
  }
  if(kind==='clad'||kind==='no36'&&street){
    for(let k=0;k<4;k++)plane(0,.469+(H-.44)*k/4,.021,L,(H-.44)/4+.002,m.color,kind==='clad'?'sidings':'whitewash');
  }
  if(m.apex!==undefined){
    const white=kind==='no36',two=kind==='offset',beige=kind==='no42';
    const color=two?m.color:white?'#e1e2d9':beige?'#d9c9a7':'#aa9671';
    if(i===1||i===3){
      // Off-centre gables and one raised lip on the raw cement house.
      const peak=street?m.apex:-m.apex,top=H+m.pitch,t=H+.047;
      const end=side=>p(r*side,t,.032);
      B.tri(end(-1),end(1),p(peak,top,.032),color,s);
      if(q&&!two)for(let y=t+.122;y<top;y+=.153){
        const k=(y-t)/(top-t),w=L*(1-k);
        box(k*peak,y,.052,w,.026,.037,white?'#c2c3bd':'#958868');
      }
      for(const d of [-1,1]){
        const lip=two&&d===(street?1:-1)?.49:0;
        const x=d*(r+.435),y=t-m.pitch*.435/(r-d*peak);
        rod(x,y,.328,peak,top+lip,.328,.085,wood);
        rod(x,y+.081,.328,peak,top+lip+.081,.328,.038,m.roof);
        if(street){
          B.quad(p(x,y,.323),p(x,y,-m.depth-.355),p(peak,top+lip,-m.depth-.355),
            p(peak,top+lip,.323),m.roof,'',d>0?.96:1.04);
          if(q){
            for(let u=.274;u<m.depth+.255;u+=.366)
              rod(x,y+.026,-u,peak,top+lip+.026,-u,.026,m.roof);
            rod(x,y,-m.depth-.34,x,y,.32,.073,zinc);
          }
          if(lip){
            const f=B.frame(...p(peak,top,-m.depth*.5),F.a-Math.PI/2);
            f.plane(0,0,0,m.depth,.53,m.color);
            for(let j=0;j<4;j++)f.plane(-m.depth/2+1.23+1.45*j,.074,.062,.61,.307,'#343331');
          }
        }
      }
      if(white&&street){
        box(peak,H+.985,.056,.97,.891,.067,'#444a49');
        for(let k=0;k<8;k++)box(peak,H+1.013+k*.103,.099,1.04,.04,.064,'#5b635b');
      }
    }
  }else if(q&&street){
    const run=Math.min(r,m.depth/2),top=H+.102;
    const seam=kind==='seams',sheet=seam?'#6a3833':m.roof;
    for(let x=-r+.159;x<r;x+=seam?.676:.189){
      const d=Math.min(run,r-Math.abs(x));
      rod(x,top,.012,x,top+m.pitch*d/run,-d,seam?.029:.02,sheet);
    }
    for(const d of [-1,1])rod(r*d,top,.012,d*(r-run),top+m.pitch,-run,.054,seam?'#9c5145':zinc);
  }
  box(0,H-.093,.088,L+.238,.161,.242,wood);
  if(q){
    box(0,H-.173,.059,L+.13,.066,.139,kind==='no40'?'#6a4934':chalk);
    for(const d of [-1,1]){
      const x=d*(r-.133);
      const pipe=kind==='no40'?'#80392c':zinc;
      rod(x,.18,.142,x,H-.456,.142,.055,pipe);
      rod(x,H-.456,.142,x,H-.145,.221,.053,pipe);
      rod(x,.166,.142,x,.096,.388,.058,pipe);
    }
  }
  if(!street){
    if(kind==='repair'||kind==='wing')return;
    if(i===3)door(.09,.193,.977,2.16,zinc,'#543e37');
    for(let j=0;j<Math.floor(L/3.44);j++){
      const x=-r+1.63+j*3.44;
      if(i===3&&Math.abs(x)<1.531)continue;
      window(x,.91,1.116,1.337);
      if(m.floors>1)window(x,m.floorHeight+.611,1.331,1.39);
    }
    return;
  }

  if(kind==='repair'){
    // Chimney-coloured corrugated roof retained over two different wall
    // finishes. The open bay has a temporary wooden X and a short ladder.
    const w=L*.56,xc=-r+w/2;
    if(q)for(let j=0;j<8;j++){
      const count=6+j%2,step=w/6;
      for(let k=0;k<count;k++){
        const a=Math.max(0,k-j%2*.5),b=Math.min(6,k+1-j%2*.5);
        plane(-r+step*(a+b)/2,.447+j*.327,.029,(b-a)*step-.037,.294,
          ['#c0c1ba','#a8aba5','#d0cdc1','#aaafa7'][(j*31+k*7)%4]);
      }
    }
    box(xc,.151,.074,2.643,2.62,.076,'#23211e');
    for(const d of [-1,1]){
      rod(xc+d*.923,.287,.138,xc-d*1.126,2.58,.138,.068,'#746354');
      rod(.233+.243*d,.012,.714,.141+.243*d,2.641,.136,.037,'#6b5543');
    }
    for(let k=0;k<9;k++)rod(.003-.01*k,.278*k+.21,.677-.059*k,.456-.01*k,.278*k+.21,.677-.059*k,.025,wood);
    window(r-1.771,.935,1.819,1.46,chalk,false,6);
    for(let i=1;i<4;i++)box(r-2.681+i*.455,.932,.123,.051,1.466,.044,chalk);
    for(let i=1;i<3;i++)box(r-1.771,.932+.488*i,.123,1.819,.054,.044,chalk);
    return;
  }
  if(kind==='offset'){
    box(-1.48,m.floorHeight+.13,.024,3.456,2.723,.15,'#504b43');
    box(-1.48,m.floorHeight+.097,.596,3.685,.149,1.224,'#958a76');
    box(-1.43,m.floorHeight+.221,.136,1.04,2.4,.15,'#638294');
    for(const d of [-1,1])box(-1.48+d*1.694,m.floorHeight+.121,.943,.257,2.877,.286,m.color);
    for(let j=0;j<2;j++)window(1.875,.882+j*m.floorHeight,1.84,1.37);
    door(-1.61,.17,1.058,2.23,zinc,'#633f32');
    return;
  }
  const br=kind==='seams'||kind==='slateHip'||kind==='no40';
  const positions={seams:[-1.71,1.71],slateHip:[-2.667,-.27,2.103],wing:[-.15],
    render:[-2.61,-.35,2.27],blueFret:[-3.54,-.74,2.08],no36:[-2.76,-.55,2.04],
    no40:[-3.04,-.811,2.58],no42:[-5.144,-3.079,.22,4.31],clad:[-2.33,-.547,2.26]};
  for(const [j,x] of (positions[kind]||[]).entries()){
    const low=kind==='clad'||kind==='no42';
    window(x,kind==='no40'?1.09:.898,kind==='clad'&&j===2?1.683:1.095,
      low?1.219:1.48,chalk,br,br?5:1);
    if(q&&kind==='seams'){
      for(let k=0;k<3;k++)box(x,2.509+k*.087,.104,1.414+k*.124,.107,.166,chalk);
      for(const d of [-1,1])box(x+d*.656,.811,.083,.115,1.686,.111,chalk);
    }
  }
  if(kind==='seams'){
    post(-.66,H+.63,-4.95,.216,m.pitch-.079,'#763934',.214,8);
    post(-.66,H+m.pitch+.52,-4.95,.322,.232,'#6f382f',.111,8);
  }
  if(kind==='slateHip'||kind==='orchard'){
    chimney(-1.47,-5.22,m.pitch+.08);
    // Short open gable interrupting the hip over the attic.
    const z=-2.655,h=H+m.pitch+.046;
    B.tri(p(-.934,h-.99,z),p(.934,h-.99,z),p(0,h,z),dark,.72);
    for(const d of [-1,1]){
      B.quad(p(.954*d,h-1,z+.114),p(.954*d,h-1,z-1.781),p(0,h+.026,z-1.781),p(0,h+.026,z+.114),m.roof,'',d>0?.86:1.1);
      rod(.951*d,h-1,z+.11,0,h+.02,z+.11,.068,'#4c4136');
    }
  }
  if(kind==='no36'){
    plane(r-.941,2.223,.13,1.132,.661,'#ffffff','meadow36',1.16);
  }
  if(kind==='blueFret'||kind==='clad'){
    for(let j=0;j<2;j++)post(.494+j*.283,H-.214,-2.671,.081,m.pitch+.86,zinc);
  }
  if(kind==='no40'||kind==='slateHip'){
    rod(-r,2.912,.288,r,2.912,.288,.041,'#bb8f40');
    rod(-r+.321,.056,.288,-r+.321,2.923,.288,.043,'#bb8f40');
  }
  if(kind==='no42'){
    post(3.21,H-.074,-1.882,.022,2.267,'#414849');
    rod(2.46,H+1.957,-1.882,4.11,H+2.271,-1.882,.022,'#626565');
    for(let j=0;j<7;j++)rod(2.56+j*.217,H+1.975+j*.041,-2.183,2.56+j*.217,H+1.975+j*.041,-1.584,.019,zinc);
    const dish=B.frame(...p(-1.775,2.62,.34),F.a-1.025);
    dish.disk(0,0,0,.309,'#c7c9bd',.96,12);
    rod(-1.775,2.42,.34,-1.775,2.13,.046,.039,zinc);
  }
}


function drawMeadowProp(B,F,o,q,world,rod,relief){
  const {p,box,plane,post}=F,L=o.step,r=L/2,kind=o.kind.slice('titMeadow'.length);
  const gold='#bb8838',dark='#292b2e',paint=o.paint,blue='#365c82';
  const loop=(cx,cy,z,rx,ry,c,turn=0,steps=14,width=.014)=>{
    const at=i=>p(cx+rx*Math.cos(turn+Math.PI*2*i/steps),cy+ry*Math.sin(turn+Math.PI*2*i/steps),z);
    for(let i=0;i<steps;i++)B.rod(at(i),at(i+1),width,c,4);
  };
  if(kind==='Wire'||kind==='Scallop'||kind==='Ring'){
    const ring=kind==='Ring',bow=kind==='Scallop';
    for(const d of [-1,1]){
      const x=d*r,z=relief(x),c=bow?blue:paint;
      rod(x,-.115+z,0,x,1.063+z,0,.047,c);
      if(q)post(x,1.067+z,0,.068,.107,c,.021,5);
    }
    for(const y of [.189,bow?.58:.864])rod(-r,y+relief(-r),0,r,y+relief(r),0,.028,bow?blue:paint);
    if(!q)return;
    const n=Math.max(2,Math.round(L/(ring?.32:.163))),width=L/n;
    for(let j=0;j<n;j++){
      const x=(j+.5-n/2)*width,y=relief(x);
      if(bow){
        const h=.71+.323*(x/r)**2;
        box(x,y+.059,.026,width*.817,h,.047,paint);
        B.tri(p(x-width*.402,h+y+.059,.048),p(x+width*.402,h+y+.059,.048),p(x,h+y+.127,.048),paint,.91);
      }else if(ring&&q>1){
        for(let i=0;i<3;i++)loop(x,y+.235+i*.286,.005,width*.496,.144,paint,0,9,.014);
      }else rod(x,.118+y,0,x,.935+y,0,.015,paint);
    }
    return;
  }
  if(kind==='Pillar'){
    box(0,-.17,0,.366,2.284,.366,'#b5633b','brick');
    box(0,2.1,0,.41,.068,.41,'#8e4833');
    return;
  }
  if(kind==='Scroll'){
    const finish='#2f2c31';
    for(const d of [-1,1]){
      box(d*r/2,.037,0,r-.021,1.932,.091,finish);
      box(d*r,-.174,0,.128,2.332,.138,dark);
      post(d*r,2.171,0,.135,.117,gold,.004,4);
      box(d*r/2,1.966,.033,r,.035,.068,gold);
      if(!q)continue;
      for(const z of [.067,-.067]){
        loop(d*1.416,.961,z,.122,.135,gold);
        for(let j=0;j<7;j++){
          const a=j*Math.PI*2/7;
          loop(d*1.416+.237*Math.cos(a),.962+.237*Math.sin(a),z,.115,.114,gold,a,9);
        }
        const stem=(k,i)=>{
          const a=4.52*i/16,rad=.303-i*.014;
          return p(d*(1.412+k*(.511+rad*Math.sin(a))),.973+k*(.319+rad*Math.cos(a)),z);
        };
        for(const k of [-1,1]){
          for(let j=0;j<16;j++)B.rod(stem(k,j),stem(k,j+1),.027,gold,5);
          B.rod(stem(k,0),p(d*1.41,.97,z),.023,gold);
        }
      }
    }
    if(q){
      loop(0,1.074,.064,.125,.132,gold);
      for(let j=0;j<6;j++){
        const a=j*Math.PI/3;
        loop(.243*Math.cos(a),1.074+.225*Math.sin(a),.069,.153,.143,gold,0,12,.022);
      }
      for(const d of [-1,1]){
        for(const k of [-1,1]){
          const scroll=t=>{
            const b=t*.32,a=.368*(1-t/21);
            return p(d*(.743+a*Math.cos(b)),1.02+k*(.472+a*Math.sin(b)),.069);
          };
          B.rod(p(.23*d,1.02,.067),scroll(0),.023,gold);
          for(let i=0;i<20;i++)B.rod(scroll(i),scroll(i+1),.021,gold,4);
        }
      }
    }
    return;
  }
  if(kind==='Foot'){
    box(0,-.679,0,L,1.23,.374,'#65625d');
    box(0,-.069,0,L,.411,.384,'#423f3e');
    box(0,.521,0,L,.115,.403,'#a89d88');
    if(q)for(let k=-r+.245;k<r;k+=1.46)post(k,.596,0,.014,.327,'#6e503e');
    return;
  }
  if(kind==='Scrap'||kind==='Timber'){
    for(let i=0;i<9;i++){
      const x=.136*Math.sin(i*7.54),z=.26*Math.cos(i*13.97);
      const f=B.frame(...p(x,.052*i+.093,z),o.a+.171*Math.sin(i*21.57));
      const timber=kind==='Timber';
      f.box(0,0,0,L*.818+i%3*.159,.07,timber?.262:.538,
        timber?i%2?'#755639':'#554331':['#8a8477','#b2aea4','#635c54'][i%3]);
      if(q&&!timber)for(let j=0;j<4;j++)B.rod(f.p(-.94,.075,.133*j-.212),f.p(.94,.075,.133*j-.212),.031,'#858076');
    }
    B.rod(p(-r+.142,.271,.33),p(-r+.142,.271,.603),.281,'#866846',10);
    return;
  }
  if(kind==='Elm'){
    // Almost bare at this bend in October: preserve the V at the crown.
    const bark='#5d5547';
    B.rod(p(0,-.19),p(.36,4.36),.301,bark,9,.211);
    for(const [x,y,z] of [[-.41,12.77,.16],[3.58,10.96,.21],[-2.81,10.33,1.49],
      [.95,10.13,-2.16],[-1.28,8.44,-1.69]]){
      const start=p(.36,4.12),k=y-4.12,part=t=>p(.36+(x-.36)*t,4.12+k*t,z*t);
      B.rod(start,part(.55),.138,bark,6,.071);
      B.rod(part(.54),part(1),.079,bark,6,.022);
      for(let j=0;j<(q?10:4);j++){
        const t=.312+.064*j,u=.88*Math.cos(j*2.39+y),v=.91*Math.sin(j*2.39+x);
        const b=part(t),c=p(.36+(x-.36)*t+u,4.12+k*t+1.236,z*t+v);
        B.rod(b,c,.031,bark,4,.013);
        if(!q)continue;
        B.rod(c,[c[0]+u*.331,c[1]+.668,c[2]+v*.22],.017,bark,4,.005);
        if((j+Math.floor(y))%3!==1)continue;
        for(let i=0;i<11;i++){
          const x=c[0]+Math.sin(i*2.39)*.3,z=c[2]+Math.cos(i*2.39)*.341,y=c[1]+Math.sin(i*.68)*.361;
          B.tri([x-.11,y,z],[x+.12,y,z+.03],[x+.06,y+.173,z+.065],i%2?'#726f41':'#8c8852',.88);
        }
      }
    }
    return;
  }
  meadowPlay(B,F,o,kind,rod);
}

function meadowPlay(B,F,o,kind,rod){
  const {p,box,post}=F;
  const red='#a44531',yellow='#e6ac3b',blue='#345974',green='#327053',oak='#c0753a',dark='#393731';
  if(kind==='Seat'||kind==='Bench'){
    const short=kind==='Seat',w=o.step,c=short?blue:oak;
    for(const x of [-w*.394,w*.394]){
      rod(x,-.18,.19,x,.99,.232,.039,dark);
      rod(x,-.18,-.171,x,.419,-.171,.04,dark);
      rod(x,.403,.217,x,.403,-.217,.041,dark);
    }
    for(let j=0;j<3;j++)box(0,.417,.14*(j-1),w,.061,.123,c);
    for(let j=0;j<2;j++)box(0,.668+.168*j,.195,w,.145,.05,c);
  }else if(kind==='Swing'){
    for(const side of [-1,1])for(const d of [-1,1]){
      rod(side*.937,-.161,d*.682,side*.728,2.116,0,.038,red);
    }
    rod(-.811,2.118,0,.811,2.118,0,.056,red);
    for(const d of [-1,1]){
      rod(d*.339,2.118,0,d*.273,.393,0,.024,yellow);
      box(d*.268,.426,0,.048,.253,.367,red);
    }
    box(0,.382,0,.61,.079,.388,oak);
    box(0,.48,.147,.557,.284,.064,oak);
  }else if(kind==='Slide'){
    const top=1.48;
    for(const d of [-1,1]){
      const x=d*.358;
      rod(x,-.172,-1.863,x,top+.018,-.93,.038,red);
      rod(x,-.178,-.431,x,top,-.431,.04,blue);
      rod(x,top,-1.029,x,top+.55,-.986,.024,yellow);
      rod(x,top+.55,-.986,x,top+.58,-.446,.026,yellow);
      rod(x,top+.58,-.446,x,top,-.44,.028,yellow);
      B.quad(p(x,top-.036,-.461),p(x,.164,1.431),p(x,.33,1.431),p(x,top+.136,-.461),green,'',.85);
      rod(x,top+.127,-.45,x,.33,1.43,.047,green);
      rod(x,.321,1.421,x,.284,1.766,.054,green);
      rod(x,.166,1.424,x,-.123,1.483,.035,dark);
    }
    box(0,top-.077,-.718,.856,.085,.594,red);
    for(let j=0;j<6;j++)box(0,.136+j*.24,-1.7+j*.14,.733,.058,.151,j%2?red:oak);
    B.quad(p(-.36,top,-.438),p(.36,top,-.438),p(.36,.178,1.438),p(-.36,.178,1.438),'#849b89','',1.14);
    box(0,.108,1.59,.735,.077,.342,green);
  }else if(kind==='Balance'){
    rod(-1.61,.381,0,1.61,.772,0,.058,yellow);
    for(const d of [-1,1]){
      rod(0,-.131,d*.176,0,.609,d*.176,.046,red);
      const y=.582+d*.177;
      box(d*1.46,y+.03,0,.453,.064,.302,oak);
      rod(d*1.102,y,0,d*1.102,y+.336,0,.024,yellow);
      rod(d*1.102,y+.329,-.216,d*1.102,y+.329,.216,.026,yellow);
      rod(d*1.473,-.014,-.129,d*1.473,-.014,.129,.114,dark);
    }
  }else if(kind==='Bars'){
    for(let j=0;j<3;j++)post((j-1)*1.44,-.134,0,.051,2.426-j*.416,green);
    for(let j=0;j<2;j++)rod((j-1)*1.44,1.842-j*.416,0,j*1.44,1.842-j*.416,0,.034,green);
  }else if(kind==='Sandpit'){
    box(0,-.07,0,2.27,.232,2.27,'#c7ab78');
    for(let j=0;j<4;j++){
      const f=B.frame(...p(0,0),o.a+j*Math.PI/2);
      f.box(0,-.124,1.114,2.338,.407,.088,red);
      f.box(0,.267,1.109,2.389,.056,.213,j%2?oak:yellow);
    }
    post(0,.139,0,.048,2.038,blue);
    const rim=j=>p(1.287*Math.cos(j*Math.PI/4),2.021,1.287*Math.sin(j*Math.PI/4));
    for(let j=0;j<8;j++){
      B.tri(rim(j),rim(j+1),p(0,2.537,0),j%3===0?blue:yellow,.91+.11*Math.cos(j));
      B.rod(rim(j),rim(j+1),.029,oak);
    }
  }else if(kind==='Hoop'){
    const at=j=>p(.422*Math.cos(j*Math.PI/14),.422*Math.sin(j*Math.PI/14)-.044);
    for(let j=-1;j<15;j++)B.rod(at(j),at(j+1),.116,'#343334',8);
  }
}


// Worn and slightly muddy grass is concentrated around the moving
// equipment. Draw in one local frame so the wear continues at tile edges.
function paintMeadowWear(g,{base,a},quality){
  g.save();g.clip();g.translate(...base);g.rotate(-a);
  let seed=437;const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  function patch(u,v,w,h,angle,paint){
    g.beginPath();g.ellipse(u,v,w,h,angle,0,Math.PI*2);g.fillStyle=paint;g.fill();
  }
  for(const [u,v,w,h] of [[180,9.3,9.9,4.1],[183,17,7.7,4.7],[193,12.41,6.6,2.1],
    [201,7.74,5.1,2.4],[164,11.31,7.5,2.81],[209.4,8.48,6.39,3.8]]){
    for(let i=0;i<78;i++){
      const d=rand()*6.283,t=rand(),x=u+Math.cos(d)*w*t,z=v+Math.sin(d)*h*t;
      patch(x,z,.65+rand()*1.76,.11+rand()*.78,rand()*.513-.261,i%3?'#64452d10':'#392f2414');
    }
  }
  for(const [u,v,w,h] of [[181.74,12.36,1.31,2.41],[185.46,12.63,1.22,.953],
    [187.02,15.46,.92,.748],[190.56,12.73,2.17,.732],[195.17,11.72,2.035,.76],[202.91,8.21,3.06,1.04]]){
    for(let i=0;i<(quality?131:39);i++){
      const d=rand()*6.283,t=rand();
      patch(u+Math.cos(d)*w*t,v+Math.sin(d)*h*t,.07+rand()*.416,.03+rand()*.198,d,
        i%9===1?'#ccb99134':i%3?'#38261f3d':'#76553654');
    }
  }
  g.restore();
}
