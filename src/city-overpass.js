'use strict';

// In this frame u points to the pine forest and v runs into town along
// Lenina. The axes of the deck and the railway are NOT perpendicular.
const overpassOrigin=[-2226.16383832,3780.51901255,1.8359270305];
const overpassGrid={x:-2256,X:-2024,z:3720,Z:3904,pitch:1};
const overpassRows=[10.883,29.613,41.73,64.71,76.202,93.61];
const overpassBed=[[-66,27.707],[-36,27.79],[-22,27.79],[-5,27.654],
  [17,27.394],[40,26.99],[64,26.509],[87,26.033],[100,25.79],
  [115,25.524],[135,25.241],[166,25.064]];
const overpassRoad=[[-60,26.678],[-26,27.011],[0,26.805],[19,26.674],
  [52,26.16],[89,25.625],[129,25.187],[161,24.935],[190,24.912]];

function overpassLocal(x,z){
  const [u,v,a]=overpassOrigin,c=Math.cos(a),s=Math.sin(a);
  return [(x-u)*c-(z-v)*s,(x-u)*s+(z-v)*c];
}

function overpassGrade(x,z,h,cell,nearest,interpolate,bridge){
  const smooth=t=>t<=0?0:t>=1?1:t*t*(3-2*t);
  const [u,v]=overpassLocal(x,z);
  if(u> -125&&u<30&&v> -74&&v<185){
    const corridor=smooth((u+125)/44)*smooth((v+74)/40)*smooth((185-v)/31);
    // Flat shoulder where the signals stand. The long skew crossing
    // has a common tangent for the ballast and the asphalt.
    const toe=interpolate(overpassBed,v),cross=smooth((43-Math.abs(v-112))/21);
    if(u< -35){
      const road=26.228-.00077*(u+56)-.001408*v-.000024*v*v;
      const base=road+(toe-road)*cross;
      h+=(base-h)*corridor*smooth((-u-35)/8.6);
    }
    if(u< -11){
      const track=nearest(x,z,cell.roads,s=>s.level===6);
      if(track&&track.dist<8.36){
        const d=track.dist,slope=smooth((d-1.55)/4.92);
        const w=smooth((8.36-d)/4.14)*smooth((v+51.46)/27.32)*smooth((181-v)/35.41);
        const cut=toe-(.13*slope+.29*smooth((d-2.25)/2.92))*(1-cross);
        h+=(cut-h)*w;
      }
    }
    if(u> -17&&u<27){
      const lane=nearest(x,z,cell.roads,s=>s.id===44948984);
      if(lane){
        const d=lane.dist,s=interpolate(overpassRoad,v);
        const side=s-.0113*Math.min(3.65,d)-.076*smooth((d-3.63)/1.415);
        const gully=.346*smooth((d-5.7)/3.3)*smooth((v-9.78)/33.57);
        const k=smooth((16.82-d)/7.27)*smooth((v+46)/20)*smooth((185-v)/33);
        h+=(side-gully-h)*k;
      }
    }
    // A very narrow crossing path cuts through the roadside ditch.
    // Blend it up to the sleeper surface and back down to the verge.
    if(v>136&&v<159&&u< -2&&u> -46){
      const dist=Math.abs(v-153.493-.233*u);
      const f=smooth((4.83-dist)/3.17)*smooth((-u-2)/3.51)*smooth((u+46)/5);
      const foot=u> -20.7?24.988+.172*smooth(-u/20.7):25.16+.159*smooth((-u-20.7)/23.83);
      h+=(foot-h)*f;
    }
  }
  if(!bridge)return h;
  // The earth cones extend UNDER the first and last spans. Derive their
  // grade from the already fixed deck profile. Never sample the raised
  // terrain recursively to set the reference height of the deck.
  const X=x-bridge.x,Z=z-bridge.z;
  const t=X*bridge.dx+Z*bridge.dz;
  if(t>17&&t<bridge.d-19||t< -bridge.before-2||t>bridge.d+bridge.after+2)return h;
  const top=nearest(x,z,cell.roads,s=>s.deck!=null&&s!==bridge);
  if(!top||top.dist>22)return h;
  const r=top.s,upper=r.deck+top.t;
  const side=Math.abs((x-r.x)*r.dz-(z-r.z)*r.dx);
  const beyond=Math.max(0,upper===0?t:upper===bridge.d?bridge.d-t:0);
  const slope=Math.hypot(.65*Math.max(0,side-4.91),beyond*(t<17?.482:.434));
  return Math.max(h,bridge.profile(upper)-1.293-slope);
}

function overpassStructure(span,solid){
  const {x:X,z:Z,dx,dz}=span;
  const p=(b,t)=>[X+dz*b+dx*t,Z-dx*b+dz*t];
  span.piers=[];
  for(const [row,m] of overpassRows.entries()){
    const skew=row===4?.217:0;
    for(const offset of [-4.6,-2.3,0,2.3,4.6]){
      const t=m+skew*offset,[x,z]=p(offset,t),outline=[];
      for(let j=0;j<12;j++){
        const a=j*Math.PI/6;
        outline.push(x+.354*Math.cos(a),z+.354*Math.sin(a));
      }
      solid(outline,'pier');
      span.piers.push({x,z,t,offset,row});
    }
  }
  // One shared outline for the rounded concrete nose and its collision.
  const outline=[[-7.26,-.37],[-6.97,-.807],[-6.48,-.927],[7.74,-.927],
    [8.14,-.738],[8.46,-.32],[8.46,.361],[8.14,.704],[7.74,.94],
    [-6.48,.94],[-6.97,.797],[-7.26,.32]];
  span.island=outline.map(([b,y])=>[b,overpassRows[4]+.217*b+y]);
  solid(span.island.flatMap(([b,t])=>p(b,t)),'pier');
}

