'use strict';

// The ground, scoreboard, goals, spectator stands and gates all use
// the same axes. The pitch is turned slightly relative to Parkovaya.
// These coordinates are metres in townSurvey's local tangent plane.
const yunostOrigin=[-390.26,1333.24,-1.7533088809550643];
const yunostPitch=[311.05,66.75,.08105];

function detailStadium({site,grades,stairs,model}){
  const A=Math.PI/2,street=site(...yunostOrigin);
  const {point,put,car,fence,poly,row}=street;
  const [u0,v0,t]=yunostPitch,anchor=point(u0,v0),a=yunostOrigin[2]+t;
  const turf=site(...anchor,a);
  // A 32 m DEM contains the grandstands and the adjacent embankment.
  // Feather the pitch and its track back into the real street levels.
  grades.push({x:anchor[0],z:anchor[1],a,anchor,half:85.7,fade:14.3,
    profile:[[-53.87,0],[54.62,0]]});
  turf.zone('Стадион «Юность»',[-85,-53],[-29,-63],[78,-53],[88,-35],[88,52],[-85,56]);
  for(const d of [-1,1]){
    turf.put('matchGoal',d*49.41,0,-d*A);
    for(const z of [-3.66,3.66])turf.put('goalPost',d*49.41,z,0,{step:.12,fenceWidth:.12});
    for(const z of [-33.15,33.15])turf.put('cornerPennant',d*49.41,z,d*A);
  }
  // The two stand foundations are 70.3 and 53.7 metres long.
  // Use only the rear rail and the end rails as walls. The aisles
  // climb with the treads and are open all the way from the pitch.
  for(const [side,start,len,depth,edge,colors,seats] of [
    [1,-33.59,70.32,5.46,45.92,'ryryr',26],
    [-1,-24.94,53.74,5.66,44.98,'yyrryy',14]
  ]){
    const l=colors.length,sector=len/l,angle=side===1?Math.PI:0;
    for(let i=0;i<l;i++){
      const u=start+(i+.5)*sector,v=side*(edge+depth/2);
      const n=seats,red=colors[i]==='r';
      turf.put('yunostStand',u,v,angle,{depth,sector,red,n,
        extra:side===-1&&(i===0||i===l-1)});
      const hh=depth/2,pos=turf.point(u,v),h=.346;
      const profile=[[-hh-.02,0],[-hh+.48,h], [hh-depth/14,7*h],[hh,7*h]];
      stairs.push({x:pos[0],z:pos[1],a:a+angle+Math.PI,anchor,half:sector/2,profile});
      turf.put('standGuard',u,side*(edge+depth-.065),angle,
        {step:sector,fenceWidth:.093});
    }
    for(const u of [start,start+len])turf.put('standGuard',u,side*(edge+depth/2),
      A,{step:depth,fenceWidth:.084});
    // The thin inner railing has breaks opposite both aisles.
    const z=side===1?42.06:-40.56;
    for(const [b,e] of [[-54.9,-37.4],[-34.02,-23.98],[-21.08,-7.41],[-4.5,7.54],[11.03,25.4],[29.21,36.98],[40.17,51.25]])
      turf.fence('trackRail',b,z,e,z,{fenceWidth:.046});
    for(const u of [-36.54,-8.99,17.2,38.52]){
      const y=side===1?52.17:(u>32?-49.33:-51.64);
      turf.put('yardLight',u,y,angle,{high:true,step:.32,fenceWidth:.32});
    }
  }
  for(const x of [-14.04,15.77])turf.put('playersBench',x,-39.55,0,
    {step:6.16,fenceWidth:1.42});
  // The display is outside the north curve and faces down the pitch.
  turf.put('stadiumScore',-83.04,6.43,A,{step:6.78,fenceWidth:.525});
  turf.put('yardLight',-82.61,-12.16,A,{high:true,step:.31,fenceWidth:.31});
  for(const [x,z] of [[-82.25,16.4],[-80.75,19.5]])
    turf.put('flagMast',x,z,A,{raised:z>18,step:.122,fenceWidth:.122});

  // Enter from the short lane between the school and the sports hall.
  const entrance=streetFront(site,554568436,3),hallU=18.58;
  model(554568436,{sport:'hall',floors:2,floorHeight:4.79,
    color:'#ecebe1',flatRoof:true,roof:'#849aa1',sill:levelFront(entrance,grades,23.4,-3.3,4.27,5.6)});
  raisedShop(entrance,stairs,hallU,.453,3,3.116,1.66,{rails:[-3,3],iron:'#487b9a'});
  for(const d of [-1,1]){
    for(let j=0;j<3;j++)entrance.put('cutAsh',hallU+d*(5.73+j*4.29),3.49);
    entrance.put('urnHall',hallU+d*3.79,1.76);
  }
  poly('pavers',[180.26,5.6],[187.86,4.82],[191.82,47.23],[183.71,47.89]);
  // Paid parking is separate from the public stadium bays. Use the actual
  // two-way aisle as its spine, leaving a gap for the exit by the kiosk.
  const hut=streetFront(site,-267,1),box=streetFront(site,-266,2);
  model(-267,{sport:'guard',floors:2,floorHeight:2.73,pitch:1.11,roof:'#745348',
    sill:levelFront(hut,grades,3.22,-3.44,2.4),color:'#e4ddcb'});
  model(-266,{sport:'switch',floors:1,floorHeight:3.71,flatRoof:true,roof:'#5a625f',
    sill:levelFront(box,grades,3.09,-2.61,1.46),color:'#deded1'});
  // The roofs extend past the cross walls, leaving the central aisle clear.
  for(const d of [-1,1])for(let i=0;i<9;i++){
    const v=58.19+i*7.82,u=207.61+(v-58.1)*.091+d*(d<0?6.63:6.31);
    put('bayRoof',u,v,.0908+(d===1?Math.PI:0),{end:i===(d>0?8:0)});
    // The parking partitions are solid but the roof never blocks the aisle.
    const delim=d>0?-3.85:3.85;
    put('bayWall',u+delim*.0907,v+delim*.996,.0908,{step:5.51,fenceWidth:.054});
  }
  for(const [v,d,c,k] of [[59.92,1,'#e6e5d7','saloon'],[67.21,1,'#383d47','hatch'],
    [71.93,-1,'#733444','classic'],[75.42,-1,'#bcc2bb','wagon']]){
    const u=207.61+(v-58.1)*.091+d*(d<0?6.63:6.31);
    car(u,v,d*A+.091,c,k);
  }
  for(const [l,b,r,f] of [[185.53,54.76,191.66,128.61],[185.53,54.76,216.37,52.13],
    [216.37,52.13,221.34,104.1],[221.34,104.1,225.71,126.29],
    [191.66,128.61,204.81,127.43],[217.52,126.93,225.71,126.29]])
    fence('bayTin',l,b,r,f,{fenceWidth:.068});
  put('yardLight',193.38,145.5,Math.PI);
  put('yardLight',218.97,132.16,Math.PI);
  put('yardLight',221.81,149.99,Math.PI);
  row('hedge',197.4,131.21,191.99,131.56,.91,{height:1.2});
  // The service gate is solid. The 1.98 m wicket follows 1548047979.
  put('stadiumGate',240.27,133.41,.073,{step:4.97,fenceWidth:.096});
  for(const [u,v] of [[237.67,133.6],[242.65,133.22],[245.17,133.04]])
    put('stadiumPier',u,v,.073,{step:.282,fenceWidth:.282});
  for(const [l,b,r,f] of [[221.46,6.12,223.16,.52],[225.26,-1.57,243.37,.39],
    [246.26,.68,259.2,2.23],
    [259.2,2.23,282.37,6.26],[282.37,6.26,343.32,9.85],[343.32,9.85,370.22,19.18],
    [370.22,19.18,391.03,33.52],[391.03,33.52,405.44,44.92],[405.44,44.92,406.36,120.4],
    [406.36,120.4,260.62,133.39],[260.62,133.39,245.17,133.04],
    [237.67,133.6,225.9,134.84],[225.9,134.84,225.71,126.29]])
    fence('stadiumFence',l,b,r,f,{fenceWidth:.072});
  poly('pavers',[225.64,135.17],[260.12,133.65],[259.24,135.94],[250.67,146.64],
    [244.01,150.19],[237.84,150.88],[232.36,145.16]);
  // Separate stationary utility van, tucked beside the inner end of the gate.
  car(233.04,115.68,.083,'#e7e5d6','minibus',{l:4.42,w:1.96,h:2.14});
  for(const [u,v] of [[231.14,136.32],[247.41,132.39],[265.65,132.44],[297.98,129.59],
    [330.38,126.68],[362.68,123.81],[395.52,120.9]])put('yardLight',u,v,.088);
  // Widen the paving to meet the carriageway. The orthogonal stalls
  // follow the fence, while Michurina itself changes angle twice.
  poly('parking',[259.82,135.94],[407.38,123.23],[412.22,128.44],[389.71,130.71],
    [330.4,138.16],[269.66,146.44],[259.34,147.98]);
  for(const [i,c,k] of [[1,'#a8b1aa','jeep'],[2,'#b3b0a7','hatch'],[5,'#505759','jeep'],[8,'#cec6b1','jeep']]){
    const u=260.38+(i+.5)*2.595;
    car(u,138.75-(u-260.38)*.0862,Math.PI+.086+(i===2?.046:0),c,k);
  }
  // A line of slender poplars in the distance breaks up the east blocks.
  for(const [u,v,h] of [[250.72,-20.71,13.21],[279.2,-9.376,16.9],[286.4,-6.01,13.89],
    [315.42,-11.247,17.92],[339.81,-18.54,16.95],[354.22,-12.56,14.74],
    [373.24,-3.19,16.2],[392.18,4.27,15.75],[400.45,7.88,16.21]])
    put('poplar',u,v,.142,{height:h});
  put('poplar',407.26,116.65,.18,{height:16.42});
  row('tree',219.8,56.15,223.97,83.09,6.25,{height:9.33,birch:true});
  row('tree',234.3,5.29,249.85,10.69,5.25,{height:8.61,birch:true});
}


