'use strict';

// The southern leg leaves the river turn (t=0) and reaches the side
// track at t=521.8. The second frame starts at the bend to the west.
// Both axes have their lateral coordinate positive on the driver's right.
function isPineSouth(s){
  return s.id===255254162&&s.atStart>619||s.id===255254169||
    s.id===867516432||s.id===866328553||s.id===600561269||
    s.id===255265943||s.id===492286207||s.id===-166;
}

const pineSouthGrids=Array.from({length:8},(_,i)=>{
  const z=3844+i*60,x=-4204-Math.round(i*8.46)*4;
  return {x:x-52,X:x+20,z,Z:z+60,pitch:1};
}).concat(Array.from({length:8},(_,i)=>{
  const z=4264-Math.round(i*2.85)*4;
  return {x:-4564-80*i,X:-4484-80*i,z,Z:z+44,pitch:1};
}));

// Integrate the change of bearing through each rounded corner. The
// derivatives outside of the curves equal the slopes of the OSM chords.
function pineSouthSide(t,raw){
  const bend=(x,w)=>x< -w?0:x>w?x:(x+w)*(x+w)/4/w;
  return raw+.07827*t-.06986*bend(t-128.54,33)-.03203*bend(t-225.74,23);
}
// Lateral profile through the low point at the pair of pools and the
// reverse curve above it. Same chord stations as in the road builder.
function pineCrestOffset(t){
  if(t<546)return -.71;
  if(t<586)return .41-1.12*(.5+.5*Math.cos((t-546)*Math.PI/40));
  if(t<641)return .41-2.813*(.5-.5*Math.cos((t-586)*Math.PI/55));
  if(t<663)return -2.403+.00711*(t-641)**2;
  const u=t-663;
  return 1.038+.305*u+.00495*u*u-.000067*u*u*u;
}
function pineSouthGrade(x,z,h){
  const a=x+4204.29,b=z-3840.06,t=-.5068991*a+.8620054*b;
  const X=x+4471.51,Z=z-4294.48,u=-.989524*X-.144316*Z,v=.144316*X-.989524*Z;
  const fade=t=>t<=0?0:t>=1?1:t*t*(3-2*t);
  if(t>18&&t<645){
    const c=pineSouthSide(t,-.8620054*a-.5068991*b),wide=Math.abs(c);
    // Keep the subtle crest. The forest canopy in the elevation model
    // would otherwise drop the last two hundred metres under the horizon.
    if(wide<126){
      const road=24.014+2.14*fade((t-21)/302)+.414*fade((t-247)/105)-
        2.337*fade((t-346)/203);
      const blend=fade((t-18)/66)*fade((645-t)/96)*fade((126-wide)/104);
      // The left track has a grass centre. The taller earthen bank on
      // the other side comes close to the edge of the road.
      const k=c<0?-c-1.026:c;
      const dip=fade((k-1.892)/.944)*fade((4.064-k)/.859);
      const lip=fade((k-3.23)/.975)*fade((5.347-k)/1.238);
      const ripple=.032*Math.sin(t*.62)+.037*Math.sin(t*.24);
      const bank=fade((t-28)/21)*fade((510-t)/28)*
        (lip*(.249+ripple)-dip*(.102+ripple*.4)+fade((k-4.24)/3.3)*.094);
      h+=(road+bank-h)*blend;
    }
  }
  if(u> -102&&u<787&&v> -96&&v<118){
    const road=24.231-.905*fade((u+26)/140)+.475*fade((u-97)/82)+6.71*fade((u-156)/209)+
      1.476*fade((u-365)/128)-2.036*fade((u-493)/103)+
      2.094*fade((u-595)/49)-1.274*fade((u-644)/62);
    const axis=u>546?v-pineCrestOffset(Math.min(716,u)):v;
    const blend=fade((u+102)/78)*fade((787-u)/86)*fade((axis+96)/76)*fade((118-axis)/90);
    const d=v+.398*fade((u-301)/63),cut=fade((u-11)/13)*fade((479-u)/57);
    const gutter=.14*cut*fade((d-1.938)/.863)*fade((4.161-d)/1.047);
    const berm=(.188+.04*Math.cos(.813*u))*cut*fade((d-3.116)/.86)*fade((5.211-d)/1.205);
    const mound=.298*fade((-u-7)/2.93)*fade((u+20)/4)*fade((-v-3)/2)*fade((9.17+v)/2.6);
    const d2=v-5.676-1.024*fade((u-465)/53);
    const furrow=fade((u-434)/28)*fade((591-u)/27)*(1-fade((u-534)/5)*fade((549-u)/4));
    const rut=-.113*furrow*fade((1.374-Math.abs(d2))/1.177);
    const ridge=.176*fade((u-471)/22)*fade((541-u)/11)*fade((1.016-Math.abs(v+4.762))/.863);
    const rise=fade((u-551)/44)*fade((722-u)/38);
    const line=axis-3.548-2.606*fade((u-650)/36);
    const trough=-.18*fade((1.044-Math.abs(line))/.916);
    const bank=.379*fade((line-.283)/1.468)*fade((671-u)/17)-.37*fade((axis-2.122)/2.05)*fade((u-654)/36);
    h+=(road-gutter+berm+mound+rut+ridge+rise*(bank+trough)-h)*blend;
  }
  return h;
}

function pineSouthOpening(x,z){
  const a=x+4204.29,b=z-3840.06,t=-.5068991*a+.8620054*b;
  const c=pineSouthSide(t,-.8620054*a-.5068991*b);
  if(t>42&&t<533&&c> -7.442&&c<(t<220?7.197:t<381?8.392:14.42))return true;
  const X=x+4471.51,Z=z-4294.48,u=-.989524*X-.144316*Z,v=.144316*X-.989524*Z;
  if(u>=706&&twoRiversOpening(u,v))return true;
  if(u>=591&&u<706&&Math.abs(v-pineCrestOffset(u))<8.76)return true;
  if(u>377&&u<591&&v> -6.79&&v<8.218)return true;
  if(u>539&&u<552&&v> -54&&v< -4.784)return true;
  if(u>528&&u<551&&v>5&&v<35&&Math.abs(u-546+.393*v)<5.461)return true;
  if(u> -23&&u<44&&v> -18&&v<41)return true;
  if(u< -4&&u> -146&&Math.abs(v-4.21-.119*u)<5.2)return true;
  if(u> -115&&u<366&&v> -9.72&&v<Math.min(114,Math.max(7,(366-u)*.835))&&c> -1.32)return true;
  return false;
}

function detailPineSouth({site,at,fixture,trunk,scrub}){
  const turn=site(-4471.51,4294.48,Math.atan2(301.35,43.95));
  // Local right is north. The large sign faces back to the last few
  // metres of the approach. The trunk lies across the old sandy mouth,
  // leaving the narrow, more northerly wheel marks open to the rider.
  const part=(name,t,v,a=0,style)=>turn.put('titWestGroveSouth'+name,v,-t,a,{meshSeat:true,...style});
  const pine=(t,v,height,lean=0)=>turn.put('tree',v,-t,t*.263,{height,pine:true,young:height<10,lean,wild:true,bor:true});
  const bush=(t,v,height,pale=false)=>turn.put('bush',v,-t,t*.638,{height,bor:true,pineLane:true,wild:true,pale});
  const deciduous=(t,v,height,birch=false)=>turn.put('tree',v,-t,t*.91,
    {height,bor:true,wild:true,pine:false,bank:!birch,birch,lean:.917*Math.sin(t*.643)});
  part('Warning',-3.23,-10.387,1.714,{step:1.319,fenceWidth:.087});
  part('Windfall',-13.831,-2.947,.066,{step:8.647,fenceWidth:.286,roots:true});
  part('Windfall',-17.942,-4.731,-.8,{step:5.784,fenceWidth:.198});
  part('Windfall',-23.466,7.925,2.77,{step:4.862,fenceWidth:.236});
  for(const [t,v,h] of [[-14.731,.177,.705],[-16.352,-.22,.794],[2.718,7.964,.759],[3.649,8.845,.862]])
    part('Peg',t,v,.667+t,{step:.12,fenceWidth:.133,h});
  part('Twist',1.759,2.967,1.646,{step:.493,fenceWidth:.519});
  part('Twist',-6.176,8.563,2.05,{step:.404,fenceWidth:.414,leader:true});
  deciduous(-4.672,10.424,16.217,true);
  part('Twist',-20.985,5.336,-1.546,{step:.459,fenceWidth:.414,fork:true});
  pine(-27.351,2.335,17.264);
  for(const [t,v,h] of [[-58.419,4.489,18.3],[-37.671,6.771,16.1],[-32.658,3.997,14.61],
    [-35.46,7.092,16.24],[-42.967,5.912,19.53],[-29.545,7.71,17.88]])pine(t,v,h);
  // A continuous strip of small pines, then a break where the fire cut
  // reaches the avenue. Keep the wide, two-track sand apron between them.
  for(let i=0;i<64;i++){
    const t=-7.946-i*.964,v=-9.452+t*.109+(i%3)*1.32+Math.sin(i*3.82)*1.42;
    pine(t,v,3.91+1.079*Math.sin(i*14.64)+.366*(i%3),.12);
    if(i<54&&i%3===0)bush(t,v+1.94,.754+.19*Math.sin(i));
    if(i<27)pine(-1.293-i*.53,-12.941-i*1.526,4.75+1.458*Math.cos(i*8.15));
    if(i>=11&&i<42)pine(6.412+i*.658,-8.577-i*.949,4.114+1.8*Math.sin(i*4.86));
  }
  bush(-2.688,-11.936,.924);
  for(const [t,v,h] of [[3.988,-4.839,2.907],[4.681,-5.984,4.965],[4.457,-3.489,2.125],[7.25,-5.175,3.937]])
    deciduous(t,v,h);
  // The muddy approach and the long puddle just beyond the bend.
  turn.poly('puddle',[-.283,10.181],[-.914,9.914],[-1.461,8.676],[-1.587,7.731],
    [-.938,7.138],[-.244,7.713],[.094,8.764],[.115,9.809]);
  turn.poly('puddle',[1.999,-5.677],[2.467,-6.287],[2.554,-7.563],[2.692,-8.667],
    [2.632,-10.815],[2.197,-12.213],[1.891,-11.451],[1.714,-9.628],[1.759,-7.264]);
  turn.zone('Поворот у просеки',[-24,22],[22,22],[22,-16],[-24,-16]);

  // Four yellow markers stand in the strip between the left ruts. One
  // is lost against the brush until the first birches have passed.
  for(const [t,v,h] of [[699.168,-4.325,.635],[916.132,-4.248,.638],
    [1013.772,-4.309,.611],[1112.762,-4.984,.674]])
    fixture(t,v,'SouthMarker',.077,.123,.131,{h});
  at(848.616,4.231,'titWestGroveSouthWindfall',.871,{step:4.876,meshSeat:true,birch:true});
  at(850.59,6.807,'titWestGroveSouthWindfall',1.235,{step:5.121,meshSeat:true,birch:true});
  at(968.222,2.614,'titWestGroveSouthSticks',.321,{meshSeat:true,small:true});
  at(1058.31,-5.822,'titWestGroveSouthSticks',1.196,{meshSeat:true});
  at(1061.629,-6.073,'titWestGroveSouthSticks',.407,{meshSeat:true});
  at(1074.018,6.476,'titWestGroveSouthWindfall',1.481,{step:4.415,meshSeat:true});
  at(1047.332,12.738,'titWestGroveSouthSticks',1.831,{meshSeat:true});
  at(648.728,7.043,'titWestGroveSouthPeg',.32,{meshSeat:true,h:2.748,stump:true});
  at(1052.94,15.92,'titWestGroveSouthPeg',.958,{meshSeat:true,h:.407,stump:true});
  const lake=site(-4204.29,3840.06,Math.atan2(56.48,-115.93));
  lake.poly('puddle',[-1.598,-121.583],[-1.866,-121.891],[-2.029,-123.251],[-1.93,-124.441],
    [-1.832,-126.771],[-1.846,-127.944],[-1.66,-128.54],[-1.517,-126.264],[-1.572,-123.243]);
  detailPineSouthWood(trunk,scrub,turn,pine,deciduous,bush,part);
  detailPineFirebreaks(site);
  detailPoplarBelt(turn,pine,bush,deciduous,part);
  detailPineLayby(turn,pine,bush,deciduous,part);
  detailPineCrest(turn,pine,bush,deciduous,part);
  detailTwoRivers(turn,pine,bush,deciduous,part);
}