// Steel on the west edge and the concrete deck continue from both ramps.
// The caps cross the bearings, so they also follow the skew of row five.
function drawSpanUnderside(B,world,s,q,point,a){
  const {frame,quad,tri}=B,L=s.d,top=s.profile(0);
  const F=frame(s.x,top,s.z,a),{p,box}=F;
  const cement='#aca89c',shade='#777568',wet='#777265';
  box(0,-.496,L/2,10.692,.319,L,cement);
  const seats=[0,...overpassRows,L];
  for(let i=1;i<seats.length;i++){
    const t=seats[i-1],T=seats[i],D=T-t,V=(t+T)/2;
    for(let j=-3;j<=3;j++){
      const b=j*1.536;
      box(b,-1.318,V,.226,.875,D-.033,j===-3?cement:'#9d998e');
      box(b,-1.421,V,.585,.196,D-.03,j===3?'#a6a296':'#959184');
      if(!q)continue;
      box(b,-.625,V,.668,.184,D-.028,'#938f82');
      box(b,-1.432,V,.386,.011,D-.017,shade);
      if(q>1)for(const d of [-1,1]){
        const v=V+d*(D/2-.482);
        box(b,-1.534,v,.498,.116,.443,'#6f6a5e');
        box(b,-1.354,v,.335,.785,.357,'#888273');
      }
    }
    if(!q)continue;
    for(const d of [-1,1]){
      const x=d*5.351;
      box(d*5.162,-.322,V,.368,.121,D-.024,'#b7b09d');
      box(x,-.275,V,.045,.089,D-.031,'#5d757b');
      for(let j=0;j<7;j++){
        const w=.051+.108*(Math.cos(i+.892*j)**2),v=t+D*((j+1.94)/9.6);
        box(x+.009*d,-.232,v,.025,.073+.11*Math.cos(i*j)**2,w,j%3?wet:'#4d6971');
      }
    }
  }
  // The thin skirt on the ramp meets the dimensioned earth cone.
  for(const t of [0,L]){
    const b=t?1:-1;
    box(0,-1.935,t+b*.017,10.674,1.752,.656,'#9b9483');
    box(0,-1.974,t,10.706,.188,1.089,'#7f7869');
    for(const dir of [-1,1]){
      const side=point(5.35*dir,t),foot=point(8.843*dir,t);
      foot[1]=world.surface(foot[0],foot[2])-.18;
      tri(side,foot,point(5.35*dir,t,-2.61),'#767451',.94);
    }
  }
  for(const [i,t] of overpassRows.entries()){
    const slope=i===4?.217:0,cap=frame(...p(0,0,t),a-Math.atan(slope));
    const W=10.435*Math.hypot(1,slope);
    cap.box(0,-1.986,0,W,.468,1.206,cement);
    cap.box(0,-1.688,0,W+.102,.24,1.326,'#b4b1a6');
    cap.box(0,-2.054,0,W-.251,.082,1.031,'#939084');
    if(q)for(const sign of [-1,1]){
      const x=sign*(W/2+.011);
      cap.box(x,-1.944,.112,.027,.41,.178,wet);
      cap.box(x+.041*sign,-1.639,.09,.024,.191,.317,'#8e8371');
    }
  }
  const floor=p(0,0,overpassRows[4]),isle=world.surface(floor[0],floor[2])-top+.487;
  for(let i=0;i<s.island.length;i++){
    const [b,t]=s.island[i],[c,v]=s.island[(i+1)%s.island.length];
    const l=p(b,isle,t),r=p(c,isle,v);
    tri(p(0,isle,overpassRows[4]),l,r,'#ada38b',.86);
    quad(l,r,p(c,isle-.782,v),p(b,isle-.782,t),'#a79f8a','',.855+.081*(i%2));
    quad(l,r,p(c,isle-.056,v),p(b,isle-.056,t),'#bfb5a1');
    if(q){
      const n=Math.max(1,Math.round(Math.abs(c-b)/1.652));
      for(let j=0;j<n;j++){
        const k=j/n,x=b+k*(c-b),z=t+k*(v-t);
        box(x,isle-.514,z,.023,.529,.042,'#756e5e');
      }
    }
  }
  for(const {x,z,t,offset:b,row} of s.piers){
    const base=world.surface(x,z)-top-.222,striped=row===4;
    const start=striped?isle-.025:base;
    const tone=striped?'#b8b2a7':row%3===0?'#aaa89f':'#b0aea8';
    const tube=(y,h,r,c)=>F.post(b,y,t,r,h,c,r,q>1?18:12);
    tube(start,-1.94-start,.351,tone);
    if(striped){
      tube(isle,.216,.355,'#c7c2b5');
      tube(isle+.204,.432,.358,'#3e4144');
      tube(isle+.631,.624,.356,'#e1ddce');
    }
    if(!q)continue;
    tube(-2.167,.149,.374,'#89877b');
    tube(-2.051,.095,.412,'#989388');
    if(striped&&b===-4.6){
      box(b-.357,isle+.801,t,.024,.287,.349,'#cda89a');
      for(let j=0;j<4;j++)box(b-.375,isle+.83+j*.063,t,.019,.032,j===3?.191:.277,'#9d4242');
    }
    // Individual drip lines and the casting seam on the round shafts.
    if(q>1)for(let j=0;j<4;j++){
      const h=.233+.61*Math.sin(j+row*.63+b)**2,theta=1.537*j+t*.155;
      const trace=(v,y)=>p(b+.354*Math.sin(v),y,t+.354*Math.cos(v));
      quad(trace(theta,-2.121),trace(theta+.14,-2.121),
        trace(theta+.08,-2.11-h),trace(theta+.013,-2.1-.62*h),'#8f8c83','',.903);
    }
    if(!striped){
      tube(start+1.59,.013,.353,'#827e73');
      tube(start+.484,.085,.358,'#918f84');
    }
    if(row===1&&(b===-2.3||b===2.3)){
      const ink=frame(x,top+start+1.043,z,overpassOrigin[2]+Math.PI/2);
      for(const [u,y,v,w] of [[-.124,.178,.044,.23],[-.086,.034,.132,.179],
        [.077,.043,.028,.27],[.085,.06,.139,.41]]){
        B.rod(ink.p(u,y,.353),ink.p(v,w,.351),.014,'#3f403d',5);
      }
    }
  }
  drawSpanDirection(B,point,a,q);
}

