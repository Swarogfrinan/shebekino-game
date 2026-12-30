'use strict';

// Железнодорожная × Пугачёва. The street follows the railway, but the
// through road leaves at an angle and climbs to the track. The path further
// along the street is a separate crossing, with no junction for vehicles.
function detailRailCrossing({model,site,grades,stairs}){
  const A=Math.PI/2,street=site(-421.53,1867.77,1.005);
  const {car,point,put,row,fence,poles,poly,rect}=street;
  const shop=streetFront(site,201483091,0),dock=streetFront(site,201483091,3);
  model(201483091,{crossing:'supply',color:'#d8d6ca',floorHeight:3.17,floors:5,
    sill:levelFront(shop,grades,22.72,-2.61,4.52),shape:'gabled',roof:'#9e9c91',noChimney:true,pitch:2.48});
  dock.put('timberPorch',8.77,1.29,0,{step:10.23,fenceWidth:2.58});
  model(201483089,{rail:'pairedBrick',front:0,ends:[1,3],color:'#be8a6e',floors:5,
    floorHeight:3.18,flatRoof:true,noChimney:true});
  // The long shop wraps just the end of the ground floor. Leave both the
  // pedestrian strip and the driveway on its west side unobstructed.
  put('hairdresser',45.61,-19.8,0,{step:18.3,fenceWidth:3.26});
  put('laceKiosk',59.46,-18.48,-.045,{step:4.41,fenceWidth:3.22});
  rect('pavers',31.66,-21.5,62.12,-12.49);
  poly('gravel',[25.37,-2.57],[29.21,-11],[32.54,-12.42],[65.13,-12.32],
    [64.32,-7.21],[66.43,-3.02]);
  poly('gravel',[55.6,2.1],[58.97,4.95],[96.81,5.57],[111.1,8.94],[124.9,8.97],
    [134.78,4.44],[178.71,4.18],[177.65,2.41]);
  poly('gravel',[63.47,-2.67],[64,-5.27],[130.4,-5.84],[160.43,-5.1],[167,-2.45]);
  const parked=[
    [31.55,-7.36,3.31,'#646568','wagon'],[34.51,-7.78,3.34,'#295781','hatch'],
    [37.44,-7.21,3.33,'#dadbce','classic'],[40.29,-7.57,3.25,'#762d39','classic'],
    [43.03,-7.56,3.3,'#e1dfd3','hatch'],[46.02,-7.33,3.37,'#343842'],
    [49.06,-7.61,3.17,'#682936','wagon'],[51.96,-7.5,3.17,'#86a0af','hatch'],
    [55.15,-7.61,.14,'#323137'],[60.14,-7.84,-A+.032,'#384a41','hatch'],
    [118.71,6.93,A+.064,'#ecdabd','bus41',{stripe:'#8a383e'}]
  ];
  for(const p of parked)car(...p);
  rect('gravel',-27.78,-55.14,-7.62,-42.77);
  car(-10.52,-45.67,.39,'#353837','jeep');
  car(-15.27,-49.12,.52,'#1f2225');
  car(-20.05,-51.03,.41,'#8e9497','wagon');
  row('poplar',-82.43,6.07,-66.09,5.79,5.4,{height:17.65});
  row('poplar',-119.43,44.72,10.31,46.6,5.7,{height:18.41});
  put('priority',-59.23,5.83,-A+.015,{rightTurn:true});
  put('locoSign',-37.11,5.66,-A-.08);
  poles([[-35.57,-6.43],[-12.6,-6.97],[15.48,-6.32],[49.61,-11.63],
    [76.17,-6.27],[106.05,-6.36],[137.48,-5.95],[166.76,-6.1]],0);
  for(const u of [4.1,9.12,12.76,23.58,27.23,67.26,75.2,81.79,89.41,94.25,99.32,108.43,118.03,151.36,158.96,163.6])
    put('tree',u,-9.6+.92*Math.sin(u),0,{height:7.43+3.46*Math.cos(.4*u),birch:u>76});
  for(const u of [29.3,36.16,42.71,49.67,55.94,61.55,77.52,88.18,97.09,105.45,141.55,151.49])
    put('tree',u,11.02+Math.sin(u),0,{willow:u>48&&u<99,height:12.95+2.44*Math.cos(.35*u)});
  poly('puddle',[155.1,3.21],[158.41,2.8],[160.12,3.72],[157.52,4.11],[155.4,3.65]);
  put('ironSkip',165.64,6.95,0,{step:2.29,fenceWidth:1.55});
  const track=[-381.12,1862.79],a=Math.atan2(40.41,-4.98),R=site(...track,a);
  grades.push({x:track[0],z:track[1],a,anchor:track,half:4.83,fade:4.6,
    profile:[[-41,.623],[-34,.682],[-8,1.835],[-6,1.873],[7,1.91],[31,-.27],[37,-.63]]});
  for(const side of [-1,1]){
    R.put('crossbuck',side*4.48,side*10.91,side>0?0:Math.PI);
    for(let i=0;i<5;i++){
      const v=side*(8.41+i*3.23);
      const shift=side>0?-v*.034:0;
      R.put('railPeg',side*4.06+shift,v);
      R.put('railPeg',-side*4.06+shift,v);
    }
  }
  for(const [u,v] of [[-8.3,4],[-9.65,3.02],[-10.96,2.05]])R.put('relayCase',u,v,-.658,{step:1.07,fenceWidth:.56});
  R.put('giveWay',-5.67,26.05,Math.PI);

  const anchor=point(133.922,24.84),angle=1.005-.0396;
  const profile=[[0,0],[.534,.174],[3.988,1.375],[5.3,1.558],[6.24,1.571]];
  stairs.push({x:anchor[0],z:anchor[1],a:angle,anchor,half:.94,profile});
  put('crossingSteps',133.922,24.84,-.0396,{profile});
  // Pugacheva. Between the two angular junctions is the alignment shop.
  const pink=streetFront(site,-251,7);
  model(-251,{crossing:'garage',floors:1,flatRoof:true,floorHeight:2.923,noChimney:true,
    sill:levelFront(pink,grades,9.6,-2.31,3.97),color:'#dc8d9f',roof:'#54332b'});
  for(const [id,color,roof] of [[-252,'#b35b46','#733734'],[-253,'#dac49e','#897d6d'],
    [-254,'#e6d5bd','#927c6a'],[-256,'#d7cdb5','#866d59'],[-257,'#e1ddc6','#67665c'],
    [-258,'#b08974','#7f6a58'],[-259,'#dccfbc','#86796e']])
    model(id,{color,roof,shape:'gabled',floors:1,noChimney:true,pitch:2.19});
  model(-255,{crossing:'shelter',flatRoof:true,color:'#dae1df',floorHeight:2.24,floors:1,noChimney:true,roof:'#3676a6'});
  poly('gravel',[28.27,64],[56.91,64.12],[56.67,84.43],[38.1,85.63],[34.35,81.78]);
  rect('gravel',56.8,69.7,85.01,80.99);
  poly('gravel',[90.23,59.72],[104.2,48.74],[121.72,48.49],[122,59.88]);
  rect('pavers',106.88,49.36,119.96,53.42);
  car(34.56,79.98,-A+.085,'#969fa1');
  car(63.24,80.34,-2.84,'#e2e1d6','hatch');
  car(80.21,73.94,1.654,'#c7b89a','hatch');
  const red={tint:'#773938',fenceWidth:.086};
  for(const [u,U] of [[-19.24,-3.95],[2.6,16.3],[20.71,37.14],[50.75,60.9],[68.6,81.1],[100.55,110.36],[114.56,122.46],[129.99,146.46]])
    fence('coopScreen',u,82.64,U,82.55,red);
  put('sideGarage',67.51,84.91,Math.PI,{step:4.23,fenceWidth:5.52});
  row('tree',51.53,81.17,58.74,80.81,2.05,{pine:true,height:3.38,wild:true});
  for(const u of [-20,-6.4,11.5,19.36,27.31,55.58,71.98,85,101.4,112.6,118.92,132.16,143.98])
    put('tree',u,71+2.1*Math.cos(u),0,{birch:u>82,height:10.53+3.42*Math.sin(u)});
  poles([[-12.8,66.92],[21.5,67.24],[51.21,67.4],[83.94,68.4],[111.71,68.56],[144.17,68.8]]);
  for(const u of [4.57,11.74,19.61,29.03,67.03,73.67,80.15,87.44,127,148.72,156.62])
    put('poplar',u,46.52,0,{height:16.68+2.5*Math.cos(u)});
}

