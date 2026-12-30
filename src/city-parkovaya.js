'use strict';

// Железнодорожная beyond the crossing. Positive u runs towards the end
// of the street, v towards the railway. Keep the two shop entrances and
// the last pair of driveways separate despite the wide, unkerbed aprons.
function detailRailShops({site,grades,stairs,model}){
  const A=Math.PI/2,N=site(-421.53,1867.77,1.005);
  const {point,car,put,fence,row,poles,poly,rect,zone}=N;
  const panel={floors:5,floorHeight:3.13,flatRoof:true,noChimney:true,rail:'pairedBrick',
    railShops:'slab',color:'#d9c6a9',ends:[1,3],front:0,wings:4};
  model(201483102,{...panel,number:8,color:'#d6c6ab'});
  model(201483101,{...panel,wings:3,number:7,color:'#ceac92'});
  model(201483098,{...panel,number:5,front:0,corners:[0,1,2,4],color:'#c39980'});
  model(201776768,{...panel,number:3,front:1,ends:[0,2],color:'#d1c7b1'});
  model(201776764,{...panel,number:2,front:3,ends:[0,2],color:'#d5d3c4'});
  const sign=streetFront(site,205736552,7),door=streetFront(site,205736552,9);
  model(205736552,{railShops:'larisa',color:'#d5cbb2',flatRoof:true,roof:'#898477',
    sill:levelFront(sign,grades,21.98,-6.8,13.2),floors:1,floorHeight:4.89});
  raisedShop(door,stairs,door.length*.5,.604,4,3.98,2.372,{rails:[],run:1.524});
  // A separate ramp comes down to the side street on the right, with a
  // level transfer at the top. Its walking plane and mesh share the profile.
  const ramp=site(...door.point(8.87,-5.73),door.a);
  const rp=[[0,0],[6.52,.604],[8.095,.604]],R=ramp.point(0,0);
  stairs.push({x:R[0],z:R[1],a:door.a,anchor:R,half:.862,profile:rp});
  ramp.put('rampSurface',0,0,0,{profile:rp,half:.862});
  door.rect('pavers',-.42,-.49,10.43,4.27);
  door.rect('pavers',7.99,-23.9,10.63,-.43);
  // Two rows separated by the circulation aisle. No parking on the
  // rounded tiled island or across the ground-floor doors.
  poly('parking',[282.71,-12.16],[288.25,-13.21],[308.36,-13.47],[309.49,-11.01],
    [320.98,-11.18],[321.3,-17.35],[325.78,-17.46],[328.72,-12.28],[327.77,3.42],
    [322.69,1.63],[289.83,.21],[283.78,.53]);
  poly('pavers',[288.02,1.4],[289.81,.18],[322.69,1.58],[326.95,2.13],
    [327.45,3.98],[324.81,4.01],[289.38,2.41]);
  poly('pavers',[284.69,-13.02],[284.78,-17.24],[308.31,-17.72],[309.49,-11.01],
    [308.42,-11.07],[307.26,-13.49]);
  put('bayNose',285.77,.57,-.042,{step:5.09});
  fence('bayStone',288.41,2.17,325.7,3.8);
  fence('bayStone',288.52,.17,322.71,1.59);
  fence('bayStone',286.58,-13.12,306.37,-13.51);
  fence('bayStone',308.9,-11.04,318.94,-11.22);
  for(let i=0;i<13;i++){
    const u=289.47+i*2.749,v=.224+(u-289.47)*.0417;
    poly('paint',[u,v],[u+.117,v],[u+.326,v-4.81],[u+.211,v-4.81]);
  }
  for(let i=0;i<8;i++){
    const u=287.51+2.826*i,v=-13.09-(u-287.51)*.019;
    poly('paint',[u,v],[u+.102,v],[u+.192,v+4.23],[u+.085,v+4.23]);
  }
  for(const p of [
    [290.72,-10.65,2.826,'#8e9da2','hatch'],[294.78,-10.7,2.821,'#b4a688'],
    [302.45,-11.53,-A-.23,'#333339','hatch'],[317.82,-8.7,-A-.187,'#736f6d','hatch'],
    [304.79,-1.509,3.15,'#e1dbd2','classic'],[307.43,-1.46,3.098,'#b1b2ac'],
    [312.84,-1.21,.061,'#9b9e99','hatch'],[319.57,-1.91,.73,'#96b3a5','wagon'],
    [323.63,-23.2,1.79,'#e4e6e3','hatch'],[324.69,-33.95,1.25,'#c4c6be'],
    [275.5,-63.38,0,'#e9dfc8','van'],[269.83,-63.19,.01,'#868982','wagon'],
    [266.13,-63.61,.12,'#83483e'],[262.91,-63.12,.06,'#d0d5d1','hatch'],
    [259.47,-63.32,-.113,'#454e55','hatch']
  ])car(...p);
  put('parkedMoped',316.72,-.013,.071,{step:1.782,fenceWidth:.639});
  zone('«Лариса» у Железнодорожной',[284.81,-47.48],[320,-46.92],[326.9,3.22],[285.15,1.11]);
  // The pavement on the far side of the court leads to the shop and
  // narrows beyond the steps. Do not join the parking to the back lane.
  rect('gravel',255.71,-66.19,279.45,-57.75);
  rect('gravel',320.56,-39.17,328.34,-14.5);
  put('blueZone',337.39,-1,-A-.126);
  const truss=site(...point(262.8,34.9),1.005-.009);
  truss.put('pipeBridge',0,0,0,{step:2.472});
  for(const u of [-2.31,2.31])for(const v of [-10.655,10.655])
    truss.put('pipeSupport',u,v,0,{step:.42,fenceWidth:.42});
  put('binsYard',173.3,9.73,Math.PI,{step:10.73,fenceWidth:2.08});
  put('binsYard',444.81,17.92,Math.PI,{step:6.62,fenceWidth:2.05,white:true});
  poly('gravel',[159.36,3.59],[164.72,10.98],[181.62,10.96],[184.52,4.36]);
  poly('gravel',[169.86,-3.23],[175.19,-10.15],[180.91,-9.37],[184.61,-2.61]);
  poly('gravel',[178.32,-2.91],[232.38,-2.37],[275.26,.59],[282.91,2.54],[228.61,.27]);
  for(const [u,v] of [[160,4.53],[169,6.53],[171.2,-4.37],[196.1,5.72],[206.44,6.91],
    [227.23,-1.86],[262.18,-.21],[334.8,3.91],[412.02,12.71],[444.71,14.95],[462.8,7.44],
    [475.7,8.35],[505.47,8.6],[516.12,8.47],[529.11,9.37],[543,16.05]]){
    rect('puddle',u-2.27,v-1.05,u+2.66,v+1.12);
  }
  row('poplar',190.3,-8.44,257.24,-6.16,6.07,{height:17.61});
  row('tree',189.73,-25.13,272.3,-25.7,9.68,{height:8.45});
  row('poplar',329.98,46.94,561.4,49.57,6.35,{height:16.87});
  fence('powderRail',181.61,-8.73,191.78,-8.21);
  for(const u of [175.22,184.95,194.31,202.21,207.87,228.18,372.15,414.97,438.09,457.37,473.89,480.8,490.7,503.47,516.48])
    put('tree',u,20.62+3.46*Math.cos(u),.033*u,{willow:true,height:11.83+3.42*Math.cos(.18*u)});
  for(const u of [337.14,345.12,352.88,362.15,371.13,386.54,399.51,408.72,412.68,422.24,429.79,434.34,443.09]){
    put(u%5>3?'poplar':'tree',u,-7.11+1.11*Math.cos(.46*u),.123*u,
      {willow:u===362.15||u===434.34,height:u%5>3?17.32:11.83+2.81*Math.cos(.2*u)});
    if(u<430)put('tree',u,-21.6+1.96*Math.sin(u),u,{height:11.15+1.21*Math.sin(.53*u)});
  }
  for(const u of [350.76,353.23,355.27,357.21,361.73,504.8,509.91])put('bush',u,23.2+.63*Math.sin(u));
  put('tinHut',391.27,17.81,-A+.05,{step:2.34,fenceWidth:1.612});
  poles([[148.23,6.41],[183.09,7.82],[217.55,9.31],[248.15,10.91],[278.51,12.46],
    [310.43,13.09],[339.53,14.51],[372,15.51],[397.3,15.93],[427.03,16.23],
    [456.04,17.4],[484.1,18.13],[512.15,18.3],[543.56,20.82]]);
  for(let i=0;i<6;i++)put('railPower',227.68+48.9*i,29.4+.127*i,0,
    {brace:i%2===1,next:i<5&&point(227.68+48.9*(i+1),29.4+.127*(i+1))});
  put('railDisks',548.37,27.23,-A-.27);

  // The offset at Parkovaya is already visible in the October 2013 view.
  // Leave the opening by the brick wall separate from this public junction.
  const front=streetFront(site,201776799,5);
  model(201776799,{railShops:'ambulance',color:'#d0cfc2',floors:2,flatRoof:true,
    sill:levelFront(front,grades,17.18,-4.18,5.49),floorHeight:3.395});
  raisedShop(front,stairs,8.59,.48,3,.99,1.099,{rails:[]});
  fence('ivoryWall',457.19,-30.75,456.72,.69,{fenceWidth:.19});
  fence('ivoryWall',456.72,.69,464.86,.66,{fenceWidth:.19});
  fence('ivoryWall',471.28,.43,475.96,.29,{fenceWidth:.19});
  fence('ivoryWall',505.39,-.63,511.9,-.52,{fenceWidth:.19});
  fence('stationGate',511.9,-.52,516.16,-.45,{fenceWidth:.135});
  fence('ivoryWall',516.16,-.45,526.79,-.67,{fenceWidth:.19});
  fence('stationGate',526.79,-.67,526.54,-47.4,{fenceWidth:.11});
  fence('ivoryWall',457.19,-30.75,471.52,-37.42,{fenceWidth:.19});
  fence('powderRail',471.52,-37.42,478.04,-40.04);
  put('tree',459.12,-6.39,.61,{height:7.82});
  put('tree',443.55,3.28,1.32,{height:7.21});
  put('tree',486.2,1.67,.11,{height:6.42});
  put('tree',498.61,2.44,-.63,{height:5.31});
  put('bush',473.11,-.86);put('bush',506.72,-7.64);
  poly('gravel',[429.57,-41.43],[440.26,-40.75],[450.78,-33.42],[450.27,-18.48],
    [447.68,-17.03],[428.01,-20.56],[429.56,-30.31]);
  car(429.37,-27.35,-.089,'#dddcd4');
  car(438.71,-33.69,-.172,'#453737','classic');
  car(437.69,-39.47,A+.08,'#b6b0a7','wagon');
  car(449.15,-41.72,-A+.072,'#8c9495');
  for(const [u,t] of [[395.18,17.67],[432.75,18.48],[449.22,-37.4],[561.92,22.72],[567.62,23.94]])
    put('tree',u,t,1.387,{height:15.7});
  rect('gravel',461.41,-24.12,479.65,-17.4);
  rect('pavers',483.55,.18,484.84,5.22);
  rect('pavers',512.87,-.36,514.45,5.63);
  zone('Станция скорой помощи',[461.57,-42],[528.21,-42],[528.21,7.35],[461.57,6.98]);
  const last=streetFront(site,-260,0);
  model(-260,{railShops:'corner',color:'#d3cbb9',flatRoof:true,floors:2,
    floorHeight:3.15,sill:levelFront(last,grades,13.3,-1.9,5.27)});
  raisedShop(last,stairs,18.73,.444,3,2.26,1.22,{rails:[]});
  model(-261,{railShops:'workshop',flatRoof:true,floors:1,floorHeight:3.14,color:'#984f3f'});
  model(-262,{railShops:'service',flatRoof:true,floors:1,floorHeight:3.61,color:'#d3d5d3',roof:'#597488'});
  model(-263,{railShops:'service',flatRoof:true,floors:1,floorHeight:3.34,color:'#b9b6ab'});
  model(316782973,{railShops:'workshop',flatRoof:true,color:'#afa99a',floors:1,
    floorHeight:7.38,sill:point(547,-76)});
  fence('powderRail',545.54,5.68,551.37,5.53);
  fence('powderRail',553.15,5.54,564.27,5.32);
  fence('powderRail',564.27,5.32,564.2,1.35);
  fence('powderRail',564.2,1.35,551.37,1.63);
  put('tree',558.43,.68,.728,{height:9.78});
  put('tree',544.98,-5.24,.354,{willow:true,height:7.75});
  put('tree',572.63,.66,.42,{height:9.15,pine:true});
  rect('pavers',541.61,-1.56,576.92,1.09);
  rect('parking',545.18,6.21,578.81,12.32);
  rect('gravel',571.66,-3.33,582.72,18.72);
  for(const p of [[552.87,7.41,A+.028,'#e2dbce','classic'],[559.42,7.85,A-.114,'#413b3f'],
    [577.62,-.36,.044,'#cececc','boxVan'],[580.07,5.99,-.191,'#61839b','van']])car(...p);
}


