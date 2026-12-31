'use strict';

// The strip between the pine forest and the gardens has a very steep
// *cross* slope on the 32 m grid. Keep the longitudinal profile and let
// ground level fall away again outside the two wheel tracks.
const shishkinaGrids=[
  {x:-3800,X:-3672,z:3260,Z:3348,pitch:1},
  {x:-3672,X:-3592,z:3228,Z:3316,pitch:1},
  {x:-3592,X:-3520,z:3188,Z:3264,pitch:2},
  {x:-3520,X:-3448,z:3140,Z:3224,pitch:2},
  {x:-3448,X:-3376,z:3100,Z:3180,pitch:2},
  {x:-3376,X:-3304,z:3056,Z:3140,pitch:2},
  {x:-3304,X:-3232,z:3012,Z:3092,pitch:2},
  {x:-3232,X:-3160,z:2964,Z:3048,pitch:2},
  {x:-3160,X:-3072,z:2912,Z:3000,pitch:2}
];

const shishkinaPaths=[
  [-3110.45,2952.13,.232155,.972679],[-3345.46,3101.31,.510377,.859951]
];

function shishkinaGrade(x,z,h,sample,cell,nearest){
  const lane=nearest(x,z,cell.roads,s=>s.id===446901350);
  const smooth=t=>t<=0?0:t>=1?1:t*t*(3-2*t);
  if(lane&&lane.dist<14){
    const t=lane.t+lane.s.atStart;
    // Match the foot of the railway rise in the west and blend into the
    // main road at the opposite end. Keep the common nodes unchanged.
    const blend=smooth(t/9)*smooth((757-t)/25)*smooth((14-lane.dist)/9);
    const rise=17.43+.021*t+.185*smooth(t/7.55);
    const level=rise+(sample(lane.x,lane.z)-rise)*smooth((t-34)/57);
    const crown=.015*Math.min(3.2,lane.dist);
    h+=(level-crown-h)*blend;
  }
  // The paths meet the road almost at right angles. Feather the rise
  // along each path so the outer bank does not become a step across it.
  for(const [u,v,c,s] of shishkinaPaths){
    const t=(x-u)*c+(z-v)*s;
    if(t<2.8||t>=39)continue;
    const b=Math.abs((x-u)*s-(z-v)*c);
    if(b>=11)continue;
    const l=sample(u,v)-.04,r=sample(u+34*c,v+34*s);
    const y=l+(r-l)*Math.max(0,t-4.37)/(34-4.37);
    const fade=smooth(((lane?.dist??14)-3.51)/1.983)*smooth((11-b)/8.1)*smooth((39-t)/11);
    h+=(y-h)*fade;
  }
  return h;
}

