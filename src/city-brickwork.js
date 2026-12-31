'use strict';

// The bend before Shishkina. Each approach has its own angle to the
// street. In particular the red house looks across the fork, whereas
// the older house next to it still faces the straight part of Mochalina.
function detailBrickwork(ctx){
  const {lot,cottage,apron,panel,sheet,gate,path,bush,tree,patches}=ctx;
  const {point,put,poly}=lot;
  const ash='#858079',ivory='#d7d4c6',lime='#205f46',blue='#2664a6';
  const brown='#5a362b',ochre='#a46240',brick='#ac593a',green='#408175';
  const full={shape:'gabled',ridge:0,continuousFront:true,closedGable:true};
  cottage(-773,1,'cornflower',ochre,'#817e75',3.573,2.966,
    {...full,gableColor:'#77432b'});
  cottage(-776,1,'oakPortal',brick,'#9b9b91',6.477,3.519,
    {floors:2,brightSeams:true});
  cottage(-779,3,'porcelain',ivory,lime,5.896,3.995,
    {...full,gableColor:ivory,floors:2,plastered:true});
  cottage(-780,3,'porcelainAnnex',ivory,lime,3.52,2.497,
    {brightSeams:true,plastered:true});
  cottage(-781,3,'mason',brick,'#68594c',6.18,3.71,
    {...full,gableColor:brick,floors:2});
  cottage(-784,3,'brows','#c58a60','#79594a',3.613,2.56);
  for(const [id,H,t,c] of [
    [-774,2.499,1.104,'#626255'],[-775,2.4,1.438,ivory],[-777,2.603,.932,'#b1aa9a'],
    [-778,2.73,1.296,'#c6bda8'],[-782,2.74,1.035,ochre],[-783,2.645,1.868,brick],
    [-785,2.496,1.052,'#948777']])
    cottage(id,id<=-782?3:1,'barn',c,ash,H,t,
      {shape:'gabled',ridge:id===-777?1:0,garage:true,noReturns:true});

  panel('CappedGate',1634.997,57.401,1639.18,57.781,green,{rim:blue});
  panel('CornFence',1639.18,57.781,1638.48,60.318,blue,{count:1});
  panel('CornFence',1638.48,60.318,1645.986,61.912,blue,{count:4});
  panel('CornFence',1645.986,61.912,1646.716,59.207,blue,{count:1});
  panel('CornSeat',1638.984,60.864,1641.181,61.326,blue,{fenceWidth:.392});
  panel('Zinc',1646.716,59.207,1649.15,59.6,'#989384');
  panel('CappedGate',1649.15,59.6,1652.414,59.814,'#aaa99d',{rust:true,rim:'#793f28'});
  panel('Zinc',1652.414,59.814,1654.287,49.96,'#868579');
  panel('Zinc',1654.287,49.96,1657.289,28.364,'#848476');
  westWheelTracks(lot,patches,1636.716,57.658,1635.441,68.558);
  apron(1650.66,59.579,1650.486,65.72,3.312);
  path(1632.194,62.701,1643.74,63.585,.741);
  path(1643.74,63.585,1652.818,61.732,.643);
  path(1652.818,61.732,1658.677,55.966,.659);
  path(1638.543,57.457,1637.38,63.04,.707);
  for(const e of [[1641.061,64.171,5.201],[1645.788,63.096,2.241],[1643.462,65.17,1.883],
    [1639.673,58.693,2.551],[1641.951,59.125,2.183],[1645.123,60.198,3.038],
    [1647.685,56.894,3.345],[1649.813,51.984,5.312],[1636.3,44.106,5.245],
    [1635.193,52.679,5.29],[1648.691,35.224,6.693]])tree(...e);
  for(const e of [[1641.059,59.874,.833],[1643.511,60.379,1.055],[1644.071,60.685,1.273],
    [1646.783,61.326,.778],[1648.491,60.198,.643],[1630.243,66.291,.794]])bush(...e);

  // The gates and their masonry supports turn twice before the side street.
  const link=(l,b,r,f,extra)=>panel('PortalRail',l,b,r,f,'#353733',{fenceWidth:.321,...extra});
  link(1654.287,49.96,1655.213,52.167);
  link(1655.213,52.167,1656.186,51.854,{door:true});
  link(1656.186,51.854,1658.101,51.139);
  link(1658.101,51.139,1659.219,50.571,{door:true,steps:true});
  link(1659.219,50.571,1660.035,49.979);
  link(1660.035,49.979,1663.954,47.671,{gate:true});
  link(1663.954,47.671,1668.181,44.759,{last:true});
  poly('pavers',[1655.538,51.843],[1658.811,41.104],[1666.619,42.845],
    [1667.384,45.047],[1660.13,49.781]);
  apron(1662.019,48.801,1666.264,55.679,4.163,'parking');
  path(1658.791,51.859,1662.612,57.596,1.118);
  sheet(1668.181,44.759,1671.31,32.418,'#863829');
  sheet(1668.181,44.759,1671.241,45.506,'#87392e');
  sheet(1671.241,45.506,1677.112,39.976,'#903e30');
  sheet(1677.112,39.976,1679.84,38.084,'#988d7f');
  panel('Zinc',1679.84,38.084,1679.997,31.678,'#8e8a7e');
  panel('Zinc',1679.997,31.678,1678.57,21.324,'#928d7c');
  for(const e of [[1655.489,54.091,3.542],[1653.827,56.991,2.769],[1656.21,56.497,2.094],
    [1659.952,55.499,2.331],[1653.805,53.637,2.978],[1656.218,43.444,3.743],
    [1658.623,47.316,4.881],[1661.861,45.085,3.339],[1669.739,44.237,3.726],
    [1671.619,44.298,3.97],[1673.852,43.922,3.261],[1676.742,39.252,4.12],
    [1674.702,39.689,3.758],[1673.154,36.686,4.482],[1672.216,33.477,4.131],
    [1672.625,15.224,6.04],[1677.601,14.618,7.357],[1674.703,3.291,6.501]])tree(...e);
  for(const e of [[1653.389,57.864,1.69],[1654.409,55.595,1.214],[1654.706,53.787,1.45],
    [1656.683,52.953,1.686],[1657.498,52.196,1.212],[1660.273,53.721,.941],
    [1656.893,44.971,1.992],[1658.219,44.718,2.19],[1658.344,49.458,1.229],
    [1667.844,45.991,1.994],[1671.721,45.612,1.927],[1675.95,41.758,1.936],
    [1678.541,38.322,2.064],[1680.399,36.918,1.632]])bush(...e);
  put('titWestBuckthorn',1669.318,46.006,.357,{step:4.181,skipBlock:true});
  put('titWestBuckthorn',1674.642,42.655,.681,{step:4.298,skipBlock:true});
  put('borPole',1647.771,60.451,.431,{index:130,step:.21,fenceWidth:.213,next:point(1665.59,49.62)});
  put('borPole',1665.59,49.62,.636,{index:131,step:.21,fenceWidth:.213,next:point(1693.22,37.62)});
  put('titWestLine',1693.22,37.62,.634,{advanceSign:true,step:.209,fenceWidth:.206});


  // Gates, pedestrian doors, exposed brick piers and the dip in the
  // gravel by the first entrance. Mark the joints individually because
  // the shoulder diverges from the two property lines here.
  const piers=[[1625.725,77.64],[1629,78.14],[1631.728,78.279],[1634.55,78.42],
    [1638.23,78.28],[1642.64,78.1],[1647.1,79.27],[1651.59,80.5],[1652.87,80.89],
    [1654.44,81.31],[1658.74,82.6],[1662.62,83.93],[1666.39,85.11],[1669.52,85.24],
    [1670.99,85.35],[1674.46,86.26],[1676.02,88.17],[1673.236,94.783],[1669.754,102.408]];
  for(let i=1;i<piers.length;i++){
    const tall=i>=10;
    panel('BellFence',...piers[i],...piers[i-1],tall?'#6e4132':brown,
      {tall,fenceWidth:tall?.427:.327,door:[8,14].includes(i),gate:i===4||i===10,
        mail:i===5||i===14,last:i===1});
  }
  apron(1636.409,78.419,1636.381,73.513,3.713);
  poly('puddle',[1634.934,76.291],[1635.162,75.782],[1636.377,75.554],
    [1638.484,75.803],[1638.875,75.941],[1637.611,76.446],[1635.276,76.404]);
  path(1652.017,80.624,1653.044,74.479,.874);
  apron(1656.606,81.964,1658.657,74.177,4.259);
  path(1670.296,85.326,1670.856,77.362,.864);
  poly('gravel',[1641.642,76.94],[1644.921,76.657],[1649.214,78.696],
    [1648.224,79.463],[1645.51,78.628],[1641.885,78.042]);
  poly('sand',[1662.539,79.823],[1663.213,78.902],[1666.688,79.071],
    [1668.161,81.397],[1667.316,82.737],[1663.918,82.416]);
  panel('Discard',1648.971,78.942,1643.451,77.561,'#aea492',{skipBlock:true});
  put('titWestCanvas',1665.59,80.56,Math.PI-.26,{step:3.74,fenceWidth:2.331});
  panel('MasonBoard',1662.681,83.436,1660.038,82.533,'#d7b863');
  panel('RedBorder',1669.76,84.695,1662.224,83.302,'#994632',{skipBlock:true});
  put('titWestPavilion',1661.78,92.27,Math.PI-.294,{skipBlock:true});
  for(let i=0;i<8;i++){
    const a=2*Math.PI*i/8+.098;
    put('titWestSolid',1661.78+1.977*Math.cos(a),92.27+1.977*Math.sin(a),0,
      {step:.301,fenceWidth:.328});
  }
  put('titWestLine',1652.53,84.47,Math.PI-.173,
    {step:.217,fenceWidth:.205,tag:true,next:point(1674.57,62.52)});
  put('titWestLine',1681.79,86.45,Math.PI-.29,{step:.223,fenceWidth:.214,brace:true,next:point(1652.53,84.47)});
  put('titWestSolid',1680.094,85.952,0,{step:.238,fenceWidth:.229});
  for(const p of [[1630.069,80.349,7.143],[1628.871,91.721,3.041],[1630.716,89.87,3.876],
    [1641.431,82.307,4.511],[1646.059,90.003,5.297],[1648.702,96.221,5.912],
    [1647.824,109.931,4.381],[1666.132,91.843,3.699],[1666.662,96.132,4.27],
    [1670.427,89.615,3.927],[1650.872,101.666,3.254],[1663.816,110.159,4.822],
    [1674.601,99.638,5.196],[1677.091,96.809,6.91],[1661.481,120.13,5.974],
    [1642.694,112.361,5.781],[1646.388,123.599,5.094],[1648.79,129.224,7.915]])tree(...p);
  for(const p of [[1632.919,81.779,1.98],[1639.222,82.256,1.733],[1640.99,89.341,1.498],
    [1643.47,91.889,1.876],[1643.107,84.114,2.035],[1651.947,89.071,2.16],
    [1655.848,88.36,1.529],[1652.249,92.093,1.893],[1658.531,92.708,1.496],
    [1665.381,94.389,1.928],[1668.418,88.117,2.38],[1676.486,96.239,1.574],
    [1676.236,97.862,2.188],[1676.689,99.897,2.415],[1676.799,101.775,1.858]])bush(...p);
  // Broken treeline beyond the track. Leave the ballast and the
  // approach from the fork clear.
  for(let i=0;i<23;i++){
    const v=39.07+3.717*i+1.246*Math.cos(1.48*i),u=1763.69+.211*(v-33.41);
    if(i===5||i===14)continue;
    tree(u+4.18*Math.sin(i*12.23),v,9.74+2.86*Math.cos(.933*i));
    if(i%4===0)tree(u+7.36,v+1.07,11.31+1.981*Math.sin(i*.68));
  }
}

