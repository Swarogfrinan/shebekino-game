'use strict';

// October 2013. The lower stair runs along Lenina. The upper one turns
// through 90° into the restaurant. Both landings use the same height datum.
function detailLeninaNezhegol({model,site,grades,stairs}){
  const A=Math.PI/2,street=site(-732.2,809,-1.7685);
  const {car,put,poly,rect,row,fence,poles}=street;
  const front=streetFront(site,154319918,0),house=streetFront(site,201776789,0);
  const sill=levelFront(front,grades,21.03,-1,8.52,5.75);
  model(154319918,{river:'restaurant',sill,flatRoof:true,noChimney:true,
    floors:1,floorHeight:6.42,color:'#e6d3ac',roof:'#867562'});
  model(201776789,{river:'panel',sill:levelFront(house,grades,6.21,-1.2,2.2),
    floors:5,floorHeight:3.02,flatRoof:true,color:'#dca780',roof:'#8f8b7b',ends:true});
  const terrace=(x,v,a,half,profile,counts,rails)=>{
    const anchor=front.point(x,v);
    stairs.push({x:anchor[0],z:anchor[1],a:front.a+a,anchor:sill,half,profile});
    if(counts)front.put('shopStairs',x,v,a,{half,profile,counts,rails});
  };
  terrace(4.79,4.24,Math.PI,1.81,[[0,1.09],[2.25,2.09],[4.36,2.09]],[6,1],[-1.69,1.69]);
  terrace(-3.85,4.54,A,1.94,[[0,0],[2.58,1.09]],[7],[-1.84,1.84]);
  terrace(16.48,-.41,0,17.75,[[0,1.09],[7.32,1.09]]);
  front.put('stoneTerrace',16.48,3.274);
  front.fence('terraceIron',-1.27,6.76,34.23,6.76,{fenceWidth:.13});
  front.fence('terraceIron',34.1,.08,34.1,6.76,{fenceWidth:.13});
  front.fence('terraceIron',-1.14,0,-1.14,2.52,{fenceWidth:.13});
  front.rect('pavers',-5.62,2.24,-1.24,10.22);
  front.rect('pavers',-4.1,6.52,39.61,10.94);
  front.rect('pavers',34.18,-9.6,39.17,7.63);
  front.rect('pavers',-6.73,-14.5,-1.22,2.82);
  front.rect('flowers',-.25,7.11,33.2,8.23);
  for(let j=0;j<20;j++){
    front.put('bush',1.21+1.586*j,7.62,j,{height:.41+j%3*.086,radius:.52+j%4*.04});
  }
  for(const [x,h] of [[.33,6.24],[7.37,6.9],[13.74,5.95],[20.33,7.16],[26.17,6.33],[32.52,7.6]]){
    front.put('fir',x,7.66,x,{height:h,width:.49});
  }
  for(const x of [-1.17,4.23,33.81])front.put('terraceGlobe',x,6.43);
  front.put('bin',-4.13,2.09);
  front.put('bin',34.58,6.65);
  front.zone('«Нежеголь»',[-5,-2],[36,-2],[36,11],[-5,11]);
  for(const [u,v,color,shape,a=0] of [
    [1011.85,-10.52,'#979c9c','hatch',-.037],
    [1014.63,-10.57,'#c7c4b9','saloon'],
    [1017.37,-10.68,'#85a5b3','hatch',.04],
    [1049.66,-11.16,'#c5c6b7','wagon',-.018]
  ])car(u,v,Math.PI+a,color,shape);
  poly('parking',[1007.68,-7.12],[1053.04,-7.37],[1053.1,-9.41],[1007.64,-8.35]);
  poles([[1034.58,-9.86,0],[1074.84,-9.06,0],[1108.12,-10.08,0]]);
  row('tree',1011.34,-35.4,1012.3,-46.92,5.75,{height:11.2});
  row('bush',1047.74,-32,1047.9,-51.7,1.5);
  rect('gravel',1049.06,-34.86,1055.62,-28.04);

  // The incomplete two-level shell opposite the restaurant precedes the
  // public car park. Keep the two end lanes separate at ground level.
  const shell=streetFront(site,223729650,6);
  model(223729650,{skeleton:true,flatRoof:true,noChimney:true,floors:2,
    sill:levelFront(shell,grades,12.58,-8,4,8.4),floorHeight:4.25,color:'#a2a19a',roof:'#9f9e96'});
  poly('gravel',[1013.8,14.24],[1039.22,13.43],[1066.25,13.32],[1072.58,24.3],
    [1068.21,39.65],[1069.53,82.08],[1018.21,82.14],[1016.16,28.22],[1014.4,20.8]);
  for(const [l,b,r,f] of [
    [1016.66,29.24,1019.35,76.8],[1016.66,29.24,1049.22,28.44],
    [1055.14,28.32,1069.08,28.06],[1069.08,28.06,1069.44,75.2]
  ])fence('siteScreen',l,b,r,f,{fenceWidth:.1});
  put('buildingSite',1060.63,32.01,Math.PI);
  put('iceSign',1002.08,6.75,-A);
  put('siteBin',1030.41,14.51);
  put('tree',1026.05,19.65,.3,{height:10.18,birch:true});
  put('tree',1057.74,20.02,1.2,{height:5.84});
  row('bush',1069.33,13.59,1079.22,14.1,1.42);
  put('bush',1027.39,19.1);
  row('tree',1014.77,27.23,1015.64,67.62,8,{height:8.1});
  car(1006.21,39.11,Math.PI+.112,'#d7dcde');
  car(1044.4,17.47,Math.PI+.187,'#b3b8b8');
  car(1047.47,17.43,Math.PI+.127,'#c2c2bf','hatch');

  // First stretch of the dairy perimeter opposite the turn to Likhachyova.
  model(-220,{river:'station',floors:2,floorHeight:3.1,flatRoof:true,
    noChimney:true,color:'#aab1ae',roof:'#888f8f'});
  model(-221,{river:'gate',floors:1,floorHeight:3.62,ridge:0,
    noChimney:true,color:'#dfd9c9',roof:'#59788c'});
  model(938767973,{river:'works',floors:2,floorHeight:4.36,flatRoof:true,
    color:'#d7d2c1',roof:'#acaba1'});
  rect('pavers',1064,-26,1072,-20.3);
  row('bush',1061.7,-23.41,1062.8,-20.57,1.26);
  put('tree',1073.05,-22.6,1.9,{height:12.41});
  put('tree',1062.89,-28.86,1.9,{height:8.63});
  row('bush',1077.33,-18.96,1083.11,-19.5,1.15);
  fence('dairyWall',1078.45,-28.3,1079.78,-14.31,{fenceWidth:.24});
  fence('dairyWall',1079.78,-14.31,1082.1,-12.84,{fenceWidth:.24});
  fence('dairyWall',1082.1,-12.84,1109.62,-13.1,{fenceWidth:.24});
  put('dairySign',1092.54,-12.43);
  put('tree',1090.77,-17.61,1.3,{height:8.9});
  put('tree',1099.46,-17.44,.7,{height:9.85});
  row('bush',1084.16,-13.96,1105.47,-14.57,1.16);
  rect('pavers',1059.64,-11.76,1109.44,-9.54);
  row('tree',1084.11,18.19,1077.72,33.06,7.26,{height:9.6,birch:true});
  row('bush',1082.55,38.69,1074.74,43.04,1.72);
}

