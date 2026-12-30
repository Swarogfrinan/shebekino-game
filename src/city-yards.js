'use strict';

// From the last turn off Zheleznodorozhnaya to the bit of pine wood by
// Parkovaya. The detached trailer and its yard lie on the workshop side.
// Nothing here is aligned to the axes of the world map.
function detailParkYards({site,grades,stairs,model}){
  const A=Math.PI/2,street=site(-122.29,1419.30,1.005+A);
  const {point,car,put,fence,rect,poly,row,poles,zone}=street;
  const curb=(...args)=>fence('yardStone',...args);
  model(-263,{parkYard:'doors',front:3,color:'#a39c8b',floors:1,floorHeight:2.86,flatRoof:true});
  model(-264,{parkYard:'doors',front:0,color:'#978b7a',floors:1,floorHeight:2.42,flatRoof:true});
  model(-265,{parkYard:'lodge',color:'#6298bd',floors:1,floorHeight:2.14,flatRoof:true,
    sill:levelFront(streetFront(site,-265,3),grades,2.4,-3.3,1.15)});
  model(316782973,{parkYard:'mill',flatRoof:true,color:'#b9b5a9',floors:1,
    floorHeight:7.38,sill:point(85.1,8.0)});
  model(316783228,{parkYard:'blank',front:1,color:'#cebda8',floors:1,floorHeight:2.7,
    sill:point(203.25,17.15),flatRoof:true});
  for(const id of [316783227,316783229,1549283407])model(id,
    {parkYard:'stores',color:'#ae9b83',floors:1,floorHeight:2.21,flatRoof:true});

  // The gates and garage apron are left open. The wall on the other side
  // has its own worn footpath, which follows the slight bend in the road.
  rect('parking',28.82,-30.68,65.96,-13.7);
  car(37.32,-22.65,.083,'#ede6d7','van');
  car(44.14,-23.49,-.125,'#90968f','spare');
  curb(9.14,2.04,119.54,-2.645);
  curb(9.46,-2.78,61.78,-4.99);
  curb(61.78,-4.99,65.28,-7.03);
  curb(65.28,-7.03,65.37,-12.63);
  poly('parking',[61.78,-4.69],[65.32,-7.03],[65.42,-12.86],[122.72,-12.86],
    [123.61,-10.51],[126.67,-9.6],[130.4,-7.43],[124.64,-5.58]);
  for(let j=0;j<20;j++){
    const u=66.9+j*2.52;
    rect('paint',u,-7.96,u+2.18-(j%5)*.24,-7.86);
  }
  rect('parking',73.47,-46.52,121.37,-19.09);
  for(const x of [83.73,101.26])put('yardAwning',x,-34.53,0,{step:17.44});
  put('yardBar',123.07,-12.79,0,{step:.292,fenceWidth:.34});
  put('bench',125.36,-9.81,Math.PI);
  poly('gravel',[127.67,-18.96],[134.45,-17.07],[137.47,-8.07],[127.5,-8.91]);
  put('rubblePile',128.63,-12.4,.15,{step:2.68});
  put('rubblePile',132.35,-12.93,.44,{step:3.34});
  put('pavingStack',130.56,-10.06);
  for(const [u,v,h] of [[16.29,-6.32,10.22],[25.82,-10.97,6.53],[49,-8.19,8.93],
    [152.67,13.18,13.14],[217.97,18.43,10.31],[221.39,29.03,12.88]])
    put('tree',u,v,u*.1,{height:h,willow:true});
  for(const [u,v,w] of [[20.18,-10,2.2],[32.11,-9.91,2.23],[50.67,-10.56,2.35],[55.49,-10.11,1.64],
    [148.61,12.64,1.72],[152.11,11.21,2.79],[228.78,23.21,2.63]])put('tree',u,v,u*.8,{height:w});
  poles([[26.28,-5.75,.8],[59.34,-6.33,.68],[94.69,.75,-2.79],[133.81,-9.21,.17],
    [161.44,-5.89,.23],[192.34,.53,.27],[219.25,5.08,.31]]);
  // The marked dirt path runs between the workshop and the parked truck.
  // Leave its full width available on foot, including the end by the trees.
  poly('gravel',[135.8,-4.21],[152.28,-1.7],[158.01,12.67],[144.22,10.38],[139.25,14.01]);
  car(141.39,1.08,A-.192,'#5887aa','yardTruck');
  car(147.82,7.36,-A-.194,'#344e3b','trailer');
  rect('puddle',135.81,-6.36,139.26,-5.36);

  const bay=streetFront(site,201776759,3);
  model(201776759,{parkYard:'ochre',color:'#ebcf91',floorHeight:3.13,roof:'#867c70',
    floors:5,sill:levelFront(bay,grades,33.42,-2.09,2.56,7.66)});
  const wing=streetFront(site,201776758,2),rear=streetFront(site,201776758,1);
  const sill12=point(251.1,63.62);
  for(const f of [wing,rear]){
    const [x,z]=f.point(f.length*.5,0);
    grades.push({x,z,anchor:sill12,a:f.a,half:f.length*.5+.2,fade:12.51,profile:[[-1.2,0],[3.1,0]]});
  }
  model(201776758,{parkYard:'corner',color:'#e4d9c1',floorHeight:3.19,roof:'#85807a',
    floors:5,flatRoof:true,sill:sill12});
  const eight=streetFront(site,201776790,0),nine=streetFront(site,201776794,2);
  for(const [id,front,stoops] of [[201776790,eight,0],[201776794,nine,2]]){
    const sill=levelFront(front,grades,front.length*.51,-2.12,2.37,5.64);
    model(id,{parkYard:'brick',color:id===201776790?'#cec7b6':'#cabeaa',floorHeight:3.04,sideLoggia:id===201776794,
      floors:5,flatRoof:true,sill,stoops});
  }
  const ten=streetFront(site,201776754,3);
  model(201776754,{parkYard:'blue',color:'#acc4c8',floorHeight:3.11,floors:5,
    sill:levelFront(ten,grades,46.84,-1.37,3.8,7.21),flatRoof:true,stoops:3});
  for(const [front,doors] of [[eight,3],[nine,3],[ten,4],[wing,2],[rear,3]]){
    for(let i=0;i<doors;i++){
      const u=(i+.5)*front.length/doors;
      raisedShop(front,stairs,u,.45,3,.99,1.11,{rails:[-.933,.933]});
      front.rect('pavers',u-1.11,1.88,u+1.11,4.76);
    }
    front.rect('pavers',0,3.12,front.length,4.84);
  }
  // Nos. 12 and 13 are separated by a side lane, not a row of bushes.
  // The access turns to the end of No.9. Its return leg ends at No.13.
  bay.rect('flowers',1.31,1.89,bay.length-.69,2.64);
  for(let u=3.47;u<bay.length;u+=6.8)bay.put('tree',u,3.27,u,{height:1.55+.47*Math.sin(u)});
  for(const u of [7,24,44.29,53.35])bay.put('tree',u,4.04,u,{height:3.17+.59*Math.sin(u)});
  curb(143.48,-7.17,217.91,7.17);
  curb(145.87,-1.87,217.56,11.97);
  const gar=streetFront(site,316783228,1);
  gar.rect('flowers',.41,.63,gar.length-.23,1.12);
  for(let j=0;j<9;j++)gar.put('tree',2.52+j*5.77,1.59,j,{height:1.98+.73*Math.sin(j+1)});
  for(const [u,v,du,dv] of [[157.14,-2.81,3.91,.73],[169.59,1.01,4.31,1.26],
    [184.68,2.78,2.97,2.11],[199.54,5.51,7.31,1.58],[213.64,7.24,2.31,.86],
    [218.69,9.12,4.38,1.84],[230.53,9.99,4.02,1.13],[246.38,15.2,3.36,.71]])
    rect('puddle',u,v,u+du,v+dv);
  poly('parking',[223.11,8.76],[230.85,-31.51],[236.94,-29.47],[229.35,7.42]);
  for(const [v,c,shape] of [[1.82,'#e1e3de','boxVan'],[-5.7,'#6e9aaf','van'],
    [-11.89,'#a8b1b8','saloon'],[-17.42,'#e4e6d9','hatch'],[-23.4,'#848284','van']])
    car(228.52-.211*v,v,Math.PI-.209,c,shape);
  for(const [u,v,h] of [[221.46,-15.99,6.67],[228.76,-40.87,8.13],[222.18,-35.13,11.54],
    [210.35,-33.16,7.13],[222.18,1.23,9.17],[222.8,35.18,9.14],[216.12,62.76,8.77]])
    put('tree',u,v,u*.5,{height:h});

  // End of the asphalt. Four cars across the apron, facing the sign.
  poly('parking',[254.71,17.33],[257.11,5.14],[266.3,4.64],[267.24,16.57],[259.63,18.02]);
  for(const [j,color,shape] of [[0,'#2b405b','saloon'],[1,'#a6abaf','hatch'],
    [2,'#464346','classic'],[3,'#c1c4c0','saloon']])car(263.43-.063*j,6.31+j*2.577,A-.094,color,shape);
  put('yardArt',267.43,10.18,-A-.031,{step:9.78,fenceWidth:.16});
  poles([[265.74,16.91,1.75],[267.55,-6.89,1.68],[271.93,-30.51,1.8]]);
  curb(259.27,19.84,260.08,17.96);
  curb(260.08,17.96,267.89,17.11);
  const wood=site(...point(277.43,28.46),1.005+A-.191);
  wood.rect('sand',-11.69,-1.69,6.15,15.29);
  wood.put('yardGym',-4.58,2.42,.27,{step:3.51});
  wood.put('yardGym',-5.73,9.61,-.84,{step:3.92,arch:true});
  wood.put('bench',2.04,13.26,.19);
  wood.put('bench',1.66,11.93,Math.PI+.19);
  wood.put('seat',-9.78,3.06,A);
  for(const [u,v,h] of [[272.56,3.87,14.54],[277.76,9.38,15.07],[282.05,13.53,13.38],
    [281.41,4.81,11.84],[292.39,19.15,17.53],[300.49,7.61,13.06],[310.17,11.94,15.91],
    [293.07,29.35,16.82],[300.22,35.25,14.28],[307.63,32.15,17.44],[297.53,43.32,16.97],
    [282.24,49.93,14.86],[270.33,46.7,16.68],[267.05,28.39,10.16]])
    put('tree',u,v,u*.46,{height:h,pine:true});
  zone('Во дворе на Парковой',[250,5],[297,12],[297,53],[254,46]);
  // Bays sit on the inside of the L. Keep the two garage approaches open.
  poly('parking',[250.29,54.44],[256.57,22.53],[263.97,24.13],[258.17,55.44]);
  for(const [v,paint,shape] of [[26.71,'#a3aba9','wagon'],[29.49,'#777c83','saloon'],
    [40.82,'#435577','saloon'],[43.53,'#bcc3c3','jeep']])car(264.97-.172*v,v,-A-.18,paint,shape);
  poly('parking',[267.36,52.23],[291.16,57.56],[290.14,64.82],[266.03,60.24]);
  car(269.14,55.32,Math.PI-.204,'#75797f');
  car(282.84,58.56,Math.PI-.162,'#818987','wagon');

  // This is a through lane between Nos.8 and 9. The secondary car park
  // alongside it must not block either exit to the school playing field.
  poly('parking',[261.09,-10.51],[264.12,-26.44],[272.26,-24.99],[269.33,-8.85]);
  for(const [v,c,shape] of [[-11.84,'#737372','saloon'],[-15.04,'#445672','hatch'],
    [-18.38,'#555552','classic'],[-21.74,'#e1e1dc','van']])
    car(267.87-.193*(v+11.84),v,-A-.148,c,shape);
  for(const [u,v,h] of [[265.16,-3.72,12.29],[268.47,1.14,11.38],[274.63,-12.62,13.02],
    [275.54,-24.22,13.28],[284.8,-11.51,14.87],[272.33,-44.47,5.42],[272.87,-48.24,8.14],
    [295.65,-22.36,7.46],[300.23,-15.76,8.35],[317.86,-7.07,10.93],[261.62,-27.42,7.72]])
    put('tree',u,v,Math.sin(v)*2,{height:h});
  put('yardSwing',274.41,-5.76,.81,{step:3.36});
  put('yardDrying',280.82,-6.73,-.148,{step:6.42});
  put('yardDrying',280.18,-3.72,-.148,{step:6.42});
  put('bench',272.21,-.85,.591);
  put('bench',274.53,-16.31,-A);
  for(const f of [nine,eight]){
    for(let j=0;j<3;j++){
      const c=(j+.5)*f.length/3;
      const rail=f===eight?2.54:[4.97,4.52,3.37][j];
      f.fence('yardRail',c-8.51,rail,c-1.41,rail);
      f.fence('yardRail',c+1.41,rail,c+8.51,rail);
      f.rect('flowers',c+2.38,1.08,c+6.97,rail-.22);
      f.put('bench',c-3.45,rail-.61,Math.PI);
    }
  }
  for(const [u,v,w,l] of [[256.81,8.94,1.36,5.12],[257.98,.61,1.12,6.96],
    [259.06,-6.91,2.15,7.32],[261.26,-15.64,1.84,2.64],[264.05,-33.79,2.67,4.38],
    [266.44,-42.21,1.73,6.19],[266.3,-50.82,3.11,6.03],[269.75,-66.95,2.4,5.72]])
    rect('puddle',u,v,u+w,v+l);
  poly('parking',[234.37,-75.84],[250.03,-75.64],[254.21,-78.09],[267.14,-79.92],[269.1,-74.18],
    [267.26,-70.19],[241.31,-69.43]);
  car(238.29,-74.26,-A+.01,'#848889');
  car(247.45,-74.28,-A+.11,'#aa463b','hatch');
  car(254.35,-75.55,Math.PI-.41,'#8a9495');
  car(258.36,-75.13,-A-.87,'#a83f37','classic');
  car(263.31,-75.38,-A-.518,'#e6e3d9','classic');
  poly('parking',[278.89,-75.64],[295.93,-72.11],[295.13,-66.79],[278.51,-69.43]);
  car(282.51,-72.94,A-.241,'#a4a8ae');
  car(288.78,-71.78,-A-.215,'#adb5b4','hatch');
  ten.rect('pavers',-1.18,3.84,ten.length,5.39);
  for(let i=0;i<3;i++)ten.fence('yardRail',i*22.87+2.1,5.46,i*22.87+9.56,5.46);
  ten.fence('yardRail',70.71,5.46,73.43,5.46);
  curb(151.46,-76.55,159.13,-76.48);
  for(const [u,v,h] of [[82.87,-77.61,9.37],[118.65,-77.69,11.25],[155.48,-76.13,9.43],
    [200.38,-74.92,10.12],[231.15,-74.56,3.92],[192.16,-65.91,4.18]])
    put('tree',u,v,.82,{height:h});
}


