'use strict';

// The bend ends at the eastern arm of Frunze. Its axis, not the public
// square, is the origin of this straight run of Lenina. u rises southwards.
function detailLeninaFrunze({model,site,grades}){
  const street=site(-949.05,2060.45,-1.405),A=Math.PI*.5;
  const {put,row,poly,fence,point,rect,zone}=street;
  for(const [id,front,style,wall,roof,pitch] of [
    [-231,1,'azure','#dedac5','#777467',2.03],[-232,1,'pink','#aa624a','#817e75',2.36],
    [-233,0,'garage','#e7e5d7','#949293',2.33],[-234,4,'slate','#e2dfcd','#b2b0a5',1.87]
  ]){
    const f=streetFront(site,id,front),gate=style==='garage';
    model(id,{front,frunze:style,sill:f.point(f.length*.5,0),ridge:gate?5:front,
      shape:gate?'gabled':'hipped',color:wall,roof,floors:1,floorHeight:gate?2.45:2.79,pitch,noChimney:true});
  }
  for(const [id,front,style,colour] of [[160468993,0,'ochre','#cf926b'],[201394099,1,'brick','#b76d50']]){
    const f=streetFront(site,id,front);
    model(id,{frunze:style,front,floors:5,floorHeight:3.03,flatRoof:true,roof:'#90877c',
      color:'#e4d1aa',balconyPaint:colour,wings:4,sill:f.point(f.length*.5,0)});
  }
  // Wrap the blue factory wall around the paved waiting area. There is a
  // separate queue lane in some later views. Here the road is uninterrupted.
  const path=[[-26.25,-11.03],[-15.98,-11.63],[-13.2,-12.1],[-12.68,-17.24],
    [-13.84,-44.16]];
  for(let i=1;i<path.length;i++){
    const [l,b]=path[i-1],[r,f]=path[i];
    fence('dairyWall',l,b,r,f,{fenceWidth:.22,wire:i>3,sheet:false,triple:true});
  }
  poly('pavers',[-27.18,-11.05],[-15.98,-11.63],[-13.1,-12.1],[-12.51,-17.48],
    [-2.84,-18.68],[-2.23,-4.32],[-25.93,-3.04]);
  poly('pavers',[-13.04,-18],[-16.81,-110.1],[-13.98,-110.1],[-10.19,-18]);
  // One industrial stack, visible both along Frunze and over the side sheds.
  put('towerPipe',-18.96,-39.64,.008,{step:2.39,fenceWidth:2.39});
  put('noticeShelter',-21.39,-10.16,.038,{step:6.52,fenceWidth:.76});
  put('barrelAwning',-15.29,-10.13,.052,{step:3.32,fenceWidth:1.55});
  put('noticeFrame',-6.57,-20.3,1.63,{roof:true,step:2.79,fenceWidth:.123});
  for(const [u,v,t] of [[-21.81,-5.17,.03],[-12.2,-5.89,.01],[-7.58,-7.04,.68]])put('dairyPot',u,v,t);
  street.poles([[-7.06,-6.61,.12],[-7.75,-38.82,A],[-9.2,-75.37,A],[-10.56,-108,A]]);
  // The handrail curves out towards Mochalina. It stops before the
  // crossing on the side street rather than blocking its corner.
  const guard=[[-13.62,14.61],[-13.31,10.43],[-12.51,8.48],[-10.49,6.61],[-7.23,6.067],[6.71,5.75]];
  for(let j=1;j<guard.length;j++)fence('barrier',...guard[j-1],...guard[j],{fenceWidth:.141});
  poly('pavers',[-13.96,9.24],[-11.19,7.19],[-6.27,5.59],[138.08,5.09],[137.83,8.42],
    [88.1,8.76],[-8.41,8.96],[-10.01,12.16],[-10.92,24.27],[-13.11,24.27]);
  poly('pavers',[8.62,-17.59],[98.56,-16.94],[117.91,-16.48],[118.06,-14.5],
    [96.61,-14.68],[8.55,-15.52]);
  poly('pavers',[12.57,-48],[13.46,-18.12],[16.19,-17.13],[15.4,-48.52]);
  // Garden walls alternate with slatted gates and garages.
  for(const [l,b,r,f,style] of [
    [-10.12,26.24,-9.82,10.23,'panel'],[-9.82,10.23,-5,9.82,'panel'],
    [-5,9.82,6.68,9.55,'white'],[6.68,9.55,27.54,9.32,'panel'],
    [27.54,9.32,43.53,9.31,'worn'],[43.53,9.31,49.34,9.41,'blue'],
    [49.34,9.41,54,9.53,'worn'],[54,9.53,58.67,9.49,'blue'],
    [58.67,9.49,71.34,9.42,'low'],[71.34,9.42,74.55,9.56,'worn'],
    [74.55,9.56,81.98,9.47,'grey'],[81.98,9.47,87.79,9.55,'grey'],
    [87.79,9.55,103.47,9.55,'mint'],[103.47,9.55,120.69,9.64,'mint'],
    [120.69,9.64,127.41,9.87,'mint'],[127.41,9.87,129.54,11.67,'mint'],
    [129.54,11.67,132.05,21.3,'mint'],[132.05,21.3,132.45,39.3,'mint']
  ])fence('vergeWall',l,b,r,f,{style,fenceWidth:.15});
  const poles=[[-10.52,10.34],[17.74,9.088],[52.43,8.86],[84.67,8.73],[119.3,8.89],[155.18,13.72]];
  poles.slice(0,-1).forEach(([u,v],j)=>put('cottagePole',u,v,0,{next:point(...poles[j+1])}));
  put('poleBrace',-10.52,10.34,-.16);
  for(const [u,v,s] of [[6.37,12,4.84],[16.54,12.87,5.91],[24.36,12.43,4.92],
    [37.31,24.69,6.21],[31.45,14.21,4.36],[57.21,15.2,6.87],[87.67,13.8,5.76],
    [99.2,14.53,5.19],[123.84,16.75,6.24],[128.47,24.8,6.08]])put('tree',u,v,.1,{height:s,width:.89});
  row('bush',18.23,11.04,23.71,11.22,1.42,{height:2.21});
  row('bush',32.52,11.43,37.56,11.67,1.24,{height:2.15});
  row('bush',83.56,12.21,92.31,11.77,1.32,{height:1.96});
  for(const [u,v,h] of [[19.12,-24.24,5.29],[29.21,-23.73,7.24],[34.81,-22.56,8.42],
    [38.12,-23.66,8.51],[46.49,-21.7,5.24],[56.82,-23.56,7.15],[66.94,-23.78,8.3],
    [74.31,-22.63,9.1],[83.47,-12.53,5.51],[91.73,-21.84,8.1],[103.82,-22.71,6.82],
    [109.73,-21.52,8.24],[113.46,-23.51,8.56]]){
    put('tree',u,v,.08,{height:h,width:.85,birch:u>106});
  }
  row('bush',32.47,-13.21,35.6,-11.58,1.19,{height:2.97});
  row('bush',60.37,-20.03,64.16,-21.5,1.21,{height:1.64});
  row('bush',88.47,-13.18,91.54,-11.44,1.39,{height:2.03});
  for(const [u,v,turn] of [[45.64,-9.57,-A],[84.51,-8.12,-A],[36,-11.5,A]])put('noticeBox',u,v,turn);
  const arms=[[12.45,-7.31],[48.52,-8.52],[88.83,-7.41],[130.12,-8.11],[163.15,-7.33],[202.8,-12.29]];
  arms.forEach(([u,v],i)=>put('twinLight',u,v,0,{next:arms[i+1]&&point(...arms[i+1])}));
  put('priority',22.16,-6.09,A);
  put('slowApproach',64.81,5.42,-A);
  put('slowApproach',132.33,-6.13,A);
  put('humpSign',92.74,5.65,-A);
  put('humpSign',95.52,-5.54,A);
  // Narrow lay-by alongside the striped veranda.
  poly('parking',[95.94,-4.41],[100.97,-8.36],[101.91,-14.31],[123.57,-13.99],[125.43,-7.11],[129.09,-4.39]);
  fence('lowKerb',101.8,-14.68,123.5,-14.19);
  fence('lowKerb',96.85,-5.38,101.67,-9.01);
  fence('lowKerb',101.67,-9.01,101.8,-14.57);
  fence('lowKerb',123.5,-14.19,125.58,-7.12);
  fence('lowKerb',125.58,-7.12,127.97,-5.39);
  zone('«Маслозавод»',[-28.46,-4.1],[-5.34,-4.97],[-6.13,-17.52],[-30.6,-16.97]);
}


