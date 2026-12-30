'use strict';

// The doors and the counter use one metric frame. Positive z points out to
// Michurina, positive x along the facade towards the wet drive on the right.
// Coordinates are relative to the visitor's threshold, not the roof centroid.
const streetGrill=(()=>{
  const a=Math.PI/2+.166,c=Math.cos(a),s=Math.sin(a),x=-603.945,z=1935.22;
  const point=(u,t)=>[x+c*u+s*t,z-s*u+c*t];
  const local=(X,Z)=>[(X-x)*c-(Z-z)*s,(X-x)*s+(Z-z)*c];
  const project=pts=>pts.flatMap(([u,t])=>point(u,t));
  const rect=(l,b,r,f)=>project([[l,b],[r,b],[r,f],[l,f]]);
  // The roof detection covers part of the enclosed service court. Trace its
  // open end separately and keep the shop floor walkable in both directions.
  const outline=project([[-7.6,-8.56],[-7.6,3.37],[-.78,3.37],[-.78,0],[3.32,0],
    [3.32,-8.56],[2.25,-8.56],[2.25,-12.97],[-6.43,-12.97],[-6.43,-8.56]]);
  const walls=[
    rect(-7.67,-15.69,-7.56,-8.44),rect(-7.68,-15.75,3.36,-15.623),
    rect(3.265,-15.688,3.377,-8.514),
    rect(-7.6,-8.56,3.32,-4.96),rect(-6.43,-12.97,2.25,-8.56),
    rect(-7.6,-4.97,-3.56,3.37),rect(-3.57,3.21,-.78,3.37),
    rect(-.93,1.34,-.78,3.32),rect(-.93,0,-.78,.19),
    rect(-3.58,-.16,-3.01,0),rect(-1.65,-.16,1.06,0),
    rect(-2,-.01,-.928,.323),rect(-2.154,.325,-1.272,.663),
    rect(-3.56,2.553,-1.175,3.257),
    rect(2.42,-.16,3.32,0),rect(3.16,-5.01,3.32,0),
    rect(2.37,0,2.46,1.29), // door against the right jamb
    rect(-3.56,-4.96,3.16,-2.91),rect(-3.56,-2.92,-3.12,-.35),
    rect(-.77,1.79,.255,3.37),rect(2.67,1.65,2.736,1.716)
  ];
  const indoor=(u,t)=>u>=-3.57&&u<=3.32&&t>=-3&&t<0||
    u>=-3.57&&u<-.78&&t>=0&&t<3.36;
  const [X,Z]=point(3.49,11.41);
  // Choose a clear path through the actual door from anywhere on the
  // forecourt. In particular do not cut through the timber rack, the thin
  // canopy post or the outward-opening door. Manual controls stay available.
  function route(world,p,out){
    const here=local(p.x,p.z);
    const next=out?[1.729,-.8]:[1.749,.541];
    // Exiting through the shop uses the same right-hand door, even if the
    // player has walked by hand into the side display room.
    const corners=out?
      [[-2.536,1.121],[-2.538,-.717],[-2.607,2.053],[-1.097,1.165],[-1.096,.92],
       [-1.079,2.396],[-2.878,-.752],[.224,-1.431],[1.729,-1.94]]:
      [[-1.228,3.966],[.663,3.966],[.73,1.236],[1.743,3.972],[1.742,2.27],
       [3.197,2.349],[3.174,.513],[3.121,1.492],[2.124,1.765],[2.296,2.156]];
    const t=here[1];
    const ramp=!out&&t>8.34;
    const checkpoints=[here,...corners,ramp?[1.414,7.53]:next];
    // The points are all in a single plane near the entrance. Test a
    // straight section at substeps no longer than the walking radius / 3.
    const clear=(A,B)=>{
      const dx=B[0]-A[0],dz=B[1]-A[1],n=Math.ceil(Math.hypot(dx,dz)/.08);
      for(let j=1;j<=n;j++){
        if(world.contact(...point(A[0]+dx*j/n,A[1]+dz*j/n),.244))return false;
      }
      return true;
    };
    const seen=new Set(),cost=checkpoints.map(()=>Infinity),prev=[];
    cost[0]=0;
    for(;;){
      let from=-1,best=Infinity;
      for(let i=0;i<checkpoints.length;i++){
        if(!seen.has(i)&&cost[i]<best){from=i;best=cost[i]}
      }
      if(from<0)return [];
      if(from===checkpoints.length-1)break;
      seen.add(from);
      const A=checkpoints[from];
      for(let i=1;i<checkpoints.length;i++){
        const B=checkpoints[i];
        const d=best+Math.hypot(B[0]-A[0],B[1]-A[1]);
        if(!seen.has(i)&&d<cost[i]&&clear(A,B)){cost[i]=d;prev[i]=from}
      }
    }
    const result=[];
    for(let i=checkpoints.length-1;i>0;i=prev[i])result.unshift(checkpoints[i]);
    if(ramp)result.push(next);
    if(out)result.push([1.729,1.719],[1.424,5.971]);
    else result.push([1.749,-.667],[.216,-1.046]);
    return result.map(p=>point(...p));
  }
  return {a,point,local,outline,walls,indoor,route,
    arrival:{name:'Куры гриль · Фрунзе и Мичурина',x:X,z:Z,a:a-Math.PI+Math.atan2(3.49-1.74,11.41),pitch:.035}};
})();

