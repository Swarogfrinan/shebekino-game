'use strict';

// The loading canopy of #4, the small sunken court and the cakes sign
// of #2 form one frontage. Use one frame and one sill height for the
// three wings. The street climbs almost a metre along this wall.
const dokBake=(x,z)=>[-44.37-x*.06695+z*.997756,478.71-x*.997756-z*.06695];
const dokBakeAngle=Math.PI/2+.067;

function detailDokBakery({put},{item,panel}){
  const half=Math.PI*.5;
  const block=(k,x,z,w,d,a=0)=>item('Edge'+k,...dokBake(x,z),dokBakeAngle+a,
    {step:w,fenceWidth:d});
  block('Porch',-14.972,.926,3.126,1.837);
  block('Stairs',-17.243,.92,1.414,1.793);
  block('Cellar',-12.64,.527,1.283,1.004);
  block('Cellar',-8.288,.923,1.958,1.806);
  block('Cellar',1.208,1.067,2.367,1.907);
  block('LeanTo',3.938,2.776,4.538,3.114);
  block('Box',6.984,4.752,1.279,1.288,.154);
  block('Bins',18.97,-1.712,2.656,2.178);
  block('Porch',18.264,1.473,4.125,3.519);
  block('Box',27.84,-9.327,2.016,1.491,half+.093);
  for(const [x,z]of [[4.254,4.539],[6.727,3.837],[7.956,4.216],[7.701,5.63],[8.156,4.766]]){
    put('bush',...dokBake(x,z),x,{height:x<6?.681:1.817,wild:true,bor:true,pineLane:true,meshSeat:true});
  }
  for(const [i,t] of [499.648,502.637,505.626,508.615,511.604,514.593,517.582].entries()){
    item('EdgeFence',-43.051+.048*(t-498.154),t,Math.PI*.5-.048,
      {type:i===1?'rearGate':'ochre',height:1.931,step:2.994,fenceWidth:.107,slot:i,limit:7});
  }
  for(let i=0;i<7;i++){
    item('Spray',-42.391+.013*i,498.133+i*.641,i*.81,
      {height:.231+.145*(i%3),skipBlock:true});
  }
  // Patch of slender pines before the side track on the opposite side.
  for(let i=0;i<15;i++){
    const t=452.093+i*3.86;
    for(let n=0;n<3;n++){
      const side=9.322+n*4.697+1.236*Math.sin(i+n*4.163);
      put('tree',...dokAxis(t+Math.sin(i+n*2.7)*1.824,side),n+i*2.39,
        {height:13.518+3.46*Math.cos(i*2.84+n*1.142),wild:true,bor:true,pine:true,meshSeat:true});
    }
  }
  // A low wall and the mature poplars separate the small hut from the
  // long, red brick building visible behind the approach.
  panel('silver',-78.111,414.573,-77.848,426.097,5,1.861);
  panel('chestnut',-77.848,426.097,-77.263,429.281,1,1.887);
  panel('plain',-88.426,417.442,-91.667,437.514,9,1.624);
  panel('mesh',-90.275,437.797,-83.825,455.173,7,1.929);
  panel('plain',-84.719,482.193,-67.056,494.213,8,1.769);
  panel('chestnut',-65.863,494.853,-68.436,460.161,14,1.72);
}

