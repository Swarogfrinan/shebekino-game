'use strict';

function paintStreetCurb(put,pts){
  for(let i=1;i<pts.length;i++){
    const [x,z]=pts[i-1],[X,Z]=pts[i],n=Math.ceil(Math.hypot(X-x,Z-z)/.96);
    for(let j=0;j<n;j++){
      const d=(j+.5)/n;
      put('bhzCurb',x+(X-x)*d,z+(Z-z)*d,Math.atan2(z-Z,X-x),{
        step:Math.hypot(X-x,Z-z)/n,dark:j%3===0
      });
    }
  }
}

// South of Chkalova. The two BHZ stops are offset along the street.
// The shop roof covers the southbound bench, across from the dormitory.
function detailLeninaBhz({site,grades,stairs,model}){
  const A=Math.PI/2,st=site(-949.05,2060.45,-1.405);
  const {put,row,poly,rect,car,zone,point,fence}=st;
  const curb=pts=>paintStreetCurb(put,pts);
  curb([[302.54,-6.49],[306.01,-9],[325.78,-9.16],[334.4,-7.3],[336.42,-5.37]]);
  curb([[340.28,-5.81],[345.17,-8.19],[351.32,-8.66],[370.36,-8.99],[377.84,-7.42],[384.2,-5.42]]);
  curb([[411.52,4.99],[419.72,7.94],[423.31,8.25],[435.63,8.29]]);
  curb([[439.56,8.32],[454.4,8.38],[467.86,6.47],[472.11,5.17]]);
  const brick=streetFront(site,519137531,1);
  model(519137531,{bhz:'brick',front:1,color:'#a35b44',floors:2,ridge:1,
    floorHeight:3.13,shape:'hipped',pitch:2.16,roof:'#a4a196',sill:levelFront(brick,grades,15.77,-9.6,1.9,6.12)});
  const gate=streetFront(site,519137535,2);
  model(519137535,{bhz:'entry',front:2,floors:1,floorHeight:3.32,color:'#e6b270',
    sill:levelFront(gate,grades,4.32,-3,1.9,3.8),flatRoof:true,roof:'#857f77'});
  model(519137536,{bhz:'salut',front:11,shape:'hipped',ridge:10,pitch:2.31,
    color:'#d08167',floors:3,floorHeight:3.57,roof:'#7b7f78',noChimney:true});
  model(519137532,{bhz:'yard',front:1,floors:3,floorHeight:3.28,
    color:'#efd7ad',shape:'hipped',roof:'#806c60',noChimney:true});
  zone('«Салют»',[389,22.3],[422.3,23.5],[440.5,26],[443,113],[381,111]);
  // The actual drive leads through the gate by the compact yellow lodge.
  // Leave the two leaves folded back so the private entrance is passable.
  fence('bhzWall',349.32,21.14,381.65,22.02,{fenceWidth:.28});
  fence('bhzSchoolGate',396.91,22.47,438.51,24.53,{fenceWidth:.1});
  fence('bhzSchoolGate',438.51,24.53,481.24,25.19,{fenceWidth:.1});
  for(const u of [381.65,388.17])put('bhzGateWing',u,23.58,A+.046,{step:3.08,fenceWidth:.16});
  rect('pavers',381.63,19.84,397.41,23.04);
  rect('parking',378,30.96,426.67,42.71);
  car(406.81,36.73,2.77,'#abb5ba','hatch');
  car(467.81,54.46,.083,'#443b42');
  for(let j=0;j<20;j++){
    put('bush',318.41+j*1.18,17.11+Math.sin(j*2.7)*.4+j*.041,0,
      {height:1.28+.47*Math.cos(j*.85),radius:1.07+.37*Math.sin(j*1.07)});
  }
  row('bush',342.36,17.76,348.96,17.83,1.55,{height:1.83});
  for(const [u,v,h] of [[337.1,16.3,9.3],[344.6,17,11.3],[349.61,18.55,9.9],
    [355.51,17.15,13.4],[358.22,17.5,12.25],[361.4,18.05,13.15],[369.71,18.19,7.88],
    [371.37,8.3,3.1],[376.27,18.39,10.36],[405.12,26.24,7.84],[415.33,26.26,6.52]]){
    put('tree',u,v,0,{height:h,width:.85});
  }
  row('bush',402.08,20.18,406.41,20.49,1.3,{height:2.25});
  // Northbound pocket, metal shelter, detached notice board. A PAZ
  // serving this stop in the photograph was in service, never parked.
  poly('parking',[338.13,-4.58],[345.17,-8.19],[351.32,-8.66],[370.36,-8.99],
    [377.84,-7.42],[386.61,-4.6]);
  rect('pavers',354.05,-14.91,370.66,-8.77);
  rect('pavers',355.64,-15.86,369.59,-12.59);
  put('bhzStop',361.86,-11.89,0,{step:6.16,fenceWidth:.094});
  put('bhzSign',355.69,-9.41,A);
  put('noticeFrame',377.41,-11.12,-.06,{step:2.82,fenceWidth:.15});
  zone('Остановка «Общежитие БХЗ»',[352,-15.83],[373,-15.83],[373,-7.3],[352,-7.3]);
  const lights=[[331.2,-11],[376.86,-8.78],[421.7,-9.24],[466.81,-9.97],[511.66,-14.96]];
  lights.slice(0,-1).forEach(([u,v],j)=>put('twinLight',u,v,0,{next:point(...lights[j+1])}));
  for(const [u,v,h] of [[313.1,-13.02,9.86],[320.71,-12.76,10.8],[327.91,-13.18,9.43],
    [336.37,-11.17,9.48],[346.32,-12.33,8.88],[353.15,-12.42,11.27],
    [364.22,-17.41,13.22],[371.37,-20.47,8.41],[380.74,-20.02,8.95],[383.52,-22,7.8]]){
    put('tree',u,v,.13,{height:h,birch:u<369,width:.82});
  }
  row('bush',379.41,-20.06,385.41,-21.35,1.44,{height:1.86});
  rect('pavers',384.53,-31.06,394.28,-28.95);
  rect('parking',384.51,-48.28,395.43,-38.81);
  car(387.47,-41.31,-.019,'#633841','classic');
  car(390.49,-41.22,.041,'#d7d2c8','classic');
  row('poplar',389.4,-85.91,415.32,-86.05,3.98,{height:16.5});
  detailDormitory(st,site,grades,stairs,model);
}

