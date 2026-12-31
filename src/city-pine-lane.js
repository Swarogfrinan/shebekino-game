'use strict';

// The canopy raises the 32 m samples by almost ten metres, turning the
// entrance into a wall. Keep the low point at the fork, carry the rise
// past the cross track and round the crest into the first left bend.
// Work outside the tile grid too, so road and forest have the same grade.
function pineLaneGrade(x,z,h){
  const X=x+3825.6,Z=z-3356.48;
  const u=-.68534*X+.72822*Z;
  if(u<0)return h;
  const v=-.72822*X-.68534*Z;
  const offset=v-.00664*Math.max(u-281.51,0)+.03013*Math.max(u-349.58,0)+.30583*Math.max(u-448.54,0);
  const a=Math.abs(offset);
  const ease=t=>t<=0?0:t>=1?1:t*t*(3-2*t);
  // Blend both profiles into the same short, flat crown before diverging.
  // Distances below are projections past the junction, in metres.
  const A=x+4204.29,C=z-3840.06;
  const k=-.98622*A-.16544*C,b=.16544*A-.98622*C;
  const l=-.495*A+.86889*C,c=-.86889*A-.495*C;
  const spur=ease((k+48)/71)*ease((815-k)/160)*ease((172-Math.abs(b))/149);
  const far=ease((l+58)/92)*ease((760-l)/181)*ease((183-Math.abs(c))/139);
  const approach=ease(u/45)*ease((866-u)/195)*ease((152-a)/133);
  const north=k>390&&k<1130&&b> -71&&b<600;
  const west=k>612&&k<1325&&b> -201&&b<558;
  if(!spur&&!far&&!approach&&!north&&!west)return h;
  const road=16.363+.0216*Math.min(423,u)+
    .872*ease(u/57)-.864*ease((u-72)/94)+.503*ease((u-237)/66)-
    1.07*ease((u-344)/104)-.927*ease((u-444)/173);
  const junction=24.014;
  const bank=.0169*offset*ease((a-3)/12)*ease((619-u)/65);
  h+=(road-bank-h)*approach;
  const ridge=junction+7.13*ease((l-24)/318)-8.14*ease((l-322)/263);
  h+=(ridge-h)*far;
  let siding=junction+1.23*ease((k-27)/149)-3.36*ease((k-193)/393);
  // Slope down to the right of the clearing. There is a gap in the
  // left cut behind the sand lay-by, then a short second scarp with moss.
  if(k>410&&k<526&&Math.abs(b)<21){
    const scarp=.539*ease((k-411)/17)*ease((449-k)/9)+
      1.167*ease((k-453)/17)*ease((507-k)/23);
    const rill=.197*ease((k-415)/9)*ease((501-k)/11);
    const rim=ease((-b-3.137-.193*Math.sin(k*.39))/1.899);
    const ditch=ease((-b-1.715)/1.134)*ease((b+3.829)/.887);
    const valley=ease((k-424)/34)*ease((524-k)/42)*ease((b-2.614)/8.614);
    siding+=((scarp*rim-rill*ditch)-1.541*valley)*ease((20.58-Math.abs(b))/7.53);
  }
  h+=(siding-h)*spur;
  // The straight approach tips gently down toward a dip. The small
  // amount of daylight beyond the clearing comes from the opposite rise.
  if(north){
    const t=-.31766*(x+4817.5)-.948204*(z-3737.19);
    const v=.948204*(x+4817.5)-.31766*(z-3737.19);
    const fade=ease(t/29)*ease((425-t)/97)*ease((v+131)/57)*ease((206-v)/74);
    const slope=21.884-.098*ease(t/48)-3.019*ease((t-46)/108)+
      3.415*ease((t-174)/111);
    h+=(slope-h)*fade;
  }
  return west?pineLoopGrade(x,z,h,ease):h;
}

