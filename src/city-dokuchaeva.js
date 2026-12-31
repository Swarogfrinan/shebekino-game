'use strict';

// First group of houses beyond the curve on Dokuchaeva. t follows the
// street towards the centre, b is positive towards the pine forest.
const dokOrigin=(()=>{
  const [x,z,a]=overpassOrigin;
  return [x+36.5*Math.cos(a)+426.6*Math.sin(a),z-36.5*Math.sin(a)+426.6*Math.cos(a),a+.541];
})();
const dokC=Math.cos(dokOrigin[2]),dokS=Math.sin(dokOrigin[2]);
const dokLocal=(x,z)=>{
  x-=dokOrigin[0];z-=dokOrigin[1];
  return [x*dokC-z*dokS,x*dokS+z*dokC];
};
const dokPoint=(b,t)=>[dokOrigin[0]+b*dokC+t*dokS,dokOrigin[1]-b*dokS+t*dokC];
const dokGrids=[
  {x:-1760,X:-1640,z:3536,Z:3672,pitch:1},
  {x:-1800,X:-1584,z:3464,Z:3536,pitch:1},
  {x:-1728,X:-1536,z:3408,Z:3464,pitch:1},
  {x:-1584,X:-1536,z:3464,Z:3568,pitch:1},
  {x:-1656,X:-1440,z:3336,Z:3408,pitch:1},
  {x:-1536,X:-1440,z:3408,Z:3496,pitch:1},
  {x:-1584,X:-1440,z:3264,Z:3336,pitch:1},
  {x:-1536,X:-1440,z:3176,Z:3264,pitch:1},
  {x:-1440,X:-1320,z:3144,Z:3352,pitch:1},
  {x:-1320,X:-1296,z:3184,Z:3304,pitch:1},
  {x:-1416,X:-1320,z:3072,Z:3144,pitch:1},
  {x:-1320,X:-1224,z:3072,Z:3184,pitch:1},
  {x:-1296,X:-1248,z:3184,Z:3264,pitch:1}
];
const dokRoad=[[0,28.495],[10,28.71],[23.25,28.944],[42,29.223],[52,29.302],
  [70,29.409],[81,29.501],[98,29.693],[116,29.928],[135,30.208],[155,30.366],
  [174,30.391],[197,30.236],[220,29.726],[249,29.078],[265,28.752],[280,28.583],[304,28.368],[328,28.396],
  [346,28.542],[358,28.648],[378,28.966],[393,29.25],[409,29.698],[420,30.023],
  [435.95,30.443],[453,30.883],[472,31.463],[497,31.974],[522.21,32.416],
  [538,32.539],[559.14,32.624],[573,32.596],[587,32.462],[607,32.273],
  [623,32.052],[640,31.791],[661,31.47],[678,31.105],[699,30.752],
  [717,30.428],[738,29.949],[756,29.671],[778,29.431]];
const dokBack=[[147.56,28.089],[162,27.761],[180,27.327],[210,26.549],
  [230,26.281],[242,26.166],[268,25.986],[290,26.037],[313,26.19],
  [334,26.514],[349.39,26.828],[371,27.292],[389,27.775],[408,28.166],
  [421,28.528],[429,28.838],[446,29.346],[469,29.98],[497,30.545],[522,31.016],
  [547,31.244],[565.8,31.302],[583,31.199],[606,30.974],[625,30.716],
  [641,30.446],[661,30.17],[678,29.852],[699,29.459],
  [717,29.162],[738,28.763],[756,28.694],[778,28.503]];
const dokAxis=(t,b=0)=>{
  const u=t<24.95?.17+(t-24.95)*.0037:
    t<97.33?.17+(t-24.95)*.00372:
    t<134.95?.439-(t-97.33)*.00236:
    t<196.88?.35-(t-134.95)*.0036:t<367.82?.127-.11198*(t-196.88):
    t<447.03?-19.015-.10361*(t-367.82):t<484.23?-27.221-.10517*(t-447.03):
    t<530.117?-31.134-.00720*(t-484.23):t<559.14?-31.465+.03291*(t-530.117):
    t<563.68?-30.51+.04186*(t-559.14):t<652.04?-30.32+.01177*(t-563.68):
    -29.28+.0214*(t-652.04);
  return [u+b,t];
};
const dokDrive=b=>97.33+(b-.44)*.111;
const dokRamp=b=>134.95+(b-.35)*.0885;

function dokGrade(x,z,h,sample){
  const [b,t]=dokLocal(x,z);
  if(t<=1.26||t>778||b< -142||b>42)return h;
  const smooth=t=>t<=0?0:t>=1?1:t*t*(3-2*t);
  const a=sample(dokRoad,t),u=b-dokAxis(t)[0],r=Math.abs(u),d=Math.max(0,r-3.68);
  const match=smooth((t-1.26)/13.37)*smooth((778-t)/42);
  const extension=smooth((t-265)/54);
  const edge=u>0?smooth((42-b)/(26+13*extension)):
    smooth((82+60*extension+b)/(16+7*extension));
  const lip=smooth(d/1.941),verge=a-.009*Math.min(3.68,r)-.043*lip;
  let level=verge;
  if(u>0){
    // Leave the actual shoulder level. The DEM rise towards the trees
    // starts in the forest, not in the asphalt below the left-hand tyres.
    level+=.052*smooth((d-2)/2.69)+.063*Math.max(0,d-3.82);
    // The line of pines follows a shallow wheel rut around the lamps.
    // Blend the ridge into the original forest floor beyond the verge.
    if(t>258){
      const f=smooth((t-258)/31);
      const ditch=Math.max(0,1-Math.abs(d-1.773)/1.811);
      level-=f*(.084*ditch*smooth((Math.abs(t-530.117)-5)/5)+.032*Math.max(0,d-12));
      level+=f*smooth((d-12)/17)*(h-level);
    }
  }else if(d>0){
    const road=dokDrive(b),access=dokRamp(b);
    const open=smooth((7.375-Math.abs(t-road))/5.124);
    const turn=smooth((8.56-Math.abs(t-access))/5.457);
    const yard=smooth((d-4.91)/17.48);
    const spaces=smooth((t-12.31)/5.725)*smooth((39-t)/5.21);
    level-=.038*smooth(d/2.467)*(1-yard);
    level-=Math.max(0,d-16.161)*.0383;
    level+=spaces*.092*smooth((d-2.161)/2.617);
    const pct=smooth((r-5.156)/10.485);
    level+=(1-open)*(1-turn)*pct*.077;
    // The mud track runs down past a cellar, then turns left parallel
    // to the street. Preserve the gradient across both junctions.
    const blend=smooth((d-.945)/3.568);
    const cross=sample(dokRoad,road)-.133-.0314*Math.max(0,d-2.433);
    const lane=sample(dokRoad,access)-.091-.0348*Math.max(0,d-2.431);
    level+=open*blend*(cross-level);
    level+=turn*blend*(lane-level);
    const bend=t<129.19?50.75+.0943*(t-91.65):
      t<133.14?54.29-(t-129.19)*.582:t<147.56?51.99+(t-133.14)*.1394:54+.0537*(t-147.56);
    const cut=smooth((9.222-Math.abs(b+bend))/6.223)
      *smooth((t-87.61)/5.89);
    const inner=t<129.19?28.065+.00958*(t-91.65):
      28.4246+.051*smooth((t-129.19)/4.561)-.026831*Math.max(0,t-133.64);
    level+=cut*(inner+.009*(b+bend)-level);
    if(t>149.17){
      // A third, straight, unsealed connection descends to the lane.
      // Interpolate between the two road crowns. Keep room for the fall
      // along the back of the houses, including both ends of the passage.
      const rear=t<349.39?54+.0537*(t-147.56):
        t<415?64.84+.0752*(t-349.39):69.776;
      const y=sample(dokBack,t);
      const r0=rear+dokAxis(t)[0]-3.68;
      const f=Math.min(1,Math.max(0,d-1.663)/(r0-2.039));
      const field=verge-.042*smooth(d/2.155)+(y-a+.118)*f-.031*Math.max(0,d-r0-1.98);
      level+=(field-level)*smooth((t-149.17)/33.363);
      if(t>258){
        const scale=smooth((t-258)/25);
        // A broader fall across the loading apron avoids a crease between
        // the raised bakery threshold and the parked vehicles.
        const apron=smooth((t-424)/19)*smooth((510-t)/19);
        const shoulder=smooth((d-3.06+1.831*apron)/(5.524+1.652*apron));
        const bank=verge-.041*smooth(d/1.948);
        const fr=Math.min(1,Math.max(0,(d-3.524)/(r0-3.524)));
        const cross=bank+(y-a+.117)*fr;
        const strip=y-.016*(d-r0);
        const flat=cross+(strip-cross)*smooth((d-r0+4.014)/3.332);
        const inner=bank+shoulder*(flat-bank);
        level+=scale*(inner-level);
        // Keep the camber continuous around the paved exit. Towards
        // the tracks the spur climbs back at a shallower angle.
        const side=349.39+.3114*(b+64.67);
        const toSpur=smooth((8.551-Math.abs(t-side))/5.073)*smooth((d-r0)/4.907);
        level+=toSpur*(26.828-.0149*(d-r0)-level);
        level+=smooth((d-r0-6)/35)*(1-toSpur)*(h-level);
      }
    }
    const hump=Math.hypot((b+14.595)/8.983,(t-110.044)/11.625);
    level+=1.141*smooth(1.412*(1-hump));
    const sill=smooth((10.579-Math.abs(t-118.64))/7.9)*smooth((6.62-Math.abs(b+11.82))/4.969);
    level+=sill*(a-.047-level);
    const bank=Math.hypot((b+15.647)/6.615,(t-124.311)/4.842);
    level+=.927*smooth(1.614*(1-bank));
  }
  if(t>474)level=dokStopGrade(b,t,u,d,level,h,a,verge,sample,smooth);
  if(b< -70&&b> -99&&t>570&&t<603)level=dokCourtGrade(b,t,level,smooth);
  if(t>588)level=dokKioskGrade(b,t,u,d,level,h,a,verge,smooth);
  return h+(level-h)*edge*match;
}

function dokClearing(x,z){
  const [b,t]=dokLocal(x,z);
  if(t>608.1)return t<725&&b<(t<655?8:4)&&b> -94;
  return t>13&&b<(t>487?9:dokAxis(t,21)[0])&&b> -95;
}

