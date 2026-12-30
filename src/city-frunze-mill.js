'use strict';

// Frunze between the two forecourts and the crossing at Lenina.
function detailFrunzeMill({model,site,grades,stairs}){
  const street=site(...frunzeEastOrigin),{put,car,fence,row,poly,rect}=street;
  const front=(id,i)=>streetFront(site,id,i),A=Math.PI/2;
  const registry=front(160393856,5),mid=registry.length/2;
  model(160393856,{frMill:'registry',color:'#e4e0d0',front:5,flatRoof:true,noChimney:true,
    floors:1,floorHeight:4.811,roof:'#898d86',sill:levelFront(registry,grades,mid+.34,-20.56,5.617,3.54)});
  registry.rect('pavers',0,-.08,registry.length,6.53);
  // The left flight continues through three more steps to the doors.
  // Both parts share a landing along the full length of the building.
  const entrance=3.685,run=1.469,depth=3.873,rise=.614;
  const lower=[[0,0],[run,rise],[depth+.115,rise]];
  const upper=[[0,0],[run,rise],[1.952,rise],[2.837,1.041],[depth+.115,1.041]];
  for(const [l,r,profile] of [[.013,1.785,lower],[1.785,5.585,upper],[5.585,registry.length-.014,lower]]){
    const u=(l+r)/2,half=(r-l)/2,anchor=registry.point(u,depth);
    stairs.push({x:anchor[0],z:anchor[1],a:registry.a+Math.PI,anchor,half,profile});
    registry.put('shopStairs',u,depth,Math.PI,{half,profile,counts:profile===upper?[4,1,3,1]:[4,1],rails:[]});
  }
  registry.put('fmFlag',entrance,1.38,0);
  // Only the first storey projects. Its doors and piers stop the player
  // at the top step, before the cadastral wall behind the porch.
  for(const [l,r,d] of [[.031,2.127,1.115],[2.127,5.243,.294],[5.243,registry.length-.031,1.115]])
    registry.put('fmJamb',(l+r)/2,(d+.027)/2,0,{step:r-l,fenceWidth:d-.027});
  // Step out onto the pavement from the narrow addition under the loggias.
  const block=front(160468996,0),door=block.length-12.879;
  block.rect('pavers',door-4.047,-.078,door+6.486,5.729);
  raisedShop(block,stairs,door,.473,3,1.13,1.509,{rails:[]});
  block.put('fmJamb',door+1.48,.526,0,{step:11.068,fenceWidth:1.011});
  for(const [l,r] of [[279.019,285.651],[288.588,299.551]]){
    fence('fmRailing',l,-32.047,r,-32.101,{fenceWidth:.085});
  }
  put('fmBoard',284.432,-31.906,.016,{step:1.47,fenceWidth:.118});
  put('fmBoard',296.972,-31.876,.021,{step:1.54,fenceWidth:.118,blue:true});

  // The seven angled bays are all in front of the steps, with a large
  // free space near the entrance. The four others are *along* the drive.
  poly('parking',[300.32,-20.64],[301.847,-26.817],[304.002,-28.35],[324.134,-28.41],
    [326.443,-27.161],[328.641,-23.22],[329.75,-19.497]);
  poly('parking',[324.494,-36.185],[324.417,-59.638],[330.299,-60.241],[329.844,-35.665]);
  for(const t of [
    [303.073,-24.737,.121,'#cdcfce'],[308.896,-24.992,3.105,'#48403e'],
    [311.719,-24.893,3.159,'#43444b','hatch'],[314.24,-24.806,-.097,'#a94839','classic'],
    [316.859,-24.913,3.148,'#661e31','classic'],[319.763,-24.575,.086,'#a73731','classicRack'],
    [323.107,-24.491,.615,'#262831','hatch'],[326.114,-38.755,3.075,'#324636','jeep'],
    [326.36,-45.273,-.049,'#dcdcd7','boxVan',{cab:'#22416c',fairing:true}],[326.743,-51.862,3.102,'#b3b0a7'],
    [327.077,-56.911,-.063,'#404143']])car(...t);
  row('vergeGrass',334.862,-32.353,354.21,-25.393,.653,{height:.211});
  for(const [u,v,h] of [[237.775,-26.519,9.694],[244.21,-26.114,10.43],
    [251.178,-26.23,9.843],[257.612,-25.535,10.52],[274.622,-25.719,9.059],
    [324.431,-31.043,5.12],[336.7,-47.067,7.357],[350.947,-39.153,8.902],[354.639,-35.211,10.44]])
    put('tree',u,v,u*.82,{height:h});
  for(const [l,b,r,f,h] of [[234,-24.16,245.5,-24.239,1.4],[258.18,-29.3,263.82,-29.215,1.31],
    [268.997,-24.326,270.437,-24.313,1.575],[277.61,-26.277,279.52,-25.53,1.681],
    [333.67,-49.74,334.84,-55.15,1.431],[356.8,-42.406,357.26,-52.322,1.962]])
    row('bush',l,b,r,f,2.24,{wild:true,height:h});
  put('pole',323.388,-30.12,-.037);
  row('vergeGrass',243.087,-22.77,263.781,-22.647,1.836,{height:.323});
  row('vergeGrass',278.394,-22.634,300.28,-22.831,1.22,{height:.312});

  const lodge=front(358372023,2);
  model(358372023,{frMill:'lodge',floors:1,floorHeight:4.705,front:2,ridge:2,
    shape:'gabled',noChimney:true,pitch:1.796,roof:'#3f66a6',color:'#eae9dd',
    sill:levelFront(lodge,grades,12.112,-9.6,1.72,4.118)});
  // At the east end both approaches go round the small planted island.
  // Cars present only in a running lane are intentionally left out.
  poly('parking',[231.1,-3.047],[237.713,-3.513],[238.109,-12.97],[242.674,-13.341],
    [243.638,-5.586],[248.474,-5.672],[249.54,-13.68],[254.31,-13.125],
    [259.423,-5.001],[259.736,8.33],[231.477,10.294]);
  for(const t of [[234.485,-2.14,A+.117,'#7c8868','hatch'],[234.603,.559,A-.104,'#65867e','hatch'],
    [235.782,8.111,3.191,'#652335','classic'],[238.697,8.299,-.01,'#dedfd9'],
    [257.241,4.837,A-.024,'#c7c7c3'],[256.676,.016,A+.046,'#24416a','classic']])car(...t);
  // Face the cast diamonds towards the street and keep the pipe on
  // the inside of the perimeter, also around the return at the lodge.
  const boundary=(l,b,r,f)=>fence('dairyWall',r,f,l,b,{wire:true,triple:true,fenceWidth:.21});
  boundary(231.742,11.413,252.639,11.275);
  boundary(231.742,11.413,231.925,28.864);
  boundary(259.245,11.306,259.463,9.744);
  boundary(283.609,1.238,283.803,-4.94);
  boundary(283.803,-4.94,334.36,-5.198);
  put('tree',258.694,-3.163,.674,{height:11.612});
  put('tree',231.976,8.934,1.683,{height:8.432});
  put('fmCow',246.06,-8.347,Math.PI,{step:1.836,fenceWidth:.78});
  put('fmRestrict',246.799,-6.27,Math.PI-.334);
  put('fmVat',241.168,13.964,.025,{step:7.294,fenceWidth:3.774});
  put('fmTank',250.441,14.317,.077,{step:3.671,fenceWidth:3.511});
  put('fmReservoir',292.3,4.064,.04,{step:9.101,fenceWidth:4.072});
  put('fmManifold',336.731,3.526,Math.PI+.032);
  const u=234.348,v=-9.979;
  put('frStay',u,v,.131);put('pole',u,v,Math.PI+.018,{next:street.point(270.684,-11.351)});
  row('vergeGrass',260.333,-12.453,287.58,-12.067,1.422,{height:.271});
  row('vergeGrass',315.64,-11.933,346.701,-11.24,2.116,{height:.254});
  put('fmYield',368.567,-11.492,-A-.018);
  rect('pavers',356.672,-12.262,360.348,-7.282);
}