function detailFrunzeGrill({site,grades,stairs,model}){
  const {a,point,outline,walls}=streetGrill,anchor=point(0,0);
  const {zone,poly,rect,car,put}=site(...anchor,a);
  model(-292,{floors:1,grill:true,outline,walls,sill:anchor});
  const platform=(xs,half,profile,extra={})=>{
    const [x,z]=point(xs,0);
    return {x,z,half,a,anchor,profile,...extra};
  };
  grades.push(platform(-1.54,10.05,[[-11.74,0],[8.95,0]],{fade:5.82}));
  // Match the slab, both thresholds and the little taper in the lowered kerb.
  stairs.push(platform(-2.239,1.312,[[0,.228],[3.368,.228]]),
    platform(1.33,.732,[[7.28,.172],[8.48,0]]),
    platform(-2.14,5.46,[[-8.56,.228],[-.18,.228],[0,.204],[.22,.172],[7.28,.172],[7.55,.126],[8.46,.126],[8.63,0]]));
  zone('Куры гриль',[-7.64,-8.57],[3.39,-8.57],[3.39,7.86],[-7.64,7.86]);
  poly('gravel',[-8.18,-21.6],[-20.82,-19.45],[-20.6,6.45],[-15.46,10.07],[-8.47,9.52],[-7.43,6.92]);
  poly('gravel',[-7.82,-21.2],[4.32,-21.43],[5.41,-14.62],[3.47,-8.62],[-8.24,-9.41]);
  rect('pavers',-7.63,-8.6,3.68,7.67);
  rect('pavers',3.3,-9.04,4.23,1.89);
  rect('pavers',-28.78,-10.07,-19.73,-2.35);
  poly('puddle',[5.26,-9.34],[7.49,-9.19],[8.65,7.66],[6.42,7.51]);
  poly('puddle',[5.18,3.13],[7.65,3.56],[7.27,8.77],[4.8,8.34]);
  poly('puddle',[-13.49,-17.91],[-12.02,-15.73],[-11.55,-12.47],[-12.72,-13.02],[-13.56,-16.93]);
  poly('puddle',[-13.64,-9.4],[-12.94,-8.75],[-13.27,-4.1],[-13.37,-3.81],[-14.09,-7.31]);
  // The side window looks over a bed of mixed currant and silvery willow.
  for(let i=0;i<14;i++){
    const t=-9.56+i*1.153;
    put('bush',4.532+.195*Math.sin(i),t,.33*i,{height:.94+.63*Math.abs(Math.cos(i))+(i===10||i===11?1.265:i===13?-.74:0),wild:true,silver:i>9});
  }
  put('tree',3.73,-13.05,.636,{height:13.9});
  put('tree',4.04,-18.95,.49,{height:10.3});
  // The yard is dirt. The panel van backs up to the shop, the cream sedan
  // faces towards the courtyard. None of the traffic at the junction is parked.
  car(-9.24,.234,Math.PI-.036,'#d7cfb9','van',{grillVan:true});
  car(-10.74,-11.415,Math.PI+.054,'#d4c6a9','classic');
  car(-1.45,-17.85,1.52,'#d9d8cb','boxVan');
  // The independent kiosk has a pair of tall cabinets on its Frunze side.
  put('drinksCabinet',-27.72,-6.07,Math.PI*.5+.066,{step:.94,fenceWidth:.87,red:true});
  for(let j=0;j<20;j++){
    const u=-8.51-j*.94;
    put('vergeGrass',u,8.35+.59*Math.sin(1.71*j),j*.335,{height:.17+.12*Math.sin(4*j)});
  }
}

// Small hand-painted panels share the street atlas. One tile represents a
// repeat of four pavers, so their scale stays constant across the sloped ramp.
function paintGrillDetails({g,rect,circle,paint,reserve,text,vertical}){
  const cell=(key,w,draw)=>paint('grill'+key,w,64,draw,...reserve(w,64));
  cell('OSB',160,()=>{
    rect(0,0,160,64,'#c7a773');
    const wood=['#b39565','#d9bb89','#c19b67','#d1ad75','#dfbe8d','#a88456','#d8b27f'];
    let state=966;
    const random=()=>((state=(state*16807)%2147483647)/2147483647);
    for(let i=0;i<4650;i++){
      const x=random()*160,y=random()*64,a=random()*Math.PI,w=random()*3+.6;
      g.fillStyle=wood[i%wood.length];
      g.save();g.translate(x,y);g.rotate(a);
      g.beginPath();g.moveTo(-w,-.6);g.lineTo(w,.2);g.lineTo(.11,.97);g.lineTo(-w+.4,.3);
      g.fill();g.restore();
    }
  });
  cell('Hex',112,()=>{
    rect(0,0,112,64,'#736d67');
    for(let row=-1;row<=3;row++)for(let col=-1;col<=5;col++){
      const x=2+27*(col+(row%2)*.5),y=2+row*15;
      g.beginPath();
      for(let j=0;j<6;j++){
        const a=j*Math.PI/3;
        g.lineTo(x+15.02*Math.sin(a),y+9.47*Math.cos(a));
      }
      g.closePath();
      g.fillStyle=['#b7b0a7','#b0a9a0','#b1aba0','#aca69c','#b4aca0'][(row+col*4+10)%5];g.fill();
      g.strokeStyle='#8c8376';g.lineWidth=.5;g.stroke();
    }
  });
  cell('Iron',192,()=>{
    for(let j=0;j<16;j++){
      rect(j*12,0,12,64,'#f8f2e9');rect(j*12,0,4,64,'#dacdbe');
      rect(j*12+4,0,4,64,'#e1d8ce');rect(j*12+8,0,1.9,64,'#fdfaf7');
    }
  });
  cell('Siding',128,()=>{
    for(let j=0;j<6;j++){
      vertical(0,2+j*10,128,10,'#c2bfb3','#fdfbf4');rect(0,11+j*10,128,1,'#b1ac9c');
    }
    rect(0,0,128,2,'#b1ac9c');rect(0,61,128,3,'#c4bcb0');
  });
  cell('Shop',256,()=>{
    rect(0,0,256,64,'#a22824');
    text('М А Г А З И Н',128,34,41,'#fff8df',244);
  });
  cell('Hours',64,()=>{
    rect(0,0,64,64,'#f2c24e');rect(0,0,64,15,'#972b1b');rect(0,53,64,11,'#972b1b');
    text('КУРЫ ГРИЛЬ',32,9,10,'#fff2c0',56);text('ВРЕМЯ РАБОТЫ',32,21,7,'#652e27',57);
    text('10 – 21',32,34,17,'#512622',54);text('БЕЗ ВЫХОДНЫХ',32,46,6,'#662b20',53);
    text('ДОБРО ПОЖАЛОВАТЬ',32,57,6,'#fff1c8',56);
  });
  // A small original rooster decal for the burgundy door. The address and
  // phone number from later delivery notices are deliberately omitted.
  cell('Delivery',64,()=>{
    rect(0,0,64,64,'#f5e1b5');rect(1,1,62,11,'#842532');
    text('КУРЫ ГРИЛЬ',32,7,9,'#ffecb8',59);
    const oval=(x,y,w,h,ang,color)=>{
      g.fillStyle=color;g.beginPath();g.ellipse(x,y,w,h,ang,0,Math.PI*2);g.fill();
    };
    for(let i=0;i<3;i++)oval(16+i*2,36-3*i,4,12,.87-i*.53,['#25605b','#18434a','#417162'][i]);
    rect(29,39,2,11,'#a04f1a');rect(37,39,2,11,'#a04f1a');
    rect(29,49,6,2,'#a04f1a');rect(37,49,6,2,'#a04f1a');
    oval(32,36,13,10,.21,'#ba4b23');oval(40,31,7,12,.4,'#e78a26');
    oval(29,35,9,6,.45,'#f5a735');oval(45,28,2.6,5,.3,'#b52e19');
    for(let j=0;j<3;j++)oval(40+j*4,17,2.3,j===1?4:3,.27,'#b52e19');
    oval(44,23,6,5.5,.23,'#f19925');circle(45,21,1.25,'#45221e');
    oval(51,24,4,1.6,.3,'#c45b1a');
    rect(1,53,62,10,'#842532');text('ДОСТАВКА',32,58,8,'#ffecb8',56);
  });
  cell('Fire',176,()=>{
    vertical(0,0,176,64,'#562110','#ab451c');
    for(const y of [9,31,53]){
      vertical(0,y-8,176,8,'#702914','#ff8a2c');rect(0,y,176,2,'#ffd57b');
      vertical(0,y+2,176,7,'#e26824','#792819');
    }
    for(let i=0;i<28;i++)rect(5+i*6,0,1,64,'#61271690');
  });
  cell('Tiles',128,()=>{
    rect(0,0,128,64,'#938c80');
    for(let i=0;i<8;i++)for(let j=0;j<4;j++){
      const x=2+i*15.5,y=2+j*15;
      rect(x,y,15,14.4,'#ece3cd');rect(x+1,y+1,14,13.4,(i+j*7)%11===0?'#d9d4bf':'#e9dfc9');
    }
  });
  cell('TileFloor',128,()=>{
    rect(0,0,128,64,'#868079');
    for(let i=0;i<8;i++)for(let j=0;j<4;j++){
      const x=2+i*15.5,y=2+j*15;
      rect(x,y,15,14.45,(i+j)%3?'#c9c3b9':'#beb9b2');
      rect(x,y,15,.71,'#ebe6df');
    }
  });
  cell('Menu',152,()=>{
    rect(0,0,152,64,'#3f2823');rect(3,3,146,58,'#28332e');
    text('С В Е Р Т Е Л А',76,11,11,'#f4cf90',105,'Georgia');
    rect(21,17,110,.8,'#c1a982');
    for(const [j,label] of ['Окорочок','Половинка','Целая курица'].entries()){
      text(label,59,25+j*13,10,'#f8f2df',90);text([1,2,4][j]+' мон.',118,25+j*13,10,'#f5c27b',41);
    }
  });
  cell('Name',256,()=>{
    vertical(0,0,256,64,'#932e21','#6f2018');
    rect(3,4,250,1.4,'#d79859');rect(3,58,250,1.4,'#d79859');
    text('КУРЫ ГРИЛЬ',128,33,38,'#ffecbd',223,'Georgia');
  });
}


