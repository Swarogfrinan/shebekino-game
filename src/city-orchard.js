'use strict';

// South of the playing field. The line of the gardens and the edge of
// the carriageway converge. The final gate opens under a vine trellis.
function detailOrchard({model,site,grades,stairs}){
  const A=Math.PI/2,street=site(...yunostOrigin);
  const {put,row,poly,fence,zone,car}=street;
  const houses=[
    // roof, street wall, masonry, roof, rise, ridge, front openings
    [-281,0,'#ae6747','#817c70',2.31,1,3],
    [-282,0,'#dcdaca','#8b8b7b',1.646,null,0],
    [-283,0,'#c6d6d3','#858277',2.13,1,2],
    [-284,0,'#cdcac1','#7f8075',.44,null,0],
    [-285,0,'#e1ddc6','#77756d',2.67,1,3],
    [-286,0,'#d4d1c5','#6b7b7a',.48,null,0],
    [-291,2,'#d9d4c2','#87857e',.735,null,0],
    [-287,3,'#dfdfd1','#8c8a83',2.82,4,2],
    [-288,0,'#ac6542','#5e4840',2.47,null,2]
  ];
  for(const [id,front,color,roof,pitch,ridge,count] of houses){
    const high=id===-288;
    model(id,{id,front,color,roof,pitch,ridge,count,orchard:true,shape:ridge==null?'hipped':'gabled',
      floors:high?2:1,floorHeight:high?3.086:count?2.616:id===-282?2.478:2.021,
      noChimney:!count||id===-287||id===-281});
  }
  const screen='#aaa597',blue='#2a607b',f=michurinaBoundary(street);
  put('volodarskogo',439.45,148.13,1.951,{step:.092,fenceWidth:.092});
  put('gardenTyre',449.81,137.63,.133,{color:'#262726'});
  f(446.15,139.26,447.92,152.33,'sheet',screen,1.761);
  f(447.92,152.33,453.36,193.52,'sheet','#989688',1.774);
  f(446.15,139.26,453.79,138.39,'sheet',screen,1.7);
  for(let j=0;j<6;j++)
    put('bluePicket',454.52+j*1.436,138.33-j*.132,Math.PI+.092,
      {step:1.45,fenceWidth:.062});
  f(462.42,137.6,466.34,137.3,'sheet',screen,1.717);
  f(466.34,137.3,470.66,136.98,'gate',blue,1.825,{plate:'39',address:-281});
  f(470.66,136.98,473.05,136.79,'sheet',screen,1.766);
  f(473.05,136.79,473.24,138.27,'sheet',blue,1.694);
  f(473.24,138.27,483.89,137.06,'sheet','#abaea8',1.531);
  f(483.89,137.06,488.29,136.53,'gate','#276482',1.816,{plate:'41',address:-283,mail:'#696d69'});
  f(488.29,136.53,490.21,136.35,'sheet',screen,1.747);
  fence('scallopFence',490.21,136.35,501.01,134.76,{fenceWidth:.1});
  fence('scallopFence',501.01,134.76,501.79,143.69,{fenceWidth:.097});
  put('grapeArbor',503.66,135.44,.14,{span:4.54});
  f(506.31,143.93,506.38,134,'sheet','#818679',1.48);
  fence('scallopFence',506.38,134,510.42,133.72,{fenceWidth:.095});
  fence('gardenWire',510.42,133.72,523.57,132.28,{fenceWidth:.065,plain:true});
  f(523.57,132.28,527.45,132.12,'sheet','#959488',1.912);
  f(527.45,132.12,532.67,150.13,'sheet','#928d82',1.887);
  poly('gravel',[466.55,134.16],[470.63,133.99],[470.89,137.27],[466.33,137.56]);
  poly('gravel',[471.26,133.65],[480.68,132.62],[485.4,132.09],[488.7,132.06],
    [488.58,136.68],[484.11,137.16],[483.12,136.1],[475.4,136.9]);
  poly('puddle',[467.12,132.97],[470.68,132.46],[472.38,131.78],[477.78,131.57],
    [481.04,131.97],[483.59,131.69],[482.91,132.67],[478.77,133.56],
    [474.28,133.59],[473.22,133.18],[470.78,133.63],[467.78,133.39]);
  poly('parking',[501.1,130.56],[504.63,130.44],[506.47,144.47],[502.31,144.94]);
  poly('gravel',[524.85,129.84],[531.63,129.04],[533.37,133.04],[525.61,132.24]);
  car(481.61,134.79,-A+.027,'#484854','wagon',{roofRails:true,h:1.568});
  for(const [u,v,h] of [[453.1,150.86,5.63],[458.01,153.51,7.49],[474.08,137.02,3.54],
    [490.95,135.59,3.92],[494.61,136.44,3.71],[509.48,133.04,3.28],[513.49,132.32,3.316],
    [519.33,132.52,4.61],[526.11,147.2,6.45],[469.15,152.72,3.49],[499.27,167.29,6.756]])
    put('tree',u,v,.438,{height:h,width:.84,wild:true});
  for(const [u,v,h] of [[455.13,140.34,1.146],[463.62,136.95,1.753],[476.84,137.57,1.457],
    [492.67,135.75,1.45],[498.05,135.68,1.537],[506.78,135.94,1.7],[517.35,132.44,1.171]])
    put('bush',u,v,.13,{height:h,wild:true});
  for(const [u,v,x,z] of [[454.41,138.47,461.31,137.62],[489.43,136.39,496.54,135.41],
    [506.87,133.96,520.44,132.56]]){
    row('streetFlowers',u,v-.324,x,z-.362,.908,{yellow:true});
    row('vergeGrass',u,v-.707,x,z-.694,1.24,{height:.397});
  }
  // The park has two gates to the sidewalk. Keep the public walk on the
  // road side of the fence and continue the short planted strip round it.
  zone('Детский сад № 2',[449.31,128.43],[447.98,36.22],[464.59,.1],[533.75,32.41],[536.55,122.5]);
  for(const [u,v,x,z] of [[449.19,127.13,447.98,36.22],[447.98,36.22,464.59,.1],
    [464.59,.1,533.75,32.41],[533.75,32.41,536.52,121.35],
    [536.52,121.35,533.66,121.26],[530.46,121.47,452.85,126.9]])
    fence('gardenWire',u,v,x,z,{fenceWidth:.072});
  for(const [u,v] of [[449.19,127.13],[452.85,126.9],[530.46,121.47],[533.66,121.26]])
    put('gardenPier',u,v,.065,{step:.122,fenceWidth:.122});
  const kindergarten=streetFront(site,1349553053,11);
  model(1349553053,{id:1349553053,front:11,orchard:true,color:'#dbc695',roof:'#8e877c',pitch:2.21,
    floors:2,floorHeight:3.446,noChimney:true,sill:levelFront(kindergarten,grades,19,-14.5,2.4,6)});
  for(const x of [3.17,kindergarten.length-3.17]){
    raisedShop(kindergarten,stairs,x,.525,3,1.32,1.31);
    kindergarten.rect('pavers',x-1.11,1.88,x+1.11,4.544);
  }
  for(const [id,front] of [[-289,1],[-290,3]]){
    const wall=streetFront(site,id,front),anchor=levelFront(wall,grades,wall.length/2+.24,-7.15,.48,1.39);
    model(id,{veranda:true,front,openSides:true,noChimney:true,floors:1,floorHeight:2.085,
      roof:'#817e72',sill:anchor,shape:'hipped',pitch:.731});
    for(let i=0;i<4;i++){
      const side=streetFront(site,id,i),w=side.length;
      const slot=(x,l)=>side.put('porchWall',x,-.087,0,{step:l,fenceWidth:.181});
      if(i===(front+2)%4){
        slot((w-1.815)/4,(w-1.815)/2);slot((3*w+1.815)/4,(w-1.815)/2);
      }else slot(w*.5,w);
    }
    wall.rect('pavers',0,-7.212,wall.length,.021);
  }
  // Broken rows of birches along the fence, with gaps at the two gates.
  // Leave the paths around the little sheds open under their eaves.
  for(let i=0;i<16;i++){
    const u=456.66+4.706*i+.851*Math.cos(8.111*i),v=125.185-.065*(u-456.66)+.612*Math.sin(i*2.365);
    put('tree',u,v,.142+1.94*i,{height:11.726+1.93*Math.sin(i*3.431),birch:i%7!==6,wild:true});
    if(i>0&&i!==2&&i!==3&&i!==4&&i!==6&&i!==7&&i!==15){
      const U=u-2.111,V=v-4.817;
      put('tree',U,V,-i,{height:10.45+2.32*Math.cos(i*8.01),birch:i%3!==0,wild:true});
    }
  }
  for(const [u,v,x,z] of [[450.8,120,450.34,48],[451.4,39,466.9,6.41],
    [464.84,8.7,528.7,36.5],[531.18,38.39,533.34,108.31],[466.64,38.56,509.23,39.46],
    [451.25,44.88,469.2,38.94],[519.83,43.21,522.33,91.46]])
    row('tree',u,v,x,z,7.4,{height:11.34,wild:true});
  for(const [u,v] of [[461,95],[476.55,113.95],[496.3,112.26],[511.72,111.62],[511.25,62.59],
    [502.61,80.03],[471.57,78.39],[462.1,66.84],[478.22,47.02],[526,83.37],[527.72,91.47]])
    put('tree',u,v,.668,{height:5.939,wild:true});
  for(const [u,v,x,z] of [[460.73,110.43,463.29,120.23],[478.36,110.1,479.65,120.11],
    [494.04,109.64,495.04,118.19],[511.82,106.24,513.03,116.86],[472.5,102.62,490.69,100.63]])
    fence('nurseryRail',u,v,x,z,{fenceWidth:.066});
  for(const [u,v,t] of [[465.42,113.67,.1],[501.13,112.48,-1.192],[522.21,87.71,-.261],[483.73,32.14,.044]])
    put('slide',u,v,t);
  for(const [u,v,t] of [[461.16,84.94,1.482],[481.43,113.42,.258],[508.21,113.24,-.725],
    [526.57,94.31,.943],[522.06,72.7,.046],[494.14,36.51,1.532]])put('coopSwing',u,v,t);
  for(const [u,v,t] of [[514.35,107.95,.347],[464.16,90.01,1.42],[523.07,58.17,0]])
    put('nurseryNet',u,v,t,{step:2.79,fenceWidth:.119});
  for(const [u,v] of [[460,121.57],[479.17,119.9],[493.27,119.38],[513.22,117.28]]){
    const colors=['#499949','#dcbf38','#c9564a','#498fac'];
    for(let i=0;i<7;i++)put('gardenTyre',u+.715*i,v-.064*i,.076,{color:colors[i%4]});
  }
  for(const [u,v,x,z] of [[460.77,107.86,474.23,106.6],[489.58,105.97,504.31,104.46],
    [472.74,86.61,478.53,85.97],[487.56,72.17,497.06,71.5]])
    row('streetFlowers',u,v,x,z,.701,{purple:true});
}

