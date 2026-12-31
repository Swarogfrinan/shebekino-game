'use strict';

// Distances are projected from the turn to Nezhegol towards the end
// of the pavement. The t axis points west, positive v is to the north.
const pineLoopGrid={x:-5072,X:-4824,z:3664,Z:3756,pitch:1};

function pineLoopGrade(x,z,h,ease){
  const u=x+4817.5,w=z-3737.19;
  const t=-.98667543*u-.16270096*w,v=.16270096*u-.98667543*w;
  // The drop from the car park towards the floodplain is fairly long.
  // Keep the apron at the same grade as the gate. Round both ends of a
  // near-linear descent so the sparse elevation grid cannot form a step.
  const a=-.31766*u-.948204*w,b=.948204*u-.31766*w;
  if(a>280&&a<580&&b< -2&&b> -211){
    const road=ease((a-280)/48)*ease((580-a)/60)*ease((-b-2)/42)*ease((211+b)/54);
    const ramp=d=>d<=0?0:d<28?d*d/56:d-14;
    const level=22.181-17.719*(ramp(a-318)-ramp(a-494))/176;
    h+=road*(level-h);
  }
  if(t<=0||t>=386||v< -82||v>175)return h;
  const mix=ease((-b-6)/28)*ease(t/39)*ease((386-t)/123)*ease((v+82)/63)*ease((175-v)/83);
  let y=21.884+.907*ease((t-6)/52)-.118*ease((t-67)/28)
    -1.667*ease((t-91)/43)+.587*ease((t-129)/37)
    +.759*ease((t-181)/58)+1.052*ease((t-230)/91);
  y-=(.0132*v+.435*Math.cos(v*.213+t*.087))*ease((Math.abs(v)-9)/39);
  if(t>14&&t<250&&Math.abs(v)<16){
    // Crossing at the birches and the second dark channel to the left.
    const hollow=(c,r)=>ease(1-Math.abs(v-c)/r);
    const drift=ease((t-86)/40)*ease((157-t)/29);
    const ditch=-4.95+1.79*ease((t-24)/36)-1.04*ease((t-57)/12)
      +1.31*ease((t-88)/14)-.421*drift+.21*Math.sin(t*.16);
    y-=hollow(ditch,1.197)*(.182*ease((t-14)/27)*ease((69-t)/11)
      +.239*ease((t-85)/28)*ease((182-t)/15));
    y+=hollow(-6.811+.568*Math.cos(t*.17),4.082)*.732*ease((t-159)/27)*ease((247-t)/44);
    // The nearside tyres are on the shoulder. The higher offside pair
    // are on the ridge between the old and new running surfaces.
    y+=.079*(v-3.328)*ease((v-.7)/1.978)*ease((6.885-v)/2.186)*ease((t-170)/5)*ease((186-t)/4);
    y-=hollow(-2.884,.948)*.117*ease((t-168)/7)*ease((203-t)/13);
    const bed=ease((t-186)/19)*ease((231-t)/15)*ease((3.41-Math.abs(v))/1.18);
    y+=bed*(22.012-y);
    y-=.064*hollow(.941,1.152)*ease((t-23)/36)*ease((149-t)/11);
    y-=.065*hollow(-.76,1.026)*ease((t-36)/34)*ease((82-t)/9);
  }
  return h+(y-h)*mix;
}

function pineLoopOpening(x,z){
  const u=x+4817.5,w=z-3737.19;
  const t=-.98667543*u-.16270096*w,v=.16270096*u-.98667543*w;
  if(t>12&&t<245&&v> -5.17&&v<5.373)return true;
  if(t>46&&t<81&&v> -18&&v< -3&&v>-.83*(t-56))return true;
  if(t>111&&t<139&&v> -18.3&&v< -3)return true;
  if(t>164&&t<198&&v>1&&v<13.7)return true;
  const j=-.74229591*(x+4981.48)-.67007222*(z-3710.15);
  const c=.67007222*(x+4981.48)-.74229591*(z-3710.15);
  if(j>2&&j<161&&c> -4.024&&c<4.592)return true;
  return j>44&&j<147&&c>1.82&&c<25.755;
}

