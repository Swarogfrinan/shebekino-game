'use strict';

// The gravel turnout at the start of the path through the wood is on
// the opposite shoulder to the short walk over the tracks. Continue in
// the skew frame of the overpass, with v increasing towards the town.
const pineBayGrids=[
  {x:-2160,X:-2024,z:3672,Z:3720,pitch:1},
  {x:-2024,X:-1872,z:3632,Z:3792,pitch:1},
  {x:-1872,X:-1760,z:3536,Z:3736,pitch:1}
];
const pineBayRoad=[[123,25.25],[146,25.057],[161,25.026],[180,25.121],
  [201,25.348],[220,25.638],[240,25.992],[270,26.572],[300,27.182],
  [332,27.775],[360,28.105],[386,28.258],[410,28.352],[465,28.478]];
const pineBayBed=[[60,26.715],[90,26.302],[115,26.095],[142,25.51],
  [149,25.45],[166,25.528],[196,25.881],[220,26.084],[253,26.413],
  [286,26.709],[345,27.153],[387,27.17],[432,27.023],[480,26.758]];
const pineBayPath=[[0,35.589],[48.6,34.362],[90.6,32.433],[130.8,29.763],
  [174.4,27.038],[198,26.098],[210,25.612],[221.8,25.246],[227.2,25.262]];
const pineBayEdge=[[3.69,162.736],[4.269,167.52],[6.41,174.113],
  [9.629,179.313],[13.446,184.674],[15.339,190.074],[14.919,195.219],
  [13.211,201.91],[11.634,205.149],[8.712,209.496],[6.706,214.783],
  [5.693,219.546],[4.319,225.72]];

function pineBayGrade(x,z,h,cell,nearest,sample){
  const [u,v]=overpassLocal(x,z);
  if(v<51||v>480||u< -47||u>133)return h;
  const smooth=t=>t<=0?0:t>=1?1:t*t*(3-2*t);
  const road=nearest(x,z,cell.roads,s=>s.id===44948984||s.id===223729668);
  const route=sample(pineBayRoad,v);
  if(road&&road.dist<26&&v>125){
    const l=road.s,d=road.dist;
    const sign=(x-l.x)*l.dz-(z-l.z)*l.dx;
    const turnout=sign>0?smooth((v-156)/22)*smooth((232-v)/23):0;
    const foot=smooth((v-162)/15);
    const r=route-.0082*Math.min(3.65,d)-.068*smooth((d-3.623)/1.94);
    const ditch=.419*smooth((d-5.095)/4.3)*(1-turnout);
    const lip=smooth((v-149)/19)*smooth((236-v)/17)*turnout;
    const g=r-ditch+lip*.084*smooth((d-3.641)/2.128);
    const fade=smooth((20.43+5.51*turnout-d)/8.89)*smooth((467-v)/52);
    h+=(g-h)*fade*(foot+(1-foot)*smooth((sign-2)/4.3)*smooth((v-125)/34));
  }
  // Match the flat pad on the inside of the road to the forest floor.
  // Leave the drainage swale between the broad shoulder and the ballast.
  if(v>341&&v<466&&u> -14&&u<92){
    const c=pineBayAxis(v)[0],b=u-c,ramp=smooth((v-341)/33)*smooth((466-v)/37);
    if(b>3.64){
      const offset=b/Math.hypot(1,(pineBayAxis(v+.12)[0]-c)/.12);
      const f=smooth((offset-3.63)/2.486)*smooth((52-b)/37.4);
      const floor=route-.086+.016*Math.max(0,offset-6.687);
      h+=ramp*f*(floor-h);
    }else if(b< -3.64){
      const k=smooth((v-354)/21)*smooth((448-v)/29);
      const f=smooth((-b-3.61)/2.72)*smooth((u+14)/8.849);
      const pad=smooth((u+11)/17);
      const apron=route-.122-(1-pad)*1.092;
      const back=smooth((v-395)/25.6);
      h+=k*f*(apron+.581*(1-pad)*back-h);
    }
  }
  if(Math.abs(u+19)<12.4){
    const rail=nearest(x,z,cell.roads,s=>s.id===1004345725);
    if(rail&&rail.dist<8.63){
      const d=rail.dist,k=smooth((d-1.6)/3.918);
      const blend=smooth((8.63-d)/3.85)*smooth((v-51)/35)*smooth((480-v)/56);
      const ground=sample(pineBayBed,v)-k*.595;
      h+=(ground-h)*blend;
    }
  }
  // Lay the ramp *after* raising the track. Blending a mask out of
  // both profiles would leave two hollows on either side of the crossing.
  if(v>136&&v<161&&u<0&&u> -46){
    const dist=Math.abs(v-153.493-.233*u);
    const f=smooth((5.726-dist)/3.672)*smooth(-u/2.83)*smooth((u+46)/5.3);
    const foot=u> -20.7?24.988+.462*smooth(-u/20.7):25.45-.131*smooth((-u-20.7)/23.83);
    h+=(foot-h)*f;
  }
  if(v>371&&v<456){
    if(u>19.87){
      // A low cutting follows the rutted entrance into the pines.
      const k=smooth((u-19.87)/4.21)*smooth((76.433-u)/9)*smooth((15.83-Math.abs(v-394.13))/11.945)
        *smooth((u-pineBayAxis(v,3.73)[0])/2.127);
      const path=28.179+.1054*Math.max(0,u-24.761);
      h+=k*(path-h);
    }else if(u> -16&&u<7){
      const cross=smooth((u+15.88)/2.522)*smooth((7-u)/6.7);
      const verge=27.143+.063*Math.max(0,u+13.829);
      const crest=smooth((10.62-Math.abs(v-388.632))/8.311);
      h+=crest*cross*(verge-h);
      const trail=smooth((v-396)/12)*smooth((456-v)/12)*smooth((u+13.9)/6.922)*smooth((7-u)/7);
      const apron=28.107+.043*u-.0124*Math.max(0,v-410);
      h+=trail*(apron-h);
    }
  }
  if(v>186&&v<387&&u>2){
    const path=nearest(x,z,cell.roads,s=>s.id===589846116);
    if(path&&path.dist<8.05){
      const f=smooth((8.05-path.dist)/6.06)*smooth((u-2)/4.783);
      h+=f*(sample(pineBayPath,path.s.atStart+path.t)-h);
    }
  }
  return h;
}

function pineBayOpening(x,z){
  const [u,v]=overpassLocal(x,z);
  if(v>244&&v<446&&u> -40&&u<pineBayAxis(v,27.68)[0])return true;
  if(u>26&&u<72&&v>389&&v<402)return true;
  return v>154&&v<262&&u> -40&&u<37||v>48&&v<261&&u< -5&&u> -38;
}

function pineBayWet(cell){
  return cell.x>=-2112&&cell.x< -1728&&cell.z>=3552&&cell.z<3840;
}

const pineBayLine=[[-8.026,206.173],[-6.414,252.247],[-4.021,297.843],[-1.935,343.162],[-3.724,393.777]];
const pineBayPiles=[
  [12.459,183.894,1.827,.322,'#716043'],
  [14.892,188.997,2.589,.49,'#b19b7b'],
  [13.747,194.261,1.958,.347,'#4a433a'],
  [12.957,196.033,1.116,.17,'#5e554a'],
  [11.729,201.018,1.656,.215,'#544f44'],
  [9.598,188.651,1.075,.228,'#433c35']
];

