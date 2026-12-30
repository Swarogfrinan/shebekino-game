'use strict';

// Distances run westwards from the main axis of Michurina. The carriageway
// itself bends twice here. Do not straighten it to the line of the housing.
const frunzeEastOrigin=[-581.95,1964.31,-2.930257572553484];

function detailFrunzeEast({model,site,grades,stairs}){
  const street=site(...frunzeEastOrigin),{put,car,fence,row,poles,poly,rect}=street;
  const front=(id,i)=>streetFront(site,id,i),A=Math.PI/2;
  const tall={floors:5,floorHeight:3.116,flatRoof:true,noChimney:true};
  model(201483097,{...tall,frEast:'rose',color:'#d9af92',front:2,wings:6,number:3});
  model(160468996,{...tall,frEast:'gold',color:'#dabe89',front:2,wings:6,number:8});
  model(201972161,{...tall,frEast:'step',color:'#d9b093',floorHeight:3.281,number:4});
  const back=front(160468996,2);
  back.rect('pavers',0,1.96,back.length,3.54);
  for(let i=0;i<6;i++){
    const u=(i+.5)*back.length/6;
    back.rect('pavers',u-1.42,-.19,u+1.42,6.91);
    raisedShop(back,stairs,u,.464,3,1.165,1.38,{rails:[]});
    back.put('bench',u-3.45,1.72,Math.PI);
  }
  for(const i of [1,7,12]){
    const wall=front(201972161,i),u=wall.length/2;
    wall.rect('pavers',u-1.378,-.12,u+1.378,i===7?7.91:i===12?10.5:9.515);
    wall.rect('pavers',.04,2.4,wall.length,4.27);
    raisedShop(wall,stairs,u,.464,3,1.169,1.36,{rails:[]});
    wall.put('bench',u+3.46,2.012,Math.PI);
  }

  // The discontinuous edge of the private gardens precedes the projecting
  // end of No.4. The worn strip by the road has no break in the kerb.
  for(const [id,frEast,color,roof,pitch,h] of [
    [-298,'mansard','#b76547','#777571',2.593,2.716],
    [-299,'shed','#b88061','#726a5c',.304,2.012],
    [-300,'azure','#b87857','#827e76',2.322,2.476],
    [-301,'painted','#e0d9c5','#a34a3d',0,1.961]]){
    const wall=front(id,0);
    model(id,{id,frEast,color,roof,pitch,floors:1,floorHeight:h,noChimney:true,
      shape:pitch?'gabled':'flat',ridge:1,front:0,sill:wall.point(wall.length*.5,.34)});
    if(id===-298)raisedShop(wall,stairs,1.02,.475,3,.845,.629,{rails:[]});
  }
  const f=michurinaBoundary(street),oxide='#854439',grey='#716c65';
  f(14.18,-11.49,16.56,-17.91,'sheet',grey,1.88);
  f(24.75,-12.67,34.71,-13.795,'slats',oxide,.922);
  f(34.71,-13.795,33.99,-23.667,'slats',oxide,1.015);
  poly('gravel',[16.44,-10.07],[23.87,-11.19],[24.49,-15.16],[22.19,-18.9],[16.8,-18.31]);
  poly('gravel',[35.68,-10.938],[42.15,-11.418],[44.32,-20.3],[57.83,-23.93],
    [58.51,-29.66],[52.73,-34.27],[38.32,-33.5],[35.15,-23.57]);
  poly('puddle',[41.83,-23.11],[44.49,-24.83],[51.12,-25.23],[51.4,-24.3],
    [48.74,-22.77],[45.63,-22.68],[42.49,-22.616]);
  poly('puddle',[37.68,-17.33],[38.84,-15.73],[40.73,-16.39],[41.18,-19.35],[38.88,-20.15]);
  f(62.91,-16.71,69.84,-16.04,'sheet','#7b776e',1.673);
  f(69.84,-16.04,70.24,-26.91,'slats','#3b414d',1.561);
  fence('frPalisade',70.08,-15.99,79.97,-16.21,{fenceWidth:.085});
  f(79.97,-16.21,86.33,-16.62,'gate','#783132',1.792,{frame:'#4b3935',mail:'#305569'});
  f(86.33,-16.62,95.26,-17.064,'slats',oxide,1.24);
  f(95.26,-17.064,95.02,-27.09,'slats',oxide,1.412);
  poly('gravel',[79.58,-16.29],[86.19,-16.62],[88.23,-15.26],[97.16,-14.99],
    [102.46,-18.84],[102.26,-12.53],[86.1,-11.97],[79.33,-11.14]);
  for(const [u,v,h] of [
    [23.38,-12.04,5.1],[33.38,-14.94,8.312],[36.16,-20.33,6.37],[22.77,-28.61,6.09],
    [32.49,-35.89,8.62],[54.39,-12.01,8.57],[52.67,-19.64,4.739],[63.2,-19.26,6.718],
    [67.37,-11.83,6.51],[72.16,-12.48,7.53],[79.68,-12.95,9.28],[89.64,-13.12,8.01],
    [96.33,-19.04,6.676],[68.41,-28.92,5.913],[97.08,-28.14,9.65],[80.02,-36.79,4.67],
    [107.8,-31.79,6.18],[86.59,-38.06,5.063],[61.07,-38.61,5.92]])put('tree',u,v,.43,{height:h});
  for(const [l,b,r,t,k,h] of [
    [24.32,-12.099,32.52,-13.196,1.56,1.53],[49.41,-10.62,56.78,-11.36,2.28,1.84],
    [61.52,-19.42,68.79,-20.91,2.27,2.168],[73.1,-17.64,78.62,-17.29,1.86,1.47],
    [87.14,-15.48,94.53,-16.34,1.85,1.774],[48.52,-38.13,62.07,-38.6,2.96,2.195],
    [75.12,-37.42,84.34,-37.31,2.22,1.718],[99.14,-42.25,110.81,-42.34,2.51,1.762]
  ])row('bush',l,b,r,t,k,{wild:true,height:h});
  for(const [l,b,r,t] of [[11.66,-5.64,35.42,-7.42],[50.12,-8.77,75.61,-10.42],
    [71.01,-15.58,79.87,-15.911],[88.81,-10.8,98.05,-11.57],[62.08,-35.81,91.46,-35.881]])
    row('vergeGrass',l,b,r,t,.91,{height:.298});
  poles([[16.38,-5.995],[52.97,-8.64],[95.86,-11.693]],.084);
  const nr=front(201483097,0);
  nr.rect('pavers',0,2.221,nr.length,3.854);
  nr.put('tree',nr.length+1.55,3.44,0,{height:8.621});
  nr.put('frBlock',nr.length-2.614,4.83,0,{step:.977,fenceWidth:.672});
  for(const u of [10.47,32.93,47.87,74.59,83.72,94.76])
    nr.put('bush',u,1.68,.37,{height:1.494,wild:true});
  for(const [l,b,r,t] of [[33.7,4.782,69.79,2.676],[76.2,1.91,99.42,.09],[110.21,1.878,153.3,.183]])
    row('vergeGrass',l,b,r,t,1.65,{height:.26});


  put('drinksCabinet',19.96,5.613,Math.PI+.076,{step:.94,fenceWidth:.87,red:true});
  // At the projecting corner of No.3, the northern footway bends around
  // the enlarged taxi bay. The two taxis face west, close to the high kerb.
  const cream='#c1c3bd',wine='#722f3a',charcoal='#47525a',silver='#a7adb3';
  poly('parking',[108.4,-5.195],[117.23,-2.36],[155.53,-3.69],[160.43,-8.13],
    [160.66,-15.04],[113.85,-7.33]);
  for(const seg of [[108.38,-5.227,117.21,-2.389],[117.21,-2.389,155.48,-3.721],
    [155.48,-3.721,160.41,-8.08]])fence('lowKerb',...seg);
  car(138.34,-4.579,A+.034,cream,'saloon',{taxi:true});
  car(148.52,-4.87,A+.047,silver,'saloon',{taxi:true});
  const annex=front(1349805141,6),cafe=front(201972167,3);
  model(1349805141,{frEast:'annex',front:6,floors:1,floorHeight:3.481,flatRoof:true,
    color:'#dbd5c6',noChimney:true,sill:levelFront(annex,grades,9.914,-16.77,3.54,4.76)});
  model(201972167,{frEast:'pizza',floors:1,floorHeight:3.71,color:'#91aeba',roof:'#828988',
    shape:'hipped',pitch:1.415,noChimney:true,sill:levelFront(cafe,grades,20.02,-18.95,6.43,4.63)});
  raisedShop(annex,stairs,9.226,.391,2,1.34,1.58,{rails:[]});
  raisedShop(cafe,stairs,cafe.length-.693,.323,2,2.117,1.258,{rails:[]});
  annex.rect('pavers',-.59,-.085,20.46,2.185);
  cafe.rect('pavers',-1.602,-.218,28.27,1.376);
  for(const i of [0,2]){
    const wall=front(201972167,i);
    wall.rect('pavers',-1.459,-.134,wall.length+1.516,1.532);
  }
  poly('parking',[98.67,-12.526],[106.65,-13.351],[114.806,-30.928],[140.849,-31.44],
    [144.11,-29.646],[145.895,-31.676],[179.659,-32.039],[182.346,-31.607],
    [182.35,-20.214],[161.55,-18.511],[143.699,-16.187],[102.02,-9.327]);
  poly('gravel',[100.264,-12.358],[105.52,-13.533],[115.16,-30.94],[114.373,-34.54],
    [105.625,-32.702],[103.29,-28.31],[100.239,-24.16]);
  poly('puddle',[100.204,-13.168],[102.062,-12.665],[104.116,-13.97],[104.502,-16.325],
    [102.418,-17.645],[100.143,-16.921]);
  for(const [u,v,c,t] of [[118.69,-28.25,'#254371',.04],[124.62,-28.607,wine,-.058],
    [129.48,-28.711,silver,.03]])car(u,v,Math.PI+t,c);
  for(const [u,v,c,t,shape] of [[150.49,-28.732,cream,.093],[153.488,-29.237,silver,.018,'hatch'],
    [156.702,-28.746,silver,-.102],[163.634,-28.814,'#c7b995',.013],[167.241,-29.235,charcoal,.031,'hatch']])
    car(u,v,Math.PI+t,c,shape);
  for(const [u,v,h] of [[117.69,-35.064,4.817],[120.38,-35.579,4.068],[133.768,-35.44,4.654],
    [173.41,-36.368,2.149],[175.433,-35.127,3.664],[151.41,-36.26,1.93],[176.956,-50.683,5.26]])
    put('fir',u,v,.127,{height:h});
  for(const seg of [[106.34,-13.277,114.44,-30.928],[114.806,-30.928,141.59,-31.47],
    [145.68,-31.684,179.58,-32.039],[141.93,-33.822,142.11,-64.25],[145.799,-33.915,145.68,-65.407],
    [179.65,-33.69,179.54,-59.277],[178.01,-33.824,178.043,-60.427]])fence('lowKerb',...seg);
  poly('puddle',[153.02,-31.68],[160.87,-31.812],[169.714,-31.9],[172.657,-31.585],
    [166.759,-31.421],[165.61,-31.13],[163.251,-31.415],[160.11,-31.039],[159.806,-31.626]);
  for(const u of [148.153,176.37])put('yardLight',u,-34.1,-.034,{step:.212,fenceWidth:.212});
  for(const d of [-1,1]){
    put('bench',162.23+1.96*d,-35.841,d*A);
    put('globe',162.26+2.17*d,-37.755);
    put('planter',162.24+2.01*d,-34.043);
    row('streetFlowers',162.25+3.254*d,-34.988,162.25+7.86*d,-35.107,1.1);
  }
  const screen=michurinaBoundary(street);
  screen(112.56,-75.34,148.671,-73.358,'sheet','#436491',2.073);
  screen(148.671,-73.358,167.892,-72.178,'sheet','#436491',2.073);
  poly('parking',[183.831,-24.112],[186.743,-23.154],[188.023,-27.309],[187.368,-31.405],
    [183.276,-31.713]);
  poly('parking',[183.579,-43.232],[187.208,-43.705],[187.38,-52.69],[183.72,-52.67]);
  car(186.288,-27.79,.069,'#b1b2ac','van');
  car(185.984,-48.5,Math.PI+.036,'#263a4d','wagon');
  fence('lowKerb',185.06,-34.14,185.013,-43.135);
  fence('lowKerb',184.94,-52.57,184.87,-57.404);
  row('tree',189.97,-38.226,190.627,-55.296,7.819,{height:8.31});
  row('tree',197.697,-26.277,232.925,-26.549,6.588,{height:10.1});
  row('bush',195.363,-35.178,210.177,-34.843,2.55,{height:1.712,wild:true});
  for(const [u,v] of [[194.94,-47.21],[194.75,-48.35],[194.96,-49.44]])
    put('frTyre',u,v,.176);
  poly('pavers',[191.63,-32.579],[301.44,-33.123],[301.409,-35.077],[191.76,-34.479]);
  row('vergeGrass',196.5,-30.07,234.17,-30.238,1.861,{height:.251});


  // The axis from the zebra leads to a two-flight staircase. The side
  // path to the small street intersects the approach below both flights.
  const baths=front(154319943,0),u=baths.length*.5;
  model(154319943,{frEast:'bath',floors:2,floorHeight:4.937,shape:'hipped',pitch:1.75,
    color:'#d3c7b1',roof:'#848787',noChimney:true,sill:levelFront(baths,grades,u+.47,-30,6.148,7.357)});
  const profile=[[0,0],[.678,.302],[1.637,.302],[4.367,1.51],[5.788,1.51]];
  const depth=5.673,anchor=baths.point(u,depth),half=3.747;
  stairs.push({x:anchor[0],z:anchor[1],a:baths.a+Math.PI,anchor,half,profile});
  baths.put('shopStairs',u,depth,Math.PI,{half,profile,counts:[2,1,8,1],rails:[]});
  baths.put('frSpaWalls',u,depth,Math.PI,{half,profile});
  baths.rect('pavers',u-4.25,-.258,u+4.25,7.018);
  baths.rect('pavers',u-1.742,6.901,u+1.742,11.629);
  for(const [x,y,t] of [
    [168.33,1.905,5.651],[175.63,10.717,5.08],[183.399,10.989,4.257],
    [199.58,9.757,5.999],[202.823,7.13,4.721],[210.085,9.219,6.347],
    [218.16,7.772,6.341],[221.6,14.4,6.868],[221.918,22.386,7.311],[221.212,34.523,7.64]
  ])put('tree',x,y,x*.31,{height:t});
  for(const [l,b,r,t] of [[169.18,13.43,183.65,13.01],[197.1,11.88,212.43,11.161],
    [174.33,2.4,186.84,1.854],[194.083,1.382,221.383,.57],[194.761,5.925,211.45,5.55]])
    row('vergeGrass',l,b,r,t,1.61,{height:.366});
  for(const d of [-1,1]){
    row('streetFlowers',190.323+2.357*d,-1.17,190.611+2.33*d,5.923,.85);
    row('bush',190.334+8.8*d,15.11,190.452+15.737*d,14.693,2.194,{height:.997,wild:true});
  }
  put('frStay',185.324,-10.77,.047);
  poles([[185.324,-10.77],[215.28,-10.288]],Math.PI+.008);
  poly('pavers',[222.102,-5.779],[223.854,-5.813],[224.726,44.765],[223.01,44.87]);
  poly('pavers',[167.329,-3.681],[168.755,-3.58],[169.675,51.016],[168.198,50.736]);
  // The nearest parked vehicles are clear of the service lane along the
  // back of the baths. No unobserved barrier at either surviving node.
  poly('parking',[165.766,12.493],[170.68,13.272],[170.774,22.615],[165.665,23.13]);
  car(169.792,18.721,Math.PI+.046,'#2d4253');
  poly('parking',[152.91,22.069],[152.642,29.638],[161.103,29.965],[161.21,17.4],[157.859,17.328]);
  car(159.041,20.374,3.126,'#a13e35','hatch');
  car(153.94,28.029,-A+.024,'#47555a');
  car(147.91,28.306,-A+.035,'#263742','wagon');
}