// The last wall beside Mochalina is almost parallel to the street. The
// roofs behind it turn through a right angle, so the white gable, red
// loft and long side of the workshop come into view one at a time.
function detailShishkina(ctx){
  const {lot,cottage,apron,panel,gate,path,bush,tree,patches}=ctx;
  const {put,point,poly}=lot;
  const ash='#858079',teal='#32685a',rust='#7d3931',silver='#a4a49a';
  const base={shishkina:true,shape:'gabled',ridge:0,continuousFront:true,closedGable:true};
  const house=(id,front,tit,color,roof,H,t,gableColor=color,extra={})=>
    cottage(id,front,tit,color,roof,H,t,{...base,gableColor,...extra});
  house(-777,1,'chalkEnd','#c2c3b9','#afb0a8',2.796,2.388,'#c4c5bd');
  house(-787,1,'rearWorkshop','#939183','#78766e',2.707,2.355,'#99988f',
    {garage:true,plastered:true});
  house(-788,1,'brickAttic','#969084','#939287',2.733,1.952,'#ad5938',{garage:true});
  house(-791,1,'whiteLoft','#d1d1c5','#878679',4.938,5.55,'#d2d3cc',{floors:2});
  house(-795,1,'silverRoof','#ad593b','#d5d9d9',4.659,4.173,'#b35936',{floors:2});
  // North of the shop, the service track turns between the detached homes
  // and the railway. The two pale houses have separate ridges and yards.
  house(-784,3,'peachLoft','#c79570','#867665',4.308,3.051,'#c89a71',{floors:2});
  house(-798,3,'greenSlate','#d6cdb1',teal,4.608,3.286,'#e1ddc6',{plastered:true,floors:2});
  house(-799,3,'stoneWing','#b6b5a9','#376b55',3.57,2.92,'#afa991');
  for(const [id,H,t,c,roof] of [
    [-789,2.104,.499,'#9b907d','#78786e'],[-790,2.299,.901,'#9f8268','#776958'],
    [-792,2.461,1.209,'#c8bead',ash],[-793,2.63,1.37,'#998266','#5e6260'],
    [-794,2.248,.708,'#756950',ash],[-796,2.727,1.018,'#b6865c',silver],
    [-797,2.55,1.128,'#aa8d64',ash],[-800,2.636,1.558,'#bcac87',teal],
    [-801,2.423,1.035,'#867b71',ash]])
    cottage(id,3,'barn',c,roof,H,t,{shape:'gabled',ridge:0,garage:true,noReturns:true});

  // Keep the fence in short panels. A single straight sheet would both
  // float over the low end and cut off the right-hand turn by the gate.
  function run(kind,start,end,paint,extra={}){
    const [u,v]=start,[dx,dz]=[end[0]-u,end[1]-v];
    const count=Math.ceil(Math.hypot(dx,dz)/7.51);
    const at=i=>[u+dx*i/count,v+dz*i/count];
    for(let i=0;i<count;i++)panel('Shish'+kind,...at(i),...at(i+1),paint,extra);
  }
  const zinc=(a,b,c=silver,extra)=>run('Sheet',a,b,c,extra);
  const net=(a,b,extra)=>run('Mesh',a,b,'#675d4d',extra);
  const wall=(pts,c)=>{for(let i=1;i<pts.length;i++)zinc(pts[i-1],pts[i],c)};
  zinc([1678.57,21.324],[1676.821,9.12],'#949694',{faded:true});
  zinc([1676.821,9.12],[1675.381,1.433],'#9a9c97',{faded:true});
  net([1675.381,1.433],[1674.416,-3.02],{twin:true});
  zinc([1674.416,-3.02],[1673.552,-6.64],'#989d96');
  zinc([1673.552,-6.64],[1672.806,-11.01],'#a4a9a7',{twin:true});
  zinc([1672.806,-11.01],[1670.513,-24.553],'#999b9b');
  zinc([1670.513,-24.553],[1669.895,-27.412],'#969896',{leaning:true});
  wall([[1669.895,-27.412],[1664.36,-30.647],[1652.871,-32.957]],'#8c8f8e');
  net([1676.821,9.12],[1654.514,4.773],{low:true});
  net([1654.514,4.773],[1651.34,17.386]);
  net([1654.514,4.773],[1647.532,3.386]);
  net([1647.532,3.386],[1648.705,-6.844]);
  net([1674.923,28.781],[1660.521,26.036]);
  apron(1674.855,-.69,1681.902,-1.92,3.035);
  apron(1673.123,-8.7,1680.4,-9.867,3.327);
  path(1669.667,21.159,1675.631,14.173,.627);
  poly('gravel',[1669.42,-27.577],[1670.431,-23.271],[1672.559,-21.776],
    [1674.226,-22.437],[1673.381,-25.118],[1675.654,-30.144],[1673.357,-33.16]);

  // Along the inner bend the council pole is backed by an angled stay.
  // Both feet have collision, the open side of the triangle remains open.
  const posts=[
    [1686.158,.822,1.441,true],[1682.044,-24.213,1.392,true,true],
    [1656.219,-48.182,2.994,false],[1622.567,-52.841,3.015,true],
    [1591.138,-56.885,3.014,false]
  ];
  for(const [i,t] of posts.entries()){
    const [u,v,a,lamp,stay]=t,n=posts[i+1];
    put('titWestShishLamp',u,v,a,{step:.218,fenceWidth:.22,stay,lamp,meshSeat:true,
      next:n&&[...point(n[0],n[1]),lot.a+n[2]]});
    if(stay)put('titWestSolid',u+1.763*Math.sin(a),v+1.763*Math.cos(a),a,
      {step:.214,fenceWidth:.231});
  }
  // Gate, clumps of dry grass and the first vegetable garden. The
  // openings between fruit trees give a view of the roofs from the tracks.
  function grass(u,v,w,d,a=0){
    const c=Math.cos(a),s=Math.sin(a);
    const pos=(x,z)=>point(u+c*x+s*z,v-s*x+c*z);
    patches.push(['wornGrass',[[-1,-1],[1,-1],[1,1],[-1,1]]
      .flatMap(([x,z])=>pos(x*w/2,z*d/2)),
      {roughField:true,base:point(u,v),a:lot.a+a,w,d}]);
  }
  grass(1678.269,11.599,2.438,17.872,.152);
  grass(1674.436,-19.517,4.629,12.015,.145);
  grass(1684.114,-10.217,2.468,24.031,.137);
  grass(1655.249,10.162,17.149,13.23,-.163);
  grass(1662.354,-37.72,14.719,3.27,-.281);
  grass(1641.983,-41.381,27.292,3.834,-.151);
  grass(1620.673,-52.639,31.922,2.386,-.144);
  put('titWestShishGarden',1661.981,12.492,-.183,{step:10.245,skipBlock:true,meshSeat:true});
  put('titWestShishGarden',1654.166,-.858,-.16,{step:8.331,skipBlock:true,meshSeat:true});
  for(const t of [[1660.115,16.817,3.618],[1649.43,15.627,4.012],[1649.655,.034,3.257],
    [1658.476,8.528,3.832],[1634.628,-8.756,4.574],[1621.12,-6.894,5.088],
    [1650.888,-25.239,5.371],[1668.014,-25.181,2.713],[1642.455,-33.145,4.417],
    [1686.227,-14.41,1.914],[1679.89,-39.761,5.901]])tree(...t);
  for(const t of [[1678.702,18.733,1.218],[1676.599,5.752,1.448],[1677.121,4.255,.989],
    [1671.302,-5.411,1.943],[1672.867,-12.833,.888],[1670.92,-27.604,1.366],
    [1670.53,-28.343,.837],[1666.58,-24.366,2.063],[1665.466,-26.91,1.695],
    [1647.467,-2.735,1.94],[1647.454,1.696,1.828],[1647.386,4.423,2.399],
    [1650.337,11.723,1.944],[1650.791,15.594,1.665],[1662.113,16.986,1.185],
    [1671.318,10.934,1.441],[1672.896,10.721,1.838],[1674.057,11.471,1.208]])bush(...t);
  // Reconstruct the returns facing the pines from the garage axes.
  // Stop the dwarf fences short of the utility strip and the path.
  const palings=(p,q,paint,extra)=>run('Pales',p,q,paint,extra);
  const sage='#66806e',sand='#b69570';
  zinc([1652.871,-32.957],[1648.844,-33.818],'#87867e');
  net([1652.871,-32.957],[1650.948,-19.167]);
  palings([1648.844,-33.818],[1644.673,-34.553],sage);
  palings([1644.673,-34.553],[1643.539,-34.749],sage,{wicket:true});
  palings([1643.539,-34.749],[1638.205,-35.6],sage);
  zinc([1638.205,-35.6],[1634.025,-36.144],'#42665d',{twin:true});
  palings([1634.025,-36.144],[1628.755,-36.831],sage);
  net([1628.755,-36.831],[1624.803,-22.143]);
  net([1624.803,-22.143],[1620.363,-5.623],{low:true});
  zinc([1628.755,-36.831],[1620.353,-38.102],'#764336');
  palings([1620.353,-38.102],[1617.317,-38.558],sand);
  palings([1617.317,-38.558],[1616.223,-38.724],sand,{wicket:true});
  palings([1616.223,-38.724],[1611.557,-39.43],sand);
  zinc([1611.557,-39.43],[1607.586,-39.968],'#783e32',{twin:true});
  zinc([1607.586,-39.968],[1598.912,-41.174],'#853e35');
  net([1598.912,-41.174],[1594.517,-20.221]);
  net([1598.912,-41.174],[1591.427,-42.363]);
  net([1591.427,-42.363],[1589.978,-31.751]);
  apron(1636.115,-35.872,1638.456,-45.053,3.535);
  apron(1609.572,-39.699,1612.095,-49.115,3.513);
  path(1644.106,-34.651,1646.531,-44.234,.853);
  path(1616.77,-38.641,1619.358,-48.52,.724);
  path(1616.77,-38.641,1616.586,-25.243,.741);
  path(1644.106,-34.651,1644.843,-24.722,.833);
  poly('gravel',[1630.382,-22.557],[1634.297,-21.62],[1637.846,-35.608],[1634.369,-36.085]);
  poly('gravel',[1603.769,-25.057],[1606.906,-24.149],[1611.368,-39.522],[1607.854,-39.914]);
  grass(1649.549,-38.821,4.125,7.236,.221);
  grass(1626.729,-42.536,11.38,4.121,-.157);
  grass(1602.266,-44.186,8.808,5.417,-.127);
  put('titWestShishGarden',1600.848,-31.838,-.239,{step:6.442,skipBlock:true,meshSeat:true});
  for(const t of [[1648.324,-32.204,2.77],[1648.746,-34.996,1.203],
    [1647.346,-34.951,.946],[1641.443,-33.782,1.718],[1640.035,-34.211,1.205],
    [1640.697,-33.866,1.463],[1631.78,-37.304,.963],[1630.337,-37.55,1.361],
    [1629.876,-37.962,1.749],[1629.088,-37.848,1.304],[1622.932,-39.703,1.984],
    [1624.244,-39.295,1.563],[1623.337,-39.14,1.151],[1619.211,-36.913,2.578],
    [1614.234,-36.962,2.013],[1604.983,-41.632,1.726],[1603.871,-41.368,1.995],
    [1603.213,-41.704,1.521],[1601.218,-42.358,.944],[1592.643,-40.772,1.681]])bush(...t);
  for(const t of [[1630.788,-32.591,4.84],[1625.175,-33.138,3.913],[1622.967,-27.274,4.616],
    [1613.957,-32.437,4.927],[1601.166,-23.774,3.867],[1597.188,-43.617,5.383]])tree(...t);
  // Long south-facing yards. Keep the delivery entrance opposite the
  // shop and the two separate farm gateways out of the service road.
  const green='#326650';
  zinc([1680.606,107.646],[1669.754,102.408],rust);
  gate(1684.362,109.478,1680.606,107.646,rust);
  zinc([1688.789,111.421],[1684.362,109.478],rust);
  zinc([1688.789,111.421],[1679.211,131.571],'#7a4840');
  zinc([1695.535,114.263],[1688.789,111.421],green);
  zinc([1702.032,116.896],[1695.535,114.263],green,{twin:true});
  zinc([1716.655,122.953],[1702.032,116.896],green);
  wall([[1719.685,131.931],[1718.861,126.637],[1716.655,122.953]],green);
  wall([[1719.685,131.931],[1719.599,141.354],[1718.82,153.361]],green);
  gate(1718.672,157.543,1718.82,153.361,'#386553');
  zinc([1718.671,173.552],[1718.672,157.543],green);
  apron(1682.458,108.309,1691.294,85.625,3.314);
  apron(1698.773,115.601,1708.986,101.95,4.173);
  apron(1718.73,155.257,1725.619,155.464,3.998);
  const canopy=[1697.205,119.331,Math.PI-.387],cw=6.97,cd=8.151;
  put('titWestShishCanopy',...canopy,{step:cw,depth:cd,meshSeat:true,skipBlock:true});
  const [u,v,a]=canopy,c=Math.cos(a),s=Math.sin(a);
  for(const x of [-cw*.464,cw*.464])for(const z of [-cd*.469,0,cd*.469])
    put('titWestSolid',u+c*x+s*z,v-s*x+c*z,a,{step:.126,fenceWidth:.127});
  for(const t of [[1668.756,108.172,4.314],[1672.691,108.145,3.919],[1699.618,129.272,3.879],
    [1708.118,125.283,4.368],[1714.253,123.405,3.112],[1719.91,141.769,5.146],
    [1707.551,138.506,4.487],[1702.635,154.677,4.148],[1713.237,163.414,5.897]])tree(...t);
  for(const t of [[1677.284,104.776,1.948],[1678.987,105.537,1.84],[1686.752,109.807,1.453],
    [1699.338,112.782,.903],[1708.487,118.504,1.174],[1710.311,119.145,1.131],
    [1718.138,131.623,1.444],[1720.24,135.514,1.542],[1719.484,137.615,1.922],
    [1719.973,143.316,1.813],[1719.434,148.633,1.918],[1720.202,161.934,1.418]])bush(...t);
  grass(1705.781,93.703,12.311,3.226,-.847);
  grass(1712.695,114.819,5.839,6.445,-.391);
  grass(1720.961,141.551,2.69,18.583,.088);
  shishkinaVerge(ctx);
}

