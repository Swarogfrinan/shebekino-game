'use strict';

// Lenina near the pool. Positions use the same local datum as the church.
// Keep the two drives offset. The MFC, veranda and pool sit on different
// levels, separated by gently graded promenades.
function detailLeninaBasin({model,site,grades,stairs}){
  const A=Math.PI/2,street=site(-732.2,809,-1.7685);
  const {point,car,put,poly,rect,row,fence,poles,zone}=street;
  const club=streetFront(site,201776746,3);
  const mfc=streetFront(site,201776748,4);
  model(201776746,{basin:'club',floors:1,floorHeight:3.34,color:'#b3cde4',roof:'#635f59',
    pitch:1.75,shape:'hipped',ridge:3,noChimney:true,sill:levelFront(club,grades,12.7,-9.6,3.8,5.7)});
  model(201776748,{basin:'centre',floors:1,floorHeight:4.29,color:'#ced7dd',flatRoof:true,
    sill:levelFront(mfc,grades,15.38,-1.4,6.51,6.4)});
  const deck=streetFront(site,-219,3);
  model(-219,{openSides:true,noChimney:true,floors:1,floorHeight:2.37,roof:'#795140',ridge:3,
    pitch:1.18,shape:'hipped',sill:levelFront(deck,grades,6.04,-11.98,.8,4.8)});
  // Shorter roofs in the first rank, a three-storey house behind the gate.
  for(const [id,color,roof,floors,type] of [
    [-214,'#d7c7ae','#968e84',1],[-215,'#d3b88b','#654947',3],
    [-216,'#a69b84','#8d8a76',1,'shed'],[-217,'#bd9b84','#885546',1],
    [-218,'#ba8267','#825042',2]
  ])model(id,{color,roof,shape:'hipped',floors,floorHeight:type?2.36:2.96,ends:!!type,
    balcony:floors>1,pitch:type?.38:floors>1?2.77:1.91});
  for(const [u,v,U,V,d,c] of [
    [823.2,12.82,825.68,12.87,1.81,'#51779a'],[825.68,12.87,847.2,15.01,1.76,'#918d7b'],
    [847.2,15.01,856.11,18.3,1.86,'#21528c'],[856.11,18.3,862.1,20.87,1.98,'#305488'],
    [862.1,20.87,861.75,27.28,1.97,'#c7ae86'],[861.75,27.28,868.53,30.23,1.97,'#cfbda3'],
    [878.2,25.72,894.17,35.81,1.99,'#1d4b8a'],[894.17,35.81,918.46,36.71,2.1,'#194789'],
    [925.64,43.17,937.16,43.58,2.12,'#184590']
  ])fence('yardPanel',u,v,U,V,{height:d,color:c,fenceWidth:.087});
  put('tree',854.94,15.78,1.42,{birch:true,height:11.35});
  row('bush',823.9,10.36,836.2,11.58,1.74,{height:.91});
  row('bush',846.36,12.62,849.39,13.13,1.14);
  // A local apron in the private sector, independent of the access road
  // on the other side of the club. The narrow end does not open to the rear.
  poly('gravel',[835.2,2.91],[841.88,2.64],[848.91,7.23],[864.3,12.79],[877.84,16.9],
    [877.87,28.76],[868.99,30.6],[864.4,20.17],[844.12,12.31],[837.91,8.52]);
  poly('pavers',[815,4.11],[835.94,3.81],[837.56,6.5],[815,7.54]);
  poly('pavers',[841.73,2.98],[904.75,2.62],[919.21,2.78],[920.56,29.3],
    [907.44,30.41],[895.84,17.26],[875.55,13.59],[846.12,6.91]);
  fence('clubRail',847.34,3.74,895.06,3.34,{fenceWidth:.064});
  fence('clubRail',852.61,8.09,866.55,10.21,{fenceWidth:.064});
  row('fir',865.97,10.97,874.89,12.46,1.95,{height:2.51});
  put('tree',875.5,29.7,.9,{height:7.8});
  car(870.1,22.58,-2.62,'#bbbcbc');
  car(873.72,24.71,3.17,'#973a31','boxVan');
  car(866.25,24.21,.087,'#daa234','flatbed');
  put('clubHut',875.3,16.98,Math.PI,{step:3.4,fenceWidth:3.48});
  // A break in the low rails leads to the club's main door. Along
  // the south edge they change to black chain posts.
  fence('chain',897.48,3.46,900.16,3.45,{fenceWidth:.075});
  fence('chain',903.02,3.44,916.7,3.38,{fenceWidth:.075});
  put('bin',901.59,9.12);
  for(const x of [1.91,5.27,8.68]){
    if(x!==5.27)deck.put('verandaTable',x,-1.72,0,{step:2.04,fenceWidth:1.65});
    deck.put('verandaTable',x,-8.25,Math.PI,{step:2.04,fenceWidth:1.65});
  }
  deck.put('verandaTable',9.15,-5.01,A,{step:2.04,fenceWidth:1.65});
  rect('pavers',920.2,18.46,939.02,36.63);
  poly('parking',[922.2,18.36],[935.37,18.4],[935.31,34.83],[922.31,34.77]);
  car(928.63,21.13,.098,'#81383b','jeep');
  car(925.27,31.42,3.09,'#484550','wagon');
  row('fir',925.48,16.49,933.17,16.69,2.11,{height:2.87});
  fence('clubRail',924.31,15.49,932.96,15.57,{fenceWidth:.08});
  for(const u of [908.13,911.65,915.16,917.1])put('orb',u,13.65,0,{height:.82});
  // Steps and ramp to the left-hand entrance. The broad blank panel
  // on the right, facing the drive, was already there in 2013.
  mfc.rect('pavers',-.37,-.21,30.1,7.63);
  mfc.rect('pavers',1.25,4.44,11.67,9.15);
  raisedShop(mfc,stairs,4.78,1.037,7,3.29,1.62,{rails:[-3.18,2.86]});
  mfc.put('bin',.69,3.71);
  mfc.put('bench',13.37,.884);
  put('fir',901.2,-11.91,.73,{height:5.33});
  put('tree',895.3,-13.17,.73,{height:6.19});
  put('tree',915.2,-12.49,1.57,{height:4.8});
  put('fir',909.42,-11.76,.66,{height:4.39});
  for(const u of [889.13,911.12])put('poolPot',u,-7.98);
  rect('pavers',884.4,-17.29,894.86,-6.5);
  rect('pavers',924.02,-18.54,928.01,-6.61);
  poly('pavers',[922.06,2.54],[929.89,2.56],[938.21,5.47],[940.95,15.31],[922.32,15.31]);
  poly('parking',[930.64,2.51],[939.06,7.67],[958.42,7.47],[966.52,2.08]);
  poles([[937.09,-8.19],[962.72,-8.02],[995.14,-8.68]],0);
  // Three paths meet at the vertex of the lawn. In particular this is
  // a promenade, the public drive runs to its south.
  const entrance=streetFront(site,201776889,14),hall=streetFront(site,201776889,12);
  model(201776889,{basin:'pool',floors:2,floorHeight:4.71,color:'#e4ddc6',roof:'#75858e',
    flatRoof:true,sill:levelFront(hall,grades,24.86,-10.65,7.85,8.5)});
  rect('pavers',936.97,11.38,1001.56,16.51);
  rect('pavers',936.7,16.51,940.12,66.55);
  poly('pavers',[937.67,65.11],[939.3,59.68],[953.1,39.31],[1000.19,38.52],
    [1007.66,47.41],[1007.83,65.28],[949.46,65.35]);
  poly('pavers',[958.8,15.77],[961.8,15.77],[961,41.64],[956.24,41.26]);
  poly('pavers',[996.6,15.75],[998.72,15.75],[999.08,42.28],[996.27,42.28]);
  poly('pavers',[978.74,15],[981.25,17.1],[960.31,41.55],[957.68,39.14]);
  poly('pavers',[976.43,17.4],[979.08,15],[1000.23,39.48],[996.41,40.34]);
  rect('pavers',935.93,7.44,957.54,12.41);
  rect('pavers',966.42,2.1,970.48,14.18);
  rect('pavers',937.98,3.98,945.01,8.45);
  put('poolShelter',948.99,11.66,Math.PI,{step:5.22,fenceWidth:.13});
  car(957.38,5.47,A+.006,'#204747');
  put('bin',945.52,10.43);
  put('poolBus',939.51,8.63,-A);
  // The steps in front of the curved entrance stop short of the promenade.
  raisedShop(entrance,stairs,entrance.length/2,1.08,7,3.72,2.28,{rails:[-3.63,2.44,3.63]});
  raisedShop(hall,stairs,7.63,1.08,7,3.45,1.51,{rails:[-3.38,-2.14,3.38]});
  put('tree',945.33,26.1,.38,{height:8.9});
  for(const [u,v,H] of [[944,19.92,2.1],[950.03,20.23,2.44],[951.71,30.42,1.84],
    [947.22,32.19,3],[950.1,38.72,2.83],[948.42,45.39,3.76],[945.77,48.76,2.1],
    [989.6,24,2.18],[992.76,27.23,2.36],[994.32,25.17,2.16],[982.14,6.51,2.19],
    [961.4,8.82,1.63],[987.84,8.58,2.11]])put('fir',u,v,.41*u,{height:H});
  for(const [x,z,u,v] of [[943.2,32,941.44,30.62],[967,35.63,991.62,35.19],
    [965.7,33.69,976.31,21.14],[982.26,20.95,993.08,33.41],
    [999.97,17.46,1000.4,34.8],[984.36,5.45,1000.84,5.27],[963.44,6.92,965.28,5.19]]){
    row('bush',x,z,u,v,1.14,{height:.694});
  }
  for(const [u,v] of [[937.43,20.51],[959.62,18.16],[978.98,16.67],[943,49.29],
    [966.07,39.84],[989.02,39.71],[998.59,16.64],[1005.28,44.38]])put('globe',u,v);
  for(const [u,v,t] of [[957.52,29.24,A],[981.2,39,0],[1001.72,30.04,A],[972.37,12.23,0],
    [962.86,8.83,Math.PI],[987.73,12.39,0],[945.68,41.07,-A]])put('bench',u,v,t);
  for(const x of [957.55,962.08,980.44,988.59,996.01])put('poolPot',x,48.34);
  zone('Бассейн «Дельфин»',[938.42,12.81],[1007.94,12.92],[1007.79,70.1],[938.87,70.5]);
  // Number 74 is L-shaped. A common grade for the envelope avoids a step
  // where the angled entrance on the tower joins the long return.
  const tower=streetFront(site,201776788,4);
  model(201776788,{basin:'tower',floors:6,floorHeight:3.14,color:'#e6d5aa',roof:'#447469',
    flatRoof:true,sill:levelFront(tower,grades,24.2,-4.12,6.82,5.75)});
  tower.rect('pavers',-4.81,-3.1,50.4,6.37);
  tower.rect('pavers',-5.77,3.8,53.01,7.36);
  tower.rect('pavers',-4.68,-17.91,.73,-1.7);
  raisedShop(tower,stairs,4.93,.672,4,2.52,1.66,{rails:[-2.4,1.318,2.41]});
  raisedShop(tower,stairs,24.32,.672,4,3.26,1.64);
  raisedShop(tower,stairs,42.57,.672,4,1.82,1.43);
  rect('pavers',935.73,-17.21,941.28,-6.84);
  rect('pavers',958.11,-17.1,964.04,-6.61);
  poly('pavers',[965.18,-10.84],[989.84,-11.86],[993.93,-17.5],[964.18,-17.86]);
  poly('pavers',[986.01,-32.62],[992.52,-32.75],[992.29,-18.31],[985.82,-17.3]);
  poly('gravel',[991.86,-31.37],[1004.98,-30.04],[1004.64,-18.96],[991.76,-19.09]);
  rect('pavers',985.66,-18.9,1003.67,-16.93);
  row('bush',946.28,-13.21,953.54,-13.01,1.12,{height:.54});
  row('bush',981.44,-15.08,985.13,-14.96,1.02,{height:.63});
  for(const [x,z,height] of [[951,-11.93,2.44],[981.23,-15.26,2.62],[997.1,-13.35,3.86]]){
    put('fir',x,z,x,{height});
  }
  put('tree',992.88,-33.5,.57,{height:7.54});
  put('poolPot',966.88,-19.69);put('poolPot',957.86,-19.47);
  put('bin',949.11,-20.4);put('bin',985.24,-20.83);
  zone('Ленина, 74',[933.52,-14.52],[991.97,-14.52],[991.97,-38.1],[933.52,-38.1]);
  zone('«Айсберг»',[875.12,3.11],[919.59,3.01],[919.61,28.63],[875.11,28.63]);
  zone('МФЦ «Одно окно»',[895.16,-12.22],[925.33,-12.46],[925.52,-43.1],[895.27,-43.24]);
}