function detailPineBay(site){
  const lane=site(...overpassOrigin),{point,put}=lane;
  const post={step:.204,fenceWidth:.186,meshSeat:true};
  const plant=(kind,u,v,h,form)=>put(kind,u,v,v*.327+u*.44,
    {height:h,wild:true,bor:true,meshSeat:true,pine:form===1,birch:form===2,
      young:form===1&&v>201&&u<17.4,pineLane:kind==='bush'});
  const pine=(u,v,h)=>plant('tree',u,v,h,1);
  const birch=(u,v,h)=>plant('tree',u,v,h,2);
  const bush=(u,v,h)=>plant('bush',u,v,h);
  const weeds=(u,v,w,d,h,tilt=0)=>put('titWestShishWeeds',u,v,-Math.PI/2+tilt,
    {step:w,depth:d,height:h,skipBlock:true,meshSeat:true});
  // Double crossarm near the gravel entrance. Keep the two legs separate
  // so a rider can go around the crossarm along the verge.
  put('spanBaySupport',-10.785,159.99,.005,post);
  for(const [i,[u,v]] of pineBayLine.entries()){
    const next=pineBayLine[i+1];
    put('spanElectric',u,v,.059,{...post,next:next&&point(...next),nextHeading:overpassOrigin[2]+.059});
  }
  for(const [u,v,w,height,color] of pineBayPiles){
    put('spanBayGravel',u,v,.126*v,{step:w,height,color,meshSeat:true});
  }
  let seed=76231;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  // Tight first row with a low canopy. Birch and deciduous brush replace
  // the exposed trunks partway between the second and third supports.
  for(const [u,v,h] of [[6.371,23.716,9.712],[5.562,27.817,8.697],
    [6.482,35.881,9.621],[6.342,41.914,8.99],[6.167,46.804,9.764]])pine(u,v,h);
  for(const [u,v,h] of [[6.633,53.629,7.387],[6.853,54.097,8.234],[7.337,55.25,8.62],
    [8.263,62.233,8.435],[6.866,96.81,10.578],[9.752,99.486,8.114],
    [8.786,112.022,9.52],[7.354,137.56,6.83],[8.156,155.51,7.719]])birch(u,v,h);
  for(let i=0;i<42;i++){
    const v=54.738+i*2.675+rand()*.566;
    const u=7.936+1.619*Math.sin(.165*v)+1.343*rand();
    bush(u,v,1.746+rand()*2.832);
    bush(u+2.724,v-1.534,2.78+rand()*2.31);
    if(i%4===0)plant('tree',u+3.551,v-.739,7.478+rand()*4.177);
    if(i%3===0)birch(13.266+rand()*5.027,v+2,8.494+rand()*3.291);
    if(i%4===3)weeds(5.96,v,7.62,1.606,.935);
  }
  // The scrub flanks the entrance to a patch of open grass. A band
  // of low pines begins just beyond the small piles of stone.
  for(let i=0;i<15;i++){
    const u=6.265+i*1.436,v=161.17+(u-6)*1.01+rand()*.835;
    if(i<10)weeds(u,v,3.8,4.837,1.36,-.763);
    if(i>2)bush(u+1.47,v-1.35,1.696+rand()*2.19);
    if(i>7)birch(u+5.366,v+3.841,5.921+rand()*5.841);
  }
  for(let j=0;j<4;j++)for(let i=0;i<13;i++){
    let u=9.044+j*4.178+rand()*1.34,v=206.145+i*3.747+rand()*1.074;
    if(v<222)u+=.383*(222-v);
    if(v<195.043+.398*u+1.7)continue;
    if(i%11===5&&j<2)birch(u,v,8.88+1.78*rand());
    else pine(u,v,6.053+3.7*rand()+1.29*j);
    if(i%4===2)bush(u+2,v-.38,.774+rand()*1.07);
  }
  for(let i=0;i<11;i++){
    const u=14.648+i*2.998;
    if(i%2===0)weeds(u,195.809+.398*u,6.46,3.476,.891,-1.19);
    if(i<7)bush(u+3.833,178.427+i*.85,1.63+rand()*.818);
    else birch(u+3.831,184.672+i*.742,5.927+rand()*4.334);
  }
  // Sporadic vegetation by the railway, a break across BOTH ends
  // of the walk, and taller deciduous trees along the second road.
  for(let i=0;i<22;i++){
    const v=30.436+5.05*i;
    weeds(-11.513+.255*Math.sin(i),v,5.546,4.576,.74+rand()*.349);
    weeds(-17.33+.014*v,v,5.037,2.897,.812+rand()*.41,.017);
    if(i%4===0)weeds(-30.51,v,5.397,4.754,.764+rand()*.388);
  }
  for(let i=0;i<28;i++){
    const v=153.88+i*3.314+rand()*.937;
    if(i<20){
      if(i<17)bush(-8.507-rand()*3,v+3.813,2.619+rand()*2.004);
      bush(-14.154+2.621*rand(),v,1.924+rand()*3.144);
    }
    if(i%2===1){
      weeds(-12.29,v,6.269,4.475,.797+rand()*.489);
      weeds(-6.172,v+5.438,5.658,2.35,.61+rand()*.303);
    }
  }
  for(const [u,v,h] of [[-13.518,141.364,1.77],[-11.241,138.485,2.908],
    [-17.469,140.114,2.66],[-17.361,159.688,1.939],[-10.621,184.686,2.196],
    [-11.628,213.119,2.573],[-15.193,226.843,2.692]])bush(u,v,h);
  for(let i=0;i<29;i++){
    const v=47.653+i*6.54+rand()*2.22;
    if(v>128&&v<156)continue;
    const u=-36.823+(rand()-.5)*8.421;
    if(v>54&&v<83)continue;
    if(i%3===0)plant('poplar',u,v,13.418+rand()*4.915);
    else plant('tree',u,v,8.47+rand()*5.618,i%2?2:0);
    if(i%2)plant('tree',u+4.936,v-.37,7.881+rand()*3.641);
    if(i%5<3)bush(u+.81,v+.996,1.74+rand()*1.779);
  }
}

function drawPineBayProp(B,F,o,q,world){
  const {p,box,post}=F;
  const dark='#3c3631',light='#e0dfd4';
  if(o.kind==='spanDouble'){
    agrosnabElectric(B,F,o,q,world);
    // The pair is linked on two levels. Wires carry through each
    // insulator row and the top row loops back between the heads.
    box(-1.184,5.384,0,2.77,.156,.132,'#615344');
    box(-1.199,7.623,0,2.974,.124,.119,dark);
    if(!q)return;
    for(const dir of [-1,1]){
      const z=dir*.172;
      B.rod(p(-2.362,5.487,z),p(-.05,7.461,z),.045,'#4e473c',6);
      B.rod(p(-.05,5.44,z),p(-2.332,7.478,z),.048,'#635a4d',6);
      for(const x of [-1.711,-1.233,-.768]){
        post(x,7.671,z,.042,.326,dark);
        for(let j=0;j<4;j++)post(x,7.754+j*.062,z,.094,.048,'#282421',.067,7);
        B.wire(p(x,7.973,z),p(x+.537,7.499,z),.414,.021,'#322e2a',7);
      }
    }
    return;
  }
  if(o.kind==='spanBaySupport'){
    post(0,-.224,0,.123,1.942,light,.098,8);
    post(0,1.714,0,.104,6.537,'#635449',.083,8);
    box(0,7.83,0,.94,.096,.134,dark);
    for(const x of [-.368,.368]){
      post(x,7.911,0,.025,.273,dark);
      post(x,8.094,0,.097,.097,dark,.082,8);
    }
    return;
  }
  if(o.kind!=='spanBayGravel')return drawPineApproach(B,F,o,q,world);
  const d=o.step/2,h=o.height,c=o.color;
  const Y=p(0,0)[1];
  const rock=(x,y,z,w,v,h,tint,idx,n=8)=>{
    const cap=p(x+.202*w,y+h,z-.116*v);
    const pt=i=>{
      const a=i*2*Math.PI/n,t=1+.168*Math.sin(a*3+idx);
      return p(x+w*t*Math.cos(a),y-.062,z+v*t*Math.sin(a));
    };
    for(let i=0;i<n;i++)B.tri(cap,pt(i),pt(i+1),tint,.687+.328*Math.sin(i+idx)**2);
  };
  rock(0,-.027,0,d,d*.675,h,c,o.x*.173,11);
  if(q>1)for(let i=0;i<36;i++){
    const t=i*.72253,w=.033+.147*Math.sin(t*.395)**2;
    const k=.487+.637*Math.cos(i*.33)**2,x=k*d*Math.sin(t),z=k*.689*d*Math.cos(t);
    const at=p(x,0,z),y=world.surface(at[0],at[2])-Y+h*Math.max(0,.728-k);
    const tone=c==='#b19b7b'?(i%2?'#bcaa8f':'#e0ccb3'):i%3?'#685f57':'#413e39';
    rock(x,y,z,w,.73*w,w*.516,tone,t,5);
  }
}

