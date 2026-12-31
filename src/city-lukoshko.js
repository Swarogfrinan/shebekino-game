'use strict';

// Grocery at the three-way fork. The porch and the shelter share the
// pavement, but the shelter is swung round towards the gravel side road.
// The clipped wall and the bench are separate collisions.
function detailLukoshko({lot,site,grades,model,stairs,panel,patches}){
  const origin=lot.point(1678.941,54.527),a=lot.a-1.968;
  const front=site(...origin,a),anchor=front.point(6.142,.32);
  const post=lot.point(1677.548,68.365),turn=lot.a-1.152;
  const stop=site(...post,turn);
  model(-786,{lukoshko:true,shop:true,front:2,floors:1,flatRoof:true,sill:anchor,
    a,origin,turn,post});
  const centre=front.point(8.145,-3.39);
  grades.push({x:centre[0],z:centre[1],a,anchor,half:10.571,fade:3.006,profile:[[-8.542,0],[6.615,0]]});
  front.zone('Магазин «Лукошко»',[-1.081,-7.952],[12.379,-9.173],[12.429,2.935],
    [6.453,3.713],[-1.141,3.137]);
  stop.zone('Остановка у магазина',[-.7,-1.908],[6.932,-1.85],[7.493,2.42],[-.719,2.153]);
  const solid=(frame,x,z,w,d,angle=0)=>frame.put('titWestSolid',x,z,angle,{step:w,fenceWidth:d});
  const step=front.point(5.243,1.708);
  stairs.push({x:step[0],z:step[1],a:a+Math.PI,anchor,half:1.074,profile:[[0,0],[.746,.364],[2,.364]]});
  for(const x of [4.191,6.295])solid(front,x,.737,.152,1.849);
  solid(front,4.201,.84,.285,.399);
  solid(front,8.243,.247,.305,.315);
  for(const x of [.863,5.447])solid(stop,x,.151,.117,.117);
  solid(stop,5.163,-1.259,.114,.117);
  solid(stop,6.589,-.488,.251,2.141);
  solid(stop,3.365,-1.427,6.237,.139);
  solid(stop,2.594,-1.114,4.774,.417);
  solid(front,-.591,-6.894,1.339,1.658);
  // Iron border with a gap at the step. The corner of the paved platform
  // is cut back to allow the double wheel tracks to pass on the right.
  solid(front,1.496,2.079,4.273,.106);
  solid(front,8.644,2.071,4.016,.12);
  solid(front,11.919,1.626,2.713,.118,.332);
  lot.put('borPole',1674.57,62.52,-2.083,{index:132,step:.218,fenceWidth:.22});
  const bay=[[1662.873,61.203],[1671.216,54.103],[1676.696,49.547],
    [1677.643,50.958],[1675.847,53.553],[1673.71,58.336],[1671.783,63.433],
    [1671.978,66.581],[1674.966,68.269],[1678.306,75.567],[1674.364,76.637],
    [1660.646,72.934],[1652.549,70.901],[1647.927,69.246]];
  patches.push(['parking',bay.flatMap(v=>lot.point(...v)),{busYard:true,base:origin,a}]);
  lot.poly('gravel',[1682.363,72.879],[1686.236,68.743],[1690.942,63.74],
    [1694.187,69.102],[1695.963,75.346],[1688.132,81.224],[1677.876,78.239]);
  lot.poly('puddle',[1678.695,76.872],[1679.661,76.576],[1681.841,76.815],
    [1682.86,77.152],[1681.816,77.336],[1679.316,77.154]);
  lot.poly('gravel',[1679.945,52.928],[1681.962,49.322],[1687.052,56.593],
    [1689.124,60.116],[1685.632,60.192]);
  lot.poly('pavers',...bay.slice(3,10),[1681.39,74.285],[1684.073,69.258],
    [1686.635,58.737],[1685.83,55.954],[1680.645,53.627]);
  lot.put('titWestFeeder',1698.826,41.53,-1.832,{step:2.182,fenceWidth:1.817});
  const rail='#90452c';
  panel('LukoGuard',1678.729,50.482,1679.763,49.76,rail);
  panel('LukoGuard',1679.763,49.76,1680.748,51.097,rail);
}

