'use strict';

// North leg of the museum roundabout. u follows Lenina from eastern Frunze,
// v is positive towards the school. The two driveways are off by 4.3 metres.
function detailLeninaRing({model,site,grades,stairs}){
  const A=Math.PI/2,street=site(-949.05,2060.45,-1.405);
  const {point,car,rect,poly,put,row}=street;
  const front=streetFront(site,201394105,29),flank=streetFront(site,201394105,26);
  const sill=levelFront(front,grades,10.88,-9.6,5.63);
  // One perimeter for collision and addresses. The six-storey brick corner
  // projects beyond the neighbouring five-storey rendered apartment sections.
  model(201394105,{ringSections:'east',front:29,floors:6,sill,flatRoof:true,noChimney:true,
    floorHeight:3.26,color:'#d4ccba',roof:'#867974'});
  model(160468999,{ringSections:'west',front:0,floors:10,sill:point(523.4,46.6),
    flatRoof:true,noChimney:true,floorHeight:3.09,color:'#c7c3b4',roof:'#8e7669'});
  for(const [x,half] of [[1.94,1.31],[8.95,1.47],[14.98,1.23]]){
    raisedShop(front,stairs,x,1.16,7,half,1.84,{open:true});
  }
  raisedShop(front,stairs,17.04,1.16,7,.623,1.78,{open:true,rails:[.55]});
  // Follow the surveyed left elevation round the corner under the fourth canopy.
  const entrance=flank.point(4.05,1.3);
  grades.push({x:entrance[0],z:entrance[1],a:flank.a,anchor:sill,
    half:4.66,profile:[[-1.88,0],[4.19,0]],fade:4.72});
  raisedShop(flank,stairs,4.05,1.16,7,1.39,1.66,{open:true});
  rect('pavers',488.63,-25.1,499.6,-13.7);
  rect('pavers',493.43,-54.4,500.64,-19.2);
  poly('pavers',[491.28,-17.35],[494.14,-23.06],[501.67,-25.5],[519.85,-25.09],
    [521.12,-17.03],[518.7,-13.02],[494.46,-13.86]);
  poly('parking',[487.4,-3.3],[486.1,-17.1],[489.79,-14.7],[494.83,-14.07],
    [518.26,-13.31],[522.83,-15.86],[524.02,-4.24],[526.04,.68],[517,1.86]);
  paintStreetCurb(put,[[486.87,-16.81],[489.79,-14.7],[494.83,-14.07],[518.26,-13.31],
    [522.83,-15.86],[524.02,-4.24]]);
  paintStreetCurb(put,[[494.83,-43.27],[494.83,-25.43]]);
  // Nose-in compact, empty space, then three sedans. The silver car in
  // the access lane and the van heading for the zebra are passing traffic.
  car(493.45,-10.59,3.257,'#514c48','hatch');
  car(501.63,-10.64,3.066,'#c7c6ba');
  car(504.61,-10.48,2.994,'#7b7880');
  car(507.58,-10.47,2.973,'#373944');
  car(520.33,-10.28,1.581,'#202933','wagon');
  rect('parking',485.64,-43.27,494.83,-25.43);
  car(490.68,-33.12,-1.498,'#577381','hatch');
  car(490.47,-36.53,-1.53,'#28443e');
  put('twinLight',511.66,-14.96,0,{next:point(555.71,-9.84)});
  put('noticeFrame',473.82,-12.97,.024,{step:2.33,fenceWidth:.107});
  put('pole',555.71,-9.84);
  put('pole',607.48,-12.49,0);
  // Kiosks and service shop at the far end of the lane.
  const shop=streetFront(site,201394128,5);
  model(201394128,{ring:'furniture',front:5,flatRoof:true,color:'#995744',roof:'#705c52',
    floorHeight:4.03,floors:1,sill:levelFront(shop,grades,15.2,-4.38,4.15)});
  rect('parking',465.7,-70.93,494.91,-64.16);
  rect('pavers',500.25,-57.01,522.16,-53.36);
  car(488.02,-66.87,A-.06,'#2d4d40','classic');
  for(const [id,n,w,c] of [[201394098,0,6,'#ebd7b6'],[201394101,3,4,'#dec099'],[201394106,3,4,'#e7d4b0']]){
    model(id,{front:n,wings:w,flatRoof:true,color:c,floors:5,floorHeight:3.03,balcony:true,ring:'court'});
  }
  for(const [u,v,h] of [[521.24,-20.3,4.58],[529.72,-21.51,3.21],[537.86,-21.74,4.1],
    [540.79,-19.13,3.66],[550.13,-20.04,3.11],[559,-19.41,6.32],[567.03,-19.34,6.94],[578.1,-20.83,6.08]]){
    put('tree',u,v,0,{height:h,width:.89});
  }
  row('bush',533.18,-21.67,542.17,-21.51,1.65,{height:1.04});
  row('bush',550.47,-22.94,570.41,-21.91,2.21,{height:1.31});
  playfieldArea(street);
}