// Site metres measured along the road from the shared vertex. Keep the
// lateral axis on the right, matching the view out of Titovka.
function detailPineLane({site}){
  const path=townSurvey.roads.find(o=>o[0]===255254162)[5];
  const lines=[];
  let total=0;
  for(let i=2;i<path.length;i+=2){
    const [x,z,u,v]=path.slice(i-2,i+2),dx=u-x,dz=v-z;
    lines.push({start:total,frame:site(x,z,Math.atan2(-dx,-dz))});
    total+=Math.hypot(dx,dz);
  }
  function plot(t){
    let i=lines.length;
    while(i>1&&lines[i-1].start>t)--i;
    return lines[i-1];
  }
  function at(t,v,kind,turn,options){
    const {start,frame}=plot(t);
    frame.put(kind,v,start-t,turn,options);
  }
  function trunk(t,v,height,style={}){
    at(t,v,'tree',t*.456+v,{height,pine:true,wild:true,bor:true,young:height<10.5,...style});
  }
  function scrub(t,v,height,pale=false){
    at(t,v,'bush',v*.971+t,{height,wild:true,bor:true,pineLane:true,pale});
  }
  function fixture(t,v,part,bearing,width,depth,style){
    at(t,v,'titWestGrove'+part,bearing,{step:width,fenceWidth:depth,meshSeat:true,...style});
  }

  // Open sandy wheel marks on the left. A crooked pine, a lower oak
  // canopy, two slender birches and the gap in the right row follow.
  fixture(163.52,5.977,'Bough',0,.345,.359);
  fixture(269.49,-4.961,'Post',-.191,.219,.146);
  fixture(305.88,8.558,'Barrier',1.494,4.337,.167);
  for(const [t,v,y] of [[37.89,-7.76,16.9],[40.46,-7.383,15.2],[51.96,5.705,17.1],
    [54.91,6.439,18.3],[65.4,-7.772,14.4],[67.15,-7.283,17.2],[71.73,-7.133,18.9],
    [109.194,-8.712,17.4],[119.48,-9.426,20.18],[125.43,-8.857,18.27],
    [146.381,-7.931,18.12],[150.713,6.97,16.53],[165.775,6.812,17.7],
    [170.541,7.236,18.77],[191.36,5.872,16.5],[215.97,-7.476,8.938],
    [224.738,-7.988,12.57],[228.46,-7.532,10.03],[234.13,-6.812,15.13],
    [258.42,-6.912,8.51],[272.462,-6.766,6.081],[286.17,-6.827,4.019],
    [291.49,6.126,18.77],[303.708,9.832,16.364],[309.043,8.235,15.84],
    [309.339,10.015,16.71],[315.287,7.061,17.92],[321.48,8.44,15.81]])trunk(t,v,y);
  for(const [t,v,y,lean] of [[72,7.512,12.1,.713],[195.78,-7.753,11.66,-1.481],
    [196.934,-8.827,13.114,1.087],[201.32,-8.575,11.46,.391],
    [223.18,-9.525,16.05,-.868],[295.46,6.472,11.14,-1.284],[295.911,8.78,14.43,1.237]])
    trunk(t,v,y,{birch:true,pine:false,lean});
  for(const [t,v,h] of [[85.27,5.336,6.436],[137.871,6.11,7.013],
    [140.106,5.886,6.744],[143.07,6.814,7.423],[206.114,5.476,10.68],[208.53,8.077,8.307]]){
    const gold=t>132&&t<152;
    trunk(t,v,h,{pine:false,bank:!gold,width:.866});
    for(let i=0;i<4;i++)scrub(t+.9*i-1.6,v+.416*i,h*.407-.637*i,gold);
  }
  for(const [t,v,h] of [[72.84,-7.615,6.821],[113.35,5.711,3.669],[211.111,6.444,3.178]]){
    at(t,v,'titWestLog',.886+t*.39,{step:h,meshSeat:true});
  }
  // Back-to-back sight lines at the second clearing. The passing grey
  // van changes position between views and does not belong to the lay-by.
  const spur=site(-4204.29,3840.06,Math.atan2(613.21,102.87));
  const mouth=site(-4204.29,3840.06,Math.atan2(.43798,-.89899));
  const approach=plot(606.8);
  approach.frame.car(3.393,approach.start-606.8,Math.PI+.021,'#bfc4c3','saloon',
    {l:4.743,w:1.757,h:1.389,axles:[-1.383,1.348],pineSedan:'silver'});
  spur.car(-3.037,-16.31,.129,'#414858','saloon',
    {l:4.479,w:1.662,h:1.386,axles:[-1.271,1.253],pineSedan:'graphite',steer:-.437});
  mouth.zone('Развилка в бору',[-16,22],[22,22],[22,-26],[-16,-26]);
  spur.zone('Сосновый бор',[-11,-26],[11,-26],[11,-619],[-11,-619]);
  fixture(442.58,-3.952,'Post',.047,.189,.172,{cap:true});
  fixture(618.82,-8.76,'Barrier',1.57,5.854,.167);
  fixture(628.8,-5.117,'Poster',.434,1.063,.146);
  const marker=(u,v,k,a,step,fenceWidth)=>spur.put('titWestGrove'+k,v,-u,a,{step,fenceWidth,meshSeat:true});
  marker(8.574,-3.542,'Hydrant',-.487,.243,.253);
  marker(9.991,-4.184,'Hutch',.787,.338,.351);
  marker(7.39,-3.447,'Peg',.11,.092,.091);
  marker(10.006,-3.246,'Peg',.15,.087,.078);
  marker(10.916,3.54,'Bottle',-.433,.274,0);
  marker(49.72,-2.61,'Sack',.212,.484,0);
  function bank(side,first,last,v){
    for(let start=first;start<last;start+=5){
      const step=Math.min(5,last-start);
      spur.put('titWestGroveBank',side*v,-start-step/2,0,
        {side,start,first,last,step,meshSeat:true});
    }
  }
  detailPineSpur({spur,bank,site});
  bank(-1,20.3,96.81,3.015);bank(1,11.44,103.767,3.087);
  for(const [t,v,y] of [[32.24,-4.511,5.25],[42.519,-3.86,3.542],[55.169,5.121,4.96],
    [64.581,-5.989,6.192],[77.297,-6.323,7.618],[81.443,5.946,6.252],[89.753,4.518,7.607],
    [94.552,-6.271,3.489],[98.337,4.486,4.959],[104.335,-6.93,6.311]]){
    spur.put('tree',v,-t,-v,{height:y,pine:false,wild:true,bank:true,bor:true,width:.739,lean:.939*Math.cos(t)});
    if(t>51)spur.put('bush',v+.869,-t-1.42,t,{height:y*.383,wild:true,bor:true,pineLane:true});
  }
  for(const [t,v] of [[95.3,-4.32],[69.42,5.63],[77.617,-6.19]]){
    spur.put('titWestLog',v,-t,-.897*t,{step:2.392,meshSeat:true});
  }
  for(const [t,v,y] of [[11.75,-4.946,18.3],[7.281,-4.936,15.46],[19.967,-4.422,16.751],
    [5.845,5.727,15.55],[7.786,5.239,16.728],[9.275,4.791,17.146],[27.87,3.876,16.379],
    [31.627,4.018,16.32],[41.484,-4.349,15.677],[48.918,-3.753,15.676]])
    spur.put('tree',v,-t,-v,{height:y,pine:true,wild:true,bor:true});
  for(const [t,v,h,a] of [[378.69,8.094,5.617,-1.272],[525.61,6.927,5.172,-2.07],
    [587.642,-7.144,4.027,.834],[602.139,-6.094,3.445,1.274],[662.217,-7.358,4.72,.397]]){
    at(t,v,t===525.61?'titWestGroveBirch':'titWestLog',a,{step:h,meshSeat:true});
  }
  for(const [t,v,h] of [[342.629,-5.35,3.18],[343.547,-5.94,2.065],[345.758,-6.053,1.877],
    [355.51,-5.657,3.274],[356.583,-6.38,4.467],[358.113,-5.35,2.837],[366.139,-6.53,4.343],
    [377.563,-7.961,3.63],[384.356,-6.197,4.38],[389.34,-5.839,4.112],[394.26,-6.49,3.41],
    [433.772,-8.738,17.36],[450.56,-8.13,18.627],[468.433,-9.41,17.438],[475.333,-9.542,16.318],
    [483.214,-10.07,17.456],[486.544,-9.96,15.841],[529.074,-8.273,6.261],
    [548.36,5.689,14.351],[571.43,6.118,16.476],[593.19,7.943,17.118],[606.436,6.011,18.01],
    [611.071,5.398,17.641],[614.11,-7.992,16.994],[622.617,-6.88,16.9],[625.788,-6.681,17.342],
    [632,6.83,17.917],[632.552,9.449,16.186],[636.314,-6.198,18.673]])trunk(t,v,h);
  trunk(360.776,-8.139,9.16,{pine:false,bank:true,width:1.122});
  trunk(578.354,-9.528,10.43,{pine:false,bank:true,width:1.335});
  for(const [t,v,h] of [[351.71,7.849,11.67],[353.42,8.18,13.775],[354.85,8.944,10.876],
    [407.19,9.617,14.839],[428.923,7.83,12.58],[436.35,6.227,10.7]])
    trunk(t,v,h,{pine:false,birch:true,lean:Math.sin(t)*1.269});
  for(let i=0;i<32;i++){
    const t=442.13+2.601*i+.544*Math.sin(i*3.48);
    const v=6.779+1.328*Math.cos(t*2.554)+.613*Math.sin(i*.86);
    trunk(t,v,8.631+1.847*Math.sin(t),{pine:false,birch:true,lean:Math.cos(t)*1.645});
    if(i%3===0)scrub(t-.883,v-.552,2.915+Math.sin(t),true);
  }
  // An uneven second line of understory, behind the tall clean trunks.
  // Leave the two narrow cuts between stands open all the way to the rail.
  for(const d of [-1,1])for(let i=0;i<202;i++){
    const t=26+2.859*i+Math.sin(i*4.112+d)*1.183;
    const v=d*(15.842+2.411*Math.cos(t*.619)+2.57*Math.sin(t*1.193));
    if((d>0&&t>297&&t<313)||(d<0&&t>346&&t<361))continue;
    if(d>0&&t>378&&t<422)continue;
    const y=2.461+Math.cos(i*2.484)+.896*Math.sin(t*.267);
    scrub(t,v,y);
    if(!(i%5))trunk(t+1,v+2*d,y*2.781,{pine:false,bank:true});
  }
  // The posts belong to the side track, not to the through road.
  const cross=lines[1].frame;
  cross.zone('Лесная просека',[-7,-4],[21,-4],[21,-45],[-7,-45]);
  lines[0].frame.zone('Дорога через бор',[-15,-17],[15,-17],[15,-283],[-15,-283]);
  // A label for the whole unnamed road, including the curved segments.
  for(let i=1;i<lines.length;i++){
    const len=(lines[i+1]?.start??total)-lines[i].start;
    lines[i].frame.zone('Дорога через бор',[-15,0],[15,0],[15,-len-.43],[-15,-len-.43]);
  }
  for(let i=0;i<9;i++){
    const t=78.96+i*.165;
    at(t,-2.61+Math.sin(i*5.63)*.355,'titWestGroveShale',i*1.78,
      {step:i%5===1?.37:.139,meshSeat:true});
  }

  // Group the deciduous undergrowth at the edge instead of repeating
  // a green hedge. Leave the low shoulder and the clearing passable.
  const groups=[
    [31,57,-6.754,2.081],[65,96,-8.411,1.435],[115,137,-9.455,1.66],
    [145,188,-7.449,2.579],[203,214,-7.381,1.44],[246,266,-7.913,1.96],
    [301,341,-6.677,1.482],[38,54,6.53,1.966],[62,84,6.844,1.47],
    [94,133,5.673,2.783],[157,159,6.77,1.231],[167,213,6.772,1.771],
    [219,260,5.773,2.328],[268,281,6.794,2.34],[320,339,6.325,2.215],
    [357,395,-7.368,1.691],[361,378,7.349,2.122],[443,486,8.259,3.187],
    [468,505,6.876,2.412],[502,514,-7.653,2.58],[518,533,6.741,1.858],
    [538,557,-8.591,2.423],[541,571,6.795,2.873],[583,612,7.923,1.694],
    [602,613,-8.617,2.138],[623,647,-6.759,2.089],[632,655,6.345,1.846]
  ];
  for(const [from,to,v,height] of groups){
    for(let i=0,t=from;t<to;t+=1.359+Math.sin(++i*6.912+v)*.46){
      const offset=v+.796*Math.sin(i*1.77+t*.639);
      scrub(t,offset,height*(.76+.279*Math.cos(2.336*t)));
      if(i%4===0)trunk(t,offset+Math.sign(v)*1.114,height*(1.766+.707*Math.cos(t)),
        {pine:false,bank:true,width:.913});
    }
  }
  for(const [l,r,side,gap,b] of [
    [24,179,-1,3.376,9.478],[26,129,1,3.672,7.77],[181,299,-1,4.632,11.31],
    [164,285,1,3.601,8.379],[290,348,-1,2.85,9.918],[314,345,1,3.437,9.114],
    [344,375,1,4.613,9.023],[380,429,1,3.389,14.785],[346,406,-1,3.741,11.266],
    [410,467,-1,7.216,11.254],[463,562,-1,4.678,9.533],[523,611,1,3.856,8.692],
    [560,610,-1,5.93,13.18],[624,666,-1,4.03,9.274],[635,679,1,3.418,8.177]]){
    const count=Math.floor((r-l)/gap);
    for(let i=0;i<count;i++){
      const t=l+gap*i+1.116*Math.sin(i*12.238+side);
      trunk(t,(b+.978*Math.sin(t*.896)+.68*Math.cos(t))*side,
        16.63+3.095*Math.cos(i*4.854+l),{lean:Math.sin(i*3.47+side)*.889});
    }
  }
  detailPineSouth({site,at,fixture,trunk,scrub});
}