function drawParkYardFace(B,F,i,L,H,bottom,q,m){
  const k=m.parkYard,{box,plane,p}=F,R=L*.5;
  if(k==='mill'){
    const n=Math.max(2,Math.round(L/5.91)),span=L/n;
    plane(0,bottom,.065,L,H-bottom,'#656059');
    for(let j=0;j<n;j++){
      const u=(j+.5)*span-R;
      for(let a=0;a<3;a++){
        const color=['#b9b4a8','#b1ada1','#bdb8ae','#b4b1a6'][(a+j*j)%4];
        plane(u,.16+a*1.632,.092,span-.083,1.591,color);
      }
      if(q){
        box(u,.01,.144,span-.026,.456,.15,'#878072');
        box(u+span/2,.27,.12,.166,H-.35,.136,'#a09b91');
        if(i===1){
          if(j===2||j===7||j===9)plane(u,.59,.131,3.54,1.181,'#ede7e0','spray');
          if(j===3||j===8)plane(u+1.16,.52,.112,2.77,.887,'#aa7e68','brick');
          for(let a=0;a<6;a++){
            const t=(a*7+j*j)%11;
            plane(u+Math.cos(a+j)*2.1,4.52-t*.132,.129,.054+t*.034,.434+t*.131,
              t%2?'#a29f95':'#aaa79d');
          }
        }
      }
      if(L>20)for(let a=-1;a<=1;a++)
        plane(u+a*span/3,5.08,.157,span/3,2.113,'white','millGrid');
    }
    if(L>20){
      box(0,4.93,.115,L,.149,.276,'#6d4232');
      box(0,7.23,.116,L,.2,.173,'#61453a');
    }
    box(0,H-.38,.271,L+.39,.34,.69,'#514f45');
    box(0,H-.16,.328,L+.52,.124,.74,'#a2a094');
    return true;
  }
  if(k==='doors'||k==='blank'||k==='stores'){
    const garage=k==='doors',blind=i===m.front&&k==='blank';
    plane(0,bottom,.065,L,H-bottom,m.color,q&&k!=='doors'?'brick':'');
    plane(0,bottom,.083,L,.47-bottom,blind?'#823932':'#5f554c');
    if(garage?i===m.front:!blind&&L>8.5){
      const n=Math.round(L/3.061),step=L/n;
      for(let j=0;j<n;j++){
        const u=(j+.5)*step-R;
        const color=garage?['#487ca8','#426b90','#45759e','#5783a9'][j%4]:
          ['#797369','#556262','#916b58'][j%3];
        plane(u,.008,.113,step-.041,H-.165,color,'foldedDoors');
        if(q&&garage){
          box(u-step*.5,0,.151,.078,H,.125,'#3b5971');
          box(u,H-.16,.191,step,.091,.215,'#374d63');
          box(u+.24,1.11,.142,.036,.16,.087,'#313b49');
        }
      }
    }else if(L>8.5&&q){
      const n=Math.round(L/5.87);
      for(let j=1;j<n;j++)box(j*L/n-R,.42,.13,.14,H-.55,.101,'#bbad9e');
    }
    box(0,H-.084,.133,L+.45,.156,.536,garage?'#dcdad2':'#675e54');
    if(garage&&i===m.front){
      B.quad(p(-R-.19,H+.03,.42),p(R+.19,H+.03,.42),
        p(R+.19,H+.324,-3.11),p(-R-.19,H+.324,-3.11),'#d0cdc1','',1.125);
      if(q)for(let j=-R;j<R;j+=.245)
        B.rod(p(j,H+.069,.46),p(j,H+.34,-3.11),.027,'#e1e3df',4);
    }
    return true;
  }
  if(k==='lodge'){
    plane(0,bottom,.08,L,H-bottom,m.color,'foldedDoors');
    box(0,.01,.15,L+.23,.311,.183,'#988d7b');
    box(0,H-.16,.15,L+.236,.158,.361,'#e0e1da');
    for(const d of [-1,1])box(d*(R-.05),.27,.14,.133,H-.39,.121,'#e1e4e6');
    if(i===0||i===3){
      const x=i===0?0:-.73;
      box(x,.87,.17,1.54,1.136,.139,'#e8e4da');
      plane(x,.91,.247,1.46,1.056,'white','window0');
    }
    if(i===3){
      box(.915,.046,.138,1.028,2.19,.137,'#e4ded2');
      box(.915,.08,.23,.953,2.09,.088,'#3870a4');
      box(1.206,1.04,.29,.109,.04,.075,'#ccc6bb');
      box(.915,-.047,.494,1.29,.204,.922,'#8e7961');
      for(let j=0;j<12;j++){
        const edge=n=>[Math.cos(n*Math.PI/12)*1.84,H+.091+Math.sin(n*Math.PI/12)*.491];
        const [u,h]=edge(j),[v,y]=edge(j+1);
        B.quad(p(-2.51,h,u-1.6),p(2.51,h,u-1.6),p(2.51,y,v-1.6),p(-2.51,y,v-1.6),'#ebece8','',.97);
        for(const x of [-2.51,2.51])
          B.tri(p(x,h,u-1.6),p(x,y,v-1.6),p(x,H,-1.6),'#3976ab',.82);
      }
    }
    return true;
  }
  drawYardBlock(B,F,i,L,H,bottom,q,m);
  return true;
}


