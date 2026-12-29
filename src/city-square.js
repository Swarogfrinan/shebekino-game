'use strict';

// October 2013. Two local frames meet at the bend. Do not straighten the
// front of No. 58 to the incoming street or line up the two opposed turns.
function detailLeninaSquare({model,site,grades,stairs}){
  const A=Math.PI/2;
  model(554568539,{floors:5,color:'#e6d09f',ends:true,coat:'saffron',flatRoof:true,ac:true});
  // No. 50. The building spans a two metre rise in the regional DEM.
  // Grade the cut behind the shop back into the hill, keeping the pavement
  // at the foot of the seven risers, with separate access on both sides.
  const x=-655.65,z=727.35,a=Math.atan2(-16.9,-14.3),store=site(x,z,a);
  const anchor=store.point(0,4);
  grades.push({x,z,a,anchor,half:15.5,profile:[[-24,.36],[-11,0],[5.3,0]],fade:12});
  stairs.push({x,z,a,anchor,half:2.17,profile:[[0,1.14],[1.82,1.14],[4.06,0]]});
  for(const [u,v,t,d] of [[-653.7,743.5,Math.atan2(-15.4,18.2),-5.2],
                          [-639.35,726.55,Math.atan2(15.3,-18.3),5.12]]){
    stairs.push({x:u+d*Math.cos(t),z:v-d*Math.sin(t),a:t,anchor,half:1.28,
      profile:[[0,1.14],[1.36,1.14],[3.6,0]]});
  }
  const [rx,rz]=store.point(0,.84);
  stairs.push({x:rx,z:rz,a:a+A,anchor,half:.78,profile:[[2.14,1.14],[3.21,1.14],[11.07,0]]});
  store.rect('pavers',-12.6,.03,12.76,6.32);
  model(201483085,{platform:-.18,floors:1,floorHeight:4.04,color:'#e8e5de',flatRoof:true,squareFace:'magnit'});
  model(641342145,{floors:1,floorHeight:2.52,color:'#e0ded2',roof:'#386faa',pitch:.67,squareFace:'terminal'});
  model(201483099,{floors:5,floorHeight:3.01,color:'#b9ad91',roof:'#4b7093',pitch:1.04,squareFace:'hostel'});
  model(160393852,{floors:3,floorHeight:3.75,color:'#d5c9b2',roof:'#8f9796',pitch:2.41,squareFace:'hall'});
  model(160393862,{floors:3,floorHeight:3.7,color:'#d4d1c2',flatRoof:true,squareFace:'college'});
  model(160393858,{floors:2,floorHeight:3.67,color:'#ead7b9',roof:'#9b685b',pitch:1.41,squareFace:'fund'});
  model(223729655,{floors:2,color:'#e7d5ad',roof:'#809186',ac:true});
  model(201776752,{floors:5,color:'#edcca7',flatRoof:true,coat:'saffron',ends:true});
  model(223729665,{floors:6,color:'#afa99a',flatRoof:true,squareFace:'site'});

  {
    const {put,row,poly,rect,fence,car,poles}=site(-171.2,142.88,-2.295);
    // Parking below the clinic, whitewashed birches and the shop's loading side.
    poly('pavers',[701,-16.9],[745,-18.05],[768.3,-20.4],[769.4,-25],[747,-24],[742,-19.8],[701,-19]);
    poly('pavers',[750.5,-18.72],[757.83,-18.9],[766.21,-11.98],[763.9,-11.72]);
    rect('pavers',759.21,-12.1,789.02,-5.24);
    rect('parking',710,-36.95,725.31,-34.9);
    for(const u of [716.2,720,724,728.23,733.8,737.14,741.3,747.09,753.3]){
      put('tree',u,-7.26+Math.sin(u*2.7)*.7,0,{birch:true,height:11.5+Math.cos(u*2.7)});
    }
    for(const [u,v] of [[716,-26],[719.25,-27.09],[719,-28.43],[722,-41.41],[723,-44.3],[749.7,-20.71]])
      put('tree',u,v,0,{pine:true,height:u===756?13.85:11.53});
    put('noParking',700.14,7.53,-A,{both:true});
    put('parkSign',708.83,7.55,-A,{arrow:-1});
    put('parkSign',714.57,-7.71,A,{arrow:1});
    for(const u of [730,738,742.5,782.3,785.36,788.22]){
      put('tree',u,11.86+1.24*Math.sin(u),0,{birch:u<795,height:9.21+1.28*Math.sin(u)});
    }
    car(743.42,-27.22,-.015,'#712c33','classic');
    car(740.5,-27.32,.014,'#cfceca');
    car(741.4,-32.21,A-.07,'#799499');
    car(744.3,-35.13,A-.06,'#484749','jeep');
    car(726.19,-42.32,A,'#474c51');
    car(735.14,-1.7,-A+.02,'#dfdfd6','classic');
    car(741.39,-1.62,-A+.02,'#7b3737','wagon');
    car(746.71,-1.62,-A+.01,'#566069');
    put('noParking',753.87,8.29,-A,{low:true});
    put('redStop',764.22,-9.6);
    put('bin',758.8,-9.98);
    put('kiosk',779.51,-11.71);
    put('planter',784.85,-10.51);
    // The second pavilion opens toward the outside of the bend. Its blue
    // awning extends beyond the rear kiosk, over part of the boarding area.
    poly('parking',[777,6.1],[786,9.75],[803.31,9.16],[816.41,6.55],[823.04,1.9]);
    poly('pavers',[778.9,6.9],[785.89,9.83],[801.67,9.15],[817.11,6.45],[824.94,15.2],
      [801.3,21.64],[792.26,14.4],[779.1,12.85]);
    put('notice',801.16,12.7,Math.PI-.15);
    put('planter',802.11,12.16);
    put('bin',816.21,11.42);
    put('blueTent',820.71,12.72,Math.PI-.19);
    put('planter',817.91,10.22);
    fence('lawnRail',818.02,10.36,824.65,8.94);
    poly('parking',[789,-2.68],[795.45,-8.25],[799.31,-8.02],[803.29,-3.69]);
    car(794.35,-4.55,-A+.06,'#a84f3b','hatch');
    // Right bank parking before 50 let Oktyabrya. The road in front of this
    // small lot is angled. The bays face the shelter, not the main street.
    car(827.51,25.09,3.8,'#454e51','hatch');
    car(829.69,22.17,3.78,'#9b9f9f','hatch');
    car(836.43,13.07,-.94,'#e1e1dc','classic');
    put('priority',837.61,-.94,-A+.33);
    poles([[745.89,7.97],[778.31,7.47],[802.29,9.78],[836.98,-.28,Math.PI+.34],[856.15,-7.65,Math.PI+.49]]);
    fence('lawnRail',803.12,-5.05,813.45,-6.25);
    fence('lawnRail',813.45,-6.25,827.24,-9.42);
    fence('lawnRail',827.24,-9.42,840.75,-13.72);
    fence('lawnRail',840.75,-13.72,861.75,-23.53);
    fence('lawnRail',861.75,-23.53,866.67,-27.7);
    fence('lawnRail',866.67,-27.7,867.2,-31.51);
    row('hedge',829.58,-21.89,833.26,-23.85,1.23);
    row('hedge',836.1,-25.5,839.78,-27.41,1.25);
    for(const [u,v] of [[803.1,-26.44],[804.47,-27.28],[811.71,-28.11],[815.16,-29.85],
      [817.85,-31.06],[822.45,-34.6],[824.9,-36.06],[829.76,-40.17],[835.2,-42.24],[842.63,-46.55]])
      put('poplar',u,v,.82,{height:5.72+1.51*Math.sin(u)});
    put('bench',829.82,-34.32,-.541);
    row('bush',805.01,-20.1,809.13,-22.45,1.31);
    row('bush',847.31,-39.63,851.19,-42,1.16);
  }
  {
    // The axis from the administration to the monument is nearly transverse
    // to the street. Open up both short drives where they meet the parking.
    const {put,row,poly,rect,fence,car,zone,poles}=site(-732.2,809,-1.7685);
    rect('pavers',-66.89,-55.97,4.62,-52.95);
    rect('pavers',-35.84,-53.18,-31.54,-28.69);
    poly('parking',[13.57,-25.59],[61.94,-25.54],[63.42,-4.44],[59.23,-4.28],[52.4,-4.95],[16.4,-5.02],[12.35,-4.23]);
    fence('lowKerb',16.39,-25.36,59.71,-25.11);
    fence('lowKerb',18.86,-4.93,53.42,-4.83);
    car(17.31,-22.39,3.12,'#b3a896');
    car(20.37,-22.41,.03,'#3c4748','hatch');
    car(31.19,-22.48,3.15,'#2c6076','hatch');
    car(53.42,-22.52,3.13,'#e6e5df','classic');
    car(56.32,-22.53,.031,'#3f5147','classic');
    put('parkSign',51.62,-26.17,0,{accessible:true});
    put('noParking',40.18,-26.74,A,{both:true});
    put('bin',47.48,-26.71);
    rect('pavers',64.81,-65,122.4,-56.81);
    rect('pavers',66.76,-13.7,169.98,-3.51);
    poly('pavers',[108.35,-81.69],[111.64,-81.76],[111.64,-76.55],[108.35,-76.52]);
    // The monument and two banks of clipped evergreens separate the granite
    // platform from the civic frontage. Keep the apron free of parked traffic.
    put('granite',112.61,-49.39);
    for(const d of [-1,1]){
      const u=112.61+5.88*d;
      for(let j=0;j<5;j++)put('poplar',u+d*1.35*j,-50.6-j*.66,0,{height:4.42+j*.31});
      for(let k=0;k<3;k++)put('fir',108.43+d*(11.9+k*4.86),-71.42+.26*k,0,{height:14.8-k*1.07});
      put('triple',112.8+d*15.54,-54.78);
      put('bin',112.81+d*5.04,-48.55);
    }
    for(const u of [76.06,82.48,90,132,142,153,158])put('triple',u,-62.2);
    row('hedge',72.36,-63.38,91.26,-63.24,1.43);
    row('hedge',124.07,-62.97,142.18,-63.1,1.46);
    put('crest',146.68,-57.55);
    put('noEntry',177.52,-6.72);
    for(const u of [71,77,83,89,95,101,107,115.68,121.68,127.68,133.68,139.68,145.68,151.68,157.68,163.68,169])
      put('flowerBox',u,-6.17+.007*u,.003);
    for(let i=0;i<36;i++){
      const u=181.84+(i%6)*5.62+Math.sin(i*256)*1.69;
      const v=-20.42-6.02*Math.floor(i/6)-Math.cos(i*21.33);
      if(v< -42.1&&v> -45.15)continue;
      put('tree',u,v,0,{pine:true,wild:true,height:14.7+Math.sin(i)*2.12});
    }
    for(const u of [179.6,187.31,205.56,219.87,223.32,231.53,237.19,253.35,286.81])
      put('tree',u,-9.32+Math.cos(u)*1.46,0,{height:9+Math.cos(u*21)*2.3,birch:true});
    put('tree',274.75,-19.3,0,{height:11.48,width:.81});
    put('tree',275.64,-20.16,0,{height:10.91});
    for(const v of [-27.77,-31.6,-35.5,-39.3,-43.1,-46.8])put('topiary',270.94,v);
    put('seat',273.81,-18.22,-A);
    poly('pavers',[276.95,-15.86],[286.97,-16.41],[310,-16.08],[310,-22.41],
      [281.41,-49.87],[271.99,-49.87],[271.96,-24.29]);
    rect('flowers',266.51,-21.88,270.47,-15.07);
    put('planter',270.95,-6.04);
    put('planter',277.98,-6.04);
    rect('pavers',186.31,-84.33,190.54,-75.39);
    // A row of modest whitewashed trunks leaves long views of the far bank.
    for(let i=0;i<56;i++){
      const u=8.52+5.26*i+Math.sin(i*5.73)*.86;
      if(Math.abs(u-111.5)<3.05||Math.abs(u-241.8)<3.05)continue;
      put('tree',u,8.12+.0043*u+Math.sin(7.23*i)*.48,.28*i,{height:7.94+2.03*Math.sin(i*.892)});
    }
    for(const [u,v] of [[2.24,23.98],[8.65,18.35],[13.93,25.14],[40.07,21.84],[47.62,22.15],
        [146.94,23.75],[178.61,23.34],[204.61,26.83],[268.8,29.52]])
      put('tree',u,v,0,{height:10+Math.sin(u)*2.4});
    for(const u of [54,123.54,149.02,204.66]){
      put('seat',u,10.09+.007*u);
      put('bin',u+1.6,10.03+.007*u);
    }
    poles([[16.3,6.39],[48.52,6.51],[81.3,6.7],[112.04,7.36],[145.39,7.51],[177.11,7.67],
      [208.17,7.92],[239.64,8.07]]);
    put('priority',225.87,7.98,-A);
    zone('Площадь Ленина',[65.2,-4.5],[171.46,-3.44],[171.1,-65.19],[64.25,-66]);
    zone('Берег',[6.26,5.91],[316.38,8.18],[313.11,38],[10.63,33.64]);
  }
}