function detailDokuchaeva(site,model){
  const front=site(...dokOrigin),{put,car,point}=front;
  for(let id=-923;id>=-978;id--)model(id,{dok:true,floors:1});
  const end=Math.PI*.5;
  const item=(kind,b,t,a=0,style)=>put('spanDok'+kind,b,t,a,{meshSeat:true,...style});
  const pillar=(b,t,h=1.986,w=.411)=>item('Post',b,t,end,{height:h,step:w,fenceWidth:w});
  const panel=(type,b,t,B,T,N=1,h=1.497)=>{
    const step=Math.hypot(B-b,T-t)/N;
    for(let i=0;i<N;i++){
      const k=(i+.5)/N;
      item('Panel',b+(B-b)*k,t+(T-t)*k,Math.atan2(t-T,B-b),
        {type,step,height:h,fenceWidth:.083,slot:i,limit:N});
    }
  };
  // Green gates. The pedestrian leaf swings into the yard. Keep the
  // black car behind it visible through the opening from the road.
  const posts=[11.478,15.09,16.498,18.085,20.659,23.242,25.82,28.472];
  for(const [i,t] of posts.entries())pillar(-6.744,t,i<4?2.206:1.715);
  for(const i of [0,2])panel('green',-6.731,posts[i]+.149,-6.731,posts[i+1]-.171,1,1.975);
  panel('green',-6.951,15.204,-7.885,15.469,1,1.938);
  for(let i=3;i<7;i++)panel('iron',-6.715,posts[i]+.183,-6.715,posts[i+1]-.173,1,1.138);
  item('Mail',-6.476,16.498,end,{zinc:true,step:.281,fenceWidth:.132});
  pillar(-7.281,33.682,1.591);
  panel('iron',-7.288,33.782,-7.32,36.03,1,1.105);
  panel('silver',-7.341,35.87,-28.991,35.574,9,1.775);
  panel('silver',-11.901,10.484,-31.79,10.588,8,1.78);
  const oldCar={pineClassic:true,l:4.162,w:1.617,h:1.447,axles:[-1.144,1.278],dokCar:true};
  car(-4.813,16.177,Math.PI+.013,'#d4d5ca','classicRack',{...oldCar,dokRack:true});
  car(-14.538,14.072,-end+.073,'#38394a','saloon',{l:4.321,w:1.684,dokCar:true});
  for(const [b,t,k,p] of [[-5.86,28.393,1.726,true],[-6.047,26.674,1.922],
    [-5.928,24.864,1.218],[-6.047,23.419,1.507],[-6.015,36.33,1.946]]){
    item('Spray',b,t,t*2.39,{height:k,purple:p});
  }
  put('tree',-9.488,23.546,.168,{height:5.26,wild:true,bank:true,meshSeat:true});
  // The next two houses share a strip of grass. The alternating grey
  // and ochre moulded panels are perforated, with a letterbox at each end.
  panel('red',-7.283,35.827,-7.465,51.118,7,1.377);
  panel('brown',-7.435,34.869,-7.283,35.827,1,1.451);
  panel('black',-7.46,51.14,-8.948,51.448,1,1.327);
  item('Mail',-7.359,50.695,end,{step:.281,fenceWidth:.132});
  panel('black',-7.454,55.414,-7.399,56.59,1,1.335);
  panel('brown',-7.399,56.592,-7.395,57.661);
  panel('grey',-7.395,57.662,-7.749,72.988,7,1.367);
  panel('plain',-7.44,56.693,-24.648,56.851,8,1.194);
  panel('plain',-7.801,72.976,-29.139,72.461,9,1.736);
  item('Mail',-7.658,72.723,end,{step:.281,fenceWidth:.132});
  panel('green',-7.748,73.053,-7.99,76.973,2,1.874);
  panel('brick',-7.99,76.973,-9.443,77.147,1,1.93);
  panel('brick',-9.443,77.147,-10.141,80.203,2,1.93);
  panel('black',-10.141,80.203,-12.226,80.429,1,1.781);
  item('Bench',-7.227,71.793,end+.017,{step:1.895,fenceWidth:.434});
  put('tree',-5.724,73.556,.187,{height:8.871,wild:true,bank:true,step:.32,
    fenceWidth:.327,meshSeat:true,white:true});
  for(const [b,t,k] of [[-11.6,41.749,4.14],[-6.088,40.561,2.38],[-6.519,46.283,2.165],
    [-10.49,63.997,1.616],[-14.139,68.693,2.423],[-22.955,54.305,5.738]])
    item('Spray',b,t,t*2.086,{height:k});
  car(-9.313,86.84,-end+.107,'#48976d','classic',oldCar);
  item('Cellar',-12.181,103.925,Math.PI-.217,{step:2.673,fenceWidth:1.531});
  item('Shelf',-17.235,91.669,.045,{step:1.295,fenceWidth:.493});
  put('tree',-18.689,91.943,.29,{height:4.795,wild:true,bank:true,step:.167,
    fenceWidth:.172,meshSeat:true});
  for(const [b,t] of [[-18.8,92.368],[-13.386,92.579]])item('Tyre',b,t,t*3.48);
  panel('white',-16.351,102.636,-18.761,118.595,7,1.339);
  panel('white',-16.351,102.636,-35.332,100.413,9,1.44);
  panel('aqua',-35.332,100.413,-39.211,99.937,2,1.479);
  panel('white',-39.211,99.937,-47.117,99.092,4,1.44);
  panel('white',-18.761,118.595,-18.83,122.736,2,1.339);
  car(-40.783,96.448,end-.132,'#566264','hatch',{dokCar:true});
  car(-34.774,87.009,end+.037,'#2c3037','saloon',{dokCar:true});
  detailDokEntrance(front,{item,panel});
  detailDokBend(front,{item,panel});
  detailDokPines(front);
  detailDokWorkshops(front,{item,panel});
  model(-979,{dokHall:true,floors:1});
  item('EdgeFoot',...dokChimney,0,{step:5.86,fenceWidth:5.86});
  detailDokBakery(front,{item,panel});
  detailDokBuses(front,{item,panel,model});
  detailDokKiosk(front,{item,panel,model});
  detailDokDistant(site);
}

function detailDokPines({point,put}){
  let seed=10552;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  for(const [b,t,B,T] of [[5.622,55.385,5.955,91.627],[5.955,91.627,6.108,128.942],
    [6.108,128.942,6.392,148.187],[6.392,148.187,5.919,181.317],
    [5.919,181.317,4.228,215.452],[4.228,215.452,.092,249.462],
    [.092,249.462,-4.186,287.507]]){
    put('spanBayLamp',b,t,t<188?0:.112,{step:.201,fenceWidth:.216,
      next:point(B,T),meshSeat:true});
  }
  for(let i=0;i<83;i++){
    const t=19.93+i*3.108;
    for(let n=0;n<3;n++){
      const b=dokAxis(t)[0]+7.8+n*4.479+rand()*2.677+(t>98?rand()*5.13:.08);
      const u=t-1.42+rand()*3.279;
      const pine=n===1||i%4!==2;
      if((u>91&&n===0&&i%3!==0)||(u>139&&u<184&&n===0)||Math.abs(u-20.4)<2.13&&n>0)continue;
      put('tree',b,u,rand()*6.28,{height:8.372+rand()*6.61,wild:true,meshSeat:true,
        bor:true,pine,birch:!pine&&u<43,lean:-1.6+rand()*3.24});
      if(!n&&i%3&&u>16&&u<113)
        put('bush',b-.486,u+1.423,rand()*6.28,{height:1.482+rand()*2.64,wild:true,bor:true,pineLane:true,meshSeat:true});
    }
    if(t>26&&t<276&&(t<138||t>173&&t<252||t>268))put('titWestShishWeeds',dokAxis(t,6.893)[0],t,-Math.PI/2+(t<188?.011:.112),
      {step:3.415,depth:1.966,height:.154+rand()*.237,skipBlock:true,meshSeat:true});
  }
  for(let j=0;j<20;j++){
    const t=13.125+j*4.092;
    const b=-33.3-rand()*6.61;
    if(t>72.853&&t<90||t>90.248)continue;
    put('tree',b,t,rand()*6.28,{height:5.72+rand()*7.68,bank:true,wild:true,meshSeat:true});
    if(j%2)put('bush',b-.683,t-1.549,rand()*6.28,{height:2.748,wild:true,bor:true,pineLane:true});
  }
}

function detailDokDistant(site){
  // Looking past the rails from the last willow, the blue doors
  // are seen in the gap between two stretches of tall trees.
  const rail=site(...overpassOrigin);
  let seed=4714;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  for(let i=0;i<43;i++){
    const t=239.91+i*5.777;
    if(Math.abs(t-330.261)<5.4||Math.abs(t-405.276)<6.751)continue;
    const u=-57.825+(t-240)*.0196;
    rail.put('tree',u+rand()*2.36,t,rand()*6.28,{height:9.11+rand()*6.48,
      wild:true,bank:true,birch:i%7===0,meshSeat:true});
    if(t>392.195&&t<421.356)continue;
    rail.put(i%3?'tree':'poplar',u-rand()*6.28-4.556,t+.76,rand()*6.28,
      {height:11.72+rand()*5.717,wild:true,white:true,meshSeat:true});
    if(i%3)rail.put('bush',u-4.172,t-1.63,.18,
      {height:2.33+rand()*2.78,wild:true,bor:true,pineLane:true,meshSeat:true});
  }
  rail.fence('spanDokPanel',-68.49,328.037,-66.97,298.556,
    {type:'silver',height:1.977,fenceWidth:.081,meshSeat:true});
  rail.fence('spanDokPanel',-68.49,333.508,-67.321,398.315,
    {type:'silver',height:1.977,fenceWidth:.081,meshSeat:true});
  rail.put('spanDokDepot',-70.171,414.12,Math.PI/2+.024,
    {meshSeat:true,step:12.32,fenceWidth:6.62});
}

// Derive a local drawing frame from the measured edge so entrances,
// side walls and the physical footprint stay together along the bend.
function dokBuildingFrame(B,world,h,i,j){
  const [x,z]=h.p.slice(i*2,i*2+2),[X,Z]=h.p.slice(j*2,j*2+2);
  const a=Math.atan2(Z-z,x-X),u=(x+X)/2,v=(z+Z)/2;
  const F=B.frame(u,world.surface(u,v),v,a);
  return {F,width:Math.hypot(X-x,Z-z)};
}
function dokFace(B,F,x,z,a=0){
  return B.frame(...F.p(x,0,z),F.a+a);
}

function dokMasonry(f,w,h,color,q,start=.346){
  const n=q?Math.ceil(w/3.462):1,rows=q?Math.round((h-start)/1.045):1;
  for(let i=0;i<n;i++)for(let j=0;j<rows;j++){
    const dh=(h-start)/rows;
    f.plane(((i+.5)/n-.5)*w,start+j*dh,0,w/n+.002,dh+.001,color,q?'whitewash':'');
  }
}
function dokSash(f,x,q,wide=1.281,high=1.537,base=.959,old=false){
  const {box,plane}=f,frame=old?'#ded6c9':'#ebeae2';
  const w=wide/2;
  box(x,base-.023,.014,wide+.197,high+.104,.022,'#594e41');
  box(x,base,.041,wide+.134,high+.036,.049,frame);
  plane(x,base+.061,.067,wide-.028,high-.104,'#333d43');
  if(q){
    const c=old?'#7b766b':'#66706e';
    for(const dir of [-1,1]){
      const xx=x+dir*wide*.243;
      plane(xx,base+.1,.071,w-.073,high-.402,c);
      const n=q>1?5:3;
      for(let j=0;j<n;j++)
        plane(xx+(w-.091)*((j+.5)/n-.5),base+.103,.073,(w-.1)/n*.48,
          high-.542-.042*Math.cos(j+dir),'#81827c');
      plane(x+dir*(w+.036),base-.021,.075,.089,high+.105,frame);
      box(x+dir*(w+.104),base-.061,.028,.052,high+.182,.071,old?'#ae805e':'#d7c9b6');
    }
    if(old)box(x,base+high*.77,.076,wide,.049,.015,frame);
    if(high>1.3)plane(x,base+.033,.08,wide+.022,.041,'#d7d2c7');
  }
  box(x-.046,base+.05,.077,.077,high-.072,.033,frame);
  box(x,base+high+.011,.041,wide+.373,.094,.143,old?'#ddd7c3':'#e3dfd8');
  box(x,base-.124,.031,wide+.213,.111,.149,old?'#bcb6a6':'#bcb5ae');
  box(x,base-.037,.087,wide+.272,.049,.201,frame);
}

function dokRoof(B,f,L,D,H,R,q,{wall='#a4613d',roof='#746f60',iron=false,side=false,
  apron=.289,port=.314,hip=0,flat=false,light=false}={}){
  // F faces a gable. In the long houses that is the end facing the bridge.
  const A=L*.5;
  const {p}=f;
  const top=(x,z)=>p(x,H+R*(1-Math.abs(x)/A),z),edge=H-R*apron/A;
  if(flat){
    f.box(0,H,-D/2,L+.255,.123,D+.195,roof);
    f.box(0,H+.071,-D/2,L+.391,.047,D+.29,'#948d78');
    return;
  }
  for(const z of [0,-D]){
    const g=z?dokFace(B,f,0,z,Math.PI):f;
    if(hip){
      B.quad(g.p(-A-apron,edge,port),g.p(A+apron,edge,port),
        g.p(.005,H+R,-hip),g.p(-.005,H+R,-hip),roof,'',.89);
      if(q)for(let i=-16;i<17;i++){
        const s=i/17,r=Math.abs(s);
        B.rod(g.p(s*(A+apron),edge,port),g.p(s*(A+apron),H+R-(H+R-edge)*r,-hip+r*(port+hip)),.022,'#5e5346',3);
      }
    }else{
      const color=light?'#e1dbcc':wall;
      B.tri(g.p(-A,H-.019,0),g.p(A,H-.019,0),g.p(0,H+R+.007,0),color,z?.923:.96);
      if(q){
        const n=Math.max(2,Math.round(R/(light?.136:.096)));
        for(let i=0;i<n;i++){
          const y=H+i*R/n,w=A*(1-(i+.55)/n);
          g.plane(0,y,.003,w*2,.011,light?'#b4b1a7':'#cead8d');
          if(q>1&&!light)for(let j=-Math.floor(w/.263);j<Math.floor(w/.263);j++)
            g.plane((j+.5*(i%2))*.263,y,.003,.009,R/n,'#c4a181');
        }
      }
      if(side){
        const k=R*.478,W=light?.982:.791;
        g.box(0,H+.186,.019,W+.096,k+.1,.028,light?'#dedfd8':'#47382e');
        g.plane(0,H+.24,.038,W,k,light?'#283741':'#3e352c');
        if(light)g.box(-.014,H+.217,.048,.077,k+.067,.032,'#dddcd4');
        else for(let j=0;j<6;j++)
          g.box((j-2.5)*W/6,H+.241,.052,W/6-.011,k,.026,j%2?'#504439':'#4c3f37');
        g.box(0,H+.159,.071,W+.144,.065,.09,'#514437');
      }
    }
  }
  const cap=iron?'#555f54':'#534f44';
  for(const dir of [-1,1]){
    const x=(A+apron)*dir;
    B.quad(top(0,hip?-D+hip:-D-port),top(x,-D-port),top(x,port),top(0,hip?-hip:port),roof,'',dir>0?1.074:.837);
    for(const z of [-D-port,port]){
      const z0=hip?(z>0?-hip:-D+hip):z;
      B.rod(top(0,z0),top(x,z),.065,cap,5);
    }
    B.rod(top(x,-D-port),top(x,port),.081,cap);
    if(!q)continue;
    const count=Math.ceil(D/(q>1?.172:.296));
    for(let i=0;i<count;i++){
      const z=(i+.413)/count*(D+port*2)-D-port;
      if(hip&&(z> -hip||z< -D+hip))continue;
      B.rod(top(x,z),top(0,z),iron?.028:.038,iron?'#85948e':i%3?'#979383':'#898477',4);
    }
    const rows=Math.floor(A/(iron?.407:1.324));
    for(let i=0;i<rows;i++){
      const a=(i+.48)/rows,o=hip?hip-a*(hip+port):-port;
      B.rod(top(a*x,o-D),top(a*x,-o),.024,iron?'#4c5853':'#5f5a4f',4);
    }
  }
  B.rod(top(0,hip?-.997*hip:port),top(0,hip?hip-D:-D-port),.086,iron?'#5c6e69':'#857967');
}

