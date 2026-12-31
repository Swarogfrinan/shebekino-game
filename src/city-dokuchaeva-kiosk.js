'use strict';

// From the two bus bays to the fork beside the long workshop.
// b runs towards the pines and t towards the centre of Shebekino.
function dokKioskGrade(b,t,u,d,level,h,a,verge,smooth){
  if(u>0){
    // Leave room for the silver saloon on the unsurfaced shoulder.
    // The path climbs very gently into the trees, past two porches.
    const blend=smooth((t-600)/14)*smooth((743-t)/28);
    let floor=verge-.031*smooth((d-.08)/1.01)+.019*Math.max(0,d-1.837);
    floor+=.093*smooth((d-2)/2.975);
    const hollow=smooth((6.538-Math.abs(t-649.4))/4.811)*smooth(d/4.574);
    floor-=hollow*.064;
    level+=blend*smooth((39.181-d)/20.365)*(floor-level);
  }else if(d>0){
    // A six metre deep lay-by ends in a low kerb. The grade of the
    // brick walk changes independently of the fall towards the yard.
    const cover=smooth((t-604.975)/5.571)*smooth((647-t)/12);
    const deck=verge-.02*smooth(d/1.704)+.009*Math.max(0,d-2.117);
    const rise=.113*smooth((d-2.89)/1.938)*smooth((t-602)/6.037);
    const stain=smooth((Math.abs(t-620)-2.51)/9.32);
    const shelf=deck+rise-.041*Math.max(d-8.774,0)+.034*stain;
    level+=cover*smooth((18.653-d)/7.323)*(shelf-level);
    // The open entrance has a steady fall from the tarmac to the
    // right-angle turn. Do not flatten the pine side of the junction.
    const station=652.041+Math.max(-12.349,(b+29.281)*.23664);
    const across=smooth((18.52-Math.abs(t-station))/11.357)*
      smooth((d-.381)/3.073)*smooth((83-d)/17);
    const lane=31.535-.03713*Math.min(48.225,Math.max(d-1.583,0))
      -.0253*Math.max(d-49.808,0)-.0142*(t-station);
    level+=across*(lane-level);
    // Grade the rear access through the bend all the way to the sign.
    const back=72.175+.169*(t-588.11)+Math.max(t-628.89,0)*.054;
    const turn=smooth((13.26-Math.abs(b+back))/9.793)*smooth((t-590)/25)*smooth((648-t)/9);
    const crown=31.093-.01869*(t-588.11)-.00671*Math.max(0,t-625.11)+.017*(b+back);
    level+=turn*(crown-level);
  }
  return level;
}

const dokShopWalk=[[-36.653,604.555],[-36.457,609.813],[-36.182,617.166],
  [-35.959,624.554],[-35.732,632.589],[-36.091,634.425],[-37.069,636.017],
  [-38.873,636.938],[-42.344,637.119]];

function detailDokKiosk({put,car,point},{item,model}){
  let seed=127547;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const half=Math.PI*.5;
  for(let id=-983;id>=-988;id--)model(id,{dokKiosk:true,floors:id===-985?2:1});
  // Separate narrow columns, benches and the shop window from the
  // enclosed footprint. Both canopies are walkable all the way in.
  const part=(kind,b,t,a,x,z,w,d)=>{
    item('Kiosk'+kind,b+x*Math.sin(a)+z*Math.cos(a),t-x*Math.cos(a)+z*Math.sin(a),half-a,
      {step:w,fenceWidth:d});
  };
  const shop=(x,z,w,d)=>part('Support',-40.185,620.045,.049,x,z,w,d);
  shop(0,.676,3.151,1.362);
  for(const s of [-1,1]){
    for(const x of [1.681,4.114])shop(s*x,2.597,.109,.109);
    shop(s*4.116,.996,.087,2.092);
    shop(s>0?3.29:-2.95,.238,s>0?1.577:2.22,.461);
  }
  for(const [x,w,d]of [[-8.653,4.127,1.736],[8.576,5.067,2.054]])
    part('Support',9.881,634.936,-2.86,x,d/2,w,d);
  for(let j=1;j<dokShopWalk.length;j++){
    const [x,z]=dokShopWalk[j-1],[X,Z]=dokShopWalk[j],width=Math.hypot(X-x,Z-z);
    item('KioskKerb',(x+X)/2,(z+Z)/2,Math.atan2(z-Z,X-x),{step:width,skipBlock:true});
  }
  item('KioskBoard',-40.394,607.954,half-.053,{step:1.817,fenceWidth:.122});
  item('KioskBed',-40.319,612.304,half-.067,{step:6.405,fenceWidth:1.075});
  item('KioskStake',-38.993,609.125,.348,{step:.085,fenceWidth:.087});
  item('KioskDrop',-39.817,634.299,-.046,{step:.193,fenceWidth:.203});
  item('KioskZebra',-24.693,651.904,-.037,{step:.069,fenceWidth:.073});
  // Stationary vehicles only. The bus passing the shed moves between
  // the two views of the advertisement and is therefore omitted.
  car(-34.855,614.381,.031,'#daa749','minibus',
    {creditVan:true,l:5.509,w:2.021,h:2.404,axles:[-1.654,1.746]});
  car(-34.434,626.6,.022,'#e1dfd3','bus41',
    {dokBus:6,stripe:'#d26930',h:3.18,axles:[-1.963,1.657]});
  car(-25.012,617.675,Math.PI-.044,'#b1b8c2','sedan',
    {dokSilver:true,l:5.035,w:1.859,h:1.448,axles:[-1.492,1.468]});
  detailDokForecourt({put,car,item,point,rand});
  detailDokCourt({item,put});
}

function paintDokKioskSigns({g,rect,circle,text,paint,reserve}){
  paint('dokSvetlana',320,64,()=>{
    const enamel=g.createLinearGradient(0,0,0,64);
    enamel.addColorStop(0,'#1c5e9f');enamel.addColorStop(.64,'#174682');enamel.addColorStop(1,'#153f76');
    rect(0,0,320,64,enamel);
    text('торговый павильон',165,13,22,'#ecc958',229,'Georgia');
    g.save();g.translate(160,44);g.scale(1.48,.908);g.transform(1,0,-.256,1,0,0);
    g.font='bold italic 51px "Times New Roman",serif';
    g.textBaseline='middle';g.textAlign='center';
    g.fillStyle='#153663';g.fillText('Светлана',1.8,1,195);
    g.fillStyle='#fbf6e5';g.fillText('Светлана',0,-1,195);
    g.restore();
    for(const x of [6,314])for(const y of [6,58])circle(x,y,1.56,'#9b9992');
  },...reserve(320,64));
  paint('dokInsurance',224,40,()=>{
    rect(0,0,224,40,'#d7d2be');
    rect(4,4,216,32,'#eee8d8');
    text('АВТОСТРАХОВАНИЕ',112,22,28,'#a3362d',208);
  },...reserve(224,40));
  paint('dokCredit',232,40,()=>{
    rect(0,0,232,40,'#d9d3be');rect(0,2,232,16,'#e8e4d6');
    text('КРЕДИТ НА ДОВЕРИИ',58,11,11.44,'#913837',103.334);
    text('Шебекино',51,23,9.25,'#494c40',88);
    text('ул. Ленина, 74',51,32,8.69,'#514c43',88);
    for(let i=0;i<24;i++){
      const x=117+i*4.573,r=Math.cos(i*1.974);
      rect(x,8.851+r,4.176,3.019+1.079*r,i<13?'#76907a75':'#87362e86');
      for(const y of [25,28,31])rect(x,y,.792+3.165*Math.abs(r),1.122,'#55504688');
    }
    rect(0,17,232,2.1,'#aba799');rect(0,17,232,.88,'#f5f2e7');
    rect(84,26,148,12,'#8e775636');
  },...reserve(232,40));
  paint('dokBoard',152,64,()=>{
    rect(0,0,152,64,'#878681');
    for(let i=0;i<57;i++){
      const x=4+(i*79)%138,y=(i*17)%47,w=7+6*(i%3),h=10+(i*5)%11;
      g.save();g.translate(x,y);g.rotate(.189*Math.cos(i));
      rect(0,0,w,h,['#9b9587','#b2ac98','#b4b1a3','#959288','#836f62','#d6d3c7'][i%6]);
      rect(1,1,w-2,2,i%5?'#776e59':'#a54d40');
      for(let j=6;j<h-1;j+=2.655)rect(1,j,w-3,.757,'#57595199');
      g.restore();
    }
    rect(132,31,16,24,'#4368a1');rect(134,35,12,2,'#dfe5e7');rect(135,45,9,5,'#c7ddea');
  },...reserve(152,64));
  paint('dokForge',160,40,()=>{
    rect(0,0,160,40,'#77342e');
    text('ХУДОЖЕСТВЕННАЯ',80,12,13,'#fff5dc',152,'Georgia');
    text('К О В К А',80,28,19,'#fff2e1',136,'Georgia');
  },...reserve(160,40));
  paint('dokFactory',144,40,()=>{
    rect(0,0,144,40,'#b4ac69');rect(3,3,138,34,'#286446');
    text('ТЕХСТАН',72,21,26,'#e8d866',131);
  },...reserve(144,40));
}

// The scalloped lower edge of each pressed sheet stands proud of
// the course below it. Hip flashings run from the four corners to a cap.
function dokKioskRoof(B,F,x,z,q){
  const {p,box}=F,steel='#1c4d93',edge='#0e315d',high='#4072aa';
  const base=2.901,rise=1.293,w=1.365;
  const foot=(x0,z0,y=0)=>p(x+w*x0,base+y,z+w*z0);
  box(x,2.344,z,2*w-.052,.537,2*w-.044,steel);
  box(x,2.347,z,2*w,.042,2*w,edge);
  box(x,2.841,z,2*w+.018,.062,2*w+.018,'#194479');
  for(let i=0;i<4;i++){
    const f=dokFace(B,F,x,z,i*Math.PI/2),v=[.931,.816,.761,.877][i];
    const pt=(u,k,d=0)=>f.p(u*w,base+rise*(1-k)+d,w*k+.002);
    const top=pt(0,0);
    B.tri(pt(-1,1),pt(1,1),top,steel,v);
    B.rod(pt(-1.013,1.012,.03),pt(0,0,.03),q?.051:.038,high,5);
    if(q){
      for(let j=-9;j<=9;j++){
        f.plane(j*.138,2.402,w-.012,.028,.439,edge);
        f.plane(j*.138-.019,2.398,w-.008,.015,.443,'#2d5794');
      }
      const n=q>1?12:9;
      for(let row=0;row<5;row++){
        const a=1-row*.192,b=a-.192;
        // The scallops keep the same spacing all the way up the roof.
        for(let j=-n;j<n;j++){
          const u=j/n,U=(j+1)/n;
          if(u>=a||U<=-a)continue;
          const i=Math.max(-a,u),k=Math.min(a,U);
          const f=d=>.022+.036*(j%2?1-(d*n-j):d*n-j);
          const P=pt(i,a,f(i)),Q=pt(k,a,f(k)),R=pt(Math.min(k,b),b,f(k)),S=pt(Math.max(i,-b),b,f(i));
          const c=j%2?'#3267a9':'#24599d';
          if(k<=-b||i>=b)B.tri(P,Q,pt(i<0?-b:b,b,.028),c,v);
          else B.quad(P,Q,R,S,c,'',v);
          B.quad(P,Q,pt(k,a,-.01),pt(i,a,-.01),edge,'',v*.79);
          B.quad(pt(i,a+.003,f(i)+.004),pt(k,a+.003,f(k)+.004),
            pt(k,a-.019,f(k)+.01),pt(i,a-.019,f(i)+.01),edge,'',v*.963);
        }
      }
    }
  }
  for(const d of [-1,1]){
    B.tri(foot(-.114,d*.114,rise-.117),foot(.114,d*.114,rise-.117),p(x,base+rise+.061,z),edge,.949);
    B.tri(foot(d*.114,-.114,rise-.117),foot(d*.114,.114,rise-.117),p(x,base+rise+.061,z),steel,.841);
  }
}

