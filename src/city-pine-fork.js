'use strict';

// The paved fork at the junction of Lenina and the bypass.
// All offsets and the shoulder artwork use the same metre frame as
// the pine track, with the sloping highway running towards negative v.
const pineForkGrids=[
  {x:-2672,X:-2512,z:3480,Z:3748,pitch:1},
  {x:-2512,X:-2356,z:3420,Z:3704,pitch:1}
];

function pineForkGrade(x,z,h,cell,nearest,sample,interpolate){
  const smooth=t=>t<=0?0:t>=1?1:t*t*(3-2*t);
  // Two road benches with a drainage hollow between them. The 32 m
  // elevation grid averages the banks and the floor of this hollow.
  const major=nearest(x,z,cell.roads,s=>s.id===1004345736);
  const d=major?major.dist:1e3;
  const lane=nearest(x,z,cell.roads,s=>s.id===136993565||s.id===44948984&&s.atStart<160);
  const link=nearest(x,z,cell.roads,s=>s.id===44948983);
  const track=nearest(x,z,cell.roads,s=>s.id===182828132);
  const b=lane?lane.dist:1e3,c=link?link.dist:1e3;
  if(d<21.5){
    const t=major.t+major.s.atStart-pineTrailStation;
    if(t>38&&t<339){
      const road=interpolate(pineForkProfile,t);
      const verge=road-.014*Math.min(d,4)-.052*Math.max(0,Math.min(d-4,2));
      const cut=smooth((d-5.67)/8.218)*smooth((t-47)/37)*smooth((Math.min(b,c)-4.21)/4.684);
      const depth=1.451+1.714*smooth((t-112)/99);
      h+=(verge-depth*cut-h)*smooth((21.5-d)/7)*smooth((t-38)/34)*smooth((339-t)/37);
    }
  }
  if(b<18){
    const t=lane.s.atStart+lane.t+(lane.s.id===44948984?144.948:0);
    const y=interpolate(pineForkLower,t);
    const bed=y-.013*Math.min(b,3.8)-.066*Math.max(0,Math.min(1.48,b-3.8));
    const lip=track?smooth((track.dist-3.13)/5):1;
    const hollow=smooth((b-4.841)/5.262)*smooth((t-16)/13)*smooth((c-4.05)/4.476)*lip;
    const depth=1.35+.547*Math.cos(t*.063);
    const opening=smooth((d-4.21)/4.04)*smooth((t-4)/8.18);
    h+=(bed-depth*hollow-h)*opening*smooth((18-b)/6.7)*smooth((258-t)/41);
  }
  if(c<15.73){
    const t=link.t+link.s.atStart;
    const y=28.565+3.068*smooth((t-10.53)/80.71);
    const crown=y-.013*Math.min(c,3.57)-.057*Math.max(0,Math.min(c-3.57,2));
    const bed=crown-1.812*smooth((c-4.9)/6.34);
    const weight=smooth((15.73-c)/5.15)*smooth((d-4.218)/3.48)*smooth((b-3.914)/3.37);
    h+=(bed-h)*weight;
  }
  if(track&&track.dist<14){
    const t=track.t+track.s.atStart,c=track.dist;
    const y=sample(track.x,track.z);
    const centre=t<96?y:y+(29.228-.651*smooth((t-149)/53)-y)*smooth((t-96)/37);
    const shelf=centre-.011*Math.min(c,1.9)-.042*Math.max(0,c-2);
    const approach=smooth((t-181)/18),width=7.39+approach*6.61;
    const weight=smooth((width-c)/(width-2.95-approach*5.46))*
      smooth((b-4.07)/4.3)*smooth(t/16)*smooth((209.604-t)/3.48);
    h+=(shelf-h)*weight;
    // The parking patch in the trees is just above the wet wheel ruts.
    const side=(z-track.z)*track.s.dx-(x-track.x)*track.s.dz;
    if(side>0&&t>134&&t<163){
      const q=Math.hypot((t-148.2)*.93,side-4.94);
      h+=(29.207-h)*smooth((7.31-q)/4.4);
    }
  }
  return h;
}

const pineForkProfile=[
  [38,29.497],[64,28.758],[84,28.803],[108,29.048],[130,29.413],
  [165,30.246],[200,31.011],[224,31.404],[256,31.664],[281,31.771],
  [312,31.454],[339,31.108]
];
const pineForkLower=[
  [0,29.061],[16,29.186],[34,29.044],[63,28.742],[96,28.526],
  [121,28.593],[145,28.595],[174,28.741],[199,29.127],[238,29.561],[258,29.473]
];

// Work in distance along each surveyed branch. Offsets are positive
// to the left of the way, including on the return leg and the track.
let pineForkAxes;
function pineForkPaths(){
  if(pineForkAxes)return pineForkAxes;
  const [X,Z,a]=pineTrailOrigin,c=Math.cos(a),s=Math.sin(a);
  function axis(id){
    const row=townSurvey.roads.find(o=>o[0]===id)[5],legs=[];
    let length=0;
    for(let i=0;i<row.length-2;i+=2){
      const x=row[i]-X,z=row[i+1]-Z,dx=row[i+2]-row[i],dz=row[i+3]-row[i+1];
      const d=Math.hypot(dx,dz);
      if(d<1e-5)continue;
      legs.push({u:x*c-z*s,v:x*s+z*c,du:(dx*c-dz*s)/d,dv:(dx*s+dz*c)/d,t:length,d});
      length+=d;
    }
    function at(t,b=0){
      const i=legs.findIndex(seg=>seg.t+seg.d>t);
      const n=i<0?legs.length-1:i,leg=legs[n],k=t-leg.t;
      const U=leg.u+leg.du*k,V=leg.v+leg.dv*k;
      // The bisector at every vertex keeps the edge markings and
      // folds of the steel beam continuous around the bends.
      let du=leg.du,dv=leg.dv;
      const blend=Math.min(3.71,leg.d*.5);
      const turn=k<blend?legs[n-1]:k>leg.d-blend?legs[n+1]:null;
      if(turn){
        const f=.5*(1-Math.max(0,Math.min(k,leg.d-k))/blend);
        du+=(turn.du-du)*f;dv+=(turn.dv-dv)*f;
      }
      const m=Math.atan2(du,dv);
      return [U+b*Math.cos(m),V-b*Math.sin(m),m];
    }
    return Object.assign(at,{lengthM:length});
  }
  const main=axis(1004345736);
  pineForkAxes={highway:(t,b)=>main(t+pineTrailStation,b),spur:axis(136993565),
    rise:axis(44948983),south:axis(44948984),trail:axis(182828132)};
  return pineForkAxes;
}