function paintNezhegol(ctx,x,z,size,quality){
  if(x+size< -1048||x> -854||z+size<1788||z>1919)return;
  ctx.save();ctx.translate(-732.2,809);ctx.rotate(1.7685);
  ctx.save();ctx.translate(1007.68,-7.41);ctx.rotate(-.0217);
  ctx.fillStyle='#cecac0';
  for(let k=0;k<=17;k++)ctx.fillRect(2.664*k,-5.58,.11,5.28);
  ctx.restore();
  if(quality){
    // Worn wheel tracks on the unpaved turnout at the temporary gate.
    ctx.save();ctx.translate(1052.04,19.41);ctx.rotate(.056);
    for(let i=0;i<130;i++){
      ctx.fillStyle=['#a99d88','#756e63','#938675'][i%3];
      ctx.fillRect(Math.sin(i*81.2)*.7+(i%2?.87:-.87),i*.127,.18,.67);
    }
    ctx.restore();
  }
  ctx.restore();
}

function drawNezhegolFace(B,F,i,L,H,bottom,q,m){
  const {p,box,post,plane}=F,R=L/2,at=u=>u-R;
  if(m.river==='panel'){
    const end=i===0||i===3;
    if(!end&&L>10.9)return false;
    plane(0,.27,.112,L,H-.27,'#c7ab93');
    const cols=Math.ceil(L/3.67),span=L/cols;
    for(let k=0;k<5;k++)for(let j=0;j<cols;j++){
      const x=at((j+.5)*span);
      plane(x,.39+k*3.017,.132,span-.067,2.966,
        ['#da9475','#e7a882','#e5a682','#e8af85','#dc9a76'][(j+k*2+i)%5]);
      if(q>1){
        plane(x,.39+k*3.017,.143,span-.064,.024,'#f3c6ad');
        plane(x+span*.5-.078,.39+k*3.017,.143,.044,2.95,'#ad755e');
      }
    }
    for(const d of [-1,1])box(d*(R-.119),.095,.182,.194,H,.21,'#eee1c6');
    box(0,H-.34,.142,L,.35,.19,'#ddccaf');
    return true;
  }
  if(m.river==='station'){
    const trim='#307885';
    plane(0,bottom,.131,L,H-bottom,'#a8b2b1');
    box(0,.04,.17,L,.48,.23,'#536268');
    for(let k=0;k<4;k++)box(0,1.98+1.12*k,.195,L,.046,.054,'#8e9b9f');
    for(const d of [-1,1])box(d*(R-.27),.18,.19,.57,H-.08,.15,trim);
    box(0,H-.22,.195,L+.2,.245,.31,trim);
    const n=i===2?2:1;
    for(let j=0;j<n;j++){
      const x=((j+.5)/n-.5)*(L-1.42);
      box(x,.09,.187,1.95,2.78,.24,'#376068');
      for(const d of [-1,1]){
        box(x+.463*d,.129,.312,.901,2.678,.073,'#54918f');
        if(q>1){
          box(x+.142*d,1.26,.372,.057,.27,.06,'#383d3a');
          for(let m=0;m<6;m++)plane(x+.467*d,2.16+.066*m,.351,.61,.039,'#487176');
        }
      }
      plane(x,4.52,.23,1.04,.83,'#526367');
      if(q)for(let k=0;k<7;k++)box(x,4.536+.116*k,.29,1.07,.064,.148,'#838e8e');
    }
    return true;
  }
  if(m.river==='works'||m.river==='gate'){
    const works=m.river==='works',bands=works?2:1,n=Math.max(1,Math.floor(L/3.26));
    box(0,.32,.12,L,.57,.17,'#628889');
    for(let j=0;j<n;j++){
      const x=at((j+.5)*L/n);
      for(let k=0;k<bands;k++){
        if(j===0&&!k&&i===1){
          plane(x,.31,.16,2.17,2.78,'white','garage');
          box(x,3.07,.53,2.55,.18,1.13,'#638188');
          continue;
        }
        plane(x,1.14+k*4.29,.17,1.98,2.17,'#a9c2c3','window'+((j+3*k)%6));
        if(q)box(x,1.058+k*4.29,.24,2.1,.09,.31,'#dfded6');
      }
      if(works)box(at(j*L/n),.29,.143,.26,H-.36,.36,'#c7c9b5');
    }
    box(0,H-.16,.23,L+.18,.245,.54,'#36718c');
    return true;
  }
  if(i!==0){
    if(i===4)return true;
    if(L<7.11)return true;
    const n=Math.floor(L/4.08);
    for(let j=0;j<n;j++){
      const x=at((j+.5)*L/n);
      if(j===1&&i===2){
        plane(x,.22,.141,2.17,2.85,'white','door');
        box(x,3.09,.77,2.78,.18,1.7,'#785d48');
        box(x,-.34,.66,2.66,.58,1.4,'#a39788');
      }else plane(x,3.29,.13,1.56,1.74,'white','window'+(4+j%4));
    }
    return true;
  }
  const cream='#eedfbf',cornice='#d3b784',bar='#513e32',iron='#46362f';
  plane(0,1.03,.095,L,H-1.13,cream);
  box(0,H-.7,.31,L+.17,.52,.71,cornice);
  box(0,H-.6,.54,L+.23,.22,.51,'#765745');
  box(0,H-.19,.49,L+.37,.24,.89,cream);
  // Projecting rounded end piers and their rolled fascia.
  for(const [x,r] of [[at(1.47),1.55],[R-1.61,1.67]]){
    post(x,.93,.153,r,H-.78,cream,r,18);
    post(x,H-.77,.153,r+.062,.16,'#a68060',r+.09,18);
    post(x,H-.61,.153,r+.091,.446,cornice,r+.121,18);
    post(x,H-.165,.153,r+.248,.259,cream,r+.24,18);
    post(x,.92,.153,r+.075,.75,'#ad8d6a',r+.045,18);
    if(q)for(let j=1;j<=6;j++)post(x,1.643+.619*j,.153,r+.01,.027,'#d7c6a9',r+.006,18);
  }
  const entry=at(4.79);
  box(entry,1.92,.17,3.88,3.69,.42,bar);
  plane(entry,2.127,.391,2.9,2.874,'#e1c594','door');
  box(entry,5.183,1.127,3.81,.292,2.26,'#875e48');
  box(entry,5.453,1.175,3.925,.087,2.31,cream);
  box(at(1.53),3.779,1.752,3.1,.897,.15,'#654830');
  plane(at(1.525),3.832,1.839,3.067,.784,'white','Нежеголь',1);
  // A low sill and three deep bronze mullion grids. The narrow transoms
  // are separate geometry to keep the reflections recessed under the eave.
  const from=6.9,to=L-3.1,span=(to-from)/3;
  for(let j=0;j<3;j++){
    const x=at(from+(j+.5)*span);
    box(x,1.29,.13,span-.21,.591,.646,'#a0805e');
    plane(x,1.82,.169,span-.18,3.89,bar);
    for(let k=0;k<3;k++){
      const c=x+(k-1)*span*.304;
      plane(c,1.92,.217,span*.29,2.705,['#465053','#4d5550','#3d4846'][(j+k)%3]);
      plane(c,4.73,.226,span*.29,.83,k%2?'#736d5f':'#696966');
      if(q){
        plane(c,2.11,.224,span*.277,.34,'#353f3b');
        B.tri(p(c-span*.14,2.45,.23),p(c-span*.14,4.62,.23),p(c+span*.14,4.62,.23),'#646b65',.86);
        box(c-span*.154,1.87,.238,.091,3.76,.221,bar);
        box(c-span*.139,1.87,.291,.027,3.76,.124,'#ae9063');
      }
    }
    box(x,1.74,.363,span-.16,.16,.447,'#795d49');
    box(x,4.595,.273,span-.22,.137,.183,'#644933');
    box(x,5.56,.357,span-.12,.477,.68,'#674b39');
    if(q&&j===1){
      for(const d of [-1,1]){
        for(let l=0;l<9;l++){
          const a=(l-4)*.26,b=a+.26;
          B.rod(p(x+.79*d*Math.cos(a),3.34+1.12*Math.sin(a),.434),
            p(x+.79*d*Math.cos(b),3.34+1.12*Math.sin(b),.434),.03,'#e4ce9d',4);
        }
        B.rod(p(x+.46*d,3.768,.427),p(x,2.97,.427),.044,'#e7d2a7',4);
      }
    }
  }
  for(let j=0;j<4;j++){
    const x=at(from+j*span);
    box(x,1.02,.37,.548,5.26,.82,'#ceb28a');
    box(x,1.08,.38,.776,1.01,1.016,'#b79973');
    box(x,5.39,.36,.755,.547,1.05,cream);
    if(q){
      box(x,3.75,.932,.193,.325,.44,iron);
      post(x,4,1.145,.092,.457,'#ffe7b0',.242,6);
      post(x,4.451,1.145,.29,.19,iron,.044,6);
    }
  }
  const sign=at(10.47);
  for(let j=0;j<9;j++){
    const x=sign+(j-4)*1.109;
    box(x,H-.07,.19,.046,1.281,.052,'#463d30');
    if(q)B.rod(p(x,H+.84,.16),p(x,H+.028,-.98),.029,iron,4);
  }
  box(sign,H+.232,.202,11.86,.079,.12,iron);
  plane(sign,H+.251,.278,11.82,1.604,'white','РЕСТОРАН',1.11);
  return true;
}


