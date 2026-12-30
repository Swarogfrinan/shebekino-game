'use strict';

// Set out a frontage from its actual wall. A positive offset is always on
// the street side. u=0 is at the left jamb, looking straight at the building.
function streetFront(site,id,index){
  const poly=townSurvey.houses.find(row=>row[0]===id)[5],i=index*2,j=(i+2)%poly.length;
  let area=0;
  for(let k=0;k<poly.length;k+=2){
    const t=(k+2)%poly.length;
    area+=poly[k]*poly[t+1]-poly[t]*poly[k+1];
  }
  const [l,r]=area<0?[i,j]:[j,i],dx=poly[r]-poly[l],dz=poly[r+1]-poly[l+1];
  const a=Math.atan2(-dz,dx),s=site(poly[l],poly[l+1],a);
  return {...s,a,length:Math.hypot(dx,dz)};
}

function raisedShop(front,stairs,u,rise,steps,half,landing=1.42,options={}){
  const run=options.run||steps*.342,d=run+landing,anchor=front.point(u,d);
  const profile=[[0,0],[run,rise],[d+.11,rise]],counts=[steps,1];
  const rails=options.rails||[-half+.06,half-.06];
  stairs.push({x:anchor[0],z:anchor[1],a:front.a+Math.PI,anchor,half,profile});
  front.put('shopStairs',u,d,Math.PI,{half,profile,counts,rails,...options});
}

function levelFront(front,grades,width,start,end,fade=5.1){
  const anchor=front.point(front.length/2,.84);
  grades.push({x:anchor[0],z:anchor[1],a:front.a,anchor,half:width,fade,profile:[[start,0],[end,0]]});
  return anchor;
}

