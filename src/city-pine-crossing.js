'use strict';

// The 32 m cells average the pine canopy, the hollow and the railway
// crest. Use the actual track for the bank and ease both road approaches
// into the deck. Carry the hollow past the fork before climbing the wood.
function pineCrossingGrade(x,z,h,cell,nearest){
  const X=x+3805.8,Z=z-3331.36;
  const r=-.52*X+.85417*Z,t=-.85417*X-.52*Z;
  if(r< -58||r>211||t< -163||t>224)return h;
  const smooth=n=>n<=0?0:n>=1?1:n*n*(3-2*n);
  const reach=smooth((r+58)/32)*smooth((211-r)/171)*
    smooth((t+163)/127)*smooth((224-t)/151);
  const rails=nearest(x,z,cell.roads,s=>s.id===474201707);
  const dist=rails?rails.dist:24;
  const crest=18.136-.0147*t;
  const hollow=15.507-.0121*t+.0297*Math.max(0,r-6)+.0171*Math.min(0,r+4);
  let y=hollow+(crest-hollow)*(1-smooth((dist-3.14)/6.92));
  const lane=nearest(x,z,cell.roads,s=>s.id===866328551||s.id===255254162||s.id===231217073);
  if(lane&&lane.dist<9.96){
    const road=lane.s.id;
    const distance=road===866328551?lane.t+lane.s.atStart-66.079:31.985+lane.t+lane.s.atStart;
    let top;
    if(distance<0)top=18.136+.083*Math.min(0,distance+4.4);
    else if(distance<31.985)top=18.136-1.773*smooth((distance-4.33)/27.655);
    else top=16.363+(road===231217073?-.0051:.0386)*(distance-31.985);
    const spread=lane.s.width*.5+.67;
    const weight=1-smooth((lane.dist-spread)/(9.96-spread));
    y+=(top-y)*weight;
  }
  return h+(y-h)*reach;
}