function playfieldArea(street){
  const {car,rect,put,row,fence,poly}=street;
  // A separate parking strip by the tall mesh behind the goals. Keep the
  // through drive, its junction and the sidewalk along 91A entirely open.
  fence('bhzSchoolGate',481.24,25.19,480.44,75.2,{fenceWidth:.093});
  fence('courtMesh',476.82,27.8,476.17,44.38,{fenceWidth:.09});
  fence('courtMesh',477.66,46.63,476.81,69.87,{fenceWidth:.09});
  rect('parking',480.87,28.96,487.32,73.75);
  for(const [t,h,shape] of [[32.6,'#c9ccc4'],[37,'#797d83','hatch'],[41.13,'#24262b'],
    [46.73,'#374652','wagon'],[51.46,'#746766'],[55,'#3f4a54'],[61.08,'#b4b8af','hatch'],[68.13,'#dae0d6']]){
    car(484.06-.016*(t-28),t,1.573+.024*Math.cos(t),h,shape);
  }
  rect('parking',491.72,73.65,514.45,79.48);
  car(505.17,76.32,1.58,'#b9c5cd','wagon');
  put('ringPole',482.4,27.4,0);
  for(const x of [449.93,473.39])put('courtNet',x,x>460?36.41:35.58,x>460?-1.609:1.531);
  for(const [i,t] of [499,506,513,519.64,526.56,533.08,541.38].entries()){
    put('tree',t,29.52+i*.62,0,{height:3.95+(i*3%5)*.241,width:1.19});
  }
  row('bush',498.47,42.71,512.16,43.72,1.2,{height:1.26});
  row('bush',530.21,43.34,538.62,43.61,1.18,{height:1.26});
  poly('flowers',[492.28,10.78],[495.23,8.48],[526.4,13.63],[527.4,14.68],[526.92,15.14],[492.28,9.52]);
  put('ringWarning',502.7,10.38,-1.724);
}

// Split only the shell into connected sections with different cornices.
// Keep the original continuous outline as the address, map and collision area.
function drawRingSections(T,B,world,h,m,q){
  function section(ring,keys,floors,color=m.color,extras={}){
    const p=keys.flatMap(i=>h.p.slice(i*2,i*2+2));
    drawStreetBuilding(T,B,world,{...h,p},{...m,ringSections:null,ring,keys,
      floors,color,...extras},q);
  }
  if(m.ringSections==='east'){
    section('shop',[21,22,23,24,25,26,27,28,29,30,31],6);
    section('rose',[31,32,33,34,35,36,37,38,39,40,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21],
      5,'#e1dace',{floorHeight:3.34});
  }else{
    section('tower',[0,1,4,5,6,9],10);
    section('low',[1,2,3,4],6);
    section('side',[6,7,8,9],6,m.color,{wings:3,front:2});
  }
}

function ringBrick(F,L,H,color,y=.54,z=.036){
  const n=Math.max(1,Math.round(L/3.08)),k=Math.max(1,Math.round((H-y)/6.03));
  for(let i=0;i<n;i++)for(let j=0;j<k;j++)
    F.plane(((i+.5)/n-.5)*L,y+j*(H-y)/k,z,L/n,(H-y)/k,color,'brick');
}

