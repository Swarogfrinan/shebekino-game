'use strict';

// Junction in the pine stand. u points into the forest, v up the highway.
// Use the same origin for surface paint, planting, wires and the parked cars.
const pineTrailOrigin=[-2565.04,3418.42,-2.260319813685184];
const pineTrailStation=809.288875;
const pineTrailGrids=[
  {x:-2644,X:-2588,z:3496,Z:3556,pitch:1},
  {x:-3072,X:-2944,z:2904,Z:3096,pitch:2},
  {x:-2944,X:-2816,z:3032,Z:3224,pitch:2},
  {x:-2816,X:-2688,z:3152,Z:3348,pitch:2},
  {x:-2688,X:-2640,z:3280,Z:3400,pitch:2},
  {x:-2640,X:-2512,z:3332,Z:3480,pitch:1},
  {x:-2356,X:-2248,z:3556,Z:3720,pitch:2},
  {x:-2760,X:-2640,z:3448,Z:3564,pitch:1},
  {x:-3012,X:-2760,z:3436,Z:3580,pitch:2},
  {x:-3316,X:-3012,z:3376,Z:3504,pitch:2},
  {x:-3656,X:-3316,z:3324,Z:3456,pitch:2}
];

const pineTrailPaths=[
  [-2835.69,3168.15,-.836401,.548118,61,26.29],
  [-2591.94,3396.24,.685246,-.728311,28,33.046]
];

function pineTrailGrade(x,z,h,sample,cell,nearest){
  const smooth=t=>t<=0?0:t>=1?1:t*t*(3-2*t);
  // Follow the track across the contour lines. Blend into the existing
  // Shishkina approach, where the path ends on the shared street node.
  let approachTrack;
  if(x< -2540&&z>3275&&z<3580){
    const trail=nearest(x,z,cell.roads,s=>s.id===589776873);
    if(trail&&trail.dist<8.5){
      const t=trail.t+trail.s.atStart;
      const weight=smooth((8.5-trail.dist)/5.7)*smooth((1345.65-t)/17);
      const y=sample(trail.x,trail.z)-.012*Math.min(trail.dist,2.1);
      if(t<30)approachTrack={t,weight,dist:trail.dist,y};
      h+=(y-h)*weight;
    }
  }
  if(x< -3096||z-x>6220)return h;
  const lane=nearest(x,z,cell.roads,s=>s.id===1004345736);
  if(!lane||lane.dist>=21.5)return pineTrailPathLevel(x,z,h,sample,smooth);
  const d=lane.dist,s=lane.s,t=s.atStart+lane.t;
  if(t<=84||t>=1212)return h;
  const v=pineTrailStation-t;
  const west=(z-lane.z)*s.dx>(x-lane.x)*s.dz;
  const shoulder=smooth((v+55)/23)*smooth((134-v)/31);
  const approach=west?smooth((v+14)/15)*smooth((28-v)/17):0;
  // The cut has an open verge on both sides. A lower, wider ditch
  // behind the eastern bay disappears under the footpath at the end.
  const path=!west?smooth((6-Math.abs(v-34.4))/4):0;
  const ditch=west?.202*(1-approach):.501*(1-path);
  const gravel=west?7.34:9.75;
  let y=sample(lane.x,lane.z)-.015*Math.min(d,4)-.025*Math.max(0,Math.min(d,gravel)-4);
  y-=ditch*smooth((d-gravel)/4)*shoulder;
  const weight=smooth((21.5-d)/(12.8-3.68*shoulder))*smooth((t-84)/33)*smooth((1212-t)/33);
  h+=(y-h)*weight;
  if(approachTrack){
    const t=approachTrack.t;
    const k=approachTrack.weight*smooth((d-4.9)/5);
    const bed=31.282-.016*(t-6)-.012*Math.min(approachTrack.dist,2.1);
    h+=(bed+(approachTrack.y-bed)*smooth((t-21)/8.5)-h)*k;
  }
  return pineTrailPathLevel(x,z,h,sample,smooth);
}

function pineTrailPathLevel(x,z,h,sample,smooth){
  // Let each path climb out of the roadside cut at a steady grade.
  for(const [u,v,c,s,length,y] of pineTrailPaths){
    const a=(x-u)*c+(z-v)*s;
    if(a<4.4||a>=length)continue;
    const b=Math.abs((x-u)*s-(z-v)*c);
    const width=length>35?11:5.72;
    if(b>=width)continue;
    const end=sample(u+c*length,v+s*length);
    const goal=y+Math.max(0,a-6)*(end-y)/(length-6);
    h+=(goal-h)*smooth((a-4.4)/6.7)*smooth((length-a)/7)*smooth((width-b)/(width-2.37));
  }
  return h;
}