// Signed offset increases to the right as seen from Mochalina. A new
// bearing begins at each shared vertex — the two lead-ins are not coaxial.
function detailPineCrossing({lot,site,patches,bush}){
  const {put,point}=lot;
  const at=(u,v,t)=>site(...point(u,v),lot.a+t);
  const city=at(1740.2926,.47769,-1.130193);
  const outer=at(1740.2926,.47769,-1.325667);
  const before=at(1717.5913,11.18194,-.95564);
  const forestTurn=-1.413774;
  const wood=at(1771.32588,-7.26762,forestTurn);
  const fork=at(1771.32588,-7.26762,.399717);
  const obstacle=(plot,kind,u,v,t,width,depth,style)=>
    plot.put('titWest'+kind,u,v,t,{step:width,fenceWidth:depth,meshSeat:true,...style});
  const pine=(u,v,h,a=0)=>put('tree',u,v,a,{pine:true,wild:true,bor:true,height:h,young:h<11});
  // One car astride the grass edge on the approach and one on the sand.
  // Leave the middle of the road clear in both directions.
  before.car(-3.103,2.127,.059,'#adb2b8','saloon',
    {l:4.331,w:1.659,h:1.408,bootLip:true,axles:[-1.153,1.307]});
  outer.car(-4.023,-26.383,Math.PI-.104,'#41474f','hatch',
    {l:4.356,w:1.814,h:1.496,pineHatch:true,axles:[-1.387,1.261]});
  before.poly('gravel',[-2.58,-.54],[-4.219,-.1],[-4.04,3.546],[-3.518,5.637],[-2.641,6.84]);
  outer.poly('gravel',[-2.585,-31.711],[-7.82,-29.111],[-6.84,-25.116],
    [-4.367,-22.143],[-2.661,-20.622]);
  for(const [plot,dir] of [[city,1],[outer,-1]]){
    const toward=dir<0?Math.PI:0;
    obstacle(plot,'CrossLight',dir*3.916,dir*11.809,toward,.379,.36,{first:dir===1});
    for(const side of [-1,1])for(let i=0;i<10;i++){
      const left=side*dir<0,dist=2.86+i*1.958+(side===1?.014:.164);
      const fallen=dir===1&&left&&i===0||dir===-1&&!left&&i===8;
      const lean=dir===-1&&i===9?-.348*side:.054*Math.sin(1.82*i+side);
      const lane=side*(3.073+.115*Math.sin(i+side)+(fallen?.444:0));
      if(fallen)plot.put('titWestDownPost',lane,dir*dist,.212*side,{flip:!left,meshSeat:true});
      else obstacle(plot,'CrossPost',lane,dir*dist,toward,.154,.158,{lean,left});
    }
  }
  city.zone('Переезд у Титовки',[-5,-18],[5,-18],[5,18],[-5,18]);
  for(const [plot,u,v,t] of [[before,-4.58,4.056,1.56],[city,-4.616,7.035,1.587],
    [outer,-7.742,-23.741,1.615]])
    obstacle(plot,'CrossLamp',u,v,t,.264,.259,{lamp:true});
  obstacle(before,'PineCabinet',-9.83,6.042,.089,.261,.23);
  // The overhead run follows the green verge, crossing the approach well
  // before the lamps. Set endpoints in the receiving pole's own frame.
  const poles=[
    [1734.79,128.917,.081],[1719.491,84.513,.117,true],[1708.29,47.624,.261],
    [1705.11,4.587,-.437],[1697.47,-13.619,-.3],[1684.84,-43.154,-.389,true],
    [1667.087,-64.433,-.58]
  ];
  for(const [i,t] of poles.entries()){
    const [u,v,a,brace]=t,next=poles[i+1];
    obstacle(lot,'Crossarm',u,v,a,.219,.212,
      {brace,next:next&&[...point(next[0],next[1]),lot.a+next[2]]});
    if(brace){
      const U=u-1.621*Math.cos(a),V=v+1.621*Math.sin(a);
      put('titWestSolid',U,V,a,{step:.209,fenceWidth:.202});
    }
  }
  put('titWestLine',1685.228,-.235,-.113,{step:.213,fenceWidth:.215,next:point(1683.387,-29.517)});
  put('titWestLine',1683.387,-29.517,-.129,{step:.211,fenceWidth:.212});
  const branchPosts=[[1799.803,88.622],[1813.76,136.71],[1825.341,184.79],[1838.122,230.019]];
  for(let i=0;i<branchPosts.length;i++)
    put('titWestLine',...branchPosts[i],.278,{step:.217,fenceWidth:.214,
      next:i?point(...branchPosts[i-1]):null});
  // Bramble, the low shrubs around the electrical cabinet, and the bushy
  // corner screen that partly hides the light grey wall on Shishkina.
  for(const [u,v,h] of [[1681.37,36.47,2.097],[1682.31,34.49,2.658],[1681.195,32.61,2.335],
    [1681.124,31.172,2.156],[1681.137,29.638,2.01],[1681.294,28.28,1.732],[1680.41,26.741,1.432],
    [1681.47,35.86,3.994],[1680.77,34.262,3.211],[1680.656,32.173,3.578],
    [1703.223,3.255,2.311],[1703.56,6.69,2.198],[1704.383,6.721,2.023],
    [1703.69,2.977,1.601],[1707.655,2.773,2.289],[1704.899,.163,2.773],
    [1708.308,-3.067,1.844],[1693.179,-21.59,2.732],[1694.31,-22.831,3.839],
    [1692.018,-24.511,2.167],[1692.79,-25.5,2.997],[1688.981,-48.563,2.556],
    [1691.668,-48.162,2.355],[1693.021,-48.311,2.102]])bush(u,v,h);
  before.put('titWestOldStake',-3.654,-.672,.23,{step:.097,fenceWidth:.095,meshSeat:true});
  for(let i=0;i<3;i++)put('titWestLooseTie',1688.815+i*.349,24.341+i*.76,.78+i*.33,
    {step:2.178-i*.29,meshSeat:true,rubble:true});
  // Clumps on the old waste ground have an uneven height and colour.
  for(const [u,v,w,d] of [[1695.68,12.12,12.08,13.136],[1694.187,-6.715,9.725,20.481],
    [1713.778,-8.612,9.127,17.625],[1708.736,29.418,12.681,8.255],
    [1727.141,54.818,13.61,37.257],[1741.192,94.592,12.765,44.893],
    [1761.443,5.94,15.39,12.48],[1770.117,28.138,14.817,23.124],
    [1777.827,55.38,14.01,32.317],[1781.441,93.987,13.718,46.419]]){
    const U=w*.5,V=d*.5;
    patches.push(['wornGrass',[[-U,-V],[U,-V],[U,V],[-U,V]]
      .flatMap(([x,z])=>point(u+x,v+z)),
      {roughField:true,base:point(u,v),a:lot.a,w,d}]);
    for(let i=0;i<7;i++){
      const n=u*.079+i*2.664;
      put('titWestClump',u+U*.87*Math.sin(n*i),v+V*.92*Math.cos(n*4.29),n,
        {skipBlock:true,meshSeat:true});
    }
  }
  for(const [u,v,h] of [[1704.03,4.51,2.583],[1702.41,4.843,1.958],
    [1702.625,6.23,1.839],[1709.384,-4.671,3.715],[1724.72,-22.85,3.891]]){
    if(h>3)put('tree',u,v,1.666,{height:h,orchard:true});
    else bush(u,v,h);
  }
  // Facing the track: a paired tall cabinet and a shorter pale one.
  for(const [u,v,short] of [[-13.341,5.767,false],[-14.796,5.822,false],[-16.566,5.839,true]])
    obstacle(city,'RailBox',u,v,Math.PI+.062,short?1.414:1.19,.686,{short});
  for(const [plot,u,v] of [[outer,5.499,-3.78],[city,-5.868,6.402],[city,-7.165,7.184]])
    obstacle(plot,'OldStake',u,v,.382,.123,.114);
  for(const [plot,u,v,a] of [[city,-4.922,8.177,.652],[city,-5.513,8.621,.862],
    [city,-4.909,10.06,-.53],[city,-11.914,7.798,-.027],[outer,-5.947,-6.14,1.609],
    [outer,-6.953,-6.298,1.691],[outer,6.623,-10.36,.097]])
    plot.put('titWestLooseTie',u,v,a,{step:2.613,meshSeat:true});
  // The cut in the ground and the rough verge meet, but the mouth
  // is paved. The two roads do not continue as a four-way intersection.
  fork.poly('gravel',[-1.761,-1.132],[-1.945,5.12],[-4.926,2.953],
    [-7.936,2.282],[-6.751,-.432]);
  fork.poly('gravel',[2.324,-1.134],[2.603,5.919],[5.865,2.884],
    [6.84,1.532],[5.583,-.233]);
  const opening=[[-2.23,-48.3],[-13.55,-48.9],[-30.39,-32.11],[-46.78,-24.12],
    [-83.45,-26.912],[-86.34,14.67],[-67.39,17.812],[-24.169,16.381],
    [-4.732,17.921],[-1.445,15.293]];
  patches.push(['wornGrass',opening.flatMap(t=>wood.point(...t)),
    {firebreak:true,base:wood.point(0,0),a:lot.a+forestTurn}]);
  fork.poly('puddle',[-1.56,13.43],[-1.13,11.06],[-.394,13.23],[-.28,15.992],
    [-.85,17.31],[-1.361,16.437],[-1.592,15.532]);
  fork.poly('puddle',[-1.633,18.471],[-.951,17.982],[-.745,18.416],
    [-.941,19.718],[-1.456,20.051]);
  fork.poly('puddle',[1.564,23.60],[.589,25.22],[.683,26.431],[1.696,27.037]);
  wood.zone('Развилка у бора',[-12,-14],[17,-14],[13,5],[-10,7]);
  obstacle(wood,'ForestBoard',5.634,-6.979,.331,1.453,.079);
  obstacle(wood,'ForestBoard',-9.76,-25.84,-.167,1.994,.076,{green:true});
  obstacle(wood,'OldStake',6.986,-6.476,.13,.166,.171,{shaped:true});
  obstacle(wood,'OldStake',-5.67,-9.455,.668,.17,.177,{shaped:true});
  obstacle(wood,'StationPost',-5.73,-7.942,.475,.248,.232);
  for(const [u,v,t] of [[4.114,-6.219,.15],[-5.596,-18.685,-.097],[-28.104,4.59,1.788],
    [5.176,-30.719,.237]])obstacle(wood,'ForestPin',u,v,t,.081,.087,
      {small:u===4.114,green:v< -29});
  wood.put('titWestDitchSlab',-6.793,-22.178,.492,{step:2.819,meshSeat:true});
  const logs=[[-18.561,-8.143,1.336,6.817],[-13.733,-17.88,.838,5.578],
    [-10.977,-4.105,.283,2.311],[-18.351,-28.343,.751,4.243]];
  for(const [x,z,a,L] of logs)wood.put('titWestLog',x,z,a,{step:L,meshSeat:true});
  for(const [x,z,h] of [[1758.433,13.118,6.541],[1762.087,11.284,10.607],
    [1761.612,13.318,5.718],[1771.397,28.434,9.21],[1766.55,33.23,5.374],
    [1766.471,37.66,6.001],[1775.679,44.123,8.728],[1771.388,53.102,5.746],
    [1779.441,51.812,6.052],[1782.418,26.253,6.713],[1768.498,57.588,8.021],
    [1776.641,63.352,6.704],[1777.089,68.891,5.155],[1782.43,73.364,7.311],
    [1783.542,80.319,5.15],[1773.697,86.37,7.675],[1781.152,91.745,4.721],
    [1761.611,-33.16,4.339],[1763.341,-37.532,5.639],[1766.951,-41.537,10.314],
    [1779.78,-2.059,19.713],[1782.146,-.176,13.895],[1787.451,-1.72,16.894],
    [1788.372,8.161,17.316],[1792.273,9.465,13.673],[1793.264,1.374,15.294]])
      pine(x,z,h,x*1.168);
  for(const [x,z,h] of [[1762.249,13.465,1.343],[1765.936,11.704,1.137],
    [1760.237,-33.416,1.983],[1761.165,-30.358,1.534],[1777.08,-28.314,1.386],
    [1779.977,-29.484,1.869],[1780.239,-26.79,1.566],[1779.331,-19.959,1.092],
    [1788.989,-16.515,1.564],[1790.111,-17.182,1.91],[1790.677,-14.876,1.742]])
      bush(x,z,h);
  // Lower tiers visible through the trunks. Leave the left clearing
  // open along both muddy tracks and the inner edge of the road.
  const sprig=(x,z,h,low=true)=>wood.put(low?'bush':'tree',x,z,x,
    {height:h,wild:true,bor:true,pine:!low});
  for(let i=0;i<33;i++){
    const z=-8.51-i*2.319,side=i%3?1:-1;
    const x=(6.79+.897*Math.cos(i*2.121)+i%4)*side;
    if(side<0&&z> -36)continue;
    sprig(x,z,2.088+.831*Math.cos(i*23.74));
    if(i%4===0)sprig(x+1.692*side,z+.386,7.598+2.282*Math.cos(i),false);
  }
  for(const [x,z,h] of [[-21.367,-16.13,3.951],[-24.59,-15.86,5.194],
    [-18.67,-22.77,2.137],[-24.28,1.67,3.896],[-32.61,4.183,7.583],
    [-8.73,-30.31,13.05],[-9.19,-34.16,11.58],[-6.808,-39.09,14.207]])
    sprig(x,z,h,h<3);
  // A pair of wheel tracks goes around (not through) the island of young
  // pines. The road in the centre of this patch is painted afterwards.
  const yard=[[-2.25,-2.085],[-23.62,-2.086],[-29.294,55.161],[-33.331,92.418],[-2.448,84.006]];
  patches.push(['wornGrass',yard.flatMap(t=>fork.point(...t)),
    {firebreak:true,island:true,base:fork.point(0,0),a:lot.a+.399717}]);
  for(let i=0;i<58;i++){
    const v=17.944+i*2.186,u=v<41?.423*v:17.647+.292*(v-41);
    const left=1771.326+u+6.483+2.189*Math.cos(i*13.644);
    pine(left,v-7.265,12.445+4.176*Math.sin(i*17.53),i);
    if(i%2===0)bush(left-.412,v-6.472,1.753+.784*Math.cos(i*12.98));
    if(i<=13)continue;
    const dx=1771.326+u-8.74-4.566*Math.sin(1.739*i);
    pine(dx,v-7.265,8.231+2.303*Math.cos(i*9.728),i*.25);
    if(i%3)bush(dx-.438,v-6.707,2.184+.755*Math.sin(i));
    if(i%4)pine(dx-7.483,v-7.351,9.457+2.192*Math.cos(i*4.55),i);
  }
  for(const [x,z,h] of [[1762.16,12.149,4.994],[1761.321,10.631,6.91],[1762.809,14.151,5.673],
    [1761.799,16.312,3.682],[1769.348,33.207,7.351],[1766.912,27.331,4.371],
    [1765.981,30.571,5.621],[1770.532,30.149,4.214],[1774.769,41.369,5.963],
    [1771.361,43.294,6.78],[1775.122,48.69,7.921]])pine(x,z,h,x+z);
  // A low blue surround by the isolated group of younger pines.
  obstacle(lot,'BlueCover',1769.972,36.211,.394,1.912,1.496);
  obstacle(lot,'ForestPin',1770.881,37.411,.392,.078,.073,{small:true});
}