// Shelters are hollow. The same side and entrance width define the red
// railing geometry and the two small collision shapes either side of it.
function drawOrchardVeranda(B,F,i,L,H,q,m){
  const {p,plane,box}=F,back=i===m.front,entry=i===(m.front+2)%4,r=L/2;
  const brick='#dad9cf',paint='#b25139',sky='#468494';
  box(0,H-.117,0,L+.289,.156,.396,'#756d5e');
  box(0,H+.019,.038,L+.422,.093,.533,m.roof);
  if(!q){
    box(0,-.153,-.086,L,entry?.953:H-.036,.183,brick);
    return;
  }
  if(back){
    const leg=(L-2.889)/2;
    box(0,-.136,-.087,L,1.519,.174,brick,'brick');
    box(0,1.943,-.087,L,H-1.947,.174,brick,'brick');
    for(const dir of [-1,1])box(dir*(r-leg/2),1.376,-.091,leg,.574,.181,brick,'brick');
    for(const x of [-.737,0,.737])box(x,1.379,-.09,.139,.584,.18,brick);
    return;
  }
  for(const d of [-1,1])box(d*(r-.178),-.17,-.135,.362,H+.103,.263,brick,'brick');
  if(!entry)box(-r+1.034,-.173,-.091,1.474,H+.038,.182,brick,'brick');
  const section=(a,b)=>{
    const x=(a+b)*.5,w=b-a;
    box(x,-.211,-.119,w,.425,.293,sky);
    box(x,.848,-.087,w,.068,.084,paint);
    for(let u=a+.079;u<b;u+=.152)plane(u,.179,-.075,.031,.703,sky);
    for(const u of [a,b])box(u,.131,-.109,.061,.803,.081,paint);
  };
  if(entry){
    section(-r+.27,-.907);section(.907,r-.27);
  }else{
    section(-r+1.742,r-.291);
    if(q>1)B.rod(p(r-.196,H-.871,-.15),p(r-1.1,H-.1,-.15),.049,paint);
  }
}

