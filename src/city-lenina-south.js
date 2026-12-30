'use strict';

// South fork from the museum roundabout. Its axis turns gradually through
// the four parking pockets. The older houses start beyond Kooperativnaya.
function detailLeninaSouth({model,site,grades,stairs}){
  const A=Math.PI/2,D=site(-844.41,2668.12,-.94397737742);
  const {poly,put,poles,car,row,fence,rect}=D;
  const tower={flatRoof:true,noChimney:true,floors:5,floorHeight:3.165,front:2,color:'#e2d7bf'};
  model(201394110,{...tower,southeast:'panel',front:1});
  model(201394112,{...tower,southeast:'corner96'});
  model(201394127,{...tower,southeast:'court109'});
  model(201394132,{...tower,southeast:'court111'});
  model(1135444295,{...tower,southeast:'side13',front:3});
  const shop=streetFront(site,201394130,4);
  model(201394130,{southeast:'tavern',front:4,color:'#d9d4c9',roof:'#727c80',pitch:1.55,
    noChimney:true,floors:1,floorHeight:3.513,sill:levelFront(shop,grades,12.55,-4.06,2.52,2.83)});
  model(1004345775,{southeast:'cottage',front:3,roof:'#898683',pitch:1.752,
    floors:1,floorHeight:2.99,color:'#d7d0bc'});

  // Keep the first bay right up to the path. The delivery truck is longer
  // than the passenger cars but its cab stops at the same kerb.
  poly('parking',[24.8,-3.3],[50.8,-3.5],[50.8,-1.69],[24.8,-2.43]);
  paintStreetCurb(put,[[24.8,-3.3],[27.9,-9.4],[48.8,-9.3],[50.8,-3.5]]);
  for(const [u,v,c,t,da=0] of [
      [28.99,-6.83,'#b49e84'],[32.01,-6.84,'#c2c1bb'],[34.94,-6.79,'#883f49','hatch'],
      [38.67,-5.944,'#254a88','boxVan'],[42.48,-6.94,'#e1ded1','hatch'],
      [45.21,-6.73,'#1c344b'],[47.55,-6.89,'#254334','hatch',-.044],
      [99.5,-7.76,'#a3393d','hatch',.027],[108.4,-7.64,'#893234','classic'],
      [128.01,-7.95,'#dbca86','classic'],[130.78,-8.21,'#441e29'],[134.13,-8.24,'#7c2933'],
      [137.57,-8.27,'#afaead'],[141.87,-8.41,'#dcdad3'],[146.96,-8.61,'#bebdc1','hatch',-.139],
      [179.5,-8.92,'#304c75','classicRack'],[182.73,-9.08,'#e4dfcd','classic']
    ])car(u,v,Math.PI+da,c,t);


  for(const [a,b,c,d,e,f,g,h,m,n] of [
      [94.7,-4.8,98.9,-11.1,114.8,-11.2,118.1,-5.1,-2.16,-2.79],
      [123.6,-5.1,127.5,-11.5,149,-11,151.7,-5.3,-2.98,-3.85],
      [168.6,-5.9,170.4,-11.5,183.6,-12.3,185.7,-6.2,-4.29,-4.42]
    ]){
    paintStreetCurb(put,[[a,b],[c,d],[e,f],[g,h]]);
    poly('parking',[a-.11,m+.26],[a-.13,b-.15],[g+.11,h-.23],[g+.14,n+.31]);
  }
  rect('puddle',96.28,-5.49,117.66,-3.23);
  rect('puddle',140.74,-5.27,146.52,-4.67);
  // Courtyards remain accessible on both sides of the street.
  // Angle both parked cars into the same shoulder of the diagonal
  // service lane so there is room to continue round the corner of 111.
  poly('parking',[139.02,52.61],[145.12,55.49],[142.13,61.78],[136.04,58.8]);
  car(141.57,55.34,A-.452,'#e1e1dc');
  car(140.12,58.24,A-.452,'#434646');
  car(157.49,-50.42,Math.PI,'#22232b');
  car(161.27,-50.29,Math.PI,'#292a2b');
  put('yardSign',57.99,-7.77,-A);
  put('yardSign',199.78,6.32,-A);
  put('gasRiser',65.22,-16.77);
  put('bench',74.06,-16.39);
  put('southRamp',70.1,-17.8);
  poles([[22.76,6.41],[54.1,8.01],[86.14,8.1],[117.98,7.92],
    [149.64,6.66],[181.07,6.78],[204.81,7.12]]);
  for(const [u,v,h] of [
      [15.51,-7.11,8.4],[24.6,-8.51,6.7],[29.24,-14.13,8.3],[37.22,-15.0,7.8],
      [48.89,-14.94,9.3],[52.7,-9.41,7.61],[55.03,-6.97,10.43],[65.1,-6.94,7.3],
      [78.63,-7.23,9.1],[83.2,-8.44,6.24],[92.06,-7.48,9.3],[105.47,-15.91,7.62],
      [113.06,-16.51,7.15],[120.38,-8.48,12.58],[129.91,-15.54,8.7],[134.23,-15.29,8.23],
      [147.68,-15.7,7.13],[154.94,-8.3,6.58],[167.32,-10.3,7.4],[171.66,-16.52,6.9],
      [181.61,-17.8,8.6],[187.7,-9.59,6.83],[193.68,-11.14,7.13],[202.17,-8.41,9.45],
      [15.57,14.22,7.61],[29.87,14.53,7.97],[47.56,17.41,8.39],[67.84,20.86,5.08],
      [78.87,21.32,7.24],[87.18,20.55,9.74],[127.26,12.76,5.17],[145.87,11.06,11.45],
      [151.79,8.62,13.19],[157.59,9.09,12.24],[175.4,22.64,9.93],[180.1,26.86,9.03],
      [188.34,25.79,7.5],[193.72,31.71,7.12],[198.37,33.85,9.21],[202.78,36.78,6.9]
    ])put('tree',u,v,0,{height:h,wild:v>19&&u>164});
  row('bush',11.87,-7.47,20.75,-6.11,1.71,{height:1.04});
  row('bush',78.94,-14.05,84.8,-13.7,1.46,{height:1.16});
  row('bush',140.12,-17.06,151.56,-17.16,1.57,{height:1.11});
  row('bush',52.81,12.72,59.42,12.68,1.5,{height:.91});
  row('bush',109.98,21.44,116.69,21.51,1.25,{height:1.16});
  // No supermarket here yet. A narrow strip of slabs and a fenced
  // inspection post cross an otherwise unpaved corner.
  poly('pavers',[164.04,9.42],[185.84,9.26],[185.84,10.12],[164.04,10.36]);
  put('gasBox',202.76,8.86,-A,{step:1.26,fenceWidth:.98});
  put('gasRiser',175.9,23.94,.04);
  for(let i=0;i<32;i++){
    const u=168+i*.97,v=21+3.44*Math.sin(i*1.76)+2.21*Math.sin(i*.35);
    put('bush',u,v,0,{height:1.14+.66*Math.cos(i*1.5)});
  }

  // The door slab and the two steps share a sill with the shaded store.
  for(const u of [1.32,11.21])raisedShop(shop,stairs,u,.289,2,1.13,.91,{rails:[]});
  for(const u of [-.1,2.77])shop.put('planter',u,1.44);
  shop.put('bin',12.52,1.11);
  shop.put('westBox',17.02,.67);
  car(215.29,-33.33,A,'#1b2024');
  for(let i=0;i<=8;i++){
    const v=-37.75+i*2.88;
    poly('paint',[212.68,v],[212.68,v+.096],[216.99+.075*i,v+.096],[216.99+.075*i,v]);
  }
  put('southMailbox',214.42,-11.42,-A);
  put('pole',215.92,-11.32,-A);
  poles([[215.97,6.08,-A],[215.21,44.31,-A],[214.36,80.47,-A]]);
  put('tree',214.81,10.66,0,{height:11.92});
  put('tree',217.26,24.5,0,{height:9.36});
  put('tree',216.58,31.68,0,{height:8.7});
  fence('southPicket',219.89,6.34,219.96,13.56,{fenceWidth:.128,gate:true});
  fence('southPicket',220.43,6.35,228.18,6.33,{fenceWidth:.11});
  fence('southPicket',219.91,36.58,220.13,50.43,{fenceWidth:.11});
  row('bush',218.49,36.87,218.79,48.3,1.48,{height:1.422});
}