function drawOpenStreetBay(B,F,i,L,H,bottom,q,m){
  const {p,box}=F,wood='#794733',trim='#502f25';
  const n=3,span=L/n;
  box(0,H-.21,.06,L+.49,.28,.36,m.roof);
  box(0,H-.11,.072,L+.54,.078,.426,trim);
  for(let j=0;j<n;j++){
    const u=j*span-L/2;
    box(u,bottom,0,.24,H-bottom,.24,wood);
    box(u,H-.36,0,.32,.14,.32,trim);
    if((i===0||i===3)&&j===1)continue;
    box(u+span/2,.84,0,span,.097,.149,wood);
    if(q){
      box(u+span/2,.19,0,span,.079,.13,trim);
      for(const d of [0,1]){
        const v=u+d*span*.5;
        B.rod(p(v,.89),p(v+span*.5,.194),.056,wood,4);
        B.rod(p(v,.194),p(v+span*.5,.89),.056,wood,4);
      }
    }
  }
}

function drawBasinProp(B,F,o,q){
  const {p,box,plane,post}=F,steel='#37383a',r=o.step/2;
  if(o.kind==='poolShelter'||o.kind==='poolBus')return drawDolphinStop(B,F,o,q);
  if(o.kind==='clubRail'||o.kind==='chain'){
    const chain=o.kind==='chain';
    post(-r,-.08,0,.033,.78,steel);
    if(chain){
      B.wire(p(-r,.68),p(r,.68),.273,.018);
      if(q>1)for(let k=0;k<14;k++){
        const d=(k+.5)/14;
        post(-r+o.step*d,.632-1.09*d*(1-d),0,.022,.047,steel);
      }
    }else{
      post(r-.074,-.1,0,.028,.79,steel);
      for(const y of [.12,.42,.64])box(-.037,y,0,o.step-.074,.035,.038,steel);
      if(q){
        for(const x of [-r*.48,0,r*.48])box(x,.11,0,.025,.53,.027,steel);
        const point=n=>p(-.039+(r-.092)*Math.cos(n*Math.PI/12),.118+.242*Math.sin(n*Math.PI/12));
        for(let i=0;i<12;i++)B.rod(point(i),point(i+1),.012,steel,4);
      }
    }
  }else if(o.kind==='orb'){
    const h=o.height;
    post(0,-.038,0,.06,h+.038,steel,.037);
    post(0,h,0,.057,.12,'#e5e3d8',.135,8);
    post(0,h+.12,0,.135,.118,'#e5e3d8',.046,8);
  }else if(o.kind==='poolPot'){
    box(0,-.039,0,1.35,.483,.68,'#dbd9cd');
    box(0,.438,0,1.41,.054,.72,'#e8e4d7');
    box(0,.48,0,1.26,.051,.618,'#534738');
    for(const d of [-1,1]){
      B.rod(p(-.67,.04,d*.351),p(.67,.44,d*.351),.022,'#3f6183',4);
      B.rod(p(-.67,.44,d*.351),p(.67,.04,d*.351),.022,'#3f6183',4);
    }
    if(q>1)for(let i=0;i<15;i++){
      const c=i%4?'#5c7935':'#e0c673';
      post(.5*Math.sin(i*3.17),.51,.21*Math.cos(i*1.3),.059,.124+.06*Math.sin(i),c,.113);
    }
  }else if(o.kind==='verandaTable'){
    const wood='#804a32';
    box(0,.78,0,1.42,.09,.715,wood);
    for(const d of [-1,1]){
      for(const t of [-1,1])box(.52*d,-.056,.3*t,.073,.83,.078,'#513126');
      box(0,.4,.68*d,1.66,.08,.36,wood);
      box(0,.78,.87*d,1.66,.29,.085,wood);
      for(const t of [-1,1])box(.62*t,-.04,.82*d,.069,.94,.068,'#492c25');
    }
  }else if(o.kind==='clubHut'){
    box(0,-.17,0,3.31,2.85,3.41,'#25507c');
    box(0,2.68,0,3.76,.18,3.65,'#536782');
    plane(0,.024,1.732,1.24,2.41,'#dedfd5');
    for(const d of [-1,1])box(1.61*d,.07,0,.082,3.64,.077,'#364c69');
  }else return false;
  return true;
}