function detailLeninaLesnaya({model,site,grades,stairs}){
  const A=Math.PI/2,street=site(-732.2,809,-1.7685);
  const {point,car,put,poly,rect,row,poles}=street;
  const long=streetFront(site,201776861,3),sale=streetFront(site,316784333,1);
  model(201776861,{boulevard:'lantern',sill:levelFront(long,grades,53.7,-1.2,6.51),
    color:'#dbd7c8',floors:5,floorHeight:3.26,balcony:true,ends:true,flatRoof:true});
  model(201776862,{boulevard:'red',sill:point(790,-53),color:'#a2634c',floors:5,balcony:true,flatRoof:true});
  model(316784333,{boulevard:'sale',sill:levelFront(sale,grades,21.6,-2.36,5.37),
    color:'#d5bfa5',floors:1,floorHeight:4.29,flatRoof:true});
  const peach=streetFront(site,201776872,3);
  model(201776872,{boulevard:'peach',sill:levelFront(peach,grades,36.64,-1.62,4.35,6.1),color:'#bd9986',floorHeight:3.1,floors:5,
    balcony:true,balconyPaint:'#d6c6b8',flatRoof:true});
  // Three low steps from the crossing onto the higher path. The earlier
  // flight beside the emporium has a shallow central track between runs.
  for(const [u,v,width,profile,counts,track] of [
    [652.31,-11.95,3.04,[[0,0],[1.84,.51],[2.43,.51]],[3,1],false],
    [606.77,-15.08,4.35,[[0,0],[4.31,.76],[5.87,.76]],[6,1],true]
  ]){
    const anchor=point(u,v),half=width*.5;
    stairs.push({x:anchor[0],z:anchor[1],a:-1.7685+Math.PI,anchor,half,profile});
    put('shopStairs',u,v,Math.PI,{half,profile,counts,rails:[],track});
  }
  rect('pavers',604.58,-24.29,608.97,-13.02);
  // Separate staircases are essential here: the pavement runs level past
  // all five shops while their thresholds are at different heights.
  for(const [u,y,n,h,z,opts] of [[13.97,1.08,7,1.91,1.21,{rails:[1.81]}],
    [43.25,1.42,9,1.66,2.1,{open:true}],[53,1.46,9,1.25,1.26,{open:true}],
    [59.43,1.42,9,1.79,1.38],[105.52,.88,6,2.11,1.6]]){
    raisedShop(long,stairs,u,y,n,h,z,opts);
    long.rect('pavers',u-h-.25,.35,u+h+.25,9.43);
  }
  long.rect('pavers',48.1,4.23,63.9,9.33);
  long.rect('pavers',98,.05,110.02,9.68);
  long.put('drugPillar',62.8,7.36,-A);
  long.put('blueCase',107.84,1.29);
  long.put('smallBanner',108.53,14.61,-A-.39);
  poly('pavers',[650.61,-4.12],[654,-4.12],[653.72,-15.86],[650.2,-16]);
  poly('pavers',[647,-14.15],[757.9,-16.32],[757.72,-18.68],[646.54,-16.41]);
  // One drive past No.66, with bays on three sides and the rear service
  // branch staying clear right through to Rabochaya.
  poly('parking',[725.25,-5.22],[727.6,-11.4],[748.13,-11.84],[750.73,-5.5]);
  poly('parking',[750.79,-18.84],[761.49,-15.96],[767.74,-15.94],[770.56,-24.39],
    [769.68,-39.8],[758.85,-42.25],[751.26,-41],[750.71,-32.83]);
  poly('pavers',[751.23,-34.54],[753.54,-34.26],[754.62,-17.35],[749.22,-16.86]);
  poly('parking',[766.73,-5.78],[768.39,-12.47],[806.44,-13.02],[807.84,-5.75]);
  poly('pavers',[784.81,-12.47],[790.86,-12.53],[791.87,-24.91],[783.23,-24.94]);
  rect('pavers',806.17,-24.96,809.48,-17.01);
  raisedShop(sale,stairs,18.79,.784,5,3.98,2.27,{rails:[]});
  raisedShop(sale,stairs,38.39,.342,2,1.63,.88,{rails:[]});
  sale.rect('pavers',.1,.2,24.25,2.69);
  for(const [u,v,rot,c,t] of [
    [728.73,-8.69,3.21,'#818788','classic'],[731.44,-8.65,3.13,'#606567','wagon'],
    [734.42,-8.73,3.19,'#e1e1dc'],[739.26,-8.81,3.07,'#526575','van'],
    [743.84,-8.77,-.04,'#27354a','classic'],
    [754.1,-21.42,-.038,'#3c464e'],[754.16,-26.64,.046,'#ab3a36','hatch'],
    [766.53,-20.4,1.39,'#434746','jeep'],[766.73,-24.09,1.58,'#8e423a','classic'],
    [766.64,-27.09,1.56,'#908e8a'],[766.73,-30.14,1.58,'#c7c7c2'],
    [766.84,-33,1.65,'#596068','wagon'],[766.44,-38.7,-1.57,'#582d31','classic'],
    [770.63,-9.41,3.13,'#343731','hatch'],[774.32,-9.37,3.15,'#69383e','classic'],
    [780.27,-9.37,3.11,'#aa3533','classic'],[782.91,-9.48,3.16,'#c7cac9'],
    [795.51,-9.57,3.23,'#50353c','classic'],[798.42,-9.47,3.19,'#acb0ac','hatch'],
    [801.33,-9.4,3.07,'#3c423f','hatch']
  ])car(u,v,rot,c,t);
  poles([[636.28,-5.73],[665.39,-5.91],[696.2,-6.49],[726.21,-6.88],[753.01,-7.29],
    [804.74,-7.65]],0);
  for(const [u,v,h,type] of [[639.2,-19.58,6],[662.39,-9.5,4],[666.8,-11.71,7.56,1],[671,-9.36,6.3,1],
    [673.72,-20,9.91],[682,-11.6,4.51],[705.9,-9.22,5.51,1],[708,-20.16,6.3],
    [710.01,-21.51,6.33],[721.3,-21,6.52,2],[724.29,-21.71,5.49,2],[731.18,-21.1,4.9],[738.77,-22.3,4]])
    put(type===1?'fir':'tree',u,v,u*.71,{height:h,birch:type===2});
  row('bush',709.47,-22.75,734.6,-23.36,2.17);
  row('bush',661.86,-22.53,676.12,-22.89,1.59);
  detailLeninaCottages({model,site,street,grades,stairs});
  // Heading south: the white-roofed shelter is across the road, just
  // before the crossing. The narrower paved lay-by starts beyond it.
  poly('parking',[816.74,-6.03],[818.46,-9.6],[837.73,-9.66],[842.09,-6.18]);
  poly('pavers',[815.83,-9.5],[839.24,-9.5],[843.36,-6.39],[846.92,-6.37],
    [847.27,-16.23],[817.74,-16.01]);
  rect('pavers',842.07,-17.07,846.66,-9.45);
  put('newsStop',830.3,-13.19,0,{step:3.92,fenceWidth:2.55});
  raisedShop(peach,stairs,24.33,1.08,7,1.27,1.62,{rails:[1.18]});
  peach.rect('pavers',23.14,1.74,25.52,16.33);
  poly('parking',[856.7,-6.18],[861.04,-9.5],[880.75,-9.62],[881.93,-6.3]);
  rect('pavers',881.28,-17.25,884.28,-6.41);
  poly('pavers',[835.97,4.68],[837.16,7.63],[846.34,7.53],[846.11,4.62]);
  for(const [u,v,h,type] of [[818.7,-22,5],[827.2,-21.5,10],[834.51,-22,9.9],[839.36,-21.56,8.1],
    [841.57,-20.4,6.37],[849.57,-20.26,9.48],[854.72,-20.82,10.42],[861.81,-21,9.18],
    [869.31,-22.87,8.53],[875.21,-21,10.47],[881.1,-21.3,9.86],[890.9,-21.27,10.39],
    [853.28,-10.46,4.71,1],[858.26,-13.53,4.86,1],[879.46,-12.7,5.87],[886.47,-12.89,6.08,1]]){
    put(type?'fir':'tree',u,v,u*.82,{height:h});
  }
  row('bush',822.65,-27.21,841.37,-26.91,2.77);
  row('bush',850.88,-27.14,871.15,-27.22,2.47);
  put('linePole',838.92,10.01,Math.PI,{next:point(806.31,12.64)});
  poles([[816.06,-7.53],[848.98,-7.37],[878.16,-7.57],[907.55,-7.65]],0);
  // Only cars stopped against the kerb. The pair travelling in the
  // adjacent lane have different positions in successive panoramas.
  car(820.8,-8.36,-A+.012,'#b3b8c0','wedding');
  car(825.95,-8.42,-A,'#586373','wagon');
  car(831.62,-8.39,-A-.022,'#e5e6e2','hatch');
  car(864.94,-8.09,-A-.065,'#343c43','hatch');
}