// Irregular, shallow wet patches on the two unpaved approaches. Compute
// every scuff from the segment, so the two sides of a tile agree.
function drawSouthRuts(ctx,s){
  ctx.save();
  ctx.translate(s.x,s.z);ctx.rotate(Math.atan2(s.dz,s.dx));
  for(let i=0;i<s.d/.85;i++){
    const seed=.52*s.x+.19*s.z+i*5.3,y=Math.cos(seed*15)*2.12;
    const dark=Math.sin(seed*4.79)>.515;
    ctx.beginPath();
    ctx.ellipse(i*.85,y,.27+Math.abs(Math.cos(seed*3.12))*.92,.122+.25*Math.abs(Math.sin(seed)),.16*Math.sin(seed*3),0,Math.PI*2);
    ctx.fillStyle=dark?'#4c433b99':'#b1a08a6d';ctx.fill();
    if(dark&&i%2){
      ctx.beginPath();ctx.ellipse(i*.85,y,.56,.14,.08*Math.sin(seed),0,Math.PI*2);
      ctx.fillStyle='#9ea2a0a9';ctx.fill();
    }
  }
  ctx.restore();
}

// The patterns are tied to the individual wall runs. For example, 96 and
// 111 have almost identical footprints, but present different gables.
function drawLeninaSouthFace(B,F,i,L,H,bottom,q,m){
  const kind=m.southeast,{box,p,plane}=F,R=L*.5;
  if(kind==='tavern')return drawOkolitsa(B,F,i,L,H,bottom,q);
  if(kind==='cottage')return drawSouthCottage(B,F,i,L,H,bottom,q,m);
  const ochre='#b88852',cream='#ecdaa9',white='#e5ded2',rust='#c6866a',sill='#d8d1c5';
  const pink=kind==='corner96'||kind==='court111',court=kind==='court109',side=kind==='side13';
  const path=kind==='panel'&&i===1,front=path||court&&[0,2,4].includes(i)||side&&i===3;
  const blank=kind==='corner96'&&(i===2||i===5)||court&&(i===1||i===3)||kind==='panel'&&(i===0||i===2);
  const rise=(H-.937)/5,base=.784;
  const stripe=!pink&&(path||side||court);
  const n=Math.max(2,Math.round(L/3.62)),loggia=(u,k,w,style=0)=>{
    const y=base+k*rise,glass=(i*17+Math.round(u+10)*37+k*3)%11;
    const depth=style===2?1.073:.817,deck=style===2?.99:1.04;
    const open=glass===2||glass===5||glass===-3;
    box(u,y,.5*depth-.023,w,deck,depth,style===2&&k<3?'#875848':white,'balcony');
    if(open){
      plane(u,y+deck-.025,.137,w-.06,rise-deck,'#53483f');
      plane(u,y+deck+.037,.15,w*.81,1.71,'#b8c2c3','window3',.712);
    }else{
      plane(u,y+deck,depth-.08,w-.045,rise-deck-.114,'white','window'+(glass%3?5:3));
      if(q>1)for(let k=1;k<5;k++)box(u+w*(k/5-.5),y+deck,depth-.061,.036,rise-deck-.14,.043,sill);
      if(q&&!style)for(const d of [-1,1]){
        const end=B.frame(...p(u+d*(w/2-.022),y+deck,depth*.507-.01),F.a+d*Math.PI/2);
        end.plane(0,0,0,depth-.115,rise-deck-.105,'white','window3');
      }
    }
    box(u,y+rise-.122,depth*.5,w+.08,.122,depth+.093,'#9b9485');
  };
  plane(0,bottom,.068,L,base-bottom,pink?'#ad6856':'#925d47');
  if(q)for(let x=1;x<L-.5;x+=4.68)plane(x-R,.31,.095,.46,.209,'#3b3531');
  for(let k=0;k<5;k++){
    const y=base+k*rise,col=kind==='corner96'&&(i===2||i===5)?white:k===0&&stripe?'#dca55e':k<3?cream:white;
    const count=q?n:1;
    for(let j=0;j<count;j++){
      const u=((j+.5)/count-.5)*L;
      plane(u,y,.071,L/count,rise,col,q?'ceramic':'');
    }
    if(q)plane(0,y-.012,.079,L,.032,'#aca494');
  }
  if(blank){
    if(i===5&&kind==='corner96'){
      const l=-R+.63,r=R-.64;
      B.quad(p(l,-.37,1.3),p(r,-.37,1.3),p(r,.817,.08),p(l,.817,.08),'#b7806d','',.924);
      for(const x of [l,r])B.tri(p(x,-.37,1.3),p(x,.817,.08),p(x,-.37,.08),'#b97b63',.833);
      box(0,.808,.123,r-l+.08,.075,.173,'#f1e4ce');
    }
    if(i===2&&kind==='corner96'){
      plane(R-1.397,3.54,.14,1.62,.445,'white','Ленина  96',1);
      B.tri(p(R-1.99,3.557,.141),p(R-.8,3.557,.141),p(R-1.395,3.223,.141),'#315790',1);
    }
    return true;
  }
  function windowAt(u,k,w=1.61,shift=0){
    const y=base+k*rise+.684+shift;
    plane(u,y,.131,w,1.596,'white','window'+Math.abs(Math.round(u*11)+i+k*7)%6);
    if(q>1)box(u,y-.072,.139,w+.102,.081,.132,sill);
  }
  function pier(x,w,c=ochre){
    box(x,.751,.494,w,H-.724,.923,c);
    box(x,H+.027,.496,w+.103,.125,.978,'#cec6b6');
    if(q)plane(x,.953,.972,w*.891,H-1.17,c,'ceramic');
  }
  if(front){
    const count=path?4:1,bay=L/count;
    for(let j=0;j<count;j++){
      const u=(j+.5)*bay-R;
      const twin=path||side||court&&i===2;
      if(court&&i===2){
        for(const d of [-1,1]){
          const x=d*(R-2.27);
          for(let k=0;k<5;k++){
            loggia(x,k,3.539);
            windowAt(d*1.485,k,1.578);
          }
        }
        continue;
      }
      const width=side?2.785:3.568,w=twin?width*2+.24:width+.37;
      const center=u+(twin?0:(i===4?1:-1)*1.329);
      for(const d of [-1,1])pier(center+d*(w*.5+.152),.322,side?rust:ochre);
      if(twin)pier(center,.204,side?rust:ochre);
      if(q){
        for(const t of [-1,1])plane(u+t*(bay*.5-.298),base,.092,.524,H-.995,court?rust:cream);
      }
      for(let k=0;k<5;k++){
        if(twin)for(const d of [-1,1])loggia(center+d*(width*.5+.124),k,width-.061,side?2:1);
        else loggia(center,k,w-.027,1);
        if(twin||side){
          for(const d of [-1,1])windowAt(u+d*(w*.25+bay*.25+.101),k,side?1.327:1.767);
        }else{
          const d=i===4?1:-1;
          for(const x of [-.357,-.102,.378])windowAt(u+d*bay*x,k,1.587);
        }
      }
      box(center,H-.074,.221,w+.67,.479,.637,ochre);
      box(center,H+.396,.261,w+.817,.113,.681,sill);
      box(center-.4,H-.13,-3.49,2.053,1.013,1.057,'#99887a');
      box(center-.4,H+.868,-3.49,2.223,.102,1.197,'#514f4a');
    }
    if(path)plane(-R+.915,3.48,.166,1.644,.416,'white','Ленина  94',1);
    if(court&&i===4)plane(R-.986,3.538,.166,1.665,.442,'white','Ленина  109',1);
    if(side)plane(R-.77,3.325,.162,.917,.433,'white','13А',1);
    return true;
  }
  if(pink&&(i===0||i===4||i===5||i===8||i===2)){
    const central=i===2,accent=central||kind==='corner96'&&(i===5||i===8)?'#d5bc8c':rust;
    const w=central?7.809:3.384;
    plane(0,.747,.106,w+1.47,H-.846,accent,'ceramic');
    for(let k=0;k<5;k++){
      if(!central||k)for(const d of (central?[-1,1]:[0]))loggia(d*1.968,k,central?3.826:w);
      if(central&&!k)for(const d of [-1,1])windowAt(d*1.861,k,2.037);
      if(!central)for(const d of [-1,1])windowAt(d*(R*.674),k,1.498);
    }
    if(central)plane(-R+1.36,3.305,.146,1.668,.425,'white','Ленина  111',1);
    return true;
  }
  const count=pink&&(i===1||i===3)?1:n;
  for(let j=0;j<count;j++){
    const u=L*((j+.5)/count-.5);
    for(let k=0;k<5;k++){
      if(!k&&count>=4&&j%5===1){
        plane(u,.189,.201,1.485,2.377,'white','door');
        box(u,.01,.58,2.121,.247,1.2,'#aca89e');
        box(u,2.571,.69,2.609,.179,1.461,'#9d9687');
      }else if(k&&count>=4&&j%5===3)loggia(u,k,Math.min(L/count-.2,3.36));
      else windowAt(u,k,Math.min(L/count-.43,1.89));
    }
  }
  return true;
}

