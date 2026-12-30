'use strict';

// Titovka, October 2013. Keep the axis of the nave independent of both
// the street and the older white building behind the walled garden.
function detailTikhvin({site,grades,model,stairs}){
  const lot=meadowSite(site),{point,put,car,fence,rect,poly,zone}=lot;
  function centre(u,v,angle=0){
    const [x,z]=point(u,v);
    return {x,z,a:lot.a+angle,anchor:[x,z]};
  }
  detailTikhvinRow({model,site,grades,lot});
  const temple=centre(371.84,13.91,-.205),old=centre(415.59,42.72,-.286);
  const local=o=>site(o.x,o.z,o.a);
  const precinct=local(temple);
  const base=centre(378,12);
  grades.push({...base,half:25.04,fade:9.5,offset:.411,profile:[[-21,.221],[-16,0],[20,0]]},
    {...old,half:12,fade:6.84,profile:[[-16,0],[16,0]]});
  // Level the main terrace and the opposing pair of lay-bys without
  // carrying a cliff edge out into either lane of the street.
  const quay=centre(385.4,-16.73,.077);
  grades.push({...quay,half:18.43,fade:4.83,profile:[[-5.74,.117],[.13,0],[5.16,-.107]]},
    {...centre(351.09,-28.6,.096),half:9.67,fade:3.72,profile:[[-3.3,.062],[4.19,-.077]]});
  const T=precinct,walls=[],addRail=(place,x,z,X,Z,width=.097)=>{
    const l=Math.hypot(X-x,Z-z),dx=(X-x)*width/(l*2),dz=(Z-z)*width/(l*2);
    walls.push([...place.point(x-dz,z+dx),...place.point(x+dz,z-dx),
      ...place.point(X+dz,Z-dx),...place.point(X-dz,Z+dx)]);
  };
  // Two lateral flights on the south landing, one straight flight on
  // the west. A handrail has its own collision, separate from the steps.
  const outline=townSurvey.houses.find(o=>o[0]===-441)[5];
  walls.push(outline);
  for(const [turn,a,b] of [[Math.PI,0,8.52],[Math.PI/2,8.52,0]]){
    const [x,z]=precinct.point(a,-b),pivot={x,z,a:temple.a+turn,anchor:temple.anchor};
    if(b){
      stairs.push({...pivot,a:pivot.a+Math.PI/2,half:1.425,
        profile:[[-6.84,0],[-2.47,2.65],[2.47,2.65],[6.84,0]]});
      addRail(T,-6.84,-9.93,6.84,-9.93,.17);
      for(const d of [-1,1])addRail(T,d*3.47,-7.128,d*6.86,-7.128);
    }else{
      stairs.push({...pivot,half:2.08,profile:[[-1.445,2.65],[1.41,2.65],[6.23,0]]});
      for(const d of [-1,1])addRail(T,7.094,d*2.081,14.67,d*2.081);
    }
  }
  model(-441,{...temple,tikhvin:'main',walls});
  model(-442,{...old,tikhvin:'old'});
  model(-443,{color:'#cd895f',roof:'#2662a3',floors:1,floorHeight:2.16,pitch:1.48,noChimney:true});
  model(-444,{color:'#d0b782',roof:'#703f35',floors:1,floorHeight:2.17,pitch:.42,noChimney:true});
  zone('Тихвинский храм',[345.12,-12.09],[386,-13.53],[399.68,-13.88],
    [401,26.24],[371,40.31],[345,33.46]);
  // The left-hand path leads to an iron gate, not to the forecourt of
  // the grocery. Do not scatter props or a continuous kerb across it.
  poly('pavers',[346.2,-4.18],[373.58,-5.22],[386.04,-6.31],[387.54,-8.13],
    [399,-7.59],[403.21,17.33],[396.87,32.87],[387,33.52],[384.7,30.05],
    [353.56,28.76],[351.75,7.87]);
  poly('pavers',[385.66,-19.09],[389.73,-19.43],[390.05,-5.14],[385.38,-5.48]);
  poly('pavers',[390.07,21.64],[398.25,18.3],[402.72,23.12],[396.76,38.94],[388.21,36.03]);
  poly('parking',[348.37,-18.34],[357.68,-14.71],[376.12,-14.44],[382.63,-14.81],
    [382.93,-19.17],[385.14,-20.56],[390.75,-20.81],[393.13,-19.06],
    [394.73,-15.34],[401.31,-16.43],[401.32,-21.38],[405.49,-24.12],
    [406.04,-27.1],[350.72,-20.21]);
  rect('flowers',362.69,29.03,375.52,30.37);
  const iron=(l,b,r,f,options={})=>fence('titTempleIron',l,b,r,f,{fenceWidth:.087,...options});
  iron(345.12,-12.09,385.29,-13.44);
  iron(389.93,-13.64,400.92,-14.13);
  iron(345.12,-12.09,346.36,-7.42);
  iron(346.36,-7.42,346.36,28.4);
  iron(346.36,28.4,352.62,36.94);
  for(const d of [-1,1]){
    const x=387.61+2.32*d,z=-13.54-.1*d;
    put('titTemplePost',x,z,.04,{step:.204,fenceWidth:.204});
    put('titTempleLeaf',x+d*.169,z+1.106,Math.PI/2-d*.148,{step:2.245,fenceWidth:.12});
    const v=-16.623-.19*d;
    put('titTempleBed',387.59+d*3.32,v,Math.PI/2-.157*d,{step:5.212,fenceWidth:1.26});
  }
  car(374.16,-17.07,-.036,'#c7c9cd','hatch');
  car(377.61,-17.32,-.041,'#e1ddc2','hatch',{squareRear:true});
  car(397.35,-17.89,-.096,'#395887','saloon');
  // A grocery and waiting area under a shared canopy. Use the measured
  // end walls, leaving the full centre bay open to the footway.
  const shop=centre(409.42,-13.5,Math.PI+.017),S=local(shop);
  const wall=(l,b,r,f)=>[...S.point(l,b),...S.point(l,f),...S.point(r,f),...S.point(r,b)];
  const shopWalls=[wall(-8.4,-3.91,-2.99,3.91),wall(3.43,-3.91,8.4,3.91),
    wall(-2.99,-3.91,3.43,.57),wall(-.79,.61,2.526,1.161),wall(2.748,1.82,3.134,2.222)];
  for(const x of [-2.714,3.176])shopWalls.push(wall(x-.142,3.55,x+.142,3.826));
  model(589793976,{tikhvin:'towerShop',...shop,walls:shopWalls});
  grades.push({...shop,half:8.735,fade:3.72,profile:[[-4.82,0],[4.86,0],[6.316,-.035]]});
  S.rect('pavers',-8.79,-3.61,8.89,5.25);
  poly('parking',[400.38,-17.69],[401.84,-22.67],[405.12,-26.44],[418.29,-28.08],
    [427.32,-28.78],[421.94,-21.61],[417.93,-18.48],[406.21,-18.34],[405.91,-17.69]);
  poly('pavers',[414.26,-18.54],[427.63,-18.23],[433,-26.68],[434.46,-26.81],
    [430.83,-17.97],[431.31,-8.44],[426.61,-9.12],[425.46,-16.46],[414.28,-17.13]);
  poly('gravel',[437.99,-9.05],[442.21,-9.16],[444.71,-29.47],[438.51,-25.5]);
  // Opposite waiting area. The shelter is set back from the two
  // parked cars. The small box is at the closed end, off the through path.
  const stop=centre(361.28,-29.63,.117),D=local(stop);
  grades.push({...stop,half:2.86,fade:2.08,profile:[[-1.95,0],[1.35,0],[2.43,-.048]]});
  D.put('titTempleStop',0,0,0,{anchor:stop.anchor});
  for(const x of [-2.01,2.01])D.put('titTemplePanel',x,-.027,0,
    {step:.081,fenceWidth:1.817,anchor:stop.anchor,right:x>0});
  D.put('titTempleSolid',0,-.846,0,{step:4.074,fenceWidth:.085});
  D.put('titTempleSolid',.223,-.415,0,{step:3.005,fenceWidth:.598});
  D.rect('pavers',-2.67,-1.47,2.74,2.434);
  D.poly('parking',[-8.26,8.08],[-4.56,2.21],[3.57,2.21],[10.49,8.43]);
  poly('gravel',[337.71,-19.09],[344.12,-28.24],[349.08,-30.75],[351.5,-30.99],
    [355.57,-32.39],[360.52,-27.09],[365.2,-26.95],[373.14,-23.25]);
  car(345.45,-27.46,Math.PI/2+.102,'#dfdfd9','classic');
  car(354.45,-29.26,Math.PI-.27,'#2d413f','wagon',{rack:true});
  put('titSand',349.93,-27.61,.12,{radius:1.758,paint:'#e3ccb1'});
  put('titSand',321.54,-23.74,1.04,{radius:2.149,paint:'#d2b486'});
  poly('puddle',[346.92,-24.37],[348.07,-25.44],[350.29,-25.15],[351.42,-24.72],[349.75,-24.26]);
  poly('puddle',[363.85,-25.23],[366.32,-26.081],[368.25,-25.914],[366.34,-25.55]);
  // A low fence behind the flowers, an independent open belfry and an
  // octagonal blue shelter are visible between the two churches.
  const bell=centre(394.61,23.61,.045),B=local(bell);
  for(const d of [-1,1])B.put('titTempleBellPier',1.936*d,0,0,
    {step:.81,fenceWidth:1.123,anchor:bell.anchor});
  B.put('titTempleBells',0,0,0,{anchor:bell.anchor});
  for(const [x,z] of [[350.8,-7.45],[368.25,-8.94],[383.4,-6.21],[391.61,-5.93],[399.17,7.94],
    [359.6,32.35],[381.9,30.84],[390.5,19.37],[401.13,17.29]]){
    put('titTempleGlobe',x,z,0,{step:.15,fenceWidth:.15});
  }
  put('titTempleCabin',383.93,18.92,-.22,{step:2.89,fenceWidth:2.55});
  fence('svcSheet',401.6,21.12,435.64,25.32,{paint:'#7b3147',fenceWidth:.105});
  fence('svcSheet',401.6,21.12,399.69,32.55,{paint:'#7b3147',fenceWidth:.105});
  iron(418.01,-9.38,426.48,-9.36);
  iron(431.29,-9.28,439,-9.14);
  iron(439,-9.14,435.64,25.32);
  rect('pavers',426.47,-11.07,431.29,23.35);
  for(const [u,v] of [[361.62,-8.06],[358.92,-7.18],[356.64,-5.38],[351.35,-2.14],
    [380.94,-8.97],[396.42,14.99],[416.54,16.3],[412.8,16.27]]){
    put('bush',u,v,u,{height:.88+Math.sin(u*1.04)*.35});
  }
  for(const [x,z] of [[354,34],[348,23],[347.11,18],[350.24,29.06],[348.14,37.26],[370.4,36.61],
    [361.99,44.88],[385.74,46.19],[387.18,41.96],[430.91,17.97],[406.22,15.46]]){
    put('tree',x,z,x*.092,{height:5.42+Math.sin(z)*1.46});
  }
}