function dokKioskGrille(B,f,q){
  const {p,box,plane}=f;
  const dark='#322f2c',shine='#64584b',glass='#434744';
  box(0,.886,0,2.964,1.306,.133,'#756e64');
  plane(0,.904,.071,2.921,1.23,'#dcdaca');
  for(const s of [-1,1]){
    const x=s*.743;
    plane(x,.965,.078,1.346,1.126,glass);
    if(!q)continue;
    plane(x,1.757,.082,1.296,.308,'#565e59');
    for(let i=0;i<7;i++){
      const u=x+.169*(i-3);
      plane(u,1.021,.088,.067,1.051-.046*Math.sin(i),'#535952');
      plane(u+.062,1.024,.088,.05,.937+.098*Math.cos(i),'#645e54');
    }
    for(const d of [-1,1]){
      const u=x+d*.512;
      B.quad(p(u-d*.091,1.012,.094),p(u+d*.119,1.012,.094),
        p(u+d*.119,2.083,.095),p(u-d*.191,2.083,.095),'#c3c0ac','',.782);
    }
    plane(x,1.051,.095,1.232,.101,s<0?'#ab9578':'#928463');
    box(x,.951,.089,1.387,.036,.034,'#d4cdb9');
    plane(x,1.486,.093,1.278,.036,'#3b3c37');
  }
  // Square hatch with sliding pane and folded metal sill.
  box(-.159,.997,.105,.431,.474,.041,'#cdcabf');
  plane(-.159,1.034,.128,.362,.377,'#2d3432');
  plane(-.159,1.259,.135,.362,.159,'#7c8079');
  box(-.159,1.246,.139,.362,.022,.021,'#dedac9');
  box(-.159,1.003,.167,.55,.033,.229,'#cbc7b8');
  for(const u of [-1.433,1.433]){
    box(u,.913,.151,.039,1.242,.038,dark);
    if(q)for(const y of [.943,2.07])box(u,y,.098,.053,.041,.218,dark);
  }
  const spans=q?16:8,step=2.803/spans;
  for(let i=0;i<=spans;i++){
    const u=-1.4015+i*step;
    const bar=[[.896,.153],[.984,.293],[1.121,.326],[1.279,.181],[2.151,.155]];
    if(q)for(let k=1;k<bar.length;k++)
      B.rod(p(u,...bar[k-1]),p(u,...bar[k]),.013,dark,5);
    else box(u,.916,.151,.022,1.199,.035,dark);
    if(!q||i%2!==0)continue;
    // Open scrolls at the top and the short spear below each diamond.
    for(const s of [-1,1]){
      let X=u,Y=1.914;
      for(let j=1;j<=10;j++){
        const a=j*.559+.026,r=.082-.00394*j,x=u+s*(.08-r*Math.cos(a)),y=1.976+r*Math.sin(a)-.039*Math.cos(a);
        B.quad(p(X-.008,Y,.182),p(X+.008,Y+.008,.182),p(x+.008,y+.008,.182),p(x-.008,y,.182),dark,'',.995);
        X=x;Y=y;
      }
    }
    box(u,1.891,.16,.031,.042,.053,shine);
    if(i===spans)continue;
    for(const s of [-1,1]){
      const v=u+step;
      B.rod(p(v,1.288,.195),p(v+s*step,1.521,.174),.009,dark,4);
      B.rod(p(v+s*step,1.521,.174),p(v,1.745,.179),.009,dark,4);
    }
    f.disk(u+step,1.52,.189,.032,'#6b5032',.747,6);
  }
  for(const [y,z]of [[.908,.162],[1.093,.326],[1.918,.175],[2.126,.153]])
    box(0,y,z,2.887,.019,.022,dark);
  box(0,.85,.042,3.012,.05,.215,'#d7d4be');
  box(0,2.221,.056,3.079,.301,.061,'#837962');
  plane(0,2.228,.091,3.031,.277,'white','dokInsurance',1.117);
}

function dokSvetlana(B,F,W,D,q){
  const {p,box,post,plane}=F,steel='#1c4886',edge='#153b6e';
  const skin=(f,w)=>{
    f.box(0,-.596,-.044,w,.952,.104,'#96938e');
    f.plane(0,.283,.013,w,2.49,'#d4d1c6');
    if(q)for(let j=0;j<20;j++){
      const y=.023+.137*j;
      f.plane(0,y,.018,w,.018,j<4?'#87898a':'#aea99c');
      f.plane(0,y+.016,.019,w,.017,j<4?'#cccac2':'#eee9df');
    }
    f.box(0,2.721,.029,w,.083,.073,'#615c4c');
    for(const x of [w/2,-w/2])f.box(x,-.043,.005,.075,2.802,.077,'#e1ddcf');
  };
  skin(F,W);
  skin(dokFace(B,F,0,-D,Math.PI),W);
  const bay=dokFace(B,F,0,1.242),bw=3.176;
  skin(bay,bw);
  bay.box(0,-.286,.02,bw,.872,.016,'#b3b4af');
  if(q)for(let i=0;i<4;i++){
    bay.plane(0,.023+.141*i,.032,bw,.019,'#8a8b86');
    bay.plane(0,.045+.141*i,.032,bw,.018,'#d4d4cb');
  }
  dokKioskGrille(B,bay,q);
  for(const s of [-1,1]){
    const wall=dokFace(B,F,s*W/2,-D/2,s*Math.PI/2);
    skin(wall,D);
    skin(dokFace(B,F,s*bw/2,.619,s*Math.PI/2),1.25);
    dokSash(wall,s*.65,q,.816,.967,1.012);
    const x=2.952*s;
    // Bench runs along the back of the shelter, with a corrugated
    // windbreak at the outside and a pair of steel feet underneath.
    const plank='#624632';
    for(let j=0;j<4;j++)box(x+(s>0?.339:0),.429,.088+j*.105,s>0?1.577:2.22,.065,.097,plank);
    for(const t of [-1,1]){
      const v=x+t*(s>0?.698:1.021)+(s>0?.325:0);
      box(v,-.105,.174,.047,.571,.05,'#383d38');
      box(v,.394,.233,.056,.042,.459,'#383d38');
      if(q)B.rod(p(v,.079,.186),p(v,.408,.411),.023,edge,4);
    }
    box(s*4.116,.476,1.056,.058,1.042,2.046,steel);
    if(q)for(let j=0;j<8;j++){
      box(s*4.117,.496+j*.124,1.073,.076,.022,2.029,edge);
      box(s*4.118,.52+j*.124,1.073,.077,.015,2.029,'#32609a');
    }
    for(const u of [1.681,4.114]){
      post(s*u,-.149,2.597,.057,2.582,steel,.053,8);
      box(s*u,-.026,2.596,.167,.041,.169,'#615b50');
      if(q)box(s*u,2.288,2.596,.166,.077,.141,edge);
    }
    post(s*4.108,-.143,2.043,.046,2.589,edge,.045,7);
    box(x,2.31,1.386,2.718,.066,2.681,'#d8d5ca');
    dokKioskRoof(B,F,x,1.396,q);
  }
  // Shallow slope on the roof of the cabin, behind both blue peaks.
  B.quad(p(-W/2-.186,2.843,.192),p(W/2+.186,2.843,.192),
    p(W/2+.186,2.635,-D-.24),p(-W/2-.186,2.635,-D-.24),'#69665b','',.929);
  box(0,2.742,-D*.5,W+.138,.056,D+.139,'#6c685b');
  if(q)for(let j=-18;j<=18;j++)
    B.rod(p(j*.235,2.845,.197),p(j*.235,2.649,-D-.242),.014,'#575451',4);
  box(0,2.652,1.342,3.309,.145,2.668,edge);
  box(0,2.343,2.674,3.315,.574,.091,edge);
  box(0,2.856,2.668,3.336,.04,.122,'#3265a5');
  plane(0,2.361,2.722,3.318,.51,'white','dokSvetlana',1.214);
  const x=2.131;
  box(x,-.017,.043,1.06,2.24,.099,'#9b988e');
  box(x,-.017,.102,.976,2.183,.041,'#292927');
  box(x,.023,.129,.905,2.095,.035,'#403e3b');
  if(q){
    box(x-.337,1.001,.155,.037,.199,.051,'#9a957f');
    box(x-.287,1.153,.183,.134,.021,.055,'#bcb698');
    plane(x,1.707,.156,.394,.098,'#b89338');
    plane(x,1.719,.159,.248,.043,'#786335');
    plane(3.815,1.936,.036,.403,.36,'#1b4770');
    for(let j=0;j<3;j++)plane(3.815,2.011+j*.081,.04,.339,.034,'#d7b75d');
    for(const [x,y]of [[4.114,1.313],[1.681,1.637]]){
      box(x,y,2.597,.123,.259,.124,'#dbd9c8');
      for(const u of [0,.084,.144])plane(x,y+.046+u,2.666,.098,.031,'#598294');
    }
  }
  const ac=dokFace(B,F,W/2,-.917,Math.PI/2);
  ac.box(0,1.939,.198,.847,.602,.331,'#bbbcb0');
  ac.disk(.053,2.246,.374,.249,'#737573',.775,14);
  if(q){
    for(let i=0;i<9;i++)ac.plane(.047,2.034+.052*i,.381,.46,.017,'#9e9c91');
    for(const x of [-.307,.307])ac.box(x,1.903,.16,.051,.041,.432,'#777568');
    B.rod(ac.p(-.33,1.972,.23),ac.p(-.411,1.806,.11),.027,'#85775c',5);
  }
}