function detailDormitory(st,site,grades,stairs,model){
  const {point,car,put,poly,row,rect,zone}=st,A=Math.PI/2;
  const vestibule=streetFront(site,201394097,0);
  const t=vestibule.point(36.29,.83);
  grades.push({x:t[0],z:t[1],a:vestibule.a,anchor:t,half:10.91,fade:7.4,profile:[[-3.15,0],[6.26,0]]});
  model(201394097,{bhz:'hostel',front:0,flatRoof:true,color:'#c4b695',roof:'#998d7c',
    sill:t,floors:5,floorHeight:3.55,noChimney:true});
  raisedShop(vestibule,stairs,36.27,.68,4,5.51,1.23,{rails:[-5.38,.29,5.38]});
  rect('pavers',425.21,-41.6,447.94,-33.16);
  rect('pavers',435.25,-35.26,440.03,-15.67);
  rect('pavers',418.1,-27.65,461.12,-25.58);
  rect('parking',448,-41.48,480.72,-35.14);
  rect('parking',464.26,-37.4,484.39,-31.51);
  car(453.34,-37.86,Math.PI+.04,'#292629','jeep');
  for(const l of [404.6,414.47,423.3,442.22,452.92]){
    rect('flowers',l,-32.74,l+6.01,-29.65);
    row('marigolds',l+.48,-31.71,l+5.33,-31.71,.96,{radius:.574});
  }
  for(const [u,v] of [[428.72,-28.81],[445.14,-28.76],[432.48,-23.48],[442.96,-23.61]]){
    put('bench',u,v,v< -27?Math.PI:0);
    put('bin',u+1.93,v-.05);
  }
  for(const [u,v,h] of [[404.92,-31.72,10.57],[410.81,-25.04,8.29],[414.3,-21.51,5.76],
    [420.6,-29.04,9.91],[425.52,-29.34,6.4],[430,-21.7,3.43],[449.22,-32.92,8.6],
    [456.44,-32.56,6.35],[461.84,-31.77,6.02],[466.52,-28.84,6.36]]){
    put('tree',u,v,0,{height:h,width:.8});
  }
  // Old frontage and shelter share an apron. The crossing passes THROUGH
  // the gap between the water shop's steps and the bakery's waiting bench.
  const water=streetFront(site,-236,2),bake=streetFront(site,-237,2);
  model(-236,{bhz:'water',front:2,floors:1,floorHeight:3.11,flatRoof:true,color:'#f2eee3',
    roof:'#95968f',sill:levelFront(water,grades,3.72,-5.7,3.25,2.7)});
  model(-237,{bhz:'bakery',front:2,floors:1,floorHeight:2.46,flatRoof:true,color:'#e9e4d7',
    roof:'#9f433d',sill:levelFront(bake,grades,6.18,-4.12,3.48,3.25)});
  raisedShop(water,stairs,water.length*.52,.31,2,2.95,1.51,{rails:[]});
  rect('pavers',423.57,8.1,453.78,20.65);
  rect('pavers',425.77,17.11,437.77,22.74);
  poly('parking',[409.16,4.13],[419.72,7.94],[423.31,8.25],[454.4,8.38],[467.86,6.47],[474.6,4.42]);
  car(421.4,5.79,.784,'#ebeae3','hatch');
  car(425.48,5.86,.855,'#4e4b4d');
  car(460.33,6.04,A-.097,'#30424c','wagon');
  car(428.19,-3.96,-A-.01,'#373239','classic');
  zone('Остановка «Общежитие БХЗ»',[436.2,8.11],[452.9,8.32],[454.18,21.67],[436.1,20.2]);
  put('bhzBench',440.84,15.77,Math.PI+.095,{step:2.44,fenceWidth:.38});
  rect('flowers',411.42,18.34,422.39,21.5);
  row('marigolds',413.4,19.76,421.42,19.89,1.15,{radius:.581});
  put('bhzKiosk',467.51,-22.38,.065,{step:3.7,fenceWidth:3.08});
}

