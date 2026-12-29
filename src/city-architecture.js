'use strict';

// Profiles for the two classical frontages at the east end of Lenina.
// All dimensions are local to the individual wall (right, up, out).
function streetClassical(B,F,quality){
  const {p,box,plane,post,s}=F;
  const trim='#f6f2e7',shadow='#c0b49d',stone='#d9ccb0',glass='#697679';
  function ribbon(x,y,X,Y,z,h,c){
    B.quad(p(x,y,z),p(X,Y,z),p(X,Y+h,z),p(x,y+h,z),c,'',s);
  }
  function arch(x,y,z,w,h,blind=false){
    const r=w*.5,cy=y+h-r,inner=r-.16;
    const c=blind?'#dfc392':glass;
    const angle=(a,t,d=0)=>p(x+Math.cos(a)*t,cy+Math.sin(a)*t,z+d);
    plane(x,y,z,w,h-r,c,'',blind?s*.79:s);
    for(let i=0;i<16;i++){
      const a=i*Math.PI/16,b=(i+1)*Math.PI/16;
      B.tri(p(x,cy,z),angle(a,r),angle(b,r),c,blind?s*.79:s);
      B.quad(angle(a,r+.08,.028),angle(b,r+.08,.028),angle(b,inner,.028),
             angle(a,inner,.028),blind?stone:trim,'',s);
      if(!blind&&i&&i%4===0){
        B.tri(p(x,cy,z+.024),angle(a-.026,inner,.024),angle(a+.026,inner,.024),trim,s);
      }
    }
    for(const dir of [-1,1]){
      const u=x+dir*(r-.04);
      box(u,y,z+.03,.22,cy-y,.13,blind?stone:trim);
      box(u,cy-.12,z+.075,.36,.15,.23,trim);
    }
    box(x,y-.09,z+.07,w+.36,.15,.28,trim);
    box(x,y+h-.17,z+.077,.35,.36,.19,trim);
    if(!blind){
      for(const q of [-1,0,1])plane(x+q*w/4,y,z+.048,.065,cy-y,trim);
      const n=Math.max(2,Math.round((cy-y)/.84));
      for(let j=1;j<=n;j++)plane(x,y+(cy-y)*j/n,z+.046,w-.1,j%2?.052:.096,trim);
    }else if(quality){
      // Low relief and a shallow swag under the blind openings.
      for(let i=0;i<10;i++){
        const a=i/10,b=(i+1)/10;
        ribbon(x+(a-.5)*w,y-.25-.34*Math.sin(a*Math.PI),
          x+(b-.5)*w,y-.25-.34*Math.sin(b*Math.PI),z+.056,.085,trim);
      }
    }
  }
  function column(x,y,z,r,h){
    const N=quality>1?24:12;
    box(x,y,z,2.52*r,.24,2.52*r,shadow);
    post(x,y+.22,z,1.21*r,.25,trim,r,N);
    post(x,y+.45,z,r,h-1.42,trim,.81*r,N);
    post(x,y+h-1,z,.82*r,.1,stone,.95*r,N);
    post(x,y+h-.9,z,.92*r,.52,trim,1.17*r,N);
    box(x,y+h-.4,z,2.63*r,.42,2.63*r,trim);
    if(quality>1){
      for(let i=0;i<14;i++){
        const a=2*Math.PI*i/14,u=x+r*.88*Math.sin(a),v=z+r*.88*Math.cos(a);
        post(u,y+h-.96,v,.072,.63,stone,.127,5);
      }
      for(const dx of [-1,1]){
        F.disk(x+dx*r*.94,y+h-.53,z+r*1.22,r*.21,stone,s);
        F.disk(x+dx*r*.94,y+h-.53,z+r*1.23,r*.116,trim,s);
      }
    }
  }
  function pediment(w,y,z,depth,rise,c,relief){
    const half=w*.5;
    B.tri(p(-half,y,z),p(half,y,z),p(0,y+rise,z),c,s);
    for(const sign of [-1,1]){
      ribbon(sign*half,y,0,y+rise,z+.08,.24,trim);
      ribbon(sign*(half-.78),y,0,y+rise-.34,z+.09,.12,stone);
      B.quad(p(0,y+rise+.24,z+.2),p(sign*half,y+.24,z+.2),
        p(sign*half,y+.24,z-depth),p(0,y+rise+.24,z-depth),'#85817a','',sign>0?.83:.95);
      if(quality){
        const n=Math.ceil(half/.55);
        for(let j=0;j<n;j++){
          const a=(j+.5)/n;
          box(sign*half*a,y+rise*(1-a)-.16,z+.09,.19,.16,.29,shadow);
        }
      }
    }
    box(0,y-.2,z-.16,w+.22,.31,.83,trim);
    if(!relief)return;
    for(let i=-9;i<=9;i++){
      const angle=Math.PI*i/22,u=Math.sin(angle),v=Math.cos(angle);
      ribbon(u*2.7,y+.29+.61*v,u*6.66,y+.29+2.01*v,z+.08,.15,trim);
    }
    F.disk(0,y+rise*.33,z+.126,1.04,stone,s,18);
    F.disk(0,y+rise*.33,z+.137,.81,trim,s,18);
    for(const dir of [-1,1])for(let i=0;i<6;i++){
      F.disk(dir*(1.15+.62*i),y+.51+i*.055,z+.113,.28,trim,s,8);
    }
  }
  function windowAt(x,y,z,w=1.36,h=2.04,crown=false){
    plane(x,y,z,w,h,'white','lightCourt',s+.055);
    if(quality){
      box(x,y-.098,z+.04,w+.27,.12,.25,trim);
      if(crown){
        box(x,y+h+.064,z+.08,w+.33,.15,.27,trim);
        B.tri(p(x-w*.57,y+h+.12,z+.16),p(x+w*.57,y+h+.12,z+.16),
          p(x,y+h+.58,z+.16),trim,s);
      }
    }
  }
  function balcony(x,y,z,w,d){
    box(x,y-.21,z+d/2,w+.2,.22,d+.05,stone);
    box(x,y+.74,z+d,w,.106,.157,trim);
    for(let j=-1;j<=1;j+=2){
      box(x+j*w/2,y+.74,z+d/2,.12,.106,d,trim);
      box(x+j*w*.38,y-.57,z+d/2,.24,.46,d*.84,shadow);
    }
    const n=Math.ceil(w/.235);
    for(let i=0;i<=n;i++){
      const u=x+w*(i/n-.5);
      post(u,y,z+d,.075,.4,trim,.047);
      post(u,y+.4,z+d,.047,.35,trim,.067);
    }
  }
  return {ribbon,arch,column,pediment,windowAt,balcony,trim,shadow,stone};
}