function paintDokSigns({g,rect,circle,text,paint,reserve}){
  // The round yellow plate and small blue shield are separate signs.
  paint('dokCakes',64,64,()=>{
    g.clearRect(0,0,64,64);circle(32,32,29.578,'#3b3219');circle(32,32,28.817,'#e1c455');
    circle(32,32,27.239,'#665126');circle(32,32,26.741,'#e5c95d');
    text('ТОРТЫ',32,17,8.35,'#28200e',35);
    g.save();g.translate(8,7.683);g.scale(.739,.744);
    g.strokeStyle='#514536';g.lineWidth=2;
    g.beginPath();g.ellipse(43,29,5,5,.3,0,Math.PI*2);g.stroke();
    g.beginPath();g.ellipse(31,43,18,3.6,.03,0,Math.PI*2);
    g.fillStyle='#efe3c9';g.fill();g.stroke();
    rect(19,22,23,9,'#dbd9c1');circle(30.53,31,11.44,'#dedec7');
    rect(18,21,24,2.24,'#514436');
    g.beginPath();g.ellipse(30,33,4.97,7.63,-.43,0,Math.PI*2);
    g.fillStyle='#564733';g.fill();
    g.strokeStyle='#b8aa7b';g.lineWidth=1.6;
    g.beginPath();g.moveTo(26,27);g.bezierCurveTo(32,29,26,34,35,38);g.stroke();
    g.restore();
    for(const [i,l]of [...'ОТ КАПИТАНА'].entries()){
      const a=(i-5)*.291;
      g.save();g.translate(32+21.562*Math.sin(a),32+21.562*Math.cos(a));g.rotate(-a);
      text(l,0,0,7.71,'#32220f',5.549);g.restore();
    }
  },...reserve(64,64));
  paint('dokAddress',104,40,()=>{
    rect(0,0,104,40,'#233c78');rect(3,3,98,34,'#c7caba');rect(4,4,96,32,'#223b72');
    text('Д О К У Ч А Е В А',52,20,16,'#f5f2e4',93);
  },...reserve(104,40));
  paint('dokNumber',40,40,()=>{
    rect(0,0,40,40,'#233c78');text('2',20,21,31,'#ebeade',31);
  },...reserve(40,40));
  paint('dokRamp',120,40,()=>{
    rect(0,0,120,40,'#e1ddc2');rect(4,4,112,32,'#146e56');
    text('Докучаева  4',60,21,14,'#ebe8d3',102);
  },...reserve(120,40));
  paint('dokSeven',32,40,()=>{
    rect(0,0,32,40,'#26334f');rect(3,3,26,34,'#e9ebd8');
    text('7',16,21,29,'#253153',23);
  },...reserve(32,40));
  paint('dokSevenSide',124,40,()=>{
    rect(0,0,124,40,'#eee8d7');
    text('7',15,21,32,'#2f4273',22);
    rect(28,3,93,33,'#2c3960');
    text('АВТОВОКЗАЛ',75,12,11,'#e8ebdb',86);
    rect(38,20,71,2,'#b3b0a7');rect(45,28,58,2,'#bbb9ad');
  },...reserve(124,40));
  for(const [key,line]of [['dokAd','ПРОДАЁТСЯ'],['dokWallAd','ПРОДАМ']])paint(key,120,40,()=>{
    const wall=key==='dokWallAd';
    const ink=wall?'#efe3c9':'#982d26';
    rect(0,0,120,40,wall?'#a23b2e':'#eee6cc');
    text(line,60,15,19,ink,108);
    for(let i=0;i<12;i++)rect(16+i*7.5,28,5.4,3.8,ink);
  },...reserve(120,40));
  // A tiling swatch carries the mortar lines even at oblique angles.
  paint('dokIvory',160,64,()=>{
    rect(0,0,160,64,'#786e60');
    for(let i=-1;i<10;i++)for(let j=-1;j<9;j++){
      const x=2+j*19.5+i%2*9.75,y=2+i*6.667;
      rect(x+.431,y+.321,18.733,6.072,['#c3bfae','#c6c1b2','#c0bcab','#bcb7a8'][(i*9+j*3+12)%4]);
      rect(x+.361,y+.332,18.611,.629,'#ddd4bb');
    }
  },...reserve(160,64));
}

function dokBakeWall(f,w,top,q,trim=true){
  const {box,plane}=f;
  box(0,-2.974,-.087,w+.036,3.456,.202,'#726d61');
  const h=top-.479;
  if(!q)plane(0,.477,0,w,h,'#c7c2ae');
  else{
    const n=Math.ceil(w/2.084),m=Math.ceil(h/.868);
    for(let i=0;i<n;i++)for(let j=0;j<m;j++)
      plane(w*((i+.5)/n-.5),.478+h*j/m,.002,w/n+.002,h/m+.002,'white','dokIvory');
    for(let i=0;i<n;i++){
      const left=w*(i/n-.5);
      if(Math.cos(i*36.261)>.527)
        plane(left+.386,top-.084,.019,.106,.088,'#726858');
      if(q>1)for(let k=0;k<8;k++){
        const s=Math.sin((i+9)*2.344+k*3.47);
        plane(left+w/n*(k+.5)/8,.18,.018,.033,.179+.103*s,'#7c766b');
      }
    }
  }
  if(trim){
    const y=top-.641;
    plane(0,y,.009,w-.225,.271,'#bfa58e');
    if(q){
      const count=Math.floor((w-.374)/.273);
      for(let j=0;j<count;j++){
        const x=(j-(count-1)*.5)*.273;
        for(let l=0;l<3;l++)plane(x,y+l*.09+.002,.011,.258,.081,
          (j+l)%2?'#a56b47':'#d2c6af');
      }
    }
  }
  box(0,top-.058,.007,w+.075,.065,.114,'#676259');
}

function dokBakeGlass(f,x,q,w,base=1.293,h=1.574){
  const {box,plane}=f;
  box(x,base-.077,.035,w+.138,h+.114,.084,'#463d34');
  box(x,base-.033,.076,w+.073,h+.031,.069,'#e0e0d2');
  plane(x,base+.029,.113,w-.052,h-.098,'#354547');
  if(q){
    const L=x-w/2;
    for(let i=0;i<5;i++){
      const low=.281+.093*Math.cos(x*7+i);
      plane(L+w*(i+.54)/5,base+low,.119,w*.193,h-low-.108,i%2?'#455754':'#405458');
    }
    for(let j=0;j<7;j++){
      const u=(j+.5)/7,y=base+.078+.29*Math.sin(j*2.39+x);
      plane(L+w*u,Math.max(base+.073,y),.121,w*.119,.194+.142*(j%3),
        j%3?'#3e4532':'#4c5136');
    }
    if(w>1.3)plane(x-w*.304,base+h*.515,.122,.365*w,.054,'#cacfc3');
  }
  box(x-w*(w>1.3?.135:.013),base+.029,.127,.068,h-.089,.025,'#ebeadf');
  box(x,base-.088,.082,w+.191,.064,.186,'#bab9af');
  box(x,base+h-.052,.061,w+.368,.105,.134,'#e4e0cf');
  for(const s of [-1,1])for(const y of [.659,1.272]){
    const a=x+s*(w/2+.189);
    plane(a,base+y,.016,.276,.277,'#ac7758');
    if(q)for(let i=0;i<3;i++)plane(a,base+y+.092*i,.019,.281,.011,'#826444');
  }
}

