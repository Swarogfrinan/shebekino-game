'use strict';

// Kooperativnaya from Lenina, past the 2013 dormitory to the elbow at
// Zheleznodorozhnaya. The bend at the far end is a single continuous road.
function detailCoop({model,site,grades,stairs}){
  const A=Math.PI/2,a=.62681894937,D=site(-721.65,2837.78,a);
  const {poly,put,poles,car,row,fence,rect}=D;
  const brick={front:3,color:'#bf7c5e',floors:2,floorHeight:3.26,noChimney:true,pitch:1.55};
  model(201394077,{...brick,coop:'house',roof:'#77797b',floors:1,floorHeight:3.431});
  model(201394095,{...brick,coop:'red',roof:'#42705c'});
  model(201394092,{...brick,coop:'grey',color:'#b3684e',roof:'#868581'});
  model(201394088,{...brick,coop:'bay',color:'#b36a4c',roof:'#7b7e7f'});
  const hall=streetFront(site,201394094,3);
  model(201394094,{...brick,coop:'dorm',color:'#a0684f',roof:'#686863',flatRoof:true,
    floorHeight:3.42,sill:levelFront(hall,grades,22.94,-4.06,5.92)});
  raisedShop(hall,stairs,hall.length*.5,.947,5,3.3,1.836,{rails:[3.256]});
  model(201394090,{coop:'rail',floors:5,floorHeight:3.125,noChimney:true,color:'#dac9af',flatRoof:true});
  for(const id of [258886629,258886630])model(id,{coop:'school',floors:id===258886629?2:1,
    floorHeight:3.38,color:'#e2dfcd',flatRoof:true,noChimney:true,front:9});
  for(const id of [-243,-244])model(id,{coop:'play',floors:1,floorHeight:2.14,
    color:'#dbd49e',flatRoof:true,noChimney:true,roof:'#6a7963'});
  for(const id of [-241,-242])model(id,{coop:'shed',floors:1,floorHeight:2.84,
    color:id===-241?'#bcbdb3':'#cec5ac',flatRoof:true,noChimney:true,front:id===-241?1:5});


  // The school is behind a playground. The district heating pipes end
  // before the footway. Neither the fence nor the mains cross the street.
  const teal='#41847d',blue='#5383a9';
  const pipe=(l,b,r,f)=>{
    const total=Math.hypot(l-r,b-f),n=Math.ceil(total/5.38),step=total/n;
    for(let i=0;i<n;i++){
      const t=(i+.5)/n;
      put('heatMain',l+(r-l)*t,b+(f-b)*t,Math.atan2(b-f,r-l),
        {step,start:i===0,end:i===n-1,fenceWidth:1.202});
    }
  };
  pipe(54.17,-5.24,173.62,-6.956);
  pipe(192.2,-6.947,237.19,-7.285);
  fence('coopScreen',53.7,-8.01,163.6,-9.41,{tint:teal,fenceWidth:.085});
  fence('coopScreen',163.6,-9.41,174.78,-9.82,{tint:blue,fenceWidth:.09});
  fence('coopScreen',174.78,-9.82,176.1,-32.12,{tint:teal,fenceWidth:.091});
  fence('coopScreen',52.8,-41,53.7,-8.01,{tint:teal,fenceWidth:.087});
  fence('coopScreen',195.3,-12.1,233.82,-12.65,{tint:teal,fenceWidth:.087});
  rect('sand',56.65,-27.16,89.07,-9.61);
  rect('sand',108.2,-24.12,157.41,-11.62);
  for(const [u,v,t] of [[61.41,-19.94,.14],[87.6,-13.7,-1.34],[144,-18.54,-.74]])put('slide',u,v,t);
  for(const [u,v,t] of [[60.38,-13.94,-.256],[80.16,-21.98,.12],[117.55,-18.39,.9],[162.12,-17.98,.69]])
    put('coopSwing',u,v,t);
  for(let i=0;i<11;i++)put('coopWheel',73.93+i*.839,-11.83-.51*Math.sin(i*.68),0,{tint:['#be5444','#edbb49',blue,teal][i%4]});
  for(const [u,v,w,h] of [[72.81,-21.91,2.4,2.5],[112.21,-14.5,2.6,2.5],[153.73,-19.21,3.8,2.5]]){
    rect('sand',u-w/2,v-h/2,u+w/2,v+h/2);
    put('coopPit',u,v,0,{w,h});
  }
  put('tree',54.46,-10.07,0,{willow:true,height:14.26});
  put('tree',173.24,-12.18,0,{willow:true,height:12.27});
  put('tree',192.48,-9.53,0,{willow:true,height:12.97});
  for(const [u,v,h] of [
      [39.78,-7.59,9.12],[44.43,-6.8,10.43],[62.11,-9.54,8.52],[76.92,-9.06,9.45],
      [87.49,-9.81,10.74],[104.42,-10.34,11.06],[122.46,-10,8.81],[132.96,-11.11,9.42],
      [140.55,-10.38,11.24],[156.73,-10.32,8.78],[167.47,-10.29,10.41],
      [202.72,-9.71,10.56],[225.26,-9.77,10.99],[231.71,-10.82,9.12],
      [96.58,5.83,8.27],[106.36,5.77,8.89],[118.74,5.34,9.65],[129.98,5.26,9.63],[137.47,5.08,8.91],
      [155.96,5.7,8.53],[163.77,6.25,10.31],[196.11,6.26,8.25],[201.19,7.63,8.71],
      [211.82,4.27,8.73],[221.17,4.55,9.13],[227.9,5.53,8.12],[239.34,4.14,8.12],
      [251.12,4.97,9.87],[265.14,4.25,10.42],[272.74,3.67,9.91],[283.73,3.24,10.83],
      [291.16,3.45,11.28],[302.24,3.92,10.42],[313.41,3.12,8.83],[328.42,11.84,10.93]
    ])put('tree',u,v,0,{height:h});
  for(const [u,v,r,f] of [[104.63,-9.67,121.43,-10.14],[146.42,-10.1,155.12,-10.31],
      [195.79,-11.13,218.48,-11.83],[224.35,3.41,248.18,3.19],[266.04,2.68,292.21,2.17]])
    row('bush',u,v,r,f,1.71,{height:1.46});
  poles([[42.74,6.07],[78.66,6.939],[108.72,5.61],[139.02,5.11],[170.04,5.45],
    [202.43,4.8],[232.62,4.32],[264.82,3.81],[295.93,3.58],[322.99,8.15]]);
  put('speed',192.72,3.72,-A);

  // The short cul-de-sac is off to the right, two properties before
  // Dzerzhinskogo. The fence line turns inwards on either side of it.
  fence('coopStone',38.36,6.61,46.6,6.58,{fenceWidth:.18});
  fence('southPicket',46.6,6.58,51.57,6.57,{gate:true,tint:'#37699c',fenceWidth:.18});
  fence('southPicket',51.57,6.57,63.07,6.44,{tint:blue,fenceWidth:.087});
  fence('coopStone',65.36,6.44,85.62,6.49,{fenceWidth:.18});
  fence('coopStone',85.62,6.49,85.16,22.43,{fenceWidth:.18});
  fence('coopStone',93.13,6.23,97.32,6.24,{fenceWidth:.18});
  fence('coopStone',93.13,6.23,92.75,22.11,{fenceWidth:.18});
  put('streetName',85.82,4.946,Math.PI,{label:'Н О В А Я'});
  rect('parking',63.07,4.24,65.35,9.12);
  rect('gravel',47.04,3.97,51.49,18.19);
  for(const [u,v] of [[83.65,7.88],[94.84,9.29],[82.63,13.05],[95.39,17.41]])put('tree',u,v,0,{height:5.41});
  for(const [l,v] of [[81.96,2.76],[93.42,2.7]]){
    rect('flowers',l-.36,v-.51,l+3.16,v+.5);
    for(let i=0;i<5;i++){
      put('tyre',l+i*.687,v);
      put('coopFlower',l+i*.687,v);
    }
  }
  // Facing the entrance, both dark cars are to the left of the stairs.
  // Leave the full width of the crossing and the pavement clear.
  poly('parking',[169,.53],[169,8.7],[189,8.4],[189,.59]);
  car(184.1,5.32,-.087,'#293033','classic');
  car(186.65,4.816,-.066,'#293338','hatch');
  for(const [u,v] of [[164.1,8.18],[194.94,8.1]])put('bench',u,v);
  // Service lot with garage doors at the back, two separate driveway
  // mouths and a break before the first block on Zheleznodorozhnaya.
  poly('parking',[239.46,-7.22],[241.4,-13.57],[259.63,-16.77],[262.46,-6.14]);
  poly('gravel',[258.07,-14.09],[271.95,-32.41],[283.06,-17.47],[276.19,-7.25],[262.46,-6.14]);
  fence('southPicket',262.56,4.49,268.83,4.55,{gate:true,tint:'#677b76',fenceWidth:.1});
  fence('coopStone',268.83,4.55,269.08,12.05,{fenceWidth:.17});
  fence('coopScreen',267.1,-8.86,294.86,-9.54,{tint:'#5a7672',fenceWidth:.081});
  row('bush',274.2,-10.05,295.8,-10.53,1.95,{height:1.62});
  const lot=site(...D.point(307.46,-4.37),a+1.079);
  lot.poly('parking',[.93,-2.14],[5.01,-13.21],[19.1,-16.4],[24.6,-9.42],[24.72,5.61],[7.2,6.32]);
  for(const [u,v,t,c,k] of [[6.2,-5.04,-.16,'#7c9dae','hatch'],[9.13,-5.16,-.05,'#25423b','classic'],
    [12.19,-5.93,.12,'#dad8cb','saloon'],[14.9,-6.34,.09,'#b8a382','classic'],
    [17.71,-6.26,.05,'#ab3937','hatch'],[21.99,-3.72,-A+.053,'#383c40','saloon'],
    [27.63,4.91,.013,'#c59834','van']])lot.car(u,v,t,c,k);
  lot.rect('parking',24.3,1.86,31.8,7.81);
  lot.row('bush',7.9,-11.7,23.84,-12.65,1.37,{height:1.61});
  lot.put('coopSwing',30.04,-9.31,-.23);
  lot.put('slide',36.42,-11.31,-1.86);
  lot.put('bench',34.57,-6.08,.04);
  for(const [u,v,h] of [[315.42,-4.86,9.61],[332.5,-1.69,10.66],[342.1,12.65,13.92],
    [345.17,8.69,11.08],[351.24,12.68,10.99],[353.69,6.34,12.42],[355.61,1.75,14.89]])
    put('tree',u,v,0,{pine:u>=342,height:h});
}