// Cross-sections are in vehicle coordinates. Keep tyre contact in the
// existing two-axle ground plane, also when the road falls across a bay.
function dokTransportShell(B,F,q,o,r,half,profile){
  const {p,box}=F,paint=o.color;
  roadTyres(B,F,o,q,o.axles,r,half);
  box(0,.153,0,o.w-.484,.388,o.l-.411,'#272626');
  const tier=(v,s,k)=>{
    const [z,w,h,t,b]=v;
    return [
      p(s*w*.892,.181,z),p(s*w,.294,z),p(s*w,h-.116,z),
      p(s*(w-.036),h,z),p(s*t,b,z),p(s*(t-.073),b+.063,z)
    ][k];
  };
  for(let i=1;i<profile.length;i++){
    const a=profile[i-1],b=profile[i];
    for(const s of [-1,1]){
      const side=s>0?1:.923;
      for(let j=0;j<5;j++){
        const c=j===0?'#564f41':paint;
        B.quad(tier(a,s,j),tier(a,s,j+1),tier(b,s,j+1),tier(b,s,j),c,'',
          side*[.796,.953,1.091,.975,1.121][j]);
      }
    }
    B.quad(tier(a,-1,5),tier(a,1,5),tier(b,1,5),tier(b,-1,5),paint,'',1.104);
  }
  for(const a of [profile[0],profile.at(-1)])for(let j=0;j<5;j++)
    B.quad(tier(a,-1,j),tier(a,1,j),tier(a,1,j+1),tier(a,-1,j+1),j===0?'#56514d':paint,'',.936);
  for(const s of [-1,1])for(const z of o.axles){
    const W=o.w*.5;
    const face=dokFace(B,F,s*W,z,s*Math.PI/2),n=q?16:9;
    // Arc of the arch, with the flat lower lip never covering the hub.
    for(let i=0;i<n;i++){
      const a=Math.PI*i/n,b=Math.PI*(i+1)/n;
      const seg=(angle,scale,d)=>face.p(Math.cos(angle)*r*scale,r+Math.sin(angle)*r*scale,d);
      B.quad(seg(a,.943,.031),seg(b,.943,.031),seg(b,1.17,.036),seg(a,1.17,.036),'#2b2829','',.759);
      B.quad(seg(a,1.17,.036),seg(b,1.17,.036),seg(b,1.251,.029),seg(a,1.251,.029),
        o.creditVan?'#767368':paint,'',.988);
    }
    // The sill, paint and advert lie behind the wheel, even when
    // seen nearly along the side of the panel van.
    face.disk(0,r,.038,r,'#222327',.94,n);
    face.disk(0,r,.044,r*.696,'#484749',.746,n);
    if(o.creditVan){
      face.disk(0,r,.047,r*.614,'#857e6e',.816,n);
      face.disk(0,r,.051,r*.329,'#6d665c',.845,n);
      if(q)for(let k=0;k<6;k++){
        const a=k*Math.PI/3;
        face.disk(.479*r*Math.cos(a),r+.479*r*Math.sin(a),.053,.026,'#403e3b',.79,7);
      }
    }else{
      const pt=(a,d)=>face.p(r*d*Math.cos(a),r+r*d*Math.sin(a),.051);
      for(let k=0;k<n;k++){
        const a=k*2*Math.PI/n,b=(k+1)*2*Math.PI/n;
        B.quad(pt(a,.592),pt(b,.592),pt(b,.684),pt(a,.684),'#a4a5a3','',.978);
      }
      for(let k=0;k<5;k++){
        const a=k*1.256637;
        B.quad(pt(a-.16,.167),pt(a+.174,.167),pt(a+.111,.647),pt(a-.114,.647),'#b2b4b1','',.949);
      }
      face.disk(0,r,.057,r*.251,'#91908c',.872,10);
      face.disk(0,r,.06,r*.139,'#5e6263',.932,8);
    }
  }
}

function drawDokCreditVan(B,F,o,q){
  const {p,box}=F,yellow=o.color,trim='#3d3b36',rubber='#242627',dirt='#817363';
  const glass='#273339',seal='#212427';
  const W=1.011;
  dokTransportShell(B,F,q,o,.347,.118,[
    [-2.711,.918,.958,.874,2.273],[-2.612,.995,.979,.9,2.316],
    [-2.473,1.005,.982,.9,2.341],[1.121,1.005,.982,.901,2.341],
    [1.465,1.005,.982,.883,2.325],[1.686,1.005,.977,.871,2.193],
    [1.901,1.005,.969,.879,1.735],[2.227,.992,.955,.92,1.191],
    [2.611,.923,.785,.883,.849],[2.699,.826,.707,.813,.734]]);
  for(const d of [-1,1]){
    const f=dokFace(B,F,d*W,0,d*Math.PI/2);
    const tx=(v,y,eps=0)=>p(d*(.977-(y-.942)*.049+eps),y,v);
    const quad=(a,b,c,h,C,light=.865,eps=0)=>{
      B.quad(tx(...a,eps),tx(...b,eps),tx(...c,eps),tx(...h,eps),C,'',light);
    };
    // Two full width windows and a shorter rear quarter window.
    for(const [z,L]of [[.268,1.164],[-1.064,1.327],[-2.155,.737]]){
      const shape=(offset,height,c,eps)=>{
        const x=z-L*.5+offset,X=z+L*.5-offset,b=1.09+offset,t=height-offset,r=.067;
        const pts=[[x+r,b],[X-r,b],[X,b+r],[X,t-r],[X-r,t],[x+r,t],[x,t-r],[x,b+r]];
        for(let i=1;i<7;i++)
          B.tri(tx(...pts[0],eps),tx(...pts[i],eps),tx(...pts[i+1],eps),c,.943);
      };
      shape(0,1.978,seal,.002);shape(.044,1.978,glass,.012);
      if(q){
        const x=z-L*.5+.075,X=z+L*.5-.062;
        quad([x,1.622],[X,1.481],[X,1.794],[x,1.891],'#425156',.857,.019);
        quad([x,1.147],[X,1.15],[X,1.244],[x,1.231],'#182426',.781,.017);
        if(z>-.5&&d>0){
          quad([z+.082,1.143],[z+.116,1.145],[z+.11,1.924],[z+.076,1.922],'#25282a',.884,.022);
          quad([z+.117,1.492],[X,1.492],[X,1.521],[z+.117,1.521],seal,.92,.022);
        }
      }
    }
    quad([1.028,.993],[2.125,1.135],[1.603,1.984],[1.042,1.974],seal,1,.012);
    quad([1.073,1.067],[2.03,1.174],[1.591,1.913],[1.095,1.913],glass,.91,.023);
    quad([1.128,1.628],[1.747,1.456],[1.561,1.849],[1.106,1.9],'#53615e',.803,.027);
    B.rod(tx(1.636,1.134,.034),tx(1.492,1.949,.03),.023,seal,5);
    B.rod(tx(1.038,.929,.029),tx(1.04,2.014,.028),.012,trim,5);
    B.rod(tx(-2.611,2.038,.024),tx(1.508,2.038,.03),.031,seal,5);
    // Warm grey road grime on the sills and the lower part of the ad.
    const u=d*.069;
    f.plane(u,.28,.001,4.958,.157,dirt);
    f.plane(u,.437,.001,4.88,.038,'#a08964');
    f.plane(-d*.976,.271,.007,.013,.719,'#815f36');
    f.plane(d*.422,.781,.008,4.317,.029,'#b27b3f');
    f.box(-d*1.219,.778,.013,.242,.038,.039,trim);
    f.box(d*2.559,1.119,-.057,.04,.406,.054,trim);
    if(d>0){
      f.plane(.941,.447,.016,2.908,.615,'white','dokCredit',.99);
      f.plane(.384,.453,.02,.018,.593,'#8c826d');
    }else{
      f.plane(-.177,.31,.015,.022,.698,'#806238');
      f.box(.734,.881,.013,.054,.116,.048,trim);
      f.box(-.255,.193,.041,1.018,.068,.107,'#787066');
    }
    const a=p(d*1.055,1.143,1.981),b=p(d*1.183,1.274,2.074);
    B.rod(a,b,.037,rubber,5);
    box(d*1.17,1.258,2.036,.218,.323,.127,yellow);
    box(d*1.164,1.28,1.966,.186,.273,.023,'#626968');
    if(q){
      box(d*.685,2.382,-.549,.017,.024,3.988,'#bb8d44');
      f.plane(-d*2.127,.918,-.043,.121,.049,'#bf5b25');
    }
  }
  const front=dokFace(B,F,0,2.705),rear=dokFace(B,F,0,-2.712,Math.PI);
  // One-piece windscreen and the rubber gasket along its rounded corners.
  B.quad(p(-.934,1.093,2.339),p(.934,1.093,2.339),p(.841,2.035,1.838),p(-.841,2.035,1.838),seal,'',.905);
  B.quad(p(-.871,1.153,2.321),p(.871,1.153,2.321),p(.806,1.991,1.884),p(-.806,1.991,1.884),'#3b4a51','',.96);
  B.quad(p(-.813,1.652,2.077),p(.815,1.468,2.188),p(.804,1.924,1.929),p(-.804,1.953,1.909),'#5f686a','',.898);
  front.box(0,.237,-.006,1.851,.247,.097,'#726e63');
  front.box(0,.5,-.037,1.215,.32,.151,'#35373a');
  front.box(0,.389,.053,.51,.122,.016,'#d4cfbe');
  front.box(0,.776,.06,1.225,.046,.069,'#9b9d91');
  for(let j=-11;j<=11;j++)front.plane(j*.048,.534,.053,.018,.244,'#989897');
  for(const d of [-1,1]){
    const x=d*.427;
    B.rod(p(x+.31,1.108,2.364),p(x-.16,1.263,2.284),.016,rubber,4);
    B.rod(p(x-.374,1.248,2.302),p(x+.21,1.272,2.29),.014,rubber,4);
    dokLight(B,front,d*.749,.497,.026,.29,.317,.057,'#c6c4ac');
    front.box(d*.859,.691,.033,.074,.124,.038,'#bf6d33');
    rear.box(x,.359,.009,.837,1.917,.067,'#835f34');
    rear.box(x,.367,.046,.803,1.874,.037,'#c79853');
    dokLight(B,rear,x,1.192,.076,.712,.759,.057,'#423e37');
    dokLight(B,rear,x,1.227,.08,.659,.683,.043,'#534f4a');
    rear.box(d*.898,.539,.008,.102,.592,.073,'#6c2d26');
    for(let j=0;j<3;j++)
      rear.plane(d*.898,.571+j*.175,.049,.079,.128,['#922b1e','#cbc3af','#c26925'][j]);
    if(q)for(const y of [.611,1.993])rear.box(d*.844,y,.071,.104,.041,.046,'#7f785f');
  }
  rear.box(-.065,.97,.072,.054,.136,.047,'#423c2c');
  rear.box(.434,.448,.069,.535,.123,.02,'#a7a08a');
  rear.box(0,.246,.01,1.946,.154,.174,'#6f695c');
  if(q)for(const d of [-1,1])rear.plane(d*.709,.289,.099,.149,.04,'#922b22');
}

