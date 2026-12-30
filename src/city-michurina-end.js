'use strict';

// The last bend of Michurina opens onto two separate T junctions. Keep
// the small lane, the island, and the straight access behind No.6 distinct.
function detailMichurinaExit({model,site,grades,stairs}){
  const A=Math.PI/2,street=site(...yunostOrigin);
  const {put,row,poly,fence,car}=street;
  const six=streetFront(site,201483125,3),shop=streetFront(site,1004345785,1);
  const white='#d9dbd2',leaf='#33614d',tin='#757873';
  const base={floors:5,floorHeight:3.116,flatRoof:true,noChimney:true};
  const sill=levelFront(six,grades,six.length*.51,-9.6,3.8,5.211);
  model(201483125,{...base,michExit:'six',front:3,sill,color:'#eed49b'});
  model(1004345785,{michExit:'outfit',front:1,floors:1,floorHeight:4.162,flatRoof:true,
    sill:levelFront(shop,grades,12.875,-18.62,2.293,6.45),noChimney:true,color:'#d7d0bc'});
  for(const [id,n,c] of [[201483093,13,'#c7aa91'],[201483094,15,'#baa088'],[201483097,3,'#c8af97']])
    model(id,{...base,michExit:'panel',front:2,wings:4,number:n,color:c});
  model(-292,{michExit:'red',floors:1,flatRoof:true,noChimney:true,color:'#e0dcd2',floorHeight:2.539});
  model(-293,{michExit:'green',floors:1,flatRoof:true,noChimney:true,color:white,floorHeight:2.44});
  model(-294,{michExit:'cottage',front:1,floors:1,shape:'gabled',ridge:0,color:'#e1dac6',
    roof:tin,pitch:2.837,floorHeight:2.771,noChimney:true});
  model(-295,{michExit:'garage',front:3,floors:1,roof:'#7b7970',color:'#b2a693',
    noChimney:true,shape:'gabled',pitch:.831,ridge:0,floorHeight:1.886});
  model(-296,{michExit:'cottage',front:1,floors:1,color:'#dbbc9d',roof:'#872f2c',pitch:2.351,
    floorHeight:2.91,noChimney:true,shape:'hipped'});
  model(-297,{michExit:'cottage',front:1,floors:1,color:'#e1dcca',roof:'#7f7d71',pitch:2.28,
    floorHeight:2.641,shape:'gabled',ridge:0});

  // The broad paved opening at the entrance to the kindergarten narrows
  // to a single drive round the northern gable. Leave both approaches open.
  poly('parking',[535.47,123.51],[536.6,120.93],[536.03,89.12],[549.04,81.66],
    [552.57,88.81],[562.37,110.95],[568.12,117.18],[565.21,118.82],
    [554.81,122.46],[553.51,120.14],[552.11,118.13],[548.42,117.36],[543.17,117.49],[539.7,119.57],[538.2,123.57]);
  poly('parking',[550.33,91.74],[553.83,87.65],[563.33,105.23],[566.88,111.97],
    [558.43,114.51]);
  poly('parking',[567.91,82.33],[591.3,68.79],[590.66,64.7],[565.23,78.61]);
  poly('pavers',[537.15,123.12],[539.78,119.25],[542.92,118.09],[547.39,117.49],
    [551.76,118.23],[553.88,119.84],[554.31,122.26],[553.22,123.38],[539.28,125.99]);
  put('yardCover',548.37,119.11);
  put('whiteGarage',540.72,98.83,.012,{step:5.48,fenceWidth:4.184});
  car(540.11,110.38,.074,'#d9d8c8','boxVan');
  car(550.11,107.53,.357,'#9b9fa0');
  car(553.22,105.71,.395,'#57595b','wagon');
  car(550.17,113.04,-2.16,'#814343','classic');
  car(553.67,111.12,-2.785,'#454e52');
  car(547.19,107.77,.36,white);
  row('tree',540.6,87.09,547.19,83.62,4.35,{height:11});
  row('tree',538.61,93.4,538.55,87.89,6.07,{height:7.46});
  // The paver spur lies in front of the projecting stairs, not in them.
  six.rect('pavers',-.36,-.14,8.52,8.44);
  six.rect('pavers',2.93,8.12,6.12,12.16);
  raisedShop(six,stairs,5.01,.571,4,1.393,1.245,{rails:[],run:1.229});
  six.put('bin',6.866,1.71,.026);
  six.put('blueLitter',8.04,2.58);
  for(let i=0;i<11;i++){
    const u=10.14+i*4.137,v=4.83+Math.sin(i);
    six.put('bush',u,v,i,{height:.988,wild:true});
    if(i%3===0)six.put('tree',u+1.79,4.27,i,{height:2.76});
    if(i%3===2)six.put('streetFlowers',u+1.08,5.98,.17,{purple:true});
    six.put('vergeGrass',u,11.23,.568,{height:.312});
  }
  for(const i of [0,2]){
    const f=streetFront(site,201483125,i);
    f.rect('pavers',1.66,0,f.length-1.42,3.257);
    f.rect('pavers',4.38,3.2,6.13,i===0?6.14:5.18);
  }
  const back=streetFront(site,201483125,1);
  back.rect('pavers',0,2.26,back.length,3.89);
  for(let i=0;i<3;i++){
    const u=back.length*(i+.5)/3;
    back.rect('pavers',u-1.331,-.11,u+1.33,4.72);
    raisedShop(back,stairs,u,.45,3,.97,1.085,{rails:[]});
    back.put('bench',u-3.136,2.08,Math.PI);
  }
  // Old storefront stripped for refurbishment. Blank insulated skin, loose
  // pavers, a compact twin-drum roller, and temporary scaffold poles.
  poly('gravel',[537.61,129.47],[545.54,127.41],[560.71,124.15],[570.21,121.31],
    [576.1,120.29],[581.72,131.83],[574.24,138.39],[577.9,153.66],
    [571.57,156.62],[557.1,131.17],[539.18,136.88]);
  poly('parking',[532.63,130.3],[538.06,128.36],[551.32,164.63],[545.11,166.4]);
  poly('parking',[532.87,142.86],[537.72,140.77],[547.23,162.12],[542.89,165.71]);
  for(const [u,v,shade] of [[535.73,145.64,'#acb3b0'],[538.37,151.61,'#dcd7ca'],
    [541.1,157.85,'#873c39'],[543.61,163.53,'#344861']])car(u,v,-2.729,shade,'hatch');
  row('tree',531.83,136.91,533.72,143.71,5.19,{height:5.3});
  shop.put('yardRoller',8.63,2.79,A-.067,{step:3.62,fenceWidth:1.333});
  shop.put('paverHeap',14.89,2.93,.394,{step:1.37,fenceWidth:.98});
  shop.put('paverHeap',18.22,3.147,.22,{step:1.37,fenceWidth:.98,red:true});
  for(const u of [11.77,13.07,14.33,17.92,19.37])shop.put('kerbStake',u,4.481,.27);
  put('paverHeap',578.19,133.72,.45,{step:1.37,fenceWidth:.98});
  put('paverHeap',579.41,132.54,.41,{step:1.37,fenceWidth:.98,red:true});
  put('aggregate',572.29,129.24,.963,{step:4.22,fenceWidth:2.863});
  put('aggregate',575.42,131.46,.466,{step:2.86,fenceWidth:2.48});
  put('aggregate',542.51,131.18,.131,{step:3.07,fenceWidth:2.11,sand:true});

  // The transverse service roads of Nos.13 and 15 both reach Rabochaya.
  // Only a walked line connects the openings over the bare inner court.
  poly('gravel',[584.12,124.69],[599.01,116.32],[614.12,103.37],[622.71,118.76],
    [630.71,128.65],[622.62,130.7],[608.72,133.21],[591.73,137.63]);
  poly('puddle',[622.91,105.78],[624.72,104.98],[630.43,118.73],[628.62,119.53]);
  put('skipBlue',601.15,128.61,.393,{fenceWidth:1.57,step:3.42});
  fence('lowBrick',590.16,122.35,601.53,116.93,{fenceWidth:.219});
  put('yardSwing',596.94,147.81,-1.147,{step:2.95,fenceWidth:1.3});
  poly('parking',[578.21,137.72],[586.74,134.37],[601.91,169.15],[596.42,172.08],
    [590.76,161.29],[584.56,148.01]);
  for(const [u,v,shade] of [[583.01,141.26,'#c4c6bf'],[585.82,147.43,'#363d46'],[590.49,157.78,'#655451']])
    car(u,v,-2.715,shade);
  poly('parking',[626.72,118.39],[638.87,116.22],[642.8,124.81],[631.76,128.61]);
  poly('parking',[614.65,120.81],[628.38,117.88],[632.9,125.33],[613.25,130.82]);
  for(const [u,v,c] of [[635.26,122.55,'#702d31'],[637.98,122.07,'#b1b1a9'],
    [640.76,121.54,'#2e3b4d'],[620.92,125.04,'#484848']])car(u,v,.339,c);
  row('tree',625.52,118.19,622.32,109.74,5.63,{height:9.71});
  row('tree',594.01,143.9,603.69,166.79,6.04,{height:5.776});
  put('tree',610.61,118.82,.38,{height:12.41});
  put('tree',578.42,152.51,.21,{height:7.83});
  put('yardLight',580.82,130.46,A+.412,{single:true});
  for(const [id,front] of [[201483093,0],[201483094,2],[201483097,2]]){
    const wall=streetFront(site,id,front),w=wall.length/4;
    wall.rect('pavers',0,2.127,wall.length,3.615);
    for(let i=0;i<4;i++){
      const u=(i+.5)*w;
      wall.rect('pavers',u-1.4,-.17,u+1.4,6.67);
      raisedShop(wall,stairs,u,.464,3,1.156,1.38,{rails:[]});
      wall.put('bench',u+3.872,1.94,Math.PI);
    }
  }

  // At the two outlets the island tapers from about 2.5 m to 1.4 m.
  // The lamp stands between the walk across Frunze and the kerb end.
  const west=streetFront(site,201483092,5);
  west.rect('pavers',-2.67,4.895,13.43,6.85);
  west.car(2.42,8.398,-A+.018,'#666a70');
  west.row('bush',11.92,2.528,13.76,3.991,1.22,{height:2.119,wild:true});
  const court=streetFront(site,201483092,4);
  court.rect('pavers',47.12,2.571,court.length,4.18);
  court.put('yellowSeat',64.21,2.231,Math.PI);
  court.row('cutAsh',61.6,1.61,66.35,1.37,3.56);
  poly('parking',[616.82,60.68],[622.73,71.57],[628.36,69.02],[623.29,58.4]);
  car(622.48,66.44,-.515,'#444c65');
  car(620.05,60.69,-.518,'#838581','classic');
  for(const [u,v,a] of [[550.64,116.87,.34],[577.39,111.13,.478],[604.77,97.42,.48],
    [621.31,88.87,.481],[647.54,73.94,.506]])
    put('yardLight',u,v,a,{step:.269,fenceWidth:.269,single:true});
  for(let i=0;i<18;i++){
    const u=630.72+i*.91;
    put('vergeGrass',u,82.984-(u-630.72)*.538+.142*Math.sin(5*i),i*.781,
      {height:.211+.217*Math.abs(Math.cos(i))});
  }
  put('giveWay',651.17,81.38,-2.051);
  put('tree',630.66,113.59,.257,{height:10.58});
  row('bush',628.42,102.91,631.05,109.86,1.21,{height:1.55,wild:true});
  poly('pavers',[624.01,98.58],[640.21,90.68],[641.69,108.58],[626.46,106.24]);
  poly('gravel',[635.69,93.16],[650.37,87.32],[659.2,91.01],[661.36,104.41],
    [643.58,112.78],[638.16,109.36]);
  poly('pavers',[646.71,92.75],[659.12,90.68],[664.26,99.23],[650.88,103.44]);
  put('drinksCabinet',656.63,93.53,.121,{step:.94,fenceWidth:.87});
  car(645.63,101.31,-.362,'#e1ddc8','van');
  car(650.16,105.49,-.41,'#b1a689','classic');
  car(647.69,109.47,-1.53,'#878786');
  fence('siteHoard',636.76,114.04,651.19,111.62,{tint:'#773e35',fenceWidth:.085});
  row('bush',644.95,85.89,647.77,84.83,1.42,{height:1.6,wild:true});
  for(let i=0;i<18;i++){
    const u=631.59+i*.84;
    put('vergeGrass',u,92.54-(u-631.59)*.521+1.182*Math.sin(1.38*i),i*1.637,{height:.42});
  }
  // The pale brick cottage, green gates, and stationary red hatch across
  // Frunze are used to sight the main junction on the approach.
  const f=michurinaBoundary(street);
  f(670.21,82.29,666.03,68.74,'slats','#85a87e',.963);
  f(666.03,68.74,664.36,62.12,'gate','#285443',1.944,{frame:'#1b4834'});
  f(664.36,62.12,662.59,54.86,'sheet',leaf,1.726);
  f(662.59,54.86,661.04,49.12,'gate','#376354',1.755);
  fence('ivoryWall',661.04,49.12,658.18,37.18,{fenceWidth:.274});
  f(670.21,82.29,682.88,85.61,'sheet',tin,1.89);
  poly('gravel',[655.89,64.54],[666.69,62.31],[669.12,69.61],[658.26,71.44]);
  car(661.1,66.01,A+.282,'#923038','hatch');
  put('tree',663.44,60.74,.35,{height:8.57});
  for(const [u,v,h] of [[662.27,57.22,3.8],[662.18,61.17,3.64],[661.36,74.9,2.56],
    [665.16,82.64,4.59],[669.78,85.48,3.57],[670.82,88.62,2.63]])put('bush',u,v,.4,{wild:true,height:h});
  put('tree',668.97,84.34,1.1,{height:6.16});
  row('bush',659.7,48.32,660.39,57.94,1.75,{height:1.98,wild:true});
  row('tree',673.19,88.56,681.11,85.93,5.98,{height:8.5});
}