function pineForkOpening(x,z,roads,nearest){
  const [X,Z,a]=pineTrailOrigin;
  const u=(x-X)*Math.cos(a)-(z-Z)*Math.sin(a),v=(x-X)*Math.sin(a)+(z-Z)*Math.cos(a);
  if(u> -18&&u<26&&v< -38&&v> -304&&Math.abs(u-3.1)<14.37+1.032*Math.sin(v*.12))return true;
  if(u>141&&u<276&&v< -127&&v> -199){
    const road=nearest(x,z,roads,s=>s.id===182828132);
    if(road&&road.dist<8.015)return true;
  }
  if(u< -9||u>154||v> -92||v< -278)return false;
  const p=nearest(x,z,roads,s=>s.id===136993565||s.id===44948983||
    s.id===44948984&&s.atStart<52||s.id===182828132);
  if(!p)return false;
  if(p.s.id===182828132)return p.dist<(p.s.atStart+p.t<126?3.7:8.63);
  return p.dist<11.29+1.356*Math.sin(v*.293);
}

function detailPineFork(site,model){
  const {point,car,put}=site(...pineTrailOrigin);
  const {highway,spur,rise,south,trail}=pineForkPaths();
  const post={step:.079,fenceWidth:.079,meshSeat:true};
  const signal=(kind,way,t,b,reverse,opts={})=>{
    const [u,v,a]=way(t,b);
    put('pineFork'+kind,u,v,a+(reverse?Math.PI:0),{...post,...opts});
  };
  put('pineForkIsland',7.803,-137.32,-.212,{...post,step:.588,fenceWidth:.134});
  // The triangular sign beyond the chevrons faces the returning traffic.
  put('pineForkYield',9.083,-139.44,2.646,post);
  signal('Limit',spur,68.776,-4.732,true);
  signal('Yield',rise,82.34,-4.808,true);
  signal('Yield',rise,19.65,4.989,false);
  for(const [i,t] of [28.476,38.125,48.849,59.087,69.62,80.896,91.222,93.417].entries())
    signal('Marker',spur,t,i===7?-4.213:4.152+(i%3)*.06,true,
      {step:.19,fenceWidth:.147,tilt:i===6?.21:i===2?-.078:i===7?-.126:0,red:i===7});
  const poles=[
    [15.256,-73.493,-.028],[23.194,-117.37,-.286],[46.81,-165.395,-.586],
    [75.078,-198.692,-.748],[101.463,-229.896,-.63],[123.865,-269.984,-.53]];
  for(let i=1;i<poles.length;i++){
    const [u,v,a]=poles[i],[U,V,A]=poles[i-1];
    put('pineTrailPole',u,v,a,{step:.19,fenceWidth:.172,meshSeat:true,stay:i===1||i===3,
      nextHeading:pineTrailOrigin[2]+A,next:point(U,V)});
  }
  const [pu,pv,pa]=poles[0];
  put('pineForkBrace',pu+1.47*Math.cos(pa)+2.073*Math.sin(pa),
    pv-1.47*Math.sin(pa)+2.073*Math.cos(pa),pa,{step:.24,fenceWidth:.227,meshSeat:true});
  // The headwall along the bottom of the western swale is recessed
  // behind the last white delineator, clear of the service entrance.
  const [u,v,a]=spur(93.7,7.85);
  put('pineForkDrain',u,v,a,{step:3.115,fenceWidth:.29,meshSeat:true});
  const [x,z]=trail(148.2,-4.94);
  car(x,z,2.104,'#263048','hatch',
    {pineForkParking:true,l:4.148,w:1.732,h:1.478,axles:[-1.267,1.233]});

  // Each panel follows both the horizontal and the vertical alignment.
  // Leave the two slip mouths open even where the centre lines overlap.
  function barrier(rows,side,lowerStart=true,lowerEnd=true){
    const pts=[];
    const append=([u,v])=>{
      const prev=pts.at(-1),d=prev?Math.hypot(u-prev.u,v-prev.v):0;
      if(!prev||d>.06)pts.push({u,v,t:(prev?.t??0)+d});
    };
    for(const row of rows){
      if(typeof row[0]!=='function'){append(row);continue}
      const [axis,start,end,offset]=row,n=Math.ceil(Math.abs(end-start)/2.027);
      for(let i=0;i<=n;i++)append(axis(start+(end-start)*i/n,offset));
    }
    const length=pts.at(-1).t;
    const taper=t=>Math.min(1,lowerStart?t/5.823:1,lowerEnd?(length-t)/6.7:1);
    for(let i=1;i<pts.length;i++){
      const lo=pts[i-1],hi=pts[i],width=hi.t-lo.t;
      const turn=Math.atan2(lo.v-hi.v,hi.u-lo.u);
      put('pineForkRail',(lo.u+hi.u)/2,(lo.v+hi.v)/2,turn,{
        step:width+.011,fenceWidth:.182,meshSeat:true,side,
        level0:taper(lo.t),level1:taper(hi.t),peg:i%3===2,support:i>1
      });
    }
  }
  barrier([[highway,106.27,318.55,4.721]],1);
  barrier([[highway,142.11,230.267,-4.707],[7.783,-232.03],[8.245,-233.71],
    [9.141,-235.447],[10.262,-236.689],[11.637,-237.245],[13.17,-237.211],
    [14.523,-236.578],[15.787,-235.571],[rise,69.2,21.227,4.202]],-1);
  barrier([[south,41.157,7.025,4.478],[82.971,-237.082],[81.863,-236.03],[80.01,-234.689],[78.222,-233.1],
    [76.543,-231.517],[rise,6.118,85.237,-4.178],[11.737,-253.644],[10.378,-255.526],
    [9.494,-257.042],[8.663,-258.858],[8.115,-260.964],[highway,263.26,319.087,-4.723]],-1);
  detailPineForkBanks(put);
  detailPineForkYard(site,model);
}