function drawBhzFace(B,F,i,L,H,bottom,q,m){
  const {p,box,plane,disk}=F,{bhz,front}=m,R=L/2,publicSide=i===front;
  const white='#edeade',steel='#656b68',sky='#345068';
  if(bhz==='brick'){
    const n=L>17?10:4;
    if(q)for(let k=0;k<2;k++)for(let j=0;j<n;j++)
      plane((j+.5)*L/n-R,.51+k*3.09,.028,L/n,3.09,'#a8644f','brick');
    if(!publicSide&&i===3)return false;
    for(let k=0;k<2;k++)for(let j=0;j<n;j++){
      const x=(j+.5)*L/n-R,y=1.09+k*3.06;
      if(k===1&&(publicSide&&(j===2||j===6)||i===2&&j===1)){
        if(q)drawPanelledBalcony(F,x,4.14,1.14,j!==2);
        else plane(x,3.3,.07,4.2,2.77,'#87908e','window5');
        continue;
      }
      plane(x,y,.045,1.5,1.58,'white','window'+((k+j)%5));
      if(q>1)box(x,y-.05,.077,1.63,.081,.19,white);
    }
    if(publicSide){
      plane(R-1.11,3.01,.066,1.39,.38,'white','Ленина  91');
      if(q){
        for(const x of [-11.9,-6.8,-1.82,5.51,7.94,12.11]){
          box(x,H+.54,-4.05,.51,1.5,.57,'#9b5b43');
          box(x,H+1.98,-4.05,.63,.115,.67,'#574130');
        }
        B.rod(p(7.5,H,-5.41),p(7.5,H+4.42,-5.41),.028,steel,4);
      }
    }
    return true;
  }
  if(bhz==='entry'){
    plane(0,bottom,.056,L,.22-bottom,'#a7604c');
    if(publicSide){
      plane(-1.72,1.09,.065,1.97,1.73,'white','window2');
      box(1.71,.077,.089,1.85,2.38,.13,'#4e3428');
      box(1.71,2.46,.53,2.82,.095,1.34,'#835235');
      if(q){
        box(1.263,1.88,.17,.48,.21,.03,'#e1dabd');
        box(1.031,1.08,.2,.051,.23,.183,white);
        box(.158,1.7,.089,.858,.598,.068,'#b6904d');
        for(let j=0;j<4;j++)plane(.15,1.82+j*.101,.128,.69,.042,'#755c3f');
        for(const x of [.61,2.78])B.rod(p(x,1.98,.097),p(x,2.465,1.08),.025,steel,4);
      }
    }else if(i!==3)plane(0,1.27,.063,1.6,1.55,'white','window1');
    return true;
  }
  if(bhz==='yard'||bhz==='salut'){
    const crest=bhz==='salut'&&publicSide,n=Math.round(L/3.39);
    if(L<2.71)return true;
    for(let j=0;j<n;j++){
      const x=(j+.5)*L/n-R;
      if(crest&&Math.abs(x+R-4.9)<2.3){
        if(Math.abs(x+R-4.9)<1.8){
          plane(x,5.07,.041,3.81,4.01,white);
          plane(x,8.35,.065,3.7,.62,'white','САЛЮТ');
          plane(x,6.42,.066,3.38,1.85,'#307795');
          disk(x,6.52,.068,1.68,'#307795');
          plane(x,6.49,.081,2.38,1.71,'#87b6c8');
          disk(x,6.52,.086,1.19,'#87b6c8');
          disk(x,6.124,.092,.48,'#ecdb99',1,6);
        }
        continue;
      }
      if(bhz==='salut'&&i===10&&j>=n*.42&&j<=n*.61)plane(x,.46,.035,L/n,H-.57,'#e7e0cd');
      for(let k=0;k<3;k++){
        const y=k*m.floorHeight+1.03;
        plane(x,y,.05,1.56,2.09,'white','window'+((j+2*k)%4));
        if(q>1)plane(x,y+1.48,.058,1.56,.078,white);
      }
    }
    return true;
  }
  if(bhz==='hostel'){
    if(i===2){
      plane(0,bottom,.046,L,1.1-bottom,'#8e8d85');
      for(let k=0;k<5;k++)plane(0,1.31+3.13*k,.067,2.12,1.75,'white','window3');
      return true;
    }
    if(i===4||i===5){
      if(i===5)return true;
      // The short stairwell wall is on the driveway. The corner balconies
      // run through four storeys and leave the basement grille uncovered.
      plane(2.96,bottom,.094,15.71,1.029-bottom,'#787b74');
      for(let j=0;j<4;j++){
        const y=4.02+j*3.13;
        const x=-1.42;
        box(x,y,.664,5.02,.185,1.452,'#998e80');
        box(x,y+.167,1.312,4.96,.894,.118,'#e3dbcd');
        plane(x,y+.288,.127,3.54,2.025,'white','window4');
        for(const d of [-1,1])box(x+d*2.44,y,.676,.133,3.14,1.36,'#b4a687');
        plane(3.21,y+.148,.086,1.35,2.08,'white','window1');
        plane(6.1,y+.148,.104,1.47,2.08,'white','window5');
      }
      box(-1.42,16.56,.68,5.16,.206,1.51,'#afa08b');
      plane(-1.4,1.24,.118,4.41,2.49,'#b3babc','balcony');
      return true;
    }
    if(i!==0&&i!==1)return false;
    // The survey has a vertex at the entrance. Retain the joint in the
    // building footprint but use one 20-axis elevation across the two spans.
    if(i===1)return true;
    const W=67.83,D=W/20,at=j=>(j+.5)*D-R;
    const tone=['#f1efe4','#cbc1a5','#f2f0e2','#e1e3d8','#ededec','#887462','#578294'];
    for(let j=0;j<20;j++){
      const x=at(j);
      if(q)for(let k=0;k<3;k++)
        plane(x,.7+k*5.79,.035,D+.012,5.79,'#c8ba99','brick');
      plane(x,bottom,.069,D,.823-bottom,'#888884');
      plane(x,H-1.47,.078,.304,.449,'#4b463d');
      if((j===4||j===14)&&q){
        const x0=x+D*.49,w=2*D-.686;
        plane(x0,3.95,.104,w,12.59,'#5d4434');
        for(let k=0;k<4;k++){
          const y=4.02+k*3.13;
          plane(x0+.25,y+.46,.123,w*.67,1.85,'#868980','window2');
          box(x0,y,.31,w,.918,.45,k%3===0?'#cbc2ab':'#e5e0d1');
          box(x0,y-.1,.28,w,.151,.621,'#aca08c');
          if(q>1){
            for(let u=-2;u<=2;u++)box(x0+u*.88,y+.95,.47,.031,.2,.031,steel);
            box(x0,y+1.091,.461,w,.034,.033,steel);
            if(k===2){
              box(x0-1.06,y+.06,.57,1.38,1.05,.092,'#2d4d7e');
              box(x0+1.06,y+.34,.57,.97,.74,.092,'#f2ede1');
            }
          }
        }
        for(const d of [-1,1])box(x0+d*(w/2),3.88,.2,.13,12.79,.48,'#aaa083');
      }
      for(let k=0;k<5;k++){
        if(k>0&&[4,5,14,15].includes(j)){
          if(!q)plane(x,4.03+(k-1)*3.13,.09,D,2.97,'#77685a','window5');
          continue;
        }
        if(!k&&j>=9&&j<=12)continue;
        const y=1.532+k*3.13,r=(j*31+k*23+j*k)%13;
        plane(x,y,.083,1.956,1.651,tone[r%7],'window'+(r%8));
        if(q>1)box(x,y-.049,.128,2.109,.084,.173,'#e2dac7');
        if(q&&r===5){
          box(x+1.26,y-.065,.296,.73,.507,.488,'#d7d4cb');
          disk(x+1.23,y+.19,.551,.17,steel);
        }
      }
    }
    const u=36.29-R;
    box(u,.64,.18,12.21,3.02,.37,'#e3dfd4');
    box(u,3.53,.81,12.75,.24,1.93,'#98917f');
    plane(u-3.99,1.38,.406,2.31,1.79,'white','window1');
    plane(u+3.89,1.37,.406,2.52,1.76,'white','window3');
    plane(u-.55,.684,.402,1.92,2.57,'#625f55');
    plane(u+1.74,.684,.407,1.42,2.53,'white','door');
    if(q){
      plane(u+1.68,3.065,.461,2.96,.355,'#903b37');
      disk(u-2.12,2.24,.434,.485,sky);
      plane(u-2.037,2.16,.452,.811,.172,'white','Ленина  84');
      for(const x of [-1,.013])plane(u+x,2.48,.414,.45,.53,'#e9ebd8');
      for(const d of [-1,1])box(u+6.082*d,.696,.53,.105,2.98,.136,steel);
      for(const y of [.82,16.72])box(W/2-R,y,.104,W,.099,.151,'#ac8a7a');
    }
    return true;
  }
  if(bhz==='water'||bhz==='bakery')return drawBhzShop(B,F,i,L,H,bottom,q,m);
  return false;
}