// The white return on the blue-trimmed cottage runs right up to the
// unbroken gable. The two brick houses have different courses of headers.
function drawBrickworkReturn(B,F,L,H,q,i,m,window,rod){
  const {box,plane}=F,k=m.tit,r=L/2,ivory='#e0ddce';
  if(k==='cornflower'){
    for(const x of [-r+.249,r-.249])plane(x,.462,.024,.493,H-.495,ivory,'brick');
    plane(0,.462,.027,.577,H-.484,ivory,'brick');
    if(i===2)return true;
    if(q)for(const d of [-1,1])window(d*1.874,1.08,1.041,1.51,ivory);
    return true;
  }
  if(k==='porcelain'||k==='porcelainAnnex'){
    plane(0,.662,.027,L,H-.684,'#dfded6','sidings');
    if(i===2&&k==='porcelainAnnex')return true;
    if(q)for(const x of [-r*.61,.64*r])for(let f=0;f<m.floors;f++)
      window(x,.86+2.821*f,1.247,1.336,ivory,false,6);
    return true;
  }
  if(k!=='oakPortal'&&k!=='mason')return false;
  const portal=k==='oakPortal';
  for(const d of [-1,1])box(d*(r-.205),.352,.04,.418,H-.473,.156,'#a45234','brick');
  for(const y of [H-.408,H-.245,...(portal?[3.08,3.319]:[])])
    box(0,y,.034,L+.158,.106,.219,'#b76747');
  if(q)for(const d of [-1,1])for(const y of [1.029,3.894]){
    if(portal&&i===2&&y<2&&d<0)continue;
    window(d*r*.521,y,1.329,1.572,'#dbd7c6',true,6);
  }
  return true;
}

