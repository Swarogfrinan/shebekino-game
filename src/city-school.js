'use strict';

// Parkovaya curves round the rink before it meets Michurina. The older
// camera positions wander off the centreline. Use the connected road survey
// for dimensions, and the views on either side for the small-scale details.
function detailParkSchool({site,grades,stairs,model}){
  const A=Math.PI/2,street=site(-390.26,1333.24,-1.7533088809550643);
  const {point,put,car,fence,poly,rect,zone,row}=street;
  const six=streetFront(site,201776785,1),three=streetFront(site,201483096,0);
  model(201776785,{schoolSite:'six',floors:5,floorHeight:3.039,color:'#d9967e',
    flatRoof:true,sill:levelFront(six,grades,six.length*.51,-9.6,4.1,4.53)});
  model(201776780,{parkYard:'brick',floors:5,color:'#eed7a2',floorHeight:3.04,
    flatRoof:true,stoops:0});
  model(201483096,{schoolSite:'three',floors:5,floorHeight:3.061,color:'#cfc8b9',
    flatRoof:true,sill:levelFront(three,grades,three.length*.508,-6.9,2.38,4.1)});
  model(201776882,{schoolSite:'nursery',floors:2,floorHeight:3.51,
    flatRoof:true,noChimney:true,color:'#ddd0aa',roof:'#857f73'});
  // This is a single relation with an interior courtyard. Both the
  // undercroft and the stepped massing use the same arch footprint.
  const entrance=streetFront(site,7919895,1);
  const axis=entrance.point(12.04,1.08);
  grades.push({x:axis[0],z:axis[1],a:entrance.a,anchor:axis,half:53.35,
    fade:14.5,profile:[[-43.17,0],[11.74,0]]});
  model(7919895,{schoolSite:'classroom',color:'#d9c9ad',roof:'#877e75',
    floors:2,floorHeight:3.814,flatRoof:true,civic:true,noChimney:true,sill:axis});
  model(1548786223,{color:'#aaa396',roof:'#838382',floorHeight:3.51,flatRoof:true,noChimney:true});
  model(1548786224,{color:'#cfbd9d',floorHeight:3.13,flatRoof:true,noChimney:true});
  raisedShop(entrance,stairs,11.99,.485,3,11.94,1.972,{rails:[]});
  raisedShop(three,stairs,three.length-4.77,.521,4,3.407,1.051,{rails:[-3.32,3.32],iron:'#5995ac'});
  raisedShop(three,stairs,three.length-19.92,.427,3,1.532,1.117,{rails:[]});
  raisedShop(six,stairs,47.51,.615,4,1.39,2.362,{rails:[-1.32,1.32]});
  // Protect the three enclosed extensions under the loggias. The open
  // entrance remains clear between the second extension and the ladder.
  for(const [x,w,depth] of [[4.92,5.18,1.54],[40.07,8.52,1.85],[69.73,6.14,1.57]])
    six.put('brickToe',x,depth*.5,0,{step:w,fenceWidth:depth});
  six.rect('pavers',31.76,-.07,52.92,5.09);
  three.rect('pavers',three.length-10.79,-.08,three.length+4.29,5.39);
  three.rect('pavers',three.length-22.11,0,three.length-17.84,5.39);
  poly('gravel',[10.21,.66],[18.83,4.49],[21.5,8.17],[8.49,2.02]);
  car(15.28,3.19,-A-.432,'#8e3b38','van');
  poly('gravel',[-40.62,97.33],[-35.52,98.33],[-34.34,121.37],[-39.15,121.01]);
  car(-37.83,102.38,A-.036,'#813534','hatch');
  car(-37.27,105.23,A+.029,'#b1b8bb','wagon');
  car(-36.71,116.49,-.398,'#e6e5db','van');
  for(const [u,v,w,h] of [[-13.7,17.91,1.52,3.12],[-26.71,37.41,.84,3.26],
    [-41.32,60.9,1.09,2.97],[-45.26,69.01,2.05,6.69],[-44.01,85.79,1.42,3.17],
    [-43.24,93.71,2.04,4.24],[-42.41,103.21,1.76,3.14],[-43.66,97.42,1.87,2.32],
    [-42.44,112.21,2.45,3.78],[-41.31,123.51,1.68,6.07],[-40.8,152.34,.83,3.14]])
    rect('puddle',u,v,u+w,v+h);
  put('yardSwitch',-51.24,53.79,A-.067,{step:1.75,fenceWidth:1.211});
  for(const [u,v,h] of [[-11.81,10.43,11.82],[-15.72,17.04,10.83],[-26.92,25.9,12.4],
    [-32.44,34.41,12],[-37.39,41.43,10.69],[-46.77,51.58,15.83],[-51.79,55.8,9.52],
    [-28.27,53,15.51],[-22.39,45.21,10.73],[-5.48,24.49,7.77],[8.72,14.87,9.01]])
    put('tree',u,v,u*.1,{height:h,birch:v>35});
  for(let i=0;i<16;i++){
    const v=72.1+i*6.315;
    if(v>111.27&&v<125||v>153.6&&v<161)continue;
    put(i===4||i===11?'poplar':'tree',-48.43+(v-67.6)*.0717,v,.476*i,
      {height:13.33+1.6*Math.cos(i),birch:i%3>0});
  }
  for(const [u,v,h] of [[-14.56,33.23,16.66],[-18.61,38.67,17.96],[-31.32,55.73,18],
    [-36.77,66.1,15.81],[-38.22,74.62,17.51],[-38.11,83.37,18.55],
    [-38.63,89.87,18.46],[-37.99,92.89,18.33],[-36.63,126.55,17.42],
    [-35.53,139.76,17.22],[-35.17,153.24,16.44],[-34.65,160.11,17.06]])
    put('poplar',u,v,.1,{height:h});
  // School plot, including the angled section around the running track.
  // Leave the two walking gates and the service lane aligned to their nodes.
  const rail=(...p)=>{for(let i=1;i<p.length;i++)
    fence('schoolRail',...p[i-1],...p[i],{fenceWidth:.085})};
  rail([176.06,68.14],[171.48,5.61],[24.91,15.83],[-.81,30.05],[-32.15,64.14],
    [-36.42,82.52],[-33.67,97.37],[-32.51,120.82],[-30.54,168.67],[81.86,158.38]);
  rail([89.51,157.73],[148.94,151.93]);
  // The gates are visible from the street, with a walk-in gap on each
  // side. Keep the vehicle gate solid, and the two walking lines clear.
  rail([83.89,158.2],[85.79,158.05],[87.67,157.88]);
  put('gatePier',83.89,158.2,.091,{step:.18,fenceWidth:.179});
  put('gatePier',87.67,157.88,.091,{step:.18,fenceWidth:.179});
  rail([152.18,151.68],[181.79,148.83],[176.48,74.35]);
  for(const [u,v] of [[81.96,158.37],[89.64,157.72],[148.94,151.93],[152.18,151.68],
    [176.06,68.14],[176.48,74.35]])put('gatePier',u,v,.091,{step:.18,fenceWidth:.179});
  put('gardenGates',-39.62,189.88,.104,{step:4.85,fenceWidth:.11});
  fence('gardenRail',-61.06,191.84,-42.08,190.106,{fenceWidth:.088});
  fence('gardenRail',-37.18,189.62,1.67,185.64,{fenceWidth:.088});
  fence('gardenRail',1.67,185.64,3.04,202.39,{fenceWidth:.088});
  model(1547887434,{store:true,shop:'ПРОДУКТЫ',front:2,floors:1,floorHeight:3.31,
    color:'#dbd7c6',flatRoof:true});
  put('tree',-52.72,192.65,.53,{willow:true,height:11.83});
  row('tree',-32.05,189.98,-1.86,187.54,6.07,{height:8.7,birch:true});
  for(const [u,v] of [[-26.37,201.87],[-51.38,216.76],[-8.26,223.31]])
    put('globe',u,v);
  // A single, low training area and an asphalt strip accompany the rink.
  const run=site(...point(17.31,142.11),-1.7533088809550643+1.637);
  for(const t of [-1.66,-.553,.553,1.66])run.rect('paint',.25,t-.034,98.55,t+.034);
  for(const x of [1.01,97.71])run.rect('paint',x,-1.66,x+.096,1.66);
  const ring=[[-5.39,138.16],[-1.85,136.28],[.02,134.37],[.97,131.08],[-2.65,93.86],
    [-4.12,92],[-6.49,90.34],[-22.73,91.18],[-24.98,92.38],[-27.03,95.46],
    [-23.92,135.17],[-22.41,137],[-20.74,138.5],[-18.21,139.49]];
  poly('sand',...ring);
  for(let j=0;j<ring.length;j++){
    const a=ring[j],b=ring[(j+1)%ring.length];
    if(j!==9)fence('rink',...a,...b,{fenceWidth:.132});
    else{
      fence('rink',...a,-25.83,110.81,{fenceWidth:.132});
      fence('rink',-25.61,113.58,...b,{fenceWidth:.132});
    }
  }
  put('iceGoal',-14.44,94.82,.076);
  put('iceGoal',-11.24,134.98,Math.PI+.076);
  for(let k=0;k<4;k++)put('gymBars',-7.71+.261*k,150.44+3.26*k,.081,{slot:k});
  for(const [u,v,t] of [[-27.3,82.72,A+.081],[7.74,79.8,-A+.081],
    [30.07,49.94,.063],[31.68,73.43,Math.PI+.063]])put('fieldHoop',u,v,t);
  // A drop-off parallel to Michurina, with the parked car facing the
  // school and the painted kerb on the outside of the sidewalk.
  car(97.51,162.06,Math.PI+.092,'#32343b','saloon');
  fence('stripeKerb',27.96,166.73,110.48,159.11);
  for(const u of [-31.2,-26.44,-19.8,-13.21,-6.22,3.27,12.83,18.6,23.12,116.3,123.4,
    132.7,143.64,159.51,172.36])
    put('poplar',u,171.67-.092*u,u*.09,{height:17.65+1.34*Math.sin(u)});
  for(let k=0;k<12;k++){
    const u=27.65+k*4.04;
    put('tree',u,147.29-.081*u,k*.17,{height:12.73+1.72*Math.sin(k*2),birch:true});
  }
  for(const [u,v,h] of [[-18.74,164.93,6.52],[7.93,157,8.59],[25.69,151.07,11.77],
    [73,152.47,7.27],[93.58,147.81,8.42],[106.76,151.6,10.06],[127.26,138.02,8.03],
    [140.46,143.84,8.91],[161.01,139.6,8.17],[172.56,129.97,6.91],[177,144.6,5.89]])
    put('tree',u,v,.04*u,{height:h,birch:v<144});
  for(const [u,v] of [[55.22,142.38],[77.83,146.62],[95.13,144.29],[120.06,142.54],
    [152.53,136.83],[162.44,112.49]])put('schoolLight',u,v,.071);
  put('twenty',19.12,178.42,-A+.091);
  put('bumpSign',110.31,170.11,-A+.091);
  // A tall curtain of trees along the quieter kindergarten side.
  for(const [u,v] of [[2.15,-19.2],[11.09,-7.42],[19.79,-2.05],[27.49,4.09],
    [37.17,4.08],[54.62,1.89],[70.06,.9],[103.03,-1.77],[130.04,-3.3],[151.57,-4.24]])
    put('tree',u,v,.17*u,{height:9+3.31*Math.cos(u),birch:u>60});
  for(let i=0;i<14;i++){
    const u=26.23+i*10.51;
    put('poplar',u,18.05-.071*u,u*.025,{height:18.97+1.31*Math.cos(i)});
    if(i%3!==1)put('tree',u+4.07,19.65-.064*u,.12*u,{height:9.51,birch:true});
  }
  const wire=(l,b,r,f)=>fence('gardenRail',l,b,r,f,{fenceWidth:.074,green:true});
  wire(42.32,3.69,93.86,.28);wire(97.42,.041,170.3,-4.78);
  wire(42.32,3.69,41.97,-31.85);wire(170.3,-4.78,166.2,-65.7);
  // The recessed entrance is between the wings. Its two stair flights
  // share a landing. There is a second, smaller service doorway on the street.
  const inside=streetFront(site,201776882,9),u=inside.length/2;
  for(const d of [-1,1])raisedShop(inside,stairs,u+d*2.114,.824,5,.962,1.637,{rails:[d*.9]});
  raisedShop(inside,stairs,u,.824,1,1.156,1.268,{run:.151,rails:[]});
  inside.put('brickToe',u,1.694,0,{step:2.28,fenceWidth:.091});
  inside.rect('pavers',u-4.48,.06,u+4.48,15.4);
  inside.rect('pavers',u-34.11,14.18,u+4.48,16.05);
  for(const d of [-1,1])for(let i=0;i<4;i++)
    inside.put('bed',u+d*4.37,5.34+i*2.049,A,{r:1.034,b:.711});
  poly('pavers',[91.88,-22.77],[95.42,-22.77],[97.36,2.88],[94.14,3.19]);
  poly('pavers',[79.22,-23.23],[115.24,-25.91],[115.61,-20.56],[79.61,-17.9]);
  for(const [u,v] of [[62.62,-20.68],[128.26,-29.68],[148.27,-13.11],[68.39,-39.7]]){
    put('tree',u,v,1.29,{height:10.73,birch:true});
    put('bush',u+2,v,.04,{height:2.24});
  }
  put('gymBars',64.36,-11.72,.086,{slot:3});
  put('gymBars',132.11,-17.36,A+.078,{slot:2});
  zone('Школа № 1',[32,108],[128,101],[133,135],[34,143]);
  zone('Детский сад № 11',[43,2.4],[169,-6.21],[166.02,-65.64],[80.19,-90.79],[42.15,-32.63]);
  poly('pavers',[58.71,121.26],[128.3,116.22],[136.41,135.44],[130.3,139.14],
    [58.91,144.91]);
  poly('pavers',[78.93,142.27],[89.19,141.59],[90.23,160.38],[80.16,161.36]);
  for(const [u,v] of [[79.17,144.63],[89.93,143.85]]){
    row('hedge',u,v,u+.841,v+12.56,1.06,{height:.51});
    for(let j=0;j<5;j++)put('bed',u+.075*j*2.71,v+2.71*j,A+.071,{r:1.348,b:.51});
  }
}