function detailPineLoop(site){
  const west=site(-4817.5,3737.19,Math.atan2(163.98,27.04));
  const branch=site(-4981.48,3710.15,Math.atan2(128.78,116.25));
  function grove(frame){
    const pine=(t,v,height=17.36,lean=.42)=>frame.put('tree',v,-t,t*.433,{height,pine:true,lean,bor:true,wild:true});
    const sapling=(t,v,height,birch=false,lean=1.082*Math.cos(t*2.99))=>frame.put('tree',v,-t,t*.316,
      {height,pine:false,birch,bank:!birch,width:.842,lean,bor:true,wild:true});
    const bush=(t,v,height,gold=false)=>frame.put('bush',v,-t,t*.53,{height,pale:gold,pineLane:true,bor:true,wild:true});
    const put=(name,t,v,a=0,style)=>frame.put('titWestSpurWest'+name,v,-t,a,{meshSeat:true,...style});
    return {pine,sapling,bush,put};
  }
  const {pine,sapling,bush,put}=grove(west);
  west.zone('Западная просека',[-10,-21],[10,-21],[10,-148],[-10,-148]);
  west.zone('Развилка у грунтовки',[-11,-148],[9,-148],[22,-190],[-11,-190]);
  west.zone('Лесная колея',[-10,-190],[11,-190],[13,-469],[-9,-469]);
  // Pair behind the first strip of sand. Low birches occupy a short gap
  // where the two wheel tracks peel off to the left.
  for(const p of [[39.416,-2.943,18.42,-.237],[39.922,-3.363,17.114,.598],
    [40.123,3.051,17.998],[47.916,3.425,15.718],[51.005,3.113,16.895],
    [58.241,3.908,17.381],[60.376,-5.988,17.446],[63.442,-6.852,17.731],
    [62.473,3.745,18.356],[67.91,3.714,16.239],[78.4,4.353,18.117],
    [83.22,-3.89,17.138,-.886],[89.142,-3.81,18.09,.482],[89.799,-4.953,18.118],
    [94.333,-4.131,17.992],[101.449,-4.018,16.824],[101.861,-4.81,17.691],
    [109.424,-4.819,17.601],[89.516,4.444,18.137],[93.716,3.958,18.722],
    [97.592,4.333,18.921],[108.363,4.509,17.384],[109.137,4.13,18.049],
    [114.457,4.19,16.941],[126.544,3.332,17.721],[132.553,3.641,16.536],
    [137.384,4.662,18.765],[138.954,-5.747,18.142],[141.11,-4.952,19.422],
    [144.838,-4.685,19.419],[145.112,3.238,17.375],[145.817,4.272,17.041],
    [151.027,3.446,16.934],[151.743,3.756,15.716],[154.339,-4.566,16.252],
    [157.647,-4.324,16.896],[163.281,-5.819,17.832],[168.744,-6.402,18.522],
    [176.628,-4.864,18.16],[181.883,4.314,18.639,-.708],[182.309,-4.894,17.649],
    [185.114,4.194,17.377],[186.638,-5.42,16.639],[194.215,-4.327,17.631],
    [195.143,-4.658,17.551],[196.339,4.571,16.889],[199.213,4.882,17.829],
    [211.61,4.349,18.375],[213.431,4.393,17.193],[214.938,-4.419,18.029],
    [219.647,-3.893,16.293],[221.547,4.627,17.447]])pine(...p);
  for(const s of [[47.32,7.618,7.321],[62.417,8.209,5.183,true],[69.328,-7.988,6.53,true],
    [73.157,-7.603,7.287,true],[76.083,-5.641,5.276,true],[76.48,6.537,5.884],
    [92.638,-7.457,8.49],[109.124,3.881,7.391,false,-1.61],[113.391,4.017,6.242],
    [121.52,4.876,7.791,true,-.934],[133.938,-7.165,7.156,true],[141.822,-8.371,7.148],
    [151.329,-6.093,5.094],[161.733,6.768,8.325,true],[181.041,-8.177,6.687],
    [187.714,4.493,4.763],[190.328,-5.811,6.909],[218.409,6.176,8.441,true]])sapling(...s);
  for(const s of [[38.1,-3.741,1.115],[57.721,3.686,.824],[62.132,-7.148,1.565],
    [67.388,-6.832,1.341,true],[68.522,-7.498,2.351,true],[72.16,-5.243,1.882,true],
    [73.47,-5.636,1.459,true],[73.06,5.539,2.358],[81.749,6.439,1.442],
    [88.639,-4.973,1.614],[95.459,5.341,1.74],[103.193,-5.189,2.153,true],
    [108.288,4.719,2.148],[109.726,3.368,1.758],[121.113,5.653,2.618,true],
    [133.393,-5.688,.738,true],[136.294,-6.462,1.613],[138.714,-6.71,2.441],
    [150.783,5.352,1.975,true],[162.77,-4.522,.973],[175.832,-6.964,1.959],
    [181.882,-5.728,2.054],[185.337,4.245,2.643],[200.432,-6.62,1.659],
    [207.413,4.281,2.335,true],[216.908,-4.926,1.725],[221.291,-4.327,1.243]])bush(...s);
  for(const s of [[154.167,-7.56,5.11],[161.422,-6.947,3.586],[159.913,7.143,4.478],
    [167.922,-8.664,5.148,true],[170.555,-6.437,4.179],[176.936,-9.561,4.124],
    [186.897,-6.146,4.352],[191.36,5.674,4.91],[197.327,5.511,5.971],
    [199.134,-5.735,4.655],[205.314,-6.612,5.662,true],[209.371,4.283,4.267]])sapling(...s);
  for(const s of [[163.324,-5.941,1.211],[164.83,-5.743,1.621],[177.3,-4.241,1.543],
    [179.483,-4.343,1.177],[192.34,-5.247,1.873],[198.315,-4.24,2.447],[203.71,-4.339,1.43],
    [208.43,4.345,1.976],[214.125,3.935,2.247],[218.364,-4.914,1.418,true]])bush(...s);
  put('SignPine',171.134,-4.873,.419,{step:.42,fenceWidth:.436});
  put('Roots',83.22,-3.89,1.01,{step:1.55});
  put('Roots',39.5,-2.932,1.43,{step:1.192});
  put('Roots',94.333,-4.131,.778,{step:1.596});
  put('Roots',181.883,4.314,-1.386,{step:1.32});
  west.poly('green',[-4.8,-111.12],[-9.64,-111.85],[-17,-119.55],
    [-17.19,-133.22],[-7.188,-137.385],[-4.175,-132.75]);
  west.car(3.541,-178.35,Math.PI+.125,'#afb4b7','hatch',
    {pineCompact:true,l:4.01,w:1.70,h:1.61,axles:[-1.164,1.196]});
  west.poly('puddle',[-1.445,-206.857],[-1.319,-211.472],[-1.592,-213.691],
    [-1.416,-217.243],[-.784,-218.167],[-.443,-214.746],[-.528,-213.477],
    [-.231,-211.231],[-.506,-207.191],[-.996,-204.622]);
  west.poly('puddle',[.442,-205.327],[.246,-208.622],[.641,-211.323],
    [.363,-214.706],[.657,-216.042],[1.274,-216.631],[1.499,-212.563],
    [1.32,-210.273],[1.533,-208.873],[1.381,-205.782],[.932,-204.216]);
  west.poly('puddle',[.381,-200.712],[.629,-203.983],[1.074,-202.693],[1.276,-201.155],[.883,-200.738]);
  detailPineEnclosure(branch,grove(branch));
  detailPineMeadows(site,grove);
}

function detailPineEnclosure(branch,{pine,sapling,bush,put}){
  branch.zone('Проезд через бор',[6,-22],[6,-172],[-6,-172],[-6,-22]);
  // The left side of this road shares a wedge with the parked car.
  // Leave the sandy triangle between the two wheel tracks unplanted.
  for(const p of [[13.381,4.712,18.127],[15.362,5.113,17.962],
    [20.743,3.519,18.637],[24.763,4.049,17.538],[25.175,-4.082,17.55],
    [28.812,-3.984,17.67],[34.177,3.311,18.116],[36.79,-3.221,18.613],
    [39.277,-3.912,17.264],[44.692,3.571,17.982],[45.116,3.959,16.975],
    [46.014,-4.325,17.578],[47.773,-3.881,17.221],[54.631,-4.12,18.12],
    [57.812,-4.013,17.604],[63.519,-3.122,19.103],[65.033,4.457,16.988],
    [72.314,-3.12,17.91],[80.54,-3.592,18.293],[81.389,-4.727,18.19],
    [85.76,3.212,17.625],[89.415,-3.433,18.419],[93.556,-3.434,16.367],
    [98.566,4.772,18.228],[101.232,3.619,18.429],[112.541,-3.246,18.412],
    [116.343,4.193,17.813],[117.384,5.279,18.253],[134.695,-3.99,17.966],
    [144.742,3.538,17.99],[152.156,-3.451,17.548]])pine(...p);
  for(const s of [[10.17,5.132,5.247],[15.737,4.083,4.758],[20.118,4.412,3.213],
    [22.371,5.465,5.958],[28.17,4.221,5.419],[31.731,4.356,3.241],
    [37.29,5.341,3.885],[48.771,3.865,5.902],[51.118,5.361,5.368]])sapling(...s);
  for(const s of [[10.35,3.925,2.221],[11.643,3.749,1.16],[13.336,4.421,2.329],
    [17.831,3.369,1.963],[22.387,3.422,1.718],[23.358,3.791,2.483],[24.493,4.042,2.055],
    [26.872,3.083,1.845],[29.978,3.734,1.031],[32.468,3.491,2.433],[34.518,4.244,2.75],
    [38.417,3.911,2.257],[43.682,3.483,2.435],[46.783,3.644,2.034]])bush(...s);
  sapling(18.9,-4.411,3.939);sapling(31.941,5.474,6.977,true);
  sapling(41.373,-5.921,3.471);sapling(52.257,6.853,4.109);
  sapling(64.128,-5.911,6.069,true);sapling(108.46,-5.917,8.314);
  for(const p of [[16.387,4.313,2.185],[19.661,4.776,2.223],[25.25,4.381,1.465],
    [41.466,4.418,1.853],[47.299,5.813,2.517],[49.167,5.119,2.752],
    [50.419,4.291,2.289],[52.376,4.223,2.054],[58.317,-3.297,1.857],
    [83.852,-3.492,1.872,true],[112.732,-3.562,2.762],[121.225,5.872,2.282],
    [136.498,-4.224,2.653,true],[148.217,-4.761,2.913]])bush(...p);
  put('Marker',54.286,2.318,.227,{step:.139,fenceWidth:.132});
  put('Marker',52.911,2.806,-.104,{step:.109,fenceWidth:.116,short:true});
  // Variations in the top of the palisade belong to each individual
  // span. The return towards the cottages is the lighter, straight run.
  const boards=(t,v,T,V,flat)=>branch.fence('titWestSpurWestBoards',v,-t,V,-T,
    {meshSeat:true,flat,fenceWidth:.093});
  boards(55.118,2.681,85.439,2.519,false);
  boards(85.439,2.519,118.956,2.677,false);
  boards(118.956,2.677,141.051,2.498,false);
  boards(55.118,2.681,55.612,23.909,true);
  boards(141.051,2.498,141.862,17.61,true);
  put('Hut',75.295,10.37,.084,{step:6.293,fenceWidth:9.383});
  put('Hut',91.677,14.962,-.036,{step:8.528,fenceWidth:11.817,light:true});
  put('Hut',117.583,12.339,.078,{step:8.213,fenceWidth:11.232,light:true});
  for(let i=0;i<32;i++){
    const t=58.6+i*2.519,v=17.967+2.753*Math.sin(i*3.721);
    if(t>84&&t<99||t>111&&t<124)continue;
    pine(t,v,15.979+Math.cos(i*1.562)*1.888);
    if(!(i%3))bush(t+.939,v-.436,2.113+.582*Math.sin(i));
  }
}