function dokBakeEntrance(B,F,q){
  const {p,box,plane}=F,brown='#775348',plaster='#cfbfac';
  const w=3.132,z=1.834;
  box(0,-.661,z*.5,w,1.371,z,brown);
  box(0,.714,z*.5,w-.047,.07,z-.077,'#ae805e');
  box(.209,.742,.025,1.132,2.273,.146,'#352f2c');
  box(.203,.739,.1,.999,2.174,.119,'#473930');
  box(-.171,1.517,.188,.064,.312,.062,'#9b9079');
  plane(.181,1.791,.168,.364,.497,'#dcd5bd');plane(.181,2.134,.171,.35,.148,'#cf9533');
  for(let i=0;i<4;i++)plane(.181,1.839+i*.062,.172,.266,.028,'#63533f');
  for(let i=0;i<2;i++)for(const a of [-1,1]){
    const x=a*(w*.5-.171);
    box(x,.671,i===0?.285:z-.151,.346,2.737,.342,brown);
  }
  box(0,.698,z-.139,w-.524,.961,.241,plaster);
  box(w*.5-.136,.704,z*.5,.221,.912,z-.547,plaster);
  for(const s of [-1,1]){
    const x=s*(w/2-.307),a=s*.423;
    for(const d of [z-.269,z-.015])
      B.tri(p(x,1.629,d),p(a,1.629,d),p(x,2.237,d),plaster,.894);
    B.quad(p(x,2.237,z-.269),p(a,1.639,z-.269),p(a,1.639,z-.015),p(x,2.237,z-.015),plaster);
  }
  box(0,3.324,1.016,w+.346,.176,z+.226,'#645a4f');
  box(0,3.287,1.96,w+.446,.367,.129,'#b6b4a1','fluted');
  for(const s of [-1,1])box(s*(w+.348)*.5,3.287,.968,.088,.367,2.047,'#b6b4a1');
  box(0,3.634,.979,w+.541,.082,2.158,'#a5a394');
  for(let i=0;i<5;i++){
    const x=-w/2-(i+.5)*.28;
    box(x,-.462,.918,.283,1.20-.134*i,1.695,brown);
    box(x,.708-.134*i,.918,.294,.055,1.723,'#ad8665');
  }
  for(const v of [.084,1.774]){
    B.rod(p(-w/2,.738,v),p(-w/2-1.42,.155,v),.083,'#a2907e',4);
    B.tri(p(-w/2,.738,v),p(-w/2-1.42,.156,v),p(-w/2,.133,v),brown,.815);
  }
  if(q){
    box(.473,3.147,.169,.173,.155,.191,'#2d2927');
    plane(.473,3.208,.274,.087,.051,'#fa4a31','',1.375);
    B.rod(p(.329,3.219,.138),p(.36,3.047,.091),.017,'#665f53',4);
  }
}

function dokCellar(B,F,x,z,w,d,top,color,q){
  const f=dokFace(B,F,x,z),{p,box}=f;
  box(0,-.401,d*.5,w,.474,d,'#706e63');
  for(const s of [-1,1]){
    const a=s*w*.5;
    B.tri(p(a,.064,0),p(a,top,0),p(a,.064,d),'#716a5d',.94);
  }
  B.quad(p(-w/2,top,0),p(w/2,top,0),p(w/2,.081,d),p(-w/2,.081,d),color);
  if(q)for(let i=0;i<Math.ceil(w/.099);i++){
    const a=i*.098-w/2+.031;
    B.rod(p(a,top+.011),p(a,.082,d),.012,'#726559',4);
  }
}