function drawPalaceFace(B,F,i,L,H,bottom,quality,model){
  const {p,box,plane,s}=F, R=L*.5;
  const {arch,column,pediment,windowAt,balcony,trim,stone,shadow}=streetClassical(B,F,quality);
  const c=model.color,front=i===12,side=i===0,z=front?-2.08:0;
  plane(0,bottom,z,L,H+.08-bottom,c,'',front?s*.75:s);
  plane(0,bottom,z+.021,L,.71-bottom,'#784937');
  box(0,.66,z+.025,L,.12,.15,stone);
  if(quality){
    for(let j=0;j<10;j++)plane(0,.98+j*.364,z+.013,L,.029,'#bea47a');
    box(0,4.36,z+.05,L,.18,.28,stone);
    box(0,4.54,z+.04,L,.075,.17,trim);
  }
  box(0,H-1.23,.04,L+.17,.21,.4,stone);
  box(0,H-.94,.06,L+.3,.31,.62,trim);
  plane(0,H-1.46,.04,L,.22,shadow);
  box(0,H-.16,0,L+.6,.24,.66,'#8e8d83');
  if(quality>1&&L>4){
    for(let k=0;k<Math.floor(L/.55);k++)box(k*.55-R+.31,H-1.36,.16,.17,.23,.27,trim);
  }
  if(front){
    // Centre of portico on the actual axis of the paved walk.
    // The survey outlines the eaves. The wall is further in than the columns.
    for(const sign of [-1,1]){
      const x=sign*R;
      B.quad(p(x,0,z),p(x,0,0),p(x,H,0),p(x,H,z),c,'',s*.73);
      windowAt(sign*7.64,1.33,z+.048,1.34,1.98);
      windowAt(sign*7.64,5.77,z+.048,1.34,1.98);
      windowAt(sign*7.64,10.38,z+.048,1.34,1.98);
    }
    box(0,13.43,-.45,L+.36,1.1,3.54,c);
    plane(0,13.59,1.336,11.4,.74,'white','ДВОРЕЦ КУЛЬТУРЫ',s);
    box(0,13.16,-.55,L+.62,.34,3.72,trim);
    for(let j=0;j<5;j++)box(0,j*.145-.046,1.06,L+.62-.15*j,.19,6.36-j*.76,'#a39888');
    for(const x of [-9.9,-6.29,-2.61,2.61,6.29,9.9])column(x,.714,.16,.78,12.48);
    for(const x of [-4.47,0,4.47])arch(x,4.54,z+.09,2.47,7.58);
    plane(0,.71,z+.09,2.22,2.96,'white','walnut');
    for(const sign of [-1,1]){
      box(sign*1.22,.71,z+.113,.21,3.13,.37,trim);
      windowAt(sign*4.44,1.33,z+.048);
    }
    box(0,3.75,z+.19,2.82,.18,.41,trim);
    if(quality)balcony(0,4.16,z+.1,3.23,1.11);
    pediment(L+.88,H-.91,1.58,8,4.77,c,true);
    return;
  }
  if(side){
    // Smaller entrance opposite Lenina 2 on Karl Marx Street.
    for(let i=0;i<4;i++)column((i-1.5)*3.63,.69,1.32,.48,8.48);
    box(0,9.12,1.12,12.91,.54,2.8,trim);
    pediment(13.13,9.68,2.58,2.83,2.08,c,false);
    for(const x of [-3.61,0,3.61]){
      plane(x,.68,.052,1.98,2.92,'white','walnut');
      windowAt(x,5.17,.071,1.65,2.45,true);
    }
    for(const sign of [-1,1])for(const y of [1.32,5.64,10.4])windowAt(sign*7.85,y,.05);
    for(let j=0;j<5;j++)box(0,.138*j-.045,1.69,13.6-.13*j,.181,5.02-j*.54,shadow);
    return;
  }
  if(i===17){
    for(const x of [-R+1.88,-R+5.25,-R+8.64]){
      windowAt(x,10.28,.074,1.38,2.23);
      windowAt(x,5.82,.074,1.38,2.18,true);
    }
    const span=(L-11.14)/6;
    for(let k=0;k<6;k++){
      const x=R-(k+.5)*span;
      arch(x,5.78,.086,3.11,7.14,true);
      if(k<5)windowAt(x,1.44,.076,1.32,1.79);
      else plane(x,.88,.064,3.52,2.91,'white','concert');
    }
    windowAt(-R+1.88,1.44,.074);
    plane(-R+5.25,1.23,.074,1.71,2.75,'white','walnut');
    box(-R+5.25,-.2,1.05,2.8,1.42,2.31,'#774838');
    for(let j=0;j<8;j++){
      box(-R+6.84+.32*j,-.15,1.05,.33,1.24-.144*j,2.31,'#866451');
      box(-R+6.84+.32*j,1.09-.144*j,1.05,.33,.06,2.31,stone);
    }
    if(quality){
      for(let j=0;j<=5;j++)F.post(-R+3.99+.52*j,1.19,2.18,.025,.92,'#38372e');
      box(-R+5.25,2.08,2.18,2.69,.062,.063,'#38372e');
    }
    return;
  }
  if(i===16){
    box(0,6.19,.25,3.88,3.12,.53,'#544d46');
    plane(0,6.27,.53,3.7,2.94,'white','concert',1.22);
    return;
  }
  if(L<4.2)return;
  const n=Math.round(L/3.08);
  for(let k=0;k<n;k++){
    const u=L*(k+.5)/n-R;
    windowAt(u,1.45,.058,1.36,1.83);
    windowAt(u,5.78,.058,1.36,2.14,true);
    windowAt(u,10.42,.058,1.36,2.2);
  }
}

