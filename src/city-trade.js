'use strict';

// Commercial terraces between the church and Rabochiy lane. x runs along the
// front, positive z points out to the road. Both parts of No. 62 share a wall.
function detailLeninaTrade({model,site,grades,stairs}){
  const angle=-1.7685, A=Math.PI/2;
  const {point,put,row,poly,zone,car}=site(-732.2,809,angle);
  const a=Math.atan2(-44.9,-5.8),b=Math.atan2(-29.3,-3.8);
  const north=site(-821,1348.15,b),south=site(-816.6,1386.45,a);
  model(201483087,{trade:'electronics',color:'#babcbb',floors:1,floorHeight:4.83,flatRoof:true,sill:north.point(0,.35)});
  model(160393855,{trade:'emporium',color:'#dec4ad',floors:2,floorHeight:4.51,flatRoof:true,sill:south.point(0,.25)});
  const laneDir=Math.atan2(7.4,-39.4),lane=site(-823.1,1441.1,laneDir);
  const shopBottom=lane.point(-3.06,5.69);
  model(1427478155,{trade:'lane',sill:shopBottom,floorHeight:3.26,color:'#e4dfd6',balcony:true,ends:true,balconyPaint:'#cbccc1',flatRoof:true});
  model(201776861,{trade:'corner',color:'#e5e0d6',balcony:true,ends:true,balconyPaint:'#c7c7bf',flatRoof:true});
  // Ground follows the embankment, not the top of the parapet. Each flight
  // has a level apron at its head and a corresponding walkable profile.
  const ledge=point(534,-8.7);
  const shopRise=[[0,0],[3.57,1.44],[5.76,1.44]];
  stairs.push({x:shopBottom[0],z:shopBottom[1],a:laneDir+Math.PI,anchor:shopBottom,half:1.31,profile:shopRise});
  lane.put('shopStairs',-3.06,5.69,Math.PI,{half:1.31,profile:shopRise,counts:[9,1],rails:[-1.23,0,1.23]});
  function slope(center,dir,half,fade,profile){
    grades.push({x:center[0],z:center[1],a:dir,anchor:ledge,half,fade,profile});
  }
  slope(north.point(0,0),b+Math.PI,14.7,6.8,[[-8.3,0],[-5.7,.76],[-3.72,1.66],[-2.2,1.7],[.04,2.38],[35.8,2.38]]);
  slope(south.point(0,0),a+Math.PI,22.64,8.1,[[-19,.32],[-15,.63],[-10,1.17],[-6.72,1.28],[-1.71,2.37],[39.6,2.37]]);
  const terrace=(s,u,v,facing,half,profile,counts,rails,stone=false)=>{
    const anchor=s.point(u,v),o={x:anchor[0],z:anchor[1],a:facing,half,anchor,profile};
    stairs.push(o);
    s.put('shopStairs',u,v,facing-(s===north?b:a),{half,profile,counts,rails,stone});
  };
  terrace(north,0,3.54,b+Math.PI,14.56,[[0,0],[1.97,.72],[3.6,.72]],[5,1],[-13.83,-5.8,4.7,13.83]);
  const flank=north.point(-18.78,8.01);
  slope(flank,b+Math.PI,3.37,3.8,[[-1,0],[0,0],[3.64,1.13],[4.66,1.13],[8.52,2.38],[17,2.38]]);
  terrace(north,-18.78,8.01,b+Math.PI,3.37,[[0,0],[3.22,1.19],[4.69,1.19],[7.91,2.38],[14.5,2.38]],
    [7,1,7,1],[-3.16,0,3.16]);
  terrace(south,.29,6.63,a+Math.PI,8.45,[[0,0],[4.39,1.12],[6.71,1.12]],[7,1],[-7.96,-2.62,2.62,7.96],true);
  north.rect('pavers',-22.1,-13.7,-14.5,8.24);
  north.rect('pavers',-14.54,-1,14.75,5.23);
  south.rect('pavers',-23.4,-1.47,26.8,5.53);
  south.rect('pavers',-8.37,4.7,8.92,16.9);
  south.rect('pavers',22.52,-39.35,27.23,11);
  poly('pavers',[524,-13.93],[614,-15.31],[615.1,-12.1],[525,-10.54]);
  poly('pavers',[546.14,8.64],[651.83,8.68],[653.5,10.87],[546,10.88]);
  zone('Дом торговли',[559,-15.1],[611.5,-17.8],[604.2,-75],[553.1,-71]);
  // Irregular spruce spacing and gaps towards the steps and diagonal path.
  for(const [u,v,h] of [[532.69,-8,4.2],[537,-8.6,5.2],[541,-7.7,5.54],[544.56,-8.7,4.35],
    [549.5,-8.4,6.52],[555.7,-8.9,5.8],[561,-8.1,6.33],[566,-8.8,7.54],[572.5,-8.2,5.68],
    [578,-7.4,7.1],[581.1,-7.91,4.12],[587.1,-8.23,4.54],[594,-8.62,7.3],[600,-7.9,7.8],
    [605.7,-8.25,8.25],[610.75,-8.37,5.09],[562.5,-19,8.2],[568.8,-18,6.63],[596.74,-20,8.4]])
    put('fir',u,v,u*.315,{height:h});
  put('limit50',614.56,-8.22,A);
  put('bin',567.7,-14.2);
  put('bin',599.53,-14.32);
  put('seat',596,-15.3);
  // Opposite the shops the footways cross the riverside lawn.
  for(let i=0;i<9;i++){
    const u=542+11.3*i+Math.sin(i*3.2);
    put('tree',u,32+Math.cos(i*3.93)*11,i*.92,{height:9+Math.cos(1.33*i)*2.09,willow:i%4!==2});
  }
  row('bush',595.49,18.89,601.73,15.77,1.37);
  // The cut-in parking lies on the south side, beyond the corner of the lane.
  poly('parking',[624.5,-19.3],[629.82,-19.9],[625.56,-71.89],[618.77,-72.6]);
  poly('pavers',[630.41,-14.75],[634.35,-14.43],[630.25,-76.02],[625.39,-76.1]);
  poly('pavers',[631.56,-13.19],[651.64,-13.86],[653.4,-16.31],[633.07,-17.48]);
  poly('pavers',[633.22,-31.25],[642.92,-32.1],[642.82,-35.24],[632.92,-35.17]);
  poly('pavers',[630.61,-47.6],[638.37,-47.6],[638.74,-32.84],[632,-32.84]);
  poly('pavers',[633.79,-30.13],[643.18,-30.5],[643.09,-36.03],[633.36,-35.94]);
  poly('pavers',[639.76,-19.62],[644,-19.6],[642.35,-31.56],[639.32,-31.67]);
  for(const [v,color,shape,back] of [[-22.8,'#e1e0cf','classic'],[-25.51,'#adb5b5','hatch'],
    [-28.27,'#788383','classic',true],[-37.1,'#344739','jeep'],[-39.98,'#3f494e','saloon'],
    [-42.89,'#a4aaad','saloon',true],[-46.1,'#eee9d9','hatch'],[-49,'#b5babc','saloon'],[-64.78,'#575981','classic',true],
    [-67.56,'#acac9e','hatch'],[-70.25,'#4e585c','wagon',true]])
    car(629.36+v*.106,v,(back?-A:A)+.1+.031*Math.sin(v),color,shape);
  put('yardSign',625.34,-16.89,.092);
  put('lamp',616.78,-17.37,1.67);
  put('lamp',613.61,-47.47,1.67);
  put('lamp',610.65,-72.51,1.67);
  for(const [u,v] of [[636.8,-21],[634.37,-49.4],[633.84,-53.97],[633.7,-70.85]])
    put('tree',u,v,u*1.6,{height:9.41+1.6*Math.sin(v),birch:v<-35});
}