function detailPineTrails({site}){
  const {point,car,put,zone}=site(...pineTrailOrigin);
  zone('Лесной водоём',[98,-14],[104,-51],[129,-52],[138,-32],[129,-10],[107,-8]);
  detailPineGlades(site);
  car(7.82,27.1,Math.PI-.023,'#293048','classic',
    {forestParking:'saloon',pineClassic:true,l:4.162,w:1.617,h:1.447,axles:[-1.144,1.278]});
  car(-8.385,40.337,.116,'#a32a31','hatch',
    {forestParking:'hatch',l:4.148,w:1.732,h:1.478,axles:[-1.267,1.233]});
  const base={step:.071,fenceWidth:.071,meshSeat:true};
  put('pineTrailStop',-6.68,-1.92,Math.PI-.02,base);
  put('pineTrailTruck',7.1,-28.476,-.0318,base);
  put('pineTrailBasket',-10.25,70.38,Math.PI-.11,base);
  const poles=[[15.256,-73.493],[14.194,-35.365],[13.04,2.18],[12.991,39.825],
    [12.556,77.098],[12.214,113.863]];
  poles.forEach(([u,v],i)=>put('pineTrailPole',u,v,i<2?-.028:i<3?0:-.01,
    {step:.19,fenceWidth:.172,meshSeat:true,stay:i===0,nextHeading:pineTrailOrigin[2]+(i<1?-.028:i<2?0:-.01),
      next:poles[i+1]&&point(...poles[i+1])}));

  // A row of pines on one bank, smaller birches and the rounded bushes
  // on the other. The gap around v=34 carries the path across the ditch.
  const tree=(u,v,h,type)=>put('tree',u,v,u*1.05+v*.63,
    {height:h,wild:true,bor:true,birch:type==='birch',pine:type==='pine',meshSeat:true});
  const bush=(u,v,h)=>put('bush',u,v,v*.334,{wild:true,bor:true,height:h,meshSeat:true});
  const grass=(u,v,width,depth,height,a=-Math.PI*.5)=>
    put('titWestShishWeeds',u,v,a,{step:width,depth,height,skipBlock:true,meshSeat:true});
  for(const [u,v,h] of [
    [16.4,18.96,19.12],[19.17,23.76,21.14],[17.31,26.36,17.92],[18.88,27.28,19.97],
    [16.8,31.76,16.75],[15.974,35.6,18.93],[17.73,37.24,21.12],[15.19,42.18,20.72],
    [15.52,49.94,19.11],[20.26,48.88,20.34],[17.17,51.57,19.83],[14.78,54.86,17.38],
    [23.53,18.853,18.27],[14.8,58.904,19.45],[18.991,61.05,20.242],
    [-16.57,6.51,13.43],[-17.77,12.41,16.12],[-19.48,19.67,16.84],
    [-18.46,22.58,18.61],[-16.87,25.13,16.48],[-18.09,39.9,17.19],
    [-17.32,45.77,16.35],[-16.432,55.24,11.67],[-13.721,47.54,4.136],
    [-14.04,-6.12,9.98],[-15.17,-12.84,16.6],[18.73,-11.986,16.83]])tree(u,v,h,'pine');
  for(const [u,v,h] of [
    [14.93,2.77,12.44],[16.4,2.31,9.296],[18.75,6.364,15.98],[15.74,-2.36,14.48],
    [16.07,-5.382,9.38],[20.47,-8.03,13.21],[21.52,7.045,11.04],
    [19.9,18.121,8.35],[19.75,30.77,12.64],[16.33,46.71,10.36],
    [-11.47,-4.22,7.97],[-11.97,-7.051,8.27],[-14.43,3.913,11.23],
    [-10.45,12.67,5.613],[-11.69,16.36,7.883],[-12.743,18.057,10.87],
    [-11.46,21.06,5.16],[-13.88,31.12,7.08],[-12.19,37.72,6.265],
    [-16.745,42.39,10.28],[-14.86,52.95,9.62],[-15.103,58.98,12.83],
    [-15.68,69.145,8.497],[-18.24,61.35,12.74]])tree(u,v,h,'birch');
  for(const [u,v,h] of [
    [11.99,-4.22,1.94],[13.88,-1.28,3.071],[12.68,1.053,1.596],
    [15.31,4.474,2.337],[18.9,6.123,1.954],[19.78,7.82,1.483],
    [23.476,10.627,1.143],[15.86,17.51,1.36],[14.57,20.636,1.264],
    [15.16,28.608,1.68],[13.34,52.319,1.353],[11.28,66.97,1.273],
    [11.36,68.48,1.847],[11.1,70.235,1.622],[10.61,71.786,1.221],
    [-9.897,-2.418,1.636],[-10.89,-.57,1.98],[-11.723,8.26,2.141],
    [-12.193,10.803,1.549],[-13.15,21.91,2.08],[-13.464,25.34,2.518],
    [-14.022,27.47,1.448],[-11.98,30.511,1.979],[-13.83,37.84,2.71],
    [-13.84,44.017,1.492],[-12.88,46.81,1.81],[-14.175,56.31,2.014],
    [-13.86,74.18,2.02],[-11.582,76.54,1.05]])bush(u,v,h);
  for(const [u,v,w,d,h,a] of [
    [9.668,-14.549,14.248,4.13,.54,-1.75],[11.423,-3.204,7.91,4.1,.791,-1.996],
    [16.342,4.386,11.74,2.268,.53,-.638],[19.756,17.74,9.17,3.07,.548,-.819],
    [13.51,19.83,8.74,4.16,.486,-1.274],[11.152,30.617,12.13,3.47,.412],
    [11.67,45.74,16.365,4.88,.512],[11.325,60.87,15.72,4.7,.404],
    [10.26,74.015,10.87,3.18,.427],[-7.898,-8.166,16,2.303,.474],
    [-10.93,9.127,17.336,3.351,.79],[-11.681,23.861,12.57,3.897,.651],
    [-12.87,43.377,14.209,3.522,.607],[-13.142,58.061,15.752,4.257,.489],
    [-13.808,73.324,12.803,3.104,.794]])grass(u,v,w,d,h,a);

  detailPinePool(put,tree,grass);

  // Dead wood stays outside the branch mouths.
  for(const [u,v,a,l] of [[35.73,11.64,.72,3.84],[84.36,5.45,-.828,2.741],
    [161.34,45.713,.327,2.785],[187.86,34.87,.375,2.053],[201.32,127.71,-.541,3.87],
    [248.846,165.58,-.647,3.422],[319.591,216.76,-1.621,4.249],[321.887,258.485,-1.419,4.581],
    [354.872,375.6,-1.261,5.261],[364.466,430.71,-1.442,4.183],[381.66,464.59,-1.128,3.741],
    [396.473,501.487,.758,2.675],[451.799,578.719,-.817,4.768],[494.865,620.202,-.796,3.172],
    [516.413,677.484,-1.361,3.626],[550.468,726.74,-.726,5.6],[630.366,847.664,-.934,4.741],
    [648.56,909.449,-1.591,4.879],[659.845,936.37,-1.382,3.114]])
    put('titWestLog',u,v,a,{step:l,meshSeat:true});
}