function drawDokBakery(B,world,h,q){
  const k=-h.id;
  const [x,z]=dokPoint(...dokBake(0,0));
  const level=world.surface(x,z)+.319;
  const F=B.frame(x,level-(k===977||k===976?.483:0),z,dokOrigin[2]+dokBakeAngle);
  const {p,box,plane}=F;
  const face=(x,z,a=0)=>dokFace(B,F,x,z,a);
  // One coping on both sides of the well of the building. Only the end
  // walls run all the way back. The open part remains walking space.
  const wall=(x,z,a,w,H=4.37,trim=true)=>dokBakeWall(face(x,z,a),w,H,q,trim);
  const roof=(left,right,front,back,H)=>{
    box((left+right)*.5,H-.193,(front+back)*.5,right-left,.102,front-back,'#746e61');
    const strips=Math.ceil((front-back)/1.392);
    if(q)for(let i=0;i<strips;i++)box((left+right)*.5,H-.092,back+i*(front-back)/strips,
      right-left-.056,.016,.047,'#575451');
  };
  const half=Math.PI*.5,tau=Math.PI;
  if(k===974){
    wall(-9.725,0,0,19.45);
    wall(-19.453,-3.452,-half,6.917,4.37,false);
    dokBakeryEnd(B,F,q,world);
    wall(0,-1.578,half,3.167);
    wall(-9.725,-17.554,tau,19.45,4.37,false);
    roof(-19.453,0,0,-17.554,4.37);
    for(const [x,w]of [[-12.431,1.363],[-10.298,.981],[-8.052,1.629]])dokBakeGlass(F,x,q,w);
    for(let i=0;i<3;i++){
      const u=-4.938+i*1.413;
      box(u,2.447,.014,1.034,.718,.044,'#786553');
      plane(u,2.476,.043,.946,.674,'#302f2c');
      if(q)for(let j=0;j<11;j++)box(u,2.496+j*.058,.061,.936,.017,.024,'#48433c');
    }
    dokBakeEntrance(B,face(-14.972,.028),q);
    dokCellar(B,F,-12.64,0,1.294,1.031,.446,'#93938e',q);
    dokCellar(B,F,-8.288,0,1.952,1.809,.469,'#704f42',q);
    const sx=-18.721;
    box(-18.32,-.573,.04,2.191,1.198,.161,'#7c584b');
    F.disk(sx,2.875,.038,.538,'#674c24',.844,32);
    plane(sx,2.348,.056,1.054,1.054,'white','dokCakes',1.273);
    F.disk(sx,2.171,.051,.302,'#263975',.987,24);
    plane(sx,2.135,.069,1.033,.336,'white','dokAddress',1.181);
    plane(sx,1.945,.08,.239,.23,'white','dokNumber',1.211);
    if(q){
      plane(sx,.974,.042,.154,.181,'#b8b9b2');
      plane(sx,1.028,.051,.127,.041,'#733930');
      B.rod(p(-19.428,-.403,.057),p(-19.428,4.236,.047),.041,'#706c5b');
      for(const x of [-18.952,-18.136])plane(x,1.384,.039,.037,.917,'#b6ad98');
    }
    return;
  }
  if(k===978){
    wall(-20.632,-6.917,0,2.372,4.37,false);
    wall(-21.819,-12.244,-half,10.697,4.37,false);
    wall(-20.632,-17.554,tau,2.372,4.37,false);
    roof(-21.818,-19.448,-6.916,-17.554,4.37);
    return;
  }
  if(k===975){
    wall(10.207,-3.164,0,20.411,4.218);
    wall(10.207,-17.554,tau,20.412,4.218,false);
    roof(0,20.411,-3.164,-17.554,4.218);
    const f=face(0,-3.164);
    for(const [u,w]of [[1.942,1.699],[4.362,1.443],[7.989,1.994],
      [10.513,1.391],[12.752,1.566],[15.049,1.481]])dokBakeGlass(f,u,q,w,1.402,1.494);
    f.box(6.332,2.11,.214,.779,.605,.431,'#b9bcb7');
    f.disk(6.229,2.419,.438,.23,'#434641',.941,16);
    if(q)for(let i=-3;i<=3;i++)f.plane(6.239,2.403+i*.054,.448,.431,.017,'#9b9c9b');
    f.box(6.672,2.453,.439,.132,.048,.021,'#276a9e');
    f.box(.431,2.588,.039,.093,.379,.114,'#504637');
    f.disk(.431,2.925,.129,.125,'#e1decb',1.341);
    box(.803,-.419,1.973,1.742,.739,.272,'#826f61');
    dokCellar(B,F,1.208,.013,2.384,1.907,.362,'#878481',q);
    return;
  }
  if(k===976){
    wall(23.689,3.258,0,6.629,4.657);
    wall(20.381,.045,-half,6.438,4.657,false);
    wall(27.001,-7.151,half,20.825,4.657,false);
    wall(23.689,-17.554,tau,6.63,4.657,false);
    roof(20.376,27.002,3.26,-17.554,4.657);
    box(22.945,.882,3.279,3.037,2.566,.093,'#39332e');
    box(22.945,.9,3.321,2.832,2.396,.101,'#262321');
    for(let j=0;j<6;j++)plane(22.943,.967+j*.379,3.381,2.824,.022,'#3b362e');
    box(22.943,3.389,3.332,3.253,.183,.309,'#746b5c');
    const side=face(27.001,3.258,half);
    side.plane(.765,2.055,.047,1.299,.371,'white','dokRamp',1.159);
    side.box(8.739,2.046,.044,.453,.388,.118,'#847861');
    if(q){
      for(const i of [1.667,6.124,15.683]){
        side.box(i,.472,.033,.059,3.991,.069,'#9b907e');
        side.box(i,4.386,.079,.166,.188,.143,'#6d685a');
      }
    }
    return;
  }
  if(k===977){
    const L=16.171,R=26.921;
    // Loading platform with a recess for old wooden pallets. Corrugated
    // sheets close the front and return up to waist height only.
    box((L+R)/2,-1.251,6.889,R-L,2.219,.231,'#8e897b');
    box((L+R)/2,.747,5.133,R-L,.23,3.742,'#938c7d');
    box((L+R)/2,.956,5.133,R-L,.054,3.744,'#8c715c');
    box(26.77,-1.221,5.173,.261,2.217,3.653,'#868474');
    box(18.214,.762,.093,4.142,.232,6.313,'#92836f');
    box(18.214,.961,.093,4.142,.045,6.313,'#6b5549');
    for(const x of [16.296,18.653,20.237])
      box(x,-.961,-2.729,.227,1.724,.412,'#63594f');
    box(20.274,-1.116,1.844,.231,1.884,10.207,'#564e44');
    box(18.314,-1.214,6.373,4.239,1.978,.198,'#342c25');
    const front=face(21.54,6.969),side=face(26.897,5.123,half);
    for(const [f,w,n]of [[front,10.77,4],[side,3.757,2]]){
      f.box(0,1,.005,w,.903,.048,'#828783');
      if(q)for(let j=0;j<6;j++){
        f.box(0,1.016+j*.148,.027,w,.119,.034,'#a2a5a1');
        f.box(0,1.111+j*.148,.048,w,.026,.023,'#bdc1bb');
      }
      for(let j=0;j<=n;j++)
        f.box((j/n-.5)*w,.998,.066,.059,2.271,.071,'#55483b');
    }
    const roofTop=(x,t)=>p(x,3.344-.039*(t-3.284),t);
    for(const [l,r,front,back]of [[15.748,27.262,7.362,3.319],[15.747,20.465,3.317,-3.103]]){
      B.quad(roofTop(l,front),roofTop(r,front),roofTop(r,back),roofTop(l,back),'#aaa9a1');
      B.rod(roofTop(l,front),roofTop(r,front),.058,'#545048',4);
      B.rod(roofTop(l,front),roofTop(l,back),.048,'#6c685b',4);
      for(let i=0;i<=4;i++){
        const s=(front-back)*i/4+back;
        box((l+r)/2,3.197-.039*(s-3.284),s,r-l,.111,.087,'#504136');
      }
      if(q)for(let i=0;i<(r-l)/.164;i++){
        const x=l+i*.164;
        B.rod(roofTop(x,front),roofTop(x,back),.029,'#c7c9c4',5);
      }
    }
    box(17.69,-.781,.045,.153,1.566,6.491,'#42362a');
    box(16.014,-.727,5.069,.237,1.716,.278,'#756451');
    if(q){
      for(let i=0;i<4;i++)for(let j=0;j<8;j++){
        const t=-1.477+j*.344;
        box(15.862-.018*i,-.37+i*.097,t,.793,.089,.294,i%3?'#897052':'#a48e6d');
      }
      for(const t of [3.642,4.236,5.618,6.096])
        B.rod(p(16.228,.908,t),p(16.228,3.256,t),.026,'#53483f');
    }
  }
}