function drawFrunzeFace(B,F,i,L,H,bottom,q,m){
  const {p,box,plane,post}=F,R=L*.5;
  const white='#edece0',s=m.frunze,front=i===m.front;
  if(s==='brick'||s==='ochre'){
    const end=L<20,paint=m.balconyPaint,course='#b3a286',height=(H-.45)/5;
    // Raised cellar and pale end panels with two vertical window stacks.
    if(m.joint&&m.joint.includes(i))return true;
    plane(0,bottom,.036,L,1.12-bottom,'#c6c4bb');
    plane(0,1.07,.044,L,.128,'#92543e');
    if(end){
      const offset=R*.36;
      for(const d of [-1,1]){
        plane(d*(R-.5*offset),1.2,.041,offset,H-1.42,'#e5e2d6');
        plane(d*(R-offset),1.16,.056,.091,H-1.21,'#ad7458');
      }
    }
    const bays=Math.max(1,Math.round(L/11.48)),w=L/bays;
    for(let b=0;b<bays;b++){
      const centre=-R+(b+.5)*w;
      for(let k=0;k<5;k++){
        const y=k*height+1.34,basement=k===0;
        if(q)plane(centre,y-.3,.049,w,.038,course);
        if(!end&&q)plane(centre-w*.5+.036,y-.28,.054,.04,k===4?height-.88:height,course);
        const cols=end?2:4;
        for(let j=0;j<cols;j++){
          const x=end?(j-.5)*2.99:centre+(j-1.5)*w*.235;
          const seed=13*b+5*j+k*11+i*23,wide=!end&&j===3;
          if(!end&&j===1&&(!basement||s==='brick')){
            apartmentGallery(F,x,y-.48,3.13,k,q,.92,paint,seed);
            if(q){
              box(x,y-.477,1.061,3.143,.85,.063,paint,q>1&&s==='brick'?'brick':'');
              plane(x,y+.31,1.108,3.196,.08,'#7f6752');
            }
            continue;
          }
          plane(x,y,.067,wide?1.86:1.39,1.55,white,'window'+seed%8);
          if(q>1){
            box(x,y-.05,.093,wide?1.96:1.52,.083,.162,'#eee8d7');
            if(!end&&seed%17===2){
              box(x-.39,y-.53,.197,.759,.47,.424,'#d7cfba');
              plane(x-.39,y-.49,.412,.696,.398,white,'ac');
            }
          }
        }
      }
      if(q){
        plane(centre,.51,.077,.79,.34,'#5a5550');
        plane(centre,H-.48,.081,1.02,.148,'#625952');
        post(centre+1.44,H+.06,-2.62,.02,1.08+(b%4)*.69,'#544f4a');
      }
    }
    plane(0,H-.075,.19,L+.16,.162,'#72463b');
    if(i===3&&s==='ochre'||i===2&&s==='brick'){
      plane(R-1.31,2.81,.086,1.51,.399,'white',s==='brick'?'Ленина  87':'Ленина  78',1);
      if(s==='ochre'){
        box(R-1.01,-.06,.166,.997,1.375,.324,'#244775');
        plane(R-1.01,.026,.338,.881,1.253,'#2c5997');
        box(R-1.01,1.306,.239,1.121,.064,.548,'#28406a');
        box(-R+1.013,.594,.213,.651,.533,.363,'#2c5790');
        box(-R+1.013,1.12,.223,.702,.046,.388,'#3f6dac');
        if(q){
          box(-R+1.013,.952,.408,.344,.025,.02,'#142d53');
          box(-R+.215,.123,.155,.06,2.866,.07,'#b28839');
          box(-R+.91,2.914,.155,1.392,.071,.071,'#b28839');
          box(R-.66,.803,.367,.063,.149,.063,course);
        }
      }else{
        box(R-1.01,0,.286,.923,1.51,.51,'#34619a');
        box(R-1.01,1.506,.286,.98,.06,.579,'#204267');
      }
    }
    return true;
  }
  if(s==='garage'){
    if(front){
      box(0,.01,.062,L*.885,2.24,.146,'#908e85');
      plane(0,.036,.145,L*.858,2.19,white,'garage',.95);
      plane(0,H+.315,.04,1.04,.775,white,'window3');
    }
    return true;
  }
  if(!front){
    if(q>1&&s==='pink')plane(0,.53,.024,L,H-.86,'#ab6854','brick');
    if(L>6.36&&i===(m.front+1)%4)plane(.9,1.08,.054,1.04,1.29,white,'window4');
    return true;
  }
  const trim=s==='azure'?'#6da9c5':s==='pink'?'#f4eedf':'#88a4a2';
  const face=s==='pink'?'#dca79e':m.color;
  plane(0,.521,.053,L,H-.77,face,q>1?'brick':'');
  if(s==='azure')for(const d of [-1,1])plane(d*(R-.2),.53,.06,.389,H-.69,trim);
  const count=s==='slate'?4:3;
  for(let j=0;j<count;j++){
    const x=(j-(count-1)*.5)*L*.231;
    box(x,.912,.092,1.252,1.653,.145,trim);
    plane(x,1.022,.177,1.027,1.383,'white','window'+(4+j));
    box(x,.892,.153,1.34,.113,.235,trim);
    box(x,2.523,.15,1.382,.138,.235,trim);
    if(q&&s==='azure')for(const d of [-1,1])box(x+d*.552,2.613,.13,.142,.135,.138,trim);
  }
  box(R*.292,H+.741,-3.085,.652,2.02,.641,'#8f5340');
  box(R*.292,H+2.736,-3.085,.791,.148,.754,'#a56b51');
  if(q&&s==='pink'){
    post(-R*.69,H+.11,-2.396,.026,4.14,'#63574f');
    for(let k=0;k<4;k++)box(-R*.69,H+3.031+k*.263,-2.396,.814-.16*k,.028,.031,'#6d6961');
  }
  return true;
}