function drawBrickworkFront(B,F,L,H,q,m,{window,rod,chimney,door,hipVent}){
  const {box,plane,p,post,disk}=F,k=m.tit,r=L/2;
  const ivory='#e9e6d9',silver='#a7a9a0',bark='#71422b',green='#245340',blue='#2167af';
  const ash='#838078',wine='#793327',umber='#81412d',brick='#bc6a48',copper='#cb8057';
  const glass='#41505a',coal='#332f29',oak='#975e32';
  // Recessed transom and an elliptical crown built as rings so that each
  // window can keep a different spring height and number of lights.
  function round(x,b,w,h,rise,material,bevel,n=3,deep=false){
    const R=w*.5,Y=b+h,z=deep?.049:.14,th=deep?.171:.074;
    const point=(a,c,t)=>p(x+(R+c)*Math.cos(a),Y+(rise+c)*Math.sin(a),t);
    const N=q?16:9;
    plane(x,b,z,w,h,material);
    for(let i=0;i<N;i++){
      const a=i*Math.PI/N,e=(i+1)*Math.PI/N;
      B.tri(p(x,Y,z),point(a,0,z),point(e,0,z),material,F.s*.938);
      B.quad(point(a,0,z),point(e,0,z),point(e,0,z+th),point(a,0,z+th),umber,'',.747);
      B.quad(point(a,0,z+th),point(e,0,z+th),point(e,th,z+th),point(a,th,z+th),
        bevel,'',F.s*(i%2?.913:1));
    }
    for(const d of [-1,1])box(x+d*(R+th/2),b,z+th/2,th,h+.012,th,bevel);
    if(!n)return;
    box(x,b-.083,z+.029,w+.322,.117,.274,ivory);
    box(x,Y-.05,z+.042,w,.083,.071,ivory);
    for(let i=1;i<n;i++)box(x+w*(i/n-.5),b,z+.036,.076,h,.073,ivory);
    if(q){
      box(x,Y,z+.025,.053,rise,.055,ivory);
      for(const d of [-1,1])
        rod(x,Y,z+.029,x+d*R*.707,Y+rise*.707,z+.029,.023,ivory);
    }
  }
  function dentils(y,count,c=brick){
    box(0,y-.06,.063,L+.171,.067,.201,umber);
    box(0,y+.142,.104,L+.228,.083,.255,c);
    if(q)for(let i=0;i<count;i++)
      box(((i+.5)/count-.5)*L,y,.114,L*.58/count,.152,.168,c);
  }
  function lintel(x,y,width,height,n=2){
    window(x,y,width,height,ivory,false,6);
    for(let i=1;i<n;i++)box(x+width*(i/n-.5),y,.086,.084,height,.08,ivory);
    if(q)box(x,y+height*.706,.084,width,.062,.08,ivory);
  }
  switch(k){
    case 'cornflower':{
      const wood='#612f23';
      for(const d of [-1,1]){
        plane((r-.277)*d,.458,.026,.55,H-.61,ivory,'brick');
        rod(0,H+m.pitch+.026,.19,d*(r+.162),H-.021,.19,.068,green);
        rod(0,H+m.pitch-.09,.139,d*(r-.049),H-.061,.139,.035,ivory);
      }
      if(q)for(let j=-27;j<=27;j++){
        const x=j*.131;
        box(x,H+.084,.038,.018,m.pitch*(1-Math.abs(x/r))-.061,.021,wood);
      }
      for(const y of [H-.196,H+.051])box(0,y,.071,L+.057,.086,.137,ivory);
      for(let j=0;j<29;j++){
        const x=L*((j+.5)/29-.5);
        B.tri(p(x-.103,H+.069,.088),p(x+.103,H+.069,.088),p(x,H-.113,.088),ivory,F.s);
        if(q)box(x,H-.299,.045,.147,.122,.119,ivory);
      }
      for(const x of [-2.204,0,2.204]){
        lintel(x,1.048,1.071,1.619);
        box(x,.934,.131,1.358,.089,.224,blue);
        box(x,2.729,.082,1.281,.161,.191,blue);
        box(x,2.867,.121,1.452,.092,.218,'#3283c4');
        for(const d of [-1,1])box(x+.608*d,1.003,.094,.069,1.843,.118,blue);
      }
      box(0,H+.453,.086,.778,1.487,.096,wood);
      for(const d of [-1,1])plane(d*.149,H+.563,.142,.252,1.24,'#353837');
      box(0,H+1.412,.149,.622,.058,.056,wood);
      box(0,H+.444,.143,.921,.091,.171,'#935335');
      chimney(-1.277,-6.25,2.968,'#d7c5ac');
      break;
    }
    case 'oakPortal':{
      const y=H+m.pitch+.341,z=-Math.min(r,m.depth/2)*.793;
      hipVent(2.46,1.218,bark,.793);
      plane(0,y-1.153,z+.078,1.18,.622,bark);
      disk(0,y-.807,z+.102,.308,'#975537',1,14);
      disk(0,y-.807,z+.105,.202,coal,.681,14);
      chimney(2.627,-5.151,3.981,'#d6c6a5');
      for(const d of [-1,1]){
        for(const u of [r-.215,1.916]){
          box(u*d,.356,.046,.428,H-.556,.157,'#9b4d34','brick');
          for(const j of [3.018,3.344,H-.466])
            box(u*d,j,.086,.568,.146,.202,brick);
        }
        round(d*3.794,3.966,1.669,1.319,.678,glass,ivory,2);
      }
      for(const h of [3.092,H-.509])dentils(h,39);
      round(0,3.583,3.27,1.528,.911,'#60503f',brick,0,true);
      box(0,3.593,.082,2.234,1.535,.058,'#b6b09c');
      plane(0,3.595,.118,1.41,1.565,'#444a46');
      for(let j=-1;j<2;j++)box(.684*j,3.585,.139,.062,1.597,.042,ivory);
      box(0,3.376,.123,3.418,.236,.361,brick);
      if(q)for(let i=-9;i<=9;i++)post(i*.164,3.582,.208,.016,.459,'#413933');
      box(0,4.031,.207,3.301,.043,.054,coal);
      lintel(-3.886,.932,1.662,1.565);
      door(3.841,.038,3.064,2.589,wine,'#5d3527');
      if(q){
        for(const x of [2.615,3.848,5.083])box(x,.168,.126,.069,2.339,.081,'#572a21');
        for(const h of [.349,2.229])box(3.831,h,.133,2.821,.079,.081,'#6a3427');
      }
      round(0,.781,1.723,1.647,.473,oak,bark,0);
      for(const d of [-1,1]){
        box(d*.423,.851,.159,.765,1.553,.061,bark);
        for(const j of [0,1])box(d*.423,.926+.731*j,.218,.574,.617,.041,oak);
        post(d*1.219,.793,1.457,.093,1.695,'#805336');
        box(d*.116,1.416,.277,.047,.29,.094,'#bd8a52');
      }
      for(let j=0;j<6;j++){
        const depth=3.466-j*.363;
        box(0,-.183,depth*.5,2.793,.319+j*.133,depth,'#847861');
        box(0,.091+j*.133,depth-.134,2.836,.054,.394,'#b9b29f');
      }
      const top=(j,t)=>p(1.566*Math.cos(j*Math.PI/14),2.461+.598*Math.sin(j*Math.PI/14),t);
      for(let j=0;j<14;j++){
        B.quad(top(j,1.796),top(j+1,1.796),top(j+1,-.114),top(j,-.114),green,'',.713+j*.022);
        B.rod(top(j,1.796),top(j+1,1.796),.047,'#356f5b',5);
      }
      if(q)for(const d of [-1,1]){
        rod(d*1.189,.699,1.458,d*1.189,1.196,1.458,.038,bark);
        rod(d*1.189,1.196,1.458,d*1.189,.659,3.302,.041,bark);
        post(d*1.189,.041,3.302,.039,.644,bark);
      }
      break;
    }
    case 'porcelain':{
      const R=2.523,d=2.066,roof=H+m.pitch+.044,lip=H-.113;
      plane(0,.667,.037,L,H-.69,'#e1e1dc','sidings');
      for(const h of [.46,3.257]){
        lintel(0,h,2.77,2.067,3);
        box(0,h-.23,d/2,2*R+.456,.215,d+.327,'#cccdc6');
        box(0,h-.077,d+.123,2*R+.421,.106,.183,ivory);
        for(const a of [-1,1]){
          const x=a*R;
          box(x,h-.04,d,.239,2.801,.238,ivory);
          box(x,h-.051,d,.347,.319,.349,'#d7d2c4');
          box(x,h+2.432,d,.349,.126,.343,ivory);
          box(x,h+2.549,d,.443,.169,.409,'#d2d3cb');
          for(const j of [0,1])box(x,h+.04+.861*j,d/2,.132,.096,d,j?bark:ivory);
          if(q)for(let i=1;i<7;i++)post(x,h+.138,i*d/7,.039,.764,ivory);
        }
        box(0,h+.023,d,2*R,.116,.153,'#d9d7cc');
        box(0,h+.908,d,2*R,.096,.159,'#6a422d');
        for(let i=1;i<=17;i++){
          const x=R*(i/9-1);
          post(x,h+.133,d,.048,.783,ivory,.046);
          if(q){
            post(x,h+.192,d,.064,.187,'#dedace',.097);
            post(x,h+.379,d,.097,.192,ivory,.037);
            box(x,h+.734,d,.132,.09,.13,ivory);
          }
        }
      }
      // The gable shades the balcony. Its three edges do not terminate
      // at the front wall of the lower wing.
      splitSlope(B,F,-r-.14,lip,0,roof,d+.444,-.117,m.roof,ivory,q);
      splitSlope(B,F,r+.14,lip,0,roof,d+.444,-.117,m.roof,ivory,q);
      B.tri(p(-r,lip,d+.16),p(r,lip,d+.16),p(0,roof,d+.16),ivory,.915);
      box(0,lip-.033,d+.168,L+.241,.174,.198,ivory);
      if(q)for(let j=0;j<20;j++){
        const w=L*(1-(.137+j*.184)/(roof-lip));
        box(0,lip+.103+j*.184,d+.187,w,.027,.02,'#c7c7c2');
      }
      const top=B.frame(...p(0,lip+.837,d+.191),F.a);
      top.box(0,0,.022,.754,.991,.098,'#b4b1a2');
      top.plane(0,.087,.078,.571,.767,'#42443f');
      if(q)for(let i=0;i<8;i++)top.box(0,.137+i*.091,.085,.614,.036,.063,'#858374');
      splitDish(B,B.frame(...p(0,0,d-.233),F.a),2.009,4.104,.458,.564,q);
      chimney(-2.154,-8.493,3.124,'#c2bbab');
      // A low carport, set back from the two main columns.
      splitSlope(B,F,r-.241,3.014,r+3.696,2.396,1.596,-6.27,'#656963',silver,q);
      box(r+3.389,-.244,-2.496,.273,2.492,7.626,'#645a4a','brick');
      box(r+1.605,.021,-5.844,3.442,2.662,.123,'#42433b');
      for(const h of [.141,1.186,2.093])box(r+3.398,h,1.366,.57,.144,.51,ash);
      break;
    }
    case 'porcelainAnnex':
      plane(0,.635,.026,L,H-.654,'#e1e1d7','sidings');
      hipVent(2.221,1.437,ivory,.63);
      lintel(0,1.003,2.333,1.741,3);
      for(const d of [-1,1])box((r-.091)*d,.31,.065,.114,H-.358,.136,ivory);
      break;
    case 'mason':{
      const top=H+m.pitch,shade='#884127';
      // Paired curves in relief and a painted fan of brick voussoirs
      // around the central arched light, in the same brick as the gable.
      const trace=(n,at,R,c,z)=>{
        let [x,y]=at(0);
        const v=()=>p(x,y,z);
        for(let i=1;i<=n;i++){
          const a=v();
          [x,y]=at(i/n);
          B.rod(a,v(),R,c,5);
        }
      };
      const flourish=(x,y,d,t,a,b)=>{
        const curve=i=>[x+d*(a*i+.23*Math.sin(i*Math.PI*2)),y+b*(1-Math.cos(i*Math.PI))/2];
        trace(13,curve,.089,shade,t);
        trace(13,curve,.066,copper,t+.044);
      };
      for(const d of [-1,1]){
        const x=d*3.335;
        box((r-.247)*d,.362,.057,.494,H-.411,.182,'#a25436','brick');
        for(const y of [.975,3.985]){
          lintel(x,y,1.316,1.65);
          for(const a of [-1,1]){
            box(x+a*.847,y-.059,.081,.17,1.946,.22,brick);
            box(x+a*.832,y+1.754,.119,.294,.237,.274,copper);
            if(q){
              box(x+a*.841,y-.341,.104,.18,.264,.217,brick);
              box(x+a*.848,y-.475,.092,.114,.131,.179,copper);
              flourish(x,y+1.929,a,.13,.764,-.172);
            }
          }
        }
        rod(0,top-.271,.128,d*(r-.255),H-.024,.128,.077,brick);
        if(q){
          flourish(.078*d,top-.989,d,.112,3.62,-2.319);
          flourish(.343*d,H+.279,d,.174,2.935,.587);
          trace(16,t=>[d*(.911+(.532-.413*t)*Math.cos(6.78*t)),
            H+.851+(.586-.482*t)*Math.sin(6.78*t)],.073,copper,.134);
          for(let j=0;j<14;j++){
            const t=j/14;
            box((.392+t*4.144)*d,top-.759-2.927*t,.112,.166,.152,.168,brick);
          }
        }
      }
      dentils(H-.228,34,brick);
      dentils(3.043,36,brick);
      round(0,3.843,2.522,1.412,.752,glass,ivory);
      for(const d of [-1,1])box(1.461*d,3.842,.063,.193,1.574,.281,brick);
      box(0,top-1.778,.075,1.077,.978,.088,brick,'brick');
      for(const x of [-.241,0,.241])for(const y of [-.246,0,.246])
        plane(x,top-1.369+y,.132,.127,.121,'#562e23');
      disk(0,2.029,.056,.654,shade,.859,20);
      disk(0,2.029,.081,.547,brick,.997,20);
      for(let j=0;j<8;j++){
        const radial=(t,R,z)=>p(Math.cos(t)*R,2.029+Math.sin(t)*R,z);
        const t=Math.PI*.25*j;
        B.tri(radial(t-.262,.398,.125),radial(t+.262,.398,.125),radial(t,1.033,.162),copper,F.s);
      }
      disk(0,2.029,.157,.242,'#9b482b',.856,14);
      disk(0,2.029,.179,.162,copper,.976,14);
      chimney(3.779,-3.958,4.316,'#8e4835');
      box(-r-1.303,-.192,.191,.356,2.889,.382,brick,'brick');
      for(let i=0;i<10;i++){
        const pt=(j,t)=>p(-r-.647+(.728+t)*Math.cos(j*.1*Math.PI),2.534+(.589+t)*Math.sin(j*.1*Math.PI),.194);
        B.quad(pt(i,0),pt(i+1,0),pt(i+1,.239),pt(i,.239),brick,'',F.s*(.92+i%2*.08));
      }
      break;
    }
    default:return false;
  }
  return true;
}

