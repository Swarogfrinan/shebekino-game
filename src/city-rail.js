'use strict';

// First block along the tracks. Local u follows the avenue, positive v
// points past the pine belt to the railway, never along a driveway.
function detailRail({model,site,grades,stairs}){
  const A=Math.PI/2,D=site(-444.41,2644.5,1.707);
  const {put,row,poly,rect,car,point}=D;
  const panel={floors:5,floorHeight:3.18,noChimney:true,flatRoof:true,color:'#c8ab92'};
  model(201394090,{...panel,rail:'paired',front:6,number:23});
  model(201394089,{...panel,rail:'paired',front:1,number:20});
  model(201394091,{...panel,rail:'corner',front:1,color:'#d0c3a9'});
  const shop=streetFront(site,938797753,1);
  model(938797753,{rail:'hall',floors:1,floorHeight:4.739,noChimney:true,flatRoof:true,
    color:'#cbbda3',sill:levelFront(shop,grades,15.23,-3.558,2.51,3.54),front:1});
  // Two flights run parallel to the façade, sharing one raised landing.
  const entrance=shop.point(5.883,1.382);
  const profile=[[0,0],[.916,.387],[1.842,.387],[3.745,1.472],[5.961,1.472]];
  for(const s of [-1,1]){
    const anchor=shop.point(5.883+s*5.961,1.382);
    const a=shop.a-s*A;
    stairs.push({x:anchor[0],z:anchor[1],a,anchor:entrance,half:1.291,profile});
    shop.put('railSteps',5.883+s*5.961,1.382,-s*A,{profile});
  }
  poly('parking',[176.69,2.21],[176.73,-5.17],[182.21,-6.76],[215.82,-6.19],[216.38,2.02]);
  rect('pavers',182.64,-9.72,214.26,-5.43);
  // Clear a continuous lane between cars. Both rows are stationary.
  const left=[
    [14.46,'#9b9faa','hatch',1],[22.09,'#b65534','classic',-1],
    [34.64,'#ac4438','hatch',1],[42.62,'#47748b','hatch',-1],
    [48.59,'#3e504b','classic',-1],[55,'#c7953f','classic',-1],
    [82.39,'#813b39','van',1],[89.14,'#56646b','hatch',-1],
    [94.9,'#98473d','wagon',1],[100.7,'#cdcfca','wagon',-1],
    [106.36,'#d7c6a0','hatch',-1],[112.39,'#793439','saloon',-1],
    [122.41,'#9da7a9','saloon',1],[128.72,'#716960','jeep',-1],
    [134.74,'#384449','hatch',-1],[141.52,'#ba6037','saloon',-1],
    [148.47,'#d4d7d0','classic',-1],[154.89,'#dddacc','wagon',1],
    [163.35,'#9da6ac','jeep',-1]
  ];
  const right=[
    [21.72,'#a9adb1','jeep',1],[27.87,'#464845','hatch',1],[34.29,'#c06847','saloon',-1],
    [148.39,'#383d40','hatch',1],[158.33,'#dddeda','jeep',1],
    [165.01,'#41494b','wagon',1],[171.13,'#babbb9','wagon',1],[178.82,'#425671','jeep',1],
    [185.31,'#292d2c','hatch',1],[191.51,'#a19784','saloon',1],[201.23,'#4e5559','saloon',-1]
  ];
  for(const [side,list] of [[-1,left],[1,right]])for(const [u,c,k,dir] of list){
    const shift=k==='van'?2.438:k==='jeep'?2.542:2.613;
    car(u,5.48+.00067*u+shift*side+.047*Math.sin(u),dir*A+.02*Math.sin(u*2),c,k);
  }
  const frontCars=[
    [181.72,'#353638','hatch',-1],[184.61,'#b6babe','saloon',1],
    [187.57,'#7f7977','saloon',1],[190.64,'#853d3c','hatch',-1],
    [193.44,'#99b84c','hatch',-1],[196.36,'#313e42','classic',-1],
    [199.91,'#424e55','pickup',-1],[203.47,'#25447b','hatch',-1]
  ];
  for(const [u,c,k,dir] of frontCars)car(u,k==='pickup'?-1.26:-1.107,(dir<0?Math.PI:0)+.044*Math.cos(u),c,k);
  put('noParking',175.79,.815,A);
  put('railSkip',50.08,11.56,Math.PI,{step:10.81,fenceWidth:3.31});
  rect('gravel',44.3,9.12,56.09,13.55);
  for(const u of [11.84,20.14,25.79,31.28,37.15,45.68,49.34,61.78,67.48,71.22,82.01,
        87.49,92.63,97.33,104.51,115.92,123.51,137.67,143.23,151.32,158.47,167.29,172.27]){
    const v=-1.52-2.67*Math.abs(Math.sin(u*.87));
    put('tree',u,v,0,{height:u<40?5.93+2.77*Math.sin(u):8.12+1.91*Math.sin(u),willow:u===67.48});
  }
  for(const u of [9.44,15.11,21.02,36.73,39.17,58.56,68.12,85.73,132.14,139.09,
    142.36,149.11,152.77,166.87,170.17])put('bush',u,-3.91+.812*Math.sin(u),0,{height:1.473});
  rect('flowers',167.83,-5.27,176.1,-.621);
  for(let i=0;i<12;i++){
    const u=168.5+.597*i;
    put('bush',u,-2.36+1.252*Math.sin(u*2.7),0,{height:.742});
  }
  for(const u of [18.4,22.94,27.56,62.52,68.39,75.44,80.52,86.9,95.18])
    put('bush',u,11.82+.732*Math.cos(u),0,{height:2.274+Math.sin(u)});
  for(const u of [17.12,21.77,26.29,32.42,119.83,134.37,142.08,145.31,150.27,157.34,
    163.94,169.72,174.77,181.91,186.42,192.65,197.51,203.73,213.72,220.38,225.71])
    put('tree',u,12.41+1.353*Math.cos(u),0,{pine:true,wild:true,height:13.9+1.41*Math.cos(u*.3)});
  row('tree',34.83,24.51,113.78,28.92,7.36,{pine:true,wild:true,height:12.9});
  for(let i=0;i<7;i++){
    const u=19.376+i*33.392,v=19.21+.047*u;
    put('railPower',u,v,0,{next:i<6&&point(u+33.392,v+1.5694)});
  }
  put('pole',222.51,-1.62);
  put('pole',107.66,-3.63);
  put('pole',43.43,-4.32);
}