function detailPineSouthWood(trunk,scrub,turn,pine,deciduous,bush,part){
  const birch=(t,v,h,lean)=>trunk(t,v,h,{pine:false,birch:true,young:false,lean});
  // The golden pair lean toward one another just beyond the short snag.
  for(const [t,v,h,lean] of [[655.375,4.876,13.245,-.891],[655.731,4.703,14.416,.92],
    [664.182,-7.137,12.76,.481],[674.85,5.34,14.53,-.437],[684.772,6.195,12.48,-1.216],
    [686.36,6.539,13.743,.927],[691.435,7.44,14.429,-1.325],[693.77,6.131,13.773,.24],
    [707.65,-5.976,12.28,.552],[725.86,6.231,14.362,1.279],[774.278,-7.711,13.712,1.564],
    [812.145,5.339,13.147,1.867],[824.769,6.143,11.347,-.867],[840.734,5.419,12.03,.185],
    [848.236,9.803,10.898,.957],[853.819,5.118,13.647,-.728],[864.15,7.528,13.107,.197],
    [870.663,6.322,12.837,1.36],[882.619,5.914,15.478,1.181],[890.135,6.72,13.225,-1.416],
    [943.175,-6.531,10.831,-1.195]])birch(t,v,h,lean);

  for(const [t,v,h] of [[681.218,-6.791,15.6],[695.897,8.07,18.21],[712.9,7.222,17.92],
    [729.388,-6.59,16.367],[743.112,6.657,17.19],[764.664,5.591,16.186],[767.515,5.989,16.118],
    [773.059,8.14,18.464],[782.901,-6.521,18.136],[799.947,-6.305,16.306],
    [833.742,-6.356,18.284],[887.455,7.225,16.659],[897.468,9.212,19.37],[902.217,6.324,18.718],
    [905.611,5.488,17.673],[911.41,6.527,19.31],[933.818,6.728,16.34],
    [958.036,5.35,17.877],[965.741,6.94,15.976],[975.305,6.147,16.76],
    [991.632,5.347,15.38],[1007.471,6.874,17.855],[1026.05,6.657,16.818],
    [1037.778,8.03,16.21],[1044.718,6.742,14.887],[1051.158,6.11,18.72],[1056.465,8.22,19.883],
    [1062.197,6.443,18.532],[1068.718,11.037,16.32],[1077.226,4.968,17.318],[1089.479,9.414,17.754],
    [1094.541,5.178,16.412],[1096.17,6.633,14.51],[1104.955,6.998,15.817],[1107.519,12.644,17.179],
    [1112.348,10.594,16.779],[1116.247,7.14,15.35],[1123.433,5.612,15.118],
    [1103.94,-8.705,15.179],[1117.119,-5.944,16.176],[1123.49,-7.963,17.793]])
    trunk(t,v,h,{lean:1.074*Math.cos(t*2.844)});
  for(const [t,v,h] of [[671.09,4.963,4.703],[731.168,-7.138,6.66],[747.588,4.393,10.24],
    [813.8,-7.456,6.928],[850.146,-5.891,4.177],[925.822,5.821,4.38],
    [964.167,5.634,6.55],[983.472,-6.054,8.676],[1013.126,6.688,7.774],
    [1023.538,4.954,8.023],[1089.32,-7.162,5.933]])
    trunk(t,v,h,{pine:false,bank:true,young:false,width:h*.164});
  // Singles close to the verge, then overlapping rows set farther back.
  // Leave the brown meadow open on the right past the last young oaks.
  for(const [a,b,v,gap] of [[663,810,-8.069,3.669],[798,1097,-8.74,4.473],[719,853,8.875,4.247],
    [889,1023,10.832,4.83],[970,1040,15.336,6.418],[882,1121,-14.552,5.31]]){
    for(let i=0,t=a;t<b;i++,t+=gap+.625*Math.sin(t)){
      const y=v+1.452*Math.sin(i*1.74+t);
      trunk(t,y,16.174+3.624*Math.cos(t*2.63),{lean:1.086*Math.cos(i*3.426+v)});
    }
  }
  for(const [l,r,v,h] of [[644,700,-6.539,3.188],[653,674,6.23,1.532],
    [682,703,8.335,1.141],[715,751,-7.426,2.553],[748,782,6.886,2.879],
    [759,840,-7.219,1.468],[790,852,7.271,2.631],[878,926,-7.833,2.714],
    [914,941,6.854,2.396],[978,1050,-7.373,2.229],[1069,1096,-7.836,2.568]]){
    for(let i=0,t=l;t<r;i++,t+=1.633+.557*Math.cos(t)){
      const y=v+.774*Math.cos(t*.526+i*1.581);
      scrub(t,y,h*(.78+.276*Math.cos(t*1.41)),i%9===0||l===653);
    }
  }
  for(let i=0;i<35;i++){
    const t=-34.48+4.663*i;
    const v=16.634+(i*57)%58+Math.sin(i*1.68);
    if(i%5===1)deciduous(t,v,3.565+i%6*.443,true);
    else if(i%4===0)bush(t,v,.773+(i%7)*.127,(i%3)===0);
    else pine(t,v,1.294+(i%7)*.286);
  }
  for(const [x,y,a] of [[-12.212,-2.613,.184],[-15.163,-2.261,.893],[-19.732,-3.891,2.088],
    [-20.611,-1.69,1.479],[-22.016,-3.351,-.089],[-29.429,2.135,1.648],[-33.27,5.503,-.764]])
    part('Sticks',x,y,a,{small:x> -15});
}

function detailPineFirebreaks(site){
  for(const id of [255254169,600561269,867516432,866328553]){
    const path=townSurvey.roads.find(o=>o[0]===id)[5];
    let start=0;
    for(let i=2;i<path.length;i+=2){
      const [x,z,X,Z]=path.slice(i-2,i+2),dx=X-x,dz=Z-z,d=Math.hypot(dx,dz);
      const frame=site(x,z,Math.atan2(-dx,-dz)),west=id===255254169;
      const name=west?'Тополиная аллея':id===600561269?'Песчаная просека':'Лесная колея';
      if(!west||start>795)frame.zone(name,[-8,0],[8,0],[8,-d],[-8,-d]);
      if(!west){
        for(let side of [-1,1]){
          for(let t=7.1;t<d-6;t+=3.663+.894*Math.cos(t+start)){
            const u=t+start,j=Math.floor(u*.771+side),v=side*(4.673+1.064*Math.sin(j*2.86));
            if(id===600561269&&u<42)continue;
            const onEdge=id===866328553&&start>180;
            const grown=id===867516432&&side<0;
            if(grown&&j%3!==0||onEdge&&j%4===0)
              frame.put('tree',v,-t,u,{height:13.9+3.1*Math.cos(j*1.426),bor:true,pine:true,wild:true});
            else if(!onEdge&&j%3!==1)
              frame.put('tree',v,-t,u,{height:3.446+1.382*Math.cos(j*3.165),wild:true,young:true,bor:true,pine:true});
            else frame.put('bush',v,-t,u,{height:1.453+.412*Math.cos(u*2.65),pineLane:true,bor:true,wild:true,pale:j%6===0});
          }
        }
      }
      start+=d;
    }
  }
}