function detailLeninaCottages({model,site,street,grades,stairs}){
  const {point,put,poly,rect,fence,row}=street;
  // The roof survey includes attached sheds. Give them closed gates
  // instead of the default street door, without moving the houses.
  for(const [id,front,ridge,style,wall,roof,gable,pitch,low] of [
    [-201,0,0,'gate','#47634e','#6b7b6c',0,.26,1],
    [-202,3,3,'butter','#eddaa8','#96938a',1,2.29],
    [-203,1,2,'carved','#547254','#924650',1,2.18],
    [-204,1,1,'gate','#883834','#7f6d5f',0,.31,1],
    [-205,1,2,'carved','#438160','#726469',1,2.51],
    [-206,0,0,'gate','#658575','#807b70',0,.31,1],
    [-207,3,3,'gate','#64836f','#69695d',0,.44,1],
    [-208,3,3,'mint','#76a08a','#737466',0,2.01],
    [-209,0,0,'gate','#58806f','#6c7565',0,.39,1],
    [-210,7,7,'brick','#863e31','#898577',0,1.76],
    [-211,3,3,'dormer','#a55f42','#968e80',1,2.51],
    [-212,3,0,'florist','#e3c88a','#61493e',1,2.21],
    [-213,1,1,'sky','#537fa3','#8a856d',0,1.56]
  ]){
    const flor=style==='florist',f=streetFront(site,id,front);
    const sill=flor?levelFront(f,grades,6.8,-1.23,2.83,3):f.point(f.length*.5,0);
    model(id,{front,cottage:style,sill,roof,color:wall,ridge,shape:gable?'gabled':'hipped',
      pitch,floors:1,floorHeight:flor?4.05:low?1.66:2.79});
  }
  for(const [l,b,r,f,color,h] of [
    [632,11,651,10.48,'#629284',1.33],[654.84,9.63,663.2,8.94,'#467250',1.77],
    [675.4,8.67,676.71,10.2,'#416c4d',1.9],[676.7,10.18,685.84,9.4,'#627669',.43],
    [685.76,9.02,696.44,9.11,'#82383b',1.78],[704.88,9.41,716.63,9.01,'#48816b',1.83],
    [730.31,8.16,739.87,8.17,'#7ba191',1.87],[743.83,8.13,749.33,7.99,'#8e423a',1.96],
    [749.33,7.99,757.01,7.93,'#9b9b8e',1.97],[765.12,8.17,775.87,9.87,'#a4a69e',1.81],
    [776.12,9.87,776.41,16.01,'#a6a69c',1.8],[790.96,15.7,797.69,15.62,'#486657',1.99],
    [797.69,15.62,817.6,14.01,'#aca594',1.77],[817.6,14.01,823.27,12.76,'#527ba1',1.78]
  ])fence('yardPanel',l,b,r,f,{color,height:h,fenceWidth:.087});
  const overhead=[[637,8.06],[667.09,8.13],[690.4,7.79],[718.06,7.4],[742.36,7.25],[768.53,7.33],[806.31,12.64]];
  for(const [i,[u,v]] of overhead.entries()){
    put('linePole',u,v,Math.PI,{next:overhead[i+1]&&point(...overhead[i+1])});
  }
  poly('pavers',[657,5.6],[773.04,4.78],[773.81,7.66],[657,7.77]);
  poly('pavers',[775.44,4.03],[792.95,3.83],[792.81,16.79],[776.22,15.57],[773.56,7.65]);
  rect('pavers',791,4.15,815.2,8.47);
  poly('flowers',[793.05,9.21],[810.4,9.01],[815.24,10.01],[813.83,13.43],[795.93,15.16],[792.93,12.74]);
  row('bush',794.45,9.45,812.92,9.24,1.11,{height:.51});
  for(const u of [796,798.15,800.21,802.37,804.61,806.78,808.93,811.04,813.38])
    put('fir',u,11.02,u*.61,{height:1.04+.18*Math.cos(u*2)});
  for(const [u,v,h,birch] of [[648,20.36,10],[667.4,28.76,9],[708.77,14.9,5.55],[718.46,8.43,3.24],
    [737.04,7.72,7.28],[739.47,7.39,6.62],[756.5,8.71,3.23],[774.11,7.48,10.99,true],[803,19.36,9.4,true],
    [809.3,19.04,4.98],[812.44,16.92,7.13]])
    put('tree',u,v,u*.82,{height:h,birch});
  row('tree',669,42,798,37,8.96,{height:9.51,willow:true});
  put('bush',761.22,7.67);put('bush',764.21,7.54);
}

function drawBoulevardProp(B,F,o,q){
  const {plane,box,post,p}=F;
  if(o.kind==='newsStop'){
    drawNewsStop(B,F,q);
    return true;
  }
  if(o.kind==='yardPanel'){
    const {color,height:h,step:w}=o;
    box(0,-.17,0,w+.022,h+.15,.085,color);
    post(-w/2,-.12,0,.063,h+.22,'#616659');
    box(0,h-.065,0,w,.083,.119,'#63645c');
    if(q>1)for(let k=1;k<11;k++)plane(w*(k/11-.5),-.09,.048,.019,h,color,'',.63);
    return true;
  }
  if(o.kind==='linePole'){
    post(0,-.19,0,.134,6.95,'#938c7f',.088);
    post(0,0,0,.145,1.11,'#e7e5d8',.122);
    box(0,6.24,0,.84,.082,.08,'#464341');
    if(q&&o.next)for(const d of [-.25,.25])
      B.wire(p(d,6.34),[o.next[0],p(0,6.39)[1],o.next[1]],.68,.016);
    return true;
  }
  if(o.kind==='blueCase'){
    box(0,0,0,.69,1.83,.41,'#234987');box(0,1.82,0,.78,.08,.51,'#2d5697');
    plane(0,1.44,.221,.28,.13,'#c7c9cd');
    return true;
  }
  if(o.kind==='drugPillar'){
    box(0,-.13,0,.42,2.03,.41,'#14825e');
    for(let i=0;i<4;i++){
      const side=B.frame(...p(0,0),F.a+i*Math.PI/2);
      for(const [w,h] of [[.28,.074],[.076,.28]])side.plane(0,1.66-h/2,.217,w,h,'#e3eadc');
      for(let j=0;j<7;j++)side.plane(0,1.34-j*.18,.215,.11,.11,'#a5cfbb');
    }
    return true;
  }
  if(o.kind==='smallBanner'){
    for(const x of [-.75,.75]){
      post(x,0,0,.031,1.77,'#32332f');
      for(const d of [-1,1])B.rod(p(x,.59),p(x,0,d*.54),.031,'#32332f');
    }
    box(0,.76,0,1.84,.89,.053,'#41362e');plane(0,1.28,.031,1.79,.22,'#90413c');
    plane(0,1.07,.031,1.65,.108,'#dbb659');plane(0,.86,.031,1.76,.115,'#dcdac0');
    return true;
  }
  return false;
}