// The continuous shopfront follows three almost collinear segments. Keep
// its physical outline. Set the items relative to the longest one instead
// of repeating the doors on each little change of direction.
function drawOkolitsa(B,F,i,L,H,bottom,q){
  const {p,box,plane}=F,R=L*.5,ink='#372f29',paper='#e9e3d3',blue='#2b537a',red='#6b3f2f';
  plane(0,bottom,.052,L,.539-bottom,'#514f4a');
  box(0,H-.166,.082,L+.074,.174,.391,paper);
  if(i===3||i===5)return true;
  if(i!==4){
    if(i===0)plane(R-1.355,2.822,.122,2.078,.347,'white','Кооперативная  10',1);
    else for(let j=0;j<Math.floor(L/4.49);j++){
      const u=(j+.5)*L/Math.floor(L/4.49)-R;
      plane(u,1.253,.062,1.742,1.429,'white','window4');
      if(q)for(let k=-4;k<=4;k++)box(u+k*.18,1.25,.137,.029,1.427,.029,ink);
    }
    return true;
  }
  for(const [j,x] of [-3.61,4.441,7.88,14.98].entries()){
    const u=x-R,w=2.172;
    box(u,.91,.061,w+.204,2.018,.113,'#c7beab');
    plane(u,1.018,.127,w,1.838,'white','window3');
    box(u,.937,.177,w+.144,.092,.271,paper);
    if(q){
      box(u,2.442,.169,w,.034,.058,ink);
      for(let k=-6;k<=6;k++){
        B.rod(p(u,1.015,.204),p(u+k*.171,2.809,.204),.013,ink,4);
        box(u+k*.17,1.013,.188,.024,1.826,.024,ink);
      }
    }
    if(!j){
      box(u,1.041,.27,2.096,.269,.35,'#744331');
      if(q)for(let l=-6;l<=6;l++){
        F.post(u+l*.131,1.312,.324,.068,.207,'#627734',.099,5);
        F.post(u+l*.129,1.518+.05*Math.sin(l),.338,.047,.106,l%2?'#b5464c':'#d19736',.076);
      }
    }
    if(j===1){
      plane(u,3.102,.273,2.381,.29,'white','ЗАКУСОЧНАЯ',1);
      plane(u,2.762,.275,2.381,.34,'white','ОКОЛИЦА',1);
    }
  }
  for(const x of [1.32,11.21]){
    const u=x-R,open=x>5;
    box(u,.18,.04,1.741,2.691,.113,ink);
    if(open){
      plane(u,.293,.123,1.544,2.447,'#211d19');
      const leaf=B.frame(...p(u+.78,.293,.122),F.a-1.823);
      leaf.box(.615,0,0,1.23,2.4,.103,red,'balcony');
      leaf.box(1.122,.832,.083,.061,.282,.076,'#b3ac9d');
      box(u,2.422,1.627,2.117,.592,.118,blue);
      plane(u,2.713,1.691,2.072,.281,'white','МАГАЗИН «ОКОЛИЦА»',1);
      plane(u,2.429,1.691,2.072,.286,'white','П Р О Д У К Т Ы',1);
    }else{
      plane(u,.293,.113,1.51,2.472,'#896349','door');
      plane(u+.48,1.64,.13,.433,.472,'#dcd5c6');
    }
    // A shallow cylindrical sheet supported on triangular brackets.
    const top=(t,z)=>p(u+1.415*Math.sin(t),2.703+.52*Math.cos(t),z);
    const n=q?14:6;
    for(let k=0;k<n;k++){
      const a=Math.PI*(k/n-.5),b=a+Math.PI/n;
      B.quad(top(a,.17),top(b,.17),top(b,1.64),top(a,1.64),blue,'',.761+.221*Math.cos(a));
      B.rod(top(a,1.643),top(b,1.643),.029,ink,4);
    }
    for(const d of [-1,1]){
      const x=u+d*1.382;
      B.rod(p(x,1.99,.171),p(x,2.691,1.557),.029,ink,4);
      B.rod(p(x,2.691,.171),p(x,2.691,1.681),.031,ink,4);
    }
  }
  return true;
}