function drawPineCrossingProp(B,F,o,q,rod,relief,k,world){
  const {p,box,post,plane,disk}=F;
  const white='#e6e3d8',silver='#969992',iron='#363636',dark='#15171b',red='#ad2f34';
  switch(k){
    case 'Crossarm':{
      const pale='#d7d1bf';
      post(0,-.268,0,.133,7.621,'#847e70',.086,7);
      if(o.brace)rod(-1.622,-.153+relief(-1.622),0,-.054,6.112,0,.112,'#8e8a7f');
      for(const [y,b] of [[6.05,1.572],[7.027,1.013]]){
        box(0,y,-.066,b,.107,.116,iron);
        if(q)for(const d of [-1,1])rod(0,y-.383,-.07,d*b*.376,y,-.073,.022,iron);
      }
      const next=o.next;
      const frame=next&&B.frame(next[0],world.surface(next[0],next[1]),next[1],next[2]);
      for(const [x,h] of [[-.668,6.05],[-.273,6.05],[.273,6.05],[.668,6.05],
        [-.391,7.027],[.391,7.027]]){
        if(q){
          post(x,h+.056,-.066,.041,.242,iron,.037);
          post(x,h+.147,-.066,.083,.086,'#484037',.062,6);
          post(x,h+.225,-.066,.067,.025,'#776a59',.064);
        }
        if(frame&&(q>1||x<-.381||x>.58))
          B.wire(p(x,h+.279,-.066),frame.p(x,h+.279,-.066),.437,q?.013:.018,'#41403b',11);
      }
      if(q){
        for(const y of [1.31,1.951,2.92,4.65])post(0,y,0,.137,.037,iron,.14);
        box(-.008,1.342,.133,.204,.279,.026,pale);
        box(-.008,1.47,.152,.126,.026,.014,'#403a33');
      }
      return true;
    }
    case 'Clump':{
      if(!q)return true;
      for(let j=0;j<(q>1?17:7);j++){
        const a=j*2.349+o.a,x=.655*Math.cos(a),z=.617*Math.sin(a*1.829);
        const [X,Y,Z]=p(x,0,z),t=world.surface(X,Z)-Y;
        const c=['#736d41','#928055','#7c7746','#617243'][j%4];
        const pt=(s)=>p(x+s*.071,t-.034,z+s*.082*Math.sin(a));
        const top=p(x+.127*Math.sin(a*1.23),t+.237+.119*Math.cos(a),z+.066);
        B.tri(pt(-1),pt(1),top,c,.898);
        if(j%3===2)B.tri(p(x-.049,t+.162,z-.043),p(x+.094,t+.162,z+.042),
          p(x+.118,t+.413,z+.068),'#a49967',.987);
      }
      return true;
    }
    case 'CrossLight':{
      const pale='#dedbd4',grey='#838584';
      box(0,-.22,0,.37,.295,.355,white);
      post(0,.044,0,.148,.157,dark,.124,8);
      post(0,.196,0,.066,2.434,grey,.062,8);
      box(.128,1.176,.057,.379,.549,.294,grey);
      box(.131,1.209,.208,.344,.495,.017,'#74787b');
      if(q){
        for(const x of [-.119,.119])for(const v of [-.105,.105])
          post(x,.064,v,.027,.063,dark,.029,5);
        for(let i=0;i<6;i++)plane(.099,1.246+i*.031,.223,.201,.015,'#4e5053');
        box(.266,1.418,.225,.038,.074,.021,iron);
        const letter=o.first?'mastA':'mastB';
        plane(.177,1.473,.228,.22,.222,'white',letter);
        for(const y of [1.223,1.583,2.085,2.479])post(0,y,0,.076,.056,iron,.076,7);
      }
      // Two stamped arms with pointed, folded ends. A single outline
      // around their union keeps the enamel continuous at the joint.
      function saltire(w,h,reach,v,c,side){
        const ends=[[0,h],[w,reach],[w+.025,reach-.094],[w-.061,reach-.163],
          [h*2.087,0],[w-.061,.163-reach],[w+.025,.094-reach],[w,-reach],
          [0,-h],[-w,-reach],[-w-.025,.094-reach],[-w+.061,.163-reach],
          [-h*2.087,0],[.061-w,reach-.163],[-w-.025,reach-.094],[-w,reach]];
        const point=(i,d=v)=>p(ends[i][0],1.997+ends[i][1],d);
        for(let i=0;i<ends.length;i++){
          const j=(i+1)%ends.length;
          B.tri(point(i),point(j),p(0,1.997,v),c,F.s);
          if(side)B.quad(point(i),point(j),point(j,v-.044),point(i,v-.044),iron,'',.95);
        }
      }
      saltire(.751,.119,.436,.148,red,true);
      saltire(.751,.119,.436,.104,'#777777',false);
      // The white bands form one uninterrupted X inside the bevel.
      const band=(n,d,h,c)=>{
        const u=.69,v=.331*n;
        const pt=(s,t)=>p(s*u-n*.397*h*t,1.997+s*v+.916*h*t,d);
        B.quad(pt(-1,-1),pt(-1,1),pt(1,1),pt(1,-1),c,'',1.004);
      };
      for(const s of [-1,1])band(s,.156,.047,pale);
      box(0,2.53,0,1.071,.088,.083,iron);
      post(0,2.446,0,.069,.365,grey);
      if(q){
        post(0,2.791,0,.111,.031,silver,.106,10);
        post(0,2.82,0,.111,.046,grey,.034,10);
      }
      for(const s of [-1,1]){
        const x=s*.511,y=2.664,N=q>1?24:12;
        const lit=o.first?s===1:s===-1;
        B.rod(p(x,y,-.199),p(x,y,.147),.182,'#414345',N,.19);
        disk(x,y,-.206,.229,'#787d7b',.86,N);
        disk(x,y,.144,.247,dark,.97,N);
        disk(x,y,.153,.176,'#282424',.79,N);
        const lens=lit?'#a31124':'#534a46';
        disk(x,y,.162,.151,lens,lit?1.14:.52,N);
        if(q){
          const pt=(i,d,r=.165)=>{
            const a=(i/N-.5)*Math.PI*1.229;
            return p(x+Math.sin(a)*r,y+Math.cos(a)*r,d);
          };
          for(let i=0;i<N;i++){
            const h=j=>.21+.227*Math.sin(j/N*Math.PI);
            B.quad(pt(i,.143),pt(i+1,.143),pt(i+1,h(i+1)),pt(i,h(i)),dark,'',.83);
            B.quad(pt(i,h(i)),pt(i+1,h(i+1)),pt(i+1,h(i+1),.18),pt(i,h(i),.18),iron,'',.96);
          }
          disk(x-.014,y+.008,.169,.101,lit?'#d62029':'#6a6056',lit?1.39:.55,14);
          disk(x-.054,y+.049,.175,.038,lit?'#f67654':'#918880',.91,7);
          box(x,2.422,-.113,.092,.183,.076,iron);
          box(x,2.596,-.207,.083,.194,.034,iron);
        }
      }
      return true;
    }
    case 'CrossPost':{
      const tilt=o.lean;
      const shape=(d,h)=>p(d[0]*.081+tilt*h,h+d[1]*.031*Math.max(0,(h-.66)/.14),d[1]*.081);
      const sides=[[1,1],[-1,1],[-1,-1],[1,-1]];
      for(let j=0;j<4;j++){
        const d=sides[j],s=sides[(j+1)%4];
        for(const [b,t,col] of [[-.233,.461,white],[.461,.608,dark],[.608,.804,white]]){
          B.quad(shape(d,b),shape(s,b),shape(s,t),shape(d,t),col,'',j%2?.76:.969);
        }
      }
      B.quad(...sides.map(d=>shape(d,.804)),white,'',1.17);
      if(q){
        disk(tilt*.535,.535,.085,.044,o.left?'#ece7d9':'#c32228',.936,8);
        disk(tilt*.535,.535,-.085,.044,o.left?'#c32228':'#ece7d9',.936,8);
      }
      return true;
    }
    case 'DownPost':
      for(const [z,d,c] of [[-.283,.526,white],[.044,.139,dark],[.201,.174,white]])
        box(0,-.024,z,.177,.176,d,c);
      return true;
    case 'PineCabinet':
      post(0,-.232,0,.121,2.776,silver,.089);
      box(0,1.298,.07,.622,1.288,.53,'#265b9c');
      box(.156,.719,.061,.417,.541,.415,'#aba8a0');
      box(-.456,1.343,.016,.354,.449,.334,'#4477a5');
      box(-.456,1.798,.027,.391,.059,.382,iron);
      box(.005,2.574,.086,.687,.047,.623,'#254875');
      rod(-.016,.873,-.181,.041,-.027,-2.613,.049,iron);
      plane(0,2.296,.346,.154,.072,iron);
      if(q)for(let i=0;i<4;i++)plane(0,1.394+i*.06,.341,.475,.034,'#224878');
      return true;
    case 'CrossLamp':{
      const lean=.091;
      B.rod(p(0,-.275),p(lean,7.36),.138,'#807a70',7,.094);
      B.rod(p(0,-.162),p(.014,1.03),.143,'#446f8b',7,.138);
      rod(lean,6.929,0,lean,7.344,.63,.039,iron);
      box(lean,7.251,.865,.259,.095,.584,'#595854');
      box(lean,7.193,.876,.207,.064,.466,'#e6e2d4');
      for(const y of [6.8,7.1])post(lean,y,0,.109,.044,iron);
      return true;
    }
    case 'RailBox':{
      const h=o.short?1.394:1.817,d=o.short?.847:1.35;
      box(0,-.232,0,o.step,.404,.711,o.short?silver:'#355783');
      box(0,.164,0,o.step,h,.698,o.short?'#d6d3c9':'#88949d');
      box(0,h+.164,0,o.step+.076,.071,.771,o.short?white:'#516d89');
      if(q){
        for(const s of [-1,1]){
          plane(.241*o.step*s,.226,.353,o.step*.446,h-.11,o.short?white:'#90999e');
          plane(.082*s,d,.364,.04,.128,iron);
          for(const y of [.387,h-.11])box(o.step*.463*s,y,.352,.044,.127,.04,silver);
        }
      }
      return true;
    }

    case 'OldStake':{
      const pale=o.shaped?'#a48c6a':'#827869';
      box(0,-.183,0,.151,1.12,.166,pale);
      const side=i=>p(i%3===0?-.075:.075,.932,i<2?.081:-.081);
      for(let j=0;j<4;j++)B.tri(side(j),side((j+1)%4),p(0,1.087,0),'#b59d71',j%2?.793:1.04);
      return true;
    }
    case 'LooseTie':
    case 'Log':{
      const L=o.step*.5,z=k==='Log'?.093:.076;
      const lo=p(-L,z+relief(-L)),hi=p(L,z+relief(L));
      B.rod(lo,hi,k==='Log'?.088:.155,k==='Log'?'#756047':o.rubble?'#908677':'#64584b',k==='Log'?6:4,.113);
      if(q&&k==='LooseTie')for(const s of [-1,1])
        box(s*.742,.132+relief(s*.742),0,.276,.047,.232,'#53463a');
      return true;
    }
    case 'StationPost':
      box(0,-.097,0,.253,.846,.237,'#a83635');
      for(let j=0;j<4;j++){
        const side=B.frame(...p(0,0),o.a+j*Math.PI*.5);
        B.tri(side.p(-.126,.747,.119),side.p(.126,.747,.119),side.p(0,.852,0),red,.865);
        side.plane(0,.478,.128,.187,.178,white);
        if(q)for(const x of [-.043,.043])side.plane(x,.523,.135,.021,.086,iron);
      }
      return true;
    case 'ForestPin':
      post(0,-.157,0,.04,1.091,o.small?white:silver);
      if(o.small){
        for(let i=0;i<3;i++)rod(-.056,.478+i*.069,.042,.063,.583+i*.069,.046,.023,'#dfaf49');
        post(0,-.105,0,.046,.316,'#ad7731');
      }else{
        box(0,.848,0,.366,.284,.048,o.green?'#316752':'#c9a84d');
        if(o.green)B.tri(p(0,1.091,.028),p(-.094,.941,.028),p(.094,.941,.028),white,.779);
      }
      return true;
    case 'ForestBoard':{
      const W=o.step,b=o.green?1.235:1.169,H=o.green?1.414:.882;
      for(const s of [-1,1]){
        const x=(W/2-.063)*s;
        box(x,-.25,0,.082,b+H+.218,.076,o.green?'#959488':white);
        if(q)for(const y of [.107,.523,.893])
          plane(x,y,.041,.046,.093,'#948c7c');
      }
      box(0,b,.06,W,H,.061,o.green?'#606961':'#98423b');
      plane(0,b,.096,W,H,'white',o.green?'nativePines':'forestNotice');
      return true;
    }
    case 'BlueCover':
      for(let i=0;i<7;i++)box((i-3)*.267,.016,0,.269,.378,1.489,i%2?'#44698b':'#3a668b');
      for(const d of [-1,1])box(.893*d,-.128,0,.07,.622,1.524,iron);
      return true;
    case 'DitchSlab':
      post(0,-.305,0,1.337,.497,'#777268',.991,7);
      box(0,.108,0,1.253,.144,1.371,'#767263');
      box(-.07,.249,.087,.771,.068,.813,iron);
      return true;
    default:return false;
  }
}