// In No.13 two pairs of three-sided bays flank recessed strips of white
// glazing. Their cheeks are real angled faces: they remain visible when
// the player is moving along the wall or looking out from the side yard.
function drawYardBlock(B,F,i,L,H,bottom,q,m){
  const {p,box,plane}=F,R=L*.5,D=m.floorHeight,k=m.parkYard;
  const ochre=k==='ochre',brick=k==='brick',blue=k==='blue',corner=k==='corner';
  const face=i===m.stoops||corner&&(i===1||i===2);
  const plinth=ochre?'#b27668':blue?'#5d999a':corner?'#988572':'#8c7770';
  plane(0,bottom,.061,L,H-bottom,m.color);
  if(brick)for(let y=.64;y<H-.32;y+=6.33){
    const count=Math.floor(L/6.4)+1;
    for(let j=0;j<count;j++)plane((j+.5)*L/count-R,y,.074,L/count+.004,Math.min(6.34,H-.13-y),m.color,'brick');
  }
  const span=ochre?3.13:blue?3.21:3.34;
  const n=ochre&&L>58?20:Math.max(2,Math.round(L/span)),w=L/n;
  const glass=(u,b,d,a,t,seed,c='white')=>{
    plane(u,b,d,a,t,c,'window'+(Math.abs(seed)%8));
    if(q>1)box(u,b-.045,d+.057,a+.154,.091,.203,'#dfdfd5');
  };
  if(ochre||blue){
    plane(0,.61,.079,L,H-.72,ochre?'#957f64':'#89999c');
    for(let j=0;j<n;j++){
      const u=(j+.5)*w-R;
      for(let f=0;f<5;f++){
        const color=blue?(j%5===1?'#96b6c4':m.color):
          j%5===0?'#ead9b2':j%5===3?'#dca852':'#e3bc69';
        plane(u,.64+f*D,.097,w-.064,D-.046,color,ochre?'scrollPanel':'');
      }
    }
  }
  plane(0,bottom,.112,L,.978-bottom,plinth);
  box(0,.887,.152,L,.121,.19,'#d7cdb1');
  box(0,H-.274,.204,L+.351,.193,.426,'#dfddd5');
  box(0,H-.074,.151,L+.476,.086,.541,'#686664');
  if(q&&L>16)for(let u=-R+1.79;u<R;u+=6.04){
    box(u,.26,.154,.789,.29,.097,'#a39682');
    plane(u,.284,.215,.726,.214,'#48423d');
    for(let j=-1;j<2;j++)box(u+j*.14,.29,.23,.023,.228,.018,'#87796f');
  }
  const balcony=(x,b,wid,deep,seed,white=false)=>{
    const closed=white||seed%5!==2;
    const c=white?'#f0eee3':blue?['#336e9c','#6899bd','#5185ac'][seed%3]:
      ['#b5b7ad','#888d85','#f2efe9','#6e8498','#969086','#b6c5cd'][seed%6];
    box(x,b,deep/2,wid+.105,.149,deep+.08,'#aaa79e');
    box(x,b+.144,deep/2,wid,1.022,deep,c,'balcony');
    if(closed){
      box(x,b+1.15,.499*deep,wid-.07,D-1.189,deep-.035,'#5a6668');
      const s=Math.max(2,Math.round(wid/1.82));
      for(let j=0;j<s;j++)plane(x+((j+.5)/s-.5)*wid,b+1.156,deep+.004,wid/s-.021,D-1.227,
        white?'#fffffa':seed%3?'#ddded8':'#bad2d9',seed%4===0?'window1':'window3');
      if(q>1)for(const d of [-1,1]){
        const wall=B.frame(...p(x+d*wid*.5,b,deep*.5),F.a+d*Math.PI/2);
        wall.plane(0,1.148,.008,deep-.06,D-1.239,'#cbcfc9','window0');
      }
    }else{
      glass(x,b+.35,.155,1.79,1.996,seed);
      if(q)for(const d of [-1,1])box(x+d*(wid*.5-.02),b+1.151,deep/2,.046,D-1.21,.06,'#88877c');
    }
    box(x,b+D-.092,deep*.5,wid+.079,.106,deep+.118,'#e1e2de');
  };
  if(ochre&&i===3){
    for(const mid of [-L*.251,L*.251]){
      for(let f=0;f<5;f++){
        const b=.629+D*f;
        balcony(mid,b,7.44,.925,83+f,true);
        for(const sign of [-1,1]){
          const x=mid+sign*5.82;
          box(x,b,.564,2.52,D,1.436,'#e7bb67');
          plane(x,b+1.049,1.302,2.349,1.74,'#e5e9e9',f%2?'window3':'window5');
          for(const d of [-1,1]){
            const u=x+d*1.251,U=x+d*1.968,h=1.293,t=.133;
            B.quad(p(u,b,h),p(U,b,t),p(U,b+D,t),p(u,b+D,h),'#e7be68','',d<0?.88:.76);
            B.quad(p(u,b+1.048,h+.015),p(U,b+1.048,t+.013),
              p(U,b+2.812,t+.013),p(u,b+2.812,h+.015),'#eee6d4','window0',.86);
            B.tri(p(u,b,t),p(U,b,t),p(u,b,h),'#b6a48c',.76);
            B.tri(p(u,b+D,t),p(U,b+D,t),p(u,b+D,h),'#a99580',1);
          }
          box(x,b+.044,1.296,2.554,.144,.125,'#decb99');
          glass(mid+sign*3*w,b+1.046,.139,1.59,1.64,4+sign+f);
          glass(mid+sign*4*w,b+1.046,.139,1.84,1.64,8+sign+f);
        }
      }
    }
    if(q){
      B.rod(p(-R,3.8,.349),p(R,3.8,.349),.047,'#b99548');
      for(const d of [-1,1])B.rod(p(d*(R-.57),.22,.345),p(d*(R-.57),3.84,.345),.062,'#bea65b');
    }
  }else if(L>18){
    const sets=face?(blue?4:corner&&i===2?2:3):Math.max(1,Math.round(L/21));
    const pitch=L/sets;
    for(let j=0;j<sets;j++){
      const at=(j+.5)*pitch-R;
      const frame=corner?'#715f51':blue?'#31577a':'#566360';
      for(let f=0;f<5;f++){
        const b=.62+f*D;
        for(const d of [-1,1]){
          const w=pitch*.155,pos=at+d*pitch*.256;
          const seed=8*i+7*j+5*f+d+1;
          if(f>0)balcony(pos,b,w,corner?1.18:.959,seed,corner);
          else glass(pos,b+1.06,.146,1.744,1.597,seed);
          for(const scale of [.128,.41])
            glass(at+d*pitch*scale,b+1.056,.138,scale<.15?1.379:1.739,1.59,seed+(scale>.17?3:1),
              brick&&seed%5===1?'#bad0de':'white');
        }
        if(!face)glass(at,b+1.083,.137,1.422,1.622,f+j);
        else if(f>0)glass(at,b-.38,.144,1.376,1.44,f+j+2,blue?'#a1cbec':'white');
      }
      if(!face)continue;
      box(at,.398,.14,1.499,2.389,.168,'#e0e0d4');
      box(at,.45,.258,1.295,2.226,.095,frame);
      box(at,2.696,.873,3.414,.196,2.111,blue?'#315e89':'#888580');
      box(at,2.881,.922,3.579,.052,2.24,blue?'#487fa3':'#565852');
      if(q){
        for(const d of [-1,1]){
          box(at+d*1.166,.013,1.85,.109,2.731,.111,frame);
          B.rod(p(at+d*1.166,2.04,1.866),p(at+d*1.166,2.74,.884),.058,frame);
        }
        box(at+.28,1.411,.35,.098,.049,.097,'#c7c7bc');
        plane(at-.689,.995,.248,.085,.381,'#1b2022');
        plane(at+1.86,1.158,.156,1.182,.801,'#7b695a');
        for(let a=-1;a<=1;a++)plane(at+1.84+a*.334,1.51-.085*Math.abs(a),.177,.266,.312,'#d7d4be');
        if(blue)for(const d of [-1,1])for(let a=1;a<6;a++)
          box(at+1.169*d,.454,.26+.314*a,.043,2.235,.043,'#62868f');
      }
    }
  }else if(blue&&i===0){
    // Closely spaced windows at the end of No.10, cellar on the left.
    plane(0,.63,.127,L,H-.96,'#b7bdb6','brick');
    plane(0,bottom,.135,L,.681-bottom,plinth);
    for(let f=0;f<5;f++)for(const d of [-1,1])
      glass(d*.973,1.51+f*D,.173,1.432,1.656,3+f+d);
    box(-4.34,-.53,.653,2.38,1.983,1.36,'#918d80');
    box(-4.34,1.42,.703,2.66,.196,1.52,'#d7d0bc');
    plane(-4.39,-.23,1.347,1.46,1.674,'#803e29');
    box(-4.39,-.13,1.384,.041,1.51,.039,'#663528');
    for(const d of [-1,1])box(-4.39+d*.799,-.37,2.14,.16,.71,1.87,'#a6a599');
  }else if(m.sideLoggia&&i===1){
    for(let f=0;f<5;f++){
      if(f)balcony(0,.614+f*D,5.63,1.03,3*f);
      else for(const d of [-1,1])glass(d*1.637,1.678,.14,1.751,1.642,4+d);
      for(const d of [-1,1])glass(d*5.145,1.64+f*D,.14,1.42,1.636,f+d+2);
    }
  }else{
    for(let f=0;f<5;f++)for(const d of [-1,1]){
      const x=d*(L*.266);
      glass(x,1.64+f*D,.146,1.326,1.658,f+i+d+1);
    }
    if(ochre)box(0,.61,.144,L*.226,H-.934,.113,'#e7c787');
  }
  if(corner&&i===1){
    const x=-R+3.611,y=H-.28,z=-3.51;
    box(x,y,z,6.17,2.68,6.29,'#c8af88');
    box(x,y+2.6,z,6.56,.226,6.64,'#ddd7c3');
    const r=3.55,a=p(x,y+5.41,z);
    for(let j=0;j<4;j++){
      const u=j>1?-1:1,v=j===0||j===3?1:-1;
      B.tri(p(x+r*u,y+2.77,z+r*v),p(x+r*v,y+2.77,z-r*u),a,'#78665a',[.7,.52,.86,.92][j]);
      const wall=B.frame(...p(x,y+.22,z),F.a+j*Math.PI/2);
      wall.plane(0,.43,3.165,1.51,1.58,'white','window3');
    }
    box(x,y+5.336,z,.189,.346,.189,'#695344');
  }
}