function drawBasinFace(B,F,i,L,H,bottom,q,m){
  const R=L/2,{p,box,plane,post}=F;
  const left=u=>u-R;
  if(m.basin==='tower')return drawTower74(B,F,i,L,H,bottom,q);
  if(m.basin==='pool')return drawDolphinPool(B,F,i,L,H,bottom,q);
  if(m.basin==='club'){
    const navy='#334e6b',pale='#b2c9e2',ice='#89a2c2';
    plane(0,bottom,.086,L,.45-bottom,'#465263');
    plane(0,.45,.077,L,.83,ice);
    plane(0,1.28,.074,L,H-1.36,pale);
    box(0,H-.32,.139,L+.16,.39,.48,'#a2adb9');
    box(0,H+.072,.16,L+.24,.099,.565,'#57575b');
    if(q>1)for(let k=0;k<L/.62;k++)plane(left(.24+k*.62),H-.32,.395,.018,.381,'#767b86');
    function blueWindow(x,closed,split){
      const w=split?1.93:1.55;
      box(x,.49,.114,w+.13,2.17,.105,'#dcdeda');
      plane(x,.543,.176,w,2.03,closed?'#c5c6ba':split?'#242f42':'#16335e');
      if(split)plane(x,.54,.196,.079,2.03,'#e9ebdf');
      if(q&&closed)for(let k=0;k<26;k++)plane(x,.653+.072*k,.186,w,.009,'#878579');
      if(q&&!closed&&!split){
        for(let k=0;k<5;k++)plane(x,.74+.38*k,.19,w,.021,'#292d48');
        for(const d of [-1,1])B.tri(p(x+d*w*.05,2.57,.196),p(x+d*w*.5,2.57,.196),p(x+d*w*.5,.57,.196),'#0c2252',.74);
      }
      box(x,2.62,.162,w+.274,.095,.43,'#dadad1');
      box(x,.48,.175,w+.19,.072,.264,'#d5d4ce');
    }
    if(i===3){
      for(const u of [1.71,4.87,8.07,11.23,18.42,20.56])blueWindow(left(u),u>16,false);
      const x=left(14.03);
      box(x,.013,.141,2.21,3.21,.269,'#737a85');
      plane(x,.02,.297,.996,2.25,'#ede7e0');
      plane(x,.61,.32,.828,1.54,'#254579');
      box(x+.31,.89,.377,.043,.37,.06,'#d8d8d0');
      box(x+2.86,-.11,.504,.78,3.93,.984,'#999d9e');
      plane(x+2.86,1.81,1.01,.726,.36,'white','ТАКСИ');
      if(q)for(let k=0;k<5;k++)plane(x+2.86,.831+.17*k,1.021,.705,.113,k%2?'#536272':'#d0cebf');
      box(x-.17,3.28,.61,6.53,1.47,1.42,'#b1b5b8');
      plane(x-.31,3.74,1.34,4.97,1.01,'white','АЙСБЕРГ');
      plane(x+.182,3.36,1.35,3.28,.34,'white','CLUB');
      // Open extension on its north side, matching the hip over the building.
      box(R+1.6,H-.31,-4.18,3.48,.29,9.12,'#a6afb7');
      B.quad(p(R,H,-8.84),p(R,H,.29),p(R+3.46,H,.29),p(R+3.46,H,-8.84),'#605c58');
      for(const z of [.085,-7.42])post(R+3.11,-.54,z,.081,H+.55,navy);
      box(R+1.53,.1,-7.89,3.28,1.94,.11,'#1c4785');
      box(.29,H+1.38,-5.7,2.34,.66,1.72,'#847861');
      box(.29,H+2,-5.7,2.79,.16,2.13,'#504c44');
    }else if(i===2){
      for(const u of [1.43,4.11,6.18])blueWindow(left(u),false,u>3);
      box(.52,2.73,.29,5.99,1.09,.61,'#b4b6bd');
      plane(.52,2.89,.622,5.11,.829,'white','АЙСБЕРГ');
    }else if(i===0){
      blueWindow(-1.54,false,true);
      plane(1.41,.043,.104,1.54,2.34,'white','door');
    }
    return true;
  }
  if(m.basin==='centre'){
    plane(0,bottom,.087,L,.91-bottom,'#67849e');
    plane(0,.91,.085,L,H-.87,'#d2dee6');
    box(0,H-.03,.081,L+.125,.107,.29,'#7c909c');
    if(i===4){
      const door=left(4.79);
      for(const [u,w] of [[4.39,7.22],[11.3,5.49],[17.71,5.06]]){
        const x=left(u),start=u<6?.98:1.37;
        box(x,start,.12,w,3.62-start,.11,'#fbfcf4');
        for(let k=0;k<5;k++){
          const v=x+(k-2)*w/5;
          plane(v,start+.091,.188,w/5-.059,2.89-start,u<6?'#323b43':'#757e83');
          plane(v,2.993,.191,w/5-.059,.554,'#72818c');
          if(u>=6&&q>1)for(let j=0;j<7;j++)plane(v-.408+j*.127,start+.106,.201,.069,2.84-start,'#acb8b4');
        }
      }
      plane(door,1.045,.22,1.97,2.18,'white','door');
      plane(left(14.52),2.11,.259,.684,.553,'white','ac');
      box(left(25.01),.936,.124,8.28,3.29,.108,'#84909b');
      plane(left(25.01),1.04,.206,8.04,3.11,'#d3dadd');
      plane(left(.51),2.05,.157,.754,.77,'#237553');
      for(const [u,w,label] of [[7.31,9.11,'МНОГОФУНКЦИОНАЛЬНЫЙ'],[13.39,2.73,'ЦЕНТР'],[18.34,5.57,'ОДНО   ОКНО']]){
        plane(left(u),3.84,.236,w,.574,'white',label);
      }
      if(q)for(const d of [-1,0,1]){
        const x=door-2.99+d*.41;
        B.rod(p(x,3.32,.19),p(x+d*.17,5.17,1.21),.029,'#666664',5);
        for(let j=0;j<3;j++){
          const color=d<0?'#344869':d>0?'#a33445':['#f3efe0','#255298','#962930'][j];
          const at=(k,f)=>p(x+d*.17-.046*k+.54*f,5.13-.331*k-.19*f,1.19-.187*k+.47*f);
          B.quad(at(j,0),at(j,1),at(j+1,1),at(j+1,0),color);
        }
      }
    }else if(i===0){
      for(let j=0;j<4;j++)plane(left(2.22+3.17*j),1.44,.151,1.13,1.89,'white','window0');
    }else return i!==1;
    return true;
  }
  return false;
}