function paintPineBoards({rect,circle,paint,reserve,text,vertical}){
  for(const [name,letter] of [['mastA','А'],['mastB','Б']]){
    paint(name,40,40,()=>{
      rect(0,0,40,40,'#eee8df');
      text(letter,20,22,32,'#252029',27);
    },...reserve(40,40));
  }
  paint('forestNotice',152,64,()=>{
    rect(0,0,152,64,'#a34438');
    rect(8,6,136,51,'#ded8c4');
    text('САМОВОЛЬНОЕ НАХОЖДЕНИЕ',76,14,12,'#333634',130);
    text('ТРАНСПОРТНЫХ СРЕДСТВ',76,25,11,'#3f403d',121);
    text('В ЛЕСАХ',93,36,12,'#373832',70);
    circle(26,41,13,'#b74531');
    rect(15,38,22,6,'#eee6d4');
    text('ЗАПРЕЩЕНО!',92,48,15,'#ae4939',99);
    for(let i=0;i<130;i++)rect(76+72*Math.cos(i*.47),32+29*Math.sin(i*.781),1,1,'#e1ddc67e');
  },...reserve(152,64));
  paint('nativePines',108,64,()=>{
    rect(0,0,108,64,'#e5e3d8');
    vertical(0,9,108,46,'#285345','#396951');
    for(let j=0;j<3;j++){
      const x=12+j*4;
      for(let i=0;i<46;i++)rect(x+Math.sin(i*.08)+i*.137,9+i,3,1,j===0?'#142e24':'#647b4f');
    }
    for(const [s,y] of [['СОХРАНИМ',15],['РОДНОЙ',24],['ЛЕС',33]])text(s,63,y,9,'#e0e0cb',69);
    for(let i=0;i<3;i++){
      const x=42+i*19;
      circle(x,45,6,'#b94836');circle(x,45,5,'#dfddc9');
      rect(x-1,42,2,6,'#374436');
      for(let j=0;j<9;j++)rect(x-4+j,41+j,1,1,'#ad5241');
    }
  },...reserve(108,64));
}