function drawDokPineSedan(B,F,o,q){
  const silver=o.color,chrome='#c5cbce',trim='#666866',black='#25292b',glass='#354248';
  const {p,box}=F,wi=.93;
  const profile=[
    [-2.471,.801,.639,.696,.776],[-2.401,.875,.713,.777,.838],
    [-2.167,.911,.754,.804,.861],[-1.691,.922,.806,.822,.881],
    [-1.374,.924,.83,.816,.846],[1.142,.917,.787,.81,.808],
    [1.759,.912,.753,.823,.782],[2.143,.901,.669,.79,.702],
    [2.361,.862,.608,.772,.649],[2.47,.76,.568,.697,.589]
  ];
  dokTransportShell(B,F,q,o,.325,.094,profile);
  const canopy=[[-1.76,.811,.925],[-1.355,.758,1.175],[-1.06,.711,1.331],
    [-.842,.692,1.396],[-.387,.685,1.425],[.216,.686,1.395],[.444,.718,1.309],
    [1.172,.819,.874]];
  const roof=(k,s,r=1)=>p(s*k[1]*r,k[2]+.025*(1-r*r),k[0]);
  const faces=[[-1.716,.858,.914],[-1.191,.862,.903],[-.35,.865,.857],
    [.347,.85,.835],[1.133,.822,.834]];
  for(let i=1;i<canopy.length;i++){
    const a=canopy[i-1],b=canopy[i],m=i<3||i>6;
    for(const s of [-1,1]){
      B.quad(roof(a,s),roof(b,s),roof(b,s,0),roof(a,s,0),m?'#35434b':silver,'',m?.941:1.101);
      if(i<4||i>5)B.rod(roof(a,s),roof(b,s),i>5?.047:.055,silver,5);
      if(q&&m)B.rod(roof(a,s,.92),roof(b,s,.92),.011,black,4);
    }
  }
  for(const s of [-1,1]){
    const f=dokFace(B,F,s*wi,0,s*Math.PI/2);
    const top=(j,r)=>roof(canopy[j],s,r);
    const belt=j=>roof(faces[j],s,1);
    // Swept C pillar, trimmed glazing and black centre pillar.
    B.quad(top(0),top(1),belt(1),belt(0),silver,'',.985);
    B.tri(top(1),top(2),belt(1),silver,.982);
    for(let i=0;i<4;i++){
      const colour=i===0?silver:i<3?'#29343b':'#414d54';
      B.quad(belt(i),belt(i+1),top(i+3),top(i+2),colour,'',.924);
      B.rod(top(i+2),top(i+3),.028,silver,5);
      B.rod(belt(i),belt(i+1),.018,chrome,4);
      B.quad(belt(i),belt(i+1),p(s*.893,.763,faces[i+1][0]),p(s*.893,.763,faces[i][0]),silver,'',1.058);
    }
    B.tri(belt(4),top(6),top(7),glass,.938);
    B.rod(top(3),belt(1),.027,black,5);
    B.rod(top(4),belt(2),.034,black,5);
    B.rod(top(6),belt(4),.017,black,4);
    f.plane(.007,.217,.001,2.053,.052,'#7c8389');
    f.plane(.012,.332,.004,2.021,.031,'#c7c9c7');
    if(q){
      for(const z of [-1.001,-.361,1.004])f.plane(-s*z,.265,.001,.012,.421,'#777a79');
      for(const z of [-1.019,-.181]){
        f.box(-s*z,.679,-.006,.189,.044,.023,'#626568');
        f.box(-s*z,.703,.012,.175,.038,.024,chrome);
      }
    }
    box(s*.925,.87,.882,.248,.096,.178,silver);
    box(s*.926,.868,.79,.202,.084,.013,'#526169');
    box(s*.936,.931,.945,.186,.018,.062,'#e1ddc2');
  }
  // Sunroof on the shallow arc, just behind the windscreen.
  const skylight=(x,z)=>p(x,1.459-(z+.381)*.025-x*x*.061,z);
  for(const [w,r,t,c]of [[.467,-.367,.253,trim],[.44,-.347,.227,'#26363e']]){
    const v=c===trim?0:.006,u=(x,z)=>{const a=skylight(x,z);a[1]+=v;return a};
    B.quad(u(-w,r),u(w,r),u(w,t),u(-w,t),c,'',1.056);
  }
  const front=dokFace(B,F,0,2.47),rear=dokFace(B,F,0,-2.47,Math.PI);
  front.box(0,.239,-.027,1.628,.179,.137,silver);
  front.box(0,.397,.012,.867,.292,.061,chrome);
  front.plane(0,.416,.046,.823,.249,black);
  for(let i=0;i<5;i++)front.plane(0,.441+i*.049,.05,.801,.012,chrome);
  front.box(0,.411,.052,.025,.253,.023,chrome);
  front.box(0,.246,.052,.512,.123,.023,'#d7d6ca');
  rear.box(0,.224,-.017,1.654,.221,.112,silver);
  rear.box(0,.487,.012,.584,.174,.031,trim);
  rear.box(0,.505,.027,.497,.116,.018,'#d1cebd');
  rear.box(0,.676,.031,1.019,.032,.029,chrome);
  for(const d of [-1,1]){
    dokLight(B,front,d*.623,.461,.021,.347,.214,.079,trim);
    dokLight(B,front,d*.623,.482,.026,.316,.171,.069,'#abb8c0');
    front.disk(d*.551,.571,.032,.071,'#d5d8ca',1.064,12);
    front.disk(d*.684,.558,.034,.054,'#dad8cd',1.087,11);
    dokLight(B,front,d*.563,.267,.05,.237,.067,.028,black);
    front.disk(d*.646,.301,.055,.024,'#cbcfc2',.932,7);
    dokLight(B,rear,d*.582,.467,.011,.429,.229,.056,'#8e2924');
    rear.plane(d*.582,.557,.019,.395,.039,'#d1c9b0');
    if(q){
      B.rod(p(d*.683,.881,1.161),p(d*.792,.743,2.084),.009,'#939da4',4);
      box(d*.713,.161,-2.49,.128,.052,.069,'#3b3c39');
    }
  }
}

function detailDokForecourt({put,car,item,point,rand}){
  const half=Math.PI*.5;
  const post=(type,b,t,a,w=.156,d=w,extra={})=>item('Kiosk'+type,b,t,a,{step:w,fenceWidth:d,...extra});
  // Open the gap just beyond the bend. The paved lane connects to the
  // muddy yard on the near side of the open gates.
  const gate=[-94.545,638.076,.157];
  const [b,t,a]=gate,c=Math.cos(a),s=Math.sin(a);
  for(const d of [-1,1]){
    post('Support',b+4.076*d*s,t-4.076*d*c,half-a,1.976,.105);
    post('Support',b+3.095*d*s-1.487*c,t-3.095*d*c-1.487*s,-a,3.073,.092);
  }
  item('KioskGate',b,t,half-a,{skipBlock:true});
  post('Forge',-35.996,659.544,2.184,.173);
  const pier=(x,z,X,Z,n,h,H=h)=>{
    const l=Math.hypot(X-x,Z-z),a=Math.atan2(z-Z,X-x);
    for(let i=0;i<n;i++){
      const u=(i+.5)/n;
      post('Wall',x+(X-x)*u,z+(Z-z)*u,a,l/n,.324,
        {height:i===0?H:h,slot:i,limit:n});
    }
  };
  pier(-37.088,661.461,-37.261,671.281,3,2.073,2.22);
  pier(-37.088,661.461,-48.537,661.992,4,1.547,1.751);
  const wires=[[-35.916,669.774],[-35.176,698.398],[-34.686,728.916]];
  for(const [j,[x,z]]of wires.entries()){
    post('Lines',x,z,.035,.211,.218,
      {brace:j===0,next:wires[j+1]?point(...wires[j+1]):null});
  }
  post('Support',-35.94,672.147,.022,.253,.316);
  post('BackLight',-84.839,644.129,Math.PI,.185,.182);
  post('Pipe',-46.615,659.954,.121,.133);
  // Only the parked pair behind the gate can be resolved across views.
  car(-105.671,646.675,Math.PI-.091,'#deddd1','sleeper',
    {dokParked:true,l:18.97,w:2.51,h:3.98});
  car(-118.236,631.988,Math.PI+.082,'#deddd8','semi',{dokParked:true,plainWhite:true});
  const bush=(x,z,height)=>put('bush',x,z,rand()*6.28,
    {height,wild:true,bor:true,pineLane:true,meshSeat:true});
  const tree=(x,z,h,style)=>put('tree',x,z,rand()*6.28,
    {height:h,wild:true,bank:true,meshSeat:true,...style});
  for(const [x,z,height,style]of [
    [-41.777,629.273,5.046,{lean:.788}],[-44.066,629.837,6.426,{lean:-.835}],
    [-45.173,632.469,4.749,{}],[-50.378,631.335,8.884,{}],
    [-55.73,630.522,10.96,{lean:.169}],[-62.769,626.386,11.38,{}],
    [-66.791,628.646,14.18,{lean:.751}],[-71.941,626.618,12.436,{}],
    [-76.735,593.121,8.347,{}],[-88.117,643.436,13.43,{}],
    [-37.937,665.387,4.484,{lean:1.04}]
  ])tree(x,z,height,style);
  for(const [x,z,h]of [[-40.843,628.122,3.227],[-41.024,630.394,3.538],[-42.55,630.275,3.741],
    [-42.061,633.412,2.795],[-44.165,633.081,3.175],[-46.031,632.397,2.952],
    [-47.981,631.523,3.973],[-53.871,632.643,3.337],[-56.22,632.21,3.448],
    [-61.52,629.211,3.495],[-64.858,628.167,3.187],[-72.392,629.005,3.693],
    [-74.212,622.338,2.189],[-73.181,621.836,2.48],[-74.125,621.314,2.155],
    [-39.802,660.523,1.033],[-41.677,660.657,.785],[-42.711,660.522,.985],
    [-47.083,661.227,1.054],[-87.851,644.023,3.533],[-49.121,633.053,3.395]])
    bush(x,z,h);
  // Keep the taller poplars in the gallery between the two low halls.
  for(const [x,z,h]of [[-60.113,679.989,16.331],[-59.431,683.227,16.991],
    [-54.054,685.209,14.61],[-53.973,702.36,17.989],[-55.917,699.642,17.51],
    [-55.337,714.709,14.486],[-60.014,722.547,13.132],[-86.901,660.876,12.736]]){
    put('poplar',x,z,rand()*6.28,{height:h,meshSeat:true});
  }
  for(let i=0;i<34;i++){
    const x=-49.026-i*1.162,z=658.356-.437*i-rand()*.598;
    if(i%5!==3)bush(x,z,.648+rand()*1.484);
  }
  for(let i=0;i<20;i++){
    const t=663.581+i*2.995;
    put('titWestShishWeeds',-36.533-(t-663)*.023,t,half+.022,
      {step:2.951,depth:.815,height:.136+rand()*.283,skipBlock:true,meshSeat:true});
  }
  // Opposite the kiosk two parallel rows thin out around the lodge.
  // Leave the path to the painted crossing clear of every trunk.
  for(let i=0;i<29;i++){
    for(let j=0;j<6;j++){
      const z=610.162+i*3.939+rand()*2.13;
      const x=-21.558+j*4.34+rand()*2.668+.041*(z-610);
      const walking=z<618.24?-15.04+(618.24-z)*.586:
        z<663.52?-15.04+(z-618.24)*.0305:z<688.78?-13.66:-13.55+(z-688.78)*.026;
      const diagonal=650.312+1.231*(x+24.39),fork=688.794+1.506*(x+13.55);
      const clearing=Math.abs(x-walking)<1.517||Math.abs(z-diagonal)<2.132&&x<-12||
        x>=-14.822&&Math.abs(z-fork)<2.25||
        Math.abs(z-639.165-.238*x)<1.92&&x> -15.377||
        z<618.23&&Math.abs(z-611.864-.55*(x+17.73))<1.6||
        z>682&&j===0||z>693&&x> -8.513||x>2.733&&z<665.788;
      if(clearing||j===3&&i%4===2||j<3&&i%9===6)continue;
      tree(x,z,12.676+rand()*8.581,{pine:!(i%9===3&&j===0),bank:false,bor:true,
        width:.197+rand()*.212,lean:rand()*1.891-.878});
      if(j>2&&(i+j)%11===0&&z>652)bush(x+.528,z+.576,1.806+rand()*1.791);
    }
  }
  for(const [x,z,h]of [[-17.006,685.252,7.636],[-18.221,678.331,8.463],
    [-15.696,679.621,9.522],[-17.816,673.361,12.395],[-9.474,709.554,8.631],
    [-1.017,697.256,12.745],[-7.867,700.779,7.643],[-17.735,721.159,7.191]]){
    tree(x,z,h,{pine:z<690,bank:false,bor:true,lean:rand()*1.844-.843});
  }
}