// Custom shop shell, using the same atlas and tile draw calls as the houses.
// The timber wing, public hall and yard are distinct volumes, not a hollow
// block behind a painted door.
function drawFrunzeGrill(B,world,q){
  const {point,a}=streetGrill,base=world.ground(...point(0,0));
  const frame=(u,t,turn=0)=>{
    const [x,z]=point(u,t);
    return B.frame(x,base,z,a+turn);
  };
  const F=frame(0,0),{box,plane,p,post,disk}=F,{rod,quad,tri}=B,A=Math.PI/2;
  const white='#ede9d8',stone='#92897c',oak='#ac8857',wine='#842932',seal='#584438',
    tin='#af4837',edge='#713026',eaves='#dedbd0',chrome='#b2b5ae',H=3.046;
  function ground(l,b,r,f,y,Y=y,mat='',color='white',lum=1){
    quad(p(l,Y,f),p(r,Y,f),p(r,y,b),p(l,y,b),color,mat,lum);
  }
  function paved(l,b,r,f,y,Y=y,shade=1){
    if(q<2){ground(l,b,r,f,y,Y,'','#b1aba0');return}
    const n=Math.max(1,Math.round((r-l)/1.15)),m=Math.max(1,Math.round((f-b)/.664));
    for(let i=0;i<n;i++)for(let j=0;j<m;j++){
      ground(l+i*(r-l)/n,b+j*(f-b)/m,l+(i+1)*(r-l)/n,b+(j+1)*(f-b)/m,
        y+(Y-y)*j/m,y+(Y-y)*(j+1)/m,'grillHex','white',shade*(.964+.046*Math.sin(i+3*j)));
    }
  }
  box(-2.14,-.11,5.314,10.92,.279,3.932,stone);
  box(1.27,-.11,1.668,4.1,.279,3.424,stone);
  box(3.724,-.217,-3.18,.81,.382,9.82,stone);
  paved(-7.6,3.348,-.78,3.67,.172,.172,.755);
  paved(-7.6,3.67,-.78,7.28,.172);
  paved(-.78,3.348,3.32,7.28,.172);
  paved(-.78,-.01,3.32,.427,.172,.172,.594);
  paved(-.78,.427,3.32,1.763,.172,.172,.74);
  paved(-.78,1.763,3.32,3.35,.172,.172,.925);
  paved(3.32,-8.09,4.13,1.73,.169);
  // Hexagonal pavers, two shallow risers, a lowered strip and a scuffed kerb.
  const outer=u=>8.369-.168*u;
  // Follow the skew of the road, avoiding a sliver of grass between curbs.
  for(const [l,r] of [[-7.6,.6],[2.06,3.32]]){
    const n=Math.max(2,Math.round((r-l)/.912));
    for(let i=0;i<n;i++){
      const lo=l+(r-l)*i/n,hi=l+(r-l)*(i+1)/n;
      const back=7.28,front=x=>outer(x)-.137;
      const h=.126;
      for(let j=0;j<2;j++){
        const point=(u,k)=>p(u,h,back+(front(u)-back)*k/2);
        B.quad(point(lo,j+1),point(hi,j+1),point(hi,j),point(lo,j),'white','grillHex',.966);
      }
      if(q>0){
        const left=lo+.005,right=hi-.005;
        const tint=(i+(l>0?1:0))%2?'#dfdbd1':'#373636';
        const at=(u,off,y)=>p(u,y,outer(u)+off);
        const lip=(k,y,K,Y,shade)=>B.quad(at(left,k,y),at(right,k,y),at(right,K,Y),at(left,K,Y),tint,'',shade);
        lip(.087,-.142,.087,.113,.72);lip(.087,.113,.058,.132,.97);lip(.058,.132,-.14,.132,1);
        for(const x of [lo,hi])B.quad(at(x,-.14,-.121),at(x,.068,-.121),
          at(x,.068,.129),at(x,-.14,.129),tint,'',.85);
      }
    }
    for(const u of [l,r])quad(p(u,-.119,7.28),p(u,-.119,outer(u)-.121),p(u,.126,outer(u)-.121),p(u,.126,7.28),stone);
  }
  // Continue the painted curb past the paving into the planted corner.
  // This last, slightly skewed block meets the round kerb of the side drive.
  const final=(u,t,y)=>p(u,y,outer(u)+t);
  const lip=(k,Y,K,H,lum)=>quad(final(3.32,k,Y),final(4.397,k,Y),
    final(4.397,K,H),final(3.32,K,H),'#e1ddce','',lum);
  lip(.087,-.161,.087,.113,.72);lip(.087,.113,.058,.132,.97);lip(.058,.132,-.14,.132,1);
  quad(final(3.32,-.14,.132),final(4.397,-.14,.132),final(4.397,-.14,-.121),final(3.32,-.14,-.121),'#aaa296');
  if(q){
    // Worn top edge, a dark bed of earth with low plants under the willow.
    quad(final(3.325,-.147,.071),final(4.44,-.147,.071),p(5.413,.068,1.697),
      p(3.341,.069,1.697),'#756851');
    for(let i=0;i<45;i++){
      const u=3.474+.774*Math.abs(Math.sin(1.71*i)),t=3.012+(i*1.854)%4.432;
      const tint=['#737a39','#636631','#979548','#5d6e30'][i%4];
      for(const sign of [-1,1]){
        const tip=p(u+sign*(.103+.042*Math.sin(i)),.152+.056*Math.cos(2.4*i),t-.04);
        tri(p(u,.069,t),p(u+.041*sign,.107,t+.048),tip,tint,.97);
        tri(p(u,.069,t),p(u+.036*sign,.095,t-.047),tip,tint,.86);
      }
    }
  }
  paved(.6,7.28,2.06,8.48,.172,.003);
  for(const u of [.6,2.06]){
    rod(p(u,.152,7.28),p(u,-.011,8.48),.03,stone);
    tri(p(u,.17,7.28),p(u,-.03,7.28),p(u,.002,8.48),stone,.8);
  }
  if(q===2){
    for(let i=0;i<5;i++){
      const u=-6.813+i*.42,t=6.188+.464*Math.sin(i),w=.028+i*.009;
      ground(u-w,t-w*.58,u+w,t+w*.58,.177,.177,'','#787167');
    }
    for(let j=0;j<4;j++)box(3.968,-.148,1.989+j*1.364,.152,.284,1.356,'#938878');
  }
  // Returns and floor. Only the two doorways and the serving window pierce
  // the siding. The wing's glazing is made with actual mullions and reveals.
  box(-2.14,-.14,-4.28,10.92,.36,8.56,'#90897c');
  box(-4.19,-.14,1.681,6.82,.36,3.38,'#938679');
  box(-2.14,.201,-6.8,10.92,2.86,3.52,'#d7cdb7');
  box(-5.58,.207,-.885,4.032,2.856,8.41,'#c3a16f');
  box(-3.64,.211,-.75,.16,2.81,8.18,'#d8cbb2');
  box(-2.14,H-.098,-4.22,10.975,.149,8.584,'#b4a58c');
  const siding=(G,l,r,b,h,depth=.009)=>{
    G.plane((l+r)*.5,b,depth,r-l,h-b,'#efece6','grillSiding',G===F?.814:1);
    if(q===2)for(let y=.32;y<h-.07;y+=.16)if(y>b)G.plane((l+r)*.5,y,depth+.003,r-l,.009,'#b4aea0');
  };
  for(const [l,r] of [[-3.59,-3.01],[-1.65,1.06],[2.42,3.32]]){
    box((l+r)/2,.209,-.08,r-l,2.803,.16,white);
    siding(F,l,r,.217,H);
  }
  box(-.12,2.46,-.08,6.861,.55,.16,white);
  siding(F,-3.18,3.29,2.468,H,.016);
  box(3.238,.207,-1.47,.164,2.798,2.94,white);
  box(3.238,.207,-6.731,.164,2.798,3.658,white);
  box(3.238,.207,-3.92,.164,1.031,1.963,white);
  box(3.238,2.491,-3.92,.164,.517,1.963,white);
  const bay=frame(3.32,0,A);
  for(const [l,r,b,h] of [[0,2.94,.213,3.018],[4.9,8.56,.213,3.018],[2.94,4.9,.213,1.25],[2.94,4.9,2.471,3.018]])
    siding(bay,l,r,b,h);
  for(const t of [-.04,-8.51])
    box(3.327,.2,t,.083,2.817,.085,'#f8f6e8');
  bay.box(3.92,2.5,.063,2.156,.194,.276,'#b8b8af');
  bay.box(3.92,1.192,.04,2.041,.081,.177,white);
  for(const u of [2.945,3.424,4.229,4.89])bay.box(u,1.23,.006,.071,1.29,.155,white);
  for(const y of [1.248,1.642,2.092,2.473])bay.box(3.825,y,.01,.778,.054,.161,white);
  if(q){
    bay.box(6.654,2.211,.035,.683,.598,.103,'#858983');
    bay.box(6.654,2.337,.443,.361,.351,.853,'#878b84');
    bay.box(6.654,2.472,.813,.336,.866,.336,'#757e78');
    bay.box(6.654,3.319,.813,.404,.051,.4,chrome);
    bay.box(6.654,3.401,.813,.507,.064,.502,'#655d52');
    bay.box(6.654,2.237,.748,.416,.163,.444,'#717870');
  }
  const sheds=frame(-7.6,0,-A),nook=frame(-.78,0,A);
  function timber(G,l,r,b,h,front=0){
    const c=(l+r)/2;
    G.plane(c,b,front,r-l,h-b,'white','grillOSB');
    if(q===2){
      const n=Math.ceil((r-l)/1.8),m=Math.ceil((h-b)/.8);
      for(let i=0;i<n;i++)for(let j=0;j<m;j++)
        G.plane(l+(i+.5)*(r-l)/n,b+j*(h-b)/m,front+.004,(r-l)/n,(h-b)/m,'white','grillOSB');
      for(let i=1;i<n;i++)G.plane(l+i*(r-l)/n,b,front+.009,.009,h-b,'#8e734e');
      for(let u=l+.071;u<r;u+=.34)for(const y of [b+.049,h-.061])
        G.disk(u,y,front+.011,.011,'#7f7357',.75,5);
    }
  }
  function skirt(G,l,r,Z=0){
    const n=Math.ceil((r-l)/1.83);
    for(let j=0;j<n;j++)G.plane(l+(r-l)*(j+.5)/n,.211,Z,(r-l)/n,.754,wine,'grillIron');
    G.box((l+r)/2,.948,Z,r-l,.032,.03,'#773038');
  }
  box(-4.19,.196,3.291,6.82,2.599,.158,'#c7a576');
  timber(F,-7.6,-.78,.955,2.813,3.378);
  skirt(F,-7.6,-.78,3.382);
  timber(sheds,-.01,3.37,.955,2.813,.022);
  skirt(sheds,-.01,3.37,.026);
  siding(sheds,-8.56,-.01,.22,H,.024);
  box(-4.195,2.764,1.738,7.239,.075,3.82,'#a58453');
  box(-4.18,2.83,1.741,7.533,.048,4.004,'#623c35');
  box(-4.181,2.731,3.534,7.319,.069,.056,'#8c6835');
  for(const u of [-7.74,-.648])box(u,2.74,1.712,.055,.124,3.913,oak);
  if(q===2)for(let j=0;j<53;j++)box(j*.14-7.83,2.861,1.729,.028,.031,3.96,'#69554b');
  // Chipboard wing side: low metal sheets, three display panes and the
  // white glazed door, swung inwards against the back wall.
  box(-.856,.207,2.357,.152,.728,2.033,wine);
  box(-.856,2.179,2.357,.152,.606,2.033,'#c3a16f');
  box(-.856,2.42,.755,.152,.368,1.241,'#c3a16f');
  box(-.856,.213,.097,.152,2.231,.194,white);
  skirt(nook,-3.37,-1.346,.012);
  timber(nook,-3.37,-1.346,2.203,2.777,.006);
  for(const u of [-3.34,-2.678,-2.017,-1.351])nook.box(u,.925,0,.052,1.334,.134,white);
  for(const y of [.929,2.218])nook.box(-2.343,y,0,2.05,.05,.14,white);
  for(const u of [-1.346,-.163])nook.box(u,.21,.036,.082,2.264,.173,white);
  nook.box(-.755,2.371,.031,1.25,.092,.183,white);
  box(-1.456,.293,.277,1.084,.588,.07,'#e1dac6');
  for(const u of [-1.969,-.955])box(u,.224,.28,.072,2.132,.073,white);
  for(const y of [.255,.917,2.263])box(-1.46,y,.277,1.049,.081,.072,white);
  if(q){
    box(-1.811,1.145,.348,.04,.282,.066,chrome);
    for(const i of [0,1,2])box(-1.974+i*.26,1.187,.517,.169,.341,.11,['#7f362b','#cc8a31','#bc974d'][i]);
    box(-1.713,1.117,.508,.88,.047,.29,'#776455');
  }
  drawGrillPorch(B,F,q);
  drawGrillRoof(B,F,q);
  drawGrillYard(B,F,q);
  if(q)drawGrillRoom(B,F,frame,q);
  else{
    box(-.1,.219,-2.993,6.698,2.83,.21,'#674533');
    box(-1.45,.28,2.337,.17,2.336,1.971,'#3f3d37');
  }
}