// The external stair direction matters on foot. Each flight meets the
// 2.65 m plinth at the same run as its walking profile in detailTikhvin.
function tikhvinPortico(B,F,side,q){
  const {box,post,p,plane}=F;
  const plinth='#664036',face='#78473c',cap='#ad9890',iron='#343036';
  const blue='#284e87',white='#e1dace',oak='#af6e31';
  const rail=(x,y,z,X,Y,Z,count)=>{
    const line=(h,d)=>B.rod(p(x,y+h,z),p(X,Y+h,Z),d,iron,5);
    line(.955,.032);
    if(!q)return;
    line(.132,.019);
    for(let i=0;i<=count;i++){
      const f=i/count,t=y+(Y-y)*f,u=x+(X-x)*f,v=z+(Z-z)*f;
      const r=i===0||i===count||i%6===0?.033:.014;
      post(u,t-.043,v,r,1.035,iron,r,4);
      if(q>1&&i%2===0)post(u,t+.49,v,.046,.09,iron,.049,4);
    }
  };
  const top=2.65,deck=side?2.47:2.08;
  box(0,-.243,1.404,deck*2,top+.18,2.88,plinth);
  box(0,top-.072,1.4,deck*2+.05,.072,2.92,cap);
  for(const d of [-1,1]){
    if(side){
      const run=4.37;
      for(let i=0;i<16;i++){
        const w=run/16,x=(deck+run-(i+.5)*w)*d,h=(1+i)*top/16;
        box(x,-.191,1.39,w+.003,h+.161,2.72,face);
        box(x,h-.046,1.39,w+.035,.046,2.765,cap);
      }
      // Full-height closed wall on the street side, thin open railing
      // along the landing, a second handrail against the brickwork.
      box(d*4.65,-.31,2.87,4.382,2.991,.142,plinth);
      box(d*4.65,2.656,2.87,4.416,.052,.203,cap);
      rail(d*2.35,top,.16,d*6.79,.019,.16,22);
      rail(d*2.46,top,2.68,d*6.81,.062,2.68,22);
    }else{
      rail(d*2.075,top,.1,d*2.075,top,2.83,13);
      rail(d*2.075,top,2.83,d*2.075,.055,7.64,24);
    }
  }
  if(side){
    rail(-deck,top,2.806,deck,top,2.806,25);
    for(let i=-12;i<=12;i++)if(i%2===0||q>1)box(i*.532,-.11,2.951,.017,2.699,.012,'#52372f');
  }else{
    for(let i=0;i<16;i++){
      const d=4.82/16,z=7.66-(i+.5)*d,h=(i+1)*top/16;
      box(0,-.191,z,4.16,h+.159,d+.005,face);
      box(0,h-.049,z+.013,4.185,.049,d+.033,cap);
    }
  }
  // Oak double doors, fanlight and the vaulted blue canopy. Form the
  // underside too, so looking up from the landing does not reveal the sky.
  parishArch(B,F,0,top,.025,3.15,4.64,'#774225','#5e3526',q,.135);
  parishArch(B,F,0,top,.071,2.95,4.47,'#9b5b2a',oak,q,.075);
  if(q){
    plane(0,2.65,.093,.055,4.38,'#6a391d');
    for(const d of [-1,1]){
      for(let i=0;i<2;i++)for(let j=0;j<2;j++){
        const x=d*(.37+j*.682),y=2.861+i*1.443;
        box(x,y,.111,.587,1.316,.047,'#8e4d22');
        box(x,y+.051,.135,.493,1.2,.047,'#b97937');
      }
      box(.128*d,3.68,.176,.047,.45,.102,'#e3ac5e');
      if(q>1)for(let k=0;k<4;k++){
        const a=d*(k+.62)*.408;
        B.rod(p(0,5.904,.143),p(Math.sin(a)*1.32,5.904+Math.cos(a)*1.13,.143),.032,'#935222',5);
      }
    }
    plane(0,5.805,.171,2.932,.111,'#845120');
  }
  const r=1.878,h=5.884,D=1.407,n=q>1?24:12;
  for(const d of [-1,1]){
    box(d*2.049,2.65,.708,.353,3.267,D,white);
    box(d*2.068,h-.146,.747,.552,.21,D+.135,'#f4ecdf');
    box(d*2.064,h-.257,.703,.418,.105,D+.05,'#c7beb2');
  }
  for(let i=0;i<n;i++){
    const pt=(j,t,z)=>p(t*Math.cos(j*Math.PI/n),h+t*Math.sin(j*Math.PI/n),z);
    const l=i,b=i+1;
    B.quad(pt(l,r,0),pt(b,r,0),pt(b,r,D),pt(l,r,D),'#c9bfb1','',.8);
    B.quad(pt(l,r,D),pt(b,r,D),pt(b,2.319,D),pt(l,2.319,D),white);
    B.quad(pt(l,2.32,0),pt(b,2.32,0),pt(b,2.32,D),pt(l,2.32,D),blue);
    if(q){
      B.quad(pt(l,2.15,D+.018),pt(b,2.15,D+.018),pt(b,2.22,D+.018),pt(l,2.22,D+.018),'#f9f2e4');
      B.rod(pt(l,2.33,0),pt(l,2.33,D),.018,'#203c69',4);
    }
  }
}

function tikhvinWindow(B,F,x,b,d,w,h,q){
  const {p,plane}=F,r=w/2,base=b+h-r;
  parishArch(B,F,x,b,d,w,h,'#8d3e2e','#394657',q,.093);
  parishArch(B,F,x,b+.044,d+.021,w-.134,h-.136,'#c7bead','#45515a',q,.047);
  plane(x,b-.068,d+.048,w+.202,.082,'#b78468');
  if(!q)return;
  plane(x,b+.084,d+.047,.037,h-.222,'#ded8c4');
  const panes=h>3.32?4:3;
  for(let j=1;j<=panes;j++)
    plane(x,b+j*(h-r)/panes,d+.049,w-.112,.05,'#e7e2d6');
  if(q>1)for(const s of [-1,1])
    B.rod(p(x,base,d+.055),p(x+s*.636*r,base+.601*r,d+.055),.016,'#e3e1d9',4);
}

function drawTikhvinBuilding(B,world,m,q){
  const F=B.frame(m.x,world.ground(...m.anchor),m.z,m.a),{p,box,post}=F;
  if(m.tikhvin==='old')return tikhvinHouse(B,F,q);
  if(m.tikhvin==='towerShop')return tikhvinShop(B,F,q);
  const brick='#ba593c',stone='#694139',dark='#9c4934',ice='#dcdad4',blue='#315e9d';
  const frame=(x,z,a)=>B.frame(...p(x,0,z),m.a+a);
  const n=q>1?18:q?12:8;
  // Central cross with cut corners. Local -z is the three-window facade,
  // local -x is the semicircular sanctuary, with the blind brick niches.
  box(0,-.54,0,8.35,13.07,8.35,brick);
  for(let side=0;side<4;side++){
    const t=side*Math.PI/2,C=frame(0,0,t);
    const {p:at,plane,box:cube}=C;
    const front=B.frame(...at(0,0,7.09),C.a),eaves=12.42;
    const wall=(x,width,d)=>{
      plane(x,-.36,d,width,2.953,stone);
      plane(x,2.585,d,width,eaves-2.565,brick,q?'brick':'');
      cube(x,2.52,d,width+.016,.121,.11,'#844938');
      cube(x,2.64,d,width+.015,.061,.146,'#754033');
      cube(x,eaves-.135,d,width+.039,.141,.113,dark);
    };
    wall(0,7.04,7.09);
    for(const d of [-1,1]){
      wall(d*4.27,1.504,6.31);
      const turn=B.frame(...at(d*3.52,0,6.7),C.a+d*Math.PI/2);
      turn.plane(0,-.43,0,.79,3.014,stone);
      turn.plane(0,2.58,0,.79,eaves-2.58,dark,q?'brick':'');
      if(q){
        cube(d*3.406,2.63,7.101,.14,9.79,.09,'#ae5137');
        cube(d*3.587,2.62,6.313,.126,9.76,.08,'#a54932');
        for(const y of [6.8,11.67])cube(d*3.312,y,7.178,.213,.162,.213,'#785044');
      }
    }
    // A lower, pointed bay folds across each clipped corner.
    const diag=B.frame(...at(5.665,0,5.665),C.a+Math.PI/4);
    const rh=1.29/Math.SQRT2;
    diag.plane(0,-.312,0,2*rh,2.901,stone);
    diag.plane(0,2.58,0,2*rh,9.88,brick,q?'brick':'');
    diag.box(0,2.51,.012,2*rh,.164,.1,'#7f4334');
    diag.plane(0,.438,.031,1.153,.921,'#e2dbd0');
    diag.plane(0,.526,.036,.982,.733,'#393c44');
    tikhvinWindow(B,diag,0,5.34,.039,1.24,4.084,q);
    for(const d of [-1,1]){
      diag.post(d*.856,.156,.06,.062,12.41,'#cdcbc4',.061,5);
      diag.box(d*.856,.191,.069,.17,.264,.17,'#868282');
    }
    if(side===2||side===1)tikhvinPortico(B,front,side===2,q);
    if(side===2||side===0){
      tikhvinWindow(B,front,0,9.007,.035,1.129,2.493,q);
      for(const d of [-1,1])tikhvinWindow(B,front,d*1.488,9.007,.035,.914,1.886,q);
      if(q&&side===2)for(const x of [-1.52,0,1.52])cube(x,8.463,7.16,.228,.221,.147,'#60483e');
    }else if(side===1)tikhvinWindow(B,front,0,9.14,.033,1.208,2.157,q);
    if(side===3){
      // Three semicircular brick recesses are kept much darker than
      // the sanctuary wall. The centre has no through window.
      const apse=B.frame(...at(0,0,7.075),C.a);
      const ring=(j,r,y)=>apse.p(Math.sin(j*Math.PI/n)*r,y,Math.cos(j*Math.PI/n)*r);
      const profile=[[-.366,2.828],[2.5,2.828],[2.654,2.856],[2.661,2.808],[10.144,2.808],
        [10.251,2.943],[10.359,3.051],[10.687,2.983],[11.177,2.811],[11.77,2.322],[12.25,1.643],[12.55,.964],[12.67,0]];
      for(let j=-n/2;j<n/2;j++)for(let i=0;i<profile.length-1;i++){
        const [y,r]=profile[i],[h,R]=profile[i+1];
        const shade=i===0?stone:i<3?'#834332':i===3?brick:i<6?'#142e5b':blue;
        B.quad(ring(j,r,y),ring(j+1,r,y),ring(j+1,R,h),ring(j,R,h),shade,
          i===3&&q?'brick':'',.88+.18*Math.cos(Math.PI*j/n));
      }
      const mid=B.frame(...apse.p(0,0,2.84),C.a);
      mid.plane(0,.51,0,1.22,.81,ice);
      mid.plane(0,.57,.012,1.09,.683,'#393c40');
      if(q)for(const a of [-1.04,0,1.04]){
        const face=B.frame(...apse.p(Math.sin(a)*2.811,0,Math.cos(a)*2.811),C.a+a);
        parishArch(B,face,0,4.76,.013,1.199,3.847,'#a44732','#b05036',q,.079);
        face.box(0,4.031,.076,.349,.184,.22,'#674741');
      }
    }
    tikhvinEave(B,C,q,n);
  }
  tikhvinDrum(B,F,q);
}