function drawMusicSchoolFace(B,F,i,L,H,quality){
  const {box,plane}=F,R=L*.5;
  const {balcony,windowAt,pediment,trim,stone}=streetClassical(B,F,quality);
  const pilaster=(x,w)=>{
    box(x,.49,.063,w,H-.72,.186,trim);
    if(quality)for(let k=0;k<7;k++)box(x,.58+k*.51,.135,w+.096,.475,.13,trim);
  };
  box(0,3.98,.038,L+.08,.18,.21,trim);
  box(0,H-.57,.085,L+.31,.23,.38,trim);
  for(const sign of [-1,1])pilaster(sign*(R-.37),.72);
  if(i!==0){
    const n=i===2?8:3;
    for(let k=0;k<n;k++)for(const y of [1.03,4.94])windowAt((k+.5)*L/n-R,y,.14,1.38,2.08,true);
    return;
  }
  for(const sign of [-1,1])for(let j=0;j<3;j++){
    const x=sign*(4.87+j*2.91);
    windowAt(x,1.11,.067,1.49,2.16,true);
    windowAt(x,4.92,.067,1.5,2.15,true);
  }
  box(0,.46,.39,6.38,H-.47,.86,'#e8cda7');
  for(const x of [-2.84,-1.84,1.84,2.84]){
    box(x,.47,.86,.39,H-.65,.32,trim);
    box(x,H-.77,.88,.63,.36,.48,stone);
    box(x,.47,.88,.61,.33,.48,stone);
  }
  plane(0,.46,.848,2.14,2.96,'white','walnut');
  box(0,3.53,.81,2.57,.196,.39,trim);
  windowAt(0,4.53,.866,2.1,2.64);
  balcony(0,4.22,.89,3.78,1.06);
  for(let j=0;j<3;j++)box(0,.151*j-.07,1.28,5.11-.35*j,.211,2.96-.55*j,'#b5a28e');
  pediment(7.46,H-.16,1.21,4.57,1.92,'#f1e0bb',false);
  F.disk(0,H+.39,1.24,.39,trim,.94);
  F.disk(0,H+.39,1.25,.285,'#675d51',.88);
}