// Preserve one continuous floor slab around the courtyard. The two
// classroom bars rise above it, without filling the arch or the light well.
function drawSchoolTops(B,ring,top,q){
  function bar(i,depth,rise,length=0){
    const P=ring[i],Q=ring[(i+1)%ring.length],L=Math.hypot(Q.x-P.x,Q.y-P.y),
      len=length||L,F=B.frame(P.x,top,P.y,Math.atan2(P.y-Q.y,Q.x-P.x));
    F.box(len/2,-.08,-depth/2+.033,len,rise+.047,depth,'#d7c8ac');
    F.box(len/2,rise-.045,-depth/2,len+.169,.166,depth+.19,'#817f77');
    F.box(len/2,rise-.217,-depth/2,len+.111,.174,depth+.09,'#f1e7d4');
    const reverse=B.frame(...F.p(len,0,-depth),F.a+Math.PI);
    for(const f of [F,reverse]){
      const n=Math.max(2,Math.round(len/3.27)),w=len/n;
      for(let j=0;j<n;j++)
        schoolWindows(f,(j+.5)*w,.369,.086,w*.789,1.938,3,q,2*j+i);
    }
    for(const d of [-1,1]){
      const end=B.frame(...F.p(d<0?0:len,0,-depth/2),F.a+d*Math.PI/2);
      for(const s of [-1,1])schoolWindows(end,s*1.72,1.242,.047,2.426,.718,3,q,i+4+s);
    }
    return F;
  }
  bar(45,13.8,3.389);
  bar(30,12.113,3.291);
  bar(38,21.67,3.179,13.16);
  const a=bar(12,7.719,2.283);
  for(const x of [3.3,8.6]){
    a.box(x,2.282,-3.15,.82,1.09,.77,'#8e9193');
    a.box(x,3.27,-3.15,1.31,.182,1.31,'#646365');
  }
}