// Fluted end wall, basement hoods, double-height colours, and the three
// pairs of projecting loggias. Depth matters here: the pavement is narrow.
function drawMichurinaExitFace(B,F,i,L,H,bottom,q,m){
  const k=m.michExit,R=L*.5;
  const {p,box,plane,post}=F;
  const cream='#ece6d0',light='#e8e4d8',ochre='#e2bf76',pink='#dda586',brick='#8d5544';
  if(k==='gasEnd'){
    if(i!==5)return false;
    drawRailFace(B,F,i,L,H,bottom,q,m);
    plane(0,bottom,.124,L,1.022-bottom,'#a14932','ceramic');
    plane(2.96,2.822,.189,.946,.573,'white','blueTab13R');
    if(q){
      plane(1.13,1.223,.154,1.71,1.1,'#e5e3d1','spray');
      for(const x of [-3.34,-2.16,-1.85,-.06,2.69,4.51])
        plane(x,1.321+.147*Math.sin(x*11),.153,.389,.484,'#c7b9a2');
      const path=[[-R+1.369,-.25,.781],[-R+1.369,.898,.781],[-R+1.487,1.052,.74],
        [-R+2.012,1.052,.528],[-R+2.158,1.19,.46],[-R+2.158,3.349,.46],
        [-R+2.259,3.471,.465],[-R-.135,3.471,.465],[-R-.317,3.471,.292],[-R-.317,3.471,-2.83]];
      for(let j=1;j<path.length;j++)B.rod(p(...path[j-1]),p(...path[j]),j<5?.084:.056,'#e2af37',7);
      box(-R+2.158,2.39,.46,.31,.248,.313,'#484439');
      post(-R+2.158,2.318,.46,.123,.062,'#393b3b');
    }
    return true;
  }
  if(k==='outfit')return drawShopRenovation(B,F,i,L,H,bottom,q);
  if(k==='red'||k==='green')return drawExitPavilions(B,F,i,L,H,bottom,q,k);
  if(k==='cottage'||k==='garage'){
    plane(0,bottom,.072,L,.53-bottom,k==='cottage'?brick:'#696456');
    if(k==='garage'){
      if(i===m.front)box(0,.015,.086,L-.437,H-.21,.126,'#21503e','garage');
      return true;
    }
    if(i!==m.front)return false;
    const n=L>12?3:2;
    plane(0,.53,.06,L,H-.53,m.color,'brick');
    for(let j=0;j<n;j++){
      const u=(j+.5)*L/n-R;
      plane(u,1.041,.083,1.47,1.526,'white','window'+((j+3)%7));
      if(q)box(u,.97,.106,1.594,.083,.231,'#e0dbce');
    }
    if(m.shape==='gabled'){
      box(0,H+.656,.058,1.138,1.096,.128,'#dcd3c0');
      plane(0,H+.742,.136,.977,.924,'white','window4',.731);
      box(0,H+.291,.04,L*.832,.053,.173,'#93796a');
    }
    return true;
  }
  if(k==='panel')return drawMichurinaPanels(B,F,i,L,H,bottom,q,m);
  const D=(H-.797)/5,side=i===2||i===0;
  plane(0,bottom,.082,L,.711-bottom,'#c28f70');
  for(let f=0;f<5;f++){
    const y=.705+D*f;
    plane(0,y,.085,L,D,f>2?cream:f?'#ebd38e':pink);
    plane(0,y,.089,L,.035,'#b99970');
  }
  if(side){
    const sw=3.171;
    plane(0,.652,.102,sw+.124,H-.896,pink);
    for(let f=0;f<5;f++){
      const y=.705+D*f;
      if(f){
        plane(.43,y+.81,.121,1.86,1.463,'white','window5');
        plane(-.861,y+.1,.134,.931,2.256,'white','door');
        box(0,y,.595,sw,.172,1.369,'#8e8477');
        // A short splay at both front corners of each open balcony.
        for(const sign of [-1,1]){
          const x=sign*sw*.5;
          box(x,y+.13,.502,.065,.979,1.026,light,'balcony');
          B.quad(p(x,y+.134,1.014),p(x-sign*.31,y+.134,1.287),
            p(x-sign*.31,y+1.101,1.287),p(x,y+1.101,1.014),light,'balcony',.87);
        }
        box(0,y+.132,1.259,sw-.572,.983,.071,light,'balcony');
        box(0,y+1.112,1.26,sw-.55,.046,.078,'#766d60');
      }
      if(q)for(const d of [-1,1]){
        const u=(R+sw*.5)*.5*d;
        plane(u,y+.815,.107,1.62,1.452,'white','window'+((f+3+d)%7));
        box(u,y+.747,.121,1.711,.094,.208,'#e3dfd2');
      }
    }
    box(0,H-.436,.65,sw+.25,.13,1.567,'#883c32');
    if(q){
      const x=-1.396;
      plane(x,.052,.147,1.13,2.29,'#948c84','door');
      box(x-.704,-.17,.82,.133,2.689,1.66,'#dab8a1');
      box(x+.696,-.17,.82,.137,2.689,1.66,'#d7b29b');
      B.quad(p(x-.861,2.35,1.835),p(x+.861,2.35,1.835),
        p(x+.861,2.631,.114),p(x-.861,2.631,.114),'#6b5444','',1.04);
      box(x,2.318,1.82,1.752,.102,.127,'#5d4434');
      box(2.135,0,.129,1.111,2.13,.074,'#a09891');
      box(2.441,1.061,.181,.085,.181,.042,'#413e32');
    }
    return true;
  }
  const front=i===3,count=18,span=L/count;
  for(let j=0;j<count;j++){
    const x=(j+.5)*span-R,loggia=front?[3,4,8,9,13,14].includes(j):j%6===1||j%6===4;
    for(let f=0;f<5;f++){
      const y=.705+D*f;
      if(!f&&front&&j<3)continue;
      if(loggia){
        const open=(5*j+f*7)%7===2&&f>0;
        const tint=(j*31+f*23)%11===0?'#ab8968':(j+f*3)%7===1?'#c3b9ac':'#dfddd1';
        box(x,y-.07,.565,span-.02,.163,1.32,'#958778');
        if(!open){
          plane(x,y+1.176,1.198,span-.046,D-1.157,'white',
            (j+f*7)%4===1?'steelFrame':'pvcFrame',.889);
        }else plane(x,y+.825,.108,1.847,1.523,'white','window5');
        box(x,y+.075,1.157,span-.022,1.112,.095,tint,'balcony');
        for(const s of [-1,1])box(x+s*(span*.5-.071),y+.033,.659,.132,D,1.149,
          front?f>2?cream:f?ochre:pink:'#ada899');
        if(f===4)box(x,H-.1,.61,span+.035,.138,1.309,'#7b7162');
      }else if(!front&&j%6===2){
        if(!f){
          const u=x+span*.5;
          plane(u,.443,.113,1.47,2.379,'white','door');
          box(u,2.832,.856,2.53,.168,1.753,'#8d847a');
        }else plane(x+span*.5,y-.492,.13,1.27,1.848,'white','window3');
      }else if(front||j%6!==3){
        const w=j%4===0?2.06:1.518;
        plane(x,y+.86,.106,w,1.462,'white','window'+((j*3+f*11)%8));
        if(q){
          box(x,y+.771,.137,w+.133,.091,.213,'#e2ddd2');
          box(x+w/2,y+.801,.099,.098,1.552,.134,'#d7c8a9');
          if((7*j+f*3)%31===24)box(x+.273,y+.032,.282,.746,.564,.492,'white','ac');
        }
      }
    }
  }
  if(!front)return true;
  const u=5.01-R;
  plane(-R+.73,2.98,.12,.799,.511,'white','blueTab6');
  box(u,.56,.117,1.218,2.351,.09,'#20432f');
  box(u,2.81,.18,1.24,.148,.221,'#557457');
  box(u-.479,1.479,.174,.034,.285,.079,'#c2bb95');
  box(u-1.612,1.14,.136,1.389,1.71,.077,'#e4e0d1');
  for(let j=0;q>1&&j<23;j++)plane(u-1.612,1.219+j*.069,.187,1.347,.012,'#b8b2a1');
  for(const s of [-1,1])post(u+s*1.323,.019,2.117,.04,3.397,cream);
  streetBarrelAwning(B,F,u,3.19,1.59,2.328,.896,'#7c5540','stationery');
  return true;
}