function drawLeninaThirteenEnd(F,i,L,H,quality){
  const {plane,box}=F,R=L*.5;
  plane(0,H-3.04,.037,L,2.77,'#f1f0df');
  for(const sign of [-1,1]){
    const x=sign*2.37;
    // The pair of tall frames span three floors, not the shop glazing below.
    for(const dir of [-1,1])box(x+dir*1.35,3.98,.067,.088,H-4.77,.093,'#b3a78a');
    for(const y of [3.95,H-.82])box(x,y,.067,2.76,.097,.092,'#b3a78a');
    for(let k=1;k<4;k++){
      plane(x,k*3.06+.87,.093,1.53,1.61,'white','window'+((k+4)%8));
      if(quality)box(x,k*3.06+.81,.105,1.64,.073,.18,'#ece8dc');
    }
    if(i!==1){
      plane(x,.93,.051,1.42,1.65,'white','window3');
      continue;
    }
    const u=sign*R*.5;
    box(u,.3,.168,R+.04,2.72,.41,sign>0?'#ada875':'#e9e9dc');
    plane(u,.48,.384,1.53,2.11,'white',sign>0?'door':'window3');
    for(const dir of [-1,1]){
      plane(u+dir*1.79,.65,.382,1.75,1.87,'white','window5');
      if(sign>0)box(u+dir*1.12,.4,1.04,.053,.71,.08,'#515451');
    }
    box(u,2.57,.48,R+.13,.69,.79,sign>0?'#167d4e':'#575757');
    plane(u,2.59,.885,R+.045,.66,'white',sign>0?'Ригла':'СВЯЗНОЙ',1.18);
    if(sign>0){
      F.disk(u-2.17,2.94,.907,.26,'#eef5dd');
      F.disk(u-2.17,2.94,.92,.19,'#178b57');
      box(u,.045,.93,2.49,.18,1.54,'#9b968f');
      box(u,.21,.76,2.28,.19,1.12,'#b0a694');
    }
  }
  if(quality){
    box(0,H-.36,-1,.87,1.95,.72,'#3c5a79');
    box(0,H+1.6,-1,.97,.105,.88,'#243b5a');
  }
}