function drawDolphinStop(B,F,o,q){
  const {p,plane,box,post,disk}=F,steel='#436461';
  if(o.kind==='poolBus'){
    post(0,-.17,0,.038,3.27,'#828280');
    box(0,2.1,0,.72,.95,.083,'#254a88');
    plane(0,2.32,.055,.56,.628,'#f5f4e3');
    plane(0,2.52,.066,.45,.29,'#25323c');
    plane(0,2.618,.068,.36,.15,'#edecda');
    for(const d of [-1,1])disk(d*.142,2.507,.077,.068,'#222635',.94,8);
    plane(0,1.842,.046,1.14,.245,'white','РАБОЧАЯ УЛИЦА');
    return true;
  }
  for(const x of [-2.54,0,2.54]){
    post(x,-.22,.037,.046,2.63,steel);
    if(x)post(x,-.22,1.691,.043,2.63,steel);
  }
  box(0,.15,-.042,5.08,2.13,.061,'#7c9385');
  for(const x of [-2.54,2.54]){
    box(x,.34,.748,.064,1.63,1.5,'#527d69');
    box(x,.95,.75,.084,.093,1.47,steel);
    box(x,-.07,.42,.13,.61,.45,steel);
  }
  for(const x of [-1.57,1.57])post(x,-.12,.52,.056,.61,steel);
  for(const z of [.38,.5,.62,.74])box(0,.458,z,4.62,.069,.104,'#72503a');
  for(const d of [-1,1]){
    box(d*1.27,.91,.039,2.32,1.183,.056,'#244138');
    if(q)for(let k=0;k<11;k++)for(let j=0;j<5;j++){
      const n=k*7+j*(d+8);
      if(!(n%11))continue;
      plane(d*(.247+.202*k),1.016+.193*j+.013*Math.sin(k*7+j),.072,
        .134+(n%3)*.019,.133+(n%4)*.021,['#e7e8d9','#d5d9d3','#a0b6af','#e2c482','#adb6b7'][n%5]);
    }
  }
  const arc=(x,i,r=0)=>p(x,2.227+(.618+r)*Math.cos(i*Math.PI/14),.81+(1.33+r)*Math.sin(i*Math.PI/14));
  for(let k=-7;k<7;k++){
    const a=arc(-2.78,k),b=arc(2.78,k),c=arc(2.78,k+1),d=arc(-2.78,k+1);
    B.quad(a,b,c,d,k%2?'#497c67':'#467963','',1.09-Math.abs(k)*.031);
    if(q)for(const x of [-2.76,-1.37,0,1.37,2.76])B.rod(arc(x,k,.013),arc(x,k+1,.013),.028,steel,4);
  }
  return true;
}