function drawDokKioskBuilding(B,world,h,q){
  const {F,width:W}=dokBuildingFrame(B,world,h,1,0);
  const D=Math.hypot(h.p[2]-h.p[4],h.p[3]-h.p[5]);
  if(h.id===-983)return dokSvetlana(B,F,W,D,q);
  if(h.id===-984)return drawDokForestLodge(B,F,W,D,q);
  if(h.id===-985)return drawDokGatehouse(B,dokFace(B,F,W/2,-D/2,Math.PI/2),D,W,q);
  if(h.id===-988)return drawDokLongWall(B,F,W,D,q);
  return drawDokSawshop(B,F,W,D,q,h.id===-987);
}

function drawDokForestLodge(B,F,W,D,q){
  const wall='#dad6c5',red='#863b33',H=3.617,trim='#51493c';
  const {left,right,back}=dokWalls(B,F,W,D,H,q,wall,'#827765',.469);
  dokRoof(B,right,D,W,H,2.77,q,{wall:'#ddd9c7',roof:'#8e897a',hip:2.182,port:.561,apron:.443});
  for(const [f,w]of [[F,W],[left,D],[right,D],[back,W]]){
    f.box(0,.424,.04,w+.09,.163,.098,red);
    f.box(0,3.389,.082,w+.143,.095,.193,trim);
    if(f!==F&&q){
      const count=f===back?9:4;
      for(let j=0;j<count;j++)
        dokSash(f,((j+.5)/count-.5)*(w-1.071),0,1.121,1.57,1.122,true);
    }
  }
  for(const x of [-5.205,-2.671,-.067,2.46,4.984]){
    dokSash(F,x,q,1.326,1.63,1.147,true);
    F.box(x,1.026,.111,1.668,.128,.189,'#74604b');
  }
  // Facing the house from the lane, the small porch is at the left.
  for(const [x,w,d,bright]of [[-8.653,4.127,1.736,false],[8.576,5.067,2.054,true]]){
    const deck=dokFace(B,F,x,d),color=bright?'#23779f':'#244c70',h=bright?1.528:1.482;
    deck.box(0,-1.481,-d/2,w,2.164,d,bright?red:'#614f42');
    for(const f of [deck,dokFace(B,deck,w*.5,-d/2,Math.PI/2),dokFace(B,deck,-w*.5,-d/2,-Math.PI/2)]){
      const width=f===deck?w:d,N=Math.round(width/.584);
      f.box(0,.652,-.021,width,.906,.074,color);
      f.box(0,h,-.024,width,1.284,.084,bright?'#dce2d2':'#dbc89b');
      for(let j=0;j<N;j++){
        const u=(j+.5-N/2)*width/N;
        f.plane(u,h+.044,.026,width/N-.046,1.178,'#3b4544');
        f.plane(u,h+.309,.031,width/N,.041,bright?'#dedac8':'#ebc975');
        f.plane(u,h+.813,.031,width/N,.043,bright?'#ede7d4':'#e9c370');
      }
      f.box(0,.586,.02,width+.086,.085,.141,bright?'#235883':'#493e2b');
      f.box(0,h-.065,.031,width+.059,.098,.103,bright?'#217399':'#cfac59');
      if(q)for(let j=0;j<7;j++)f.plane(0,.684+j*.116,.024,width,.014,bright?'#174b7b':'#1b364c');
    }
    dokSlope(B,deck,w,d,2.845,.438,q,bright?'#777a70':'#60859b','#c4c0af');
    if(!bright){
      deck.box(.393,.349,.043,1.045,2.374,.066,'#594634');
      deck.box(.393,.399,.089,.908,2.294,.047,'#275782');
      deck.plane(.39,1.554,.121,.706,.926,'#33444d');
      deck.box(.753,1.366,.122,.059,.139,.034,'#c7af84');
      for(let i=0;i<3;i++)deck.box(.384,-.416,.25+i*.283,1.643,.761-i*.136,.288,'#8a826f');
    }
  }
}

function drawDokGatehouse(B,F,W,D,q){
  const {right,left,back}=dokWalls(B,F,W,D,6.097,q,'#c09d81','#7d604a',.203);
  const {box,plane}=F;
  for(const [f,w]of [[F,W],[left,D],[right,D],[back,W]]){
    f.box(0,6.019,.044,w+.243,.141,.184,'#554739');
    f.box(0,3.026,.041,w+.052,.107,.076,'#ac8c75');
    if(f!==F){
      for(const x of [-3.996,-1.229,1.267,3.987])for(const y of [.868,3.859])
        dokSash(f,x,0,1.214,1.449,y,true);
    }
  }
  box(0,6.085,-D/2,W+.167,.102,D+.187,'#736757');
  // The ground floor strip cladding stops at the single metal door.
  for(let i=0;i<13;i++)
    box(1.098,.031+.219*i,.046,W-2.202,.222,.086,
      ['#b2aa95','#a39983','#c6bdab','#d6d1bf','#897e6c','#9e9a8f'][i%6]);
  box(1.113,2.866,.104,W-2.176,.214,.42,'#6a665b');
  for(const x of [-4.939,-2.499,.176,2.81,5.016]){
    dokSash(F,x,q,1.328,1.583,3.766,true);
    if(x< -3)continue;
    if(x===.176){
      box(x,-.203,.126,1.126,2.483,.096,'#57504c');
      plane(x,.014,.181,1.023,2.184,'#51534f');
      box(x-.322,1.023,.211,.092,.04,.063,'#877f6a');
      continue;
    }
    box(x,.731,.111,1.524,1.611,.07,'#706455');
    box(x,.789,.153,1.414,1.461,.064,'#ddd8c6');
    plane(x,.859,.193,1.254,1.342,'#3e4743');
    if(q)for(let j=0;j<8;j++)plane(x,.917+j*.157,.201,1.219,.027,'#978f7e');
  }
  dokMetalDoors(dokFace(B,F,-4.955,.118),3.466,3.396,'#95a298',q);
  const corner=dokFace(B,F,-W/2,-.231,-Math.PI/2);
  corner.box(0,1.077,.127,.393,.581,.221,'#274c75');
  corner.plane(0,1.54,.244,.268,.038,'#192b47');
  if(q)for(let j=0;j<16;j++){
    const x=-5.904+.756*j;
    plane(x,5.774-.137*Math.sin(j),.027,.058,.252+.134*Math.sin(j),'#a78772');
  }
}