// Fan the blue panels out from the drum to the four large ogee gables
// and four much lower corner arches. The eaves have a separate white
// fascia and soffit. There is no flat cap visible above the masonry.
function tikhvinEave(B,F,q,n){
  const {p}=F,white='#e1ddd2',shadow='#a8a195',brick='#bc5739',cap='#315f9c';
  const seams=q>1?'#1e4177':'#2b4d7a';
  const arc=t=>12.396+3.45*Math.sqrt(Math.max(0,1-t*t))+1.71*(1-Math.abs(t))**6;
  const root=p(0,17.886,0);
  const piece=(a,b,i,face,size,base)=>{
    const [x,y,z]=a,[X,Y,Z]=b;
    const A=p(x,y,z),C=p(X,Y,Z);
    B.tri(root,A,C,cap,.877+.168*Math.cos(.253*i)+.053*(i%2));
    if(face){
      B.quad(A,C,p(X,Y-size,Z),p(x,y-size,z),white);
      B.quad(p(x,y-size,z),p(X,Y-size,Z),p(X,Y-size,Z-base),p(x,y-size,z-base),shadow,'',.775);
    }
    if(q&&i%2===0)B.rod(root,A,.021,seams,4);
  };
  for(let i=0;i<n;i++){
    const t=i*2/n-1,T=(i+1)*2/n-1;
    const x=t*3.721,X=T*3.721,y=arc(t),Y=arc(T);
    piece([x,y,7.355],[X,Y,7.355],i,true,.173,.337);
    const top=12.172+3.09*Math.sqrt(Math.max(0,1-t*t));
    const end=12.172+3.09*Math.sqrt(Math.max(0,1-T*T));
    B.quad(p(t*3.52,12.3,7.09),p(T*3.52,12.3,7.09),
      p(T*3.52,Y-.04,7.09),p(t*3.52,y-.04,7.09),brick,q?'brick':'');
    if(Math.abs(x)<2.78||Math.abs(X)<2.78)
      B.quad(p(x,top,7.124),p(X,end,7.124),p(X,Y-.129,7.124),p(x,y-.129,7.124),'#c3b9a2');
  }
  if(q){
    F.plane(0,15.419,7.192,.076,.973,'#a4793c');
    F.plane(0,15.996,7.198,.546,.082,'#a4793c');
    for(let i=1;i<=5;i++)for(const d of [-1,1])
      F.disk(i*.253*d,15.377-i*i*.011,7.156,.042,'#95754a',1,5);
  }
  // Returns where the broad arm steps back, up to the nearest corner.
  for(const s of [-1,1]){
    piece([s*3.721,12.396,7.355],[s*3.716,12.396,6.536],4,true,.118,.036);
    piece([s*3.716,12.396,6.536],[s*4.974,12.396,6.536],6,true,.118,.212);
  }
  const m=n/2+1;
  const vertex=t=>{
    const y=12.396+1.062*Math.sqrt(Math.max(0,1-t*t))+.526*(1-Math.abs(t))**4;
    return [5.755+.781*t,y,5.755-.781*t];
  };
  for(let i=0;i<m;i++){
    const l=vertex(2*i/m-1),r=vertex(2*(i+1)/m-1);
    piece(l,r,i,false);
    const f=(t,h=0,o=0)=>p(t[0]-o,t[1]-h,t[2]-o);
    B.quad(f(l),f(r),f(r,.112),f(l,.112),white);
    B.quad(f(l,.112),f(r,.112),f(r,.112,.128),f(l,.112,.128),shadow);
    B.quad(p(l[0]-.087,12.31,l[2]-.087),p(r[0]-.087,12.31,r[2]-.087),
      f(r,.105,.087),f(l,.105,.087),brick);
  }
}

function tikhvinDrum(B,F,q){
  const {post,p}=F;
  const edge='#e5ded2',dark='#8f4434',red='#b15a46',gold='#eab454';
  const rot=(t,d)=>B.frame(...p(Math.sin(t)*d,0,Math.cos(t)*d),F.a+t);
  post(0,16.76,0,2.369,1.58,red,2.369,16);
  post(0,18.19,0,2.481,.135,dark,2.47,16);
  post(0,18.325,0,2.439,1.146,red,2.126,16);
  post(0,19.445,0,2.126,.297,dark,1.85,16);
  post(0,19.583,0,1.836,3.682,red,1.836,16);
  post(0,22.996,0,1.86,.122,edge,1.924,16);
  post(0,23.118,0,1.946,.223,dark,2.022,16);
  post(0,23.333,0,2.037,.148,edge,2.105,16);
  post(0,23.481,0,2.105,.111,'#816037',2.073,16);
  for(let j=0;j<8;j++){
    const t=j*Math.PI/4;
    const M=rot(t,2.266);
    parishArch(B,M,0,18.035,.069,1.476,1.389,'#904535',edge,q,.126);
    parishArch(B,M,0,18.065,.096,1.07,1.019,'#a75238','#d4c6b3',q,.135);
    const A=rot(t,1.841);
    parishArch(B,A,0,19.965,.01,.722,2.734,'#dcd3bf','#37434e',q,.079);
    if(q){
      A.plane(0,20.084,.043,.039,2.417,'#c7c7b8');
      for(const h of [20.69,21.34,22.18])A.plane(0,h,.046,.701,.039,'#e1d8cb');
    }
    const a=t+Math.PI/8;
    post(Math.sin(a)*1.842,19.731,Math.cos(a)*1.842,.117,3.297,edge,.122,6);
  }
  // Hammered, gilded scales rather than a single yellow cylinder.
  const profile=[[0,1.91],[.264,2.061],[.59,2.121],[1.04,2.086],
    [1.459,1.961],[1.821,1.742],[2.219,1.329],[2.665,.814],[3.102,.479],[3.825,.143]];
  const n=q>1?32:q?20:12;
  for(let k=1;k<profile.length;k++){
    const [y,r]=profile[k-1],[Y,R]=profile[k];
    const pt=(i,h,w)=>p(w*Math.sin(i*Math.PI*2/n),23.592+h,w*Math.cos(i*Math.PI*2/n));
    for(let i=0;i<n;i++){
      const c=Math.cos(2*Math.PI*i/n+1.197);
      const shade=.782+.36*c+.18*Math.sin(.53*i+k*.93)+.119*((k+i)%2);
      B.quad(pt(i,y,r),pt(i+1,y,r),pt(i+1,Y,R),pt(i,Y,R),
        c>.973?'#ffe89f':k<3?'#bf8730':gold,'',shade);
      if(q>1&&k>1&&k<8){
        const peak=pt(i+.5,Y,R+.004);
        for(const offset of [0,1])B.rod(pt(i+offset,y,r+.009),peak,.009,'#ae7936',4);
      }
    }
  }
  post(0,27.23,0,.127,.263,'#957031',.16,8);
  parishDome(B,F,0,27.44,0,[[0,.086],[.087,.205],[.27,.193],[.342,.091]],gold,12,true);
  // The cross reads edge-on from the road and broadside from the apse.
  const line=(u,y,v,Y,r)=>B.rod(p(0,y,u),p(0,Y,v),r,'#e0b766',6);
  line(0,27.66,0,30.42,.067);
  line(-.933,29.24,.933,29.24,.065);
  line(-.513,29.9,.513,29.9,.051);
  line(-.518,28.614,.518,28.245,.059);
  if(q)for(const d of [-1,1]){
    B.rod(p(0,28.29,0),p(0,26.143,1.283*d),.014,'#aa8d54',4);
    B.rod(p(0,28.29,0),p(1.283*d,26.143,0),.014,'#aa8d54',4);
  }
}