function paintRoughField(g,{a,base,w,d},q){
  g.save();g.clip();g.translate(...base);g.rotate(-a);
  let seed=Math.floor(base[0]*14165);
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const colors=['#654f4338','#453b3448','#a2896447','#61533b3d','#3a462e35','#89694845'];
  for(let i=0;i<w*d*(q?1.557:.424);i++){
    const x=(rand()-.5)*w,z=(rand()-.5)*d;
    const scale=1-Math.max(Math.abs(x)/w,Math.abs(z)/d)*2;
    const u=.187+1.963*rand(),v=.173+1.199*rand();
    g.beginPath();g.ellipse(x,z,u*scale,v*scale,rand()*3,0,Math.PI*2);
    g.fillStyle=colors[i%6];g.fill();
    if(q&&i%3===0)for(let j=0;j<20;j++){
      g.fillStyle=colors[j%6];g.fillRect(x+rand()-.5,z+rand()-.5,.151,.093);
    }
  }
  g.restore();
}

// The fork has no kerb. Soft, intersecting ruts branch off the sand
// strip. They become indistinct before reaching the next mapped road.
function paintPineRuts(g,{base,a,island},quality){
  g.save();g.clip();g.translate(...base);g.rotate(-a);
  let seed=81492;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  g.lineCap='round';
  if(!island){g.fillStyle='#70523943';g.fillRect(-90,-50,90,75)}
  const runs=island?[
    [[-2.077,5.664],[-6.34,6.141],[-7.74,3.12],[-12.38,4.937],
      [-18.239,7.128],[-22.97,7.631],[-23.026,17.432],
      [-23.112,35.787],[-27.98,60.123],[-31.67,88.084]],
    [[-4.629,5.986],[-5.829,13.512],[-4.71,17.928],[-3.466,21.393],
      [-1.659,24.859],[-2.222,31.243],[-1.761,36.524]]
  ]:[
    [[-2.23,-8.83],[-6.52,-12.855],[-12.381,-16.646],[-14.285,-22.671],
      [-16.825,-30.676],[-11.75,-37.057],[-11.471,-50.123]],
    [[-2.06,5.63],[-8.75,4.93],[-13.441,-2.548],[-17.155,-4.795],
      [-21.115,-7.191],[-30.16,-12.854],[-37.181,-29.378]],
    [[-3.78,11.939],[-10.617,9.145],[-23.69,5.316],[-29.134,8.296],
      [-38.343,13.337],[-60.82,5.122],[-87.826,7.293]],
    [[-7.958,7.49],[-12.992,1.791],[-29.381,2.571],[-42.711,-.449]],
    [[-4.26,1.819],[-5.016,-3.873],[-8.473,-11.023],[-13.317,-16.138]]
  ];
  for(const [j,points] of runs.entries()){
    let prev=points[0];
    for(let i=1;i<points.length;i+=3){
      const [x,z]=prev,[p,r]=points[i],[u,v]=points[i+1],[X,Z]=points[i+2];
      prev=[X,Z];
      const at=(s,d)=>{
        const t=1-s,b=t*t,m=s*s;
        const f=(l,h,n,k)=>l*b*t+3*h*b*s+3*n*m*t+k*m*s;
        const dx=(p-x)*b+2*(u-p)*s*t+(X-u)*m;
        const dz=(r-z)*b+2*(v-r)*s*t+(Z-v)*m;
        const k=d/Math.hypot(dx,dz);
        return [f(x,p,u,X)+k*dz,f(z,r,v,Z)-k*dx];
      };
      for(const d of [-.768,.768]){
        g.beginPath();g.moveTo(...at(0,d));
        for(let l=1;l<=32;l++)g.lineTo(...at(l/32,d));
        for(const [w,c] of [[1.521,'#866d5c6e'],[.846,'#b29d7c8e'],
          [.609,'#54403296'],[.318,'#7f6852ac'],[.191,'#41362a70']]){
          g.strokeStyle=c;g.lineWidth=w*(j?.793:1);g.stroke();
        }
      }
      if(!quality)continue;
      for(let l=0;l<340;l++){
        const s=rand(),off=(rand()>.5?1:-1)*(.72+(rand()-.5)*1.534);
        const [u,v]=at(s,off);
        g.fillStyle=['#a88a6278','#63504275','#4b3b327b','#e1c4a780','#39362663'][l%5];
        g.fillRect(u,v,.047+rand()*.143,.095+rand()*.136);
      }
    }
  }
  g.restore();
}