function drawDokBakeProps(B,F,o,q,world,k){
  if(k==='Porch'||k==='Stairs'||k==='Cellar')return;
  const {p,box,plane}=F,w=o.step,d=o.fenceWidth;
  if(k==='LeanTo'){
    const left=-w/2,right=w/2,end=d/2;
    const rise=x=>1.242-1.144*x/w;
    for(const z of [-end,end]){
      B.quad(p(left,-.28,z),p(right,-.28,z),p(right,rise(right),z),p(left,rise(left),z),
        '#71746f','fluted',z>0?.928:.794);
    }
    for(const x of [left,right])box(x,-.239,0,.074,rise(x)+.247,d,'#696a60');
    const top=(x,z)=>p(x,rise(x)+.058,z);
    B.quad(top(left-.231,end+.167),top(left-.231,-end-.143),
      top(right+.257,-end-.143),top(right+.257,end+.167),'#776f5c');
    B.rod(top(left-.231,end+.167),top(right+.257,end+.167),.043,'#4e4335',4);
    if(q){
      for(let j=0;j<21;j++)B.rod(top(left-.231,end+.121-j*.167),
        top(right+.255,end+.121-j*.167),.026,'#918d80',4);
      for(const s of [-1,1])box(s*(w/2-.121),-.031,end+.027,.053,rise(s*(w/2-.129)),.058,'#5d594e');
    }
    return;
  }
  if(k==='Bins'){
    box(0,-.191,0,w,1.523,d,'#505943');
    box(0,1.327,0,w+.069,.072,d+.063,'#555b45');
    for(let i=0;i<5;i++)box(0,.122+i*.237,d*.505,w+.028,.056,.074,'#687450');
    for(const x of [-1.23,1.227])box(x,-.101,d*.52,.067,1.754,.076,'#795b42');
    B.quad(p(-1.56,1.627,d*.581),p(1.56,1.627,d*.581),p(1.56,1.896,-d*.562),
      p(-1.56,1.896,-d*.562),'#96896e');
    return;
  }
  if(k==='Box'){
    const large=w>1.91;
    box(0,-.164,0,w,large?1.403:1.829,d,'#ba9347');
    if(large){
      const cover=(x,z)=>p(x,1.268+.447*x,z);
      B.quad(cover(-w*.536,-d*.531),cover(w*.536,-d*.531),cover(w*.536,d*.531),
        cover(-w*.536,d*.531),'#764736');
    }else{
      box(0,1.663,0,w+.33,.09,d+.27,'#85673f');
      dokVine(B,F,-.448,1.764,.404,.657,q,true);
      dokVine(B,F,.738,1.867,.618,.624,q);
      if(q)for(let i=0;i<3;i++)dokVine(B,F,.747,1.047-.333*i,.604,.467,q);
    }
  }
}