function dokWalls(B,F,W,D,H,q,wall,base='#68402d',skirt=.334){
  const right=dokFace(B,F,W*.5,-D*.5,Math.PI/2),back=dokFace(B,F,0,-D,Math.PI);
  const left=dokFace(B,F,-W*.5,-D*.5,-Math.PI/2);
  for(const [f,w] of [[F,W],[right,D],[back,W],[left,D]]){
    f.box(0,-1.233,-.048,w,skirt+1.236,.115,base);
    dokMasonry(f,w,H+.004,wall,q,skirt);
    f.box(0,H-.109,.007,w,.115,.042,'#5c4a3b');
  }
  return {right,back,left};
}

function dokMetalDoors(f,w,h,c,q){
  const {box,plane}=f,dark='#453f38';
  box(0,-.116,.02,w+.157,h+.201,.055,dark);
  for(const s of [-1,1]){
    const x=s*w/4;
    box(x,-.067,.06,w/2-.022,h+.079,.041,c);
    if(!q)continue;
    for(const y of [.242,h-.401]){
      box(s*(w/2-.064),y,.096,.073,.22,.076,dark);
      plane(s*(w/2-.163),y+.034,.102,.127,.072,dark);
    }
    box(s*.105,.822,.094,.085,.131,.047,'#48382e');
    box(s*.095,.79,.124,.03,.165,.025,'#99846f');
    for(let i=0;i<7;i++)
      plane(x+(i-3)*w*.052,-.014,.085,.124,.116+.047*Math.sin(16*i+s),'#463930');
  }
  box(0,h+.047,.032,w+.367,.097,.128,'#554439');
}

function dokPlate(B,f,x,y,number,blue=false){
  const c=blue?'#ece7d8':'#33382e';
  f.box(x,y,.021,.252,.281,.032,blue?'#294063':'#d7d4be');
  const stroke=(u,t,v,r)=>B.rod(f.p(x+u,y+t,.043),f.p(x+v,y+r,.043),.011,c,5);
  for(const [j,n] of number.split('').entries()){
    const X=x+(j-.5)*.099,L=X-x-.027,R=X-x+.027;
    const mask={'2':93,'6':123,'4':46}[n];
    const lines=[[L,.224,R,.224],[L,.222,L,.145],[R,.222,R,.145],
      [L,.142,R,.142],[L,.139,L,.052],[R,.139,R,.052],[L,.049,R,.049]];
    for(let i=0;i<7;i++)if(mask&(1<<i))stroke(...lines[i]);
  }
}

function drawDokuchaevaHouse(B,world,h,q){
  if(h.id<=-974)return drawDokBakery(B,world,h,q);
  if(h.id<=-944)return drawDokWorkshops(B,world,h,q);
  if(h.id<=-934)return drawDokBendHouse(B,world,h,q);
  const id=h.id;
  const [i,j]=({
    '-923':[2,1],'-924':[2,1],'-925':[3,2],'-926':[0,3],'-927':[2,1],
    '-928':[3,2],'-929':[3,2],'-930':[0,3],'-931':[2,1],'-932':[2,1],
    '-933':[0,5]
  })[id];
  const {F,width:W}=dokBuildingFrame(B,world,h,i,j),D0=W/2;
  const face=(x,z,a=0)=>dokFace(B,F,x,z,a);
  const wood='#564637',brown='#955b43';
  if(id===-923){
    // Green steel tiles. A lower garage joins the main roof with a
    // short extension over the drive. The gable on the approach is white.
    const wall='#a26441',main=W-5.731,D=9.131,H=3.538,R=2.534;
    const house=face(2.8655,0);
    const {right,back}=dokWalls(B,house,main,D,H,q,wall,'#554737',.712);
    dokRoof(B,right,D,main,H,R,q,{wall,iron:true,side:true,light:true,roof:'#70837f'});
    for(const x of [-3.34,2.573])dokSash(house,x,q,1.227,1.493,1.376);
    for(const x of [-3.112,-.566,2.325])dokSash(right,x,q,1.114,1.493,1.376);
    const G=face(-D0+2.8655,-.034),g=dokWalls(B,G,5.731,D-.035,3.053,q,wall);
    dokRoof(B,g.right,D-.035,5.731,3.053,2.306,q,{wall,iron:true,light:true,side:true,roof:'#6b8079'});
    dokMetalDoors(dokFace(B,G,-.159,.006),3.619,2.47,'#245844',q);
    // Staggered fascia, steel gutter and downpipe.
    for(const [start,end,y] of [[-D0,-D0+5.73,2.918],[-D0+5.73,D0,3.387]]){
      const U=F.p(start,y,.304),V=F.p(end,y,.304);
      B.rod(U,V,.073,'#bfc4b7',7);
      const x=end-.302;
      B.rod(F.p(x,y,.304),F.p(x,y-.296,.114),.061,'#dcdace');
      B.rod(F.p(x,y-.296,.114),F.p(x,.359,.114),.051,'#d2d0c3');
      B.rod(F.p(x,.34,.114),F.p(x,.155,.38),.053,'#b7b9b3');
      if(q)for(const h of [.592,1.842,2.193])F.box(x,h,.098,.147,.044,.143,'#868478');
    }
    const ext=face(D0-5.245,-D);
    dokWalls(B,ext,10.43,7.043,3.008,q,'#a46748');
    dokRoof(B,ext,10.43,7.043,3.008,1.907,q,{iron:true,light:true,roof:'#70847c'});
    if(q)for(const x of [-3.311,-.098,3.17])dokSash(back,x,q);
    F.box(D0-.801,2.502,.093,.239,.226,.069,'#bca371');
    return;
  }
  if(id===-924||id===-926){
    const paired=id===-926,D=paired?7.04:7.075,H=paired?3.461:3.411;
    const brick=paired?'#985838':'#a45c3c',roof=paired?'#878174':'#776e5f';
    const {right,left,back}=dokWalls(B,F,W,D,H,q,brick,paired?'#66503c':'#803929');
    dokRoof(B,right,D,W,H,1.874,q,{wall:brick,side:true,roof});
    for(const x of [-W*.213,W*.233])dokSash(F,x,q,1.238,1.556,1.216,true);
    if(!paired) {
      const ext=face(D0-3.203,-D-.008);
      dokWalls(B,ext,6.42,6.157,3.048,q,brick);
      dokRoof(B,ext,6.42,6.157,3.048,1.512,q,{wall:brick,roof,side:true});
    }
    if(q){
      dokPlate(B,F,-D0+.464,H-.791,h.number);
      if(paired){
        for(const x of [-1.937,1.94])dokSash(right,x,q,1.194,1.556,1.213,true);
        for(const side of [-.283,.283])
          B.rod(right.p(side,.023,1.474),right.p(side,H+.402,.196),.039,wood,5);
        for(let i=0;i<13;i++){
          const r=i/13;
          right.box(0,.176+r*(H+.299),1.436-r*1.287,.661,.063,.071,'#82715a');
        }
        dokSash(left,.693,q,1.066,1.496,1.197,true);
      }else{
        dokSash(right,.483,q,1.082,1.49,1.22,true);
      }
      for(const x of [-2.04,2.058])dokSash(back,x,q,1.21,1.506,1.225,true);
    }
    if(!paired){
      F.post(1.284,H+.201,-D*.5,.087,2.428,'#644739',.069,7);
      F.post(1.284,H+2.576,-D*.5,.129,.125,'#47342a');
    }
    return;
  }
  if(id===-930||id===-931){
    const white=id===-930,depth=white?8.278:8.451,H=white?2.822:2.965;
    const wall=white?'#d7d5c6':'#bcb89c';
    const {left,right}=dokWalls(B,F,W,depth,H,q,wall,'#8e826b',.127);
    dokRoof(B,F,W,depth,H,white?2.116:1.886,q,{wall,roof:white?'#796e5b':'#9b9481',
      apron:.202,port:.226});
    if(white){
      F.plane(0,.004,.013,W,H-.014,'#dfded6');
      F.box(-.11,H+.082,.034,.848,1.039,.044,'#3b342e');
      F.box(-.11,H+.107,.067,.783,.949,.041,'#312c29');
      F.box(-.11,H-.016,.077,1.123,.086,.092,'#483429');
      F.box(-1.859,2.193,.046,.128,.249,.056,'#41352d');
      right.plane(1.669,.999,.016,.543,.756,'#443e3d');
    }else{
      for(const [f,w] of [[F,W],[left,depth],[right,depth]]){
        const n=Math.ceil(w/3.086);
        for(let i=0;i<n;i++)f.plane(w*((i+.5)/n-.5),1.323,.012,w/n+.002,1.108,
          '#af6942',q?'whitewash':'');
        f.box(0,.054,.019,w,.087,.093,'#f1efe6');
      }
    }
    dokMetalDoors(dokFace(B,F,white?-.128:.146,.013),white?2.911:2.904,white?2.583:2.429,
      white?'#2c2726':'#893c30',q);
    return;
  }
  if(id===-932||id===-933){
    const lean=id===-932,D=lean?4.305:18.591,H=lean?3.176:3.835;
    const wall=lean?'#d1cec0':'#dedbd0';
    const {right,left}=dokWalls(B,F,W,D,H,q,wall);
    dokRoof(B,right,D,W,H,lean?.873:3.065,q,{wall,roof:lean?'#cac5b4':'#665e4d',hip:lean?0:3.71});
    if(lean){
      dokSash(F,-.878,q,1.246,1.508,1.287);
      F.box(4.777,2.454,.028,.584,.243,.047,'#484e86');
      right.box(.437,.122,.021,1.067,2.307,.073,wood);
      right.box(.381,2.483,.391,2.066,.093,.89,'#536782');
    }else{
      for(const x of [-7.332,-3.334,.071,3.482,7.503])dokSash(left,x,q,1.26,1.547,1.367);
      for(const x of [-4.127,.082,4.326])dokSash(right,x,q);
      dokSash(F,-3.026,q,1.478,1.635,1.34);
      F.box(1.231,H+1.37,-5.401,.356,1.493,.461,'#66533f');
      right.disk(-4.609,3.962,.226,.392,'#c7c7b1',1,12);
    }
    return;
  }
  const D=({ '-925':5.793,'-927':5.327,'-928':16.481,'-929':5.397 })[id];
  const H=id===-925?2.973:id===-929?2.102:2.893;
  const brick=id===-925?brown:'#997651';
  dokWalls(B,F,W,D,H,q,brick);
  dokRoof(B,F,W,D,H,1.263,q,{flat:id===-925||id===-929,wall:brick,roof:'#807864'});
  if(id===-925||id===-928)dokMetalDoors(F,2.709,2.202,id===-925?'#753729':wood,q);
}