function drawLeninaCottage(B,F,i,L,H,bottom,q,m){
  const {p,box,plane}=F,R=L*.5,style=m.cottage,main=i===m.front;
  const green=style==='carved'||style==='mint',sill=style==='butter'?'#774b3f':green?'#655457':'#753c31';
  const trim=style==='dormer'?'#aacbd0':'#efe8d6';
  if(style==='gate'){
    plane(0,bottom,.031,L,H-bottom,m.color);
    if(main){
      plane(0,.04,.052,L-.14,H-.24,m.color,'',.83);
      box(0,.02,.08,.063,H-.16,.05,'#504941');
      for(const x of [-R+.1,R-.1])box(x,.05,.077,.089,H-.11,.104,'#645a53');
    }
    return true;
  }
  if(style==='florist')return drawCamellia(B,F,i,L,H,bottom,q);
  const wood=style==='butter'||style==='sky';
  plane(0,bottom,.041,L,.58-bottom,sill);
  plane(0,.58,.046,L,H-.72,m.color,q>1&&!wood?'brick':'');
  if(q>1&&wood)for(let k=1;k<16;k++)plane(0,.58+k*.16,.05,L,.015,m.color,'',.66);
  for(const x of [-R+.09,R-.09])box(x,.02,.049,.18,H-.04,.104,green?trim:wood?sill:m.color);
  if(green&&main&&m.shape==='gabled'){
    const face=m.roof==='#924650'?'#e4d8c0':'#593932';
    B.tri(p(-R,H-.015,.079),p(R,H-.015,.079),p(0,H+m.pitch,.079),face,.92);
    for(const d of [-1,1])B.rod(p(0,H+m.pitch,.1),p(d*(R+.07),H,.1),.072,trim);
    box(0,H-.104,.08,L,.154,.14,trim);
  }
  if(style==='dormer'&&main){
    const w=2.84;
    box(0,H-.46,-1.02,w,1.96,2.52,'#447687');
    B.tri(p(-w/2,H+1.5,.251),p(w/2,H+1.5,.251),p(0,H+2.32,.251),'#785948',.72);
    for(const d of [-1,1]){
      B.quad(p(d*1.72,H+1.48,.57),p(0,H+2.37,.57),p(0,H+2.37,-2.61),p(d*1.72,H+1.48,-2.61),m.roof,'',d>0?1:.76);
      B.rod(p(d*1.72,H+1.48,.57),p(0,H+2.37,.57),.084,'#565552');
    }
    for(let n=0;n<11;n++)plane(0,H-.4+n*.162,.248,w-.03,.021,'#3b5860');
    plane(0,H+.05,.292,.98,1.09,'white','window1');
  }
  const n=main?style==='butter'?5:style==='sky'?2:3:L<3.36?0:Math.min(3,Math.max(1,Math.floor(L/3.3)));
  if(main&&style==='butter'&&q)box(0,H-.127,.085,L,.155,.205,'#744837');
  for(let j=0;j<n;j++){
    const x=(j-(n-1)*.5)*Math.min(2.61,(L-.78)/n),w=Math.min(1.19,(L-.45)/n*.684);
    plane(x,1.02,.087,w,1.46,'white','window'+((j+2*i)%6));
    if(q){
      box(x,.963,.107,w+.19,.091,.175,trim);
      if(green){
        for(const d of [-1,1])box(x+w*.51*d,.981,.095,.086,1.63,.105,trim);
        box(x,2.46,.104,w+.248,.093,.132,trim);
        box(x,2.56,.126,w+.39,.079,.173,trim);
        if(q>1)for(const d of [-1,1])box(x+w*.52*d,2.362,.137,.126,.135,.11,trim);
      }
    }
  }
  return true;
}