function streetBarrelAwning(B,F,x,y,r,t,h,shade,label){
  const {p}=F;
  function edge(j,d){const a=Math.PI*j/12;return p(x-r*Math.cos(a),y+h*Math.sin(a),d)}
  for(let j=0;j<12;j++){
    const l=edge(j,t),b=edge(j+1,t);
    B.quad(l,b,edge(j+1,.037),edge(j,.037),shade,'',.754+.286*Math.sin(j*.258));
    B.tri(l,b,p(x,y,t),shade,.793);
    B.rod(l,b,.033,'#e2d9c2',5);
    if(!(j%4))B.rod(l,edge(j,.06),.022,'#c5b194',5);
  }
  F.box(x,y-.112,t,r*2,.124,.062,shade);
  if(label)F.plane(x,y-.066,t+.059,r*1.45,h*.749,'white',label,1.13);
}


// The north gable of No.13 joins the shop. On the other two buildings
// the panel seams run straight across the bare, windowless gable.
function drawMichurinaPanels(B,F,i,L,H,bottom,q,m){
  if(m.joint&&m.joint.includes(i))return true;
  const R=L/2,{p,plane,box,disk}=F,n=m.number;
  const D=(H-1)/5,side=i===1||i===3,columns=side?2:8,w=L/columns;
  const court=i===(n===13?0:2),white='#e1ddd2',steel='#888079';
  plane(0,bottom,.066,L,.973-bottom,n===13?'#954d3e':'#955e4c','ceramic');
  plane(0,.969,.072,L,H-.969,'#827871');
  for(let f=0;f<5;f++){
    const y=.973+D*f;
    for(let j=0;j<columns;j++){
      const u=(j+.5)*w-R;
      plane(u,y,.08,w-.047,D-.056,m.color,'ceramic');
      if(side){
        if(!j&&!f&&n===13&&i===1){
          // The shop floor hides the plinth but not the upper panels.
          for(let k=1;k<5;k++)plane(0,.95+k*D,.091,L-.06,D-.046,k===4?'#b56947':m.color,'ceramic');
        }
        continue;
      }
      const loggia=(j===0||j===7||!court&&(j===2||j===5))&&(f||n===15);
      if(loggia){
        const open=(31*j+f*17+m.section*23+n)%9<2;
        const col=(f+j)%5===0?'#ab9a8b':'#d6cec2';
        const s=j===0||j===5?1:-1;
        const t=1.043;
        box(u,y,.529,w,.121,1.19,steel);
        box(u,y+.118,.595,w-.012,.995,t,col,'balcony');
        if(n===13){
          const c=u+s*(w*.5-.731);
          for(let l=0;l<=7;l++){
            const start=-Math.PI*.5+l*Math.PI/8,end=start+Math.PI/8;
            const face=a=>p(c-.391*s*Math.cos(a),y+.598+.391*Math.sin(a),1.127);
            B.tri(p(c,y+.598,1.127),face(start),face(end),'#b15640',.919);
          }
          box(c,y+.211,1.126,.034,.78,.024,'#8e4835');
        }
        if(!open){
          plane(u,y+1.106,1.117,w-.05,D-1.11,'white',(j+f*7)%4===1?'steelFrame':'pvcFrame');
          if(q)for(const d of [-1,1])box(u+d*(w*.5-.049),y+1.106,.544,.081,D-1.12,1.108,white);
        }else plane(u,y+.74,.118,w*.679,1.39,'white','window4');
        if(f===4)box(u,H-.07,.618,w+.061,.105,1.319,steel);
        continue;
      }
      if(court&&(j===3||j===4)){
        if(j===4)continue;
        if(!f){
          plane(0,.454,.114,1.47,2.319,'white','door');
          box(0,2.889,.82,2.633,.187,1.812,'#716960');
          if(q)box(1.135,1.262,.12,.376,.574,.111,'#315675');
        }else plane(0,y-.248,.111,1.359,1.693,'white','window7');
        continue;
      }
      const width=(j===2||j===5)?2.143:1.474;
      plane(u,y+.793,.106,width,1.456,'white','window'+((j+3*f+m.section)%8));
      if(q>1){
        box(u,y+.713,.126,width+.142,.079,.218,white);
        if((3*j+f*5+13*m.section)%31===5)box(u+.302,y+.021,.281,.756,.511,.465,'white','ac');
      }
    }
  }
  if(side)plane(R-1.417,3.151,.199,.884,.563,'white','blueTab'+n);
  box(0,H-.251,.131,L,.185,.294,white);
  if(!side)box(-R+.068,bottom,.132,.086,H-.181-bottom,.128,'#958b7e');
  return true;
}