function dokPanel(B,F,o,q){
  const {p,box,plane}=F,k=o.type,w=o.step,h=o.height;
  const red=k==='red',iron=k==='iron'||k==='black';
  const pipe=(x,y,X,Y,r,c,z=.015)=>B.rod(p(x,y,z),p(X,Y,z),r,c,4);
  if(red||k==='grey'||k==='plain'){
    const c=red?'#ae5344':k==='plain'?'#9d9685':'#81827b';
    const fill=red?'#d18b52':'#a0a298',trim=red?'#9b4533':'#71736d';
    box(-w/2,-.134,0,.118,h+.247,.147,c);
    if(o.slot===o.limit-1)box(w/2,-.168,0,.138,h+.272,.149,c);
    if(!q||k==='plain'){
      box(0,.026,0,w,h-.047,.068,c);
      for(const y of [.074,.412,.759,1.102])box(0,y,0,w,.063,.099,fill);
      return;
    }
    const half=w*.5,bar=h*.445;
    box(0,-.045,0,w,.172,.074,trim);
    box(0,bar-.084,0,w,.152,.101,c);
    for(const y of [.089,bar-.112,bar+.073,h*.742])box(0,y,0,w,.052,.129,fill);
    const rise=x=>h+(red?.223*(1-(x/half)**2):.026);
    const n=q>1?14:11;
    for(let i=0;i<n;i++){
      const x=w*((i+.5)/n-.5),t=rise(x);
      const l=x-w*.5/n,r=x+w*.5/n;
      for(const [a,y] of [[.147,bar-.118],[bar+.123,h*.736],[h*.763,t-.085]]){
        box(x,a,0,.043,y-a,.048,fill);
        if(q>1){
          box(x,a+.042,0,.081,.052,.074,c);
          box(x,y-.067,0,.071,.061,.071,c);
        }
      }
      pipe(l,rise(l),r,rise(r),.063,c,.015);
      pipe(l,rise(l)-.084,r,rise(r)-.084,.033,fill,-.013);
    }
    if(!red)for(const d of [-1,1]){
      const x=d*(half-.106);
      pipe(0,bar+.035,x,h*.691,.021,c,-.044);
      pipe(0,bar-.054,x,.178,.018,c,-.044);
    }
    return;
  }
  if(iron){
    const c='#29292a';
    const low=k==='iron'?.256:.105;
    if(k==='iron'){
      box(0,-.147,0,w,.364,.241,'#a24e35','whitewash');
      box(0,.196,0,w,.067,.276,'#b88d75');
    }
    for(const y of [low,h-.213,h-.098])box(0,y,0,w,.034,.046,c);
    const n=Math.ceil(w/.167);
    for(let j=0;j<n;j++){
      const x=w*((j+.5)/n-.5),y=h+.083*Math.cos(x*3.14/w);
      box(x,low,0,.019,y-low,.019,c);
      if(q>1){
        B.rod(p(x,y),p(x,y+.094),.031,c,4,.002);
        for(const d of [-1,1]){
          pipe(x,h-.471,x+d*.073,h-.342,.011,c);
          pipe(x,h-.216,x+d*.073,h-.342,.011,c);
        }
      }
    }
    for(const s of [-1,1])box(s*w*.494,-.056,0,.053,h+.128,.063,c);
    return;
  }
  if(k==='brick'){
    box(0,-.206,0,w,h+.201,.196,'#996341','whitewash');
    box(0,h,0,w,.094,.391,'#514138');
    if(!o.slot)plane(.483,1.101,-.104,.227,.332,'#d7ad4f');
    return;
  }
  if(k==='rust'){
    const c='#713929',bar='#5c3026';
    const side=o.slot?1:-1;
    for(const s of [-1,1])box(s*w*.492,.009,0,.079,h,.112,bar);
    for(const y of [.128,.829,1.462,h-.048])box(0,y,0,w,.054,.084,c);
    pipe(-side*w*.487,.172,side*w*.489,1.453,.031,bar);
    if(q){
      for(let j=0;j<21;j++)box(w*((j+.5)/21-.5),.143,0,.017,h-.19,.021,c);
    }
    for(const y of [.379,1.763])box(side*w*.489,y,0,.221,.151,.148,c);
    return;
  }
  if(k==='mesh'||k==='screen'){
    const c='#543529',t=k==='screen';
    for(const s of [-1,1])box(s*w/2,-.12,0,.063,h+.269,.061,c);
    for(const y of [.069,h-.021])box(0,y,0,w,.055,.061,c);
    if(t)for(let i=0;i<5;i++){
      const y=i*.239;
      box(0,y,0,w,.238,.055,i%2?'#603f34':'#704437');
      box(0,y+.221,0,w,.026,.072,c);
      box(-.182,.023,.04,.034,h+.015,.059,c);
    }
    else if(q){
      const n=Math.ceil(w/.125);
      for(let j=0;j<n;j++)
        box(w*((j+.5)/n-.5),.067,0,.009,h-.086,.009,c);
      for(let j=0;j<10;j++)
        box(0,.082+h*j/10,0,w,.008,.009,c);
    }
    return;
  }
  const c={chestnut:'#643b2c',cream:'#c6beae',clay:'#914c40',wine:'#662834',ruby:'#702634',
    green:'#185541',silver:'#a09687',brown:'#944a3c',white:'#ccc9bd',aqua:'#568b81'}[k];
  const gate=k==='green'||k==='aqua'||k==='ruby'||k==='clay',edge=gate?'#2f3938':'#675346';
  box(0,.027,0,w,h-.045,.046,c,'fluted');
  for(const s of [-1,1]){
    box(w*.49*s,-.113,0,.046,h+.161,.084,edge);
    if(!gate)box(0,h*(.45+.348*s),.051,w,.041,.045,edge);
  }
  if(gate){
    box(0,h-.065,0,w,.065,.063,'#20382f');
    box(0,-.059,0,w,.264,.073,'#473f32');
    if(w>2.65)box(0,.073,0,.037,h-.101,.082,'#23332a');
    if(q>1){
      for(const s of [-1,1])for(const y of [.324,h-.27])
        box(s*(w/2-.117),y,0,.188,.067,.11,edge);
      box(-.104,.944,0,.044,.197,.133,'#a19f8f');
    }
  }
}

function drawDokuchaevaProp(B,F,o,q,world){
  const {p,box,post,plane}=F,k=o.kind.slice(7),h=o.height,w=o.step;
  const metal='#473f34',slate='#736f63';
  if(k==='Screen'||k==='Bin'||k==='PlankShed')return drawDokEntrance(B,F,o,q,world,k);
  if(['Outbuilding','Lopped','Tank','GardenPipe','WoodStack','WheelPot','Flowers'].includes(k))
    return drawDokGarden(B,F,o,q,world,k);
  if(k.startsWith('Stop'))return drawDokStop(B,F,o,q,world,k.slice(4));
  if(k.startsWith('Kiosk'))return drawDokKioskProp(B,F,o,q,world,k.slice(5));
  if(k.startsWith('Edge'))return drawDokEdge(B,F,o,q,world,k.slice(4));
  if(k==='Panel')return dokPanel(B,F,o,q);
  if(k==='Post'){
    box(0,-.107,0,w,h+.081,w,'#a65336');
    if(q)for(let i=0;i<Math.floor(h/.084);i++)
      box(0,i*.084,0,w+.006,.008,w+.006,'#c4936e');
    box(0,h-.099,0,w+.071,.082,w+.071,'#94432c');
    const r=w*.5+.057;
    for(const d of [-1,1]){
      B.tri(p(d*r,h,r),p(d*r,h,-r),p(0,h+.153),'#628078',d>0?.92:.78);
      B.tri(p(r,h,d*r),p(-r,h,d*r),p(0,h+.153),'#7a988e',d>0?1:.86);
    }
    return;
  }
  if(k==='Mail'){
    const c=o.zinc?'#88887a':'#233c78';
    box(0,1.014,.042,.253,.338,.118,c);
    box(0,1.339,.047,.288,.049,.156,o.zinc?metal:'#253569');
    plane(0,1.291,.103,.179,.023,'#38352f');
    F.disk(0,1.076,.105,.019,'#b7b093');
  }else if(k==='Bench'){
    for(const s of [-1,1]){
      box(s*.629,-.124,-.112,.077,1.143,.087,'#655746');
      box(s*.629,-.152,.174,.078,.602,.092,metal);
      box(s*.629,.369,.021,.111,.066,.519,metal);
    }
    for(let j=0;j<3;j++){
      box(0,.429,-.071+j*.148,1.875,.068,.142,slate);
      box(0,.596+j*.115,-.147,1.88,.113,.048,j===0?'#665342':'#786550');
    }
  }else if(k==='Cellar'){
    // Door faces the drive. The wedge disappears into the turf behind it.
    const a=world.surface(...(o.second?dokPoint(-20.411,124.611):dokPoint(-12.137,101.89)))-p(0,0)[1];
    const y=a+1.663;
    box(0,a-.516,0,2.658,2.193,.295,'#8e4f36','whitewash');
    box(.246,a-.19,.184,1.011,1.787,.131,'#533930');
    box(.249,a-.127,.256,.895,1.673,.043,'#786553','sidings');
    box(.537,a+.812,.288,.119,.079,.049,'#323734');
    box(0,y,.045,2.919,.139,.719,'#7c7568');
    box(.244,a-.036,.423,1.316,.072,.428,'#a79c87');
    if(q){
      for(const s of [-1,1]){
        box(.247+s*.502,a-.001,.267,.075,1.628,.112,'#443e2e');
        box(-.178,a+.737+s*.523,.301,.277,.046,.048,metal);
        box(.237,a+.722+s*.612,.289,.925,.081,.028,'#695342');
        B.rod(p(.573,a+.621,.304),p(.573,a+.812,.304),.02,'#aca591');
      }
      for(let j=0;j<7;j++)box(-.124+j*.119,a+.044,.279,.013,1.498,.021,'#514239');
      for(let i=0;i<15;i++){
        const x=(i-7)*.192;
        B.rod(p(x,y+.13,.391),p(x,y+.13,-.313),.031,'#a89e86',4);
      }
    }
    for(const s of [-1,1]){
      const x=1.327*s;
      B.tri(p(x,y),p(x,y-.899,-4.356),p(x,a-.383),'#844833',.782);
      B.rod(p(x,y+.071),p(x,y-.897,-4.416),.072,'#8c7865',5);
    }
    B.quad(p(-1.398,y+.073),p(1.398,y+.073),p(1.398,y-.866,-4.47),p(-1.398,y-.866,-4.47),'#796751','',.908);
  }else if(k==='Spray'){
    const tone=o.purple?'#865283':'#576e44';
    post(0,-.068,0,.043,h*.671,'#654633',.021);
    for(let i=0;i<(q?7:4);i++){
      const a=i*2.39,b=.222*h;
      const pt=p(b*Math.cos(a),h*(.24+.055*i),b*Math.sin(a));
      if(q)B.rod(p(0,h*.261),pt,.024,metal,4,.009);
      B.tree(10,pt[0],pt[1]-h*.173,pt[2],h*(.474+.093*(i%3)),a,i%2?tone:'#576637',1.22);
      if(o.purple&&q>1)for(let j=0;j<11;j++){
        const d=a+j*.572;
        B.rod([pt[0]+.28*Math.cos(d),pt[1]+.496,pt[2]+.236*Math.sin(d)],
          [pt[0]+.34*Math.cos(d),pt[1]+.567,pt[2]+.289*Math.sin(d)],.051,'#ad6394',5,.025);
      }
    }
  }else if(k==='Shelf'){
    post(0,-.144,0,.068,.988,'#664c3d');
    box(0,.798,0,1.324,.062,.589,'#9b9480');
    for(const s of [-1,1]){
      box(s*.499,-.056,-.452,.092,.489,.073,metal);
      box(s*.499,.426,-.452,.651,.044,.361,'#716146');
    }
  }else if(k==='Tyre'){
    post(0,-.041,0,.36,.19,'#274c3f',.33,10);
    post(0,.136,0,.278,.021,'#554130',.275,10);
    box(0,.131,0,.373,.027,.384,'#493928');
    for(let j=0;j<6;j++)B.rod(p(0,.135),p(.119*Math.cos(j),.418+.1*Math.sin(j),.13*Math.sin(j)),
      .054,'#526132',5,.017);
  }else if(k==='Depot'){
    box(0,-.312,0,12.334,5.86,6.622,'#b39e7c','whitewash');
    for(const v of [-4.086,0,4.074]){
      const face=dokFace(B,F,v,3.319);
      dokMetalDoors(face,3.421,3.816,'#405e77',q);
      for(let j=-1;j<2;j++)face.plane(j,4.226,.022,.89,.76,'#66818a');
    }
    box(0,5.49,0,12.814,.277,7.284,'#794839');
    box(0,5.761,0,12.794,.073,7.171,'#564337');
  }
}

function dokWet(cell){
  return cell.x>=-1824&&cell.x< -1248&&cell.z>=3072&&cell.z<3648;
}