function drawFrunzeEastFace(B,F,i,L,H,bottom,q,m,peak){
  if(m.joint&&m.joint.includes(i))return true;
  switch(m.frEast){
    case 'rose':
    case 'gold':
      if(i===2)return drawMichurinaPanels(B,F,i,L,H,bottom,q,m);
      return drawFrunzePanels(B,F,i,L,H,bottom,q,m);
    case 'step':return drawFrunzePanels(B,F,i,L,H,bottom,q,m);
    case 'bath':return drawTownBaths(B,F,i,L,H,bottom,q);
    case 'pizza':return drawIcePizzeria(B,F,i,L,H,bottom,q);
    case 'annex':return drawRetailAnnex(B,F,i,L,H,bottom,q);
    default:return drawFrunzeHouse(B,F,i,L,H,bottom,q,m,peak);
  }
}

function drawFrunzePanels(B,F,i,L,H,bottom,q,m){
  const {box,plane,p,disk}=F,{number:n}=m;
  const R=L/2,step=n===4,side=!step&&i!==0;
  const top=H-(step?1.115:.163),D=(top-1.071)/5;
  const ivory='#e3ded0',beige='#ccaa8b',border='#9e8a7b';
  const base=n===3?'#ae4939':n===8?'#a46756':'#754440',ceramic=q?'ceramic':'';
  plane(0,bottom,.047,L,1.076-bottom,base,ceramic);
  plane(0,1.067,.048,L,H-1.069,border);
  plane(0,top,.079,L,H+.04-top,step?'#e2dac7':'#beb5a4');
  if(step&&L>1.91)for(let k=0;k<Math.round(L/4.5);k++)
    plane((k+.5)*L/Math.round(L/4.5)-R,H-.603,.106,.448,.26,'white','frVent');
  box(0,H-.104,.108,L+.014,.16,.292,'#dedacb');
  if(side){
    const w=L/4;
    for(let k=0;k<4;k++){
      const u=(k+.5)*w-R;
      for(let f=0;f<5;f++){
        const color=n===8&&(k===1||k===2)&&f<4?'#d5a35b':f===4?'#ded2ba':m.color;
        plane(u,1.083+D*f,.063,w-.033,D-.045,color,ceramic);
      }
    }
    if(n===8&&i===1){
      plane(0,5.02,.089,L,top-5.027,'#d7b582',ceramic);
      plane(0,7.357,.123,6.311,6.21,'white','frHeraldry');
      if(q)drawFrunzeParapet(F,L,H,true,m.section);
      return true;
    }
    const sign=i===1?R-1.43:-R+1.43;
    plane(sign,3.407,.156,.858,.598,'white','blueTab'+n);
    if(q){
      box(-R+.13,bottom,.084,.093,H-.062-bottom,.156,'#887568');
      box(R-.13,bottom,.084,.093,H-.062-bottom,.156,'#917d6c');
      plane(0,.35,.069,.609,.302,'white','frVent');
    }
    return true;
  }
  const door=step&&[1,7,12].includes(i),blank=step&&![1,7,12,15,18,23,25,27,29,31,33,35,37].includes(i);
  const stack=step&&[23,27,31,33,37].includes(i);
  const count=!step?6:stack?1:door?7:Math.max(1,Math.round(L/3.1)),w=L/count;
  for(let k=0;k<count;k++){
    const u=(k+.5)*w-R,serial=step?i*7+k:(5-m.section)*6+k;
    const balcony=step?stack||([29,35].includes(i)&&(k===0||k===count-1)):
      serial%4===0||serial%4===3;
    for(let f=0;f<5;f++){
      const y=1.073+D*f,seed=serial*73+f*97+n;
      plane(u,y,.065,w-.041,D-.039,seed%8===7&&f!==4?beige:m.color,ceramic);
      if(blank)continue;
      if(door&&k===3){
        if(f)plane(u,y-.163,.115,1.503,1.696,'white','window0');
        else{
          plane(u,.453,.12,1.418,2.351,'white','door');
          box(u,2.842,.79,2.693,.218,1.728,'#96897c');
        }
        continue;
      }
      if(n===8&&m.section===0&&!f&&k<4)continue;
      if(balcony&&(f||n===8&&(serial===0||serial===35)||n===3&&(serial===0||serial===35||serial%8===4)||step&&stack)){
        const inset=stack?.699:1.168;
        const open=seed%9<2||f===0&&serial%8===4;
        const aluminium=seed%5===3||seed%7===0;
        const panel=n===3?'frRose':n===8?'frGold':'frCream';
        box(u,y,.5*inset,w,.142,inset+.105,'#96938e');
        plane(u,y+.137,.104,w-.035,D-.141,'#827268');
        if(q||open){
          for(const d of [-1,1])box(u+d*(w/2-.055),y+.136,.51*inset,.095,D-.13,inset-.009,ivory);
        }
        box(u,y+.138,inset,w-.058,1.02,.083,'white',panel);
        if(open){
          plane(u-.317,y+.402,.139,.811,2.171,'white','door');
          plane(u+.505,y+.885,.137,.891,1.477,'white','window0');
          box(u,y+1.139,inset,w-.044,.071,.122,ivory);
        }else{
          plane(u,y+1.146,inset+.012,w-.081,D-1.149,'white',aluminium?'steelFrame':'pvcFrame');
        }
        if(f===4)box(u,top-.058,inset*.542,w+.038,.113,inset+.184,'#b8b3a5');
        if(q){
          box(u,y+.061,inset+.055,w-.039,.082,.038,'#d7cdbb');
          if(seed%21===5&&f){
            for(const d of [-1,1])B.rod(p(u+d*1.155,y+1.193,inset),p(u+d*1.155,y+1.4,inset+.6),.022,'#727a82',4);
            B.rod(p(u-1.18,y+1.397,inset+.6),p(u+1.18,y+1.397,inset+.6),.012,'#8e8d7a',3);
            for(let j=0;j<4;j++){
              const x=u-.791+.507*j,drop=.657+(j%3)*.255;
              B.quad(p(x-.218,y+1.409,inset+.611),p(x+.212,y+1.409,inset+.611),
                p(x+.197,y+1.41-drop,inset+.482),p(x-.23,y+1.41-drop,inset+.529),
                ['#ddd2c9','#273b56','#b9644b','#b8caaa'][j],'',.92);
            }
          }
        }
        continue;
      }
      const width=Math.min(w-.248,seed%4===2||seed%4===3?2.104:1.516);
      plane(u,y+.791,.117,width,1.515,'white','window'+(seed%8));
      if(!f&&q&&seed%3===0)plane(u,y+.801,.172,width-.1,1.382,'white','grille');
      if(!f&&k%3===1)plane(u,.303,.092,.66,.351,'white','frVent');
      if(q>1){
        box(u,y+.71,.142,width+.117,.08,.23,ivory);
        if(f&&seed%23===1)box(u+.4,y+.046,.297,.742,.529,.446,'white','ac');
        if(f&&seed%37===1){
          B.rod(p(u-.711,y+.048,.126),p(u-.711,y+.526,.806),.033,'#605754');
          disk(u-.711,y+.545,.821,.383,'#c7c4b8',.974,14);
          B.rod(p(u-.713,y+.288,.842),p(u-.725,y+.395,1.133),.025,'#6e6f73');
        }
      }
    }
  }
  if(n===8&&i===0){
    if(q)drawFrunzeParapet(F,L,H,false,m.section);
    if(m.section===0)drawFrunzeClinic(B,F,L,bottom,q);
  }
  if(step&&i===21)plane(-R+1.061,3.31,.182,.844,.597,'white','blueTab4');
  return true;
}