function detailPineMeadows(site,grove){
  const west=site(-4817.5,3737.19,Math.atan2(163.98,27.04));
  const {put,bush,sapling}=grove(west);
  detailPineGarden(site,west,{put,sapling,bush});
  // Only a footprint is available for this long narrow structure.
  // The reduced, plain elevation omits any unverified signs or doors.
  const shed=site(-5548.675,3712.23,Math.atan2(-25.36,17.44));
  shed.put('titWestSpurWestBarn',0,0,0,{step:30.786,fenceWidth:10.294,meshSeat:true});
  // Keep the open, grassy turn on the edge of the wood. The far side
  // has low willow clumps, one dead fork and a few taller trees.
  put('Snag',713.33,46.84,-.713,{step:.46,fenceWidth:.47});
  for(const p of [[625.66,-17.535,1.029],[654.82,-2.712,1.821],[665.29,12.613,1.533],
    [680.224,19.824,2.17],[683.991,25.283,2.68],[684.249,26.99,1.794],
    [719.325,39.438,2.862],[721.633,37.529,2.653],[741.279,21.274,2.119],
    [744.44,-24.99,1.28],[754.612,-57.883,1.572],[768.862,-69.805,1.388],
    [783.463,-111.137,2.561],[812.288,-127.816,1.289],[818.826,-151.673,2.125]])bush(...p);
  for(let i=0;i<52;i++){
    const v=266.634-5.167*i;
    const t=Math.min(725.113+.881*i,749.716+.284*v)+3.337*Math.sin(2.35*i);
    const h=7.83+2.714*Math.cos(2.556*i);
    sapling(t,v,h,i%3===0);
    if(i%2)bush(t-1.355,v-.322,.319*h);
  }
  detailPineVerge(site,put,bush);
  for(const id of [311490650,301248745,301248709]){
    const path=townSurvey.roads.find(r=>r[0]===id)[5];
    let start=0;
    for(let i=2;i<path.length;i+=2){
      const [x,z,X,Z]=path.slice(i-2,i+2),d=Math.hypot(X-x,Z-z);
      const side=site(x,z,Math.atan2(x-X,z-Z));
      let label;
      if(id===311490650&&start>465)label=start>620?'Опушка у излучины':'Лесная колея';
      if(id===301248745&&start<401)label=start<170?'Пойма Нежеголи':'Проезд через бор';
      if(id===301248709&&start<495)label=start<270?'Пойма Нежеголи':'Проезд к базе «Нежеголь»';
      if(label)side.zone(label,[-9,0],[9,0],[9,-d],[-9,-d]);
      start+=d;
    }
  }
}

function paintPineClearing(g){
  g.save();g.translate(-4817.5,3737.19);g.rotate(Math.atan2(-27.04,-163.98));
  const stroke=(color,w)=>{g.strokeStyle=color;g.lineWidth=w;g.stroke()};
  // Several grooves begin independently outside the paved strip.
  g.beginPath();g.moveTo(6.91,7.77);g.bezierCurveTo(22.716,4.848,37.231,5.093,63.714,5.441);
  g.bezierCurveTo(68.173,5.637,79.416,3.988,117.35,5.221);
  stroke('#6b4c37ab',2.185);stroke('#c09c75ba',1.389);stroke('#d7ba977d',.533);stroke('#795a4287',.18);
  g.beginPath();g.moveTo(8.73,-7.744);g.bezierCurveTo(29.38,-4.74,46.116,-5.188,58.071,-3.189);
  stroke('#6c4938a3',1.441);stroke('#987654d6',.792);stroke('#4d4439bc',.224);
  for(const v of [0,-.661,.659]){
    g.beginPath();g.moveTo(42.59,-5.812+v);
    g.bezierCurveTo(51.718,-5.99+v,52.447,-3.149+v,60.123,-3.075+v);
    g.bezierCurveTo(73.584-v,-3.197+v,77.382-v,-10.158,78.317-v,-18.518);
    if(!v){stroke('#856950dd',3.216);stroke('#b79b77',2.616);stroke('#d2b88eb0',2.152)}
    else {stroke('#72584075',.592);stroke('#63453170',.193)}
  }
  g.beginPath();g.moveTo(88.89,-4.463);g.bezierCurveTo(94.41,-4.173,95.845,-2.156,119.994,-3.12);
  g.bezierCurveTo(132.545,-3.981,145.13,-2.413,172.91,-2.922);
  stroke('#8476539e',1.417);stroke('#5a6539aa',.928);stroke('#473f2ebf',.544);
  g.beginPath();g.moveTo(79.201,3.067);g.bezierCurveTo(106.23,1.963,119.345,3.157,160.41,2.822);
  stroke('#7143278d',2.171);stroke('#925838cc',1.288);stroke('#635341aa',.63);stroke('#423e3281',.298);
  g.restore();
}

// The last continuous layer of old asphalt runs into the right arm.
// The two muddy grooves on the straight are still distinct at the fork.
function isWesternPavement(s){
  if(s.id===311490650)return s.atStart<165;
  return s.id===301248709||s.atStart>302;
}