function drawOrchardWall(B,F,i,L,H,bottom,q,m,x0){
  const {box,plane,post,p}=F,{id,front,count,color}=m,r=L/2;
  const milk='#e7e4da',ink='#303637',blue='#46718a',stone='#92836f';
  const nursery=id===1349553053,high=id===-288,red=id===-281,washed=id===-283;
  const base=nursery?.611:count?.384:.29;
  plane(0,bottom,.031,L,base-bottom,nursery?'#874c42':stone);
  if(q>1&&!nursery){
    const n=Math.max(1,Math.round(L/3.524)),step=L/n;
    for(let j=0;j<n;j++)
      plane(-r+(j+.5)*step,base,.051,step,H-base,color,'brick');
    if(washed){
      // Fragments of whitewash exposing older grey-blue brick.
      for(let j=0;j<21;j++){
        const w=.155+.5*((j*13.671)%1),h=.052+.161*((j*3.72)%1);
        const x=(L-w)*(((j*8.561)%1)-.5),y=.635+((j*9.471)%1)*1.95;
        plane(x,y,.067,w,h,j%3===0?'#99afa9':'#acb8ae','brick');
      }
    }
  }
  if(nursery){
    box(0,H-.149,.083,L+.18,.146,.254,'#d7cabc');
    if(q)box(0,3.519,.035,L,.169,.145,'#b6865c');
    const n=i===front?11:i===5?10:Math.max(1,Math.floor(L/3.116));
    const gap=(L-1.17)/n;
    for(let j=0;j<n;j++){
      const left=i===front&&j===0,right=i===front&&j===n-1;
      const x=left?-r+3.17:right?r-3.17:(j+.5)*gap-r+.585;
      const w=Math.min(2.139,gap-.969);
      for(const y of [0,3.421]){
        if(!y&&(left||right)){
          plane(x,.505,.092,1.715,2.483,'#698889','door');
          box(x,3.062,1.155,3.363,.171,2.29,'#668993');
          if(q)for(const d of [-1,1])post(x+1.354*d,0,1.916,.061,3.169,'#559080');
        }else if(w>.823){
          plane(x,y+1.092,.087,w,1.993,'white',j%3?'window1':'window4');
          if(q)box(x,y+1.008,.144,w+.162,.085,.276,milk);
        }
      }
    }
    return true;
  }
  if(q){
    box(0,H-.15,.098,L+.208,.156,.282,'#776659');
    box(0,H-.027,.12,L+.354,.119,.443,m.roof);
  }
  if(high){
    const n=L>7.5?3:L>4?1:0;
    for(let j=0;j<n;j++){
      const x=L*((j+.5)/n-.5),w=L>7.5?1.725:1.381;
      for(const y of [.501,3.764]){
        const a=y+(y<1?1.434:1.187),u=w*.5;
        plane(x,y,.07,w,a-y,ink);
        for(let k=0;k<12;k++){
          const v=t=>p(x+u*Math.cos(t*Math.PI/12),a+.85*u*Math.sin(t*Math.PI/12),.071);
          B.tri(p(x,a-.031,.073),v(k),v(k+1),ink,.843);
          if(q)B.rod(v(k),v(k+1),.072,'#8e4a32',4);
        }
        if(q&&y>2){
          box(x,y,.122,.069,1.184+.81*u,.056,'#8a6e53');
          box(x,a,.122,w,.081,.064,'#835f46');
        }
      }
    }
    if(i===front)for(const x of [-r+.756,0,r-.756])box(x,-.139,.141,.493,3.14,.353,'#ae9983');
    return true;
  }
  if(!count){
    if(i===front){
      const w=Math.min(4.01,L-.311),tint=id===-284?'#2a6082':id===-286?'#4b5964':'#908167';
      box(0,.026,.097,w,2.096,.118,tint);
      if(q){
        for(const d of [-1,1])box(d*w*.477,.021,.176,.068,2.11,.04,ink);
        box(0,.034,.185,.029,2.067,.073,ink);
        for(const y of [.378,1.84])box(0,y,.178,w,.052,.034,ink);
      }
    }
    return true;
  }
  if(i!==front){
    if(L>6.49)for(let j=-1;j<2;j+=2)plane(j*L*.236,.95,.084,1.036,1.376,milk,'window1');
    return true;
  }
  const white=id===-285,wood=red||washed,tone=red?blue:washed?'#d8e6e2':milk;
  if(white)plane(0,H-.282,.08,L,.085,'#a9593d');
  for(let j=0;j<count;j++){
    const x=(j-(count-1)/2)*(white?2.176:2.077),w=red?.876:1.057,y=washed?.934:.841;
    const h=red?1.43:washed?1.32:1.516;
    plane(x,y-.07,.087,w+.166,h+.17,'#665b4c');
    plane(x,y,.112,w,h,'white',wood?'window4':'window1');
    if(!q)continue;
    box(x,y-.086,.136,w+.348,.089,.242,tone);
    box(x,y+h+.072,.137,w+.289,.148,.156,tone);
    box(x,y+h+.195,.186,w+.488,.095,.22,white?'#a56b47':tone);
    if(wood)for(const d of [-1,1]){
      const u=x+d*(w*.5+.054);
      box(u,y-.016,.141,.105,h+.147,.092,tone);
      F.disk(u,y+h-.137,.214,.071,milk);
      B.tri(p(u-.104,y+h-.024,.23),p(u+.104,y+h-.024,.23),p(u,y+h-.216,.23),tone,.947);
    }
    if(washed)box(x,y+h*.602,.148,w,.055,.086,tone);
  }
  const top=H+m.pitch+.063,peak=red?'#385451':washed?'#86837b':color;
  // The ridge is parallel to an actual wall. Find where it reaches this
  // gable instead of assuming all rear corners make a perfect rectangle.
  if(q){
    if(wood){
      B.tri(p(-r,H,.092),p(r,H,.092),p(x0,top,.092),peak,.85);
      for(let x=-r+.15;x<r-.15;x+=.174){
        const h=(top-H)*(1-Math.abs(x-x0)/(x<x0?r+x0:r-x0));
        plane(x,H,.098,.017,h,'#554c45');
      }
    }
    for(const d of [-1,1]){
      B.rod(p(d*r,H+.042,.173),p(x0,top+.036,.173),.088,wood?'#655748':'#3e5b68',4);
      B.rod(p(d*(r+.196),H,.174),p(x0,top+.134,.174),.076,m.roof,5);
    }
    if(red||washed)plane(x0,H+.965,.148,.337,.517,ink);
    else{
      box(x0,H+.342,.133,.987,1.396,.118,'#ac9980');
      plane(x0,H+.432,.198,.795,1.168,'white','window4');
    }
    if(red){
      post(-.531,H+1.934,-1.526,.018,2.564,ink);
      for(let k=0;k<3;k++)box(-.531,H+4.21+k*.103,-1.526,1.114-.149*k,.018,.019,ink);
    }
  }
  return true;
}
function drawOrchardProp(B,F,o,q){
  const {step:w,kind}=o,{plane,box,p,post}=F;
  const r=w*.5,green='#5d9985',blue='#53879a',sky='#447ea1',red='#bc5644';
  if(kind==='volodarskogo'){
    B.rod(p(.184,-.138,-.016),p(-.138,2.447,-.018),.043,'#794b39');
    box(-.059,2.045,.013,1.803,.468,.033,'#888376');
    plane(-.059,2.05,.037,1.8,.456,'white','volodarskogo',1.125);
  }else if(kind==='bluePicket'){
    plane(0,.026,0,w,.968,'#225680','gardenSlats');
    for(let i=0;i<8;i++){
      const x=(i-3.5)*.084;
      plane(x,.142+Math.abs(x),.008,.052,.706-Math.abs(x)*2,'#efe7cb');
    }
    box(-r,-.081,0,.065,1.165,.069,'#2c506a');
  }else if(kind==='gardenWire'){
    const c=o.plain?'#4b534c':green,h=o.plain?1.27:1.757;
    plane(0,.081,0,w,h-.112,o.plain?'#6c7269':'#97a693','gardenWire');
    post(-r,-.161,0,o.plain?.031:.057,h+.217,c);
    for(const y of [.123,h-.057])box(0,y,-.009,w,o.plain?.026:.046,.039,c);
  }else if(kind==='gardenPier'){
    post(0,-.165,0,.087,2.074,green,.084,4);
    post(0,1.891,0,.102,.119,'#457960',.022,4);
  }else if(kind==='scallopFence'){
    box(-r,-.187,0,.119,1.431,.14,blue);
    plane(0,.101,.038,w,1.036,'white','gardenScallops');
    if(q>1)for(let k=0;k<8;k++){
      const a=i=>p(w*(i/8-.5),.922+.191*Math.sin(i*Math.PI/8),.042);
      B.rod(a(k),a(k+1),.027,blue,4);
    }
    box(0,-.073,0,w,.211,.116,'#928d81');
  }else if(kind==='grapeArbor'){
    const a=o.span/2;
    for(const d of [-1,1]){
      post(d*a,-.09,0,.044,2.582,'#737262');
      post(d*a,-.09,4.758,.05,2.61,'#737262');
      B.rod(p(d*a,2.449,-.238),p(d*a,2.449,5.151),.041,'#6a5a43');
      for(let j=0;j<7;j++){
        const [x,y,z]=p(d*a,.284+j*.314,0);
        B.tree(10,x,y,z,.95,1+j*.634,j%3?'#7b8942':'#a79c4f',.78);
      }
    }
    for(let k=0;k<5;k++){
      const v=k*1.245;
      box(0,2.397,v,o.span+.16,.062,.074,'#695742');
      for(let j=0;j<8;j++){
        const u=(j-3.5)*.606,[x,y,z]=p(u,1.907+.162*Math.sin(5.372*j+3.72*k),v-.2);
        B.tree(10,x,y,z,1.032,F.a+.53*(j%3),['#95a755','#ccb661','#859c4d'][(k+j)%3],1.28);
        if(k===0)B.tree(10,x,y+.418,z,.88,F.a+1.273,'#889443',1.08);
      }
    }
  }else if(kind==='gardenTyre'){
    for(let j=0;j<9;j++){
      const point=(k,d,v)=>p(Math.cos(k*Math.PI/9)*d,Math.sin(k*Math.PI/9)*d-.037,v);
      for(const d of [-1,1]){
        const v=d*.092;
        B.quad(point(j,.222,v),point(j+1,.222,v),point(j+1,.347,v),point(j,.347,v),o.color);
        const t=d>0?.347:.222;
        B.quad(point(j,t,-v),point(j+1,t,-v),point(j+1,t,v),point(j,t,v),o.color,'',d>0?.868:.528);
      }
    }
  }else if(kind==='nurseryRail'){
    post(-r,-.136,0,.037,.759,red);
    for(const y of [.173,.493])box(0,y,0,w,.038,.045,red);
    for(let u=-r+.133;u<r;u+=.155)plane(u,.064,.033,.031,.437,sky);
  }else if(kind==='nurseryNet'){
    plane(0,.024,-.64,w,1.613,'#c9cebf','gardenWire');
    box(0,1.603,0,w+.123,.081,.083,red);
    for(const d of [-1,1]){
      post(d*r,-.116,0,.049,1.786,red);
      B.rod(p(d*r,1.606,0),p(d*r,.031,-.827),.034,'#e1ddc2');
    }
  }else return false;
  return true;
}