function drawFrunzeHouse(B,F,i,L,H,bottom,q,m,peak){
  const {p,box,plane}=F,R=L/2,shack=m.frEast==='shed',low=m.frEast==='painted';
  const blue=m.frEast==='azure',c=blue?'#2d5798':'#41685c',roof=blue?'#365d98':'#706962';
  const count=Math.ceil(L/4.55);
  for(let k=0;k<count;k++)plane((k+.5)*L/count-R,.418,.067,L/count,H-.418,m.color,'brick');
  plane(0,bottom,.063,L,.433-bottom,low?'#995d42':'#594b43');
  box(0,H-.181,.092,L+.154,.193,.288,low?'#964532':roof);
  if(low){
    if(i===1||i===2)box(0,.29,.097,1.256,1.954,.199,'#65544b');
    if(i===0&&q){
      plane(-R+.96,1.532,.136,1.298,.435,'#cac3ae','frVent');
      plane(R-1.159,.253,.137,1.39,.429,'#aa634f','brick');
    }
    return true;
  }
  if(shack){
    if(!i){
      box(0,.074,.137,3.951,2.185,.146,'#413a36');
      for(const d of [-1,1]){
        box(d*.946,.112,.22,1.854,2.043,.108,'#766858','balcony');
        if(q){
          box(d*.171,1.051,.287,.099,.272,.072,'#2f3736');
          for(const y of [.24,1.934])box(d*1.738,y,.283,.271,.075,.05,'#52483f');
        }
      }
    }
    return true;
  }
  if(i===0||i===2){
    const Y=H+m.pitch+.061;
    B.tri(p(-R,H-.063,.151),p(R,H-.063,.151),p(peak,Y,.151),blue?'#c5b097':'#7e5747',F.s);
    for(const d of [-1,1]){
      B.rod(p(d*(R+.205),H-.024,.188),p(peak,Y+.054,.188),.103,roof,5);
      B.rod(p(d*(R+.268),H+.039,.091),p(peak,Y+.115,.091),.086,'#8a847a',5);
    }
    if(q){
      for(let x=-R+.14;x<R-.1;x+=.194){
        const h=m.pitch*(1-Math.abs(x-peak)/(R-peak*Math.sign(x-peak)));
        if(h>.047)plane(x,H,.155,.018,h,blue?'#977d69':'#543d33');
      }
    }
    if(blue){
      plane(peak,H+.511,.167,.838,.924,'#e1dace');
      plane(peak,H+.568,.17,.731,.808,'white','frVent');
    }else{
      box(peak,H+.253,.171,2.372,1.328,.167,'#eee4ca');
      plane(peak,H+.313,.261,2.214,1.203,'white','window5');
      box(peak,H+.287,.295,.088,1.287,.081,'#e9dfc5');
    }
    if(q&&i===0)box(R-1.84,H+.163,-3.325,.617,2.042,.832,'#924b3b','brick');
  }
  if(!i&&!blue){
    box(1.02-R,.443,.095,1.174,2.18,.172,'#cecac0');
    plane(1.02-R,.494,.191,1.048,2.08,'#9b9d96','balcony');
    box(1.353-R,1.413,.234,.058,.191,.056,'#453d35');
    box(1.021-R,2.695,.516,1.625,.121,1.234,'#7c7970');
  }
  if(i!==3){
    const centers=i===0?(blue?[-1.956,1.958]:[-1.112,2.942]):i===2?[-2.116,1.756]:[-2.871,1.083];
    for(const u of centers){
      const w=blue?1.269:1.671;
      box(u,.811,.109,w+.287,1.612,.177,c);
      plane(u,.907,.204,w+.134,1.428,'#faf0df');
      plane(u,.966,.208,w,1.332,'white',blue?'window6':'window4');
      box(u,2.396,.164,w+.384,.122,.256,c);
      box(u,.799,.178,w+.418,.099,.301,'#ecdfcb');
      if(!blue&&q)for(const d of [-1,1]){
        const du=u+d*(w*.5+.304);
        box(du,.879,.092,.331,1.514,.169,'#4e6d5e');
        for(const y of [.993,2.125])box(du,y,.19,.317,.082,.046,c);
      }
    }
  }
  return true;
}