function pineTrailOpening(x,z){
  const [X,Z,a]=pineTrailOrigin;
  const u=(x-X)*Math.cos(a)-(z-Z)*Math.sin(a),v=(x-X)*Math.sin(a)+(z-Z)*Math.cos(a);
  return v> -40&&v<123&&Math.abs(u)<(v> -11&&v<62?18:13)+Math.sin(.21*v);
}

function drawPineTrailProp(B,F,o,q,world){
  const {p,box,plane,post,disk}=F;
  const steel='#98948a',dark='#34383c',blue='#244881',white='#e1ddd2',coal='#252423';
  const rod=(u,y,v,U,Y,V,r,c=dark,n=6)=>B.rod(p(u,y,v),p(U,Y,V),r,c,n);
  if(o.kind==='pineTrailRush')return drawPineTrailRush(B,F,o,q);
  if(o.kind==='pineTrailPole'){
    const concrete='#918c7f',insulator='#43423e';
    box(0,-.14,0,.187,6.53,.174,concrete);
    box(0,6.39,0,.158,1.311,.158,'#aba79f');
    if(o.stay){
      const a=p(-2.268,0);
      a[1]=world.surface(a[0],a[2])-.118;
      B.rod(a,p(-.092,6.15),.13,concrete,6,.092);
      box(0,6.025,0,.208,.18,.196,steel);
    }
    const [x,z]=o.next||[o.x,o.z];
    const other=o.next&&B.frame(x,world.surface(x,z),z,o.nextHeading);
    for(const dir of [-1,1]){
      const t=dir*.376,h=dir>0?7.46:6.938;
      rod(0,h,0,t,h,0,.037,steel);
      rod(t*.164,h-.261,0,t*.84,h,0,.017,dark);
      post(t,h-.015,0,.041,.19,insulator);
      if(q)for(const step of [.068,.121])post(t,h+step,0,.067,.036,insulator,.059);
      if(other)B.wire(p(t,h+.165),other.p(t,h+.165),.63+dir*.06,.014,dark,q?14:7);
    }
    if(q){
      box(0,1.619,0,.203,.256,.183,'#ded9c8');
      for(const h of [1.667,1.796])box(0,h,0,.212,.019,.196,'#736f67');
      for(let j=0;j<7;j++)box(0,.3+.8*j,0,.193,.038,.181,'#817e75');
    }
    return;
  }
  const stop=o.kind==='pineTrailStop',truck=o.kind==='pineTrailTruck';
  const h=stop?2.16:truck?2.45:2.387;
  post(0,-.118,0,.036,h+.22,stop?steel:white,.031,8);
  if(!stop)post(0,-.05,0,.038,.61,'#354f43',.037,8);
  if(stop){
    disk(0,h,.046,.36,'#797977',.972,28);
    disk(0,h,.055,.359,white,.973,28);
    disk(0,h,.061,.331,'#a1383d',1,28);
    disk(0,h,.067,.288,'#233c70',1,28);
    for(const d of [-1,1])rod(-.214,h+d*.214,.073,.214,h-d*.214,.073,.026,'#b63c3f',7);
  }else if(truck){
    box(0,h-.326,.042,1.689,.652,.045,steel);
    plane(0,h-.32,.068,1.671,.64,white);
    plane(0,h-.292,.074,1.615,.584,blue);
    plane(-.571,h-.207,.081,.097,.325,white);
    B.tri(p(-.775,h+.041,.081),p(-.571,h+.232,.081),p(-.367,h+.041,.081),white);
    plane(.262,h-.105,.081,.823,.288,white);
    plane(-.184,h-.107,.081,.166,.212,white);
    plane(-.11,h-.118,.081,.269,.077,white);
    B.tri(p(-.262,h+.105,.081),p(-.345,h-.053,.081),p(-.14,h-.053,.081),white);
    plane(-.198,h-.019,.086,.091,.092,blue);
    for(const u of [-.173,.413,.567]){
      disk(u,h-.127,.085,.081,blue,.96,12);
      disk(u,h-.137,.089,.056,white,1,12);
    }
  }else{
    // Round head, bent arm and an open wire basket above a separate
    // white distance plate. Keep it legible from the two lanes.
    const yellow='#d9ad47',ink='#302c28';
    box(0,h-.415,.052,.728,.829,.061,steel);
    plane(0,h-.404,.089,.711,.803,yellow);
    if(q){
      for(const d of [-1,1]){
        plane(d*.329,h-.378,.096,.014,.751,ink);
        plane(0,h+d*.37,.096,.666,.014,ink);
      }
    }
    disk(.069,h+.203,.103,.067,ink,.932,16);
    const line=(u,y,x,z,r=.018)=>rod(u,h+y,.106,x,h+z,.106,r,ink);
    line(.092,.127,.148,-.072,.061);
    line(.099,.082,.021,.013,.024);
    line(.024,.017,-.135,.069,.021);
    line(.122,-.044,.065,-.313,.031);
    line(.123,-.047,.236,-.302,.031);
    line(-.061,-.118,-.09,-.324,.012);
    line(-.272,-.118,-.24,-.324,.012);
    line(-.244,-.325,-.089,-.325,.012);
    line(-.282,-.106,-.048,-.106,.013);
    for(let i=0;i<3;i++)line(-.195+i*.04,.008-.039*i,-.168+i*.037,-.026-.039*i,.014);
    if(q)for(let i=0;i<3;i++)line(-.226+.055*i,-.118,-.201+.037*i,-.318,.006);
    box(0,h-.826,.046,.727,.331,.042,steel);
    plane(0,h-.813,.074,.708,.309,coal);
    plane(0,h-.794,.087,.676,.27,white);
    const shapes=['111001111100111','111100111001111','111101101101111'];
    if(q)shapes.forEach((bits,i)=>{
      for(let j=0;j<15;j++)if(bits[j]==='1')plane(-.26+.149*i+.037*(j%3),
        h-.753+.038*(4-Math.floor(j/3)),.092,.038,.039,coal);
    });
    for(const d of [-1,1]){
      line(.236+d*.061,-.744,.236+d*.058,-.604,.012);
      line(.236+d*.056,-.607,.236,-.693,.013);
    }
  }
  if(q)for(const j of [-1,1]){
    box(0,h+j*.19,-.003,.231,.044,.048,'#64645e');
    box(0,h+j*.19,-.026,.082,.027,.059,'#807d78');
  }
}