function schoolWindows(F,x,h,z,w,t,count,q,seed){
  const {plane,box}=F,white='#f3efe3';
  plane(x,h-.087,z,w+.175,t+.163,white);
  if(!q){
    plane(x,h,z+.01,w,t,'#779096');
    return;
  }
  const span=w/count;
  for(let i=0;i<count;i++){
    const u=x-w/2+span*(i+.5),n=(i*17+seed*3)%5;
    plane(u,h,z+.021,span-.071,t,['#5a7176','#67777c','#596466','#7b8d90','#8d978f'][n]);
    plane(u,h+.024,z+.027,span-.071,t*.25,'#4e6061');
    if(t>1.3)plane(u,h+t*.763,z+.032,span,.058,white);
    if(q>1&&t>1.21&&n===2)plane(u,h+t*.63,z+.035,span-.071,t*.355,'#c7c7b9');
  }
  if(q>1)box(x,h-.094,z+.05,w+.244,.091,.213,'#ece8da');
}

// The entrance band is a set of diagonals cut from the two-colour panels.
// Its axes and repeated window bays follow the actual joined façade edges.
function schoolMosaic(B,F,L){
  const {box,plane,p}=F,blue='#72919d',cream='#e7d9bd',gold='#d4b37b';
  box(0,3.64,.06,L+.18,4.35,.49,blue);
  plane(0,3.65,.325,L,4.31,blue);
  let leaf=.351;
  const strip=(x,y,b,w,t,c)=>{
    leaf+=.003;
    const vertex=(r,h)=>p(L*(x+w*r+b*h-.5),3.657+4.325*(y+t*h),leaf);
    B.quad(vertex(0,0),vertex(1,0),vertex(1,1),vertex(0,1),c,'',1.012);
  };
  strip(.001,0,.151,.064,.91,gold);
  strip(.073,0,.164,.03,.996,gold);
  strip(.277,.076,-.131,.062,.741,cream);
  strip(.272,.031,.13,.043,.764,gold);
  for(let k=0;k<4;k++){
    const t=.51+.049*k,b=t*.17;
    strip(.351+.058*k,.955+.009*k-t,b,.029,t,gold);
  }
  strip(.676,0,-.165,.095,1,cream);
  strip(.738,0,-.146,.045,.882,gold);
  strip(.83,0,-.154,.071,.94,gold);
  strip(.947,0,-.167,.052,.999,gold);
  box(0,7.94,.131,L+.26,.12,.59,'#e1ddd2');
  if(L>20)for(let j=1;j<24;j++)plane(L*(j/24-.5),3.66,.395,.012,4.259,'#948d78');
}