function drawSpanDirection(B,point,a,q){
  // Both signs facing the incoming driver hang over the broad half.
  // The transverse coordinate increases from the forest towards the hill.
  for(const [t,name,dir,W] of [[79.393,'↑ ШЕБЕКИНО',-1,3.246],[83.298,'БЕЛГОРОД ↗',-1,3.266],
      [86.133,'↖ ВОЛОКОНОВКА',1,3.765],[79.85,'↑ ст. НЕЖЕГОЛЬ',1,3.736]]){
    const f=B.frame(...point(dir*5.376,t,-2.409),a+dir*Math.PI/2);
    f.box(0,-.033,0,W+.083,.861,.058,'#393837');
    f.plane(0,-.019,.034,W+.041,.836,'#e4e0d2');
    f.plane(0,0,.042,W,.791,'white',name,1.048);
    for(const u of [-1,1]){
      const cross=u*(W/2-.146);
      f.post(cross,.19,-.078,.031,2.139,'#a97e3d',.026,7);
      if(q){
        f.box(cross,.061,-.053,.052,.615,.042,'#534e44');
        f.box(cross,2.096,-.151,.084,.085,.051,'#4c4539');
      }
    }
  }
  for(const dir of [-1,1]){
    const f=B.frame(...point(dir*5.258,dir<0?81.431:82.704,.281),a+dir*Math.PI/2);
    f.box(0,0,0,13.512,1.208,.073,'#7b7166');
    f.plane(0,.039,.043,13.39,1.137,'white',dir<0?'spanHelp':'spanTruth',.956);
    if(q)for(const d of [-1,1]){
      f.box(6.777*d,-.112,0,.092,1.491,.121,'#584134');
      B.rod(f.p(6.71*d,1.169),f.p(7.135*d,-.193),.026,'#60574e');
      f.box(6.177*d,1.199,0,1.282,.032,.105,'#4b453d');
    }
    if(q)for(const t of [28,53]){
      const rack=B.frame(...point(dir*5.234,t,.469),a+dir*Math.PI/2);
      for(const h of [0,.83])rack.box(0,h,0,8.312,.044,.052,'#433e37');
      for(const d of [-1,1])rack.box(4.14*d,-.026,0,.049,.96,.094,'#4e4b42');
    }
  }
}

function paintSpanBoards({g,rect,paint,reserve,text}){
  function heart(x,y,k,col){
    g.beginPath();
    g.moveTo(x,y+15*k);
    g.bezierCurveTo(x-31*k,y-2*k,x-9*k,y-22*k,x,y-9*k);
    g.bezierCurveTo(x+10*k,y-23*k,x+29*k,y-3*k,x,y+15*k);
    g.strokeStyle=col;g.lineWidth=1.5;g.stroke();
  }
  function board(key,a,b){
    paint(key,496,40,()=>{
      rect(0,0,496,40,'#e0dbca');
      text(a,248,11.44,17,'#994038',390);
      text(b,248,28.3,17,'#9d423b',388);
      for(const x of [25,471]){
        heart(x-6,21,.794,'#8bafb7');
        heart(x+7,20,.89,'#8eb49c');
        heart(x,17,.719,'#c39988');
      }
    },...reserve(496,40));
  }
  board('spanHelp','СОЛИДАРНОЕ ОБЩЕСТВО – ПОМОЧЬ ЧЕЛОВЕКУ И','НЕ ПОПРОСИТЬ НИЧЕГО ВЗАМЕН');
  board('spanTruth','ЖИВИ ПО ПРАВДЕ И ПО СОВЕСТИ –','ЭТО СДЕЛАЕТ ТЕБЯ СИЛЬНЫМ!');
}