function drawBhzShop(B,F,i,L,H,bottom,q,m){
  const {p,box,plane,disk}=F,R=L*.5;
  const white='#edeade',turquoise='#3d7c8e',blue='#244869',red='#9b4238';
  if(m.bhz==='water'){
    plane(0,bottom,.047,L,.401-bottom,'#c7c7bc');
    if(q)for(let y=.997;y<3.41;y+=.68)plane(0,y,.054,L,.03,'#c5c6bf');
    if(i===1||i===3){
      disk(0,2.1,.066,.89,'#dddcd4');
      disk(0,2.1,.078,.796,'#394544');
      plane(0,1.32,.081,.05,1.56,'#9b9d91');
    }
    if(i!==m.front)return true;
    const h=3.09;
    const curve=t=>[2.62*Math.sin(t),-.175+2.42*Math.cos(t)];
    // The kiosk has a rounded blue fascia and narrow glazed returns.
    for(let k=0;k<18;k++){
      const a=(k-9)*.157,b=a+.157;
      const [x,z]=curve(a),[X,Z]=curve(b);
      const Q=(u,v,y,r=1)=>p(u*r,y,v*r);
      B.quad(Q(x,z,h),Q(X,Z,h),Q(X,Z,h+1.48),Q(x,z,h+1.48),blue,'',.86+.15*Math.cos(a+.41));
      B.quad(Q(x,z,h+1.47,1.07),Q(X,Z,h+1.47,1.07),
        Q(X,Z,h+1.7,1.07),Q(x,z,h+1.7,1.07),white);
      B.tri(Q(x,z,h+1.69,1.07),Q(X,Z,h+1.69,1.07),p(0,h+1.71),white,1.1);
      B.tri(Q(x,z,h),Q(X,Z,h),p(0,h),white,.67);
    }
    box(0,.307,.836,3.54,2.832,1.68,'#eae8db');
    plane(0,.311,1.71,1.59,2.468,'white','door');
    for(const d of [-1,1])plane(d*1.218,1.09,1.721,.694,1.586,'white','window4');
    if(q)for(const d of [-1,1]){
      const a=p(1.742*d,0,1.667),b=p(2.412*d,0,.485);
      B.quad([a[0],a[1]+.31,a[2]],[b[0],b[1]+.31,b[2]],
        [b[0],b[1]+3.1,b[2]],[a[0],a[1]+3.1,a[2]],'#bec0b4','window2');
      box(d*1.774,.315,1.655,.076,2.844,.08,white);
    }
    for(const [text,y,width,height] of [
      ['ПИТЬЕВАЯ ВОДА',4.212,1.925,.257],['ХРУСТАЛЬ',3.65,3.395,.568],['БЕЛОГОРЬЯ',3.244,2.641,.403]
    ])plane(0,y,2.259,width,height,'white',text,1.11);
    return true;
  }
  plane(0,bottom,.033,L,.316-bottom,turquoise);
  if(i!==m.front)return true;
  const w=L+3.99,left=R+3.41;
  const a=-R-.51,b=left,c=(a+b)/2,y=2.896;
  // Hipped red roof continues over the open end. Projecting gables are
  // separate from the long ridge, each centred over a barred shop window.
  const ends=[p(a,y,1.43),p(b,y,1.43),p(b,y,-5.95),p(a,y,-5.95)];
  const A=p(a+1.68,y+1.49,-2.61),D=p(b-1.68,y+1.49,-2.61);
  B.quad(ends[0],ends[1],D,A,red);
  B.quad(ends[2],ends[3],A,D,red,'',.94);
  B.tri(ends[1],ends[2],D,red,.8);B.tri(ends[3],ends[0],A,red,.88);
  box(c,y-.09,-2.26,w,.096,7.36,'#67352a');
  for(const z of [-5.976,1.45])box(c,y-.118,z,w+.023,.148,.094,'#863932');
  for(const z of [-3.88,.647]){
    const x=R+2.99;
    box(x,-.34,z,.114,3.153,.103,turquoise);
    if(q)B.rod(p(x,1.86,z),p(x-.912,2.791,z),.026,turquoise,5);
  }
  for(const [j,x] of [-2.496,.512].entries()){
    const P=p(x-1.572,y,1.682),Q=p(x+1.572,y,1.682),T=p(x,3.986,1.682);
    const top=p(x,4.172,-2.577);
    B.tri(P,Q,T,white,1.05);
    B.quad(P,T,top,p(x-1.572,y,-2.37),red,'',.82);
    B.quad(Q,T,top,p(x+1.572,y,-2.37),red,'',1.06);
    B.rod(P,T,.105,white,4);B.rod(Q,T,.105,white,4);
    plane(x,2.947,1.7,1.924,.34,'white',j?'ИЗДЕЛИЯ':'МУЧНЫЕ');
    plane(x,.807,.082,2.605,1.891,'white','window'+j);
    box(x,.721,.158,2.829,.105,.35,white);
    if(q){
      for(let j=-7;j<=7;j++)box(x+j*.17,.804,.233,.021,1.954,.029,'#494c4a');
      for(const h of [1.32,2.34])box(x,h,.235,2.603,.018,.026,'#494c4a');
    }
  }
  box(R-1.23,.083,.086,1.565,2.317,.225,'#42362e');
  plane(R-1.33,.102,.219,1.25,2.26,'white','door');
  if(q){
    plane(R-1.33,.73,.265,.631,.91,'white','poster2');
    for(const x of [-R+.42,R-2.082]){
      box(x,2.22,.257,.733,.49,.468,'#ceccc2');
      disk(x,2.483,.499,.206,'#76796e');
    }
  }
  return true;
}

