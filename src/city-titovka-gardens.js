'use strict';

// The roses along the road, the garden at No. 131, and the low houses
// below the pine wood. The position of each gate follows its own ramp.
function detailTitovkaGardens(ctx){
  const {lot,cottage,apron,panel,sheet,gate,path,bush,tree}=ctx;
  const {put,poly}=lot;
  const pale='#cec8b9',lead='#817c71',red='#aa6041',metal='#96948c';
  const blue='#284878',sky='#547597',sea='#2d756e';
  const slope={shape:'gabled',ridge:0,continuousFront:true,closedGable:true};
  cottage(-755,3,'silverDishes',pale,'#857e70',3.626,4.087,
    {...slope,gableColor:pale,noReturns:true});
  cottage(-756,3,'slipGarage',pale,'#60635d',2.636,.758,
    {flatRoof:true,noReturns:true,garage:true});
  cottage(-757,3,'pairWedges',red,'#857d74',5.31,4.133,
    {...slope,gableColor:red,noReturns:true});
  cottage(-760,1,'baySea','#90b3b0','#736f68',3.515,2.369,{brightSeams:true});
  cottage(-762,1,'cutHip','#9c5037','#7f796a',3.418,3.126,
    {flatRoof:true,continuousFront:true,noReturns:true});
  cottage(-763,1,'blueTriangle',red,'#b3b6b5',3.515,2.827,
    {...slope,gableColor:'#244e94',noReturns:true});
  cottage(-764,1,'whiteKites','#ac6949','#777267',3.393,2.952,{brightSeams:true});
  cottage(-768,1,'slenderShed','#679449','#766e63',2.692,1.127,
    {shape:'gabled',ridge:1,garage:true});
  cottage(-771,1,'bayAwning',red,'#818581',2.364,1.113,
    {shape:'gabled',ridge:0,garage:true,noReturns:true});
  for(const [id,H,t] of [
    [-758,2.487,1.458],[-759,2.679,1.738],[-761,2.572,1.863],[-765,2.51,.635],
    [-766,2.584,1.385],[-767,2.484,.46],[-769,2.694,1.338],[-770,2.523,1.175],[-772,2.838,1.607]])
    cottage(id,id===-758||id===-759||id===-772?3:1,'barn',
      id===-759||id===-772?'#847b61':id%2?red:metal,id%5?lead:'#814931',H,t,
      {shape:'gabled',ridge:id===-758?1:0,garage:true});

  // Two blue gates and a narrow walk between two separate beds. The
  // grey sheet backs both islands. A grape arbour stands behind the wicket.
  const metalFence=(l,z,u,v,c=metal)=>panel('Zinc',l,z,u,v,c);
  panel('InsetBlue',1586.875,79.643,1583.342,79.142,sky,{rim:blue});
  metalFence(1583.342,79.142,1582.878,79.052);
  metalFence(1595.272,80.768,1586.875,79.643);
  panel('InsetBlue',1599.655,81.346,1595.272,80.768,sky,{rim:blue,wicket:true});
  metalFence(1604.166,81.987,1599.655,81.346);
  apron(1585.195,79.347,1585.769,74.655,3.462,'pavers');
  apron(1597.358,81.034,1597.884,76.244,4.173,'pavers');
  path(1582.865,79.417,1582.922,75.991,.43);
  panel('SilverBed',1595.294,79.914,1586.97,78.769,'#939484',{fenceWidth:1.393,count:4});
  panel('SilverBed',1595.557,77.969,1587.156,76.807,'#8e8d7f',
    {fenceWidth:.651,count:14,slim:true});
  // Narrow paved walks either side of the main gate.
  path(1586.951,77.467,1595.412,78.661,.69);
  path(1599.901,79.825,1603.343,80.183,.762);
  panel('SilverBed',1603.941,81.187,1599.783,80.635,'#938c7d',
    {fenceWidth:1.156,count:5,roses:true});
  panel('SilverBed',1583.113,78.395,1582.651,78.344,'#938c7d',
    {fenceWidth:.953,count:2,roses:true});
  poly('puddle',[1586.823,75.688],[1587.94,75.572],[1593.929,76.328],
    [1595.317,76.706],[1592.753,76.736],[1588.019,76.233]);
  put('titWestVineTable',1594.948,83.115,Math.PI-.151,{step:8.137});
  for(const [u,v] of [[1590.926,82.503],[1598.968,83.727]])
    put('titWestSolid',u,v,0,{step:.091,fenceWidth:.091});
  for(const p of [[1586.941,91.471,2.284],[1590.793,86.722,2.118],
    [1597.376,90.23,1.69],[1600.172,85.912,2.295],[1598.275,86.477,2.347],
    [1604.811,80.907,1.358],[1606.476,79.47,1.217],[1605.771,78.821,.719]])bush(...p);
  for(const p of [[1599.315,92.905,3.76],[1601.603,90.814,4.287],[1585.033,112.435,4.051],
    [1601.521,109.41,4.925],[1616.199,103.592,3.876],[1618.228,96.987,3.551]])tree(...p);

  metalFence(1609.07,82.562,1604.166,81.987,sea);
  panel('Serif131',1613.721,83.051,1609.07,82.562,sea,{plate:'131'});
  metalFence(1626.576,84.305,1613.721,83.051,sea);
  metalFence(1626.576,84.305,1624.671,95.574,'#9b9686');
  metalFence(1624.671,95.574,1622.977,101.416,'#858076');
  metalFence(1604.166,81.987,1601.988,94.018,'#94958c');
  poly('gravel',[1606.037,76.501],[1613.749,77.073],[1613.581,77.987],
    [1609.384,77.521],[1609.874,80.092],[1609.497,82.547],
    [1609.049,82.537],[1608.584,80.604]);
  apron(1611.293,82.835,1611.884,77.81,3.501,'pavers');
  put('titWestCoolSeat',1614.861,82.548,Math.PI-.103,
    {step:2.136,fenceWidth:1.107,paint:sea});
  panel('FloralEdge',1614.456,79.153,1613.518,82.396,sea,{box:true});
  panel('FloralEdge',1617.816,78.643,1615.651,79.061,sea);
  panel('FloralEdge',1625.725,77.64,1617.816,78.643,sea);
  panel('FloralEdge',1626.576,84.305,1625.725,77.64,sea);
  panel('SilverBed',1616.551,81.492,1614.102,81.251,'#9d8760',
    {count:3,roses:true,fenceWidth:1.343});
  panel('SilverBed',1624.847,80.661,1620.739,80.891,'#8c7966',
    {count:5,roses:true,fenceWidth:1.296});
  poly('pavers',[1616.603,80.588],[1618.552,80.792],[1618.46,81.558],
    [1617.388,81.417],[1617.085,83.331],[1616.266,83.291]);
  path(1615.082,78.574,1615.661,80.472,.424);
  for(const p of [[1614.996,80.392,1.284],[1616.397,82.533,1.346],[1616.858,79.513,.618],
    [1619.613,82.279,1.099],[1621.511,83.031,.798],[1624.298,82.795,1.119],
    [1623.955,79.243,.932],[1621.691,79.76,.564],[1623.578,81.854,.696]])bush(...p);
  tree(1625.055,82.997,2.36);
  tree(1624.891,87.364,6.382);
  tree(1619.212,93.027,3.707);
  detailPinesVerge(ctx);
}