function drawShopRenovation(B,F,i,L,H,bottom,q){
  const {p,box,plane,post}=F,R=L*.5;
  const grey='#9b9483',metal='#5c5b55',light='#e4e3d8';
  const pane=(u,w,n)=>{
    const y=.571,h=2.859;
    plane(u,y,.149,w,h,'#343c3d');
    for(let j=0;j<n;j++){
      const x=u-w/2+w*(j+.5)/n;
      plane(x,y+.046,.163,w/n-.062,h-.102,['#4a5555','#556260','#485455'][j%3]);
      B.tri(p(x-w/n*.46,y+h-.056,.172),p(x+w/n*.46,y+h-.056,.172),
        p(x-w/n*.46,y+1.051+.61*Math.cos(j),.172),'#606969',.908);
      box(x-w/n*.5,y,.195,.051,h,.083,light);
    }
    for(const dy of [0,h-.083,h-.71])box(u,y+dy,.2,w+.038,.054,.099,light);
    box(u+w*.5,y,.195,.051,h,.083,light);
    box(u,y-.072,.231,w+.11,.077,.226,'#639ca8');
  };
  plane(0,bottom,.068,L,H-bottom,'#c4c0ac','brick');
  plane(0,bottom,.078,L,.543-bottom,grey);
  if(i===1){
    const W=L/4;
    for(let j=0;j<4;j++){
      const u=(j+.5)*W-R;
      plane(u,.536,.139,W-.011,3.377,j===3?'white':'#a3977e',j===3?'buildingWrap':'');
      if(j<3)pane(u,W-.98,5);
      else{
        box(u,.279,.213,2.63,3.134,.129,metal);
        for(const d of [-1,1]){
          plane(u+.608*d,.373,.296,1.188,2.951,'white','door');
          box(u+.608*d,.411,.329,1.151,.796,.058,light);
        }
        box(u,.113,.481,3.28,.275,1.059,grey);
      }
      if(q>1)for(let k=0;k<8;k++)for(let f=0;f<5;f++){
        if(j===3||k>0&&k<7&&f<4)continue;
        plane(u-W*.5+.26+k*.809,.753+f*.714,.165,.045,.045,metal);
      }
      box((j+.019)*W-R,3.694,.33,.15,.65,.166,grey);
      box((j+.019)*W-R,3.662,.517,.142,.118,.487,light);
    }
    box(0,3.853,.169,L+.18,.986,.49,'#7b766b','balcony');
    box(0,H+.195,.207,L+.21,.052,.548,'#5b5c55');
    if(q)for(let u=-R+.25;u<R;u+=2.342)box(u,3.86,.448,.057,.978,.086,metal);
    if(q)for(const j of [0,3]){
      const x=(j+.5)*W-R;
      for(const d of [-1,1])for(const t of [.43,1.39]){
        post(x+1.91*d,-.151,t,.034,3.86,metal);
        B.rod(p(x-1.91*d,.216,t),p(x+1.91*d,1.684,t),.021,metal,4);
      }
      for(const y of [.23,1.87,3.312])box(x,y,.926,3.93,.066,.991,'#8d7756');
    }
  }else if(i===0){
    pane(R-6.15,9.21,7);
    box(-1.11,.192,.076,1.611,2.339,.137,'#696a66');
    box(-5.17,-.135,.972,2.372,2.477,1.998,'#a4674e','brick');
    plane(-5.17,.019,1.987,1.393,2.009,'#6e3d2c','door');
    box(-5.17,2.359,1.06,2.652,.158,2.346,'#695b51');
    box(-10.59,.094,1.462,6.212,1.034,2.933,'#918777');
    box(-10.59,3.612,1.48,6.52,.153,3.465,metal);
    for(const d of [-1,1])post(-10.59+2.903*d,1.06,2.99,.052,2.674,grey);
  }else if(i===2){
    plane(0,H-.734,.108,L,.497,'#aaa18c','brick');
    if(q)for(let j=0;j<4;j++)post(R-j*9.8-.49,.37,.183,.072,H-.52,grey);
  }
  return true;
}