function drawShishkinaHouse(B,F,i,L,H,q,m,{window,rod,chimney,door}){
  const {p,box,plane}=F,k=m.tit,front=i===m.front,r=L/2,T=m.pitch;
  const white='#e9e7dc',iron='#55554c',brick='#ab563b',shadow='#383830',sand='#d9c09a';
  const workshop=k==='rearWorkshop',barn=k==='brickAttic';
  const loft=k==='whiteLoft',peach=k==='peachLoft',silver=k==='silverRoof';
  const green=k==='greenSlate',stone=k==='stoneWing',chalk=k==='chalkEnd';
  const narrow=(x,y,w,h,panes=1,trim=white)=>{
    plane(x,y-.05,.068,w+.121,h+.121,shadow);
    plane(x,y,.082,w,h,trim);
    for(let i=0;i<panes;i++){
      const c=x+w*((i+.5)/panes-.5);
      plane(c,y+.062,.094,w/panes-.091,h-.116,i%2?'#485059':'#3e4749');
      if(!q)continue;
      plane(c,y+h*.712,.099,w/panes-.091,h*.204,'#576467');
      box(c,y+h*.704,.105,w/panes-.062,.047,.03,trim);
    }
    if(q)box(x,y-.073,.107,w+.202,.067,.201,'#c7c7bc');
  };
  if(front){
    // Put the ridges above the roof mesh, at its actual pitch. Each
    // sheet runs downslope. The dark overlaps run at right angles to it.
    const top=H+T+.077,D=m.depth;
    const edge=chalk?'#b69a69':peach?white:green?'#326254':silver?'#a1a7a5':'#6d6a5e';
    const cap=silver?'#deded6':green||stone?'#497960':loft?'#87877c':'#797772';
    const span=green||stone?.212:silver?.417:.153;
    rod(0,top+.033,.271,0,top+.033,-D-.232,.071,cap);
    for(const d of [-1,1]){
      const e=r+.226;
      const roof=(f,z,h=0)=>p(d*e*f,top+.013-(T+.027)*f+h,z);
      B.quad(roof(0,.222),roof(1,.222),roof(1,-D-.197),roof(0,-D-.197),
        m.roof,'',d>0?.926:1.027);
      rod(d*e,top-T-.048,.253,d*e,top-T-.048,-D-.225,.057,edge);
      rod(0,top-.084,.208,d*e,H-.057,.208,.089,edge);
      if(!q)continue;
      const n=Math.ceil((D+.419)/span);
      const mat=loft?'#77786e':silver?'#a2a3a0':green||stone?'#1f5845':'#6b695e';
      for(let j=0;j<=n;j++){
        const z=.212-j/n*(D+.394);
        if(q<2&&j%3&&j!==n)continue;
        B.rod(roof(0,z,.011),roof(1,z,.011),q<2?.017:.023,
          j%5===1?cap:mat,4);
      }
      if(!silver&&!green&&!stone){
        const div=loft?6:4;
        for(let j=1;j<div;j++){
          const a=j/div,b=a+(loft?.036:.024);
          B.quad(roof(a,.219,.039),roof(b,.219,.039),roof(b,-D-.189,.039),roof(a,-D-.189,.039),
            j%2&&loft?'#767668':'#807e72','',d<0?.973:.86);
          B.rod(roof(b,.223,.041),roof(b,-D-.216,.041),.018,'#676760',4);
        }
      }
      if(q>1&&loft){
        for(let j=0;j<82;j++){
          const a=.129+.762*Math.abs(Math.sin(j*25.17)),b=a+.013+.028*(j%3);
          const z=.031-D*Math.abs(Math.cos(j*11.54));
          B.tri(roof(a,z,.05),roof(b,z-.117,.05),roof(a+.005,z+.094,.05),
            j%3?'#747569':'#99998c',.917);
        }
      }
    }
    if(q&&!workshop)for(let y=.119;y<T-.244;y+=.112){
      if(green||stone||silver&&y>2.66)continue;
      const w=(r-.07)*(1-y/T);
      box(0,H+y,.024,w*2,.014,.014,loft||chalk?'#aaa99d':peach?'#b0805e':'#8c5c46');
    }
    if(peach||green){
      for(const [x,y,t] of (peach?[[-3.243,3.713,.315],[-2.542,3.544,.249]]:
        [[-3.117,3.827,.692],[-2.394,4.018,.413]])){
        const D=B.frame(...p(x,y,.456),F.a+t);
        D.disk(0,0,.033,.326,'#bdbeb1',.88,18);
        D.disk(0,0,.048,.29,'#e4e3db',1,18);
        rod(x,y-.297,.119,x,y-.292,.459,.022,iron);
        B.rod(D.p(0,-.269,.043),D.p(.012,-.066,.415),.014,iron,4);
        if(q){
          D.box(0,-.093,.415,.079,.063,.071,'#67665b');
          rod(x,y-.304,.133,x,y-.511,.055,.014,iron);
          rod(x,y-.322,.063,x+.248,.474,.063,.009,'#4e4b40');
        }
      }
    }
  }

  if(!front){
    if(workshop||barn){
      if(i===2&&workshop){
        for(const x of [-4.293,2.117])narrow(x,1.172,.777,.815,2,sand);
        if(q){
          box(-.23,1.847,.054,L-.112,.097,.097,'#777465');
          for(let j=0;j<21;j++){
            const t=j/21;
            const y=.42+.522*Math.cos(21.33*t)**2;
            plane((t-.499)*(L-.312),H-y,.021,.081,y,'#8f8c7c');
          }
        }
      }
      return;
    }
    const back=i%2===1;
    if(loft||peach||green||silver){
      const n=back?2:3;
      for(let j=0;j<n;j++){
        const x=(j-(n-1)/2)*(back?L*.4:L*.292);
        if(j===0&&back)door(x,loft||silver?1.071:.321,1.034,2.052,sand,green?'#326356':'#705342');
        else window(x,.923,1.232,1.604,white,false,(j+i)%7);
        if(H>4.5&&!green&&!back)narrow(x,3.349,1.046,.875,2);
      }
      if(back&&!silver)narrow(0,H+.39,.967,1.186,2);
      if(back&&(silver||loft)){
        const x=-L*.146,cover=silver?'#754136':'#627b71';
        box(x,.767,.526,1.591,.262,1.097,'#858076');
        box(x,.007,.742,1.706,.849,1.496,'#74736b');
        box(x,3.303,.63,1.838,.069,1.152,iron);
        const ridge=p(x,3.876,1.273);
        for(const dir of [-1,1]){
          const u=x+dir*1.044;
          B.quad(p(x,3.876,.019),p(u,3.408,.019),p(u,3.408,1.273),ridge,cover,'fluted',.908);
          rod(x,3.876,1.273,u,3.408,1.273,.041,cover);
          rod(u,3.408,.019,u,3.408,1.273,.059,iron);
          if(q){
            rod(x+dir*.833,2.736,.108,x+dir*.833,3.307,1.064,.024,iron);
            const end=dir*(r-.138);
            rod(end,H+.026,.157,end,.636,.157,.068,cover);
            rod(end,.636,.157,end,.427,.378,.068,cover);
            for(let j=0;j<4;j++)box(end,1+j*.985,.103,.155,.053,.172,'#5a5a52');
            box(end,H-.177,.104,.239,.226,.194,'#6e746e');
          }
        }
        rod(-r,H-.062,.105,r,H-.062,.105,.068,white);
        box(x,3.429,.144,.247,.114,.186,'#eddbad');
        if(silver){
          for(let j=0;j<5;j++)box(0,H+.656+j*.079,.05,.548,.055,.086,iron);
          box(0,H+1.094,.088,.671,.061,.16,cover);
        }else{
          box(0,H+.288,.141,1.262,.12,.246,'#cccac3');
          box(0,H+1.636,.083,1.113,.079,.102,white);
        }
      }
    }else{
      if(back)door(-.78,.197,1.028,2.071,sand,'#705240');
      else for(const x of [-.235,.204])window(x*L,.86,.968,1.386,white,false,3);
    }
    return;
  }
  if(chalk){
    for(const x of [-1.242,1.089]){
      narrow(x,.949,1.217,1.327,2,'#948a73');
      box(x,2.332,.071,1.544,.097,.117,'#766e5c');
    }
    box(0,H-.087,.053,L+.123,.091,.117,'#b4ad97');
    box(0,H+.091,.057,L-.153,.112,.137,'#d8c6a9');
    if(q)for(let j=0;j<20;j++){
      const y=j*.111+.068,w=r*(1-(y+.046)/T);
      for(let x=-w+(j%2?.121:.276);x<w;x+=.31)
        plane(x,H+y-.047,.036,.015,.098,'#aaa99d');
    }
    chimney(-1.36,-7.696,1.944,'#967c61');
    if(q){
      rod(2.94,H-.17,.13,2.94,.131,.13,.048,'#9b8b74');
      for(const d of [-1,1])rod(0,H+T-.199,.18,d*(r-.06),H-.16,.18,.034,'#d3b075');
    }
    return;
  }
  if(workshop||barn){
    if(workshop){
      door(-.952,.164,2.964,2.093,'#887459','#716d5f');
      narrow(1.639,1.217,.776,.827,2,'#ad9d7a');
      for(const x of [-.217,.198])
        plane(x,H+.393,.093,.341,.706,x<0?'#33342c':'#413f38');
      box(0,H+.351,.112,.967,.044,.168,'#75614b');
      if(q)for(let j=0;j<19;j++){
        const x=(j-9)*.309,y=T*(1-Math.abs(x)/r);
        const h=.113+.613*Math.abs(Math.sin(j*12.01));
        plane(x,H+y-h,.04,.031+.062*(j%3),h,'#89877c');
      }
    }else{
      const sand='#b9a789';
      box(0,H-.223,.049,L,.297,.109,sand);
      box(0,H+.364,.044,L*.744,.138,.093,'#c77d53');
      plane(0,H+.442,.068,.536,.591,sand);
      plane(0,H+.464,.079,.436,.527,'#36352d');
      door(.047,.16,2.65,2.004,sand,'#67695e');
    }
    return;
  }
  if(loft){
    for(const x of [-2.156,1.973]){
      window(x,.848,1.321,1.566,white,true,6);
      narrow(x,3.359,1.113,1.523,2);
      if(q)box(x,4.871,.119,1.391,.12,.143,'#ceb7a1');
    }
    narrow(.041,H+1.219,.72,1.926,2);
    box(.041,H+3.157,.112,1.165,.181,.126,'#c17e62');
    if(q){
      for(const d of [-1,1])box(.04+.469*d,H+2.656,.072,.149,.531,.131,'#c0846e');
      for(let j=0;j<8;j++)box(.04+(j-3.5)*.136,H+3.297,.113,.124,.168,.143,'#c39376');
    }
    chimney(-2.047,-4.953,4.732,'#ac866d');
    return;
  }
  if(silver){
    for(const x of [-3.88,-1.561,2.651])window(x,1.005,1.326,1.544,white,false,5);
    narrow(.042,H+.019,2.195,1.886,4);
    for(const d of [-1,1]){
      box(1.256*d,H-.842,.156,.159,3.083,.315,brick);
      rod(0,H+T-.171,.279,d*1.52,H+2.061,.279,.082,white);
      rod(0,H+T-.037,.296,d*1.634,H+2.114,.296,.107,'#b9bdbb');
    }
    box(0,H-.12,.197,2.64,.119,.466,white);
    B.tri(p(0,H+T-.149,.192),p(-1.431,H+2.167,.192),p(1.431,H+2.167,.192),brick,.91);
    chimney(1.276,-6.219,3.864,'#a85e3f');
    return;
  }
  if(peach){
    for(const x of [-2.793,-.336,2.428])window(x,.964,1.253,1.544,white,false,5);
    plane(0,3.206,.026,L,1.079,brick,'brick');
    box(0,3.129,.052,L+.036,.132,.131,white);
    box(0,H-.021,.042,L-.071,.092,.146,'#d0bb92');
    narrow(-.078,3.938,1.751,1.773,2);
    for(const d of [-1,1]){
      const x=d*2.744;
      B.tri(p(x-.342,H+.407,.098),p(x+.338,H+.407,.098),p(x,H+.854,.098),shadow,.84);
      rod(x-.404,H+.399,.122,x,H+.951,.122,.043,white);
      rod(x+.404,H+.399,.122,x,H+.951,.122,.043,white);
      box(x,H+.331,.131,.913,.067,.117,white);
    }
    chimney(2.118,-4.135,2.815,'#9c9788');
    return;
  }
  if(green){
    box(0,3.308,.143,3.179,2.286,.516,'#dfd9c1');
    const D=B.frame(...p(0,3.652,.418),F.a);
    D.plane(0,0,.006,2.702,1.606,white);
    for(const x of [-.864,0,.864]){
      D.plane(x,.071,.016,.781,1.466,x===0?'#364341':'#495652');
      D.box(x,1.253,.032,.797,.046,.069,white);
    }
    D.box(0,-.078,.061,2.984,.114,.238,white);
    D.box(0,1.611,.057,3.331,.119,.46,'#336c56');
    for(const x of [-2.626,.111,2.749])window(x,1.076,1.364,1.582,white,false,5);
    plane(.031,H+1.734,.069,.318,.437,'#989477');
    chimney(-2.668,-4.326,2.77,'#aba594');
    return;
  }
  if(stone){
    for(const x of [-2.373,.368,2.887])window(x,.916,1.293,1.588,white,false,4);
    narrow(0,H+.228,1.147,1.392,2);
    if(q)for(let j=0;j<44;j++){
      const x=r*.927*Math.sin(j*4.631);
      if(Math.abs(x)<.76)continue;
      plane(x,H-.364+(j%8)*.111,.028,.273,.077,j%2?'#a29f91':'#c3c0b4');
    }
  }
}