function detailPoplarBelt(turn,pine,bush,deciduous,part){
  const n=(t,k)=>{const a=Math.sin(t*13.837+k*7147.133)*31431.514;return a-Math.floor(a)};
  // The left side of the firebreak is bordered by young pines. The
  // second strip is set behind the tall poplars, across a bare furrow.
  for(let i=0;i<50;i++){
    const t=5.261+i*1.226,v=-2.182*t-13.692-n(i,7)*7.071;
    if(i%6===1)deciduous(t,v,4.52+n(i,8)*2.19,true);
    else pine(t,v,3.332+n(i,3)*2.563);
    if(i<11||i>29)pine(1.676+t,v-7.768,n(i,1)*2.76+4.592);
  }
  for(let i=0,t=25.7;t<343;t+=1.638+n(i++,2)*.883){
    const y=-18.811-n(i,7)*7.667;
    if(t>22)pine(t,y,3.696+n(i,8)*2.064);
    if(i%2===0)pine(t+.761,y-5.643,3.77+n(i,9)*3.311);
    if(i%3===0)bush(t+.55,y+.433,1.727+n(i,4)*2.287);
  }
  // Patchy autumn growth under the forest wall. The far trees are part
  // of the natural forest, the shorter bands are in front of it.
  for(let i=0,t=-6;t<311;t+=2.674+n(i++,2)*2.861){
    const edge=t>180?4.324:6.654;
    const depth=Math.min(103,(364-t)*.834);
    for(let j=0;j<12;j++){
      const x=t+2.874*(n(i,j)-.5),v=edge+(j+n(i,j+14))*(depth-edge)/12;
      if(x>173&&v<24+Math.cos(x*.083)*12&&j%3!==2)continue;
      const h=1.062+2.342*n(i+j*3,87)+.008*v;
      if((j+2*i)%5===0)bush(x,v,h,n(i+7,j+18)<.522);
      else if(v>17&&(j+i)%3!==0)
        deciduous(x,v,h*1.478,(i+j)%3===1);
      else pine(x,v,.928*h);
    }
    if(t> -1&&t<300)pine(t,depth+1.235+n(i,3)*6.89,17.42+n(i,8)*3.91,.54);
  }
  // Old poplar shelter belt, visible across the meadow long before
  // reaching the bend. The foreground trees also have a solid trunk.
  for(let j=0,t=6.136;t<321;t+=3.126+.492*Math.cos(j*2.684),j++){
    if(t>123&&t<134||t>282.12&&t<289.33)continue;
    const v=-3.593+.353*Math.sin(t*.85)-.192*Math.cos(t*.32);
    const h=t>303?9.8:t>112&&t<123?6.26:16.622;
    part('Poplar',t,v,.546*j,{h:h+2.916*Math.sin(j*1.855),step:.319,fenceWidth:.316});
    if(j%3===0)bush(t+.376,v-.578,1.915+.577*Math.sin(j*1.686));
    if(j%4===1)deciduous(t+.513,v-.593,n(j,12)*4.241+3.46);
  }
  for(let t=321;t<389;t+=2.341+n(t,3)*.769){
    deciduous(t,-3.391-n(t,2)*.766,6.949+n(t,8)*5.865,t>360&&n(t,3)>.632);
    if(n(t,4)>.267)bush(t+.525,-3.414,1.55+n(t,6)*1.21,t>334&&t<342);
  }
  // The first large pine has a snapped branch bending back on itself,
  // with a second bole skirting a long windfall in the grass below.
  part('Hook',214.448,4.551,.048,{step:.427,fenceWidth:.466});
  part('Windfall',214.155,5.477,1.513,{step:10.947,fenceWidth:.225});
  part('Peg',211.533,6.412,.041,{step:.182,fenceWidth:.196,h:.955,stump:true});
  for(const [t,v] of [[221.312,4.19],[223.813,4.63],[224.199,5.087],[230.417,4.794],[236.377,4.049],
    [239.778,5.666],[247.393,4.078],[248.159,4.583],[251.797,4.839],[255.546,4.757],[262.371,4.12],
    [268.126,4.312],[271.336,4.641],[273.91,4.659],[275.413,4.437],[286.172,4.619],[289.253,4.894],
    [295.442,4.114],[299.766,3.711],[305.98,3.756],[310.79,4.058],[315.654,4.233],[319.78,4.041],
    [329.389,4.393],[334.437,4.249],[343.8,4.071],[348.941,4.996],[355.072,4.234],
    [363.245,4.569],[368.992,4.333],[371.925,3.897],[378.66,4.131],[384.111,3.928]])
    pine(t,v,15.333+3.85*n(t,6),n(t,5)*2.271-1.071);
  part('Sticks',141.916,-2.564,-.336,{small:true});
  part('Sticks',302.43,-2.295,.651,{small:true});
  part('Windfall',269.786,9.264,.456,{step:5.029});
  part('Sticks',329.377,3.152,.001);
  part('Windfall',329.859,3.517,2.555,{step:3.794});
  part('Windfall',338.783,-3.345,1.291,{step:4.596});
  part('Peg',359.661,7.823,.103,{h:.623,stump:true});
  for(const [t,y] of [[337.341,5.381],[364.466,4.119]]){
    part('Bow',t,y,.047,{step:.412,fenceWidth:.407,pale:t<355});
  }
}

// The crossing in the pines is a pair of opposing forest entrances.
// Their visible ends are modelled on the surface, without extending
// the navigable road network beyond the surveyed centre lines.
function detailPineLayby(turn,pine,bush,deciduous,part){
  // The left wagon faces back to the open field. Its left wheels are
  // on the leaf-covered gravel. The other car straddles the asphalt.
  const rails={l:4.29,w:1.689,h:1.487,longRoof:true,forestPair:true};
  turn.car(-3.616,-540.449,.044,'#bfc4ce','wagon',rails);
  turn.car(1.465,-545.765,Math.PI+.021,'#b7bfc1','wagon',rails);
  turn.zone('Просека у сосен',[-15,-519],[13,-519],[13,-563],[-15,-563]);
  part('Peg',542.269,2.994,.023,{step:.133,fenceWidth:.135,h:.924});
  for(const [t,v] of [[387.62,3.319],[395.015,3.875],[405.489,3.903],[410.171,4.496],
    [414.396,4.684],[416.164,4.121],[422.742,3.417],[431.612,4.58],[436.518,4.065],
    [439.127,3.571],[445.373,4.112],[453.618,3.747],[461.739,3.447],[471.476,3.761],
    [479.131,4.146],[485.455,3.875],[494.42,3.628],[503.89,3.875],[507.064,4.521],
    [514.356,3.614],[523.563,3.752],[527.778,3.898],[535.067,3.592],[539.799,3.559],
    [541.173,3.471],[547.785,3.31],[552.066,4.437],[559.184,3.723],[574.354,3.795],
    [578.811,3.568],[582.5,3.124],[589.386,3.603],[598.147,4.813]])
    pine(t,v,17.237+1.577*Math.sin(t*.941),1.25*Math.cos(.594*t));
  part('Bow',521.716,3.652,.27,{step:.423,fenceWidth:.41});
  part('Bow',386.375,3.069,-.332,{step:.416,fenceWidth:.421});
  part('Sticks',385.531,6.771,.382);
  part('Windfall',413.71,7.764,.981,{step:5.871});
  part('Windfall',411.601,8.247,.404,{step:3.162});
  part('Windfall',461.29,5.668,1.396,{step:6.156});
  // Dense young trees in front of the plantation end at the sandy fan.
  for(let i=0,t=389.355;t<541.64;t+=1.814+.611*Math.cos(i++*1.418)){
    const v=-4.23-.541*Math.sin(i*.89)-(t>532?1.982:t>483?.93:0);
    deciduous(t,v,8.815+2.812*Math.sin(t*.182),i%4===0||i%7===1);
    if(i%4===3)pine(t+.671,v-1.833,6.336+1.335*Math.cos(i));
    if(i%3===0)bush(t+.257,v-.214,1.843+.456*Math.sin(i),t>420&&t<479);
    if(i%3!==0)pine(t+.778,v-7.661,4.177+1.247*Math.cos(i*1.446));
  }
  for(let i=0,t=388.39;t<588;t+=3.981+.781*Math.cos(i++*4.11)){
    if(t>533&&t<549)continue;
    pine(t,7.821+1.096*Math.cos(i*.897),16.961+1.814*Math.sin(i*2.35));
    if(t<503&&i%3===0)pine(t+.614,5.531,2.923+.84*Math.cos(t));
    if(t<448&&i%3===1)bush(t,4.111,1.2+.65*Math.sin(i));
  }
  part('Sticks',542.795,-5.398,.036,{small:true});
  for(const [v,t,width] of [[-8.551,545.859,3.188],[-13.124,546.479,4.828],[-18.79,546.433,5.42]])
    part('Windfall',t,v,.057,{step:width,birch:v< -10,fenceWidth:.131});
  for(let i=0;i<15;i++){
    const v=-6.082-3.348*i;
    pine(550.316+.532*Math.cos(i*.925),v,15.932+2.273*Math.cos(i*1.96),.167+.484*Math.sin(i*1.47));
    if(i<11)deciduous(541.317-.825*Math.cos(i),v,8.916+.758*Math.sin(i),i%4===1);
    if(i<8)pine(552.331,v-1.183,16.541+1.523*Math.sin(i),.383);
    if(i>1)pine(533.656+.658*Math.cos(i*1.615),v,4.433+.916*Math.sin(i));
  }
  for(let i=0,t=552.86;t<591;t+=3.572+.654*Math.cos(i++*1.691)){
    pine(t,-5.7+.61*Math.cos(i),14.761+3.263*Math.sin(1.727*i));
    if(i%3===2)bush(t-.514,-4.931,1.364+.267*Math.cos(i));
  }
  // The pale notice on a tree behind the sandy entrance.
  part('Tag',552.331,-10.613,1.202);
}