// Draw all linework in metres, including across 96 m tile boundaries.
// The track radii are a reconstruction from the oval and pitch footprints.
function paintStadium(ctx,cell,quality){
  if(cell.x< -680||cell.x> -405||cell.z<1410||cell.z>1760)return;
  ctx.save();
  ctx.translate(yunostOrigin[0],yunostOrigin[1]);ctx.rotate(-yunostOrigin[2]);
  ctx.translate(yunostPitch[0],yunostPitch[1]);ctx.rotate(-yunostPitch[2]);
  const b=46.25,inner=33.92,pitch=1.214,tau=2*Math.PI;
  const half=49.41,wide=33.15;
  function oval(r){
    ctx.beginPath();
    ctx.arc(b,0,r,-Math.PI/2,Math.PI/2);
    ctx.arc(-b,0,r,Math.PI/2,3*Math.PI/2);
    ctx.closePath();
  }
  ctx.fillStyle='#78726c';oval(39.17);ctx.fill();
  ctx.fillRect(-62.32,33.92,123.78,7.53);
  ctx.fillStyle='#8c5f50';oval(inner+4*pitch);ctx.fill();
  ctx.fillRect(-62.32,34.03,123.78,7.16);
  ctx.fillStyle='#6b7957';oval(inner);ctx.fill();
  ctx.save();ctx.clip();
  ctx.fillStyle='#8e624f';
  ctx.fillRect(61.83,-9.41,9.37,18.79);
  ctx.fillRect(-70.97,-14.9,15.77,29.8);
  ctx.fillStyle='#426b43';ctx.fillRect(-54,-35,108,70);
  for(let i=0;i<16;i++){
    ctx.fillStyle=i%2?'#467443':'#4b7847';
    ctx.fillRect(-half+i*(2*half/16),-34,2*half/16,68);
  }
  ctx.lineWidth=.134;ctx.strokeStyle='#eeeedd';ctx.lineCap='butt';
  ctx.strokeRect(-half,-wide,half*2,wide*2);
  ctx.beginPath();ctx.moveTo(0,-wide);ctx.lineTo(0,wide);
  ctx.moveTo(9.15,0);ctx.arc(0,0,9.15,0,tau);ctx.stroke();
  ctx.fillStyle='#faf9e6';ctx.beginPath();ctx.arc(0,0,.184,0,tau);ctx.fill();
  for(const d of [1,-1]){
    ctx.save();ctx.scale(d,1);
    ctx.strokeRect(half-16.5,-20.16,16.5,40.32);
    ctx.strokeRect(half-5.5,-9.16,5.5,18.32);
    const arc=Math.acos(5.5/9.15);
    ctx.beginPath();ctx.arc(half-11,0,9.15,Math.PI-arc,Math.PI+arc);ctx.stroke();
    ctx.beginPath();ctx.arc(half-11,0,.145,0,tau);ctx.fill();
    ctx.beginPath();ctx.arc(half,wide,1,Math.PI,1.5*Math.PI);ctx.stroke();
    ctx.beginPath();ctx.arc(half,-wide,1,Math.PI/2,Math.PI);ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
  ctx.strokeStyle='#e2d9c5';ctx.lineWidth=quality===2?.073:.123;
  for(let j=0;j<=4;j++){oval(inner+j*pitch);ctx.stroke()}
  ctx.fillStyle='#e2d9c5';
  for(let j=0;j<=6;j++)ctx.fillRect(-62.32,inner+j*pitch-.049,123.78,.089);
  for(const x of [-55.08,44.92])ctx.fillRect(x,inner,.142,7.36);
  for(let j=0;j<4;j++){
    const r=inner+(j+.5)*pitch,angle=-Math.PI/2+j*tau*pitch/r;
    const c=Math.cos(angle),s=Math.sin(angle);
    ctx.beginPath();ctx.moveTo(b+c*(r-pitch/2),s*(r-pitch/2));
    ctx.lineTo(b+c*(r+pitch/2),s*(r+pitch/2));ctx.stroke();
  }
  if(quality)for(const d of [-1,1])for(let i=-54;i<=54;i+=3.08){
    ctx.fillStyle='#574741';ctx.fillRect(i,d===1?41.33:-39.04,.981,.157);
  }
  ctx.restore();
}

function paintStadiumParking(ctx,cell,quality){
  if(cell.x< -714||cell.x> -536||cell.z<1410||cell.z>1760)return;
  ctx.save();
  ctx.translate(yunostOrigin[0],yunostOrigin[1]);ctx.rotate(-yunostOrigin[2]);
  ctx.save();
  ctx.beginPath();ctx.moveTo(259.82,135.94);ctx.lineTo(407.38,123.23);
  ctx.lineTo(412.78,128.85);ctx.lineTo(389.71,130.71);ctx.lineTo(330.4,138.16);
  ctx.lineTo(269.66,146.44);ctx.lineTo(259.28,148.52);ctx.closePath();
  ctx.fillStyle='#a69d92';ctx.fill();ctx.clip();
  ctx.translate(260.38,135.93);ctx.rotate(-.086);
  if(quality===2){
    ctx.fillStyle='#65595251';
    for(let i=-4;i<405;i++)ctx.fillRect(i*.382,-.46,.029,14.18);
    for(let i=0;i<53;i++)ctx.fillRect(-4,i*.248,164,.023);
  }
  ctx.fillStyle='#f1eddd';
  for(let i=0;i<=56;i++){
    const x=i*2.605;
    ctx.fillRect(x-.034,.26,.083,4.52);
    ctx.fillRect(x-.336,4.758,.672,.089);
    ctx.fillRect(x-.19,.28,.38,.068);
  }
  ctx.restore();
  ctx.translate(240.31,134.11);ctx.rotate(-.045);
  ctx.fillStyle='#bcaa94';ctx.fillRect(-2.51,-26.48,5.14,42.01);
  for(let i=-8;i<5;i++){
    ctx.fillStyle='#a96458';ctx.fillRect(-2.51,3.217*i,5.14,.33);
    ctx.fillStyle='#8d655a';ctx.fillRect(-2.48,3.217*i+.1,.257,3.21);
    ctx.fillRect(2.33,3.217*i+.1,.257,3.21);
  }
  if(quality===2){
    ctx.fillStyle='#49382d48';
    for(let j=-82;j<49;j++)ctx.fillRect(-2.51,j*.322,5.14,.024);
    for(let j=-7;j<8;j++)ctx.fillRect(j*.32,-26.38,.021,41.9);
  }
  ctx.restore();
}


function drawStadiumWall(B,F,i,L,H,bottom,q,m){
  const {p,plane,box,post}=F,R=L/2,blue='#477694',white='#efeee6',grey='#727b78';
  if(m.sport==='switch'){
    plane(0,bottom,.026,L,.54-bottom,'#656860');
    box(0,H-.273,.13,L+.28,.172,.41,'#868680');
    if(i===2||i===3){
      const doors=i===2?[-1.24,1.24]:[-1.63];
      for(const x of doors){
        box(x,.256,.127,2.13,2.85,.244,'#635d59');
        for(const d of [-1,1]){
          const u=x+d*.504;
          plane(u,.293,.255,.984,2.77,'#ad8987');
          if(q){
            for(let k=0;k<8;k++)plane(u,2.322+k*.061,.27,.68,.03,'#635756');
            box(x+d*.082,1.11,.272,.048,.29,.104,'#57504d');
          }
        }
        if(q)B.tri(p(x-.22,1.7,.28),p(x+.22,1.7,.28),p(x,2.09,.28),'#e6be49',1);
      }
    }
    if(i!==2){
      const x=i===3?1.66:0;
      plane(x,2.352,.08,1.44,.799,'#454e4c');
      for(let j=0;j<7;j++)box(x,2.36+j*.112,.114,1.43,.049,.123,grey);
    }
    return true;
  }
  if(m.sport==='guard'){
    plane(0,.202,.028,L,2.66,'#aa634c');
    if(q>1)for(let j=0;j<27;j++)plane(0,.243+j*.097,.035,L,.012,'#814b3b');
    box(0,2.822,.095,L+.044,.11,.269,white);
    if(i===1){
      box(-1.22,.024,.319,1.62,.169,.79,'#857e71');
      box(-1.22,.194,.073,1.22,2.22,.104,white);
      plane(-1.22,1.31,.137,.969,.985,'#567788');
      plane(-1.22,.347,.137,.957,.784,'#c6c6ba');
      schoolWindows(F,.93,1.028,.085,1.274,1.346,2,q,2);
      plane(.03,2.429,.236,4.092,.633,'white','АВТОСТОЯНКА',1);
      schoolWindows(F,.073,3.54,.085,3.64,1.617,5,q,4);
    }else{
      schoolWindows(F,0,3.54,.061,2.481,1.617,3,q,5);
      if(i===2||i===0)schoolWindows(F,-.25,1.184,.057,1.951,1.021,3,q,4);
    }
    if(i===2){
      const x=1.293,c='#346c56';
      box(x,2.83,.721,1.56,2.337,.122,white);
      plane(x,3.794,.79,1.216,1.126,'#3b5557');
      box(x,2.71,1.01,1.57,.14,1.26,c);
      const n=15;
      for(let j=0;j<n;j++){
        const s=x-.819-.234*j,y=2.707-j*.189;
        box(s,y,.993,.245,.097,1.157,'#567965');
        if(q&&j%3===0)post(s,y,1.524,.027,1.032,c);
      }
      for(const z of [.48,1.518]){
        B.rod(p(.52,2.686,z),p(-2.87,.002,z),.065,c,4);
        B.rod(p(.52,3.773,z),p(-2.87,1.044,z),.036,c,4);
        B.rod(p(.52,3.773,z),p(1.95,3.773,z),.036,c,4);
        post(1.92,-.1,z,.042,3.87,c);
      }
    }
    return true;
  }
  if(m.sport!=='hall')return false;
  plane(0,bottom,.029,L,.82-bottom,'#78a9c1');
  box(0,.817,.089,L+.063,.102,.196,'#396387');
  box(0,H-.15,.201,L+.37,.317,.432,'#6b8795');
  if(i===3){
    const x=18.58-R;
    for(let j=0;j<6;j++){
      const u=x+(j-2)*6.67;
      schoolWindows(F,u,5.76,.11,4.76,2.977,6,q,4+j);
      if(j===2)continue;
      if(j===1)plane(u,.907,.089,4.87,3.926,'#86b4c8');
      else schoolWindows(F,u,1.412,.092,4.63,2.77,6,q,7-j);
    }
    plane(x,.414,.13,5.11,3.61,'#304b5a');
    for(let j=-2;j<=2;j++){
      const u=x+j*.942;
      schoolWindows(F,u,.47,.216,.825,3.007,1,q,3+j);
      if(q)box(u,.485,.299,.91,.625,.092,blue);
    }
    for(const d of [-1,1]){
      post(x+3.03*d,.103,2.024,.071,3.49,'#214b68');
      plane(x+d*2.888,1.894,.13,.461,.64,'#274c74');
    }
    box(x,3.564,1.117,7.53,.271,2.54,'#2c5e87');
    box(x,3.841,1.132,7.573,.054,2.561,white);
    plane(x,4.367,.131,3.42,.755,'white','С К    Ю Н О С Т Ь',1);
    plane(-R+1.4,2.641,.113,2.17,.429,'white','ЖЕЛЕЗНОДОРОЖНАЯ  5А',1);
    if(q)for(let j=-1;j<=1;j++){
      const u=x+j*.36;
      B.rod(p(u,3.92,.378),p(u+j*1.602,5.834,1.317),.026,grey,5);
      const X=u+j*1.602;
      for(let k=0;k<3;k++){
        const h=5.81-k*.204,w=X-j*k*.17;
        const c=j<0?['#dedac8','#6083aa','#638673'][k]:j>0?'#68a0bc':[white,'#4161a6','#b94d42'][k];
        B.quad(p(w-.174*j,h-.206,1.24),p(w+.74-.174*j,h-.348,1.779),
          p(w+.74,h-.14,1.816),p(w,h,1.336),c);
      }
    }
  }else if(i===1||i===0){
    const n=i===1?11:7,unit=(L-2.284)/(n+.42);
    let at=-R+1.142;
    for(let j=0;j<n;j++){
      const span=unit*(j===Math.floor(n/2)?1.42:1),u=at+span/2,w=span-.607;
      const h=i===1?2.387:3.131,t=H-h-1.159;
      plane(u,h-.127,.085,w+.227,t+.283,'#456986');
      if(!q)plane(u,h,.096,w,t,'#507382');
      else{
        const cols=span>4.6?6:4,rows=i===1?6:5;
        for(let k=0;k<cols;k++)for(let m=0;m<rows;m++){
          const a=u-w/2+w/cols*(k+.5);
          const shade=m<2?['#284758','#335466','#3c5a67']:['#567888','#547585','#577281'];
          plane(a,h+t*m/rows,.104,w/cols-.047,t/rows-.065,shade[(k+j+m)%3]);
        }
        box(u,h-.173,.117,w+.379,.09,.384,white);
        box(at,.89,.108,.22,H-1.3,.25,white);
        if(i===1)plane(u,.92,.067,w,1.284,'#d7e1df');
      }
      at+=span;
    }
  }else{
    for(let j=0;j<5;j++)schoolWindows(F,(j-2)*5.35,6.49,.12,3.307,1.945,4,q,j);
    for(let j=0;j<3;j++)schoolWindows(F,-3.3+j*5.9,1.52,.083,3.23,1.916,4,q,j);
    if(q){
      // Exterior stair with a half-turn, against the short end wall.
      const x=R-2.57,c='#69999e';
      plane(x,4.517,.117,1.572,2.28,blue);
      for(const d of [1,-1]){
        const v=d>0?1.736:.713;
        for(let k=0;k<13;k++){
          const u=x-d*3.721+d*k*.234+(d>0?0:-3.721),h=.173*(k+(d>0?13:0))+.057;
          box(u,h,v,.245,.087,.911,c);
          if(k%3===0)post(u,h,v+.417,.023,.946,blue);
          if(k<12)B.rod(p(u,h+.946,v+.417),p(u+d*.234,h+1.119,v+.417),.023,c,4);
        }
      }
      box(x-3.521,2.142,1.2,1.13,.137,2.34,c);
      box(x,4.398,1.1,1.81,.153,2.25,c);
      for(const k of [x-3.771,x+.528])post(k,-.03,1.965,.059,k===x-3.771?2.29:4.48,c);
    }
  }
  return true;
}


function drawMatchStand(B,F,o,q){
  const {p,box,plane,post}=F;
  const {sector,depth,n,red,extra}=o;
  const R=sector/2,W=depth/2,tread=depth/7;
  const steel='#646b6a',edge='#a9b5b5',paint=red?'#c73e34':'#e7b939';
  const low=red?'#8f292b':'#b48124',high=red?'#dc5147':'#f1cb48';
  // Draw from the front row back, in the same frame as the walkable steps.
  const brace=(x0,y0,z0,x1,y1,z1,r,c=steel)=>B.rod(p(x0,y0,z0),p(x1,y1,z1),r,c,4);
  const bay=sector>12?4:3;
  for(let i=0;i<=bay;i++){
    const x=(sector-1.387)*i/bay-R+.694;
    post(x,-.09,-W+.088,.053,3.519,edge,.053,4);
    if(!q)continue;
    post(x,-.065,.16,.056,1.416,steel,.056,4);
    post(x,-.063,W-.213,.048,.419,steel,.048,4);
    brace(x,.315,W-.05,x,2.392,-W+.058,.075);
    brace(x,.023,W-.18,x,1.256,.18,.036);
    brace(x,.019,-W+.09,x,1.312,.18,.035);
    brace(x,.046,.16,x,2.302,-W+.077,.037);
    if(i===bay)break;
    const r=x+(sector-.12)/bay;
    brace(x,2.29,-W+.09,r,.21,-W+.09,.047);
    brace(x,.21,-W+.09,r,2.29,-W+.09,.047);
    if(q>1){
      brace(x,.176,-W+.09,r,.176,-W+.09,.051);
      brace(x,1.305,.16,r,.113,.16,.029);
    }
  }
  for(const h of [2.41,2.724,3.412])box(0,h,-W+.088,sector,.064,.071,edge);
  if(q)for(let i=0;i<sector/.163;i++)plane(-R+.091+i*.163,2.455,-W+.067,.021,.975,'#899390');
  for(let i=0;i<7;i++){
    const h=(i+1)*.346,z=W-i*tread,k=n+(extra&&i===0?1:0);
    const pitch=(sector-1.312)/k;
    box(0,h-.09,z-tread/2,sector-1.32,.091,tread,'#939694');
    if(q){
      plane(0,h-.083,z+.005,sector-1.32,.071,'#b9b8ac');
      for(const d of [-1,1]){
        const x=d*(R-.332);
        box(x,h-.244,z-tread*.25,.653,.072,tread*.5,'#9b9b8e');
        box(x,h-.074,z-tread*.75,.653,.075,tread*.5,'#b7b7ab');
        plane(x,h-.243,z+.013,.594,.049,'#e1e1ce');
      }
    }
    const back=z-tread+.109,w=sector-1.332;
    if(q<2){
      box(0,h+.152,back+.185,w,.331,.442,paint);
      box(0,h+.473,back,w,.233,.083,high);
      continue;
    }
    box(0,h+.149,back+.074,w,.113,.061,steel);
    for(let j=0;j<k;j++){
      const x=-R+.656+pitch*(j+.5),r=Math.min(.229,pitch*.469);
      // The pressed shell has a dark underside, rolled front lip and
      // tapered back. Keep the gaps visible when seen from the road.
      B.quad(p(x-r,h+.32,back+.42),p(x+r,h+.32,back+.42),
        p(x+r,h+.29,back),p(x-r,h+.29,back),high);
      B.quad(p(x-r,h+.272,back),p(x+r,h+.272,back),p(x+r*.923,h+.658,back-.067),
        p(x-r*.923,h+.658,back-.067),paint);
      plane(x,h+.246,back+.42,r*2,.076,low);
      plane(x,h,back+.14,r*.68,.263,'#606763');
    }
  }
  if(q){
    const l=R-.671;
    for(const d of [-1,1]){
      brace(d*l,1.213,W-.111,d*l,3.23,-W+.136,.026,edge);
      for(let j=0;j<7;j+=2)post(d*l,.281+j*.346,W-(.23+j)*tread,.028,.979,edge);
    }
    plane(0,2.487,-W+.161,1.391,.332,'white','СЕКТОР');
    plane(0,2.479,-W-.009,1.413,.35,'#9b9e91');
  }
}

function drawStadiumScore(B,F,q){
  const {plane,box,post,p}=F,steel='#989c99';
  for(let i=0;i<=4;i++){
    const x=-3.2+i*1.6;
    post(x,-.08,0,.081,3.812,steel,.079,4);
    if(!q||i===4)continue;
    for(let j=0;j<2;j++)for(const d of [1,-1]){
      const y=.321+j*1.6;
      B.rod(p(x,y+(d<0?1.6:0)),p(x+1.6,y+(d<0?0:1.6)),.046,steel,4);
    }
  }
  for(let j=0;j<3;j++)box(0,.302+1.6*j,0,6.51,.115,.135,steel);
  box(0,3.51,0,7.352,3.47,.537,'#d7dcdb');
  box(0,6.964,.025,7.479,.128,.753,'#8e9490');
  plane(0,3.79,.282,6.86,2.978,'#191a19');
  // Seven-segment amber lamps. The score is a fixed detail of the scene.
  const bulb='#e67937';
  for(const [x,code] of [[-1.55,'0110000'],[1.55,'1111110']]){
    const edges=[[0,1.001,1.07,.132],[.52,.496,.134,.898],[.52,-.496,.134,.898],
      [0,-1.001,1.07,.132],[-.52,-.496,.134,.898],[-.52,.496,.134,.898],[0,0,1.07,.134]];
    for(let j=0;j<7;j++){
      const [u,y,w,h]=edges[j];
      plane(x+u,5.28+y-h/2,.295,w,h,code[j]==='1'?bulb:'#2b2621','',1.22);
    }
  }
  for(const y of [4.857,5.564])plane(0,y,.307,.205,.211,bulb,'',1.23);
  if(q>1)for(let i=1;i<34;i++)plane(0,3.784+i*.087,.311,6.845,.014,'#130f0a');
}

function drawFootballGoal(B,F,q){
  const {p,post,box}=F,white='#efeee7';
  for(const d of [-1,1]){
    post(d*3.66,-.045,0,.061,2.53,white);
    B.rod(p(d*3.66,2.44,0),p(d*3.66,2.44,-.895),.036,white,5);
    B.rod(p(d*3.66,2.44,-.895),p(d*3.66,.018,-2.16),.037,white,5);
    B.rod(p(d*3.66,.04,-2.16),p(d*3.66,.04,0),.038,white,5);
  }
  box(0,2.44,0,7.427,.118,.121,white);
  box(0,.029,-2.16,7.392,.083,.086,white);
  if(!q)return;
  // A fine net hung on two horizontal rails, with a shallower top panel.
  const mesh='#cccfc3',n=q===2?54:24,r=q===2?.007:.011;
  for(let j=0;j<=n;j++){
    const x=7.32*j/n-3.66;
    B.quad(p(x-r,.09,-2.141),p(x+r,.09,-2.141),p(x+r,2.438,-.895),p(x-r,2.438,-.895),mesh);
    if(q>1)B.quad(p(x-r,2.438,-.895),p(x+r,2.438,-.895),p(x+r,2.438),p(x-r,2.438),mesh);
  }
  for(let j=0;j<=n/3;j++){
    const h=7.32*j/n,z=-2.16+1.265*h/2.44;
    B.quad(p(-3.66,h-r,z),p(3.66,h-r,z),p(3.66,h+r,z),p(-3.66,h+r,z),mesh);
    for(const d of [-3.66,3.66])B.quad(p(d,h-r),p(d,h-r,z),p(d,h+r,z),p(d,h+r),mesh);
  }
  if(q>1)for(const d of [-3.66,3.66])for(let i=1;i<16;i++){
    const z=-2.16*i/16,h=Math.min(2.44,2.44*(2.16+z)/1.265);
    B.quad(p(d,0,z-r),p(d,0,z+r),p(d,h,z+r),p(d,h,z-r),mesh);
  }
}


function drawStadiumProp(B,F,o,q){
  const {kind,step}=o;
  const {p,box,plane,post}=F;
  const white='#edeade',steel='#858f91',iron='#363f3c';
  switch(kind){
  case 'yunostStand':drawMatchStand(B,F,o,q);break;
  case 'matchGoal':drawFootballGoal(B,F,q);break;
  case 'stadiumScore':drawStadiumScore(B,F,q);break;
  case 'flagMast':
    post(0,-.116,0,.074,8.85,white,.049);
    if(o.raised)for(let k=0;k<3;k++){
      const c=[white,'#345c91','#b7463d'][k];
      const v=(t,h)=>p(t*1.94,8.516-h*.42-.437*t,.176*Math.sin(t*7.26));
      for(let j=0;j<6;j++)B.quad(v(j/6,k+1),v((j+1)/6,k+1),v((j+1)/6,k),v(j/6,k),c,'',.883+Math.cos(j)*.12);
    }
    break;
  case 'cornerPennant':
    post(0,-.036,0,.024,1.58,white);
    B.tri(p(0,1.16),p(.494,1.296,.103),p(0,1.54),'#edce51',1);
    break;
  case 'playersBench':{
    const canopy='#37806c';
    box(0,.381,0,6.11,.104,.431,'#59965b');
    for(let i=0;i<11;i++)box((i-5)*.527,.506,-.212,.487,.405,.085,'#498881');
    for(let i=-1;i<=1;i++)post(i*2.83,-.06,0,.087,.518,iron);
    const pt=(x,j)=>p(x,1.03+1.062*Math.sin(j*Math.PI/12),.214-.939*Math.cos(j*Math.PI/12));
    plane(0,.08,-.724,6.35,.961,canopy);
    for(let j=0;j<8;j++){
      B.quad(pt(-3.17,j),pt(3.17,j),pt(3.17,j+1),pt(-3.17,j+1),canopy,'',.771+.217*Math.sin(j*.33));
      if(q>1)for(const d of [-3.16,0,3.16])B.rod(pt(d,j),pt(d,j+1),.027,white,4);
    }
    for(const d of [-3.14,3.14,0])post(d,-.03,-.73,.039,1.079,white);
    box(0,1.94,.691,6.351,.072,.077,white);
    break;
  }
  case 'cutAsh':{
    const [x,y,z]=p(0,0);
    post(0,-.095,0,.122,1.226,white,.102);
    post(0,1.13,0,.102,1.9,'#514f39',.064);
    for(let i=0;i<4;i++){
      const a=i*Math.PI/2+.64;
      B.rod(p(0,1.817),p(.588*Math.cos(a),3.181,.588*Math.sin(a)),.067,'#524733',5,.023);
      B.tree(i+1,x,y+1.64,z,2.4,a*.54,'#85965d',.73);
    }
    break;
  }
  case 'urnHall':
    post(0,-.076,0,.199,.848,'#316893',.245,8);
    post(0,.754,0,.263,.077,'#2d3934',.263,8);break;
  case 'yardLight':{
    const H=o.high?14.16:6.25,c=o.high?steel:white;
    post(0,-.192,0,o.high?.177:.129,H+.237,c,o.high?.116:.072,7);
    post(0,-.11,0,o.high?.237:.154,.774,'#c7c4b8',o.high?.207:.132,6);
    if(o.high){
      box(0,H,0,3.35,.158,.18,steel);
      for(let i=-2;i<=2;i++){
        const x=i*.678;
        box(x,H+.08,0,.553,.51,.398,'#424d4e');
        plane(x,H+.106,.217,.492,.424,'#f1ecdb');
        if(q)box(x,H+.583,.219,.58,.051,.23,'#646967');
      }
    }else if(o.single){
      post(0,.962,0,.139,H-1.071,'#978f7d',.079,8);
      B.rod(p(0,H-.093),p(0,H+1.174),.048,steel,6);
      B.rod(p(0,H+1.174),p(0,H+1.731,1.489),.048,steel,6);
      box(0,H+1.638,1.691,.39,.166,.916,steel);
      box(0,H+1.574,1.691,.331,.077,.816,white);
    }else{
      for(const d of [-1,1]){
        B.rod(p(0,H-.73),p(d*1.321,H+.293),.049,steel,4);
        box(d*1.523,H+.227,0,.662,.176,.354,steel);
        box(d*1.551,H+.141,0,.526,.127,.322,white);
      }
    }
    break;
  }
  case 'bayRoof':{
    // At the two different heights of the aisle use column feet which
    // extend into the graded paving. The roof itself is a single slope.
    const C='#807d72',l=-2.83,r=2.83;
    B.quad(p(l,2.42,3.956),p(r,2.771,3.956),p(r,2.771,-3.956),p(l,2.42,-3.956),'#8f9590');
    for(const d of [-1,1]){
      const x=d*2.706,h=d===1?2.728:2.387;
      box(x,h-.151,0,.105,.161,7.925,C);
      for(const z of [-3.69,3.69])post(x,-.217,z,.056,h+.2,'#674c40',.051,4);
    }
    if(q){
      plane(0,-.189,3.85,5.51,2.491,'#716052');
      if(o.end)plane(0,-.189,-3.85,5.51,2.491,'#716052');
      for(const z of [-3.69,0,3.69])B.rod(p(l,2.33,z),p(r,2.693,z),.063,C,4);
      if(q===2)for(let i=0;i<29;i++){
        const z=7.8*i/29-3.91;
        B.quad(p(l,2.431,z),p(r,2.782,z),p(r,2.782,z+.033),p(l,2.431,z+.033),'#74786f');
      }
    }
    break;
  }
  case 'bayWall':case 'standGuard':case 'goalPost':break;
  case 'bayTin':{
    const r=step/2;
    plane(0,-.098,0,step+.021,2.192,'#704e3f');
    post(-r,-.139,0,.063,2.314,'#614537',.05,4);
    if(q>1)for(let u=-r;u<r;u+=.137)plane(u,.038,.019,.027,2.056,'#5e3f31');
    break;
  }
  case 'stadiumPier':
    box(0,-.125,0,.279,2.408,.279,'#a7a49a');
    box(0,2.271,0,.393,.113,.392,'#807d73');break;
  case 'trackRail':
  case 'stadiumGate':
  case 'stadiumFence':{
    const r=step/2,low=kind==='trackRail',gate=kind==='stadiumGate',h=low?.933:gate?2.173:1.923;
    const c=low?iron:gate?'#2d3839':'#555e61';
    post(-r,-.12,0,low?.041:.076,h+.2,low?iron:steel,low?.038:.071,4);
    if(gate)post(0,.129,0,.063,h-.127,c,.06,4);
    for(const y of [.177,h-.306])box(0,y,0,step,.055,.06,c);
    const n=Math.max(2,Math.round(step/(q>1?.165:.246)));
    // Two rhythmically repeating half arches frame a roundel. A lower
    // scalloped rail separates the seats from the running surface.
    const amp=low?-.216:.264;
    for(let j=1;j<n;j++){
      const v=j/n,w=h-.167+amp*Math.sin(v*Math.PI);
      plane((v-.5)*step,.181,.009,.027,w-.218,c);
    }
    const v=j=>p(step*(j/8-.5),h-.148+amp*Math.sin(j*Math.PI/8),.042);
    for(let j=0;j<8;j++){
      const b=v(j),e=v(j+1);
      B.quad([b[0],b[1]-.041,b[2]],[e[0],e[1]-.041,e[2]],e,b,c);
    }
    if(q>1&&!low){
      const o=(j,r)=>p(Math.cos(j*Math.PI/6)*r,h-.121+Math.sin(j*Math.PI/6)*r,.062);
      for(let j=0;j<12;j++)B.quad(o(j,.131),o(j+1,.131),o(j+1,.17),o(j,.17),c);
      if(gate)for(const d of [-1,1])B.rod(p(d*r,h-.35),p(0,.196),.029,c,4);
    }
    break;
  }
  default:return false;
  }
  return true;
}


function mapStadium(ctx,m){
  ctx.save();
  ctx.translate(yunostOrigin[0],yunostOrigin[1]);ctx.rotate(-yunostOrigin[2]);
  ctx.translate(yunostPitch[0],yunostPitch[1]);ctx.rotate(-yunostPitch[2]);
  ctx.beginPath();
  ctx.arc(46.25,0,36.35,-Math.PI/2,Math.PI/2);
  ctx.arc(-46.25,0,36.35,Math.PI/2,Math.PI*1.5);
  ctx.closePath();
  ctx.fillStyle='#98b473';ctx.fill();
  ctx.strokeStyle='#c38669';ctx.lineWidth=5.1;ctx.stroke();
  if(m>.39){
    ctx.strokeStyle='#f4edcf';ctx.lineWidth=.85/m;
    ctx.strokeRect(-49.41,-33.15,98.82,66.3);
    ctx.beginPath();ctx.moveTo(0,-33.15);ctx.lineTo(0,33.15);ctx.stroke();
    ctx.beginPath();ctx.arc(0,0,9.15,0,Math.PI*2);ctx.stroke();
    ctx.fillStyle='#a57b56';
    ctx.fillRect(-33.59,45.92,70.32,5.46);ctx.fillRect(-24.94,-50.64,53.74,5.66);
  }
  ctx.restore();
}