function drawFrunzeParapet(F,L,H,end,section){
  const {box,post}=F,c='#696865',count=Math.round(L/1.94);
  for(const y of [.182,.473])box(0,H+y,-.194,L,.027,.039,c);
  for(let n=0;n<count;n++)post(-L/2+(n+.5)*L/count,H,-.194,.024,.502,c,.024,4);
  if(end)return;
  if(section!==3){
    box(1.411,H-.041,-4.13,2.597,.676,1.276,'#b3a68e');
    box(1.411,H+.56,-4.13,2.734,.119,1.396,'#5a534c');
    box(1.411,H+.669,-4.13,3.456,.09,1.884,'#484745');
  }
  if(section%3===0){
    post(-4.3,H,-.837,.029,1.83,'#565552');
    for(let i=0;i<5;i++)box(-4.3+i*.146-.32,H+1.732,-.837,.022,.023,1.24-.166*i,'#585751');
  }
}

function drawFrunzeClinic(B,F,L,bottom,q){
  const {box,plane,p}=F,red='#b43840',cap='#863033';
  const w=L/6,x=L/2-12.879,l=x-4.117,r=-L/2+4*w,mid=(l+r)/2;
  box(mid,bottom,.482,r-l,.515-bottom,.979,'#99594b');
  box(mid,.511,.478,r-l,2.943,.971,'#e3ceaa','ceramic');
  box(mid,3.417,.553,r-l+.094,.419,1.271,red);
  box(mid,3.829,.614,r-l+.184,.099,1.322,cap);
  for(const offset of [-2.793,2.493,5.403]){
    const u=x+offset;
    box(u,1.22,.995,1.411,1.942,.206,'#e9e4d7');
    plane(u,1.282,1.112,1.27,1.813,'white','window0');
    if(q)plane(u,1.303,1.136,1.226,1.776,'white','grille');
    box(u,1.209,1.09,1.517,.077,.247,'#a69b90');
  }
  box(x,.457,1.058,1.568,2.471,.215,'#763f38');
  plane(x,.511,1.174,1.446,2.364,'#583834');
  for(const d of [-1,1]){
    B.quad(p(x,3.37,1.004),p(x+d*1.548,2.904,1.004),p(x+d*1.548,2.904,2.536),p(x,3.37,2.536),red,'',d>0?1.12:.9);
    B.tri(p(x,3.34,2.531),p(x,2.895,2.531),p(x+d*1.545,2.895,2.531),cap,1);
    B.rod(p(x,3.369,2.555),p(x+d*1.561,2.902,2.555),.058,red,4);
    B.rod(p(x+d*1.135,2.881,2.32),p(x+d*.813,1.97,1.16),.048,cap,4);
  }
  box(x,2.863,2.544,3.115,.085,.098,'#b2544a');
  const gold='#eac776';
  for(const d of [-1,1]){
    let a=p(x,3.133,2.589);
    for(const [u,y] of [[.084,3.208],[.202,3.16],[.197,3.079],[0,2.95]]){
      const b=p(x+d*u,y,2.589);B.rod(a,b,.018,gold,4);a=b;
    }
  }
  plane(x,3.056,2.615,.139,.032,gold);plane(x,3.011,2.618,.032,.123,gold);
  plane(x-2.048,3.486,1.217,3.536,.496,'white','медицинский центр');
  plane(x+2.942,3.456,1.223,3.485,.557,'white','ЗДОРОВЬЕ');
  if(q){
    const pts=[[-.074,3.712],[.157,3.712],[.316,3.889],[.456,3.521],[.569,4.087],[.728,3.724],[1.025,3.724]];
    for(let i=1;i<pts.length;i++)B.rod(p(x+pts[i-1][0],pts[i-1][1],1.22),p(x+pts[i][0],pts[i][1],1.22),.032,'#503737');
    for(let i=0;i<32;i++)plane(x,.531+i*.072,1.181,1.421,.012,'#392525');
    box(x-3.579,3.102,1.118,.818,.452,.533,'white','ac');
  }
  plane(r+.712,3.347,.21,1.073,.658,'white','blueTab8');
}

