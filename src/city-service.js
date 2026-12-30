'use strict';

// The double entrance immediately west of Titov Bor. Work in a second
// frame parallel to the shopfront, so the two rows of vehicles and the
// kerb-free access roads keep their different bearings.
function detailBorService({site,grades,model,patches}){
  const A=Math.PI/2,streetAngle=-2.972894656329236;
  const mo=site(-952.63,2043.49,streetAngle),a=streetAngle+.221;
  const yard=site(...mo.point(1259,129.1),a);
  const {point,car,put,row,fence}=yard;
  const [x,z]=point(0,0),finish={service:true,x,z,a};
  const apron=(...pts)=>patches.push(['gravel',pts.flatMap(([u,v])=>point(u,v)),finish]);
  function pad(u,v,half,fade,profile,anchor,angle=a){
    const [x,z]=point(u,v);
    grades.push({x,z,a:angle,half,fade,profile,anchor:point(...anchor)});
  }
  // The concrete footing and the change to compacted, rutted ground.
  // Leave the forecourt tilted a little towards the garage for drainage.
  pad(17,-17,24.53,9.78,[[-15,.634],[9,-.38],[20,-.57],[29,-.57]],[16,-17.82],a+.372);
  pad(10.24,2.4,11.86,7.64,[[-4,.16],[0,0],[12,0]],[11.74,-2.35]);
  pad(48.54,0,8.38,7.04,[[-20,.81],[-7,.28],[4,.28]],[42.91,-8.51]);
  pad(51.24,0,7.22,5.04,[[-76.15,0],[-60.34,-.03],[-58.26,-.1]],[52.3,-68.62]);
  const brick='#a85538',silicate='#d9d4c2';
  const style=(id,service,floors,floorHeight,u,v,color,roof,extra={})=>model(id,{
    service,floors,floorHeight,sill:point(u,v),color,roof,noChimney:true,...extra});
  style(-367,'redShop',2,3.126,6.51,.01,brick,'#516b57',{pitch:3.37});
  style(-368,'shopBay',2,3.071,17.55,.97,brick,'#534f46',{flatRoof:true});
  style(-369,'lowBay',1,2.52,42.15,-6.77,'#ae694d','#918d7d',{shape:'gabled',ridge:0,pitch:1.923});
  style(-370,'greenGarage',1,2.54,52.61,-7.21,'#ad684b','#918d80',{shape:'gabled',ridge:0,pitch:1.46});
  style(-371,'fourLights',1,2.437,73.64,-3.88,'#a8664a','#908f87',{shape:'gabled',ridge:1,pitch:2.012});
  style(-372,'whiteGable',2,3.037,50.7,-63.9,silicate,'#869198',{shape:'gabled',ridge:1,pitch:3.15});
  style(-373,'diamonds',1,4.83,50,-61,silicate,'#8e999c',{flatRoof:true});

  // Keep the triangle of grass between the lanes and the unsealed shoulder.
  apron([-8.23,-4.41],[13.53,-3.61],[14.59,.66],[21.98,.61],[23.43,-3.3],
    [28.48,-4.11],[38.83,-7.33],[46.09,-7.11],[46.38,-12.1],[42.64,-17.1],
    [42.44,-22.33],[49.27,-25.1],[55.03,-26.44],[60.43,-27.76],[71.35,-30.01],
    [69.26,-32.79],[51.43,-29.94],[40.07,-27.24],[37.05,-28.61],[34.48,-35.13],
    [26.17,-37.67],[15.48,-38.9],[9.37,-37.71],[2.98,-35.64],[-1.85,-31.12],
    [-2.46,-24.83],[-6.05,-21.03],[-7.68,-13.6]);
  apron([25.92,-37.53],[30.13,-40.17],[32.09,-44.45],[32.47,-52.7],
    [41.39,-47.34],[38.42,-41.65],[38.03,-35.93],[39.24,-32.01],[42.61,-30.37],
    [49.73,-29.31],[34.99,-26.13]);
  apron([37.73,-49.39],[45.13,-43.65],[52.21,-39.62],[56.83,-37.19],
    [62.74,-34.42],[76.15,-32.02],[76.36,-29.29],[64.37,-28.8],[58.11,-31.57],
    [52.29,-35.81],[46.54,-39.35],[42.26,-42.31],[37.85,-43.34]);
  apron([39.43,-8.19],[46.56,-8.47],[48.28,-6.79],[56.48,-7.7],
    [54.21,-10.51],[49.67,-12.7],[42.31,-13.41]);
  for(const [u,v,w,d] of [[37.16,-46.41,2.54,1.37],[32.31,-42.98,1.19,.47],[37.56,-39.55,.76,1.49],[42.53,-42.99,1.89,.59],
    [48.41,-38.17,2.13,.63],[56.16,-34.45,.84,.29],[24.05,-24.15,2.11,.76],
    [18.6,-29.66,1.17,.54],[7.38,-22.89,.78,.85],[4.51,-18.54,1.27,.76],
    [20.17,-34.82,1.21,.39],[13.67,-34.33,1.95,.49],[31.27,-30.41,.7,.62]]){
    yard.rect('puddle',u-w,v-d,u+w,v+d);
  }

  // The silver saloon is being serviced. It faces the road, unlike the
  // other three cars along the brick wall, whose tail lamps are visible.
  for(const [u,v,b,color,shape] of [
    [-2.82,-6.72,.079,'#c7c1af','classic'],[1.21,-6.93,Math.PI-.06,'#dcdeda','saloon'],
    [5.93,-6.81,.035,'#858d90','saloon'],[10.34,-6.66,-.156,'#2e3c61','hatch'],
    [36.59,-12.39,.14,'#939a99','classic'],[32.86,-13.28,.115,'#33595a','saloon'],
    [29.59,-19.54,1.043,'#dedfd9','saloon'],[23.88,-21.41,-1.333,'#b4b8bc','hatch']
  ])car(u,v,b,color,shape,{raisedHood:u===1.21});
  car(17.67,-20.56,.379,'#9b3038','sleeper',{l:18.97,w:2.51,h:3.98});

  const wall=(l,b,r,f,options={})=>fence('svcWall',l,b,r,f,{fenceWidth:.231,...options});
  const barrier=(u,v,U,V,paint,options={})=>fence('svcSheet',u,v,U,V,{paint,fenceWidth:.091,...options});
  wall(-6.19,-3.76,3.06,-3.76);
  wall(4.21,-3.76,14.61,-3.76);
  wall(22.36,-3.76,28.87,-3.76);
  wall(28.87,-3.76,38.39,-6.96);
  wall(-6.19,-3.76,-6.19,7.86);
  barrier(-6.19,-3.77,-8.28,-15.58,'#6a5046');
  barrier(3.06,-3.77,4.21,-3.77,'#315a58',{wicket:true});
  // The sliding doors are pushed back, with an opening into the bay.
  barrier(14.61,-3.76,14.93,.55,'#304d48',{tall:true});
  barrier(22.36,-3.76,22.07,.54,'#304d48',{tall:true});
  put('svcSign',10.71,-4.082,Math.PI,{label:'ШИНОМОНТАЖ',width:4.71});
  put('svcSign',33.41,-5.624,Math.PI+.324,{label:'АВТОСЕРВИС',width:4.16});
  barrier(46.14,-6.94,48.91,-7.52,'#787973');
  barrier(56.48,-7.48,62.98,-7.29,'#969895');
  barrier(62.98,-7.29,66.58,-7.12,'#40615d');
  barrier(66.58,-7.12,78.88,-7.12,'#a09f92',{short:true});
  barrier(78.88,-7.12,82.64,-7.15,'#2e5d60');
  barrier(82.64,-7.15,88.37,-7.47,'#898b86');

  // Across the street the garden follows the bend. Its gate does not
  // face the workshop gate. It looks down the first driveway.
  const garden=(l,b,r,f)=>mo.fence('svcWall',l,b,r,f,{garden:true,fenceWidth:.223});
  garden(1267.68,25.82,1262.81,38.74);
  garden(1262.81,38.74,1269.36,50.23);
  garden(1269.36,50.23,1278.33,58.02);
  garden(1278.33,58.02,1284.01,62.75);
  mo.fence('svcGate',1284.01,62.75,1287.91,65.48,{fenceWidth:.093});
  mo.poly('gravel',[1283.61,62.71],[1287.91,65.29],[1291.75,72.12],[1287.19,71.93],
    [1281.14,67.17],[1279.77,64.11]);
  garden(1287.91,65.48,1296.3,69.87);
  garden(1296.3,69.87,1305.9,73.18);
  mo.put('svcLetter',1305.58,73.34,-.33);
  mo.fence('svcSheet',1305.9,73.18,1309.82,56.82,{paint:'#7a463a',fenceWidth:.105});
  for(const [u,v,U,V,h] of [[1267.37,44.23,1275.91,53.24,3.53],[1267.78,46.34,1273.32,51.07,2.39],
    [1272.16,54.32,1283.41,63.14,1.44],[1288.41,66.57,1295.75,70.68,.94],
    [1306.63,72.13,1313.2,72.13,1.52],[1295.9,70.89,1303.44,73.22,.93],[1295.31,65.54,1304.73,68.81,1.71]]){
    mo.row('bush',u,v,U,V,1.34,{height:h,wild:true});
  }
  for(const [u,v,h] of [[1268.26,41.19,7.68],[1276.04,52.38,4.82],[1264.22,37.31,9.24],
    [1271.68,46.83,6.12],[1309.18,68.57,6.1],[1311.82,69.27,5.69]]){
    mo.put('tree',u,v,u,{height:h,wild:true});
  }
  for(const [u,v,h] of [[-.61,-4.84,6.927],[-8.72,-9.3,8.52],[-5.21,13.43,10.36],
    [2.91,19.53,7.5],[1.76,23.33,9.17],[7.38,21.03,11.1],[12.52,20.15,10.6],
    [16.97,24.41,11.04],[24.47,18.98,8.64],[31.26,16.5,8.71],[37.63,18.15,8.07],[21,16.98,9.63],[27.73,3.14,8.69],[32.64,1.78,8.4],[37.1,1.86,7.13],
    [46.79,-13.49,5.94],[53.48,-14.53,5.6],[63.2,-4.1,9.65],[81.24,-9.15,7.75],
    [84.73,-11.55,7.49],[87.73,-8.31,9.13],[90.99,-13.16,6.37]]){
    put('tree',u,v,v,{height:h,wild:true});
  }
  for(const [u,v,U,V,h] of [[39.36,-18.91,52.71,-17.85,1.41],[36.32,-5.18,29.03,-3.41,1.54],
    [43.53,-15.86,52.95,-15.85,1.58],[41.03,-17.29,47.78,-17.38,1.089],
    [58.09,-11.34,63.47,-9.25,1.18],[79.69,-13.26,88.92,-11.79,2.16],
    [86.32,-7.91,90.01,-13.1,3.26],[1.11,15.77,17.61,16.26,3.17],[-7.58,-10.27,-7.03,-6.13,1.43]]){
    row('bush',u,v,U,V,1.52,{height:h,wild:true});
  }
  const lines=[[3.01,-10.02],[41.81,-18.2],[68.93,-15.78],[87.94,-19.26]];
  for(const [i,[u,v]] of lines.entries())put('svcPost',u,v,0,{
    next:i+1<lines.length?point(...lines[i+1]):titovkaSite(site).point(18.68,16.91),cross:i===2&&mo.point(1308.67,75.31)});
}