function detailPinesVerge({lot,patches,panel,apron,tree,bush,sheet,garden,gate}){
  const {put,point,poly}=lot;
  const teal='#22634c',chalk='#9ebcb0',rust='#87574a',sage='#497877';
  const rut=(u,v,x,z)=>westWheelTracks(lot,patches,u,v,x,z);
  garden(1580.533,54.91,1582.341,54.936,sage);
  gate(1582.341,54.936,1586.205,55.375,teal,{rim:chalk});
  garden(1586.205,55.375,1593.943,56.307,'#4c7e77');
  garden(1593.943,56.307,1594.136,55.075,'#527678');
  gate(1594.136,55.075,1598.09,55.523,teal,{rim:'#808e8b'});
  panel('FloralEdge',1598.09,55.523,1597.522,59.432,'#436478');
  panel('FloralEdge',1597.522,59.432,1606.184,60.561,'#476673');
  panel('FloralEdge',1606.184,60.561,1606.751,56.349,'#476673');
  panel('RussetGate',1606.751,56.349,1611.213,56.964,'#506c8c',{rim:rust});
  sheet(1611.213,56.964,1612.047,57.053,'#436086');
  // The repeated lettering on this board belongs to the gate, not a shop.
  panel('Property',1620.697,58.239,1625.504,58.719,'#124c3a',{rim:'#268373'});
  panel('WhiteKites',1625.504,58.719,1634.345,60.337,teal,{count:5});
  panel('WhiteKites',1634.345,60.337,1634.997,57.401,teal,{count:2});
  apron(1623.094,58.59,1622.782,60.572,5.057,'pavers');
  rut(1582.178,68.561,1584.049,54.832);
  rut(1592.057,69.158,1596.18,54.879);
  rut(1608.122,69.894,1608.971,56.883);
  rut(1619.758,69.247,1622.88,60.204);
  poly('puddle',[1604.289,69.243],[1604.925,68.917],[1607.388,68.956],
    [1608.388,68.603],[1610.588,68.84],[1612.657,68.697],[1613.985,69.488],
    [1611.458,69.838],[1606.51,69.534]);
  poly('gravel',[1611.375,65.11],[1611.711,62.54],[1613.883,62.648],
    [1615.396,63.891],[1614.489,65.215]);
  put('titWestSand',1613.428,63.939,.091,{step:2.611,fenceWidth:1.55,paint:'#63616a'});
  // The two series of poles are staggered and do not follow the bend
  // together. The taller supports carry the line past the gable.
  put('borPole',1601.591,66.431,-.039,{index:128,num:21,next:point(1626.286,66.492)});
  put('borPole',1626.286,66.492,.145,{index:129,num:22,next:point(1647.771,60.451)});
  // A staggered pine belt forms the skyline behind Shishkina. Keep
  // a clear strip within the bend of the dirt track to the railway.
  for(let i=0;i<99;i++){
    const u=1455.36+6.04*(i%33)+3.19*Math.sin(i*2.39);
    const v=-91.57+.135*(u-1446)-11.71*Math.floor(i/33)+5.18*Math.cos(1.386*i);
    if(u>1628.06+.667*(v+120.2)-8)continue;
    put('tree',u,v,i*1.234,{height:18.913+2.86*Math.cos(i*2.71)+Math.sin(i)*1.71,
      wild:true,pine:true,bor:true});
  }
  for(const [u,v,h] of [[1481.38,1.42,11.86],[1501.98,-6.14,10.06],[1508.57,.96,14.82],
    [1513.82,-2.77,16.91],[1536.45,3.98,12.67],[1547.59,2.38,10.23],
    [1573.24,2.04,17.33],[1576.13,-1.84,16.53],[1581.32,-1.54,16.39],
    [1590.49,4.32,12.94],[1604.93,2.75,11.16],[1614.76,-.62,13.21],
    [1620.44,6.54,12.08],[1637.73,3.12,12.71],[1638.54,7.53,10.22]])
    put('tree',u,v,u*1.14,{height:h,wild:true,pine:h>14,bor:h>14});
  for(const [x,z,h] of [[1582.732,61.516,2.967],[1586.311,57.779,4.112],
    [1587.064,61.735,2.706],[1589.342,65.823,2.31],[1591.268,57.854,2.915],
    [1596.557,64.283,4.615],[1597.851,61.704,2.326],[1598.331,65.683,2.437],
    [1601.077,57.926,3.988],[1604.323,57.472,2.84],[1604.563,62.111,2.063],
    [1614.199,61.214,3.187],[1616.078,61.633,3.763],[1625.262,63.852,1.81],
    [1627.477,62.338,2.584],[1630.892,62.915,1.99],[1632.891,64.382,2.367]])tree(x,z,h);
  for(const p of [[1587.431,54.978,.778],[1593.046,55.827,.708],[1587.614,63.231,1.517],
    [1596.211,65.293,1.181],[1595.076,66.316,.935],[1598.864,62.456,1.215],
    [1598.749,64.236,1.507],[1598.786,66.845,1.191],[1599.147,65.723,1.387],
    [1600.474,62.881,1.826],[1602.076,59.47,1.468],[1605.214,59.028,1.162],
    [1601.168,63.062,1.39],[1600.214,63.749,1.273],[1613.894,61.124,1.785],
    [1615.521,62.691,1.374],[1616.922,61.853,1.752],[1617.337,62.624,.83],
    [1615.822,59.588,1.253],[1629.437,61.987,1.739],[1631.492,61.631,1.193]])bush(...p);
}