function drawShishkinaProp(B,F,o,q,rod,relief,k,world){
  const {p,box,post}=F,{step:L,paint}=o;
  const r=L/2,rust='#763422',metal='#4b4d43',white='#e1ddc9';
  const base=(u,v)=>{
    const [x,,z]=p(u,0,v);
    return world.surface(x,z)-world.surface(o.x,o.z);
  };
  if(k==='Sign'||k==='Locker'||k==='Weeds'||k==='Stumps')return drawShishkinaVerge(B,F,o,q,rod,base,k);
  if(k==='Lamp'){
    const pole='#8c877a';
    B.rod(p(0,-.139),p(.056,1.234),.135,'#bec0b4',7,.118);
    B.rod(p(.056,1.234),p(.168,7.127),.118,pole,7,.083);
    if(o.stay){
      const y=base(0,1.763);
      B.rod(p(0,y-.113,1.763),p(.154,6.212,.126),.13,'#989384',7,.09);
      box(.142,5.896,.136,.236,.099,.411,metal);
      box(.159,6.124,.137,.233,.103,.371,metal);
    }
    const heights=[5.322,5.911,6.485,7.024];
    for(const [j,h] of heights.entries()){
      const z=j%2?.185:-.18;
      box(.156,h-.051,z*.47,.193,.057,.316,metal);
      if(q){
        post(.156,h-.014,z,.038,.144,'#514838');
        post(.156,h+.044,z,.064,.043,'#52483c');
      }
    }
    if(o.lamp){
      rod(.181,6.693,-.234,.181,7.25,-1.882,.043,'#414943');
      rod(.181,6.127,0,.181,7.076,-1.302,.039,'#52514d');
      box(.18,7.229,-1.961,.321,.117,.752,'#65706c');
      box(.18,7.154,-1.962,.288,.091,.665,'#d9d9c8');
      if(q)for(const d of [-1,1])box(.18+.146*d,7.129,-1.982,.023,.139,.724,'#858982');
    }
    if(q){
      box(.046,1.574,-.131,.156,.208,.027,white);
      for(const x of [.023,.072])box(x,1.633,-.151,.019,.119,.022,metal);
    }
    if(q&&o.next){
      const [x,z,a]=o.next,D=B.frame(x,world.surface(x,z),z,a);
      for(const [j,h] of heights.entries()){
        if(q<2&&j%2===0)continue;
        const t=j%2?.185:-.18;
        B.wire(p(.156,h+.109,t),D.p(.156,h+.109,t),.492+j*.038,.016,metal,12);
      }
    }
    return;
  }
  if(k==='Pales'){
    const n=Math.ceil(L/2.276),w=L/n;
    for(let i=0;i<=n;i++){
      const x=w*i-r,y=relief(x),c=o.wicket?metal:'#75684f';
      box(x,y-.123,0,.088,1.613,.091,c);
      if(!i)continue;
      const a=x-w,b=relief(a);
      for(const h of [.341,1.035])rod(a,b+h,-.034,x,y+h,-.034,.046,c);
      if(!q)continue;
      if(o.wicket){
        rod(a,b+.341,-.041,x,y+1.035,-.041,.039,c);
        box(a+.225,b+.914,.111,.331,.257,.117,'#335469');
        box(a+.225,b+1.16,.119,.37,.045,.147,'#345e76');
        box(a+.225,b+1.103,.174,.223,.022,.021,'#373d39');
        box(x-.113,y+.997,.083,.167,.031,.086,c);
      }
      const m=Math.round(w/.152),top=1.328;
      for(let j=0;j<m;j++){
        const t=(j+.5)/m,u=a+w*t,z=b+(y-b)*t;
        const h=top-.057*Math.cos(t*2*Math.PI)+.027*Math.sin(j+u);
        box(u,z+.085,.042,.106,h-.085,.043,paint);
        if(q>1)B.tri(p(u-.053,z+h,.063),p(u+.053,z+h,.063),p(u,z+h+.072,.063),paint,.951);
      }
    }
    return;
  }
  if(k==='Mesh'){
    const h=o.low?1.171:1.591,n=o.twin?2:Math.ceil(L/2.677),w=L/n;
    for(let i=0;i<=n;i++){
      const u=i*w-r,y=relief(u),c=o.twin?'#504937':paint;
      post(u,y-.131,0,o.twin?.048:.033,h+.224,c);
      if(!i)continue;
      const a=u-w,b=relief(a),d=y-b;
      for(const t of [.176,h])rod(a,b+t,0,u,y+t,0,o.twin?.033:.017,c);
      if(o.twin){
        rod(a+.033,b+(i===1?.176:h),.011,u-.035,y+(i===1?h:.176),.011,.023,c);
        box(a+.015,b+.165,.013,.047,h-.153,.041,c);
      }
      if(q)for(const slope of [-1,1]){
        const count=q>1?17:9;
        for(let j=1-count;j<count;j++){
          const du=w*j/count,t=Math.max(0,-du),v=Math.min(w,w-du);
          const z=x=>b+.176+d*x/w+(h-.176)*(slope<0?1-(x+du)/w:(x+du)/w);
          B.rod(p(a+t,z(t)),p(a+v,z(v)),.007,'#696352',3);
        }
      }
    }
    return;
  }
  if(k==='Sheet'){
    const n=o.twin?2:Math.max(1,Math.ceil(L/1.683)),w=L/n;
    const h=o.twin?1.838:o.leaning?1.667:o.faded?1.568:1.738;
    const gray=paint[1]==='9'||paint[1]==='a';
    const foot=o.twin?rust:gray?'#767368':'#494239';
    for(let j=0;j<=n;j++){
      const u=j*w-r,y=relief(u);
      if(o.twin||q)box(u,y-.114,.007,o.twin?.087:.062,h+.18,o.twin?.102:.064,foot);
      if(!j)continue;
      const dx=u-w,b=relief(dx);
      const left=b+h+.027*Math.sin(j),right=y+h+.027*Math.sin(j+1);
      const s=o.leaning?-.062:o.twin?.019:.005;
      B.quad(p(dx,b-.08),p(u,y-.08),p(u,right,s),p(dx,left,s),paint,'fluted',.939);
      rod(dx,left,s,u,right,s,.022,gray?'#b3b0a1':foot);
      if(o.twin){
        for(const z of [.035,-.035]){
          rod(dx,b+.211,z,u,y+.211,z,.027,foot);
          rod(dx,left-.139,z,u,right-.139,z,.023,foot);
        }
        rod(dx,left+.146,0,u,right+.146,0,.039,gray?white:'#889a8e');
        rod(dx,b+.064,.041,dx,left+.146,.041,.039,foot);
        if(j===2)rod(u,y+.053,.041,u,right+.146,.041,.039,foot);
        box(.153,relief(.153)+1.008,.055,.313,.068,.071,foot);
        box(.057,relief(.057)+.932,.078,.075,.106,.066,'#49362c');
      }
      if(q>1){
        const N=Math.ceil(w/.171);
        for(let i=1;i<N;i++){
          const t=i/N,x=dx+t*w;
          rod(x,b+(y-b)*t+.041,.016,x,left+(right-left)*t-.014,s+.019,.012,paint);
          if(gray&&o.faded&&i%3===0)box(x,b+(y-b)*t+.014,.008,.069,.178,.018,'#89775e');
        }
      }
    }
    if(o.leaning)for(const t of [-.835,-.504,.693]){
      const h=relief(t);
      rod(t,h,.458,t+.151,h+1.546,-.03,.095,t<0?'#97633f':'#835836');
    }
    return;
  }

  if(k==='Canopy'){
    const d=o.depth/2,h=2.877,t=.911;
    for(const dir of [-1,1]){
      const x=dir*r;
      B.quad(p(0,h+t,d),p(x,h,d),p(x,h,-d),p(0,h+t,-d),
        dir>0?'#2b6847':'#3e7954','fluted',.94);
      rod(x,h,d,x,h,-d,.075,'#295638');
      for(const z of [-d*.938,0,d*.938]){
        const u=x*.928,y=base(u,z);
        box(u,y-.107,z,.126,h-y+.146,.127,'#3c5943');
        rod(u,h-.05,z,0,h+t-.063,z,.051,metal);
        rod(u,h-.063,z,0,h-.063,z,.052,metal);
        if(q)for(let j=1;j<=4;j++){
          const a=j/5;
          rod(u*a,h-.054,z,u*(a+.127),h+t*(1-a)-.174,z,.025,metal);
        }
      }
      if(q)for(let z=-d;z<d;z+=.173)
        rod(0,h+t+.01,z,x,h+.013,z,.017,'#285d43');
    }
    rod(0,h+t+.027,d,0,h+t+.027,-d,.078,'#527456');
    return;
  }
  if(k==='Garden'&&q){
    const stalk='#806e44',leaf=['#65713a','#5d662f','#806f45','#897c47','#79833f'];
    for(let i=0;i<5;i++){
      const v=(i-2)*.871;
      for(let j=0;j<13;j++){
        const a=L*j/13-r,b=L*(j+1)/13-r;
        const soil=(x,z)=>p(x,base(x,z)+.043,z);
        B.quad(soil(a,v-.293),soil(b,v-.293),soil(b,v+.293),soil(a,v+.293),
          (i+j)%3?'#685136':'#705b3d');
        const x=(a+b)/2+.093*Math.sin(j+i);
        const y=base(x,v),h=.322+.343*Math.cos(j*2.445+i)**2;
        if(!((i*4+j)%7))continue;
        rod(x,y,v,x+.049,y+h,v,.014,stalk);
        for(let l=0;l<(q>1?6:3);l++){
          const alpha=l*2.3+i+j,c=Math.cos(alpha),s=Math.sin(alpha);
          const f=(t,u,b)=>p(x+.027+t*c+u*s,y+h*.49+b,v+t*s-u*c);
          B.tri(f(0,0,0),f(.229,-.115,.063),f(.297,.091,.119),leaf[(l+i+j)%5],.927);
          B.tri(f(.229,-.115,.063),f(.311,.017,-.079),f(.297,.091,.119),leaf[(l+i+j)%5],.874);
        }
      }
    }
  }
}