function drawCrossingFace(B,F,i,L,H,bottom,q,m){
  const {p,box,plane,post}=F,R=L*.5;
  if(m.crossing==='supply'){
    const end=i===1||i===3,n=end?4:12,bay=L/n;
    if(q>1)for(let k=0;k<5;k++)for(let j=0;j<n;j++)
      plane(-R+bay*(j+.5),.44+3.17*k,.028,bay,3.17,'#d7d2c2','brick');
    for(let j=0;j<n;j++){
      const u=-R+bay*(j+.5),store=i===0&&j<4;
      if(q){
        box(u-bay*.5+.064,.41,.057,.27,H-.55,.153,'#d9d4c7');
        const y=H-.51;
        for(const v of [-1,1])box(u+v*.45,y,.141,.32,.107,.095,'#9b503f');
        B.quad(p(u-.31,y+.056,.18),p(u,y-.171,.18),p(u+.31,y+.056,.18),p(u,y+.277,.18),'#a6533d');
      }
      for(let k=0;k<5;k++){
        if(end&&(k===0||j===0||j===3))continue;
        if(!k&&i===0&&j>9)continue;
        const y=1.018+3.17*k,width=j%3===1?1.91:1.55;
        if(!k&&store){
          box(u,y-.21,.132,1.91,1.796,.19,'#545553');
          plane(u,y-.158,.237,1.83,1.7,'#959493','garage');
          if(q>1)for(let t=0;t<11;t++)box(u,y-.017+.136*t,.246,1.79,.019,.016,'#666765');
        }else{
          plane(u,y,.104,width,1.61,'white','window'+((j+3*k+6)%8));
          if(q>1)box(u,y-.106,.12,width+.13,.116,.27,'#f3ede0');
        }
      }
    }
    if(i===0){
      const u=-R+bay*2;
      box(u,2.77,.238,12.76,.853,.339,'#854235');
      plane(u,2.79,.425,12.69,.815,'white','СТРОЙМАТЕРИАЛЫ',1.02);
      for(const x of [-12.6,.21,13.1]){
        box(x,H+.67,-2.62,2.42,1.34,1.91,'#b7b2a1');
        plane(x,H+.87,-1.647,1.19,.67,'#75746a','garage');
        box(x,H+1.93,-2.61,2.74,.148,2.17,'#777469');
      }
    }else if(i===3)for(const u of [-2.7,2.76])plane(u,.68,.131,2.47,2.28,'#bec9be','door');
    return true;
  }
  if(m.crossing==='garage'&&i===7){
    const dark='#52322d',wall='#d6909b',roof=[[-R-.32,H+.22],[-2.31,H+2.99],[1.81,H+1.13],[R+.38,H+.23]];
    for(let j=1;j<roof.length;j++){
      const [x,y]=roof[j-1],[X,Y]=roof[j];
      for(const d of [.105,-12.4])B.quad(p(x,H-.01,d),p(X,H-.01,d),p(X,Y,d),p(x,y,d),wall,'',1);
      B.quad(p(x,y,.49),p(X,Y,.49),p(X,Y,-12.76),p(x,y,-12.76),dark,'',j===1?.88:1);
      B.quad(p(x,y,.49),p(X,Y,.49),p(X,Y-.148,.49),p(x,y-.148,.49),dark,'',.78);
      if(q>1)for(let k=x+.1;k<X;k+=.57){
        const h=y+(Y-y)*(k-x)/(X-x);
        B.rod(p(k,h,.52),p(k,h,-12.66),.027,'#734a3e',4);
      }
    }
    plane(-2.31,H+.54,.151,1.27,1.26,'white','window5');
    for(let k=0;k<4;k++){
      const u=-R+1.44+2.31*k;
      box(u,.89,.081,1.42,1.69,.13,'#fcf5e8');
      plane(u,.96,.167,1.29,1.52,'white','window0');
      box(u,.83,.117,1.56,.092,.34,'#e1e3d9');
    }
    box(.837,2.19,.248,.95,.636,.451,'#ebe6d9');
    F.disk(.739,2.524,.488,.234,'#6d7170');
    box(4.799,.033,.08,5.21,2.77,.26,dark);
    for(const dir of [-1,1]){
      const u=4.799+dir*1.235;
      box(u,.084,.244,2.407,2.587,.071,'#754a41');
      box(u,.103,.288,.053,2.51,.039,dark);
      for(const y of [.23,1.21,2.48])box(u,y,.287,2.34,.056,.055,dark);
    }
    plane(4.18,1.48,.327,.87,.265,'white','ОТКРЫТО');
    box(4.799,2.81,.171,5.83,.971,.29,'#315680');
    for(const [j,label] of ['РАЗВАЛ-СХОЖДЕНИЕ','КОМПЬЮТЕРНЫЙ СТЕНД'].entries())
      plane(4.799,2.836+j*.453,.34,5.77,.452,'white',label,1.05);
    return true;
  }
  if(m.crossing==='shelter'){
    if(i!==1)return true;
    box(R,2.59,0,2*L+.44,.32,4.78,'#3378ab');
    box(R,2.91,0,2*L+.46,.055,4.82,'#457eb2');
    for(let j=-1;j<3;j++)plane((j+.042)*1.13-.55,.78,.093,1.072,1.481,'#989ca3','window3');
    plane(-2.156,.1,.091,1.08,2.15,'white','door');
    for(const u of [R+.41,3*R-.37])for(const d of [-1.492,1.92])
      post(u,-.142,d,.055,2.79,'#35618b');
    box(L,0,-1.53,L,2.67,.142,'#d1d2c5');
    for(const u of [L-1.771,L+1.771])box(u,-.144,-.656,.18,.61,.58,'#343f47');
    for(let j=0;j<4;j++)box(L,.44,-.912+j*.153,4.56,.087,.134,'#9d5735');
    plane(L,1.894,-1.426,2.424,.521,'white','ПЕРЕЕЗД');
    return true;
  }
  return false;
}