// Reserve the visible track and the two rutted margins when adding the
// rest of the forest. The diagonal cut spans more than one terrain tile.
function pineLaneOpening(x,z){
  const X=x+3825.6,Z=z-3356.48,t=-.68534*X+.72822*Z,r=-.72822*X-.68534*Z;
  const offset=r-.00664*Math.max(t-281.51,0)+.03013*Math.max(t-349.58,0)+.30583*Math.max(t-448.54,0);
  const A=x+4204.29,C=z-3840.06;
  const k=-.98622*A-.16544*C,b=.16544*A-.98622*C;
  const j=-.43798*A+.89899*C,y=-.89899*A-.43798*C;
  if(z>3844&&pineSouthOpening(x,z))return true;
  if(k>527&&k<621&&b> -5.316&&b<5.415)return true;
  if(k>608&&k<659&&b> -8.587&&b<4.2)return true;
  const u=-.31766*(x+4817.5)-.9482*(z-3737.19);
  const v=.9482*(x+4817.5)-.31766*(z-3737.19);
  if(u>0&&u<295&&v> -5.886&&v<(u<75?7.177:9.78))return true;
  if(u>31&&u<218&&v>5&&v<64&&u+1.6*v>75)return true;
  if(u>81&&u<276&&v< -4.7&&v> -8.91)return true;
  if(u>283&&u<353&&v> -21&&v<29)return true;
  if(u>276&&u<369&&v>23&&v<113)return true;
  if(u>300&&u<357&&v< -17&&v> -52)return true;
  if(k>628&&k<952&&pineLoopOpening(x,z))return true;
  if(k>411&&k<534&&b> -5.486&&b<5.573)return true;
  if(k>285&&k<422&&b> -5.974&&b<5.64)return true;
  if(k>328&&k<356&&b>4&&b<8.57)return true;
  if(k>385&&k<399&&b>2&&b<22.732)return true;
  if(k>384&&k<415&&b<0&&b> -8.891-(k-384)*.401)return true;
  if(k>97&&k<128&&b>2&&b<12)return true;
  if(k>96&&k<159&&b< -3&&b> -6.21)return true;
  if(k>0&&k<630&&b>(k<25?-4.29:-3.69)&&b<3.62)return true;
  if(j> -22&&j<50&&y> -5.88&&y<6.12)return true;
  if(y< -4.5&&y> -27&&Math.abs(j+1.381)<3.54)return true;
  if(t>14&&t<614&&offset> -6.17&&offset<(t>381&&t<425?10.646:5.23))return true;
  if(r< -3&&r> -29&&Math.abs(t-349+.357*r)<3.69)return true;
  return r>3&&r<37&&Math.abs(t-305.53-.067*r)<3.54;
}