function drawRailFace(B,F,i,L,H,bottom,q,m){
  const {p,box,post,plane}=F,R=L*.5;
  const front=i===m.front||i===m.second,white='#d8d2c3',steel='#656866',glass='#434c51';
  if(m.rail==='hall')return drawRailHall(B,F,i,L,H,bottom,q,front);
  if(m.rail==='unfinished')return drawShopShell(B,F,i,L,H,bottom,q);
  const old=m.rail==='paired',end=m.ends?m.ends.includes(i):old&&(m.number===23?i===5||i===7:i===0||i===2);
  if(!old&&i!==1&&i!==0&&L<3.41)return true;
  const count=front&&old?(m.number===20?32:22):Math.max(1,Math.round(L/3.22));
  const inc=L/count,onCourt=old&&!front&&!end;
  const base=old?1.074:.927,rise=(H-base-.322)/5;
  const color=m.color,warm=m.number===16?'#ae9258':m.number===18?'#a96756':'#ae6349';
  plane(0,bottom,.061,L,base-bottom,old?'#874e45':'#a19680');
  for(let j=0;j<count;j++){
    const u=(j+.5)*inc-R,w=inc-.031;
    if(q){
      plane(u,bottom,.074,inc-.035,base-bottom,old?'#854c42':'#a99d84',old?'ceramic':'');
      if(!end&&j%3===1)plane(u,.29,.097,.795,.381,'#42362e');
    }
    const pair=front&&old&&(m.number!==20?[0,1,4,5,8,9,12,13,16,17,20,21]:
      [0,1,4,5,8,9,12,13,18,19,22,23,26,27,30,31]).includes(j);
    const curved=pair||onCourt&&(j===0||j===count-1);
    const long=!old&&(front&&(j%5===1||j%5===2)||!front&&L>24&&j%6<2);
    for(let k=0;k<5;k++){
      const y=base+k*rise,choice=(j*31+i*5+k*11)%6;
      if(q){
        plane(u,y,.065,w,rise-.051,color,old?'ceramic':'brick');
        box(u-w*.5,y,.072,.054,rise,.068,'#a59889');
        plane(u,y-.047,.089,inc,.063,'#ae9f8b');
      }
      if(end)continue;
      if((curved&&(k||j%8===0||j%8===1||m.number===16&&j<7)||long&&(k||m.number==='19А'))&&w>2.212){
        const depth=long?1.171:.883,lip=depth+.011;
        box(u,y,depth*.5,w,.135,depth+.111,'#837d76');
        box(u,y+.123,depth*.5,w,.995,depth,old?'#bdb4a0':'#b1ac9f','balcony');
        if(m.number===16&&!k&&j<7){
          const c=j<2?'#918b7e':'#ac7556';
          box(u,bottom,depth*.5,w,1.22-bottom,depth+.111,c,'brick');
        }
        if(old&&!m.plain){
          const line=t=>p(u+w*.381*Math.sin(t),y+1.052-.756*Math.cos(t),lip+.016);
          const slices=q?11:5;
          for(let l=0;l<slices;l++){
            const t=Math.PI*(l/slices-.5),a=line(t),b=line(t+Math.PI/slices);
            B.tri(p(u,y+1.052,lip+.016),a,b,warm,F.s);
            if(q>1)B.rod(a,b,.037,steel,4);
          }
          box(u,y+1.02,lip,w,.072,.079,steel);
        }
        if(choice===1||choice===4&&k===4){
          plane(u,y+.108,.176,w-.2,rise-.17,glass,'window3',.716);
        }else{
          plane(u,y+1.117,depth-.04,w-.03,rise-1.213,'white',choice%2?'window5':'window3');
          if(q)for(const d of [-1,1]){
            const side=B.frame(...p(u+d*w*.497,y+1.117,depth*.491),F.a+d*Math.PI/2);
            side.plane(0,0,0,depth-.064,rise-1.213,'white','window3');
          }
        }
        box(u,y+rise-.107,depth*.5,w+.08,.113,depth+.136,steel);
      }else if(!k&&onCourt&&count>=4&&j===Math.floor(count/2)){
        plane(u,.177,.167,1.612,2.669,'white','door');
        box(u,2.83,.638,2.91,.198,1.513,'#867b6c');
        box(u,-.162,.57,2.31,.354,1.177,'#b3afa1');
      }else{
        const span=Math.min(w-.297,old?1.662:1.482);
        plane(u,y+.577,.157,span,1.631,'white','window'+choice);
        if(q>1)box(u,y+.505,.17,span+.115,.082,.177,white);
      }
    }
    if(m.rail==='corner'&&q){
      const offset=H-.531;
      for(let d=-1;d<=1;d++)plane(u+d*.264,offset-Math.abs(d)*.11,.164,.195,.214,warm);
      plane(u,offset-.389,.164,.193,.196,warm);
    }
    if(front&&q){
      box(u,H+.178,.02,inc,.041,.046,steel);
      post(u,H+.031,.023,.022,.362,steel);
      box(u,H+.391,.02,inc,.041,.046,steel);
    }
  }
  if(m.number===23&&i===5)plane(-R+3.46,1.128,.137,3.98,1.213,'white','Ж/Д 23',1);
  if(front&&m.number)plane(R-4.43,1.113,.135,3.643,.447,'white','ЖЕЛЕЗНОДОРОЖНАЯ  '+m.number,1);
  if(m.number===16&&end)plane(0,H+.511,.079,1.079,.786,steel,'shutter');
  if(m.number===16&&i===5)box(R-.273,.095,.213,.13,H,.135,'#b7b6ac');
  if(front&&m.number===20){
    const u=37.91-R,h=2.315;
    box(u,.12,.765,3.821,3.87,1.561,'#d7c58e','brick');
    box(u,3.99,.749,4.104,.126,1.885,steel);
    box(u,3.828,.792,3.976,.18,1.743,'#d9d4c0');
    F.disk(u,h,1.569,.933,'#746857',.79,18);
    plane(u,.336,1.593,1.866,h-.327,'#504c44');
    plane(u,.419,1.597,1.644,2.29,'#776348','door');
    for(let k=0;k<3;k++)box(u,-.101,1.68+k*.277,2.868,.51-.134*k,.353,'#a79c8c');
  }
  return true;
}