function drawGrillPorch(B,F,q){
  const {p,box,post,plane,disk}=F;
  const wood='#a7804d',white='#e5ded2',trim='#ddd5bb',wine='#a22824',hinge='#584637';
  const ash=['#bda17c','#b99565','#bea47d','#9e8058','#ae915f'];
  // Low slatted implement stand, unpainted rails and nail heads.
  for(let i=0;i<2;i++){
    box(-.643+i*.785,.162,2.58,.113,.139,1.533,'#85653f');
    for(let j=0;j<3;j++){
      const x=-.647+i*.816,z=1.875+j*.701;
      box(x,.171,z,.081,j===2?.973:1.168,.087,ash[i+j]);
    }
    for(let j=0;j<3;j++)box(-.711+i*.942,.457+j*.219,2.589,.049,.119,1.56,ash[i+j]);
  }
  for(let j=0;j<10;j++)box(-.257,.303,1.857+j*.157,.984,.058,.143,ash[j%5]);
  for(let j=0;j<4;j++){
    box(-.274,.307+j*.191,3.351,.951,.105,.054,ash[(j+1)%5]);
    if(q===2)for(const u of [-.661,.16])disk(u,.361+j*.191,3.383,.012,hinge,1,6);
  }
  // The main timber door swings out on the right, leaving the full reveal.
  for(const x of [1.068,2.42])box(x,.208,-.061,.077,2.268,.213,'#9b7955');
  box(1.746,2.401,-.061,1.457,.093,.233,'#795337');
  box(1.743,.183,-.057,1.375,.052,.494,'#a49681');
  box(2.414,.237,.644,.068,2.141,1.278,'#5f2221');
  for(const y of [.434,1.333]){
    box(2.413,y,.636,.089,.784,1.042,'#783f2a');
    box(2.414,y+.049,.636,.102,.724,.958,'#693825');
  }
  box(2.428,1.11,1.177,.266,.06,.062,'#d8ab64');
  if(q===2){
    for(const y of [.484,1.121,2.134])post(2.414,y,.049,.028,.109,hinge);
    const poster=B.frame(...p(2.347,0,.667),F.a-Math.PI/2);
    poster.plane(0,1.294,0,.495,.536,'white','grillDelivery',1.25);
    B.rod(p(2.41,.349,1.067),p(2.55,.18,1.186),.023,hinge,6);
    post(2.552,.17,1.186,.042,.034,'#493531');
    box(-.765,2.349,.735,.226,.173,1.263,'#eee8d8');
    box(-.638,2.389,.735,.03,.067,1.218,'#c7bfad');
  }
  box(.568,1.392,.023,.55,.684,.043,hinge);
  plane(.568,1.403,.047,.534,.672,'white','grillHours',1.46);
  // Arched red valance and translucent-looking ribbed polycarbonate hood.
  const x=.987,r=1.726,Y=2.383,h=.701,T=1.71;
  const arch=(j,t,b=0)=>p(x+r*Math.cos(Math.PI*j/24),Y+h*Math.sin(Math.PI*j/24)+b,t);
  for(let j=0;j<24;j++){
    B.tri(p(x,Y,T),arch(j,T),arch(j+1,T),wine,1.088);
    B.quad(arch(j,T),arch(j,-.024),arch(j+1,-.024),arch(j+1,T),'#c3ae8a','',.82+.23*Math.sin(j/8));
    B.rod(arch(j,T),arch(j+1,T),.027,'#872721',5);
    if(q)for(const t of [.06,.856,1.638])B.rod(arch(j,t,-.028),arch(j+1,t,-.028),.02,'#8d846f',5);
  }
  box(x,2.235,T,2*r,.155,.039,wine);
  plane(x,2.783,T+.01,1.237,.231,'white','grillShop',1.086);
  for(const u of [-1.24,-1.008,-.786,-.223,0,.223,.786,1.008,1.24]){
    const y=Math.abs(u)<.3?2.667:3.006-.336*u*u;
    disk(x+u,y,T+.014,.064,'#773627',.91);
    disk(x+u,y,T+.022,.051,'#ffd77b',1.56);
    if(q)disk(x+u-.014,y+.018,T+.025,.02,'#fff2bb',2.45);
  }
  for(const u of [x-r,x+r]){
    post(u,.169,T-.03,.026,2.243,'#a9834d');
    post(u,.169,T-.03,.064,.051,'#8b7352');
    box(u,2.25,T/2,.055,.054,T,'#796740');
    if(q)for(let j=0;j<4;j++)post(u,.217+j*.548,T-.03,.028,.069,'#876a49');
  }
}