// The hip is cut short on the approach to the bend. The lower roof
// reaches all four sides. Above the timber line two pitched planes
// continue to the ridge and close against little triangular gables.
function drawTitovkaCutRoof(B,F,L,H,q,m){
  const {p}=F,r=L/2+.319,h=H+.127,d=m.depth+.61,lo=.325,hi=lo-d;
  const setback=2.481,y=h+1.972,top=h+m.pitch,W=r-setback;
  const zinc='#c1c2b9',lead='#605f58';
  for(const [z,s] of [[lo,-1],[hi,1]]){
    const t=z+s*setback;
    B.quad(p(-r,h,z),p(r,h,z),p(W,y,t),p(-W,y,t),m.roof,'',s>0?.849:.945);
    B.tri(p(-W,y,t),p(W,y,t),p(0,top,t),m.roof,.913);
    B.rod(p(-r,h-.043,z),p(r,h-.043,z),.081,lead,6);
    for(const a of [-1,1]){
      B.rod(p(a*r,h,z),p(a*W,y+.029,t),.067,zinc,5);
      B.rod(p(a*W,y,t),p(0,top,t),.063,zinc,5);
    }
    if(q){
      const n=Math.ceil(W/.163);
      for(let j=-n;j<=n;j++){
        const x=j*W/n;
        B.rod(p(x,h+.013,z),p(x,y+.012,t),.014,'#989589',4);
        B.rod(p(x,y,t),p(x,y+(top-y)*(1-Math.abs(x/W)),t-s*.011),.012,lead,4);
      }
    }
  }
  for(const a of [-1,1]){
    B.quad(p(a*r,h,lo),p(a*W,y,lo-setback),p(a*W,y,hi+setback),p(a*r,h,hi),m.roof,'',a===1?.782:1.074);
    B.quad(p(a*W,y,lo-setback),p(0,top,lo-setback),p(0,top,hi+setback),p(a*W,y,hi+setback),m.roof,'',a===1?.743:1.098);
    B.rod(p(a*r,h-.034,lo),p(a*r,h-.034,hi),.077,lead,5);
  }
  B.rod(p(0,top+.034,lo-setback),p(0,top+.034,hi+setback),.073,zinc,5);
}