// Continuous ribbons and portholes follow the actual returns of the
// outline, including the wedge between the two tall glass walls.
function drawDolphinPool(B,F,i,L,H,bottom,q){
  const {plane,box,disk,post,p}=F,R=L*.5;
  const blue='#2775ac',navy='#225787',white='#ebe9e0',pale='#b5cccf',glaze='#384f62';
  const at=(u,y,v=.12)=>p(u-R,y,v);
  const cove=i>=13&&i<=17,small=i>=3&&i<=8;
  const windows=(x,h,t,width,height,n,k=1)=>{
    box(x,h,t,width,height,.12,white);
    for(let j=0;j<n;j++)for(let l=0;l<k;l++){
      const u=x+width*((j+.5)/n-.5),y=h+height*l/k;
      const glass=(j*31+l*7)%4;
      plane(u,y+.041,t+.066,width/n-.07,height/k-.067,
        ['#485c6b','#506775','#354652','#415363'][glass]);
      if(q>1)B.tri(p(u-width/n*.4,y+.1,t+.071),p(u+width/n*.4,y+.1,t+.071),
        p(u+width/n*.4,y+height/k*.84,t+.071),'#374858',1.12);
    }
  };
  plane(0,bottom,.096,L,1.06-bottom,navy);
  plane(0,1.057,.082,L,H-1.11,cove?'#e7e5cd':'#ced7d5');
  plane(0,H-.69,.091,L,.69,blue);
  plane(0,H-.87,.099,L,.178,white);
  box(0,H-.065,.079,L+.076,.194,.403,navy);
  if(i===12){
    // The atrium occupies the centre of the wider cream section.
    plane(0,.817,.124,L,9.264,'#dcd7c8');
    for(let j=0;j<2;j++){
      const y=1.237+3.89*j;
      plane(0,y,.128,L,2.16,'#7192b5');
      for(const x of [R-2.736,R-1.161,-R+1.414]){
        windows(x,y+.051,.209,1.063,1.918,1,2);
      }
    }
    windows(-.829,1.118,.197,13.967,H-1.94,10,5);
    for(let k=0;k<6;k++)box(-7.805+k*2.788,1.062,.31,.095,H-1.76,.125,'#abc8d2');
    box(0,H-1.046,.102,L+.392,1.63,.379,'#ded9c8');
    plane(-3.19,H-.84,.319,14.08,.928,'white','ПЛАВАТЕЛЬНЫЙ БАССЕЙН');
    plane(7.31,H-.84,.329,6.83,.928,'white','«ДЕЛЬФИН»');
    glassSkylight(B,F,.021,H+.128,-4.91,4.195,2.17,q);
    const x=7.63-R;
    box(x,1.07,.479,5.07,3.34,.66,'#dae4dc');
    for(const j of [-1,1])plane(x+1.204*j,1.076,.841,2.305,2.451,'white','door');
    windows(x,3.586,.791,4.661,.779,5);
    box(x,4.39,1.522,7.36,.281,3.15,navy);
    for(const d of [-1,1])post(x+3.26*d,1.074,2.52,.149,3.39,white,.152,10);
    box(0,H+.571,.133,L+.45,.127,.475,'#567ba4');
  }else if(cove){
    const y=H-2.389;
    box(0,4.63,.67,L*1.16,.386,1.548,blue);
    plane(0,4.504,.158,L,.124,white);
    const pos=(i===17)?[-1.42,1.42]:[0];
    for(const x of pos){
      disk(x,y,.147,.891,navy,1.02,20);
      disk(x,y,.16,.795,white,1.03,20);
      disk(x,y,.173,.709,glaze,1.02,20);
      if(q){
        plane(x-.014,y-.675,.185,.054,1.356,'#c7cfd0');
        plane(x,y-.054,.189,1.37,.058,'#c7cfd0');
        B.tri(p(x-.57,y-.272,.178),p(x+.369,y+.437,.178),p(x-.261,y+.589,.178),'#5a6c76',1);
      }
    }
    const doors=i===14;
    if(doors){
      plane(0,1.041,.13,L-.06,3.53,glaze);
      plane(0,1.089,.179,2.89,2.89,'white','door');
      windows(0,3.988,.197,L-.13,.58,4);
      box(0,4.563,1.267,7.65,.192,2.6,white);
      // The glass fan arches over the centre and rests on the long fascia.
      for(let j=0;j<14;j++){
        const a=t=>p(3.76*Math.sin(t*Math.PI/14),4.76+.979*Math.cos(t*Math.PI/14),2.561);
        const b=t=>p(3.76*Math.sin(t*Math.PI/14),4.76+.979*Math.cos(t*Math.PI/14),-.36);
        B.quad(a(j-7),a(j-6),b(j-6),b(j-7),j%2?'#7fa6b6':'#829eaf');
        B.tri(p(0,4.756,2.551),a(j-7),a(j-6),'#60879e',1);
        if(q){
          B.rod(a(j-7),a(j-6),.04,white,5);
          if(j%2===1)B.rod(p(0,4.761,2.59),a(j-7),.027,white,5);
        }
      }
      for(const d of [-1,1]){
        post(d*3.332,.912,1.99,.163,3.7,white,.154,12);
        post(d*3.332,1.037,1.99,.222,.318,pale,.203,12);
      }
    }else{
      windows(0,1.19,.171,L-.12,3.264,Math.ceil(L/1.24),2);
      if(i===16||i===17)post(-R+.248,-.528,1.23,.155,5.28,white,.146,10);
    }
  }else if(i===11||i===9){
    const side=i===11;
    const rise=side?2.16:0;
    if(side){
      const bl=p(-R,0,.162),br=p(R,0,.162),tl=p(-R,H+rise,.162),tr=p(R,H+rise*.14,.162);
      B.quad(bl,br,tr,tl,blue);
      B.rod(tl,tr,.087,navy,5);
      windows(.031,1.46,.234,L-.74,H-1.36,3,5);
      for(const d of [-1,1])box((R-.118)*d,.47,.252,.214,H-.397,.245,white);
      B.tri(p(-R,H+rise,.162),p(-R,H,-3.73),p(-R,H,.11),navy,1.02);
      B.tri(p(-R,H+rise,.162),p(R,H+rise*.14,.162),p(-R,H,-3.73),blue,.941);
    }else{
      for(const y of [1.237,5.127])plane(0,y,.128,L,2.16,'#7192b5');
      for(let j=0;j<4;j++)for(let k=0;k<2;k++){
        const x=(j-1.5)*3.599;
        for(const d of [-1,1])windows(x+d*.691,1.31+3.89*k,.168,1.052,1.88,1,2);
        if(q)box(x,1.238+3.89*k,.192,2.59,.096,.264,white);
      }
      plane(-2.34,.441,.16,2.77,.57,'white','КАФЕ');
    }
  }else if(small){
    if(i===6)glassSkylight(B,F,-.624,5.124,-3.768,3.73,2.074,q);
    for(const y of [1.237,5.127])plane(0,y,.097,L,2.16,'#7192b5');
    plane(0,1.031,.102,L,3.588,blue);
    box(0,4.559,.267,L+.14,.448,.713,white);
    windows(0,1.31,.188,L-.06,2.884,2,2);
    post(-R+.046,1.08,.126,.069,3.55,pale);
  }else{
    if(i===0||i===1){
      for(const y of [1.237,5.127])plane(0,y,.128,L,2.16,'#7192b5');
      if(i===0)for(let j=0;j<Math.floor(L/4.5);j++)windows(-R+2.79+4.52*j,3.56,.161,3.37,3.52,3,2);
    }else if(L>2.66)windows(0,1.62,.15,L-.86,2.2,Math.ceil(L/1.48));
  }
  return true;
}