// Wheel marks extend out of the bay and are lost in the worn asphalt.
// All wet areas use the same material mask as the forecourt to the west.
const pineBayPools=[[5.145,170.516,1.836,.452,.129],[7.43,183.245,.718,.441,-.317],
  [6.473,187.799,1.167,.354,.446],[6.975,190.936,1.925,.787,-.443],
  [11.197,197.479,.786,.383,-.783],[5.828,206.762,1.29,.418,.37],
  [6.327,210.387,.518,.376,-.38],[-4.48,145.76,.812,.287,.241]];
function paintPineBay(g,q,cx,cz,reach){
  const [x,z,a]=overpassOrigin,[U,V]=overpassLocal(cx,cz),r=1.415*reach+5.9;
  const near=(u,v,d=0)=>Math.abs(u-U)<r+d&&Math.abs(v-V)<r+d;
  if(U-r>119||U+r< -48||V-r>457||V+r<46)return;
  g.save();g.translate(x,z);g.rotate(-a);g.lineCap='butt';g.lineJoin='round';
  const {stroke,path,fill,line}=pineRoadPaint(g);
  let seed=812924;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  if(near(0,200,97)){
    const axis=(v,u)=>v>230.13?pineBayAxis(v,u):[u+Math.max(0,v-153.49)*.01324,v];
    const front=[...path(axis,135.273,270.112,-3.676),...path(axis,135.273,270.112,3.664).reverse()];
    for(const dir of [-1,1]){
      const shoulder=path(axis,147.2,267.44,dir*4.302);
      stroke(shoulder,1.969,'#937f6081');
      stroke(shoulder,1.462,'#ab9b8489');
      stroke(shoulder,.952,'#9380695e',[2.036,.89,1.25,1.954]);
    }
    const base=g.createLinearGradient(0,135,0,270);
    for(const [t,col] of [[0,'#90857900'],[.122,'#9085795b'],[.709,'#9188796d'],[1,'#91887900']])
      base.addColorStop(t,col);
    fill(front,base);
    for(const dir of [-1,1]){
      line(axis,146.002,253.572,dir*3.582,.145,'#4942397b');
      line(axis,145.044,252.049,dir*3.052,.389,'#4e473c22');
      if(!q)continue;
      line(axis,144.19,253.43,dir*3.533,.076,'#ac9b8585',[1.204,.413,.964,.128,.735,.055]);
      for(let j=0;j<327;j++){
        const s=144+j*.347,b=3.79+.768*rand()+.209*Math.sin(s*.42);
        const [u,v]=axis(s,dir*b);
        g.fillStyle=j%3?'#443a2d4d':'#bbad8c68';
        g.fillRect(u,v,.054+rand()*.36,.05+rand()*.274);
      }
    }
    if(q){
      for(const [v,u,w] of [[63.331,3.318,.684],[76.942,3.072,1.083],[118.435,-3.382,.974],
        [146.043,-3.207,1.235],[200.321,-.247,.742],[207.724,1.335,.861],[217.611,.793,.615]]){
        const edge=[[u-.18,v],[u+.18,v+.091],[u+.206,v+w*.845],[u-.129,v+w]];
        fill(edge,'#433c3569');stroke(edge,.053,'#352f2897');
      }
      const seam=[[-3.457,171.175],[-1.954,171.607],[-.744,171.617],[.693,171.884],
        [1.341,171.846],[2.133,171.911],[3.019,172.103],[3.964,172.227]];
      stroke(seam,.182,'#453a343e');
      stroke(seam,.073,'#2923219b');
      stroke([seam[5],[2.186,172.286],[2.953,172.679]],.045,'#40383192');
    }
  }

  if(near(-14,148,19)){
    const spur=[[-3.592,144.081],[-5.734,145.61],[-7.881,147.305],[-11.74,148.473],
      [-15.346,148.551],[-18.243,148.686],[-18.461,150.741],[-14.982,151.173],
      [-10.286,152.193],[-8.086,153.223],[-5.544,155.161],[-3.528,158.244]];
    stroke(spur,.611,'#93836b6f');
    fill(spur,'#9b8e79');
    g.save();g.clip();
    const grade=[[-2.837,150.716],[-7.438,150.607],[-10.01,150.19],[-14.137,149.922],[-18.122,149.656]];
    stroke(grade,2.411,'#b1aa9f');
    for(const dir of [-1,1]){
      const groove=grade.map(([u,v])=>[u,v+.715*dir]);
      stroke(groove,.532,'#5e524975');
      if(q)stroke(groove,.218,'#4e423659',[.286,.154,.544,.041]);
    }
    if(q)for(let i=0;i<2781;i++){
      const u=-18.83+rand()*15.701,v=146.066+rand()*9.801;
      g.fillStyle=['#a799855f','#493f348a','#d3c8b994'][i%3];
      g.fillRect(u,v,.036+.222*rand(),.05+.139*rand());
    }
    g.restore();
  }

  if(near(11,194,41)){
    const shoulder=[...pineBayEdge,[4.129,213.895],[3.805,197.08],[3.61,181.633]];
    stroke(pineBayEdge,1.288,'#614a358e');
    stroke(pineBayEdge,.613,'#715a438f');
    fill(shoulder,'#837567');g.save();g.clip();
    const fade=g.createLinearGradient(4.29,184.72,13.421,189.249);
    fade.addColorStop(0,'#8e8178');fade.addColorStop(.54,'#786859');fade.addColorStop(1,'#b8ab96');
    fill(shoulder,fade);
    const outer=[[4.362,166.631],[5.032,170.165],[8.119,177.431],[11.375,182.285],
      [12.487,185.198],[12.974,189.536],[12.48,193.848],[10.124,199.475],[6.732,205.618],
      [5.159,211.612],[4.237,219.645]];
    stroke(outer,3.16,'#c7beb072');
    const tire=(line,w,deform)=>{
      for(const d of [-1,1]){
        const marks=line.map(([u,v],i)=>[u+(w+.097*Math.cos(i*.934+deform))*d,v]);
        stroke(marks,.637,'#382c2476');stroke(marks,.332,'#574d40ac');
        if(q){
          stroke(marks,.214,'#817568',[.234,.137,.961,.02,.388,.092],deform);
          stroke(marks,.305,'#231d163c',[.046,.058],deform);
        }
      }
    };
    tire(outer,.863,.356);
    tire([[3.47,167.226],[4.23,172.617],[6.617,179.416],[7.978,183.556],[8.729,189.156],
      [7.481,195.267],[6.339,200.872],[5.727,204.407],[4.021,214.705]],.812,1.731);
    tire([[3.83,173.845],[6.996,181.622],[8.101,184.438],[8.99,189.296],
      [9.947,193.529],[10.103,197.823],[9.071,201.677],[6.889,206.537],[3.495,210.016]],.926,2.419);
    for(const [u,v,l,w,b] of pineBayPools){
      stroke([[u,v-l],[u,v+l]],w*3.16,'#503b299c');
      stroke([[u-w,v-l],[u+w,v],[u,v+l]],w*1.83,'#58483880');
    }
    for(const [u,v,w] of pineBayPiles)stroke([[u-.53*w,v],[u+.51*w,v]],w*.765,'#32291e54');
    if(q){
      for(let i=0;i<11200;i++){
        const u=3.56+rand()*12.1,v=166.19+rand()*56.919;
        const patch=Math.sin(u*.75+v*1.346)+Math.cos(v*.844-u*1.31);
        g.fillStyle=i%4?patch<.34?'#362a203e':'#c3b9ab51':i%8?'#d7cdb46d':'#29231a5f';
        g.fillRect(u,v,.038+rand()*.163,.052+rand()*.273);
      }
      // Pale concentric scuffs near the far end of the turnout.
      for(let i=0;i<3;i++){
        g.beginPath();g.ellipse(7.325+i*.148,206.611+i*.138,1.369+i*.152,2.659+i*.215,.671,-.183,5.23);
        g.lineWidth=i?.123:.179;g.strokeStyle=i===1?'#51413588':'#d3bf9c90';g.stroke();
      }
    }
    g.restore();
  }
  paintPineApproach(g,q,near);
  for(const area of pineBayPools)if(near(...area.slice(0,2),3.4))wetPineRut(g,...area);
  g.restore();
}