function paintWesternTrack(g,q,s,cx,cz,segments){
  const west=s.id===311490650,lane=isWesternPavement(s);
  // Intersect the offset tangents, not just the two road centre lines.
  // This keeps the tyre marks joined on the inside and outside of a bend.
  const taper=n=>n?(n.dx*s.dz-n.dz*s.dx)/(1+n.dx*s.dx+n.dz*s.dz):0;
  const start=taper(segments.find(n=>n.id===s.id&&n.X===s.x&&n.Z===s.z));
  const end=taper(segments.find(n=>n.id===s.id&&n.x===s.X&&n.z===s.Z));
  const mid=(cx-s.x)*s.dx+(cz-s.z)*s.dz;
  const L=s.d,edge=s.width/2,T=s.atStart;
  let seed=873715+Math.round(T*91);
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  g.save();g.translate(s.x,s.z);g.rotate(Math.atan2(s.dz,s.dx));
  const stroke=(color,w)=>{g.strokeStyle=color;g.lineWidth=w;g.stroke()};
  const draw=(y,w,c)=>{
    g.beginPath();g.moveTo(start*y-.045,y);g.lineTo(L+end*y+.045,y);stroke(c,w);
  };
  g.lineCap='round';
  if(!lane)draw(0,.758,west&&T>570?'#71733cc2':'#918057b6');
  for(const d of [-1,1]){
    const v=d*(lane?.782:.819);
    const swerve=t=>Math.sin(t*.146)*.053+Math.cos(t*.279)*.032;
    const entry=v+swerve(T),exit=v+swerve(T+L);
    g.beginPath();g.moveTo(entry*start-.025,entry);
    for(let i=1;i<L-.79;i++)g.lineTo(i,v+swerve(T+i));
    g.lineTo(L+exit*end+.025,exit);
    if(lane){
      stroke(west?'#47434464':'#584d4541',.657);stroke('#5246412d',.289);
      draw(edge*d,.143,'#705a4c99');
    }else{
      stroke('#977753',.856);stroke('#6f563fc0',.516);stroke('#bfac90cf',.327);
      stroke('#755e41b0',.152);
      draw(edge*d,.244,'#90714e99');
    }
  }
  // The camera is sometimes metres from the next tile. Pick every
  // chip in road space, then cull it, to keep identical overlaps.
  const count=Math.floor(L*(q?26:6));
  const chips=lane?['#a59a886e','#a6715070','#bbb5a953','#332f2c5e','#48342b4a']:
    ['#67473482','#dda96b63','#cebb9945','#63523b56','#59462f42'];
  for(let i=0;i<count;i++){
    const t=L*rand(),v=(rand()-.5)*(s.width+1.853),d=.046+rand()*.241;
    if(Math.abs(mid-t)>73)continue;
    g.fillStyle=chips[i%5];g.fillRect(t,v,d,d*.507);
  }
  if(west&&T<165){
    for(let i=0;i<L*.334;i++){
      const t=rand()*L,y=(rand()-.5)*2.67,r=.09+rand()*.283;
      if(Math.abs(mid-t)>73)continue;
      g.beginPath();
      for(let j=0;j<12;j++){
        const a=j*Math.PI/6,w=r*(.793+.317*Math.cos(4*a+t));
        g.lineTo(t+Math.cos(a)*w,y+Math.sin(a)*w*.715);
      }
      g.closePath();stroke('#b8ab9179',.095);g.fillStyle='#504647a3';g.fill();
    }
    if(!T){
      g.fillStyle='#e3d8ba';g.fillRect(38.911,-1.45,.103,.15);
      g.fillStyle='#c2a883';g.fillRect(38.911,-1.397,.103,.02);
      g.fillStyle='#cdb798';g.fillRect(69.353,1.34,.182,.098);
    }
  }
  g.restore();
}

function paintPineY(g,q){
  g.save();g.translate(-4981.48,3710.15);g.rotate(Math.atan2(-27.04,-163.98));
  const R=42,theta=.5708785966,x=-R*Math.tan(theta/2),a=theta-Math.PI/2;
  const stroke=(color,width)=>{g.lineWidth=width;g.strokeStyle=color;g.stroke()};
  const curve=v=>{
    const r=R-v;
    g.beginPath();g.moveTo(-15.114,v);g.lineTo(x,v);g.arc(x,R,r,-Math.PI/2,a);
    g.lineTo(x+r*Math.cos(a)+6.117*Math.cos(theta),R+r*Math.sin(a)+6.117*Math.sin(theta));
  };
  // Broad sandy verge and the island around the little silver car.
  g.beginPath();g.moveTo(-2.919,-1.991);g.lineTo(.492,-1.956);
  g.lineTo(15.883,1.546);g.lineTo(16.224,7.092);g.lineTo(13.917,8.245);g.closePath();
  g.fillStyle='#916f55';g.fill();
  g.beginPath();g.moveTo(1.841,1.79);g.lineTo(15.558,2.229);g.lineTo(16.16,4.675);
  g.lineTo(13.811,6.422);g.closePath();g.fillStyle='#a08b70';g.fill();
  g.lineCap='butt';
  curve(0);stroke('#876950ba',4.145);stroke('#9b8468',3.461);stroke('#928e8b',2.83);
  for(const d of [-1,1]){
    curve(.785*d);stroke('#5b4b4269',.551);stroke('#48393246',.219);
    curve(1.43*d);stroke('#77564085',.163);
  }
  // Crumbled margin of the old pavement. Its width diminishes
  // unevenly before the pair of water-filled ruts.
  const wash=(c,b)=>{
    const fade=g.createLinearGradient(-14,0,b,0);
    for(const [t,h] of [[0,'00'],[.237,'e1'],[.56,'e9'],[.8,'98'],[1,'00']])fade.addColorStop(t,c+h);
    return fade;
  };
  g.beginPath();g.moveTo(-15,-1.416);
  for(let i=-13;i<37;i++)g.lineTo(i,-1.616+Math.sin(i*.967)*.094+.061*Math.cos(i*3.1));
  for(let i=37;i> -14;i--)g.lineTo(i,1.518+.185*Math.cos(i*.576)+.24*Math.sin(i*.19));
  g.closePath();g.fillStyle=wash('#95908c',36);g.fill();
  g.beginPath();g.moveTo(-11,-2.937);
  g.bezierCurveTo(2.941,-2.88,11.284,-3.079,21.278,-2.815);
  g.bezierCurveTo(26.777,-2.911,27.773,-3.368,34.443,-2.514);
  stroke(wash('#8a5e3a',33),1.747);stroke(wash('#684134',32),.663);
  stroke(wash('#4e3827',32),.227);
  for(const d of [-1,1]){
    g.beginPath();g.moveTo(-13,.794*d);
    g.bezierCurveTo(-3.288,.811*d,.827,.961*d,9.73,.824*d);
    g.bezierCurveTo(17.562,.875*d,23.939,.839*d,34.471,.815*d+.231);
    stroke(wash('#706155',35),.637);stroke(wash('#58504c',29),.246);
    stroke(wash('#736359',37),.138);
    g.beginPath();g.moveTo(-10,1.521*d);
    g.bezierCurveTo(7.7,1.763*d,27.332,1.327*d,35.193,1.413*d+.268);
    stroke(wash('#946a4c',34),.459);stroke(wash('#835e3f',30),.219);
  }
  let seed=3035691;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  for(let i=0;i<(q?4114:733);i++){
    const t=rand()*50-14,v=rand()*(3.52+(t>0&&t<19?.62*t:0))-1.63;
    g.fillStyle=['#7b573889','#ae6e4969','#513f36b0','#d3c3a78a','#d9be978f'][i%5];
    g.fillRect(t,v,.028+rand()*.138,.017+.061*rand());
  }
  g.restore();
}