// Lattice girders carry the lettering above the cornice. The open space
// around and within the red letters is alpha-tested in the shared atlas.
function tradeRoofSign(B,F,label,x,h,width,depth,q){
  const {p,box,plane}=F;
  const steel='#50443c',H=label==='ДИКСАЛ'?1.68:1.55,N=Math.ceil(width/3);
  if(q){
    for(const y of [.23,H-.23])box(x,h+y,depth-.14,width,.069,.096,steel);
    for(let i=0;i<=N;i++){
      const u=x+width*(i/N-.5);
      box(u,h-.54,depth-.2,.071,H+.23,.113,steel);
      if(q>1)B.rod(p(u,h+H-.26,depth-.21),p(u,h-.33,depth-1.6),.046,steel,4);
    }
  }
  plane(x,h-.16,depth,width,H+.23,'white',label,1.13);
}
function drawTradeFace(B,F,i,L,H,bottom,q,role){
  const {p,box,plane}=F,R=L*.5;
  const salmon='#deaf99',rust='#a86955',metal='#5a5751';
  function pane(x,y,t,w,h,cols,rows,door=false){
    plane(x,y,t,w,h,'#353e41');
    for(let k=0;k<rows;k++)for(let j=0;j<cols;j++){
      const u=x+(j+.5-cols/2)*w/cols,v=y+k*h/rows;
      const col=['#485457','#596765','#65777a','#8c9895'][Math.min(3,Math.floor(4*k/rows)+((j+2*k)%3===1?1:0))];
      plane(u,v+.04,t+.018,w/cols-.06,h/rows-.078,col);
      if(q>1&&k===rows-1)
        B.tri(p(u-w/cols*.46,v+.18,t+.029),p(u-w/cols*.46,v+h/rows-.08,t+.029),p(u+w/cols*.46,v+h/rows-.08,t+.029),'#8f9ea0',.87);
    }
    const rail='#e2e2d9';
    for(let j=0;j<=cols;j++)plane(x+(j-cols/2)*w/cols,y,t+.044,.071,h,rail);
    for(let k=0;k<=rows;k++)plane(x,y+k*h/rows-.034,t+.047,w,.079,rail);
    if(door){
      box(x,y+1.02,t+.11,w,1.22,.11,'#645f56');
      for(const d of [-1,1])plane(x+d*1.03,y-.11,t+.182,2.025,2.53,'white','door');
      if(q)box(x,y+2.42,t+.45,4.32,.1,1.05,'#b3b6b1');
    }
  }
  if(role==='lane'||role==='corner')return drawLaneCorner(B,F,i,L,H,bottom,q,role);
  if(role==='electronics'){
    if(i===1||i===2||i===3||i===4)return true; // abuts the taller block
    box(0,bottom,.093,L,.36-bottom,.21,'#796963');
    box(0,H-.6,.117,L,.78,.28,'#b8bcbb');
    if(i===6){
      const step=(L-.56)/4;
      for(let j=0;j<4;j++){
        const x=(j-1.5)*step;
        box(x,.02,.196,step-.12,3.98,.14,'#862a27');
        pane(x,.21,.286,step-.48,2.95,4,2,j===1);
        box(x,3.23,.33,step-.11,1.03,.22,'#bb2e27');
      }
      plane(-step,3.34,.455,step*1.63,.8,'white','К О М П Ь Ю Т Е Р Ы');
      plane(.5*step,3.34,.455,step*.55,.8,'white','И / Т');
      plane(1.48*step,3.34,.455,step*.94,.8,'white','БЫТОВАЯ ТЕХНИКА');
      tradeRoofSign(B,F,'ДИКСАЛ',-2,H+.19,10.22,-.32,q);
      if(q)for(let k=0;k<5;k++)box((k-2)*step,.02,.2,.26,4.3,.57,'#c7cac9');
      box(0,4.28,.44,L+.26,.12,1.37,'#878d8d');
    }else if(i===5){
      tradeRoofSign(B,F,'ДИКСАЛ',R-10.2,H+.21,9.3,-.17,q);
      const n=Math.ceil(L/1.53);
      if(q)for(let j=0;j<n;j++)plane(-R+(j+.5)*L/n,.42,.122,.022,H-.88,'#868c8c');
      for(let j=0;j<4;j++){
        const x=R-3.98-3.77*j;
        plane(x,1.4,.15,1.44,.68,'white','window1');
        box(x,2.69,.36,1.17,.88,.62,'#d7d9d4');
        plane(x,2.69,.688,1.16,.85,'white','ac');
        if(q)for(const d of [-.42,.42])box(x+d,2.6,.38,.064,.076,.79,metal);
      }
      box(R-2.66,.47,.19,.3,H-.73,.28,'#ae291f');
      if(q)box(R-9.3,.41,.145,17.38,.29,.26,'#ae3427');
    }else if(i===0){
      plane(0,1.3,.1,5.1,1.12,'white','window5');
    }
    return true;
  }
  if(role==='emporium'){
    const front=i===0,side=i===1;
    if(i===2){
      box(0,3.27,1.9,L+.15,.175,3.91,'#606260');
      for(let j=0;j<12;j++){
        const x=-R+(j+.5)*L/12;
        if(j%2===0)box(x,-.3,3.55,.09,3.64,.09,'#50473f');
        plane(x,5.08,.14,2.44,1.78,'white','window5');
        plane(x,j%4===0?.12:.94,.139,1.22,j%4===0?2.45:1.55,'white',j%4===0?'door':'window0');
      }
      return true;
    }
    if(!front&&!side)return true;
    const start=-R+.09,len=front?L-.16:25.04,N=front?7:4,span=len/N;
    box(0,bottom,.181,L,.29-bottom,.39,'#9b6151');
    box(0,H-1.06,.53,L+.14,1.18,1.17,'#dba387');
    box(0,H-.11,.63,L+.23,.24,1.23,'#d1cbc3');
    box(0,H-1.21,.51,L+.2,.145,1.14,'#9a654f');
    for(let k=0;k<N;k++){
      const x=start+(k+.5)*span,entry=front&&k===3;
      plane(x,.035,.086,span,H-1.27,'#65534a');
      pane(x,.2,.14,span-1.06,H-1.82,4,4,entry);
      box(x,.13,.48,span,.17,.98,'#af8372');
      if(q)box(x,H*.485,.24,span-.72,.174,.26,'#e1d7cb');
    }
    for(let k=0;k<=N;k++){
      const x=start+k*span;
      box(x,-.03,.559,front?.94:.85,H-1.15,1.09,salmon);
      box(x,bottom,.57,1.01,.54-bottom,1.155,rust);
      if(q>1)for(let j=1;j<11;j++)plane(x,.46+j*.693,1.112,.89,.018,'#c5907e');
    }
    if(side){
      const span=(L-len)/4;
      for(let j=0;j<4;j++){
        const x=R-span*(j+.5);
        for(let k=0;k<2;k++){
          const door=(j===0||j===2)&&!k;
          plane(x,door?.07:k*4.06+1.33,.142,door?1.18:1.66,door?2.36:1.52,'white',door?'door':'window3');
        }
      }
      box(R-span*2.5,2.48,.3,2.22,.55,.72,'#33764d');
      plane(R-span*2.5,2.52,.68,2.09,.45,'white','АПТЕКА');
      for(const m of [.5,2.5])for(let n=0;n<3;n++)box(R-span*m,-.25+n*.122,.48-n*.12,2.1,.13,1.26-n*.24,'#ae8b77');
      tradeRoofSign(B,F,'ДОМ ТОРГОВЛИ',start+len*.5,H+.66,17.4,.62,q);
    }else{
      tradeRoofSign(B,F,'ДОМ ТОРГОВЛИ',1.68,H+.54,20.56,.68,q);
      box(0,2.69,1.15,7.88,.27,2.23,'#b3ab9e');
      box(0,2.64,2.25,8.12,.51,.19,'#9d624c');
      // Temporary open scaffolding on the north end in the October panoramas.
      if(q){
        for(let j=0;j<6;j++){
          const x=-R+2.58*j;
          for(const d of [1.32,2.43])box(x,-.44,d,.078,H+.78,.078,metal);
          if(j===5)continue;
          for(let k=0;k<4;k++){
            const h=.14+2.32*k;
            box(x+1.28,h,1.87,2.57,.087,1.26,k%2?'#8a6e53':'#957963');
            B.rod(p(x,h,2.44),p(x+2.58,h+2.29,2.44),.042,metal,4);
            if(q>1)B.rod(p(x,h+2.29,2.44),p(x+2.58,h,2.44),.042,metal,4);
          }
        }
      }
    }
    return true;
  }
  return false;
}