// The red building has a hipped roof intersected by a gabled dormer.
// The pale house opposite has a higher, full-width metal gable.
function drawServiceFace(B,F,i,L,H,bottom,q,m){
  const {p,box,plane,s,post,disk}=F,type=m.service,R=L/2;
  const red='#a55439',roof=m.roof,paint=m.color,trim='#f3eee1',shadow='#473e34';
  const big=type==='whiteGable',tower=type==='diamonds',four=type==='fourLights';
  const gable=m.shape==='gabled'&&i%2!==m.ridge%2;
  const rod=(u,y,v,x,h,t,w,c)=>B.rod(p(u,y,v),p(x,h,t),w,c,5);
  const sash=(x,y,w=1.44,h=1.53,v=0,num=1)=>{
    plane(x,y-.04,.035+v,w+.12,h+.096,'#5e5247');
    plane(x,y,.056+v,w,h,'white','window'+num);
    if(q)box(x,y-.056,.106+v,w+.192,.068,.207,trim);
  };
  const arc=(x,y,w,high,v,c)=>{
    const to=t=>p(x+w*Math.cos(t)/2,y+high*Math.sin(t),v);
    for(let i=0;i<10;i++)B.tri(p(x,y,v),to(i*Math.PI/10),to((i+1)*Math.PI/10),c,s);
  };
  const arch=(x,y,r=.48,height=1.1)=>{
    for(const [w,z,c] of [[r+.143,.057,red],[r+.032,.078,trim],[r-.025,.082,'#454e52']]){
      arc(x,y+height,2*w,w,z,c);
      plane(x,y,z,2*w,height,c);
    }
    plane(x,y,.089,.056,height+r,trim);
    plane(x,y+height-.28,.089,r*2,.054,trim);
    box(x,y-.042,.092,2*r+.41,.071,.176,red);
  };
  plane(0,bottom,0,L,H-bottom+.084,paint);
  plane(0,bottom,.009,L,.42-bottom,big||tower?'#786559':'#753f30');
  if(q){
    const tiles=Math.ceil(L/4.38);
    for(let j=0;j<tiles;j++)plane((j+.5-tiles/2)*L/tiles,.42,.015,L/tiles,H-.43,paint,'brick');
    box(0,.393,.041,L,.062,.108,big||tower?'#ad7955':'#8c4c36');
  }
  if(gable){
    const peak=H+.077+m.pitch;
    B.tri(p(-R,H+.071),p(R,H+.071),p(0,peak),paint,s);
    for(const d of [-1,1]){
      const x=d*(R+.301);
      B.quad(p(x,H-.072,-.07),p(0,peak+.056,-.07),
        p(0,peak+.056,.38),p(x,H-.072,.38),roof,'',d>0?.96:.81);
      rod(x,H-.097,.326,0,peak,.326,.098,shadow);
    }
  }else if(!tower){
    box(0,H-.103,.088,L+.127,.163,.311,'#58483b');
    box(0,H+.019,.143,L+.23,.12,.348,roof);
  }
  if(type==='redShop'||type==='shopBay'){
    const main=type==='redShop';
    if(i===3&&main){
      // A recessed entrance and two doors over the brick columns.
      box(0,-.17,.728,3.98,.634,1.53,'#796858');
      plane(0,.452,.052,2.273,2.39,'white','door');
      for(const d of [-1,1]){
        const x=d*1.691;
        box(x,.386,1.375,.345,2.821,.36,red);
        box(x,.391,1.375,.47,.231,.47,'#864a34');
        box(x,2.926,1.375,.454,.224,.437,paint);
        plane(d*1.109,3.49,.082,.862,2.116,'white','door');
        box(d*1.109,3.52,.083,.814,.597,.023,trim);
        for(const y of [1.01,4.356])sash(d*4.302,y,1.466,1.66,0,2);
      }
      box(0,3.123,.721,4.483,.315,1.82,'#965137');
      box(0,3.343,.756,4.589,.09,1.877,'#574033');
      for(let j=0;j<3;j++)box(0,j*.15,2.211-j*.33,2.405+j*.211,.15,.351,'#908579');
      const peak=H+3.031;
      B.tri(p(-2.801,H-.04,.027),p(2.801,H-.04,.027),p(0,peak,.027),paint,s);
      for(const d of [-1,1]){
        const x=d*2.99;
        B.quad(p(x,H,.41),p(0,peak+.151,.41),p(0,peak+.151,-6.018),p(x,H,-3.91),roof,'',d<0?.93:.79);
        rod(x,H-.02,.369,0,peak+.093,.369,.111,'#3e4538');
      }
      arch(0,H+.495,.336,.975);
      for(const u of [-5.47,-4.01]){
        box(u,H-.16,-3.78,.52,3.34,.69,'#884733');
        box(u,H+3.13,-3.78,.64,.117,.761,'#5c473c');
      }
    }else if(i===3){
      // Dark open bay, deep jambs and two narrow tilting transoms above.
      plane(0,.02,.034,5.643,3.46,'#483426');
      plane(0,.041,.056,5.144,3.297,'#201f1e');
      if(q){
        for(const d of [-1,1])box(d*2.706,0,.197,.297,3.428,.335,'#8e4833');
        box(0,3.37,.153,5.928,.281,.315,paint);
      }
      for(const d of [-1,1])sash(d*1.517,4.123,1.642,1.674,0,2);
    }else if(i===1||main&&i===0||!main&&i===2){
      const count=Math.floor(L/3.19);
      for(let j=0;j<count;j++)for(const y of [1.16,4.01])sash(((j+.5)/count-.5)*L,y,1.29,1.61,0,j%2+1);
    }
    if(q&&i!==2)box(0,3.33,.034,L,.164,.108,'#8c452e');
    if(q&&i===3)for(const d of [-1,1])box(d*(R-.26),.441,.067,.41,H-.681,.172,paint);
    return;
  }
  if(big||tower){
    for(const d of [-1,1])box(d*(R-.174),.38,.043,.344,H-.335,.176,red);
    if(tower){
      if(i===1){
        const ridge=H+1.742;
        B.quad(p(-R-.345,H+.104,.316),p(R+.345,H+.104,.316),
          p(R+.345,ridge,-3.578),p(-R-.345,ridge,-3.578),roof,'',1.076);
        for(const d of [-1,1])B.tri(p(d*R,H+.071,.03),p(d*R,H+.071,-3.665),
          p(d*R,ridge,-3.665),paint,s*.82);
        // Two nested diamonds of facing brick beneath the chimneys.
        for(const size of [.36,.985])for(const d of [-1,1])for(const t of [-1,1])
          rod(0,3.468+t*size*.713,.044,d*size,3.468,.044,.067,red);
        for(let j=-3;j<=3;j++)rod(j*.792,H+.09,.312,j*.792,ridge,-3.55,.026,'#758183');
        for(const x of [.41,1.27]){
          box(x,H+1.53,-3.333,.736,2.75,.812,'#89908a');
          box(x,H+4.232,-3.333,.833,.144,.923,'#454844');
        }
      }
      return;
    }
    if(gable)arch(0,H+.41,.378,1.147);
    const decorated=(x,y)=>{
      const w=1.295;
      plane(x,y-.125,.024,w+.375,1.859,red);
      sash(x,y,w,1.532,.02,3);
      if(q){
        box(x,y+1.61,.081,w+.53,.111,.24,red);
        for(const d of [-1,1])for(let j=0;j<9;j++)
          plane(x+d*(w/2+.198),y-.058+j*.187,.04,.113,.087,red);
      }
    };
    if(gable){
      for(const u of [-3.23,0,3.23])decorated(u,1.061);
      for(const u of [-2.32,2.32])decorated(u,4.34);
    }else if(i===1){
      for(const u of [-5.539,5.51])decorated(u,3.779);
      plane(3.519,.239,.083,1.422,2.577,'white','door');
      for(let j=0;j<8;j++){
        const archPoint=(n,v)=>p(2.17+2.42*n/8,5.04+.37*Math.sin(n*Math.PI/8),v);
        B.quad(archPoint(j,.02),archPoint(j+1,.02),archPoint(j+1,2.118),
          archPoint(j,2.118),'#adb6bc','',.81+j*.043);
      }
      for(const x of [2.216,4.51])post(x,.07,2.056,.047,4.974,shadow);
      if(q)for(let j=-11;j<=11;j++)rod(j*.678,H+.077,-.055,j*.678,H+3.231,-5.56,.024,'#646f77');
    }else for(let j=-2;j<=2;j++)for(const y of [1.087,4.28])sash(j*2.69,y);
    return;
  }
  if(i===3&&type==='greenGarage'){
    for(const d of [-1,1]){
      box(d*1.93,-.117,.076,3.59,2.645,.177,'#605342');
      plane(d*1.93,.038,.171,3.383,2.283,'#6b867a','fluted');
      box(d*1.93,.041,.193,.068,2.326,.048,'#52695e');
      if(q)for(const k of [-1,1])for(const y of [.37,1.753])
        box(d*1.93+k*1.53,y,.194,.276,.067,.049,'#56473b');
    }
    return;
  }
  if(i===3||i===1){
    const n=four?4:2;
    for(let j=0;j<n;j++)sash((j+.5-n/2)*(four?3.16:2.387),1.04,four?1.294:1.027,1.32,0,j+2);
    if(gable)for(let j=-2;j<=2;j++)plane(.286*j,H+.629,.024,.193,.538,'#473930');
    if(!four&&i===3)plane(3,.153,.045,1.032,2.142,'#44423b');
  }
}