// A silver short-wheelbase three-door with tall rear light clusters.
// The screen, corners, rear pillars and the spoiler use the same sections
// as the body so their alignment survives the slope of the verge.
function drawPineCompact(B,F,o,q){
  const {p,box}=F,{color,h}=o,W=o.w/2,L=o.l/2;
  const rubber='#202228',rim='#43454b',glass='#314049',red='#b12021',chrome='#b9bcba';
  const rod=(a,b,c,t=.012)=>B.rod(a,b,t,c,6);
  function frame(front,back,y,z,w,b,c=b){
    return [p(-w+b,y,front),p(w-b,y,front),p(w,y,front-b),p(w,z,back+c),
      p(w-c,z,back),p(-w+c,z,back),p(-w,z,back+c),p(-w,y,front-b)];
  }
  function belt(a,b,c,k=1){
    for(let i=0;i<8;i++){
      const n=(i+1)%8;
      B.quad(a[i],a[n],b[n],b[i],c,'',k*[1,.96,.93,.87,.855,.844,.883,.967][i]);
    }
  }
  const sill=frame(1.842,-1.856,.298,.331,W-.067,.123);
  const lip=frame(1.969,-1.941,.498,.574,W-.014,.176,.107);
  const waist=frame(1.925,-1.939,.717,.834,W,.132,.093);
  const bonnet=frame(1.867,-1.917,.799,.937,W-.027,.119,.084);
  const base=frame(1.018,-1.903,.949,1.01,W-.045,.083,.086);
  const crown=frame(.371,-1.659,1.493,1.547,W-.161,.112,.081);
  const roof=frame(.207,-1.537,1.561,1.584,W-.201,.126,.123);
  box(0,.222,0,1.433,.197,3.54,rubber);
  belt(sill,lip,color,.822);belt(lip,waist,color,1.073);
  belt(waist,bonnet,color,1.16);belt(bonnet,base,color,1.317);
  belt(base,crown,glass,1.174);belt(crown,roof,color,1.156);
  // A dim image of the sky between trunks in the steep rear glass.
  // Interpolate on the glass itself so the reflection stays inside its seal.
  if(q){
    const glassPoint=(u,v)=>p(u*(.719-.111*v),1.01+.537*v,-1.908+.244*v);
    let u=-.978;
    for(let i=0;i<19;i++){
      const U=u+.1028,cut=.44+.231*Math.cos(1.76*i)+.092*Math.sin(i*2.7);
      const shade=i%3?'#3e4c4a':'#303e3e';
      B.quad(glassPoint(u,cut),glassPoint(U,cut+.074),glassPoint(U,.924),glassPoint(u,.924),shade);
      u=U;
    }
  }
  const top=p(0,h,-.62);
  for(let i=0;i<8;i++)B.tri(top,roof[i],roof[(i+1)%8],color,1.176+.023*Math.sin(i));
  for(const d of [-1,1]){
    box(0,.307,d*(L-.129),1.498,.211,.242,color);
    box(0,.292,d*(L-.056),1.423,.072,.126,rim);
    box(0,.524,d*(L-.074),1.408,.043,.113,rim);
  }
  box(0,.494,L-.047,.741,.114,.084,rubber);
  box(0,.628,L-.059,.732,.13,.106,rim);
  box(0,.629,L-.005,.682,.096,.019,rubber);
  box(0,.397,L-.008,.485,.109,.024,'#dcdfd8');
  // Tailgate reveal, sill, rear window seals and top lip.
  box(0,.627,-1.949,.609,.17,.029,'#767a7b');
  box(0,.637,-1.97,.499,.122,.016,'#dfdfd8');
  box(0,.801,-1.949,.342,.038,.023,rim);
  box(0,.906,-1.936,.071,.064,.023,chrome);
  box(0,.971,-1.912,1.261,.055,.046,rubber);
  box(0,1.514,-1.717,1.413,.068,.282,color);
  box(0,1.517,-1.86,.382,.036,.018,red);
  if(q){
    for(let j=0;j<3;j++)box(0,.638+.036*j,L+.004,.653,.007,.015,rim);
    box(0,.637,L+.012,.097,.083,.019,chrome);
    box(0,.644,L+.023,.064,.059,.009,rubber);
    rod(p(0,.989,-1.959),p(-.34,1.139,-1.873),rubber,.019);
    rod(p(-.61,1.052,-1.924),p(-.127,1.203,-1.866),rubber,.014);
    rod(p(0,.281,-1.903),p(0,.258,-2.116),rim,.029);
    rod(p(0,.256,-2.113),p(0,.337,-2.124),rubber,.023);
    F.post(0,.312,-2.121,.039,.043,rim,.032,7);
    rod(p(.521,1.568,.032),p(.523,1.857,-.476),rubber,.009);
  }
  for(const d of [-1,1]){
    const pt=(x,y,z)=>p(d*x,y,z);
    box(d*.562,.636,L-.106,.332,.141,.129,'#d7d6c9');
    box(d*.713,.636,L-.146,.065,.132,.116,'#dd8741');
    box(d*.576,.385,L-.039,.174,.064,.079,rim);
    box(d*.581,.406,-L+.054,.185,.049,.107,'#9b1b20');
    const strip=(a,b,w,c,r=.156)=>{
      const left=t=>pt(.711-t*.101-w/2,1.003+t*.532,-1.912+t*.249);
      const right=t=>pt(.711-t*.101+w/2,1.003+t*.532,-1.912+t*.249);
      B.quad(left(a),right(a),right(b),left(b),c,'',1.117);
      for(const f of [left,right]){
        const A=f(a),C=f(b),l=t=>pt(.799-t*.108,1.003+t*.532,-1.912+t*.249+r);
        B.quad(A,C,l(b),l(a),c,'',.936);
      }
    };
    strip(-.289,-.025,.142,red);
    strip(-.025,.087,.139,'#d8d5c7');
    strip(.087,.179,.137,'#cc5b24');
    strip(.179,.931,.13,red);
    strip(.931,.969,.13,'#6e2928');
    rod(pt(.756,.856,-1.893),pt(.697,1.5,-1.533),rim,.03);
    rod(pt(.746,.912,-1.756),pt(.681,1.527,-1.478),color,.069);
    rod(pt(.787,.991,-1.548),pt(.682,1.537,-1.389),rubber,.052);
    rod(pt(.74,.939,.996),pt(.616,1.507,.324),color,.058);
    rod(pt(.795,.969,-.291),pt(.675,1.507,-.455),rubber,.057);
    rod(pt(.794,.931,.926),pt(.805,.994,-1.717),rubber,.026);
    rod(pt(.685,1.491,.221),pt(.683,1.553,-1.593),rim,.026);
    box(d*.843,.398,-.014,.042,.076,1.787,rim);
    box(d*.849,.614,-.01,.018,.031,1.723,'#737771');
    if(q){
      box(d*.831,.826,-.204,.043,.049,.183,rim);
      box(d*.836,.849,-.185,.044,.023,.163,chrome);
      rod(pt(.846,.479,-.322),pt(.829,.911,-.355),'#858285',.008);
      rod(pt(.831,.497,.861),pt(.817,.903,.79),'#767778',.009);
      rod(pt(.746,.933,.693),pt(.961,1.019,.672),rim,.027);
      box(.942*d,1.001,.62,.176,.106,.123,rim);
      box(.942*d,1.023,.565,.163,.067,.025,'#92a2a3');
      box(.942*d,1.048,.668,.189,.062,.047,color);
      box(d*.841,.722,1.219,.024,.044,.091,'#d28747');
      rod(pt(.55,1.054,-1.913),pt(.463,1.467,-1.716),rubber,.018);
      rod(pt(.417,.821,1.849),pt(.532,.958,1.042),color,.014);
      rod(pt(.637,.629,-1.961),pt(.627,.975,-1.927),'#626367',.009);
      rod(pt(.752,.919,.966),pt(.002,.925,1.041),rubber,.024);
      for(let j=0;j<8;j++){
        const t=.112+j*.098;
        rod(pt(.014,1.011+t*.528,-1.912+t*.242),pt(.529,1.011+t*.528,-1.912+t*.242),'#515957',.003);
      }
    }
    drawPineWheels(B,B.frame(...p(0,0),F.a+d*Math.PI/2),d,o,q,.319);
  }
}