// Original painted signs, wall finish, drink display and timetable scraps.
// The logo is sized for the diagonal above the third light of the facade.
function paintLukoshko({g,rect,circle,paint,reserve,text,vertical}){
  paint('basket',160,64,()=>{
    g.beginPath();g.moveTo(2,64);g.lineTo(2,31);
    g.bezierCurveTo(13,-6,135,-11,158,31);g.lineTo(158,64);g.closePath();g.clip();
    vertical(0,0,160,64,'#f3d54c','#e9b638');
    rect(0,32,160,32,'#af2221');
    g.save();g.translate(23,21);g.rotate(-.43);
    rect(-4,-6,9,21,'#883827');rect(-2,-13,5,9,'#702815');rect(-4,1,9,8,'#e1ac35');
    g.restore();
    g.save();g.translate(34,21);g.rotate(.26);
    rect(-5,-4,9,22,'#224538');rect(-3,-13,6,9,'#366342');rect(-5,-4,9,5,'#ebd797');rect(-4,-14,8,2,'#b53528');
    g.restore();
    for(const [x,y,c] of [[15,29,'#c73b1f'],[22,28,'#ea8723'],[28,30,'#f7be35'],[37,33,'#659749']])
      circle(x,y,5,c);
    g.strokeStyle='#ae5d30';g.lineWidth=2;g.beginPath();g.arc(26,35,15,Math.PI,2*Math.PI);g.stroke();
    g.fillStyle='#e19734';g.beginPath();g.ellipse(26,33,19,17,0,0,Math.PI);g.fill();
    rect(5,32,42,3,'#f7cb6b');
    for(let i=0;i<3;i++)rect(9+i*3,37+i*4,34-6*i,1,'#b46c26');
    text('МАГАЗИН',99,10,8,'#855228',67);
    g.font='italic bold 23px Georgia';g.fillStyle='#a32b1b';g.fillText('Лукошко',99,22,101);
    text('ПРОДУКТЫ',102,50,21,'#582521',104);
    text('ПРОДУКТЫ',101,48,21,'#fff7dd',105);
  },...reserve(160,64));
  paint('brickAd',172,64,()=>{
    rect(0,0,172,64,'#8a241b');
    g.strokeStyle='#dfb661';g.lineWidth=1.5;g.strokeRect(4,4,164,56);
    text('КЛАДКА  •  ДОМА',86,14,16,'#f2c56b',141,'Georgia');
    text('БЕСЕДКИ  •  ЗАБОРЫ',86,34,17,'#f5d166',154,'Georgia');
    text('КАМИНЫ',86,50,15,'#edc764',132,'Georgia');
  },...reserve(172,64));
  paint('lukoDrink',56,64,()=>{
    vertical(0,0,56,64,'#224f73','#16293f');
    circle(26,19,13,'#d4d7b8');
    circle(25,17,10,'#4e8daf');
    text('НАПИТКИ',28,16,9,'#eee8c8',51);
    for(let j=0;j<4;j++){
      const x=6+j*11,y=30-j%2*4;
      rect(x+2,y,4,14,'#968456');rect(x+1,y,6,3,'#ba4227');
      rect(x,y+9,8,20,['#e2a62d','#5f8750','#c27f24','#9a382b'][j]);
      rect(x,y+14,8,7,'#e7d382');
    }
  },...reserve(56,64));
  paint('lukoWall',80,64,()=>{
    rect(0,0,80,64,'#cebfab');
    for(let i=0;i<1900;i++)rect((i*37.395+13*Math.cos(i*.761))%80,i*63.1%64,1.2,1.1,
      i%3?'#76583854':'#f1e4d880');
    for(let y=1;y<64;y+=16)rect(0,y,80,.72,'#e9d8bd');
  },...reserve(80,64));
}