function drawRetailAnnex(B,F,i,L,H,bottom,q){
  const {p,box,plane}=F,R=L/2,c='#d9d4c2',trim='#e7e2d4',red='#923e34';
  plane(0,bottom,.074,L,.758-bottom,'#685f56','ceramic');
  box(0,H-.572,.21,L+.157,.688,.476,trim);
  box(0,H+.101,.241,L+.193,.079,.488,'#908f88');
  if(i===6){
    const x=-.294;
    box(x,.41,.122,2.684,2.723,.221,'#a39482');
    for(const d of [-1,1]){
      box(x+d*1.086,.418,.248,.353,2.575,.076,red);
      box(x+d*.438,.421,.247,.836,2.489,.081,'#9f8569');
    }
    B.quad(p(x-.694,1.609,.32),p(x,.614,.32),p(x+.694,1.609,.32),p(x,2.628,.32),red,'',.838);
    box(x,3.038,.947,3.966,.288,2.105,'#a7a399');
    box(x,3.032,2.042,4.039,.306,.098,trim);
    for(const side of [-1,1]){
      for(let j=0;j<2;j++){
        const u=(3.526+j*3.569)*side;
        box(u,.711,.157,3.017,2.565,.251,'#9a9389');
        plane(u,.779,.307,2.868,2.41,'white','steelFrame',.47);
        box(u,2.749,.324,2.969,.547,.182,trim);
        box(u,.692,.357,3.184,.114,.294,c);
        if(q)for(let k=-2;k<3;k++)box(u+k*.524,.846,.363,.026,1.94,.027,'#5e5853');
      }
      box(side*(R-.218),.624,.165,.282,2.747,.222,red);
    }
  }else if(i===7){
    for(let k=0;k<4;k++){
      const u=-R+2.661+k*3.671;
      box(u,.981,.062,2.633,2.222,.192,'#948c7e');
      plane(u,1.011,.166,2.514,2.093,'white','steelFrame',.592);
      if(q)box(u,.891,.146,2.774,.146,.271,trim);
    }
    plane(R-3.54,.1,.129,1.65,2.431,'white','door');
    if(q)box(R-3.54,2.706,.65,2.569,.145,1.536,'#79766c');
  }else if(i===0||i===5)plane(0,2.27,.188,2.17,.648,'white','frVent');
  return true;
}