function drawPineLoopProp(B,F,o,q,k,branch){
  const {p,box,post}=F;
  const wood='#60412e',bark='#473428',stain='#7d5539',cream='#d0c4ae';
  switch(k){
    case 'SpurWestMarker':{
      const H=o.short?.707:1.324,r=o.short?.053:.071;
      const paint=o.short?'#dfd5ba':'#b12d22';
      post(0,-.074,0,r,H+.074,paint,r,9);
      post(0,H-.256,0,r+.003,.129,o.short?'#918b78':'#f0e2c2',r+.003,9);
      post(0,H-.015,0,r+.002,.034,'#6a5142',r-.007,9);
      post(0,-.141,0,r+.038,.199,'#5d554c',r+.024,7);
      break;
    }
    case 'SpurWestBoards':{
      const count=q?Math.ceil(o.step/.146):6,width=o.step/count;
      const col=o.flat?['#a57549','#99653d','#ae7d4d']:['#573a29','#654533','#603e2b'];
      box(0,.248,0,o.step,.095,.074,wood);
      box(0,1.276,0,o.step,.104,.074,wood);
      box(-o.step/2,-.137,0,.097,1.728,.097,'#514035');
      for(let i=0;i<count;i++){
        const f=(i+.5)/count;
        const H=o.flat?1.586:1.505+.21*Math.sin(Math.PI*f)+.018*Math.cos(i*4.29+o.z);
        const x=o.step*(f-.5);
        box(x,-.074,.042,width-.011,H+.074,.043,col[i%3]);
        if(q>1){
          box(x-.011,.11,.064,width*.113,H-.186,.004,col[(i+2)%3]);
          if(!(i%2))box(x,1.297,.067,.017,.017,.011,'#3f3028');
        }
      }
      break;
    }
    case 'SpurWestRoots':{
      for(let j=0;j<7;j++){
        const a=j*2.39,r=o.step*(.627+.345*Math.cos(j*4.81));
        const pt=(t,h,f=0)=>[Math.cos(a+f)*r*t,h,Math.sin(a+f)*r*t];
        branch([0,.297,0],pt(.46,.057),.094,wood,.053);
        branch(pt(.46,.057),pt(.89,-.033,.157),.053,bark,.026);
        if(q)branch(pt(.39,.067),pt(.68,-.051,-.213),.034,bark,.014);
      }
      break;
    }
    case 'SpurWestSnag':{
      branch([0,-.19,0],[.19,2.4,.08],.23,bark,.167);
      branch([.19,2.38,.08],[.539,4.981,.239],.171,'#7c6952',.062);
      branch([.231,2.716,.04],[-.611,4.646,-.334],.132,'#85765c',.042);
      branch([-.51,4.37,-.286],[-.501,5.708,-.71],.072,wood,.009);
      branch([.406,4.311,.154],[1.113,5.476,-.682],.056,'#8e775d',.007);
      branch([.283,2.937,.137],[1.738,3.719,.721],.067,bark,.016);
      break;
    }
    case 'SpurWestSignPine':{
      post(0,-.319,0,.282,4.455,bark,.194,9);
      branch([0,4.116,0],[.81,11.774,.224],.198,wood,.106);
      branch([.81,11.768,.224],[.42,16.372,.371],.123,stain,.058);
      for(let i=0;i<8;i++){
        const a=i*2.399,y=9.85+i*.807,w=2.61-i*.154;
        const bx=.71+w*Math.cos(a),bz=.251+w*Math.sin(a);
        branch([.69,y,.202],[bx,y+.74,bz],.052,wood,.017);
        B.tree(8,...p(bx,y+.16,bz),w*1.23,a,'#9aa778',w*.576);
      }
      // The two short dark lines on the paper cannot be read in Street View.
      box(0,1.482,.278,.309,.225,.02,'#e4dfc9');
      box(.014,1.611,.29,.202,.012,.008,'#56493a');
      box(-.009,1.561,.29,.244,.013,.008,'#6b5144');
      box(.001,1.667,.293,.019,.016,.008,'#4e473f');
      if(q){
        for(let i=0;i<12;i++){
          const a=Math.PI*i/6;
          branch([.269*Math.sin(a),.024,.269*Math.cos(a)],
            [.216*Math.sin(a+.1),3.12,.216*Math.cos(a+.1)],.014,wood,.009);
        }
      }
      break;
    }
    case 'SpurWestBarn':
    case 'SpurWestHut':{
      const W=o.step/2,D=o.fenceWidth/2,flat=k==='SpurWestBarn';
      const H=flat?3.457:o.light?3.174:2.739,rise=flat?1.421:o.light?2.45:1.423;
      const cladding=flat?'#988572':o.light?'#d3c7b1':'#795442';
      const roof=flat?'#645955':o.light?'#bec0bd':'#766b64';
      box(0,-2.523,0,W*2,2.91,D*2,'#6c6860');
      box(0,.337,0,2*W,H-.334,2*D,cladding);
      const G=flat?B.frame(...p(0,0),F.a+Math.PI/2):F;
      const l=flat?W:D,r=flat?D:W;
      for(const d of [-1,1]){
        const v=d*(l+.024),s=H+rise;
        B.tri(G.p(-r,H,v),G.p(r,H,v),G.p(0,s,v),cladding,.816);
        const x=(r+.447)*d;
        B.quad(G.p(0,s+.082,-l-.447),G.p(x,H-.079,-l-.447),G.p(x,H-.079,l+.447),
          G.p(0,s+.082,l+.447),roof,'',d>0?.947:1.081);
        for(const e of [-1,1])B.rod(G.p(0,s+.075,e*(l+.443)),
          G.p(x,H-.1,e*(l+.443)),.087,flat?'#464141':cream,5);
        if(!flat){
          G.box(0,H+.193,v,.67,.514,.064,'#403838');
          G.box(0,H+.397,v,.714,.069,.083,cream);
          G.box(0,H+.161,v,.072,.564,.083,cream);
          for(const j of [-1,1]){
            G.box(1.619*j,1.087,v,1.147,1.291,.061,cream);
            G.box(1.619*j,1.163,v,1.002,1.143,.082,'#454c48');
            G.box(1.619*j,1.145,v,.071,1.186,.104,cream);
          }
          if(q){
            for(let i=0;i<11;i++)G.box(0,.457+i*.207,v-.025*d,2*r,.027,.039,'#77685a');
          }
        }
        G.box(x*.959,H-.165,0,.164,.172,2*l+.788,flat?'#646261':cream);
      }
      G.box(0,H+rise,-.01,.213,.169,2*l+.919,roof);
      break;
    }
    case 'SpurWestReeds':{
      const gold=['#a38c4a','#857436','#89913f','#737637','#686e39'];
      const n=q===2?21:q?10:4;
      for(let j=0;j<n;j++){
        const a=j*1.873+o.marsh,t=j/n-.5;
        const x=1.742*t,z=.246*Math.sin(a),l=o.high*(.723+.412*Math.cos(a*1.65));
        const lean=.281*Math.sin(a*.825),w=q===2?.049:.117;
        const m=p(x+lean*.379,l*.66,z+.082);
        const point=p(x+lean,l,z+.116);
        B.tri(p(x-w,-.05,z),p(x+w,-.05,z),point,gold[j%5],.817+.1*Math.sin(a));
        B.tri(p(x,-.035,z-.111),p(x+.025,-.03,z+.135),m,gold[(j+3)%5],.79);
        if(q&&!(j%4)){
          const h=l*1.119;
          branch([x,-.06,z],[x+.038,h,z],.012,'#8e7536',.007,4);
          branch([x+.029,h-.176,z],[x+.038,h,z],.029,'#563726',.021,5);
        }
      }
      break;
    }
    case 'SpurWestJuniper':{
      const n=q===2?9:6,h=o.height;
      post(0,-.101,0,.074,.634,'#5d4433',.041,6);
      const point=(j,k)=>{
        const a=Math.PI*2*j/n+k*.062;
        const w=h*[.183,.28,.219,.137,.041,.013][k]*(1+.076*Math.sin(a*4+o.a+k));
        return p(Math.cos(a)*w,h*[.094,.181,.471,.731,.957,1][k],Math.sin(a)*w);
      };
      for(let j=0;j<n;j++)for(let k=0;k<5;k++){
        const c=['#405837','#435c3f','#526842','#597347','#657a49'][k];
        B.quad(point(j,k),point(j+1,k),point(j+1,k+1),point(j,k+1),c,'hedgerow',.815+.16*Math.sin(j+o.a));
      }
      break;
    }
    case 'SpurWestBed':{
      if(!q)break;
      for(let j=0;j<37;j++){
        const a=Math.PI*2*j/37;
        const point=(r,w,y)=>p(Math.cos(w)*r,y,Math.sin(w)*r);
        const b=a+.166;
        const c=j%2?'#cfbd9d':'#bdad94';
        B.quad(point(1.615,a,-.141),point(1.615,b,-.141),point(1.615,b,.106),point(1.615,a,.106),c,'',.761);
        B.quad(point(1.615,a,.106),point(1.615,b,.106),point(1.491,b,.106),point(1.491,a,.106),c);
        if(q<2)continue;
        const r=.856+.324*Math.cos(j*2.15),h=.245+.075*Math.sin(j*3.59);
        B.rod(point(r,a,-.071),point(r+.09,a,h),.018,'#686938',4,.012);
        B.rod(point(r+.09,a,h),point(r+.09,a,h+.068),.081,['#c7702c','#c09641','#a23626'][j%3],6,.061);
      }
      break;
    }
    case 'SpurWestTuft':{
      if(!q)break;
      const n=q===2?o.n:Math.ceil(.266*o.n);
      const H=o.height,s=o.phase,a=['#77803e','#8d873f','#a8964c','#846937','#7c783e'];
      for(let i=0;i<n;i++){
        const d=s+i*2.399,u=o.w*Math.cos(d*.971),v=1.249*Math.sin(d*1.093);
        const h=H*(.679+.39*Math.cos(d*3.377)),w=q===2?.061:.131;
        const lean=.41*h*Math.sin(d);
        B.tri(p(u-w,-.091,v),p(u+w,-.091,v),p(u+lean,h,v+.053),a[i%5],.827);
        B.tri(p(u,-.064,v-w),p(u,-.064,v+w),p(u+h*.17,.89*h,v-.342*h),a[(i+2)%5],.977);
        if(q===2&&H>.25&&i%5===1){
          const x=u+lean;
          B.tri(p(x-.025,h-.055,v),p(x+.025,h-.055,v),p(x+.041,h+.06,v+.04),'#c4ab64',.911);
        }
      }
      break;
    }
    case 'SpurWestPetals':{
      if(!q)break;
      const count=q===2?101:33;
      for(let j=0;j<count;j++){
        const r=Math.sqrt(j/count)*1.276,a=j*2.39996,x=r*Math.cos(a),z=r*Math.sin(a);
        const y=.188+.048*Math.sin(j+.437*o.a)+.101*(1-r);
        const h=j%4===0?'#687b2f':'#515d2d';
        const col=r<.45?'#ac4e18':r<.79?'#bd8627':r<1.02?'#993025':'#deb54b';
        post(x,-.06,z,q===2?.144:.23,y+.06,h,.096,5);
        post(x,y-.009,z,.062,.047,col,q===2?.107:.148,6);
      }
      break;
    }
    default:return false;
  }
  return true;
}