function drawServiceProp(B,F,o,q,world){
  const {p,box,plane,post}=F,{step:L,kind}=o;
  const red='#a65237',brown='#823f2e',stone='#d2cebc',iron='#33383a',metal='#727676';
  const rod=(u,y,v,x,h,t,w,c=iron)=>B.rod(p(u,y,v),p(x,h,t),w,c,5);
  const relief=x=>{const [U,Y,V]=p(x,0,0);return world.surface(U,V)-Y};
  if(kind==='svcWall'){
    const h=o.garden?1.667:1.75,base=o.garden?stone:red;
    const min=Math.min(-.186,relief(L/2)-.115,relief(-L/2)-.115);
    box(0,min,0,L+.006,h-min,.217,base);
    if(q)for(const d of [-1,1]){
      const wall=B.frame(...p(0,0),o.a+(d<0?Math.PI:0));
      for(const y of [h-1.96,h-.98])wall.plane(0,y,.114,L,.98,base,'whitewash');
    }
    box(0,h,0,L+.008,.103,.257,o.garden?red:brown);
    for(const d of [-1,1]){
      const x=d*(L/2-.078);
      box(x,min,0,.183,h-min+.229,.353,red,q?'brick':'');
      box(x,h+.177,0,.229,.124,.447,brown);
      box(x,h+.301,0,.189,.147,.359,red);
      if(q)box(x,h+.447,0,.118,.074,.221,brown);
    }
    return;
  }
  if(kind==='svcSheet'){
    const y=o.short?1.18:o.tall?2.287:1.716;
    box(0,-.071,0,L,y+.071,.093,o.paint,'fluted');
    if(q)plane(0,-.051,-.052,L-.015,y+.054,o.paint,'fluted');
    box(0,y,0,L,.061,.118,o.blind?o.paint:metal);
    if(!o.blind)for(const d of [-1,1])box(d*(L/2-.046),-.173,0,.08,y+.237,.116,iron);
    if(o.mailbox){
      const x=o.mailOffset,base=o.plate?1.094:1.193,h=o.plate?.316:.376;
      box(x,base,.105,.278,h,.129,o.mailbox);
      box(x,base+h-.038,.14,.302,.066,.149,o.plate?'#445765':'#3b5f8c');
      box(x,base+h-.086,.173,.186,.018,.021,'#1c2438');
      if(o.plate)plane(x,1.5,.055,.371,.211,'white',o.plate,1.08);
    }
    if(o.wicket){
      box(-.31,.882,-.052,.049,.18,.157,metal);
      plane(0,1.321,-.061,.484,.148,'#8e928c');
    }
    return;
  }
  if(kind==='svcSign'){
    box(0,1.196,-.108,o.width,.84,.204,iron);
    plane(0,1.213,.004,o.width-.06,.793,'white','service'+o.label,1);
    if(q)for(const d of [-1,1])for(const y of [1.24,2.01])
      F.disk(d*(o.width*.5-.045),y,.006,.02,'#bdb9ac');
    return;
  }
  if(kind==='svcGate'){
    const W=L/2,h=1.987;
    box(0,.039,0,L,h,.046,'#292d31');
    for(const d of [-1,1]){
      box(d*(W-.032),.041,0,.067,2.061,.137,iron);
      box(0,1+d*.96,0,L,.056,.104,'#52493f');
    }
    if(!q)return;
    for(let i=0;i<5;i++){
      const u=(i-2)*L/5;
      for(const y of [.551,1.46]){
        for(const d of [-1,1])for(const t of [-1,1])
          rod(u,y+t*.48,.058,u+d*L*.147,y,.059,.022,'#665c4e');
        F.disk(u,y,.067,.041,'#7c715d');
      }
    }
    return;
  }
  if(kind==='svcLetter'){
    box(0,1.199,.05,.391,.461,.226,'#356758');
    box(0,1.63,.092,.424,.093,.239,'#396954');
    plane(0,1.566,.169,.294,.033,iron);
    plane(0,1.313,.169,.237,.094,'#d9d4c2');
    return;
  }
  if(kind==='svcPost'){
    post(.018,-.203,0,.138,1.17,'#e1ddce',.122);
    post(.018,.956,0,.122,7.99,'#a49d90',.077);
    if(q){
      for(const y of [7.811,8.292,8.739]){
        box(0,y,0,.736,.058,.068,iron);
        for(const d of [-1,1])post(.298*d,y,.032,.049,.133,'#504c44');
        for(const where of [o.next,o.cross])if(where){
          const [X,Z]=where,Y=world.ground(X,Z)+(where===o.cross?6.7+(y-8.292)*.18:y+.11);
          B.wire(p(.29,y+.113),[X,Y,Z],.784,.014,'#433e37',10);
        }
      }
    }
  }
}