// The pale garden gable at the entrance to Tsiolkovskogo is considerably
// lower and much farther from the kerb than the block opposite it.
function drawSouthCottage(B,F,i,L,H,bottom,q,m){
  const {box,plane}=F,R=L/2,n=Math.max(2,Math.round(L/3.494));
  plane(0,bottom,.052,L,.497-bottom,'#925944');
  const short=L<11;
  for(let j=0;j<n;j++){
    const u=L*((j+.5)/n-.5),white=m.white??(i===2||i===3&&j<n/2);
    plane(u,.492,.069,L/n,H-.587,white?'#dedacc':'#d69d7f',q?'brick':'');
    if(short&&j%3===0)continue;
    if(!short&&j===n-2&&i!==m.front){
      plane(u,.212,.118,1.055,2.281,'white','door');
      box(u,2.503,.542,1.884,.123,1.207,'#827b6e');
      continue;
    }
    const w=short?1.196:1.393;
    plane(u,.98,.101,w,1.629,'white','window'+(i+j)%3);
    box(u,.883,.147,w+.159,.113,.20,'#ede2c9');
    if(q>1)for(const d of [-1,1])box(u+d*(w/2+.033),.978,.128,.09,1.669,.117,'#ede2cc');
  }
  box(0,H-.214,.087,L+.19,.144,.282,'#cbbda3');
  return true;
}