function detailPineForkBanks(put){
  const {highway,spur,rise,south,trail}=pineForkPaths();
  const tree=(u,v,h,birch=false)=>put('tree',u,v,u*.731-v*.335,
    {height:h,wild:true,bor:true,birch,pine:!birch,meshSeat:true});
  const bush=(u,v,h)=>put('bush',u,v,v*.617,{height:h,wild:true,bor:true,meshSeat:true});
  const bank=(axis,rows)=>{
    for(const [t,b,length,depth,height] of rows){
      const [u,v,a]=axis(t,b);
      put('titWestShishWeeds',u,v,a-Math.PI/2,
        {step:length,depth,height,skipBlock:true,meshSeat:true});
    }
  };
  bank(highway,[[48,-7.19,16,3.1,.612],[64,-10.984,13.13,3.607,.686],
    [78,-9.173,11,2.417,.63],[92,-10.024,14.4,3.632,.61],[108,-8.916,9.288,2.27,.647],
    [63,7.284,17.1,3.14,.656],[101,6.54,16.293,2.527,.723],[127,8.036,11.58,2.93,.516],
    [144,7.897,12.21,2.427,.873],[171,8.386,17.39,3.01,.627],[196,8.192,18.434,2.96,.754],
    [214,9.689,14.818,3.023,.652],[231,6.814,11.34,2.25,.618],[254,8.212,13.04,3.26,.548],
    [270,6.91,12.643,3.016,.674],[163,-7.53,13.458,3.437,.641],[185,-10.058,17.52,2.594,.693],
    [205,-8.053,15.891,2.627,.816],[220,-7.361,10.832,2.185,.651]]);
  bank(spur,[[20,-6.754,14.62,3.446,.728],[37,-8.58,16.285,3.769,.819],
    [48,-6.133,10.4,2.897,.625],[56,-7.8,8.272,3.53,.84],[68,-8.625,15.443,5.08,.835],
    [84,-6.985,13.08,3.544,.775],[101,-7.632,11.08,3.714,.716],[135,-6.15,9.848,2.646,.664],
    [26,5.092,6.192,1.63,.465],[41,6.789,16.191,3.357,.547],[56,7.63,9.395,3.874,.642],
    [71,7.338,16.402,3.612,.58],[83,6.193,12.81,3.192,.792],[97,8.08,11.19,3.437,.664],
    [111,7.312,10.829,3.965,.729]]);
  bank(rise,[[31,7.058,12.15,3.184,.815],[46,7.196,13.415,3.213,.912],[62,7.996,11.7,3.846,.716],
    [27,-7.665,17.8,3.82,.81],[52,-6.091,15.379,2.957,.647],[70,-7.42,14.525,2.44,.654],
    [82,-6.21,9.391,2.069,.769]]);
  bank(south,[[13,-7.153,14.458,3.47,.8],[28,-7.679,14.372,3.353,.642],[42,-6.34,10.22,2.88,.653],
    [31,6.987,16.32,3.886,.686]]);
  bank(trail,[[137,-2.613,9.24,2.042,.565],[161,-3.386,11.961,2.18,.419],[173,-3.55,9.243,2.23,.543],
    [191,-3.61,12.689,2.642,.712],[194,3.833,7.381,2.047,.648],[182,4.355,11.62,2.74,.557],
    [168,2.928,14.88,2.11,.482],[149,4.071,13.431,2.316,.556],[133,3.144,12.813,2.031,.578]]);
  for(const [u,v,h] of [
    [14.256,-48.384,18.125],[17.138,-52.019,21.888],[17.041,-59.627,17.646],
    [20.31,-76.118,20.042],[17.943,-82.453,16.844],[23.416,-96.791,15.793],
    [26.531,-109.537,19.038],[29.825,-124.236,18.961],[33.643,-132.54,17.17],
    [-13.48,-55.14,18.419],[-10.73,-70.075,21.77],[-11.093,-105.961,17.9],
    [-9.846,-116.83,20.297],[-13.53,-119.913,21.684],[-12.713,-133.47,20.958],
    [-11.234,-145.412,19.764],[-9.845,-152.677,16.843],[-12.368,-163.62,18.943],
    [-13.934,-173.049,17.94],[-10.51,-177.073,19.97],[-11.067,-191.327,17.162],
    [-11.729,-194.672,20.917],[-12.134,-204.449,16.182],[-9.761,-207.04,19.718],
    [-11.81,-219.608,18.6],[-10.39,-227.392,20.086],[-8.838,-231.797,17.43],
    [-12.701,-235.399,19.566],[-12.081,-242.951,17.712],[-11.782,-259.174,17.644],
    [-10.674,-274.392,21.433],[-11.181,-278.624,18.036]])tree(u,v,h);
  for(const [u,v,h] of [
    [12.42,-44.71,7.62],[13.31,-59.34,9.927],[12.25,-62.41,12.457],
    [18.4,-77.7,10.463],[12.738,-83.749,8.681],[15.287,-92.63,12.756],
    [15.532,-95.522,8.033],[16.117,-98.671,13.332],[17.523,-107.514,10.371],
    [19.08,-111.135,8.324],[18.827,-116.231,12.07],[23.54,-122.486,8.432],
    [26.594,-125.189,12.366],[24.763,-130.512,8.917],[29.117,-134.652,10.433],
    [28.653,-138.893,7.411],[34.141,-142.018,11.082],[35.543,-145.167,13.692],
    [39.408,-150.226,9.017],[44.813,-152.392,12.594],[45.19,-158.813,8.184],
    [40.726,-159.113,11.64],[49.369,-161.177,13.649],[54.185,-168.923,7.218],
    [52.747,-173.328,8.924],[54.556,-174.782,12.395],[60.621,-179.417,13.16],
    [62.847,-181.214,7.061],[66.597,-187.392,11.617],[67.143,-188.92,9.339],
    [72.113,-192.659,10.809],[76.434,-193.422,8.548],
    [-7.762,-83.619,9.013],[-11.831,-97.353,8.48],[-8.19,-112.421,7.775],
    [-6.796,-152.791,9.677],[-8.611,-198.751,11.07],[-5.963,-221.311,9.875],
    [19.713,-247.711,10.993],[21.965,-248.63,13.68],[24.933,-247.19,8.397],
    [39.665,-235.348,9.323],[42.261,-237.79,11.918],[57.839,-234.337,9.685],
    [85.114,-212.266,8.722],[91.3,-215.903,10.368]])tree(u,v,h,true);
  for(const [u,v,h] of [
    [13.71,-54.128,1.16],[12.06,-76.622,2.08],[14.279,-86.192,2.576],
    [15.776,-92.245,1.79],[15.414,-104.572,1.312],[21.073,-114.386,2.827],
    [24.313,-125.988,2.988],[23.932,-131.941,1.267],[27.49,-138.385,1.047],
    [33.845,-146.173,2.068],[34.275,-149.168,1.774],[37.872,-152.282,2.075],
    [37.76,-155.113,1.157],[44.369,-161.721,1.787],[49.569,-164.712,1.602],
    [49.667,-168.615,1.278],[54.544,-177.889,1.68],[58.229,-180.451,2.168],
    [61.727,-185.421,1.395],[66.122,-190.997,2.117],[69.935,-192.731,2.059],
    [72.227,-195.106,1.167],[75.923,-194.036,1.676],[80.927,-212.688,1.216],
    [12.538,-156.719,1.534],[13.891,-164.776,2.03],[16.448,-171.112,1.848],
    [17.71,-176.698,1.33],[20.814,-190.11,1.849],[23.828,-189.574,1.675],
    [29.368,-188.532,1.034],[36.16,-184.136,1.292],[39.184,-189.497,.892],
    [46.851,-194.825,1.123],[52.226,-198.283,1.341],[53.043,-197.338,.925],
    [23.779,-246.788,1.56],[26.936,-248.007,2.217],[35.671,-235.764,.921],
    [45.371,-232.631,1.553],[55.382,-231.127,1.891],[62.746,-231.432,1.681],
    [82.961,-213.845,2.019],[85.362,-216.365,2.19],[88.956,-223.514,1.087]])bush(u,v,h);

  // The wheel ruts here have no high hedge. Leave sight lines to the
  // parked car and continue the red pine trunks beyond both banks.
  for(const [t,b,h] of [
    [193.32,5.537,18.561],[189.84,8.598,20.535],[185.303,4.773,19.642],[181.827,6.914,22.029],
    [176.991,5.814,17.311],[170.917,7.271,18.637],[167.046,4.193,21.133],[164.233,7.954,18.516],
    [159.445,5.991,19.719],[155.873,4.868,21.786],[152.135,8.145,19.341],[147.157,7.871,18.178],
    [145.892,4.685,19.844],[141.533,7.043,22.145],[138.23,6.013,19.518],[134.64,4.563,16.928],
    [131.811,6.039,21.231],[126.317,4.416,19.706],[192.925,-7.734,17.976],
    [188.34,-5.535,18.35],[184.792,-7.83,21.54],[179.91,-8.264,19.711],
    [176.832,-4.283,19.913],[175.262,-7.318,17.021],[171.271,-5.841,20.073],
    [166.348,-7.716,20.882],[161.317,-7.09,19.074],[157.113,-8.371,21.692],
    [154.571,-6.889,18.541],[149.317,-8.862,18.937],[143.834,-8.622,17.421],
    [141.953,-5.025,20.314],[138.577,-7.193,21.951],[135.351,-5.064,18.911],
    [132.599,-8.713,19.672],[128.029,-6.071,20.748]]){
    const [u,v]=trail(t,b);
    tree(u,v,h);
  }
  put('pineForkBirch',39.89,-151.82,.671,{step:6.873,fenceWidth:.231,meshSeat:true});
  for(const [u,v,a,l] of [[11.473,-154.728,-.56,4.713],[18.432,-173.784,1.06,5.381],
    [20.051,-179.474,1.34,4.576],[25.713,-185.336,-.668,3.067],[33.921,-186.237,.717,3.632],
    [87.921,-187.735,.581,3.056],[96.818,-195.615,-.186,4.376],[110.13,-181.738,-.27,3.751]])
    put('titWestLog',u,v,a,{step:l,meshSeat:true});
}