// The older white parish building is visible through the iron gate.
// The small blue turret stands on a projecting polygonal bay.
function tikhvinHouse(B,F,q){
  const {p,box,post}=F,white='#d2cfc0',ash='#a6a7a4',slate='#a8a9a9',ink='#354c57';
  const w=9.365,d=14.935,h=3.715;
  box(0,-.771,0,w*2,h+.771,d*2,white,'brick');
  box(0,-.623,0,w*2+.06,1.016,d*2+.027,'#776860');
  const end=(s,a)=>B.frame(...p(0,0,s*d),F.a+a);
  const win=(M,x,y)=>{
    M.box(x,y,0,1.145,1.889,.14,'#e7e5df');
    M.plane(x,y+.103,.077,1.003,1.635,ink,'window2');
    M.box(x,y-.07,.095,1.31,.108,.188,ash);
    if(q){
      M.plane(x,y+.131,.081,.044,1.503,'#e4e6d9');
      M.plane(x,y+1.328,.082,1.043,.061,'#e4e6d9');
      for(const s of [-1,0,1])M.plane(x+.262*s,y+.085,.108,.027,1.683,'#61615e');
    }
  };
  for(const s of [-1,1]){
    const M=end(s,s>0?0:Math.PI);
    for(let i=0;i<6;i++)win(M,(i-2.5)*2.65,.912);
    const side=B.frame(...p(s*w,0,0),F.a+s*Math.PI/2);
    side.plane(0,.395,.034,2*d,3.319,white,'whitewash');
    for(let i=0;i<10;i++){
      const x=(i-4.5)*2.724;
      if(s>0||x< -6||x>4.6)win(side,x,1.004);
    }
    side.box(0,3.497,0,2*d+.32,.106,.461,'#c7c6ba');
    side.box(0,3.632,0,2*d+.488,.181,.681,'#d7d4ca');
  }
  const ridge=d-w+.62,W=w+.38,D=d+.41;
  for(const s of [-1,1]){
    B.quad(p(s*W,h,-D),p(s*W,h,D),p(0,6.51,ridge),p(0,6.51,-ridge),slate,'',1.004+s*.124);
    B.tri(p(-W,h,s*D),p(W,h,s*D),p(0,6.51,ridge*s),slate,.921);
    if(q)for(let k=-13;k<=13;k++){
      const v=k*1.03,t=Math.min(1,(D-Math.abs(v))/(D-ridge));
      B.rod(p(s*W,h+.034,v),p(s*W*(1-t),h+t*(6.51-h)+.023,v),.025,'#727b7a',4);
    }
  }
  const X=-w+.427,Z=-2.41;
  for(let i=0;i<4;i++){
    const a=-(i+.5)*Math.PI/4,bay=B.frame(...p(X+3.46*Math.sin(a),0,Z+3.46*Math.cos(a)),F.a+a);
    bay.plane(0,-.18,0,2.882,4.27,white,'brick');
    win(bay,0,1.04);
    bay.box(0,3.994,0,3.04,.21,.507,'#dfdcd2');
  }
  post(X,4.064,Z,4.09,1.503,'#939a9d',.32,8);
  post(X,5.373,Z,.661,1.112,'#d9d9cc',.622,8);
  post(X,6.393,Z,.781,.138,'#235272',.78,8);
  parishDome(B,F,X,6.495,Z,[[0,.735],[.172,1.022],[.363,1.037],[.743,.54],[1.297,.113]],'#376a9a',12);
  post(X,7.701,Z,.068,.271,'#bf9650',.062,6);
  B.rod(p(X,7.92,Z),p(X,9.487,Z),.04,'#676059',5);
  B.rod(p(X,8.941,Z-.4),p(X,8.941,Z+.4),.036,'#676059',5);
}

function drawTikhvinProp(B,F,o,q,world){
  const {kind,step:L}=o;
  const {box,post,plane,p}=F;
  const ink='#282830',red='#aa4b35',slate='#4d535e',blue='#315e9d',gray='#5a5650',stone='#97908a';
  if(kind==='titTempleSolid')return;
  if(drawTikhvinGarden(B,F,o,q,world))return;
  if(kind==='titTempleStop'){
    // The highway stop faces the shopping arcade. The arched sheet only
    // curves across the depth of the shelter, staying straight along it.
    const steel='#8a9395',edge='#6a7377',white='#d4d7d4';
    box(0,-.224,0,4.307,.291,2.117,'#99988f');
    const arc=(x,i)=>p(x,2.321+.417*Math.sin(Math.PI*i/10),-1.117*Math.cos(Math.PI*i/10));
    for(let i=0;i<10;i++){
      B.quad(arc(-2.282,i),arc(2.282,i),arc(2.282,i+1),arc(-2.282,i+1),white,'',.936+.127*Math.sin(i*.27));
      if(q)for(const x of [-2.276,-.719,.719,2.276])B.rod(arc(x,i),arc(x,i+1),.027,steel,4);
    }
    for(const z of [-1.108,1.108])box(0,2.267,z,4.593,.089,.092,steel);
    box(0,.152,-.856,4.025,1.708,.072,'#b1b2ac','sidings');
    for(const h of [.147,1.856,2.052,2.296])box(0,h,-.809,4.018,.059,.063,edge);
    for(const x of [-.694,.694])box(x,.058,-.816,.066,2.312,.067,edge);
    box(.223,.436,-.415,3.01,.108,.504,'#98948b');
    box(.223,.722,-.718,3.008,.364,.074,steel);
    for(const x of [-1.054,.302,1.479])box(x,.051,-.415,.076,.427,.416,edge);
    box(-1.632,.072,-.472,.515,.354,.539,'#ac865a');
    box(-1.632,.421,-.472,.491,.024,.512,'#66543e');
    if(q){
      for(const d of [-1,1])box(-1.632+d*.322,.387,-.472,.141,.032,.529,'#c7ab81');
      for(let j=0;j<12;j++)plane(-1.65+j*.281,1.199+.279*Math.cos(13.78*j),-.806,
        .134+.037*(j%3),.207+.027*(j%5),['#f1e4c9','#958a81','#e4dfd1','#bfa263'][j%4]);
      for(let j=0;j<3;j++)box(.223,.541,-.555+.146*j,3.021,.031,.127,'#b6b1a8');
      for(let j=0;j<2;j++)plane(.223,.826+j*.111,-.671,3.012,.013,'#79756e');
      plane(1.48,1.26,-.772,.604,.486,'white','tihSchedule');
    }
    return;
  }
  if(kind==='titTemplePanel'){
    for(const z of [-.83,.863])box(0,-.103,z,.084,2.447,.081,'#747b7b');
    for(const y of [.191,1.082,1.913,2.308])box(0,y,.009,.061,.071,1.681,'#dcded6');
    for(const y of [.262,1.153]){
      if(!o.right||y<1)box(0,y,.006,.043,.773,1.659,o.right?'#bfbdb4':'#2869a0');
    }
    return;
  }
  if(kind==='titTempleIron'||kind==='titTempleLeaf'){
    const gate=kind==='titTempleLeaf';
    const y=gate?.063:.135,h=gate?1.92:1.381;
    const edge=L/2,n=Math.max(2,Math.round(L/(q?.141:.343)));
    const slope=d=>{
      const [x,y,z]=p(d,0);
      return world.surface(x,z)-y;
    };
    const l=gate?0:slope(-edge),r=gate?0:slope(edge);
    const low=x=>y+l+(x+edge)*(r-l)/L;
    const top=x=>low(x)+h+(gate?.412*(1-x*x/(edge*edge)):0);
    for(const dy of [.09,h-.238,h-.097]){
      B.rod(p(-edge,low(-edge)+dy),p(edge,low(edge)+dy),.023,ink,4);
    }
    for(let i=0;i<n;i++){
      const x=i*L/n-edge,b=low(x),t=top(x),u=x+L/n;
      const rad=i===0?.049:q?.014:.022;
      post(x,i?b:b-.21,0,rad,t-b+(i?0:.235),ink,rad,4);
      if(gate)B.rod(p(x,t-.039),p(u,top(u)-.039),.038,ink,5);
      if(q){
        post(x,t,0,.039,.096,ink,.003,4);
        if(q>1&&(i%4===2||gate&&i%2===0))F.disk(x,b+h-.23,.028,.042,slate,1,6);
      }
    }
    return;
  }
  if(kind==='titTemplePost'){
    box(0,-.116,0,.203,2.47,.203,ink);
    box(0,2.328,0,.277,.107,.277,slate);
    post(0,2.429,0,.194,.217,ink,.009,4);
    return;
  }
  if(kind==='titTempleBed'){
    // A concrete ellipse tapers out towards the parking apron.
    const n=q?18:8;
    const ring=(j,t,y)=>p(t*L*.51*Math.cos(j*Math.PI*2/n),y,t*.673*Math.sin(j*Math.PI*2/n));
    for(let j=0;j<n;j++){
      B.quad(ring(j,1,-.114),ring(j+1,1,-.114),ring(j+1,1,.14),ring(j,1,.14),stone);
      B.quad(ring(j,1,.143),ring(j+1,1,.143),ring(j+1,.878,.143),ring(j,.878,.143),'#beb7ab');
      B.tri(p(0,.148),ring(j,.878,.14),ring(j+1,.878,.14),'#59473b',1);
    }
    const flower=['#ecaf33','#86538e','#dad8db','#e8a43d','#a05e99','#c86b34'];
    const m=q>1?55:q?25:10;
    for(let i=0;i<m;i++){
      const t=2.39996*i,r=Math.sqrt(i/m);
      const x=L*.431*r*Math.cos(t),z=.558*r*Math.sin(t),h=.21+.107*Math.cos(i*3.47);
      post(x,.123,z,.047,h,'#4c662a',.121,5);
      post(x,.123+h,z,.116,.099,flower[(i*3+Math.floor(x+4))%6],.036,5);
    }
    // Clipped oval shrubs leave the view through the middle of the gate open.
    for(let i=0;i<8;i++){
      const x=-1.42+.637*Math.sin(i),z=.371*Math.cos(i),h=1.09+.501*Math.cos(i*.94);
      post(x,.167,z,.19,h*.75,'#364c28',.346,6);
      post(x,.167+h*.75,z,.346,h*.38,'#526232',.036,6);
    }
    return;
  }
  if(kind==='titTempleGlobe'){
    post(0,-.16,0,.091,2.271,ink,.053,7);
    post(0,2.09,0,.082,.138,slate,.176,8);
    parishDome(B,F,0,2.18,0,[[0,.075],[.061,.193],[.197,.242],[.333,.191],[.423,.026]],'#eceae2',8);
    return;
  }
  if(kind==='titTempleCabin'){
    box(0,-.116,0,L,2.364,2.54,'#784637','plank');
    plane(0,.015,1.284,.872,1.985,'#472e2c');
    for(const d of [-1,1]){
      const f=B.frame(...p(1.448*d,0),F.a+d*Math.PI/2);
      f.plane(0,.604,.03,1.678,1.428,'#cbb98d');
      for(let i=-1;i<=1;i++)f.plane(i*.507,.724,.045,.434,1.187,'#eee4c6');
    }
    marketRoof(B,F,0,0,2.257,3.181,2.953,.94,blue);
    return;
  }
  if(kind==='titTempleBellPier'||kind==='titTempleBells'){
    const G=B.frame(o.x,world.ground(...o.anchor),o.z,o.a);
    if(kind==='titTempleBellPier'){
      G.box(0,-.127,0,.821,3.132,1.121,red,'brick');
      G.box(0,-.239,0,.971,.464,1.298,gray);
      G.box(0,2.858,0,.928,.165,1.226,'#cd6843');
      return;
    }
    for(let i=0;i<16;i++){
      const at=(j,r,z)=>G.p(Math.cos(j*Math.PI/16)*r,2.986+Math.sin(j*Math.PI/16)*r,z);
      for(const s of [-1,1])B.quad(at(i,1.532,s*.562),at(i+1,1.532,s*.562),at(i+1,2.342,s*.562),at(i,2.342,s*.562),red);
      for(const [r,c,w] of [[1.521,'#85432e',.567],[2.365,blue,.734]]){
        B.quad(at(i,r,w),at(i+1,r,w),at(i+1,r,-w),at(i,r,-w),c);
      }
    }
    G.box(0,4.034,0,2.68,.112,.128,ink);
    for(let j=-1;j<=1;j++){
      const x=.842*j,sz=j?.25:.417;
      parishDome(B,G,x,3.984-1.147*sz,0,[[0,sz],[.156*sz,.828*sz],[.84*sz,.618*sz],[1.216*sz,.196*sz]],'#9c7854',10);
      G.post(x,3.964-1.294*sz,0,.055,.447,ink);
      if(q)G.post(x,3.967-1.303*sz,0,sz,.037,'#e2af62');
    }
    G.post(0,5.162,0,.533,.384,red,.422,8);
    goldenFinial(B,G,0,5.478,0,.573,q);
    return;
  }
}