function drawOpenBonnet(B,F,front,W,H,color,q){
  const {p,box}=F,R=W-.138,a=front+.04,h=H+.846;
  box(0,H+.01,a+.415,2*R,.036,.778,'#232a2c');
  box(.095,H+.035,a+.456,.54,.144,.44,'#535856');
  box(-.449,H+.037,a+.32,.284,.104,.38,'#2d3233');
  B.quad(p(-R,H,a),p(R,H,a),p(R-.064,h,a+.311),p(-R+.064,h,a+.311),color,'',.82);
  B.quad(p(-R+.042,H,a+.017),p(R-.042,H,a+.017),p(R-.126,h-.046,a+.311),
    p(-R+.126,h-.046,a+.311),'#28292a','',.81);
  if(!q)return;
  for(const d of [-1,1])B.rod(p(d*.114,H+.202,a+.102),p(d*.388,h-.089,a+.318),.021,'#464845',5);
  B.rod(p(R-.076,H+.01,a+.68),p(R-.105,h-.039,a+.306),.016,'#b0a797',5);
}

// A conventional long-nose tractor with an integrated sleeper and a
// separate canvas semitrailer. Z measures metres forward from its centre.
// Only the wheel contacts determine tilt, not the overhangs.
function drawServiceHauler(B,F,o,q){
  const {p,box,plane}=F,C=o.color,W=o.w/2,L=o.l/2;
  const glass='#26333b',steel='#949188',chrome='#c3c0b3',dark='#292c2f';
  const canvas='#c3b9a2',seam='#a69a82',lip='#736956',black='#242426';
  const rear=B.frame(...p(0,0,-L),F.a+Math.PI);
  const rod=(u,y,v,x,h,t,w,c)=>B.rod(p(u,y,v),p(x,h,t),w,c,6);
  roadTyres(B,F,o,q,[-7.97,-6.66,-5.35,2.81,4.14,8.07],.511,.174);
  box(0,.581,-2.61,1.59,.396,13.114,black);
  box(0,1.023,-2.658,2.444,.244,13.572,lip);
  box(0,1.256,-2.658,2.445,2.619,13.572,canvas);
  box(0,3.862,-2.658,2.487,.116,13.604,'#b7b09c');
  box(0,.532,5.578,1.622,.584,7.557,black);
  box(0,.937,5.795,2.189,1.162,2.915,C);
  box(0,2.061,5.29,2.159,.855,1.99,C);
  box(0,2.899,5.334,2.154,.151,2.104,C);
  B.quad(p(-1.078,2.075,7.239),p(1.078,2.075,7.239),
    p(1.062,2.906,6.834),p(-1.062,2.906,6.834),glass,'',1.33);
  for(const d of [-1,0,1])rod(d*1.061,2.027,7.274,d*1.043,2.936,6.858,d?.057:.018,C);
  // Swept fairing, sleeper side windows and the sloped hood.
  const path=[[4.317,3.946],[4.827,3.937],[5.41,3.786],[6.083,3.519],[6.515,3.264],[6.913,2.948]];
  for(let i=1;i<path.length;i++){
    const [z,y]=path[i-1],[t,h]=path[i];
    B.quad(p(-1.092,y,z),p(1.092,y,z),p(1.092,h,t),p(-1.092,h,t),C,'',1.07);
    for(const d of [-1,1])B.quad(p(d*1.092,2.889,z),p(d*1.092,2.889,t),
      p(d*1.092,h,t),p(d*1.092,y,z),C,'',d>0?.84:.68);
  }
  box(0,2.873,4.321,2.181,1.046,.043,'#773038');
  box(0,.927,8.221,1.655,.714,2.022,C);
  B.quad(p(-.854,1.591,9.282),p(.854,1.591,9.282),p(.972,2.054,7.187),p(-.972,2.054,7.187),C,'',1.14);
  for(const d of [-1,1]){
    B.quad(p(d*.788,1.41,9.27),p(d*.855,1.591,9.282),
      p(d*.973,2.065,7.187),p(d*.896,1.353,7.187),C,'',.833);
    const side=B.frame(...p(d*W,0,0),F.a+d*Math.PI/2);
    // Side coordinates decrease along Z on the starboard side.
    const S=(z,y,depth,w,h,c)=>side.plane(-d*z,y,depth,w,h,c);
    S(5.266,3.159,-.149,.676,.307,glass);
    B.quad(p(d*1.094,2.102,6.214),p(d*1.094,2.102,7.146),
      p(d*1.094,2.839,6.824),p(d*1.094,2.839,6.214),glass,'',.98);
    box(d*1.079,1.313,6.692,.061,.707,.907,C);
    box(d*1.087,1.953,6.494,.052,.054,.21,'#544947');
    box(d*1.071,.371,6.477,.325,.637,1.36,C);
    for(const z of [-8.742,-1.311,2.25])box(d*1.028,.45,z,.089,.605,.08,steel);
    box(d*1.092,.423,-1.378,.121,.185,4.752,steel);
    rod(d*.936,.684,4.775,d*.936,.684,5.946,.312,steel);
    for(const z of [4.886,5.637])rod(d*.946,.684,z,d*.946,.684,z+.068,.317,dark);
    if(q){
      for(const y of [.417,.689,.937])box(d*1.158,y,6.653,.174,.031,.985,chrome);
      for(const y of [2.043,2.678])rod(d*1.064,y,7.118,d*1.388,y+.061,7.064,.024,chrome);
      box(d*1.374,2.123,7.044,.16,.598,.102,steel);
      rod(d*1.085,1.117,4.407,d*1.085,3.754,4.407,.085,chrome);
      rod(d*1.085,3.695,4.407,d*1.085,3.827,4.28,.071,dark);
    }
    // Both fenders follow the arch rather than covering the tyres.
    for(let j=0;j<8;j++){
      const lipPoint=(i,x)=>p(d*x,.508+.752*Math.sin(i*Math.PI/8),8.07+.91*Math.cos(i*Math.PI/8));
      B.quad(lipPoint(j,.785),lipPoint(j,1.256),lipPoint(j+1,1.256),lipPoint(j+1,.785),C,'',.83+j*.036);
    }
    box(d*.94,.65,9.153,.519,.604,.438,C);
    plane(d*.941,.792,9.386,.433,.184,'#eadfbf');
    plane(d*1.163,.706,9.386,.102,.164,'#d9812f');

    // Curtain straps and weighted bottom hem on the canvas trailer.
    S(-2.659,1.269,-.023,13.556,2.586,canvas);
    S(-2.659,1.276,-.018,13.573,.144,seam);
    S(-2.659,1.484,-.016,13.566,.026,'#918673');
    for(let j=0;j<23;j++){
      const z=3.884-j*.588;
      S(z,1.056,-.009,.041,.44,'#4e493e');
      if(!q)continue;
      S(z,1.367,-.007,.086,.061,lip);
      S(z,1.545,-.015,.026,2.274,j%3===0?'#ada38d':'#bbb19d');
      if(j%3===0)S(z,1.108,.008,.087,.063,'#dc903e');
    }
    if(q)for(let k=0;k<4;k++){
      const y=1.375+k*.073;
      rod(d*1.248,y,-9.348,d*1.249,y+.34-k*.021,-8.332+k*.144,.018,'#ad9f88');
    }
    const back=rear;
    back.box(.604*d,1.281,-.059,1.166,2.538,.101,'#bcb6a6');
    back.box(d*1.195,1.119,-.029,.085,2.813,.052,lip);
    back.box(d*.23,1.341,.021,.051,2.343,.046,steel);
    back.plane(d*.975,.567,.011,.281,.144,'#9b3429');
    back.plane(d*.703,.573,.011,.19,.143,'#db9247');
    if(q)for(const y of [1.453,2.378,3.418])back.box(d*1.076,y,.011,.236,.078,.062,steel);
  }
  box(0,.307,9.31,2.41,.349,.314,chrome);
  box(0,.654,9.298,1.247,.887,.111,chrome);
  plane(0,.736,9.368,1.128,.743,dark);
  if(q)for(let j=0;j<11;j++)plane(0,.778+j*.061,9.377,1.118,.021,steel);
  rear.box(0,.509,-.086,2.392,.318,.156,lip);
  rear.box(0,1.232,.013,.043,2.577,.077,dark);
  rear.plane(0,.571,.021,.484,.139,'#e5e0d1');
}