function detailPineGarden(site,west,{put,sapling,bush}){
  // The strip towards the river is a lawn with scattered trees. The
  // service lane bends twice. Use its own direction for both rows.
  for(const a of [[564.12,406.355,10.846],[515.69,398.469,9.451,true],
    [489.76,419.39,13.175],[447.36,401.11,9.822],[419.16,443.73,11.38,true]])sapling(...a);
  // Light through a belt of trees above the bend in the road.
  const sides=[
    [611.112,370.762,637.29,413.219],[560.123,427.47,493.59,447.214],
    [503.351,455.93,425.194,483.293],[363.628,477.37,301.411,436.123],
    [419.583,142.462,461.942,159.348],[491.574,175.413,550.916,202.731],
    [494.678,288.49,528.733,323.59],
    [349.281,324.447,310.922,340.98]
  ];
  for(const [t,v,T,V] of sides){
    const n=Math.ceil(Math.hypot(T-t,V-v)/4.482);
    for(let i=0;i<n;i++){
      const a=i/n,u=t+(T-t)*a+1.991*Math.sin(t+i*4.86),r=v+(V-v)*a+2.151*Math.sin(v+i*3.721);
      sapling(u,r,7.823+3.121*Math.sin(i*2.519+t),i%4===2);
      if(i%3===1)bush(u+.527,r-.719,2.139+.473*Math.cos(i));
    }
  }
  for(const a of [[367.52,336.442,7.215],[362.936,334.712,10.35],[364.611,330.616,10.43],
    [375.99,350.9,8.214],[449.187,307.473,10.977],[452.9,315.114,7.248],[457.162,320.711,9.442]]){
    const [t,v,height]=a;
    west.put('tree',v,-t,-t*.354,{willow:true,wild:true,height});
  }
  // Reed tufts along the two short sides of the open water. Keep the
  // view from the curve over the longer shore largely clear.
  for(const [,p,finish] of townSurvey.areas){
    if(!finish?.pond||finish.pond===866328547)continue;
    const [cx,cz]=finish.seat;
    for(let i=0;i<p.length;i+=2){
      const x=p[i],z=p[i+1],dx=p[(i+2)%p.length]-x,dz=p[(i+3)%p.length]-z;
      const L=Math.hypot(dx,dz),n=Math.floor(L/1.717),bank=site(x,z,Math.atan2(-dz,dx));
      const sign=Math.sign((cx-x)*dz-(cz-z)*dx);
      for(let j=0;j<n;j++){
        if((i+j)%7===2)continue;
        if(finish.pond===1098857475&&L>24&&Math.abs(dx)>Math.abs(dz)&&j>1&&j<n*.793)continue;
        if(finish.pond!==1098857475&&Math.cos(i+.24*j)>.317)continue;
        const height=.672+.358*Math.sin(j*3.79+i);
        bank.put('titWestSpurWestReeds',(j+.5)*L/n,sign*.204,sign>0?Math.PI:0,
          {meshSeat:true,marsh:j%4,high:height});
      }
    }
  }
  const route=townSurvey.roads.find(r=>r[0]===301248709)[5];
  const gap=5.963;
  let d=0;
  for(let i=2;i<route.length&&d<391;i+=2){
    const [x,z,X,Z]=route.slice(i-2,i+2),L=Math.hypot(X-x,Z-z);
    const dx=(X-x)/L,dz=(Z-z)/L;
    for(let s=Math.ceil(d/gap)*gap;s<d+L;s+=gap){
      if(s<8||s>=376)continue;
      for(const k of [-1,1]){
        if(k===-1&&s>217&&s<267||k===1&&s>176&&s<196)continue;
        const across=k*(s>266?4.219:3.841),t=s-d+k*1.086;
        const a=x+t*dx-across*dz,b=z+t*dz+across*dx;
        const c=a+4817.5,e=b-3737.19;
        const T=-.98667543*c-.16270096*e,V=.16270096*c-.98667543*e;
        if(s<267){
          const height=2.557+.488*Math.cos(s*.527+k);
          put('Juniper',T,V,s,{height,step:.122,fenceWidth:.122});
        }else sapling(T,V,8.628+1.72*Math.sin(s*.675+k),s%17<5);
      }
    }
    d+=L;
  }
  // Footpath from the elbow and a circular garden with a gap in its
  // hedge on the side facing the lane.
  const c=346.62,r=411.77;
  const disk=(kind,t,v,radius,n=44)=>west.poly(kind,...Array.from({length:n},(_,i)=>
    [v+Math.sin(i*2*Math.PI/n)*radius,-t-Math.cos(i*2*Math.PI/n)*radius]));
  west.poly('pavers',[395.73,-369.311],[401.488,-369.173],[413.61,-355.339],
    [407.241,-354.112],[399.142,-364.776]);
  const arc=(a,b)=>Array.from({length:25},(_,i)=>
    [r+Math.sin(a+i*Math.PI/24)*b,-c-Math.cos(a+i*Math.PI/24)*b]);
  for(const a of [0,Math.PI])west.poly('pavers',...arc(a,13.071),...arc(a,9.528).reverse());
  for(let i=0;i<8;i++){
    const a=2*Math.PI*i/8;
    const t=c+Math.cos(a)*5.637,v=r+Math.sin(a)*5.637;
    disk('flowers',t,v,1.417,15);
    put('Petals',t,v,a);
  }
  disk('flowers',c,r,1.586,20);
  for(let i=0;i<48;i++){
    const a=2*Math.PI*i/48,t=c+9.181*Math.cos(a),v=r+9.181*Math.sin(a);
    if(i>41&&i<46)continue;
    west.put('hedge',v,-t,-a,{height:.534,radius:.816});
    if(i%6===1)west.put('topiary',v,-t,-a,{height:1.074,radius:.593});
  }
  sapling(c,r,10.816);
  put('Bed',c,r,.553);
  west.zone('Берег пруда',[280,-347],[377,-358],[356,-478],[268,-452]);
  west.zone('Лесной пруд',[212,-311],[272,-354],[225,-429],[173,-385]);
  west.zone('У излучины Нежеголи',[116,-782],[168,-752],[196,-803],[142,-841]);
  west.zone('Пойменный луг',[15,-676],[129,-771],[347,-714],[395,-650],[358,-612],[266,-587],[199,-532],[158,-521]);
  west.zone('Сад у пруда',[385.81,-321.4],[438.2,-328.11],[439.2,-372.3],[402.2,-372.4]);
}

