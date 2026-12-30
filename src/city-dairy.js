'use strict';

// The bend through Lesnaya and the clock pavilion is not square to the two
// arms of Frunze. Follow the individual frontages and kerbs round the bend.
function detailLeninaDairy({model,site,grades,stairs}){
  const A=Math.PI/2,street=site(-732.2,809,-1.7685);
  const {car,put,poly,row,fence,poles}=street;
  for(const [id,front,style,wall,roof,pitch] of [
    [-222,0,'repair','#ad6144','#bdbebb',1.8],
    [-223,4,'grey','#827c65','#4c7f7a',2.24],
    [-225,0,'lime','#e2dfd4','#8f8c7d',1.74],
    [-227,1,'corner','#a55640','#86857b',1.85]
  ]){
    const f=streetFront(site,id,front);
    model(id,{front,dairy:style,ridge:front,shape:'gabled',sill:f.point(f.length*.5,0),
      color:wall,roof,floors:1,floorHeight:2.79,pitch,noChimney:true});
  }
  model(-224,{cottage:'gate',front:0,ridge:0,shape:'gabled',color:'#365848',roof:'#496958',
    floors:1,floorHeight:1.9,pitch:1.15,noChimney:true});
  model(-230,{cottage:'gate',front:1,ridge:1,shape:'hipped',color:'#53a38b',roof:'#854737',
    floors:1,floorHeight:2.13,pitch:.84,noChimney:true});
  const stop=streetFront(site,589793966,1);
  model(589793966,{front:1,dairy:'clock',ridge:1,shape:'gabled',sill:levelFront(stop,grades,14.61,-2.62,4.52,4.22),
    color:'#e4e6df',roof:'#486255',floors:1,floorHeight:2.96,pitch:1.28,noChimney:true});
  stop.rect('pavers',-1.42,-.33,30.21,6.52);
  stop.zone('Остановка «Маслозавод»',[-1.4,-.54],[28.42,-.54],[28.42,8.48],[-2,8.48]);
  for(const [x,w] of [[3.23,1.79],[18.79,1.63],[24.46,1.81]])raisedShop(stop,stairs,x,.346,2,w,.8,{rails:[]});
  stop.put('clockNotice',-2.03,4.46,-.32,{step:2.81,fenceWidth:.22});
  put('dairyStop',1220.91,3.55,-A+.53);
  put('dairyWarning',1188.27,3.39,-A+.047);
  put('priority',1240.61,-4.24,-A+.362);
  put('pole',1240.61,-4.24,-A+.36);
  // One silver saloon stayed alongside the stop across successive views.
  car(1225.14,-1.09,A+.282,'#c7c9c4');
  car(1126.12,30.86,A+.351,'#69383e','classic');
  car(1194.72,47.52,.41,'#282d38','classic');
  poly('parking',[1213.34,-5.43],[1228.03,-10.65],[1241.44,-15.86],[1245.73,-10.97],
    [1240.52,-6.27],[1221.65,2.77],[1214.18,3.94]);
  poly('pavers',[1172.37,5.25],[1184.77,4.08],[1204.61,.91],[1220.47,1.52],
    [1222.31,3.98],[1204.74,3.69],[1184.9,6.62],[1172.41,7.23]);
  poly('pavers',[1142.01,7.45],[1174.66,5.26],[1174.66,7.26],[1142.15,9.44]);
  // Rounded shoulders at the turn. Beyond the painted kerb on Lenina the
  // asphalt of Lesnaya meets the verges directly, without continuous kerbs.
  for(const d of [-1,1]){
    const radius=3.06,turn=[];
    for(let i=0;i<=6;i++){
      const a=i*Math.PI/12,u=1174.37+d*(2.325+radius*(1-Math.sin(a)));
      const v=.88-d*.136+radius*(1-Math.cos(a));
      turn.push([u,v]);
      if(i){
        const [l,b]=turn[i-1];
        put('cornerKerb',(l+u)*.5+d*.205,(b+v)*.5-.018,Math.atan2(b-v,u-l),
          {step:Math.hypot(u-l,v-b),light:(i+(d===-1?1:0))%3!==0});
      }
    }
    poly('parking',[1174.4,.35],[1174.37+d*5.42,.42],...turn,[1174.5,4.76]);
  }
  // The unsealed frontage lane is a separate connection to Lesnaya, with
  // a narrow footway along the grass. Gates are recessed clear of it.
  for(const [l,b,r,f,style] of [
    [1108.12,36.64,1113.2,35.51,'grey'],[1113.2,35.51,1123.75,33.31,'blue'],
    [1123.75,33.31,1129.65,31.12,'gateBlue'],[1129.65,31.12,1133.4,29.25,'green'],
    [1133.4,29.25,1143.78,24.07,'diamond'],[1143.78,24.07,1148.16,21.04,'gate'],
    [1148.16,21.04,1155.74,18.43,'sheet'],[1155.74,18.43,1172.79,15.11,'green'],
    [1172.79,15.11,1176.23,28.12,'green'],[1182.21,8.92,1188.64,28.33,'brick'],
    [1182.21,8.92,1184.32,9.27,'brick'],[1184.32,9.27,1190.77,8.1,'brick'],
    [1190.77,8.1,1193.72,6.54,'brick'],[1193.72,6.54,1204.11,4.63,'brick'],
    [1204.11,4.63,1207.18,4.68,'sheet'],[1207.18,4.68,1219.96,4.91,'concrete']
  ])fence('dairyFence',l,b,r,f,{style,fenceWidth:.085});
  put('tree',1118.24,21.43,0,{height:4.7});
  put('tree',1107.03,37.83,.24,{height:12.67,birch:true});
  put('tree',1146.43,30.07,.7,{height:5.33});
  put('tree',1157.11,18.64,.52,{height:6.16,width:.89});
  put('tree',1170.4,16.79,.73,{height:5.83,width:.81});
  put('tree',1174.01,22.39,.31,{height:6.05,width:.7});
  put('tree',1185.28,12.41,.4,{height:7.17,width:.91});
  put('tree',1197.02,6.48,.08,{height:5.41,width:.78});
  put('tree',1206.37,14.86,1.03,{height:6.89});
  row('bush',1166.83,17.92,1170.88,17.02,1.2,{height:1.41});
  row('bush',1188.27,17.92,1186.67,16.97,1.31);
  put('pipeMarker',1107,23.12,Math.PI-.271);
  const wire=[[1108.21,29.52],[1132.43,29.37],[1155.8,17.34],[1180.72,9.52],[1209.54,8.94],[1240.61,-4.24]];
  wire.slice(0,-1).forEach(([u,v],j)=>put('cottagePole',u,v,0,{next:street.point(...wire[j+1])}));

  // The tower, corrugated annexes and white-and-blue wall are separate
  // volumes. The plant's boundary never goes through the pavement.
  model(938767972,{dairy:'main',floors:2,floorHeight:4.58,color:'#bcb5a7',flatRoof:true,roof:'#969085'});
  model(938767974,{river:'works',frMill:'works',floors:2,floorHeight:4.06,color:'#c4c2b9',flatRoof:true,roof:'#8e9899'});
  model(-226,{dairy:'annex',floors:1,floorHeight:4.22,color:'#1e4c92',roof:'#2a5786',flatRoof:true});
  model(-228,{dairy:'sheet',floors:1,floorHeight:5.36,color:'#234d8b',roof:'#546676',flatRoof:true});
  model(-229,{dairy:'low',floors:1,floorHeight:4.54,color:'#5685a0',roof:'#5d808c',flatRoof:true});
  put('waterTower',1170.8,-19.94,.04,{step:1.64,fenceWidth:1.64});
  put('dairyBoiler',1114.12,-19.86,.003);
  put('tree',1173.85,-32.15,.84,{height:14.76});
  const path=[[1109.62,-13.1],[1134.32,-13.51],[1179.63,-13.85],[1193.68,-15.15],
    [1211.46,-21.24],[1220.55,-24.94],[1232.5,-30.37],[1241.22,-34.2]];
  for(let i=1;i<path.length;i++){
    const [l,b]=path[i-1],[r,f]=path[i],g=1.28;
    fence('dairyWall',l,b,r,f,{fenceWidth:.19,wire:true,sheet:i===6});
    poly('pavers',[l-.07,b-.04],[r+.04,f-.06],[r+.03,f+5.73],[l-.04,b+5.71]);
    if(i<5)row('bush',l,b-g,r,f-g,3.92,{height:1.06});
  }
  poles([[1137.47,-9.68,0],[1168.26,-9.89,0],[1199.961,-12.644,.19],[1226.46,-20.71,.391],[1241.848,-29.305,.4]]);
  put('dairy50',1168.52,-9.89,A);
  for(const [u,v] of [[1114.68,-9.07],[1125.17,-9.38],[1135.29,-9.44],[1145.77,-9.63],
    [1156.52,-9.79],[1166.43,-9.93],[1177.57,-10.41],[1187.42,-11.2],[1198.36,-12.84],
    [1207.01,-15.45],[1218.43,-18.31],[1228.82,-22.43]]){
    put('dairyPot',u,v,u<1180?.014:u<1200?.15:.326);
  }
}