// Pale gravel feathered into the grass. The road surface and deck are
// painted afterwards. The same seeds are used on both sides of tile seams.
function paintPineBallast(g,s,q){
  g.save();g.translate(s.x,s.z);g.rotate(Math.atan2(s.dz,s.dx));
  const ballast=g.createLinearGradient(0,-4,0,4);
  for(const [t,col] of [[0,'#70523b00'],[.101,'#786553af'],[.185,'#83786f'],
    [.32,'#948983'],[.51,'#847a73'],[.733,'#998e84'],[.883,'#716154e1'],[1,'#59433200']])
    ballast.addColorStop(t,col);
  g.fillStyle=ballast;g.fillRect(-.316,-4,s.d+.61,8);
  if(q){
    let state=(s.atStart*832745)|0;
    const rand=()=>((state=Math.imul(1664525,state)+1013904223>>>0)/4294967296);
    const colors=['#5f534da6','#a899888e','#c5b5adba','#4a413dba','#dbcdc5ae'];
    for(let i=0;i<s.d*(q>1?197:51);i++){
      g.fillStyle=colors[i%5];
      g.fillRect(rand()*s.d,(rand()-.5)*6.233,.031+rand()*.133,.021+rand()*.142);
    }
  }
  g.setLineDash([.224,.481]);g.lineDashOffset=-s.atStart;
  g.beginPath();g.moveTo(0,0);g.lineTo(s.d,0);g.lineWidth=2.614;g.lineCap='butt';
  g.strokeStyle='#b9b1a3';g.stroke();g.restore();
}

function paintPineDeck(g,q,{x,z,half}){
  // The mapped vertex sits on a bend. Rotate each half independently
  // so both gauge lines meet the 3D rails on either side of the road.
  g.save();g.translate(x,z);
  for(const [dir,angle] of [[-1,-2.607956],[1,-2.480075]]){
    g.save();g.rotate(angle);g.scale(dir,1);
    const w=half+.615;
    g.beginPath();g.rect(-.106,-3.42,w+.401,6.84);g.clip();
    for(const s of [-1,1]){
      g.save();g.scale(1,s);
      g.beginPath();g.moveTo(-.07,0);g.lineTo(-.07,2.523);
      for(let i=0;i<=26;i++)g.lineTo(w*i/26,2.624+.135*Math.sin(i*9.15+dir));
      g.lineTo(w,0);g.closePath();g.fillStyle='#847a73';g.fill();
      if(q){
        for(let j=0;j<327;j++){
          g.fillStyle=['#342e277b','#6753488e','#cdc0b1ad','#4843458f'][j%4];
          g.fillRect((.5+.493*Math.sin(j*3.4118))*w,1.531+1.282*(.5+.5*Math.sin(2.7*j)),.071,.068);
        }
      }
      for(let i=0;i<2;i++){
        g.fillStyle='#89765c';g.fillRect(-.09,1.376+i*.221,w+.063,.193);
        g.fillStyle='#504234';g.fillRect(-.09,1.357+i*.221,w+.063,.026);
      }
      g.fillStyle='#343233';g.fillRect(-.12,0,w+.107,1.394);
      g.fillStyle='#18191a';g.fillRect(-.12,.628,w+.107,.198);
      g.fillStyle='#aca79f';g.fillRect(-.12,.719,w+.107,.079);
      for(let i=0;i<4;i++){
        const x=i*w/4+.016;
        const y=w/4-.028;
        for(const [d,h] of [[0,.619],[.835,.531]]){
          g.fillStyle=i%2?'#555250':'#514e4c';g.fillRect(x,d,y,h);
          if(!q)continue;
          g.strokeStyle='#887e71';g.lineWidth=.043;
          g.beginPath();g.arc(x+y/2,d+h/2,.132,0,Math.PI*2);g.stroke();
          if(q>1){
            g.fillStyle='#362f2b77';
            for(let u=.061;u<y;u+=.112)for(let v=.057;v<h;v+=.111)
              g.fillRect(x+u,d+v,.044,.049);
          }
        }
      }
      g.restore();
    }
    g.restore();
  }
  g.restore();
}

// Needle litter beyond the fog line and the broken edge of the service
// road. The long drains are interrupted before the through lane.
function paintForestLane(g,q,s){
  const branch=s.id===231217073,inTown=s.id===866328551;
  const w=s.width/2,d=s.d;
  g.save();g.translate(s.x,s.z);g.rotate(Math.atan2(s.dz,s.dx));
  let seed=(s.atStart*3751023+s.id)|0;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  g.lineJoin='round';g.lineCap='butt';
  function stroke(col,thick){
    g.strokeStyle=col;g.lineWidth=thick;g.stroke();
  }
  for(const side of [-1,1]){
    g.save();g.scale(1,side);
    const start=s.atStart<1&&branch?4.922:!inTown&&s.atStart<1?3.18:0;
    const end=inTown&&s.atStart>65?d-6.355:d;
    g.beginPath();g.moveTo(start,w);
    const n=Math.ceil((end-start)/.394);
    for(let i=0;i<=n;i++)g.lineTo(start+(end-start)*i/n,w+.063+rand()*(branch?.35:.17));
    stroke(branch?'#8f827270':'#866f5d80',inTown?.88:2.739);
    stroke('#927761b0',inTown?.605:1.817);
    stroke(branch?'#a69885':'#b09a80',inTown?.247:.758);
    g.save();
    const length=branch?.181:.062;
    g.beginPath();g.moveTo(start,w-.337);
    for(let i=0;i<=n;i++)g.lineTo(start+(end-start)*i/n,w-.088+length*rand());
    stroke(branch?'#827e78':'#797675',.241);
    g.restore();
    if(branch&&side===-1&&s.atStart<1){
      // A water-filled cut runs outside the forest board. A concrete
      // slab bridges it at the entrance.
      g.beginPath();g.moveTo(3.21,3.407);g.quadraticCurveTo(8.52,4.087,17.988,3.919);
      g.lineTo(d,3.751);stroke('#715b49b0',.79);stroke('#49382fac',.413);stroke('#b8aca274',.17);
      g.fillStyle='#95826a';g.fillRect(6.411,3.143,1.093,1.071);
    }
    if(q){
      const count=Math.floor((end-start)*(inTown?17:44));
      for(let i=0;i<count;i++){
        const x=start+rand()*(end-start),z=w+(rand()-.15)*(inTown?.737:1.837);
        g.fillStyle=['#7b542c91','#41362e7d','#cab69b90','#7251346f','#ccaa80ac'][i%5];
        g.fillRect(x,z,.074+rand()*.21,.041+rand()*.093);
      }
    }
    g.restore();
  }
  if(branch) {
    g.fillStyle='#b4ad9e67';g.fillRect(0,-w+.071,d,2*w-.141);
    if(q)for(let i=0;i<d/2.608;i++){
      const v=(rand()-.5)*(s.width-.54),t=rand()*d;
      g.beginPath();g.moveTo(t,v);
      for(let j=1;j<=7;j++)g.lineTo(t+.303*j,v+.37*Math.sin(j*.441+i)+.18*rand());
      stroke('#493a326b',.049);
    }
  }
  g.restore();
}

function paintForestFork(g,q,{x,z,dx,dz}){
  g.save();g.translate(x,z);
  g.rotate(Math.atan2(dz,dx)+Math.PI/2);
  // Worn double arrows and stencil on the road, facing the driver.
  g.textAlign='center';g.textBaseline='middle';
  g.save();g.translate(-.373,-2.841);g.scale(.011,.017);
  const chalk=g.createLinearGradient(-131,0,131,0);
  chalk.addColorStop(0,'#f1ede0eb');chalk.addColorStop(.24,'#ede7d6c8');
  chalk.addColorStop(.42,'#e1ddc965');chalk.addColorStop(.925,'#e8e3d172');
  g.fillStyle=chalk;
  g.font='900 47px Arial';g.fillText('ДВЕ РЕКИ',0,0,263);
  for(const u of [-48,14]){
    g.beginPath();g.moveTo(u,-103);g.lineTo(u+14,-79);g.lineTo(u+6,-79);
    g.lineTo(u+6,-63);g.lineTo(u-5,-63);g.lineTo(u-5,-79);g.lineTo(u-14,-79);
    g.closePath();g.fill();
  }
  if(q)for(let j=0;j<327;j++){
    g.fillStyle=j%3?'#7b78768d':'#5f5a5894';
    g.fillRect(Math.sin(1.776*j)*126,Math.cos(1.534*j)*27,3,3);
  }
  g.restore();
  // Patchwork of the mouth and road drain.
  g.beginPath();g.moveTo(2.191,-4.364);
  g.quadraticCurveTo(2.589,-2.373,6.261,-3.491);g.lineTo(8.613,.012);
  g.quadraticCurveTo(3.621,1.055,2.966,5.527);g.closePath();
  g.fillStyle='#a49c90c7';g.fill();
  g.strokeStyle='#615a53a1';g.lineWidth=.066;g.stroke();
  if(q)for(let i=0;i<333;i++){
    const u=4.802+1.903*Math.sin(i*9.161),v=-1.426+1.951*Math.sin(i*1.697);
    g.fillStyle=['#61584684','#9a826461','#b9ac9580'][i%3];
    g.fillRect(u,v,.197,.068);
  }
  g.restore();
}