function drawCrossingProp(B,F,o,q,world){
  const {kind,step:L}=o,{p,post,plane,box,disk}=F;
  const white='#e9e7da',brown='#59463c',dark='#292927',red='#af3732';
  if(kind==='timberPorch'){
    box(0,-.54,0,L,1.22,2.52,'#918a7f');
    box(0,.61,0,L+.12,.09,2.61,'#beb6a3');
    for(let i=0;i<4;i++)box(3.43,-.23,1.48+i*.34,2.63,.772-i*.161,.366,'#ada796');
    for(let i=0;i<4;i++){
      const u=(i-1.5)*3.29;
      post(u,.6,1.18,.06,2.73,'#226441');
      if(q>1)B.rod(p(u,2.64,1.18),p(u,3.54,.12),.04,'#38643b');
    }
    const l=L*.5+.29;
    B.quad(p(-l,3.24,1.73),p(l,3.24,1.73),p(l,3.94,-1.34),p(-l,3.94,-1.34),'#267451');
    box(0,3.08,1.73,L+.61,.19,.09,'#2e6044');
    if(q>1)for(let u=-l;u<l;u+=.273)B.rod(p(u,3.24,1.73),p(u,3.94,-1.34),.023,'#4c8664',4);
    return true;
  }
  if(kind==='hairdresser'){
    box(0,-.61,0,L,3.886,3.21,'#c9b9a2');
    box(0,-.62,1.59,L,.969,.13,'#73574b');
    box(0,3.245,0,L+.26,.212,3.49,'#74736c');
    for(let i=0;i<3;i++)plane(-7.48+2*i,.46,1.69,1.96,2.256,'white',i===1?'door':'window3');
    for(let i=0;i<3;i++)box(-5.43,-.44,2.01+i*.391,4.59,.898-.147*i,.42,'#9b9285');
    plane(4.134,1.82,1.683,7.57,.89,'white','ПАРИКМАХЕРСКАЯ',1.02);
    B.tri(p(6.7,1.24,1.684),p(6.7,1.69,1.684),p(7.23,1.463,1.684),brown,.88);
    plane(5.96,1.403,1.684,1.58,.12,brown);
    if(q>1)for(let j=0;j<12;j++)box(-2.141+j*.97,.317,1.614,.025,2.89,.02,'#a29584');
    return true;
  }
  if(kind==='laceKiosk'){
    box(0,-.37,0,L,3.169,3.204,'#edebdf');
    for(let i=0;i<3;i++)plane((i-1)*1.32,.68,1.63,1.246,1.53,'white','window4');
    for(const d of [-1,1]){
      const a=p(0,3.81,1.79),b=p(d*2.39,2.73,1.79);
      B.tri(a,b,p(0,2.73,1.79),white,.96);
      B.quad(a,b,p(d*2.39,2.73,-1.79),p(0,3.81,-1.79),'#898f88');
      for(let j=0;j<10;j++)disk((j+.31)*d*.238,3.764-.108*j,1.806,.144,white,1.04);
    }
    return true;
  }
  if(kind==='crossbuck'){
    post(0,-.28,0,.1,3.68,'#b6b5ab');
    post(0,-.18,0,.114,1.16,white);
    for(const s of [-1,1]){
      const u=.324*s;
      disk(u,2.28,.115,.319,'#252526',.78,22);
      disk(u,2.28,.135,.232,dark,.74,20);
      disk(u,2.28,.15,.166,'#572a26',.81,20);
      disk(u-.036,2.33,.16,.069,'#703831',.9);
      box(u,2.455,.29,.418,.043,.346,dark);
      for(const [z,d,c] of [[.17,.142,red],[.189,.076,white]]){
        B.quad(p(-.792,3.397-s*.435-d,z),p(.792,3.397+s*.435-d,z),
          p(.792,3.397+s*.435+d,z),p(-.792,3.397-s*.435+d,z),c);
      }
    }
    return true;
  }
  if(kind==='railPeg'){
    post(0,-.29,0,.083,1.186,white,.079);
    post(0,.647,0,.088,.192,dark);
    return true;
  }
  if(kind==='relayCase'){
    box(0,-.46,0,.53,.93,.46,'#746f68');
    box(0,.31,0,1.066,1.454,.54,'#959691');
    box(0,1.74,0,1.167,.106,.64,'#6a6d69');
    for(const dir of [-1,1])box(dir*.249,.36,.28,.461,1.31,.04,'#aaa9a1');
    return true;
  }
  if(kind==='giveWay'||kind==='locoSign'){
    const dir=kind==='locoSign'?1:-1;
    post(0,-.14,0,.046,2.67,'#878884');
    for(const [z,r,c] of [[.071,.517,red],[.083,.419,white]]){
      const y=2.58-dir*r*.575;
      B.tri(p(-r,y,z),p(r,y,z),p(0,y+dir*r*1.72,z),c,.98);
    }
    if(dir===1){
      plane(0,2.415,.101,.48,.092,dark);
      plane(-.038,2.487,.101,.314,.088,dark);
      plane(-.164,2.535,.101,.059,.131,dark);
      plane(.089,2.49,.104,.123,.14,dark);
      for(const u of [-.141,-.012,.119])disk(u,2.401,.108,.053,dark);
      for(let i=0;i<3;i++)disk(-.134+.056*i,2.72+i*.038,.106,.053,dark);
    }
    return true;
  }
  if(kind==='crossingSteps'){
    const slab=(l,r,b,f,y,h)=>{
      B.quad(p(l,y,b),p(l,h,f),p(r,h,f),p(r,y,b),'#cbc4b1');
      for(const u of [l,r])B.quad(p(u,y-.67,b),p(u,h-.67,f),p(u,h,f),p(u,y,b),'#998f7d');
    };
    for(let i=1;i<o.profile.length;i++){
      const [b,y]=o.profile[i-1],[f,h]=o.profile[i];
      slab(.013,.94,b,f,y+.058,h+.058);
      if(i!==2){slab(-.94,.014,b,f,y+.058,h+.058);continue}
      for(let j=0;j<6;j++){
        const d=(f-b)/6,H=y+.067+(j+1)*(h-y)/6;
        box(-.465,H-.542,b+(j+.5)*d,.954,.542,d+.007,'#b8b2a4');
        box(-.465,H-.069,b+j*d,.954,.069,.061,'#ded9ce');
      }
    }
    return true;
  }
  if(kind==='ironSkip'){
    box(0,-.22,0,L,1.464,1.51,'#55736c');
    box(0,1.2,0,L+.099,.127,1.62,'#44483a');
    box(0,1.227,0,L-.148,.135,1.46,'#373733');
    return true;
  }
  if(kind==='sideGarage'){
    box(0,-.31,0,L,3.19,5.48,'#bac2a5');
    for(const s of [-1,1])box(.893*s,.054,2.741,1.759,2.41,.106,'#338b80');
    box(0,2.78,0,L+.205,.125,5.68,'#70736b');
    return true;
  }
  return false;
}