function drawDairyFace(B,F,i,L,H,bottom,q,m){
  const {p,box,plane}=F,R=L*.5,at=u=>u-R;
  const role=m.dairy,white='#efeee6',green='#496257';
  if(role==='clock'){
    plane(0,bottom,.084,L,.422-bottom,'#73695e');
    plane(0,.41,.13,L,H-.46,white);
    if(q>1)for(let k=0;k<16;k++)plane(0,.47+.179*k,.142,L,.015,'#c7c9c0');
    if(i!==m.front){
      if(L>9)for(let j=2.2;j<L;j+=4.5)plane(at(j),1.186,.15,1.169,1.44,'white','window1');
      return true;
    }
    const blue='#284776';
    const door=(x,s,t)=>{
      box(x,.357,.14,1.37,2.427,.16,'#bfc0b6');
      plane(x,.401,.241,1.21,2.31,'white','door');
      if(t){
        box(x,2.579,.52,3.54,.48,1.062,s);
        plane(x,2.602,1.06,3.46,.431,'white',t);
      }
    };
    door(at(3.21),'#973547','');
    for(let d of [-1,1]){
      const x=at(3.21+d*1.35);
      plane(x,1.04,.183,.88,1.53,'white','window2');
      plane(x,1.29,.185,.63,.694,'white',d<0?'poster2':'poster');
      box(x,.965,.214,1,.087,.19,'#b4b1a6');
    }
    box(at(3.21),2.52,.62,3.21,.359,1.14,'#79284b');
    if(q)for(let j=0;j<13;j++){
      const n=(j*31)%7;
      box(at(1.86+.218*j),2.598,1.198,.135,.093+n*.017,.028,j%2?'#e8cddf':'#e5b4cb');
    }
    // A square clock lantern rises through the ridge over the left kiosk.
    const C=at(3.23);
    box(C,H+.21,-1.89,2.74,2.68,2.73,'#ebe9dc');
    box(C,H+2.85,-1.89,3.28,.113,3.22,'#345346');
    for(let j=0;j<4;j++){
      const corner=k=>p(C+Math.sign(Math.cos((k+.5)*Math.PI/2))*1.65,H+2.96,
        -1.89+Math.sign(Math.sin((k+.5)*Math.PI/2))*1.648);
      B.tri(corner(j),corner(j+1),p(C,H+3.62,-1.89),green,.69+j*.098);
    }
    const clock=(F,x,d)=>{
      F.disk(x,H+1.91,d,.462,'#4c544d',.87,18);
      F.disk(x,H+1.91,d+.01,.392,'#e1e3d4',.99,18);
      for(const [u,v] of [[-.19,.226],[.204,.07]])B.rod(F.p(x,H+1.91,d+.025),F.p(x+u,H+1.91+v,d+.025),.023,'#383c36',4);
      if(q>1)for(let j=0;j<12;j++){
        const a=j*Math.PI/6;
        F.disk(x+.347*Math.cos(a),H+1.91+.347*Math.sin(a),d+.023,.022,'#36433f',1,5);
      }
    };
    clock(F,C,-.509);
    for(const dir of [-1,1]){
      const [x,y,z]=p(C+dir*1.376,0,-1.89);
      clock(B.frame(x,y,z,F.a+dir*Math.PI/2),0,0);
    }
    // The three gables face the street. Each has its own post; the seating
    // recess ends at the rear wall, not at the forward edge of the canopy.
    const gable=(x,w,from,to,b,h,colour)=>{
      for(const d of [-1,1]){
        B.quad(p(x+w*.5*d,b,from),p(x+w*.5*d,b,to),p(x,b+h,to),p(x,b+h,from),green,'',d<0?.98:.77);
        B.rod(p(x+w*.5*d,b,to),p(x,b+h,to),.071,'#385141',4);
      }
      B.tri(p(x-w*.5,b,to-.061),p(x+w*.5,b,to-.061),p(x,b+h,to-.061),colour,.927);
    };
    const left=at(6.32),w=3.311;
    plane(left+w*1.5,.072,.191,w*3,3.14,'#555856');
    box(left+w*1.5,2.99,1.73,w*3+.24,.249,3.36,'#dcded5');
    for(let j=0;j<4;j++){
      const u=left+w*j;
      box(u,-.033,3.23,.118,3.372,.125,blue);
      if(j===3)continue;
      const x=u+w*.5;
      gable(x,w+.022,-1.99,3.37,3.203,1.34,white);
      box(x,.494,1.091,w-.16,.118,.582,'#58554a');
      box(x,.67,.842,w-.16,.324,.09,'#595954');
      for(const d of [-1,1])box(x+d*1.16,.037,1.074,.095,.47,.347,'#343c37');
      if(q){
        for(const y of [.57,1.33,2.09,2.85])plane(x,y,.213,w,.033,'#40433f');
        for(const d of [-1,0,1])plane(x+d*1.09,.24,.221,.044,2.56,'#424745');
        if(!j)for(const d of [-1,1])plane(x+d*.672,1.36,.231,.5,.75,'white',d===1?'poster':'poster2');
      }
    }
    for(const x of [left+.025,left+w*3-.025]){
      box(x,.14,2.74,.433,.685,.39,blue);
      box(x,.801,2.74,.448,.044,.407,'#232c3d');
    }
    door(at(18.79),'#e7d8a4','ХМЕЛЬ');
    const g=at(24.46);
    gable(g,3.44,-1.89,.59,3.103,1.34,white);
    box(g,.33,.287,2.14,2.91,.427,'#ebece6');
    F.disk(g,2.71,.528,.902,'#315680');
    plane(g,.374,.536,1.813,2.49,'#49616b');
    plane(g,2.88,.542,1.551,.443,'white','МАСЛОЗАВОД');
    for(const x of [g-.78,g+.78,g])box(x,.35,.564,.052,2.561,.065,'#d7e1df');
    for(const y of [.983,2.468])box(g,y,.56,1.91,.076,.059,'#d4d7cc');
    plane(at(22.12),1.003,.259,1.32,1.87,'white','window6');
    return true;
  }
  if(role==='main'||role==='low'||role==='sheet'||role==='annex'){
    const main=role==='main',low=role==='low',grey=role==='sheet'&&(i===0||i===1||i===9||i===8);
    const color=grey?'#828c8d':m.color;
    plane(0,bottom,.138,L,H-bottom,color);
    if(q&&!main)for(let j=.1;j<L;j+=q>1?.166:.298)plane(at(j),.07,.154,.027,H-.08,color,'',.69);
    box(0,H-.175,.166,L+.14,.175,.268,color);
    if(grey){
      box(0,.18,.181,L,.72,.106,'#59615d');
      if(i===9&&q){
        for(const d of [-1,1])box(R-6+d*.38,.526,.55,.041,5.25,.051,'#645043');
        for(let k=0;k<16;k++)box(R-6,.58+k*.326,.55,.777,.038,.057,'#695249');
      }
      return true;
    }
    const n=Math.max(1,Math.floor(L/(low?4.04:3.34)));
    for(let j=0;j<n;j++){
      const x=at((j+.5)*L/n);
      const h=low?3.04:main?H-2.147:2.536;
      const w=low?L/n-.25:1.168;
      if(L>3.1){
        box(x,h,.159,w+.18,1.535,.192,main?'#a29e8d':low?'#507382':'#ebe6d9');
        plane(x,h+.069,.26,w,1.391,'white',low?'window5':'window3',.712);
      }
    }
    if(!main&&!low&&L>4.1){
      box(0,H-.77,.433,L,.105,.097,'#e7bc6c');
      box(R-.593,.29,.432,.111,H-1.014,.104,'#e7bc6c');
      F.post(-R+1.367,H-1.52,.387,.157,2.281,'#a8b7b9',.163,9);
      F.post(-R+1.367,H+.75,.387,.236,.125,'#73797b',.177,9);
    }
    if(main&&i===4){
      box(-3.16,4.27,-4.5,11.19,7.47,11.672,'#d7d9d4');
      const x=-3.16;
      B.tri(p(x-5.62,11.72,1.29),p(x+5.62,11.72,1.29),p(x,13.29,1.29),'#d0d2cf',.89);
      for(const d of [-1,1])
        B.quad(p(x,13.29,1.32),p(x,13.29,-10.51),p(x+d*5.81,11.72,-10.51),p(x+d*5.81,11.72,1.32),'#7a827f');
    }
    if(low&&i===0)for(let j=0;j<6;j++){
      const x=at(1.26+1.62*j);
      F.post(x,H-.1,-1.03,.056,1.342,'#885744');
      F.post(x,H+1.18,-1.03,.14,.21,'#ba9353');
      if(j<5)box(x+.8,H+.646,-1.03,1.65,.066,.081,'#657472');
    }
    return true;
  }

  const grey=role==='grey',lime=role==='lime',repair=role==='repair',main=i===m.front;
  plane(0,bottom,.112,L,.527-bottom,lime?'#788773':'#614837');
  plane(0,.526,.14,L,H-.59,m.color,q>1?'brick':'');
  if(!main){
    if((grey||lime)&&L<12&&L>5.5){
      B.tri(p(-R,H,.06),p(R,H,.06),p(0,H+1.92,.06),grey?'#eceee4':'#477463',.98);
    }
    if(L>6.04){
      const n=L>10?3:2;
      for(let j=0;j<n;j++)plane(at((j+.5)*L/n),.883,.175,1.09,1.542,'white','window3');
    }
    return true;
  }
  const pos=grey?[.218,.714]:lime?[.149,.49,.79]:[.185,.385,.658,.862];
  for(let j=0;j<pos.length;j++){
    const x=at(pos[j]*L),w=grey&&j===1?2.45:1.055;
    box(x,.861,.154,w+.166,1.75,.121,'#e5e3d9');
    plane(x,.938,.222,w,1.622,'white','window'+((j+2)%5));
    box(x,.822,.222,w+.213,.099,.272,white);
    if(q&&grey&&j===1)for(const a of [-.42,.42])box(x+a,.846,.239,.073,1.712,.081,white);
  }
  if(role==='corner')plane(-R+.858,1.859,.231,1.46,.523,'white','ЛЕНИНА  81');
  const rafter=repair?'#a88765':m.roof;
  const rise=m.pitch,run=grey?5.42:repair?6.98:lime?5.47:6.48;
  for(let j=0;j<L;j+=repair?.53:.23){
    if(!q||!repair&&q<2)break;
    const c=j-L*.5;
    B.rod(p(c,H+.14,.26),p(c,H+rise+.12,-run),repair?.057:.018,repair&&j>L*.53?rafter:m.roof,4);
  }
  if(repair&&q){
    for(let j=0;j<8;j++){
      const t=j/8;
      box(L*.247,H+.16+t*rise,.27-t*run,L*.47,.071,.172,'#b28b62');
    }
  }
  return true;
}


