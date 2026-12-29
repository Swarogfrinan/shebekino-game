'use strict';

// Successive entrances follow the grade of the street. Keep one surveyed
// perimeter for addresses, collision and the map. Only split the render mesh.
function drawStreetWings(T,B,world,h,m,q){
  const n=m.wings,p=m.corners?m.corners.flatMap(i=>h.p.slice(2*i,2*i+2)):h.p;
  const front=m.front,back=(front+2)%4;
  const mix=(l,r,t)=>[0,1].map(k=>p[l*2+k]+(p[r*2+k]-p[l*2+k])*t);
  for(let i=0;i<n;i++){
    const l=i/n,r=(i+1)/n,points=[];
    points[front]=mix(front,(front+1)%4,l);
    points[(front+1)%4]=mix(front,(front+1)%4,r);
    points[back]=mix((back+1)%4,back,r);
    points[(back+1)%4]=mix((back+1)%4,back,l);
    const joint=[];
    if(i>0)joint.push((back+1)%4);
    if(i+1<n)joint.push((front+1)%4);
    const v={...m,wings:0,sill:mix(front,(front+1)%4,(l+r)*.5),joint,section:i};
    drawStreetBuilding(T,B,world,{...h,p:points.flat()},v,q);
  }
}

function detailLeninaMarket({site,grades,stairs,model}){
  const A=Math.PI*.5,st=site(-949.05,2060.45,-1.405);
  const {point,car,rect,poly,put,row,fence,zone}=st;
  const dining=streetFront(site,201394136,0),relief=streetFront(site,201394136,2);
  const furniture=streetFront(site,501471110,1),mall=streetFront(site,160469002,0);
  const arc=streetFront(site,160469002,2),shop=streetFront(site,160469000,0);
  const flowers=streetFront(site,160468994,0);
  model(201394136,{market:'neptune',front:0,flatRoof:true,color:'#ad7356',roof:'#73564c',
    sill:levelFront(dining,grades,10.03,-4.75,4.27),floorHeight:3.85,floors:1});
  model(501471110,{market:'art',front:1,shape:'gabled',ridge:1,roof:'#7b4034',color:'#e4c59f',
    sill:furniture.point(furniture.length*.5,.34),floors:2,floorHeight:3.16,pitch:2.56,noChimney:true});
  model(160469002,{hall80:true});
  model(160469000,{market:'super',front:0,color:'#d2b579',roof:'#989087',flatRoof:true,
    sill:levelFront(shop,grades,13.69,-5.7,3.8,7.53),floors:1,floorHeight:4.69});
  model(201394102,{market:'89',front:2,floors:5,floorHeight:3.04,wings:6,flatRoof:true,
    color:'#e4d3b8',balconyPaint:'#cb8263',frunze:'brick',roof:'#8e8173'});
  model(160468994,{market:'82',front:0,corners:[0,2,3,4],wings:4,floors:5,floorHeight:3.03,flatRoof:true,
    roof:'#8f8378',color:'#efdbad',balconyPaint:'#e4dbcb',frunze:'brick'});
  // The colonnade is on the return facing the furniture shop. The striped
  // canopy belongs to the lower frontage next to the first parking pocket.
  rect('pavers',116.32,-22.77,140.03,-14.21);
  rect('pavers',135.81,-54.27,149.11,-14.57);
  rect('pavers',144.91,-14.94,149.53,-6.59);
  raisedShop(dining,stairs,3.36,.41,3,1.52,1.03,{rails:[]});
  raisedShop(relief,stairs,7.5,.57,4,3.78,1.7,{rails:[]});
  dining.put('beerTent',13.37,3.73,0,{step:10.42,fenceWidth:5.72});
  put('dairyPot',119.34,-15.86,.24);
  for(const [b,r] of [[-33.63,-19.06],[-52,-48.3]]){
    rect('flowers',139.92,b,144.23,r);
    row('bush',141.42,b+.43,141.41,r-.39,1.04,{height:.54});
    fence('iron',144.22,b,144.22,r);
  }
  for(const v of [-40.1,-42.41,-45.04,-47.81])put('walkGlobe',142.28,v,.13);
  put('noticeBox',144.87,-11.33,A);
  put('tree',133.9,-9.6,0,{height:7.46,width:.73});
  put('tree',139.24,-10.51,.1,{height:8.83,width:.7});
  rect('pavers',145.07,-62.12,174.02,-58.63);
  raisedShop(furniture,stairs,10.41,.4,3,1.52,.68,{rails:[]});
  // Parallel bays along Shevchenko are independent of the two through
  // movements at the junctions. Keep both of the passageways to the café.
  rect('parking',147.8,-52.7,154.84,-16.88);
  rect('parking',157.43,-51.97,162.07,-15.31);
  for(const [v,c,s] of [[-18.7,'#b3b0a7','classic'],[-22.12,'#272929'],[-28.72,'#b4b3ad','wagon'],
    [-32.16,'#a1a5a5'],[-42.21,'#752f39','classic']])car(150.41,v,-A+.025,c,s);
  car(160.63,-23.48,0,'#383a3f');
  car(161.36,-45.77,-.032,'#ebe6d9','van');
  rect('pavers',161.81,-50.21,165.97,-12.1);
  // Four breaks along the parade lead to stalls, a paved passage at the
  // pharmacy, a separate service drive and the steps to the supermarket.
  poly('pavers',[164.72,-21.04],[230.81,-22.04],[237.73,-37.32],[246.26,-37.81],
    [247.31,-68],[251.95,-68],[251.63,-10.81],[206.54,-10.65],[163.51,-10.73]);
  rect('pavers',229.13,-38.03,246.06,-18.54);
  rect('pavers',250.51,-17.35,263.27,-12.73);
  poly('parking',[166.37,-4.12],[167.63,-6.48],[170.13,-10.59],[205.17,-10.63],
    [207.12,-6.13],[209.6,-4.53]);
  poly('parking',[210.19,-4.65],[213.61,-10.73],[227.96,-10.94],[231.7,-4.38]);
  poly('parking',[231.78,-4.54],[235.57,-10.9],[245.46,-10.86],[249.78,-4.55]);
  for(const [u,c,s] of [[171.48,'#72777a','jeep'],[177.28,'#dcd3b9','classic'],[181.31,'#ebe8df','hatch'],
    [187.12,'#264540'],[195.2,'#3f424b'],[202.12,'#203f4f','hatch'],[216.38,'#20334f','classic'],
    [219.68,'#454341'],[225.24,'#adaca8','hatch'],[236.82,'#e1e3df','classic'],[241.87,'#a93536','hatch']]){
    car(u,-8.18,Math.PI+Math.cos(u)*.051,c,s);
  }
  for(const [l,b,r,f] of [[167.36,-6.71,170.1,-10.62],[170.1,-10.62,205.23,-10.61],
    [205.23,-10.61,207.23,-6.63],[211.14,-6.42,213.72,-10.73],[213.72,-10.73,227.9,-10.91],
    [227.9,-10.91,230.04,-6.65],[233.26,-6.29,235.53,-11],[235.53,-11,245.4,-10.8],
    [245.4,-10.8,248.18,-6.42]])fence('lowKerb',l,b,r,f);
  for(const [u,v,h] of [[192.96,-14.62,10.35],[199.31,-14.74,9.76],[230.9,-8.64,4.27]]){
    put('tree',u,v,.08,{height:h,width:.83});
  }
  for(const [u,v,h] of [[180.28,-14.38,1.4],[207.92,-13.93,1.54],[249.03,-13.79,1.71]]){
    put('noticeFrame',u,v,h);
  }
  for(const x of [3.38,23.61,43.97,61.42]){
    raisedShop(mall,stairs,x,.38,3,1.54,.87,{rails:[]});
  }
  raisedShop(arc,stairs,arc.length/2,.545,4,3.73,2.1,{rails:[]});
  put('marketRing',239.84,-26.63,.19);
  zone('«Новая линия»',[161.8,-12],[163.5,-50],[244.95,-73],[251.4,-19],[246.58,-10]);
  // The driveway bends behind the supermarket. The van stays on the short
  // east shoulder instead of closing off the turn or touching the wall.
  rect('parking',250.87,-62.17,258.51,-17.67);
  rect('parking',260.91,-54.22,264.13,-43.27);
  for(const [v,c,s] of [[-20.92,'#a3a8a4'],[-24.37,'#27292c','hatch'],[-27.42,'#e3dfd1','wagon'],
    [-32.54,'#666764','classic'],[-39.84,'#293331'],[-44.2,'#c7c7c5','wagon'],[-54.14,'#b6b5ad']]){
    car(254.03,v,-A+Math.sin(v)*.041,c,s);
  }
  car(263.05,-48.9,.015,'#f1ede0','van');
  poly('parking',[264.5,-4.74],[266.62,-6.84],[266.58,-15.71],[286.44,-15.01],
    [288.31,-9.61],[290.49,-4.57]);
  rect('pavers',262.29,-43.17,264.41,-15.72);
  rect('pavers',262.82,-20.71,291.91,-15.1);
  for(const [u,c,s] of [[269.27,'#91323a','classic'],[272.61,'#232828','hatch'],[277.44,'#e7e6df','classic'],
    [281.24,'#3f4246'],[284.52,'#565658']])car(u,-10.72,Math.PI+Math.cos(u)*.044,c,s);
  raisedShop(shop,stairs,3.11,.48,3,2.82,1.45,{rails:[]});
  zone('«Лариса»',[262.08,-16.11],[262.23,-56.14],[291.54,-56.11],[291.38,-15.56]);
  poly('parking',[205.54,4.48],[217.47,8.52],[224.82,10.34],[238.06,10.46],[246.86,8.54],[255.3,4.08]);
  for(const [u,c,s] of [[222.31,'#e6e5d7','classic'],[227.93,'#5b3730'],[242.81,'#363943','classic']]){
    car(u,6.53,A+.004,c,s);
  }
  for(const [l,b,r,f] of [[210.4,6.2,217.7,8.7],[217.7,8.7,224.9,10.4],[224.9,10.4,238.2,10.6],
    [238.2,10.6,246.9,8.6],[246.9,8.6,251.62,6.73]])fence('lowKerb',l,b,r,f);
  // Trees alternate between the two verges. Keep the perpendicular
  // footpaths and the alley to the rear of the two long blocks clear.
  rect('pavers',158.88,23.52,263.73,26.42);
  rect('pavers',146.1,10.89,264.63,13.81);
  rect('pavers',146.7,10.35,149.12,43.41);
  rect('pavers',150,22.17,164.31,24.14);
  rect('pavers',273.14,13.1,301.06,15.27);
  rect('pavers',275.44,15.11,277.81,30.23);
  rect('pavers',276.91,24.28,292.49,27.23);
  model(-235,{front:1,market:'kiosk',color:'#f0e2c6',shape:'hipped',ridge:1,roof:'#347e65',
    floorHeight:2.39,pitch:1.04,floors:1,noChimney:true});
  put('noticeFrame',274.41,12.41,A);
  put('dairyPot',288.04,16.75,.34);
  put('dairyPot',290.61,16.29,.21);
  rect('parking',271.57,27.71,275.11,42.01);
  car(273.86,32.42,.046,'#d8d6ca');
  car(273.88,38.04,-.011,'#3c434b','wagon');
  const poles=[[155.18,13.72],[189.79,15.01],[225.72,15.45],[260.86,15.33],[296.06,15.64]];
  poles.forEach(([u,v],j)=>put('cottagePole',u,v,.01,{next:poles[j+1]&&point(...poles[j+1])}));
  for(const [u,v,h] of [[154.24,21.3,6.42],[157.78,18.86,8.03],[168.42,17.92,9.12],
    [174.33,17.33,11.06],[179.22,19.01,10.6],[192.43,18.84,8.62],[203.25,17.36,9.45],
    [207.54,18.42,10.91],[215.93,17.79,10.16],[221.08,19.43,8.18],[234.39,16.62,8.2],
    [244.07,18.88,10.41],[254.83,18.38,8.49],[262.39,18.85,10.72],[294.68,19.84,9.66]]){
    put('tree',u,v,.13,{height:h,birch:u%4>1.3,width:.82});
  }
  for(const [l,r] of [[170.01,179.6],[186.51,198.38],[215.56,225.33],[240.17,250.34]]){
    row('bush',l,21.97,r,22.12,1.6,{height:1.04});
  }
  const arms=[[241.3,-13.83],[267.63,-16.26],[299.12,-10.11],[331.2,-11]];
  arms.slice(0,-1).forEach(([u,v],j)=>put('twinLight',u,v,0,{next:point(...arms[j+1])}));
  put('humpSign',292.38,5.3,-A);
  put('humpSign',295.62,-5.27,A);
  poly('parking',[300.13,-4.51],[306.01,-9],[325.78,-9.16],[334.4,-7.3],[337.41,-4.38]);
  car(308.29,-6.83,-A-.018,'#24292a','jeep');
  rect('pavers',290.1,-26.02,319.55,-22.41);
  rect('pavers',295.32,-23.49,303.99,-13.24);
  for(const u of [294.01,295.43,305.08,307.19]){
    put('fir',u,-21.24,.17,{height:4.08,width:.43});
    put('dairyPot',u,-19.47,.38);
  }
  for(const [l,r] of [[291.86,295.11],[304.77,310.89]]){
    rect('flowers',l,-18.96,r,-15.58);
    row('marigolds',l+.23,-18.1,r-.24,-18.1,1.08,{radius:.629});
    row('marigolds',l+.48,-16.72,r-.52,-16.72,1.15,{radius:.661});
  }
  raisedShop(flowers,stairs,8.07,.82,5,1.34,1.82,{rails:[-1.28,1.28],open:true});
}