function drawCamellia(B,F,i,L,H,bottom,q){
  const {plane,box}=F,R=L*.5,main=i===3,side=i===2;
  if(!main&&!side)return false;
  const dark='#482d26',gold='#eabc49';
  plane(0,bottom,.044,L,.51-bottom,dark);
  const entrance=main?-R+1.28:R-1.19;
  const glass=(u,y,w,h)=>{
    box(u,y,.065,w,h,.134,'#38241e');
    plane(u,y+.085,.14,w-.13,h-.17,'#473738','',.9);
    plane(u,y+h*.54,.147,w-.16,h*.38,'#544947');
    box(u,y,.159,.059,h,.043,dark);box(u,y+h*.54,.16,w,.047,.05,dark);
    if(q)for(let j=0;j<4;j++){
      const x=u+(j-1.5)*w*.19;
      box(x,y+.164,.158,.22,.21,.062,'#9b7955');
      F.disk(x,y+.48,.162,.132,j%2?'#96514b':'#6e763d',.95,6);
    }
  };
  if(main){
    glass(-1.78,1.04,2.61,2.04);
    box(2.29,.032,.074,3.54,3.08,.152,dark);
    if(q>1)for(let n=0;n<31;n++)plane(2.29,.15+n*.091,.156,3.38,.026,'#60483e');
    plane(-1.77,3.19,.084,3.19,.54,'white','Камелия');
    const {p}=F;
    for(let i=0;i<3;i++){
      const x=-2.64+.81*i;
      B.rod(p(x-.12,3.76,.112),p(x,4.35,.112),.046,'#7c8749');
      F.disk(x,4.25,.126,.31,i===1?'#ffe5b4':'#ede7d3');
    }
    for(const d of [-3.35,-.18])plane(d,.7,.089,.37,2.32,gold);
  }else{
    for(const u of [-2.84,-.64,1.61])glass(u,.96,1.59,2.1);
    plane(-.54,3.23,.116,5.74,.81,'white','Камелия');
    plane(-.54,2.98,.123,3.81,.27,'white','САЛОН ЦВЕТОВ');
  }
  const width=main?2.36:2.14;
  box(entrance,.032,.108,width,H-.03,.274,dark);
  plane(entrance,2.82,.255,width-.2,H-2.85,'#504645');
  if(main)plane(entrance,.422,.262,1.7,2.38,'#815e49','door');
  else plane(entrance,.51,.255,width-.28,2.21,'#362c2a');
  for(const j of [1.01,2.66,3.67])box(entrance,j,.264,width,.095,.069,dark);
  box(entrance,2.77,.265,.123,H-2.77,.067,dark);
  if(main)for(let j=0;j<3;j++)box(entrance,.011,.64-.156*j,3.26-.29*j,.141*(j+1),1.53-.31*j,'#82635b');
  return true;
}