function drawPineLaneProp(B,F,o,q,rod,relief,k,world){
  if(k.startsWith('GroveSouth'))return drawPineSouth(B,F,o,q,k.slice(10),world);
  const {p,box,post,plane}=F,white='#d8d8d0',red='#af3536';
  switch(k){
    case 'GroveBarrier':{
      const L=o.step;
      for(const x of L>5?[-2.376,2.298]:[-1.368,1.491]){
        box(x,-.145,0,.168,.987,.172,'#a22c33');
        if(q){
          box(x,.751,0,.221,.067,.202,'#902d35');
          box(x,.812,0,.09,.13,.166,'#4e4540');
          for(const d of [-1,1])box(x,.783,.094*d,.057,.058,.031,'#b4a694');
        }
      }
      for(let j=0;j<6;j++){
        const x=L*(.5-j/6);
        B.rod(p(x,.88,0),p(x-L/6,.88,0),.059,j%2?white:red,8);
      }
      return true;
    }
    case 'GrovePost':{
      box(0,-.116,0,.163,.787,.124,'#a39c86');
      box(0,.229,0,.181,.471,.152,'#c7a12d');
      box(0,.193,0,.176,.041,.148,'#8e6226');
      if(o.cap)box(0,.686,0,.186,.139,.148,white);
      if(q)for(const y of [.544,.447,.359])plane(-.034,y,.078,.073,.017,'#725433');
      return true;
    }
    case 'GroveShale':{
      const w=o.step;
      B.rod(p(0,-.052),p(.05*w,.227*w),.54*w,'#6a6057',5,.306*w);
      return true;
    }
    case 'GrovePoster':{
      const frame='#954637',board='#d9d4bf';
      for(const d of [-1,1]){
        box(.39*d,-.16,0,.048,1.947,.048,'#403d38');
        box(.511*d,.742,0,.047,1.081,.11,frame);
      }
      box(0,.742,0,1.023,1.094,.075,frame);
      plane(0,.792,.042,.955,.987,board);
      plane(0,1.609,.045,.953,.167,'#3b5f51');
      plane(0,.795,.045,.953,.192,'#374c47');
      if(q){
        // No reconstruction of illegible wording on the printed panel.
        for(let i=0;i<7;i++){
          const length=.68+.107*Math.sin(1.788*i);
          plane(0,1.516-.0717*i,.047,length,.023,i===0?'#ab3436':'#956863');
        }
        for(const y of [.838,.916,1.642,1.709]){
          for(let k=0;k<4;k++)plane(-.292+.192*k,y,.05,.153+.031*Math.sin(k+y),.021,
            y<1?'#e4be63':white);
        }
        for(const x of [-.47,.47])for(const y of [.81,1.751])F.disk(x,y,.056,.013,'#403630');
      }
      return true;
    }
    case 'GroveBirch':{
      const w=o.step*.5;
      B.rod(p(-w,.064,.125),p(w,.152,0),.166,'#bab5a6',7,.105);
      for(let j=0;j<13;j++){
        const x=-w+.18+j*w/6.78,k=j%3;
        B.rod(p(x,.081,.052),p(x+.061,.082,.054),.146-.016*x,'#67594b',5);
        if(k===1)B.rod(p(x,.086),p(x+.277,.462,.197),.057,'#695742',5,.031);
      }
      return true;
    }
    case 'GroveHydrant':{
      const paint='#b53029';
      post(0,-.116,0,.108,1.324,paint,.105,12);
      post(0,.852,0,.109,.203,white,.109,12);
      post(0,1.112,0,.152,.048,'#90231c',.152,12);
      post(0,1.16,0,.152,.119,'#d13322',.006,12);
      if(q)for(const y of [.914,.973])plane(0,y,.112,.084,.013,'#794437');
      return true;
    }
    case 'GrovePeg':{
      box(0,-.065,0,.082,.621,.079,'#86715a');
      post(0,.555,0,.054,.096,'#b39971',.003,4);
      return true;
    }
    case 'GroveHutch':{
      const wood='#95704d',bark='#574036';
      post(0,-.156,0,.217,9.12,bark,.131,9);
      post(0,8.964,0,.131,7.61,'#906144',.027,7);
      box(0,1.969,.174,.094,.738,.047,'#766145');
      box(0,2.053,.291,.248,.356,.226,wood);
      box(0,2.007,.304,.286,.055,.307,'#765139');
      B.quad(p(-.167,2.463,.104),p(.167,2.463,.104),p(.167,2.403,.478),p(-.167,2.403,.478),'#614836');
      F.disk(0,2.302,.406,.049,'#241f19',.618,10);
      B.rod(p(0,2.195,.394),p(0,2.195,.509),.013,'#513524',6);
      if(q)for(const d of [-1,1])box(.103*d,2.1,.407,.009,.29,.007,'#6c4a34');
      for(let j=0;j<10;j++){
        const a=j*2.35,r=2.726-.149*j,x=Math.cos(a)*r,z=Math.sin(a)*r,h=9.696+.612*j;
        B.rod(p(0,h-1.13),p(x,h,z),.065-.002*j,bark,6,.018);
        B.tree(8,...p(x,h-.41,z),3.619-j*.099,a,'#afba91',1.22);
      }
      return true;
    }
    case 'GroveSack':{
      const a=p(-.184,.015,.296),b=p(.156,.021,.291),c=p(.115,.058,-.226);
      const d=p(-.13,.027,-.232),lip=p(.028,.127,-.172);
      B.quad(a,b,c,d,'#b3b0a7','',.88);
      B.tri(b,c,lip,'#807870',.811);
      B.tri(a,b,lip,'#aba8a6',1.056);
      B.tri(a,d,lip,'#dfdfdb',1.113);
      B.tri(lip,d,p(.106,.111,-.397),'#eeeeeb',1.003);
      B.tri(lip,c,p(.166,.072,-.412),'#e1dfdd',.991);
      return true;
    }
    case 'GroveBank':{
      // The bulldozed lip is only a few hand spans high. Pin it to the
      // tilted road mesh, leaving both shoulders and their breaks open.
      const pt=(x,z,y)=>{
        const [u,,v]=p(x,0,z);
        return [u,world.surface(u,v)+y,v];
      };
      const d=o.side,N=q?29:9,length=o.step;
      const clod=(i,t)=>{
        const f=o.start+t+jitter(i)*.026;
        const lateral=d*(.133*Math.cos(f*.466)+.054*Math.sin(2.813*f));
        const H=(.146+.029*Math.sin(f*3.746)+.034*Math.cos(f*1.873)+.021*Math.sin(f*11.68))*
          Math.min(1,(f-o.first)/1.383,(o.last-f)/1.691);
        const z=length/2-t;
        return [pt(lateral-d*(.473+.086*Math.sin(f*8.01)),z,-.035),pt(lateral-d*.079,z,H),
          pt(lateral+d*(.127+.088*Math.cos(f*9.83)),z,H*.82),pt(lateral+d*.493,z,-.02)];
      };
      const jitter=i=>(i===0||i===N)?0:Math.sin(o.start*8.784+i*13.488);
      let prev=clod(0,0);
      for(let i=1;i<=N;i++){
        const next=clod(i,length*i/N),lit=.914+jitter(i)*.148;
        for(let j=0;j<3;j++){
          const paint=j===2?'#665b3c':j===1?'#756248':i%4?'#634f41':'#796557';
          B.tri(prev[j],next[j],next[j+1],paint,lit);
          B.tri(prev[j],prev[j+1],next[j+1],paint,lit+.072);
        }
        if(q&&i%2){
          const [x,y,z]=next[1],v=[x+.035,y+.047,z-.059];
          B.tri(next[1],prev[1],v,'#4e423a',.922);
          B.tri(next[1],next[2],v,'#887361',.882);
          for(let l=0;l<3;l++){
            const t=.073+.293*l+.049*jitter(i);
            const c=next[0].map((s,k)=>s+(next[1][k]-s)*t);
            const [a,b,e]=c;
            const r=.052+.022*Math.sin(1.603*(l+o.start+i));
            B.tri([a-r,b+.004,e],[a,b+r*.775,e-r*.8],[a+r,b+.006,e+r],
              l===0?'#ab9362':l===1?'#453c37':'#948468',.86);
          }
          if(i%5===1){
            const [a,b,e]=next[2];
            for(let j=-1;j<2;j++)
              B.tri([a-.016,b,e],[a+.04,b,e-.025],[a+.123*j,b+.121+.045*jitter(i),e+.06*j],
                j?'#777249':'#83814d',.94);
          }
        }
        prev=next;
      }
      return true;
    }
    case 'GroveBottle':{
      B.rod(p(-.137,.052,0),p(.038,.054),.051,'#8bbcc1',7);
      B.rod(p(.038,.054),p(.079,.054),.051,'#aecac6',7,.022);
      B.rod(p(.079,.054),p(.111,.054),.021,'#517c9d',6);
      return true;
    }
    case 'GroveBough':{
      // The distinctive low pine reaches across the right verge with
      // three nearly horizontal, sparsely needled branches.
      const bark='#694e39',shade='#533d32',rust='#875d42';
      const link=(u,v,r,t,c)=>B.rod(p(...u),p(...v),r,c,q?7:4,t);
      const base=[0,-.197,0],knob=[-.24,3.778,.075],neck=[-.648,6.28,.116];
      link(base,[.066,1.18,.023],.263,.188,shade);
      link([.066,1.18,.023],knob,.19,.161,shade);
      link(knob,neck,.162,.151,bark);
      link(neck,[-.511,13.181,.312],.152,.061,rust);
      link([-.511,13.181,.312],[-.476,17.716,.392],.073,.022,rust);
      const tuft=(x,y,z,h,a,color)=>{
        const v=p(x,y,z);
        B.tree(8,...v,h,a,color,1.246);
        if(q)B.tree(7,...v,h*.964,a+1.551,color,.963);
      };
      for(let j=0;j<3;j++){
        const t=3.615+.577*j,v=.534*Math.sin(1.37*j+.9),L=4.914-j*.495;
        const path=[[-.246-.098*j,t,.073],[-1.402,t+.278+j*.238,v],
          [-2.814,t+.314+j*.151,v+.302],[-L+.272,t+.307+j*.182,v+.237],
          [-L,t+.584+j*.211,v-.118]];
        for(let i=0;i<4;i++)
          link(path[i],path[i+1],.094-.019*i,.075-.019*i,i>1?bark:shade);
        if(q)for(let i=1;i<=3;i++){
          const [x,y,z]=path[i],d=i%2?1:-1,end=[x-.57,y+.352,z+.493*d];
          link(path[i],end,.032,.011,bark);
          link(end,[end[0]+.095,end[1]+.391,end[2]+.253*d],.017,.006,rust);
        }
        tuft(-L+.04,t+.432+j*.151,v-.123,.758,j,'#a0af8d');
      }
      for(let j=0;j<12;j++){
        const a=j*2.381,r=3.119-j*.13,x=-.565+Math.sin(a)*r,z=.234+Math.cos(a)*r;
        const h=7.246+j*.713;
        link([-.558,h-.536,.254],[x,h+.619,z],.086-.004*j,.021,bark);
        tuft(x,h+.061,z,3.563-j*.106,a,'#c7ceb1');
      }
      return true;
    }
    default:return false;
  }
}