function drawRailHall(B,F,i,L,H,bottom,q,front){
  const {p,box,plane}=F,R=L*.5,edge='#a39c8b',steel='#565854';
  const n=Math.ceil(L/2.83);
  for(let j=0;j<n;j++){
    const u=L*((j+.5)/n-.5),width=L/n;
    plane(u,bottom,.098,width,1.693-bottom,'#9b7866','brick');
    if(q&&front)for(let l=0;l<6;l++)for(let k=0;k<4;k++){
      const x=u+width*((l+.5)/6-.5),yb=.027+k*.404;
      const c=['#734835','#a3806e','#aa8c79','#856657','#946450'][(k*7+l*3+j)%5];
      const v=x+Math.sin(k*17+l*37)*.092;
      B.tri(p(x-.227,yb,.117),p(x+.225,yb+.074,.117),p(v,yb+.397,.117),c,F.s);
    }
  }
  if(!front){
    if(i===2)plane(R-2.67,.132,.149,2.04,2.719,'white','door');
    return true;
  }
  const u=5.883-R,ink='#545754';
  box(u,1.304,.164,5.381,2.94,.18,ink,'balcony');
  box(u,4.218,.593,6.003,.98,1.34,'#a7a597','balcony');
  box(1.945,4.124,.197,L-4.87,1.069,.456,'#b4b1a3');
  if(q)for(let l=0;l<11;l++)box(1.945,4.141+l*.091,.441,L-4.88,.038,.051,'#8e8f84');
  for(const x of [11.397,16.76,22.123]){
    const v=x-R;
    box(v,1.883,.127,4.72,2.167,.183,steel);
    plane(v,1.942,.239,4.569,2.034,'#aabdb9','window5');
    for(const d of [-1,1])box(v+d*1.231,1.941,.276,.063,2.063,.055,edge);
    box(v,3.619,.276,4.61,.062,.063,edge);
    box(v,1.817,.292,4.873,.121,.378,'#d6d1bc');
    if(q)for(const d of [-.77,.613,1.926]){
      F.post(v+d,1.956,.321,.079,.157,'#b7b28d',.142);
      F.post(v+d,2.108,.321,.173,.241,'#63734b',.087);
    }
  }
  // An actual opening, through which the shaded landing and rails show.
  const cream='#bbbbb6',cy=3.032,r=1.104,h=1.057,l=1.496;
  const arc=(t,z)=>p(u+r*Math.sin(t),cy+h*Math.cos(t),z);
  box(u,-.172,2.619,2*l,cy-h+.172,.273,cream);
  box(u,cy+h,2.619,2*l,H-cy-h+.138,.273,cream);
  for(const d of [-1,1]){
    for(let i=0;i<16;i++){
      const a=i/16*Math.PI,b=(i+1)/16*Math.PI;
      for(const z of [2.478,2.76])B.quad(arc(d*a,z),arc(d*b,z),
        p(u+d*l,cy+h*Math.cos(b),z),p(u+d*l,cy+h*Math.cos(a),z),cream,'',F.s);
      B.quad(arc(d*a,2.478),arc(d*a,2.76),arc(d*b,2.76),arc(d*b,2.478),'#8f8b85','',.776);
    }
    box(u+d*(l-.059),cy-h,2.612,.121,h*2,.294,cream);
  }
  box(u,H-.077,1.365,2*l+.127,.227,2.926,cream);
  return true;
}