function paintDokYard(g,q,{fill,stroke,line,path},tracks,dust,shale,ash,rand){
  const closed=(x,z,X,Z,c)=>{
    fill([[x,z],[x,Z],[X,Z],[X,z]].map(v=>dokBake(...v)),c);
  };
  const strip=(x,z,X,Z,w,c)=>stroke([dokBake(x,z),dokBake(X,Z)],w,c);
  const road=(...p)=>p.map(v=>dokBake(...v));
  g.save();
  // Disturbed earth and swept tyre arcs on the inside of the bend.
  const exit=[[-31.565,443.491],[-35.667,440.109],[-39.463,437.897],[-43.093,436.893],
    [-48.541,436.047],[-57.724,434.398],[-64.339,433.247],[-75.098,432.36]];
  stroke(exit,4.264,'#736554a6');
  stroke(exit,2.526,'#7c715fab');
  for(const d of [-1,1])tracks(exit,d*.739,.564,'#48382e9a');
  dust(exit,.392,4.274,ash,54);
  const inside=[[-31.441,445.217],[-35.53,445.478],[-40.038,446.139],[-46.93,446.483],
    [-51.681,445.899],[-53.468,443.631],[-54.044,438.331],[-56.735,436.041]];
  stroke(inside,2.749,'#69503a72');
  for(const d of [-1,1])tracks(inside,d*.716,.398,'#513a2b9a');
  dust(inside,0,2.467,shale,22);
  for(const [x,z,w,d]of [[-44.761,440.241,3.319,2.024],[-49.553,438.225,5.74,2.15]]){
    g.fillStyle='#a3967d';g.fillRect(x-w*.5-.436,z-d*.5-.434,w+.812,d+.869);
    g.fillStyle='#3127209a';g.fillRect(x-w*.5-.187,z-d*.5-.263,w+.404,d+.498);
    dust([[x,z-d*.55],[x,z+d*.58]],0,w+.914,ash,84);
  }
  g.lineCap='butt';
  strip(27.484,7.287,27.487,-17.811,1.311,'#96907c');
  strip(27.295,7.449,27.295,-17.811,.384,'#49352272');
  // Crushed stone runs right to the road on both sides of the ramp.
  const apron=path(dokAxis,450.914,497.972,-3.489);
  fill([...apron,...road([-19.371,7.648],[-4.86,7.782],[10,7.218],[26.986,7.463],
    [28.507,7.491],[29.113,8.084])],'#978c76');
  dust(apron,-.798,1.718,shale,71);
  for(const pts of [road([27.258,9.475],[25.16,10.447],[22.617,10.218],[18.746,9.315]),
    road([13.791,9.974],[10.649,9.965],[7.632,9.771],[3.214,9.181],[-.901,8.687]),
    road([-3.514,8.732],[-10.768,8.716],[-16.489,8.999])]){
    stroke(pts,1.844,'#85765c85');
    stroke(pts,.341,'#5e4d3e64',[.717,.253,1.644,.087,.234,.061]);
    dust(pts,.015,2.179,ash,53);
  }
  // Fine, dark gravel divides the grey forecourt from the red squares
  // at the foot of the entrance. Steps lead in from the side.
  const drive=road([28.196,7.393],[26.963,9.538],[20.215,10.368],[11.668,9.169],
    [.253,8.094],[-5.641,7.895],[-5.642,0],[-.264,-.061],[.052,-3.427],
    [20.723,-3.412],[20.72,3.4],[26.966,3.44]);
  fill(drive,'#837766');
  closed(-5.677,-.022,1.748,7.862,'#9b9285');
  closed(1.766,.022,6.509,6.598,'#736953');
  closed(6.371,-3.102,18.447,7.553,'#978a74');
  closed(16.053,6.841,27.421,7.564,'#aaa28f');
  closed(15.533,-3.166,16.368,7.387,'#948c7f');
  closed(27.261,7.365,29.708,9.201,'#847258a6');
  if(q){
    dust(road([-5.476,3.89],[1.784,3.89]),0,7.584,ash,363);
    dust(road([1.778,3.383],[15.973,3.383]),0,12.772,shale,194);
  }
  const pad=road([-.337,8.051],[5.171,8.424],[9.315,8.735],[14.163,9.475],
    [20.714,10.308],[23.661,10.842],[29.832,10.451],[33.024,9.235]);
  stroke(pad,1.757,'#947c676e');
  dust(pad,.229,2.381,shale,44);
  for(const [x,z,w,d]of [[4.838,3.126,6.186,4.481],[7.126,4.812,2.837,2.392]]){
    closed(x-w*.5,z-d*.5,x+w*.5,z+d*.5,'#615039');
    if(q)dust(road([x-w*.5,z],[x+w*.5,z]),0,d+.331,shale,116);
  }
  const base=[[-19.42,.022],[-19.291,8.077],[-4.838,8.193],[-4.91,.019]];
  fill(road(...base),'#aaa18f');
  closed(-19.357,.049,-12.583,3.369,'#9f7457');
  if(q){
    // Pavers align with the bakery wall, not the diagonal street.
    g.save();g.translate(...dokBake(0,0));g.rotate(-dokBakeAngle);
    for(let i=0;i<59;i++)for(let j=0;j<52;j++){
      const x=-19.323+i*.244,z=.011+j*.156;
      const front=x< -12.658&&z<3.36;
      if(!front&&(j%3||i%3)){
        if((i*3+j)%9<2){
          g.fillStyle='#b9ae9d9a';g.fillRect(x,z,.238,.149);
        }
        continue;
      }
      g.fillStyle=front?(Math.floor(j/2)+i)%2?'#bd985e':'#995945':'#958b7e5d';
      g.fillRect(x,z,.227,.144);
    }
    g.restore();
  }
  for(const [x,z,X,Z]of [[-19.362,.079,-19.362,8.063],[-4.904,.065,-4.904,8.124],
    [-19.335,8.03,-4.867,8.104],[-19.361,3.373,-12.611,3.39]]){
    strip(x,z,X,Z,.241,'#786e5d');
    strip(x+.015,z,X+.015,Z,.152,'#c1baa9');
  }
  stroke([[-35.943,497.128],[-37.533,501.051],[-40.658,502.2],[-42.916,502.688]],3.892,'#89715783');
  for(const a of [-1,1]){
    tracks([[-35.943,497.128],[-37.533,501.051],[-40.658,502.2],[-42.916,502.688]],
      a*.773,.434,'#604e3c88');
  }
  g.lineCap='round';
  for(const row of [road([34.927,10.163],[27.344,9.032],[19.741,8.614],
    [15.99,7.187],[13.967,5.346],[13.535,-1.688]),
    road([1.888,8.836],[5.627,8.067],[8.957,6.921],[10.297,5.43],[10.418,1.209]),
    road([24.139,9.42],[19.366,9.121],[14.425,8.02],[11.816,5.912],[11.666,.013])]){
    for(const dir of [-1,1])tracks(row,.753*dir,.422,'#5e503c73');
    dust(row,0,2.173,ash,17);
  }
  for(const [x,z,X,Z]of [[-19.537,.066,.059,.071],[.074,.095,.074,-3.169],
    [-.064,-3.137,20.531,-3.16],[20.372,-3.185,20.372,3.262],[15.939,6.962,27.024,6.962],
    [27.044,-17.531,27.033,7.024],[-16.524,1.893,-13.394,1.891],[-8.909,1.534,-7.332,1.544]]){
    strip(x,z,X,Z,1.043,'#4736254c');
    strip(x,z,X,Z,.354,'#45322360');
  }
  strip(-17.914,1.063,-13.39,1.063,2.285,'#31201043');
  strip(16.767,-1.963,16.743,6.031,4.224,'#392b1e6b');
  stroke([[-43.054,498.159],[-42.049,519.098]],1.071,'#4434244a');
  for(const [x,z,l,w,a]of [[-42.469,441.961,.795,.265,.581],
    [-53.418,441.586,.911,.32,-.191],[-57.712,434.43,.527,.277,1.443],
    [-35.723,455.408,.789,.247,.097],[-34.012,463.237,.464,.224,-.432],
    [-36.667,471.621,.572,.183,1.464],[-38.933,498.773,.743,.281,-.311]]){
    wetPineRut(g,x,z,l,w,a);
  }
  if(q)for(let j=0;j<178;j++){
    const [x,z]=dokBake(rand()*4.531+4.073,rand()*3.126+3.038);
    g.fillStyle=['#573717cc','#37331ccc','#80522bda','#8e7040ac'][j%4];
    g.fillRect(x,z,.076,.138);
  }
  g.restore();
}