function pineBayReflection(){
  const [x,z,a]=overpassOrigin,c=Math.cos(a).toFixed(8),s=Math.sin(a).toFixed(8);
  return [`
    {
      mat2 toBay = mat2(${c}, ${s}, -(${s}), ${c});
      vec2 p = toBay*(streetXZ-vec2(${x},${z}));
      if(p.y>220. && p.y<420. && abs(p.x)<42.){
        vec2 ray = toBay*(-rel);
        float eye = max(.08,cameraPosition.y - (p.y<256. ? 25.95 : 28.17));
        float wobble=.069*eddy+.077*coarse+.067*stripe;
        shine=vec3(.323,.364,.368) * (.931+.347*coarse);
        if (ray.x>.01){
          float t=(p.y<300.?10.37:34.79)-p.x;
          float d=p.y+t*ray.y/ray.x;
          float arc=abs(fract(.245*d+wobble*.46)-.5);
          float hi=t*eye/ray.x;
          if(hi>0. && hi<9.36-arc*3.1 && (hi>5.46-wobble || arc<.052))
            shine=vec3(.037,.062,.025)*(1.+wobble);
        }
        mirror = clamp(horizon*horizon*(.72+.35*coarse)+stripe*.228,.041,.789);
      }
      if(p.y>139. && p.y<220. && abs(p.x)<16.) {
        vec2 ray = toBay*(-rel);
        float eye = max(.08,cameraPosition.y-25.14-.012*(p.y-ray.y-192.));
        float wobble = .42*eddy + .49*stripe + .55*fine;
        shine = vec3(.469,.527,.589) * (.92 + coarse*.312 + stripe*.132);
        if (ray.x>.01){
          float t=(14.45-p.x)/ray.x;
          float depth=p.y+t*ray.y+wobble;
          float height=t*eye+.46*wobble;
          float arc=1.871*abs(fract(.216*depth)-.5);
          float gap=smoothstep(183.,191.,depth)*(1.-smoothstep(194.,202.,depth));
          float canopy=depth<183.? 6.42 : 10.161-5.264*gap;
          if(height<canopy-1.6*arc && (height>1.82+arc || arc<.052 || depth<184.))
            shine=vec3(.039,.066,.029)*(.98+arc*.58+wobble);
        }
        if(ray.y>.01){
          float t=(206.78-p.y)/ray.y;
          float u=p.x+t*ray.x+wobble;
          float h=t*eye;
          if (t>0. && u>11.87 && h<7.53+sin(u*2.36) && (h>3.1 || abs(fract(.243*u)-.5)<.029))
            shine=vec3(.042,.068,.035);
        }
        mirror = clamp(horizon*horizon*(.789 + .385*coarse) + stripe*.289, .055,.864);
      }
    }
  `];
}

// The last four spans are drawn directly against the smoothed survey line.
// Use constant v cross-sections, including the widening at the weeping willow.
const pineBaySpine=(()=>{
  const p=townSurvey.roads.find(r=>r[0]===223729668)[5],line=[];
  for(let i=p.length-2;i>=0;i-=2){
    line.push(overpassLocal(p[i],p[i+1]));
    if(line.at(-1)[1]>460)break;
  }
  return line;
})();
function pineBayAxis(v,b=0){
  let j=1;
  while(j+1<pineBaySpine.length&&pineBaySpine[j][1]<v)j++;
  const [u0,v0]=pineBaySpine[j-1],[u1,v1]=pineBaySpine[j];
  const k=(u1-u0)/(v1-v0);
  return [u0+k*(v-v0)+b*Math.hypot(1,k),v];
}

const pineBayWheel=[[14.882,398.217],[13.087,398.743],[11.523,399.616],
  [7.634,402.648],[4.074,405.417],[-.985,409.26],[-4.334,411.889],
  [-5.934,414.789],[-6.914,419.198],[-6.75,428.493],[-6.746,436.457],[-6.603,444.295]];
const pineBayGrove=[[22.976,394.435],[23.543,394.121],[27.407,393.383],
  [31.429,393.47],[36.69,394.21],[42.15,394.195],[48.28,394.056],
  [53.909,393.949],[60.739,394.538],[67.418,396.835]];
const pineBayWalking=[[11.782,392.611],[5.572,389.474],[-2.806,388.395],
  [-7.109,388.213],[-12.656,388.463],[-15.732,388.773]];
const pineBayNearWillow=[[4.576,361.133],[3.874,365.612],[2.445,368.734],
  [.123,371.11],[-1.313,374.356],[-.638,379.805],[.353,383.061],[3.04,387.921],
  [6.82,393.461],[10.207,397.625],[12.417,399.047],[16.393,401.41]];
const pineBayExtraPools=[[5.684,227.66,1.677,.367,-.08],[5.283,233.961,.816,.229,.05],
  [4.739,244.134,1.662,.214,.066],[1.505,380.221,.394,.141,.134],
  [6.867,392.421,.623,.262,.315],[11.736,393.816,.911,.217,.34],
  [14.133,395.461,1.674,.194,.383],[30.935,393.429,1.966,.771,1.542]];