// Both approaches are narrow. One has a short paved apron, the other
// two shallow wheel tracks with grass between them. The unpaved side
// lane forks once behind the garages and has no crossing over the rails.
function paintDokuchaeva(g,q,cx,cz,reach){
  const [b,t]=dokLocal(cx,cz),r=reach*1.415+6;
  if(b>r+25||b< -r-134||t< -r||t>r+749)return;
  g.save();
  g.translate(dokOrigin[0],dokOrigin[1]);g.rotate(-dokOrigin[2]);
  const {stroke,fill,line}=pineRoadPaint(g);
  let seed=127481;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const scatter=(n,b,t,w,d,v)=>{if(!q)return;
    for(let i=0;i<n;i++){
      const x=b+w*rand(),z=t+d*rand(),f=.044+rand()*.176;
      g.fillStyle=v[i%v.length];g.fillRect(x,z,f,.047+rand()*.139);
    }
  };
  const tracks=(way,offset=.735,grassy=false)=>{
    g.lineCap=grassy?'round':'butt';
    const [x0,z0]=way[0],[x1,z1]=way.at(-1);
    const color=(shade,alpha=1)=>{
      if(!grassy)return shade;
      const grad=g.createLinearGradient(x0,z0,x1,z1);
      const rgb=shade.slice(0,7);
      for(const [f,a]of [[0,0],[.103,.332],[.257,.723],[.612,.589],[.94,.657],[1,.413]])
        grad.addColorStop(f,rgb+Math.round(a*alpha*255).toString(16).padStart(2,'0'));
      return grad;
    };
    stroke(way,grassy?2.36:3.74,grassy?color('#847251',.41):'#6c584ad0');
    stroke(way,grassy?1.84:3.26,grassy?color('#747044',.385):'#91806d');
    for(const dir of [-1,1]){
      const flank=way.map(([x,z],i)=>{
        const [u,v]=way[Math.max(0,i-1)],[X,Z]=way[Math.min(way.length-1,i+1)];
        const f=dir*offset/Math.hypot(X-u,Z-v);
        return [x+f*(Z-v),z-f*(X-u)];
      });
      stroke(flank,grassy?.551:.858,grassy?color('#756448'):'#695746');
      stroke(flank,grassy?.42:.675,grassy?color('#af9776'):'#ac967d');
      if(!q)continue;
      stroke(flank,.174,color('#66523d83',.773),[2.39,.402,.814,.037,.179,.35]);
      stroke(flank,.107,color('#47352369',.553),[.05,.082,.046,.16,.169,.48]);
      if(grassy)for(let j=1;j<flank.length;j++){
        const [x,z]=flank[j-1],[X,Z]=flank[j];
        const n=Math.ceil(Math.hypot(X-x,Z-z)*18);
        for(let l=0;l<n;l++){
          const r=rand();
          g.fillStyle=l%3?'#3f351c41':'#d6b57099';
          g.fillRect(x+r*(X-x)+rand()*.761-.418,z+r*(Z-z)+rand()*.772-.431,.083,.086);
        }
      }
    }
  };
  for(const d of [-1,1]){
    const tilt=g.createLinearGradient(0,20,0,281);
    for(const [x,c]of [[0,'#95816b00'],[.11,'#aa8c7381'],[.87,'#a4896e69'],[1,'#ae907700']])
      tilt.addColorStop(x,c);
    line(dokAxis,20,281,d*4.033,1.08,tilt);
    line(dokAxis,22,281,d*3.661,.141,'#50443775',[4.661,.153,.796,.17,.742,.13]);
    if(q){
      line(dokAxis,21,281,d*3.35,.453,'#4140381c');
      for(let i=0;i<3391;i++){
        const [x,z]=dokAxis(21+rand()*260,d*(3.552+rand()*.814));
        g.fillStyle=i%2?'#43372944':'#dae1bb5c';
        g.fillRect(x,z,.065+.051*rand(),.075+.18*rand());
      }
    }
  }
  g.lineCap='round';
  // Traces of a vehicle leaving the forest-side parking patch.
  const exit=[[5.383,-.41],[5.384,2.911],[5.104,6.263],[4.469,9.173],[3.869,11.041]];
  stroke(exit,2.084,'#927d5c81');
  for(const d of [-1,1])stroke(exit.map(([x,z])=>[x+d*.703,z]),.315,'#54463589');
  // Damp shoulder between the two paved pads outside number 28.
  fill([[-3.71,10.367],[-6.951,10.947],[-6.777,28.33],[-6.162,30.526],[-3.714,32.161]],'#8f7e68');
  scatter(817,-6.69,10.824,2.961,20.646,['#766550bb','#b4a893aa','#5547346b']);
  const pad=[[-3.664,11.22],[-13.968,10.967],[-13.961,16.688],[-6.743,16.557],[-3.747,15.502]];
  fill(pad,'#b3a896');
  fill([[-6.88,28.432],[-6.69,33.524],[-3.769,34.401],[-3.704,28.13]],'#9c9485');
  for(const [z0,z1,end] of [[11.36,15.585,-6.82],[28.398,33.696,-13.913]]){
    g.save();g.beginPath();g.moveTo(-3.717,z0-.291);
    g.lineTo(end,z0);g.lineTo(end,z1);g.lineTo(-3.717,z1+.416);g.closePath();
    g.clip();g.fillStyle='#aa9e8d';g.fill();
    if(q)for(let i=0;i<Math.ceil((-3.58-end)/.227);i++){
      for(let j=0;j<20;j++){
        g.fillStyle=['#a69b83','#b8ab96','#c0b49f','#beb19b'][Math.floor(rand()*4)];
        g.fillRect(end+.227*i,z0-.741+j*.343+i%2*.173,.214,.326);
      }
    }
    g.restore();
  }
  stroke([[-4.34,17.114],[-4.672,20.387],[-4.508,23.643],[-4.343,26.103]],.372,'#58413495');
  stroke([[-6.047,17.701],[-6.163,21.269],[-5.982,24.066]],.297,'#49362b8c');
  for(const [x,z,d]of [[-5.007,16.184,0],[-14.64,14.018,1.645],[-9.214,86.719,1.451],
    [-40.78,96.473,1.445],[-34.82,86.963,1.626]]){
    g.beginPath();g.ellipse(x,z,1.492,2.377,-d,0,6.2832);g.fillStyle='#33271e66';g.fill();
  }
  tracks([[-3.69,51.561],[-5.46,52.574],[-7.641,53.102],[-10.31,53.163],
    [-12.828,53.249],[-16.497,53.016]],.722,true);
  tracks([[-3.687,76.171],[-6.71,75.665],[-10.934,75.016]],.721,true);
  scatter(338,-7.785,71.856,4.14,6.959,['#91724983','#92785b75','#ceb27f75']);
  tracks([[-3.592,85.369],[-6.7,85.668],[-9.521,86.409],[-12.738,86.984]],.776,true);
  tracks([[-4.06,82.549],[-7.407,82.883],[-12.371,82.431]],.687,true);
  // Mud merges with the asphalt in a fan, then squeezes into the lane.
  fill([[-3.471,91.675],[-6.647,94.165],[-10.589,94.539],[-10.684,97.792],
    [-6.454,99.586],[-3.313,104.316]],'#8f7961');
  const bend=[[-3.512,98.019],[-6.276,97.113],[-10.951,96.212],[-14.164,95.941],
    [-20.367,95.343],[-29.061,94.213],[-39.747,92.932],[-47.096,92.335],[-50.751,91.654],
    [-51.308,96.891],[-52.015,104.863],[-53.011,115.324],[-54.247,128.691],[-52.06,132.994]];
  tracks(bend,.786);
  for(const d of [-1,1]){
    const k=[[-3.792,97.743+d*4.295],[-4.716,97.362+d*2.569],[-6.5,97.169+d*1.683],[-8.349,96.727+d*.74]];
    stroke(k,.516,'#5942326c');stroke(k,.231,'#412f255c');
  }
  scatter(378,-8.163,94.386,4.456,5.673,['#ad9c84cc','#5b49397c','#896d5b9c']);
  if(q)for(let j=1;j<bend.length;j++){
    const [x,z]=bend[j-1],[X,Z]=bend[j];
    for(let i=0;i<124;i++){
      const f=rand();g.fillStyle=i%2?'#48322173':'#cfb69972';
      g.fillRect(x+(X-x)*f+rand()*3.48-1.715,z+(Z-z)*f+rand()*3.48-1.715,.167,.138);
    }
  }
  // Cracks and failed patches remain on the single paved strip beyond the
  // mound, even at the narrower mouth. Dirt tracks only join at the back.
  const second=[[-3.48,134.69],[-7.26,134.23],[-13.18,133.59],[-26.681,132.36],
    [-38.609,131.26],[-44.73,130.96],[-47.36,131.25],[-50,131.77],[-51.99,133.14],
    [-52.85,134.96],[-53.33,137.7],[-53.847,144.39],[-54,147.56],[-54.42,154.84]];
  fill([[-3.164,127.721],[-4.12,129.889],[-5.561,131.302],[-7.24,132.156],
    [-7.195,136.249],[-4.297,138.003],[-3.158,141.709]],'#827c72');
  g.lineCap='butt';
  stroke(second,4.14,'#5e554588');
  stroke(second,3.913,'#827c72');
  if(q){
    const tarmac=['#62584b75','#a4a0917a','#9387799a'];
    scatter(302,-7.343,132.347,3.995,3.832,tarmac);
    stroke([[-3.14,128.173],[-4.039,129.966],[-5.156,131.32],[-6.225,131.875],[-9.754,132.131]],.172,'#543f355c');
    stroke([[-3.219,141.546],[-4.583,138.726],[-5.118,138.116],[-7.403,136.431]],.147,'#60484259');
    let r=0;
    for(let i=1;i<second.length;i++){
      const [x,z]=second[i-1],[X,Z]=second[i];
      const l=Math.hypot(X-x,Z-z);
      g.save();g.translate(x,z);g.rotate(Math.atan2(Z-z,X-x));
      scatter(Math.ceil(34*l),0,-1.944,l,3.889,tarmac);
      for(const d of [-1,1]){
        stroke([[0,d*1.453],[l,d*1.453]],.421,'#514c4118');
        stroke([[0,d*1.881],[l,d*1.881]],.098,'#49433982',[1.144,.377,.088,.186],r);
      }
      for(let j=0;j<Math.ceil(l/2.698);j++){
        let x=rand()*l,z=2.761*rand()-1.354;
        const extent=.329+rand()*.709;
        for(let k=0;k<8;k++){
          g.fillStyle=k%2?'#62483966':'#4c423784';
          g.beginPath();g.ellipse(x+rand()*extent,z+rand()*.28,.076+rand()*.216,rand()*.155,.217,0,6.284);
          g.fill();
        }
      }
      r+=l;g.restore();
    }
  }
  g.lineCap='round';
  // The cut-through across the grass is visible from both birches.
  stroke([[-4.583,154.025],[-7.093,156.012],[-9.217,156.723],[-16.496,156.694],
    [-27.101,155.471],[-34.861,154.349]],.414,'#74644870');
  stroke([[-10.222,120.853],[-10.113,116.326]],1.845,'#37271749');
  stroke([[-11.23,120.792],[-11.172,116.377]],2.431,'#28201567');
  const padBins=[[4.231,166.113],[7.141,166.033],[7.144,171.137],[4.12,171.271]];
  fill(padBins,'#736552a5');
  for(const z of [167.441,168.581])stroke([[5.424,z],[5.819,z-.104]],1.169,'#251b1166');
  stroke([[3.821,149.618],[5.184,152.901],[6.903,157.528],[6.502,161.679],[5.387,166.393]],
    1.828,'#6c58415f');
  for(const d of [-1,1])
    stroke([[3.978+d*.538,148.514],[5.311+d*.729,153.065],[6.794+d*.677,157.413],
      [6.163+d*.728,162.831],[5.388+d*.728,166.781]],.386,'#6e563876');
  scatter(267,4.61,156.054,2.582,14.822,['#59482acf','#e5dfae66','#6b5b4ac6']);
  scatter(54,4.397,166.829,.494,1.843,['#e8e2d5','#d9d4c7','#bab2a4']);
  dokShade(g,stroke);
  paintDokBend(g,q,pineRoadPaint(g),rand,scatter,tracks);
  if(t>258-r&&t<749+r)paintDokWorkshops(g,q,pineRoadPaint(g),b,t,r);
  // Old patches and the transverse seam at the garage entrance.
  if(q){
    const seam=[[-3.348,36.69],[-2.441,36.72],[-1.38,36.606],[-.033,36.928],[1.139,36.767],
      [1.476,36.862],[2.012,36.805],[2.688,36.911],[3.371,36.793]];
    stroke(seam,.104,'#53453751');stroke(seam,.038,'#38332f82');
    for(let i=0;i<13;i++){
      const z=24.756+i*8.351,x=1.521*Math.sin(i*12.98);
      stroke([[x,z],[x+.069,z+.699],[x-.017,z+1.411],[x+.134,z+1.607]],.044,'#47393275');
    }
  }
  for(const a of [[-5.319,18.963,.548,.238,.272],[-4.529,21.309,.621,.187,-.087],
    [-5.141,10.576,.518,.157,1.446],[-8.911,96.117,.636,.314,1.693],
    [-12.356,96.993,.754,.204,1.504],[-18.095,94.991,.512,.225,1.43]])
    wetPineRut(g,...a);
  g.restore();
}