// Architectural details refer to the outside of an actual wall, not an
// axis-aligned bounding box. Keep the three different setbacks of the plaza.
function drawSquareFacade(B,F,i,L,H,bottom,q,role){
  const {p,plane,box,post}=F,R=L*.5;
  const red='#bd262d',cream='#e5e3d8',metal='#5c5b55',blue='#2c5890';
  function windows(count,low,height,width,variant=0,skip=-1){
    const pitch=L/count;
    for(let j=0;j<count;j++){
      if(j===skip)continue;
      const x=-R+(j+.5)*pitch;
      plane(x,low,.098,width,height,'white','window'+((j+variant)%6));
      if(q>1)box(x,low-.065,.131,width+.13,.088,.186,cream);
    }
  }
  function steps(x,y,z,width,count=5,step=.32){
    const dy=y/count,foot=Math.min(-.46,bottom-.28);
    for(let j=0;j<count;j++)box(x,foot,z+(j+.52)*step,
      width,(count-j)*dy-foot,step+.021,j%2?'#9c978e':'#a9a399');
  }
  if(role==='magnit'){
    const h=H-1.54;
    plane(0,bottom,.066,L,1.14-bottom,red);
    box(0,H-.57,.155,L+.07,.66,.36,red);
    if(q>1)for(let k=-R+.8;k<R-.1;k+=.85)plane(k,1.14,.079,.014,H-1.69,'#b2aea6');
    if(i===3){
      // Upper red entry, enclosed landing and a ramp to its right.
      plane(0,1.15,.079,4.87,h,'#782324');
      for(const d of [-1,1]){
        // Leave headroom under the canopy where the accessible route
        // turns onto the landing, clear of the cheek wall and its coping.
        const soffit=d>0?3.29:1.01;
        box(2.71*d,soffit,.57,1.12,h+1.59-soffit,1.27,'#c7c3bb');
        box(2.71*d,-.25,.78,1.15,1.39,1.61,red);
        box(d*.78,1.15,.154,1.49,2.4,.15,red);
        plane(d*.78,2.01,.236,1.37,1.39,'#c8d5d9','window0');
        if(q&&d<0)for(let j=0;j<4;j++)box(2.71*d,1.52+j*.58,1.214,1.12,.025,.02,'#aeaca6');
      }
      box(0,H-.71,.57,6.83,.91,1.48,'#dcd6cf');
      plane(0,H-.67,1.32,5.74,.81,'white','МАГНИТ',1.11);
      box(0,-.4,.92,4.34,1.54,1.84,'#98948b');
      steps(0,1.14,1.82,4.32,7);
      for(const d of [-1,1]){
        box(d*2.35,-.3,d>0?2.16:1.48,.39,1.95,d>0?1.365:2.75,red);
        B.quad(p(2.35*d,-.3,2.7),p(2.35*d,-.3,4.19),p(2.35*d,.52,4.19),p(2.35*d,1.61,2.7),red);
        B.rod(p(2.35*d,1.65,2.66),p(2.35*d,.54,4.19),.17,red,4);
      }
      for(let j=0;j<3;j++){
        plane(4.09+2.35*j,1.61,.083,2.19,1.98,'white','window5');
        if(q)box(4.09+2.35*j,1.55,.14,2.32,.081,.27,'#c4c6bf');
      }
      for(const z of [.11,1.58])B.quad(p(3.21,-.37,z),p(R,-.37,z),p(R,.025,z),p(3.21,1.14,z),'#c3b9b1');
      B.quad(p(3.21,1.14,.11),p(R,.025,.11),p(R,.025,1.58),p(3.21,1.14,1.58),'#b2b0a7');
      B.rod(p(3.21,1.95,1.58),p(R,.835,1.58),.041,red);
      for(let j=0;j<9;j++)post(3.21+j*(R-3.21)/8,1.14-j*1.115/8,1.58,.027,.81,red);
      plane(-7,1.21,.084,1.75,2.13,'white','door');
      box(-7,3.54,.71,2.61,.13,1.38,red);
    }else if(i===2||i===0){
      const x=i===2?5.12:-5.2;
      plane(x,1.15,.08,1.54,2.22,'white','door');
      box(x,3.53,.89,2.76,.12,1.88,red);
      box(x,.02,.71,2.59,1.13,1.39,red);
      steps(x,1.14,1.36,2.52,7);
      for(const d of [-1,1]){
        post(x+d*1.25,1.16,1.29,.033,.82,red);
        B.rod(p(x+d*1.25,1.98,1.29),p(x+d*1.25,.84,3.54),.039,red);
      }
      if(q&&i===2)for(let j=0;j<3;j++)box(-6+j*1.71,2,.29,.88,.58,.34,'#c6c6bf');
    }
    return true;
  }
  if(role==='terminal'){
    plane(0,bottom,.04,L,.19-bottom,'#a49e8c');
    if(q)for(let j=1;j<=16;j++)plane(0,.18+j*.16,.066,L,.016,'#bdb9ac');
    if(i===1){
      for(const x of [-5.62,-3.56,-.52]){
        plane(x,.23,.093,1.04,2.18,'white','door');
        if(q)box(x,2.43,.32,1.42,.09,.63,'#adb5b7');
      }
      const c=3.71;
      for(const dx of [-2.66,2.66])for(const z of [.22,4.48])post(c+dx,-.33,z,.081,3.09,'#f3efe3');
      box(c,2.66,2.44,6.04,.18,5.44,'#eff0e6');
      const corners=[[-3.14,-.38],[3.14,-.38],[3.14,5.26],[-3.14,5.26]];
      for(let j=0;j<4;j++){
        const [l,b]=corners[j],[r,f]=corners[(j+1)%4];
        B.tri(p(c+l,2.86,b),p(c+r,2.86,f),p(c,6.21,2.44),blue,[.91,.73,1.1,.84][j]);
        if(q)for(let k=1;k<11;k++){
          const a=k/11;
          B.rod(p(c+l*a,6.21-3.35*a,2.44+(b-2.44)*a),p(c+r*a,6.21-3.35*a,2.44+(f-2.44)*a),.026,'#356ca5');
        }
      }
      box(c+2.68,.54,1.44,.14,1.83,2.71,'#a5a9a4');
      box(c+2.39,.38,1.46,.57,.11,2.49,'#55697d');
      box(c-2.57,2.07,4.58,.5,.61,.082,blue);
      plane(c-2.57,2.18,4.629,.4,.44,'#e1e2d9');
      box(c-2.57,2.29,4.643,.33,.18,.04,'#292d31');
      plane(1.09,1.31,.079,.55,.39,blue);
    }
    return true;
  }
  if(role==='hostel'){
    plane(0,bottom,.057,L,.42-bottom,'#98958b');
    plane(0,.43,.048,L,3.13,'#e3dfce');
    const count=L>20?17:3;
    if(q)for(let j=0;j<4;j++)for(let k=0;k<4;k++){
      const y=4.81+j*3.01+.28*k;
      for(const d of [-1,1])plane(d*(R-3.26),y,.065,6.47,.112,'#a56749');
    }
    for(let j=0;j<5;j++)windows(count,1.39+j*3.01,1.42,L>20?2.45:1.88,j,i===1&&!j?8:-1);
    if(i===1){
      box(0,.15,.86,8.74,.37,1.65,'#8e8b81');
      steps(0,.52,1.66,8.7,3);
      plane(-1.59,.48,.087,1.66,2.36,'white','door');
      plane(1.59,.48,.087,1.66,2.36,'white','door');
      box(0,2.88,1.11,9.7,.32,2.28,blue);
      box(0,3.2,1.11,9.82,.07,2.29,'#cfc7b8');
      box(0,12.19,.176,24,.96,.19,blue);
      plane(0,12.23,.281,19.84,.88,'white','УСПЕХ РОССИИ В НАШИХ РУКАХ',1.16);
      for(const d of [-1,1])for(let k=0;k<3;k++){
        plane(10.84*d,12.85-.24*k,.273,1.95,.23,['#eceae6','#345793','#b54143'][k]);
      }
    }
    return true;
  }
  if(role==='hall'){
    plane(0,bottom,.045,L,.72-bottom,'#b6aea2');
    for(const y of [.65,4.08,7.83,H-.48])box(0,y,.054,L+.19,.14,.22,'#f1ebdc');
    for(const d of [-1,1])box(d*(R-.27),.69,.087,.44,H-.9,.24,'#ede5d7');
    if(i===0){
      // Four central bays in a shallow triangular pediment.
      for(let j=0;j<3;j++)for(let k=0;k<12;k++){
        const x=(k-5.5)*3.29,y=j*3.75+1.49;
        if(!j&&(k===5||k===6))continue;
        plane(x,y-.08,.165,1.96,2.22,'#edeade');
        plane(x,y,.191,1.76,2.04,'white','window5');
        if(q)box(x,y-.11,.198,2.03,.099,.23,'#f1ede0');
      }
      for(const d of [-1,1]){
        for(const x of [3.33,6.59,9.85])box(d*x,.76,.124,.43,H-.95,.41,'#eee8d8');
        box(2.02*d,.72,1.74,.35,2.61,.36,'#ede9db');
        plane(d*.71,.72,.127,1.35,2.44,'white','door');
        plane(d*2.68,1.86,.132,.52,.71,'#ad3f36');
        box(d*2.79,3.87,.33,.21,1.25,.27,'#ede5d6');
      }
      steps(0,.74,2.07,5.22,5);
      box(0,.06,1.06,5.18,.68,2.12,'#ada493');
      box(0,3.31,1.05,5.62,.37,2.39,'#f3f0e2');
      box(0,3.68,1.05,5.76,.086,2.56,'#ac9786');
      B.tri(p(-10.51,H-.08,.354),p(10.51,H-.08,.354),p(0,H+1.93,.354),'#cdc5ad',1.02);
      for(const d of [-1,1])B.rod(p(d*10.66,H-.04,.354),p(0,H+2.02,.354),.14,'#efe7d9');
      F.disk(0,H+.77,.385,.48,'#a13e37');
      F.disk(0,H+.79,.395,.22,'#e6b753');
      post(0,H+1.85,.38,.045,3.19,metal);
      for(let k=0;k<3;k++)plane(1.03,H+4.41-.42*k,.39,2.07,.42,['#f8f5e8','#224b8c','#ab3833'][k]);
    }else for(let j=0;j<3;j++)windows(Math.round(L/3.45),1.48+3.75*j,2.04,1.65,4+j);
    return true;
  }
  if(role==='college'){
    plane(0,bottom,.062,L,1.09-bottom,'#b0a795');
    if(L<4)return true;
    if(i===0||i===5){
      for(let k=0;k<3;k++){
        const y=k*3.7+1.41;
        plane(0,y,.065,L-5.87,2.31,'#454d53');
        const n=Math.floor((L-5.87)/2.52),pitch=(L-5.87)/n;
        for(let j=0;j<n;j++)
          plane((j+.5-n/2)*pitch,y+.039,.077,pitch-.025,2.21,j%5===1?'#bfbfbb':'#e2e4df','window5');
        if(q)box(0,y-.09,.147,L-5.68,.12,.246,'#c5c6c5');
      }
      for(const d of [-1,1])for(let k=0;k<5;k++)plane(d*(R-1.43),1.86*k+2.04,.07,.87,.61,'#596064');
      if(i===0){
        box(0,3.01,.96,7.44,.27,2.11,blue);
        box(0,.24,.92,6.75,.34,1.9,'#a7a5a1');
        steps(0,.58,1.85,6.77,4);
        for(let j=-1;j<2;j++)plane(j*1.65,.58,.114,1.61,2.43,'white','door');
      }
    }else if(L>12){
      for(let j=0;j<3;j++)windows(Math.max(3,Math.floor(L/3.8)),1.44+j*3.7,1.83,1.78,4+j);
    }
    return true;
  }
  if(role==='fund'){
    plane(0,bottom,.066,L,1.23-bottom,'#a36b54');
    if(i===11){
      plane(0,1.07,.111,2.99,2.63,'white','door');
      plane(0,4.09,.109,3.34,4.65,'white','window5');
      for(let j=0;j<6;j++){
        const radius=6.9-.53*j;
        for(let k=0;k<12;k++){
          const a=(k-6)*.128,b=(k-5)*.128;
          const pt=(t,r,y)=>p(r*Math.sin(t),y,r*Math.cos(t)-.9);
          const y=.18*(j+1);
          B.quad(pt(a,radius,y-.47),pt(b,radius,y-.47),pt(b,radius,y),pt(a,radius,y),'#918476');
          B.quad(pt(a,radius,y),pt(b,radius,y),pt(b,radius-.58,y),pt(a,radius-.58,y),'#c1b6a4');
        }
      }
      box(0,.3,1.12,5.73,.78,3.12,'#ada799');
      for(const d of [-1,1]){
        post(d*2.33,1.05,2.15,.34,2.62,'#e5d2b7',.34,8);
        box(d*2.33,3.57,2.15,.76,.14,.74,'#e2c6a9');
      }
      box(0,3.69,1.15,9.67,.67,3.63,blue);
      plane(0,3.72,2.984,9.54,.58,'white','ОТДЕЛЕНИЕ ПЕНСИОННОГО ФОНДА РОССИИ',1.21);
      box(0,4.37,1.15,9.79,.112,3.78,cream);
      box(0,6.64,.035,3.68,1.83,.18,'#78929d');
      plane(0,6.65,.135,3.49,1.76,'white','window5');
      box(0,8.47,.04,3.71,.12,.26,'#d6ccc2');
    }else if(i===0||i===12||i===10){
      plane(0,1.82,.104,1.33,5.15,'white','window4');
      box(0,4.01,.117,1.4,.1,.07,'#e4ded2');
    }else if(L>5){
      const n=Math.round(L/3.28);
      for(let j=0;j<2;j++)windows(n,1.84+3.5*j,1.67,1.39,1+j);
      if(i===1)for(let k=0;k<4;k++){
        const x=R-1.82-k*3.14;
        plane(x,1.1,.118,2.75,2.83,'#bda789');
        plane(x,1.81,.135,1.57,1.7,'white','window4');
        box(x+1.45,1.09,.47,.47,2.96,1.02,'#e1ccac');
        box(x,3.93,.43,3.27,.16,1,'#e3d2b8');
      }
    }
    return true;
  }
  if(role==='site'){
    for(let j=0;j<6;j++){
      const n=Math.round(L/3.36);
      box(0,.34+j*3.06,.07,L+.13,.158,.17,'#89837a');
      for(let k=0;k<n;k++)plane((k+.5-n/2)*L/n,1.06+3.06*j,.1,1.99,1.72,'#3f3932');
    }
    return true;
  }
  return false;
}