function drawDokSawshop(B,F,W,D,q,far){
  const height=far?3.215:3.734,rise=far?2.266:2.819;
  const color=far?'#c3c0ae':'#d7d4c7',sil='#a6a496';
  const {left}=dokWalls(B,F,W,D,height,q,color,'#827969',.216);
  dokRoof(B,left,D,W,height,rise,q,{wall:color,roof:far?'#767265':'#655f56',port:.24,apron:.243});
  if(!far){
    const gable=left;
    dokBlockwork(gable,D,height,.288,.107,q?1:0,'#c7c4b8','#a6a393');
    for(const u of [-1.298,1.298]){
      gable.box(u,height+.759,.013,.533,.626,.024,'#3d362e');
      gable.disk(u,height+1.385,.033,.267,'#322e28',.783,12);
      if(q)for(let j=0;j<9;j++){
        const a=j*.3927,b=a+.367;
        const pt=(a,r)=>gable.p(u+Math.cos(a)*r,height+1.385+Math.sin(a)*r,.044);
        B.quad(pt(a,.268),pt(a,.346),pt(b,.346),pt(b,.268),'#afa995','',1);
      }
    }
    gable.box(0,height+.281,.047,.348,.33,.109,'#40362c');
    if(q)for(let j=0;j<3;j++)
      B.rod(gable.p(0,height+.307,.067),gable.p(j*.05-.903,3.621+j*.189,.043),.02,'#3f3933',5);
    // Yellow overhead pipe turns at the whitewashed gable.
    B.rod(gable.p(-D*.5,3.158,.233),gable.p(2.84,3.158,.233),.042,'#d3a73c',6);
    B.rod(gable.p(2.84,3.158,.233),gable.p(2.847,1.397,.23),.046,'#c49b35',6);
  }
  F.box(0,height-.166,.066,W+.204,.138,.222,'#776f60');
  const panes=far?[13.453,10.172,5.661,1.438,-2.33,-5.85,-10.451,-13.481]:
    [6.821,4.537,2.295,.184,-1.938,-4.086,-6.461];
  for(const [i,x]of panes.entries()){
    const low=far&&i<4,base=low?1.065:.53,h=low?1.086:far?1.881:2.207,w=far?1.166:1.421;
    F.box(x,base-.093,.031,w+.187,h+.143,.051,'#aba796');
    F.box(x,base-.025,.071,w+.057,h+.073,.027,'#445348');
    F.plane(x,base,.09,w-.066,h,'#384240');
    for(let j=1;j<4;j++)F.plane(x+w*(j/4-.5),base,.096,.033,h,'#777c6e');
    for(let j=1;j<4;j++)F.plane(x,base+j*h/4,.099,w,.031,'#686d61');
    if(q&&!low){
      // Crossed ironwork set a few centimetres ahead of the glass.
      for(let d=-1;d<=1;d+=2){
        B.rod(F.p(x+d*w*.496,base,.136),F.p(x-d*w*.496,base+h,.136),.014,'#785841',4);
        for(let j=1;j<4;j++){
          const u=j/4;
          B.rod(F.p(x+d*w*(.5-u),base,.137),F.p(x+d*w*.5,base+u*h,.137),.01,'#554e3e',4);
          B.rod(F.p(x-d*w*(.5-u),base+h,.137),F.p(x-d*w*.5,base+(1-u)*h,.137),.01,'#584c3e',4);
        }
      }
    }
    F.box(x,base-.122,.084,w+.216,.074,.226,sil);
  }
  if(far){
    F.box(15.775,-.278,.094,1.081,2.597,.096,'#356174');
    F.box(15.771,.117,.148,.929,2.104,.056,'#357991');
    F.post(15.056,-.164,.183,.16,3.146,'#326c80',.129,9);
    for(const y of [1.451,2.992])F.box(15.056,y,.121,.332,.05,.403,'#494c40');
  }
}

function drawDokLongWall(B,F,W,D,q){
  // The front runs downhill. Reproduce the step between two roofs,
  // letting the plinth continue down to the actual terrain at both ends.
  const n=2,w=W/2;
  for(let j=0;j<n;j++){
    const k=j===0,h=k?2.878:3.164;
    const f=dokFace(B,F,(j-.5)*w,0);
    const {right,left}=dokWalls(B,f,w,D,h,q,'#d1cfc3','#a19a8b',.139);
    dokRoof(B,right,D,w,h,2.481,q?1:0,{wall:'#59493a',roof:k?'#625f55':'#6a655b',port:.216,apron:.218});
    const g=k?left:right;
    const strip=D*.5;
    for(let i=-16;i<=16;i++){
      const x=strip*i/16,y=2.443*(1-Math.abs(x)/strip);
      if(y>.042)g.box(x,h,.033,strip/16-.013,y,.047,i%3?'#5c4c3b':'#443a30');
    }
    if(!q)continue;
    g.box(0,h+.062,.074,D+.108,.155,.076,'#2c271f');
    // Exposed brick only at the far end. Elsewhere the render runs
    // almost to the ground, with fine dark streaks and a flaking foot.
    if(k){
      const length=6.639;
      dokBlockwork(f,length,h,.269,.104,q,'#dcd7ca','#b3ac9d',-w*.5+length/2);
      f.box(-w*.5+length,-.312,.067,.298,h+.449,.108,'#dbd6ca');
      f.box(-w*.5+length,h-.087,.05,.383,.098,.32,'#443933');
    }
    for(let i=0;i<168;i++){
      const x=.5*w-w*(i+.359)/168,d=(Math.sin(i*107.118)*.5+.5);
      if(k&&x< -w/2+6.85)continue;
      const y=.21+.517*d;
      f.plane(x,-.411,.019,.182,.489+y,['#b1aa9c','#c9c4b5','#bcb7aa','#c3bdad'][i%4]);
      if(q>1)f.plane(x+.054,y-.09,.021,.011,.233+d*.423,'#aca899');
    }
    for(const x of [-8.611,3.717,8.604]){
      f.plane(x,.235,.034,1.719,.062,'#979382');
      f.plane(x+.69,.247,.037,.155,.247,'#6e6a62');
    }
    for(let i=0;i<73;i++){
      const x=w*(.5-(i+.528)/73);
      const z=1.414+.904*Math.sin(i*4.76),s=(i%3)*.131+.164;
      const pt=(u,v)=>f.p(x+u,h+v*4.962/D+.046,-v);
      B.quad(pt(-s,.854*z),pt(.672*s,z),pt(.381*s,z+.147),pt(-s,z+.058),
        i%2?'#727048':'#666848','',.989);
    }
  }
}

function drawDokKioskProp(B,F,o,q,world,k){
  const {p,plane,box,post}=F,w=o.step;
  const steel='#625c50',pipe='#e0b147';
  const worldPoint=(b,t,h=0)=>{
    const [x,z]=dokPoint(b,t);return [x,world.surface(x,z)+h,z];
  };
  if(k==='Relief')return drawDokCourt(B,F,q);
  if(k==='Screen')return dokCourtScreen(B,F,o,q);
  if(k==='Support')return; // contact outlines for the shop and gate
  if(k==='Kerb'){
    const n=Math.max(1,Math.round(w/.959));
    const pt=(u,v,h=0)=>{
      const [x,,z]=p(u,0,v);
      return [x,world.surface(x,z)+h,z];
    };
    for(let i=0;i<n;i++){
      const l=w*(i/n-.5),r=l+w/n-.009;
      B.quad(pt(l,-.081,.059),pt(r,-.081,.059),pt(r,.081,.059),pt(l,.081,.059),
        ['#aaa397','#aaa394','#d9d4c6','#a29c8f'][i%4],'',1.054);
      for(const d of [-.081,.081]){
        B.quad(pt(l,d,-.161),pt(r,d,-.161),pt(r,d,.061),pt(l,d,.061),'#958d80','',.797);
      }
    }
  }else if(k==='Board'){
    for(const s of [-1,1])box(s*.869,-.142,0,.051,2.351,.061,'#7b8986');
    box(0,1.012,0,1.827,1.088,.072,'#888884');
    plane(0,1.044,.042,1.781,1.042,'white','dokBoard',.993);
    B.quad(p(-1.047,2.178,-.136),p(1.047,2.178,-.136),
      p(1.047,2.062,.279),p(-1.047,2.062,.279),'#a6aaa5','',1.113);
    box(0,2.01,.279,2.097,.058,.022,'#75746b');
    if(q)for(const d of [-1,1])B.rod(p(d*.87,1.898,.057),p(d*.87,2.089,.188),.017,steel,4);
  }else if(k==='Bed'){
    // Willow rods alternate in front of and behind the stakes.
    const n=19;
    box(0,-.116,0,w,.293,1.122,'#443424');
    for(let j=0;j<=n;j++){
      const x=w*(j/n-.5),k=j%2?1:-1;
      post(x,-.073,.552,.022,.622+.081*Math.sin(j),steel,.018,5);
      if(j===0)continue;
      for(let i=0;i<(q?8:4);i++){
        const d=(i%2?.026:-.026)*k;
        const y=.051+i*(q?.056:.112),r=q?.023:.048;
        B.rod(p(x-w/n,y,.552+d),p(x,y+.005,.552-d),r,i%3?'#765237':'#503c28',4);
      }
    }
    for(let j=0;j<14;j++){
      const x=w*(.073+j*.067-.5),h=.782+.684*Math.cos(j*2.661)**2,z=.151*Math.cos(j);
      B.rod(p(x,.161,z),p(x,h,z),.029,j%3?'#66503d':'#863a32',5,.012);
      for(let i=0;i<(q?10:4);i++){
        const a=i*2.47+j*.751,y=h*(.378+i*(q?.066:.136)),L=.263+.118*Math.cos(i);
        const pt=(u,v,d)=>p(x+u*Math.cos(a)-v*Math.sin(a),y+d,z+v*Math.cos(a)+u*Math.sin(a));
        const l=pt(0,0,0),r=pt(L*1.12,0,.047),tip=pt(L*.492,0,.154);
        const c=['#616139','#4c582e','#665237','#654432','#3f5227'][i%5];
        for(const s of [-1,1]){
          const u=pt(L*.544,.158*s,.117);
          B.tri(l,u,tip,c,.957);B.tri(u,tip,r,c,.784);
          if(q)B.tri(tip,u,pt(.369*L,.224*s,.099),c,.831);
        }
      }
      if(q&&j%3===0)B.rod(p(x,h,z),p(x,h+.173,z),.069,'#8e3f33',6,.017);
    }
  }else if(k==='Stake'){
    box(0,-.19,0,.091,2.997,.092,'#b49556');
    box(0,2.236,.054,.689,.72,.066,'#af934e');
    plane(0,2.268,.091,.636,.657,'#d9b560');
    if(q)for(const d of [-1,1]){
      box(d*.259,2.254,-.021,.031,.632,.058,'#89643a');
      plane(d*.199,2.316,.099,.022,.577,'#746340');
    }
  }else if(k==='Zebra'){
    post(0,-.173,0,.038,2.821,'#7f807b',.033);
    box(0,2.034,0,.695,.69,.041,'#918f83');
    plane(0,2.046,.028,.668,.668,'white','cross',1.042);
    const back=dokFace(B,F,0,0,Math.PI);
    back.plane(0,2.046,.028,.668,.668,'white','cross',1.042);
  }else if(k==='Ad'){
    if(!q)return;
    const f=dokFace(B,F,-.139,0,-Math.PI/2);
    f.plane(0,1.251,0,.198,.29,'#dfdfcd');
    for(let j=0;j<3;j++)f.plane(0,1.284+.065*j,.006,.097,.025,'#574d40');
    if(o.dokStopLamp===5)return;
    for(const d of [-1,1]){
      const side=dokFace(B,F,0,d*.119,d>0?0:Math.PI);
      side.box(.034,3.713,.033,.338,.682,.034,'#c7c1ac');
      side.plane(.034,3.733,.057,.313,.068,'#284576');
      if(d<0){
        side.plane(.032,3.857,.057,.287,.298,'#2c597d');
        side.plane(.029,4.217,.058,.214,.092,'#cfb751');
      }
    }
  }else if(k==='Drop'||k==='BackLight'||k==='Lines'){
    const front=k==='Drop',lamp=front||k==='BackLight';
    const color=k==='BackLight'?'#51463a':'#827969';
    post(0,-.138,0,.133,1.587,k==='BackLight'?color:'#d8d6c6',.121,8);
    post(0,1.446,0,.122,6.928,color,.089,8);
    if(o.brace){
      B.rod(p(0,7.286,0),p(.035,1.47,1.98),.094,color,6,.138);
      B.rod(p(.035,1.491,1.98),p(.055,-.211,2.52),.138,'#dfdbc9',6,.146);
      box(0,7.153,0,.311,.097,.284,'#352f25');
    }
    if(lamp){
      B.rod(p(0,7.773,0),p(.327,8.489,0),.041,steel,6);
      B.rod(p(.327,8.489,0),p(1.411,8.81,0),.036,steel,6);
      box(1.467,8.744,0,.511,.13,.175,'#5b5c5b');
      box(1.476,8.682,0,.476,.066,.164,'#d6d5bd');
    }
    for(let j=0;j<3;j++){
      const y=6.911+j*.487;
      box(0,y,-.021,.411,.036,.076,steel);
      post(.141,y,-.025,.049,.099,'#3f3930');
      if(front){
        B.wire(p(.141,y+.057,-.016),worldPoint(-23.31,643.09,y+.064),.583+.092*j,.014,'#433c32',q?9:5);
        if(!j)B.wire(p(.139,y,-.019),worldPoint(-40.41,624.248,2.761),.661,.017,'#3d362e',q?9:5);
      }else if(k==='BackLight'){
        if(j<2)B.wire(p(.129,y,-.017),worldPoint(-90.766,632.289,4.99+j*.297),.614,.014,'#382f2a',q?8:4);
      }else if(o.next){
        const [x,z]=o.next;
        B.wire(p(.141,y+.059,-.015),[x,world.surface(x,z)+y+.059,z],.711,.014,'#3d352c',q?12:5);
      }
    }
    if(o.brace)for(let j=0;j<2;j++)
      B.wire(p(0,7.606+j*.426,0),worldPoint(-47.42,659.962,4.022+j*.239),.556,.013,'#352f27',q?9:4);
  }else if(k==='Wall'){
    const H=o.height;
    box(0,-.571,0,w+.022,H+.571,.316,'#c9c6b8');
    const f=dokFace(B,F,0,-.158,Math.PI);
    dokBlockwork(f,w,H,.262,.093,q?1:0,'#d8d6c9','#aca595');
    box(0,H,0,w+.007,.136,.389,'#b9b6aa');
    for(const d of [-1,1]){
      if(d>0&&o.slot<o.limit-1)continue;
      box(d*w/2,-.55,0,.4,H+.911,.419,'#d1cdbf');
      box(d*w/2,H+.339,0,.449,.102,.456,'#939182');
      box(d*w/2,H+.442,0,.474,.048,.5,'#c6c1ae');
    }
    if(q){
      for(let j=0;j<8;j++){
        const x=(j/8-.5)*w;
        f.plane(x,.059+.041*Math.cos(j),.02,.185,.126,'#a9a08c');
        if(o.slot===1&&j<5)f.plane(x,.126,.024,.213,.071,'#91573c');
      }
      for(let j=0;j<w/.157;j++)f.plane(-w/2+.157*j,H,.044,.013,.124,'#847e70');
    }
  }else if(k==='Forge'){
    post(0,-.174,0,.089,5.463,'#554532',.071,7);
    box(0,2.137,.084,1.322,.704,.053,'#583326');
    plane(0,2.148,.115,1.302,.679,'white','dokForge',1.098);
    for(let j=0;j<4;j++)box(0,3.581+.216*j,.081,1.618,.201,.066,
      j===0?'#423e2d':j===1?'#5c5a41':'#3e4538');
    if(q)for(const u of [-.537,.031,.571])box(u,3.579,.133,.037,.847,.045,'#3c3323');
  }else if(k==='Pipe'){
    post(0,-.175,0,.058,3.48,pipe,.063);
    B.rod(p(0,3.31,0),worldPoint(-50.231,670.219,3.363),.052,pipe,6);
  }else if(k==='Gate'){
    const metal='#6e796f',wall='#969f8f';
    box(0,4.362,0,9.614,.091,.067,metal);
    for(const s of [-1,1]){
      box(s*3.114,-.328,0,.152,4.89,.161,metal);
      box(s*4.226,-.168,0,2.207,2.756,.123,wall);
      box(s*4.189,2.598,0,2.194,.058,.157,steel);
      const leaf=dokFace(B,F,s*3.12,-1.509,-Math.PI/2);
      leaf.box(0,.134,0,3.048,2.447,.101,'#778478');
      for(const y of [.186,1.32,2.501])leaf.box(0,y,.048,3.112,.058,.076,'#545d54');
      if(q)for(let j=0;j<16;j++){
        plane(s*3.316+s*.121*j,.117,.072,.022,2.414,'#7d8778');
        leaf.box(j*.182-1.42,.156,.014,.026,2.419,.091,'#727f76');
      }
    }
    // A weathered old board on the left. No business status or
    // opening hours are inferred from the lettering.
    box(-4.787,3.058,0,3.403,1.173,.096,'#484b33');
    plane(-4.787,3.117,.067,3.314,1.058,'white','dokFactory',1.062);
    box(4.426,1.509,.082,1.413,1.127,.075,'#cccaba');
    plane(4.426,1.596,.129,1.331,.931,'#394143');
    box(4.435,2.782,.04,1.951,.396,.211,'#345278');
    if(q)for(let j=0;j<8;j++)plane(3.679+j*.202,2.906,.153,.127,.146,'#d2d3b4');
    box(5.015,1.041,.118,.334,.423,.204,'#29506d');
  }
}