function drawPineForkRail(B,F,o,q,world){
  const {p,box}=F,half=o.step/2,d=o.side;
  const seat=p(0,0)[1];
  function height(x,l){
    const t=p(x,0);
    return world.surface(t[0],t[2])-seat-.166+.746*l;
  }
  const h0=height(-half,o.level0),h1=height(half,o.level1);
  // A folded W beam. Four separate shaded faces keep its profile
  // legible at rider height, even with no direct light.
  const lips=q?[[.171,.018],[.123,.018],[.079,.088],[.036,.088],
    [.001,.029],[-.037,.088],[-.086,.088],[-.132,.013],[-.167,.013]]:
    [[.161,.018],[.082,.088],[.001,.029],[-.086,.088],[-.161,.018]];
  const tint=q?[.958,1.08,1,.61,1.145,.89,.651,.823]:[1.07,.68,1.024,.741];
  for(let i=1;i<lips.length;i++){
    const [y,z]=lips[i-1],[Y,Z]=lips[i];
    B.quad(p(-half,h0+y,d*z),p(half,h1+y,d*z),p(half,h1+Y,d*Z),
      p(-half,h0+Y,d*Z),o.steel||'#bab8b0','',tint[i-1]);
  }
  if(!o.support||o.level0<.117)return;
  // A short channel section, alternating reflective buttons and a
  // bolt through the overlap rather than a solid beam down to grade.
  const x=-half+.06,h=h0+(h1-h0)*.06/o.step;
  const foot=h-.763*o.level0-.165;
  box(x,foot,-d*.055,.117,h-foot+.102,.081,'#868782');
  if(q){
    for(const dir of [-1,1])box(x+dir*.058,foot,-d*.05,.019,h-foot+.104,.137,'#a5a39a');
    box(x,h-.087,0,.203,.179,.062,'#9b9d98');
    for(const y of [-.061,.062]){
      box(x-.022,h+y,.099*d,.034,.034,.025,'#686d70');
      box(x-.022,h+y,.111*d,.022,.021,.011,'#dcd7ca');
    }
    const l=half*.875;
    B.rod(p(-l,h0+.156,.021*d),p(l,h1+.156,.021*d),.008,'#ccc9bb',5);
  }
  if(o.peg&&o.level0>.84){
    box(x,h-.088,.12*d,.139,.176,.059,'#e1ddc8');
    for(const k of [-1,1])box(x+.064*k,h-.069,.12*d,.019,.139,.052,
      k*d<0?'#ab2a26':'#e9e2d1');
  }
}