// The scanned 9 by 6 m rectangle is open metalwork and a raised deck.
// The ridge runs across the depth and the foreground steps face the square.
function drawSquareStage(B,F,width,depth,q){
  const half=width/2,d=depth/2,{p,box,post}=F;
  const steel='#347fa7',hi='#4f98bc';
  function beam(x,y,z,X,Y,Z,r=.042){
    B.rod(p(x,y,z),p(X,Y,Z),r,steel,4);
  }
  box(0,.82,0,width,.19,depth,'#59656d');
  box(0,.78,0,width+.05,.07,depth+.07,steel);
  for(const z of [-d,d]){
    for(const dir of [-1,1]){
      const x=dir*half;
      post(x,-.38,z,.073,5.63,steel);
      beam(x,5.21,z,0,6.14,z,.066);
      beam(x,.12,z,0,.12,z,.051);
      beam(x,1.02,z,0,1.02,z,.045);
      beam(x,5.21,z,0,5.21,z);
      if(q){
        for(let j=0;j<4;j++){
          const a=j/4,b=(j+1)/4;
          beam(a*x,5.21,z,b*x,6.14-b*.93,z,.027);
          beam(a*x,5.21,z,a*x,6.14-a*.93,z,.027);
        }
        beam(x*.96,.04,z,x*.66,.92,z,.033);
        beam(x*.66,.04,z,x*.96,.92,z,.033);
        post(.66*x,-.39,z,.053,1.3,steel);
        post(x*.97,0,z,.037,5.23,hi);
      }
    }
    beam(0,5.22,z,0,6.13,z);
    if(z<0){
      beam(-half,1.98,z,half,1.98,z);
      for(let k=-2;k<=2;k++)post(half*k/3,.88,z,.04,1.11,hi);
    }
  }
  for(const s of [-1,1]){
    const x=s*half;
    beam(x,5.21,-d,x,5.21,d,.072);
    beam(x,.16,-d,x,.16,d);
    for(const h of [1.01,1.48,1.94])beam(x,h,-d,x,h,d);
    for(let i=0;i<4;i++){
      const z=depth*(i+1)/5-d;
      post(x,-.36,z,.052,2.32,steel);
      if(q)beam(x,5.21,z,0,6.14,z,.03);
    }
    if(q){
      beam(x,2,-d,x,5.21,d,.029);
      beam(x,2,d,x,5.21,-d,.029);
    }
    const a=3.33*s;
    for(let k=0;k<6;k++)box(a,.83-k*.164,d+.14+k*.3,1.58,.12,.33,'#457598');
    for(const k of [-.78,.78]){
      post(a+k,0,d+1.64,.044,.91,steel);
      post(a+k,.83,d,.044,1.02,steel);
      beam(a+k,1.85,d,a+k,.91,d+1.64);
    }
  }
  beam(0,6.14,-d,0,6.14,d,.066);
}