// The pale, narrow surface at the T-junction flares across the
// unpaved verge. The through carriageway keeps its darker colour.
function paintShishkina(g,q,roads,patch,cx,cz,reach){
  const stretches=[];
  let west=false;
  for(const s of roads){
    if(s.id!==866328549&&s.id!==446901350)continue;
    const turn=s.id===866328549;
    west=west||turn;
    // Keep the two ends of the road out of the perpendicular traffic.
    const a=turn?Math.max(0,4.87-s.atStart):0,b=turn?s.d:Math.min(s.d,755.84-s.atStart);
    if(b<=a)continue;
    const x=s.x+s.dx*a,z=s.z+s.dz*a;
    stretches.push({...s,x,z,X:s.x+s.dx*b,Z:s.z+s.dz*b,d:b-a,atStart:s.atStart+a,turn});
  }
  if(!stretches.length)return;
  g.save();g.lineCap='round';g.lineJoin='round';
  for(const s of stretches)patch(s,.921,'#87796aa1');
  for(const s of stretches)patch(s,.482,'#a69b85');
  for(const s of stretches)patch(s,.177,'#bdb3a3');
  for(const s of stretches)patch(s,0,s.turn?'#abaaa5':'#a7a49f');
  let seed=7291;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  if(q)for(const s of stretches){
    const t=(cx-s.x)*s.dx+(cz-s.z)*s.dz,limit=1.415*reach+6;
    const start=Math.max(0,Math.floor(t-limit)),end=Math.min(s.d,Math.ceil(t+limit));
    g.save();g.translate(s.x,s.z);g.rotate(Math.atan2(s.dz,s.dx));
    g.lineCap='butt';
    const w=s.width/2;
    for(const dir of [-1,1]){
      g.save();g.scale(1,dir);
      g.beginPath();g.moveTo(start,w*.524);
      for(let j=start;j<end;j++)
        g.lineTo(Math.min(j+1,end),w*.524+.026*Math.sin((j+s.atStart)*.813));
      g.lineWidth=.482;g.strokeStyle='#65625e20';g.stroke();
      for(let i=start;i<end;i++){
        seed=(Math.floor(s.atStart*7135)+dir*8903+i*24873)|0;
        const d=Math.min(1,end-i);
        for(let j=0;j<21;j++){
          g.fillStyle=j%3?'#d3c7b17f':'#786d6163';
          g.fillRect(i+d*rand(),w-.144+.716*rand(),.037+rand()*.16,.024+rand()*.084);
        }
        if(rand()<.078&&d>.82){
          g.strokeStyle='#69656294';g.lineWidth=.045;
          g.beginPath();g.moveTo(i,w+.038);
          for(let j=1;j<=7;j++)g.lineTo(i+j*.071+rand()*.175,w-j*.156+rand()*.143);
          g.stroke();
        }
      }
      g.restore();
    }
    g.restore();
  }
  if(west&&Math.abs(cx+3786)<reach+17&&Math.abs(cz-3269)<reach+17){
    g.save();g.translate(-2429.30190454,2266.52594795);g.rotate(2.48289465633);
    // Separate the inner radius by the old concrete and the nearly
    // straight edge by the bushes. No kerb or raised traffic island.
    const edge=(x=0)=>{
      g.beginPath();g.moveTo(1685.669+x,21.616);
      g.bezierCurveTo(1686.362+x,27.133,1688.115+x,30.042,1695.884,24.526+x);
    };
    for(const [w,c] of [[1.535,'#75614d96'],[.981,'#776757'],[.385,'#9b8e79']]){
      edge(.036);g.lineWidth=w;g.strokeStyle=c;g.stroke();
    }
    edge();
    g.lineTo(1688.619,31.406);g.lineTo(1680.539,38.472);
    g.quadraticCurveTo(1683.432,35.542,1683.268,32.438);
    g.lineTo(1682.123,21.833);g.closePath();
    const gradient=g.createLinearGradient(1684.231,22.37,1688.06,32.436);
    gradient.addColorStop(0,'#abaaa509');gradient.addColorStop(.21,'#adaaa7');
    gradient.addColorStop(.63,'#afa8a2');
    gradient.addColorStop(1,'#a09892');
    g.fillStyle=gradient;g.fill();
    if(q){
      edge(.214);g.strokeStyle='#745c4ca3';g.lineWidth=.102;g.stroke();
      edge(-.041);g.strokeStyle='#72584377';g.lineWidth=.085;g.stroke();
      edge(-.983);g.strokeStyle='#806f6152';g.lineWidth=.385;g.stroke();
      edge(-1.427);g.strokeStyle='#7c726733';g.lineWidth=.537;g.stroke();
      seed=39403647;
      for(let j=0;j<1612;j++){
        const u=1682.702+rand()*12.49,v=21.907+rand()*15.628;
        if(v>33.746-(u-1685.98)*.911||u<1682.872+.219*(v-26))continue;
        if(v<26.825&&u>1686.709+.397*(v-23.921))continue;
        if(u>1688.776&&v<28.271-.294*(u-1688.776))continue;
        g.fillStyle=j%2?'#e1d7bc66':'#65574787';
        g.fillRect(u,v,.034+rand()*.113,.058+rand()*.108);
      }
    }
    g.restore();
  }
  g.restore();
}