function drawPineTrailCar(B,F,o,q){
  const {p,box}=F,{color,h}=o,W=o.w/2,L=o.l/2;
  const tire='#1e1e21',steel='#8e8e89',silver='#c5c6bf',indigo='#262f3e';
  const line=(a,b,c,r=.013)=>B.rod(a,b,r,c,q?6:4);
  if(o.forestParking==='saloon'){
    drawPineClassic(B,F,o,q);
    // Moulded drip rail clamps, transverse straps and a black roof basket.
    for(const dir of [-1,1]){
      const x=dir*.582;
      for(const z of [-.813,.277]){
        line(p(x,h+.064,z),p(x*1.092,h-.066,z),tire,.021);
        box(x*1.073,h-.076,z,.058,.041,.093,steel);
        box(0,h+.062,z,1.237,.025,.048,tire);
      }
      for(const y of [.086,.197]){
        line(p(x,h+y,-.924),p(x,h+y,.387),tire,.016);
        const z=dir>0?.387:-.924;
        line(p(-.582,h+y,z),p(.582,h+y,z),tire,.016);
      }
      for(const z of [-.924,-.267,.387])line(p(x,h+.075,z),p(x,h+.202,z),tire);
      if(!q)continue;
      const side=B.frame(...p(0,0),F.a+dir*Math.PI/2);
      for(const z of o.axles){
        side.disk(-dir*z,.31,W+.033,.131,'#8a8b8f',.87,18);
        side.disk(-dir*z,.31,W+.038,.112,'#c7c7c5',.921,18);
        side.disk(-dir*z,.31,W+.041,.055,'#b3b0a7',.977,13);
      }
      // Dried grit along the rocker panels and aft of the front wheel.
      let seed=dir*17716;
      const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
      for(let j=0;j<90;j++){
        const z=rand()*1.671-.763,y=.316+rand()**2*.283;
        const x=W-(y<.417?.016+(.417-y)*.205:.016-(y-.417)*.049);
        side.plane(-dir*z,y,x+.011,.019+rand()*.079,.01+rand()*.041,
          ['#797369','#6b645b','#544f4a','#5e584d'][j%4],'',.863);
      }
      const pt=(u,v,t)=>p(u*dir,v,t);
      B.quad(pt(.024,.988,.834),pt(.697,.988,.834),
        pt(.644,1.293,.484),pt(.024,1.293,.484),'#46515b','',.921);
    }
    if(q)for(let j=-2;j<=2;j++)line(p(j*.179,h+.089,-.92),p(j*.179,h+.089,.381),tire,.012);
    return;
  }
  // The opposite car has a short liftgate, swept beltline and inset
  // side glazing. Sections run from the rear bumper to the grille.
  const glass='#2f3b43',shadow=o.pineForkParking?'#18212e':'#562125',lamp='#c74c31';
  const band=[
    [-L+.064,.312,.702,.701,.616,.664],[-1.956,.24,.864,.809,.892,.728],
    [-1.788,.211,.926,W,1.168,.738],[-1.427,.207,.957,W,1.414,.639],
    [-1.11,.206,.921,W,1.472,.638],[-.278,.206,.891,W,h,.654],
    [.24,.206,.866,W,1.432,.66],[1.047,.212,.807,.854,.927,.721],
    [1.328,.213,.785,.85,.862,.718],[1.79,.233,.708,.832,.758,.714],
    [1.986,.293,.578,.72,.651,.656],[L-.028,.338,.517,.562,.573,.532]
  ];
  const section=([z,floor,waist,w,top,r])=>[
    p(-w+.088,floor,z),p(-w,Math.min(floor+.256,waist-.041),z),
    p(-w,waist,z),p(-r,top-.026,z),p(0,top,z),p(r,top-.026,z),
    p(w,waist,z),p(w,Math.min(floor+.256,waist-.041),z),p(w-.088,floor,z)
  ];
  let tail=section(band[0]);
  for(let i=1;i<band.length;i++){
    const front=section(band[i]);
    for(let k=0;k<9;k++){
      const n=(k+1)%9;
      const pane=(k===3||k===4)?i===3||i===7:(k===2||k===5)&&i>=3&&i<=7;
      const light=[.614,.871,1.198,1.27,1.196,1.05,.904,.627,.437][k];
      B.quad(tail[k],tail[n],front[n],front[k],pane?glass:k===8?tire:color,'',light);
    }
    if(i===1||i===band.length-1){
      const pts=i===1?tail:front;
      for(let k=1;k<8;k++)B.tri(pts[0],pts[k],pts[k+1],color,.976);
    }
    tail=front;
  }
  const rear=B.frame(...p(0,0),F.a+Math.PI);
  rear.box(0,.29,L-.059,1.477,.178,.124,color);
  rear.box(0,.279,L-.046,1.284,.066,.136,tire);
  rear.box(0,.473,L-.062,.6,.151,.078,shadow);
  rear.plane(0,.491,L-.017,.507,.107,'#dbdbd5');
  rear.box(0,.657,L-.056,.31,.025,.041,silver);
  rear.disk(0,.738,L-.055,.039,silver,.936,13);
  box(0,.421,L-.055,.894,.133,.079,tire);
  box(0,.36,L-.023,.512,.113,.048,'#dfddd4');
  box(0,.315,0,1.42,.156,3.54,tire);
  line(p(-.42,.992,-1.908),p(.121,1.126,-1.824),tire,.012);
  for(const d of [-1,1]){
    const pt=(u,y,v)=>p(d*u,y,v),side=B.frame(...p(0,0),F.a+d*Math.PI/2);
    const trim=(v,y,u,V,Y,U,c,r)=>line(pt(u,y,v),pt(U,Y,V),c,r);
    trim(-1.813,.846,.769,-1.416,1.389,.635,color,.111);
    trim(.237,1.394,.654,1.089,.863,.788,color,.043);
    trim(-.37,.887,.865,-.41,1.447,.668,tire,.054);
    trim(-1.398,1.394,.64,-.361,1.451,.66,color,.049);
    trim(-.361,1.451,.66,.237,1.394,.661,color,.047);
    trim(-1.56,.943,.862,1.016,.826,.856,tire,.022);
    trim(-1.758,.893,.858,-1.391,1.363,.663,tire,.019);
    side.box(-d*.775,.874,W+.011,.214,.108,.174,tire);
    side.box(-d*.775,.906,W+.047,.182,.078,.164,color);
    B.quad(pt(.56,.747,-2.047),pt(.765,.722,-1.997),pt(.838,1.037,-1.734),
      pt(.651,.97,-1.895),lamp,'',1.123);
    B.quad(pt(.471,.562,2.067),pt(.727,.551,1.996),pt(.801,.739,1.788),
      pt(.523,.676,1.908),'#c5c8be','',1.036);
    if(q){
      trim(-1.321,.96,.859,-1.083,1.43,.635,tire,.024);
      trim(-1.065,.962,.865,-1.022,1.189,.772,tire,.014);
      trim(-.794,.237,.839,.843,.236,.84,tire,.029);
      trim(-.785,.52,W,.813,.491,W,shadow,.017);
      for(const [z,y] of [[-.994,.824],[.451,.771]])side.box(-z*d,y,W,.138,.032,.025,color);
      for(const z of [-1.027,-.358,.831])trim(z,.818,W,z-.018,.392,W,shadow,.007);
      rear.box(-d*.63,.562,L-.081,.16,.092,.057,lamp);
      rear.box(-d*.621,.732,L-.067,.179,.104,.065,'#b93333');
      rear.box(-d*.594,.747,L-.031,.106,.039,.037,'#e1c4af');
      rear.box(-d*.528,.337,L+.014,.102,.018,.012,'#8e2923');
      side.box(-d*.918,.716,W,.067,.039,.036,'#e7994e');
      side.box(.96*d,.553,W,.213,.146,.024,color);
    }
    drawPineWheels(B,side,d,o,q,.304);
  }
  if(q){
    box(0,1.415,-1.432,1.318,.038,.169,color);
    box(0,1.414,-1.516,.37,.025,.023,'#b1242a');
    line(p(0,1.46,-.915),p(0,1.782,-1.228),tire,.009);
    for(let i=0;i<4;i++)line(p(-.551,1.202+.04*i,-1.756+.055*i),p(.551,1.202+.04*i,-1.756+.055*i),indigo,.006);
    for(const u of [-.31,.29])line(p(u-.198,.948,1.044),p(u+.274,.983,.984),tire,.013);
  }
}