function detailPineApproach(site,model){
  const lane=site(...overpassOrigin),{point,put}=lane;
  const corner=site(...point(36.5,426.6),overpassOrigin[2]+.541);
  model(-921,{pineGable:true});
  model(-922,{floors:1,roof:'#898d85',color:'#629088',fabric:'sidings',flatRoof:true});
  let seed=684242;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const tree=(u,v,height,pine=false,birch=false)=>{
    put('tree',u,v,rand()*6.28,{height,wild:true,meshSeat:true,bor:true,pine,birch,young:pine&&u<13.97&&v<324.72});
  };
  const brush=(u,v,h)=>put('bush',u,v,rand()*6.28,{height:h,wild:true,bor:true,pineLane:true,meshSeat:true});
  const weed=(u,v,d,h=1)=>put('titWestShishWeeds',u,v,-Math.PI/2+.011,
    {step:d,depth:2.4,height:h,meshSeat:true,skipBlock:true});
  for(let i=0;i<35;i++){
    const v=252.765+4.141*i+rand()*1.095;
    for(let row=0;row<5;row++){
      const b=7.971+row*4.181+rand()*2.49,vp=v+rand()*2.688;
      const [u]=pineBayAxis(vp,b);
      const pine=row>1||i<16||rand()<.56;
      const h=7.861+rand()*3.341+1.062*row;
      if(row===0&&i>19&&i%3===0)continue;
      tree(u,vp,h,pine,!pine&&i%4===0);
      if(!row&&i<19&&i%4!==1)brush(u-1.189,vp-1.547,1.353+rand()*2.266);
    }
    if(i>22)continue;
    if(i<11||i===15)brush(-6.692+rand()*3.811,v+rand()*2.024,2.611+rand()*2.277);
    if(i<9)brush(-10.85+1.978*rand(),v,1.22+2.32*rand());
    if(i%11===1)tree(-9.115,v+3.683,5.267);
    weed(-8.686,v,4.976,.536+rand()*.686);
    weed(-12.369,v+1.57,5.24,.899+rand()*.328);
  }
  for(let i=0;i<29;i++){
    const v=234.971+3.717*i;
    const [u]=pineBayAxis(v,6.753+1.822*rand());
    brush(u,v,.916+1.146*rand());
    if(i<15||i%4===0)brush(u+1.785,v-.871,2.184+2.557*rand());
    if(i<18&&i%3===0)tree(u+.821,v+.752,6.788+2.243*rand(),true);
    weed(u-.268,v-.25,3.97,.377+rand()*.194);
  }
  for(let i=0;i<18;i++){
    const v=238.922+i*8.076;
    tree(-34.653+rand()*4.885,v,10.795+3.865*rand(),false,i%3!==1);
    if(i%2===0)tree(-26+rand()*2,v,8+rand()*2.978);
    if(i%3===0)brush(-36.922,v-1.94,1.375+rand()*1.274);
  }
  // Weeping willow on the outboard lip, with a second low crown and reeds.
  put('tree',-4.537,380.443,1.107,{height:7.326,willow:true,meshSeat:true,lowWillow:true,
    step:.358,fenceWidth:.366});
  for(const [u,v] of [[-5.984,382.729],[-3.689,378.762],[-3.788,381.47]])
    brush(u,v,1.829+rand()*1.214);
  for(let i=0;i<7;i++)weed(-11.361,351.739+i*5.176,5.622,.904+rand()*.391);
  for(let i=0;i<6;i++)weed(-5.725+i*1.168,360.47,6.61,.77);
  // Low concrete poles with plain overhead conductors on the inside of the bend.
  const posts=[[11.221,337.719,.105],[16.837,371.79,.279],
    [31.566,408.227,.523],[51.056,440.473,.55]];
  for(let i=0;i<posts.length;i++){
    const [u,v,a]=posts[i],next=posts[i+1];
    put('spanBayLamp',u,v,a,{next:next?point(...next):corner.point(5.622,55.385),pineBend:true,step:.203,fenceWidth:.195,
      brace:i===0,meshSeat:true});
  }
  for(let i=0;i<41;i++){
    const u=22.377+(i%11)*4.12+rand()*.81,v=398.5+Math.floor(i/11)*6.241+rand()*2.048;
    if(u<pineBayAxis(v,8.339)[0])continue;
    tree(u,v,8.279+rand()*5.545,true);
  }
  for(let i=0;i<39;i++){
    const v=402.773+i*1.094;
    const [u]=pineBayAxis(v,9.848+rand()*12.113);
    tree(u,v,8.242+rand()*5.98,true);
  }
  for(let i=0;i<7;i++)tree(43.366+i*3.48,387.937+rand()*1.836,11+rand()*4,true);
  for(const [u,v] of [[23.418,389.423],[26.085,390.227],[28.218,397.92],
    [34.808,397.131],[36.382,405.734],[39.187,411.696],[41.371,417.396]])
    put('tree',u,v,rand()*1.22,{height:10.779+rand()*2.238,meshSeat:true,
      wild:true,pine:true,bor:true,lean:-1.766+rand()*.719,step:.257,fenceWidth:.24});
  const plate={meshSeat:true,step:5.938,fenceWidth:1.524};
  put('spanBaySlabs',-10.253,418.71,-1.551,plate);
  put('spanBayTyre',8.186,399.667,1.89,{meshSeat:true});
  for(const [u,v] of [[5.315,388.142],[-2.706,389.341],[-10.872,387.631]])
    put('spanBayPeg',u,v,.42,{meshSeat:true});
  // The blue saloon stays in the same patch of grass in both street views.
  corner.car(5.354,-3.176,Math.PI+.018,'#4c708e','classic',
    {pineClassic:true,l:4.162,w:1.617,h:1.447,axles:[-1.144,1.278],pineBayCar:true});
  const fence=(x,z,X,Z,style,h)=>corner.fence('spanBayFence',x,z,X,Z,
    {style,height:h,fenceWidth:.081,meshSeat:true});
  fence(-6.451,-30.326,-6.167,-24.753,'picket',.927);
  fence(-6.167,-24.753,-6.232,-6.726,'low',.651);
  fence(-6.232,-6.726,-6.413,-1.49,'zinc',1.431);
  fence(-6.413,-1.49,-6.495,1.657,'gate',1.474);
  fence(-6.495,1.657,-6.735,11.44,'zinc',1.486);
  fence(-6.451,-30.326,-27.864,-30.616,'picket',.976);
  fence(-27.864,-30.616,-31.961,-21.652,'jade',1.413);
  fence(-31.961,-21.652,-33.822,-12.378,'picket',1.203);
  // Grass tufts at the foot of the pickets, broken up at the metal gate.
  for(let j=0;j<20;j++){
    const t=-29.672+j*2.081;
    if(t> -3&&t<1.835)continue;
    corner.put('titWestShishWeeds',-5.927,t,-Math.PI/2+.011,
      {step:2.315,depth:.575,height:.302+.124*Math.sin(j),skipBlock:true,meshSeat:true});
  }
  for(const [b,t,k] of [[-12.118,-28.237,1.469],[-13.581,-27.317,1.142],
    [-25.751,-18.201,1.671],[-15.46,-18.129,1.382],[-23.382,-29.288,1.139]])
    corner.put('bush',b,t,.81,{height:k,wild:true,bor:true,pineLane:true,meshSeat:true});
  corner.put('spanBayConcrete',-18.962,-31.383,.012,{step:5.106,fenceWidth:.226,meshSeat:true});
  corner.put('spanBayStubs',-9.246,6.263,.094,{step:.51,fenceWidth:.442,meshSeat:true});
  for(const [b,t,k] of [[-6.675,-20.47,1.46],[-7.131,-14.116,2.058],[-6.535,-10.511,2.727],[-6.63,-11.96,2.884],
    [-7.139,-8.81,2.483],[-6.631,-3.927,2.536],[-7.13,-2.372,2.82],[-6.861,-.862,3.286],[-6.799,1.364,2.896],
    [-6.861,6.386,2.862],[-7.316,7.823,2.236],[-7.234,9.331,2.114],
    [-24.814,-24.541,3.286],[-27.714,-21.453,3.628],[-29.281,-17.629,3.493]]){
    corner.put('spanBayVine',b,t,rand()*.428,{height:k,autumn:t> -4&&t<2.1,meshSeat:true});
  }
  corner.put('tree',-32.371,3.116,.114,{height:13.647,width:.535,wild:true,bank:true,meshSeat:true});
  for(let i=0;i<7;i++)corner.put('bush',-29.326-i*.281,-26.173+i*2.998,.176,
    {height:2.397+rand()*1.456,wild:true,bor:true,meshSeat:true});
}