function drawRingFace(B,F,i,L,H,bottom,q,m){
  const {p,box,plane}=F,R=L/2,ring=m.ring;
  const wall=m.keys?m.keys[i]:i;
  const red='#a34934',soffit='#806c5b',ivory='#e0ddd0';
  if(ring==='furniture'){
    if(i===2)return true;
    if(i!==5)return false;
    for(const d of [-1,1]){
      const u=d*6.79;
      box(u,2.77,.57,10.3,.416,1.52,'#825242');
      for(const delta of [-2.7,0,2.7])plane(u+delta,.24,.14,2.51,2.57,'white',delta?'window5':'door');
      plane(u,2.84,1.37,5.12,.533,'white',d<0?'Комета ТВ':'ДОМ МЕБЕЛИ',1);
      box(u,-.19,.836,3.54,.4,1.64,'#aea69a');
    }
    return true;
  }
  if(ring==='court'){
    if(m.joint.includes(i))return true;
    if(i!==m.front)return false;
    for(let k=0;k<5;k++)for(let j=0;j<5;j++){
      const x=L*((j+.5)/5-.5),y=k*3.03+.7;
      plane(x,y+.51,.052,1.62,1.546,'white','window'+((j+3*k)%6));
      if(k&&j===1){
        box(x,y,.457,2.98,1.17,1.066,k%3===0?'#aaa599':ivory,'balcony');
        plane(x,y+1.17,.952,2.94,1.875,'white','window'+(k===3?4:3));
      }
    }
    return true;
  }
  if(ring==='shop')return drawShop90(B,F,wall,L,H,bottom,q);
  if(ring==='rose')return drawRose90(B,F,wall,L,H,bottom,q);
  if(!['tower','low','side'].includes(ring))return false;
  const high=ring==='tower';
  if(q)ringBrick(F,L,H-.16,'#e3dfd8',1.33);
  plane(0,bottom,.063,L,1.37-bottom,'#c27d6e');
  if(q)for(let x=-R+1.29;x<R-.4;x+=5.82)plane(x,.67,.092,.524,.27,'#494342');
  if(ring==='side'&&m.joint.includes(i)||ring==='low'&&wall===4||high&&wall===6&&L>16.23){
    // The top four storeys beyond the lower roof still need an end wall.
    if(high)for(let k=6;k<10;k++)for(const x of [-4.33,1.14,4.35])
      plane(x,2.11+k*3.09,.076,1.45,1.63,'white','window1');
    return true;
  }
  if(high&&(wall===0||wall===9)||ring==='low'&&wall===1||ring==='side'&&i===2){
    drawSteps91(B,F,L,H,q,high);
    return true;
  }
  if(high&&wall===1){
    box(0,22.72,.358,L+.27,8.38,.83,ivory,'brick');
    plane(0,23.12,.804,L*.71,7.85,red);
    return true;
  }
  if(L<3.19)return true;
  const n=Math.round(L/3.39),side=ring==='side';
  const face=side||wall===2||wall===3;
  for(let j=0;j<n;j++){
    const u=L*((j+.5)/n-.5);
    for(let k=0;k<m.floors;k++){
      const y=1.28+3.03*k,band=(k>=2&&k<4||k===1&&j%3===1);
      if(band)plane(u,y,.065,L/n,3.06,red,'brick');
      if(!face)continue;
      const bay=j===1||n>=6&&j===n-2;
      if(bay&&k>=1&&q){
        box(u,y,.52,3.27,1.21,1.16,k===2?red:ivory,'brick');
        plane(u,y+1.21,1.065,3.12,1.86,'white','window'+((k+j)%3===0?5:3));
        if(k===m.floors-1)box(u,y+3.06,.53,3.4,.15,1.17,soffit);
      }else if(!k&&side&&j===3&&i!==2){
        plane(u,.15,.115,1.54,2.47,'white','door');box(u,2.58,.609,2.625,.18,1.35,soffit);
      }else plane(u,y+.604,.104,1.46,1.61,'white','window'+((k+j)%5));
    }
  }
  return true;
}