function drawPineForkProp(B,F,o,q,world){
  if(o.kind==='pineForkScreen'||o.kind==='pineForkGate')return drawPineForkScreen(B,F,o,q,world);
  if(o.kind==='pineForkRail')return drawPineForkRail(B,F,o,q,world);
  const {p,box,plane,post,disk}=F;
  const white='#e6e2d3',red='#b02729',grey='#848788',charcoal='#222528';
  const rod=(u,y,v,U,Y,V,r,c,n=6)=>B.rod(p(u,y,v),p(U,Y,V),r,c,n);
  if(o.kind==='pineForkBrace'){
    const top=p(-1.429,0,-2.073);
    top[1]=world.surface(top[0],top[2])+6.18;
    B.rod(p(0,-.132),top,.124,'#969288',6,.099);
    return;
  }
  if(o.kind==='pineForkBirch'){
    // A fallen birch with a lifted fork and flaking bark.
    const tip=o.step/2,foot=p(-tip,0),root=p(tip,0),ground=p(0,0)[1];
    const y0=world.surface(foot[0],foot[2])-ground+.089;
    const y1=world.surface(root[0],root[2])-ground+.6;
    const h=t=>y0+(y1-y0)*t;
    const k=t=>o.step*t-tip;
    B.rod(p(-tip,y0),p(tip,y1),.093,white,8,.161);
    B.rod(p(tip,y1),p(tip+.031,y1,.066),.166,'#927858',7,.143);
    for(let i=1;i<8;i++){
      const b=i*.118,d=i%2?1:-1,l=.379+(i%3)*.255;
      const end=p(k(b)-l,h(b)+l*.772,l*d*.712);
      B.rod(p(k(b),h(b)),end,.043,'#aca899',5,.018);
      if(q)B.rod(end,p(k(b)-l*1.52,h(b)+l*.898,l*d*1.23),.019,'#51493b',4,.007);
    }
    if(q)for(let i=0;i<34;i++){
      const t=(i+1)/36;
      B.rod(p(k(t),h(t)),p(k(t)+.018+i%4*.01,h(t)),.108+t*.064,'#605e53',7);
    }
    return;
  }
  if(o.kind==='pineForkDrain'){
    box(0,-.41,0,3.126,1.25,.25,'#958f82');
    box(-.041,.787,0,3.341,.124,.296,'#aca598');
    for(const sign of [-1,1]){
      const z=sign*.133;
      disk(-.248,.242,z,.502,'#6a665d',.794,18);
      disk(-.248,.242,z+.006*sign,.38,'#2d2b24',.691,18);
      box(sign*1.377,-.026,0,.166,1.39,.186,'#797468');
      rod(-1.3,1.219,z,1.37,1.13,z,.031,'#6b675e');
      if(!q)continue;
      for(let j=0;j<4;j++)rod(-.633,.28,.22*sign,-.553+j*.188,.666,.149*sign,.016,'#40392e');
    }
    rod(-1.616,.5,.456,-.13,.061,.9,.085,white);
    return;
  }
  if(o.kind==='pineForkMarker'){
    const S=o.tilt;
    const corner=(side,h,v)=>p(S*h+side*.096,h,v);
    for(const d of [-1,1]){
      const band=(l,r,L,R,c,v)=>B.quad(corner(-1,l,v*d),corner(1,r,v*d),
        corner(1,R,v*d),corner(-1,L,v*d),c,'',.936);
      band(-.14,-.14,.795,.795,'#dddacb',.068);
      band(.614,.475,.795,.653,charcoal,.074);
      if(q){
        band(.72,.582,.78,.642,o.red&&d>0?'#994238':'#47484a',.077);
        B.quad(corner(d,-.14,-.068),corner(d,-.14,.068),
          corner(d,.795,.068),corner(d,.795,-.068),'#a6a296');
      }
    }
    box(.784*S,.777,0,.187,.033,.136,'#c7c5b7');
    return;
  }
  const yieldSign=o.kind==='pineForkYield',island=o.kind==='pineForkIsland';
  const h=yieldSign?2.395:island?2.939:2.368;
  post(0,-.16,0,.043,h+.212,island?grey:white,.034,8);
  if(!island)post(0,-.08,0,.045,.786,'#3b463b',.041,8);
  if(yieldSign){
    const tri=(r,z,color)=>B.tri(p(0,h-r*.577,z),p(-r*.5,h+r*.289,z),
      p(r*.5,h+r*.289,z),color,.964);
    tri(.965,.031,grey);
    tri(.953,.046,white);
    tri(.931,.052,red);
    tri(.716,.059,white);
  }else if(island){
    box(0,.191,.035,.61,2.133,.06,grey);
    plane(0,.204,.068,.59,2.106,white);
    for(let i=0;i<4;i++){
      const b=.219+i*.521;
      for(const d of [-1,1])
        B.quad(p(0,b+.225,.078),p(.292*d,b,.078),p(.292*d,b+.248,.078),p(0,b+.474,.078),red,'',.995);
    }
    disk(0,h,.04,.418,grey,.949,32);
    disk(0,h,.052,.409,white,.984,32);
    disk(0,h,.059,.386,'#214687',1.125,32);
    for(const d of [-1,1]){
      rod(.021*d,h+.13,.071,.213*d,h-.144,.071,.03,white);
      B.tri(p(.257*d,h-.211,.087),p(.095*d,h-.161,.087),p(.243*d,h-.048,.087),white);
    }
  }else{
    disk(0,h,.042,.401,grey,.912,32);
    disk(0,h,.048,.393,white,1,32);
    disk(0,h,.055,.376,red,1,32);
    disk(0,h,.061,.307,white,1,32);
    plane(.068,h-.078,.069,.285,.178,charcoal);
    plane(-.135,h-.081,.069,.104,.131,charcoal);
    plane(-.186,h-.073,.069,.062,.076,charcoal);
    B.tri(p(-.185,h+.049,.069),p(-.215,h-.011,.069),p(-.17,h-.011,.069),charcoal);
    plane(-.152,h-.004,.073,.065,.044,white);
    plane(-.073,h-.076,.073,.081,.039,charcoal);
    for(let u of [-.137,.113]){
      disk(u,h-.099,.075,.047,white,.948,16);
      disk(u,h-.106,.08,.037,charcoal,.96,16);
    }
  }
  if(q)for(const d of [-1,1]){
    box(0,h+d*.155,-.008,.278,.043,.033,'#686965');
    box(0,h+d*.155,-.024,.094,.069,.042,'#969995');
  }
}

// Only tiles crossed by the spur or track use the wet aggregate shader.
function pineForkRain(cell){
  return cell.x< -2310&&cell.z>3380&&cell.z<3770&&
    cell.roads.some(s=>s.id===182828132||s.id===136993565);
}

function pineRoadPaint(g){
  const stroke=(pts,w,col,dash=[],phase=0)=>{
    g.beginPath();
    for(let i=0;i<pts.length;i++){
      const [u,v]=pts[i];
      if(i)g.lineTo(u,v);else g.moveTo(u,v);
    }
    g.lineWidth=w;g.strokeStyle=col;
    g.setLineDash(dash);g.lineDashOffset=phase;
    g.stroke();
  };
  const path=(way,from,to,b)=>{
    const count=Math.ceil(Math.abs(to-from)/1.689),pts=[];
    for(let i=0;i<=count;i++)pts.push(way(from+(to-from)*i/count,b));
    return pts;
  };
  const fill=(pts,col)=>{
    g.beginPath();g.moveTo(pts[0][0],pts[0][1]);
    for(let i=1;i<pts.length;i++)g.lineTo(pts[i][0],pts[i][1]);
    g.closePath();g.fillStyle=col;g.fill();
  };
  const line=(axis,l,r,b,w,col,dash)=>stroke(path(axis,l,r,b),w,col,dash);
  return {stroke,path,fill,line};
}