function drawGrillRoof(B,F,q){
  const {p,box}=F,red='#a34a39',ridge='#88392e',lip='#6e362d';
  const low=[[-7.99,.436],[3.714,.436],[3.714,-8.963],[-7.99,-8.963]];
  const mid=[[-5.354,-1.741],[1.984,-1.741],[1.984,-6.859],[-5.354,-6.859]];
  const apex=[-1.727,-4.239],top=5.918;
  const V=([x,z],h)=>p(x,h,z);
  const mix=(l,r,t)=>[l[0]+(r[0]-l[0])*t,l[1]+(r[1]-l[1])*t];
  const four=(v,i)=>[v[i],v[(i+1)%4]];
  box(-2.141,2.966,-4.26,11.44,.162,9.189,'#e0dbca');
  for(let i=0;i<4;i++){
    const [l,r]=four(low,i),[L,R]=four(mid,i),key=i%2;
    const A=V(l,3.126),D=V(r,3.126),C=V(R,4.04),E=V(L,4.04),P=V(apex,top);
    const tint=[1,.94,.77,.886][i];
    B.quad(A,D,C,E,red,'grillIron',tint);
    B.tri(E,C,P,red,tint);
    B.rod(A,D,.057,lip,6);B.rod(A,E,.097,ridge,6);
    B.rod(C,E,.055,ridge,6);B.rod(E,P,.079,ridge,6);
    if(!q)continue;
    // The grooves in the lower roof follow the fall, even at a cut hip.
    const n=key?76:94;
    const f=key?1:0,slope=t=>(t-l[f])/(r[f]-l[f]);
    const start=slope(L[f]),end=slope(R[f]);
    for(let j=1;j<n;j++){
      const d=j/n,v=mix(l,r,d),inset=Math.min(1,d/start,(1-d)/(1-end));
      const b=V(mix(v,[v[0]+(L[0]-l[0])*f,v[1]+(L[1]-l[1])*(1-f)],inset),3.12+inset*.914);
      if(q>1)B.rod(V(v,3.119),b,.019,j%8?'#bb5744':'#874133',4);
    }
    const N=key?46:62;
    for(let j=1;j<N;j++){
      const d=j/N,v=mix(L,R,d),at=(apex[f]-L[f])/(R[f]-L[f]);
      const k=Math.min(d/at,(1-d)/(1-at));
      const b=mix(v,apex,k);
      b[f]=v[f];
      if(q>1)B.rod(V(v,4.036),V(b,4.036+k*(top-4.04)),.017,'#be6047',4);
    }
    // Raised ornamental triangular fronts on the two public elevations.
    if(i===0){
      const front=(d,y)=>p(-1.722+d,y,-1.73);
      const w=2.301;
      B.tri(front(-w,4.021),front(w,4.021),front(0,5.854),red,tint);
      B.rod(front(0,5.856),P,.074,ridge,6);
      for(const d of [-1,1]){
        B.tri(front(w*d,4.021),P,front(0,5.854),'#983e35',tint);
        B.rod(front(w*d,4.021),front(0,5.869),.112,'#93382b',6);
      }
      if(q===2)for(let j=-18;j<=18;j++)
        B.rod(front(j*w/19,4.019),front(j*w/19,5.82-Math.abs(j)*1.8/19),.022,'#bf5a45',4);
    }
  }
}