// The nested banks of glazed loggias have the silhouette of an inverted
// staircase. They are six bays wide at the eaves and two at street level.
function drawSteps91(B,F,L,H,q,high){
  const {box,plane}=F,R=L/2;
  const red='#ae5038',white='#dddbcf',w=high?2.935:3.02,centre=high?1.19:0;
  const n=high?10:6,d=high?2.987:2.916;
  const xL=centre-3*w,xR=centre+3*w;
  for(let j=-4;j<4;j++){
    const x=centre+(j+.5)*w;
    const l=j===-4?-R:x-w*.5,r=j===3?R:x+w*.5;
    if(r-l<.15)continue;
    for(let k=0;k<n;k++){
      const width=k<(high?4:3)?1:k<(high?7:4)?2:3;
      const y=1.36+k*d,across=j>=-width&&j<width;
      if(!across){
        if(k>=2&&k<=4||k===1&&(j===-2||j===1))
          plane((l+r)*.5,y,.068,r-l,d+.015,red,'brick');
        if(r-l>1.7&&!(high&&j===-4)&&!(high&&j===-3&&k<4)){
          plane((l+r)*.5,y+.533,.104,1.38,1.61,'white','window'+((26+j+2*k)%6));
        }
      }else{
        const faceColor=high?(k===5||k===6)&&j>=-1&&j<=0?red:white:k===5?red:white;
        box(x,y,.757,w+.007,1.203,1.54,faceColor,'brick');
        const panes=(j+2*k+9)%4;
        plane(x,y+1.2,1.478,w-.012,d-1.177,panes?'#dddcd4':'#b4b1a3','window'+[1,3,5,3][panes]);
        if(k===0||k===(high?4:3)||k===(high?7:4)){
          plane(x,y-.04,1.495,w,.07,'#75685b');
        }
        if(q&&j%2!==0)box(x+.5*w,y,1.49,.129,d,.194,'#cfccbb');
        if(q&&k>2&&(k+6*j)%13===3){
          box(x-.46,y+.84,1.68,.78,.524,.38,'#d7d2c8');
          F.disk(x-.49,y+1.115,1.878,.192,'#656462');
        }
      }
    }
  }
  if(high){
    box((xL-R)*.5,1.36+7*d,.38,xL+R,3*d,.824,white,'brick');
    plane((xL-R)*.5,1.49+7*d,.809,xL+R-.39,3*d-.78,red,'brick');
  }
  for(const [x,level,side] of [[centre-w,0,-1],[centre+w,0,1],[centre-2*w,high?4:3,-1],
    [centre+2*w,high?4:3,1],[xL,high?7:4,-1],[xR,high?7:4,1]]){
    box(x-side*.084,1.36+level*d,.75,.173,d*(n-level),1.62,'#cbc7b8');
  }
  const cap=1.36+n*d;
  box(centre,cap-.12,.82,6*w+.33,.34,1.857,high?'#7b4035':'#62615b');
  box(centre,cap+.12,.27,4.12*w,.49,1.19,'#cdcab6');
  B.tri(F.p(centre-2.06*w,cap+.57,.884),F.p(centre+2.06*w,cap+.57,.884),
    F.p(centre,cap+1.17,.884),'#c4bfae',F.s);
  if(q){
    F.post(centre+3.58,cap+.4,.12,.028,2.62,'#665e57');
    F.post(centre-5.22,cap+.35,.1,.036,2.03,'#665e57');
  }
}