// Separate glazed recesses and projecting balconies. The window rhythm
// continues across a shop even where its lower entrance is off-centre.
function apartmentGallery(F,x,y,w,k,q,depth,paint,seed){
  const {box,plane}=F;
  const front=depth+.14,n=Math.max(2,Math.round(w/.84)),choice=Math.abs(seed*7+3*k+Math.round(w*10));
  const frame=['#cdcac0','#827567','#e9e9de','#c4c6bf','#e3e1d7'][choice%5];
  const tint=['#999388','#ababa1',paint,'#b3b0a5',paint,'#b5aea0'][choice%6];
  if(!q){
    plane(x,y,.19,w,2.77,'#8e9490','window'+choice%6,.86);return;
  }
  box(x,y,front*.51,w,.86,front,tint);
  box(x,y+.86,front*.41,w,1.81,front*.89,'#626565');
  box(x,y+2.67,front*.5,w+.08,.14,front+.23,paint);
  plane(x,y-.05,front+.031,w,.09,'#504c44');
  const recess=(choice%9===6)&&depth>.53;
  if(recess){
    plane(x,y+.92,front*.88,w-.38,1.68,'#7f7971','window2',.7);
    for(const d of [-1,1])box(x+d*(w*.5-.041),y+.86,front,.088,1.91,.094,paint);
  }else if(q===1)plane(x,y+.89,front,w,1.75,frame,'window'+choice%6,.92);
  else{
    for(let i=0;i<n;i++){
      const u=x+(i+.5-n/2)*w/n,t=i+choice;
      plane(u,y+.885,front,w/n,1.82,t%4===0?'#697679':t%5===1?'#465357':'#536368');
      plane(u-w/n*.5+.013,y+.884,front+.023,.058,1.826,frame);
      if(t%7===1)plane(u,y+.927,front+.02,w/n-.111,.73,'#aeada3');
    }
    plane(x,y+2.33,front+.034,w,.062,frame);
    if(k%2===1)for(let l=0;l<6;l++)plane(x,y+.111+l*.12,front+.027,w,.016,'#706c67');
    box(x,y+.81,front,w+.067,.075,.17,frame);
  }
}
function drawBoulevardFace(B,F,i,L,H,bottom,q,m){
  const {plane,box}=F,R=L*.5;
  if(m.boulevard==='sale')return drawDiscountShop(B,F,i,L,H,bottom,q);
  const old=m.boulevard==='lantern',red=m.boulevard==='red';
  const face=old||!red?3:1;
  if(old&&i===2){
    for(let n=0;n<5;n++)plane(-R+1.23,1.31+n*3.06,.07,.87,1.37,'white','window1');
    return true;
  }
  if(i!==face&&L>16)return false;
  const base=old?'#813e33':red?'#845a4e':'#9d573e';
  const top=old?1.13:red?.84:.99;
  plane(0,bottom,.056,L,top-bottom,base);
  const count=Math.ceil(L/4.61);
  for(let n=0;n<count;n++)plane(-R+(n+.5)*L/count,top,.06,L/count,H-top-.18,m.color,(old||red)&&q>1?'brick':'');
  if(q&&old){
    for(let n=1;n<L/3.37;n++){
      const x=-R+1.58+3.35*(n-1);
      for(const d of [-1,1])plane(x+d*.215,H-.39,.079,.26,.148,'#a3614a');
      plane(x,H-.546,.081,.217,.151,'#a3614a');
    }
  }
  if(!red&&!old){
    for(let k=0;k<5;k++)plane(0,.97+k*3.01,.077,L,.045,'#78695c');
    const sections=Math.max(1,Math.round(L/3.18));
    for(let j=1;j<sections;j++)plane(-R+j*L/sections,.98,.08,.033,H-1.11,'#817062');
    plane(0,top,.074,L,.86,'#ab794d');
  }
  if(i!==face){
    if(old&&i===4){
      box(-1.91,.07,.184,8.48,3.54,.56,'#e1e3df');
      plane(-1.91,.09,.482,8.53,.81,'#527798');
      plane(-1.91,3.08,.487,8.63,.589,'#244577');
      plane(-1.65,.91,.49,1.69,2.18,'#1c355a','door');
      box(-1.62,2.96,1.04,3.36,.18,2.22,'#224a7e');
    }else if(red&&L>9){
      for(const d of [-1,1])for(let n=0;n<5;n++)plane(d*3.77,1.02+2.98*n,.092,1.66,1.57,'white','window'+n);
    }else if(!old&&!red&&i===2){
      plane(1.37,0,.106,1.54,2.41,'#184676');
      plane(1.37,2.28,.117,1.54,.29,'#31598b');
      plane(2.42,3.02,.11,.73,.291,'#2b4983');
    }
    return true;
  }
  if(old){
    // Left-hand loggias begin above the red plinth at the very corner.
    const bays=[[3.02,5.62,.21],[8.94,5.76,.21],[13,0],[16.27,3.18,1.03],[19.17,0],
      [22.91,4.25,.25],[27.49,4.37,.25],[31.25,3,1.0],[34.36,0],[37.34,0],[40.07,0],[43.34,3.27,.99],
      [46.81,0],[49.58,0],[52.54,0],[55.49,0],[58.11,0],[61.23,3.32,1.12],[65.4,4.51,.19],[70.3,4.88,.18],
      [74.32,2.69,1.17],[77.16,0],[80.01,0],[82.86,0],[85.84,0],[89.23,3.03,1.1],
      [93.78,5.23,.23],[99.16,5.29,.19],[103.74,2.97,1.22],[106.86,0]];
    for(const [j,[u,w,d]] of bays.entries())for(let k=0;k<5;k++){
      if(!k&&((u>=12&&u<21)||u>=40&&u<66||u>97))continue;
      const x=u-R,y=1.09+3.013*k;
      if(w)apartmentGallery(F,x,y,w,k,q,d,'#afa99f',j);
      else{
        const wide=j%3===0;
        plane(x,y+.32,.106,wide?1.86:1.26,1.66,'white','window'+((j+7*k)%6));
        if(q>1&&k&&(j*5+k)%14===3)plane(x-.91,y+.79,.12,.58,.52,'white','ac');
      }
    }
    for(const x of [-R+.16,-R+5.88])for(let k=0;k<14;k++)
      plane(x,.96+.995*k,.63,.286,.24,'#a5563a');
    drawLenina66(B,F,R,bottom,q);
    return true;
  }
  const spans=red?13:24,spacing=L/spans;
  for(let j=0;j<spans;j++){
    const x=(j+.5-spans*.5)*spacing;
    for(let k=0;k<5;k++){
      const y=top+k*(red?2.894:2.99);
      const balcony=red?j%3===1:(j===0||j===23||j%6===1||j%6===2);
      if(!red&&k===0&&(j===7||j===8)){
        if(j===7){
          const u=24.33-R;
          box(u,.04,.48,5.89,3.54,1.14,'#968c7e');
          plane(u,1.048,1.063,1.82,2.31,'#454640');
          plane(u,1.08,1.073,1.67,2.23,'#858076','door');
          box(u+.09,1.85,1.129,.048,.42,.071,'#afa496');
          plane(u-1.94,1.68,1.08,1.41,1.44,'white','window0');
          box(u,3.33,.75,6.05,.51,1.61,'#beb6a5');
          plane(u,3.407,1.574,4.49,.409,'white','СТРОИТЕЛЬНЫЙ МИР');
        }
        continue;
      }
      if(balcony&&k){
        apartmentGallery(F,x,y,spacing*(red?.91:.968),k,q,red?.75:1.03,red?'#b68e78':'#c6af94',j);
        if(!red&&q){
          for(let n=0;n<10;n++){
            const l=Math.PI*n/10,r=l+Math.PI/10;
            B.tri(F.p(x,y+.824,1.244),F.p(x-1.16*Math.cos(l),y+.824-.73*Math.sin(l),1.244),
              F.p(x-1.16*Math.cos(r),y+.824-.73*Math.sin(r),1.244),k%2&&j%3?'#ac6452':'#cf9870',.95);
          }
        }
      }
      else{
        plane(x,y+.17,.118,red?1.98:1.51,1.53,'white','window'+((j+3*k)%6));
        if(q>1&&(j*2+9*k)%13===1)plane(x+1.02,y+.27,.14,.574,.51,'white','ac');
      }
    }
  }
  return true;
}