function drawFrunzeMillFace(B,F,i,L,H,bottom,q,m){
  const {box,p,plane,post}=F,R=L*.5;
  const white='#ede9d9',panel='#d7d2c4',dark='#62645f',blue='#6a9ebb';
  if(m.frMill==='registry'){
    if(i===4)return true; // shared wall with the five-storey building
    plane(0,bottom,.053,L,.611-bottom,'#a08172');
    box(0,H-.145,.147,L+.143,.214,.435,panel);
    if(i!==5){
      if(i===1)for(let k=-2;k<=2;k++)
        plane(k*3.612,1.43,.07,1.506,1.922,'white',k===2?'grille':'window4');
      return true;
    }
    const x=-R+3.685,start=-R+7.019,end=R-.593;
    box(x,3.829,.473,6.927,H-3.833,1.043,white);
    for(const d of [-1,1])box(x+d*2.519,.613,.473,1.889,3.217,1.043,white);
    box(x,1.006,.179,3.161,2.911,.216,'#8e928b');
    for(let k=-1;k<=1;k++){
      plane(x+k*.983,1.036,.302,.983,2.524,'white','door');
      plane(x+k*.983,3.56,.305,.968,.281,'#4e6468');
    }
    for(const d of [-1,1])box(x+d*1.673,.623,1.04,.271,3.433,.449,white);
    box(x,3.882,1.343,4.358,.23,1.259,'#bbb7ab');
    box(x-2.354,2.095,1.031,.81,.618,.061,'#9b3931');
    if(q)for(let k=0;k<4;k++)plane(x-2.354,2.258+k*.073,1.079,.508-k*.036,.018,'#d7c58c');
    const w=(end-start)/4;
    for(let k=0;k<4;k++){
      const u=start+(k+.5)*w;
      box(u,.601,.354,w,3.583,.737,'#cac9bd');
      box(u,1.024,.731,2.858,2.994,.133,white);
      plane(u,1.104,.815,2.713,2.812,'#596867');
      if(q){
        for(const [v,ww] of [[-.926,.767],[.414,1.841]]){
          plane(u+v,1.148,.824,ww,1.901,k%2?'#475d5b':'#596d67');
          plane(u+v,3.143,.824,ww,.763,'#748487');
          plane(u+v,3.056,.839,ww,.083,white);
          plane(u+v,1.819,.84,ww,.042,'#94a59d');
          if(k%3)for(let t=0;t<6;t++)plane(u+v+ww*((t+.5)/6-.5),1.142,.846,.037,1.905,'#738e82');
        }
        box(u-.527,1.104,.84,.082,2.792,.049,white);
      }
      box(u,.965,.832,2.934,.095,.284,white);
    }
    for(let k=0;k<=4;k++)box(start+w*k,.568,.645,.647,3.94,1.283,white);
    box((end+start)/2,H-.753,.693,L-6.176,.762,1.429,'#ebe6d9');
    box(0,H-.072,.631,L+.212,.134,1.745,white);
    return true;
  }
  if(m.frMill==='lodge'){
    const c='#6995ac';
    plane(0,bottom,.065,L,.618-bottom,c);
    plane(0,.614,.062,L,H-.614,white,'brick');
    box(0,H-.265,.117,L+.254,.262,.241,'#385b8a');
    box(0,.606,.158,L,.095,.242,'#9bb8c5');
    const count=i===2?6:i===0?5:i===3?3:i===1?2:0;
    for(let k=0;k<count;k++){
      const side=i===2?(k<3?-1:1):0,u=(k+.5)*L/count-R+.172*side;
      if(i===3&&k===1){
        plane(u,.076,.131,1.57,2.545,'white','door');
        box(u,2.623,.603,2.271,.154,1.351,'#406995');
        continue;
      }
      box(u,1.355,.101,1.669,2.161,.123,'#d5d3ca');
      plane(u,1.436,.169,1.456,1.976,'white','window0');
      box(u,1.297,.166,1.745,.08,.276,c);
      if(q&&i===2&&(k===0||k===5))box(u-side*.891,3.651,.348,.881,.568,.624,'white','ac');
    }
    for(const u of i===2?[-R+.14,0,R-.14]:[-R+.139,R-.14]){
      box(u,.542,.119,.292,H-.702,.219,'#8cabb7');
      if(q)post(u+.085,-.073,.249,.073,H+.048,'#82878a');
    }
    return true;
  }
  if(m.frMill==='works'){
    // This return faces the stop on Lenina. The boiler room is low and
    // white, with a gable peeking over the pipes alongside the chimney.
    if(i===7){
      const h=H-1.026;
      box(0,.27,.11,L,4.052,.249,'#ece8dc');
      plane(0,4.314,.243,L,H-4.314,'#e1ddce');
      B.tri(p(-R,H-.077,.239),p(R,H-.077,.239),p(.19,H+1.509,.239),'#d7d4ca',1);
      for(const d of [-1,1]){
        B.quad(p(d*(R+.268),H-.076,-14.971),p(.19,H+1.523,-14.971),p(.19,H+1.523,.53),p(d*(R+.268),H-.076,.53),
          '#a3a39c','',d>0?.947:1.035);
        B.rod(p(.19,H+1.51,.534),p(d*(R+.33),H-.064,.534),.095,'#777471',4);
      }
      for(let j=0;j<5;j++){
        const u=(j-2.117)*3.932;
        plane(u,1.238,.274,2.104,2.917,'#9bafb4','window'+j);
        if(q)plane(u,1.317,.28,2.035,2.815,'white','grille');
        box(u,.998,.311,2.277,.179,.438,white);
      }
      for(let j=0;j<3;j++){
        const y=4.616+j*.449,z=.73+j*.316;
        B.rod(p(-R,y,z),p(R+2.403,y,z),.082+j*.039,j===0?'#976f32':'#868b88');
        post(-6.631+j*.617,.227,z,.113,y+.03,'#54789a');
      }
      if(q)box(0,h,.284,L+.064,.087,.168,white);
      return true;
    }
    if(i!==8&&i!==9&&i!==10)return false;
    const main=i===9,ht=H+2.376,n=main?3:i===8?1:2,w=L/n;
    if(main){
      box(0,H-.061,-4.062,L,2.438,8.126,blue);
      box(0,ht-.228,-4.06,L+.403,.287,8.57,'#5988a2');
      for(const d of [-1,1]){
        const u=d*4.628;
        post(u,ht,-2.371,1.212,1.438,'#7c9580',1.208,14);
        post(u,ht+1.429,-2.371,1.274,.115,'#627c71',.049,14);
        post(u,ht+1.506,-2.371,.097,.313,dark);
        if(q)for(let j=0;j<8;j++){
          const a=j*Math.PI/4;
          post(u+Math.cos(a)*1.206,ht,-2.371+1.206*Math.sin(a),.037,1.497,'#547567',.04,4);
        }
      }
    }
    const hh=main?ht:i===10?H:ht;
    plane(0,bottom,.069,L,hh-bottom,blue);
    box(0,hh-.317,.134,L+.119,.207,.377,'#58859c');
    box(0,hh-1.19,.088,L+.116,.135,.205,'#487894');
    for(let k=0;k<n;k++){
      const u=(k+.5)*w-R,W=Math.min(4.843,w-1.286),base=1.581,h=hh-3.323;
      box(u,base-.132,.109,W+.25,h+.264,.203,'#c8c0ab');
      plane(u,base,.222,W,h,'#566d7a');
      if(q){
        for(let x=0;x<8;x++)for(let y=0;y<8;y++){
          const choice=(k*41+x*13+y*x*3+33*y)%7,c=['#576c76','#496270','#506674','#6a7d80','#6e7c7d','#52636a','#4d6164'][choice];
          plane(u+W*((x+.5)/8-.5),base+y*h/8,.225,W/8-.015,h/8-.019,c);
        }
        for(let j=1;j<8;j++){
          box(u+(j-4)*W/8,base,.236,.055,h,.056,'#c7c1af');
          box(u,base+j*h/8,.244,W,.059,.059,'#bcb7a3');
        }
        box(u-w/2+.102,0,.117,.157,hh-.167,.203,'#7ca8bc');
      }
    }
    if(q){
      B.rod(p(-R,hh-1.446,.497),p(R,hh-1.446,.497),.077,'#aeada2');
      B.rod(p(-R+.388,-.044,.54),p(-R+.388,hh-1.446,.54),.073,'#bdb9ac');
    }
    return true;
  }
  return false;
}