function drawShop90(B,F,i,L,H,bottom,q){
  const {p,box,plane,post}=F,R=L/2,blue='#508daf',light='#e5e6da';
  if(i===31)return true;
  if(q)ringBrick(F,L,H-.11,'#e1ddcd',1.04);
  plane(0,bottom,.067,L,1.056-bottom,'#c27b68');
  function ac(x,y){
    if(q<1)return;
    box(x,y,.328,.87,.564,.45,'#d7d4ca');
    F.disk(x+.146,y+.284,.569,.218,'#586266');
    F.disk(x+.146,y+.284,.578,.117,'#7e8483');
  }
  function windowAt(x,y,w,t){
    plane(x,y,.089,w,1.62,'white','window'+t);
    if(q)box(x,y-.04,.138,w+.07,.093,.25,'#d7d8ce');
  }
  function canopy(x,width,type){
    const c=type===1?'#376273':type===2?'#206769':blue;
    box(x,3.546,1.161,width,.688,2.4,c);
    box(x,3.459,1.175,width+.027,.085,2.4,'#c8d0d5');
    for(const dir of [-1,1])post(x+dir*(width*.5-.24),.03,1.932,.067,3.45,'#8398a4');
    if(type===1){
      plane(x,3.517,2.38,width,.747,'white');
      F.disk(x,3.89,2.392,.334,'#456891');
      F.disk(x,3.89,2.396,.278,'#ecedea');
      plane(x,3.835,2.41,.63,.089,'#416b95');
      for(const d of [-1,1])for(let n=0;n<4;n++)
        plane(x+d*(width*.5-.21-n*.18),3.688,2.401,.115,.096,['#c04553','#2c78ab','#d3ac39','#55a6a4'][n]);
    }else if(type===2){
      plane(x,3.62,2.387,width*.75,.675,'white','ЛЮБИМЫЙ',1);
    }else plane(x,3.528,2.386,2.22,.623,'white','Аптека',1);
    plane(x,1.152,.113,1.336,2.296,'white','door');
    if(type===1)plane(x,1.24,.124,1.214,2.07,'#4e4b46');
  }
  if(i===29||i===26){
    const along=i===29;
    for(let k=1;k<=5;k++){
      const y=2.118+k*3.004;
      [-.412,-.236,0,.226,.414].forEach((ratio,j)=>{
        const w=j===2?3.29:j%2?1.39:2.28;
        if(j===2||j%2===0)plane(ratio*L,y-.21,.096,w+.184,.195,'#ccc6b6');
        windowAt(ratio*L,y,w,j%2?(k%3===0?2:1):j===2&&k===3?6:3);
        if(k===1&&(j===2||j===3)||k===5&&j===2)ac(ratio*L+w*.5+.567,y+.096);
      });
    }
    const rise=along?.847:.548;
    box(0,H-.1,.083,L+.18,.196,.38,'#884638');
    B.tri(p(-L*.381,H+.08),p(L*.381,H+.08),p(0,H+rise),'#d7cdbb',F.s);
    for(const a of [-1,1])B.rod(p(a*L*.381,H+.075,.012),p(0,H+rise,.012),.077,'#814137');
    if(along){
      canopy(1.94-R,4.07,0);
      canopy(8.95-R,5.04,1);
      canopy(14.98-R,3.71,2);
      for(const u of [5.06,12.46]){
        windowAt(u-R,1.813,1.284,5);
        if(q)for(let k=-2;k<=2;k++)for(const d of [-1,1])
          B.rod(p(u-R+k*.23-.133*d,1.84,.12),p(u-R+k*.23+.133*d,3.41,.12),.019,'#dad8cd',4);
      }
      plane(11.983-R,3.491,.115,2.79,.673,'#ad4841');
      ac(11.338-R,2.42);
    }else{
      canopy(4.05-R,5.11,0);
      for(const u of [.113,.369])windowAt(u*L,1.94,1.49,5);
      box(0,3.582,.37,L-.67,.51,.89,blue);
    }
    return true;
  }
  if(i===28){
    // Abstract shapes stand in for the photograph on the corner billboard.
    plane(0,11.67,.121,L-.32,7.53,'#395181');
    plane(0,13.43,.148,L-.41,5.65,'#987142');
    for(const [x,y,t,c] of [[-.83,16.9,1.56,'#2b4532'],[.93,15.11,1.27,'#913833'],[-1.28,14.4,.69,'#d8b15d']])
      F.disk(x,y,.169+t*.01,t,c);
    plane(-1.28,12.076,.211,2.51,.95,'#f1d775');
    plane(1.02,12.351,.211,1.46,.17,'#e9ead8');
    box(R-.866,3.89,.197,1.08,1.066,.213,'#e5e6de');
    plane(R-.866,4.01,.31,.324,.828,'#16885e');plane(R-.866,4.266,.31,.83,.323,'#16885e');
    ac(-1.52,4.22);
    return true;
  }
  if(L>3)for(let j=0;j<Math.floor(L/3.035);j++)for(let k=0;k<6;k++)
    windowAt(L*((j+.5)/Math.floor(L/3.035)-.5),1.95+k*3.01,1.46,(k+j)%5);
  return true;
}