function drawLenina66(B,F,R,bottom,q){
  const at=(u)=>B.frame(...F.p(u-R,0),F.a);
  const lab=at(13.97),fern='#306351',wine='#5b382e';
  lab.box(2.84,bottom,.21,9.08,1.08-bottom,.39,'#844738');
  lab.box(2.84,1.08,.16,9.1,2.52,.38,'#efe8d8');
  lab.plane(0,1.09,.371,1.85,2.21,'white','door');
  lab.box(2.84,3.54,.373,9.35,.61,.831,'#354874');
  lab.plane(.972,3.563,.805,1.961,.565,'white','БИОМЕД');
  lab.plane(4.767,3.557,.807,5.64,.567,'white','МЕДИЦИНСКИЕ АНАЛИЗЫ');
  for(const u of [2.83,5.96]){
    lab.plane(u,1.16,.362,2.52,2.21,'#c7c7c3');
    if(q){
      lab.disk(u-.639,2.46,.372,.345,'#aa8c79');
      for(let j=0;j<7;j++)lab.plane(u+.356,1.59+j*.209,.382,1.24,.043,'#797982');
    }
  }
  const trip=at(43.25);
  trip.box(0,1.41,.84,4.55,2.29,1.83,'#61615e');
  trip.plane(0,1.44,1.762,1.56,2.16,'#e1e3df','door');
  for(const d of [-1,1]){
    trip.plane(1.51*d,1.49,1.774,1.4,2.08,'#374244');
    if(q)for(let k=0;k<8;k++)trip.plane(d*1.516,1.81+k*.199,1.794,1.07,.046,'#cfc9b9');
    trip.post(2.13*d,-.051,1.67,.076,1.54,'#777670');
  }
  trip.box(0,3.671,1.09,4.74,.578,2.23,'#8f9090');
  trip.plane(-1.09,3.67,2.218,1.93,.55,'white','ВОЯЖ');
  trip.plane(1.08,3.67,2.218,2.41,.55,'white','ГАЛЕРЕЯ ПУТЕШЕСТВИЙ');
  const door=at(53);
  door.plane(-2.01,bottom,.13,11.02,1.43-bottom,wine);
  door.plane(-2.01,1.391,.11,11.03,2.54,'#dfd0c3');
  door.plane(-2.01,3.62,.124,11.07,.46,wine);
  for(const u of [-5.64,-2.62,2.46])door.plane(u,1.83,.141,1.21,1.4,u===-5.64?'#f4efe5':'#54413b',u===-5.64?'window1':'');
  door.plane(0,1.47,.155,1.38,2.14,'#754a3b','door');
  door.box(0,3.54,.705,2.78,.601,1.64,wine);
  for(const d of [-1,1])door.box(d*1.12,1.4,1.25,.148,2.28,.149,wine);
  const drug=at(59.43);
  drug.box(.368,bottom,.583,6.42,1.41-bottom,1.32,'#344e41');
  drug.box(.368,1.41,.562,6.42,2.39,1.2,'#dde0d8');
  drug.plane(0,1.45,1.177,1.63,2.21,'#b4ecd2','door');
  for(const u of [-1.77,1.74,2.92]){
    drug.plane(u,1.52,1.201,1.112,2.04,fern);
    drug.plane(u,1.89,1.216,1.13,.061,'#e6e5dd');
  }
  drug.box(.34,3.75,.722,6.55,.628,1.72,'#e8e7de');
  drug.plane(0,3.755,1.59,3.98,.609,'white','Аптека');
  drug.plane(2.94,4.02,1.597,.33,.083,fern);drug.plane(2.94,3.9,1.598,.084,.331,fern);
  const law=at(105.52);
  law.box(-1.666,bottom,.392,9.42,.97-bottom,.86,'#45627d');
  law.box(-1.66,.97,.262,9.46,2.32,.66,'#e7e5df');
  law.box(-1.67,3.16,.345,9.47,.53,.868,'#22416f');
  law.box(0,.89,.54,3.91,2.51,1.28,'#718399');
  law.plane(.05,.926,1.199,2.18,2.32,'#194673');
  law.plane(.05,.93,1.208,.043,2.315,'#506384');
  law.plane(-4.052,3.196,.795,4.51,.49,'white','АГЕНТСТВО НЕДВИЖИМОСТИ');
  law.box(0,3.23,.936,4.78,.68,2.07,'#243e72');
  law.plane(0,3.54,1.995,4.64,.327,'white','ЮРИДИЧЕСКИЙ ЦЕНТР');
  law.plane(0,3.255,1.99,4.66,.301,'white','ПРОФЕССИОНАЛ');
  if(q)for(const d of [-5.91,-4.01,-2.13])law.box(d,.896,.632,.058,2.21,.117,'#b9bdbe');
}