// The last section of the metal guard curves away from the roadside.
// Collision is only at the beam, never across either end of the lane.
function detailOverpass(site){
  const lane=site(...overpassOrigin),{point,put}=lane;
  const post={step:.176,fenceWidth:.176,meshSeat:true};
  const guard=(path,painted)=>{
    for(let i=1;i<path.length;i++){
      const [x,z]=path[i-1],[X,Z]=path[i],a=Math.atan2(z-Z,X-x);
      put('spanGuard',(x+X)/2,(z+Z)/2,a,{
        step:Math.hypot(X-x,Z-z)+.015,fenceWidth:.192,meshSeat:true,
        side:-1,underpass:true,support:!painted||i%2===1,peg:false,
        level0:!painted&&i===1?.26:1,level1:!painted&&i===path.length-1?.17:1,
        steel:painted?i%2?'#d8d6c7':'#34383b':'#b2b1ab',leninaGuard:painted
      });
    }
  };
  guard([[-4.691,-4.858],[-4.393,-3.142],[-4.382,-2.116],[-4.38,-.351],[-4.356,.72],
    [-4.348,2.447],[-4.336,3.535],[-4.341,5.211],[-4.331,6.324],[-4.331,8.107],
    [-4.441,9.264],[-4.923,11.184]],true);
  const guardArm=[[-70.24,-17.397],[-67.099,-13.31],[-65.29,-9.445],[-64.487,-5.621],
    [-64.195,-1.365],[-63.382,11.335],[-63.362,16.372],[-63.84,20.428],[-65.327,25.19],
    [-67.171,29.442],[-69.001,33.126],[-69.981,34.924]];
  const edge=[guardArm[0]];
  for(let i=1;i<guardArm.length;i++){
    const [x,z]=guardArm[i-1],[X,Z]=guardArm[i];
    const n=Math.ceil(Math.hypot(x-X,z-Z)/2.64);
    for(let j=1;j<=n;j++)edge.push([x+(X-x)*j/n,z+(Z-z)*j/n]);
  }
  guard(edge,false);
  // A line on the far side of the overpass resumes beyond the wires
  // from the fuel station. It must not pass through the deck.
  const power=[[-9.123,29.816],[-8.838,70.521],[-8.619,112.393],[-8.39,155.884]];
  for(let i=0;i<power.length;i++){
    const [u,v]=power[i],next=power[i+1];
    put('spanElectric',u,v,.005,{...post,next:next&&point(...next),nextHeading:overpassOrigin[2]+.005});
    if(!i)put('spanStay',u-.146,v+2.688,0,{...post,top:point(u,v),power:true});
  }
  put('spanLamp',-40.953,-32.471,.243,post);
  put('spanLamp',-41.848,37.647,.11,post);
  put('spanLamp',-41.665,103.734,.049,post);
  put('spanStation',-42.936,52.364,Math.PI,{...post,step:2.654,fenceWidth:.072});
  put('spanYield',-72.622,-21.762,2.218,post);
  put('spanYield',-70.784,92.621,-1.792,post);
  put('spanMarker',-67.339,8.314,Math.PI,{...post,underpass:true});
  // The crossing has two warning lamps ABOVE a white and red cross
  // in 2013. There is no boom or painted stop line.
  put('spanSignal',-54.567,118.837,Math.PI-.014,post);
  put('spanSignal',-43.443,105.339,.042,post);
  for(const [u,v] of [[-43.488,69.49],[-43.274,73.07],[-43.206,76.94],[-43.218,79.735],
    [-43.919,126.662],[-44.071,131.038],[-44.131,135.345],
    [-53.271,132.513],[-53.724,135.215],[-53.578,139.167],[-53.577,143.211]]){
    put('railPeg',u,v,0,{...post,step:.153,fenceWidth:.153});
  }
  put('relayCase',-32.033,112.286,2.549,{...post,step:1.034,fenceWidth:.541});
  put('relayCase',-29.295,111.48,2.543,{...post,step:1.034,fenceWidth:.541});
  const feeder=[[-58.871,98.848],[-53.316,133.613],[-54.422,163.686]];
  for(let i=0;i<feeder.length;i++){
    const [u,v]=feeder[i],next=feeder[i+1];
    put('spanWire',u,v,0,{...post,next:next&&point(...next)});
  }
  const bank=[[-35.318,116.591],[-30.441,155.941]];
  put('pineTrailPole',...bank[0],.099,{...post,stay:true,next:point(...bank[1]),
    nextHeading:overpassOrigin[2]+.099});
  put('pineTrailPole',...bank[1],.099,post);
  detailSpanTrees(lane);
}

function overpassClearing(x,z){
  const [u,v]=overpassLocal(x,z);
  if(u> -44&&u<34&&v> -43&&v<162)return true;
  if(u< -46&&u> -102&&v> -57&&v<107)return true;
  return false;
}

function detailSpanTrees({put}){
  const pine=(u,v,h)=>put('tree',u,v,v*.235+u*.175,
    {height:h,wild:true,bor:true,pine:true,meshSeat:true});
  const low=(u,v,h)=>put('bush',u,v,v*.417,{height:h,wild:true,bor:true,meshSeat:true});
  const light=(u,v,h)=>put('tree',u,v,u+.16*v,
    {height:h,birch:true,wild:true,bor:true,meshSeat:true});
  // Pine boles reach the east shoulder. Leave a clear strip along
  // the bottom of the embankment and to the crossing by the footpath.
  for(let j=0;j<5;j++)for(let i=0;i<32;i++){
    const v=17.644+4.483*i+j*.501+1.238*Math.sin(i*53.49+j*93.859);
    const u=9.728+5.899*j+1.532*Math.cos(i*.995+6.641*j);
    if(v>161)continue;
    const h=12.216+6.12*Math.cos(j*2.519+i*.831)**2;
    if((i+j*3)%11===7)light(u,v,h*.63);else pine(u,v,h);
    if(i%4===0)low(u+.132,v+.538,1.76+1.034*Math.cos(i*.31));
  }
  for(const [u,v,h] of [[8.843,29.577,9.892],[7.676,32.848,8.338],[8.276,37.955,9.325],
    [7.651,43.621,10.494],[8.872,61.738,8.17],[9.752,74.615,10.53],
    [8.276,-29.64,8.127],[11.764,-25.74,9.496],[12.592,-22.357,11.244]])pine(u,v,h);
  for(const [u,v,h] of [[-13.75,88.36,8.5],[-13.16,85.63,9.7],[-15.98,89.87,10.22],
    [-31.583,67.115,11.105],[-33.807,63.008,10.318],[-31.293,62.12,12.827],
    [-77.41,-18.407,9.813],[-88.038,-13.625,10.164],[-78.7,66.43,8.312]])light(u,v,h);
  for(let i=0;i<30;i++){
    const v=96.47+2.01*i+1.53*Math.sin(i*21.546);
    const b=-66.31-2.271*Math.cos(i*.543)-.482*Math.max(0,v-132);
    if(i%5===1)put('poplar',b,v,0,{height:13.12+3.611*Math.cos(i),meshSeat:true,wild:true});
    else if(i%4===0)light(b,v,6.811+i%5);
    low(b+Math.sin(i*9.23)*3,v,3.31+1.56*Math.sin(i*.896));
  }
  for(let i=0;i<24;i++){
    const v=8.554+5.866*i;
    put('titWestShishWeeds',6.751,v,-1.571,{step:6.42,depth:2.436,
      height:.442+.217*Math.sin(i),skipBlock:true,meshSeat:true});
    if(i<14||i>17)put('titWestShishWeeds',-14.875,v,-1.571,
      {step:6.024,depth:4.02,height:.502+.203*Math.sin(i*1.193),skipBlock:true,meshSeat:true});
  }
  for(let i=0;i<19;i++){
    const v=-42+5.975*i;
    put('titWestShishWeeds',-39.799+.213*Math.sin(i),v,-1.571,
      {step:5.919,depth:2.437,height:.452,skipBlock:true,meshSeat:true});
  }
  for(const [u,v,h] of [[-14.128,83.5,2.746],[-11.36,94.08,1.792],[-33.8,58.17,2.289],
    [-32.738,69.216,3.973],[-33.821,65.524,3.298],[-39.612,46.642,2.492],
    [-80.179,98.29,3.953],[-54.626,116.852,1.512],[-61.86,121.82,2.91]])low(u,v,h);
}