function drawTradeProp(B,F,o,q){
  const {box,post,plane,p}=F;
  if(o.kind==='yardSign'){
    post(0,-.17,0,.052,3.11,'#767978');
    box(0,1.97,0,.75,1.08,.069,'#e8e8d8');
    plane(0,2,.043,.694,1.025,'#1c5188');
    plane(.147,2.37,.053,.29,.57,'#eeeede');
    for(const x of [.083,.203])for(const y of [2.77,2.64,2.51])plane(x,y,.069,.073,.068,'#264e78');
    plane(-.161,2.42,.061,.041,.3,'#e9e9da');
    F.disk(-.161,2.78,.061,.069,'#e9e9da');
    for(const d of [-1,1])B.rod(p(-.161,2.48,.063),p(-.161+d*.105,2.35,.063),.023,'#e9e9da',4);
    plane(0,2.1,.059,.55,.125,'#edeedd');
    plane(0,2.21,.06,.36,.076,'#edeedd');
    return true;
  }
  if(o.kind!=='shopStairs')return false;
  const {half,profile,counts,rails,stone}=o,iron='#dfdfd1';
  for(let k=0;k<profile.length-1;k++){
    const [v,h]=profile[k],[V,H]=profile[k+1],n=counts[k],step=(V-v)/n;
    for(let j=0;j<n;j++){
      const y=h+(j+1)*(H-h)/n+.041;
      box(0,y-1.58,v+(j+.5)*step,2*half,1.58,step+.009,j%2?'#b9b5b1':'#aca9a3');
      if(q)box(0,y-.06,v+j*step,2*half+.027,.061,.045,'#dad8cd');
    }
    if(stone)for(const d of [-1,1]){
      const x=d*(half+.18),w=.24;
      for(const side of [x-w,x+w])
        B.quad(p(side,h-1.4,v),p(side,H-1.4,V),p(side,H+.56,V),p(side,h+.56,v),'#994f42','',.82);
      B.quad(p(x-w,h+.56,v),p(x+w,h+.56,v),p(x+w,H+.56,V),p(x-w,H+.56,V),'#d0b1a1');
      box(x,h-1,v,.472,1.57,.09,'#984c41');
    }
    if(!q)continue;
    for(const x of rails){
      for(let j=0;j<=n;j+=2){
        const t=j/n;
        post(x,h+(H-h)*t,v+(V-v)*t,.033,1.01,iron);
      }
      post(x,H,V,.038,1,iron);
      for(const y of [.48,.99])B.rod(p(x,h+y,v),p(x,H+y,V),.043,iron,6);
    }
  }
  return true;
}