// Contact shade follows the foundations, feet of the bench and stems.
// Fade towards the lawn instead of painting a solid border on the road.
function dokShade(g,stroke){
  g.save();
  g.lineJoin='round';g.lineCap='round';
  for(const [x,z,X,Z] of [[-13.637,16.56,-13.913,33.963],[-15.17,40.421,-15.86,50.492],
    [-15.688,59.731,-16.132,69.642],[-16,50.917,-16.48,55.051],[-12.02,79.48,-12.487,85.237],
    [-12.641,86.362,-13,92.067],[-23.161,106.373,-25.782,118.729],
    [-29.951,105.731,-48.271,103.63],[-11.011,103.82,-13.441,103.231]]){
    const wall=[[x,z],[X,Z]];
    for(const [w,c] of [[2.731,'#28201414'],[1.721,'#342c201d'],[.897,'#321d112e'],[.423,'#130f0a3f']])
      stroke(wall,w,c);
  }
  for(const way of [[[-6.744,11.44],[-6.744,28.474]],[[-7.27,33.766],[-7.45,51.12]],
    [[-7.452,55.448],[-7.731,72.93],[-7.99,76.973],[-9.443,77.147],[-10.141,80.203]],
    [[-16.351,102.636],[-18.83,122.736]], [[-16.351,102.636],[-47.117,99.092]]]){
    stroke(way,.896,'#3729161b');
    stroke(way,.284,'#35260d3b');
  }
  for(const [x,z,w,d] of [[-7.177,71.79,.663,1.391],[-5.724,73.556,1.715,1.841],
    [-9.483,23.588,2.77,3.027],[-6.125,25.367,1.528,4.987],[-6.259,36.11,1.188,1.474],
    [-6.219,40.654,1.737,1.701],[-6.349,46.488,2.151,2.267],[-10.494,63.998,1.406,1.615],
    [-18.678,91.699,1.741,1.354],[-17.171,91.522,1.517,.961]]){
    g.save();g.translate(x,z);g.scale(w,d);
    const grad=g.createRadialGradient(0,0,.098,0,0,1.037);
    grad.addColorStop(0,'#2a1c0c8b');grad.addColorStop(.52,'#2319074a');
    grad.addColorStop(1,'#29210700');g.fillStyle=grad;g.fillRect(-1.06,-1.06,2.12,2.12);
    g.restore();
  }
  g.restore();
}

function drawDokEntrance(B,F,o,q,world,k){
  const {p,box,plane}=F,w=o.step;
  if(k==='Screen'){
    const a=o.shade==='ash',b=o.shade==='mixed';
    const light=a||b?'#aea99c':'#638a98',mid=a?'#888880':'#497681',
          dark=a?'#807d73':'#455c5b';
    for(const s of [-1,1]){
      box(s*(w/2-.024),-.131,0,.131,1.359,.169,'#c7c3b4');
      box(s*(w/2-.022),1.122,0,.121,.113,.154,'#dcd5c7');
    }
    box(0,.026,0,w,.922,.074,mid);
    if(q)for(let j=0;j<4;j++){
      const n=j%2?7:6;
      for(let i=0;i<n;i++){
        const x=((i+.5)/n-.5)*(w-.176);
        box(x,.218+j*.163,0,(w-.212)/n-.021,.138,.093,a?'#9b988e':'#847d6b');
      }
    }
    for(const y of [.041,.169,.892,.994,1.327])box(0,y,0,w,.074,.114,light);
    box(0,.967,0,w,.04,.087,dark);
    if(q){
      for(let j=0;j<17;j++){
        const x=(j/16-.5)*(w-.199);
        box(x,1.039,0,.071,.302,.061,light);
        for(const y of [1.046,1.26])box(x,y,0,.092,.057,.086,light);
      }
    }else box(0,1.042,0,w,.301,.073,mid);
    return;
  }
  if(k==='Bin'){
    const edge='#4e4934';
    const rim=(i,y)=>{const a=.375+y*.108,r=i%4;return p(r===0||r===3?-a:a,y,r<2?-a:a)};
    for(let i=0;i<4;i++){
      B.quad(rim(i,.006),rim(i+1,.006),rim(i+1,1.051),rim(i,1.051),
        ['#407353','#509461','#5d956b','#416e54'][i]);
      B.rod(rim(i,1.052),rim(i+1,1.052),.026,edge,5);
      if(q){
        B.rod(rim(i,.062),rim(i,1.063),.023,'#4c6446',4);
        B.rod(rim(i,.658),rim(i+1,.658),.018,'#846746',4);
      }
    }
    if(q&&o.rust)for(let i=0;i<15;i++){
      const y=.753+.288*Math.cos(2.377*i);
      plane(.371*Math.cos(i*1.665),y,.382+y*.108,.161,.048,i%2?'#865641':'#a7734b');
    }
    box(0,.976,0,.93,.042,.92,'#414232');
    for(let i=0;i<(o.paper?7:o.rust?1:3);i++){
      const v=dokFace(B,F,.224*Math.cos(i*2.39),.265*Math.sin(i*2.39),i*1.798);
      v.box(0,1.007,0,.264,.063+.084*(i%3),.253,i%2?'#ceb382':'#ebe6dc');
    }
    if(o.paper){
      B.quad(p(-.273,1.074,.167),p(.234,1.087,.31),p(.103,1.431,.224),p(-.321,1.529,.103),'#c4a26a');
      if(q)for(let i=0;i<14;i++){
        const x=Math.sin(i*2.24)*.794,z=.634+Math.cos(i*.79)*.234;
        const [X,,Z]=p(x,0,z),y=world.surface(X,Z)-p(0,0)[1];
        box(x,y+.008,z,.086+i%3*.052,.024+(i%3)*.039,.089,i%2?'#dcdace':'#dbccac');
      }
    }
    return;
  }
  if(k==='PlankShed'){
    const W=4.541,D=2.825,H=1.832;
    const face=dokFace(B,F,0,D*.5);
    const side=dokFace(B,F,-W/2,0,-Math.PI/2);
    const odd='#514538',old='#827e70';
    box(0,-.655,0,W,H+.652,D,'#4c4236');
    dokRoof(B,side,D,W,H,.604,q,{wall:old,roof:'#58584c',apron:.189,port:.221});
    for(const [g,width]of [[face,W],[side,D],[dokFace(B,F,W/2,0,Math.PI/2),D],
      [dokFace(B,F,0,-D/2,Math.PI),W]]){
      const n=q?Math.round(width/.151):5;
      for(let i=0;i<n;i++){
        const x=width*((i+.5)/n-.5);
        const tone=['#807e72','#968f81','#8f897c','#958d7f','#928c82'][i%5];
        g.box(x,-.189,.028,width/n-.007,(g===face&&x>.226?1.552:H)+.126,
          .043,g===side?i%2?'#544536':'#665644':tone);
        if(q&&g!==side)g.box(x-width/(2*n),-.012,.048,.017,1.32,.031,'#655f55');
      }
      for(const s of [-1,1])g.box(s*(width*.5-.041),-.236,.032,.082,H+.221,.085,odd);
      g.box(0,H-.166,.058,width,.137,.064,odd);
      if(g!==face)g.box(0,.383,.054,width,.089,.073,'#6e6551');
    }
    face.box(-1.715,-.041,.083,.904,1.787,.074,'#3b342f');
    for(let i=0;i<7;i++)
      face.box(-2.087+i*.124,.043,.134,.112,1.547,.05,i%2?'#44392e':'#473e34');
    for(const y of [.548,1.473])face.box(-1.714,y,.167,.828,.077,.031,'#51463d');
    face.box(-1.414,.711,.189,.147,.089,.037,'#6f6954');
    face.box(.84,1.279,.049,1.231,.407,.031,'#2d2c28');
    for(let j=0;j<5;j++)face.box(.221+j*.302,1.29,.077,.038,.412,.048,'#635a4c');
    B.rod(face.p(-1.193,1.493,.114),face.p(.291,1.381,.114),.034,'#605440',4);
    if(q)for(let i=0;i<29;i++){
      const x=(i/28-.5)*(W+.369);
      for(const s of [-1,1])
        B.rod(p(x,H+.597),p(x,H-.079,s*1.593),.048,i%3?'#747568':'#6a6859',5);
    }
  }
}

// The fork behind the second pair of garages is asymmetric. On the left
// lies the door in the mound, then a short shed before the asphalt turn.
function detailDokEntrance(lane,helpers){
  const {put}=lane,{item,panel}=helpers;
  item('PlankShed',-11.821,118.639,1.596,{step:4.553,fenceWidth:2.815});
  item('Cellar',-18.974,124.626,-1.593,{second:true,step:2.641,fenceWidth:1.442});
  for(const [b,t,B,T]of [[-19.8,124.447,-42.108,122.717],
    [-44.636,122.34,-49.133,122.037],[-49.133,122.037,-50.072,115.861]]){
    lane.fence('spanBayFence',b,t,B,T,{style:'picket',height:1.208,
      meshSeat:true,fenceWidth:.091});
  }
  panel('aqua',-42.109,122.722,-44.636,122.349,1,1.227);
  const tree=(b,t,h,birch=false,lean=.13)=>{
    put('tree',b,t,t*2.39,{height:h,wild:true,bank:true,birch,lean,meshSeat:true,
      step:birch?.229:.333,fenceWidth:birch?.221:.35});
  };
  tree(-9.124,124.599,10.433,false,.328);
  tree(-9.636,127.891,12.681,false,-.184);
  tree(-7.384,142.136,10.984,true,.416);
  tree(-6.813,152.584,11.893,true,.319);
  tree(-6.947,158.433,10.433,true,-.817);
  tree(-30.118,124.165,7.743,true,-.711);
  tree(-37.751,122.499,6.543,true);
  tree(-48.201,125.733,8.243,true);
  for(const [b,t,h]of [[-14.296,105.49,.511],[-9.531,113.811,.382],
    [-6.951,124.933,1.238],[-24.673,123.227,1.648],[-21.286,124.622,.772],
    [-47.689,124.641,1.765],[-12.483,159.279,3.669],[-15.844,160.219,2.973]])
    item('Spray',b,t,t*3.108,{height:h});
  // The concrete screen is open towards the road, with two tapering steel
  // bins behind the lip of the shoulder. Each L has its own solid outline.
  const layout=[[4.61,166.334,6.953,166.275,'ink'],[6.953,166.275,6.984,168.61,'ink'],
    [6.984,168.61,7.014,170.943,'mixed'],[7.014,170.943,4.613,170.979,'ash']];
  for(const [x,z,X,Z,shade] of layout)item('Screen',(x+X)/2,(z+Z)/2,Math.atan2(z-Z,X-x),
    {height:1.384,step:Math.hypot(x-X,z-Z),fenceWidth:.176,shade});
  for(const [z,s]of [[167.525,true],[168.605,false]])
    item('Bin',5.49,z,-Math.PI*.5-.062,{step:.943,fenceWidth:.912,paper:s});
}