function paintPineFork(g,q,cx,cz,reach){
  const [x,z,a]=pineTrailOrigin,U=(cx-x)*Math.cos(a)-(cz-z)*Math.sin(a),V=(cx-x)*Math.sin(a)+(cz-z)*Math.cos(a);
  const clip=1.415*reach+11;
  if(U+clip< -11||U-clip>351||V-clip> -27||V+clip< -406)return;
  const {highway,spur,rise,south,trail}=pineForkPaths();
  const near=(u,v,r=0)=>Math.abs(u-U)<clip+r&&Math.abs(v-V)<clip+r;
  const {stroke,path,fill,line}=pineRoadPaint(g);
  g.save();g.translate(x,z);g.rotate(-a);
  g.lineJoin='round';g.lineCap='butt';
  const base='#696868',lime='#e4e0d1',faded='#dedbcbbd',rubber='#302c291b';
  if(near(287,-143,63))paintPineForkYard(g,q,stroke,fill);
  if(V+clip> -215&&U-clip<278&&U+clip>51)
    paintPineForkTrack(g,q,{near,fill,stroke,line,path,spur,trail});
  if(near(6,-123,32)){
    // Flush wedge between the two tapering white lines.
    fill([[5.58,-93.8],[7.176,-99.7],[9.32,-111.781],spur(18,-3.61),spur(25,2.4),
      [8.037,-133.603],[6.02,-132.3]],base);
    stroke([[7.259,-99.725],[7.844,-105.437],[9.02,-111.47],spur(10.03,-3.461)],
      .362,'#4d4946ad');
  }
  if(near(75,-224,28)){
    fill([[62.18,-220.856],[64.912,-216.36],[66.798,-214.031],
      [69.19,-208.53],[83.112,-227.27],[85.45,-233.343],[79.644,-231.677],[73.498,-227.976]],base);
  }
  if(near(9,-251,27)){
    fill([[4.911,-229.13],[7.334,-234.714],[8.712,-237.175],[10.405,-238.12],
      [12.315,-238.06],rise(68,-.979),[10.806,-253.396],[8.378,-257.824],[7.487,-262.19],
      [4.67,-267.135]],base);
  }

  // Traffic wear is parallel to each carriageway. Small patch seams
  // stop short of the painted edges. Keep the centre of the main road.
  const drives=[[highway,45,321,4],[spur,9.12,spur.lengthM,3.65],
    [rise,9.19,86.51,3.52],[south,0,186.38,3.65]];
  for(const [way,lo,hi,r] of drives){
    const mid=way((lo+hi)*.5);
    if(!near(mid[0],mid[1],(hi-lo)*.5))continue;
    for(const dir of [-1,1]){
      const offset=dir*r*.51;
      line(way,lo,hi,offset,2.918,'#c7bdad0f');
      if(!q)continue;
      for(const wheel of [-.78,.78]){
        line(way,lo,hi,offset+wheel,.594,'#453a2e0c');
        line(way,lo,hi,offset+wheel,.218,rubber);
      }
    }
    if(!q)continue;
    for(let n=Math.ceil(lo);n<hi;n++){
      const [u,v,a]=way(n);
      if(!near(u,v))continue;
      let seed=n*54114+Math.round(1007*r);
      const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
      g.save();g.translate(u,v);g.rotate(-a);
      const left=n%2===0?1:-1;
      if(rand()<.115){
        g.fillStyle='#443d372a';
        g.beginPath();g.ellipse((r-.7)*left,.31,.033+rand()*.176,.12+rand()*.373,rand()*.5,0,6.284);g.fill();
      }
      for(let j=0;j<20;j++){
        const d=(j%3===0?r-.227+rand()*.671:r*rand())*(rand()>.5?-1:1);
        g.fillStyle=Math.abs(d)>r-.194?(j%2?'#40342c59':'#96806171'):
          (j%3?'#3f382b29':'#c6c2ac2b');
        g.fillRect(d,rand(),.023+rand()*.096,.062+rand()*.167);
      }
      g.restore();
    }
  }
  if(U-clip<42){
    line(highway,43.976,319.88,3.796,.118,faded);
    line(highway,95,249,.266,.115,lime,[3.98,2.041]);
    line(highway,129.39,231.54,-3.83,.121,lime);
    line(highway,263.26,319.41,-3.831,.121,lime);
    line(highway,58.74,84.6,-3.789,.13,faded);
    stroke([highway(84.6,-3.789),[6.318,-94.793],[6.858,-100.269],[8.046,-106.673],
      [9.376,-111.736],...path(spur,8.35,22,-3.381)],.119,lime);
    // Asphalt repair seam separating the through road and the ramp.
    stroke([[5.558,-88.07],[5.716,-99.214],[6.235,-105.616],[6.645,-113.173],
      [6.802,-118.4],[7.869,-123.603],[7.928,-124.22],[8.797,-128.18],[9.178,-128.379],
      [10.217,-131.46],[11.634,-134.833]],.097,'#34302de0');
    stroke([[6.833,-129.581],[6.901,-116.28],[7.288,-118.937],[8.174,-123.696],
      [9.052,-127.419],[9.847,-129.807],spur(23.61,3.396)],.148,lime);
    stroke([[6.129,-98.066],[7.295,-106.623],[8.861,-114.467],spur(14.532,0)],.136,faded,[2.73,1.46]);
    stroke([highway(231.54,-3.83),[7.021,-236.319],[8.179,-238.851],[9.743,-240.199],
      [11.342,-240.791],rise(75.66,3.209)],.112,lime);
    stroke([rise(83.31,-3.244),[11.517,-251.118],[9.335,-254.343],
      [7.985,-257.24],[7.146,-260.549],highway(263.26,-3.831)],.115,lime);
  }
  if(U+clip>4&&U-clip<177){
    line(spur,14.532,129.074,0,.127,lime);
    line(spur,22,spur.lengthM,-3.381,.122,lime);
    line(spur,23.61,124.911,3.396,.123,lime);
    line(spur,129.074,spur.lengthM,0,.123,lime,[.751,.636]);
    line(rise,17.92,83.62,0,.127,lime);
    line(rise,83.62,89.07,0,.126,faded,[.805,.63]);
    line(rise,19.564,75.66,3.209,.121,lime);
    line(rise,10.48,83.31,-3.244,.118,lime);
    stroke([rise(10.48,-3.244),[74.367,-228.581],[78.345,-231.373],[81.585,-233.539],
      south(6.142,3.396)],.12,lime);
    stroke([spur(124.911,3.396),[67.925,-214.061],[66.38,-215.813],
      rise(19.564,3.209)],.116,lime);
    stroke([rise(17.92,0),[69.492,-221.139],[71.387,-220.589],[73.033,-219.613],
      [73.788,-218.361]],.103,faded,[.62,.547]);
    line(south,0,81.89,0,.123,lime);
    line(south,0,81.89,-3.381,.119,lime);
    line(south,6.142,81.89,3.396,.118,lime);
  }
  g.setLineDash([]);g.lineDashOffset=0;
  if(near(13,-132,16)){
    for(const [u,v,l,r,b] of [[8.885,-133.937,1.841,.378,-.383],[9.873,-135.043,.785,.272,-.451],
      [18.076,-130.7,1.27,.308,-.525],[18.827,-131.764,.516,.152,-.627]])
      wetPineRut(g,u,v,l,r,b);
  }
  g.restore();
}

function wetPineRut(g,u,v,l,r,b){
  g.save();g.translate(u,v);g.rotate(-b);
  const pts=[];
  for(let i=0;i<34;i++){
    const a=6.283*i/34,k=1+.096*Math.sin(5.4*a+u)+.061*Math.cos(3*a+v);
    pts.push([r*Math.cos(a)*k,l*Math.sin(a)*k]);
  }
  g.beginPath();
  for(const [x,z] of pts)g.lineTo(x,z);
  g.closePath();g.strokeStyle='#594837be';g.lineWidth=.211;g.stroke();
  g.fillStyle='#504c42';g.fill();
  g.globalCompositeOperation='destination-out';g.fillStyle='rgba(0,0,0,.62)';g.fill();
  g.globalCompositeOperation='source-over';g.strokeStyle='#898372';g.lineWidth=.037;g.stroke();
  g.restore();
}