function drawIcePizzeria(B,F,i,L,H,bottom,q){
  const {p,box,plane,post}=F,R=L*.5;
  const blue='#284e85',ice='#a5c1ca',trim='#e4e6df',lintel='#688ba2';
  const face=i===3||i===4;
  plane(0,bottom,.031,L,.711-bottom,'#514e4a','ceramic');
  plane(0,.708,.068,L,H-.708,ice,'ceramic');
  box(0,H-.206,.121,L+.152,.238,.362,blue);
  box(0,H-.48,.229,L+.077,.271,.6,'#dcdeda');
  const centers=i===3?[-5.068,-2.465,.446,2.994]:i===4?[-3.404,-1.23,.957,3.126,5.206]:
    i===0?[-7.429,-4.74,-2.07]:i===2?[2.1,4.783,7.452]:[-8.75,-6.27,5.91,8.52];
  for(const u of centers){
    const w=i===4?1.716:2.144;
    box(u,.732,.107,w+.213,2.911,.194,trim);
    plane(u,.849,.213,w,2.714,'white','pvcFrame',.851);
    box(u,2.489,.254,w+.044,1.077,.093,'white','frCurtain');
    if(q){
      box(u,.832,.242,.067,1.786,.058,trim);
      box(u,2.008,.217,w,.056,.067,trim);
      box(u,.731,.28,w+.276,.107,.316,trim);
    }
  }
  if(!face){
    if(i===1){
      plane(0,.239,.181,2.143,2.47,'white','door');
      box(-.03,2.821,.729,2.83,.148,1.689,blue);
      if(q)for(const d of [-1,1])box(d*3.068,2.276,.282,1.017,.687,.579,'white','ac');
    }
    return true;
  }
  if(i===4){
    plane(3.768,3.672,.642,2.42,.746,'white','ТАКСИ');
    plane(3.768,3.498,.646,2.434,.196,blue);
    return true;
  }
  // Draw the inset entrance only once across the bend in the front wall.
  const x=R-.693;
  box(x,.294,.432,4.379,3.872,1.046,lintel);
  box(x,.299,.863,3.789,3.368,.378,blue);
  for(const d of [-1,1]){
    const v=x+d*.564;
    box(v,.308,1.104,1.127,2.54,.122,trim);
    plane(v,.818,1.173,.942,1.911,'white','window1',.46);
    if(q){
      box(v-d*.398,1.103,1.225,.039,.524,.071,trim);
      plane(v,.403,1.176,.947,.321,'#b3babb');
      plane(v,1.92,1.189,.376,.223,'#d7d4be');
    }
    box(x+d*1.429,.349,1.088,.489,2.477,.178,'#d7dedb');
    plane(x+d*1.429,.674,1.193,.388,2.054,'white','steelFrame',.6);
  }
  box(x,2.879,1.141,4.779,.204,2.317,blue);
  box(x,3.073,1.214,4.754,.468,2.073,'#446995');
  plane(x,3.08,2.267,1.691,.457,'white','КАФЕ');
  box(x,3.531,1.089,5.819,1.042,1.476,'#7c909c');
  plane(x,3.594,1.834,5.669,.906,'white','АЙСБЕРГ');
  box(-1.419,H-.548,.519,8.019,.827,.343,'#d1d1cb');
  plane(-1.553,H-.487,.705,6.17,.684,'white','ПИЦЦЕРИЯ');
  for(const d of [-1,1]){
    const colors=d===1?['#eaebe4','#2e5696','#a44141']:['#41825c','#ecebe6','#b64443'];
    for(let k=0;k<3;k++){
      const u=-1.42+3.455*d;
      plane(u+(d===-1?(k-1)*.243:0),H-.346+(d===1?(2-k)*.15:0),.706,
        d===-1?.246:.729,d===1?.153:.45,colors[k]);
    }
  }
  if(q)for(const [u,z] of [[-2.263,-4.78],[1.197,-9.065],[4.612,-9.323],[8.576,-9.07],[13.463,-6.018]]){
    post(u,H+.178,z,.165,2.259,blue,.176,7);
    post(u,H+2.364,z,.264,.141,'#5279ab',.246,7);
  }
  return true;
}