function drawPanelledBalcony(F,x,w,d,dark=false,depth=0){
  const {box,plane}=F;
  const trim=dark?'#424b48':'#f1ede4';
  box(x,3.14,d*.5+depth,w+.11,.17,d+.18,'#bfbbae');
  box(x,3.3,d*.5+depth,w,1.01,d,'#e1e0e0','balcony');
  box(x,4.29,d*.5+depth,w,1.76,d,'#586b6e');
  plane(x,4.29,d+.018+depth,w,1.76,'#526169');
  box(x,6.04,d*.5+depth,w+.14,.12,d+.19,'#8f9289');
  const n=Math.max(3,Math.floor(w/.83));
  for(let i=0;i<=n;i++)box(x+(i/n-.5)*w,4.29,d+.042+depth,.059,1.79,.069,trim);
  for(const y of (dark?[4.28,5.51,6.02]:[4.28,6.02]))box(x,y,d+.046+depth,w,.064,.067,trim);
  for(const dir of [-1,1]){
    const u=x+dir*(w/2+.011);
    for(const y of [4.27,5.48,6.01])box(u,y,d*.5+depth,.041,.063,d,trim);
    for(let i=0;i<3;i++)box(u,4.3,d*i/3+depth,.052,1.72,.051,trim);
  }
}
function drawGrocery(F,L,H,quality){
  const {box,plane}=F,R=L/2;
  for(let j=0;j<6;j++){
    const u=R-(j+.5)*L/6;
    const c=j<2||j===5?'#e49878':'#f0d7a4';
    plane(u,.52,.034,L/6,H-.79,c,'brick');
    if(j>=2)for(const y of [.96,4.12])plane(u,y,.067,1.26,1.61,'white','window'+(j%3));
  }
  box(R-2.87,.36,.19,5.82,2.73,.46,'#9d5739');
  plane(R-1.08,.41,.449,1.32,2.24,'white','door');
  plane(R-3.56,.63,.443,2.98,1.72,'white','window3');
  plane(R-2.87,2.62,.45,5.81,.46,'white','ПРОДУКТЫ',1.03);
  drawPanelledBalcony(F,R-2.74,5.52,1.07);
  if(!quality)return;
  for(let k=0;k<4;k++){
    const u=R-2.38-.92*k;
    box(u,.053,.88,.86,1.89,.8,['#39757d','#356b3f','#275c92','#c33d2f'][k]);
    plane(u,.33,1.302,.74,1.34,'#a2b3c0','window3');
  }
  box(R-1.1,.036,.89,1.93,.19,1.76,'#98938b');
  box(R-1.1,.225,.73,1.71,.19,1.24,'#aaa59a');
}

function drawLargeDisplay(F,L){
  const {box,plane}=F,R=L/2;
  box(0,.35,.23,L,2.78,.53,'#abc6be');
  for(let i=0;i<9;i++){
    const x=L*(i+.5)/9-R;
    plane(x,.62,.51,L/9-.48,1.86,'white',i===2||i===6?'door':'window5');
  }
  box(-R+4.41,2.63,.43,8.82,.54,.75,'#489488');
  plane(-R+4.41,2.63,.83,8.8,.53,'white','ДЕНЬГИ СРАЗУ');
}