function paintPineForkTrack(g,q,{near,fill,stroke,line,path,spur,trail}){
  const end=trail.lengthM;
  g.save();g.lineCap='round';
  line(trail,.05,end-5.464,0,3.717,'#7f725c');
  line(trail,.05,end-5.464,0,3.445,'#a39678');
  line(trail,.05,end-6.02,0,1.694,'#85775c');
  line(trail,.05,end-10.649,0,.918,'#6a7046');
  line(trail,133.719,end-6.292,0,2.526,'#8e775e');
  for(const dir of [-1,1]){
    line(trail,.24,end-6.791,dir*.838,.712,'#b09a77');
    line(trail,14.466,end-6.791,dir*.777,.371,'#92785d');
    line(trail,136.811,end-6.94,dir*.824,.619,'#79644e');
    line(trail,165.92,end-7.532,dir*.769,.233,'#63513f');
  }
  if(near(78,-202,24)){
    const left=spur(110.686,-3.61),right=spur(129.044,-3.61);
    const mouth=[left,[68.899,-197.851],[71.481,-199.013],[74.631,-199.877],
      [77.091,-199.636],trail(end-12.879,1.8),trail(end-12.879,-1.794),
      [77.933,-204.371],[77.83,-206.61],[78.171,-209.341],right,spur(119.824,-3.36)];
    fill(mouth,'#756656');
    const lip=[spur(110.833,-3.607),[69.133,-198.047],[71.483,-199.316],[74.667,-200.232],
      [77.881,-199.875],trail(end-11.877,1.598),trail(end-11.877,-1.707),
      [77.596,-203.781],[77.379,-206.514],[77.671,-209.535],
      spur(128.621,-3.478),spur(119.811,-3.334)];
    fill(lip,'#afa28f');
    for(let i=0;i<2;i++){
      const side=i?-.78:.78;
      stroke([spur(112.39+i*2,-3.442),[70.11+.78*i,-200.303-i*1.418],
        [73.932+.12*i,-201.787-i*1.526],[75.022+.59*i,-201.888-i*1.321],trail(end-11,side),
        ...path(trail,end-12,end-21,side)],.501,'#735d475d');
      stroke([spur(124.63-i*2,-3.573),[75.393-.93*i,-208.144+i*1.573],
        [75.348-i*1.42,-206.659+i*.486],[76.215-1.189*i,-204.063+i*.886],
        trail(end-12,-side)],.452,'#69584375');
    }
    stroke([spur(116.037,-3.583),[72.418,-203.142],[74.466,-203.667],
      [76.209,-202.023],trail(end-13,-.086)],.782,'#b4a4889d');
    stroke([[74.987,-206.295],[74.636,-205.939],[74.727,-205.653],
      [75.526,-205.213],[75.85,-204.523]],.098,'#6a5a49');
  }
  if(near(126,-188.9,14)){
    fill([[117.21,-185.089],[118.24,-186.418],[119.327,-187.029],[121.069,-187.633],
      [123.871,-189.616],[124.627,-190.329],[125.812,-191.151],[127.968,-191.386],
      [129.22,-191.184],[129.836,-190.555],[130.076,-189.084],[129.057,-187.409],
      [128.329,-186.221],[128.133,-184.436]],'#877b5c');
    for(const dir of [-1,1]){
      const [u,v]=trail(148.2,-4.94);
      stroke([trail(153.11,-.762+dir*.82),[u-1.767+.417*dir,v+1.031+.698*dir],
        [u+1.577+.436*dir,v-1.061+.716*dir]],.527,'#a48b6a');
    }
  }
  if(q)for(let t=0;t<end-4;t++){
    const [u,v,a]=trail(t);
    if(!near(u,v))continue;
    let seed=(t*65397+29471)>>>0;
    const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
    g.save();g.translate(u,v);g.rotate(-a);
    for(let k=0;k<57;k++){
      const b=(.062+rand()*1.888)*(k%2?1:-1);
      const verge=Math.abs(b)>1.495;
      g.fillStyle=verge&&k%3?'#5c56318b':['#473c3157','#d6bd955b','#7a5d474a','#c9b8905c'][k%4];
      g.fillRect(b,rand(),.013+.109*rand(),.037+rand()*.223);
    }
    g.restore();
  }
  for(const [t,b,l,r] of [[149.116,.76,.638,.364],[162.27,.83,.538,.219],
    [170.85,-.726,1.176,.352],[174.661,.568,1.927,.619],[178.492,.671,.421,.302],
    [181.13,-.813,2.131,.794],[184.287,-.886,.493,.228],[186.822,.673,2.592,.718],
    [187.407,-.724,1.043,.324],[191.632,.873,.731,.259],[196.379,-.878,.376,.212]]){
    const [u,v,a]=trail(t,b);
    if(near(u,v))wetPineRut(g,u,v,l,r,a);
  }
  g.restore();
}

// The gate, gable and shed are visible from the turn. Use the actual
// three footprint rings, keeping their corners and collision polygons.
// The inner yard, side walls and construction details are estimated.
function detailPineForkYard(site,model){
  model(-901,{pineYard:1,color:'#e6d3ae',roof:'#993b41',shape:'gabled',ridge:0,
    floorHeight:4.513,pitch:4.13,sill:[-2618.5,3735.2]});
  model(-902,{pineYard:2,color:'#ddd0ad',roof:'#963b44',shape:'gabled',ridge:4,
    floorHeight:4.23,pitch:3.72,sill:[-2642.8,3753.7]});
  model(-903,{pineYard:3,color:'#cabd9c',roof:'#8b4140',shape:'gabled',ridge:7,
    floorHeight:2.683,pitch:1.923});
  const {put,fence}=site(...pineTrailOrigin);
  const a=4.493;
  const [u,v]=pineForkPaths().trail(-4.306);
  const offset=b=>[u+b*Math.cos(a),v-b*Math.sin(a)];
  const panel=(from,to)=>fence('pineForkScreen',...from,...to,{fenceWidth:.123,meshSeat:true});
  put('pineForkGate',u,v,a,{step:5.746,fenceWidth:.167,meshSeat:true});
  panel([274.522,-162.617],offset(-2.87));
  panel(offset(2.87),[267.761,-135.622]);
  panel([267.761,-135.622],[260.227,-133.004]);

  // A line of tall open pines and low bracken rather than a lawn
  // through the gap between the car and the gate.
  const trail=pineForkPaths().trail;
  let seed=139293;
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  for(const sign of [-1,1]){
    for(let t=16+random()*1.516;t<125;t+=2.323+random()*2.655){
      const b=sign*(3.125+random()*4.551),[x,z]=trail(t,b);
      put('tree',x,z,t*.72,{height:16.516+random()*5.381,pine:true,bor:true,wild:true,meshSeat:true});
      if(random()<.18)put('bush',x-.741,z-.162,t,{height:.511+random()*.796,
        wild:true,bor:true,meshSeat:true});
    }
    for(let t=17;t<129;t+=13.863+random()*4.563){
      const [x,z,r]=trail(t,sign*(2.592+random()*1.88));
      put('titWestShishWeeds',x,z,r-Math.PI/2,
        {step:8.3+random()*5.735,depth:2.3,height:.36+random()*.273,skipBlock:true,meshSeat:true});
    }
  }
  for(const [x,z,h] of [[11.386,-168.817,11.316],[13.17,-193.91,13.43],[22.638,-207.351,16.241],
    [28.507,-203.511,14.746],[32.741,-205.365,15.383],[39.245,-209.271,17.832],
    [42.31,-208.544,12.875],[48.669,-209.912,14.63],[54.138,-206.99,13.96],
    [63.21,-235.558,15.229],[71.939,-244.362,16.622],[75.493,-247.249,18.818],
    [81.162,-251.722,14.85],[86.838,-251.835,19.36],[88.928,-253.171,14.393],
    [92.748,-251.114,13.644],[94.971,-258.997,18.415],[96.149,-266.336,18.777],
    [84.211,-206.753,16.375],[88.383,-208.173,19.737],[94.22,-213.307,17.45],
    [97.42,-217.831,21.683],[101.556,-220.43,18.274],[101.216,-214.322,20.18],
    [104.76,-229.401,17.48],[109.944,-238.037,16.928],[111.442,-242.464,21.643],
    [116.668,-250.645,17.843],[118.917,-252.164,16.675],[121.344,-255.017,21.97]])
    put('tree',x,z,x*.626-z*.587,{height:h,pine:true,bor:true,wild:true,meshSeat:true});
}