function drawSchoolWall(B,F,i,L,H,bottom,q,m){
  const {box,plane,p}=F,R=L*.5;
  if(m.schoolSite==='six'||m.schoolSite==='three')
    return drawParkHousing(B,F,i,L,H,bottom,q,m);
  const wing=m.schoolSite==='classroom',nursery=m.schoolSite==='nursery';
  if(!wing&&!nursery)return false;
  const concrete='#d6c9af',blue='#718697',sun='#e9b830';
  const base=(i===35||i===36||i>=46)?bottom:-1.52;
  // Jambs and soffit of the arch are handled by the footprint renderer.
  // Never run the ground-floor panels across its opening.
  plane(0,base,.063,L,H-.163-base,nursery?'#e4d7b6':concrete);
  if(base<0)plane(0,base,.078,L,.601-base,nursery?'#987466':blue);
  if(q&&L>4){
    const n=Math.round(L/1.26);
    for(let j=1;j<n;j++)plane(j*L/n-R,Math.max(.63,base),.07,.012,H-.69,'#aea58e');
    for(let f=1;f<6;f++)if(.57+f*1.18>base)plane(0,.57+f*1.18,.087,L,.021,'#b3a68e');
  }
  if(wing&&i===1){
    const l=24.193,F1=B.frame(...p(-R+l*.5,0,.036),F.a);
    // The survey has a slight kink in the middle of the entrance.
    // Back the windows with a continuous recessed wall in the first
    // facade's frame, clear of the seam on the following edge.
    box(-R+l*.5,.316,.171,l,3.349,.385,'#b9aa94');
    schoolMosaic(B,B.frame(...F1.p(0,0,.446),F.a),l);
    for(let j=0;j<=4;j++){
      const x=-R+l*j*.25;
      box(x,.33,.78,.632,3.41,.81,'#d7be94');
      box(x,.376,.783,.686,.251,.865,'#847365');
      if(j===4)continue;
      if(j===2){
        plane(x+3.01,.463,.392,5.51,2.674,'#dedfd8');
        for(let k=0;k<6;k++){
          const u=x+.79+.891*k;
          plane(u,1.33,.43,.693,1.417,k%3===0?'#344953':'#526064');
          if(q){
            box(u+.39,.51,.451,.04,2.412,.041,'#878785');
            box(u+(k%2?-.279:.279),1.31,.521,.042,.38,.102,'#b9b395');
          }
        }
        plane(x+3.08,3.137,.419,1.68,.353,'#614c40');
      }else schoolWindows(F,x+l*.125,1.049,.397,4.41,2,6,q,j*2);
    }
    return true;
  }
  if(wing&&(i===2||i===35||i===36))return true;
  if(wing&&(i===4||i===7||i===8)){
    if(i===4){
      const step=L/4;
      for(let j=0;j<4;j++){
        const x=-R+step*j;
        for(let f=0;f<2;f++)schoolWindows(F,x+step*.5,1.02+3.57*f,.105,step-.39,2.196,6,q,j+f);
        box(x+step,.488,.328,1.186,7.25,.737,sun);
        plane(x+step-.46,.69,.702,.052,6.84,'#f1ca59');
      }
    }else if(i===7){
      schoolWindows(F,0,4.56,.142,L-.49,2.204,6,q,4);
      plane(-.063,.391,.15,1.43,2.35,'#454e51');
      box(-.061,2.67,.733,2.78,.175,1.534,'#355d80');
      box(-.061,-.075,.688,2.96,.551,1.419,'#456687');
      box(-.061,-.126,1.547,3.17,.392,.464,'#466b92');
    }
    return true;
  }
  if(wing&&(i===31||i===44)){
    for(let k=0;k<2;k++)for(const d of [-1,1])
      schoolWindows(F,d*1.716,2.094+k*3.651,.131,2.473,.729,3,q,5+k+d);
    if(i===31){
      box(-3.71,.32,.201,1.486,2.25,.28,'#285579');
      box(-3.71,2.58,.77,2.92,.183,1.67,'#54759e');
      box(-3.71,-.25,.67,2.41,.619,1.32,'#6f7376');
    }
    return true;
  }
  if(wing&&(i===0||i===3||i===5||i===6||i===9||i===45)){
    if(i===45){
      for(let k=0;k<2;k++)for(let j=0;j<13;j++){
        const t=L/13;
        schoolWindows(F,(j+.5)*t-R,1.073+k*3.546,.113,t*.771,1.939,3,q,8+i+4*j+k);
      }
    }
    return true;
  }
  if(nursery&&i===9){
    for(let k=0;k<4;k++)schoolWindows(F,(k-1.5)*3.041,4.52,.118,2.526,1.965,3,q,k);
    box(.818,.792,.133,2.466,2.597,.323,'#f1ecde');
    for(const d of [-1,1]){
      const x=.821+d*.52;
      plane(x,.851,.31,.959,2.343,'#d7e1d9');
      plane(x,1.327,.322,.837,1.669,'#485758');
      box(d*3.151,.13,.887,.148,3.433,1.741,'#ddc9aa');
      schoolWindows(F,d*4.722,1.187,.125,2.041,1.837,3,q,5+d);
    }
    box(0,3.405,1.216,6.682,.228,2.659,'#e1ddc6');
    box(0,.028,1.688,2.288,.846,.16,'#853b30');
    for(const h of [1.124,1.773])box(0,h,1.711,2.301,.063,.071,'#e6e5d6');
    for(let j=0;j<=10;j++)box(.222*(j-5),.861,1.711,.033,.918,.05,'#e6e5d6');
    return true;
  }
  if(L<=3.16)return true;
  const n=Math.round(L/(nursery?3.94:3.26));
  for(let j=0;j<n;j++){
    const x=(j+.5)*L/n-R;
    for(let k=base<0?0:1;k<2;k++){
      if(nursery&&i===0&&j===4&&!k){
        box(x,.18,.091,1.56,2.432,.158,'#587588');
        box(x,2.56,.79,3.07,.177,1.71,'#64776b');
        box(x,-.25,.606,2.419,.48,1.67,'#8f897e');
        continue;
      }
      if(nursery&&j%3===1)plane(x,.67+k*3.51,.092,L/n-.14,3.149,'#ead199');
      schoolWindows(F,x,1.046+(nursery?3.41:3.62)*k,.129,Math.min(L/n-.316,nursery?2.91:2.41),
        nursery?1.79:2.049,3,q,i+k+j);
    }
  }
  return true;
}