function detailPineCrest(turn,pine,bush,deciduous,part){
  // The left pool is narrow and close to a broadleaf tree. The one
  // on the right is further up the road in a worn patch of asphalt.
  turn.poly('puddle',[-1.137,-588.39],[-1.205,-588.743],[-1.407,-589.432],[-1.446,-591.831],
    [-1.34,-593.73],[-1.185,-594.618],[-1.049,-593.743],[-1.131,-592.341],[-.985,-590.831],[-1.003,-589.568]);
  turn.poly('puddle',[1.683,-599.52],[1.376,-600.367],[1.118,-603.531],[1.082,-606.34],
    [1.328,-607.516],[1.61,-606.77],[1.844,-604.432],[1.923,-602.817],[1.812,-601.163]);
  // Pines planted in rows on the left. The other bank has more shade
  // and a little gully until the last double pine at the bottom.
  for(let i=0,t=591.232;t<705.6;t+=3.471+.82*Math.sin(i++*1.485)){
    const c=pineCrestOffset(t);
    const v=c-4.841+.657*Math.cos(i*1.796);
    pine(t,v,15.936+2.174*Math.cos(i*4.137),.47*Math.sin(i));
    if(i%3!==0)pine(t+.942,v-4.683,16.125+2.276*Math.cos(i*2.122));
    if(i%4===0)pine(t+2.037,v-9.717,17.139+1.938*Math.cos(i*.568));
    if(t>600&&t<665||t>679){
      const y=c+(t>641?4.128:5.264)+.619*Math.sin(i*1.57);
      if(t<646||t>661)pine(t+.743,y,16.251+1.378*Math.cos(i*2.44),-.82*Math.sin(i));
      pine(t+1.281,y+4.482,15.661+2.719*Math.cos(i*1.84));
    }
  }
  part('Twist',657.123,3.535,.29,{step:.479,fenceWidth:.436,leader:true});
  for(const [t,v] of [[637.603,3.542],[641.554,2.597],[648.682,2.211],[654.392,2.611],
    [660.796,3.688],[670.697,8.059],[692.054,17.039],[696.512,17.322],[697.641,17.928],[704.842,20.233]])
    pine(t,v,16.562+2.347*Math.cos(1.785*t),.94*Math.sin(t*.468));
  part('Windfall',569.047,-6.785,-1.472,{step:6.754});
  part('Windfall',616.05,-6.347,-1.517,{step:9.879,birch:true});
  part('Windfall',664.441,6.677,-1.081,{step:5.371});
  part('Sticks',584.264,3.126,.074,{small:true});
  part('Sticks',665.912,5.935,.752);
  part('Twist',570.473,4.158,2.733,{step:.43,fenceWidth:.471});
  part('Bow',591.217,4.568,.609,{step:.436,fenceWidth:.453});
  deciduous(592.132,-3.546,8.118);
  deciduous(613.125,-4.749,6.487);
  for(const [t,v] of [[568.423,4.969],[600.147,4.417],[604.32,5.481],[611.719,5.05],
    [621.221,5.033],[624.642,4.842],[646.196,2.486],[656.182,4.569],
    [669.31,-.627],[681.044,3.592],[692.19,7.155],[701.535,11.551]])
    deciduous(t,v,5.964+2.826*Math.cos(t*2.85));
  for(const [t,v] of [[574.213,5.069],[581.33,-4.489],[588.317,-3.631],[604.782,3.484],
    [611.398,4.626],[619.192,3.481],[628.124,3.069],[636.334,2.591],[654.006,4.731],
    [666.557,-1.919],[674.131,.536],[680.725,2.273],[687.216,5.917],[692.183,8.83],
    [694.356,18.653],[699.114,20.515],[704.62,21.379]])
    bush(t,v,1.464+.533*Math.cos(t*.845));
}

function paintPineApex(g,q){
  g.save();
  g.translate(-4471.51,4294.48);g.rotate(Math.atan2(-43.95,-301.35));
  const stroke=(c,w)=>{g.strokeStyle=c;g.lineWidth=w;g.stroke()};
  const path=(x,y,...arc)=>{
    g.beginPath();g.moveTo(x,y);
    for(let i=0;i<arc.length;i+=6)g.bezierCurveTo(...arc.slice(i,i+6));
  };
  const rnd=(i,k)=>{const v=16258.351*Math.sin(i*134.871+k*843.236);return v-Math.floor(v)};
  const mark=(x,y,a,b,r,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,r,0,Math.PI*2);g.fill()};
  // The muddy fan between the two firebreaks is broadest where the
  // asphalt bends. The two sets of vehicle tracks join on the far side.
  path(-25.5,.71,-17.421,1.76,-12.592,2.13,-9.173,1.664,-3.762,.723,2.093,-6.14,9.757,-5.431);
  stroke('#8c684e66',6.874);stroke('#ad987c93',6.123);stroke('#cbb79c99',4.517);
  path(-18.719,1.331,-13.636,.238,-10.65,-.221,-7.39,-1.7,-4.51,-3.377,-.556,-3.688,1.936,-4.062);
  stroke('#95785186',5.876);stroke('#bba78992',4.477);stroke('#d7c9b175',3.331);
  path(-9.67,2.977,-6.94,-2.945,-1.225,-5.477,2.643,-11.416,
    9.328,-20.214,11.629,-26.277,18.436,-39.878);
  stroke('#8369568d',10.772);stroke('#b3997d',9.871);stroke('#c4b598',7.793);
  path(-4.106,-.296,1.352,-6.172,6.593,-7.345,10.092,-13.718,
    15.433,-22.425,15.151,-26.171,18.584,-39.222);
  stroke('#95735976',4.135);stroke('#b8a184',3.627);stroke('#c4b897ca',2.953);

  // The old furrow cuts diagonally away from the straight verge. Vary
  // lateral drift, width and broken tread prints on each pass through it.
  function wheel(shift,seed,light,short=false){
    const from=short?-2:31.61,to=-41.901;
    const pos=y=>{
      const k=(y+42)/74;
      const bend=-6.612-.484*y-1.972*Math.tanh((y+2)*.154)+.142*Math.min(22,Math.max(0,-y-5));
      const bias=shift*(.2+.812*Math.sin(Math.PI*(k+.089)));
      const v=.163*Math.sin(.631*y+seed)+.471*Math.cos(.235*y+seed)+.068*(rnd(y,seed)-.5);
      return bend+bias+v;
    };
    g.beginPath();g.moveTo(pos(from),from);
    for(let y=from-.253;y>=to;y-=.253)g.lineTo(pos(y),y);
    g.save();
    const ink=(mid,wet)=>{
      mid='#'+mid;
      const fade=g.createLinearGradient(0,from,0,to);
      fade.addColorStop(0,mid+'00');fade.addColorStop(.19,mid+wet);
      fade.addColorStop(.65,mid+wet);fade.addColorStop(1,mid+'00');
      return fade;
    };
    stroke(ink(light?'a88a6a':'83654d','84'),1.131);
    stroke(ink(light?'876e57':'755746','8e'),.694);
    stroke(ink('47382e',light?'44':'8c'),.382);
    stroke(ink('b3a78c',light?'79':'51'),.171);
    g.restore();
    if(q)for(let y=from-3;y>to+4;y-=.149){
      const x=pos(y);
      if(rnd(y,5)<.398)mark(x+.091*(rnd(y,3)-.45),y,.161,.038,.529,'#3f2a1c38');
      mark(x+.524*(rnd(y,8)-.5),y,.092+rnd(y,4)*.243,.031+rnd(y,1)*.075,-.963,
        rnd(y,6)<.5?(light?'#7d695265':'#4839336c'):'#e6d7bf52');
      if(!light&&y<3.119&&y> -21.871){
        const d=shift>0?.459:-.573;
        mark(x+d+.218*(rnd(y,7)-.48),y,.065+.149*rnd(y,9),.073+.102*rnd(y,17),
          rnd(y,7)*3,rnd(y,8)<.5?'#52443780':'#8971557a');
      }
    }
  }
  for(const [v,i,light,short] of [[4.31,5.047,true,true],[2.64,4.963,true,true],
    [-1.157,7.131,true],[-.883,1.208,false],[.789,1.307,false],[1.347,8.059,true]])wheel(v,i,light,short);
  // The spur has paler sand where branches were piled and the long
  // log was dragged across the bare strip. Dark crumbs mark the berm.
  for(const d of [-1,1]){
    path(-27.284,.346+d*.691,-17.094,1.58+d*.913,-14.921,3.546+d*.656,-11.015,2.033+d*.659);
    stroke('#7860498d',.538);stroke('#c9b49696',.207);
    path(-17.301,2.322+d*.655,-13.073,3.43+d*.809,-10.334,6.411+d*.788,-11.667,11.096+d*.596);
    stroke('#6b4c3788',.434);stroke('#9e7960d3',.196);
  }
  path(-19.324,-2.333,-13.738,-1.924,-11.184,-2.195,-6.34,-3.591);
  stroke('#8466496b',2.617);stroke('#59433364',1.792);
  if(q)for(let j=0;j<1302;j++){
    const t=-19.926+rnd(j,2)*13.682,h=-1.613+rnd(j,4)*2.534+.471*Math.cos(t);
    const c=j%3===0?'#52362894':j%3===1?'#57564776':'#bb99589b';
    if(t> -10.631&&h> -.194)continue;
    mark(t,-2+h,.038+.135*rnd(j,6),.022+.077*rnd(j,7),j,c);
  }
  // Old turn in the left verge, and the faint single shortcut between
  // the inside pines. The latter follows the north edge of the puddle.
  path(-31.71,46.111,-26.988,35.07,-23.676,27.292,-25.221,18.522,-26.831,11.714,-25.85,9.329,-26.48,6.638);
  stroke('#82634991',2.161);stroke('#956f4e',.738);stroke('#634535cf',.467);
  path(-15.245,32.617,-9.182,18.128,-5.797,6.534,-2.35,5.044,3.126,2.667,6.654,4.111,24.717,3.402);
  stroke('#917b59a9',2.044);stroke('#ac8766bd',1.563);stroke('#755844bf',.621);stroke('#5537236a',.279);
  // Only the inside of this curve stays clean. Blend both ends over
  // the straight road. A rounded stroke cap here used to cut it in two.
  const blend=(col,alpha)=>{
    const l=g.createLinearGradient(-18.19,23.762,19.594,-.184);
    l.addColorStop(0,col+'00');l.addColorStop(.195,col+alpha);
    l.addColorStop(.649,col+alpha);l.addColorStop(.974,col+'00');
    return l;
  };
  path(-16.169,26.261,-11.621,18.167,-7.936,7.144,-5.576,3.4,
    -3.749,.753,-1.994,.084,.222,.036,4.035,-.106,9.249,-.035,19.32,0);
  stroke(blend('#a9977d','ea'),4.163);
  stroke(blend('#8d8983','ff'),3.219);
  stroke(blend('#a4a099','59'),2.477);
  for(const d of [-1,1]){
    path(-14.027+1.52*d,22.856,-12.584+1.62*d,17.688,-9.292+1.618*d,9.427,-5.596+d*1.32,3.369+d*.943,
      -2.511+d*.568,-.575+d*1.595,.446,d*1.625,15.846,d*1.609);
    stroke(blend('#625243','71'),.247);stroke(blend('#ede2c7','49'),.116);
  }
  path(-13.493,16.331,-10.774,10.117,-9.632,5.772,-7.071,2.437,-4.866,-.574,-2.241,-1.628,1.625,-1.48);
  stroke(blend('#ad9b7d','ba'),1.433);stroke(blend('#c2b195','80'),.899);
  // Pooled water through the sand at the start of the firebreak.
  for(const [x,y,a,b] of [[-3.758,-3.386,.564,.34],[1.84,-11.38,.788,.391],
    [5.265,-18.976,.921,.339],[11.98,-12.87,.643,.427],[2.925,-12.933,.226,.183],
    [4.771,-15.521,2.01,.651],[5.776,-17.638,1.532,.903],
    [8.294,-21.746,2.715,.898],[9.376,-23.711,1.977,1.098],[13.384,-31.718,3.567,.63]]){
    mark(x,y,a,b,-1.051,'#5d4a3999');
    mark(x+.028,y+.028,a*.869,b*.921,-1.051,'#8f918c');
    if(q){
      mark(x-.032,y,a*.246,b*.267,-1.051,'#b7b9af91');
      for(let j=0;j<17;j++){
        const s=(rnd(j,2)-.5)*1.376*a,k=(rnd(j,7)-.5)*b;
        mark(x+.489*s+.872*k,y-.872*s+.489*k,.135,.031,.41,'#71665672');
      }
    }
  }
  g.restore();
}