// The valleys join on the inside of the L. A single fitted hip would
// bridge the courtyard, while two independent boxes leave a seam.
function drawTower74Roof(B,F,L,H,q){
  const pt=(x,z,h=0)=>F.p(x-L*.5,H+.097+h,-z);
  const a=pt(-.37,-.43),b=pt(L+.41,-.43),c=pt(L+.41,16.78),d=pt(16.38,16.73);
  const e=pt(16.77,90.88),f=pt(-.39,90.88);
  const g=pt(8.019,8.13,3.04),h=pt(L+.41,8.13,3.04),k=pt(8.19,90.88,3.04);
  const green='#477f70',cream='#ecdeb9';
  B.quad(a,b,h,g,green,'',.936);B.quad(d,c,h,g,green,'',.78);
  B.quad(f,a,g,k,green,'',1.04);B.quad(e,d,g,k,green,'',.738);
  B.tri(b,c,h,cream,.97);B.tri(e,f,k,cream,.93);
  for(const [start,end] of [[g,h],[g,k],[b,h],[c,h],[k,e],[k,f],[a,b],[a,f],[c,d],[d,e]]){
    B.rod(start,end,.136,'#315a4e',5);
  }
  if(q){
    for(let n=0;n<3;n++)for(const dz of [1,-1]){
      const x=11.94+12.75*n,r=B.frame(...pt(x,8.13+dz*1.38,2.214),F.a);
      r.box(0,0,0,1.32,1.79,.641,'#dccfae');r.box(0,1.59,0,1.46,.21,.76,'#cbc1a8');
    }
    for(let n=0;n<6;n++){
      const r=B.frame(...pt(7.46,16.4+12.91*n,2.49),F.a);
      r.box(0,0,0,1.13,1.67,.66,'#dccfb6');r.box(0,1.6,0,1.25,.148,.87,'#8a8b7f');
    }
    for(let n=0;n<47;n++){
      const x=.11+n*.968;
      B.rod(pt(x,-.35,.055),pt(x,8.111,3.084),.014,'#517e72',3);
    }
  }
}

function cornerLantern74(B,F,L,H,q){
  const ochre='#d09e62',buff='#f2e8c9',rim='#d8d2bb',roof='#4b6065';
  const x=-L/2+1.013,z=-1.17,T=Math.PI/4;
  const {p,post}=F;
  const core=(y,r,h,color,R=r,N=8)=>post(x,y,z,r,h,color,R,N);
  // A complete shaft helps the banding read from both intersecting streets.
  core(-.64,2.788,4.55,'#8d4a3f');
  core(3.681,2.819,.221,ochre,2.743);
  core(3.817,2.688,H-3.49,ochre);
  const top=H+.318;
  core(top-.624,2.7,.32,buff,2.916);
  core(top-.315,2.91,.222,rim);
  core(top-.101,2.656,2.917,buff,2.65);
  core(top+2.688,2.86,.24,'#c7c7b6',2.93);
  core(top+2.915,2.97,.41,roof,2.824);
  core(top+3.32,2.827,3.87,roof,.66);
  core(top+7.186,.667,.63,'#3b514f',.205);
  core(top+7.786,.198,1.21,'#404a50',.066);
  core(top+8.97,.068,.71,'#424d52',.017);
  for(let k=0;k<8;k++){
    const a=(k+.5)*T;
    const frame=(r,y=0)=>B.frame(...p(x+r*Math.sin(a),y,z+r*Math.cos(a)),F.a+a);
    const side=frame(2.506);
    if(k<=1||k>=5){
      if(k===6||k===7||k===0)parishArch(B,side,0,.63,.123,1.51,2.6,'#ad7354','#654438',q,.128);
      side.plane(0,3.941,.058,1.43,H-4.22,'#bb6d49');
      for(let j=0;j<5;j++){
        const y=4.62+3.046*j;
        side.plane(0,y-.213,.073,1.314,1.94,buff);
        side.plane(0,y-.138,.08,1.182,1.729,'white','window'+((j+2*k)%6));
        if(q)side.box(0,y-.282,.122,1.396,.118,.251,rim);
      }
    }
    const belfry=frame(2.467,top);
    parishArch(B,belfry,0,.296,.057,1.18,1.912,'#d7c299','#485961',q,.116);
    if(q){
      belfry.box(0,.162,.13,1.62,.144,.247,'#ddd7c0');
      belfry.box(-.908,.013,.046,.226,2.52,.252,buff);
      belfry.box(-.908,2.427,.059,.346,.245,.31,rim);
      const attic=frame(2.279,top+3.179);
      parishArch(B,attic,0,.105,.167,.771,.741,'#808b89','#233a3b',q,.094);
      B.rod(p(x+2.888*Math.sin(k*T),top+3.12,z+2.888*Math.cos(k*T)),
        p(x+.23*Math.sin(k*T),top+7.733,z+.23*Math.cos(k*T)),.043,'#778483',4);
    }
  }
}