// The irregular footprint has a short timber addition under its own
// roof, and a separate, higher tile cap over the white part. The smaller
// green kiosk beside the footway faces a different direction.
function drawExitPavilions(B,F,i,L,H,bottom,q,k){
  const R=L*.5,{p,box,plane}=F;
  const red=k==='red',plum='#732f36',tile='#993c33',green='#295a38',white='#e7e2d4';
  const osb=red&&(i===2||i===3);
  plane(0,bottom,.091,L,H-bottom,osb?'white':'#e2ddcd',osb?'boardSkin':'balcony');
  plane(0,bottom,.128,L,.719-bottom,red?plum:'#6c674e');
  if(red&&i===1){
    plane(R-2.214,.698,.12,4.421,H-.687,'white','boardSkin');
    plane(-R+4.593,.673,.118,9.19,H-.655,plum,'balcony');
  }
  if(red&&i===5){
    const x=-R+4.02;
    box(x,1.223,.139,2.113,1.419,.106,white);
    plane(x,1.3,.207,1.98,1.268,'white','window2');
    box(R-2.361,.691,.118,4.724,H-.656,.147,plum,'balcony');
    const base=H+.143;
    // The shallow eaves and steeper central pyramid meet at one ring.
    const corners=[[-R-.311,.336],[-R+8.37,.336],[-R+8.37,-10.207],[-R-.311,-10.207]];
    const point=(j,f)=>{
      const [u,v]=corners[j%4];return p(x+(u-x)*f,base+(1-f)*2.141,-4.909+(v+4.909)*f);
    };
    for(let j=0;j<4;j++){
      B.quad(point(j,1),point(j+1,1),point(j+1,.511),point(j,.511),tile,'',[.94,1.064,.89,.73][j]);
      B.tri(point(j,.511),point(j+1,.511),p(x,base+3.173,-4.909),tile,.94-.11*(j%3));
      B.rod(point(j,.511),point(j+1,.511),.063,plum,5);
      B.rod(point(j,1),point(j+1,1),.065,plum,5);
      if(q)B.rod(point(j,1),point(j,.511),.04,'#b76045',5);
    }
  }
  if(red&&i===4){
    plane(0,.139,.108,1.272,2.233,'white','door');
    streetBarrelAwning(B,F,0,2.337,1.327,1.323,.558,tile);
    if(q)for(let j=0;j<5;j++)box(.519,.154*j,.672,1.137,.113,.907,'#bba27a');
  }
  if(!red&&i===2){
    box(0,1.184,.116,2.217,1.23,.158,green);
    plane(0,1.22,.216,1.92,1.091,'white','window5');
    for(const s of [-1,1]){
      const u=s*1.554;
      box(u,1.167,.137,.963,1.307,.109,green,'balcony');
      box(s*2.634,.61,.112,1.024,1.898,.087,'#c4c3b4','balcony');
    }
    const a=H+.211;
    for(const side of [-1,1]){
      const u=side*R*.5,w=R*.54;
      B.tri(p(u-w,a,.302),p(u+w,a,.302),p(u,a+1.034,.302),white,1);
      for(const d of [-1,1]){
        B.quad(p(u+w*d,a,.493),p(u+w*d,a,-4.064),p(u,a+1.09,-4.064),p(u,a+1.09,.493),green,'',.91+.12*d);
        B.rod(p(u+w*d,a,.48),p(u,a+1.094,.48),.075,green,5);
      }
    }
  }
  box(0,H-.05,.108,L+.193,.171,.419,red?plum:green);
  return true;
}