function drawSquareProp(B,F,o,q){
  const {p,box,plane,post}=F,{kind}=o;
  const dark='#3c4846',ivory='#e6e2d3',blue='#2a5689';
  if(kind==='lawnRail'){
    const a=o.step/2;
    post(-a,-.06,0,.034,.75,dark);
    box(0,.14,0,o.step,.039,.037,dark);
    box(0,.58,0,o.step,.041,.039,dark);
    if(q)for(let k=0;k<3;k++){
      const center=-a+(k+.5)*o.step/3;
      const at=j=>p(center+.158*o.step*Math.cos(j*Math.PI/7),.136+.41*Math.sin(j*Math.PI/7));
      for(let j=0;j<7;j++)B.rod(at(j),at(j+1),.012,dark,3);
    }
    return;
  }
  if(kind==='flowerBox'){
    box(0,-.045,0,1.33,.52,.86,'#d7cdb5');
    box(0,.44,0,1.38,.074,.92,ivory);
    box(0,.51,0,1.22,.047,.75,'#64583d');
    for(const z of [.444,-.444])for(const d of [-1,1])B.rod(p(d*.64,.071,z),p(-d*.64,.44,z),.027,'#77929f',4);
    for(let j=0;j<10;j++){
      const u=(j%5-2)*.238,v=Math.floor(j/5)*.32-.16,h=.68+.061*Math.cos(j);
      post(u,.529,v,.076,h-.51,'#557045',.16,5);
      post(u,h,v,.116,.064,j%3?'#b8b55e':'#bf5c4c',.041,5);
    }
    return;
  }
  if(kind==='noEntry'||kind==='parkSign'){
    post(0,-.16,0,.044,2.78,'#96938b');
    if(kind==='noEntry'){
      F.disk(0,2.52,.083,.364,ivory,.83,18);
      F.disk(0,2.52,.096,.332,'#b63434',1,18);
      plane(0,2.46,.11,.5,.122,ivory);
    }else{
      box(0,2.16,.045,.67,.67,.071,ivory);
      plane(0,2.183,.089,.621,.619,'#245395');
      plane(-.106,2.27,.102,.069,.45,'white');
      F.disk(.031,2.585,.1,.132,ivory);
      F.disk(.031,2.585,.111,.069,'#245395');
      plane(-.027,2.45,.124,.15,.062,'white');
      plane(-.027,2.656,.124,.15,.062,'white');
      box(0,1.86,.044,.662,.277,.064,ivory);
      if(o.arrow){
        box(0,1.97,.086,.38,.04,.027,dark);
        B.tri(p(o.arrow*.22,1.99,.108),p(o.arrow*.096,2.07,.108),p(o.arrow*.096,1.91,.108),dark,1);
      }
      if(o.accessible){
        F.disk(0,1.98,.089,.091,dark);
        F.disk(0,1.98,.101,.066,ivory);
        F.disk(0,2.074,.136,.037,dark);
        box(.052,1.991,.137,.127,.03,.021,dark);
      }
    }
    return;
  }
  if(kind==='notice'){
    box(0,1.19,0,1.92,1.11,.07,'#bcbab2');
    for(const d of [-1,1])post(d*.79,0,0,.035,1.19,dark);
    for(let i=0;i<23;i++)plane(-.82+(i*19%41)*.039,1.22+(i*7%11)*.067,.04+i*.002,
      .16+i%3*.046,.24+i%2*.1,['#efefe5','#b4c6cf','#cacbc1','#e6d79e'][i%4]);
    return;
  }
  if(kind==='blueTent'){
    for(const d of [-1,1])for(const z of [-1.96,1.96])post(d*3.13,-.31,z,.052,2.92,dark);
    box(0,2.45,0,6.58,.28,4.24,'#243757');
    for(const d of [-1,1]){
      B.quad(p(-3.34,2.7,d*2.15),p(3.34,2.7,d*2.15),p(3.34,3.54,0),p(-3.34,3.54,0),'#31507d');
      B.tri(p(3.34*d,2.69,-2.14),p(3.34*d,2.69,2.14),p(3.34*d,3.54,0),'#375583',.93);
    }
    if(q)for(let i=0;i<11;i++){
      const x=-3.29+(i+.5)*.598;
      for(let j=0;j<8;j++){
        const end=(t,v)=>p(x+(t/8-.5)*.6,2.43-.13*Math.sin(t*Math.PI/8)+v,2.13);
        B.quad(end(j,0),end(j+1,0),end(j+1,.06),end(j,.06),ivory);
      }
    }
    for(const x of [-1.98,0,1.98]){
      post(x,0,0,.067,.83,dark);
      box(x,.8,0,.82,.08,.82,ivory);
      for(const z of [-.76,.76])box(x,.11,z,.58,.47,.54,dark);
    }
    return;
  }
  if(kind==='redStop'){
    for(const u of [-3.61,0,3.61]){
      box(u,-.28,0,.21,2.88,2.61,'#b6b29f');
      if(q)for(const d of [-1,1])for(let i=0;i<12;i++)
        box(u+d*.111,1+(i%4)*.26,(Math.floor(i/4)-1)*.52,.035,.23,.41,
          ['#cab812',ivory,'#87827b','#adb8be'][(i*7+Math.round(u+5))%4]);
    }
    box(0,2.52,0,8.35,.48,3.32,'#a24039');
    box(0,2.98,0,8.48,.085,3.55,'#73756e');
    for(const d of [-1,1])box(d*1.83,.48,-.61,3.48,.128,.52,'#635d4c');
    return;
  }
  if(kind==='triple'){
    post(0,-.11,0,.182,.91,dark,.097,8);
    post(0,.78,0,.08,3.47,dark,.062,8);
    for(const d of [-1,0,1]){
      const x=d*.69,h=d?3.92:4.26;
      if(d)B.rod(p(0,3.19),p(x,h-.16),.048,dark);
      post(x,h-.26,0,.075,.22,dark,.14);
      post(x,h-.04,0,.152,.39,'#e1ddc2',.26);
      post(x,h+.35,0,.29,.19,dark,.021);
    }
    return;
  }
  if(kind==='crest'){
    for(let i=0;i<3;i++)box(0,i*.16,0,3.2-.49*i,.17,3.2-.49*i,'#c7c3b9');
    box(0,.49,0,1.55,1.41,1.55,'#e0dbcb');
    box(0,.83,.797,.96,.78,.073,dark);
    post(0,1.89,0,.137,6.86,'#d9d4c6');
    box(0,8.74,0,1.35,1.26,1.35,blue);
    F.disk(0,9.42,.685,.37,'#d4ab44');
    for(const x of [-2.57,2.57])post(x,0,0,.042,6.95,'#92938c');
    return;
  }
  if(kind==='granite'){
    // A stationary cast monument on stepped red granite.
    for(let j=0;j<4;j++)box(0,-.24+.17*j,0,6.54-.68*j,.43,4.68-.56*j,'#9b6551');
    box(0,.71,0,2.21,.25,1.94,'#74453a');
    box(0,.89,0,1.93,2.21,1.69,'#88523f');
    box(0,3.08,0,2.05,.15,1.84,'#744639');
    const bronze='#3a4039';
    box(0,3.21,0,1.73,.11,1.52,bronze);
    for(const d of [-1,1]){
      box(.29*d,3.32,.16+d*.21,.34,.19,.62,bronze);
      B.rod(p(.29*d,3.46,.04+d*.21),p(.21*d,5,.06),.168,bronze,7,.25);
    }
    post(0,4.36,0,.64,1.71,bronze,.54,9);
    post(0,6.04,0,.54,.27,bronze,.24,8);
    post(0,6.26,0,.19,.28,bronze);
    post(-.035,6.41,.03,.207,.36,bronze,.29,8);
    post(-.035,6.77,.03,.29,.23,bronze,.09,8);
    B.rod(p(-.45,6.01,0),p(-.68,5.48,.35),.203,bronze);
    B.rod(p(-.68,5.48,.35),p(-.2,5.85,.56),.162,bronze);
    B.rod(p(.48,6.01,0),p(.66,4.85,.16),.19,bronze,7,.126);
  }
}