function paintDokKiosk(g,q,{stroke,line,path,fill},tracks,dust,shale,ash,rand){
  g.save();
  g.lineJoin='round';g.lineCap='round';
  const brown=['#ab935f8c','#694a2978','#97724988','#64433297'];
  const grit=['#968477ac','#56483d7f','#828179ad','#5d5147b4'];
  const sand=['#c9ac85ad','#9f88668a','#8e6e52b9','#72503178'];
  const shoulder=(trail,w,c,p=grit,cnt=22)=>{
    stroke(trail,w,c);
    dust(trail,0,w+.341,p,cnt);
  };
  // Rutted shoulder on the forest side. Widen it only at the parked car.
  const pine=path(dokAxis,607.413,723.705,4.647);
  const bay=[[-25.156,607.171],[-24.162,611.381],[-24.336,616.742],
    [-24.035,622.641],[-25.119,627.897]];
  shoulder(pine,2.127,'#7e6a51a8',shale);
  shoulder(bay,2.51,'#826550c9',grit);
  tracks(pine,-.381,.486,'#4e443775');
  tracks(bay,.644,.281,'#4e453693');
  const foot=[[-15.04,618.234],[-13.66,663.534],[-13.569,688.774],[-12.978,710.959]];
  const trail=[[-24.393,650.316],[-21.876,652.579],[-18.441,657.115],[-13.647,663.52]];
  const lodge=[[-14.56,635.403],[-6.43,637.141],[3.73,639.951],[4.491,642.411]];
  const turn=[[-13.569,688.774],[-6.131,700.119],[4.561,716.111]];
  for(const [i,way]of [foot,trail,lodge,turn].entries()){
    shoulder(way,i?1.158:1.482,i?'#927455ab':'#806248cc',brown,25);
    stroke(way,i?.669:.823,'#9b7958b7',[1.233,.112,.873,.063,2.713,.123]);
    dust(way,0,1.923,brown,16);
  }
  // Beyond the last dirt junction the path changes to a light surfaced walk.
  const walk=[[-12.978,710.959],[-14.117,724.311]];
  stroke(walk,1.798,'#a9a495');
  stroke(walk,1.624,'#b3ada1');
  for(const s of [-1,1])tracks(walk,s*.78,.071,'#73675c8a');
  const fall=g.createLinearGradient(-24,666,6,666);
  for(const [d,c]of [[0,'#2d271900'],[.292,'#382b1b5b'],[.578,'#40291635'],[1,'#291e1100']])
    fall.addColorStop(d,c);
  // Overlapping soft bands avoid a hard cut through the pine litter.
  for(let i=0;i<5;i++){
    const t=601+2.993*i,u=719-5.831*i;
    g.globalAlpha=.191;
    fill([[-24,t],[6,t-5.931],[6,u],[-24,u-4.234]],fall);
  }
  g.globalAlpha=1;
  const needle=path(dokAxis,612.9,697.044,10.501);
  for(const [w,c]of [[4.921,'#4e351928'],[2.514,'#49351c30'],[1.141,'#4f351e36']])
    stroke(needle,w,c);
  dust(needle,0,9.984,brown,69);
  for(let i=0;i<4;i++){
    const t=613+i*22.705;
    dust([[-21+i*1.378,t],[-13+i,t+6.08],[-5.138,t+4.224],[3.642,t+10.98]],
      0,12.884,brown,38);
  }
  const mud=g.createLinearGradient(-33,601,-33,731);
  for(const [d,c]of [[0,'#6a594100'],[.076,'#706455c8'],[.263,'#817265c8'],
    [.381,'#67584ab1'],[.635,'#927658af'],[1,'#826c588d']])mud.addColorStop(d,c);
  const along=path(dokAxis,602.415,730.119,-4.913);
  shoulder(along,2.794,mud,grit,39);
  tracks(along,-.976,.301,'#59463579');
  tracks(along,.537,.263,'#4d403578');
  for(const s of [-1,1]){
    line(dokAxis,613.239,729.285,3.588*s,.198,'#342c2370',[.945,.031,3.331,.373,.172,.051]);
    line(dokAxis,619.523,726.411,3.039*s,.929,'#7f6d5f30');
    line(dokAxis,619.723,723.318,2.289*s,.071,'#5d524832',[.625,.084,.173,.546,1.36,.349]);
  }
  const deck=[...dokShopWalk,[-41.31,624.73],[-40.077,615.927],[-39.445,608.998],[-39.203,606.932]];
  fill(deck,'#9b9185');
  g.save();g.clip();
  if(q){
    g.translate(-36.618,604.563);g.rotate(-.033);
    for(let i=-25;i<3;i++)for(let j=0;j<126;j++){
      const b=i*.19,t=j*.267+(i%2?.131:0);
      g.fillStyle=['#a59a8b','#afa292','#ab9f8c','#aca295'][Math.floor(rand()*4)];
      g.fillRect(b+.011,t+.012,.174,.246);
    }
  }
  g.restore();
  stroke(dokShopWalk,.22,'#615c53');
  stroke(dokShopWalk,.14,'#b4b1a3');
  stroke([[-40.081,609.177],[-40.624,615.569]],1.127,'#443424');
  stroke([[-40.091,616.296],[-40.431,623.773]],.63,'#302d245e');
  for(const s of [-1,1])stroke([[-40.461,620.154+s*4.097],[-37.457,620.154+s*4.097]],.406,'#372a1f54');
  // Soft shadow under each canopy, not across the whole pavement.
  for(const s of [-1,1])for(let i=0;i<5;i++){
    const t=620.105+s*2.888;
    stroke([[-40.028,t],[-38.434+i*.192,t+.166]],2.212+.1*i,'#241e1615');
    stroke([[-39.904,t-.941],[-39.796,t+1.013]],.51+.068*i,'#271d1810');
  }
  // Wide opening by the crossing. The lighter concrete slabs form a
  // narrower strip on the left of the patched asphalt and gravel.
  const yard=[[-32.61,635.578],[-37.879,638.036],[-48.252,635.549],[-67.191,631.091],
    [-76.598,630.691],[-93.949,632.462],[-97.213,642.519],[-70.131,649.261],
    [-56.531,652.881],[-44.563,656.311],[-35.017,660.826],[-32.451,665.043]];
  fill(yard,'#827d74');
  const drive=[[-32.307,652.363],[-42.528,648.905],[-66.715,642.891],
    [-81.472,639.695],[-94.646,638.189],[-100.971,636.785],[-115.486,633.813]];
  const splay=[[-32.731,643.135],[-39.442,643.884],[-52.248,641.588],
    [-69.994,637.066],[-80.185,635.543]];
  shoulder(splay,8.314,'#6f6963cb',ash,72);
  shoulder(drive,5.683,'#817b74d3',grit,46);
  const behind=[[-72.177,588.109],[-79.093,628.889],[-81.467,639.693]];
  for(const s of [-1,1]){
    tracks(behind,s*.827,.648,'#72583983');
    tracks(drive,s*.804,.594,'#433e365b');
    tracks(splay,s*.704,.353,'#493b335a');
  }
  const slabs=(x,v)=>[x,653.627+.2349*(x+29.278)+v];
  for(let i=0;i<12;i++){
    const x=-33.141-i*4.951,y=x-4.931;
    for(let j=0;j<2;j++){
      const l=-1.582+j*1.699,r=l+1.653;
      const pts=[slabs(x,l),slabs(y,l),slabs(y,r),slabs(x,r)];
      fill(pts,['#a69c8d','#aaa195','#a69e8f'][(i+j)%3]);
      stroke([...pts,pts[0]],.101,'#53483eca');
      const p=slabs(x-.17,l+.294);
      if(q)for(let k=0;k<4;k++){
        const d=rand()*.544-.238;
        stroke([p,[p[0]-.219,p[1]+d],[p[0]-.471,p[1]+d-.075]],.025,'#493e369e');
      }
    }
  }
  const lineOfSlabs=[slabs(-33.045,0),slabs(-92.455,0)];
  for(const s of [-1,1])tracks(lineOfSlabs,.831*s,.214,'#665a4d49');
  dust(lineOfSlabs,0,3.421,shale,14);
  const entry=[[-33.259,658.651],[-40.497,653.317],[-53.421,649.067],[-73.571,643.173]];
  for(const s of [-1,1])tracks(entry,.813*s,.413,'#4b392f91');
  const gritTurn=[[-33.046,663.259],[-36.611,657.889],[-41.13,654.674],[-51.016,651.631]];
  shoulder(gritTurn,1.707,'#86715e99',grit);
  for(const s of [-1,1])tracks(gritTurn,.627*s,.281,'#57412f86');
  // Pale gravel and worn bitumen at the slab margin.
  stroke([[-35.176,645.811],[-41.203,648.71],[-72.834,639.811]],5.611,'#54504a3f');
  for(const [b,t,v,w,a]of [[-36.307,648.912,.877,.579,.03],[-36.069,645.341,.409,.285,.522],
    [-41.813,646.013,.766,.381,.99],[-46.398,644.423,.773,.497,-.357],
    [-39.333,650.303,.276,1.076,.206],[-59.631,639.524,.46,.824,-.279]]){
    wetPineRut(g,b,t,v,w,a);
  }
  dokYardPool(g,q,rand);
  // Seven residual white bars across the full width, with a scarred
  // edge where the turning lorries cross the last stripe.
  const stripe=(u,z)=>dokAxis(648.757+.17*u+z,u-.012*z);
  for(let i=-3;i<=3;i++){
    const m=i*1.019;
    const ring=[];
    for(const s of [-1,1])for(let j=0;j<=32;j++){
      const t=s*(.11*j-1.771);
      ring.push(stripe(m+s*(.228+.064*rand()),t));
    }
    fill(ring,i===-3?'#ece7d4a0':i===3?'#efe9d9c0':'#ece9d9dd');
    if(q)for(let j=0;j<49;j++){
      const [x,z]=stripe(m+.546*rand()-.275,rand()*3.579-1.82);
      g.fillStyle=j%3?'#6a63587a':'#5f564781';
      g.fillRect(x,z,.021+.068*rand(),.029+.092*rand());
    }
  }
  for(const [b,t,l,w,a]of [[-25.741,609.771,1.8,.692,-.075],[-25.281,612.582,1.324,.57,.181],
    [-24.608,621.112,2.614,1.145,.151],[-24.819,626.052,2.325,.722,-.212],
    [-24.933,631.116,1.437,.371,.156],[-24.739,644.763,1.579,.689,-.218],
    [-25.205,649.677,1.083,.438,.049],[-24.721,650.809,2.167,.785,.354],
    [-24.733,653.823,.856,.463,.17],[-23.612,713.781,2.048,.762,-.024],
    [-23.907,715.571,1.186,.528,.132],[-23.804,717.102,1.218,.489,-.16],
    [-37.314,641.673,1.619,.929,1.162],[-42.771,642.043,.834,.579,1.931],
    [-44.17,647.397,1.089,.688,.526],[-48.817,644.019,1.111,.852,.759],
    [-56.389,640.22,1.476,.63,.286],[-62.97,638.41,1.158,.652,1.391],
    [-34.582,645.051,.937,.367,.729],[-38.781,650.394,.712,.213,1.369]]){
    wetPineRut(g,b,t,l,w,a);
  }
  g.restore();
}