function drawRailProp(B,F,o,q,world){
  const {kind}=o,{p,post,box}=F,metal='#61625e';
  if(kind==='railSteps'){
    const {profile}=o,iron='#b08855',white='#bbb8ae';
    for(let i=1;i<profile.length;i++){
      const [a,y]=profile[i-1],[b,h]=profile[i],n=i===1?3:i===3?7:1,t=(b-a)/n;
      for(let j=0;j<n;j++)box(0,-.116,a+t*(j+.5),2.544,.116+y+(h-y)*(j+1)/n,t+.003,white);
      for(const d of [-1,1]){
        const u=d*1.196;
        if(i!==4){
          B.quad(p(u,-.19,a),p(u,-.19,b),p(u,h+.49,b),p(u,y+.49,a),'#b2b1ad','',F.s);
          B.rod(p(u,y+.457,a),p(u,h+.457,b),.082,'#c7c3b9',4);
        }
        post(u,y+.311,a,.041,.745,iron);
        B.rod(p(u,y+1.031,a),p(u,h+1.031,b),.065,iron,5);
      }
    }
    return true;
  }
  if(kind==='noParking'){
    post(0,-.128,0,.039,3.124,'#989583');
    F.disk(0,2.733,.05,.403,'#f3ede1',.88,22);
    F.disk(0,2.733,.061,.389,'#af3539',1,22);
    F.disk(0,2.733,.071,.335,'#35487b',1,22);
    for(const d of [-1,1])B.rod(p(-.242,2.733-.242*d,.083),p(.242,2.733+.242*d,.083),.041,'#b5353d',5);
    return true;
  }
  if(kind==='railPower'){
    const pole='#8c8676',H=8.381;
    if(o.brace){
      for(const d of [-1,1]){
        const v=d*1.286;
        B.rod(p(0,-.312,v),p(0,1.244,v*.819),.169,'#e1ddcc',6);
        B.rod(p(0,1.244,v*.819),p(0,H+.135,0),.159,pole,6,.102);
      }
    }else post(0,-.249,0,.19,H+.448,pole,.101,8);
    for(const [h,n] of [[H,4],[H-.813,8]]){
      const length=(n-1)*.471;
      box(0,h,0,.132,.137,length+.38,'#5e5446');
      for(let i=0;i<n;i++){
        const v=length*(i/(n-1)-.5);
        post(0,h+.131,v,.053,.182,metal);
        post(0,h+.279,v,.087,.108,'#373f3d',.077,6);
        if(q&&o.next&&(!i||i===n-1||q>1&&i%2)){
          const [x,z]=o.next,t=world.ground(x,z),g=B.frame(x,t,z,o.a);
          B.wire(p(0,h+.355,v),g.p(0,h+.355,v),.582,.009,'#4e4b46',7);
        }
      }
    }
    return true;
  }
  if(kind==='railSkip'){
    const c='#b4aea2',L=o.step;
    for(let j=0;j<4;j++){
      const u=L*((j+.5)/4-.5);
      box(u,-.183,-1.521,L/4-.067,1.937,.106,c);
      box(u,1.722,-1.521,L/4,.118,.181,'#d2cabc');
    }
    for(const d of [-1,1])box(d*(L*.5-.089),-.12,0,.146,1.89,3.181,c);
    for(let j=-3;j<=3;j++){
      const x=j*1.303;
      box(x,.04,.063,1.149,.93,1.146,j%2?'#96604c':'#5d7c6f');
      box(x,.975,.063,1.227,.097,1.226,'#874735');
      box(x,1.068,.063,1.081,.02,1.083,'#453a2c');
      B.tri(p(x-.57,.098,.646),p(x+.52,.743,.646),p(x-.57,.947,.646),'#915a42',F.s);
    }
    return true;
  }
  return false;
}