// The two long blocks turn through nearly ninety degrees at the end of
// Parkovaya. Set shop thresholds and extensions out from each actual edge.
function drawParkHousing(B,F,i,L,H,bottom,q,m){
  const {p,box,plane}=F,R=L*.5,D=m.floorHeight,six=m.schoolSite==='six';
  const face=six?i===1:i===0,shop=!six&&face,white='#efeadd',red='#a24d3c',
    sky='#528da3',blue='#3a718b',seam='#a56a56';
  plane(0,bottom,.037,L,.607-bottom,six?'#8a6e5e':'#8c6651');
  if(q&&six){
    const n=Math.max(2,Math.round(L/3.472));
    for(let j=1;j<n;j++)plane(j*L/n-R,.69,.041,.046,H-.986,seam);
  }
  for(let f=0;f<5;f++){
    const y=.678+f*D;
    plane(0,y,.048,L,six?.061:.141,six?seam:'#b1725a');
    if(!six)plane(0,y+.211,.048,L,.076,'#b67e62');
  }
  if(L<19.1){
    const h=six?1.36:1.55;
    for(let j=0;j<2;j++){
      const x=(j-.5)*(six?4.65:3.71);
      if(six)plane(x-1.11,.694,.067,.574,H-.958,'#ecd3bb');
      for(let f=!six&&i===1?1:0;f<5;f++)
        schoolWindows(F,x,h+D*f,.107,1.321,1.417,2,q,f+j);
    }
    if(!six&&i===1){
      box(-R+3.611,-.747,.087,7.37,4.25,.213,'#e6e3d6');
      for(let j=0;j<3;j++){
        const x=-R+1.317+j*2.293;
        box(x,1.15,.202,1.773,1.594,.065,blue);
        schoolWindows(F,x,1.286,.243,1.521,1.314,2,q,j);
      }
      box(-R+3.71,3.433,.476,7.676,.271,1.186,sky);
      plane(-R+3.62,2.808,.236,2.629,.573,'white','АПТЕКА');
    }
    return true;
  }
  const spans=six?9:8,step=L/spans;
  for(let j=0;j<spans;j++){
    const x=(j+.5)*step-R;
    const columns=six?3:4,slot=step/columns;
    const balcony=six?x:x-slot*.51;
    for(let f=0;f<5;f++){
      const y=f*D;
      for(let k=0;k<columns;k++){
        const t=x+(k+.5-columns*.5)*slot;
        if(!f&&face&&((six&&[0,3,4,6].includes(j))||(shop&&t>R-22.1)))continue;
        if(f&&k===1)continue;
        if(!f&&!face&&k===1&&j%2){
          box(t,.015,.11,1.81,2.715,.29,'#77685a');
          plane(t,.073,.279,1.32,2.29,'#463f37');
          box(t,2.57,.607,2.15,.168,1.504,'#d8ceb9');
        }else schoolWindows(F,t,y+1.309,.076,k%2?1.972:1.45,1.46,k%2?3:2,q,3*j+f+k);
      }
      if(!f)continue;
      const roof=y+.556,v=(j*31+f*7+i)%9,shade=['#cfcbc0','#9e6751','#b7c5c6',
        '#dac2a0','#d3c7ba','#799cae','#c5b7a3','#bac7c7','#dbd3bc'][v];
      const w=six?3.48:3.08;
      box(balcony,roof,.6,w,.181,1.42,'#e6d9cd');
      box(balcony,roof+.146,.624,w-.066,1.104,1.261,shade);
      if(v!==4&&v!==7){
        box(balcony,roof+1.243,.604,w-.108,1.658,1.183,'#64757b');
        schoolWindows(F,balcony,roof+1.344,1.223,w-.3,1.46,5,q,v);
        if(q>1)for(const d of [-1,1])box(balcony+d*(w*.5-.09),roof+1.241,.618,.13,1.697,.057,white);
      }else{
        schoolWindows(F,balcony,roof+.26,.148,w-.51,2.197,4,q,v);
        if(q)box(balcony,roof+1.258,.687,w,.056,1.272,'#735e51');
      }
      if(q>1){
        for(let k=1;k<15;k++)plane(balcony+(k/15-.5)*(w-.07),roof+.21,1.263,.018,.961,'#867b70');
        plane(balcony,roof+1.171,1.264,w,.056,white);
      }
      if(f===4)box(balcony,roof+2.921,.64,w+.18,.176,1.548,'#cbc6bb');
    }
  }
  if(!face)return true;
  if(six){
    for(const [a,w,z,count] of [[4.92,5.18,1.54,5],[40.07,8.52,1.85,3],[69.73,6.14,1.57,3]]){
      const x=a-R,t=a>60?'#dca38b':'#dfdac8';
      box(x,-.56,z*.5,w,3.987,z,t);
      box(x,-.219,z*.5,w+.08,.761,z+.14,'#916354');
      if(q)for(let k=0;k<25;k++)plane(x,.57+k*.108,z+.011,w,.012,a>60?'#c27967':'#c6baaa');
      const span=(w-.554)/count;
      for(let j=0;j<count;j++){
        const u=x+(j+.5-count*.5)*span;
        box(u,1.119,z+.025,span-.136,1.76,.11,a===40.07?'#844931':white);
        plane(u,1.231,z+.098,span-.31,1.509,'#5a7376');
        if(q){
          plane(u,2.324,z+.109,span-.309,.047,white);
          plane(u,1.234,z+.112,.071,1.486,white);
        }
      }
      box(x,3.315,z*.5,w+.3,.143,z+.4,'#7c7568');
      if(a>60){
        for(let j=0;j<12;j++){
          const a0=j/12*Math.PI,a1=(j+1)/12*Math.PI;
          const pt=(a,y)=>p(x+w*.54*Math.cos(a),y,z+.48*Math.sin(a));
          B.quad(pt(a0,3.32),pt(a1,3.32),pt(a1,3.16),pt(a0,3.16),'#a35540','',.9);
          B.tri(p(x,3.42,z-.13),pt(a0,3.32),pt(a1,3.32),'#956252',1);
        }
      }
    }
    const a=47.51-R;
    box(a,.611,.131,1.767,2.494,.321,'#e4d6c5');
    plane(a,.623,.297,1.531,2.197,'#934533');
    box(a,2.97,1.18,4.918,.163,2.698,'#a4a39a');
    box(a,.661,.31,.043,2.11,.046,'#653522');
    for(const d of [-1,1]){
      const x=a+d*1.295;
      box(x,.619,2.156,.067,2.388,.076,'#3b5f48');
      if(q)for(let j=0;j<5;j++){
        B.rod(p(x,.628,.12+j*.326),p(x,2.96,.594+j*.326),.023,'#275e43');
        B.rod(p(x,.687+j*.404,.12),p(x,.48+j*.446,2.161),.018,'#487553');
      }
      if(q>1)for(let j=0;j<35;j++)
        F.disk(x+.16*Math.cos(j*.713),.717+.057*j,2.217+.053*Math.sin(j),.105,
          ['#558042','#8b8b34','#465635'][j%3],.8,5);
    }
  }else{
    const x=R-4.77;
    box(R-5.23,-.711,.195,10.64,1.039,.176,'#856655');
    box(R-5.176,-.747,.11,10.64,4.293,.258,'#e6e3d6');
    box(x,.52,.279,1.995,2.343,.138,blue);
    for(const d of [-1,1]){
      const t=x+3.174*d;
      box(t,1.031,.235,2.34,1.671,.08,sky);
      schoolWindows(F,t,1.164,.286,2.064,1.409,3,q,5+d);
      box(x+d*.396,.527,.344,.781,2.19,.054,'#6cacbc');
      plane(x+d*.396,1.1,.391,.68,1.49,'#485d62');
      if(q)for(let j=0;j<13;j++)plane(t+(j-6)*.161,1.172,.399,.025,1.38,'#d5dedb');
    }
    box(R-5.06,3.416,.678,10.771,.241,1.792,sky);
    plane(x,2.834,.319,3.237,.548,'white','АПТЕКА');
    plane(x+3.216,1.739,.408,1.741,.427,'white','ОПТИКА');
    plane(x+3.216,1.244,.407,1.741,.49,'white','МЫ ОТКРЫЛИСЬ!');
    for(let j=0;j<2;j++){
      const a=R-12.412-j*3.04;
      box(a,.944,.11,2.293,2.043,.101,'#8e8f87');
      if(q)for(let k=0;k<21;k++)plane(a,1+k*.088,.176,2.237,.024,'#bfb9ab');
    }
    box(R-19.92,.427,.101,1.753,2.34,.234,'#edeadd');
    plane(R-19.92,.518,.241,1.468,2.077,'#46585d');
    box(R-19.92,2.861,.729,3.541,.149,1.775,red);
    for(const d of [-1,1])B.rod(p(R-19.92+1.323*d,2.16,.11),
      p(R-19.92+1.323*d,2.86,1.44),.042,red);
  }
  return true;
}