function drawSouthProp(B,F,o,q){
  const {kind,step}=o,{p,post,plane,box}=F,steel='#666964',blue='#29588a',yellow='#e6b73a';
  if(kind==='gasRiser'||kind==='gasBox'){
    post(-.17,-.07,0,.063,1.501,yellow);
    B.rod(p(-.17,1.431,0),p(.19,1.431,0),.059,yellow);
    post(.19,-.137,0,.058,1.623,yellow);
    if(kind==='gasBox'){
      box(0,.448,0,.77,.591,.409,yellow);
      box(0,.654,.208,.337,.207,.027,'#b28428');
      for(const d of [-1,1])for(const x of [-.61,.61]){
        post(x,-.173,d*.519,.042,1.261,blue);
        for(const y of [.23,1.046]){
          box(0,y,d*.518,1.22,.043,.036,blue);
          box(x,y,0,.036,.043,1.036,blue);
        }
      }
      if(q)for(let i=-4;i<=4;i++)for(const d of [-1,1]){
        box(i*.119,.222,d*.518,.025,.827,.029,blue);
        box(d*.611,.222,i*.105,.028,.827,.029,blue);
      }
    }
    return true;
  }
  if(kind==='southMailbox'){
    post(0,-.158,0,.064,1.658,steel);
    box(0,.89,0,.58,.718,.294,blue);
    box(0,1.438,.153,.421,.041,.086,'#1c344b');
    box(0,1.116,.152,.236,.13,.026,'#e4dfcd');
    return true;
  }
  if(kind==='southRamp'){
    const a=p(-1.32,-.06,.857),b=p(1.32,.525,.857),c=p(1.32,.525,-.857),d=p(-1.32,-.06,-.857);
    B.quad(a,b,c,d,'#9b9487','',1);
    B.quad(a,b,p(1.32,-.27,.857),p(-1.32,-.27,.857),'#8f8277','',.82);
    for(const k of [-1,1])B.rod(p(-1.32,.073,k*.857),p(1.32,.65,k*.857),.101,'#716960',4);
    return true;
  }
  if(kind==='southPicket'){
    const timber=o.tint||'#416954',white='#e1dccd',h=o.gate?1.834:1.48;
    post(-step/2,-.223,0,.067,h+.31,steel,.067,5);
    for(const y of [.248,h-.321])box(0,y,0,step,.091,.092,timber);
    const n=q?Math.ceil(step/.153):1;
    for(let j=0;j<n;j++){
      const u=step*((j+.5)/n-.5);
      box(u,-.154,.063,step/n-(q?.014:0),h+.104,.068,timber);
      if(q)box(u,h-.05,.063,step/n-.012,.048,.069,white);
    }
    if(o.gate)for(const d of [-1,1]){
      B.rod(p(d*step/2,.132,.125),p(-d*step/2,h-.16,.125),.042,white,4);
    }
    return true;
  }
  return false;
}