// Street-facing bay under a white fascia between two unequal hip roofs.
// F has its origin half-way across the footprint, with +z towards the road.
function tikhvinShop(B,F,q){
  const {p,box,plane,post}=F;
  const white='#e1ddd2',peach='#d99676',light='#eed797',green='#277951',rim='#205c44',charcoal='#353b3b';
  function hipped(x,h,w,d,r,cap,s){
    // Folded metal overhang. Its lower edge flares out beyond the brick
    // and the small flat landing on top surrounds a band of louvres.
    const corners=[[-1,1],[1,1],[1,-1],[-1,-1]].map(([i,k])=>
      [p(x+i*w*.5,h,d*.5*k),p(x+i*(w*.5-s),h+r,k*(d*.5-s))]);
    for(let i=0;i<4;i++){
      const [a,b]=corners[i],[c,e]=corners[(i+1)%4];
      B.quad(a,c,e,b,cap,'',[1.04,.89,.76,.98][i]);
      if(q)B.rod(a,b,.032,rim,5);
    }
    box(x,h-.087,0,w,.09,d,rim);
  }
  function fenestra(G,x,h,d,w,H){
    G.plane(x,h,d+.013,w+.117,H+.13,white);
    G.plane(x,h+.064,d+.023,w,H,'#ccdad7','window0',.79);
    if(!q)return;
    G.box(x,h-.016,d+.068,w+.18,.092,.218,'#ebdfcc');
    G.box(x,h+H+.064,d+.04,w+.132,.079,.14,white);
    G.plane(x,h+.1,d+.06,.041,H,white);
    if(q>1){
      for(let j=0;j<=6;j++)G.box(x+(j-3)*w/6,h+.078,d+.106,.018,H,.021,charcoal);
      for(const a of [.26,.74])G.box(x,h+a*H,d+.108,w+.054,.023,.024,charcoal);
    }
  }
  const cooling=(G,x,y)=>{
    G.box(x,y,.277,.936,.636,.463,'#cdcac1');
    G.box(x,y+.045,.505,.842,.554,.044,white);
    G.disk(x-.076,y+.325,.535,.247,'#666864',.93,16);
    G.disk(x-.076,y+.325,.541,.067,'#dbd8cb',1,12);
    if(q>1)for(let i=-5;i<=5;i++)
      G.plane(x-.076,y+.321+.043*i,.547,.486-.008*i*i,.012,white);
    for(const d of [-1,1])G.box(x-.28*d,y-.069,.235,.06,.073,.484,'#7f786b');
  };
  for(const [x,w,h,d] of [[-5.695,5.41,4.36,-1],[5.915,4.97,3.396,1]]){
    box(x,-.86,0,w,h+.86,7.82,peach);
    box(x,-.68,0,w+.048,1.02,7.865,'#854b3d');
    const side=B.frame(...p(8.4*d,0,0),F.a+d*Math.PI/2);
    if(q){
      for(let i=0;i<2;i++)plane(x+(i-.5)*w/2,.345,3.921,w/2,h-.342,peach,'brick');
      for(let i=0;i<3;i++)side.plane((i-1)*7.82/3,.347,.014,7.82/3,h-.34,peach,'brick');
      for(const e of [-1,1])plane(x+(w/2-.157)*e,.32,3.934,.314,h-.35,'#c27a5c','brick');
      for(const y of [.65,2.38,h-.48]){
        if(y>h-.38)continue;
        plane(x+(w/2-.394)*d,y,3.961,.793,.148,light,'whitewash');
        side.plane(-d*3.48,y,.032,.87,.148,light,'whitewash');
      }
    }
    for(let j=-1;j<=1;j++)fenestra(F,x+j*1.231,.911,3.944,.799,1.433);
    hipped(x,h-.104,w+.693,8.52,.724,green,.711);
    box(x,h+.581,0,w-.721,.492,7.103,'#4c4a3c');
    if(q)for(let i=-6;i<=6;i++)plane(x+(w-.86)*i/12,h+.58,3.563,.072,.46,'#825336');
    const top=h+1.141,w2=w+.116,D=7.975,H=d<0?1.638:1.425;
    marketRoof(B,F,x,0,top,w2,D,H,green);
    box(x,top-.176,0,w2+.018,.161,D+.016,rim);
    if(q){
      for(const e of [-1,1]){
        for(let i=-9;i<=9;i++)B.rod(p(x+i*w2/19,top+.012,D*.5*e),p(x,top+H+.019,0),.012,rim,4);
        for(let i=-11;i<12;i++)B.rod(p(x+w2*.5*e,top+.017,i*D/23),p(x,top+H+.019,0),.013,rim,4);
      }
    }
    if(d===1){
      // Service entrance towards the parish gate.
      side.box(-.647,.016,.079,1.73,2.347,.134,'#ded4b6');
      side.box(-.647,.094,.171,1.54,2.15,.095,rim);
      for(const e of [-1,1])side.plane(-.647+.39*e,.161,.223,.741,2.023,green,'sidings');
      side.box(-.647,.047,.345,1.814,.107,.679,'#867b71');
      if(q){
        cooling(side,1.59,2.25);
        const hood=(i,t)=>side.p(-.647-1.18*Math.cos(Math.PI*i/10),2.404+.464*Math.sin(Math.PI*i/10),t);
        for(let j=0;j<10;j++)B.quad(hood(j,.02),hood(j+1,.02),hood(j+1,1.08),hood(j,1.08),green,'',.79+.02*j);
        for(const e of [-1,1])B.rod(hood(e===1?10:0,1.08),side.p(-.647+e*1.164,1.826,.02),.033,rim);
      }
    }else{
      // The stepped service entrance looking down the lane. A high vent
      // sits above the small window to the right of the compressor.
      side.box(-1.764,.236,.062,1.214,2.258,.116,rim);
      side.plane(-1.764,.286,.127,1.101,2.121,'#959791','fluted');
      side.box(-1.315,1.227,.169,.045,.194,.071,charcoal);
      side.box(-1.764,-.274,.476,1.607,.414,.973,'#797773');
      side.box(-1.764,.138,.304,1.533,.139,.629,'#a8a298');
      fenestra(side,1.461,1.824,.036,.811,.702);
      if(q){
        cooling(side,-1.784,2.934);
        side.box(2.954,3.376,.019,.623,.525,.079,white);
        side.plane(2.954,3.396,.061,.55,.457,'#4e534e','fluted');
        for(const y of [2.763,2.875])side.box(-2.774,y,.112,2.251,.044,.051,white);
      }
    }
  }
  box(.22,-.58,-1.67,6.42,3.961,4.48,'#d4be91');
  box(.22,-.382,2.428,6.46,.468,3.75,'#ad9d85');
  box(.22,2.901,2.268,6.454,.323,4.226,'#d6d3c7');
  box(.22,3.205,2.27,6.49,.102,4.295,'#897a67');
  box(.22,2.937,4.384,6.437,.339,.111,white);
  if(q)plane(.22,2.951,4.448,6.404,.312,'#eee8df','sidings');
  for(const x of [-2.714,3.176]){
    box(x,.02,3.688,.247,3,.247,'#efddb5');
    for(const y of [.073,2.739])box(x,y,3.688,.306,.189,.312,'#c39873');
  }
  box(-1.834,.083,.614,1.418,2.43,.168,'#f1e5cc');
  plane(-1.834,.16,.71,1.244,2.29,'#3f5048');
  plane(-1.843,.826,.734,1.092,1.526,'#959e89','window5');
  box(-1.241,1.039,.769,.052,.343,.103,white);
  box(-1.837,2.573,2.232,.119,.078,3.174,'#928973');
  // Shallow curved marquee projecting at the left of the corrugated fascia.
  const bend=(i,t)=>p(-1.659+1.325*Math.sin((i-6)*.207),t,4.411+.683*Math.cos((i-6)*.207));
  for(let j=0;j<12;j++){
    B.quad(bend(j,2.697),bend(j+1,2.697),bend(j+1,3.573),bend(j,3.573),white,'tihShelf',.959+.012*j,j/12,(j+1)/12);
    B.tri(bend(j,3.573),bend(j+1,3.573),p(-1.659,3.573,4.394),white,1.1);
  }
  box(-1.659,2.698,4.429,2.442,.863,.246,white);
  plane(-3.568,2.556,3.991,1.096,.697,'white','tihBeer',1.12);
  box(3.778,.959,4.011,.646,2.036,.15,rim);
  plane(3.778,.991,4.092,.585,1.977,'white','tihSweet',1.09);
  if(q){
    for(let j=0;j<8;j++){
      F.disk(4.143+Math.cos(j*Math.PI/4)*.175,2.964+.165*Math.sin(j*Math.PI/4),4.115,.096,'#f8cb30',1.02,9);
    }
    F.disk(4.143,2.964,4.132,.128,'#b67b1f',1.01,12);
    for(const k of [-.533,2.24])for(const v of [.718,1.07])post(k,.037,v,.039,.488,charcoal);
    for(let i=0;i<3;i++){
      box(.864,.481,.697+i*.179,3.246,.077,.155,'#ab7948');
      box(.864,.682+i*.159,.699,3.272,.134,.074,'#a46b39');
    }
    for(const x of [-.552,2.264])box(x,.069,.657,.05,1.031,.057,charcoal);
    box(2.94,.165,2.02,.377,.681,.372,green);
    box(2.94,.817,2.02,.435,.048,.432,rim);
    box(2.94,.846,2.02,.349,.029,.358,'#342f28');
    plane(1.829,1.484,.591,.475,.387,'white','tihSchedule');
    plane(-1.475,1.295,.755,.273,.415,'#f4ecce');
    for(let i=0;i<3;i++)box(.478,2.859,1.246+i*1.069,1.325,.061,.166,'#ece8d9');
  }else box(.864,.224,.886,3.263,.29,.45,'#916843');
}