function drawDokBendHouse(B,world,h,q){
  const id=h.id;
  const [i,j,D]=({
    '-934':[0,7,11.632],'-935':[1,0,6.314],'-936':[2,1,8.084],'-937':[0,3,8.856],
    '-938':[2,1,13.418],'-939':[0,3,10.802],'-940':[3,2,11.564],'-941':[2,1,10.982],
    '-942':[5,4,8.573],'-943':[2,1,6.223]
  })[id];
  const {F,width:W}=dokBuildingFrame(B,world,h,i,j);
  const W2=W/2,face=(x,z,a=0)=>dokFace(B,F,x,z,a);
  if(id===-934){
    // Windows have both white and blue cornices under the same eave.
    // The white diamonds are courses of contrasting bricks, not decals.
    const H=3.745,wall='#9a523a',white='#e5d6b7',blue='#3979a3';
    const {left,right,back}=dokWalls(B,F,W,D,H,q,wall,'#745340',.624);
    dokRoof(B,right,D,W,H,2.582,q,{roof:'#747066',wall,side:true});
    const annex=face(-3.026,-D+.027);
    dokWalls(B,annex,4.145,6.856,3.187,q,wall);
    dokRoof(B,annex,4.145,6.856,3.187,1.305,q,{roof:'#817b66',wall});
    for(const x of [-9.843,-6.212,-2.61,1.095,4.886,8.715]){
      const color=x<0?blue:'#deded4';
      const pane=face(x,0);
      dokSash(pane,0,q,1.298,1.593,1.252,true);
      pane.box(0,2.824,.092,1.672,.223,.126,color);
      pane.box(0,3.041,.148,1.906,.062,.201,color);
      pane.box(0,1.156,.128,1.573,.113,.179,color);
      if(q){
        for(const s of [-1,1]){
          pane.box(.699*s,1.208,.103,.121,1.647,.11,color);
          pane.box(.732*s,1.183,.147,.178,.204,.082,color);
          pane.box(.298*s,1.286,.106,.031,1.482,.032,'#e9e9d8');
        }
        pane.box(0,2.413,.094,1.232,.057,.044,'#e9e9d8');
        pane.box(0,2.924,.156,1.53,.036,.049,x<0?'#62a6d4':'#c3c4b8');
      }
    }
    for(const x of [-8.052,-4.38])for(let i=-5;i<=5;i++){
      const d=(5-Math.abs(i))*.133;
      F.plane(x-d,2.073+i*.097,.016,.263,.095,white);
      if(d)F.plane(x+d,2.073+i*.097,.016,.263,.095,white);
    }
    for(let i=0;i<20;i++)for(const y of [1.048,3.089])
      F.plane(-11.17+.553*i,y,.016,.241,.102,white);
    F.box(-5.695,.012,.013,11.361,.559,.062,'#e6e3d8');
    for(const x of [-2.841,.227,3.066])dokSash(left,x,q,1.284,1.659,1.159);
    if(q){
      dokSash(right,-1.328,q);
      for(const x of [-9.394,-7.051,1.782,5.23,9.034])dokSash(back,x,q);
      const door=face(-.603,.028);
      door.box(0,.122,0,1.352,2.762,.077,'#503b30');
      door.box(0,.162,.062,1.203,2.612,.079,'#443634');
      door.box(.443,1.247,.138,.059,.207,.046,'#ab9d7a');
      door.box(0,2.934,.157,1.536,.113,.634,'#634337');
      for(const i of [1,2,3])door.box(0,.109*(3-i),.258*i,1.758,.115,.267,'#827968');
    }
    // Two old TV aerials and the smoke stack seen through the branches.
    F.box(1.02,H+1.896,-D/2,.557,1.502,.538,'#6d4730');
    F.box(1.02,H+3.374,-D/2,.664,.101,.609,'#503a2e');
    for(const [x,z,y]of [[-1.583,-3.874,7.748],[8.729,-2.083,7.329]]){
      const p=F.p;
      B.rod(p(x,H+.08,z),p(x,y,z),.034,'#333633',5);
      if(q&&x<0)for(let j=0;j<2;j++)for(const s of [-1,1]){
        const a=y-j*.643;
        B.rod(p(x,a,z),p(x+s*.291,a-.331,z),.016,'#363532',4);
        B.rod(p(x,a-.655,z),p(x+s*.291,a-.331,z),.016,'#363532',4);
      }
    }
    return;
  }
  if(id===-935||id===-936){
    const white=id===-935;
    const H=white?2.978:2.626;
    const {right}=dokWalls(B,F,W,D,H,q,white?'#ccc6b6':'#bdb196','#8c8070',.124);
    dokRoof(B,F,W,D,H,.142,q,{flat:true,roof:'#635b4d'});
    if(white){
      for(const [x,c]of [[-5.032,'#607269'],[-.14,'#773c2d'],[4.921,'#676e66']])
        dokMetalDoors(face(x,0),3.037,2.416,c,q);
    }else{
      dokSash(F,-1.577,q,1.046,1.115,1.214,true);
      F.box(1.183,.046,.054,1.269,2.368,.093,'#823323');
      right.box(1.243,2.268,.161,3.656,.189,.56,'#665742');
    }
    return;
  }
  const muted=id===-937||id===-939||id===-942;
  const clay=id===-940||id===-943;
  const H=muted?3.575:3.474,R=clay?1.79:2.213;
  const wall=muted?'#ba8155':clay?'#a16b4b':'#a96242';
  const {left,right,back}=dokWalls(B,F,W,D,H,q,wall,'#80533d',.487);
  const roof=muted?'#736c5c':clay?'#817661':'#807c74';
  if(id===-940||id===-941||id===-942)
    dokRoof(B,F,W,D,H,R,q,{wall,roof,side:true,light:id===-940});
  else dokRoof(B,right,D,W,H,R,q,{wall,roof,hip:id===-943?1.611:0,side:true});
  if(id===-942){
    const rear=face(-1.583,-D);
    dokWalls(B,rear,W-3.318,3.739,H,q,wall);
    dokRoof(B,rear,W-3.318,3.739,H,1.343,q,{roof,wall});
  }
  if(id===-943){
    const ext=face(3.49,-D+.163);
    dokWalls(B,ext,8.571,5.704,H,q,'#ac6446');
    dokRoof(B,ext,8.571,5.704,H,1.6,q,{wall,roof});
  }
  for(const x of [-.29*W,0,.29*W])dokSash(F,x,q,1.192,1.511,1.137,clay);
  const color=id===-941?'#526f79':'#e0dbcc';
  for(const x of [-.29*W,0,.29*W])F.box(x,2.715,.041,1.585,.113,.116,color);
  if(q){
    for(const g of [left,right])for(const x of [-.243*D,.225*D])
      dokSash(g,x,q,1.131,1.344,1.184,true);
    for(const x of [-W2+.954,W2-1.226])dokSash(back,x,q);
  }
  if(id%2===0)F.box(.618,H+.725,-D*.472,.379,1.92,.454,'#835a47');
}

function detailDokBend(lane,helpers){
  const {put,fence}=lane,{item,panel}=helpers;
  const drawTree=(b,t,h,style)=>put('tree',b,t,1.187*t,
    {height:h,wild:true,bank:true,meshSeat:true,step:.255,fenceWidth:.231,...style});
  const bush=(b,t,h)=>item('Spray',b,t,t*2.087,{height:h});
  const shed=(type,b,t,angle,W,D,H)=>item('Outbuilding',b,t,angle,{type,step:W,fenceWidth:D,height:H});
  const pick=(b,t,B,T,h=1.311)=>fence('spanBayFence',b,t,B,T,
    {style:'picket',height:h,meshSeat:true,fenceWidth:.087});
  // Red-brick garage, its low brick lean-to and two adjoining back yards.
  const half=Math.PI*.5;
  shed('blue',-10.096,183.475,Math.PI+.032,4.871,8.678,2.973);
  shed('lean',-10.182,189.862,Math.PI+.032,4.224,3.913,1.891);
  shed('boards',-11.624,196.395,half+.051,5.118,4.314,1.925);
  shed('coop',-8.663,217.511,half+.117,1.904,1.745,1.728);
  panel('chestnut',-6.675,167.679,-7.142,175.719,4,1.272);
  panel('chestnut',-6.676,167.679,-19.072,166.934,5,1.538);
  panel('screen',-7.142,175.719,-7.261,178.697,1,1.571);
  panel('mesh',-7.261,178.697,-7.482,190.926,5,1.419);
  panel('silver',-7.491,190.929,-7.56,196.614,3,1.723);
  panel('silver',-7.635,197.797,-8.107,202.816,2,1.938);
  panel('silver',-8.107,202.816,-18.136,201.91,5,1.939);
  panel('ruby',-8.107,202.816,-8.213,203.782,1,1.911);
  pick(-8.234,203.784,-9.862,219.129,1.313);
  pick(-9.862,219.129,-20.215,218.163);
  drawTree(-6.139,168.712,9.729,{lean:1.074});
  drawTree(-11.894,172.41,7.138,{lean:-1.397});
  item('Lopped',-6.19,181.619,.019,{step:.277,fenceWidth:.257});
  item('Lopped',-8.522,197.428,.376,{step:.219,fenceWidth:.219});
  for(const [b,t,k]of [[-11.732,191.342,5.365],[-10.319,208.517,6.592],[-13.23,212.172,6.214],
    [-14.443,216.751,5.417],[-18.617,213.517,5.746],[-25.469,211.445,6.385]])drawTree(b,t,k);
  for(const [b,t,k]of [[-8.866,162.878,3.868],[-12.616,162.166,2.553],[-7.115,187.734,1.183],
    [-8.947,193.203,3.644],[-14.861,194.665,4.123],[-8.212,205.119,3.192],
    [-8.986,207.118,3.077],[-9.735,208.982,3.654],[-10.911,215.18,2.361]])bush(b,t,k);
  // Corrugated burgundy enclosure. Its upper gate faces the road, and the
  // open dirt route lies outside the end wall, lined with reused tyres.
  const rub=(t,b=-6.321)=>dokAxis(t,b)[0];
  const screen=(type,t,T,n,h=1.986)=>panel(type,rub(t),t,rub(T),T,n,h);
  screen('wine',219.486,228.237,4);
  screen('ruby',228.244,231.409,2,2.011);
  screen('wine',231.418,245.657,6);
  panel('wine',rub(219.486),219.486,-35.356,216.152,11,1.974);
  panel('wine',rub(245.657),245.657,-41.347,241.309,13,1.988);
  panel('cream',-41.347,241.309,-39.404,216.178,11,2.088);
  panel('cream',-39.404,216.178,-35.356,216.152,2,2.071);
  shed('cherry',-19.782,242.118,half-.132,4.651,14.351,2.524);
  shed('cherry',-35.062,237.412,half-.131,3.294,5.163,2.09);
  item('Tank',-16.912,239.197,half+.137,{step:.916,fenceWidth:.941});
  item('GardenPipe',-13.874,228.051,half+.113,{skipBlock:true});
  for(const t of [221.386,224.702,228.077,232.672,236.286,239.886,241.181])
    item('Flowers',rub(t,-5.843),t,.224,{height:.372});
  for(let i=0;i<8;i++){
    const b=-12.836-i*3.595,t=245.657+.137*(b+11.658)+.382;
    item('WheelPot',b,t,1.424,{white:i===0});
    if(i>2)bush(b,t,.964);
  }
  shed('concrete',-16.746,253.997,half+.123,5.514,8.826,2.877);
  panel('clay',-12.491,257.022,-12.864,260.673,2,1.887);
  panel('silver',-12.864,260.673,-14.02,270.186,5,1.808);
  for(const [b,t,h]of [[-11.811,257.163,3.926],[-14.913,257.998,4.94],
    [-19.817,260.023,4.154],[-34.34,242.912,1.682],[-39.096,240.926,2.13]])bush(b,t,h);
  drawTree(-17.311,261.311,9.879);
  drawTree(-14.752,267.944,7.71);
  for(let i=0;i<3;i++)item('WoodStack',-18.818-i*.386,271.542-i*.724,half+.182,
    {step:.648,fenceWidth:1.667});
  // Second concrete screen has a different finish. Leave the corner open
  // by the two green bins and model the cut heap of foliage separately.
  const local=(u,t)=>dokAxis(t,u);
  const ends=[[4.612,260.954,7.097,260.954,'ash'],[7.097,260.954,7.097,263.19,'ink'],
    [7.097,263.19,7.097,265.497,'ink'],[7.097,265.497,4.672,265.497,'mixed']];
  for(const [u,t,v,T,shade]of ends){
    const [x,z]=local(u,t),[X,Z]=local(v,T);
    item('Screen',(x+X)/2,(z+Z)/2,Math.atan2(z-Z,X-x),
      {height:1.39,step:Math.hypot(X-x,Z-z),fenceWidth:.174,shade});
  }
  for(const z of [262.072,263.182])
    item('Bin',...local(5.506,z),-half+.148,{step:.933,fenceWidth:.916,rust:true,paper:false});
  bush(...local(4.692,260.372),.821);
  bush(...local(5.212,260.213),.585);
  for(const [b,t,h]of [[-45.5,145.694,6.911],[-48.811,136.327,7.968],[-49.121,143.152,8.936],
    [-47.332,139.871,11.113],[-35.912,143.921,12.113],[-45.794,149.657,7.013],
    [-36.391,168.839,10.718],[-42.711,166.967,8.407],[-47.912,181.397,8.916],
    [-50.169,195.83,6.77],[-36.114,206.615,8.314],[-44.638,213.818,6.572],
    [-46.281,232.621,6.381],[-45.631,251.357,6.888],[-43.433,267.54,10.177]])
    drawTree(b,t,h,{birch:t<148&&b< -43,lean:Math.sin(t*7.7)});
  panel('silver',-28.673,143.982,-29.616,153.412,4,1.732);
  panel('silver',-29.996,156.861,-31.426,172.01,6,1.732);
  panel('plain',-21.186,166.923,-51.779,164.226,12,1.651);
  shed('boards',-32.136,149.827,Math.PI+.136,4.129,6.832,1.973);
  // Different garden frontages on the lower lane seen through both gaps.
  for(const [i,t] of [144.17,164.149,183.916,203.112,222.679,242.82].entries()){
    const x=-59.172-(t-143)*.0526+(i===5?1.179:0);
    const edge=n=>[x-.0526*n,t+n];
    pick(...edge(0),...edge(8.712),1.221);
    panel(i%2?'aqua':'clay',...edge(8.713),...edge(12.132),2,1.759);
    pick(...edge(12.133),...edge(18.813),1.21);
    panel('plain',...edge(0),x-(i===2?7.34:i===3?4.472:15.842),t-.887,i===2||i===3?3:7,1.547);
    bush(x+.162,t+1.131,2.292);
    bush(x+.167,t+16.312,1.626);
    if(i!==5)drawTree(x-.916,t+5.33,6.57+i*.492);
  }
}