function shishkinaVerge({lot,bush}){
  const {put,point,poly}=lot;
  put('titWestShishSign',1681.836,33.871,2.783,{step:.079,fenceWidth:.087});
  put('titWestShishStumps',1670.743,-25.438,-.273,{step:1.55,skipBlock:true,meshSeat:true});
  // The small yellow box behind the shop sits between two pale ruts.
  // Leave their junction and the track past the green gate fully open.
  put('titWestShishLocker',1689.66,75.662,Math.PI-.339,
    {step:1.353,fenceWidth:.966,small:true,meshSeat:true});
  put('titWestShishLocker',1694.267,102.831,Math.PI-.395,
    {step:2.61,fenceWidth:1.043,meshSeat:true});
  put('titWestShishLocker',1706.79,72.27,Math.PI-.145,
    {step:1.965,fenceWidth:1.12,cage:true,meshSeat:true});
  // Match the footprint to the protective rails. The two pipe
  // elbows on the unguarded cabinet also project past the casing.
  for(const [u,v,a,l,t] of [
    [1689.66,75.662,Math.PI-.339,.726,.471],
    [1706.79,72.27,Math.PI-.145,2.25,1.297]
  ])for(const k of [-1,1]){
    const c=Math.cos(a),s=Math.sin(a);
    put('titWestSolid',u+s*k*t,v+c*k*t,a,{step:l*2+.06,fenceWidth:.077});
    put('titWestSolid',u+c*k*l,v-s*k*l,a+Math.PI/2,{step:t*2+.06,fenceWidth:.077});
  }
  put('titWestSolid',1694.267,102.831,Math.PI-.395,{step:3.72,fenceWidth:.114});
  for(const [u,v,w,d] of [[1689.66,75.662,.897,.743],[1694.267,102.831,1.636,.866],
    [1706.79,72.27,2.117,1.21]])poly('gravel',[u+w,v-d],[u+w,v+d],[u-w,v+d],[u-w,v-d]);
  const post=[[1681.79,86.45],[1692.617,96.893],[1710.382,117.684],[1719.834,149.335],
    [1718.192,181.017],[1718.304,213.129]];
  for(let i=1;i<post.length;i++){
    const [u,v]=post[i];
    put('titWestLine',u,v,1.834,{step:.214,fenceWidth:.212,tag:i===2,next:point(...post[i-1])});
  }
  for(const t of [[1678.826,30.298,3.257],[1680.219,28.733,3.021],[1677.041,23.893,2.079],
    [1677.027,17.886,1.866],[1676.171,14.618,1.417],[1673.852,3.291,1.448],
    [1671.484,1.317,1.717],[1669.156,1.473,1.295],[1670.621,3.222,1.635],
    [1673.317,29.609,1.94],[1682.495,34.091,1.641],[1680.965,26.103,1.032],
    [1689.719,-22.156,1.606],[1689.344,-20.603,1.52],[1688.627,-20.31,1.937],
    [1689.918,-19.959,1.611],[1689.415,-21.116,2.832],[1688.832,-21.686,2.157],
    [1677.349,-48.822,3.935],[1674.109,-47.288,2.634],[1674.135,-43.961,2.06],
    [1690.521,110.415,2.385],[1691.766,110.218,1.927],[1693.314,111.422,2.639],
    [1687.372,109.54,1.946],[1704.831,123.426,3.216],[1706.934,124.105,3.682]])bush(...t);
  // Preserve the slim trunks and the gap around the old forest path.
  for(let i=0;i<38;i++){
    const u=1558.37+i%19*5.724+Math.sin(7.13*i)*1.59;
    const v=-78.417+.119*(u-1572.13)+Math.sin(9.182*i)*2.991-Math.floor(i/19)*9.536;
    if(u>1653.75)continue;
    put('tree',u,v,i*.336,{height:19.427+3.156*Math.sin(1.717*i),wild:true,pine:true,bor:true});
  }
  for(let i=0;i<19;i++){
    const u=1672.493+i%6*4.881+Math.sin(4.713*i)*2.18;
    const v=-72.379+6.233*Math.floor(i/6)+Math.cos(i*1.526)*2.302;
    if(u<1676.1||u<1680.38&&v>-60.82)continue;
    put('tree',u,v,i*.483,{height:15.129+3.553*Math.sin(2.329*i),wild:true,pine:true,bor:true});
  }
  // Keep the firebreak beside the railway clear. The stand between
  // the ballast and the curving track closes the view down Shishkina.
  for(let i=0;i<70;i++){
    const v=-78.852-6.344*Math.floor(i/7)+Math.cos(i*1.521)*1.695;
    const u=1662.356+(v+79)*.559+i%7*4.881+Math.sin(7.764*i)*1.178;
    put('tree',u,v,i*.593,{height:17.886+3.517*Math.sin(1.356*i),wild:true,pine:true,bor:true});
  }
  // Patchy autumn growth on the disused field, short beside the entrance,
  // with taller dry stems against the zinc and the little wire gate.
  for(const [u,v,a,w,d,h] of [
    [1679.133,18.632,1.718,10.38,.932,.821],[1677.249,8.941,1.747,8.984,1.083,.877],
    [1676.457,2.598,1.728,3.929,.943,.758],[1674.883,-4.233,1.752,3.598,.907,.796],
    [1672.614,-16.398,1.723,7.372,1.003,.786],[1671.79,-22.407,1.718,4.235,1.148,.583],
    [1680.008,11.947,1.686,13.521,.744,.373],[1689.347,16.843,1.475,9.418,3.573,.39],
    [1690.192,21.861,.601,6.173,2.361,.411],[1693.625,15.731,1.16,9.089,3.863,.568],
    [1699.143,15.19,.621,8.891,4.633,.556],[1689.398,6.63,1.607,9.169,4.573,.503],
    [1690.596,-3.274,.261,13.159,6.367,.774],[1684.879,-9.991,1.677,11.32,2.362,.488],
    [1685.556,-19.997,1.839,7.923,4.417,.548],[1682.059,-31.823,2.055,7.993,3.718,.646],
    [1656.932,-36.489,-.237,12.715,3.664,.474],[1642.348,-40.916,-.139,4.173,3.996,.513],
    [1633.228,-42.378,-.139,3.657,3.332,.475],[1648.523,-39.496,-.139,1.891,2.619,.416],
    [1684.263,91.386,-.382,12.315,3.165,.495],[1708.976,79.726,.407,12.61,4.754,.536],
    [1712.077,86.054,1.175,10.743,3.483,.578],[1725.417,64.919,-.2,12.199,5.47,.688],
    [1727.73,78.429,1.269,15.843,5.557,.598]])
    put('titWestShishWeeds',u,v,a,{step:w,depth:d,height:h,skipBlock:true,meshSeat:true});
}