// Compacted soil, turning arcs and fine aggregate. These marks are
// stationary and clipped to the open yard. Sample in world coordinates
// so both halves of a rut meet if the yard crosses a terrain tile.
function paintServiceYard(ctx,origin,quality){
  const c=Math.cos(origin.a),s=Math.sin(origin.a);
  ctx.save();ctx.clip();
  ctx.transform(c,-s,s,c,origin.x,origin.z);
  const base=ctx.createLinearGradient(-3,-8,6,-41);
  base.addColorStop(0,'#908478');base.addColorStop(.46,'#746a60');base.addColorStop(1,'#615950');
  ctx.fillStyle=base;ctx.fillRect(-10,-54,88,60);
  let seed=547813;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  for(let i=0;i<195;i++){
    const u=-9+rand()*74,v=-1-rand()*49;
    ctx.fillStyle=['#a397893b','#433c3726','#422f2823','#c1ad9933'][i%4];
    ctx.beginPath();ctx.ellipse(u,v,.64+rand()*3.32,rand()*.83+.42,rand()*.679-.319,0,Math.PI*2);ctx.fill();
  }
  for(const [x,z,u,v,X,Z] of [[37,-53,36,-26,21,-24],[41,-48,32,-18,30,-6],
    [73,-31,39,-27,33,-24],[53,-28,3,-47,6,-24],[5,-24,7,-10,11,-7],
    [34,-32,37,-16,35,-9],[45,-29,24,-16,17,-4],[8,-35,19,-23,21,-4]]){
    const dx=X-x,dz=Z-z,d=Math.hypot(dx,dz);
    for(const delta of [-.774,.774]){
      const a=delta*dz/d,b=-delta*dx/d;
      ctx.beginPath();ctx.moveTo(x+a,z+b);ctx.quadraticCurveTo(u+a,v+b,X+a,Z+b);
      ctx.lineWidth=.67;ctx.strokeStyle='#493f3733';ctx.stroke();
      ctx.lineWidth=.32;ctx.strokeStyle='#b9ac9c54';ctx.stroke();
      if(quality>1){
        ctx.setLineDash([.049,.135]);ctx.lineWidth=.22;ctx.strokeStyle='#4a443b4d';ctx.stroke();ctx.setLineDash([]);
      }
    }
  }
  if(quality)for(let k=0;k<2009;k++){
    const u=rand()*65-6,v=-5-rand()*45,b=.047+rand()*.158;
    ctx.fillStyle=k%2?'#362d2853':'#d3c6b16b';ctx.fillRect(u,v,b,b*.673);
  }
  ctx.restore();
}