function drawStripedCorner(F,L,i,quality){
  const {box,plane}=F,dir=i===1?-1:1,edge=L*dir/2,u=edge-dir*2.87;
  box(u,.04,.48,5.77,3.08,.7,'#c7beb2');
  box(u,.015,.59,5.78,.44,.74,'#57392f');
  for(let j=0;j<6;j++)plane(u-2.42+.965*j,.47,.839,.937,2.56,'#ded4c5');
  plane(u,i===1?.92:.38,.86,1.47,i===1?1.52:2.17,'white',i===1?'window2':'door');
  if(i===0)plane(u,2.55,.891,5.72,.52,'white','Билайн');
  const column=edge-dir*.4;
  for(let j=0;j<9;j++)box(column,.4+j*.286,.9,1.07,.286,.22,j%2?'#313030':'#e4b54a');
  if(i===1){
    box(edge+1.32,.022,.99,.73,1.39,.56,'#1a558b');
    plane(edge+1.32,1.18,1.28,.36,.097,'#dedede');
    plane(edge+1.32,.29,1.28,.42,.04,'#123260');
  }else if(quality){
    box(u,.04,.97,2.46,.17,1.55,'#acaa99');
    box(u,.2,.77,2.14,.18,1.19,'#bfb9ac');
  }
  drawPanelledBalcony(F,u,5.72,1.38);
}
function drawFashionCorner(F,L,i,quality){
  const {box,plane}=F,side=i===5?1:-1,w=i===5?9.35:7.18;
  const u=(L-w)*side/2,edge=L*side/2;
  box(u,.01,.51,w,3.08,.82,'#a58a6b');
  box(u,0,.57,w,.42,.78,'#5d443c');
  for(let j=0;j<10;j++)for(let k=0;k<3;k++){
    plane(u+((j+.5)/10-.5)*w,.45+k*.72,.934,w/10-.018,.702,'#d7c6a9');
  }
  if(i===5){
    for(const x of [u-2.84,u+1.16])plane(x,.9,.953,1.6,1.62,'#75675c','garage');
    plane(edge-1.006,.47,.96,1.84,2.29,'#ffe6ce','fashion');
  }else{
    plane(u,.39,.956,1.41,2.23,'#75685b','garage');
    for(let i=0;i<2;i++)box(u,.025+i*.18,1.11,2.32-i*.19,.187,1.78-i*.54,'#9e9689');
  }
  box(u,2.62,.97,w+.13,.53,.27,'#f1ece2');
  plane(u,2.625,1.121,w,.51,'white',i===5?'ДАМСКОЕ СЧАСТЬЕ':'ЖЕНСКАЯ ОДЕЖДА',1.1);
  if(quality)drawPanelledBalcony(F,edge-side*2.95,5.86,1.68,true);
}