function drawShishkinaVerge(B,F,o,q,rod,base,k){
  const {p,box,post,plane}=F;
  const white='#e8e4d8',grey='#898981',blue='#244867',yellow='#c79b33',umber='#6e5542';
  if(k==='Sign'){
    post(0,-.076,0,.033,2.1,grey);
    const center=1.926;
    function octagon(z,r,c){
      const xy=i=>p(r*Math.sin(Math.PI*(i+.5)/4),center+r*Math.cos(Math.PI*(i+.5)/4),z);
      for(let j=0;j<8;j++)B.tri(p(0,center,z),xy(j),xy(j+1),c,.939);
    }
    octagon(-.047,.368,grey);
    octagon(.047,.368,white);
    octagon(.052,.336,'#a12125');
    if(q){
      // Condensed white STOP lettering cut directly into the octagon.
      for(const [x,shape] of [[-.176,'111100100010111'],[-.06,'111010010010010'],
        [.061,'111101101101111'],[.179,'111101111100100']])
        for(let i=0;i<15;i++)if(shape[i]==='1')plane(x+(i%3-1)*.029,center+.051-.034*Math.floor(i/3),
          .062,.03,.035,white);
      for(const y of [center-.123,center+.123])box(0,y,-.041,.435,.048,.03,grey);
    }
    return;
  }
  if(k==='Stumps'){
    for(let i=0;i<9;i++){
      const v=i%3*.164-.146,y=-.016+.154*Math.floor(i/3),x=i%2?.094:-.18;
      B.rod(p(x-.515,y+.057,v),p(x+.513,y+.173,v+.088),.099,umber,7,.073);
      B.rod(p(x+.513,y+.173,v+.088),p(x+.526,y+.175,v+.088),.064,'#c39863',7,.067);
    }
    for(let i=0;i<3;i++)rod(-.539+i*.411,.016,.208,-.567+i*.365,1.093+i*.208,-.166,.066,'#85765c');
    return;
  }
  if(k==='Locker'){
    const r=o.step*.436,d=o.small?.49:.679,c=o.small?blue:yellow;
    const h=o.small?.566:o.cage?1.029:1.324,w=r*1.63;
    box(0,-.18,0,2*r+.224,.293,d+.31,'#b3b0a7');
    box(0,h,0,w,o.small?.473:1.127,d,yellow);
    box(0,h+(o.small?.464:1.11),0,w+.106,.067,d+.112,'#8e762f');
    for(const dir of [-1,1]){
      const x=r*dir;
      post(x*.602,.074,0,.059,h,c);
      if(!o.small){
        rod(x*.72,h+.262,0,x*1.588,h+.262,0,.058,yellow);
        post(x*1.588,.043,0,.058,h+.219,yellow);
      }
      if(q){
        box(w*.245*dir,h+.041,d/2+.011,w*.456,o.small?.347:1.024,.029,'#c39937');
        box(.064*dir,h+.19,d/2+.034,.042,.093,.051,'#4e4b45');
      }
    }
    if(o.cage||o.small){
      const l=o.small?r+.136:r+1.393,t=o.small?.471:1.297,H=o.small?1.344:1.188;
      for(const dir of [-1,1]){
        const v=dir*t;
        for(const x of [-l,l])post(x,base(x,v)-.062,v,.039,H+.136,blue);
        for(const y of [.24,H])rod(-l,y,v,l,y,v,.027,blue);
        rod(dir*l,H,-t,dir*l,H,t,.027,blue);
      }
      if(q&&o.cage)for(const d of [-1,1])for(let x=-l;x<l;x+=.228)rod(x,.19,d*t,x,H,d*t,.011,blue);
    }
    return;
  }
  if(!q)return;
  const w=o.step,d=o.depth,h=o.height,c=['#796940','#615b34','#536233','#555c2d','#78713c'];
  let seed=Math.floor((o.x-3*o.z)*741);
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const n=Math.ceil(w/1.49);
  let a=base(-w/2,-d/2),b=base(-w/2,d/2);
  for(let i=1;i<=n;i++){
    const u=w*i/n-w/2,A=base(u,-d/2),B1=base(u,d/2);
    for(let j=0;j<(q>1?24:11)*Math.sqrt(d);j++){
      const t=rand(),r=rand(),x=u-(1-t)*w/n,v=d*(r-.5);
      const y=(a+(A-a)*t)*(1-r)+(b+(B1-b)*t)*r-.082;
      const H=h*(.248+.702*rand()**1.774),tx=.126*rand()-.061,col=c[j%c.length];
      B.tri(p(x-.043,y,v),p(x+.043,y,v),p(x+tx,y+H,v+.047),col,.984);
      B.tri(p(x,y,v-.052),p(x,y,v+.052),p(x-.093,y+H*.831,v+tx),col,.886);
      if(q>1&&j%13===1){
        rod(x,y,v,x+tx,y+H*1.13,v,.009,umber);
        B.tri(p(x+tx-.019,y+H-.053,v),p(x+tx+.016,y+H-.065,v),p(x+tx,y+H*1.17,v),'#ae9566');
      }
    }
    a=A;b=B1;
  }
}