function drawLaneCorner(B,F,i,L,H,bottom,q,role){
  const {box,plane}=F,R=L*.5;
  if(role==='corner'&&i===3){
    // End of the shop strip facing Lenina. The residential floors continue.
    const x=-R+5.88;
    box(x,.09,.22,10.43,3.14,.54,'#efe9da');
    plane(x,2.4,.51,10.41,.84,'white','ДЕТСКИЕ ЗАБАВЫ',1.14);
    for(const n of [-1,0,1])plane(x+n*3.1,n?.74:.09,.54,n?2.24:1.75,n?1.54:2.24,'white',n?'window5':'door');
    return false;
  }
  if(role==='corner'&&i===2){
    for(let n=0;n<5;n++)plane(-R+1.23,1.31+n*3.06,.07,.87,1.37,'white','window1');
    return true;
  }
  if(role!=='lane'||i!==9)return false;
  const red='#a5624b';
  plane(0,bottom,.093,L,.86-bottom,'#834939');
  for(let k=0;k<14;k++)plane(-R+(k+.5)*L/14,.87,.047,L/14,H-1.11,'#dedace',q>1?'brick':'');
  if(q){
    plane(0,H-.79,.061,L,.095,red);
    for(let k=0;k<33;k++)plane(-R+(k+.5)*L/33,H-.55,.062,.61,.173,red);
    for(const x of [R-.16,R-6.21,R-9.16,R-12.31,R-16.05,R-22.11,R-26.32,R-31.95,R-35.84])
      for(let n=0;n<10;n++)plane(x,H-.91-n*1.41,.087,.27,.39,red);
  }
  const spans=[[3.06,5.91],[7.74,0],[10.78,2.89],[14.22,3.49],[17.86,0],[21.5,3.85],
    [24.94,3.01],[28.03,0],[31.08,2.91],[34.24,2.91],[37.36,0]];
  for(const [index,[u,w]] of spans.entries()){
    const x=R-u;
    for(let k=0;k<5;k++){
      const y=.62+k*3.24;
      if(!k&&u<12.15)continue;
      if(!w)plane(x,y+.31,.11,1.36,1.62,'white','window'+((index+k)%6));
      else{
        const front=k?1.21:.26, trim=(k+index)%4?'#ecebe2':'#866f56';
        box(x,y,.5,w,.85,front*1.28,'#b2aea4','balcony');
        box(x,y+.85,.54,w,1.96,front*1.2,'#94a097');
        const N=Math.round(w/.951);
        for(let l=0;l<N;l++){
          const gx=x+(l+.5-N/2)*w/N;
          plane(gx,y+.91,.56+front*.6,w/N-.046,1.79,(l+k+index)%3?'#57676a':'#748385');
          plane(gx-w/N*.5,y+.86,.57+front*.6,.05,1.94,trim);
        }
        plane(x,y+2.35,.588+front*.6,w,.053,trim);
        box(x,y+2.79,.58,w+.095,.183,front*1.22,'#acaa9d');
      }
    }
  }
  box(R-3.06,bottom,.84,6.01,1.46-bottom,1.84,'#744a41');
  box(R-3.06,1.44,.45,6.02,2.44,1.04,'#ccc0a7');
  for(let n=-1;n<=1;n++)plane(R-3.06+n*1.85,1.48,1.012,1.79,2.31,'white',n?'window3':'door');
  box(R-3.06,3.75,.65,6.08,.96,1.52,'#233c61');
  plane(R-3.06,3.76,1.42,5.91,.91,'white','КЛЁВОЕ МЕСТО',1.19);
  for(const x of [R-6.71,R-10.87])box(x,-.25,2.81,.118,3.14,.118,'#e4e6d9');
  box(R-8.73,2.58,1.48,5.04,.23,3.03,'#e3e1d7');
  box(R-8.73,2.72,2.83,5.05,.74,.38,'#e9ecdf');
  plane(R-8.73,2.74,3.04,4.76,.7,'white','АКВАМИР',1.11);
  if(q)for(let k=0;k<20;k++)for(const y of [2.78,3.36])F.disk(R-11+k*.239,y,3.058,.039,'#2c5086',.91,6);
  box(R-8.75,-.4,.34,5.38,2.98,.85,'#e4e0d7');
  plane(R-8.9,.05,.79,1.44,2.44,'white','door');
  return true;
}