// Sloping 14К-3 approaches share the same profile as the wheels and camera.
// At a bend both adjacent meshes use the bisector of the two road normals.
function drawStreetOverpass(batch,world,s,quality){
  const {span,ground,points}=world;
  const {quad,frame}=batch;
  const angle=Math.atan2(s.dx,s.dz),over=s===span;
  const height=d=>span.profile(s.deck+d);
  const pier='#c8c3b9',blue='#538494',beam='#a6a296';
  function join(x,z){
    const t=points.get(x+','+z).find(q=>q!==s&&q.deck!=null);
    if(!t)return [s.dz,-s.dx];
    const k=1+s.dx*t.dx+s.dz*t.dz;
    return [(s.dz+t.dz)/k,-(s.dx+t.dx)/k];
  }
  const start=join(s.x,s.z),end=join(s.X,s.Z);
  function point(offset,d,h=0){
    const norm=d===0?start:d===s.d?end:[s.dz,-s.dx];
    const x=s.x+s.dx*d+norm[0]*offset,z=s.z+s.dz*d+norm[1]*offset;
    return [x,height(d)+h,z];
  }
  function panel(l,h,r,H,d,D,color,f=1){
    quad(point(l,D,h),point(r,D,H),point(r,d,H),point(l,d,h),color,'',f);
  }
  const count=Math.ceil(s.d/2.5);
  for(let i=0;i<count;i++){
    const d=s.d*i/count,D=i===count-1?s.d:s.d*(i+1)/count;
    panel(-4,.042,4,.042,d,D,'#726f6c');
    if(i%4===0)panel(-.07,.062,.07,.062,d,D,'#e1ddc8');
    for(const dir of [-1,1]){
      const u=dir*5.35;
      panel(dir*3.71,.064,dir*3.83,.064,d,D,'#dcdacb');
      panel(dir*4,.04,dir*4,.21,d,D,'#aba79f');
      panel(dir*4,.21,u,.21,d,D,'#ccc6b8');
      panel(u,.21,u,-.22,d,D,blue);
      panel(dir*5.14,1.14,dir*5.14,1.21,d,D,blue);
      panel(dir*5.14,.28,dir*5.14,.34,d,D,blue);
      if(quality||over){
        const n=quality===2?11:quality?5:1;
        for(let j=0;j<n;j++){
          const a=d+(D-d)*j/n;
          panel(dir*5.14,.21,dir*5.14,1.17,a,a+(j?.027:.069),blue);
        }
      }
      if(!over){
        // Grass slopes terminate at the abutments and tie into the terrain.
        function toe(t){
          const p=point(u,t),rise=p[1]-ground(p[0],p[2]);
          const q=point(u+dir*(.55+Math.max(0,rise)*1.47),t);
          q[1]=ground(q[0],q[2])-.092;
          return q;
        }
        quad(point(u,d,.025),point(u,D,.025),toe(D),toe(d),'#79844b','',dir>0?1:.87);
      }
    }
  }
  for(const dir of [-1,1]){
    for(let i=16;i<s.d;i+=34){
      const f=frame(...point(dir*4.86,i),angle);
      f.post(0,.19,0,.089,6.35,'#9b9b93',.047);
      f.box(-dir*.7,6.47,0,1.43,.055,.05,'#83847c');
      f.box(-dir*1.35,6.39,0,.79,.135,.37,'#696b6b');
      f.box(-dir*1.35,6.34,0,.69,.055,.32,'#dedfd1');
    }
  }
  if(!over)return;
  const f=frame(s.x,height(0),s.z,angle),L=s.d;
  f.box(0,-.38,L/2,10.7,.42,L,pier);
  for(let w=-4.5;w<4.6;w+=1.5){
    f.box(w,-1.2,L/2,.27,.68,L,beam);
    f.box(w,-1.24,L/2,.58,.17,L,beam);
  }
  for(const {x,z,t,offset} of span.piers){
    const bottom=ground(x,z)-height(t)-.3;
    f.post(offset,bottom,t,.34,-1.71-bottom,pier,.34,10);
    if(!offset){
      f.box(0,-1.78,t,10.46,.55,1.04,beam);
      f.box(0,bottom,t,10.52,.61,1.46,'#9c978a');
    }
    if(t===65)for(let k=0;k<3;k++){
      f.post(offset,bottom+.61+k*.33,t,.349,.33,k===1?'#514f4b':'#ece9e2',.349,10);
    }
  }
  for(const t of [0,L]){
    const bottom=ground(s.x+s.dx*t,s.z+s.dz*t)-height(t)-.4;
    f.box(0,bottom,t,10.7,-bottom-.08,.48,beam);
    for(const dir of [-1,1]){
      const side=point(5.35*dir,t),foot=point((5.9-bottom*1.47)*dir,t);
      foot[1]=ground(foot[0],foot[2])-.12;
      batch.tri(side,foot,point(5.35*dir,t,bottom),'#787956',.85);
    }
  }
  for(const [t,name,dir] of [[78.9,'↑ ШЕБЕКИНО',-1],[83.15,'БЕЛГОРОД ↗',-1],
      [77.1,'↖ ВОЛОКОНОВКА',1],[70.7,'↑ ст. НЕЖЕГОЛЬ',1]]){
    const board=frame(...point(dir*5.01,t,-2.14),angle+dir*Math.PI/2);
    board.box(0,-.05,0,3.54,.79,.09,'#dbdbd1');
    board.plane(0,0,.055,3.44,.69,'white',name);
    for(const u of [-1.43,1.43])board.box(u,.72,0,.04,1.14,.045,'#6b6255');
  }
}