// Paint in road metres, with a shared mitre normal at each joint. A
// cross-section is sampled on the same lattice in all neighbouring tiles.
function paintPineSouth(g,q,roads,patch,cx,cz,reach){
  const south=roads.filter(isPineSouth);
  if(!south.length){
    if(cx< -5120+reach)paintTwoRiversGround(g,q,cx,cz,reach);
    return;
  }
  g.save();
  const ids=new Set(south.map(s=>s.id)),asphalt=s=>s.id===255254162||s.id===255254169;
  const stroke=(color,w)=>{g.strokeStyle=color;g.lineWidth=w;g.stroke()};
  const ease=t=>t<=0?0:t>=1?1:t*t*(3-2*t);
  // Keep the ploughed margins clear of the junction with the older,
  // wider asphalt. Its curved flares are painted after the forest roads.
  for(const s of south){
    if(s.id===255254162&&s.atStart<620)g.lineCap='butt';
    patch(s,asphalt(s)?1.46:1.04,'#79614493');
    g.lineCap='round';
  }
  for(const s of south)if(!asphalt(s))patch(s,.532,'#a99575');
  paintPineLayby(g,q,cx,cz,reach);
  if(cx< -5120+reach)paintTwoRiversGround(g,q,cx,cz,reach);
  const paint=(id)=>{
    const chain=south.filter(s=>s.id===id).sort((a,b)=>a.atStart-b.atStart);
    const first=chain[0],last=chain[chain.length-1];
    const start=Math.max(first.atStart,Math.floor(first.atStart+(cx-first.x)*first.dx+(cz-first.z)*first.dz-2*reach));
    const end=Math.min(last.atStart+last.d,Math.ceil(last.atStart+(cx-last.x)*last.dx+(cz-last.z)*last.dz+2*reach));
    const noise=(x,i=0)=>{const a=Math.sin(x*63.1341+i*4571.2361)*74210.163;return a-Math.floor(a)};
    const jitter=(t,n=0)=>Math.sin(t*.547+n)*.693+Math.cos(t*2.414-n)*.154+.329*(noise(t,n)-.5);
    function xy(t,y){
      let i=0;
      while(i+1<chain.length&&chain[i+1].atStart<t)i++;
      const s=chain[i],u=t-s.atStart;
      let a=s.dx,b=s.dz;
      const adj=u<Math.min(3,s.d/2)?chain[i-1]:u>s.d-Math.min(3,s.d/2)?chain[i+1]:null;
      if(adj){
        const d=(1-Math.min(u,s.d-u)/Math.min(3,s.d/2))/(1+s.dx*adj.dx+s.dz*adj.dz);
        const k=d*(adj.dx*s.dz-adj.dz*s.dx);
        a+=s.dz*k;b-=s.dx*k;
      }
      return [s.x+u*s.dx-y*b,s.z+u*s.dz+y*a];
    }
    function run(left,right,offset,step=.367){
      const a=Math.max(left,start),b=Math.min(right,end);
      g.beginPath();
      if(a>=b)return;
      const put=(u,f)=>g[f](...xy(u,typeof offset==='function'?offset(u):offset));
      put(a,'moveTo');
      for(let j=Math.floor(a/step)+1;j*step<b;j++)put(j*step,'lineTo');
      put(b,'lineTo');
    }
    function spot(t,v,r,h,color,a=0){
      if(t<start-r||t>end+r)return;
      const [x,z]=xy(t,v);
      if(Math.abs(x-cx)>reach+r+2||Math.abs(z-cz)>reach+r+2)return;
      const [X,Z]=xy(t+.02,v);
      g.fillStyle=color;
      g.beginPath();g.ellipse(x,z,r,h,Math.atan2(Z-z,X-x)+a,0,Math.PI*2);g.fill();
    }
    // Clods and compressed ribs on the sandy tracks beyond the pavement.
    if(id===-166){
      paintTwoRiversLane({g,q,run,spot,stroke,noise,jitter,start,end,ease});
      return;
    }
    if(!asphalt(first)){
      const diagonal=id===600561269,across=id===867516432;
      const dirt=diagonal?'#b29d7e':across?'#a8977b':'#9a8668';
      const verge=diagonal?'#ac866587':'#75543689';
      run(start,end,0);stroke(dirt,first.width);
      run(start,end,t=>.122*jitter(t,2));stroke('#887754b8',1.113);stroke('#8678417c',.593);
      for(const d of [-1,1]){
        run(start,end,t=>d*(1.68+.267*jitter(t,4*d)));
        stroke(verge,.651);stroke('#c3a87a86',.352);
        run(start,end,t=>d*(.796+.152*Math.cos(t*.136))+.159*jitter(t,7),.218);
        stroke('#c0a8859e',1.051);stroke('#8c785fbc',.69);stroke('#654d3989',.449);stroke('#aa9576a9',.184);
        if(q){
          g.setLineDash([.127,.157]);g.lineCap='butt';
          stroke('#4e38253b',.356);
          g.setLineDash([]);g.lineCap='round';
        }
      }
      for(let t=Math.ceil(start*3);t<end*3;t++){
        const d=t%2?-1:1;
        spot(t/3,d*(1.37+.576*noise(t,18)),.087+.176*noise(t,22),.05+.122*noise(t,1),
          t%3===0?'#523d2fa0':t%3===1?'#e4cbaa80':'#897046bc',jitter(t));
      }
      return;
    }
    const west=id===255254169;
    const high=west?end:Math.min(1122.71,end);
    for(const d of [-1,1]){
      const left=d<0;
      // The avenue runs in reverse order. Its north verge has one
      // drainage cut, the south one is covered in poplar leaves.
      const edge=west?(left?3.045:2.731):left?4.128:3.027;
      const low=west?start:Math.max(start,left?621.07:625.78);
      const detour=t=>west?0:ease((t-1054)/36)*ease((1131-t)/22);
      const shift=t=>left&&!west?detour(t)*.934:0;
      const side=t=>d*(edge+.117*Math.cos(t*.055)+.16*jitter(t,8)+shift(t));
      // The left lane has grass between two deep tracks. The ochre one
      // on the right follows the asphalt until the trees thin out.
      if(west){
        if(start<403)paintTwoRiversVerge({g,q,run,spot,stroke,noise,jitter,start,end,ease,d,side});
        paintPoplarVerge({g,q,run,spot,stroke,side,jitter,noise,start,end,d});
        continue;
      }
      run(low,high,side);
      stroke(left?'#5c6446':'#77644c',3.214);
      stroke(left?'#7a824a':'#a18360',2.296);
      {
        const base=left?'#9a8b67':'#967558';
        run(low,high,t=>side(t)+d*.982+.083*jitter(t,3),.261);
        stroke('#533f2cb1',.674);stroke('#452f27bb',.247);
        for(const lane of [-1,1]){
          const offset=t=>side(t)+d*lane*(.713+.073*Math.cos(t*.138))+.057*jitter(t,12+lane);
          run(low,high,offset,.222);
          stroke('#82674993',.94);stroke(base,.732);stroke('#674f3d9b',.413);stroke('#b39c7c87',.173);
          if(q)for(let j=Math.ceil(low*4);j<high*4;j++){
            const t=j/4+noise(j,d)*.11,w=offset(t)+.274*jitter(t,3+d+lane);
            spot(t,w,.086+.212*noise(j,11),.056+.086*noise(j,3),
              j%3===0?'#472f286e':j%3===1?'#e7cda574':'#83704881',jitter(t)*.69);
          }
          if(q){
            g.setLineDash([.083,.112,.175,.182,.123,.356,.084,.162]);g.lineCap='butt';
            stroke('#4c372b36',.346);g.setLineDash([]);g.lineCap='round';
          }
        }
        run(low,high,t=>side(t)-d*.056);
        stroke(left&&!west?'#848648bf':'#ab8c679e',.783);
        if(!west&&left){
          run(low,1049,t=>side(t)-.065);stroke('#6e89458f',.414);
        }
      }
      if(!west&&left){
        run(low,1107,t=>-2.309+.119*jitter(t,7));
        stroke('#6f7646',1.49);stroke('#83885690',1.121);
      }
      if(q)for(let k=Math.ceil(low*8);k<high*8;k++){
        const t=k*.125,r=.032+.108*noise(k,4);
        spot(t,side(t)+d*(1.171+.563*jitter(t,23)),r,r*.657,
          k%4===0?'#c1986baa':k%4===1?'#46333193':k%4===2?'#715948a8':'#8576349a',k);
      }
    }
    const join=!west&&start<620;
    if(join)g.lineCap='butt';
    run(start,end,0);stroke('#968266',first.width+.766);
    stroke(west?'#8a8884':'#858587',first.width);
    if(join){
      // Narrow gradually over the last 2 m of the approach and the
      // first 6 m toward the birches. Extend the shoulder along the arc.
      const fade=g.createLinearGradient(...xy(617.3,0),...xy(626,0));
      fade.addColorStop(0,'#83828500');fade.addColorStop(.28,'#848386');
      fade.addColorStop(.75,'#858587');fade.addColorStop(1,'#85858700');
      g.beginPath();g.moveTo(...xy(617.3,-1.931));
      g.lineTo(...xy(621.1,-1.832));g.lineTo(...xy(626,-1.608));
      g.lineTo(...xy(626,1.608));g.lineTo(...xy(621.1,1.834));
      g.lineTo(...xy(617.3,1.931));g.closePath();g.fillStyle=fade;g.fill();
      g.lineCap='round';
    }
    for(const d of [-1,1]){
      const edge=first.width*.499;
      const low=west?start:Math.max(start,d>0?625.22:620.12);
      run(low,end,t=>d*(edge+.078*jitter(t,d)),.191);
      stroke('#6255479e',.252);stroke('#b2a08c8b',.149);
      run(low,end,t=>d*(edge+.178+.166*jitter(t,-d)),.429);
      stroke(d>0?'#967259ba':'#b29b7a99',.237);
      run(start,end,t=>d*(.686+.04*jitter(t)));
      stroke('#bcb7b016',.672);
      if(q)for(let k=Math.ceil(low*9);k<end*9;k++){
        const t=k/9,v=d*(edge-.176+.61*noise(k,d));
        spot(t,v,.028+.061*noise(k,5),.016+.037*noise(k,3),
          ['#60463591','#aa7f4d94','#d1bc8d84','#57382664'][k%4],k+d);
      }
    }
    if(west){
      if(start<403)paintTwoRiversWear({g,q,run,spot,stroke,noise,jitter,start,end,ease,xy});
      for(const [x,v,a,l] of [[1011.82,-.079,-1.481,2.94],[947.282,.05,.024,4.17],[945.423,.04,1.461,1.83],
        [890.611,-.573,-1.121,2.137],[1090.34,.9,.09,2.57],[711.122,.016,1.449,3.126],
        [672.249,.191,.051,5.622],[625.335,-.221,-.077,7.248],[599.842,.077,.321,4.657]]){
        if(x<start-l||x>end+l)continue;
        g.beginPath();
        for(let i=0;i<32;i++){
          const t=l*(i/31-.5),j=.071*jitter(i,x);
          const p=xy(x+t*Math.cos(a)-j*Math.sin(a),v+t*Math.sin(a)+j*Math.cos(a));
          i?g.lineTo(...p):g.moveTo(...p);
        }
        stroke('#45434438',.117);stroke('#4d4946a3',.047);
      }
      return;
    }
    for(const [a,b,v,width] of [[641.83,658.21,-1.37,.234],[704.16,728.44,1.08,.089],
      [741.77,750.097,-1.421,.227],[773.186,796.989,.231,.488],
      [782.143,808.74,-.314,.116],[784.252,800.733,.821,.17],
      [825.218,857.424,-1.394,.108],[911.487,924.752,.476,.089],
      [934.693,953.237,-.113,.121],[1026.64,1044.827,.413,.074]]){
      run(a,b,t=>v+.177*jitter(t*.36)+.047*jitter(t),.163);
      stroke('#43404248',width*1.516);stroke('#4c414053',width*.634);
    }
    for(const [t,v] of [[691.758,.13],[932.841,-.356],[960.67,.16],[1080.11,.043]]){
      for(let k=0;k<22;k++)spot(t+.487*jitter(k),v+.792*jitter(k*1.483),
        k%3===1?.146:.333,k%4===0?.178:.236,'#3e363321',k);
    }
    run(930.24,932.851,t=>-1.42+.083*jitter(t));stroke('#55474699',.475);
    for(const t of [688.456,934.22]){
      if(t<start||t>end)continue;
      g.beginPath();
      for(let k=0;k<=20;k++){
        const p=xy(t+.144*jitter(k,t)+.025*k,-1.588+k*.144);
        k?g.lineTo(...p):g.moveTo(...p);
      }
      stroke('#4d4945ae',.052);
    }
  };
  for(const id of ids)if(id!==255254162&&id!==255254169)paint(id);
  for(const id of ids)if(id===255254162||id===255254169)paint(id);
  if(Math.abs(cx+4471.51)<reach+62&&Math.abs(cz-4294.48)<reach+71)paintPineApex(g,q);
  g.restore();
}