// Small rubber deck panels follow the track, not the road cutting across it.
function paintLevelCrossing(ctx,q,{x,z,angle,half,skew,foot}){
  ctx.save();
  ctx.translate(x,z);ctx.rotate(angle);
  const a=1.69*skew,w=half+Math.abs(a)+.21;
  ctx.beginPath();ctx.moveTo(-half-a,-1.69);ctx.lineTo(half-a,-1.69);
  ctx.lineTo(half+a,1.69);ctx.lineTo(-half+a,1.69);ctx.closePath();ctx.clip();
  ctx.fillStyle=foot?'#8a8172':'#484846';ctx.fillRect(-w,-1.71,w*2,3.42);
  if(q>0){
    ctx.lineWidth=.049;ctx.strokeStyle=foot?'#82796a':'#686561';
    ctx.beginPath();
    for(let i=-w-3.4;i<w+3.4;i+=.3)for(const d of [-1,1]){
      ctx.moveTo(i,-1.7);ctx.lineTo(i+3.4*d,1.7);
    }
    ctx.stroke();
  }
  ctx.fillStyle='#393837';
  for(let i=.6-1.2*Math.ceil(w/1.2);i<w;i+=1.2)ctx.fillRect(i,-1.69,.062,3.38);
  for(const d of [-1,1]){
    ctx.fillRect(-w,d*.711-.105,w*2,.21);
    ctx.fillStyle='#aaa69c';ctx.fillRect(-w,d*.76-.044,w*2,.088);ctx.fillStyle='#393837';
  }
  ctx.restore();
}