// The long glazed elevation is visible over the end of the service
// lane. Keep the surveyed recesses, including the two narrower returns.
function drawDokHall(T,B,world,h,q){
  const ring=[],{p}=h,H=8.898;
  let area=0,Y=-Infinity;
  for(let i=0;i<p.length;i+=2){
    const j=(i+2)%p.length,u=p[i],v=p[i+1];
    area+=u*p[j+1]-p[j]*v;
    Y=Math.max(Y,world.ground(u,v));
    ring.push(new T.Vector2(u,v));
  }
  const winding=area<0?1:-1;
  for(let i=0;i<p.length;i+=2){
    const j=(i+2)%p.length,u=p[i],v=p[i+1],U=p[j],V=p[j+1];
    const a=Math.atan2(winding*(v-V),winding*(U-u)),w=Math.hypot(U-u,V-v);
    const f=B.frame((u+U)/2,Y,(v+V)/2,a),{plane,box}=f;
    const main=i===p.length-2,n=Math.max(1,Math.round(w/5.892)),step=w/n;
    const fabric=q>1?'brick':'';
    plane(0,-2.015,0,w,H+2.015,'#a04e31');
    plane(0,-1.844,.003,w,2.582,'#625849');
    box(0,H-.369,-.077,w+.066,.418,.394,'#b1aa94');
    box(0,H+.019,-.084,w+.07,.086,.423,'#60594d');
    if(w<6.113||!q&&!main)continue;
    for(let k=0;k<n;k++){
      const x=step*(k+.5)-w*.5,l=Math.min(step-.872,main?3.54:2.799);
      if(main||q>1){
        plane(x,.739,.018,step,6.572,k%3?'#ae6242':'#aa5938',fabric);
        box(x-step*.484,.76,.054,.317,7.796,.187,'#aa6542',fabric);
        box(x,7.338,.046,step,1.048,.133,'#917865');
      }
      if(!main&&k===1&&w>14.1){
        box(x,-.245,.098,step*.792,5.687,.147,'#414d4c','sidings');
        box(x,5.451,.119,step*.887,.412,.311,'#92938a');
        continue;
      }
      plane(x,1.203,.049,l+.244,5.069,'#3b3b34');
      plane(x,1.335,.062,l,4.783,k%3?'#475d5b':'#385450');
      plane(x,3.717,.066,l,2.407,'#5e716b');
      box(x,1.121,.083,l+.389,.147,.259,'#bbb090');
      box(x,6.284,.084,l+.491,.279,.229,'#a29479');
      if(!q)continue;
      for(let j=1;j<5;j++)plane(x-l*.5+l*j*.2,1.314,.079,.049,4.817,'#878e7b');
      for(let j=1;j<6;j++)plane(x,1.328+4.807*j/6,.081,l,.068,'#9b9d8a');
      if(q>1){
        box(x,6.551,.081,l+.519,.068,.319,'#654c3a');
        for(let j=0;j<3;j++)
          plane(x-l*.4+.2*l*((k*7+3*j)%5),1.344+.798*((k*3+5*j)%6),.072,
            l*.195,.782,j===1?'#68736a':'#2e4643');
      }
    }
    if(!main)continue;
    box(-.702,H,-4.098,w*.785,.534,4.522,'#908d80');
    box(-.702,H+.503,-4.098,w*.807,.174,4.761,'#615647');
    for(let k=0;k<3;k++){
      const x=w*(k-1)*.321;
      box(x,H+.664,-3.501,1.919,1.263,1.955,'#919386','sidings');
      box(x,H+.783,-2.497,1.706,.823,.151,'#453f32');
      if(q)for(let j=0;j<5;j++)box(x,H+.798+.165*j,-2.389,1.701,.067,.123,'#8e8067');
      box(x,H+1.903,-3.509,2.246,.187,2.293,'#574d40');
      box(x,H+2.087,-3.51,1.475,k===1?.693:1.101,1.543,'#757670');
      box(x,H+(k===1?2.708:3.102),-3.51,1.756,1.088,1.797,'#8e928e','sidings');
    }
    for(let k=0;k<2;k++){
      const x=w*(k-.5)*.298;
      box(x,H+.663,-4.763,8.059,.733,2.013,'#79796e');
      box(x,H+1.354,-4.763,8.226,.145,2.163,'#57584d');
      for(let j=0;j<8;j++)plane(x+j-3.5,H+.692,-3.742,.926,.632,'#576561');
    }
  }
  const top=i=>[ring[i].x,Y+H,ring[i].y];
  for(const [a,b,c]of T.ShapeUtils.triangulateShape(ring,[]))B.tri(top(a),top(b),top(c),'#8f8b81',.88);
}