function drawGrillYard(B,F,q){
  const {box,post,p}=F;
  const red='#812d36',wood='#a98b69',gutter='#91766b';
  box(-2.09,-.09,-10.761,8.68,2.415,4.419,wood);
  box(-2.09,2.298,-10.761,9.024,.071,4.761,'#5e3934');
  if(q)for(let i=0;i<12;i++)
    box(-6.34+.774*i,2.212,-10.746,.085,.136,4.891,'#695137');
  // Return fences with an access wicket on the Frunze side.
  for(const [x,z,X,Z] of [[-7.578,0,-7.578,-15.689],[-7.578,-15.689,3.32,-15.689],
      [3.32,-15.689,3.32,-8.03]]){
    const n=Math.ceil(Math.hypot(X-x,Z-z)/2.413);
    for(let i=0;i<n;i++){
      const point=(j,y)=>p(x+(X-x)*j/n,y,z+(Z-z)*j/n);
      B.quad(point(i,-.17),point(i+1,-.17),point(i+1,2.125),point(i,2.125),red,'grillIron');
      B.rod(point(i,2.132),point(i+1,2.132),.026,gutter);
      if(q)for(const y of [.343,1.776])B.rod(point(i,y),point(i+1,y),.027,'#794043');
      post(x+(X-x)*i/n,-.09,z+(Z-z)*i/n,.039,2.226,'#64403a');
    }
  }
  for(const z of [-6.91,-8.143])box(-7.627,-.063,z,.043,2.191,.046,'#d1b894');
  box(-7.627,2.081,-7.532,.051,.035,1.282,'#d1b894');
  box(-7.69,1.052,-6.989,.141,.029,.149,'#ded1b2');
  // The lean-to and chimney cap just rise above the yard gate.
  B.quad(p(-7.295,2.728,-2.36),p(-8.395,2.418,-2.36),p(-8.395,2.418,-6.718),p(-7.295,2.728,-6.718),red,'grillIron');
  box(-7.58,2.385,-3.727,.28,.538,.693,'#b4aea7');
  box(-7.653,2.902,-3.727,.461,.062,.77,'#685841');
}