function drawLukoshko(B,world,h,m,q){
  const y=world.ground(...m.sill),F=B.frame(m.origin[0],y,m.origin[1],m.a);
  const {p,box,plane,post}=F,T=B.frame(m.post[0],y,m.post[1],m.turn);
  const stone='#ccbea8',grey='#aea393',dust='#978f82',brown='#805d45',silver='#a2a3a0';
  const blue='#26719a',iron='#363b39',chalk='#e4e0d7',shadow='#585045';
  const top=4.073,roof='#77766d';
  const pts=[];
  for(let i=0;i<h.p.length;i+=2)pts.push([h.p[i],h.p[i+1]]);
  // The main wall and three shorter returns have identical joints. Use
  // the house footprint for both the street-level stonework and the roof.
  for(let i=0;i<pts.length;i++){
    const [x,z]=pts[i],[u,v]=pts[(i+1)%pts.length],w=Math.hypot(u-x,v-z);
    const f=B.frame((x+u)*.5,y,(z+v)*.5,Math.atan2(z-v,u-x));
    f.plane(0,-.415,0,w,top+.443,stone);
    f.plane(0,-.349,.014,w,1.173,grey);
    f.plane(0,-.09,.025,w,.194,dust);
    if(w>.26){
      const n=Math.ceil(w/2.597);
      for(let j=0;j<n;j++)
        f.plane(w*((j+.5)/n-.5),.823,.012,w/n+.002,1.981,'white','lukoWall');
      f.box(0,2.786,.018,w,.022,.042,'#d7c7b1');
      f.box(0,.808,.017,w,.028,.045,'#c7b9a2');
    }
    f.box(0,top-.074,.017,w+.076,.121,.113,'#919291');
    f.box(0,top+.032,-.023,w+.089,.043,.239,silver);
    B.tri([x,y+top,z],[u,y+top,v],p(6.136,top,-4.636),roof,.913);
  }
  box(6.628,top,-5.998,.533,.503,.596,'#b4ab96');
  for(const a of [-1,1])box(6.628+a*.195,top+.505,-5.998,.039,.159,.372,iron);
  box(6.628,top+.64,-5.998,.655,.063,.732,'#51534f');
  post(11.02,top,-5.216,.026,1.408,iron);
  splitDish(B,B.frame(...p(11.02,top,-5.656),m.a+.344),0,.916,.348,.752,q);

  // The corner display is a third window set at an angle to the first
  // pair. The sign and its shadow turn with this piece of wall.
  const C=B.frame(...p(9.753,0,-.217),m.a+Math.atan2(2.481,2.635));
  function window(f,x,w,drink=false,h=1.773,b=.928){
    f.plane(x,b-.042,.022,w+.182,h+.105,'#786c60');
    f.plane(x,b,.039,w,h,'#353733');
    for(let i=0;i<3;i++){
      const W=w/3;
      f.plane(x+(i-1)*W,b+.042,.043,W,h-.084,
        ['#394345','#2f3431','#353331'][i]);
    }
    for(const a of [-1,1]){
      f.box(x+a*(w*.5+.02),b-.041,.074,.076,h+.094,.102,chalk);
      f.box(x,b+h*(a+1)*.5-.032,.068,w+.101,.065,.114,chalk);
    }
    f.box(x,b-.102,.109,w+.165,.081,.217,'#e4e1d3');
    if(!q)return;
    const P=f.p;
    B.tri(P(x-w/2,b+h-.084,.063),P(x+w/3,b+h-.084,.063),
      P(x-w/2,b+.25,.063),'#475053',.928);
    for(let i=0;i<2;i++)f.plane(x,b+.144+i*.114,.054,w,.028,'#69554a');
    if(drink)f.plane(x-.046,b+.383,.078,.602,.925,'white','lukoDrink',1);
  }
  const shopfront=B.frame(...p(0,0,-.217),m.a);
  window(shopfront,7.203,1.273,true);
  window(shopfront,8.858,1.241);
  window(C,1.225,1.359);
  C.box(1.652,3.012,.076,2.355,.469,.141,'#7c3123');
  for(let i=0;i<16;i++){
    const pt=(j,z)=>C.p(1.652+1.173*Math.cos(j*Math.PI/16),3.48+.404*Math.sin(j*Math.PI/16),z);
    B.quad(pt(i,.018),pt(i+1,.018),pt(i+1,.146),pt(i,.146),'#b57f2e','',.856);
  }
  C.plane(1.651,3.032,.149,2.347,.894,'white','basket',1.061);
  if(q)for(const d of [-1,1]){
    const x=1.652+d*1.107;
    C.box(x,3.16,.038,.053,.263,.161,iron);
    C.disk(x,3.162,.154,.016,'#b57240');
  }
  plane(2.03,1.417,.035,3.383,1.393,shadow);
  box(2.071,1.461,.064,3.338,1.344,.083,'#983820');
  plane(2.071,1.477,.109,3.304,1.314,'white','brickAd',1);

  box(5.243,-.13,.436,2.173,.496,1.206,grey);
  for(const [z,h] of [[1.521,.129],[1.149,.243],[.777,.364]]){
    box(5.243,-.163,z,2.17,h+.156,.391,stone);
    box(5.243,h-.023,z+.026,2.199,.035,.416,'#d7c6a9');
    if(q)for(let i=-2;i<=2;i++)box(5.243+.413*i,h-.108,z+.197,.012,.089,.009,grey);
  }
  box(5.239,2.707,.417,2.467,1.366,1.381,stone);
  box(5.239,2.744,.446,2.506,.108,1.453,grey);
  box(5.239,top-.108,.461,2.528,.177,1.462,silver);
  box(5.239,top-.117,1.19,2.549,.044,.116,shadow);
  if(q){
    box(5.318,2.664,.307,.692,.037,.164,'#d2d3ca');
    box(5.318,2.658,.306,.556,.009,.114,'#fff6df');
    for(let i=0;i<4;i++)box(5.238,3.142+.213*i,1.113,2.43,.012,.018,'#bca98d');
  }
  box(4.197,.312,.817,.294,2.431,.408,stone);
  box(5.304,.369,-.106,1.667,2.311,.116,'#645444');
  plane(5.304,.372,-.041,1.501,2.236,'#293237');
  for(const x of [4.57,5.483,6.055])box(x,.36,.011,.086,2.28,.116,chalk);
  for(const h of [.366,.764,2.297,2.592])box(5.308,h,.009,1.56,.078,.115,chalk);
  box(5.304,.376,.007,1.507,.429,.083,'#d4d2c8');
  post(5.368,1.105,.121,.023,.404,chalk);
  for(const b of [1.124,1.481])B.rod(p(5.368,b,.064),p(5.368,b,.128),.022,chalk,5);
  plane(4.991,1.594,-.021,.285,.184,'#e3ce9f');
  for(const x of [4.184,6.302]){
    for(const [z,b] of [[-.124,.374],[.716,.371],[1.627,.106]])post(x,b,z,.028,.804,blue);
    for(const b of [.773,.984,1.204]){
      B.rod(p(x,b,-.138),p(x,b,.703),.023,blue,6);
      B.rod(p(x,b,.703),p(x,b-.288,1.64),.023,blue,6);
    }
  }
  // The suspended litter basket stands clear of the stairway.
  for(const d of [-1,1])post(8.243+d*.158,-.047,.247,.023,.791,blue);
  post(8.243,.186,.247,.151,.493,'#1c5f8c',.162,10);
  post(8.243,.661,.247,.171,.037,'#1e4665',.171,10);
  box(8.243,.672,.247,.251,.012,.24,'#243339');


  // Two narrow lights, the compressor and the loading door around the side.
  const S=B.frame(...p(0,0,-.062),m.a-Math.PI/2);
  S.box(-1.351,2.528,.239,1.003,.792,.488,'#d0cdc1');
  S.disk(-1.51,2.943,.486,.312,'#615f54',.842,16);
  if(q){
    for(let i=0;i<13;i++){
      const d=(i-6)*.048;
      S.box(-1.51,2.943+d,.501,2*Math.sqrt(.098-d*d),.019,.031,'#c7c4b8');
    }
    for(const d of [-1,1])S.box(-1.351+.37*d,2.482,.278,.043,.063,.527,iron);
    B.rod(S.p(-.931,2.734,.294),S.p(-.759,2.622,.039),.026,'#938c78',6);
  }
  for(const x of [-3.081,-4.943]){
    const f=x< -4.223?B.frame(...S.p(0,0,-.076),S.a):S;
    window(f,x,.853,false,1.783,.845);
    f.box(x,.852,.091,.064,1.722,.067,chalk);
    f.box(x,2.151,.089,.852,.055,.076,chalk);
  }
  S.box(-6.853,.336,-.011,1.437,2.186,.142,'#47342a');
  S.plane(-6.853,.423,.064,1.323,2.039,'#693e2d');
  S.box(-6.512,.368,.096,.063,2.054,.058,'#332e29');
  S.box(-6.641,1.214,.135,.156,.036,.087,silver);
  for(let i=0;i<3;i++)S.box(-6.854,-.197,.744-i*.169,1.715,.302+i*.121,1.542-i*.319,dust);
  for(const d of [-1,1]){
    S.box(-6.854+d*.757,.084,.625,.102,.384,1.506,grey);
    B.rod(S.p(-6.854+d*.851,2.037),S.p(-6.854+d*.851,2.623,1.166),.028,iron);
  }
  for(let j=0;j<12;j++){
    const crown=(i,d)=>S.p(-6.854+1.013*Math.cos(i*Math.PI/12),2.627+.378*Math.sin(i*Math.PI/12),d);
    B.quad(crown(j,-.068),crown(j+1,-.068),crown(j+1,1.352),crown(j,1.352),'#963620','',.767+.291*j/12);
    B.rod(crown(j,1.352),crown(j+1,1.352),.039,'#862e20',5);
  }
  for(let j=0;j<2;j++){
    S.box(-5.663,.072+j*.29,.466,.528,.289,.414,brown);
    if(q)for(let i=0;i<3;i++)
      S.box(-5.663,.105+j*.29+i*.101,.692,.551,.081,.037,'#b18c5a');
  }
  // The concrete shelter has one solid end, open columns at the front
  // and a narrow bench fixed to the scuffed wall. There is no blocking
  // plane behind the open spans.
  T.box(3.017,-.348,.147,8.118,.425,3.407,'#9b9686');
  T.box(3.319,.032,-1.426,6.506,2.976,.153,'#b99886');
  T.box(6.589,.049,-.487,.247,3.011,2.147,'#c5b6a2');
  T.box(3.044,2.653,-.522,7.357,.204,2.214,'#8e8879');
  T.box(3.044,2.681,-.517,7.364,.647,2.271,'#7c8079');
  for(let j=0;j<4;j++){
    const b=2.683+j*.17;
    T.box(3.045,b,.635,7.379,.101,.046,'#828681');
    T.box(3.045,b+.083,.664,7.443,.036,.071,'#565d5d');
    T.box(3.045,b+.117,.663,7.437,.039,.045,silver);
  }
  T.box(3.047,3.317,-.5,7.468,.068,2.395,'#838988');
  for(const [x,z] of [[.863,.151],[5.447,.151],[5.163,-1.259]]){
    T.post(x,.055,z,.058,2.682,blue,.057,10);
    for(const b of [.144,2.556])T.post(x,b,z,.065,.037,'#335772');
    if(q)T.post(x,1.497,z,.059,.089,'#4187ab');
  }
  for(const x of [.383,2.417,4.608]){
    T.box(x,.078,-1.162,.078,.426,.093,iron);
    B.rod(T.p(x,.174,-1.305),T.p(x,.479,-.907),.035,iron);
  }
  for(let i=0;i<3;i++)T.box(2.594,.488,-1.251+.143*i,4.772,.069,.13,'#6e5038');
  T.box(2.594,.411,-1.284,4.786,.076,.083,shadow);
  if(q){
    for(const [x,b,w,z,c] of [
      [1.32,1.426,.182,.239,'#665e56'],[2.137,1.695,.33,.23,'#b9a998'],
      [2.499,1.568,.292,.471,'#c1b19d'],[2.899,1.676,.164,.079,'#867161'],
      [3.435,1.592,.197,.216,'#ab9a84'],[5.961,1.263,.164,.193,'#77685b']])
      T.plane(x,b,-1.34,w,z,c);
    for(let i=0;i<46;i++){
      const x=.223+i*.129;
      T.plane(x,.18+Math.abs(Math.sin(i*2.841))*.923,-1.342,.112,.033+i%3*.033,
        i%2?'#b2937b':'#c3a48f');
    }
    for(let j=-1;j<3;j++)T.box(3,.079,.493*j,8.11,.006,.014,'#827664');
  }
  T.box(6.826,2.554,.677,.746,1.021,.067,'#145990');
  T.plane(6.826,2.803,.718,.581,.569,'#eae8db');
  T.plane(6.826,3.011,.722,.451,.19,'#222932');
  for(let j=0;j<5;j++)T.plane(6.667+j*.081,3.097,.726,.061,.079,'#eae8db');
  for(const d of [-1,1])T.disk(6.826+d*.139,3.001,.728,.044,'#222827');

  function lattice(f,w,n){
    const dark='#504439';
    for(const b of [.109,.492])f.box(w/2,b,0,w,.031,.038,dark);
    for(let i=0;i<=n;i++){
      const x=w*i/n;
      if(i===0||i===n||i===3&&n>4){
        f.post(x,-.098,0,.066,.724,blue,.067,7);
        f.post(x,.613,0,.109,.137,blue,.006,7);
      }else f.post(x,.065,0,.019,.523,dark);
      if(i===n)continue;
      const mid=x+.5*w/n;
      for(const a of [-1,1])for(const d of [-1,1])
        B.rod(f.p(mid,.31+.147*a,.015),f.p(mid+.33*d*w/n,.31,.015),.013,dark,4);
      if(q>1){
        for(const a of [-1,1]){
          const at=j=>{
            const t=j*.593,R=.119-.00682*j;
            return f.p(mid+a*(w*.414/n+R*.61*Math.cos(t)),.292+R*Math.sin(t),.012);
          };
          for(let j=0;j<12;j++)B.rod(at(j),at(j+1),.012,dark,4);
          B.rod(f.p(mid+.071*a,.17,.011),f.p(mid-.072*a,.435,.011),.013,dark,4);
        }
      }
    }
  }
  lattice(B.frame(...p(-.641,0,2.079),F.a),4.278,5);
  lattice(B.frame(...p(6.636,0,2.071),F.a),4.016,5);
  lattice(B.frame(...p(10.646,0,2.071),F.a+.332),2.712,3);
}