// On each block the opening rhythm and finish change, but the brick
// sill, reveals and return walls all follow the actual outer polygon.
function drawCoopFace(B,F,i,L,H,bottom,q,m){
  const k=m.coop,{box,plane,post,p}=F,front=i===m.front,R=L/2;
  const white='#e9e1d2',cream='#d0bfa5',steel='#544f48',red='#8f4839',blue='#538098';
  const base=(h,c)=>plane(0,bottom,.061,L,h-bottom,c);
  if(k==='rail'){
    if(i===5||i===7){
      base(.86,'#975744');
      const n=4;
      for(let j=0;j<n;j++){
        const u=L*((j+.5)/n-.5);
        for(let l=0;l<5;l++)plane(u,.86+(H-.91)*l/5,.045,L/n-.045,(H-.91)/5-.027,'#ccae95',q?'ceramic':'');
        box(u+L/n*.5-.036,.86,.04,.074,H-.94,.062,'#9b795e');
      }
      if(i===5)plane(-R+3.46,1.128,.137,3.98,1.213,'white','Ж/Д 23',1);
      return true;
    }
    // The pair of outer half-discs on each bay is the same construction
    // as on Lenina 92. Keep the entrances at the opposite (long) wall.
    const wall=i===6?6:i===0||i===4?21:23;
    return drawPairedPanels(B,F,wall,L,H,bottom,q,{...m,museum:'rail'});
  }
  if(k==='play'){
    base(.724,'#ad7051');
    const n=Math.max(2,Math.round(L/1.53)),ink=i%2?'#576c61':'#41586a';
    for(let j=0;j<n;j++){
      const u=L*((j+.5)/n-.5);
      plane(u,.724,.088,L/n-.16,1.61,ink);
      box(u-L/(2*n)+.059,.645,.066,.132,1.804,.16,white);
      plane(u,.761,.092,L/n-.19,1.42,'#5b635b','',.74);
      box(u,.509,.128,L/n-.03,.294,.167,['#be5954',blue,'#ddab3c'][j%3]);
    }
    return true;
  }
  if(k==='shed'){
    base(.376,'#838078');
    if(q)ringBrick(F,L,H-.16,m.color,.382);
    if(front){
      const n=Math.floor(L/3.64);
      for(let j=0;j<n;j++){
        const u=L*((j+.5)/n-.5);
        box(u,-.271,.094,3.14,3.084,.119,steel);
        for(const t of [-1,1])box(u+t*.756,-.207,.167,1.483,2.95,.069,j%2?'#467b91':'#7698a3','balcony');
        box(u,1.18,.236,.34,.134,.075,steel);
        box(u,2.91,.197,3.27,.086,.467,'#88837e');
      }
    }
    return true;
  }
  if(k==='school'){
    base(.673,'#91806e');
    if(q)ringBrick(F,L,H-.19,m.color,.677);
    const n=Math.max(1,Math.floor((L+.2)/3.222));
    for(let l=0;l<m.floors;l++)for(let j=0;j<n;j++){
      const u=L*((j+.5)/n-.5),y=l*3.38+1.069,w=L/n-.628;
      box(u,y-.074,.079,w+.139,2.207,.101,cream);
      plane(u,y,.14,w,2.081,'white',(l*5+i+j)%3?'window5':'window3');
      if(q>1){
        box(u,y+1.558,.16,w,.055,.042,white);
        box(u,y-.075,.147,w+.237,.077,.211,white);
      }
    }
    return true;
  }
  const dorm=k==='dorm',house=k==='house',green=k==='red',bay=k==='bay';
  const start=dorm?.881:.636;
  base(start,dorm?'#995443':red);
  if(q)ringBrick(F,L,H-.16,m.color,start,.048);
  if(house&&front){
    const side=B.frame(...p(L*.2695,0),F.a);
    ringBrick(side,L*.461,H-.237,'#cea77d',start,.067);
  }
  plane(0,start-.117,.101,L,.113,dorm?'#e7bfa9':white);
  if(dorm){
    box(0,H-.228,.124,L+.098,.159,.324,'#926854');
    if(front)plane(-R+1.79,3.671,.14,2.134,.461,'white','Кооперативная  4',1);
  }
  if(bay&&front)plane(R-.767,3.44,.155,.61,.504,'white','2А',1);
  if(k==='grey'){
    for(const y of [2.91])B.rod(p(-R-.184,y,.184),p(R+.184,y,.184),.043,'#ecba4a',6);
    if(i===0||i===2)B.rod(p(R-.643,.185,.217),p(R-.643,2.931,.217),.042,'#ecba4a',6);
  }
  if(front&&!dorm){
    const n=green?6:house?2:4;
    for(let j=0;j<n;j++)for(const dz of (green||house?[-4.34]:[-4.44,-9.43])){
      const u=L*((j+.5)/n-.5),c=green?'#326451':'#a57257';
      box(u,H+.327,dz,.923,2.13,.636,c);
      box(u,H+2.457,dz,1.08,.125,.803,'#5c5952');
      if(q)box(u,H+2.251,dz,1.01,.167,.753,c);
    }
  }
  const n=front||i===1?dorm?13:house?9:green?14:bay?16:12:dorm?2:house?1:3;
  const trims=['#654434','#e2dfd9','#b17062','#eadfd1','#aa6052','#517986',
    '#654434','#568298','#558095','#94533e','#80513f','#5b839c','#764431'];
  const rise=(H-.954)/m.floors;
  for(let l=0;l<m.floors;l++)for(let j=0;j<n;j++){
    const u=L*((j+.5)/n-.5),y=start+.573+l*rise;
    if(front&&(!l&&(dorm&&j===6||house&&j===4)))continue;
    const c=dorm&&!l&&front?trims[j]:house||green&&!l?'#775046':white;
    const w=dorm&&front?2.104:house?1.26:bay&&j%3===0?1.82:1.482;
    box(u,y-.074,.097,w+.21,1.827,.106,c);
    const seed=(i*17+l*31+j*19)%6;
    plane(u,y,.157,w,1.698,dorm&&!l&&front?c:'white','window'+seed,dorm&&!l?1.294:.92);
    if(q){
      box(u,y+1.764,.129,w+.32,.114,.151,dorm?'#cebb9d':white);
      box(u,y-.108,.178,w+.23,.104,.23,white);
      if(q>1){
        box(u,y+1.178,.179,w,.046,.069,c);
        box(u,y,.18,.058,1.696,.057,c);
      }
    }
  }
  if(house&&front){
    box(0,.141,.201,1.419,2.414,.122,'#6d897e');
    plane(0,.225,.282,1.218,2.209,'#6490b0','door');
    box(0,2.591,.456,1.81,.091,1.177,'#5c777c');
    box(0,-.071,.511,1.649,.298,1.01,'#8e8a82');
  }
  if(bay&&front)for(const [j,offset] of [-.314,0,.313].entries()){
    const x=L*offset,h=rise+.612,w=4.731;
    box(x,h,.461,w+.152,.135,1.24,'#7f7061');
    box(x,h+.135,.572,w,1.083,1.123,j===1?'#895c46':'#d7cdb5','balcony');
    plane(x,h+1.218,1.116,w,1.759,'white',j===1?'window5':'window3');
    for(const dir of [-1,1]){
      const end=B.frame(...p(x+dir*w*.5,h+1.218,.573),F.a+dir*Math.PI/2);
      end.plane(0,0,0,1.087,1.761,'white','window3');
    }
    if(q)for(let l=-3;l<=3;l++)box(x+l*.671,h+1.218,1.143,.047,1.798,.053,j===1?steel:white);
    box(x,h+2.987,.591,w+.292,.121,1.422,'#79766a');
  }
  if(i===1&&!house)for(const j of [2,n-3]){
    const u=L*((j+.5)/n-.5);
    box(u,.01,.183,1.983,2.71,.105,'#cfbda6');
    plane(u,.083,.253,1.602,2.508,'#c7c1af','door');
    box(u,2.741,.618,2.32,.19,1.416,'#73695d');
  }
  if(dorm&&front){
    box(0,.889,.132,2.386,2.722,.105,'#c8b7a4');
    box(0,.938,.208,1.992,2.466,.089,'#333330');
    for(const t of [-1,1]){
      box(t*.479,.978,.263,.891,2.393,.052,'#474540');
      box(t*.122,1.784,.314,.048,.347,.082,'#968c79');
      post(t*1.677,.873,1.703,.056,2.56,blue);
      B.rod(p(t*1.666,3.348,1.703),p(0,3.988,1.703),.069,blue,4);
      B.quad(p(t*1.916,3.29,.051),p(t*1.916,3.29,1.91),p(0,4.049,1.91),p(0,4.049,.051),'#787972','',.911);
      B.tri(p(0,4.016,1.87),p(t*1.91,3.29,1.87),p(0,3.29,1.87),'#aa9b80',.862);
    }
    box(0,3.273,1.872,3.94,.118,.123,steel);
  }
  if(dorm&&i===0){
    // Steel exit on the narrow wall, descending towards the street.
    const ink='#3c4847',h=3.884,l=-R+.33,r=l+5.059,d=r-l;
    box(r+.805,h-.173,.716,1.806,.173,1.466,ink);
    box(r+.846,h,.182,1.454,2.38,.164,ink);
    for(const z of [.154,1.369]){
      B.rod(p(l,-.06,z),p(r,h,z),.084,ink,4);
      B.rod(p(l,.908,z),p(r,h+.971,z),.041,ink,5);
      B.rod(p(r,h+.971,z),p(r+1.553,h+.971,z),.039,ink);
    }
    for(let t=0;t<=20;t++){
      const x=l+d*t/20,y=t*h/20;
      box(x,y-.07,.762,.268,.065,1.327,ink);
      if(t%2===0)post(x,y,1.369,.024,1.002,ink);
    }
    for(const x of [r,r+1.559])post(x,-.317,1.346,.057,h+1.31,ink);
  }
  return true;
}