function drawBhzProp(B,F,o,q){
  const {p,plane,box,post}=F,{kind,step}=o;
  const iron='#3c494b',blue='#214d83',white='#e5e3d9',silver='#a4a7a5',sky='#407491';
  if(kind==='bhzCurb'){
    if(q)box(0,-.061,0,step-.01,.184,.174,o.dark?'#4b4945':'#eae6d8');
    return true;
  }
  if(kind==='bhzSchoolGate'||kind==='bhzGateWing'){
    const h=kind==='bhzGateWing'?2.29:1.75;
    box(-step/2,-.18,0,.084,h+.329,.079,iron);
    for(const y of [.167,h-.124])box(0,y,0,step,.048,.048,iron);
    for(let j=0;j<(q?13:6);j++){
      const t=(j+.5)/(q?13:6)-.5;
      box(t*step,.1,0,.027,h-.05+.17*Math.cos(t*3.1),.027,iron);
    }
    return true;
  }
  if(kind==='bhzWall'){
    box(0,-.33,0,step,2.23,.183,'#984d3a','brick');
    box(-step*.5,-.165,0,.349,2.225,.351,'#904834');
    box(0,1.882,0,step,.081,.298,'#6d463b');
    return true;
  }
  if(kind==='bhzStop'){
    const R=step*.5;
    for(const x of [-R,R])for(const z of [0,1.847])post(x,-.192,z,.055,2.63,iron);
    const pt=(x,j)=>p(x,2.432+.418*Math.sin(Math.PI*j/8),-.2+j*.267);
    for(let j=0;j<8;j++){
      B.quad(pt(-R-.18,j),pt(R+.18,j),pt(R+.18,j+1),pt(-R-.18,j+1),white,'',.965+j*.015);
      for(const x of [-R,0,R])if(q)B.rod(pt(x,j),pt(x,j+1),.038,iron,4);
    }
    box(0,.115,0,step,1.982,.103,silver);
    for(const d of [-1,1]){
      box(d*R,.121,.92,.07,1.968,1.793,d<0?blue:silver);
      box(d*R,2.115,.92,.073,.064,1.921,iron);
      box(d*2.08,-.09,.515,.165,.59,.274,iron);
    }
    box(0,.433,.515,5.396,.101,.442,'#875741');
    if(q)for(let i=-9;i<=9;i++)for(let j=0;j<4;j++){
      if((j+2*i)%5===0)continue;
      plane(i*.287,.68+j*.352+(i%3)*.035,.069,.244,.311,
        ['#ece8d9','#c9c8b0','#ddd7cd','#949994','#d7d2c4'][Math.abs(4*j+i)%5]);
    }
    return true;
  }
  if(kind==='bhzSign'){
    post(0,-.19,0,.058,3.447,silver);
    box(0,2.412,0,.632,.894,.072,blue);
    plane(0,2.619,.041,.527,.62,white);
    plane(0,2.772,.05,.423,.244,iron);
    for(let j=-1;j<3;j++)plane(j*.087-.048,2.894,.062,.07,.092,white);
    return true;
  }
  if(kind==='bhzBench'){
    for(const d of [-1,1])box(d*.991,-.124,0,.069,.624,.261,sky);
    box(0,.459,0,2.335,.081,.44,'#98533c');
    return true;
  }
  if(kind==='bhzKiosk'){
    box(0,-.48,0,3.7,2.925,3.08,white);
    for(const d of [-1,1])plane(0,1.206,d*1.56,2.22,1.015,'#c8d0bc','window4');
    marketRoof(B,F,0,0,2.452,4.111,3.536,.969,'#3073ad',1.652);
    if(q)for(let j=0;j<6;j++)plane(0,.158+j*.153,1.56,3.67,.019,'#b3b0a7');
    return true;
  }
  return false;
}