// Solid parapets, slabs and different window mullions are built on each
// facet of the bay. The wider, high galleries bear on a single round pier.
function towerGallery74(B,F,x,w,q,wide,seed){
  const {p,post,box}=F,white='#eee9d9',floor='#beb5a4';
  const first=wide?2:0,depth=wide?1.428:1.524,N=wide?5:7;
  const at=(k,y,f=1)=>{
    if(wide)return p(x+w*.5*[-1,-.737,-.25,.25,.737,1][k]*f,y,.071+depth*(k===0||k===5?.06:1)*f);
    const a=Math.PI*(k/N-.5);
    return p(x+w*.5*Math.sin(a)*f,y,.096+depth*Math.cos(a)*f);
  };
  if(wide){
    post(x,-.27,.795,.345,9.875,'#cf9759',.293,12);
    post(x,9.274,.795,.321,.534,'#dfba80',.614,12);
    post(x,.051,.795,.456,.693,'#884c39',.449,12);
    for(let k=0;k<2;k++)for(const d of [-1,1]){
      F.plane(x+1.06*d,4.779+3.05*k,.113,1.39,1.636,'white','window'+(seed+k+(d+1))%5);
    }
  }
  const link=(a,b,t)=>a.map((v,k)=>v+(b[k]-v)*t);
  for(let k=0;k<N;k++){
    const fill=(a,b,color,shade=1,f=1)=>B.quad(at(k,a,f),at(k+1,a,f),at(k+1,b,f),at(k,b,f),color,'',shade);
    const y0=3.789+first*3.041;
    B.tri(p(x,y0,.058),at(k,y0),at(k+1,y0),'#91816a',.789);
    for(let j=first;j<5;j++){
      const y=3.789+j*3.041,shade=.866+.181*Math.cos(k*.41);
      fill(y,y+.186,floor,.82,1.017);
      fill(y+.186,y+1.092,j===3&&wide?'#dcd7ca':white,shade);
      fill(y+1.092,y+2.909,['#52656a','#666e70','#5a6668','#4b5e63'][(j+seed+k)%4],shade);
      fill(y+2.909,y+3.048,white,shade);
      if(q){
        fill(y+1.074,y+1.157,white,shade,1.009);
        const top=at(k,y+2.93,1.01),end=at(k+1,y+2.93,1.01),bot=at(k,y+1.11,1.01),to=at(k+1,y+1.11,1.01);
        const n=wide&&k%2?2:1,fr=(j+seed)%4===0?'#b9b1a3':white;
        for(let l=0;l<n;l++)B.rod(link(bot,to,l/n),link(top,end,l/n),.044,fr,4);
        if((seed+j)%3===0)fill(y+2.378,y+2.461,fr,shade,1.013);
        if(q>1)B.tri(link(bot,to,.08),link(top,end,.06),link(top,end,.71),'#8f999c',.845);
      }
    }
    fill(18.943,19.072,white,.99,1.03);
    B.tri(p(x,19.327,.047),at(k,19.072,1.03),at(k+1,19.072,1.03),'#527870',.891);
  }
}