// A distant landmark over the roofs. Its height and setback are a
// visual estimate from three views along the street. Project the whole
// silhouette inside the far clip plane instead of streaming more blocks.
const dokChimney=[-752,181];
function dokHorizon(T,scene,world){
  const [x,z]=dokPoint(...dokChimney);
  const base=new T.Vector3(x,world.ground(x,z),z);
  const vertices=[],colors=[],sides=20;
  const radius=y=>3.126-y*.0184;
  const surface=(y,Y,r,R,color)=>{
    const tone=new T.Color(color);
    for(let i=0;i<sides;i++){
      const a=2*Math.PI*i/sides,b=2*Math.PI*(i+1)/sides;
      const u=Math.cos(a),v=Math.sin(a),U=Math.cos(b),V=Math.sin(b);
      vertices.push(r*u,y,r*v,R*u,Y,R*v,R*U,Y,R*V,
        r*u,y,r*v,R*U,Y,R*V,r*U,y,r*V);
      for(let j=0;j<6;j++)colors.push(tone.r,tone.g,tone.b);
    }
  };
  let bottom=-1.333;
  for(const [top,color]of [[4.176,'#504e49'],[6.22,'#726d5e'],[28.891,'#72716a'],
    [46.153,'#818078'],[59.57,'#797974'],[62.384,'#543936'],[65.781,'#9b9891'],
    [69.571,'#413535'],[71.762,'#b3b0a7'],[73.448,'#514e4b']]){
    surface(bottom,top,radius(bottom),radius(top),color);
    bottom=top;
  }
  for(const h of [6.031,46.006,59.402,65.674,69.385,72.981]){
    const r=radius(h),lip=r+(h===69.385?.425:.171);
    surface(h,h+.088,r,lip,'#403e3b');
    surface(h+.088,h+.322,lip,lip,'#46423f');
    surface(h+.322,h+.382,lip,r,'#66655d');
  }
  surface(bottom,bottom,radius(bottom),0,'#2d2926');
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
  geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  geo.computeVertexNormals();
  const mat=new T.MeshLambertMaterial({vertexColors:true,transparent:true,fog:false});
  const chimney=new T.Mesh(geo,mat);
  scene.add(chimney);
  return eye=>{
    const distance=base.distanceTo(eye);
    chimney.visible=distance<1334;
    if(!chimney.visible)return;
    const k=distance>372?372/distance:1;
    chimney.position.copy(eye).lerp(base,k);
    chimney.scale.setScalar(k);
    const fade=Math.min(1,Math.max(0,(distance-771)/563));
    mat.opacity=(1-.347*Math.min(1,distance/811))*(1-fade*fade*(3-2*fade));
  };
}