function drawBrickworkProp(B,F,o,q,rod,relief,k,world){
  const {p,box,post,plane}=F,{paint:c,step:L}=o,r=L/2;
  const iron='#3c3b38',ash='#a49d8d',white='#e1ddd2',brick='#ab563b',blue='#2565a4';
  function cap(x,y,d,b,color){
    for(let i=0;i<4;i++){
      const pt=j=>p(x+(j%3===0?-d:d),y,j<2?-d:d);
      B.tri(pt(i),pt((i+1)%4),p(x,y+b,0),color,F.s*(i%2?.716:1));
    }
  }
  function letter(x,y,z,color){
    box(x,y,z,.337,.386,.092,color);
    if(!q)return;
    box(x,y+.379,z+.017,.368,.053,.141,color);
    plane(x,y+.297,z+.051,.288,.027,'#252621');
    box(x+.132,y+.114,z+.06,.024,.038,.026,ash);
  }
  switch(k){
    case 'CappedGate':{
      const rust=o.rust,h=rust?1.783:1.961,rim=o.rim,split=rust?r:r-.994;
      const x0=-r+(split+r)/2;
      for(const x of rust?[-r,r]:[-r,split,r]){
        const y=relief(x);
        box(x,y-.127,0,.146,h+.223,.143,rim);
        box(x,y+h+.063,0,.174,.059,.172,rust?rim:white);
        cap(x,y+h+.118,.094,.084,rust?rim:white);
      }
      const joints=rust?[-r,0,r]:[-r,x0,split,r];
      for(let j=1;j<joints.length;j++){
        const a=joints[j-1],b=joints[j],x=.5*(a+b),w=b-a-.043,y=relief(x)+.074;
        const t=rust?.101:.021;
        box(x,y,0,w,h-.173-t,.056,c);
        box(x,y+h-.174-t,0,w-2*t,t,.059,c);
        if(!q)continue;
        for(const d of [-1,1]){
          const u=x+d*w/2;
          box(u,y,.041,.046,h-.158-t,.053,rim);
          rod(u,y+h-.174-t,.039,u-d*t,y+h-.174,.039,.037,rim);
          if(rust)for(const f of [.28,.484,1.261])box(u-d*.084,y+f,.035,.126,.041,.018,'#916846');
        }
        for(const v of [.043,h-.174,...(rust?[.819]:[])])
          box(x,y+v,.042,w-(v>1.36?2*t:0),.059,.063,rim);
      }
      if(!rust){
        letter(r-.533,1.238,.11,'#abaea7');
        box(r-.828,.978,.124,.198,.043,.039,iron);
      }
      break;
    }
    case 'CornFence':{
      const n=o.count,w=L/n,N=Math.ceil(w/.109);
      for(const y of [.271,.811])rod(-r,relief(-r)+y,0,r,relief(r)+y,0,.038,c);
      for(let j=0;j<n;j++){
        const l=-r+j*w;
        box(l,relief(l)-.084,0,.098,1.367,.099,c);
        cap(l,relief(l)+1.283,.062,.093,white);
        for(let i=0;i<N;i++){
          const u=(i+.5)/N,x=l+u*w,y=relief(x),h=.993+.168*(1-Math.sin(u*Math.PI));
          const width=w*.737/N;
          if(q)box(x,y+.131,.052,width,h-.121,.057,c);
          else plane(x,y+.131,.047,width,h-.121,c);
          B.tri(p(x-width/2,y+h,.081),p(x+width/2,y+h,.081),p(x,y+h+.098,.081),c,F.s);
        }
      }
      break;
    }
    case 'CornSeat':
      for(const d of [-1,1]){
        box(d*.681,-.111,0,.106,.566,.384,'#4e4b3b');
        box(0,.433,d*.101,L,.067,.184,c);
      }
      break;
    case 'PortalRail':{
      const h=2.231,d=1.986;
      for(const x of o.last?[-r,r]:[-r]){
        const y=relief(x);
        box(x,y-.139,0,.354,h+.142,.361,brick,'brick');
        box(x,y+h-.082,0,.429,.117,.459,'#923c29');
        cap(x,y+h+.036,.248,.17,'#724334');
      }
      const N=Math.ceil(L/.121);
      for(const y of [.124,1.384,1.857])rod(-r,y,0,r,y,0,.035,c);
      for(let i=1;i<N;i++){
        const x=L*(i/N-.5),y=d+.171*Math.cos(x*3.445/L);
        post(x,.139,0,.016,y-.139,c);
        if(q){
          post(x,y,0,.045,.111,c,.001);
          if(i%2)for(const d of [-1,1]){
            rod(x,1.419,.018,x+d*.087,1.62,.018,.015,c);
            rod(x+d*.087,1.62,.018,x,1.824,.018,.015,c);
          }
        }
      }
      if(o.gate||o.door){
        if(o.gate)box(0,.088,0,.076,2.104,.112,c);
        box(o.door?r-.256:.071,1.067,.056,.158,.046,.039,c);
        if(o.steps){
          box(0,-.074,.527,L+.549,.214,.928,'#918b78');
          box(0,.136,.283,L+.438,.133,.507,'#ada796');
          letter(-r,1.293,.239,iron);
        }
      }else{
        box(0,-.183,0,L,.376,.215,'#77614c');
        if(q)for(let y=.248;y<1.38;y+=.112)plane(0,y,-.021,L,.017,c);
      }
      break;
    }
    case 'BellFence':{
      const t=o.tall,h=t?2.135:1.932,d=t?.418:.327;
      for(const x of o.last?[-r,r]:[-r]){
        const y=relief(x),top=y+h+.113;
        box(x,y-.117,0,d,h+.231,d,t?'#d29a64':'#b95837','brick');
        box(x,top-.043,0,d+.057,.109,d+.061,t?'#aa6441':ash);
        box(x,top+.061,0,d+.077,.037,d+.078,t?'#8f432a':'#888678');
        cap(x,top+.094,(d+.093)*.5,t?.212:.077,t?'#a35236':'#aaa99e');
        if(q&&t)for(const y of [.53,1.014,h-.118])
          box(x,top-h+y,0,d+.027,.073,d+.029,'#b67349');
      }
      const y=relief(0),j=o.gate||o.door;
      if(!j)box(0,y-.229,0,L,.492,.279,t?'#a56c4c':'#958675');
      const b=j?.093:.233;
      for(const a of [-1,1]){
        const e=(x,v)=>p(x,v+(j?y:relief(x)),a*.029);
        B.quad(e(-r,b),e(r,b),e(r,h),e(-r,h),c,'fluted',F.s*(a<0?.837:1));
      }
      for(const v of [b,h])rod(-r,v+(j?y:relief(-r)),.025,r,v+(j?y:relief(r)),.025,.032,c);
      if(q)for(let i=1;i<L/.333;i++){
        const x=-r+i*.333;
        for(const v of [.394,h-.126])plane(x,(j?y:relief(x))+v,.034,.021,.023,'#96887c');
      }
      if(j){
        for(const x of o.door?[-r+.207,r-.207]:[-r+.215,0,r-.215])
          box(x,y+b,.045,.061,h-b,.076,iron);
        box(o.door?r-.348:.127,y+1.071,.09,.133,.047,.051,'#b3afa2');
      }
      if(o.mail)letter(o.door?0:r-.579,y+1.338,.109,t?'#373632':'#9c9b90');
      break;
    }
    case 'Discard':
      for(let i=0;i<17;i++){
        const x=(i/17-.461)*L,y=relief(x);
        const block=B.frame(...p(x,y,-.108+.166*Math.sin(i*2.83)),F.a+i*1.692);
        block.box(0,-.031,0,.319-.049*(i%3),.115+i%5*.017,.228,i%4?c:brick);
      }
      break;
    case 'RedBorder':
      for(const y of [.111,.263])rod(-r,relief(-r)+y,0,r,relief(r)+y,0,.046,c);
      for(let i=0;i<=6;i++){
        const x=L*(i/6-.5);
        post(x,relief(x)-.038,0,.033,.405,c);
      }
      break;
    case 'MasonBoard':
      for(const x of [-r+.168,r-.168])box(x,-.119,0,.083,2.68,.083,'#775432');
      box(0,1.917,0,L,.729,.102,c);
      plane(0,2.081,.058,L-.116,.37,'white','МАСТЕРСКАЯ',1);
      if(q)for(const v of [1.971,2.554])box(0,v,.066,L-.036,.022,.015,'#a17839');
      break;
    case 'Line':
      if(o.advanceSign){
        const f=B.frame(...p(0,0,0),F.a-1.498);
        const sign=(r,z,c)=>B.tri(f.p(-r,3.126-r*.577,z),f.p(r,3.126-r*.577,z),f.p(0,3.126+r*1.155,z),c,1);
        sign(.461,.148,'#ae3028');
        sign(.364,.157,'#eee9df');
        const ink='#222b30';
        f.box(-.017,3.077,.177,.309,.094,.035,ink);
        f.box(.079,3.104,.177,.107,.157,.034,ink);
        f.box(-.128,3.14,.177,.039,.096,.032,ink);
        f.box(-.128,3.226,.177,.072,.036,.034,ink);
        f.box(-.042,3.289,.177,.153,.036,.034,ink);
        f.box(.081,3.194,.196,.059,.044,.015,white);
        for(let i=0;i<4;i++)f.disk(-.128+i*.085,3.036,.19,.036,ink);
        f.plane(0,1.617,.125,.161,.188,white);
        f.plane(.007,1.672,.131,.019,.077,ink);
      }
      if(!o.brace)return false;
      B.rod(p(1.764,-.17),p(1.372,1.121),.128,white,6,.108);
      B.rod(p(1.372,1.121),p(-.217,6.835),.108,ash,7,.074);
      box(0,6.084,0,.692,.051,.172,iron);
      return false;
    case 'Canvas':{
      const cover='#5e84ab',cream='#d0d5ce';
      const n=20;
      const at=(i,t)=>{
        const a=i*2*Math.PI/n;
        return p(t*(1.72*Math.cos(a)+.082*Math.cos(4*a))-.121,
          1.197*(1-t*t)+t*.084*Math.sin(5.36*i),t*1.155*Math.sin(a)-.054);
      };
      for(let i=0;i<n;i++){
        for(const t of [0,.5,.75]){
          const u=t?t+.25:.5;
          B.quad(at(i,t),at(i,u),at(i+1,u),at(i+1,t),i<3||i>16?'#c3a675':i%4?cover:cream,
            '',.869+.103*Math.cos(i));
        }
      }
      for(const d of [-1,1])box(.688*d,.033,.975+.117*d,1.419,.202,.093,'#82715a');
      break;
    }
    case 'Pavilion':{
      const tiles='#693b2c',buff='#cb8c59';
      const N=8;
      const rim=(i,y,d)=>p(d*Math.cos(i*Math.PI/4+.392),y,d*Math.sin(i*Math.PI/4+.392));
      post(0,-.179,0,2.117,.428,buff,2.117,8);
      for(let i=0;i<N;i++){
        const a=.392+i*Math.PI/4;
        const x=1.977*Math.cos(a),z=1.977*Math.sin(a);
        box(x,.214,z,.323,2.497,.33,buff,'brick');
        for(const h of [.142,2.388,2.542])
          box(x,h,z,.421,.139,.434,'#ae653e');
        B.rod(rim(i,2.692,2.021),rim(i+1,2.692,2.021),.138,'#754125',6);
        B.tri(p(0,.248),rim(i,.25,2.118),rim(i+1,.25,2.118),ash,.94);
      }
      const rings=[[2.647,2.531],[2.816,2.531],[3.142,1.683],[3.627,1.061],
        [4.131,.598],[4.464,.251],[4.537,.012]];
      for(let i=0;i<24;i++)for(let j=1;j<rings.length;j++){
        const pos=(n,h)=>rim(n/3,...rings[h]);
        B.quad(pos(i,j-1),pos(i+1,j-1),pos(i+1,j),pos(i,j),j===1?iron:tiles,'',
          .951+.246*Math.cos(.253*i)+.055*(j%2));
        if(q&&!(i%3))B.rod(pos(i,j-1),pos(i,j),.029,'#90563e',5);
      }
      post(0,4.487,0,.147,.396,'#9b7955',.022,8);
      break;
    }
    case 'Buckthorn':
      for(let j=0;j<7;j++){
        const x=(j/6-.5)*L,b=relief(x),d=.382*Math.sin(2.824*j);
        const point=p(x,b,d),h=1.942+.527*Math.cos(j*2.15);
        for(let i=0;i<3;i++)B.tree((j+3)%5,...point,h,F.a+i*1.047,'#809081',.828);
        if(q>1)for(let i=0;i<8;i++){
          const y=.43+.611*(.5+.474*Math.sin(4*i+j));
          plane(x+.372*Math.cos(2.51*i),b+y,d+.46,.048,.077,'#e5af39');
        }
      }
      break;
    case 'Feeder':{
      const mint='#206676',dark='#292b2d',metal='#d3d5ca';
      box(0,-.139,0,2.19,.636,1.824,dark);
      box(0,.462,0,2.023,1.842,1.713,mint);
      box(0,2.296,0,2.134,.099,1.835,metal);
      box(-.276,2.392,-.148,.735,1.123,.615,mint);
      box(-.276,3.515,-.148,.876,.083,.717,dark);
      for(const x of [-.582,-.281,.019]){
        post(x,3.563,-.159,.064,.175,dark);
        post(x,3.699,-.159,.082,.043,ash);
        post(x,3.734,-.159,.05,.058,dark);
      }
      for(const d of [-1,1]){
        box(0,.537,d*.873,.819,1.563,.047,metal);
        box(.733,1.018,d*.941,.516,.695,.277,mint);
        const f=B.frame(...p(1.014*d,0,0),F.a+d*Math.PI/2);
        for(const x of [-.347,.347]){
          f.box(x,.533,0,.68,1.671,.047,metal);
          if(q){
            for(const h of [.72,1.979])f.box(x*1.906,h,.027,.039,.083,.047,ash);
            f.box(x*.191,1.28,.03,.031,.128,.045,iron);
          }
        }
        plane(-.644,1.754,d*.864,.113,.148,'#c29b3d');
      }
      break;
    }
    case 'LukoGuard':
      for(const x of [-r,r])post(x,relief(x)-.122,0,.048,.899,'#805442');
      for(const y of [.374,.668])box(0,y,0,L,.14,.088,c);
      break;
    default:return false;
  }
  return true;
}