function drawRailShopsFace(B,F,i,L,H,bottom,q,m){
  const {p,box,plane,post}=F,R=L*.5;
  const white='#e5e2d9',dark='#343b3c',ochre='#b5905d',pale='#bcb8aa';
  if(m.railShops==='slab'){
    // The local blocks differ even at the exposed ends. The two rows of
    // windows above the shop on No. 3 face the crossing, No. 8 is blind.
    if(!m.ends.includes(i))return false;
    const red=(m.number===3&&i===0)||m.number===8&&i===1||m.number===5&&i===3;
    const open=(m.number===3&&i===0)||(m.number===2&&i===2);
    const color=red?'#c88068':m.number===3?'#bac29c':m.color;
    const step=(H-1)/5;
    plane(0,bottom,.064,L,.9-bottom,m.number===8?'#913f39':'#85604b');
    for(let k=0;k<5;k++){
      const y=.9+k*step;
      for(let j=0;j<4;j++){
        const w=L/4,u=(j+.5)*w-R;
        plane(u,y,.08,w-.047,step-.053,color,'ceramic',j%3===0?.97:1.04);
        if(open&&(j===1||j===2)&&k>0)
          plane(u,y+.61,.133,1.58,1.524,white,'window'+(j+2*k)%6);
      }
    }
    if(m.number===3&&i===0){
      const c='#21835c';
      plane(0,.01,.124,L,3.454,'#b77973');
      box(0,3.112,1.04,L+.45,.647,2.24,c);
      box(0,3.079,1.04,L+.45,.064,2.26,'#d7e6d9');
      box(-.6,.02,.2,2.61,2.85,.32,dark);
      plane(-.6,.45,.377,2.17,2.17,white,'door');
      for(const x of [-4.3,3.52])plane(x,1.29,.162,1.53,1.41,white,'window5');
      for(let k=0;k<4;k++)box(-.6,-.15,1.73-.331*k,5.01,.31+.116*k,.362,pale);
      for(const x of [-3.88,2.5])post(x,0,1.86,.075,3.11,'#e1e4dd');
    }
    return true;
  }
  if(m.railShops==='larisa'){
    const facing=i===7||i===9;
    plane(0,bottom,.092,L,.4-bottom,'#475e49');
    if(i===1||i===2||i===3)return true; // Party wall on the block at No. 5.
    if(facing||i===8||i===0||i===6){
      box(0,H-1.6,.28,L+.12,1.67,.67,ochre);
      if(q)for(let k=0,N=Math.round(L/.83);k<N;k++)
        plane((k+.5)*L/N-R,H-1.53,.624,.026,1.58,'#937650');
    }
    if(i===7){
      box(0,1.16,.101,L-.92,2.7,.146,'#5b5550');
      plane(0,1.03,.203,L-.9,2.134,'#d7d2c8');
      for(let j=0;j<19;j++){
        const w=(L-1.03)/19,u=-R+.515+(j+.5)*w;
        plane(u,3.165,.222,w-.019,.534,j%4===0?'#63534a':'#443e39');
        if(j>13)plane(u,.71,.207,w-.034,2.41,'#494741','window3');
        else if(q)box(u-w*.5,.996,.21,.036,2.68,.041,'#9b9686');
      }
      box(-R+.563,.23,.337,1.101,H-.14,.769,ochre);
      plane(0,H-1.31,.662,L*.774,1.098,'white','С У П Е Р М А Р К Е Т',1.22);
      for(const [x,w,label] of [[-R+4.18,5.991,'Родные просторы'],[-R+10.18,5.932,'С праздником!']]){
        plane(x,1.195,.272,w,1.762,'white',label);
        if(q)for(let j=0;j<8;j++){
          const v=x-w/2+.24+.209*(j%4),y=1.28+.248*Math.floor(j/4);
          box(v,y,.281,.17,.23,.02,['#c14038','#e7ba6e','#699884','#8b493f'][j%4]);
        }
      }
    }else if(i===9){
      // A thicker projecting fascia over a glass vestibule, red oval badge,
      // paired piers and yellow litter bins on either side of the entrance.
      box(0,H-1.77,.849,L+.07,2.16,1.86,ochre);
      box(0,H-1.82,.875,L-.18,.09,1.797,'#726146');
      box(0,.57,.11,L-1.03,3.126,.31,'#4c4039');
      for(let j=-2;j<=2;j++){
        const x=j*1.104;
        plane(x,.614,.307,1.069,2.949,'#655746',j===0?'door':'window3');
        box(x-.552,.63,.345,.056,2.932,.067,white);
      }
      for(const side of [-1,1]){
        box(side*(R-.567),.27,.53,.96,H-1.528,.894,ochre);
        box(side*(R-.567),.41,.53,1.016,.364,.948,'#967049');
        post(side*(R-.493),.07,4.104,.224,.71,'#e2af3e',.255,8);
        post(side*(R-.493),.73,4.104,.27,.12,'#bca542',.219,8);
      }
      const logo=t=>p(1.71*Math.cos(t),H-.714+.652*Math.sin(t)+.24*Math.cos(t),1.838);
      for(let j=0;j<28;j++)B.tri(p(0,H-.714,1.838),logo(j*Math.PI/14),logo((j+1)*Math.PI/14),'#952f46',1);
      plane(0,H-1.108,1.862,2.78,.74,'white','Лариса',1.14);
    }else if(i===0){
      for(const x of [-R+4.61,-R+7.86]){
        box(x,.09,.2,2.42,3.35,.42,white);
        plane(x,.18,.436,2.269,3.151,'#b8b2a2','door');
      }
      box(-R+6.206,3.42,1.019,7.372,.238,2.284,'#686258');
      for(const x of [-R+3,-R+9.47])post(x,-.45,1.912,.088,3.97,'#757160');
      if(q)for(const x of [-R+12.02,-R+16.18]){
        plane(x,1.84,.154,1.563,1.093,'#d2d3d4','window5');
        box(x,1.784,.188,1.712,.082,.366,pale);
      }
    }else if(i===6){
      for(const x of [-R+7.55,-R+12.71])plane(x,2.27,.21,.948,.79,'white','window4');
      box(R-.571,.111,.135,1.256,H-.24,.337,ochre);
      if(q)B.rod(p(1,1.27,.193),p(-1.22,2.65,.193),.026,'#656158');
    }
    return true;
  }
  if(m.railShops==='ambulance'||m.railShops==='corner'){
    const clinic=m.railShops==='ambulance',front=clinic?i===5:i===0,end=clinic?i===4:i===3;
    const count=front?(clinic?8:6):end?(clinic?4:2):Math.max(1,Math.floor(L/3.62));
    const gap=L/count,base=clinic?'#bca890':'#8baabc',w=clinic?1.453:2.141;
    plane(0,bottom,.065,L,.562-bottom,base);
    if(!clinic)for(let j=0;j<3;j++)box(0,.03+j*.205,.089,L,.035,.116,'#7192a6');
    if(q)for(let j=0,N=Math.ceil(L/4.41);j<N;j++)plane((j+.5)*L/N-R,.528,.059,L/N,H-.61,m.color,'brick');
    const door=clinic?8.59-R:18.73-R;
    for(let level=0;level<2;level++)for(let j=0;j<count;j++){
      const u=(j+.5)*gap-R,y=1.23+level*(H-.91)*.5;
      if(!level&&front&&Math.abs(u-door)<(clinic?1.9:2.65)||clinic&&end&&!level&&j===3)continue;
      plane(u,y,.127,w,1.748,'white','window'+((j+level*3)%6));
      if(q){
        box(u,y-.06,.139,w+.19,.096,.279,'#cdcdcb');
        if(!clinic&&(front||end)){
          for(let k=0;k<8;k++){
            const t=k*Math.PI/16;
            B.rod(p(u-w*.47,y+.057,.176),p(u-w*.47+w*.94*Math.cos(t),y+.057+1.623*Math.sin(t),.176),.017,white,4);
          }
        }
      }
    }
    if(clinic&&end){
      plane(R-2.147,2.561,.166,2.321,.993,'white','03',1.12);
      if(q)post(1.98,H,0,.043,5.38,'#68675a');
    }
    if(front){
      const span=clinic?1.5:3.71;
      box(door,.402,.18,span,2.394,.398,clinic?'#585853':'#386891');
      plane(door,.508,.405,span-.119,2.16,'white','door');
      box(door,2.826,.881,span+.659,.22,2.175,clinic?'#aaa397':'#6795b2');
      if(clinic)plane(door-4.91,2.461,.118,.612,.344,'#8e302b');
    }
    return true;
  }
  const shop=m.railShops==='workshop',high=H>6;
  plane(0,bottom,.068,L,H-bottom,m.color,shop&&!high?'brick':'');
  if(high){
    if(L>20){
      box(0,H-2.757,.119,L,1.98,.12,'#544b42');
      const n=Math.ceil(L/1.94);
      for(let j=0;j<n;j++)plane((j+.5)*L/n-R,H-2.654,.194,L/n-.12,1.77,'#8d8a82','window4');
    }
    box(0,H-.236,.163,L+.144,.323,.407,'#5d5a50');
  }else if(shop){
    if(L>8)for(let k=0;k<3;k++){
      const u=(k-1)*L*.26;
      box(u,1.387,.168,2.36,.988,.13,'#6f302b');
      if(q)for(let j=0;j<4;j++)box(u+(j-1.5)*.566,1.387,.245,.042,.978,.027,'#451e19');
    }
    box(0,H-.204,.24,L+.211,.212,.612,'#4f4741');
    B.rod(p(-R,H-.781,.14),p(R,H-.781,.14),.073,'#423633');
  }else if(L>8){
    for(let j=-1;j<2;j++)plane(j*L*.277,1.73,.113,1.157,.88,'#616a70','window1');
    box(0,H-.27,.166,L+.42,.299,.368,'#547385');
  }
  return true;
}