// Even-numbered frontages from the construction site to the narrow lane.
// Each driveway follows the bearing of its own gate. The taxi pull-out
// and the continuous pedestrian path remain on opposite sides of the road.
function detailTikhvinRow({model,site,grades,lot}){
  const {put,row,poly,fence}=lot,brick='#a5543b',light='#ddceab',slate='#6d7069',green='#2e805c';
  const blue='#31739f',silver='#a7a9a5',ox='#82343d',red='#aa3a31';
  const gable={shape:'gabled',ridge:0};
  const house=(id,tit,h,pitch,color,roof,extra={})=>{
    const f=streetFront(site,id,1),depth=streetFront(site,id,0).length;
    const sill=levelFront(f,grades,f.length*.499,-depth-.4,.31,1.67);
    model(id,{front:1,tit,depth,tikhvinRow:true,pitch,color,roof,sill,noChimney:true,
      floors:1,floorHeight:h-.45,...extra});
    return f;
  };
  const turret=house(-440,'turret',6.82,3.985,'#ddd3aa','#277862',{...gable,floors:2,floorHeight:3.186});
  // The bay has a semi-hexagonal footprint in front of the projecting gable.
  const bay=turret.length/2-1.621;
  turret.put('titTempleSolid',bay,.566,0,{step:2.68,fenceWidth:1.107});
  house(-445,'coach',3.24,2.079,'#d7cdbf','#26604f');
  house(-446,'siding',3.582,3.416,'#ded4ba','#6f4640',gable);
  house(-447,'no64',3.349,2.473,brick,'#666960');
  house(-448,'lattice',3.294,2.606,'#ac593e','#726b60');
  house(-449,'sunbeam',3.56,2.675,'#f1da97','#27895d');
  house(-450,'steel',2.815,1.646,'#968479',slate,gable);
  house(-451,'corner',3.417,2.332,'#ae5e3c','#777c78');
  house(-452,'doors',2.668,1.178,'#ad593d','#6d6963',gable);
  house(-453,'shed',2.592,1.38,light,slate);
  house(-454,'lagoon',3.31,2.466,'#69a4bb','#747271');
  house(-455,'timber',2.704,2.488,'#a8644d','#6b5650',gable);
  const fenceLine=(kind,l,b,r,f,paint,extra)=>fence(kind,l,b,r,f,{paint,fenceWidth:.085,...extra});
  const sheet=(l,b,r,f,c,x)=>fenceLine('svcSheet',l,b,r,f,c,x);
  const panel=(name,l,b,r,f,paint,extra={})=>put(name,(l+r)/2,(b+f)/2,Math.atan2(b-f,r-l),
    {paint,step:Math.hypot(r-l,f-b),fenceWidth:.124,...extra});
  const gate=(l,b,r,f,c,style='wicket')=>panel('titGate',l,b,r,f,c,{style});
  const pickets=(l,b,r,f,c)=>fenceLine('titTempleGarden',l,b,r,f,c);
  const wire=(l,b,r,f,c)=>fenceLine('titMeadowWire',l,b,r,f,c);
  // Wrought-iron railings with two large gilded gates in front of the
  // villa and its detached garage. A fresh tar apron spans both gates.
  put('titYardPump',314.13,-23.74,.117,{step:.237,fenceWidth:.251});
  put('titTempleScaffold',315.24,-32.471,.085,{step:5.76,fenceWidth:1.289});
  poly('parking',[317.68,-17.42],[318.41,-21.58],[322.37,-26.35],[324.68,-29.47],
    [339.91,-31.63],[341.6,-29.76],[343.91,-23.44],[346.32,-19.58]);
  poly('pavers',[326.24,-29.41],[327.74,-47.34],[338.21,-48.04],[340.24,-31.29]);
  const yardZ=x=>-28.59-.122*(x-319.32);
  for(const [l,r] of [[319.32,326.54],[331.49,335.1],[339.84,343.27]]){
    fenceLine('titTempleScroll',l,yardZ(l),r,yardZ(r),green);
  }
  for(const [l,r] of [[326.54,331.49],[335.1,339.84]]){
    panel('titTempleScroll',l,yardZ(l),r,yardZ(r),green,{leaves:true});
  }
  row('bush',320.44,-28.312,324.361,-28.8,.87,{height:.521,wild:true});
  sheet(343.27,yardZ(343.27),342.97,-48.19,ox);
  sheet(343.27,yardZ(343.27),352.97,-32.513,ox);
  gate(352.97,-32.513,357.21,-32.923,ox);
  sheet(357.21,-32.923,359.07,-33.108,ox,{mailbox:'#205696',mailOffset:0});
  sheet(359.07,-33.108,363.18,-33.51,ox);
  sheet(362.89,-33.482,363.34,-51.741,ox);
  // No. 64 and the smaller red cottage have independent palisades.
  pickets(363.18,-33.51,375.76,-34.64,'#b3b0a7');
  fenceLine('titYardWall',375.76,-34.64,378.035,-34.79,red);
  put('titTempleBox',377.68,-34.457,.076,{step:.396,fenceWidth:.164});
  panel('titTempleBlueGate',378.035,-34.79,382.971,-35.174,blue,{address:-447});
  fenceLine('titYardWall',382.971,-35.174,383.596,-35.241,red);
  pickets(383.596,-35.241,394.41,-36.412,'#a9aca2');
  gate(394.41,-36.412,396.06,-36.531,'#489380','panel');
  gate(396.06,-36.531,399.893,-36.92,'#74333b','panel');
  sheet(399.893,-36.92,403.077,-37.221,'#6c8177');
  put('titBench',390.87,-35.647,.11,{step:1.58,fenceWidth:.423});
  put('titTempleSale',388.069,-35.496,.104,{step:.092,fenceWidth:.119});
  for(const [x,z,r] of [[367.33,-30.89,.342],[368.47,-31.07,.359],[369.43,-31.14,.321]]){
    put('titTempleTyre',x,z,.107,{radius:r});
  }
  // The garage and two cottage gates open onto short worn tracks.
  function access(u,v,x,z){
    for(const d of [-.876,.876]){
      const mid=(x+u)/2+.076+d,b=(z+v)/2;
      poly('gravel',[u+d-.366,v],[mid-.293,b],[x+d-.47,z],[x+d+.66,z],[mid+.29,b],[u+d+.37,v]);
    }
  }
  access(380.73,-34.88,382.19,-25.94);
  access(397.56,-36.442,397.34,-28.05);
  access(417.11,-38.81,415.94,-29.7);
  access(443.67,-40.796,441.11,-33.107);
  pickets(403.077,-37.221,413.882,-38.765,'#3f8661');
  sheet(413.882,-38.765,415.02,-38.878,silver);
  gate(415.02,-38.878,419.154,-39.248,'#25745a','panel');
  sheet(419.154,-39.248,423.65,-39.483,silver);
  wire(423.65,-39.483,434.504,-39.941,'#247254');
  sheet(434.504,-39.941,437.79,-40.335,silver);
  sheet(437.79,-40.335,439.081,-40.482,'#398b80',{wicket:true,mailbox:'#245488',mailOffset:-.211});
  sheet(439.081,-40.482,442.31,-40.977,silver);
  sheet(445.69,-41.22,446.203,-46.76,'#42775e');
  put('titTempleHoop',421.22,-36.439,.439,{step:.219,fenceWidth:.201});
  put('titTempleBrush',423.609,-36.667,-.441,{step:1.751,fenceWidth:.427});
  fenceLine('titTempleX',452.51,-37.742,463.29,-36.034,'#397cad');
  fenceLine('titTempleX',452.51,-37.742,455.42,-56.42,'#397cad');
  // Return fences facing the two approaches of the lane.
  sheet(442.26,-14.77,438.36,26.541,'#864334');
  sheet(448.33,-11.537,445.207,20.47,'#366250');
  for(const [u,z,h] of [[314.35,-30.47,6.41],[341.3,-36.01,5.18],[361.29,-36.931,7.36],
    [365.876,-35.76,3.49],[374.76,-36.17,3.78],[383.86,-37.13,5.54],[393.22,-38.47,3.09],
    [401.36,-38.573,9.78],[404.07,-38.753,3.19],[420.76,-40.632,5.41],[436.5,-43.72,7.71],
    [454.21,-40.222,3.689],[461.14,-39.34,4.163],[358.31,-51.88,10.43],[377.19,-57.18,7.11]]){
    put('tree',u,z,.11*u,{wild:true,height:h});
  }
  for(const [u,v,h] of [[363.55,-32.821,1.75],[366.582,-33.09,1.231],[374.669,-33.874,2.132],
    [385.09,-35.016,1.31],[394.312,-35.719,1.073],[402.934,-36.57,1.54],
    [412.069,-37.714,1.016],[434.112,-39.037,1.51],[453.24,-38.48,2.34]]){
    put('bush',u,v,u,{height:h,wild:true});
  }
}