function drawMichurinaExitProp(B,F,o,q){
  const {p,box,plane,post,disk}=F,{step:L,kind}=o;
  const yellow='#d9a333',metal='#5b534b',light='#ddd9cc';
  switch(kind){
    case 'yardRoller':{
      // Double steel drum, split chassis, hydraulic pivots and open seat.
      for(const d of [-1,1]){
        const u=1.135*d;
        B.rod(p(u,.457,-.632),p(u,.457,.632),.457,'#553c32',16);
        box(u,.871,0,1.225,.115,1.368,yellow);
        for(const z of [-1,1]){
          const t=.683*z;
          box(u,.398,t,1.319,.153,.085,'#dbaf3d');
          box(u,.38,t-.051*z,.307,.562,.076,yellow);
          disk(u,.449,t+.061*z,.166,'#783626',.969);
          disk(u,.449,t+.069*z,.066,'#9b795a');
          if(q)for(let k=0;k<4;k++)box(u-.55+.321*k,.444,t+.054*z,.093,.069,.023,metal);
        }
      }
      box(0,.55,0,1.086,.452,1.13,'#6b4c32');
      box(-.831,.926,0,1.687,.666,1.251,yellow);
      box(-1.643,1.063,0,.108,.501,.847,'#846735');
      for(const d of [-1,1]){
        box(-.939,1.14,d*.628,.789,.227,.038,'#a07033');
        for(let l=0;l<5;l++)box(-1.287+l*.161,1.149,d*.663,.078,.199,.026,metal);
      }
      box(.917,1.015,0,.931,.131,.958,yellow);
      box(1.087,1.157,0,.479,.106,.611,'#313130');
      box(1.342,1.168,0,.107,.486,.614,'#353430');
      const handle=p(.366,1.569,.153);
      B.rod(p(.164,.978,.156),handle,.045,metal,6);
      if(q)for(let j=0;j<10;j++){
        const point=k=>p(.366+.147*Math.sin(k*.6283),1.569-.048*Math.sin(k*.6283),.153+.15*Math.cos(k*.6283));
        B.rod(point(j),point(j+1),.019,'#322f2c',5);
      }
      for(const z of [-1,1]){
        const t=z*.532;
        B.rod(p(.84,1.12,t),p(.84,1.581,t),.029,metal);
        B.rod(p(.84,1.581,t),p(1.502,1.581,t),.029,metal);
        B.rod(p(1.502,1.581,t),p(1.502,1.121,t),.029,metal);
      }
      return true;
    }
    case 'paverHeap':
      for(let j=-1;j<2;j++)box(.545*j,.01,0,.11,.119,.951,'#886748');
      box(0,.122,0,L,.077,.973,'#af9068');
      for(let j=0;j<6;j++)
        box(0,.207+j*.129,0,L*.98,.122,.96,o.red?'#ac6548':'#aaa69e',o.red?'brick':'');
      for(const d of [-1,1])box(.421*d,.14,0,.039,.849,.985,'#62615a');
      return true;
    case 'aggregate':{
      const sand=o.sand;
      const edge=(i,k)=>{
        const t=i*Math.PI/6,l=.91+.105*Math.cos(t*7);
        return p(Math.cos(t)*L*.5*l*k,k===1?-.083:.607+.187*Math.cos(t*3),
          Math.sin(t)*o.fenceWidth*.51*l*k);
      };
      for(let j=0;j<12;j++){
        const a=edge(j,.489),b=edge(j+1,.489),c=sand?'#c3a475':'#797571',s=.878+.115*Math.sin(j*3);
        B.quad(edge(j,1),edge(j+1,1),b,a,c,sand?'':'rubble',s);
        B.tri(a,b,p(.091,1.079,.238),c,s+.067);
      }
      return true;
    }
    case 'whiteGarage':
      box(0,-.116,0,L,2.371,4.163,'#c7c7ba','balcony');
      for(const side of [-1,1]){
        const x=side*L*.5;
        box(x*.5,.014,2.117,L*.493,2.213,.066,light,'garage');
        B.quad(p(x,2.311,2.278),p(x,2.311,-2.222),p(0,2.684,-2.222),
          p(0,2.684,2.278),'#926452','',.893);
        B.tri(p(x,2.247,2.1),p(0,2.247,2.1),p(0,2.672,2.1),light,.903);
      }
      return true;
    case 'drinksCabinet':
      box(0,-.082,0,.896,2.241,.818,'#97314b');
      box(0,.183,.424,.846,1.828,.062,'#ece8da');
      plane(0,.22,.465,.761,1.741,'white','window6');
      if(q)for(let i=0;i<4;i++)for(let j=-2;j<3;j++)
        box(.137*j,.24+.401*i,.477,.097,.229,.077,i%2?'#96253a':'#246238');
      return true;
    case 'lowBrick':
      box(0,-.113,0,L+.008,1.09,.221,'#e1decc','brick');
      box(0,.987,0,L+.02,.078,.259,'#bbb4a1');
      return true;
    case 'yellowSeat':
      for(const d of [-1,1]){
        box(d*.746,-.086,0,.096,.579,.462,metal);
        box(d*.746,.423,.186,.078,.472,.062,metal);
      }
      for(let k=0;k<3;k++)box(0,.449,(k-1)*.172,1.941,.058,.151,yellow);
      box(0,.704,.18,1.941,.177,.054,yellow);
      return true;
    case 'blueLitter':
      post(0,0,0,.053,.49,'#385276');box(0,.34,0,.428,.442,.334,'#244c96');
      box(0,.787,0,.361,.013,.291,'#20272a');return true;
    case 'kerbStake':
      post(0,-.103,0,.137,.423,yellow,.093,8);return true;
    default:return false;
  }
}