function drawRailShopsProp(B,F,o,q,world){
  const {p,box,post,plane,disk}=F,{kind,step:L}=o;
  const steel='#63666a',silver='#c5c6c1',dark='#343439';
  if(kind==='rampSurface'){
    const w=o.half;
    for(let i=1;i<o.profile.length;i++){
      const [v,y]=o.profile[i-1],[V,Y]=o.profile[i];
      B.quad(p(-w,y+.04,v),p(w,y+.04,v),p(w,Y+.04,V),p(-w,Y+.04,V),'#b2a292','',1.04);
      for(const x of [-w,w])B.quad(p(x,-.86,v),p(x,-.86,V),p(x,Y+.04,V),p(x,y+.04,v),'#93806d','',.9);
      // Keep the 1.36 m lateral transfer onto the entrance landing clear.
      for(const d of [.49,1.02]){
        B.rod(p(w,y+d,v),p(w,Y+d,V),.043,silver);
        if(i===1)B.rod(p(-w,y+d,v),p(-w,Y+d,V),.043,silver);
      }
      for(let j=0;j<=(i===1?3:2);j++){
        const f=j/(i===1?3:2);
        post(w,y+(Y-y)*f,v+(V-v)*f,.043,1.02,silver);
        if(i===1)post(-w,y+(Y-y)*f,v+(V-v)*f,.043,1.02,silver);
      }
    }
    const [v,y]=o.profile.at(-1);
    plane(0,-.86,v,2*w,y+.9,'#a39484');
    return true;
  }
  if(kind==='bayStone'||kind==='bayNose'){
    const long=kind==='bayNose',count=long?6:3;
    if(long)box(0,-.28,0,L,.395,1.472,'#c7af91');
    for(let i=0;i<count;i++){
      const inset=long&&(!i||i===count-1)?.169:0;
      const x=L*((i+.5)/count-.5);
      for(const z of long?[-.748+inset,.748-inset]:[0])
        box(x,-.184,z,L/count-.011,.332,.195,i===1||i===4?'#454344':'#e0e0d4');
    }
    if(long)for(const d of [-1,1])box(d*(L*.5-.071),-.191,0,.183,.342,1.11,'#484641');
    return true;
  }
  if(kind==='ivoryWall'){
    box(0,-.22,0,L+.012,2.284,.205,'#ccc4aa','brick');
    box(L*.5,-.221,0,.286,2.386,.337,'#bfb49d','brick');
    box(0,2.05,0,L+.018,.081,.271,'#8e6253');
    if(q)for(const d of [-1,1])for(let j=-2;j<=2;j++)
      plane(0,1.06+j*.093,.118*d,.193*(3-Math.abs(j)),.092,'#a45d4c');
    return true;
  }
  if(kind==='stationGate'||kind==='powderRail'){
    const gate=kind==='stationGate',h=gate?1.84:.52,c=gate?'#5085a2':'#85a4b3';
    post(L/2,-.223,0,gate?.074:.036,h+.3,c);
    for(const y of [.089,h])box(0,y,0,L,.057,.061,c);
    if(q){
      const n=Math.ceil(L/(gate?.166:.264));
      for(let j=0;j<n;j++){
        const x=(j/n-.5)*L,b=x+L/n;
        B.rod(p(x,j%2?.13:h),p(b,j%2?h:.13),.017,c,4);
        if(gate)B.rod(p(x,.117),p(x,h),.012,c,4);
      }
    }
    return true;
  }
  if(kind==='binsYard'){
    const white=o.white,back=white?'#d7d4cb':'#85939c',count=white?5:8;
    box(0,-.46,0,L+.225,.512,2.46,'#998e80');
    box(0,-.222,-.991,L,white?1.622:2.341,.156,back,'balcony');
    for(const d of [-1,1])box(d*(L*.5-.091),-.2,0,.173,1.369,2.172,back);
    for(let j=0;j<count;j++){
      const x=((j+.5)/count-.5)*(L-.29);
      box(x,.09,0,1.11,.99,1.23,'#42698b');
      box(x,1.016,0,1.168,.121,1.289,'#714436');
      box(x,1.114,0,1.059,.026,1.16,'#494037');
      B.tri(p(x-.548,.101,.624),p(x+.549,1.066,.624),p(x-.548,1.066,.624),'#bf693e',1.065);
      if(q){
        box(x+.43,.213,0,.056,.76,1.26,'#886152');
        if(!white&&j%2)post(x,0,-.879,.052,2.236,'#894337');
      }
    }
    return true;
  }
  if(kind==='tinHut'){
    const c='#9f6044',w=L*.5;
    box(0,-.394,0,L,2.35,1.64,c);
    box(0,.01,.837,L-.277,1.887,.04,'#874734');
    box(0,.86,.898,.07,.131,.08,steel);
    for(const d of [-1,1]){
      B.quad(p(w*d,1.928,-.975),p(w*d,1.928,.975),p(0,2.388,.975),p(0,2.388,-.975),'#563731','',1.02);
      B.tri(p(-w,1.929,.817*d),p(w,1.929,.817*d),p(0,2.37,.817*d),c,.86);
    }
    return true;
  }
  if(kind==='railDisks'){
    for(let j=0;j<3;j++){
      const x=(j-1)*.92,y=j===1?2.45:1.55;
      post(x,-.283,0,.049,y+.36,'#918557');
      disk(x,y,.059,.424,'#963e40',.91,17);
      disk(x,y,.066,.379,'#e1decb',1,17);
      disk(x,y,-.066,.424,'#99968b',1,17);
    }
    return true;
  }
  if(kind==='blueZone'){
    post(0,-.193,0,.044,2.479,'#8d775c');
    box(0,1.524,0,.758,1.051,.055,'#838686');
    plane(0,1.558,.037,.714,.983,'#2e6198');
    for(const d of [-1,1])box(d*.177,2.059,.06,.053,.29,.02,'#94aec4');
    return true;
  }
  if(kind==='pipeSupport'){
    box(0,-.167,0,.74,.72,.74,'#908a81');
    // Columns use the common truss datum over the raised railway bed.
    return true;
  }
  if(kind==='pipeBridge'){
    // The pair of insulated pipes is carried over the rails on a truss.
    for(const v of [-10.655,10.655])for(const x of [-2.31,2.31])
      box(x,-2.36,v,.315,10.73,.315,steel);
    for(const x of [-1.239,1.239]){
      for(const v of [-10.655,10.655]){
        post(x,-3,v,.223,12.79,dark,.239,9);
        post(x,6.17,v,.239,1.812,'#d7d2c1');
        post(x,7.99,v,.241,.414,'#be8636');
        box(x,8.281,v,3.456,.274,.278,dark);
      }
      B.rod(p(x,9.694,-10.65),p(x,9.694,10.65),.244,'#373939',8);
      for(const h of [8.52,9.43])B.rod(p(x,h,-10.68),p(x,h,10.68),.077,dark,5);
      if(q)for(let i=0;i<18;i++){
        const t=-10.64+i*1.181;
        B.rod(p(x,i%2?8.52:9.43,t),p(x,i%2?9.43:8.52,t+1.184),.048,dark,4);
      }
    }
    return true;
  }
  if(kind==='parkedMoped'){
    const jade='#73a49b',rubber='#24262b',body='#69948c';
    for(const x of [-.608,.628]){
      const r=.233;
      B.rod(p(x,r,-.073),p(x,r,.073),r,rubber,16);
      for(const d of [-1,1]){
        disk(x,r,.074*d,r,rubber,1.01,16);
        disk(x,r,.079*d,.148,'#8c8d89',1.02);
        disk(x,r,.083*d,.057,dark,.98);
      }
      B.rod(p(x,r),p(x*.781,.61),.043,steel);
    }
    box(.038,.226,0,1.113,.092,.387,dark);
    B.rod(p(-.684,.503),p(-.087,.421),.201,body,8,.146);
    box(-.359,.621,0,.803,.129,.367,rubber);
    box(-.707,.497,0,.147,.097,.238,'#932833');
    B.rod(p(-.412,.334),p(-.883,.41),.055,steel,6);
    B.rod(p(.33,.31),p(.495,.838),.129,jade,8,.146);
    B.rod(p(.45,.856,-.31),p(.45,.856,.31),.033,dark);
    box(.533,.759,0,.281,.209,.359,jade);
    box(.686,.777,0,.035,.149,.22,'#f3d9aa');
    for(const s of [-1,1]){
      B.rod(p(.488,.847,s*.17),p(.462,1.034,s*.327),.013,steel);
      disk(.463,1.044,s*.328,.057,dark);
    }
    return true;
  }
  return false;
}