function drawTownBaths(B,F,i,L,H,bottom,q){
  const {p,box,plane,post}=F,R=L*.5;
  const chalk='#ddd6c2',lime='#cec1aa',rock='#9a8b7b',metal='#5d5c58';
  plane(0,bottom,.065,L,1.52-bottom,'#8e7962','ceramic');
  const panels=Math.round(L/3.91);
  for(let k=0;k<panels;k++){
    const u=(k+.5)*L/panels-R;
    plane(u,1.51,.086,L/panels-.014,H-1.51,k%5===3?'#d4c7b1':'#d7cbb4','ceramic');
  }
  box(0,H-.344,.213,L+.335,.37,.571,chalk);
  box(0,H-.022,.179,L+.39,.125,.675,'#6c6862');
  box(0,1.421,.083,L,.09,.235,'#b3a68e');
  for(let j=0;j<Math.round(L/2.146);j++){
    const d=L/Math.round(L/2.146),x=-R+(j+.5)*d;
    plane(x,H-.993,.126,.583,.278,'white','frVent',.979);
  }
  const lattice=(x,y,w,h,panes=2,rows=3)=>{
    box(x,y,.115,w+.266,h+.285,.17,'#b2a288');
    plane(x,y+.135,.217,w,h,'#404a4a');
    for(let k=0;k<rows;k++)plane(x,y+.17+(h-.066)*k/rows,.228,w-.052,(h-.079)/rows,
      'white',k%2?'steelFrame':'pvcFrame',.693);
    if(q){
      for(let j=1;j<panes;j++)box(x+(j/panes-.5)*w,y+.05,.241,.077,h+.115,.062,chalk);
      for(let k=0;k<=rows;k++)box(x,y+.077+k*h/rows,.242,w+.135,.079,.094,chalk);
      box(x,y,.245,w+.361,.108,.299,rock);
    }
  };
  if(i===1||i===3){
    for(let k=0;k<8;k++){
      const u=(k+.5)*L/8-R;
      box(u-L/16,1.512,.148,.36,H-1.865,.285,lime);
      if(i===1&&k!==0&&k!==7)continue;
      lattice(u,5.534,1.469,2.857,2,2);
      if(k!==2&&k!==5)lattice(u,2.012,1.415,2.284,2,2);
    }
    if(i===3){
      box(-5.11,1.53,.223,5.457,3.456,.559,lime);
      box(-5.11,4.847,.61,6.072,.2,1.366,metal);
      plane(-5.11,1.513,.516,3.606,2.391,'white','steelFrame');
    }
    return true;
  }
  if(i===2){
    for(let j=0;j<6;j++){
      const u=(j+.5)*L/6-R;
      lattice(u,5.726,2.14,2.644,2,2);
      if(j%3!==0)lattice(u,2.012,1.89,2.341,2,2);
    }
    return true;
  }
  for(const d of [-1,1]){
    for(const t of [4.249,8.083,12.663,17.963]){
      box(t*d,1.42,.235,.519,H-1.731,.386,chalk);
      if(q)box(t*d,1.532,.409,.254,H-1.949,.12,'#e1d8c8');
    }
    for(const u of [10.31,15.28]){
      lattice(d*u,5.524,1.612,2.959,2,2);
      lattice(d*u,2.139,1.578,2.329,2,2);
    }
    lattice(6.068*d,1.765,2.238,6.949,3,4);
    for(let k=0;k<3;k++)lattice(d*(.689+1.219*k),5.213,.886,3.158,1,2);
    const u=d*.846;
    box(u,1.565,.208,1.528,2.866,.269,'#4d423a');
    if(q)for(let k=0;k<2;k++){
      box(u-.378+.756*k,1.626,.359,.709,2.727,.05,'#403731');
      box(u-.068+.136*k,2.421,.427,.03,.441,.093,'#92836d');
    }
    lattice(d*2.821,1.694,1.403,2.417,2,2);
    if(q){
      for(let j=0;j<10;j++){
        const point=k=>p(d*2.821+.587*Math.cos(k),3.132+.767*Math.sin(k),.337);
        B.rod(point(j*Math.PI/10),point((j+1)*Math.PI/10),.026,chalk);
      }
    }
  }
  box(0,4.555,1.341,9.087,.312,2.975,'#a59880');
  box(0,4.783,1.421,9.161,.118,3.077,'#d7c7ae');
  box(0,4.947,.434,3.311,2.395,.217,'#beaf95','ceramic');
  box(0,4.503,2.892,3.515,.297,.153,'#876443');
  for(const d of [-1,1]){
    box(d*2.734,5.041,2.503,3.897,.039,.049,metal);
    plane(d*2.762,5.03,2.555,3.802,.605,'white',d<0?'БАННО-ОЗД':'КОМПЛЕКС',1.08);
    if(q)for(let k=0;k<4;k++)post(d*(1.111+k*1.104),4.837,2.49,.018,.712,metal,.018,4);
  }
  return true;
}