function drawSpanProp(B,F,o,q,world){
  if(o.kind==='spanGuard')return drawPineForkRail(B,F,o,q,world);
  if(o.kind==='spanElectric')return agrosnabElectric(B,F,o,q,world);
  if(o.kind==='spanStay')return drawAgrosnabProp(B,F,{...o,kind:'agroStay'},q,world);
  if(o.kind==='spanYield')return drawPineForkProp(B,F,{...o,kind:'pineForkYield'},q,world);
  const {p,box,post,plane,disk}=F;
  const white='#e1ddd1',iron='#363631',grey='#848174',stone='#949086';
  const rod=(u,y,v,U,Y,V,r,c=iron,n=6)=>B.rod(p(u,y,v),p(U,Y,V),r,c,n);
  if(o.kind==='spanSignal'){
    const red='#a8352c';
    post(0,-.17,0,.084,3.376,'#919086',.067,10);
    post(0,-.091,0,.095,1.076,'#dcd7ca');
    box(0,.658,0,.237,.29,.238,'#3f4039');
    box(0,2.911,-.07,1.059,.112,.066,grey);
    for(const dir of [-1,1]){
      const x=dir*.481;
      disk(x,3.119,-.061,.343,'#777a73',.958,20);
      disk(x,3.119,-.043,.327,'#30332f',.854,20);
      disk(x,3.119,.043,.202,'#231f1e',1,22);
      disk(x,3.119,.074,.144,'#4c2626',1,22);
      if(q){
        disk(x-.038,3.166,.084,.079,'#572d27',.97);
        for(let i=0;i<8;i++){
          const v=(j,d)=>p(x+.221*Math.cos(j*Math.PI/8),3.119+.224*Math.sin(j*Math.PI/8),d);
          B.quad(v(i,.04),v(i+1,.04),v(i+1,.32),v(i,.32),'#22231f');
        }
        rod(x,3.119,-.21,x,3.119,-.079,.163,grey,10);
        disk(x,3.119,-.22,.161,stone,.95);
      }
      for(const [z,d,c] of [[-.065,.166,stone],[.069,.167,red],[.081,.089,white]]){
        B.quad(p(-.817,2.113-.469*dir-d,z),p(.817,2.113+.469*dir-d,z),
          p(.817,2.113+.469*dir+d,z),p(-.817,2.113-.469*dir+d,z),c);
      }
    }
    return;
  }
  if(o.kind==='spanLamp'){
    post(0,-.24,0,.107,7.628,stone,.066,8);
    post(0,7.235,0,.054,.947,iron,.043,7);
    rod(0,8.123,0,-.18,8.352,0,.045);
    rod(-.176,8.349,0,-1.621,8.749,0,.043);
    if(q){
      box(-.251,7.391,-.042,.53,.062,.057,grey);
      post(-.492,7.422,-.042,.049,.166,iron);
      box(0,1.062,-.01,.231,.232,.203,white);
    }
    box(-1.612,8.658,0,.769,.157,.33,grey);
    box(-1.642,8.57,0,.591,.11,.284,white);
    return;
  }
  if(o.kind==='spanWire'){
    post(0,-.318,0,.111,7.013,'#665849',.084,8);
    post(0,6.661,0,.064,1.46,iron,.047);
    post(0,-.087,0,.117,1.473,'#dad8cd',.103);
    box(0,7.161,0,1.742,.074,.087,iron);
    const target=o.next&&B.frame(o.next[0],world.surface(...o.next),o.next[1],overpassOrigin[2]);
    for(const d of [-1,1]){
      rod(0,6.661,0,d*.579,7.19,0,.026);
      box(d*.192,7.729,0,.427,.063,.071,iron);
      for(const [x,y] of [[d*.745,7.169],[d*.382,7.741]]){
        post(x,y,0,.028,.243,iron);
        post(x,y+.141,0,.065,.129,'#534238',.052);
        if(target)B.wire(p(x,y+.208),target.p(x,y+.208),.497+.066*d,.012,'#393938',q?16:6);
      }
    }
    return;
  }
  if(o.kind==='spanMarker'){
    post(0,-.14,0,.052,3.71,white);
    post(0,.341,0,.054,.429,iron);
    return;
  }
  if(o.kind==='spanStation'){
    for(const d of [-1,1]){
      post(d*1.081,-.22,0,.046,3.23,white);
      post(d*1.081,-.07,0,.058,.517,iron);
    }
    box(0,2.398,0,2.72,.728,.078,'#88837b');
    for(const y of [2.478,3.021])box(0,y,-.066,2.653,.049,.045,'#76726e');
    plane(0,2.447,.042,2.61,.632,'white','↑ ст. НЕЖЕГОЛЬ');
  }
}