// The glassy part of a pool occupies the alpha channel of the existing
// colour map. The street shader can use that mask without a second tile.
function paintForestPond(g,{p,finish},q){
  const [x,z,,,l,w]=finish.seat;
  const clear=finish.pond===1098857475,marsh=finish.pond===866328547;
  g.save();
  function trace(){
    g.beginPath();g.moveTo(p[0],p[1]);
    for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);
    g.closePath();
  }
  trace();
  g.strokeStyle=clear?'#848244':'#5f6536';g.lineWidth=3.492;g.stroke();
  g.strokeStyle=clear?'#a69878':'#736043';g.lineWidth=1.703;g.stroke();
  const depth=g.createRadialGradient(x,z,1.315,x,z,Math.max(w,l)*1.414);
  depth.addColorStop(0,marsh?'#328489':'#42666d');
  depth.addColorStop(.571,marsh?'#347979':'#50726c');
  depth.addColorStop(1,'#667859');
  g.fillStyle=depth;g.fill();
  g.save();g.clip();
  for(const [d,c] of [[11.7,'#4051343b'],[6.1,'#414b3662'],[2.2,'#303a268c'],[.566,'#2d2b22ba']]){
    g.strokeStyle=c;g.lineWidth=d;g.stroke();
  }
  let seed=finish.pond;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  for(let i=0;i< (q?1091:141);i++){
    const u=x+(rand()-.5)*(w+l)*1.791,v=z+(rand()-.5)*(w+l)*1.68;
    const len=.116+rand()*1.747;
    g.beginPath();g.moveTo(u,v);g.lineTo(u+len,v+len*.119+.052*rand());
    g.lineWidth=.035+.071*rand();g.strokeStyle=i%4?'#cedcd727':'#1c37364a';g.stroke();
  }
  if(marsh)paintPineDuckweed(g,x,z,q);
  trace();
  g.globalCompositeOperation='destination-out';g.fillStyle='rgba(0,0,0,.68)';g.fill();
  g.restore();
  if(q){
    for(let j=0;j<p.length;j+=2){
      const a=p[j],b=p[j+1],dx=p[(j+2)%p.length]-a,dz=p[(j+3)%p.length]-b;
      const L=Math.hypot(dx,dz),n=Math.ceil(L*(clear?2.871:1.524));
      for(let i=0;i<n;i++){
        const d=(i+rand())/n,u=a+dx*d,v=b+dz*d;
        g.fillStyle=clear?['#c4b8a3','#99876f','#afa490','#bcb7a5','#837e6e'][i%5]:
          ['#777043','#606438','#795835','#615434','#7b8039'][i%5];
        g.beginPath();g.ellipse(u,v,.147+.213*rand(),.111+.232*rand(),rand()*Math.PI,0,Math.PI*2);g.fill();
      }
    }
  }
  g.restore();
}

function detailPineVerge(site,put,bush){
  // Irregular tawny verge at the break in the trees.
  const path=townSurvey.roads.find(r=>r[0]===311490650)[5];
  let along=0;
  for(let i=2;i<path.length;i+=2){
    const [x,z,X,Z]=path.slice(i-2,i+2),L=Math.hypot(X-x,Z-z);
    const side=site(x,z,Math.atan2(x-X,z-Z));
    if(along>570){
      for(let j=1.63;j<L-1;j+=2.917){
        const a=along+j;
        const place=(d,height,w,n)=>side.put('titWestSpurWestTuft',d,-j,0,
          {meshSeat:true,phase:a+d,height,w,n});
        for(const k of [-1,1]){
          const A=k*2.319+a*.613;
          place(k*(2.43+.389*Math.cos(A)),.339+.081*Math.sin(A*2.87),.439,18);
          if(Math.sin(A*1.41)>.067)place(k*(3.74+.514*Math.sin(A)),.524,.877,20);
        }
      }
    }
    along+=L;
  }
  for(const [t,v,T,V] of [[688.63,89.475,661.157,210.47],[694.71,331.34,731.332,281.458],
    [656.312,112.81,617.75,130.518],[728.166,-26.44,744.822,-37.924]]){
    const L=Math.hypot(T-t,V-v);
    for(let i=0;i<L;i+=4.46){
      const u=t+(T-t)*i/L,r=v+(V-v)*i/L;
      if(Math.sin(i*.637)>.39)bush(u,r,.719+.523*Math.cos(i));
      put('Tuft',u,r,i*.123,{phase:u,height:.532,w:1.824,n:32});
    }
  }
}