function drawSchoolProp(B,F,o,q){
  const {p,box,plane,post}=F,{kind,step}=o;
  const dark='#3a3f3d',grey='#999c94',cream='#e9e6d9',red='#b94732',
    blue='#326891',gold='#e3b633';
  if(kind==='brickToe')return true;
  if(kind==='schoolRail'||kind==='gardenRail'||kind==='gardenGates'){
    const school=kind==='schoolRail',gate=kind==='gardenGates',W=step/2;
    const c=school?dark:o.green||gate?'#38766f':'#a85e49',h=school?1.435:gate?1.658:1.168;
    box(-W,-.269,0,.074,h+.386,.075,c);
    for(const y of [.179,h-.085])box(0,y,0,step+.011,.062,.047,c);
    if(gate){
      for(const d of [-1,1]){
        box(d*.5*W,.134,0,W-.082,h-.139,.051,'#407c97');
        box(d*.5*W,.188,0,W-.224,h-.331,.064,'#5b958c');
        box(d*.064,.077,0,.075,h,.098,blue);
      }
    }
    if(!q)return true;
    const n=Math.max(2,Math.round(step/(q>1?.194:.253))),pitch=step/n;
    for(let i=1;i<n;i++)plane(-W+pitch*i,.206,.036,.023,h-.262,school?dark:gate?blue:'#7b8981');
    if(school&&q>1){
      // Narrow iron strips preserve the view into the yard at eye level.
      const strip=(x,y,r,t,w=.012)=>{
        const a=p(x-w,y,.041),b=p(x+w,y,.041),d=p(r-w,t,.041),e=p(r+w,t,.041);
        B.quad(a,b,e,d,dark,'',.85);
      };
      for(let j=0;j<3;j++){
        const w=step/6,x=-W+w*(j*2+1);
        for(const d of [-1,1]){
          strip(x,.264,x+d*w,.701);
          strip(x,1.116,x+d*w,.701);
        }
        let last=p(x+.093,1.23,.041);
        for(let i=1;i<=8;i++){
          const a=Math.PI*i/4,t=p(x+.093*Math.cos(a),1.23+.093*Math.sin(a),.041);
          const edge=(a,r)=>p(x+r*Math.cos(a),1.23+r*Math.sin(a),.041);
          B.quad(last,t,edge(a,.071),edge(a-Math.PI/4,.071),dark,'',.85);
          last=t;
        }
      }
    }
  }else if(kind==='gatePier'){
    box(0,-.262,0,step,1.961,.179,dark);
    box(0,1.643,0,.242,.077,.246,'#646356');
    post(0,1.72,0,.155,.137,dark,.018,4);
  }else if(kind==='rink'){
    box(0,-.247,0,step+.056,1.305,.131,'#d7b87d');
    box(0,1.015,0,step+.068,.077,.159,red);
    box(0,.141,0,step+.072,.082,.14,cream);
    if(q)for(const d of [-1,0])box(d*step/2,-.103,0,.06,1.132,.151,cream);
  }else if(kind==='iceGoal'){
    for(const d of [-1,1]){
      const x=d*.918;
      post(x,-.067,0,.037,1.278,red);
      B.rod(p(x,1.193),p(x,.049,-.744),.023,cream);
      B.rod(p(x,.049),p(x,.049,-.744),.031,red);
    }
    B.rod(p(-.918,1.192),p(.918,1.192),.04,red);
    B.rod(p(-.918,.051,-.74),p(.918,.051,-.74),.036,red);
    if(q>1){
      for(let i=-6;i<7;i++)B.rod(p(.137*i,1.19),p(.137*i,.065,-.747),.006,cream,3);
      for(let i=1;i<8;i++)B.rod(p(-.912,i*.14,-.738+.091*i),p(.912,i*.14,-.738+.091*i),.006,cream,3);
    }
  }else if(kind==='gymBars'){
    const pull=o.slot===0,parallel=o.slot===1,t=pull?2.185:parallel?1.116:o.slot===3?1.63:2.116;
    if(parallel){
      for(const z of [-.3,.3]){
        for(const x of [-.879,.879])post(x,-.133,z,.046,t+.133,red);
        B.rod(p(-1.164,t,z),p(1.164,t,z),.039,blue);
      }
    }else{
      const k=o.slot===2?3:2;
      for(let j=0;j<=k;j++){
        const x=(j-k*.5)*1.177,dh=pull?.27*j:0;
        post(x,-.126,0,.049,t+.211-dh,j%2?red:blue);
        if(!j)continue;
        B.rod(p(x-1.177,t-dh),p(x,t-dh),.036,gold);
        if(!pull)for(let y=.251;y<t-.194;y+=.239)
          B.rod(p(x-1.177,y),p(x,y),.024,(j+o.slot)%2?blue:red);
      }
    }
  }else if(kind==='fieldHoop'){
    post(0,-.254,0,.084,3.519,blue);
    B.rod(p(0,2.38),p(0,3.162,.844),.051,blue);
    box(0,2.944,.838,1.747,1.099,.078,cream);
    plane(0,3.078,.896,.634,.547,red);
    plane(0,3.148,.906,.496,.415,cream);
    const pt=a=>p(.22*Math.cos(a),3.071,1.125+.22*Math.sin(a));
    for(let i=0;i<10;i++)B.rod(pt(i*.2*Math.PI),pt((i+1)*.2*Math.PI),.019,red);
  }else if(kind==='stripeKerb'){
    const t=step/3;
    for(let i=0;i<3;i++)box((i-1)*t,-.242,0,t,.35,.152,i===1?dark:cream);
  }else if(kind==='yardSwitch'){
    box(0,-.31,0,1.745,2.41,1.209,'#426889');
    box(0,2.068,0,1.921,.091,1.358,'#5e6462');
    box(0,-.193,0,1.8,.449,1.31,grey);
    for(const d of [-1,1]){
      box(.418*d,.283,.618,.765,1.697,.047,'#4579a5');
      box(.099*d,.913,.656,.049,.159,.059,'#b3b0a5');
      if(q)for(let j=0;j<6;j++)plane(.418*d,1.473+j*.061,.65,.571,.029,'#304f65');
      B.rod(p(.296*d,.181,-.679),p(.296*d,2.433,-.679),.034,dark);
    }
    for(let j=0;j<7;j++)B.rod(p(-.31,.397+j*.291,-.681),p(.31,.397+j*.291,-.681),.023,dark);
  }else if(kind==='schoolLight'){
    post(0,-.177,0,.083,3.311,dark,.041);
    post(0,-.123,0,.112,.668,'#444a46',.081);
    const arm=t=>p(.475*(1-Math.cos(t)),3.112+.495*Math.sin(t));
    for(let j=0;j<10;j++)B.rod(arm(j*Math.PI/10),arm((j+1)*Math.PI/10),.034,dark);
    B.rod(p(0,2.709),p(.429,3.576),.029,dark);
    post(.947,3.052,0,.184,.078,dark,.06,9);
    post(.947,2.63,0,.057,.118,'#eee9d9',.193,9);
    post(.947,2.748,0,.193,.151,'#f8f6df',.203,9);
    post(.947,2.899,0,.203,.157,'#fff5de',.082,9);
  }else if(kind==='bumpSign'){
    post(0,-.203,0,.039,3.121,grey);
    box(0,2.207,0,.689,.689,.039,grey);
    plane(0,2.211,.026,.683,.683,'white','hump');
  }else return false;
  return true;
}