function paintPoplarVerge({g,q,run,spot,stroke,side,jitter,noise,start,end,d}){
  const north=d<0;
  // Chainages on this road count from the far end of the asphalt.
  const west=1110.701;
  const at=Math.max(start,west-386.134);
  const to=Math.min(west-5.143,end);
  if(start<at&&at>403){
    run(Math.max(start,403),at,side);
    stroke('#71574390',2.716);stroke('#98745290',1.852);
    run(Math.max(start,403),at,t=>side(t)-.229*d);
    stroke('#60443371',.381);
    if(north){
      run(west-711,west-554,t=>side(t)-.444-
        2.676*(.5+.5*Math.tanh((west-666-t)/12))+.096*jitter(t,16));
      stroke('#886849a3',1.731);stroke('#71583cbb',1.158);
      stroke('#3a2c2383',.581);stroke('#7f685285',.338);
      run(west-642,west-598,t=>-1.985+.11*jitter(t,22));
      stroke('#bfae8cac',.961);stroke('#8c76567e',.378);
    }else{
      run(west-656,west-555,t=>2.613+.097*jitter(t*.33,3));
      stroke('#616c41e6',1.279);stroke('#717b43df',.967);
      run(west-701,west-647,t=>2.141+.113*jitter(t*.417,7));
      stroke('#665544',1.046);stroke('#90908b',.968);
      stroke('#b3a78ca3',.742);stroke('#78614e94',.368);
    }
  }
  if(at>=to)return;
  run(at,to,side);
  stroke(north?'#776653b2':'#666143cb',2.938);
  stroke(north?'#897556':'#7a7448',2.337);
  if(north){
    run(at,to,t=>side(t)+.287+.119*jitter(t,5),.227);
    stroke('#aca082ae',1.271);stroke('#baaa9487',.843);
    run(at,to,t=>side(t)-.137-.081*jitter(t,12));
    stroke('#674e379b',1.307);stroke('#47362385',.551);stroke('#3e2e2399',.243);
    run(at,to,t=>side(t)-.631+.174*jitter(t,4));
    stroke('#b08d61a8',.746);stroke('#a28262ba',.395);
    run(at,to,t=>side(t)-1.127+.327*jitter(t,9));
    stroke('#757345a8',.947);stroke('#626b43a8',.585);
  }else{
    // Thin strip of pale sand just visible between the trunks.
    run(at,to,t=>5.908+.323*jitter(t*.414,4),.324);
    stroke('#b39872ae',2.432);stroke('#bdb197',1.895);
    stroke('#a29a7eb8',.792);stroke('#91795ab8',.353);
    run(at,to,t=>side(t)-.387+.157*jitter(t));
    stroke('#8e755795',.95);stroke('#87705a86',.437);
    run(at,to,t=>side(t)+.426);
    stroke('#4f472f87',1.033);
    // A break in the row at about 286 m. Two bare tyre marks turn
    // through the gap. It is not a second road through the forest.
    for(const k of [-.77,.77]){
      const x=west-286+k;
      if(x<at-4||x>to+4)continue;
      g.beginPath();
      for(let j=0;j<20;j++){
        const t=x+j*.089+.086*jitter(j,k);
        // Keep this small arc in the same road frame as its shoulders.
        spot(t,1.793+j*.247,.335+.102*jitter(t),.396,'#af9f82b4',.191);
        spot(t,1.849+j*.247,.109,.195,'#58483869',.164);
      }
    }
  }
  if(!q)return;
  for(let i=Math.ceil(at*9);i<to*9;i++){
    const t=i/9,r=noise(i,5);
    const y=side(t)+d*(noise(i,9)*1.927-.897);
    if(north){
      spot(t,y,.097+r*.316,.034+noise(i,3)*.153,
        i%4===0?'#472e258d':i%4===1?'#4b32267c':i%4===2?'#92835f8e':'#d7cdb386',.846*jitter(t));
    }
    const u=d*(1.736+1.013*noise(i,6));
    spot(t,u,.024+.091*r,.019+.052*noise(i,1),
      ['#b2a581ad','#685839b1','#c4a653bc','#47453485','#c59b72ac'][i%5],i);
  }
}