function drawYardVehicle(B,F,o,q){
  const {p,box,plane}=F,{w,l,color}=o,W=w*.5,L=l*.5;
  const trailer=o.shape==='trailer',frame='#302e2a';
  const base=trailer?1.163:.857,high=trailer?1.79:.56;
  const rear=-L+.041,front=trailer?L-.05:L-2.37,mid=(front+rear)/2,len=front-rear;
  roadTyres(B,F,o,q,trailer?[-3.97,-2.85]:[-1.511,1.727],trailer?.477:.353,trailer?.15:.103);
  box(0,base-.35,0,w*.575,.304,l-.18,frame);
  box(0,base-.142,mid,w-.05,.2,len,'#494741');
  box(0,base+.048,mid,w-.182,.026,len-.099,'#605946');
  for(const z of [rear,front])box(0,base,z,w,high,.092,color);
  for(const d of [-1,1]){
    const x=d*(W-.05),n=trailer?5:3;
    box(x,base,mid,.096,high,len,color);
    if(q){
      for(let j=0;j<=n;j++)box(x+d*.026,base,rear+j*len/n,.122,high,.093,frame);
      for(let j=0;j<(trailer?7:3);j++)box(x+d*.045,base+(j+.53)*high/(trailer?7:3),
        mid,.05,.058,len+.017,trailer?'#49674e':'#647888');
      box(x,base-.313,rear,.229,.168,.104,'#993e33');
      box(x,base-.142,rear,.29,.061,.092,'#9b6828');
    }
    if(trailer){
      box(d*.885,-.019,3.08,.191,1.13,.185,'#474138');
      box(d*.885,-.025,3.08,.387,.081,.341,'#282425');
      box(d*1.04,.71,-4.497,.395,.241,.077,frame);
    }
  }
  box(0,base-.39,rear,w,.136,.109,'#34302e');
  plane(0,base-.244,rear-.101,.458,.106,'#dad8cd');
  if(trailer)return;
  // Short nose, roof brow and side windows of the light drop-side lorry.
  const windshield='#31444b';
  box(0,.35,1.416,w-.14,.8,2.52,color);
  box(0,1.12,1.013,w-.142,.972,1.719,color);
  box(0,2.042,1.096,w-.086,.113,1.915,color);
  B.quad(p(-.89,1.176,2.146),p(.89,1.176,2.146),p(.916,2.042,1.921),p(-.916,2.042,1.921),
    windshield,'',1.22);
  for(const d of [-1,1]){
    const S=B.frame(...p(d*(W-.064),0,1.123),F.a+d*Math.PI/2);
    S.plane(d*.109,1.168,.021,1.304,.782,windshield);
    S.box(d*.406,1.171,.035,.038,.788,.052,'#48606f');
    S.box(d*.682,.986,.037,.196,.05,.039,'#353432');
    S.box(-d*.859,1.3,.106,.236,.34,.11,'#211f1e');
    box(d*.696,.64,L-.098,.358,.226,.103,'#ded4aa');
    box(d*.902,.626,L-.09,.092,.225,.124,'#cb762f');
  }
  box(0,.42,L-.029,w-.061,.167,.122,frame);
  box(0,.629,L-.067,.972,.306,.088,'#363534');
  for(let i=0;i<4;i++)box(0,.66+i*.076,L-.021,.912,.023,.014,'#7b8489');
  plane(0,.44,L+.042,.469,.093,'#e1decb');
}