// Small pavilion roofs on the parade have independent eaves. Long runs
// use a short ridge, corner turrets converge to a single finial.
function marketRoof(B,F,x,z,y,w,d,h,shade='#258c95',r=0){
  const {p,box}=F,fr=p(x-w*.5,y,z+d*.5),fl=p(x+w*.5,y,z+d*.5);
  const bl=p(x+w*.5,y,z-d*.5),br=p(x-w*.5,y,z-d*.5);
  const a=p(x-r,y+h,z),b=p(x+r,y+h,z);
  if(r){
    B.quad(fr,fl,b,a,shade,'',.98);
    B.quad(bl,br,a,b,shade,'',.87);
  }else{
    B.tri(fr,fl,b,shade,.98);
    B.tri(bl,br,a,shade,.87);
  }
  B.tri(fl,bl,b,shade,.83);
  B.tri(br,fr,a,shade,1.08);
  box(x,y-.172,z,w,.18,d,'#32868c');
  box(x,y-.233,z,w+.023,.064,d+.031,'#ede7cd');
  for(const [l,u] of [[fr,a],[fl,b],[bl,b],[br,a]])B.rod(l,u,.047,'#67acaa',4);
  if(r)B.rod(a,b,.061,'#59999f',5);
}

function drawMarketHall(T,B,world,h,q){
  const iv=h.p,ring=[],surface=[];
  for(let i=0;i<iv.length;i+=2){
    const x=iv[i],z=iv[i+1];
    ring.push(new T.Vector2(x,z));
    surface.push(world.ground(x,z));
  }
  const C='#ede5d0',glaze='#297e83',tin='#368799';
  const roof=i=>[ring[i].x,surface[i]+3.77,ring[i].y];
  for(const t of T.ShapeUtils.triangulateShape(ring,[]))B.tri(...t.map(roof),tin,.78);
  const label=['TELE2','Леди','','ЖЕНСКАЯ ТЕРРИТОРИЯ','','Малыш','КАРЛСОН','','','НА РЫБАЛКУ','Макошь'];
  for(let i=0;i<ring.length;i++){
    const j=(i+1)%ring.length,v=ring[i],w=ring[j],L=v.distanceTo(w),R=L*.5;
    const a=Math.atan2(v.y-w.y,w.x-v.x),left=surface[i],right=surface[j];
    const y=(left+right)*.5,F=B.frame((v.x+w.x)*.5,y,(v.y+w.y)*.5,a);
    const {p,plane,box,post}=F;
    const low=Math.min(left-y,right-y)-.5;
    B.quad(p(-R,low),p(R,low),p(R,right-y+3.78),p(-R,left-y+3.78),C,'',F.s);
    B.quad(p(-R,low,.021),p(R,low,.021),p(R,right-y+.34,.021),p(-R,left-y+.34,.021),'#94745e','',F.s);
    if(i===0){
      const storefronts=label.length,s=L/storefronts;
      // The ground rises by more than two metres along this one façade.
      for(let b=0;b<storefronts;b++){
        const x=-R+(b+.5)*s,o=(right-left)*(b+.5)/storefronts+left-y;
        const end=b===0||b===4||b===7||b===10,depth=end?.86:.22;
        const ext=end?.89:0,dx=end&&b===10?.84:0;
        box(x,o-.41,depth-.76,s-.011,4.24+ext,1.52,C);
        box(x,o-.32,depth+.024,s,.63,.055,'#846552');
        if(q){
          for(let k=0;k<15;k++)plane(x,o+.43+k*.214,depth+.015,s,.018,'#ad9f8c');
          box(x-s*.5+.074,o+.4,depth+.068,.141,3.23,.142,'#e5dfcd');
        }
        if(end){
          marketRoof(B,F,x,-1.69,o+4.46,s+1.11,6.27,1.67,tin);
        }else{
          const l=p(x-s*.5-.056,o+3.79,depth+.5),r=p(x+s*.5+.056,o+3.79,depth+.5);
          const z1=p(x+s*.5+.056,o+5.23,-3.3),z2=p(x-s*.5-.056,o+5.23,-3.3);
          B.quad(l,r,z1,z2,tin,'',.96);
          box(x,o+3.59,depth-2.27,s+.22,.19,5.55,glaze);
          box(x,o+3.49,depth+.42,s+.19,.094,.149,'#f1e7d2');
          if(q>1)for(let k=0;k<16;k++){
            const t=x+(k/16-.5)*s;
            B.rod(p(t,o+3.81,depth+.5),p(t,o+5.23,-3.3),.015,'#5e9ca4',4);
          }
        }
        if(b!==10){
          plane(x+dx,o+.31,depth+.087,1.57,2.25,'white','door');
          for(const d of [-1,1]){
            const u=x+d*1.63;
            if(q)box(u,o+.56,depth+.048,1.53,1.76,.126,'#f9f4e3');
            plane(u,o+.62,depth+.119,1.43,1.64,'white','window'+((b*3+(d<0?1:0))%8),1);
            if(q&&b%3===0)plane(u,o+.78,depth+.127,1.02,1.04,'#d7c098',d<0?'poster':'poster2',1);
          }
          if(!end)box(x,o-.14,depth+.34,2.11,.41,.69,'#b8aa94');
          const bg=label[b];
          box(x,o+2.63,depth+.081,s-.5,.82,.16,'#e9ddbd');
          plane(x-2.18,o+2.73,depth+.179,.64,.59,'white','stall'+(b+4),1.04);
          if(bg)plane(x+.335,o+2.674,depth+.171,4.35,.719,'white',bg,1.06);
          else{
            plane(x+.34,o+2.704,depth+.177,4.22,.629,'#e8c052');
            if(q){
              F.disk(x+.34,o+3.031,depth+.19,.238,'#bb5640',.98,12);
              for(const d of [-1,1])plane(x+.34+d*.986,o+3.011,depth+.188,1.23,.055,'#b2664c');
            }
          }
        }else{
          box(x,o+.89,depth+.061,4.41,2.94,.09,'#938879');
          plane(x,o+.98,depth+.12,4.27,2.75,'#dfd5bf');
          if(q)for(let k=0;k<17;k++)plane(x,1.037+o+k*.158,depth+.136,4.21,.021,'#a6a090');
          box(x+2.66,o+.54,depth+.13,.53,2.92,.17,'#248452');
          for(let k=0;k<6;k++)plane(x+2.66,o+2.89-k*.399,depth+.22,.36,.36,'white','аптека'+k,1.07);
        }
      }
      continue;
    }
    if(i===2){
      // Rounded entrance between the two perpendicular rows of stalls.
      const N=12,rad=4.26;
      box(0,-.34,-2.61,L,7.84,5.47,'#e8dbc1');
      box(0,.37,.11,5.95,6.39,.16,'#473f33');
      for(const d of [-1,1]){
        plane(d*.93,.53,.215,1.8,2.71,'white','door');
        plane(d*1.08,3.61,.223,2.02,2.04,'white','window3');
        box(d*3.79,.16,.51,1.58,6.82,1.1,C);
        for(const z of [.94,1.88])post(d*2.88,.29,z,.384,6.84,'#068787',.377,10);
      }
      box(0,3.01,.172,4.71,.66,.28,'#b7b7a5');
      for(let k=0;k<N;k++){
        const z=t=>[rad*Math.sin(t),-.86+rad*Math.cos(t)];
        const a=z((k/N-.5)*2.36),b=z(((k+1)/N-.5)*2.36);
        B.quad(p(a[0],6.34,a[1]),p(b[0],6.34,b[1]),p(b[0],7.66,b[1]),p(a[0],7.66,a[1]),'#e5d6b7','',.9);
        B.tri(p(a[0],7.69,a[1]),p(b[0],7.69,b[1]),p(0,9.73,-.84),tin,k*.028+.76);
        B.rod(p(a[0],7.61,a[1]),p(b[0],7.61,b[1]),.111,'#287b81',5);
        B.rod(p(a[0],6.35,a[1]),p(b[0],6.35,b[1]),.098,'#956d46',5);
      }
      marketRoof(B,F,0,-2.75,7.56,L+.99,7.88,1.93,tin,1.13);
      plane(0,6.411,3.428,6.48,1.078,'white','Новая линия',1.14);
    }else if(i===1||i===3||i===11){
      const leftSide=i===11,count=leftSide?5:2,s=L/count;
      marketRoof(B,F,0,-2.49,4.11,L+.84,6.46,1.49,tin,Math.max(1,R-2.89));
      for(let k=0;k<count;k++){
        const t=-R+(k+.5)*s;
        plane(t,.36,.054,s-.47,2.51,'white',k===0?'door':'window5');
        box(t,2.71,.149,s-.25,.74,.233,'#ece3cd');
        const name=i===1?(k?'ПОДАРКИ':'АПТЕКА'):i===3?'ПОДАРКИ':k===3?'TELE2':k===4?'АВТОЗАПЧАСТИ ДЛЯ ИНОМАРОК':'';
        if(name)plane(t,2.77,.28,s-.44,.584,'white',name,1);
        if(i===11&&k===4){
          plane(t,.35,.291,s-.69,2.38,'#d2cad1');
          plane(t,1.68,.301,s-.78,.61,'white','ПЛАСТИКОВЫЕ ОКНА  •  ДВЕРИ  •  ОТКОСЫ',1);
          plane(t,.55,.311,s-.78,.89,'white','АВТОЗАПЧАСТИ ДЛЯ ИНОМАРОК',1);
        }
        if(i===3&&k===1){
          box(t,.32,.16,s-.12,2.94,.25,'#366691');
          for(let j=0;j<3;j++)for(let n=0;n<4;n++){
            plane(t+(n-1.5)*.84,.57+j*.83,.313,.68,.5,'#c7c9bd',j===2?'window1':'');
          }
        }
      }
    }else{
      const k=Math.ceil(L/6.39),d=L/k;
      for(let m=0;m<k;m++){
        const u=(m+.5)*d-R,o=(right-left)*(m+.5)/k+left-y;
        if(i===4){
          marketRoof(B,F,u,-2.72,o+4.08,d+.37,6.29,1.3,tin);
          plane(u,o+.3,.075,1.81,2.38,'white','door');
          plane(u-1.97,o+.68,.067,1.56,1.69,'white','window3');
          plane(u+1.97,o+.68,.067,1.56,1.69,'white','window5');
        }else{
          box(u,o+3.61,-.3,d+.032,.27,1.04,glaze);
          plane(u,o+.12,.061,m%3?1.32:2.83,m%3?2.36:3.02,m%3?'#a7a299':'#968572');
          if(q&&m%3)plane(u,o+1.14,.074,.97,.98,'white','window5');
        }
      }
    }
  }
}