// Mirror the nearby massing in the deep rut. Project the eye ray
// against the actual workshop, low planting and the two lamp posts,
// without a separate GPU pass or a photograph of the road.
function dokYardReflection(){
  const [x,z]=dokPoint(-37.512,648.443);
  const c=dokC.toFixed(8),s=dokS.toFixed(8);
  return [`
    {
      vec2 yard = streetXZ-vec2(${x},${z});
      if(dot(yard,yard)<232.){
        mat2 localD = mat2(${c},${s},-(${s}),${c});
        vec2 p = localD*yard;
        vec2 ray = localD*(-rel);
        float eye = max(.08,cameraPosition.y-31.45-.034*p.x+.014*p.y);
        float wobble=.057*eddy+.062*coarse+.032*stripe+.118*fine;
        shine=vec3(.331,.332,.321)*(.963+coarse*.162);
        // Long return of the white wall and the windows in the workshop.
        if(ray.y-.257*ray.x>.025){
          float t=(12.966+.257*p.x-p.y)/(ray.y-.257*ray.x);
          float u=p.x+t*ray.x+wobble;
          float y=t*eye+wobble-.019*u;
          if(t>0. && u<-.04 && u> -46. && y<(u> -10.97?1.946:4.778)){
            shine=vec3(.23,.193,.162);
            if(y>3.512 || (u< -11. && y<2.82 && y>.60 && abs(fract(.421*u)-.5)<.277))
              shine=vec3(.062,.058,.052);
          }
        }
        // Tall trees along the edge of the loading yard, then the small
        // trees and the post nearest the street. Preserve gaps in both.
        if(ray.y<-.01){
          float t=(-15.673-p.y)/ray.y;
          float u=p.x+t*ray.x+wobble;
          float y=t*eye+wobble;
          if(t>0. && u< -1. && u> -42.){
            float arc=abs(fract(.121*u+wobble*1.927)-.5);
            float top=6.11+5.23*smoothstep(8.42,16.9,-u)+sin(.729*u)*.717;
            float crown=top-arc*arc*5.311+.795*coarse+9.331*wobble;
            float body=(1.-smoothstep(crown-.64,crown+.371,y))*
              max(1.-smoothstep(.007,.03,arc),smoothstep(2.42,3.376,y-arc*arc*4.11));
            float low=1.-smoothstep(3.21,4.089,y+1.9*arc+coarse);
            float cover=max(body,low)*(.898+.137*fine);
            shine=mix(shine,vec3(.053,.055,.038)*(.926+.439*coarse+1.624*wobble),cover);
          }
        }
        for(int i=0;i<2;i++){
          vec2 off=(i==0?vec2(-2.305,-14.144):vec2(-47.327,-4.314))-p;
          float t=dot(ray,off)/max(.001,dot(ray,ray));
          float u=length(off-t*ray)+wobble;
          if(t>0. && t*eye<8.59 && u<.126)
            shine=vec3(.053,.046,.039);
        }
        mirror=clamp(.19+horizon*horizon*(.633+.115*coarse)+.081*stripe,.117,.771);
      }
    }
  `];
}

// A ragged rim of coarse gravel, with a calmer patch of water inside.
function dokYardPool(g,q,rand){
  g.save();
  g.translate(-37.512,648.443);g.rotate(-.128);
  const pt=(a,r)=>{
    const u=r*(1+.061*Math.cos(3*a)+.047*Math.sin(5*a)+.035*Math.cos(7*a));
    return [1.777*u*Math.sin(a),1.629*u*Math.cos(a)];
  };
  g.beginPath();
  for(let i=0;i<88;i++)g.lineTo(...pt(i*Math.PI/44,1));
  g.closePath();
  g.lineJoin='round';
  for(const [w,c]of [[1.576,'#64524138'],[.803,'#4538284b'],[.356,'#453c3088'],[.156,'#2d2726']]){
    g.strokeStyle=c;g.lineWidth=w;g.stroke();
  }
  g.fillStyle='#48413d';g.fill();
  g.globalCompositeOperation='destination-out';g.fillStyle='rgba(0,0,0,.718)';g.fill();
  g.restore();
  if(!q)return;
  g.save();g.translate(-37.512,648.443);g.rotate(-.128);
  for(let i=0;i<458;i++){
    const [x,z]=pt(rand()*6.283,.984+rand()**2*.467);
    g.fillStyle=['#a89475','#8f775e','#3b3027','#504738','#b7a48a','#443933'][i%6];
    g.fillRect(x,z,.026+.065*rand(),.023+.061*rand());
  }
  g.restore();
}