function drawPineForkScreen(B,F,o,q,world){
  const gate=o.kind==='pineForkGate';
  const {p,box}=F,w=o.step,r=w/2,h=gate?2.36:2.127;
  const y=p(0,0)[1],color=gate?'#23374d':'#9a9b91';
  function at(u){
    const pt=p(u,0);
    return world.surface(pt[0],pt[2])-y;
  }
  const left=at(-r),right=at(r);
  const bottom=Math.min(left,right)-.095,top=Math.max(left,right)+h;
  box(0,bottom,0,w,top-bottom,.078,color);
  if(q){
    const n=Math.ceil(w/.167);
    for(let i=0;i<n;i++)box((-r+w*(i+.5)/n),bottom,.045,.055,top-bottom,.023,gate?'#2a4157':'#aaaba2');
    for(const d of [-1,1])box(0,top*.53+.775*d,-.066,w,.068,.064,'#575751');
  }
  box(0,top-.036,0,w+.011,.081,.154,gate?'#2c3036':'#727677');
  const steel='#42474a';
  box(-r+.029,left-.171,0,.115,h+.347,.129,steel);
  if(gate){
    box(0,bottom,.057,.091,top-bottom,.081,steel);
    box(r-.029,right-.176,0,.116,h+.361,.147,steel);
    if(q)for(const d of [-1,1]){
      B.rod(p(d*.069,.166,-.086),p(d*(r-.076),top-.111,-.085),.036,steel,4);
      box(d*.149,.936,.12,.17,.098,.067,'#888278');
      for(const b of [.328,1.914])box(d*(r-.148),b,.077,.155,.091,.077,steel);
    }
  }
}

function drawPineForkYardFace(B,F,i,w,h,q,key){
  const {p,box,plane}=F,r=w/2;
  const cream='#eee3cc',suede='#948775',plum='#71363a',steel='#656360';
  const window=(x,y,W,H)=>{
    plane(x,y,.066,W,H,cream);
    plane(x,y+.075,.084,W-.148,H-.145,'#51616a');
    if(q){
      plane(x,y+.102,.094,.069,H-.14,cream);
      plane(x,y+H*.695,.094,W-.147,.06,cream);
      box(x,y,.109,W+.157,.071,.172,'#a09b91');
    }
  };
  if(key===1&&i===1){
    // Projected blue cladding below the cream gable, white rake
    // and a light metal hood in front of the darker entry.
    const left=-r+2.057;
    box(left,.077,.157,3.994,3.943,.32,'#597b9a');
    box(left,3.93,.273,4.163,.122,.465,cream);
    box(left,.186,.317,3.977,.242,.051,'#4e637b');
    box(1.954,0,.044,4.439,3.957,.079,suede);
    plane(1.823,.161,.117,2.139,3.156,'#4b5360');
    window(3.604,1.077,.974,1.825);
    box(2.541,3.984,1.226,4.44,.184,2.5,'#c7c0af');
    box(2.535,3.933,2.445,4.498,.276,.098,'#e5dfcd');
    for(const x of [.397,4.669]){
      box(x,-.04,2.269,.104,4.059,.104,steel);
      B.rod(p(x,3.296,2.279),p(x,3.998,1.592),.035,steel);
    }
    if(q){
      for(let j=0;j<20;j++)box(left-1.886+.197*j,.306,.329,.046,3.613,.035,'#6686a4');
      for(let j=0;j<12;j++)box(1.82,.33+.215*j,.13,2.071,.041,.054,'#5d6770');
      box(.138,2.982,.29,.329,.21,.418,'#e8e4d7');
    }
    return;
  }
  if(!q||w<3.643)return;
  if((i===3&&key===1)||(i===7&&key===3)||(key===2&&i===5)){
    const width=Math.min(w-1.422,key===3?2.047:3.521);
    box(0,0,.079,width+.319,h*.807,.163,steel);
    plane(0,.067,.175,width,h*.786,plum);
    for(let j=-5;j<=5;j++)plane(width*.086*j,.069,.187,.047,h*.784,'#834446');
    if(w>12.2)for(const d of [-1,1])window(d*4.617,1.133,1.55,1.619);
  }else if(w>5.56){
    const n=Math.floor(w/5.463);
    for(let j=0;j<n;j++)
      window(w*((j+.5)/n-.5),key===3?1.115:h-.823-1.023,1.757,key===3?1.149:1.033);
  }
  for(const side of [-1,1])box(side*(r-.149),.16,.128,.113,h-.21,.126,'#897267');
}

function paintPineForkYard(g,q,stroke,fill){
  const loop=[[272,-151.122],[281.01,-148.891],[290.341,-147.015],[294.419,-146.399],
    [300.396,-144.399],[306.136,-141.056],[310.51,-136.317],[311.531,-131.286],
    [308.362,-127.941],[303.17,-127.049],[297.142,-127.743],[290.643,-131.024],
    [286.41,-135.69],[283.314,-141.617],[281.01,-148.891]];
  g.save();g.lineJoin=g.lineCap='round';
  stroke(loop,6.716,'#918875');
  stroke(loop,6.121,'#afa794');
  fill([[270.04,-160.785],[276.6,-168.881],[306.672,-152.993],[309.591,-136.69],
    [296.047,-145.16],[272.335,-147.148]],'#aba494');
  stroke([[280.893,-149.799],[266.24,-152.701],[258.647,-154.472]],5.145,'#ab9a7e');
  if(q){
    for(let i=0;i<1458;i++){
      const u=276+36.046*((.565943*i)%1),v=-147.91+22.238*((.475633*i)%1);
      g.fillStyle=i%3?'#44392d39':'#e0dbcb56';g.fillRect(u,v,.142,.082);
    }
  }
  g.restore();
}