// The wide sandy pull-offs end well before the forks to the south.
// Keep ruts continuous through the bends and stop them at the asphalt.
function paintPineTrails(g,q,roads,patch,cx,cz,reach){
  const paths=[],track=[];
  for(const s of roads){
    if(s.id===589776873){
      const cut=Math.max(0,7.19-s.atStart);
      if(cut<s.d)track.push(!cut?s:{...s,x:s.x+s.dx*cut,z:s.z+s.dz*cut,d:s.d-cut,atStart:s.atStart+cut});
    }else if(s.id===804410709||s.id===849573294||s.id===589776872||
      s.id===804410716||s.id===804410717||s.id===804410718||s.id===589793970){
      let end=s.d;
      if(s.id===804410709||s.id===849573294)
        end=Math.min(end,(s.id===804410709?440.18:161.55)-s.atStart);
      if(end>0)paths.push({...s,X:s.x+end*s.dx,Z:s.z+end*s.dz,d:end});
    }
  }
  g.save();
  g.lineJoin=g.lineCap='round';
  for(const s of paths)patch(s,.149,'#786641');
  for(const s of paths)patch(s,-.086,'#98805d');
  for(const s of paths)patch(s,-.643,'#b09a75');
  for(const s of track)patch(s,.631,'#786542ab');
  for(const s of track)patch(s,.195,'#978566');
  for(const s of track)patch(s,-.028,s.atStart<77?'#b8a484':'#aa956d');
  for(const s of track)patch(s,-2.16,s.atStart<77?'#a18966':'#7f7a43');
  let seed=41271;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  for(const s of track){
    const limit=1.415*reach+5,t=(cx-s.x)*s.dx+(cz-s.z)*s.dz;
    const start=Math.max(0,Math.floor(t-limit)),end=Math.min(s.d,Math.ceil(t+limit));
    if(end<=start)continue;
    g.save();g.translate(s.x,s.z);g.rotate(Math.atan2(s.dz,s.dx));
    const offset=u=>.776+.056*Math.cos(.193*(s.atStart+u));
    for(const dir of [-1,1]){
      g.beginPath();g.moveTo(start,dir*offset(start));
      for(let j=start+1;j<end;j++)g.lineTo(j,dir*offset(j));
      g.lineTo(end,dir*offset(end));
      for(const [w,c] of [[.98,'#a28862'],[.772,'#c7af8c'],[.47,'#b49a7b'],[.303,'#7a624b52']]){
        g.lineWidth=w;g.strokeStyle=c;g.stroke();
      }
    }
    g.restore();
  }
  if(q)for(const s of paths.concat(track)){
    const limit=1.42*reach+5,t=(cx-s.x)*s.dx+(cz-s.z)*s.dz;
    const lo=Math.max(0,Math.floor(t-limit)),hi=Math.min(s.d,Math.ceil(t+limit));
    if(hi<=lo)continue;
    const r=s.width/2,drive=s.level===3;
    g.save();g.translate(s.x,s.z);g.rotate(Math.atan2(s.dz,s.dx));
    for(let i=lo;i<hi;i++){
      seed=(Math.floor(s.atStart*735)+Math.imul(i,6227)+s.id*13)>>>0;
      const d=Math.min(hi-i,1);
      const n=(drive?53:21)*d;
      for(let j=0;j<n;j++){
        const a=i+rand()*d,b=(rand()<.5?1:-1)*((j%3===0?r-.411+rand()*.697:r*rand()));
        const edge=Math.abs(b)>r-.178;
        g.fillStyle=edge?(j%2?'#63633994':'#837555a1'):
          ['#47392c3f','#d9bd894a','#815b305d','#9670424f','#e3c6975f'][j%5];
        g.fillRect(a,b,.037+rand()*.18,.026+rand()*.089);
      }
      if(d>.698&&rand()<.092){
        g.fillStyle='#59493369';g.beginPath();
        g.ellipse(i+.5,(rand()>.5?1:-1)*(drive?.754:.286),.21+rand()*.371,.065+rand()*.131,0,0,Math.PI*2);g.fill();
      }
    }
    g.restore();
  }
  g.restore();
  const [x,z,a]=pineTrailOrigin,U=(cx-x)*Math.cos(a)-(cz-z)*Math.sin(a),V=(cx-x)*Math.sin(a)+(cz-z)*Math.cos(a);
  const reach2=reach*1.416+3;
  if(U-reach2>27||U+reach2< -21||V-reach2>110||V+reach2< -76)return;
  g.save();g.translate(x,z);g.rotate(-a);
  paintPineBays(g,q,V,reach2);
  g.restore();
}