// The triangular lay-by is a patch of weathered asphalt. The curb is
// flush at the entrance. Leave the lighter paving and shelter slab intact.
function paintLukoshkoBay(ctx,{base,a},quality){
  ctx.save();ctx.clip();ctx.translate(...base);ctx.rotate(-a);
  ctx.fillStyle='#827a72';ctx.fillRect(-6,-8,36,37);
  if(quality){
    let seed=412;
    const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
    for(let i=0;i<236;i++){
      const x=-2+random()*27,y=-5+random()*27;
      ctx.fillStyle=i%3?'#3c312228':'#e5d7b232';
      ctx.beginPath();ctx.ellipse(x,y,.072+random()*.548,.046+random()*.186,random()*2,0,2*Math.PI);
      ctx.fill();
    }
    for(const [x,z,u,v,X,Z] of [[6,13,16,6,24,-3],[25,21,15,12,22,-4],[4,12,2,7,-4,4]]){
      for(const d of [-.815,.815]){
        ctx.beginPath();ctx.moveTo(x+d,z);ctx.quadraticCurveTo(u+d,v,X+d,Z);
        ctx.strokeStyle='#54483936';ctx.lineWidth=.47;ctx.stroke();
        ctx.strokeStyle='#54483933';ctx.lineWidth=.18;ctx.stroke();
      }
    }
    for(const [x,z] of [[7.081,3.687],[13.398,4.228],[15.368,7.368],[11.147,7.827]]){
      ctx.beginPath();ctx.moveTo(x,z);
      for(let i=1;i<=16;i++)ctx.lineTo(x+.239*i,z+.193*Math.sin(.63*i)+.144*random());
      ctx.lineWidth=.047;ctx.strokeStyle='#554f49';ctx.stroke();
    }
  }
  ctx.restore();
}