function drawPineApproach(B,F,o,q,world){
  const {p,box,post,plane}=F,h=o.height,w=o.step,k=o.kind.slice(7);
  const brown='#605344',metal='#5a544c',green='#4a5844';
  const pipe=(a,b,r=.028,c=metal,t=r)=>B.rod(p(...a),p(...b),r,c,q?6:4,t);
  if(k==='Lamp'){
    post(0,-.165,0,.138,1.899,'#e1e0d2',.129,8);
    post(0,1.733,0,.129,6.293,'#8e8879',.086,8);
    if(q&&(o.dokStopLamp===5||o.dokStopLamp===6))
      drawDokKioskProp(B,F,o,q,world,'Ad');
    if(q&&o.dokStopLamp===4){
      const f=B.frame(...p(-.135,0,0),F.a-Math.PI/2);
      f.plane(0,1.248,0,.174,.322,'#eee8d4');
      for(const h of [1.459,1.411,1.367])f.plane(0,h,.009,.14,.023,'#635841');
      for(const h of [6.847,7.685])post(0,h,0,.116,.048,'#282826');
    }
    if(o.brace)pipe([.019,6.644,0],[1.618,-.18,1.436],.103,'#817f70',.142);
    pipe([0,7.817,0],[-1.171,8.295,0],.039);
    pipe([0,7.627,0],[-.038,7.954,0],.044);
    box(-1.28,8.203,0,.46,.108,.218,'#575a4f');
    box(-1.28,8.153,0,.38,.064,.186,'#e8e4d8');
    for(let i=0;i<3;i++){
      const y=6.911+.487*i;
      if(q){
        post(0,y-.102,0,.105,.052,metal);
        box(-.104,y-.02,0,.224,.036,.058,metal);
        post(-.167,y+.013,0,.043,.095,'#443a2c');
      }
      if(o.next){
        const [u,v]=o.next,a=world.surface(u,v);
        B.wire(p(-.167,y+.061),[u,a+y+.061,v],.557+.07*i,.013,'#454139',q?16:6);
      }
    }
  }else if(k==='Fence'){
    const pick=o.style==='picket',gate=o.style==='gate',low=o.style==='low',jade=o.style==='jade';
    const hue=jade?'#527f7d':low?'#817970':gate?'#9c9284':'#928e85';
    box(-w*.5,-.212,0,.085,h+.31,.096,pick?brown:'#694a3b');
    if(pick){
      for(const y of [.314,.733])box(0,y,-.021,w,.073,.043,'#645340');
      const n=q?Math.round(w/.148):7;
      for(let j=0;j<n;j++){
        const t=o.z+j*36.489,f=h+.041*Math.sin(t*.217)+.062*Math.cos(t);
        const x=((j+.5)/n-.5)*w;
        box(x,.064,.024,w/n*.697,f,.039,['#776452','#655845','#72644a'][j%3]);
        if(q>1)B.tri(p(x-.052,f+.063,.047),p(x+.051,f+.063,.047),p(x,f+.151,.047),brown,.97);
      }
      return;
    }
    const rust=low?'#5c3c2f':'#6d5647';
    box(0,-.047,0,w,h,.043,hue,'fluted');
    for(const y of [h-.075,.131])box(0,y,-.037,w,.054,.041,rust);
    if(q){
      box(-w*.49,-.06,.018,.039,h+.036,.033,rust);
      if(gate)for(const y of [.102,.783,h-.105])box(w/2-.117,y,.039,.127,.067,.05,metal);
      for(let i=0;i<9;i++){
        const u=Math.cos(.86*i+o.z);
        plane(u*w*.47,-.021,.024,.021+.049*Math.abs(u),.13+.176*Math.cos(i*.79)**2,'#766853');
      }
    }
  }else if(k==='Vine'){
    const n=q>1?13:q?7:4,c=o.autumn?['#d8ae5b','#ab9538','#a49f55','#879054']:
      h>2.42?['#93623b','#96512d','#5f6e3d','#816e44']:['#7d6a53','#845341','#658246','#9b6b46'];
    for(let i=0;i<n;i++){
      const a=i*2.39+o.x,w=h*(.123+.186*Math.sin(i*3.1145)**2);
      const x=w*Math.sin(a),z=w*Math.cos(a),y=h*(.415+.436*Math.sin(a*1.1)**2);
      pipe([.1*x,-.128,z*.2],[x,y,z],.022,'#584134',.009);
      const [U,H,V]=p(x,y,z),L=h*(i%3?.48:.723);
      B.tree(10,U,H-.76*L,V,L,a,c[i%4],1.213);
      if(q>1)B.tree(10,U,H-.794*L,V,L,a+1.546,c[(i+2)%4],.955);
    }
  }else if(k==='Stubs'){
    const trunk='#453935';
    pipe([0,-.13,0],[.21,4.213,0],.313,trunk,.215);
    for(const dir of [-1,1]){
      const x=dir*.943-.118;
      pipe([0,3.664,0],[x,8.11,.449*dir],.196,trunk,.101);
      if(q)for(let i=0;i<8;i++){
        const v=4.326+i*.466,u=(v-3.66)/4.43;
        pipe([u*x,v,.449*dir*u],[x*u+.36*(i%2?1:-1),v+.131,.449*dir*u+.179],.044,trunk,.022);
      }
    }
    B.tree(10,o.x,p(0,2.573)[1],o.z,3.779,.24,'#705644',.486);
  }else if(k==='Tyre'){
    for(let i=0;i<12;i++){
      const pt=t=>[.284*Math.sin(t*Math.PI/12),.284*Math.cos(t*Math.PI/12),0];
      pipe(pt(i-6),pt(i-5),.087,'#282726');
    }
  }else if(k==='Slabs'){
    for(let i=0;i<5;i++){
      box(0,i*.264-.057,0,w,.216,1.556,i%2?'#7c766c':'#a7a194');
      for(const dir of [-1,1])box(dir*2.128,i*.264+.16,0,.133,.05,1.321,brown);
      if(q)for(let j=0;j<11;j++)box((j-5)*.51,i*.264+.118,.765,.179,.048,.053,'#514c43');
    }
  }else if(k==='Concrete'){
    box(0,-.093,0,w,.351,.238,'#c7c2b5');
    box(.312,.248,0,w-.953,.195,.207,'#b3ada3');
  }else if(k==='Peg'){
    post(0,-.18,0,.072,.647,'#6e5946',.064);
  }
}