function drawPineWheels(B,side,d,o,q,r){
  const {color,axles,pineHatch:hatch,samara}=o,W=o.w*.5,y=r+.014;
  const silver=o.pineSedan==='silver',blue=o.pineSedan==='graphite';
  const steel=hatch||blue||samara||o.pineClassic,ink='#1c2023',shine='#c7d1d1';
  const line=(a,b,c,t)=>B.rod(a,b,t,c,5);
  for(const z of axles){
    const n=q>1?24:q?16:9,c=-d*z;
    // On the dark car the steering is still turned toward the lane.
    // Rotate the tyre and hub about the contact centre, not the body.
    const turn=z>0?o.steer||0:0;
    const hub=turn?B.frame(...side.p(c,0,W-.081),side.a+turn):side;
    const u=turn?0:c,v=turn?.081:W;
    const wheel=(a,R,w)=>hub.p(u+Math.sin(a)*R,y+Math.cos(a)*R,v+w-W);
    const disk=(x,h,t,...args)=>hub.disk(u+x-c,h,v+t-W,...args);
    // A shallow wheel well covers the end of the sill at each tyre.
    side.disk(c,y,W+.002,r+.035,ink,.61,n);
    for(let j=0;j<n;j++){
      const a=j*2*Math.PI/n,b=(j+1)*2*Math.PI/n;
      B.quad(wheel(a,r,W-.175),wheel(b,r,W-.175),wheel(b,r,W+.012),
        wheel(a,r,W+.012),'#222328','',.794);
      if(q&&Math.cos(a)>-.115&&Math.cos(b)>-.115){
        const rim=t=>side.p(c+Math.sin(t)*(r+.039),y+Math.cos(t)*(r+.039),W);
        line(rim(a),rim(b),color,.017);
      }
    }
    disk(c,y,W+.013,r,'#222327',.797,n);
    disk(c,y,W+.016,r*.864,'#2b2c2d',.738,n);
    disk(c,y,W+.019,r*.688,samara||o.pineClassic?'#c2bbb4':steel?'#675e54':'#bcbdb7',.947,n);
    if(q){
      const N=o.pineCompact?5:steel||silver?10:12;
      disk(c,y,W+.022,r*.586,samara||o.pineClassic?'#97918d':blue?'#837d76':hatch?'#4b4846':'#5f6062',.784,n);
      for(let i=0;i<N;i++){
        const a=i*2*Math.PI/N,b=a+(o.pineCompact?.561:.257);
        if(steel){
          disk(c+Math.sin(a)*r*.463,y+Math.cos(a)*r*.463,W+.026,r*.094,ink,.819,7);
          if(!(i%2))disk(c+Math.sin(a)*.068,y+Math.cos(a)*.068,W+.028,.013,'#858076',1,5);
        }else B.quad(wheel(a,.073,W+.041),wheel(b+.055,.073,W+.041),
          wheel(b+.091,.181,W+.023),wheel(a+.091,.181,W+.023),shine,'',.914);
      }
      disk(c,y,W+.043,r*.288,samara||o.pineClassic?'#b9b3ad':steel?'#5c5347':'#a2a3a1',.994,13);
      disk(c,y,W+.045,.045,steel?'#414041':'#c6c6bf',.966,10);
    }
  }
}