function drawTitovkaGardensFront(B,F,L,H,q,m,{window,rod,chimney,door,relief}){
  const {p,box,post,plane}=F,r=L/2;
  const chalk='#deddd1',blue='#215083',lead='#69685e',cream='#d8d1bd';
  const pink='#b26e50',iron='#323232',pane='#445967',oak='#794a2d',white='#e5e5dd';
  const bay=(x,y,w,h,n=2,lintel=chalk)=>{
    window(x,y,w,h,white,false,5);
    for(let i=1;i<n;i++)box(x+(i/n-.5)*w,y+.019,.103,.071,h-.032,.077,white);
    for(const d of [-1,1])box(x+d*(w/2+.055),y-.062,.072,.089,h+.121,.087,lintel);
    box(x,y+h+.044,.103,w+.31,.099,.206,lintel);
    box(x,y-.097,.103,w+.305,.109,.233,white);
    if(!q)return;
    for(const d of [-1,1]){
      const u=x+d*(w*.5+.068);
      box(u,y+h-.108,.113,.146,.179,.124,lintel);
      B.tri(p(u,y+h-.247,.151),p(u,y+h+.101,.151),p(u+.189*d,y+h+.101,.151),lintel,F.s);
    }
    box(x,y+h+.133,.109,w+.397,.085,.261,lintel);
  };
  switch(m.tit){
    case 'silverDishes':{
      for(const x of [-3.101,0,3.101])bay(x,1.215,1.474,1.476,2,blue);
      const y=4.081;
      window(0,y,1.722,1.677,white,false,4);
      box(0,y,.098,.077,1.691,.069,white);
      // The wrought balcony is extremely shallow, with five linked scrolls.
      box(0,y-.146,.408,2.822,.151,.91,'#57554e');
      for(const x of [-1.322,1.322]){
        post(x,y-.025,.847,.036,.83,iron);
        rod(x,y+.81,.847,x,y+.81,.046,.032,iron);
        if(q)for(let i=1;i<5;i++)post(x,y-.027,.158*i,.015,.811,iron);
      }
      for(const h of [.031,.78])rod(-1.332,y+h,.847,1.332,y+h,.847,.029,iron);
      if(q){
        for(let i=0;i<5;i++){
          const x=(i-2)*.515;
          for(const d of [-1,1]){
            const u=x+d*.182;
            const at=j=>{
              const a=j*.452,R=.199*(1-.037*j);
              return [u-d*R*Math.cos(a),y+.394+R*Math.sin(a),.842];
            };
            for(let j=0;j<17;j++)rod(...at(j),...at(j+1),.012,iron);
          }
          post(x,y,.832,.014,.789,iron);
        }
        // Small fan light at the ridge and the old aerial above it.
        const Y=H+m.pitch-.867;
        B.tri(p(-.86,Y,.056),p(.86,Y,.056),p(0,H+m.pitch-.126,.056),pane,.641);
        for(let j=-2;j<=2;j++)rod(0,Y,.082,.393*j,Y+.741-.218*Math.abs(j),.082,.021,chalk);
        rod(0,H+m.pitch-.098,-.619,0,H+m.pitch+1.667,-.619,.022,iron);
        for(let i=0;i<5;i++)rod(-.186,H+m.pitch+.712+.197*i,-.601,.244,H+m.pitch+.712+.197*i,-.613,.014,lead);
        for(const [x,h,R,a] of [[-1.397,5.449,.553,-.394],[-1.42,4.501,.437,-.57],[-1.576,3.392,.329,-1.167]])
          splitDish(B,F,x,h,R,a,q);
      }
      box(2.917,H+.912,-8.77,.676,4.316,.614,pink,'brick');
      box(2.917,H+5.183,-8.77,.783,.088,.739,lead);
      for(const d of [-1,1])post(2.917+d*.224,H+5.22,-8.77,.036,.247,iron);
      box(2.917,H+5.434,-8.77,.923,.065,.719,iron);
      break;
    }
    case 'slipGarage':{
      splitSlope(B,F,-r-.18,H+.784,r+.27,H+.104,.228,-m.depth-.087,m.roof,blue,q);
      B.tri(p(-r,H,.035),p(r,H,.035),p(-r,H+.614,.035),cream,F.s);
      door(.079,.012,3.105,2.16,lead,'#888781');
      box(-.126,1.027,.073,.359,1.117,.089,'#33302b');
      break;
    }
    case 'pairWedges':{
      box(0,-.165,.013,L,2.092,.039,'#776f65');
      door(2.031,.015,3.601,1.881,lead,'#477674');
      box(0,1.888,.032,L+.102,.094,.216,'#7c4835');
      for(const x of [-2.347,2.133]){
        window(x,2.926,2.268,1.421,white,false,5);
        for(const d of [-1,1])box(x+d*.396,2.929,.139,.074,1.409,.049,white);
        box(x,2.815,.121,2.371,.077,.261,white);
      }
      if(q)for(let i=0;i<44;i++)box(L*((i+.5)/44-.5),H-.303,.072,.153,.143,.137,'#984d33');
      box(0,H-.174,.067,L+.107,.118,.232,'#b9714a');
      bay(0,H+.595,1.562,1.527,2,'#d7c3a9');
      box(0,H+1.161,.161,1.582,.067,.041,white);
      for(const d of [-1,1]){
        const a=[d*1.989,H+.511,.083],b=[d*2.844,H+.511,.083],c=[d*1.989,H+1.293,.083];
        B.tri(p(...a),p(...b),p(...c),pane,F.s*.792);
        rod(...a,...b,.036,white);rod(...b,...c,.036,white);rod(...c,...a,.036,white);
      }
      B.tri(p(-.95,H+m.pitch-.788,.056),p(.95,H+m.pitch-.788,.056),
        p(0,H+m.pitch-.014,.056),'#453f39',.786);
      chimney(-1.238,-5.127,1.907,'#856055');
      break;
    }
    case 'baySea':{
      for(const x of [-2.814,0,2.833])relief(x,1.235,1.102,1.348,'#98aeb4',white,5);
      box(0,.034,.027,L,.368,.065,'#a47762','brick');
      box(0,H-.209,.068,L+.12,.094,.21,'#a9b5b4');
      splitDish(B,F,1.565,3.019,.286,.418,q);
      break;
    }
    case 'cutHip':{
      drawTitovkaCutRoof(B,F,L,H,q,m);
      box(0,-.071,.029,L,.712,.072,'#557976','brick');
      box(0,.632,.039,L+.12,.084,.173,'#8ba591');
      for(const x of [-2.777,.064,2.778])bay(x,1.163,1.028,1.433);
      box(0,H-.274,.043,L,.211,.136,'#4e796d');
      box(0,H-.041,.049,L+.126,.093,.233,'#a8b8b2');
      post(-.035,H+2.142,-5.037,.147,1.573,'#756247');
      if(q){
        post(-.031,H+3.517,-5.04,.021,1.014,'#494c4d');
        rod(-1.073,H+4.41,-5.04,1.085,H+4.41,-5.04,.019,iron);
        for(let i=0;i<5;i++)
          rod(i*.366-.742,H+4.41,-5.421,i*.366-.742,H+4.41,-4.71,.017,iron);
      }
      break;
    }
    case 'blueTriangle':{
      plane(0,.433,.026,L,H-.456,'#588663','brick');
      for(const x of [-r+.205,-1.403,r-.27])
        box(x,.274,.065,.431,H-.474,.103,'#7096a9','brick');
      box(0,H-.119,.097,L,.113,.11,'#995433');
      box(0,.006,.043,L,.317,.061,'#984733','brick');
      for(const x of [-2.709,.277,2.845]){
        bay(x,1.106,x<0?1.23:1.021,1.316);
        if(x<0)box(x,2.007,.17,1.191,.057,.044,chalk);
      }
      const top=H+m.pitch+.014;
      for(const d of [-1,1]){
        rod(0,top+.128,.149,d*(r+.367),H+.058,.149,.081,white);
        box(d*(r-.076),H-.287,.156,.123,.149,.318,'#b7b7aa');
      }
      if(q){
        const n=Math.floor(L/.173);
        for(let i=0;i<n;i++){
          const x=L*((i+.5)/n-.5),h=m.pitch*(1-Math.abs(x/r));
          plane(x,H+.021,.056,.038,h,'#233d76');
        }
        rod(r-.019,H-.074,.154,r-.418,H-.532,.212,.048,white);
        rod(r-.418,H-.532,.212,r-.426,.162,.213,.049,white);
        rod(r-.425,.169,.211,r-.388,.096,.52,.049,white);
      }
      break;
    }
    case 'whiteKites':{
      for(const x of [-2.92,-.122,2.691]){
        bay(x,1.077,1.087,1.423);
        box(x,.947,.098,1.282,.142,.163,'#e2d9d4');
      }
      box(0,H-.14,.047,L+.104,.119,.202,'#8a4d39');
      box(0,.015,.063,L,.432,.075,'#857365');
      chimney(.69,-4.852,1.721,'#92543e');
      break;
    }
    case 'slenderShed':
      door(-.157,.041,2.987,2.223,lead,'#365144');
      break;
    case 'bayAwning':
      door(0,.021,3.241,2.147,lead,'#3c6555');
      for(const d of [-1,1])post(d*1.791,-.107,1.211,.038,2.432,iron);
      B.quad(p(-r,2.31,1.439),p(r,2.31,1.439),p(r,2.666,.018),
        p(-r,2.666,.018),'#669d98','',1.004);
      break;
    default:return false;
  }
  return true;
}