function drawDiscountShop(B,F,i,L,H,bottom,q){
  const {p,box,plane,post}=F,R=L*.5,dark='#473d38',cream='#d0bfa5';
  plane(0,bottom,.046,L,.53-bottom,'#725444');
  plane(0,.51,.051,L,H-.55,cream);
  box(0,H-.57,.193,L+.33,.72,.56,dark);
  if(q)for(let j=1;j<L/1.03;j++)plane(j*1.03-R,.54,.054,.021,H-.96,'#998977');
  if(i===2||i===3)return true;
  if(i===0){
    for(const x of [-3.23,.27,3.82])plane(x,1.42,.063,1.82,1.73,'white','window4');
    box(1.4,3.42,.214,1.2,.51,.59,'#bebeb5');
    plane(1.4,3.427,.515,1.19,.505,'white','ac');
    return true;
  }
  const edge=-R+1.79,mid=-R+18.79;
  box(edge,0,1.13,.61,4.689,.58,'#b69a76');
  box(edge+.61,4.06,.617,4.02,1.41,2.44,dark);
  box(edge+.61,4.317,1.49,2.41,.695,.77,cream);
  for(let n=0;n<3;n++)box(edge+.2,1.16+n,1.16,3.17,.169,.41,'#ac8e68');
  const colors=['#bb5558','#6b9b81','#387596','#b69153','#6694a3','#c27274'];
  for(const u of [4.1,26.76]){
    const x=-R+u;
    B.quad(p(x,.59,.131),p(x+1.17,.59,.131),p(x+2.01,4.32,.131),p(x,4.32,.131),dark);
  }
  for(const [left,n] of [[6,6],[22.51,3]]){
    const w=1.38;
    for(let k=0;k<n;k++){
      const x=-R+left+(k+.5)*w;
      plane(x,.769,.183,w,3.332,'#eee8df');
      for(let t=0;t<3;t++){
        const c=colors[(k+5*t)%colors.length];
        plane(x,.838+t*1.08,.198,w-.099,.992,c);
        if(q>1)for(let z=0;z<3;z++)plane(x,1.03+t*1.08+.237*z,.209,z===0?.81:.59,.091,'#e4d8c8');
      }
    }
  }
  plane(mid,.75,.104,8.35,3.41,'#e1ded1');
  plane(mid,.77,.13,2.45,2.7,'white','door');
  plane(mid,3.14,.176,8.3,.74,'white','ТОВАРЫ ПО ОПТОВЫМ ЦЕНАМ');
  // Shallow curved canopy over the two cylindrical columns.
  for(const d of [-1,1])post(mid+d*2.15,.751,1.94,.258,3.36,'#eee6d4',.24,10);
  const rim=t=>p(mid+4.35*Math.sin(t),4.09,.571+2.64*Math.cos(t));
  for(let j=0;j<16;j++){
    const a=rim((j/8-1)*Math.PI/2),b=rim(((j+1)/8-1)*Math.PI/2);
    const up=(v,h)=>[v[0],v[1]+h,v[2]];
    B.quad(a,b,up(b,1.26),up(a,1.26),'#e9dfce');
    B.quad(up(a,1.26),up(b,1.26),up(b,1.47),up(a,1.47),'#a58a4d');
    B.tri(up(a,1.47),up(b,1.47),p(mid,5.56,0),'#856e5c',1);
    B.tri(a,b,p(mid,4.09,0),'#a89c83',.61);
  }
  plane(mid,4.29,3.23,6.43,.88,'white','РАСПРОДАЖА',1.14);
  for(let k=0;k<4;k++)plane(-R+29.75+1.46*k,1.24,.096,1.439,1.97,'white','window4');
  const x=-R+38.39;
  plane(x,.36,.15,1.561,2.26,'white','door');
  box(x,2.54,.43,2.33,.81,1.05,'#b59d57');
  plane(x,2.55,.978,2.28,.779,'white','Мир Пива');
  box(x-1.42,0,.62,.365,.519,.36,'#446855');
  return true;
}

// A small shop under a barrel vault with an open waiting bay on each side.
function drawNewsStop(B,F,q){
  const {p,box,plane,post}=F,white='#d4d4cb',blue='#1e5d87',metal='#72777c';
  const base=p;
  for(const side of [-1,1]){
    for(const z of [-1.22,1.28])post(side*5.61,-.18,z,.079,2.77,blue);
    box(side*3.86,.02,-1.15,3.54,1.68,.084,white);
    for(const x of [2.67,4.81])post(side*x,-.05,-.76,.062,.5,blue);
    box(side*3.79,.44,-.75,3.08,.111,.52,blue);
    if(q>1)for(let k=0;k<23;k++){
      const u=side*(2.15+k*.151);
      plane(u,.07,-1.101,.012,1.58,'#888886');
    }
    const Q=(u,k)=>base(u,2.54+.712*Math.sin(k*Math.PI/12),1.48-k*2.88/12);
    for(let k=0;k<12;k++){
      B.quad(Q(side*1.94,k),Q(side*5.89,k),Q(side*5.89,k+1),Q(side*1.94,k+1),metal,'',.85+.22*Math.sin(k/4));
      B.tri(Q(side*5.89,0),Q(side*5.89,k),Q(side*5.89,k+1),white,.94);
    }
    box(side*3.87,2.49,1.465,4.1,.092,.07,blue);
  }
  for(let k=0;k<16;k++){
    const Q=(i,z)=>base(2.04*Math.cos(i*Math.PI/16),2.55+1.42*Math.sin(i*Math.PI/16),z);
    B.quad(Q(k,1.56),Q(k,-1.43),Q(k+1,-1.43),Q(k+1,1.56),metal,'',.81+.21*Math.sin(k*.2));
    for(const z of [1.56,-1.43])
      B.tri(p(0,2.54,z),Q(k,z),Q(k+1,z),white,.97);
  }
  box(0,-.14,-.035,3.93,2.74,2.58,white);
  box(0,2.49,1.376,4.12,.154,.426,blue);
  plane(0,.84,1.264,3.76,1.461,blue);
  for(let j=0;j<4;j++){
    const x=(j-1.5)*.906;
    plane(x,.91,1.28,.815,1.325,'#2d4458');
    for(let k=0;k<3;k++){
      plane(x,.915+.431*k,1.296,.84,.042,blue);
      if(q>1)for(let t=0;t<5;t++){
        const color=['#b16641','#ccc1a0','#849d9c','#7e2824','#d8cda7'][(j*3+k*4+t+t*k)%5];
        plane(x+(t-2)*.154,.961+.431*k,1.31,.126,.284,color);
      }
    }
  }
  box(0,.778,1.397,1.5,.095,.47,blue);
  if(q)for(const d of [-1,1]){
    const end=B.frame(...p(0,0),F.a+d*Math.PI/2);
    end.plane(0,.91,1.98,1.87,1.44,blue);
    end.plane(0,.967,1.99,1.72,1.324,'#bacbd4','window5');
    for(let i=0;i<5;i++)end.plane(-.55+i*.28,1.037,2.01,.266,.43,i%2?'#976346':'#c3ba9a');
  }
  F.disk(0,2.99,1.588,.39,blue,1,16);F.disk(0,2.99,1.601,.325,'#e0c369',1,16);
  plane(0,2.917,1.615,.412,.12,blue);
}