function drawCoopProp(B,F,o,q,world){
  const {kind,step}=o,{p,post,box}=F,white='#d4cebf',steel='#62615a';
  if(kind==='heatMain'){
    // Shared, terrain-relative end points keep every section watertight.
    const R=step/2,L=-R;
    const point=(u,y,v)=>{
      const [x,,z]=p(u,0,v);
      return [x,world.ground(x,z)+y,z];
    };
    const pieces=q?10:6,r=.267,metal='#ababa8',cap='#848688';
    for(const z of [-.333,.333]){
      const l=L+(o.start?.886:0),b=R-(o.end?.886:0);
      B.rod(point(l,.824,z),point(b,.824,z),r,metal,pieces);
      if(q)for(let k=1;k<5;k++){
        const u=(b-l)*k/5+l;
        B.rod(point(u-.019,.824,z),point(u+.019,.824,z),r+.019,cap,pieces);
      }
      if(!o.start)B.rod(point(-R-.047,.824,z),point(-R+.047,.824,z),r+.033,cap,pieces);
      for(const d of [-1,1])if(d<0?o.start:o.end){
        const u=d<0?l:b;
        const arc=t=>point(u+d*.832*Math.sin(t),-.008+.832*Math.cos(t),z);
        const n=q?8:4;
        for(let j=0;j<n;j++)B.rod(arc(1.711*j/n),arc(1.711*(j+1)/n),r,metal,pieces);
      }
    }
    box(0,-.183,0,.393,.71,1.396,'#9b9686');
    box(0,.521,0,.483,.077,1.482,steel);
    return true;
  }
  if(kind==='coopScreen'||kind==='coopStone'){
    const stone=kind==='coopStone',c=stone?white:o.tint,h=stone?1.116:1.415;
    const w=stone?.169:.081;
    box(-step/2,-.174,0,w,h+.288,w,c);
    for(const y of [.128,h-.161])box(0,y,0,step,stone?.154:.054,w,c);
    if(stone)box(0,-.143,0,step,.603,.151,'#cdcabf');
    const n=Math.ceil(step/(stone?.325:q===2?.139:.224));
    for(let i=0;i<n;i++)box(step*((i+.5)/n-.5),.152,0,stone?.127:.032,h-.241,stone?.137:.036,c);
    if(q&&stone)box(-step/2,h+.117,0,.211,.065,.222,white);
    return true;
  }
  if(kind==='coopSwing'){
    for(const d of [-1,1])for(const v of [-1,1])
      B.rod(p(d*1.572,-.13,v*.986),p(d*1.572,2.52,0),.052,'#9e4034',6);
    B.rod(p(-1.73,2.51),p(1.73,2.51),.066,'#477789',6);
    for(const u of [-.636,.636]){
      for(const d of [-1,1])post(u+d*.379,.481,0,.017,2.036,steel);
      box(u,.487,0,.831,.096,.441,'#c18639');
    }
    return true;
  }
  if(kind==='coopWheel'){
    const arc=t=>p(.315*Math.sin(t),-.021+.315*Math.cos(t),0);
    for(let j=0;j<10;j++)B.rod(arc(Math.PI*(j/10-.5)),arc(Math.PI*((j+1)/10-.5)),.116,o.tint,6);
    return true;
  }
  if(kind==='coopPit'){
    for(const d of [-1,1]){
      box(d*o.w/2,-.058,0,.198,.39,o.h+.163,'#64988e');
      box(0,-.045,d*o.h/2,o.w,.361,.114,'#a7655e');
    }
    return true;
  }
  if(kind==='coopFlower'){
    for(let i=0;i<5;i++){
      const u=.117*Math.sin(i*1.256),v=.117*Math.cos(i*1.256);
      post(u,.121,v,.067,.259,'#517046',.115);
      post(u,.376,v,.078,.099,i%2?'#b44b40':'#d6a049',.097);
    }
    return true;
  }
  return false;
}