function paintPineBays(g,q,centre,reach){
  // The eastern parking bay is longer and starts just above the sign.
  const centreline=v=>v<0?-.0287*v:v<34.865?0:(34.865-v)*.01078;
  const fade=v=>Math.max(0,Math.min(1,(v+74)/15,(110-v)/9));
  const edge=(d,v)=>{
    const limit=d>0?Math.min((v+26)/16,(64-v)/21):Math.min((v-1)/13,(108-v)/20);
    const flare=d>0?6.73*Math.exp(-((v-6)**2)/42):0;
    const w=.441+(d>0?3.161:4.752)*Math.max(0,Math.min(1,limit))+
      .106*Math.sin(v*.71)+.081*Math.cos(v*1.65)+flare;
    return centreline(v)+d*(3.979+w*fade(v));
  };
  let seed=3;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const start=Math.max(-74,Math.floor(centre-reach)),end=Math.min(110,Math.ceil(centre+reach));
  for(const dir of [1,-1]){
    for(const [border,c] of [[.984,'#7367488a'],[.468,'#867455a4'],[0,'#a18c6d'],[-.392,'#b3a184']]){
      g.beginPath();
      for(let v=start;v<=end;v++)g.lineTo(edge(dir,v)+dir*border*fade(v),v);
      for(let v=end;v>=start;v--)g.lineTo(centreline(v)+3.979*dir,v);
      g.closePath();g.fillStyle=c;g.fill();
    }
    g.beginPath();
    for(let v=start;v<=end;v++)g.lineTo(centreline(v)+dir*(3.979+(.642+.053*Math.sin(v))*fade(v)),v);
    for(let v=end;v>=start;v--)g.lineTo(centreline(v)+dir*(3.979+(.072+.053*Math.sin(v))*fade(v)),v);
    g.closePath();g.fillStyle='#5e5342a4';g.fill();
    if(q)for(let v=start;v<end;v++){
      seed=37*v+1763*dir;
      for(let j=0;j<68*fade(v+.5);j++){
        const t=v+rand(),c=centreline(t)+dir*3.963,e=edge(dir,t);
        const u=j<29?e+(rand()-.479)*1.927:c+(e-c)*rand();
        g.fillStyle=j%3===0?'#372f222d':j>49?'#e4d1aa55':j%4?'#634d313d':'#54552765';
        g.fillRect(u,t,.046+rand()*.134,.041+rand()*.224);
      }
    }
  }
  function rut(pts,tone){
    g.beginPath();g.moveTo(...pts[0]);
    for(let i=1;i<pts.length;i+=3)g.bezierCurveTo(...pts[i],...pts[i+1],...pts[i+2]);
    g.lineCap='round';
    for(const [w,color] of [[1.062,'#755f4549'],[.659,'#d7c3a144'],[.455,'#8671557a'],[.267,tone]]){
      g.strokeStyle=color;g.lineWidth=w;g.stroke();
    }
    if(q){
      g.setLineDash([.147,.159]);g.lineWidth=.239;g.strokeStyle='#3e32282a';g.stroke();g.setLineDash([]);
    }
  }
  // Twin tyre arcs diverge around the muddy depression at the exit.
  for(const d of [1,-1]){
    rut([[4.917+d*.779,-13.682],[4.377+d*.71,-1.246],[6.774+d*.48,4.228-d*.697],
      [11.235+d*.464,6.491-d*.623],[13.615+d*.429,7.757-d*.634],[16.486+d*.463,10.691-d*.619],
      [19.914+d*.444,13.553-d*.616]],'#5743309e');
    rut([[4.902+d*.801,17.33],[4.351+d*.689,9.428],[6.856+d*.718,4.519+d*.878],
      [11.56,6.921+d*.911]],'#4f4033c9');
    rut([[5.8+d*.719,58.74],[6.69+d*.678,43.745],[7.729+d*.746,34],[7.73+d*.789,27.21]],'#866e537d');
    rut([[-4.992+d*.717,6.84],[-6.641+d*.672,16.414],[-7.877+d*.732,27.2],
      [-8.273+d*.733,39.89],[-8.597+d*.718,52.61],[-7.149+d*.713,82.314],
      [-5.466+d*.71,87.491]],'#58463682');
    rut([[-4.281,2.117+d*.22],[-7.074+d*.7,15.1],[-5.186+d*.744,39.132],
      [-5.931+d*.735,49.46],[-6.652+d*.805,60.741],[-7.39+d*.789,82.52],[-5.91+d*.358,98.78]],'#6755448e');
  }
  g.beginPath();g.moveTo(-8.91,34.24);g.lineTo(-14.18,33.928);
  g.strokeStyle='#a18b64';g.lineWidth=.825;g.stroke();
  paintVergePool(g,[9.976,6.395,10.548,5.627,11.632,5.624,12.436,5.94,12.293,6.846,
    12.77,7.589,11.888,7.732,10.922,7.493,10.706,6.965,10.031,6.934],q);
  for(const [u,v,w,d] of [[9.824,5.73,.34,.371],[-7.817,23.4,.43,1.411],[-6.378,25.237,.57,1.66],
    [-7.934,29.921,.509,1.77],[-7.807,32.463,.32,.73],[-6.62,46.047,.489,1.59],
    [-8.143,47.644,.39,1.39],[-8.205,49.746,.427,.829],[-7.424,55.413,.42,1.58]]){
    paintVergePool(g,[u-.7*w,v-d,u+.34*w,v-d,u+w,v-.24*d,u+.64*w,v+.416*d,
      u+.86*w,v+.866*d,u-.37*w,v+d,u-w,v+.434*d,u-.82*w,v-.4*d],q);
  }
}