// Fictional interior, designed to fit behind the visible opening and window.
// The worktop, oven, condiments and shelves are always in the same room.
function drawGrillRoom(B,F,frame,q){
  const {p,box,plane,post,disk}=F,{rod,quad}=B;
  const cream='#f2e7c4',red='#9b3824',wood='#79442a',dark='#31241f',metal='#aaa698',
    bright='#ebe0cd',trim='#d1a26d',charcoal='#3e332f',A=Math.PI/2;
  for(let i=0;i<5;i++)for(let j=0;j<7;j++){
    const l=-3.563+i*1.35,r=l+1.35,b=j<4?-4.98+j*1.245:(j-4)*1.088,f=b+(j<4?1.245:1.088);
    const R=j<4?r:Math.min(r,-.928);
    if(R>l)quad(p(l,.228,f),p(R,.228,f),p(R,.228,b),p(l,.228,b),bright,'grillTileFloor',1.085);
  }
  // Fill the small returns along the shared threshold without covering
  // the public path in front of the shop.
  box(-2.324,.192,-.068,1.399,.047,.317,'#b39059');
  box(-.898,.186,.765,.343,.05,1.113,'#aaa292');
  const west=frame(-3.554,0,A),east=frame(3.154,0,-A),north=frame(0,-5.005),exit=frame(0,-.166,Math.PI);
  function wall(G,l,r,b,h){
    const n=Math.ceil((r-l)/2.14),m=Math.ceil((h-b)/1.08);
    for(let i=0;i<n;i++)for(let j=0;j<m;j++){
      G.plane(l+(i+.5)*(r-l)/n,b+(h-b)*j/m,.011,(r-l)/n,(h-b)/m,cream,'grillTiles',1.24);
    }
    G.box((l+r)/2,b,.024,r-l,.092,.032,wood);
    G.plane((l+r)/2,h-.113,.022,r-l,.058,red);
  }
  wall(west,-3.25,4.96,.223,2.921);wall(east,-2.91,-.139,.223,2.921);
  wall(north,-3.54,3.133,.216,2.926);wall(exit,-1.06,1.65,.226,2.413);
  wall(exit,-3.15,-2.42,.226,2.41);wall(exit,-3.158,3.55,2.454,2.933);
  // A low floor mat and a lamp above the entrance.
  box(1.723,.231,-.638,1.428,.011,.819,'#634337');
  if(q===2)for(let k=0;k<16;k++)box(1.723,.242,-.993+k*.047,1.353,.005,.014,'#ae8055');
  for(const u of [-2.084,.364,2.376]){
    const t=u<0?1.678:-1.507,d=u<0?2.762:2.924;
    box(u,d-.087,t,.394,.091,1.329,metal);
    box(u,d-.123,t,.316,.044,1.209,'#fff5d5');
    quad(p(u-.144,d-.125,t+.598),p(u+.144,d-.125,t+.598),
      p(u+.144,d-.125,t-.598),p(u-.144,d-.125,t-.598),'#fff2c7','',2.24);
  }
  for(const x of [-3.432,-1.171,.841,2.657])box(x,2.891,-2.531,.028,.065,4.733,'#827b6e');
  // Tiled shop counter with a deep kickboard and a brass rail.
  box(-.156,.22,-3.297,6.273,1.022,.663,red);
  box(-.156,.222,-2.944,6.261,.113,.054,wood);
  box(-.156,1.185,-3.328,6.331,.069,.806,trim);
  box(-.156,1.254,-3.321,6.419,.046,.83,bright);
  for(let i=0;i<8;i++){
    const u=-2.88+i*.78;
    box(u,.352,-2.962,.72,.72,.046,'#7c3023');
    box(u,.39,-2.929,.654,.653,.031,red);
    box(u,1.075,-2.928,.021,.103,.071,trim);
  }
  box(-.16,1.116,-2.903,6.37,.032,.036,trim);
  // Three parallel spits in a reflective steel housing.
  box(.216,.227,-4.59,2.804,1.029,.786,metal);
  box(.216,1.235,-4.63,2.86,1.274,.679,charcoal);
  plane(.072,1.296,-4.258,2.411,1.153,'white','grillFire',2.04);
  for(const u of [-1.183,1.352]){
    box(u,1.236,-4.202,.154,1.284,.616,metal);
    box(u,1.26,-3.895,.049,1.243,.016,bright);
  }
  for(const y of [1.223,2.428])box(.214,y,-4.263,2.877,.086,.767,metal);
  box(.216,2.501,-4.377,3.033,.327,.868,'#a89884');
  plane(.216,2.503,-3.929,2.864,.313,'white','grillName',1.895);
  box(.116,2.407,-3.898,2.454,.022,.03,'#ffdf96');
  box(1.559,1.282,-4.2,.273,1.143,.611,'#665c50');
  for(let j=0;j<3;j++){
    const y=1.493+.354*j;
    box(1.591,y-.077,-3.878,.16,.152,.04,'#928673');
    disk(1.591,y,-3.846,.056,dark,1.1);
    disk(1.59,y+.022,-3.841,.012,cream,1.34);
    disk(1.591,y+.117,-3.866,.018,j===1?'#99c45e':'#ff7931',2);
  }
  // Small menu inside, framed notice outside the public door.
  box(-2.328,2.013,-4.157,1.632,.813,.189,wood);
  plane(-2.328,2.053,-4.054,1.529,.731,'white','grillMenu',1.96);
  box(2.396,1.243,-4.623,1.15,.082,.602,'#98816a');
  // Shelving is visible through the wing's three street panes.
  for(const x of [-3.474,-1.19])box(x,.212,2.788,.082,2.019,.087,wood);
  for(const y of [.812,1.293,1.768,2.195])box(-2.291,y,2.67,2.446,.057,.414,trim);
  west.box(1.591,.228,.201,2.526,.918,.396,wood);
  west.box(1.591,1.128,.201,2.629,.061,.434,cream);
  for(const y of [1.553,2.092])west.box(1.565,y,.185,2.57,.051,.365,trim);
  // Turret scales, embossed paper bags, wrapped flatbread and sauce bottles.
  box(1.839,1.299,-3.273,.694,.122,.494,'#b8b2a1');
  box(1.858,1.423,-3.271,.623,.085,.401,metal);
  box(2.119,1.405,-3.474,.062,.386,.068,metal);
  box(2.104,1.766,-3.483,.464,.206,.097,'#a9a491');
  box(2.104,1.794,-3.429,.403,.148,.021,'#20362a');
  for(let i=0;i<3;i++){
    const u=2.002+.096*i;
    for(const y of [1.82,1.906])box(u,y,-3.416,.056,.009,.009,'#b5e898');
    for(const x of [-.027,.027])box(u+x,1.82,-3.414,.009,.085,.008,'#a9e77d');
  }
  for(let j=0;j<6;j++){
    const u=.875+j*.073;
    box(u,1.301,-3.378,.067,.25+.012*(j%3),.302,j%2?'#b99058':'#c59f67');
    box(u,1.51,-3.377,.075,.02,.324,'#e1ba7d');
  }
  for(const k of [-1,0,1]){
    const u=2.619+.161*k;
    post(u,1.301,-3.292,.066,.235,['#a82b20','#d9942d','#f3e4c6'][k+1],.043,9);
    post(u,1.534,-3.292,.046,.074,red,.013,8);
  }
  for(const u of [-2.57,-1.809]){
    box(u,1.301,-3.346,.628,.051,.464,'#bab9af');
    for(let j=0;j<5;j++)box(u+.012*j,1.354+j*.029,-3.303,.412,.028,.248,j%2?'#e7bf7c':'#f2d394');
  }
  if(q===2){
    for(let i=0;i<23;i++){
      const c=['#b43f26','#c19536','#647648','#c69b56','#89863e'][i%5];
      const u=-3.288+(i%8)*.271,y=.869+Math.floor(i/8)*.475;
      post(u,y,2.681,.081,.224,c,.079,7);
      post(u,y+.222,2.681,.084,.03,'#ceb27d',.079,8);
      box(u,y+.047,2.762,.118,.123,.025,'#e6d3a9');
      box(u,y+.107,2.777,.089,.029,.012,c);
      const z=-(i%8)*.283-.523;
      west.post(-z,1.188+Math.floor(i/8)*.436,.197,.075,.232,c,.071,7);
      west.post(-z,1.42+Math.floor(i/8)*.436,.197,.039,.079,wood,.025,7);
    }
    for(const x of [-2.925,-1.436,.523]){
      box(x,1.295,-3.05,.026,.467,.026,metal);
      rod(p(x,1.754,-3.05),p(x,1.944,-3.378),.014,bright);
    }
    box(-1.201,1.934,-3.378,3.486,.022,.017,bright);
    box(-1.201,1.748,-3.042,3.486,.018,.017,bright);
    for(let j=0;j<2;j++)box(2.532,1.325+j*.312,-4.482,.801,.046,.491,metal);
  }
}