function drawFrunzeMillProp(B,F,o,q){
  const {p,box,plane,post,disk}=F,{kind,step:w}=o;
  const white='#edeada',ink='#303135',grey='#848784',red='#b73339',blue='#2153a4';
  if(kind==='fmJamb')return true;
  if(kind==='fmFlag'){
    B.rod(p(0,3.98,-.38),p(0,5.455,1.43),.033,'#826647');
    const tip=p(0,5.429,1.398);
    for(let i=0;i<3;i++)for(let j=0;j<6;j++){
      const end=(l,k)=>[tip[0]-.178*l*F.u-.161*k*F.v+.119*F.v*Math.sin(l),
        tip[1]-.031*l-.225*k,tip[2]+.178*l*F.v-.161*k*F.u+.119*F.u*Math.sin(l)];
      B.quad(end(j,i+1),end(j+1,i+1),end(j+1,i),end(j,i),[white,'#364c90','#b93040'][i],'',1+.09*Math.sin(j));
    }
    return true;
  }
  if(kind==='fmRailing'){
    for(let i=0;i<3;i++)post((i-1)*w/2,-.057,0,.033,.918,'#453a31');
    for(let y of [.205,.737])box(0,y,0,w,.041,.046,'#5b5143');
    if(q)for(let k=0;k<8;k++)box(w*((k+.5)/8-.5),.223,0,.026,.568,.032,'#554334');
    return true;
  }
  if(kind==='fmBoard'){
    const c=o.blue?'#285581':'#a1364a';
    for(const d of [-1,1])box(d*.65,-.011,0,.051,1.746,.053,'#584738');
    box(0,.307,0,w,1.437,.067,white);
    for(const d of [-1,1])box(0,1.004+d*.657,.045,w-.05,.081,.013,c);
    if(o.blue){
      plane(0,.475,.052,w-.074,1.061,'#4075a1');
      for(let j=0;j<6;j++)plane(0,.609+j*.138,.061,w-.76+(j%3)*.131,.061,white);
    }else{
      for(const [j,label] of ['МЕДИЦИНСКИЕ АНАЛИЗЫ','УРОЛОГ  •  УЗИ','ГИНЕКОЛОГ'].entries())
        plane(0,.554+j*.322,.052,1.356,.244,'white',label);
      for(const y of [.817,1.147])plane(0,y,.057,1.291,.013,red);
    }
    return true;
  }
  if(kind==='fmYield'||kind==='fmRestrict'){
    const yields=kind==='fmYield',Y=yields?2.034:2.474;
    post(0,-.055,0,.042,3.117,grey);
    disk(0,Y,-.023,.387,grey,1,24);
    disk(0,Y,.071,.395,yields?white:red,1,24);
    disk(0,Y,.08,yields?.364:.313,blue,1,24);
    if(yields){
      for(const [z,r,c] of [[-.042,.53,grey],[.071,.526,red],[.083,.414,white]]){
        const y=2.987+r*.575;
        B.tri(p(-r,y,z),p(r,y,z),p(0,y-r*1.72,z),c,.98);
      }
      plane(0,Y-.085,.087,.373,.138,white);
      plane(0,Y+.053,.087,.288,.068,white);
      plane(0,Y+.068,.098,.234,.056,blue);
      for(let d of [-1,1]){
        plane(d*.129,Y-.126,.089,.073,.064,white);
        disk(d*.102,Y-.022,.106,.026,blue);
      }
    }else{
      B.rod(p(-.238,Y+.228,.107),p(.228,Y-.232,.107),.039,red);
      box(0,1.663,.087,.71,.292,.039,white);
      plane(0,1.807,.119,.526,.026,ink);
      for(const d of [-1,1])B.tri(p(d*.243,1.887,.123),p(d*.328,1.818,.123),p(d*.243,1.752,.123),ink,.94);
    }
    return true;
  }
  if(kind==='fmCow'){
    // A painted barrel and four upright tyres on the traffic island.
    const milk='#e1ddd2',rubber='#272927';
    post(.678,.005,.841,.423,.157,'#868274',.368,12);
    post(.678,.139,.841,.367,.026,'#4e4d44',.013,12);
    for(const d of [-1,1])for(const x of [-.451,.418]){
      B.rod(p(x,.309,.18*d),p(x,.309,.371*d),.284,rubber,12);
      disk(x,.309,.374*d,.138,milk,.96,12);
      box(x,.34,.264*d,.162,.489,.151,milk);
    }
    B.rod(p(-.599,.947,0),p(.67,.947,0),.429,milk,16);
    for(const d of [-1,1]){
      B.rod(p(.67*d,.947),p(.698*d,.947),.407,'#292929',16,.028);
      for(const x of [-.517,.516])B.rod(p(x,.947),p(x+.041,.947),.446,'#706d66',16);
      for(const [x,y,t,r] of [[-.179,.803,.389,.136],[-.039,.931,.418,.134],[.386,1.115,.379,.14],[-.349,1.229,.321,.082]])
        disk(x,y,t*d,r,ink,.96,7);
    }
    B.rod(p(-.549,1.056),p(-.741,1.507),.209,ink,9,.163);
    B.rod(p(-.771,1.543),p(-.961,1.304),.221,milk,10,.187);
    B.rod(p(-.931,1.353),p(-1.074,1.202),.189,'#bc9380',9,.113);
    for(const d of [-1,1]){
      B.rod(p(-.726,1.564,d*.129),p(-.668,1.661,d*.351),.119,ink,8,.014);
      B.rod(p(-.762,1.557,d*.061),p(-.705,1.827,d*.204),.064,'#d4bc90',7,.007);
      disk(-.858,1.487,d*.213,.044,ink,.98,9);
      B.rod(p(-1.031,1.265,d*.084),p(-1.108,1.266,d*.084),.029,ink);
    }
    B.rod(p(.628,1.187),p(.844,.575),.029,rubber);
    B.rod(p(.844,.575),p(.879,.439),.083,ink,7,.065);
    return true;
  }
  if(kind==='fmVat'){
    const a='#6d9a8b',d='#345e58';
    box(0,-.11,0,6.918,6.809,3.694,a);
    box(0,6.681,0,7.223,.192,4.119,d);
    for(let i=0;i<3;i++)box(0,2.1*i+.281,0,7.049,.168,3.76,'#52756a');
    if(q){
      for(let i=0;i<24;i++)box((i-11.5)*.291,.083,-1.858,.052,6.501,.063,'#7fa799');
      for(let i=0;i<28;i++)box(-2.123,.526+i*.244,-2.16,.644,.043,.073,'#686d63');
      for(const d of [-1,1])post(-2.122+d*.303,.019,-2.155,.044,7.638,ink);
      for(let i=0;i<7;i++)post(i-3,6.769,-1.632,.03,.863,d);
      box(0,7.583,-1.632,6.257,.048,.057,d);
    }
    return true;
  }
  if(kind==='fmTank'||kind==='fmReservoir'){
    const pair=kind==='fmReservoir',c=pair?'#cdcec7':'#4c7b9b',seam=pair?'#9ca8a3':'#376587';
    for(const u of pair?[-2.406,2.201]:[0]){
      const r=pair?1.947:1.666,h=pair?5.07:4.937;
      post(u,.184,0,r,h,c,r,16);
      for(let j=0;j<4;j++)post(u,.158+j*h/3,0,r+.034,.114,seam,r+.034,16);
      post(u,h+.226,0,r+.044,.747,c,.283,16);
      post(u,h+.907,0,.417,.218,seam);
      if(q)for(const d of [-1,1])post(u+d*.314,.42,-r-.161,.039,h+.416,grey);
      if(q)for(let i=0;i<16;i++)box(u,.651+i*.313,-r-.164,.706,.031,.062,grey);
    }
    if(pair)for(const [v,y] of [[-2.27,3.47],[-2.6,4.121]]){
      B.rod(p(-5,y,v),p(12.79,y,v),.114,grey);
      post(12.78,y,v,.112,2.401,grey);
      B.rod(p(12.78,y+2.389,v),p(16.147,y+2.389,v),.116,grey);
      for(const x of [-4,1,6,11])post(x,.04,v+.168,.077,y,'#39729b');
    }
    return true;
  }
  if(kind==='fmManifold'){
    const c='#424341',pipe='#afa9a1',ochre='#c39c41';
    box(-6.026,-.074,.042,4.812,3.944,3.15,'#afada4');
    if(q)for(let i=0;i<22;i++)box(-8.294+i*.217,.28,1.663,.059,3.629,.061,'#b7b6ac');
    for(let i=0;i<3;i++){
      const y=3.149+i*.984,v=-.43-i*.35;
      B.rod(p(-14.76,y,v),p(10.301,y,v),i===2?.194:.12,i===2?c:pipe);
      post(-9.36+i*3.175,y,v,.13,2.079,c);
    }
    B.rod(p(-11.44,6.447,3.278),p(4.959,6.447,3.278),.083,ochre);
    for(const u of [-11.44,-6.518,-1.022,4.957]){
      post(u,.027,3.277,.102,6.39,'#3c6b8f');
      B.rod(p(u,6.44,-1.752),p(u,6.44,3.278),.084,ochre);
    }
    return true;
  }
  return false;
}