// The pale strip is a pair of deep sand tracks, not an extra traffic
// lane. Keep the direction and spacing of individual ruts continuous
// across road nodes and tile borders.
function paintPineLane(g,q,s){
  const half=s.width/2,start=s.atStart,L=s.d,from=start?0:4.79;
  g.save();
  g.translate(s.x,s.z);g.rotate(Math.atan2(s.dz,s.dx));
  let seed=(s.atStart*31501+13043779)|0;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const smooth=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
  function stroke(col,thick){
    g.strokeStyle=col;g.lineWidth=thick;g.stroke();
  }
  g.lineJoin='round';g.lineCap='butt';
  g.fillStyle='#9598a871';
  g.fillRect(from,-half,L-from,2*half);
  for(const d of [-1,1]){
    const left=d<0;
    g.save();g.scale(1,d);
    const seam=(u)=>.063*Math.sin(.53*u)+.194*Math.cos(u*.117)+.022*Math.sin(u*1.83);
    const fork=u=>smooth((u-227)/43)*smooth((407-u)/79);
    const cut=u=>smooth((u-16)/65);
    const shoulder=u=>left?1.624+.33*cut(u)+fork(u)*.378:1.55+.149*Math.cos(u*.083)-.23*smooth((u-274)/54);
    const n=Math.ceil((L-from)/.258);
    function furrow(offset,noise,swell){
      g.beginPath();
      for(let i=0;i<=n;i++){
        const x=from+(L-from)*i/n,u=x+start;
        const v=half+offset(u)+noise*(rand()-.5)+swell*seam(u);
        i?g.lineTo(x,v):g.moveTo(x,v);
      }
    }
    const base=left?'#b8aa96':'#886c50';
    furrow(u=>shoulder(u)*.581,.187,.307);
    stroke('#7957384d',2.94);stroke('#78665696',2.4);stroke(base+'be',1.967);
    furrow(u=>shoulder(u)*.54,.097,.369);
    stroke(left?'#bfb19c':'#a38467',1.416);
    // Material at the crumbling lip is darker than either sand or road.
    furrow(()=>.054,.097,.084);
    stroke('#776d61b0',.373);stroke('#605c58a1',.123);
    furrow(()=>-.094,.049,.048);
    stroke('#77777a',.111);
    if(left){
      furrow(u=>1.658+.479*cut(u)+.563*fork(u),.152,.993);
      stroke('#967b6072',.945);stroke('#69534588',.356);
      stroke('#806b58b3',.185);
      furrow(u=>1.842+.479*cut(u)+.568*fork(u),.243,1);
      stroke('#b39e8891',.22);
    }
    for(const i of [0,1]){
      const offset=u=>.481+i*(left?1.282:.941)+.242*fork(u);
      furrow(offset,.112,.512+.15*i);
      stroke(left?'#705d4b68':'#5e493d7f',.392);stroke('#594a427e',.19);
      stroke(left?'#e1d3bb6a':'#d6b3864c',.06);
      if(q){
        for(let x=from;x<L;x+=.297){
          const u=start+x;
          if(rand()>.397*cut(u))continue;
          const v=half+offset(u)+(.512+.15*i)*seam(u);
          g.beginPath();g.moveTo(x,v-.156);g.lineTo(x+.093,v-.022);g.lineTo(x+.05,v+.14);
          stroke('#4230256c',.043+rand()*.044);
        }
      }
    }
    if(!left&&start+L>457&&start<565){
      furrow(u=>1.001+.183*Math.cos(.128*u),.147,.254);
      stroke('#726c3e96',.684);stroke('#797342a7',.375);
    }
    if(left&&start<350){
      // A third mark diverges into a strip of grass by the yellow post.
      const a=Math.max(217,start),b=Math.min(373,start+L);
      g.beginPath();
      for(let t=a;t<=b+.12;t+=.244)
        g.lineTo(t-start,half+1.711+1.719*fork(t)+seam(t));
      stroke('#846f55b0',.741);stroke('#735c50',.368);stroke('#ab947b',.177);
    }
    const count=Math.floor((L-from)*(q?31:4));
    for(let i=0;i<count;i++){
      const x=from+rand()*(L-from),u=x+start;
      const v=half-.125+(shoulder(u)+(left?1.734*fork(u)+.649:.381))*rand();
      g.fillStyle=['#42282371','#eedbb677','#523c3365','#a4846a91','#6b5c4975','#f6ddab7b'][i%6];
      g.fillRect(x,v,.045+rand()*.133,.029+rand()*.062);
    }
    for(const [a,b] of left?[[65,103],[219,255],[281,309],[394,447],[511,557],[587,618]]:[[38,83],[131,164],[191,254],[282,345],[422,458],[506,558],[568,610]]){
      const f=Math.max(from,a-start),to=Math.min(b-start,L);
      for(let i=0;i<(to-f)*(q?9:2);i++){
        const x=f+rand()*(to-f),v=half+(rand()-.72)*.483;
        g.fillStyle=i%3?'#805a344e':'#dfad578f';
        g.fillRect(x,v,.055+rand()*.087,.036+rand()*.064);
      }
    }
    g.restore();
  }
  if(start<1){
    g.beginPath();g.moveTo(80.035,-half);
    for(let j=0;j<21;j++)g.lineTo(80.1+.125*Math.cos(j*.46)+rand()*.214,(j/20*2-1)*half);
    stroke('#5955534e',.797);stroke('#514c4774',.146);
    for(let i=0;i<32;i++){
      g.fillStyle='#514c475a';
      g.fillRect(79.48+rand()*1.23,(rand()-.5)*3.95,.069+.344*rand(),.05+.141*rand());
    }
  }
  if(start>281&&start<282){
    // Worn twin curves between the red rail and the birch. Do not extend
    // this into a through street: the visible survey ends in the trees.
    g.save();g.translate(305.88-start,0);
    for(const k of [-.745,.745]){
      g.beginPath();g.moveTo(-17.54,3.54+k*.656);
      g.bezierCurveTo(-8.24,3.417+k,-3+k,5.483,-3.366+k,8.483);
      g.bezierCurveTo(-3.157+k,16.023,-.163+k,13.43,1.094+k,22.228);
      stroke('#5e4d457b',.617);stroke('#4b423975',.321);stroke('#927a6187',.148);
    }
    for(let j=0;j<216;j++){
      const x=rand()*11-7,z=rand()*13.24+2.38;
      g.fillStyle=['#c89e4a77','#6b463b5c','#b6a1655c'][j%3];
      g.fillRect(x,z,.063+rand()*.108,.037+rand()*.078);
    }
    g.restore();
  }
  if(start<352&&start+L>=352){
    g.save();g.translate(350.3-start,0);
    for(const k of [-.792,.792]){
      g.beginPath();g.moveTo(-7.93,-3.123+k*.512);
      g.bezierCurveTo(-3.177,-3.313+k,1.272+k,-4.329,2.127+k,-7.496);
      g.bezierCurveTo(3.822+k,-14.116,5.044+k,-16.41,7.483+k,-26.173);
      stroke('#82664a5e',1.45);stroke('#9e8366b7',.717);stroke('#664f3ca6',.347);stroke('#af9069aa',.154);
    }
    g.restore();
  }
  if(start<443&&start+L>=443){
    g.save();g.translate(443-start,0);
    for(const [x,z,r,R] of [[.157,-2.61,1.371,.329],[2.28,-2.63,.544,.187]]){
      const shape=scale=>{
        g.beginPath();
        for(let i=0;i<27;i++){
          const a=i/27*Math.PI*2,l=scale*(.911+Math.sin(7*a)*.071+.05*Math.cos(11*a));
          g.lineTo(x+r*l*Math.cos(a),z+R*l*Math.sin(a));
        }
        g.closePath();
      };
      shape(1.34);g.fillStyle='#504435ba';g.fill();
      shape(1);
      const sky=g.createLinearGradient(x-r,0,x+r,0);
      sky.addColorStop(0,'#556068');sky.addColorStop(.28,'#89a8bd');
      sky.addColorStop(.52,'#d4dfe2');sky.addColorStop(.78,'#9baca4');
      sky.addColorStop(1,'#655f52');
      g.fillStyle=sky;g.fill();stroke('#413b35b8',.027);
    }
    g.restore();
  }
  if(start<618&&start+L>=618){
    // Sand on the opposite side ends at the closed forest track.
    g.save();g.translate(618.58-start,0);
    g.beginPath();g.moveTo(0,-2.16);g.lineTo(.336,-11.27);g.lineTo(.647,-23.746);
    stroke('#9273588a',5.848);stroke('#bc9c78ba',4.294);
    for(const k of [-1,1]){
      g.beginPath();g.moveTo(-6.51,-3.524+k*.457);
      g.bezierCurveTo(-2.486,-3.816+k,-.438+k,-4.902,.074+k,-8.495);
      g.lineTo(.474+k,-21.252);
      stroke('#73554064',.911);stroke('#53453685',.342);stroke('#9b886c8a',.148);
    }
    g.restore();
  }
  g.restore();
}