function drawFrunzeProp(B,F,o,q,world){
  const {p,post,box,plane,disk}=F,{kind,step:w}=o;
  const metal='#686560',white='#e5e6db',slate='#6d756e';
  if(kind==='vergeWall'){
    const s=o.style,panel=s==='panel'||s==='mint',mint=s==='mint';
    const c=panel?(mint?'#98bfb0':'#a2c6d3'):s==='worn'?'#877d6e':s==='blue'||s==='low'?'#6794aa':s==='white'?white:'#9b9f9e';
    const h=s==='white'?1.41:s==='low'?.93:mint?1.45:1.769;
    box(-w*.5,-.177,0,.124,h+.266,.13,c);
    if(panel){
      box(0,-.139,0,w,h-.328,.106,mint?'#c4b397':c);
      box(0,h-.496,0,w,.085,.142,c);
      box(0,h-.029,0,w,.048,.118,mint?c:white);
      if(q){
        for(let k=0;k<4;k++)box(0,k*(h-.462)/4+.092,0,w,.045,.147,mint?'#b29b7a':'#83a9b5');
        for(let k=0;k<13;k++){
          const x=w*((k+.5)/13-.5);
          if(!mint){
            post(x,h-.433,0,.033,.269,white,.071,4);
            post(x,h-.163,0,.071,.149,white,.031,4);
          }else box(x,h-.421,0,.074,.415,.078,c);
        }
      }else box(0,h-.43,0,w,.425,.081,mint?c:white);
    }else if(s==='white'||s==='low'){
      for(const a of [.239,h-.196])box(0,a,0,w,.071,.089,c);
      for(let j=0;j<(q?14:7);j++)box(w*((j+.5)/(q?14:7)-.5),-.096,0,q?.092:.218,h+.107,.067,c);
    }else{
      box(0,-.189,0,w,h+.16,.074,c);
      if(q>1)for(let k=0;k<15;k++){
        const x=w*((k+.5)/15-.5),f=(Math.round(o.z*5)+k*13)%7;
        box(x,-.088,0,.048,h+.107+f*.008,.117,s==='worn'?(f<3?'#726a5c':'#958977'):c);
      }
    }
    return true;
  }
  if(kind==='poleBrace'){
    B.rod(p(1.71,-.13),p(0,5.47),.126,'#a8a394',6,.087);
    B.rod(p(1.71,-.13),p(1.328,1.152),.129,white,6,.12);
    return true;
  }
  if(kind==='twinLight'){
    post(0,-.27,0,.149,7.63,'#928b7f',.112,6);
    post(0,-.1,0,.161,1.27,white,.154,6);
    for(const d of [-1,1]){
      B.rod(p(0,7.22),p(0,8.13,d*2.15),.041,'#48433c',5);
      box(0,8.05,d*2.115,.384,.172,1.088,metal);
      box(0,7.979,d*2.115,.322,.09,.897,'#eeefdc');
    }
    if(q)for(let j=0;j<3;j++){
      const h=6.04+j*.386;
      box(0,h,0,.078,.079,.76,metal);
      for(const d of [-1,1])post(0,h+.04,d*.275,.076,.148,metal);
      if(o.next){
        const [x,z]=o.next;
        B.wire(p(0,h+.14,.29),[x,world.ground(x,z)+h+.14,z],.579,.015);
      }
    }
    return true;
  }
  if(kind==='slowApproach'||kind==='humpSign'){
    post(0,-.052,-.041,.033,kind==='humpSign'?2.63:3.093,'#8e928a');
    if(kind==='humpSign'){
      box(0,2.078,0,.764,.768,.043,slate);
      plane(0,2.087,.026,.748,.746,'white','hump',1);
    }else{
      disk(0,2.229,.029,.358,slate,.85,22);
      B.tri(p(-.374,2.699,.027),p(.374,2.699,.027),p(0,3.36,.027),slate,.79);
      plane(0,1.86,.046,.74,.74,'white','thirty',1);
      plane(0,2.66,.046,.758,.735,'white','bump',1);
    }
    return true;
  }
  if(kind==='noticeBox'){
    post(0,0,0,.179,.86,'#386694',.171);
    box(0,.62,0,1.244,1.795,.181,'#2d6499');
    plane(0,.721,.107,1.102,1.59,white,'poster2',1);
    plane(0,1.758,.119,1.08,.313,'white','КРЕДИТЫ',1);
    return true;
  }

  if(kind==='noticeFrame'||kind==='noticeShelter'){
    const shelter=kind==='noticeShelter',span=shelter?6.37:2.81;
    const h=shelter?2.135:1.55,y=shelter?.123:.67;
    for(const d of [-1,1])box(d*(span/2-.078),-.142,0,.089,h+y+.22,.106,metal);
    box(0,y,0,span,h,.097,'#9b9d92');
    if(q)for(let k=0;k<Math.floor(span*3.57);k++)for(let j=0;j<(shelter?5:3);j++){
      const seed=k*137.877+j*77.522,t=Math.cos(seed*k*.709+91.17*j);
      if(t<-.71||shelter&&j===4&&t<.39)continue;
      const x=-span/2+.178+k*.277+.036*t,y=1.837-j*.32+.091*Math.sin(seed);
      const b=((k*k+7*k*j+j+3)%11),d=.225+.033*Math.cos(seed*1.72);
      const c=['#e7e2cf','#dfdeb7','#c5b790','#dad9d2','#dfd8cc','#aebccd','#cfbeab'][b%7];
      plane(x,y,.082+b*.003,d,.278+.064*t,c);
      if(q>1){
        plane(x,y+.178+.034*t,.085+b*.003,d*.86,.039,b%3?'#5e6568':'#9f4b46');
        for(let l=0;l<3;l++)plane(x,y+.037+.038*l,.086+b*.003,d*(.63+.16*Math.cos(l*j)),.008,metal);
      }
    }
    if(o.roof){
      box(0,2.356,.02,span+.18,.112,.57,'#716960');
      box(0,.01,0,span+.48,.114,1.13,'#b49a84');
      if(q)for(let k=-4;k<=4;k++)plane(k*.272,1.175,-.062,.236,.34,k%2?'#bdbeb1':white);
    }
    if(shelter){
      box(0,2.314,.28,span+.276,.125,.831,white);
      for(const d of [-1,1]){
        box(d*1.35,.436,.42,2.568,.098,.419,'#63544d');
        for(const m of [-1,1])box(d*1.35+m*.968,-.051,.419,.065,.531,.265,metal);
      }
    }
    return true;
  }
  if(kind==='barrelAwning'){
    const yellow='#d9a337';
    box(0,.387,0,2.69,.176,1.12,metal);
    B.rod(p(-1.164,1.161),p(1.165,1.161),.636,yellow,18);
    for(const d of [-1,1]){
      B.rod(p(d*1.164,1.161),p(d*1.385,1.161),.642,yellow,18,.294);
      B.rod(p(.15,.359,d*.479),p(.15,.359,d*.726),.381,'#34302c',12);
      disk(.15,.359,d*.727,.366,'#323134',.85,14);
      disk(.15,.359,d*.735,.213,metal,.84,14);
      disk(.15,.359,d*.745,.082,'#454341',.9,8);
      B.frame(...p(d*1.385,1.161,0),F.a+d*Math.PI/2).disk(0,0,.003,.29,yellow,.97,18);
      for(let j=-1;j<2;j++)box(d*(.42+.332*j),.633,.746,.091,.092,.225,'#856637');
      post(d*1.384,-.109,.487,.032,2.08,metal);
    }
    plane(0,.945,.674,1.093,.326,'white','КВАС');
    box(-.12,.798,.802,2.313,.087,.438,'#7f5642');
    for(let j=0;j<20;j++){
      const x=(j-10)*.161,c=j%2?'#4c856c':'#dedccf';
      B.quad(p(x,1.77,1.154),p(x+.162,1.77,1.154),p(x+.162,2.125,-.511),p(x,2.125,-.511),c,'',1);
      box(x+.08,1.63,1.154,.16,.148,.037,c);
    }
    return true;
  }
  return false;
}