// The dirt tracks do not share the outline of the asphalt. In particular
// the two planted triangles are open at the ramp mouths and the hard
// shoulder continues past BOTH ends of the concrete island.
const spanWestPlot=[[-53.173,-24.735],[-53.411,-29.774],[-54.52,-61.592],
  [-55.123,-66.547],[-55.961,-68.017],[-57.622,-68.67],[-59.225,-68.49],
  [-62.823,-66.873],[-72.421,-61.743],[-92.78,-50.287],[-95.742,-48.12],
  [-96.37,-46.787],[-95.84,-45.452],[-92.648,-43.47],[-84.267,-39.414],
  [-73.437,-31.215],[-69.767,-28.11],[-66.639,-26.91],[-58.385,-24.516],[-54.431,-24.318]];
const spanEastPlot=[[-54.084,48.147],[-55.789,47.621],[-61.324,47.643],[-64.214,48.223],
  [-65.705,49.142],[-68.686,54.181],[-77.872,67.985],[-81.25,71.637],[-85.561,75.412],
  [-86.364,76.761],[-86.25,78.13],[-84.611,79.18],[-71.567,81.876],[-66.923,82.48],
  [-58.701,81.723],[-56.464,80.847],[-54.673,79.37],[-53.538,76.991],[-53.394,71.67],
  [-53.176,50.482],[-53.352,49.126]];