// The coarse track forks, with gravel on the poplar side and soft
// needles on the other. The top coat of asphalt is drawn across it last.
function paintPineLayby(g,q,cx,cz,reach){
  const X=cx+4471.51,Z=cz-4294.48,u=-.989524*X-.144316*Z,v=.144316*X-.989524*Z;
  if(u<374-1.2*reach||u>614+1.2*reach||Math.abs(v)>58+1.2*reach)return;
  g.save();
  g.translate(-4471.51,4294.48);g.rotate(Math.atan2(-43.95,-301.35));
  const stroke=(c,w)=>{g.strokeStyle=c;g.lineWidth=w;g.stroke()};
  const speck=(x,y,r,d,a,c)=>{
    g.beginPath();g.ellipse(x,y,r,d,a,0,Math.PI*2);g.fillStyle=c;g.fill();
  };
  const n=(t,k)=>{const a=Math.sin(t*147.861+k*113.942)*13141.39;return a-Math.floor(a)};
  const run=(l,r,f)=>{
    g.beginPath();
    for(let i=0;i<=Math.ceil((r-l)*3);i++){
      const t=Math.min(l+i/3,r);
      if(!i)g.moveTo(...f(t));
      else g.lineTo(...f(t));
    }
  };
  // Wide sandy fan leading up to the old ploughed line. The wooded
  // side has a parallel, very narrow furrow with a broken outer lip.
  run(451,590,t=>[t,5.622+1.026*Math.min(1,Math.max(0,(t-465)/53))+.277*Math.sin(.163*t)+.21*n(t,2)]);
  stroke('#76664ba3',1.375);stroke('#72533ba8',.971);stroke('#4b382da6',.498);
  run(464,540,t=>[t,-4.65+.083*Math.sin(t*.86)-.12*n(t,1)]);
  stroke('#7e644d9c',.942);stroke('#543e32b6',.57);stroke('#382b2097',.193);
  run(524,564,t=>[t,-3.015-.423*Math.cos(t*.219)]);
  stroke('#a18c75aa',3.65);stroke('#9e8367bd',2.537);
  run(530,559,t=>[t,1.975+.171*Math.cos(t*.269)]);
  stroke('#876e4e9c',3.027);stroke('#91725396',2.243);
  run(1,52,t=>[544.386+.64*Math.cos(.26*t)+.36*Math.sin(.67*t),-t]);
  stroke('#766650a9',4.166);stroke('#ad987ebe',3.137);stroke('#71654b85',1.673);
  run(1,11,t=>[547.052-.21*t,-t]);
  stroke('#a99578c6',4.834);stroke('#b5a48dd4',2.967);
  run(2,34,t=>[547.173-3.548*Math.log(t/2)-.116*t,t]);
  stroke('#665338ae',3.494);stroke('#7c744f',2.402);stroke('#768346c3',1.542);
  for(const d of [-1,1]){
    run(1.09,53,t=>[544.387+.641*Math.cos(.26*t)+.343*Math.sin(.67*t)+d*.815+.051*n(t,d),-t]);
    stroke('#927154bb',1.083);stroke('#bcaa9090',.766);
    stroke('#6859489e',.415);stroke('#a4917397',.224);
    run(1.94,35,t=>[547.183-3.531*Math.log(t/2)-.116*t+d*.917+.106*Math.sin(.991*t),t]);
    stroke('#5c452fc5',1.108);stroke('#896449aa',.813);stroke('#4b372c8c',.45);
    run(2.228,17,t=>[546.913-3.398*Math.log(t/2)-.12*t+d*1.637+.083*n(t,d),t]);
    stroke('#856045c9',.48);stroke('#503a2dcf',.211);
  }
  if(q){
    const L=Math.max(387,Math.floor(u-1.24*reach)),R=Math.min(581,Math.ceil(u+1.24*reach));
    for(let j=L*18;j<18*R;j++){
      const t=j/18,d=j%3===0?1:-1,k=n(j,1),y=d*(1.747+2.057*n(j,2))-.591;
      const palette=['#c9b986a8','#9c7951aa','#d0b59697','#6b4c359c','#81502e8f','#4434259b'];
      speck(t,y,.02+.086*k,.023+n(j,3)*.033,n(j,6)*6,palette[j%6]);
      if(t>474&&t<540)speck(t,-4.55-.48*n(j,6),.037+.125*k,.037+.112*n(j,8),
        n(j,2)*6,j%3===0?'#372b2490':'#624f3c9c');
    }
    if(u>524-1.22*reach&&u<562+1.22*reach){
      for(let j=0;j<886;j++){
        const s=n(j,11),y=-2.12-3.036*n(j,7);
        const t=544.116+(n(j,5)-.5)*(y< -4.4?8.375:23.567);
        speck(t,y,.023+.099*s,.021+.047*n(j,3),j,['#cec5acb6','#b1a79295','#705b4990','#79746e97'][j%4]);
      }
    }
  }
  g.restore();
}

// Two adjacent halves in the existing sign atlas. The fine print in
// the yellow footer is too small to transcribe. It has no legible text.
function paintFireNotice(g,{rect,paint,reserve}){
  for(let i=0;i<2;i++){
    const slot=reserve(128,64);
    if(!slot)throw Error('Missing fire notice atlas slot');
    paint('pineFire'+i,128,64,()=>{
      g.translate(2,2-i*60);
      rect(-3,-3,130,130,'#135b43');
      g.save();
      g.beginPath();g.ellipse(82,40,58,56,-.114,0,Math.PI*2);g.clip();
      const air=g.createLinearGradient(46,8,105,78);
      air.addColorStop(0,'#67748c');air.addColorStop(.653,'#582b37');air.addColorStop(1,'#762717');
      rect(0,-4,128,109,air);
      for(let j=0;j<20;j++){
        const x=21+5*j;
        rect(x,0,1.5+j%3,86,j%3===0?'#344358':'#4b3b40');
        rect(x+.7,0,1,86,'#ab9e887c');
      }
      const flame=['#b93718','#e95617','#f29431','#ffcf59','#ffe296'];
      for(let j=0;j<92;j++){
        const x=37+j*7.11%93,y=99-.376*(x-39)+11.62*Math.sin(j*3.457);
        for(let l=0;l<5;l++){
          const r=.186*(6-l),w=6*r,h=(26+12*Math.sin(j*1.711))*r;
          g.beginPath();g.moveTo(x-w,y);g.quadraticCurveTo(x-w*.73,y-h*.886,x+6*r,y-h);
          g.quadraticCurveTo(x,y-h*.357,x+w,y);g.closePath();g.fillStyle=flame[l];g.fill();
        }
      }
      g.restore();
      g.lineJoin='round';g.lineWidth=3.483;g.strokeStyle='#ffdc6b';g.fillStyle='#be471d';
      g.font='italic bold 17px Arial';g.textAlign='left';g.textBaseline='middle';
      for(const [j,label] of ['Берегите','лес','от','пожара!'].entries()){
        g.strokeText(label,5,17+j*20.52,84);g.fillText(label,5,17+j*20.52,84);
      }
      for(let j=0;j<3;j++){
        g.save();g.translate(106,17+24.57*j);
        g.beginPath();g.arc(0,0,9.95,0,Math.PI*2);g.fillStyle='#f0eee3';g.fill();
        g.lineWidth=1.98;g.strokeStyle='#ac191d';g.stroke();
        if(j===0){
          g.beginPath();g.moveTo(-2,5);g.quadraticCurveTo(-6,2,-2,-5);g.lineTo(-1,-1);
          g.lineTo(1,-6);g.quadraticCurveTo(7,3,2,5);g.closePath();g.fillStyle='#362c2b';g.fill();
        }else if(j===1){
          rect(-6,-.721,10,2.526,'#2d3235');rect(4,-.721,2,2.526,'#b42523');
          rect(5,-4,1.16,2.47,'#413936');
        }else{
          g.rotate(.414);rect(-1.036,-3,2.084,10,'#292929');rect(-2,-6,4,4,'#a13220');g.rotate(-.414);
        }
        g.beginPath();g.moveTo(-7,-7);g.lineTo(7,7);g.stroke();g.restore();
      }
      rect(-2,99,128,24,'#dbc957');
      for(let j=0;j<3;j++)for(let k=3;k<108-(j===0?19:0);k+=12)
        rect(k,104+5.25*j,7.56+2.01*Math.sin(k*j),2.272,'#82602b');
    },...slot);
  }
}