function drawParkYardProp(B,F,o,q){
  const {kind,step:L}=o,{p,post,box,plane}=F;
  const red='#ad3e33',blue='#387ea6',grey='#b1aba0',jade='#438c78';
  if(kind==='yardStone'){
    for(let i=-1;i<2;i++)box(i*L/3,-.13,0,L/3-.01,.228,.167,i?grey:'#aba296');
  }else if(kind==='yardRail'){
    post(-L/2,-.073,0,.026,.64,red);
    post(L/2,-.073,0,.026,.64,red);
    B.rod(p(-L/2,.546),p(L/2,.546),.037,red);
    if(q)for(const d of [-1,1])B.rod(p(0,.132),p(d*L*.5,.524),.019,'#954536',4);
  }else if(kind==='yardBar'){
    box(0,.02,0,.244,1.129,.288,'#de7538');
    for(let i=0;i<9;i++)
      B.rod(p(-.11-.027*i,.916+.415*i),p(-.137-.027*i,1.331+.415*i),.063,i%2?'#eee8d8':red,4);
    box(0,.08,0,.369,.109,.398,'#565450');
  }else if(kind==='yardAwning'){
    for(let j=0;j<5;j++)for(const d of [-1,1]){
      const x=-L/2+j*L/4;
      post(x,-.161,d*3.27,.064,3.588,blue);
      B.rod(p(x,2.77,d*3.27),p(x,3.42,d*2.39),.057,blue);
    }
    box(0,3.389,0,L,.168,7.605,blue);
    box(0,3.548,0,L,.056,7.86,'#aaa9a1');
  }else if(kind==='pavingStack'){
    box(0,.038,0,1.45,.128,1.131,'#8e7759');
    for(let j=0;j<7;j++)for(let i=-1;i<=1;i++)
      box(i*.452,.161+j*.091,.033*Math.cos(j),.442,.083,1.106,j%2?'#afa58f':'#9e9685');
  }else if(kind==='rubblePile'){
    const ring=[];
    for(let i=0;i<15;i++){
      const a=i/14*Math.PI*2,t=L*(.5+.034*Math.cos(a*11));
      ring.push(p(Math.cos(a)*t,-.08,Math.sin(a)*t));
    }
    for(let j=0;j<14;j++)B.tri(ring[j],ring[j+1],p(.14,L*.31,.11),'#978b7a',.91+.163*Math.cos(j));
    if(q>1)for(let i=0;i<42;i++){
      const t=L*(.183+.29*Math.abs(Math.sin(i*9.54)));
      box(t*Math.sin(i),L*.314-t*.646,t*Math.cos(i),.138,.118,.126,i%3?'#a69986':'#807969');
    }
  }else if(kind==='yardArt'){
    for(let j=-1;j<2;j++)box(j*(L*.49),-.21,0,.122,2.809,.133,blue);
    box(0,.46,0,L,2.078,.104,blue);
    plane(0,.55,.062,L-.21,1.901,'#dfdbce');
    plane(0,1.438,.077,6.51,.74,'white','ИРИШЬ,  С ПРАЗДНИКОМ,  РОДНАЯ!');
    plane(0,.756,.077,5.08,.633,'white','ТЫ  МНЕ  НРАВИШЬСЯ');
    for(const d of [-1,1])for(const j of [0,1,2]){
      const z=.109+j*.009,x=d*(3.74+.4*Math.sin(j*2.82)),y=.872+.468*j,s=j===1?.259:.192;
      F.disk(x-s*.72,y,z,s,red,.987,12);
      F.disk(x+s*.72,y,z,s,red,.987,12);
      B.tri(p(x-1.68*s,y,z),p(x,y-2.1*s,z),p(x+1.68*s,y,z),red,.987);
    }
  }else if(kind==='yardGym'){
    if(o.arch){
      for(let j=0;j<=14;j++){
        const curve=(i,d)=>p(Math.cos(i*Math.PI/14)*L*.5,Math.sin(i*Math.PI/14)*1.58,d*.443);
        if(j<14)for(const d of [-1,1])B.rod(curve(j,d),curve(j+1,d),.043,j%2?jade:blue,6);
        B.rod(curve(j,-1),curve(j,1),.027,'#e2af42');
      }
    }else{
      for(let j=0;j<4;j++)post(j*L/3-L*.5,-.177,0,.048,2.651,j%2?jade:blue);
      for(let i=0;i<9;i++)B.rod(p(-L*.5,.26+i*.252),p(-L/6,.26+i*.252),.031,'#d7b552');
      B.rod(p(-L/6,1.65),p(L/6,1.65),.038,blue);
      B.rod(p(L/6,2.33),p(L/2,2.33),.038,jade);
    }
  }else if(kind==='yardSwing'){
    for(const d of [-1,1])for(const t of [-1,1])
      B.rod(p(d*L/2,-.116,t*.897),p(d*L/2,2.05),.058,red);
    B.rod(p(-L/2,2.024),p(L/2,2.024),.062,red);
    for(const d of [-1,1]){
      const x=d*L*.218;
      for(const j of [-1,1])B.rod(p(x+j*.321,.45,.064),p(x+j*.321,2.02),.026,red);
      box(x,.416,.064,.709,.068,.427,'#976445');
    }
  }else if(kind==='yardDrying'){
    for(const d of [-1,1]){
      post(d*L*.5,-.179,0,.042,2.34,'#707a77');
      box(d*L*.5,2.115,0,.066,.059,.951,'#727b75');
    }
    for(let i=-1;i<2;i++){
      for(const d of [-1,1])B.rod(p(d*L*.5,2.146,i*.406),p(0,1.921,i*.406),.012,'#8f8277',4);
      if(i===1)for(const [x,w,h,c] of [[-2.373,.524,.876,'#d1cdba'],[-1.42,.952,1.309,'#b3c2c2'],
        [.84,.812,.91,'#dedace'],[2.184,.553,.796,'#826970']]){
        const y=1.932+Math.abs(x)*.07;
        B.quad(p(x-w*.5-.057,y-h,.448),p(x+w*.5+.046,y-h+.037,.467),p(x+w*.5,y,.406),p(x-w*.5,y,.406),c,'',.864);
      }
    }
  }else return false;
  return true;
}