// The long five-window flank looks down the road to the overpass.
// The shorter gable with two windows faces the inside of the curve.
// A lower lean-to fills the step in the rear footprint.
function drawPineGable(B,world,h,q){
  const ring=h.p;
  const [x,z]=[ring[10],ring[11]],[X,Z]=[ring[8],ring[9]];
  const angle=Math.atan2(Z-z,x-X),width=Math.hypot(X-x,Z-z);
  const midX=(x+X)/2,midZ=(z+Z)/2;
  const D=Math.hypot(x-ring[0],z-ring[1]);
  const base=world.surface(midX,midZ),H=3.462,W=width/2,peak=H+2.907;
  const F=B.frame(midX,base,midZ,angle),{box,p,post}=F;
  const main='#d9cfb0',red='#a06948',slate='#716e63',edge='#48443a',blue='#6c9b9e';
  const face=(x,z,a)=>{
    const [u,y,v]=p(x,0,z);
    return B.frame(u,y,v,angle+a);
  };
  const top=(w,d)=>p(w,peak-Math.abs(w)*2.907/W,d);
  function wall(f,L,trim=true){
    const {plane,box}=f;
    box(0,-1.318,-.06,L,1.874,.119,'#725742');
    if(!q)plane(0,.499,0,L,H-.492,main);
    else for(let j=0;j<3;j++){
      const n=Math.ceil(L/3.2);
      for(let i=0;i<n;i++)
        plane(L*((i+.5)/n-.5),.5+j*.988,.001,L/n+.002,.992,main,'whitewash');
    }
    if(trim)for(const y of [1.046,3.126])plane(0,y,.008,L,.103,red,'whitewash');
    box(0,H-.109,0,L,.106,.065,'#b1aa8c');
  }
  function sash(f,x,i){
    const {box,plane}=f,y=1.106,A=i%3===0?1.13:1.074;
    const frame=i%2?'#ddd7c8':'#d0d5c7';
    plane(x,y-.073,.014,A+.244,2.049,'#5d655b');
    box(x,y,.03,A+.172,1.844,.039,blue);
    plane(x,y+.051,.054,A,1.704,i===0?'#697370':i%3?'#3e504d':'#526265');
    if(q){
      plane(x,y+.068,.056,A-.087,1.361,i===0?'#87877c':i%2?'#67695e':'#586265');
      for(const d of [-1,1]){
        box(x+d*(A/2+.088),y-.046,.063,.078,1.932,.061,'#739b9d');
        box(x+d*(A/2-.022),y+.036,.074,.045,1.787,.042,frame);
      }
      box(x,y+.034,.074,.053,i%2?1.753:1.246,.041,frame);
      if(!(i%2))box(x-.212,y+1.31,.074,.043,.481,.042,frame);
      box(x,y+1.286,.073,A,.053,.044,frame);
      box(x,y+.034,.074,A,.076,.064,frame);
      box(x,y+1.766,.069,A,.053,.048,frame);
      box(x,y-.117,.074,A+.367,.115,.203,'#5a8185');
      box(x,y+1.922,.083,A+.48,.096,.219,'#4e7074');
    }
    box(x,y+1.804,.068,A+.306,.13,.177,'#719ca0');
    box(x,y-.029,.089,A+.267,.055,.254,'#a1aca2');
  }
  const side=face(W,-D/2,Math.PI/2),back=face(0,-D,Math.PI);
  wall(F,width);wall(side,D);wall(back,width);wall(face(-W,-D/2,-Math.PI/2),D,false);
  sash(F,-1.967,1);sash(F,1.974,0);
  for(const [i,t] of [1.697,4.217,6.949,10.501,13.119].entries())sash(side,t-D/2,i+2);
  if(q)for(const x of [-1.94,1.94])sash(back,x,1);
  for(const g of [F,back]){
    const pt=(x,y)=>g.p(x,y,.002);
    B.tri(pt(-W,H-.032),pt(W,H-.032),pt(0,peak+.024),main,.95);
    if(q){
      for(let j=0;j<32;j++){
        const w=W*(1-j/32),u=W*(1-(j+1)/32),y=H+j*2.907/32;
        B.quad(g.p(-w,y,.008),g.p(w,y,.008),g.p(u,y+.091,.008),g.p(-u,y+.091,.008),'#d0c8b3','',.955);
        g.plane(0,y,.011,w*2,.006,'#978b7a');
        if(q>1)for(let i=-Math.floor(u/.263);i<Math.floor(u/.263);i++)
          g.plane(.263*(i+.48*(j%2)),y,.012,.007,.091,'#9b9383');
      }
    }
    g.box(0,3.736,.021,.987,1.364,.02,'#4b4534');
    for(let i=0;i<6;i++)g.box(.152*(i-2.5),3.807,.042,.148,1.211,.045,
      i%3?'#888676':'#706f60');
    g.box(0,3.692,.051,1.077,.091,.147,edge);
  }
  if(q)for(let i=0;i<6;i++){
    F.plane(2.038+i*.132,3.432+i*.089,.016,.139,.032,'#6a5645');
    F.plane(2.104+i*.132,3.433+i*.089,.016,.012,.094,'#6a5645');
  }
  for(const dir of [-1,1]){
    const x=(W+.322)*dir;
    B.quad(top(0,-D-.313),top(x,-D-.313),top(x,.306),top(0,.306),slate,'',dir>0?1.037:.835);
    for(const z of [.29,-D-.301])B.rod(top(0,z),top(x,z),.086,edge,q?6:4);
    B.rod(top(x,-D-.306),top(x,.302),.063,edge);
    if(q){
      for(let j=0;j<63;j++){
        const z=.257-j*(D+.553)/63;
        B.rod(top(0,z),top(x,z),.032,j%2?'#878475':'#807c6d',4);
      }
      for(let j=1;j<=3;j++)B.rod(top(x*j/4,-D-.3),top(x*j/4,.296),.021,'#5e5c4e',4);
    }
  }
  B.rod(top(0,-D-.381),top(0,.36),.104,'#676357');
  post(.312,peak-.43,-2.841,.029,4.679,'#4e4b46',.015,6);
  for(let i=0;i<4;i++)box(.312,peak+3.803+i*.115,-2.841,.351,.023,.027,edge);
  box(-2.506,H+.209,-2.852,.772,1.966,.671,'#8e6241','brick');
  box(-2.506,H+2.101,-2.852,.899,.107,.812,edge);
  post(-2.496,H+2.14,-2.87,.137,.474,edge);
  box(-W-1.534,-1.278,-D+3.114,3.093,4.095,6.238,'#ada286','sidings');
  box(-W-1.538,2.77,-D+3.114,3.381,.104,6.56,'#5e5946');
}