function paintOverpass(g,q,cx,cz,reach){
  const [x,z,a]=overpassOrigin,[U,V]=overpassLocal(cx,cz),clip=1.415*reach+8;
  const near=(u,v,r=0)=>Math.abs(u-U)<clip+r&&Math.abs(v-V)<clip+r;
  if(U-clip>37||U+clip< -123||V-clip>167||V+clip< -102)return;
  const {stroke,fill,line}=pineRoadPaint(g);
  g.save();g.translate(x,z);g.rotate(-a);g.lineCap='butt';g.lineJoin='round';
  if(near(0,51,103)){
    const axis=(v,u)=>[u,v];
    for(const dir of [-1,1]){
      const marks=[];
      for(let i=0;i<62;i++){
        const v=-45.665+i*3.189,u=dir*(4.804+.117*Math.cos(v*.173)+.16*Math.sin(i*2.489));
        marks.push([u,v]);
      }
      stroke(marks,3.456,'#866e4e53');
      stroke(marks,2.117,'#b3a17ebe');
      stroke(marks,.858,'#94826c86');
      line(axis,-45.237,144.12,dir*3.798,.38,'#716255bc');
      line(axis,-47.843,141.781,dir*3.494,.136,'#c7c1af8f');
      if(q){
        line(axis,-47.64,142.04,dir*3.494,.087,'#e1d9bf7f',[1.024,.13,1.872,.478,.83,.26]);
        line(axis,-43.564,143.84,dir*2.762,.484,'#4e473c2b');
        line(axis,-41.174,144.77,dir*.922,.428,'#43362b25');
        for(let i=0;i<590;i++){
          const v=-45+i*.316,u=dir*(3.74+.298*Math.sin(i*2.47)+.193*Math.cos(i*.473));
          if(!near(u,v,1.15))continue;
          g.fillStyle=i%3?'#44352e43':'#c6ba9943';
          g.fillRect(u,v,.358+.143*Math.cos(i*.341),.062+.238*Math.sin(i*.89)**2);
        }
      }
    }
    const gravel=[[-6.248,8.52],[-5.398,19.74],[-5.217,26.124],[-5.721,38.93],
      [-5.713,53.42],[-6.233,65.025],[-5.64,73.249],[-5.031,92.63],[-5.19,110.22]];
    for(const d of [-1,1]){
      const path=gravel.map(([u,v])=>[u+d*.683,v]);
      stroke(path,1.281,'#a78e6a71');
      stroke(path,.481,'#64503f91');
      if(q)stroke(path,.205,'#83756287',[1.144,.478,.818,.065,.719,.068]);
    }
    fill([[5.4,-5.22],[12.324,-9.214],[23.169,-10.217],[24.632,-.218],
      [19.423,2.03],[16.349,2.14],[13.213,4.217],[9.132,5.13],[6.399,2.762]],'#ab976f');
    stroke([[7.676,-4.341],[10.082,-3.69],[12.03,-5.619],[16.089,-4.957],[21.437,-6.069]],
      2.318,'#dfc99e74');
    stroke([[8.347,2.633],[12.62,.231],[18.401,-1.62],[21.342,-.819]],1.147,'#76634373');
    for(let i=0;i<33&&q;i++){
      const v=-5.85+.265*i,x=12.19+.616*Math.cos(i*.6);
      stroke([[x-.227,v],[x+1.23,v-.511],[x+1.39,v-.622]],.11,'#64533b66');
    }
    // Old patch joint with dark edges, just before the gantry.
    const patch=[[-3.344,-20.777],[-3.46,-18.844],[-1.85,-19.05],[-1.871,-20.868]];
    fill(patch,'#57504d6b');
    if(q)stroke(patch,.042,'#322b267c');
  }
  if(near(-71,3,111)){
    const apron=[[-46.076,-21.24],[-46.421,6.248],[-46.247,22.657],[-45.394,37.147],
      [-45.061,70.883],[-44.914,98.236],[-52.422,104.316],[-57.55,99.858],[-70.678,92.69],
      [-89.383,88.843],[-106.215,85.332],[-109.067,79.32],[-100.268,75.484],[-90.476,69.611],
      [-86.619,66.38],[-79.838,56.416],[-75.172,49.395],[-69.903,38.145],[-64.706,24.654],
      [-62.911,17.249],[-62.984,10.447],[-63.819,-5.47],[-64.669,-9.21],[-68.85,-17.719],
      [-71.752,-21.093],[-79.871,-27.096],[-89.841,-33.936],[-100.897,-38.24],[-117.652,-44.22],
      [-118.12,-49.433],[-98.584,-55.224],[-69.342,-72.134],[-60.167,-81.313],[-53.672,-90.559],
      [-51.762,-83.279],[-47.482,-70.351],[-45.144,-32.806],[-44.691,-25.374]];
    stroke([...apron,apron[0]],2.285,'#8573659a');
    stroke([...apron,apron[0]],.944,'#756452af');
    fill(apron,'#756f69');
    // The light strip and its two ruts show where the road spreads
    // around the nose of the island, not a lane or an impassable verge.
    const center=[[-51.36,-70.183],[-49.625,-35.181],[-49.633,-19.374],[-50.184,-5.817],
      [-49.648,11.419],[-49.971,23.645],[-49.693,45.181],[-48.871,98.168]];
    const branch=[[-53.721,-41.741],[-52.356,-27.278],[-53.976,-18.43],[-56.46,-5.92],
      [-56.904,10.283],[-56.025,29.845],[-52.538,54.316],[-51.629,72.184]];
    const bend=[[-109.614,-43.192],[-97.591,-39.17],[-86.095,-34.421],
      [-76.694,-28.073],[-69.267,-22.884],[-65.325,-17.152],[-62.039,-10.83],
      [-60.342,-5.584],[-59.727,8.349],[-59.716,15.275],[-61.742,25.32],[-66.273,37.492],
      [-71.921,50.386],[-78.422,60.647],[-85.654,69.77],[-91.632,73.712],[-105.326,80.778]];
    stroke(center,4.353,'#69676399');stroke(branch,3.395,'#5e595394');stroke(bend,3.896,'#635e5bf3');
    if(q){
      for(const path of [center,branch,bend])for(const d of [-1,1]){
        const marks=path.map(([u,v],i)=>{
          const [l,b]=path[Math.max(0,i-1)],[r,f]=path[Math.min(path.length-1,i+1)];
          const k=d*.878/Math.hypot(r-l,f-b);
          return [u+(f-b)*k,v-(r-l)*k];
        });
        stroke(marks,.636,'#312a261c');
        stroke(marks,.209,'#251b1519',[2.007,.29,.663,.222]);
      }
    }
    for(const poly of [spanWestPlot,spanEastPlot]){
      const edge=[...poly,poly[0]];
      stroke(edge,.628,'#453a3271');
      stroke(edge,.369,'#b4ab96');
      fill(poly,'#514638');
      g.save();g.clip();
      const left=poly===spanWestPlot;
      if(q)for(let j=0;j<3200;j++){
        const v=(left?-70:46)+49*Math.sin(74.637*j)**2;
        const u=(left?-93:-87)+39*Math.cos(23.41*j+.199)**2;
        g.fillStyle=['#a1946c69','#746e4ca4','#303222b1','#2c221b81'][j%4];
        g.fillRect(u,v,.28+.171*Math.sin(.82*j),.18+.125*Math.cos(.17*j));
      }
      g.restore();
    }
    const wet=[[-44.452,-51.24],[-44.774,-30.141],[-45.311,-14.635],
      [-45.697,-7.489],[-45.801,4.57],[-45.571,15.479],[-45.254,23.13]];
    stroke(wet,1.19,'#594634ab');stroke(wet,.644,'#49362da1',[.534,.126,.927,.155]);
    if(q)for(let i=0;i<34;i++){
      const u=-53.77+.428*Math.sin(i*1.423),v=-15.342+i*1.201;
      stroke([[u,v],[u+.27,v+.81],[u-.266,v+1.696]],.616,'#8a7c695e');
    }
    for(const [u,v,l,r,b] of [[-45.133,-14.427,2.214,.433,-.047],[-44.819,-27.112,1.662,.327,.15],
      [-45.354,-6.243,2.184,.292,.11],[-53.594,.525,1.713,.466,.158],
      [-53.366,-3.876,1.229,.376,-.103],[-53.719,-6.953,.609,.433,.026],
      [-68.628,34.672,1.746,.49,-.353],[-69.932,38.189,.967,.352,-.332]]){
      wetPineRut(g,u,v,l,r,b);
    }
  }
  if(near(-37,5,64)){
    const pt=(t,b)=>[.97835*(23.146-t)+.207*b,.207*(t-23.146)+.97835*b];
    for(const [i,t] of overpassRows.entries()){
      const skew=i===4?.217:0;
      const shape=[pt(t-5.22*skew,-5.22),pt(t+5.22*skew,5.22)];
      for(const [w,c] of [[4.369,'#17131517'],[2.167,'#291e1a3b'],[1.639,'#27211e49']])
        stroke(shape,w,c);
      if(q)for(const d of [-4.6,-2.3,0,2.3,4.6]){
        const [u,v]=pt(t+d*skew,d),gloom=g.createRadialGradient(u,v,0,u,v,1.83);
        gloom.addColorStop(0,'#1b1715d4');gloom.addColorStop(.469,'#211d1933');gloom.addColorStop(1,'#231e1500');
        g.fillStyle=gloom;g.fillRect(u-1.83,v-1.83,3.66,3.66);
      }
    }
    const shade=g.createLinearGradient(...pt(0,-11),...pt(0,11));
    for(const [pos,c] of [[0,'#201e1900'],[.222,'#211f1a21'],[.39,'#221e1a3a'],
      [.575,'#16151540'],[.739,'#211f1a29'],[1,'#201e1900']])shade.addColorStop(pos,c);
    fill([pt(0,-11),pt(108,-11),pt(108,11),pt(0,11)],shade);
  }
  g.restore();
}

function overpassRain(cell){
  return cell.x>=-2304&&cell.x< -2016&&cell.z>=3744&&cell.z<3936;
}