function drawOpenFrame71(B,F,i,L,H,bottom,q){
  const {p,box,plane}=F,R=L*.5,n=Math.round(L/5.15),span=L/n;
  const concrete='#a6a39c',dark='#797872',brick='#ab5e43';
  box(0,bottom,.04,L,.52-bottom,.47,dark);
  box(0,H-.344,.038,L+.08,.39,.39,concrete);
  box(0,H/2-.224,.012,L+.07,.362,.48,concrete);
  const close=i>0&&i!==5&&i!==6;
  if(close||i===0)plane(0,.01,0,L,H,close?'#797870':'#a09f95');
  if(n<1||close&& !q)return;
  for(let j=0;j<n;j++){
    const u=j*span-R,x=u+span/2;
    box(u,.29,.02,.374,H-.26,.47,concrete);
    if(close)continue;
    const h=i===6&&j===0?2.978:i===5?1.13:.872;
    if(i===6&&j!==1||i===5&&j<3){
      box(x,.34,0,span-.34,h,.29,brick);
      if(q>1)for(let k=1;k<h/.22;k++)plane(x,.34+k*.22,.16,span-.37,.027,'#d7a477');
    }
    if(i===6){
      box(x,.05,-6.06,span+.007,.47,12.12,dark);
      box(x,H/2-.27,-6.06,span+.007,.32,12.12,'#8e8d86');
      for(const d of [5.65,11.57])box(u,.42,-d,.375,H-.46,.47,dark);
      if(q)for(const d of [-1,1])box(u+d*.09,H,.051,.035,.683,.032,'#6c5347');
    }
    if(q&&i===5&&j<3){
      for(const d of [.94,1.08])box(u,-.19,d,.067,H+.56,.067,'#904d38');
      for(const y of [2.4,4.2,6.1]){
        box(x,y,.76,span,.06,.925,'#917458');
        B.rod(p(u,y,1.09),p(u+span,y+1.79,1.09),.041,'#84604b',4);
      }
    }
  }
}