// The damp opening in the trees is larger than the little patch of water.
// From the foot of the glade, the near birch frames the right edge.
function detailPinePool(put,tree,grass){
  for(const [u,v,h] of [
    [106.18,-21.493,15.77],[107.51,-25.23,11.741],[109.37,-18.54,10.47],
    [111.44,-19.77,14.334],[105.13,-33.16,18.79],[108.738,-37.468,15.903],
    [112.664,-41.381,14.133],[113.896,-43.502,17.822],[118.657,-44.184,16.26],
    [122.59,-42.187,18.224],[123.87,-41.93,15.44],[126.66,-35.025,17.466],
    [127.496,-30.491,13.946],[125.695,-24.318,10.942],[123.494,-20.47,12.326],
    [120.137,-18.774,13.174],[118.52,-18.91,13.48],[112.576,-16.28,12.23],
    [119.23,-10.51,13.572],[122.764,-11.378,12.627],[106.18,-13.1,14.97],
    [101.283,-22.03,20.72],[101.95,-28.668,16.25]])tree(u,v,h,'birch');
  put('tree',118.263,-20.571,-.218,
    {wild:true,birch:true,lean:-1.415,height:15.527,meshSeat:true});
  for(const [u,v,h] of [
    [112.864,-20.18,2.597],[111.122,-20.664,2.794],[109.996,-21.264,1.899],
    [108.273,-22.128,2.473],[108.222,-24.356,2.68],[107.661,-28.73,2.584],
    [107.529,-30.166,2.832],[108.732,-33.951,2.71],[112.96,-38.942,2.101],
    [111.81,-39.593,3.456],[109.755,-37.787,2.6],[114.31,-40.12,2.97],[115.874,-40.812,3.683],
    [117.64,-40.022,3.144],[119.3,-40.381,3.91],[121.21,-39.188,2.86],
    [122.328,-39.657,3.053],[124.394,-36.584,2.806],[123.949,-37.718,2.762],
    [125.816,-35.081,2.762],[125.279,-33.35,2.029],[124.519,-31.998,1.914],
    [125.723,-27.366,2.91],[124.817,-23.617,2.443],[122.736,-20.036,2.086],
    [116.911,-20.041,1.238],[118.884,-19.852,1.63],[115.676,-19.53,.944],
    [114.112,-20.233,1.104],[113.739,-18.229,1.272],[119.652,-17.176,2.536],
    [115.018,-15.379,2.144],[121.344,-16.87,1.749],[109.511,-17.324,2.233]])
    put('bush',u,v,u*.71,{height:h,wild:true,silver:v< -32,pineLane:v>=-32,meshSeat:true});
  for(const [u,v,h,w,a] of [
    [117.99,-20.56,1.22,2.36,.3],[120.674,-21.431,1.383,3.72,.831],
    [122.29,-24.153,1.317,3.53,1.027],[123.524,-26.116,1.134,3.04,1.121],
    [124.31,-29.211,1.871,4.81,1.424],[123.682,-35.006,1.317,2.794,1.865],
    [120.333,-39.796,1.311,2.187,2.931],[117.23,-39.817,1.026,3.88,3.173],
    [113.37,-38.882,1.343,2.134,3.447],[110.94,-37.037,.881,2.51,3.974],
    [108.97,-34.523,1.163,3.79,4.569],[108.49,-30.951,1.279,2.23,4.739],
    [108.305,-26.14,1.577,3.079,4.91],[110.093,-22.093,1.227,2.368,5.673],
    [111.822,-20.598,1.495,3.136,5.888]])
    put('pineTrailRush',u,v,a,{height:h,step:w,meshSeat:true});
  grass(119.63,-19.826,7.86,2.718,1.354,.353);
  grass(110.233,-20.58,4.665,2.188,1.143,-.43);
  grass(107.864,-30.05,9.705,2.211,1.641);
  grass(115.962,-40.09,9.965,2.519,1.523,-.117);
  grass(125.044,-30.31,7.965,2.519,1.441);
}

function drawPineTrailRush(B,F,o,q){
  const {p}=F;
  const blades=['#5b742b','#6f8136','#8b8b34','#606f2b','#768c42','#948f43'];
  let seed=Math.floor((o.x-o.z)*2116);
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const n=Math.ceil(o.step*(q>1?12:5));
  for(let i=0;i<n;i++){
    const u=o.step*((i+rand())/n-.5),v=rand()*2.022-1.42;
    const h=(.483+.717*rand())*o.height;
    for(let j=0;j<(q?9:4);j++){
      const a=i*4.44+j*2.39,c=Math.cos(a),s=Math.sin(a),w=.028+.019*rand();
      const l=h*(.374+.74*rand()),tx=.126+rand()*.327;
      const col=blades[(j+i)%blades.length];
      const root=width=>p(u-s*width,-.07,v+c*width);
      const mid=width=>p(u+c*tx*.263-s*width,l*.737,v+s*tx*.263+c*width);
      B.quad(root(-w),root(w),mid(w*.617),mid(-w*.617),col,'',.754);
      B.tri(mid(-w*.617),mid(w*.617),p(u+c*tx,l,v+s*tx),col,1.13);
    }
    if(q&&rand()<.313){
      B.rod(p(u,0,v),p(u+.071,h,v-.053),.012,'#8e793d',3);
      B.rod(p(u+.071,h,v-.053),p(u+.078,h+.138,v-.058),.021,'#6c4c32',5,.017);
    }
  }
}