function drawMarketFace(B,F,i,L,H,bottom,q,m){
  const {p,box,plane,post}=F,R=L*.5,W='white',ivory='#e9e4d1',type=m.market;
  if(type==='neptune'){
    plane(0,bottom,.056,L,.47-bottom,'#794437');
    plane(0,H-.6,.077,L,.54,'#6a3839');
    if(i===0){
      const door=3.36-R;
      for(const x of [1.01,5.63,7.88]){
        plane(x-R,1.31,.068,1.98,1.18,W,'window1');
        box(x-R,2.52,.184,2.14,.093,.37,'#683a30');
      }
      plane(door,.41,.098,1.66,2.26,'#716255','door');
      box(door,2.65,.53,2.29,.19,1.17,'#503535');
      for(let j=0;j<12;j++){
        const a=Math.PI*j/12,b=Math.PI*(j+1)/12;
        B.tri(p(door,2.84,1.12),p(door+1.15*Math.cos(a),2.84+.55*Math.sin(a),1.12),
          p(door+1.15*Math.cos(b),2.84+.55*Math.sin(b),1.12),'#59392c',.97);
      }
      for(let j=0;j<4;j++)plane(R-1.42-j*2.56,.53,.071,2.32,2.49,W,'window5');
      plane(R-5.06,3.06,.104,10.03,.82,W,'ДЕТСКАЯ ОДЕЖДА  •  ПИТАНИЕ  •  АКСЕССУАРЫ',1);
      box(R-2.95,3.55,.29,.89,.53,.57,'#d7cdb5');
      plane(R-2.95,3.58,.58,.77,.45,W,'ac');
    }else if(i===1){
      box(0,3.06,.17,L,1.08,.39,'#b82229');
      plane(-2.31,3.13,.37,6.12,.93,W,'БЭМБИ',1);
      plane(3.54,3.21,.38,6.31,.77,W,'ДЕТСКАЯ ОДЕЖДА  •  ПИТАНИЕ  •  АКСЕССУАРЫ',1);
      for(let k=0;k<6;k++){
        const x=(k-2.5)*L/6;
        plane(x,.48,.076,L/6-.04,2.54,k%2?'#9cb695':'#c3c393');
        for(let l=0;l<3;l++){
          const u=x-.74+.72*l,y=1.04+Math.sin(k*1.7+l)*.33;
          plane(u,.54,.097,.025,y,'#688048');
          for(let j=0;j<7;j++){
            const arc=t=>p(u+Math.cos(t)*.32,.54+y+Math.sin(t)*.32,.116);
            B.tri(p(u,.54+y,.113),arc(j*.899),arc((j+1)*.899),k%2?'#cf8678':'#ebc452',.97);
          }
        }
        if(q)for(let l=0;l<8;l++)plane(x-L/12+l*L/48,.47,.124,.016,2.59,'#716a50');
      }
    }else if(i===2){
      const x=7.5-R,stone='#bc9a79';
      plane(x,.45,.068,7.14,3.27,'#392c25');
      for(const s of [-1,1]){
        plane(x+s*1.1,.55,.084,1.96,2.53,'#796554','door');
        post(x+s*3.23,.42,1.23,.55,2.76,stone,.42,8);
        post(x+s*3.23,3.12,1.23,.42,.43,stone,.79,8);
      }
      box(x,3.51,.64,8.07,.62,2.23,stone);
      plane(x,.31+3.24,1.762,3.67,.532,W,'ПОСЕЙДОН',1);
      drawNeptuneRelief(B,F,x);
      for(const u of [R-2.26,-R+1.67])plane(u,.42,.11,1.82,2.49,W,'door');
      plane(R-1.71,2.97,.115,1.98,.49,'#3b5560');
    }else{
      for(let j=-R+1.71;j<R-1.55;j+=4.13)plane(j,.22,.07,2.15,2.48,'#406273');
    }
    return true;
  }
  if(type==='art'&&i===1){
    const dark='#684031',half=1.79;
    box(0,.3,.126,5.51,H-.31,.29,dark);
    for(const s of [-1,1]){
      box(s*(half+.52),.25,.44,.67,H-.08,.94,'#d3a87e');
      for(let j=0;j<3;j++){
        const x=s*(4.81+j*2.02);
        for(let k=0;k<2;k++)plane(x,.81+k*3.31,.098,1.94,1.9,W,'window3');
      }
      plane(s*.862,.33,.348,1.72,2.28,W,'door');
      for(const y of [2.67,4.59])plane(s*.862,y,.325,1.72,1.84,W,'window1');
      if(q)for(let k=1;k<=2;k++){
        const x=s*(k===1?2.45:5.7);
        B.quad(p(x-.46,H+1.14,-2.61),p(x+.46,H+1.14,-2.61),
          p(x+.46,H+1.51,-3.59),p(x-.46,H+1.51,-3.59),'#988a7c','',1.14);
      }
    }
    box(-6.48,2.76,.17,7.39,1.22,.31,'#ebe1b6');
    plane(-6.48,2.88,.34,7.14,.966,W,'МЕБЕЛЬ АРТ',1.01);
    plane(5.47,2.93,.33,2.45,.702,'#407c58');
    return true;
  }
  if(type==='kiosk'){
    box(0,bottom,.038,L,.468-bottom,.128,'#7c4134');
    if(i===1){
      plane(1.76,.87,.091,2.04,1.42,W,'window5');
      box(-1.32,.65,.14,2.34,1.68,.17,'#f2eee0');
      if(q)for(let l=0;l<17;l++)plane(-1.32,.69+l*.098,.237,2.19,.018,'#a49d8a');
      box(-1.31,2.34,.34,2.53,.145,.69,'#547351');
      box(-R+.52,-.034,.71,.44,.94,.46,'#455574');
      box(-R+.52,.26,.7,.52,.52,.56,'#ac666a');
    }else if(i===0){
      plane(.84,1.16,.116,1.48,1.07,W,'poster2');
      plane(-.82,.42,.106,1.02,2.22,W,'door');
    }
    return true;
  }
  if(type==='super'){
    const ochre='#b58e50',pediment='#c29e64',base='#757e6d',red='#9d2c2d';
    plane(0,bottom,.03,L,.57-bottom,base);
    if(i===0){
      const x=-R+1.36,w=L*.496;
      box(-R+w*.5,.53,.071,w,H-.49,.098,pediment);
      box(R-w*.518,.52,.075,L-w,H-1.51,.132,ivory);
      for(let k=1;k<11;k++)plane(-R+k*L/11,.58,.158,.021,3.53,'#866e50');
      box(R-w*.507,3.31,.134,L-w,1.31,.36,ivory);
      plane(R-w*.507,3.56,.333,L-w-1.63,.786,W,'С У П Е Р М А Р К Е Т',1.04);
      for(let k=0;k<4;k++){
        const u=(k<2?5.4+k*5.168:16.5+(k-2)*5.31)-R;
        box(u,.91,.235,5.04,2.03,.2,'#947b5c');
        drawLocalBoard(F,u,1.04,.341,4.79,1.82,k,q);
      }
      // A folded cornice and two square freestanding columns frame the
      // entrance. Keep the corner walkway through the canopy open.
      plane(x+.58,.42,.165,3.72,2.53,W,'door');
      box(x+.46,3.18,1.27,5.91,2.22,2.61,ochre);
      for(const u of [x-2.081,x+3.042]){
        box(u,.28,2.179,.786,3.14,.803,ochre);
        for(const y of [1.43,2.53])plane(u,y,2.593,.76,.023,'#80613e');
      }
      const [u,y,v]=p(x+.22,0,2.64),V=B.frame(u,y,v,F.a-.118);
      for(let k=0;k<24;k++){
        const edge=j=>V.p(2.05*Math.cos(j*Math.PI/12),4.34+.856*Math.sin(j*Math.PI/12)+.156*Math.cos(j*Math.PI/12),.51);
        B.tri(V.p(0,4.34,.52),edge(k),edge(k+1),red,1);
      }
      V.plane(0,3.97,.552,3.46,.78,W,'Лариса',1.12);
    }else if(i===3){
      const n=10,w=L/n;
      for(let j=0;j<n;j++){
        const x=(j+.5)*w-R;
        plane(x,.59,.085,w-.11,2.45,j===n-1?'#eae3db':W,j===n-1?'door':'window3');
        box(x+w*.5,.21,.128,.131,3.23,.19,'#9b7955');
      }
      box(0,3.09,.12,L,1.22,.28,ivory);
      box(-R+3.66,3.09,.23,7.37,1.13,.13,ochre);
      plane(1.38,3.316,.28,10.65,.79,W,'С У П Е Р М А Р К Е Т',1.02);
      box(R-2.32,3.07,.208,4.72,2.32,.461,ochre);
    }else{
      for(let k=-R+1.94;k<R-1.74;k+=5.76)plane(k,.23,.073,3.92,3.15,'#ae9674');
    }
    return true;
  }
  if(type==='89'&&m.joint.includes(i))return true;
  if(type==='89'&&i===1){
    plane(0,bottom,.044,L,1.02-bottom,'#7b5545');
    for(let k=0;k<5;k++)for(let j=-1;j<2;j++)plane(j*2.98,k*3.04+1.32,.073,1.48,1.63,W,'window'+(j+4+k)%8);
    plane(R-1.45,3.36,.137,1.49,.385,W,'Ленина  89',1);
    return true;
  }
  if(type==='82'){
    if(m.joint&&m.joint.includes(i))return true;
    const end=L<17,ex=m.section===0&&i===0,pastel='#dca36e';
    plane(0,bottom,.067,L,.94-bottom,'#b37951');
    for(let j=0;j<3;j++){
      const u=(j-1)*L/3;
      plane(u,.85,.07,L/3,H-.94,j===1?'#f1deb3':pastel);
      if(!end)plane(u,H-6.44,.093,L/3,6.34,j===1?'#eee1c5':'#eadaad');
    }
    for(let j=0;j<5;j++){
      const n=end?3:8,y=1.2+j*3.03;
      for(let k=0;k<n;k++){
        const x=((k+.5)/n-.5)*L,t=(3*j+k*11+i+7*m.section);
        if(!end&&j>0&&(k===2||k===5))apartmentGallery(F,x,y-.41,3.29,j,q,.94,j%2?'#d8dccf':'#e4d8c5',t);
        else if(!(ex&&j===0&&x+R<11.49&&x+R>3.64)){
          plane(x,y,.121,1.47,1.54,W,'window'+t%8);
          if(q>1)box(x,y-.05,.133,1.56,.092,.146,'#d7ccb2');
        }
      }
    }
    if(ex){
      const x=8.07-R;
      box(x,.65,.51,5.3,2.71,1.034,ivory);
      for(const k of [-1,0,1])plane(x+k*1.65,.89,1.043,1.61,2.33,W,k?'window5':'door');
      box(x,3.22,.79,6.2,.72,1.55,'#ac313a');
      plane(x,3.24,1.582,6.11,.665,W,'Салон цветов  «Камелия»',1.02);
      plane(-R+1.37,2.9,.186,1.56,.39,W,'Ленина  82',1);
    }
    return true;
  }
  return false;
}