function paintBorSiding(g,q,s,cx,cz){
  // Cull debris away from the tile. Still advance the random stream so
  // both sides of a tile boundary agree, even when crossing diagonally.
  const center=(cx-s.x)*s.dx+(cz-s.z)*s.dz;
  const visible=t=>Math.abs(center-t)<72;
  const half=s.width/2,L=s.d;
  g.save();g.translate(s.x,s.z);g.rotate(Math.atan2(s.dz,s.dx));
  let seed=410261;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const stroke=(color,width)=>{g.lineWidth=width;g.strokeStyle=color;g.stroke()};
  g.lineJoin='round';g.lineCap='butt';
  g.fillStyle='#8c8d9189';g.fillRect(2.21,-half,L-2.21,half*2);
  for(const d of [-1,1]){
    g.save();g.scale(1,d);
    g.beginPath();
    for(let i=0;i<=Math.ceil((L-4.81)/.408);i++){
      const x=4.81+.408*i;
      const v=half+.44+.121*Math.sin(.421*x)+.095*rand();
      if(visible(x))g.lineTo(x,v);
    }
    stroke('#74553f98',1.483);stroke('#937459aa',.961);stroke('#b290708c',.588);
    g.beginPath();
    for(let i=0;i<=Math.ceil((L-3.54)/.252);i++){
      const x=3.54+.252*i;
      const v=half+.081-.161*rand();
      if(visible(x))g.lineTo(x,v);
    }
    stroke('#695a4dc1',.241);stroke('#47443fa2',.062);
    for(let i=0;i<L*(q?14:3);i++){
      const x=4.826+(L-4.826)*rand(),v=half+(rand()-.243)*1.458;
      const width=.055+rand()*.147,height=.021+rand()*.057;
      if(!visible(x))continue;
      g.fillStyle=['#7b4e3696','#c8956079','#daa84888','#3935285c','#b6926372'][i%5];
      g.fillRect(x,v,width,height);
    }
    for(let i=0;i<L*.569;i++){
      const x=3+rand()*(L-3),v=.391+rand()*1.056;
      const l=.078+.436*rand(),r=.034+.142*rand(),a=.416*rand();
      if(!visible(x))continue;
      g.fillStyle=i%3?'#64594c48':'#534f5037';
      g.beginPath();g.ellipse(x,v,l,r,a,0,Math.PI*2);g.fill();
    }
    g.restore();
  }
  if(center<184){
    for(const d of [-1,1]){
      g.save();g.scale(1,d);
      g.beginPath();g.moveTo(11.98,2.371);g.lineTo(98.72,2.64);
      stroke('#97705059',1.63);stroke('#93684058',.764);
      if(d<0){
        g.beginPath();g.moveTo(89.36,2.014);
        g.bezierCurveTo(98.39,2.384,99.34,4.298,102.761,10.965);
        stroke('#7151388c',1.781);stroke('#6f523fc7',.746);stroke('#553c2a8c',.291);
      }else{
        g.beginPath();g.moveTo(85.166,2.194);
        g.bezierCurveTo(103.186,2.88,105.456,1.962,110.72,5.942);
        stroke('#b4987894',1.686);stroke('#c9b3928b',.891);
      }
      g.beginPath();
      for(let t=12;t<95;t+=.252)g.lineTo(t,.669+.047*Math.sin(.851*t)+.087*rand());
      stroke('#aaaeba58',.597);stroke('#b8b8ba41',.339);
      g.restore();
    }
    g.fillStyle='#9c9b9fad';g.beginPath();g.moveTo(99.22,-1.37);
    g.lineTo(99.015,1.387);g.lineTo(108.38,1.29);g.lineTo(108.953,-1.337);
    g.closePath();g.fill();
    for(let i=0;i<620;i++){
      const t=13+rand()*93,v=(rand()-.5)*3.177;
      g.fillStyle=i%4?'#40444f37':'#a5a9ac53';
      g.fillRect(t,v,.06+rand()*.31,.039+rand()*.073);
    }
  }
  paintPineDitches(g,q,center);
  if(s.atStart<1&&Math.abs(center)<84){
    // The outlet is nearly perpendicular to the main road. Run the
    // fillets across both gravel seams, leaving no furrow in the turn.
    g.beginPath();g.moveTo(.431,6.18);
    g.bezierCurveTo(1.544,2.673,2.305,1.521,6.791,1.521);
    g.lineTo(6.791,-1.521);
    g.bezierCurveTo(3.824,-1.52,3.151,-2.417,3.918,-5.736);
    g.lineTo(3.29,-5.87);g.lineTo(-.247,6.055);g.closePath();
    g.fillStyle='#818080';g.fill();
    g.beginPath();g.moveTo(.431,6.18);g.bezierCurveTo(1.544,2.673,2.305,1.521,6.791,1.521);
    g.moveTo(6.791,-1.521);g.bezierCurveTo(3.824,-1.52,3.151,-2.417,3.918,-5.736);
    stroke('#9e826b95',.741);stroke('#8a755fb2',.227);stroke('#5a4f4264',.099);
    for(const d of [-1,1]){
      g.beginPath();g.moveTo(-1.532+d*.776,8.365);
      g.bezierCurveTo(.767+d*.684,1.137,2.135,d*.815,9.531,d*.79);
      stroke('#54483938',.413);stroke('#423a3451',.074);
    }
    g.beginPath();g.ellipse(7.21,1.418,.608,.264,-.027,0,Math.PI*2);
    stroke('#68574397',.321);stroke('#51493fbf',.09);
    g.fillStyle='#81959f';g.fill();
    for(let i=0;i<468;i++){
      g.fillStyle=i%3?'#957f6355':'#3e352946';
      g.fillRect(rand()*7.81-.424,rand()*4.611-2.31,.048+rand()*.12,.028+rand()*.05);
    }
    // Blend the transverse tyre tracks after both longitudinal legs have
    // been painted. Otherwise a road node cuts this sandy area in half.
    g.save();g.rotate(-1.301);g.translate(-1.216,0);
    for(const d of [-1,1]){
      g.beginPath();
      g.moveTo(d*6.266,-3.872);
      g.bezierCurveTo(d*2.347,-4.145,d*2.374,-6.633,d*2.368,-9.084);
      stroke('#97755774',2.129);stroke('#b99974ab',1.117);stroke('#6f533e6e',.169);
      g.beginPath();
      g.moveTo(d*4.985,-2.889);
      g.bezierCurveTo(d*1.541,-3.276,d*1.106,-4.189,d*1.098,-8.295);
      stroke('#84664d68',.812);stroke('#724a386a',.229);stroke('#a6835e67',.114);
    }
    for(let i=0;i<421;i++){
      const v=rand()*6.97-3.485,w=-rand()*3.421-2.147;
      g.fillStyle=['#a88257ab','#ac945a82','#59402d66','#d3ac8091'][i%4];
      g.fillRect(v,w,.087+.223*rand(),.033+.11*rand());
    }
    g.restore();
  }
  g.restore();
}