function drawNezhegolProp(B,F,o,q){
  const {p,box,plane,post}=F,iron='#453f38';
  if(o.kind==='terraceGlobe'){
    box(0,.34,0,.395,2,.395,'#96734c');
    box(0,2.27,0,.48,.134,.48,'#705737');
    post(0,2.395,0,.058,.24,iron,.092,8);
    post(0,2.618,0,.088,.247,'#ffffe1',.239,10);
    post(0,2.861,0,.239,.216,'#fdfde5',.064,10);
    return true;
  }
  if(o.kind==='iceSign'){
    for(const d of [-1,1])post(d*.82,-.1,0,.052,3.575,'#959791');
    box(0,2.38,0,2.82,1.26,.158,'#c7c9c5');
    plane(0,2.423,.089,2.72,1.17,'#305683');
    plane(0,2.678,.097,2.536,.67,'white','←   АЙСБЕРГ');
    return true;
  }
  if(o.kind==='dairySign'){
    for(const d of [-1,1])post(d*1.41,-.1,0,.043,2.7,'#2b7286');
    box(0,2.27,0,4.94,.985,.124,'#dbdddb');
    plane(0,2.317,.076,4.84,.889,'white','Маслодельный завод');
    return true;
  }
  if(o.kind==='buildingSite'){
    box(0,-.18,0,5.91,2.81,2.64,'#517593');
    box(0,2.64,0,6.02,.18,2.72,'#7c7970');
    plane(-1.64,.134,1.34,.976,2.224,'white','door');
    plane(.84,1.06,1.34,1.36,1.17,'white','window0');
    for(let i=0;i<5;i++)box(.74,.12*i-.061,2.24,2.62,.109,.86,'#ab9e85');
    return true;
  }
  if(o.kind==='siteBin'){
    box(0,-.05,0,.61,.768,.586,'#295677');
    box(0,.71,0,.67,.092,.66,'#244761');
    box(0,.772,0,.531,.036,.52,'#283331');
    return true;
  }
  if(o.kind==='siteScreen'){
    const w=o.step;
    box(0,-.218,0,w+.006,2.412,.084,'#adafa8');
    if(q)for(let i=0;i<10;i++)box(w*((i+.5)/10-.5),-.05,0,.063,2.23,.145,'#b8bab6');
    box(-w/2,-.19,0,.083,2.496,.136,'#746a5d');
    box(0,2.132,0,w,.054,.134,'#787d78');
    return true;
  }
  if(o.kind==='dairyWall'){
    const w=o.step;
    box(0,-.25,0,w+.032,2.422,.24,'#dfded6');
    box(0,.071,0,w,.375,.309,'#4582a2');
    box(0,2.126,0,w+.012,.167,.302,'#4487a3');
    box(-w/2,-.097,0,.215,2.427,.324,'#5286a3');
    if(q){
      const t=w-.24,rows=o.triple?3:2,cols=o.triple?4:3,h=1.584/rows,d=t*.47/cols;
      for(let j=0;j<cols;j++)for(let k=0;k<rows;k++){
        const x=((j+.5)/cols-.5)*t,y=.487+(k+.5)*h;
        const c=p(x,y,.216),r=p(x+d,y,.125),l=p(x-d,y,.125),u=p(x,y+h*.47,.125),b=p(x,y-h*.47,.125);
        B.tri(c,l,u,'#dedcd0',.98);B.tri(c,r,u,'#ece8d8',1.05);
        B.tri(c,l,b,'#c7c7bc',.8);B.tri(c,r,b,'#d2d3cc',.94);
      }
    }
    return true;
  }
  if(o.kind==='stoneTerrace'){
    box(0,-.82,0,35.5,1.858,7.248,'#998d79');
    box(0,1.03,.006,35.61,.088,7.31,'#c1b19b');
    box(0,.883,3.645,35.57,.14,.124,'#80705e');
    if(q){
      // Three broken courses with a light mortar joint.
      for(let k=0;k<3;k++){
        let dx=-17.73,j=0;
        while(dx<17.68){
          const n=(j*31+13*k+3*(j%5))%17,w=Math.min(17.74-dx,.341+n*.019);
          const y=k*.345-.154,top=y+.31,d=n*.002;
          const tint=['#785848','#4a413b','#5b5144','#6c574d','#766555'][n%5];
          B.quad(p(dx+.014,y,3.637+d),p(dx+w-.021,y-.017,3.637+d),
            p(dx+w-.003,top-.036,3.637+d),p(dx+.049,top+.011,3.637+d),tint);
          j++;dx+=w;
        }
      }
    }
    return true;
  }
  if(o.kind==='terraceIron'){
    const w=o.step;
    box(-w/2,.987,0,.168,1.28,.177,'#786552');
    box(-w/2,2.15,0,.228,.109,.227,'#504131');
    box(0,2.019,0,w,.083,.086,iron);
    box(0,1.205,0,w,.067,.067,iron);
    if(q){
      for(let j=0;j<8;j++){
        const th=(j-4)*Math.PI/8,ph=th+Math.PI/8;
        const a=p(w*.438*Math.sin(th),1.236+.719*Math.cos(th)),
          b=p(w*.438*Math.sin(ph),1.236+.719*Math.cos(ph));
        B.rod(a,b,.026,iron,4);
        if(j>0)B.rod(p(0,1.24),a,.017,iron,4);
      }
    }
    return true;
  }
  return false;
}