function drawTikhvinFace(B,F,i,L,H,bottom,q,m,{window,chimney,rod,door,arc}){
  const {p,box,plane,post}=F,r=L/2,street=i===m.front,k=m.tit,gable=m.shape==='gabled';
  const brown='#654536',ivory='#e6e1d3',dark='#36322e',cream='#d0bfa5',oxide='#9d482e';
  const garage=k==='coach'||k==='doors'||k==='steel'||k==='shed';
  const side=k==='siding',tower=k==='turret',trim=k==='sunbeam'?'#65b1ac':k==='corner'?'#82aaba':ivory;
  const wall=k==='lagoon'&&!street?'#a5563a':m.color;
  const skirt=garage?.167:side?.539:.435,wood=side||k==='timber';
  plane(0,bottom,0,L,H+.087-bottom,wall);
  if(q){
    const tiles=Math.ceil(L/(wood?5.12:3.573)),rows=wood?3:tower?2:1;
    for(let i=0;i<tiles;i++)for(let j=0;j<rows;j++){
      const span=(H-skirt)/rows;
      plane(L*((i+.5)/tiles-.5),skirt+j*span,.016,L/tiles,span+.007,wall,wood?'sidings':'brick');
    }
  }
  plane(0,bottom,.024,L,skirt-bottom,side?brown:garage?'#706455':'#7e5143');
  if(q)box(0,skirt,.035,L+.016,.065,.092,side?brown:cream);
  box(0,H-(side?.217:.082),.107,L+.168,side?.286:.156,.224,side?brown:m.roof);
  const corners=street||i===3;
  if(gable&&corners){
    const top=H+m.pitch+.063;
    B.tri(p(-r,H+.041,.014),p(r,H+.041,.014),p(0,top,.014),m.color,F.s);
    for(const d of [-1,1]){
      rod(0,top,.118,d*(r+.18),H-.062,.118,.098,side?brown:m.roof);
      if(q)rod(0,top-.189,.064,d*(r-.178),H-.047,.064,.038,ivory);
    }
    if(q&&wood)for(let y=H+.164;y<top-.224;y+=.173){
      const w=(top-y)*L/m.pitch-.23;
      if(w>0)plane(0,y,.041,w,.011,brown);
    }
    if(tower){
      F.disk(0,H+1.69,.062,.629,ivory,1,24);
      F.disk(0,H+1.69,.073,.486,'#415059',.89,24);
      box(0,H+1.218,.081,.038,.948,.018,ivory);
      box(0,H+1.666,.081,.95,.034,.018,ivory);
    }
    if(side){
      for(const x of [-.838,.838]){
        plane(x,H+.358,.049,1.08,1.182,brown);
        plane(x,H+.445,.06,.935,1.037,'#e1e3df','window6');
        box(x,H+.34,.109,1.15,.079,.159,ivory);
      }
    }
  }
  if(!gable&&q&&corners){
    const run=Math.min(m.depth,L)/2,half=r-run,h=H+m.pitch+.097;
    for(const d of [-1,1])rod(d*(r+.009),H+.074,.009,d*half,h,-run,.046,m.roof);
    if(k==='lagoon'&&street){
      const t=H+m.pitch*.715;
      B.tri(p(-.94,t,-run*.702),p(.94,t,-run*.702),p(0,h,-run*.702),'#494038',F.s);
      for(const d of [-1,1]){
        rod(0,h,-run*.702,d*.977,t,-run*.702,.046,brown);
        B.quad(p(0,h,-run*.702),p(d*.94,t,-run*.702),p(d*.94,t,-run*.736),p(0,h,-run),m.roof,'',.869);
      }
    }
    if(k!=='coach'&&k!=='shed'){
      for(let j=0;j<L/.208-1;j++){
        const x=-r+(j+1)*.208,t=Math.min(1,(r-Math.abs(x))/run);
        rod(x,H+.084,.038,x,H+.094+t*m.pitch,-run*t,.017,side?brown:m.roof);
      }
    }
  }
  if(!street){
    if(garage||k==='timber')return;
    if(q&&i!==3)for(let j=0;j<(tower?4:3);j++){
      const x=L*((j+.632)/(tower?4:3)-.51);
      window(x,.941,1.069,1.452,ivory,false,(j+2)%7);
      if(tower)window(x,4.087,1.094,1.564);
    }
    return;
  }
  if(garage){
    if(k==='shed')return;
    const w=k==='coach'?4.902:k==='doors'?2.755:3.38;
    door(0,.067,w,k==='coach'?2.564:2.234,'#9b9686',k==='coach'?'#433d39':'#225d4b');
    if(k==='coach'&&q)for(let j=0;j<16;j++)plane(0,.2+j*.144,.174,w-.095,.017,'#262826');
    return;
  }
  if(k==='timber'){
    plane(-1.417,.415,.04,1.325,2.067,'#654941');
    window(1.142,1.052,1.18,1.083,cream);
    return;
  }
  if(tower){
    // Chamfered bay with three tall round-headed lights on both floors.
    const C=-1.621;
    const corners=[[-1.681,0],[-.638,1.203],[.638,1.203],[1.681,0]];
    const cone=p(C,H+2.611,.126);
    for(let j=0;j<3;j++){
      const [x,t]=corners[j],[X,T]=corners[j+1];
      const width=Math.hypot(X-x,T-t),turn=Math.atan2(t-T,X-x);
      const face=B.frame(...p(C+(x+X)*.5,0,(t+T)*.5),F.a+turn);
      face.plane(0,bottom,0,width,H+.21-bottom,wall);
      face.plane(0,bottom,.026,width,.528-bottom,brown);
      for(const y of [.812,3.951]){
        parishArch(B,face,0,y,.036,1.019,2.427,ivory,'#384a53',q,.084);
        face.plane(0,y+.021,.072,.045,2.352,ivory);
        face.plane(0,y+1.946,.069,.936,.058,ivory);
        face.box(0,y-.103,.069,1.125,.12,.166,ivory);
      }
      for(const y of [.476,3.552,H-.081])face.box(0,y,.027,width+.091,.166,.127,ivory);
      const a=p(C+x*1.142,H+.097,t*1.176),b=p(C+X*1.142,H+.097,T*1.176);
      B.tri(a,b,cone,m.roof,.832+.126*j);
      B.rod(a,cone,.036,'#225841',4);
    }
    B.tri(cone,p(C-1.92,H+.097,0),p(C+1.92,H+.097,0),m.roof,.74);
    for(const y of [.937,4.002])for(const x of [-4.413,1.951,4.04])window(x,y,1.314,1.787,ivory,true,4);
    return;
  }
  if(side){
    for(const x of [-3.775,-1.827,2.491])window(x,1.178,x>0?1.962:1.214,1.41,ivory,false,x>0?3:2);
    for(const d of [-1,1])box(d*(r-.078),skirt,.067,.148,H-.672,.131,brown);
    return;
  }
  chimney(-1.914,-3.393,m.pitch+.705,oxide);
  if(k==='lagoon'||k==='corner'||k==='sunbeam'||k==='no64'){
    const xs=k==='lagoon'?[-2.514,-.95,.95,2.514]:k==='no64'?[-3.559,-1.234,1.273,3.59]:k==='sunbeam'?[-3.718,-1.129,2.847]:[-.233*L,.211*L];
    for(const [j,x] of xs.entries()){
      const w=k==='lagoon'?.893:k==='no64'?1.099:k==='sunbeam'&&j===2?2.135:1.415;
      window(x,.934,w,1.546,ivory,true,(j*2+3)%7);
      if(q&&k!=='corner'){
        for(const d of [-1,1]){
          const u=x+d*(w/2+.189);
          box(u,.792,.084,.173,1.848,.102,trim);
          box(u,2.514,.067,.217,.234,.142,ivory);
          if(q>1)for(let j=0;j<4;j++)F.disk(u,.904+j*.48,.142,.043,ivory,.947,7);
        }
        box(x,2.69,.117,w+.65,.113,.154,ivory);
        if(k==='sunbeam'||k==='lagoon')arc(x,2.796,.115,w*.628,.153,ivory);
      }
    }
    if(k!=='no64')for(const d of [-1,1]){
      box(d*(r-.15),skirt,.036,.311,H-.471,.079,trim);
      if(q&&k==='corner')for(let j=0;j<7;j++)
        box(d*(r-.201),skirt+.21+j*.381,.084,.413,.18,.076,trim);
    }
  }else if(k==='lattice'){
    for(const x of [-3.73,-1.825])window(x,.978,1.126,1.408,cream,true,3);
    plane(2.132,.478,.045,4.742,2.503,'#966f55','sidings');
    for(let j=0;j<6;j++)plane(.31+.733*j,1.136,.064,.694,1.559,'#cad7ce','window3');
    if(q){
      for(let j=0;j<=6;j++)box(-.047+j*.734,1.103,.122,.057,1.663,.088,cream);
      for(const y of [1.117,2.284,2.73])box(2.149,y,.125,4.435,.063,.085,cream);
    }
    box(2.151,2.947,.236,4.896,.128,.541,'#645a53');
  }
  if(q&&['sunbeam','corner','lattice'].includes(k)){
    const x=r-1.775,y=H+m.pitch+2.956;
    rod(x,H-.121,-1.581,x,y,-1.581,.023,dark);
    rod(x-.845,y,-1.683,x+.845,y,-1.48,.021,dark);
    for(let j=0;j<9;j++){
      const a=x+(j-4)*.187;
      rod(a,y+.017,-2.163+j*.052,a,y+.017,-1.11+j*.017,.011,dark);
    }
    for(const d of [-1,1])rod(x,y-.88,-1.581,x+3.066*d,H+.091,-1.681,.007,dark);
  }
}