// Use independent shapes for glass, rear deck and
// shoulder sections, with the same axle positions as the terrain sampler.
function drawCrossingCar(B,F,o,q){
  const {p,box}=F,{color,h,axles}=o,W=o.w*.5,L=o.l*.5,hatch=o.pineHatch;
  const silver=o.pineSedan==='silver',blue=o.pineSedan==='graphite';
  const steel=hatch||blue;
  const ink='#1c2023',trim='#383e43',pane=silver?'#1a272d':blue?'#2d3b49':hatch?'#2a3841':'#313c43',shine='#c7d1d1';
  const red='#b22129',amber='#ce7537',r=hatch?.319:silver?.317:blue?.296:.289;
  const line=(a,b,c,t=.012)=>B.rod(a,b,t,c,5);
  // Transverse curves are paired to round the wings without introducing
  // a seam through the windshield or a single flat slope across the boot.
  const contour=(y,w,front,back,corner)=>[
    p(-w+corner,y,front),p(w-corner,y,front),p(w,y,front-corner),
    p(w,y,back+corner),p(w-corner,y,back),p(-w+corner,y,back),
    p(-w,y,back+corner),p(-w,y,front-corner)
  ];
  const wall=(a,b,c,k=1,hood=false)=>{
    const tone=[.979,.93,.889,.813,.802,.753,.801,.911];
    for(let i=0;i<8;i++){
      const n=(i+1)%8;
      B.quad(a[i],a[n],b[n],b[i],hood&&!i?'#252a31':c,'',tone[i]*k);
    }
  };
  const lower=contour(.212,W-.052,L-.102,-L+.108,.205);
  const lip=contour(.357,W-.012,L-.013,-L+.01,.169);
  const wing=contour(.542,W,L,-L,.167);
  const top=contour(hatch?.739:.692,W-.006,L-.107,-L+.057,.176);
  const belt=contour(hatch?.913:.836,W-.039,silver?1.271:1.08,-L+(hatch?.133:.092),.122);
  const front=hatch?1.07:silver?1.182:.944,rear=hatch?-1.963:silver?-1.697:blue?-1.493:-1.577;
  const high=hatch?.037:silver?.291:blue?.21:.263,low=hatch?-1.625:silver?-1.086:blue?-.85:-.935;
  const sill=hatch?.938:.884;
  const base=contour(sill,W-.067,front,rear,.079);
  const glass=contour(h-.129,W-.156,high+.11,low-.072,.082);
  const edge=contour(h-.067,W-.194,high,low,.092);
  const roof=contour(h-.031,W-.23,high-.063,low+.049,.108);
  box(0,.177,0,o.w-.314,.149,o.l-.582,ink);
  wall(lower,lip,hatch?trim:color,.743);wall(lip,wing,color);
  wall(wing,top,color,1.075);wall(top,belt,color,1.189,silver);
  wall(belt,base,color,1.232,silver);wall(base,glass,pane);
  wall(glass,edge,'#465966',1.148);wall(edge,roof,color,1.213);
  const mid=p(0,h,(high+low)*.5);
  for(let i=0;i<8;i++)B.tri(roof[i],roof[(i+1)%8],mid,color,1.129+(i%3)*.039);
  // Downward-curved radiator mask and lower intake.
  box(0,.313,L-.012,hatch?1.076:1.239,.161,.036,ink);
  box(0,.54,L-.056,hatch?.956:.771,.104,.125,ink);
  box(0,.398,L+.014,.516,.117,.034,'#dcdcd3');
  if(q){
    for(let i=0;i<3;i++)box(0,.546+i*.039,L+.009,hatch?.875:.745,.009,.017,'#626767');
    for(let i=-5;i<6;i++)box(i*.093,.319,L+.006,.009,.07,.009,trim);
    box(0,.562,L+.029,.127,.057,.024,hatch?'#2e486b':'#808889');
  }
  for(const d of [-1,1]){
    const side=B.frame(...p(0,0),F.a+d*Math.PI/2);
    const pt=(x,y,z)=>p(d*x,y,z);
    const dash=pt(W-.062,sill,front-.071),aft=pt(W-.061,sill,rear+.071);
    const peak=pt(W-.174,h-.078,high-.045),rearEdge=pt(W-.174,h-.078,low+.035);
    line(dash,peak,color,.04);line(aft,rearEdge,color,hatch?.093:silver?.088:.063);
    if(silver){
      line(pt(.553,.7,L-.103),pt(.615,.842,1.27),'#494f57',.011);
      line(pt(W-.068,sill-.022,front-.071),pt(W-.066,sill-.022,rear+.071),shine,.009);
    }
    line(pt(W-.063,sill,-.187),pt(W-.189,h-.057,-.295),ink,.045);
    line(pt(W-.061,sill,blue?-.984:-1.109),pt(W-.176,h-.1,hatch?-1.102:blue?-.642:-.912),ink,.024);
    line(peak,rearEdge,color,.032);line(dash,aft,ink,.02);
    // The rear three-quarter panel is shallower on the four-door.
    B.tri(aft,rearEdge,pt(W-.161,h-.129,low+.218),color,.892);
    box(d*(W+.037),sill+.056,front-.234,.179,.093,.132,hatch?color:ink);
    box(d*(W-.018),sill+.039,front-.206,.121,.064,.082,ink);
    side.box(0,.511,W-.008,hatch?2.05:o.pineSedan?o.l-.326:3.983,.063,.029,steel?trim:'#82858a');
    if(q){
      box(d*(W+.051),sill+.075,front-.301,.129,.054,.022,'#829295');
      line(pt(W-.022,.269,axles[0]+r),pt(W-.022,.269,axles[1]-r),color,.034);
      for(const z of [-1.017,-.11]){
        box(d*(W-.018),sill-.119,z,.038,.034,.174,hatch?color:trim);
        box(d*(W-.015),sill-.139,z,.032,.018,.138,ink);
      }
      for(const z of [-1.081,-.213,front-.128]){
        const end=z< -1?z+.233:z+.016;
        line(pt(W-.034,sill-.049,z),pt(W+.002,.568,z-.043),trim,.005);
        line(pt(W+.002,.568,z-.043),pt(W-.02,.323,end),trim,.006);
      }
      box(d*(W-.008),.687,1.134,.028,.041,.083,amber);
      line(pt(.459,sill+.017,front-.041),pt(.084,sill+.016,front-.047),ink,.011);
      line(pt(.567,.72,L-.317),pt(.595,sill-.017,1.131),trim,.005);
    }
    const head=[pt(.388,.554,L+.019),pt(W-.179,.542,L+.021),pt(W-.148,.704,L-.062),pt(.424,.681,L-.056)];
    B.quad(...head,shine,'',1.036);
    const tip=pt(W+.002,hatch?.792:.706,L-(hatch?.599:.313));
    B.quad(head[1],pt(W+.017,.598,L-.166),tip,head[2],shine,'',.976);
    line(head[1],pt(W+.003,.612,L-.133),amber,.015);
    if(q){
      line(head[0],head[1],trim,.013);
      line(head[2],head[3],trim,.009);
      line(pt(.457,.593,L+.012),pt(.62,.584,L+.016),'#eee6cc',.017);
      box(.571*d,.338,L-.012,.139,.066,.048,'#9b9f9e');
    }

    const rearLamp=pt(W-.177,.79,-L+.052);
    const corner=pt(W-.015,.756,-L+.207);
    B.quad(pt(.394,.568,-L-.017),pt(W-.157,.557,-L-.013),rearLamp,
      pt(.407,.758,-L+.022),red,'',.936);
    B.quad(pt(W-.157,.557,-L-.013),pt(W,.601,-L+.151),corner,rearLamp,red,'',.859);
    if(hatch){
      const high=pt(W-.165,h-.086,-1.685);
      const rib=pt(W-.104,.979,-1.991);
      line(rearLamp,rib,red,.099);line(rib,high,red,.074);
      line(pt(W-.105,.804,-L+.03),pt(W-.096,.922,-2.059),shine,.051);
      line(pt(W-.108,.994,-2.037),pt(W-.172,h-.111,-1.748),'#e84c3c',.026);
      B.tri(rearLamp,rib,corner,red,.923);
    }else if(o.pineSedan){
      line(pt(.41,.613,-L-.017),pt(.653,.612,-L-.013),silver?'#da524a':'#d1975d',.02);
      line(pt(.56,.697,-L-.012),pt(.639,.696,-L-.007),shine,.018);
      if(q)line(pt(.028,.833,-L+.155),pt(.59,.833,-L+.155),trim,.005);
    }else{
      box(d*.576,.826,-L+.142,.109,.089,.073,color);
      line(pt(.376,.654,-L-.005),pt(.621,.654,-L-.005),'#d16151',.034);
      line(pt(.416,.644,-L-.014),pt(.507,.644,-L-.014),shine,.028);
      if(q){
        // Pale corner stickers on the dark rear glass.
        const label=(w,t)=>pt(w,sill+t*(h-.129-sill),rear-.024+t*(low-.072-rear));
        B.quad(label(.433,.755),label(.535,.755),label(.535,.877),label(.433,.877),shine,'',1.087);
        line(pt(.011,.842,-L+.436),pt(.569,.839,-L+.428),'#686d72',.008);
      }
    }
    drawPineWheels(B,side,d,o,q,r);
  }
  if(hatch){
    box(0,h-.107,-1.708,1.296,.063,.193,color);
    box(0,h-.103,-1.812,.477,.026,.027,red);
    line(p(-.084,.938,-1.997),p(.452,.966,-1.983),ink,.017);
    box(0,.686,-L+.038,.526,.127,.069,'#ddd9d2');
    box(0,.814,-L+.054,.483,.042,.08,trim);
    box(0,.878,-L+.085,.102,.049,.043,'#627b86');
    line(p(0,h-.013,-1.173),p(0,h+.25,-1.538),ink,.011);
  }else if(o.pineSedan){
    box(0,.628,-L-.002,.817,.137,.036,silver?'#8a2327':trim);
    box(0,.608,-L-.026,.526,.117,.037,'#e1ded1');
    box(0,.776,-L+.027,.09,.033,.026,shine);
    box(0,.498,-L,.995,.04,.019,trim);
    if(silver)box(0,.564,-L-.021,1.257,.043,.018,red);
    if(blue)box(0,.39,-L+.002,1.327,.037,.052,trim);
  }else{
    box(0,.889,-L+.145,1.463,.041,.157,color);
    box(0,.889,-L+.055,.355,.029,.031,red);
    box(0,.574,-L+.016,.814,.181,.067,'#801924');
    box(0,.616,-L-.021,.722,.041,.017,'#9b3931');
    box(0,.782,-L+.042,.099,.042,.037,shine);
    box(0,.361,-L-.013,.519,.113,.053,'#e1ded1');
    box(0,.514,-L+.004,1.377,.046,.023,trim);
  }
  if(q){
    const pipe=p(-.481,.207,-L+.006);
    line(pipe,p(-.481,.207,-L+.183),'#757a7d',.042);
    F.disk(-.481,.207,-L,.031,ink,.679,10);
  }
}