// The pale arc on each metal parapet is visible even from the circle.
function drawRose90(B,F,i,L,H,bottom,q){
  const {p,box,plane}=F,R=L/2,scarlet='#bf6056',pink='#d6a5af',white='#e9e3dd';
  if(i===21)return true;
  const red=i===32||i===36;
  const accent=red?scarlet:pink;
  const brick=i===31;
  if(brick)ringBrick(F,L,H,'#e1ddcd',.38);
  else{
    plane(0,.325,.043,L,10.48,accent);
    plane(0,10.804,.043,L,H-10.87,red?scarlet:white);
  }
  plane(0,bottom,.071,L,1.057-bottom,'#b7665b');
  if(L<2.1)return true;
  const facade=[31,32,34,36,38,40].includes(i),n=Math.max(1,Math.round(L/(facade?3.62:3.26)));
  for(let j=0;j<n;j++){
    const u=L*((j+.5)/n-.5),balcony=facade&&(
      i===32||i===34&&(j===0||j===n-1)||i===36&&j!==1||i===38&&j!==2&&j!==n-2);
    const w=balcony?Math.min(3.564,L/n-.046):1.47;
    for(let k=0;k<5;k++){
      const y=1.14+k*2.99;
      if(!balcony){
        plane(u,y+.585,.099,w,1.583,'white','window'+(k+j*3)%6);
        if(q>1)box(u,y+.536,.128,w+.18,.081,.217,'#f0ebdc');
        continue;
      }
      box(u,y,.619,w,1.206,1.32,accent,'balcony');
      if(q){
        for(let l=-4;l<4;l++){
          const base=t=>p(u+t*w*.079,y+.415+t*t*.043,1.304);
          B.rod(base(l),base(l+1),.042,red?'#8f3937':'#ba8794',4);
        }
      }
      plane(u,y+1.201,1.219,w-.03,1.846,(k+j)%3?'#dce2dd':'#c5c6c3','window'+[3,5,4,3][(j+2*k)%4]);
      for(const dir of [-1,1]){
        const side=F.p(u+dir*w*.5,y+1.21,.61);
        B.frame(...side,F.a+dir*1.57).plane(0,0,0,1.23,1.82,'#e2e0d9','window3');
      }
      if(k===4)box(u,y+3.018,.66,w+.093,.153,1.399,'#575451');
    }
  }
  return true;
}

function drawRingProp(B,F,o,q){
  const {p,box,post,plane,disk}=F,{kind,step}=o;
  const steel='#747b7b',white='#e5e3d8';
  if(kind==='courtMesh'){
    post(-step*.5,-.21,0,.066,4.52,white);
    for(const y of [.51,3.98])box(0,y,0,step,.022,.028,steel);
    if(q){
      for(let j=0;j<8;j++)box((j/8-.5)*step,.31,0,.009,3.81,.009,steel);
      for(let j=0;j<10;j++)box(0,.35+j*.36,0,step,.009,.009,steel);
    }
    return true;
  }
  if(kind==='courtNet'){
    for(const d of [-1,1]){
      post(d*1.63,-.2,0,.052,2.25,white);
      B.rod(p(d*1.63,2.05),p(d*1.63,0,-1.36),.033,white);
    }
    box(0,2.05,0,3.36,.097,.097,white);
    if(q)for(let i=-6;i<=6;i++)
      B.rod(p(i*.25,2.04),p(i*.25,0,-1.37),.012,white,4);
    return true;
  }
  if(kind==='ringPole'){
    post(0,-.17,0,.136,7.56,'#665c4d',.079);
    post(0,-.16,0,.137,1.58,white);
    return true;
  }
  if(kind==='ringWarning'){
    post(0,-.18,0,.043,3.34,steel);
    for(const [z,r,c] of [[-.042,.557,steel],[0,.547,'#bf403b'],[.01,.432,white]])
      B.tri(p(-r,3.26,z),p(r,3.26,z),p(0,3.26-r*1.72,z),c,.98);
    disk(0,1.922,-.042,.456,steel);disk(0,1.922,.02,.456,white,1);
    disk(0,1.922,.026,.441,'#295899',1,21);
    for(let j=0;j<3;j++){
      const left=j*2.0944-.27;
      const arrow=(a,r)=>p(Math.cos(a)*r,1.922+Math.sin(a)*r,.042);
      for(let k=0;k<4;k++)B.rod(arrow(left+.36*k,.25),arrow(left+.36*(k+1),.25),.037,white,5);
      B.tri(arrow(left+1.412,.148),arrow(left+1.45,.367),arrow(left+1.983,.222),white,1);
    }
    return true;
  }
  return false;
}