// Detail the yards facing the church independently of the cast iron of
// the parish. Openwork needs to follow the slope at both ends of a panel.
function drawTikhvinGarden(B,F,o,q,world){
  const k=o.kind.slice('titTemple'.length),L=o.step;
  if(!['Scaffold','Scroll','Garden','Box','BlueGate','Sale','Tyre','Hoop','Brush','X'].includes(k))return false;
  const {p,box,plane,post}=F,paint=o.paint,white='#e1ddd2',ink='#2e3031',gold='#c4a058';
  const base=world.surface(o.x,o.z);
  const relief=x=>{const [u,,v]=p(x,0);return world.surface(u,v)-base};
  const rod=(x,y,v,X,Y,V,r,c)=>B.rod(p(x,y,v),p(X,Y,V),r,c,5);
  const r=L/2;
  if(k==='Scaffold'){
    for(let i=0;i<4;i++){
      const x=-r+i*L/3;
      for(const d of [-1,1])box(x,-.211,d*.589,.081,4.841,.071,'#735142');
      for(const y of [.244,2.1,4.143])box(x,y,0,.071,.104,1.311,'#7f7062');
    }
    for(const y of [.327,2.218,4.249]){
      box(0,y,-.177,L,.11,.785,'#8e7965');
      box(0,y,.582,L,.108,.073,'#85533d');
    }
    for(const d of [-1,1])rod(0,.248,.592,r*d,4.203,.592,.056,'#9b7958');
  }
  if(k==='Scroll'){
    const gate=o.leaves,flat=gate?.218:.434,metal='#2c2d28',n=Math.ceil(L/(q?.143:.291));
    const top=x=>1.961+relief(x)+(gate?.317*(1-x*x/(r*r)):0);
    for(const d of [-1,1]){
      const x=(r-.064)*d,b=relief(x),c=gate?'#454238':metal;
      box(x,b-.239,0,.151,2.35,.157,c);
      box(x,b+2.057,0,.181,.113,.183,metal);
      post(x,b+2.15,0,.078,.164,gold,.009,5);
      if(gate)box(.036*d,-.02,0,.066,top(0)+.02,.08,metal);
    }
    for(const h of [.119,flat,1.308])rod(-r,h+relief(-r),.014,r,h+relief(r),.014,.042,metal);
    for(let i=0;i<n;i++){
      const x=L*(i/n-.5),X=x+L/n,t=top(x),u=top(X),b=relief(x);
      B.quad(p(x,t-.597,-.019),p(X,u-.597,-.019),p(X,u-.027,-.019),p(x,t-.027,-.019),'#345a43','',.81);
      rod(x,t,.012,X,u,.012,.034,metal);
      rod(x,b+.059,.026,x,t+.087,.026,.027,metal);
      if(q){
        post(x,t+.037,.026,.053,.155,gold,.002,4);
        if(i%2===1)F.disk(x,t-.439,.063,.056,gold,1,7);
      }
    }
    if(q){
      // Long black stems and the metal rosettes at the centre of each leaf.
      for(const u of gate?[-L*.25,L*.25]:[0]){
        const y=relief(u)+.902;
        for(let i=0;i<8;i++){
          const a=i*Math.PI/4,b=a+Math.PI/8,t=Math.cos(a),s=Math.sin(a);
          rod(u,y,.06,u+.508*t,y+.451*s,.06,.021,gold);
          rod(u+.508*t,y+.451*s,.06,u+.222*Math.cos(b),y+.21*Math.sin(b),.06,.02,gold);
          rod(u+.222*Math.cos(b),y+.21*Math.sin(b),.06,u+.508*Math.cos(a+.785),y+.451*Math.sin(a+.785),.06,.02,gold);
        }
        F.disk(u,y,.096,.134,metal,.91,12);
        F.disk(u,y,.101,.089,gold,1,9);
      }
    }
  }
  if(k==='Garden'){
    const n=Math.max(2,Math.round(L/(q?.138:.241))),w=L/n;
    for(const h of [.192,.844])rod(-r,h+relief(-r),-.018,r,h+relief(r),-.018,.046,paint);
    box(-r,relief(-r)-.121,0,.121,1.332,.115,paint);
    for(let j=0;j<n;j++){
      const x=(j+.5)*w-r,y=relief(x),h=1.054+.017*Math.sin(x*21.6);
      box(x,y+.045,.035,w*.823,h,.043,paint);
      B.tri(p(x-w*.411,h+y+.044,.056),p(x+w*.411,h+y+.044,.056),p(x,h+y+.097,.056),paint,.91);
    }
  }
  if(k==='Box'){
    box(0,1.059,0,.374,.438,.181,'#126890');
    box(0,1.471,.004,.407,.057,.206,'#2d6c92');
    plane(0,1.386,.094,.28,.036,ink);
    box(0,.106,-.047,.063,1.156,.064,ink);
  }
  if(k==='BlueGate'){
    const cobalt='#226295',azure='#3c77a7';
    let l=-r;
    for(const [w,n] of [[1.914,2],[1.914,2],[L-3.828,1]]){
      const x=l+w/2;
      box(x,.054,0,w-.017,1.861,.074,cobalt);
      box(x,1.912,.009,w-.01,.047,.124,white);
      const width=(w-.096)/n;
      for(let j=0;j<n;j++){
        const c=l+.049+width*(j+.5),R=(width-.086)*.5;
        plane(c,.134,.043,2*R,1.641,azure);
        for(const y of [.131,1.769])box(c,y,.057,R*2,.048,.045,white);
        for(const d of [-1,1]){
          const a=c+R*d,b=a-.16*d;
          box(a,.13,.057,.041,1.684,.05,white);
          if(q){
            for(const e of [0,1]){
              const y=e?1.787:.148,t=e?-1:1;
              B.tri(p(a,y,.084),p(b,y,.084),p(a,y+.161*t,.084),white,.94);
            }
          }
        }
        if(q&&j===0)box(l+w-.137,.873,.094,.089,.147,.072,ink);
      }
      l+=w;
    }
    plane(-r+.437,1.209,.09,.402,.418,'white','64',1.239);
    for(const d of [-1,1])box(r*d,-.122,-.033,.077,2.15,.077,'#3b4341');
  }
  if(k==='Sale'){
    box(0,.088,0,.065,1.824,.062,'#755641');
    box(0,1.387,0,1.113,.578,.085,white);
    plane(0,1.451,.049,1.082,.425,'white','ПРОДАЮ',1.04);
  }
  if(k==='Tyre'){
    const R=o.radius;
    post(0,-.071,0,R,.188,'#302e2e',R,15);
    for(let j=0;j<15;j++){
      const ring=(i,w,y)=>p(w*Math.cos(i*Math.PI*2/15),y,w*Math.sin(i*Math.PI*2/15));
      B.quad(ring(j,R,.115),ring(j+1,R,.115),ring(j+1,.63*R,.136),ring(j,.63*R,.136),'#494743');
      B.quad(ring(j,.63*R,.136),ring(j+1,.63*R,.136),ring(j+1,.63*R,-.019),ring(j,.63*R,-.019),'#262423');
    }
  }
  if(k==='Hoop'){
    const steel='#63666a',rust='#a45b40';
    post(0,-.214,0,.064,3.664,steel,.047,7);
    rod(0,3.405,0,0,3.405,.783,.066,steel);
    rod(0,2.635,0,0,3.431,.676,.038,steel);
    for(const y of [2.83,3.854])box(0,y,.739,1.566,.046,.071,steel);
    for(const d of [-1,1])box(.766*d,2.864,.739,.038,.99,.071,steel);
    for(const d of [-1,1])rod(0,3.418,.679,d*.738,3.786,.735,.019,steel);
    box(0,3.008,.792,.267,.071,.156,rust);
    const rim=j=>p(.244*Math.cos(j*Math.PI/8),3.051,1.085+.244*Math.sin(j*Math.PI/8));
    for(let i=0;i<16;i++)B.rod(rim(i),rim(i+1),.018,rust,5);
  }
  if(k==='Brush'){
    for(let j=0;j<(q?37:11);j++){
      const x=Math.sin(6.91*j)*.252,t=Math.cos(j*.88),Y=.25+.22*Math.sin(3.783*j);
      const left=p(x-.848,.084,t*.306),mid=p(x,Y,-.199*t),right=p(x+.848,.135+.11*t,.296*t);
      const c=['#72573e','#937454','#5e472e'][j%3];
      B.rod(left,mid,.026,c,4);
      B.rod(mid,right,.018,c,4,.009);
    }
  }
  if(k==='X'){
    const h=relief(-r),f=relief(r);
    for(const d of [-1,1])box(d*r,-.152+relief(d*r),0,.068,1.336,.068,paint);
    for(const y of [.199,1.008]){
      rod(-r,h+y,0,r,f+y,0,.035,paint);
      rod(-r,h+y,0,r,f+1.207-y,0,.031,paint);
    }
    if(q)for(let i=1;i<12;i++){
      const u=i*L/12-r;
      rod(u,relief(u)+.166,0,u,relief(u)+1.081,0,.016,paint);
    }
  }
  return true;
}