function paintFrunze(ctx,x,z,size,quality){
  if(x+size< -993||x> -854||z+size<2014||z>2568)return;
  ctx.save();ctx.translate(-949.05,2060.45);ctx.rotate(1.405);
  ctx.strokeStyle='#d5d3c7';ctx.lineWidth=.147;ctx.lineCap='butt';
  ctx.beginPath();ctx.moveTo(20,0);ctx.lineTo(129.24,0);ctx.stroke();
  for(const [u,v,s,k] of [[15.63,-2.36,-1,1],[84.19,2.35,1,0],[173.1,-2.35,-1,1],
    [474.3,-1.84,-1,1],[493.12,4.62,1,1]]){
    ctx.save();ctx.translate(u,v);ctx.rotate(s*Math.PI/2);
    ctx.beginPath();ctx.moveTo(-1.29,1.97);ctx.lineTo(1.29,1.97);ctx.lineTo(0,-2.08);ctx.closePath();
    ctx.fillStyle='#e5e3d8';ctx.fill();ctx.strokeStyle='#b05a51';ctx.lineWidth=.139;ctx.stroke();
    if(quality&&k){
      ctx.fillStyle=ctx.strokeStyle='#554f4b';ctx.lineWidth=.107;ctx.lineCap='round';
      for(const d of [-1,1]){
        ctx.save();ctx.translate(.341*d,.524-.25*d);ctx.scale(1,1.58);
        ctx.beginPath();ctx.arc(-.04,-.496,.104,0,Math.PI*2);ctx.fill();
        ctx.beginPath();ctx.moveTo(-.015,-.328);ctx.lineTo(.103,.14);ctx.lineTo(-.253,.62);
        ctx.moveTo(.103,.14);ctx.lineTo(.39,.428);ctx.lineTo(.55,.29);
        ctx.moveTo(-.34,.01);ctx.lineTo(.012,-.225);ctx.lineTo(.309,-.062);ctx.stroke();ctx.restore();
      }
    }else if(!k){
      ctx.fillStyle='#49433e';ctx.beginPath();ctx.ellipse(0,1.453,.783,.875,0,Math.PI,2*Math.PI);ctx.fill();
    }
    ctx.restore();
  }
  ctx.restore();
}