// The planted islands are slightly raised. Sample each end independently
// to keep the edging seated on the sloping approaches at the tile seams.
function drawSpanBeds(B,world,cell,q){
  const [x,z,a]=overpassOrigin,c=Math.cos(a),s=Math.sin(a);
  for(const path of [spanWestPlot,spanEastPlot]){
    for(let i=0;i<path.length;i++){
      const [u,v]=path[i],[U,V]=path[(i+1)%path.length];
      const l=x+u*c+v*s,b=z-u*s+v*c;
      const X=(U-u)*c+(V-v)*s,Z=(V-v)*c-(U-u)*s;
      const len=Math.hypot(X,Z),n=Math.max(1,Math.round(len/.976));
      const dx=X/len,dz=Z/len;
      for(let j=0;j<n;j++){
        const m=(j+.5)/n;
        if(world.at(l+m*X,b+m*Z)!==cell)continue;
        const seat=m=>{
          const x=l+dx*m,z=b+dz*m,y=world.surface(x,z);
          return (k,h)=>[x+dz*k,y+h,z-dx*k];
        };
        const left=seat(len*j/n+.009),right=seat(len*(j+1)/n-.009);
        const t=.118+.018*Math.sin(i+3.474*j);
        const color=(i+j)%4?'#b4ac9c':'#a49d90';
        const slab=(u,y,v,w,k)=>B.quad(left(u,y),right(u,y),right(v,w),left(v,w),color,'',k);
        slab(-.104,-.03,-.104,t-.018,.741);
        if(q>1)slab(-.104,t-.018,-.077,t,.902);
        slab(q>1?-.077:-.104,t,.098,t,1);
        slab(.098,t,.098,-.042,.679);
      }
    }
  }
}

function overpassTrack(s){
  return s.id===1004345725&&s.atStart>1497&&s.atStart<1726||
    s.id===1123618382||s.id===1123618383||
    s.id===1123618393&&s.atStart>473&&s.atStart<708;
}

// On the lower tracks the ballast is darker and the sleepers are wood.
// Texture speckles are seeded by chainage so that the two sides of a
// tile have the same appearance, even on a 204 m straight.
function paintSpanTrack(g,s,q,cx,cz,reach){
  g.save();g.translate(s.x,s.z);g.rotate(Math.atan2(s.dz,s.dx));
  const ballast=g.createLinearGradient(0,-3.28,0,3.28);
  for(const [t,col] of [[0,'#70523b00'],[.11,'#74604b91'],[.253,'#807061'],
    [.4,'#61544b'],[.61,'#60514a'],[.764,'#867769'],[.904,'#665748aa'],[1,'#59433200']])
    ballast.addColorStop(t,col);
  g.fillStyle=ballast;g.fillRect(-.134,-3.28,s.d+.268,6.56);
  if(q){
    const t=(cx-s.x)*s.dx+(cz-s.z)*s.dz,range=reach*1.418+2;
    const colors=['#493f39d3','#a899887d','#655345ae','#443631a4','#c8bcac89'];
    for(let j=Math.max(0,Math.floor(t-range));j<Math.min(s.d,t+range);j++){
      let state=Math.round(s.atStart*832745)+64149*j;
      const rand=()=>((state=Math.imul(1664525,state)+1013904223>>>0)/4294967296);
      for(let k=0;k<(q>1?79:25);k++){
        g.fillStyle=colors[k%5];
        g.fillRect(j+rand()*Math.min(1,s.d-j),(rand()-.5)*4.782,.029+rand()*.138,.025+rand()*.124);
      }
    }
  }
  g.setLineDash([.224,.481]);g.lineDashOffset=s.atStart+.112;
  g.beginPath();g.moveTo(0,0);g.lineTo(s.d,0);g.lineWidth=2.61;g.lineCap='butt';
  g.strokeStyle='#4b3b32';g.stroke();g.restore();
}

// Reflect the lower flanges, abutment and striped divider in the shallow
// pools at either side of the interchange. Use the actual bearing and
// height of the deck, in the same frame as drawSpanUnderside.
function overpassReflection(span){
  if(!span)return [];
  const {x,z,dx,dz,d,profile}=span;
  return [`
    {
      mat2 toSpan = mat2(${dz}, ${dx}, -(${dx}), ${dz});
      vec2 p = toSpan * (streetXZ - vec2(${x},${z}));
      if(abs(p.x) < 42. && p.y > 55. && p.y < 103.){
        float depth = 26.215 - .0014 * p.x;
        float alt = max(.13,cameraPosition.y-depth);
        float ripple = eddy*.424 + stripe*.543 + fine*.57;
        float roof = ${profile(0).toFixed(4)} - depth;
        vec2 ray = toSpan * (-rel) / alt;
        ray += vec2(ripple,ripple*.61);
        shine = vec3(.551,.624,.654) * (.928 + coarse*.327 + stripe*.086);
        vec2 hit = p + (roof - 1.518) * ray;
        if(abs(hit.x) < 5.34 && hit.y > 0. && hit.y < ${d.toFixed(5)}){
          float rib = abs(fract(hit.x/1.536+.5)-.5);
          shine = vec3(.092,.087,.067) * (.818 + smoothstep(.239,.366,rib)*.921);
        }
        if (abs(ray.x) > .02) {
          float y = (-sign(ray.x)*5.35-p.x)/ray.x;
          float t = p.y+y*ray.y;
          if(y>roof-1.482 && y<roof && t>0. && t<${d.toFixed(5)})
            shine = y>roof-.226 ? vec3(.081,.139,.166) : vec3(.313,.296,.243);
          if(y>roof-2.833 && y<roof-1.992 && t>77.66 && t<88.)
            shine = vec3(.039,.08,.115);
        }
        float slope = ray.y-.217*ray.x;
        if(abs(slope)>.01){
          float y = (${overpassRows[4]} + .217*p.x - p.y)/slope;
          float b = p.x+y*ray.x;
          if(y>0. && y<roof-1.62 && abs(b)<5.133 && abs(fract(b/2.3+.5)-.5)<.164)
            shine = y>.67 && y<1.17 ? vec3(.031,.035,.034) : vec3(.402,.39,.362);
        }
        shine *= .917+stripe*.386+eddy*.281+fine*.126;
        mirror = clamp(horizon*horizon*(.781+coarse*.396)+stripe*.288,.068,.878);
      }
    }
  `];
}