function drawGardensReturn(B,F,L,H,q,i,m,window,rod){
  if(i%2!==0)return false;
  const r=L/2,{box,plane}=F;
  if(m.tit==='pairWedges'){
    box(0,-.091,.02,L,2.007,.051,'#746a60');
    box(0,1.904,.037,L,.131,.094,'#994c32');
    if(i===2){
      window(r-2.147,2.978,1.338,1.354,'#dad6ce',false,5);
      window(r-4.735,2.978,1.338,1.354,'#dad6ce',false,5);
    }
    return true;
  }
  if(m.tit==='cutHip'){
    plane(0,.352,.038,L,H-.432,'#548875','brick');
    box(0,-.052,.051,L,.751,.049,'#466c69');
    return true;
  }
  if(m.tit==='silverDishes'){
    if(i===2)window(r-3.154,1.211,1.47,1.461,'#224e81',false,4);
    return true;
  }
  if(m.tit==='blueTriangle'){
    const x=(i===0?1:-1)*r;
    box(x*.661,.247,.043,2.83,H-.328,.072,'#769eb1','brick');
    return true;
  }
  return false;
}

function drawTitovkaGardensProp(B,F,o,q,rod,relief,k,world){
  const {p,box,post,plane}=F,{paint:c,step:L}=o,r=L/2;
  const steel='#646862',milk='#e4e3d8',shadow='#252d2a',soil='#5c4c3a';
  const base=(x,z)=>{
    const [u,,v]=p(x,0,z);
    return world.surface(u,v)-world.ground(o.x,o.z);
  };
  function mail(x,y,z,C){
    box(x,y,z,.281,.354,.079,C);
    if(!q)return;
    box(x,y+.312,z+.019,.32,.068,.142,C);
    plane(x,y+.278,z+.041,.199,.026,shadow);
    post(x+.107,y+.073,z+.053,.012,.021,steel);
  }
  function cutPanel(x,y,z,w,h,col){
    const t=.114;
    const points=[[-w/2+t,0],[w/2-t,0],[w/2,t],[w/2,h-t],
      [w/2-t,h],[-w/2+t,h],[-w/2,h-t],[-w/2,t]];
    for(let i=0;i<8;i++){
      const a=points[i],b=points[(i+1)%8];
      B.tri(p(x+a[0],y+a[1],z),p(x+b[0],y+b[1],z),p(x,y+.5*h,z),col,F.s);
    }
  }
  function pillar(x,color,hat){
    const t=relief(x);
    box(x,t-.113,0,.126,2.179,.126,color);
    if(hat)for(let i=0;i<4;i++){
      const start=j=>p(x+(j%3===0?-.094:.094),t+2.058,j<2?-.094:.094);
      B.tri(start(i),start((i+1)%4),p(x,t+2.237,0),hat,F.s*(i%2?.716:1));
    }
  }
  switch(k){
    case 'Zinc':{
      const n=Math.max(1,Math.round(L/1.653));
      for(let i=0;i<n;i++){
        const w=L/n,x=w*(i+.5)-r,y=relief(x);
        box(x,y-.111,0,w+.006,2.027,.049,c);
        if(q){
          box(x-.5*w,y-.114,.006,.029,2.032,.073,'#6d756e');
          for(const h of [.176,.935,1.722])box(x-.5*w+.018,y+h,.057,.024,.021,.022,steel);
        }
      }
      break;
    }
    case 'InsetBlue':
    case 'Serif131':
    case 'RussetGate':{
      const green=k==='Serif131',rust=k==='RussetGate',rim=o.rim||'#35766b';
      const edge=o.wicket||green||rust?.999:0;
      const posts=green?[-r,-r+edge,edge*.5,r]:[-r,-edge*.5,r-edge,...(edge?[r]:[])];
      for(const x of (edge?[0,1,3]:[0,2]))pillar(posts[x],rim,rust?null:green?'#ded4a9':rim);
      for(let i=0;i<posts.length-1;i++){
        const x=(posts[i+1]+posts[i])*.5,y=relief(x),w=posts[i+1]-posts[i];
        const wicket=edge&&i===(green?0:2);
        box(x,y+.046,-.016,w-.018,1.944,.074,rim);
        if(!green){
          if(!rust)cutPanel(x,y+.094,.026,w-.131,1.824,c);
          else{
            plane(x,y+.076,.033,w-.083,1.876,'#d4caba');
            for(let j=0;j<2;j++)cutPanel(x,y+.111+.911*j,.041,w-.125,.904,c);
            if(q)for(let j=0;j<23;j++){
              const u=x+Math.sin(j*.514+i)*w*.411;
              plane(u,y+.17+.993*(j%2)+.314*Math.sin(j)*Math.sin(j),.052,
                .042+.033*Math.cos(j),.045+(j%3)*.035,'#773d2c');
            }
          }
        }else{
          for(let j=0;j<2;j++)cutPanel(x,y+.094+.91*j,.051,w-.041,.893,c);
          box(x,y+.967,.062,w-.016,.028,.027,'#2d685b');
          if(wicket){
            plane(x,y+1.438,.077,.471,.039,shadow);
            box(x,y+1.461,.089,.51,.034,.052,steel);
          }
        }
        if(wicket){
          box(x+(green?.335:-.339),y+.849,.096,.073,.193,.031,'#454a44');
          box(x+(green?.268:-.285),y+.964,.119,.184,.023,.043,shadow);
        }else if(o.wicket&&i===1)mail(x+w*.289,y+1.163,.095,'#204681');
        if(o.plate&&i===1)plane(x-.308,y+1.564,.084,.524,.271,'white',o.plate,1.097);
      }
      break;
    }
    case 'Property':{
      const cols=[-r,-r+.636,r-1.239,r-.336,r];
      for(const x of cols)box(x,relief(x)-.042,0,.142,2.024,.129,o.rim);
      for(let i=1;i<cols.length;i++){
        const x=(cols[i-1]+cols[i])*.5,w=cols[i]-cols[i-1],y=relief(x);
        box(x,y+.063,0,w,1.833,.061,c);
        if(q)for(let j=0,n=Math.round(w/.088);j<n;j++){
          box(x+w*((j+.5)/n-.5),y+.067,.032,.019,1.82,.017,'#205542');
        }
      }
      box(r-.535,.969,.082,.182,.047,.093,milk);
      // A repeated word, not a phone number.
      box(-.273,1.361,.076,1.913,.473,.048,'#9a3634');
      for(const y of [1.379,1.598])plane(-.273,y,.111,1.791,.211,'white','ПРОДАЕТСЯ',1.012);
      break;
    }
    case 'WhiteKites':
    case 'FloralEdge':{
      const n=o.count||Math.ceil(L/2.369),w=L/n,kite=k==='WhiteKites',H=kite?.995:.85;
      for(let i=0;i<=n;i++){
        const x=-r+i*w,y=relief(x);
        post(x,y-.078,0,.034,H+.241,c);
        if(!i)continue;
        const m=x-.5*w,t=relief(m);
        for(const h of [.086,H]){
          rod(x-w,relief(x-w)+h,0,x,y+h,0,.025,c);
        }
        const count=Math.ceil(w/(q?.105:.264));
        for(let j=1;j<count;j++){
          const a=x-j*w/count;
          const h=relief(a)+.082;
          post(a,h,0,.014,H-.087,c);
        }
        if(kite){
          for(const s of [-1,1])for(const d of [-1,1])
            rod(m,t+.515+.299*s,.039,m+.363*d,t+.515,.039,.024,milk);
          for(const s of [-1,1])
            rod(m+.511*s,t+.515,.04,m+s*(w*.5-.035),t+.515,.04,.019,milk);
        }
      }
      if(o.box){
        post(0,-.183,0,.049,1.498,c);
        mail(0,.944,.069,'#5e968b');
      }
      break;
    }
    case 'CoolSeat':{
      const cover='#5e5651';
      for(const d of [-1,1]){
        for(const z of [-.244,.113])box(d*(r-.162),-.157,z,.13,.568,.096,soil);
        box(d*(r-.162),.344,-.282,.113,.629,.086,steel);
        post(d*r,-.14,.383,.052,2.117,c);
        rod(d*r,1.874,.383,d*r,2.012,-.532,.047,c);
        rod(d*r,1.438,.38,d*r,1.994,-.159,.024,c);
      }
      for(let j=0;j<4;j++)box(0,.388,-.246+.132*j,L-.164,.065,.124,'#4e7965');
      for(let j=0;j<3;j++)box(0,.541+.122*j,-.23,L-.119,.108,.053,c);
      B.quad(p(-r,1.847,.621),p(r,1.847,.621),p(r,2.026,-.659),p(-r,2.026,-.659),cover,'',.866);
      rod(-r,1.847,.615,r,1.847,.615,.054,c);
      for(let j=0;j<=8;j++)post(-r,.163,.423-j*.113,.012,1.694,c);
      if(q){
        for(let i=0;i<19;i++)rod(-r+i*L/18,1.849,.629,-r+i*L/18,2.045,-.66,.019,cover);
        for(let i=0;i<12;i++){
          const [x,y,z]=p(-r+.091*Math.sin(i),1.558-i*.112,.483-.592*Math.sin(i*2.7)**2);
          B.tree(i%4,x,y,z,.585,i,'#7c8145',1);
        }
      }
      break;
    }
    case 'SilverBed':{
      const d=o.fenceWidth*.5,w=L/o.count;
      const white='#cdd0c7',sky='#b5bfb9',green='#57763f';
      const colors=o.roses?['#c4575e','#98363b','#f4bd63','#dfd1bd','#875594']:
        ['#932e39','#ab4e38','#bd6b39','#83373b'];
      const head=(x,z,j,c,h,rad)=>{
        const y=base(x,z)+.081;
        const [u,v,w]=p(x,y-h*.197,z);
        const frost=c===white||c===sky;
        const tint=frost?'#d8e3d3':'#82996f',a=F.a+j*2.398;
        B.tree(j%5,u,v,w,h*1.17,a,tint,rad*2.51/h);
        if(q)B.tree(j%5,u,v,w,h*1.06,a+1.57,tint,rad*2.52/h);
        if(!q&&j%2)return;
        for(let i=0;i<(q>1?4:q?2:1);i++){
          const phi=j*2.46+i*2.089;
          const dx=Math.sin(phi)*rad*.69,dz=Math.cos(phi)*rad*.64;
          const H=h*(.57+.29*Math.abs(Math.sin(phi*2.26)));
          const r=rad*(frost?.342:.29);
          if(q>1)rod(x,y+.046,z,x+dx,y+H,z+dz,.007,green);
          post(x+dx,y+H,z+dz,r*.68,.04,c,r,5);
          post(x+dx,y+H+.039,z+dz,r,.026,frost?white:c,r*.39,5);
        }
      };
      for(let j=0;j<o.count;j++){
        const a=-r+j*w,b=a+w,x=(a+b)*.5;
        box(x,relief(x)-.096,0,w,.177,d*2,soil);
        for(const s of [-1,1]){
          rod(a,base(a,d*s)+.084,d*s,b,base(b,d*s)+.084,d*s,.046,c);
          if(!j||j===o.count-1){
            const u=j?b:a;
            rod(u,base(u,-d)+.082,-d,u,base(u,d)+.083,d,.041,c);
          }
        }
        // Large rectangular lobes with a silver border in front, and
        // small alternating mounds along the outside edge of the path.
        const m=Math.ceil(w/(q?.204:.388)),n=Math.ceil(2*d/(q?.211:.417));
        for(let u=0;u<m;u++)for(let v=0;v<n;v++){
          const i=j*53+u*7+v,px=a+w*(u+.49+.162*Math.sin(i*7.26))/m;
          const pz=d*(2*(v+.46+.124*Math.sin(i*3.48))/n-1);
          const edge=u===0||u===m-1||v===0||v===n-1;
          const frosted=!o.roses&&(o.slim?j%2===0:edge||j===1);
          const color=frosted?(i%4?white:sky):colors[i%colors.length];
          if(o.roses&&i%3)continue;
          head(px,pz,i,color,(o.roses?.44:o.slim?.261:.346)+Math.sin(i*3.763)*.092,q?.148:.281);
        }
      }
      break;
    }
    default:return false;
  }
  return true;
}