// Paint in the entrance's own axes, including across adjacent map tiles.
function paintSchoolPlaza(ctx,cell,quality){
  if(cell.x< -650||cell.x> -522||cell.z<1230||cell.z>1443)return;
  ctx.save();
  ctx.translate(-533,1382.1);
  ctx.rotate(Math.atan2(14.6,-1.4));
  ctx.beginPath();
  ctx.moveTo(-14.69,.13);ctx.lineTo(32.4,-5.67);ctx.lineTo(50.09,1.06);
  ctx.lineTo(52.23,9.34);ctx.lineTo(-14.69,9.34);
  ctx.closePath();ctx.clip();
  ctx.fillStyle='#bab29f';ctx.fillRect(-15,-6,68,16);
  for(let i=0;i<18;i++){
    const u=i*3.93-14.83;
    ctx.fillStyle='#9e6554';
    ctx.fillRect(u,-5.8,.358,15.4);
    ctx.fillRect(u,2.19,3.9,.373);
    ctx.fillRect(u,8.57,3.9,.405);
    ctx.fillStyle='#c9a458';ctx.fillRect(u+.531,2.711,3.271,.441);
    ctx.fillRect(u+.531,7.99,3.271,.453);
  }
  if(quality>1){
    ctx.fillStyle='#5e55454a';
    for(let i=-49;i<=166;i++)ctx.fillRect(i*.32,-5.8,.027,15.4);
    for(let j=-15;j<=26;j++)ctx.fillRect(-15,j*.39,68,.028);
  }
  ctx.restore();
}