function drawTower74(B,F,i,L,H,bottom,q){
  const R=L/2,{p,plane,box,disk,post}=F;
  const left=u=>u-R,ochre='#d19d62',buff='#efe8cf',brick='#914738',slate='#4b7869';
  const lines=5;
  plane(0,bottom,.065,L,3.8-bottom,brick);
  plane(0,3.73,.086,L,.26,ochre);
  plane(0,H-.57,.113,L,.511,ochre);
  box(0,H-.108,.081,L+.21,.21,.537,buff);
  const win=(u,j,k=0,size=1.44)=>{
    const x=left(u),y=4.696+j*3.041;
    plane(x,y,.131,size,1.56,'white','window'+((j+Math.floor(u)+k)%6));
    if(q>1)box(x,y-.104,.168,size+.089,.111,.197,'#ded8c4');
  };
  if(i===4){
    drawTower74Roof(B,F,L,H,q);
    cornerLantern74(B,F,L,H,q);
    for(const [u,w,wide] of [[9.08,3.19,false],[13.2,4.52,true],[32.67,3.11,false],[36.829,4.39,true]]){
      towerGallery74(B,F,left(u),w,q,wide,Math.floor(u*.73));
    }
    for(let j=0;j<lines;j++){
      // Curved white bays flank a much longer straight central loggia.
      const y=3.82+3.038*j;
      for(const u of [6.22,16.9,19.36,27.292,29.692,40.431,45.087])win(u,j);
      apartmentGallery(F,left(23.41),y,5.327,j,q,.949,buff,11);
      if(j>=2)apartmentGallery(F,left(3.38),y,2.978,j,q,.887,buff,9);
      else win(3.253,j,0,1.607);
      if(j!==1)apartmentGallery(F,left(42.721),y,2.565,j,q,.928,buff,7);
      else win(42.562,j);
      if(j===0||j===3)plane(left(18.081),y+1.548,.149,.784,.537,'white','ac');
    }
    for(const u of [5.08,9.3,17.92,21.1,24.32,27.44,30.18,33.21,40.02,42.57,44.78]){
      const door=u===5.08||u===24.32||u===42.57,x=left(u);
      if(door){
        box(x,.66,.171,2.8,2.572,.331,'#612919');
        plane(x,.677,.346,1.926,2.274,'white','door');
      }else if(u>14){
        box(x,1.186,.153,2.19,1.894,.196,buff);
        plane(x,1.241,.259,2.076,1.781,'white','window'+(u>25?5:3));
      }
    }
    for(let j=0;j<4;j++){
      const x=left(7.912+j*1.939);
      parishArch(B,F,x,.647,.17,1.57,2.442,'#d9b395',j<2?'#485961':'#763b30',q,.128);
      if(j!==3&&q>1)box(x+.976,.441,.197,.279,2.668,.457,'#bf794b');
    }
    // Projecting red canopy over the two store signs on the corner.
    const porch=(x,w)=>{
      const corner=(l,t)=>p(x+w*.5*l,3.683,t);
      const ridge=l=>p(x+w*.229*l,4.57,1.067);
      for(const d of [-1,1]){
        B.tri(corner(d,.059),corner(d,2.096),ridge(d),'#803432',d===1?.93:1.04);
        B.quad(corner(-1,d===1?2.096:.059),corner(1,d===1?2.096:.059),ridge(1),ridge(-1),'#a44b43');
      }
      box(x,3.587,1.053,w,.131,2.143,'#632d27');
    };
    porch(left(4.86),5.31);
    porch(left(42.45),4.16);
    for(const d of [-1,1])post(left(4.86)+d*2.293,.67,1.521,.096,2.961,'#cea979',.085,10);
    for(const [u,w,t] of [[4.799,4.37,'ПРОДУКТЫ'],[9.197,3.737,'МАГАЗИН'],[13.61,4.714,'ПРОМТОВАРЫ']]){
      const v=u<6?2.106:.372;
      box(left(u),3.082,v-.125,w+.14,.593,.25,'#b59256');
      plane(left(u),3.12,v+.025,w,.512,'white',t);
    }
    box(left(24.332),3.051,.644,11.347,.498,1.721,'#307860');
    B.quad(p(left(18.654),3.542,1.498),p(left(30.01),3.542,1.498),
      p(left(30.01),4.064,.074),p(left(18.654),4.064,.074),'#456f59');
    for(const [u,w,t] of [[20.18,2.82,'КРЕДИТЫ'],[24.39,5.412,'ПРОБИЗНЕСБАНК'],[28.599,2.77,'ВКЛАДЫ']]){
      plane(left(u),3.073,1.511,w,.448,'white',t);
    }
    plane(left(42.58),3.079,1.962,2.591,.509,'white','ОКНА');
    if(q){
      for(const [u,t] of [[15.63,0],[16.77,1],[32.97,1],[34.22,0]]){
        box(left(u),.717,.345,1.063,1.972,.112,buff);
        plane(left(u),.806,.408,.946,1.817,'white',t?'poster2':'poster');
      }
    }
    return true;
  }
  if(i===5||i===2){
    plane(0,bottom,.094,L,5.21-bottom,'#b46548');
    plane(0,5.21,.097,L,7.36,'#d7a364');
    plane(0,12.57,.097,L,H-12.77,'#ecd19c');
    parishArch(B,F,0,H+.209,.686,1.203,1.739,'#f3e8cd','#485961',q,.197);
    if(i===5){
      // Five stacked medallions. The dark lower pair and the three pale
      // return bands above share a single centre line.
      plane(0,2.639,.123,L,H-2.91,'#ead9af');
      const centers=[4.314,7.563,10.793,14.028,17.267];
      for(const [j,y] of centers.entries()){
        const fill=j<2?'#b66b4b':j===2?'#d8b073':'#dfbe89',radius=j<2?1.612:1.168;
        plane(0,y-1.616,.128,3.407,3.234,'#d6a86e');
        disk(0,y,.147,.958,'#efe5c7',.985,24);
        for(const d of [-1,1]){
          const center=1.703+radius;
          disk(d*center,y,.159,radius,fill,1,24);
          plane(d*(R+center)*.5,y-radius,.169,R-center,2*radius,fill);
        }
      }
      plane(-R+1.219,2.64,.238,1.847,.679,'white','Ленина  74');
      plane(-R+3.611,1.44,.242,3.19,.743,'white','ОКНА');
      box(R-4.204,.037,.483,7.194,2.576,1.138,'#dfc9ad');
      box(R-4.19,2.327,.756,7.724,.15,1.67,'#8e483b');
      B.quad(p(R-8,2.47,1.633),p(R-.373,2.47,1.633),p(R-.373,3.479,0),p(R-8,3.479,0),'#ab5341');
      plane(R-4.16,.272,1.067,2.13,2.04,'white','door');
    }
    return true;
  }
  const spans=Math.round((L-(i===3?1.81:0))/3.092);
  for(let n=0;n<spans;n++){
    const u=(n+.5)*(L-(i===3?1.81:0))/spans;
    if(n%4===0){
      plane(left(u),.701,.131,1.4,2.35,'white','door');
      if(q)box(left(u),3.088,.689,2.416,.143,1.51,slate);
    }else plane(left(u),1.366,.147,1.454,1.407,'white','window2');
    for(let j=0;j<lines;j++){
      if(n%5===1&&(i===3||i===0))apartmentGallery(F,left(u),3.77+j*3.036,2.936,j,q,.782,buff,n);
      else if(n%5===4&&i===3&&j===0)towerGallery74(B,F,left(u),2.968,q,false,n);
      else if(n%5!==4||i!==3)win(u,j,n);
    }
  }
  return true;
}


function glassSkylight(B,F,x,y,z,r,h,q){
  const n=q?16:10,col='#5682a6';
  const at=(i,k)=>{
    const a=2*Math.PI*i/n,t=k*Math.PI/8;
    return F.p(x+r*Math.sin(a)*Math.cos(t),y+h*Math.sin(t),z+r*Math.cos(a)*Math.cos(t));
  };
  for(let i=0;i<n;i++)for(let k=0;k<4;k++){
    const a=at(i,k),b=at(i+1,k),c=at(i+1,k+1),d=at(i,k+1);
    B.quad(a,b,c,d,col,'',.936+.083*k+.174*Math.cos(i*6.28/n));
    if(q){B.rod(a,b,.044,'#365675',4);B.rod(a,d,.036,'#375e81',4)}
  }
}