// Illustrative shop boards drawn from coloured rectangles and lettering.
// No billboard photograph is used in the scene.
function drawLocalBoard(F,x,y,z,w,h,j,q){
  const bg=['#e3d6c1','#b5d1d6','#eae1c9','#a4c9d1'][j],accent=['#bd4a3a','#b05051','#497080','#567d88'][j];
  F.plane(x,y,z,w,h,bg);
  F.plane(x,y+h*.76,z+.013,w*.89,h*.135,accent);
  for(const s of [-1,1]){
    F.plane(x+s*w*.267,y+h*.113,z+.017,w*.415,h*.534,s===1?accent:'#d8bd94');
    if(q)for(let k=0;k<4;k++)F.plane(x+s*w*.264,y+h*(.182+k*.115),z+.025,w*.345-k*.083,.045,'#f3eddf');
  }
}

function drawNeptuneRelief(B,F,x){
  const {p}=F,c='#b79672',shine='#c7a781',dark='#75533d';
  // Carved brow, moustache, deep-set eyes and beard in the portico.
  const pt=(u,y,v)=>p(x+u,y,v);
  function patch(a,b,e,t){B.tri(pt(...a),pt(...b),pt(...e),t,1)}
  const l=[-1.42,5.21,1.56],r=[1.29,5.16,1.54],chin=[.28,3.54,2.52];
  const nose=[.25,4.59,3.14],bridge=[.084,5.19,2.882],top=[-.24,5.94,1.84];
  patch(l,r,chin,c);patch(l,r,top,shine);
  for(const s of [-1,1]){
    const cheek=[s*1.17,4.54,2.12],eye=[s*.57,4.97,2.72];
    patch(s<0?l:r,cheek,top,c);
    patch(eye,cheek,chin,'#92755b');
    patch(eye,nose,cheek,'#aa8c6b');
    patch(eye,bridge,top,c);
    patch(eye,bridge,nose,shine);
    patch([s*.31,5.06,2.79],[s*.52,4.88,2.79],[s*.97,5.12,2.6],dark);
    patch([.15,5.08,2.945],[s*1.44,5.33,2.22],top,shine);
    patch([.16,4.48,2.91],[s*1.57,4.06,2.33],eye,c);
    patch(chin,[s*1.57,4.06,2.33],[.16,4.48,2.91],'#907254');
    for(let i=0;i<5;i++){
      B.rod(pt(-.23,5.83-i*.35,1.97),pt(s*(1.71+i*.091),5.97-i*.37,2.21),.34,c,5,.294);
      B.rod(pt(s*(1.71+i*.091),5.97-i*.37,2.21),pt(s*(2.45+i*.28),5.63-i*.46,1.89),.309,i%2?c:shine,5,.06);
    }
    for(let i=0;i<4;i++){
      B.rod(pt(.1+s*i*.245,4.11,2.536),pt(.14+s*(i*.36+.11),3.493+i*.19,2.53),.211,'#a38364',5,.072);
    }
  }
  B.rod(pt(-.92,5.71,2.78),pt(1.43,5.65,2.568),.218,shine,6,.138);
  patch(l,r,[.11,6.52,1.85],c);
}