// The glass has no image texture. Fade from a dark view into the room to
// a strip of warmer reflected sky near the top. One draw call for all panes.
function createGrillGlass(T){
  const vertices=[],colors=[];
  function sheet(a,b,c,d,base,sky){
    for(const i of [0,1,2,0,2,3]){
      const [x,y,z]=[a,b,c,d][i],col=new T.Color(i>=2?sky:base);
      vertices.push(x-.077,y,z+4.111);
      colors.push(col.r,col.g,col.b);
    }
  }
  const grey='#20303a',light='#758282',ice='#c8dddd';
  for(const [x,t,T0,y,Y] of [[-.786,1.346,3.349,.95,2.211],[3.32,-4.889,-2.945,1.269,2.473]]){
    sheet([x,y,t],[x,y,T0],[x,Y,T0],[x,Y,t],grey,'#263b42');
    for(let i=0;i<3;i++){
      const lo=t+(T0-t)*(.041+i*.297),hi=lo+(T0-t)*.126,delta=.182;
      sheet([x+.001,y,lo],[x+.001,y,lo+.07],[x+.001,Y,hi+delta],[x+.001,Y,hi],grey,light);
    }
  }
  sheet([-1.96,.97,.278],[-.96,.97,.278],[-.96,2.27,.278],[-1.96,2.27,.278],grey,light);
  const a=-2.925,b=.523;
  // Sloped sneeze guard in front of the serving trays.
  sheet([a,1.303,-3.05],[b,1.303,-3.05],[b,1.75,-3.05],[a,1.75,-3.05],light,ice);
  sheet([a,1.75,-3.05],[b,1.75,-3.05],[b,1.944,-3.378],[a,1.944,-3.378],ice,light);
  for(const u of [-2.848,-2.714,-.257,.086]){
    const f=u<-.8?.058:.095;
    sheet([u,1.32,-3.048],[u+f,1.32,-3.048],[u+.25+f,1.75,-3.048],[u+.25,1.75,-3.048],light,'#fef4d4');
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  const m=new T.MeshBasicMaterial({transparent:true,opacity:.39,depthWrite:false,vertexColors:true,side:T.DoubleSide});
  m.forceSinglePass=true;
  return new T.Mesh(g,m);
}

// Only build one spit. Three identical racks share its geometry and rotate
// around their own horizontal axes while the visitor can actually see them.
function createStreetOven(T,palette,world){
  const B=createStreetMesh(T,palette,[]),F=B.frame(0,0,0),{p}=F;
  B.rod(p(-1.245,0),p(1.256,0),.014,'#ac9c85',7);
  function round(x,y,z,rx,ry,rz,a,tone,light=1,n=9){
    const at=(i,j)=>{
      const v=(j/6-.5)*Math.PI,u=i*2*Math.PI/n;
      const X=rx*Math.cos(u)*Math.cos(v),Y=ry*Math.sin(v);
      return p(x+X*Math.cos(a)-Y*Math.sin(a),y+Y*Math.cos(a)+X*Math.sin(a),z+rz*Math.sin(u)*Math.cos(v));
    };
    for(let j=0;j<6;j++)for(let i=0;i<n;i++){
      const m=light*(.97+.16*Math.cos(i*1.07+j*.53)+.13*Math.sin(j));
      B.quad(at(i,j),at(i+1,j),at(i+1,j+1),at(i,j+1),tone,'',m);
    }
  }
  for(let k=0;k<5;k++){
    const x=(k-2)*.469,a=k%2?-1:1;
    round(x,.008,0,.165,.112,.112,.066*a,k%2?'#d57927':'#c8651d',1.81,10);
    for(const side of [-1,1]){
      const z=side*.067;
      round(x-.088*a,.056,z,.087,.047,.046,a*.27,'#ed9332',1.81,7);
      round(x+.065*a,-.042,z,.078,.054,.049,-a*.38,'#b95317',1.87,8);
      round(x+.133*a,-.076,z,.066,.029,.031,-a*.416,'#d67522',1.63,7);
      round(x+.192*a,-.103,z,.016,.018,.018,0,'#ffdd9b',1.38,6);
      B.rod(p(x-a*.064,.029,side*.109),p(x+a*.025,.034,side*.111),.007,'#843514',4);
    }
  }
  const rack=B.finish(),{point,a}=streetGrill,stack=new T.Group();
  const [x,z]=point(.077,-4.111),y=world.ground(...point(0,0));
  stack.position.set(x,y,z);stack.rotation.y=a;
  for(let j=0;j<3;j++){
    const spit=j?rack.clone():rack;
    spit.position.y=1.493+.354*j;spit.rotation.x=j*.71;
    stack.add(spit);
  }
  const spits=stack.children.slice();
  stack.add(createGrillGlass(T));stack.visible=false;
  let time=0;
  function tick(p,dt){
    const range=Math.hypot(p.x-x,p.z-z),visible=range<69;
    const swapped=visible!==stack.visible;
    stack.visible=visible;
    if(range>15)return swapped;
    time+=dt;
    if(time<1/24&&!swapped)return false;
    for(const spit of spits)spit.rotation.x+=time*.723;
    time=0;return true;
  }
  return {stack,tick};
}


function drawGrillPanelVan(B,F,o,q){
  drawLaneVan(B,F,o,q);
  if(!q)return;
  const {p,box}=F,L=o.l/2,W=o.w/2;
  const seal='#776f63',steel='#88847b',cream='#d0c8b3';
  const rear=B.frame(...p(0,0,-L),F.a+Math.PI);
  for(const side of [-1,1]){
    const x=side*.451;
    rear.box(x,.639,.026,.85,1.486,.04,cream);
    rear.box(x,.674,.047,.769,1.391,.02,'#c7bfac');
    rear.box(x,1.079,.062,.741,.746,.018,'#d9d2c2');
    rear.box(x,.698,.06,.731,.271,.016,'#bdb5a8');
    rear.box(x,.964,.077,.694,.029,.029,steel);
    rear.box(side*.156,1.115,.086,.138,.051,.041,seal);
    for(const y of [.863,1.867])rear.box(side*.851,y,.076,.154,.059,.046,steel);
    for(const h of [.73,1.76,2.13])box(side*(W+.009),h,-.91,.039,.028,3.464,cream);
    box(side*(W+.003),1.83,-.126,.04,.113,.876,'#8e7373');
    box(side*(W+.016),.98,1.298,.035,.038,.21,seal);
    box(side*(W+.015),.543,-.15,.053,.172,4.946,'#ac9f8c');
    for(let j=0;j<9;j++){
      const y=.381+.136*Math.sin(1.25*j);
      rear.plane(side*(.174+.071*j),y,.055,.069,.055,'#615445');
    }
  }
  rear.box(0,.499,.104,.448,.129,.03,'#e1ddc7');
  for(const y of [2.148,2.259])rear.plane(0,y,.024,1.759,.029,steel);
  rear.box(0,.693,.069,.026,1.437,.034,seal);
}