function drawFrunzeEastProp(B,F,o,q){
  const {p,box,plane,post}=F;
  switch(o.kind){
    case 'frPalisade':
      box(0,.053,0,o.step,1.119,.067,'white','frDiamond');
      box(o.step/2,-.144,0,.074,1.416,.079,'#2a3c48');
      return true;
    case 'frBlock':
      box(0,-.089,0,.988,.664,.667,'#8e897b');
      box(0,.57,0,1.019,.063,.719,'#aca799');
      return true;
    case 'frTyre':
      post(0,-.032,0,.388,.251,'#e2d197',.411,13);
      post(0,.203,0,.41,.057,'#dedace',.238,13);
      post(0,.263,0,.248,.057,'#6e692a',0,13);
      for(let j=0;j<5;j++)post(.124*Math.cos(1.256*j),.293,.124*Math.sin(1.256*j),.138,.19,'#9b453f',.03,5);
      return true;
    case 'frStay':
      B.rod(p(1.908,-.057,0),p(.03,5.512,0),.137,'#84827d',7,.09);
      B.rod(p(1.91,-.058,0),p(1.61,.835,0),.16,'#e2dccb',7,.149);
      return true;
    case 'frSpaWalls':{
      const {half,profile}=o;
      for(const d of [-1,1]){
        const x=d*(half+.21);
        for(let k=1;k<profile.length;k++){
          const [v,h]=profile[k-1],[V,H]=profile[k];
          for(const j of [x-.225,x+.225])
            B.quad(p(j,-.087,v),p(j,-.087,V),p(j,H+.951,V),p(j,h+.951,v),'#c4b397','ceramic',j>x?.83:.79);
          B.quad(p(x-.267,h+.959,v),p(x+.267,h+.959,v),p(x+.267,H+.959,V),p(x-.267,H+.959,V),'#e1d5bc');
          B.quad(p(x-.264,h+.883,v),p(x+.264,h+.883,v),p(x+.264,h+.958,v),p(x-.264,h+.958,v),'#99866c');
        }
        box(x,-.139,0,.456,1.076,.125,'#d4c7ad','ceramic');
        if(d>0){
          box(x,.765,1.996,.164,2.194,.164,'#75675c');
          box(x,2.49,1.956,2.376,.706,.144,'#beb5a4');
          const sign=B.frame(...p(x,2.49,1.876),F.a+Math.PI);
          sign.plane(0,.036,.019,2.331,.62,'white','ПАРИКМАХЕРСКАЯ');
        }
      }
      return true;
    }
  }
  return false;
}