function dokShed(B,F,o,q){
  const W=o.step,D=o.fenceWidth,H=o.height,type=o.type;
  const front=dokFace(B,F,0,D*.5);
  const blue=type==='blue',white=type==='concrete',red=type==='cherry';
  const low=type==='coop'||type==='boards',flat=red||white;
  const shade=blue?'#a56b47':red?'#733d38':white?'#c5c2b9':low?'#817663':'#8c5534';
  const {right,left}=dokWalls(B,front,W,D,H,q,shade,white?'#928777':'#604432',.216);
  const roof=red?'#a95d59':white?'#736951':blue?'#615a48':'#706a5a';
  dokRoof(B,front,W,D,H,blue?1.891:low?.437:.697,q,{wall:shade,roof,flat,side:false});
  if(blue){
    const c='#304d73',door='#95513f';
    dokMetalDoors(front,3.825,2.553,c,q);
    for(const s of [-1,1])for(const y of [.178,1.396]){
      const x=s*.937,h=.912;
      front.box(x,y+.109,.131,1.603,h-.16,.053,door);
      front.box(x,y,.131,1.38,h,.041,door);
      if(q&&y<1)for(let k=-4;k<=4;k++)
        front.box(x+k*.167,y+.079,.16,.021,.447,.016,'#653c36');
    }
    for(const d of [-1,1])
      B.rod(front.p(d*(W/2+.24),H-.141,.348),front.p(0,H+1.93,.348),.083,c,4);
    front.box(0,H+.493,.027,.689,.609,.056,c);
    front.box(0,H+.557,.067,.482,.478,.043,'#ad9e8d');
    front.box(0,H+.617,.096,.386,.385,.032,'#2d2b29');
    if(q)for(let i=0;i<5;i++){
      const z=1.733+.41*i;
      B.rod(front.p(-.677,H+1.387,-z),front.p(-2.486,H-.054,-z),.073,'#6d704e',4);
    }
  }else if(white){
    dokMetalDoors(front,2.996,2.332,'#8a4c39',q);
    front.box(0,H-.066,.028,W+.278,.373,.497,'#aba596');
    front.box(0,H+.321,.071,W+.281,.058,.69,'#6f695b');
    for(const face of [right,left])face.box(0,H-.094,.047,D+.618,.414,.277,'#9b9481');
    const door=dokFace(B,right,1.816,.034);
    door.box(0,-.183,0,1.431,2.792,.074,'#63513f');
    door.box(0,.028,.052,1.302,2.407,.081,'#65705e');
    if(q)for(let i=0;i<48;i++){
      const s=i%2?1:-1,x=s*(1.576+.975*Math.abs(Math.sin(2.342*i)));
      const d=.12+.59*Math.pow(Math.sin(i*1.429),2);
      front.plane(x,H-d-.041,.014,.143,d,i%3?'#928776':'#999582');
      front.plane(x,H+.144,.282,.097,.124,'#958c7c');
      if(i<34){
        const y=H+.367-i*.086;
        front.box(-W*.49+.118*Math.cos(i),y,.101,.231,.16,.139,i%2?'#555c33':'#686f40');
        front.box(-W*.421+.224*Math.cos(i),y+.219,.182,.199,.127,.072,'#465731');
      }
    }
    for(let i=0;i<4;i++)front.box((i<2?-1:1)*1.747,i%2?.257:2.156,.045,.122,.152,.073,'#645844');
  }else if(red){
    front.box(0,H-.139,0,W+.096,.263,.229,'#87332f');
    front.box(0,H+.171,-D*.5,W+.368,.074,D+.217,'#c5988d');
    if(q)for(let i=0;i<18;i++)
      front.box(-W*.5+i*W/17,H+.229,-D*.5,.035,.041,D+.229,'#a06c68');
  }else if(low){
    front.box(0,-.233,.023,W,H+.193,.088,'#978f7e','fluted');
    front.box(-.074,-.068,.094,Math.min(W-.19,1.127),H-.137,.077,'#6e6e5f','fluted');
    front.box(.314,.788,.163,.163,.054,.047,'#453a2b');
    if(type==='coop'){
      F.post(.284,H+.201,0,.159,.759,'#40433c',.162,8);
      for(const y of [.369,.583,.816])F.post(.284,H+y,0,.177,.051,'#252828',.171,8);
    }
  }
}

function drawDokGarden(B,F,o,q,world,k){
  const {p,box,post}=F;
  if(k==='Outbuilding')return dokShed(B,F,o,q);
  if(k==='Lopped'){
    const c='#514532';
    post(0,-.236,0,.19,4.633,c,.119,7);
    for(let i=0;i<5;i++){
      const a=i*2.39,y=2.288+.426*i,x=1.216*Math.cos(a),z=1.472*Math.sin(a);
      const start=p(x,y+.734,z);
      B.rod(p(0,y),start,.097,c,5,.051);
      for(let j=0;j<(q?4:1);j++){
        const d=a+j*.593;
        const u=x+.391*Math.cos(d),v=z+.749*Math.sin(d);
        const mid=p(u,y+1.397-.106*j,v);
        B.rod(start,mid,.035,c,4,.013);
        if(q)for(const h of [1,-1])
          B.rod(mid,p(u+.451*Math.cos(d+h*.484),y+1.87-.146*j,v+.56*Math.sin(d+h*.484)),.014,c,3,.004);
      }
    }
  }else if(k==='Tank'){
    post(0,.057,0,.383,3.218,'#29527b',.391,10);
    for(const y of [.228,1.424,2.309,3.182])post(0,y,0,.418,.039,'#344861',.41,12);
    for(const s of [-1,1])
      B.rod(p(s*.461,2.97),p(s*.482,3.24,.558),.044,'#4e6736',4);
    if(q)for(let j=0;j<21;j++){
      const a=j*2.378,xx=Math.cos(a)*.624,zz=Math.sin(a)*.519;
      box(xx,2.762+.582*Math.sin(j),zz,.216,.247,.17,j%2?'#788744':'#577338');
    }
  }else if(k==='GardenPipe'){
    const steel='#5d443c';
    for(const s of [-1,1]){
      const x=s*2.992;
      post(x,-.61,0,.045,4.279,steel);
      B.rod(p(x,1.984),p(x-s*.427,2.492),.028,steel);
    }
    box(0,2.446,0,6.08,.089,.092,steel);
  }else if(k==='WoodStack'){
    for(let j=0;j<5;j++)for(let i=-1;i<=1;i++){
      const x=i*.213,z=(j%3)*.071;
      B.rod(p(x,.087+j*.161,-.893+z),p(x,.084+j*.161,.781+z),.093,
        i%2?'#986843':'#765038',6);
    }
  }else if(k==='WheelPot'||k==='Flowers'){
    const base=k==='WheelPot'?.222:0;
    if(base){
      post(0,-.081,0,.332,.286,o.white?'#d4d0c0':'#30322c',.343,10);
      post(0,.196,0,.256,.016,'#54402f',.256,10);
    }
    if(!q||base&&!o.white&&Math.sin(o.x)<.16)return;
    for(let i=0;i<9;i++){
      const a=i*2.401,x=.172*Math.cos(a),z=.194*Math.sin(a);
      const high=base+.214+.182*Math.sin(i*.579);
      B.rod(p(0,base-.054),p(x,high,z),.015,'#607040',3,.008);
      box(x*.91,high-.061,z*.91,.091,.044,.058,'#647840');
      box(x,high,z,.077,.056,.073,i%2?'#eca431':'#b76422');
    }
  }
}

// Ruts continue from one carriageway to the other. The parked car pads,
// tyre beds and muddy shoulder sit outside the swept width of the turn.
function paintDokBend(g,q,brush,rand,scatter,tracks){
  const {stroke,fill,line}=brush;
  g.save();
  g.lineCap='round';
  line(dokAxis,177.036,216.794,-3.094,1.187,'#41372960');
  for(const [x,z,r,d]of [[-2.37,201.191,.311,.212],[-2.607,201.933,.381,.14],
    [-2.734,202.799,.224,.16],[-1.91,204.551,.427,.186],[-2.04,205.621,.219,.164]]){
    g.beginPath();g.ellipse(x,z,r,d,.24,0,6.284);
    g.strokeStyle='#574b37';g.lineWidth=.138;g.setLineDash([]);g.stroke();
    g.fillStyle='#35312c';g.fill();
  }
  for(const a of [[-2.755,195.267,.677,.386,-.075],[-3.282,196.897,1.123,.527,-.015],
    [-3.517,198.914,.948,.32,.067]])wetPineRut(g,...a);
  line(dokAxis,192.093,202.813,-2.324,.114,'#57443392',[.127,.075,.341,.158]);
  for(const [x,z,X,Z]of [[-6.675,167.679,-7.482,190.926],[-7.491,190.929,-8.107,202.816],
    [-9.785,219.486,-12.009,245.657],[-11.928,245.536,-41.24,241.417],
    [-7.143,179.281,-7.48,187.916],[-11.809,251.186,-12.431,256.641],
    [-25.37,249.109,-39.609,249.31],[-17.801,182.512,-18.484,205.452]]){
    stroke([[x,z],[X,Z]],2.04,'#34291926');
    stroke([[x,z],[X,Z]],.59,'#281e1049');
  }
  stroke([[-6.292,168.621],[-7.147,179.461],[-6.151,182.414],[-7.567,190.786]],1.512,'#69442366');
  line(dokAxis,219.481,245.471,-5.171,2.073,'#72563789');
  line(dokAxis,220.394,245.189,-5.783,.579,'#47311db8');
  for(let i=0;i<502;i++){
    const [x,z]=dokAxis(219.677+rand()*25.379,-5.88+rand()*1.97);
    g.fillStyle=['#25170860','#97774474','#9c804979','#e0bf8070'][i%4];
    g.fillRect(x,z,.053+rand()*.119,.071+rand()*.15);
  }
  const route=[[-9.142,248.489],[-13.441,247.813],[-20.624,246.848],[-26.65,246.062],
    [-33.617,245.051],[-40.478,244.162],[-50.051,242.884],[-57.361,241.855]];
  fill([[-9.181,244.227],[-11.261,245.498],[-14.141,246.051],[-17.888,245.638],
    [-18.04,249.171],[-13.145,250.181],[-10.797,251.881],[-9.877,253.964]],'#806f59');
  g.lineCap='butt';
  tracks(route,.728);
  g.lineCap='round';
  const garage=[[-9.788,251.216],[-12.442,250.729],[-12.973,256.757],[-10.418,257.224]];
  fill(garage,'#a29179');
  if(q){
    scatter(334,-12.493,251.441,2.358,5.251,['#63523780','#c6bd9c98','#68533477']);
    for(let i=1;i<route.length;i++){
      const [x,z]=route[i-1],[X,Z]=route[i];
      for(let j=0;j<327;j++){
        const a=rand(),delta=rand()*3.526-1.773;
        g.fillStyle=['#43312099','#beac86a8','#63412180','#c8bc9678'][j%4];
        g.fillRect(x+a*(X-x)+rand()*.235,z+a*(Z-z)+delta,.036+rand()*.202,.043+rand()*.101);
      }
    }
    for(let j=0;j<433;j++){
      const x=-6.799+rand()*2.413,z=166.436+rand()*22.192;
      g.beginPath();g.ellipse(x,z,.081,.035,j*2.39,0,6.284);
      g.fillStyle=['#8c5c2686','#7f532a91','#d4a75695','#5238207b'][j%4];g.fill();
    }
  }
  // Opposite the white garage is another stopping place on the pine side.
  for(const d of [4.215,5.684])
    line(dokAxis,254.669,268.717,d,.452,'#5f43258a',[2.33,.16,3.719,.291]);
  line(dokAxis,258.43,266.668,5.327,2.439,'#80664d99');
  line(dokAxis,261.268,265.476,5.751,1.341,'#3826165d');
  if(q)scatter(269,-3.412,259.044,2.866,7.143,['#e7d39f91','#35251368','#785f40a1']);
  g.restore();
}