function drawDairyProp(B,F,o,q,world){
  const {p,box,post,plane}=F,w=o.step,kind=o.kind;
  const white='#e5e6db',iron='#57544f',blue='#35649b';
  if(kind==='cornerKerb'){
    box(0,-.076,0,o.step+.023,.196,.227,o.light?'#e1dfd5':'#47484a');
    return true;
  }
  if(kind==='dairyWarning'){
    for(const d of [-1,1])post(.489*d,-.08,0,.037,3.221,'#868781');
    box(0,1.96,0,1.61,1.316,.088,'#725845');
    plane(0,2.01,.058,1.52,1.21,'#efd338');
    ['ПЕШЕХОДА','ПРОПУСТИ','ВОДИТЕЛЬ'].forEach((text,j)=>plane(0,2.034+j*.39,.065,1.48,.388,white,text,1.13));
    return true;
  }
  if(kind==='dairy50'){
    box(0,2.761,0,.637,.646,.054,white);
    plane(0,2.779,.046,.591,.602,'#315998');
    plane(0,2.868,.051,.576,.397,'white','50',1.23);
    return true;
  }
  if(kind==='dairyStop'){
    post(0,-.077,0,.034,3.47,'#777b7a');
    box(0,2.399,0,.747,1.07,.062,white);
    plane(0,2.432,.036,.702,1.017,blue);
    plane(0,2.749,.047,.608,.612,white);
    plane(0,2.932,.067,.482,.207,'#282d30');
    for(let i=0;i<4;i++)plane(-.177+i*.12,3.019,.089,.092,.085,white);
    for(const d of [-1,1])F.disk(d*.154,2.925,.083,.045,'#272c33');
    return true;
  }
  if(kind==='clockNotice'){
    for(const d of [-1,1])post(d*1.17,-.14,0,.051,2.413,'#868782');
    box(0,.81,0,2.64,1.43,.101,'#8e928c');
    box(0,2.19,0,2.87,.09,.63,'#adb5b4');
    if(q)for(let k=0;k<46;k++){
      const n=(k*43)%19;
      plane(1.088*Math.sin(k*17),.872+1.037*(n/19),.064+k*.0005,.157+n*.009,.161+k%4*.055,
        [white,'#c7c28c','#b6c1cc','#cfd0c8','#eedfd4'][k%5]);
    }
    return true;
  }
  if(kind==='pipeMarker'){
    for(const d of [-1,1])box(d*1.634,-.19,0,.076,1.85,.074,blue);
    box(0,1.58,0,3.36,.097,.083,blue);
    box(0,.83,0,1.42,.192,.163,'#e1bd49');
    for(let j=0;j<4;j++)post((j-1.5)*.212,.26,0,.037,.719,'#d7b447');
    return true;
  }
  if(kind==='cottagePole'){
    post(0,-.29,0,.128,6.56,'#9b9686',.091,6);
    post(0,-.112,0,.139,1.076,'#e3e3da',.125,7);
    box(0,5.921,0,.072,.062,1.18,iron);
    const next=o.next&&B.frame(o.next[0],world.ground(...o.next),o.next[1],o.a);
    if(q)for(const d of [-1,0,1]){
      const P=p(0,6.13,d*.394);
      B.rod(p(0,5.96,d*.394),P,.04,iron,4);
      if(next)B.wire(P,next.p(0,6.13,d*.394),.46,.012);
    }
    return true;
  }
  if(kind==='dairyPot'){
    box(0,-.166,0,1.259,.414,.869,'#bbbcb0');
    box(0,.222,0,1.295,.13,.903,white);
    box(0,.354,0,1.147,.041,.752,'#66513b');
    if(q)for(let j=0;j<8;j++){
      const x=Math.cos(j*11)*.447,z=Math.sin(j*13)*.263;
      post(x,.383,z,.163,.099,'#526232',.11,5);
      post(x,.465,z,.085,.097,j%3?'#a56539':'#e6b278',.015,5);
    }
    return true;
  }
  if(kind==='dairyFence'){
    const s=o.style;
    if(s==='brick'){
      box(-w*.5,-.136,0,.32,1.484,.319,'#a9593e',q>1?'brick':'');
      box(-w*.5,1.326,0,.401,.063,.409,white);
      const top=p(-w*.5,1.586);
      for(let j=0;j<4;j++){
        const c=k=>p(-w*.5+(k%4<2?.205:-.205),1.389,k%4===0||k%4===3?.205:-.205);
        B.tri(c(j),c(j+1),top,white,.82+j*.072);
      }
    }
    if(s==='diamond'){
      box(0,.041,0,w,.079,.062,white);
      box(0,.89,0,w,.082,.062,white);
      if(q)for(let k=0;k<5;k++){
        const x=(k/5-.5)*w;
        for(const d of [-1,1]){
          const a=x+(d>0?0:w*.2);
          B.rod(p(a,.083),p(a+d*w*.2,.913),.035,white,4);
        }
      }
      return true;
    }
    if(s==='concrete'){
      box(-w/2,-.223,0,.112,2.211,.154,'#827d6e');
      box(0,-.208,0,w,1.963,.094,'#9a9486');
      for(const y of [.35,.811,1.256,1.73,2.05])box(0,y,0,w,.075,.119,'#aca896');
      if(q)for(let j=0;j<14;j++)box((j/14-.5)*w,1.751,0,.074,.323,.078,'#ada793');
      return true;
    }
    const solid=s==='sheet'||s==='gate'||s==='gateBlue';
    const color=s==='gate'?'#34524f':s==='gateBlue'||s==='blue'?'#2a5079':s==='grey'?'#949789':'#356048';
    const h=solid?1.87:s==='grey'?.9:1.16;
    if(s!=='brick')box(-w/2,-.226,0,.091,h+.32,.1,color);
    if(solid||!q)box(0,-.135,0,w,h+.158,.077,color);
    if(s==='gate'||s==='gateBlue'){
      const trim=s==='gate'?white:'#557191';
      box(0,.911,0,w,.069,.112,trim);
      for(const d of [-1,1])box(d*(w/2-.044),.037,0,.073,h-.064,.117,trim);
      for(const y of [.042,h-.083])box(0,y,0,w,.064,.109,trim);
    }else if(q&&!solid){
      for(const y of [.32,h-.156])box(0,y,0,w,.057,.063,color);
      const n=Math.ceil(w/(q>1?.141:.21));
      for(let j=0;j<n;j++)box(((j+.5)/n-.5)*w,-.113,.047,w*.69/n,h+.129,.04,color);
    }
    return true;
  }
  if(kind==='waterTower'){
    const turquoise='#769da8',light='#b1c7c9',rust='#846d5c',n=q?24:12;
    post(0,-.46,0,.867,16.94,turquoise,.823,n);
    post(0,16.48,0,.823,1.56,'#658693',2.027,n);
    post(0,18.028,0,2.026,4.633,turquoise,2.02,n);
    post(0,19.065,0,2.034,2.611,light,2.034,n);
    post(0,22.64,0,2.035,.051,'#78929b',.06,n);
    const hoop=(r,y,h,c)=>{
      for(let j=0;j<n;j++){
        const v=2*Math.PI*j/n,U=2*Math.PI*(j+1)/n;
        B.rod(p(Math.sin(v)*r,y,Math.cos(v)*r),p(Math.sin(U)*r,y,Math.cos(U)*r),h,c,4);
      }
    };
    for(let j=1;j<=6;j++)post(0,2.483*j,0,.869,.06,'#718c8e',.865,n);
    if(q){
      for(let j=0;j<n;j++){
        const v=2*Math.PI*j/n;
        post(Math.sin(v)*1.969,22.63,Math.cos(v)*1.969,.032,.842,iron);
      }
      hoop(1.969,23.47,.038,iron);hoop(1.969,23.03,.024,iron);
      for(const d of [-1,1])post(2.346,0,d*.296,.033,23.57,rust);
      for(let j=1;j<66;j++)box(2.346,j*.354,0,.052,.045,.66,rust);
      for(let j=1;j<19;j++){
        for(let k=0;k<5;k++){
          const v=l=>p(2.346+Math.sin(l*Math.PI/5)*.576,2.73+j*1.051,Math.cos(l*Math.PI/5)*.413);
          B.rod(v(k),v(k+1),.027,iron,4);
        }
      }
      box(1.649,13.43,0,1.843,.086,1.11,iron);
      for(const d of [-1,1]){
        box(1.649,14.31,d*.532,1.843,.05,.058,iron);
        post(2.512,13.46,d*.532,.037,.9,iron);
        B.rod(p(0,13.42,d*.777),p(d*9.1,0,d*2.7),.027,iron,4);
      }
    }
    return true;
  }
  if(kind==='towerPipe'){
    for(let j=0;j<8;j++)post(0,j*3.86,0,1.16-j*.056,3.87,j%2?'#a44f3e':'#d7cdc1',1.104-j*.056,10);
    post(0,30.89,0,.804,.17,'#5f554c');
    if(q){
      // Alternating bands continue behind the two small inspection walks.
      const oxide='#645a52';
      for(const y of [20.68,27.239]){
        post(0,y,0,1.428,.128,oxide,1.421,16);
        post(0,y+.116,0,1.427,.054,'#716358',.808,16);
        for(let i=0;i<16;i++){
          const a=i*Math.PI/8,b=a+Math.PI/8,ring=(t,z)=>p(1.362*Math.cos(t),y+z,1.362*Math.sin(t));
          B.rod(ring(a,.086),ring(a,1.01),.026,oxide,4);
          B.rod(ring(a,.987),ring(b,.987),.032,oxide,4);
        }
      }
      post(.71,29.194,0,.028,3.669,oxide);
      if(q>1){
        // Taper the ladder to follow the masonry.
        const rung=(d,y)=>p(-1.296+y*.0146,y,d*.246);
        for(const d of [-1,1])B.rod(rung(d,.25),rung(d,31.28),.026,oxide,4);
        for(let j=1;j<=75;j++)B.rod(rung(-1,j*.415),rung(1,j*.415),.018,oxide,4);
      }
    }
    return true;
  }
  if(kind==='dairyBoiler'){
    box(0,0,0,5.36,5.64,5.88,'#789cac');
    for(let j=0;j<4;j++)box(0,1.36*j+.12,0,5.46,.085,5.987,'#517180');
    for(const side of [-1,1])post(side*2.58,0,2.889,.077,6.788,'#755f47');
    box(0,6.733,2.89,5.21,.102,.136,'#755f47');
    return true;
  }
  if(kind==='dairyWall'&&o.wire){
    if(o.sheet){
      box(0,-.199,0,w,2.474,.084,'#d5d9d3');
      if(q)for(let i=0;i<10;i++)box(w*((i+.5)/10-.5),-.11,0,.045,2.368,.131,'#b3b6b3');
    }
    if(q){
      post(-w/2,2.25,0,.027,.716,iron);
      for(const h of [2.523,2.851])box(0,h,0,w,.026,.023,iron);
      if(q>1)for(let i=0;i<18;i++){
        const t=k=>p(w*(k/18-.5),2.685+.272*Math.sin(k*Math.PI/3),.181*Math.cos(k*Math.PI/3));
        B.rod(t(i),t(i+1),.012,iron,3);
      }
      box(0,3.021,-.691,w+.031,.118,.123,'#d6af57');
      post(-w*.494,2.01,-.691,.043,1.17,'#7f7851');
    }
    return !!o.sheet;
  }
  return false;
}