function drawMarketProp(B,F,o,q){
  const {p,box,post,plane}=F,W='#efe9d8';
  if(o.kind==='beerTent'){
    const k=18,w=10.63/k,green='#36765c';
    box(0,-.31,0,10.47,.45,5.86,'#726653');
    for(let i=0;i<k;i++){
      const l=(i-k*.5)*w,r=l+w,paint=i%2?green:W;
      for(const s of [-1,1]){
        B.quad(p(l,2.5,s*2.99),p(r,2.5,s*2.99),p(r,3.42,0),p(l,3.42,0),paint,'',.98);
        plane(l+w*.5,2.19,s*2.982,w,.32,paint);
        plane(l+w*.5,.135,s*2.871,w,2.059,i%3?'#7d9486':'#416958');
      }
      if(q)for(let j=0;j<3;j++)plane(l+j*w/3,.16,2.887,.026,2.046,'#386452');
    }
    for(let j=0;j<=4;j++)post(-5.22+j*2.61,.12,2.95,.047,2.36,'#155439');
    for(const s of [-1,1]){
      const x=s*5.22;
      B.tri(p(x,2.21,-2.962),p(x,2.21,2.962),p(x,3.47,0),green,.92);
      for(let j=0;j<14;j++){
        const d=(j-7)*.414;
        B.quad(p(x,.129,d),p(x,.129,d+.419),p(x,2.43,d+.419),p(x,2.43,d),j%2?'#9caea1':'#577866','',.93);
      }
    }
    box(-4.38,1.23,2.947,1.41,.63,.089,'#d3a454');
    plane(-4.38,1.244,3.014,1.397,.589,'white','КВАС');
    return true;
  }
  if(o.kind==='marketRing'){
    post(0,-.18,0,4.06,.361,'#97816c',4.052,32);
    for(let j=0;j<32;j++){
      const t=j*Math.PI/16,u=t+Math.PI/16;
      const a=p(4.05*Math.sin(t),.176,4.05*Math.cos(t)),b=p(4.05*Math.sin(u),.176,4.05*Math.cos(u));
      B.tri(p(0,.176),a,b,'#716043',.89);
      B.rod(a,b,.071,'#bbb3a2',5);
    }
    for(let k=0;k<58;k++){
      const t=k*2.3999,r=Math.sqrt(k)*.474,x=Math.cos(t)*r,z=Math.sin(t)*r,h=.72-r*.118+(k%4)*.091;
      post(x,.15,z,.36,h*.67,'#607441',.42,5);
      post(x,.15+h*.67,z,.42,h*.37,'#74874a',.017,5);
      if(q&&k%3)post(x,.16+h*.84,z,.113,.121,k%2?'#d78532':'#d99d44',.021,5);
    }
    return true;
  }
  if(o.kind==='marigolds'){
    const n=q?13:7;
    for(let i=0;i<n;i++){
      const u=i*2.39,r=o.radius*Math.sqrt((i+.5)/n),x=r*Math.sin(u),z=r*Math.cos(u);
      post(x,-.098,z,.16,.34,'#5b742b',.117,4);
      post(x,.229,z,.122,.138,i%3?'#ea8f27':'#a94325',.031,5);
    }
    return true;
  }
  if(o.kind==='walkGlobe'){
    post(0,0,0,.039,.91,'#34302d');
    post(0,.88,0,.061,.14,W,.15,9);
    post(0,1.014,0,.15,.15,W,.022,9);
    return true;
  }
  return false;
}