function drawPineSouth(B,F,o,q,k,world){
  if(k.startsWith('Hotel'))return drawTwoRivers(B,F,o,q,k.slice(5),world);
  const {box,post,plane,p}=F;
  const branch=(a,b,r,t,color,n=q?7:4)=>B.rod(p(...a),p(...b),r,color,n,t);
  const bark='#574131',dark='#40342b',twig='#70533a';
  switch(k){
    case 'Tag':{
      box(0,1.857,.222,.282,.206,.024,'#af9f8d');
      box(0,1.871,.239,.253,.181,.019,'#dad8cd');
      if(q)for(let j=0;j<4;j++)box(.003,1.895+.032*j,.256,.175,.006,.003,'#a59788');
      break;
    }
    case 'Warning':{
      const H=1.382,w=o.step,base=1.161;
      for(const d of [-1,1]){
        box(d*.611,-.124,-.031,.037,2.664,.04,'#342f28');
        if(q)for(const y of [1.209,2.498]){
          box(.61*d,y,-.063,.055,.028,.059,'#514c3e');
          F.disk(.61*d,y+.01,.033,.011,'#d7cdb5',.8,6);
        }
      }
      box(0,base,0,w,H,.048,'#606057');
      plane(0,base,.027,w,H*.5,'white','pineFire1',1.004);
      plane(0,base+H*.5,.027,w,H*.5,'white','pineFire0',1.004);
      if(q){
        for(const y of [1.179,2.485])box(0,y,-.044,w,.042,.044,'#463d2f');
        for(const s of [-1,1])box(s*.648,base,-.029,.026,H,.02,'#3f4035');
      }
      break;
    }
    case 'Marker':{
      const h=o.h;
      post(0,-.106,0,.06,h+.106,'#cf9b32',.052,8);
      post(0,h*.36,0,.063,.071,'#4e4934',.061,8);
      post(0,-.105,0,.074,.204,'#5a5140',.068,8);
      post(0,h-.021,0,.054,.03,'#eab65a',.046,8);
      if(q)box(0,h-.129,.056,.042,.024,.004,'#976824');
      break;
    }
    case 'Peg':{
      const h=o.h,r=o.stump?.164:.065;
      post(0,-.167,0,r*1.126,h+.167,bark,r*.846,q?7:4);
      post(0,h-.011,0,r*.847,.029,'#c7ab77',r*.568,6);
      if(q){
        for(let i=0;i<5;i++){
          const a=i*1.257;
          branch([r*.96*Math.sin(a),.067,r*.96*Math.cos(a)],[r*.832*Math.sin(a),h*.954,r*.832*Math.cos(a)],
            .015,.011,i%3?dark:'#8c684e',3);
        }
        if(o.stump){
          branch([0,h*.56,0],[.422,h*.68,.164],.076,.042,dark);
          branch([0,h*.88,0],[-.186,h+.226,.084],.061,.014,'#a5774c');
        }
      }
      break;
    }
    case 'Windfall':{
      const L=o.step,R=L*.5,r=o.birch?.061:o.roots?.194:.144;
      const wood=o.birch?'#dcd5c3':o.roots?'#574a3b':'#6d5645';
      // Fit the tapered log to actual ground at both ends and the
      // slight rise in between. Root plate faces the broad sandy apron.
      const ground=(x,z)=>{const a=p(x,0,z);return world.surface(a[0],a[2])-a[1]};
      const Q=(u)=>[R-L*u,r*(1.151-.836*u)+.022+ground(R-L*u,.14*Math.sin(u*4)),.14*Math.sin(u*4)];
      const N=q?10:4;
      for(let j=0;j<N;j++){
        const a=j/N,b=(j+1)/N;
        branch(Q(a),Q(b),r*(1-.721*a),r*(1-.721*b),!o.birch&&j===5?'#9b7955':wood);
        if(q&&o.birch&&j%2===0)branch(Q(a),Q(a+.027),r*(1.046-.721*a),r*(1.027-.721*a),dark,5);
        if(q&&j>0&&j%2===0){
          const [x,y,z]=Q(a),d=j%4===0?-1:1;
          branch([x,y,z],[x-.3,y+.232,z+d*.331],r*.27,r*.12,wood);
        }
      }
      if(o.roots){
        const [x,y,z]=Q(0);
        branch([x-.127,y,z],[x+.247,y+.072,z],r,r*1.618,dark);
        for(let j=0;j<(q?15:6);j++){
          const a=2.398*j,d=.42+.232*Math.sin(a*1.644);
          const A=[x+.274*Math.sin(j),y+.21+d*Math.abs(Math.sin(a)),z+d*Math.cos(a)];
          branch([x,y,z],A,.118,.023,j%3?bark:'#866649',5);
          if(q)branch([x+.219,y+.081,z],A,.047,.009,twig);
        }
      }
      break;
    }
    case 'Sticks':{
      if(!q&&o.small)break;
      const scale=o.small?.333:1;
      for(let j=0;j<(o.small?4:q?13:6);j++){
        const a=j*2.39+o.a,r=scale*(.977+.56*Math.sin(1.37*j));
        const start=[r*Math.cos(a),.075,r*Math.sin(a)];
        const point=[-.781*r*Math.cos(a),.07+scale*.46*Math.abs(Math.sin(j*1.47)),.36*r*Math.cos(a)];
        const wood=j%3===0?'#ab9274':j%3===1?'#776654':dark;
        branch(start,point,.049*scale,.023*scale,wood,4);
        branch(point,[point[0]+.691*r,point[1]+r*.174,point[2]+.462*r],.026*scale,.007,wood,4);
      }
      break;
    }
    case 'Twist':{
      const path=o.leader?
        [[0,-.18,0],[.019,1.067,.073],[.094,3.54,.257],[-.275,4.92,.441],
         [-.326,8.231,.315],[-.555,13.283,.174],[-.773,17.92,.471]]:
        [[0,-.213,0],[.078,.952,.012],[.356,2.297,.113],[.917,3.276,.065],
         [.762,4.543,.178],[1.221,7.416,.165],[1.713,11.538,.412],[1.522,15.224,.575]];
      const r=[.277,.212,.189,.173,.169,.138,.071,.028];
      for(let j=1;j<path.length;j++){
        branch(path[j-1],path[j],r[j-1],r[j],j<4?dark:j<6?bark:'#986645',q?10:5);
        if(q&&j<5)for(let l=0;l<7;l++){
          const a=2.399*l;
          const edge=i=>[path[i][0]+r[i]*Math.cos(a),path[i][1],path[i][2]+r[i]*Math.sin(a)];
          branch(edge(j-1),edge(j),.018,.012,l%2?'#4b382d':'#796048',3);
        }
      }
      const core=(y)=>{
        const j=path.findIndex(t=>t[1]>=y),a=path[j-1],b=path[j];
        return a.map((v,i)=>v+(b[i]-v)*(y-a[1])/(b[1]-a[1]));
      };
      for(let j=0;j<4;j++){
        const y=3.539+j*.705,s=core(y),rad=o.leader?1.46-j*.224:2.83+.702*Math.sin(j*2.883);
        const mid=[s[0]+rad*.48,y+.151+j*.175,s[2]-.496*j];
        const e=[s[0]+rad,y+(j%2?.355:1.524),s[2]-1.327*j];
        branch(s,mid,.091,.069,bark);branch(mid,e,.069,.033,bark);
        if(q){
          branch(mid,[e[0]-.21,e[1]+.637,e[2]-.447],.041,.013,twig);
          branch(e,[e[0]+.294,e[1]+.566,e[2]+.772],.031,.012,twig);
        }
        if(!o.leader&&j>0)B.tree(7,...p(...e),2.185,j*.86,'#a1a378',2.013);
      }
      const n=q?13:7;
      for(let j=0;j<n;j++){
        const a=j*2.4+o.a,y=6.911+7.86*j/n,rad=(3.275-.137*j)*(.891+.124*Math.sin(a));
        const u=core(y),e=[u[0]+rad*Math.cos(a),y+.844,u[2]+rad*Math.sin(a)];
        branch(u,e,.063,.022,twig);
        B.tree(7+j%3,...p(...e),2.691,a,'#abba87',1.329);
        if(q)B.tree(7+j%3,...p(...e),2.761,a+1.61,'#bfbc89',1.17);
      }
      break;
    }
    case 'Hook':
    case 'Bow':{
      const hook=k==='Hook',pale=!!o.pale,wood=pale?'#9d9688':bark;
      const stroke=(points,color)=>{
        for(let i=1;i<points.length;i++){
          const a=points[i-1],b=points[i];
          branch(a,b,a[3],b[3],color,q?8:5);
          if(q&&a[3]>.141)for(let l=0;l<7;l++){
            const t=2.399*l;
            const edge=([x,y,z,r])=>[x+Math.cos(t)*r*.971,y,z+Math.sin(t)*r*.971];
            branch(edge(a),edge(b),.016,.01,l%3?'#3b3028':'#856344',3);
          }
        }
      };
      const path=hook?
        [[0,-.226,0,.235],[.028,.718,.019,.182],[-.016,2.095,.071,.172],[.021,3.376,.104,.152],
         [-.532,3.474,-.037,.151],[-1.207,3.771,-.253,.138],[-1.592,4.114,-.244,.129],
         [-1.888,4.656,-.185,.127],[-2.219,5.182,-.132,.12],[-2.29,6.759,-.037,.107],
         [-2.496,8.231,-.123,.067],[-2.767,10.271,-.178,.028]]:
        [[0,-.144,0,.238],[-.261,2.479,.343,.193],[-.794,4.379,.175,.174],
         [-1.396,8.298,.07,.131],[-1.811,11.284,.139,.11],[-1.989,15.711,.258,.047]];
      stroke(path,wood);
      if(hook){
        // A dead arm curls up and back. The sawn tip and the narrow
        // inside spur are separate from the living leader.
        stroke([[.021,3.376,.104,.146],[.354,3.567,.134,.125],[.533,3.79,.179,.11],
          [.565,4.024,.211,.106],[.396,4.258,.209,.099],[.063,4.412,.228,.088],
          [-.32,4.539,.229,.073],[-.751,4.627,.287,.062],[-1.034,4.829,.285,.02]],dark);
        branch([.026,3.381,.119],[.006,4.33,.143],.052,.011,twig);
        branch([.046,4.038,.117],[-.359,4.201,.196],.034,.009,wood);
        branch([-.637,4.59,.257],[-.826,4.462,.317],.046,.009,twig);
        if(q)for(let i=4;i<8;i++){
          const [x,y,z]=path[i];
          branch([x,y,z],[x+.164,y+.204,z+.186],.042,.016,twig,4);
        }
      }else if(!pale){
        stroke([[-.673,4.112,.172,.092],[-1.506,4.625,.066,.074],[-2.359,5.32,-.358,.062],
          [-3.883,6.059,-.986,.046],[-4.777,6.262,-1.232,.026]],wood);
        branch([-2.359,5.32,-.358],[-3.457,5.489,.565],.049,.011,wood);
        B.tree(7,...p(-4.51,6.109,-1.159),2.891,.431,'#b3b668',1.117);
      }
      const top=path.at(-1),count=q?11:6;
      for(let j=0;j<count;j++){
        const a=j*2.39+o.a,u=j/count,r=2.6*(1-u*.648);
        const t=hook?4.894+u*5.237:8.424+u*7.122;
        const x=top[0]+(1-u)*.648,z=top[2];
        const e=[x+r*Math.cos(a),t+.823,z+r*Math.sin(a)];
        branch([x,t,z],e,.064,.019,wood);
        B.tree(7+j%3,...p(...e),2.796,a,'#babf88',1.085);
        if(q)B.tree(8,...p(...e),2.667,a+1.54,'#b4c496',1.039);
      }
      break;
    }
    case 'Poplar':{
      const h=o.h,lean=.697*Math.sin(o.a),leanZ=.286*Math.cos(o.a);
      branch([0,-.197,0],[lean*.25,h*.28,leanZ*.22],.164,.106,'#514538');
      branch([lean*.25,h*.28,leanZ*.22],[lean,h,leanZ],.11,.023,'#745d42');
      const count=q?12:7;
      const darkLeaf=['#b4b971','#b8be69','#c5b863','#b3ac5c'];
      const olive=['#89ad70','#93b364','#9bae66','#80a870','#779168'];
      for(let j=0;j<count;j++){
        const u=j/count,a=j*2.399+o.a,b=u*h;
        const rad=.442+.413*Math.sin(Math.PI*u);
        const e=[lean*u+rad*Math.cos(a),.023+.808*b,leanZ*u+rad*Math.sin(a)];
        if(q)branch([lean*u,b*.786+.258,leanZ*u],[e[0],e[1]+h*.121,e[2]],.063,.017,'#634934',4);
        const H=(.203+.051*Math.sin(u*3.13))*h;
        const green=(j+Math.floor(o.a*2.377))%6>0;
        const tint=green?darkLeaf[j%4]:olive[j%5],index=green?7+j%3:10;
        B.tree(index,...p(...e),H,a,tint,.572);
        if(q||j%2===0)B.tree(index,...p(...e),H*.988,a+1.57,tint,.514);
      }
      if(q)for(let j=0;j<4;j++){
        const a=o.a+1.478*j,r=.419+.287*Math.sin(j);
        const e=[Math.cos(a)*r,.152,Math.sin(a)*r];
        branch([0,0,0],[e[0],1.763+.261*j,e[2]],.043,.013,dark,4);
        B.tree(j%2?7:10,...p(...e),1.624,a,j%2?'#b4bd73':'#75864d',.533);
      }
      break;
    }
    default:return false;
  }
  return true;
}