function paintPineApproach(g,q,near){
  if(!near(11,333,121))return;
  const {stroke,path,fill,line}=pineRoadPaint(g);
  const axis=pineBayAxis;
  for(const d of [-1,1]){
    line(axis,247.894,447.91,d*4.169,1.377,'#9583697d');
    line(axis,259.044,446.872,d*3.962,.72,'#99846f7d');
    line(axis,240.235,444.174,d*3.655,.194,'#5e4d426f',[3.557,.248,1.283,.072]);
    if(q){
      line(axis,257.661,352.331,d*3.799,.13,'#c7af928e',[1.131,.371,.244,.079,1.361,.07]);
      line(axis,278.966,445.481,d*3.34,.384,'#4e473c22');
    }
  }
  const front=[...path(axis,234,447.172,-3.622),...path(axis,234,447.172,3.643).reverse()];
  const tint=g.createLinearGradient(0,234,0,447);
  for(const [t,col] of [[0,'#90857900'],[.129,'#96897c65'],[.851,'#9b8e816e'],[1,'#968d8200']])
    tint.addColorStop(t,col);
  fill(front,tint);
  g.lineCap='butt';
  // Traces of the broken centre line vanish before the first street light.
  line(axis,246.123,312.487,.073,.096,'#d7cdb83b',[2.711,1.243]);
  if(q){
    line(axis,250.063,307.431,.087,.044,'#baae9b7a',[.441,.183,.659,.055,.612,.17]);
    const patch=[axis(271.556,.481),axis(271.887,1.217),axis(271.681,2.139),
      axis(271.984,2.418),axis(272.211,1.832),axis(272.069,.766)];
    stroke([axis(271.159,-.035),...patch,axis(271.554,3.653)],.106,'#4739307a');
    fill(patch,'#3f362e');
    stroke([patch[1],patch[2],patch[3]],.078,'#77685e');
    for(let i=0;i<4;i++){
      const v=293+i*19.117;
      stroke([axis(v+.322,-3.527),axis(v,-1.815),axis(v+.064,-.69),
        axis(v+.014,.961),axis(v-.264,3.457)],.028,'#4439338b');
    }
    const split=[axis(380.45,.117),axis(384.093,-.012),axis(386.224,.146),axis(389.28,.162),
      axis(393.235,.144),axis(397.726,.213),axis(398.731,.037),axis(405.43,-.124),axis(412.84,-.082)];
    stroke(split,.072,'#44393680');
    stroke(split.slice(2,7),.184,'#3834335e',[2.426,.524,.793,.172]);
  }
  let seed=384815;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  function ruts(points,fill,side,dust){
    const t=points===pineBayGrove;
    g.save();
    const clipped=path(axis,380.4,457.9,t?3.622:-3.619);
    g.beginPath();
    for(let i=0;i<clipped.length;i++){
      if(i)g.lineTo(...clipped[i]);else g.moveTo(...clipped[i]);
    }
    const edge=t?91:-18;
    g.lineTo(edge,457.9);g.lineTo(edge,380.4);g.closePath();g.clip();
    const fade=g.createLinearGradient(...points[0],...points.at(-1));
    fade.addColorStop(0,'#705a4235');fade.addColorStop(.24,dust);
    fade.addColorStop(.76,dust);fade.addColorStop(1,'#72503a59');
    stroke(points,3.829,fade);
    stroke(points,3.072,fill);
    for(const d of [-1,1]){
      const mark=points.map(([u,v],i)=>{
        const [l,b]=points[Math.max(0,i-1)], [r,f]=points[Math.min(points.length-1,i+1)];
        const h=d*(.779+.042*rand())/Math.hypot(f-b,r-l);
        return [u+(f-b)*h,v-(r-l)*h];
      });
      stroke(mark,.689,side);
      stroke(mark,.126,'#392c2074',[1.093,.165,2.476,.355]);
      if(q)stroke(mark,.355,'#20191536',[.041,.055,.089,.073]);
    }
    if(q)for(let i=0;i<2037;i++){
      const j=1+Math.floor(rand()*(points.length-1)),[x,y]=points[j-1],r=rand();
      const [u,v]=points[j];
      g.fillStyle=t?i%2?'#7b695467':'#2e241a88':i%4?'#5d4c345a':'#d7c6ae65';
      g.fillRect(x+(u-x)*r+rand()*3.05-1.534,y+(v-y)*r+rand()*3.31-1.713,.033+rand()*.193,.048+rand()*.197);
    }
    g.restore();
  }
  if(near(11,397,59)){
    const outer=[...pineBayNearWillow,...path(axis,364.55,401.997,-3.588).reverse()];
    stroke(pineBayNearWillow.slice(1,-1),1.28,'#69553a8b');
    fill(outer,'#898075');
    g.save();g.clip();
    for(let j=0;j<4;j++)line(axis,364.728,401.825,-4.264-j*.684,.354,'#50443957');
    if(q)for(let i=0;i<8617;i++){
      g.fillStyle=['#594d424a','#3e312861','#d3c7b458'][i%3];
      g.fillRect(-1.3+rand()*19.723,365.871+rand()*36,.051+rand()*.227,.083+rand()*.287);
    }
    g.restore();
    g.lineCap='round';
    fill([[-9.961,389.929],[4.835,391.673],[8.142,398.356],[4.288,404.081],
      [-3.974,411.396],[-5.336,406.101]],'#594431a1');
    stroke(pineBayWalking,.787,'#5e4732b9');
    stroke(pineBayWalking,.491,'#b4a186');
    stroke(pineBayWalking,.284,'#cebda187');
    ruts(pineBayWheel,'#988973','#beae9368','#70634897');
    ruts(pineBayGrove,'#67523dde','#3b3027a5','#5850317e');
    const strip=[axis(405.621,4.27),axis(414.23,4.693),axis(421.915,5.267),
      axis(426.638,5.23),axis(438.31,4.67),axis(445.088,4.374)];
    stroke(strip,2.378,'#93785d72');
    stroke(strip,1.972,'#74655593');
    if(q)for(let i=0;i<1490;i++){
      const [u,v]=axis(404.8+rand()*37.4,3.731+rand()*1.784);
      g.fillStyle=i%2?'#c5aa8581':'#4c4136a7';
      g.fillRect(u,v,.048+rand()*.266,.051+rand()*.175);
    }
    g.lineCap='butt';
    // Smaller scuffs cross the edge of the road before the tyre grooves branch.
    if(q){
      for(const d of [-1,1]){
        for(let i=0;i<640;i++){
          const [u,v]=axis(387.47+rand()*19.805,d*(3.52+rand()*.834));
          g.fillStyle=i%2?'#39302255':'#cab1934c';
          g.fillRect(u,v,.01+rand()*.183,.023+rand()*.153);
        }
      }
      g.save();g.translate(36.5,426.6);g.rotate(-.541);
      for(let j=0;j<5;j++){
        const color=j%2?'#56452a4a':'#5f503445';
        stroke([[-7.34-j*.985,-29.217],[-7.245-j*.985,-14.15]],.687,color);
      }
      for(let i=0;i<700;i++){
        const u=-5.219-rand()*2.13,v=-31.788+rand()*43.67;
        g.fillStyle=i%2?'#59462759':'#a0934a73';
        g.fillRect(u,v,.119+rand()*.192,.131+rand()*.285);
      }
      g.restore();
    }
    // The parking patch does not extend into the forest track.
    for(const [u,v,r,l] of [[39.289,420.992,1.748,2.614],[7.648,383.266,.31,.674]]){
      g.beginPath();g.ellipse(u,v,r,l,-.54,0,2*Math.PI);
      g.fillStyle='#322d2349';g.fill();
    }
  }
  for(const area of pineBayExtraPools)if(near(...area.slice(0,2),3.7))wetPineRut(g,...area);
}

function drawPineBayWillow(B,F,o,h,q){
  const pt=F.p,origin=pt(0,0),trunk='#554d38';
  const leaves=['#68804f','#788a54','#576d3e','#859056','#637c46'];
  const n=q>1?39:q?28:15;
  B.rod(pt(.09,-.18,.13),pt(-.111,h*.59,.156),.249,trunk,7,.124);
  for(let i=0;i<n;i++){
    const t=i*2.39,x=Math.cos(t),z=Math.sin(t);
    const r=(.233+.13*(1+Math.cos(t*3.747)))*h;
    const high=h*(.84+.155*Math.cos(1.3*t)),low=.072+.33*(1+Math.cos(1.739*t));
    const stem=pt(x*r*.291,.788*high,z*r*.291),arch=pt(x*r*.688,high*.912,z*r*.688);
    const end=pt(x*r,high*.796,z*r);
    if(q&&i<23){
      B.rod(pt(-.078,h*.266,.083),stem,.081,trunk,4,.034);
      B.rod(stem,arch,.042,trunk,4,.025);
      B.rod(arch,end,.027,'#747849',4,.012);
    }
    const shade=leaves[i%leaves.length];
    B.tree(10,arch[0],arch[1]-high*.312,arch[2],.423*high,t,shade,1.082);
    const len=end[1]-origin[1]-low+.4;
    for(let j=0;j<(q?2:1);j++){
      const a=t+1.352*j;
      const X=end[0]+x*j*.136,Z=end[2]+z*j*.16;
      B.tree(10,X,origin[1]+low-.38,Z,len,a,shade,.29+.053*j);
      if(q>1)B.rod(end,[X,origin[1]+low+.461,Z],.015,'#5d6c3f',3,.004);
    }
  }
}