// Street wear uses local metres so the same cracks meet across tile edges.
function paintFrunzeMill(ctx,x,z,size,q){
  if(x+size< -964||x> -790||z+size<1990||z>2086)return;
  const [X,Z,a]=frunzeEastOrigin;
  ctx.save();ctx.translate(X,Z);ctx.rotate(-a);
  // Two-tone paving in front of the announcements and the barrel. The
  // paving ends at the curve, before the edge of the road.
  ctx.save();
  ctx.beginPath();ctx.moveTo(367.12,8.678);ctx.lineTo(367.03,-4.24);
  ctx.lineTo(361.792,-5.39);ctx.lineTo(361.589,-12.843);
  ctx.lineTo(370.41,-12.315);ctx.lineTo(373.576,-9.173);ctx.lineTo(373.951,8.621);
  ctx.closePath();ctx.clip();ctx.fillStyle='#bba891';ctx.fill();
  ctx.fillStyle='#a3685d';ctx.fillRect(361.13,-9.214,13.269,1.947);
  ctx.fillRect(369.06,-8.512,1.441,18.181);
  ctx.fillRect(372.914,-9.768,.537,19.671);
  if(q===2){
    for(let i=0;i<80;i++){
      ctx.fillStyle='#4b413940';
      ctx.fillRect(360.56,-13+i*.31,14.138,.022);
      ctx.fillRect(360.765+i*.279,-13,.021,23.134);
    }
  }
  ctx.restore();
  if(q){
    ctx.lineJoin='round';ctx.lineCap='round';
    const scar=(from,v,l,t,m)=>{
      ctx.beginPath();ctx.moveTo(from,v);
      for(let j=1;j<=l;j++){
        const u=from+j*.447;
        ctx.lineTo(u,v+j*t+.172*Math.sin(.335*j+m)+.087*Math.sin(j*3.615+m));
      }
      ctx.strokeStyle='#403b342f';ctx.lineWidth=.138;ctx.stroke();
      ctx.strokeStyle='#3129205c';ctx.lineWidth=.041;ctx.stroke();
    };
    scar(256.993,-18.669,77,-.009,3.682);
    scar(281.805,-16.081,69,.005,1.61);
    scar(300.572,-15.918,32,.043,3.33);
    scar(318.109,-18.655,75,.011,4.52);
    scar(333.812,-16.451,46,.014,.771);
    scar(338.521,-16.331,11,-.149,.692);
    scar(350.622,-19.638,19,.012,1.22);
    for(let j=0;j<82;j++){
      const u=258+j*1.193,v=-14.083+(u-253)*.006;
      ctx.fillStyle=j%3?'#3a322523':'#a19a8336';ctx.beginPath();
      ctx.ellipse(u,v+.093*Math.cos(j*.811),.41+.264*Math.sin(j*1.175),.126+.083*Math.cos(j),.105,0,Math.PI*2);ctx.fill();
    }
  }
  ctx.restore();
}