function paintPineDuckweed(g,x,z,q){
  let seed=866328547;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const tints=['#768525','#9e9a44','#9fb650','#6b7c37','#91a839','#527d4a'];
  for(let i=0;i<(q?252:69);i++){
    const a=rand()*Math.PI*2,r=rand()**.34;
    const u=x+8.123*Math.cos(a)*r,v=z+8.538*Math.sin(a)*r;
    if(r<.664&&rand()>.21)continue;
    for(let j=0;j<12;j++){
      const d=rand()*.687,s=.022+rand()*.074;
      g.fillStyle=tints[j%6];
      g.beginPath();g.ellipse(u+d*Math.sin(j*3),v+d*Math.cos(j*3),s,s*.81,a,0,Math.PI*2);g.fill();
    }
  }
}

// Irregular, partly open strips along the track. Keep the breaks in
// the tall pines: low new growth on the clearing, no continuous hedge.
function detailPineGlades(site){
  const route=townSurvey.roads.find(r=>r[0]===589776873)[5];
  const branches=[589793970,589776872,804410716,804410709,804410717,804410718];
  const paths=[];
  const gaps=new Set(townSurvey.roads.filter(r=>branches.includes(r[0])).flatMap(r=>{
    const p=r[5],nodes=[];
    for(let i=0;i<p.length;i+=2){
      nodes.push(p[i]+','+p[i+1]);
      if(!i)continue;
      const x=p[i-2],z=p[i-1],dx=p[i]-x,dz=p[i+1]-z;
      paths.push({x,z,dx,dz,span:dx*dx+dz*dz});
    }
    return nodes;
  }));
  const clear=([x,z],r)=>!paths.some(s=>{
    const u=x-s.x,v=z-s.z,t=Math.min(1,Math.max(0,(u*s.dx+v*s.dz)/s.span));
    return (u-t*s.dx)**2+(v-t*s.dz)**2<(.65+r)**2;
  });
  const turn=[],legs=[];
  let seed=12713,length=0;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  for(let i=2;i<route.length;i+=2){
    const [x,z,X,Z]=route.slice(i-2,i+2),d=Math.hypot(X-x,Z-z);
    if(gaps.has(x+','+z))turn.push(length);
    legs.push({x,z,dx:(X-x)/d,dz:(Z-z)/d,start:length,end:length+d});
    length+=d;
  }
  for(let t=51;t<length-21;t+=2.447+rand()*2.174){
    if(turn.some(v=>Math.abs(v-t)<8.7))continue;
    const s=legs.find(o=>t<o.end),x=s.x+s.dx*(t-s.start),z=s.z+s.dz*(t-s.start);
    const bed=site(x,z,Math.atan2(-s.dz,s.dx));
    const clearing=t>124&&t<223||t>624&&t<985||t>1171;
    const young=clearing&&t<1307;
    // At a hairpin the outside planting follows the curve. Do not let
    // the inside of a tight radius cross the returning tracks.
    if(t>200&&t<235||t>269&&t<307)continue;
    for(const dir of [-1,1]){
      const verge=clearing&&dir<0;
      const pos=dir*(2.808+rand()*1.816);
      if((verge||rand()<.42)&&clear(bed.point(0,pos),2.174)){
        bed.put('titWestShishWeeds',0,pos,0,{step:1.946+rand()*1.372,
          depth:1.013+rand()*1.451,height:verge?.417+.417*rand():.34+.236*rand(),meshSeat:true});
      }
      if(t>980&&t<1032||t>1236&&t<1251||rand()<.64)continue;
      const row=dir*(4.434+rand()*3.291);
      if(!clear(bed.point(.743,row),1.187))continue;
      bed.put('bush',.743,row,t*.167,
        {height:.789+rand()*1.181,wild:true,pineLane:true,pale:rand()<.21,meshSeat:true});
      if(!young||!verge||turn.some(v=>Math.abs(v-t)<16)||rand()<.418)continue;
      const offset=6.441+rand()*9.271;
      const n=1+Math.floor(rand()*3);
      for(let j=0;j<n;j++){
        const pine=rand()<.54,z=-offset-(rand()-.5)*4;
        if(!clear(bed.point(j*2.186-1,z),1.25))continue;
        bed.put('tree',j*2.186-1,z,rand()*6.28,
          {pine,birch:!pine,young:true,bor:true,wild:true,height:3.413+rand()*7.861,meshSeat:true});
      }
    }
  }
}

function pineTrailName(local){
  if(!local||local.dist>12)return;
  switch(local.s.id){
    case 1004345736:return 'Трасса 14К-3';
    case 136993565:return 'Съезд к Ленина';
    case 44948983:return 'Подъём на 14К-3';
    case 1004292898:case 1004292899:case 1004292900:return 'Проезд у «Агроснаба»';
    case 44948984:return 'Улица Ленина';
    case 223729668:return 'Улица Докучаева';
    case 589846116:return 'Тропа в бору';
    case 849575409:return 'Тропа через пути';
    case 44948989:case 44948990:case 136993562:case 136993560:
    case 258500485:case 258500486:return 'Съезд у Нежегольского шоссе';
    case 182828132:return 'Проезд в соснах';
    case 589776873:return 'Бор у улицы Шишкина';
    case 589776872:case 804410716:case 804410717:case 804410718:case 804410709:
    case 589793970:case 849573294:return 'Тропа в бору';
  }
}