// Inlaid slabs on the civic square before the later reconstruction.
// Work in the same frame as the flower boxes and the monument. The irregular
// boundary comes from the survey and also clips the pattern at the two drives.
function paintLeninaSquare(ctx,quality,areas,outline){
  const lot=areas.find(o=>o.kind==='square'&&Math.hypot(o.p[0]+755,o.p[1]-910)<75);
  if(!lot)return;
  ctx.save();
  outline(lot.p);ctx.clip();
  ctx.translate(-732.2,809);ctx.rotate(1.7685);
  const brick='#a4554d',stone='#bcb1a7',ivory='#d7cfbf',sage='#8a9e93';
  function rect(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(x,y,w,h)}
  function diamond(x,y,r,c){
    ctx.save();ctx.translate(x,y);ctx.rotate(Math.PI/4);
    const a=r/Math.SQRT2;rect(-a,-a,a*2,a*2,c);ctx.restore();
  }
  rect(63,-66,110,65,stone);
  for(const z of [-61,-9.6]){
    rect(65,z,108,1.34,brick);rect(65,z+.46,108,.42,ivory);
  }
  for(const x of [70.2,89.4,135.2,155.4,166.2]){
    rect(x,-60.63,1.26,52.26,brick);rect(x+.42,-60.63,.42,52.26,ivory);
  }
  for(const u of [80.4,145.8])for(let n=0;n<3;n++){
    const v=-17.4-n*17.4;
    for(const [r,c] of [[6.2,brick],[5.6,ivory],[5,brick],[4.4,stone],[2,sage],[1.3,brick]])
      diamond(u,v,r,c);
  }
  rect(109.8,-61.2,5.4,52.8,brick);
  rect(110.4,-61.2,4.2,52.8,ivory);
  rect(111,-61.2,3,52.8,stone);
  // Butt joints give the stepped edge of the inset its blocky outline.
  const contour=[[-17,-2],[-16,-6],[-12,-7],[-10,-10],[-5,-10],[-4,-13],[0,-12],
    [3,-11],[5,-9],[9,-10],[10,-7],[15,-4],[14,0],[18,1],[16,5],[11,4],
    [9,8],[4,9],[3,12],[-3,12],[-5,9],[-8,10],[-10,7],[-15,5],[-14,2],[-17,2]];
  const path=[];
  for(let i=0;i<contour.length;i++){
    const [x,y]=contour[i],[u,v]=contour[(i+1)%contour.length];
    const n=Math.max(Math.abs(x-u),Math.abs(y-v));
    for(let k=0;k<n;k++){
      const X=112.5+Math.round(x+(u-x)*(k+1)/n),Y=-26.4+Math.round(y+(v-y)*k/n);
      path.push([X,Y],[X,Y+Math.round((v-y)*(k+1)/n)-Math.round((v-y)*k/n)]);
    }
  }
  ctx.beginPath();for(const [x,y] of path)ctx.lineTo(x,y);ctx.closePath();
  ctx.lineJoin='miter';
  for(const [w,c] of [[3.3,brick],[2.25,ivory],[1.2,brick]]){
    ctx.strokeStyle=c;ctx.lineWidth=w;ctx.stroke();
  }
  ctx.fillStyle=sage;ctx.fill();
  if(quality===2){
    ctx.beginPath();
    for(let x=64.8;x<174;x+=.3){ctx.moveTo(x,-66);ctx.lineTo(x,-3)}
    for(let y=-66;y<-3;y+=.3){ctx.moveTo(64,y);ctx.lineTo(174,y)}
    ctx.strokeStyle='#51494057';ctx.lineWidth=.024;ctx.stroke();
  }
  ctx.restore();
}
