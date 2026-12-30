'use strict';

// Lenina and the upper terrace in front of No. 60a. The west and north
// entrances are oriented by the church rather than by the bend in the road.
function detailLeninaChurch({model,site,grades,stairs}){
  const A=Math.PI/2;
  const {put,row,poly,rect,fence,car,zone,poles}=site(-732.2,809,-1.7685);
  model(160393854,{church:true,spire:46});
  model(201776884,{churchFront:'flowers',floors:1,floorHeight:3.26,flatRoof:true,color:'#abaeb3'});
  model(554568437,{works:true});
  // The regional heightfield does not resolve either flight or the crest.
  // Three flights of seven risers, with the two level walks between them.
  const west={x:-819.37,z:1304.93,a:Math.atan2(18.28,2.12)},anchor=[west.x,west.z];
  const lower=site(west.x,west.z,west.a);
  const rise=3.78,steps=[[0,0],[4.2,1.26],[7.1,1.26],[11.3,2.52],[14.2,2.52],[18.4,rise]];
  grades.push({...west,anchor,half:22,fade:21,profile:[[-1,0],[0,0],[7.1,1.155],[14.2,2.412],[18.4,rise],[65,rise]]});
  stairs.push({...west,anchor,half:4,profile:steps});
  lower.put('parishStairs',0,0,0,{steps,half:4});
  lower.rect('pavers',-4.03,-.9,4.03,20.2);
  lower.rect('pavers',-19.5,18.3,21.5,46);
  lower.rect('pavers',-17.5,40.5,18.5,63.5);
  // Retaining wall and radial ironwork on the brow, gate opposite the door.
  for(const d of [-1,1]){
    lower.fence('parishRail',4.1*d,18.8,20.36*d,18.8,{gate:true});
    lower.fence('parishRail',20.36*d,18.8,20.36*d,30.68);
    lower.put('postLight',5.38*d,20.7);
    lower.put('postLight',13.63*d,32.71);
    lower.put('seat',9.63*d,20.39);
    lower.put('bush',6.3*d,22.17);
  }
  lower.rect('flowers',-19,19.5,-15,28);
  lower.rect('flowers',14.91,19.5,18.6,28);
  lower.put('bed',27,8.4,.011,{r:10.4,b:2.33});
  lower.put('bed',-10.7,11.38,.011,{r:3.65,b:1.04});
  const north=site(-767.65,1255,0);
  north.rect('pavers',-2.96,-11.2,2.96,45);
  north.fence('parishRail',-16,32.74,-3.39,32.74);
  north.fence('parishRail',3.39,32.74,11.84,32.74);
  north.put('postLight',3.44,33.42);
  north.put('postLight',-3.44,33.42);
  // The north flight meets the same level as the west court.
  const northRise=[[-3,1.13],[4,1.13],[7.9,2.03],[13,2.03],[16.9,2.93],[25.3,2.93],[29.2,rise],[34,rise]];
  grades.push({x:-767.65,z:1255,a:0,anchor,half:6,fade:9,profile:northRise});
  stairs.push({x:-767.65,z:1255,a:0,anchor,half:2.96,profile:northRise});
  north.put('parishStairs',0,0,0,{steps:northRise.slice(1).map(([v,h])=>[v,h-1.13]),half:2.96,count:5});
  // Between Parkovaya and the bus stops the long bay is empty.
  poly('pavers',[276.7,-12.1],[381.6,-11.56],[434,-11.65],[440.5,-14.5],[380,-14.43],[276.6,-14.86]);
  poly('pavers',[438.3,-10.51],[499.32,-10.34],[503.71,-4.06],[525.34,-3.9],
    [525.58,-12.02],[512.68,-13.21],[440.12,-14.7]);
  poly('pavers',[502.6,-4.6],[512.25,-4.61],[512.3,-18],[502.36,-18]);
  poly('pavers',[444.61,8.44],[456.2,10.64],[469.27,9.96],[473,8.31],[481.9,8.53],
    [487.37,13.2],[524.17,13.18],[531.32,8.03],[546.07,8.73],[545.86,10.85],
    [532.44,10.84],[524.56,16],[486.72,15.78],[480.46,10.69],[473.03,10.69],
    [467.74,12.96],[445.05,13.37]);
  // The line of wires changes sides at Parkovaya.
  poles([[275.28,-7.77],[305.8,-8.8],[337.12,-7.6],[367.98,-6.14],
    [399.51,-5.7],[432.32,-10.75],[468.5,-11.02],[502.69,-5.42],[534.91,-5.01],
    [563.74,-6.42],[592.1,-7.4],[614.45,-8.51]],0);
  put('limit50',281.77,8.9,-A);
  put('advert',364.71,-7.32,-A+.34);
  row('tree',334.18,-16.73,401.27,-16.43,5.57,{height:14.38,pine:true,wild:true});
  for(let i=0;i<17;i++){
    const u=276.49+9.84*i+1.23*Math.cos(i*7.7);
    put('tree',u,22.72+Math.sin(i*4.74)*2.46,.4*i,{willow:i%3!==1,height:11.42+2.17*Math.sin(i*1.72)});
    if(i%3===2)put('tree',u-4,33.8,1.14*i,{willow:false,height:9.86+1.17*Math.cos(i*3.47)});
  }
  for(const u of [317.12,346.09,376.23,404.6,433.43])put('seat',u,12+.007*u);
  // Two offset stopping areas, both on their own side of the through lanes.
  poly('parking',[400,-2.61],[409,-7.69],[432,-8.36],[438.41,-2.46]);
  rect('pavers',407.92,-19.94,435.41,-7.85);
  put('flatStop',430.28,-17.35);
  row('tree',411.53,-20.3,423.47,-20.97,4.27,{pine:true,wild:true,height:15.23});
  row('tree',408.71,-25.23,426.48,-26.91,4.31,{pine:true,wild:true,height:15.91});
  put('bin',440.9,-12.68);
  put('bin',423.82,-16.46);
  put('seat',439.28,-13.19);
  put('tripSign',411.34,-10.78,A);
  poly('parking',[436.95,5.61],[447.32,11.23],[462.19,10.61],[471.32,5.32]);
  put('flatStop',450.49,14.73,Math.PI+.107,{length:5.74,blue:true});
  put('bin',462.91,11.92);
  put('bush',465.34,13.91);
  put('bush',466.76,14.36);
  put('tree',455.96,26.59,1.63,{willow:true,height:12.9});
  // Cars stop at the two ends of the bay; leave the central gap, the
  // pedestrian crossing and the right-hand court free.
  rect('parking',456.92,-9.6,493.48,-2.22);
  car(458.81,-7.12,.08,'#365788','classic-open');
  car(461.84,-7.14,3.19,'#9baba0','wagon');
  car(465.05,-6.77,3.102,'#87898c');
  car(483.33,-7.12,3.201,'#343c42','jeep');
  car(486.62,-7.08,3.17,'#90a093');
  car(489.82,-6.85,3.13,'#504f53');
  for(const u of [472.31,491.84]){
    put('seat',u,-13.21);
    put('bin',u+1.83,-13.18);
  }
  for(const [u,color,shape] of [[504.92,'#aaadb0'],[510.22,'#2b2d35','classic'],
    [515.16,'#afb2b4'],[520.03,'#738ca0','hatch'],[524.76,'#b3b3af','classic'],[529.47,'#dfdfdc','hatch']]){
    car(u,-2.51-.019*(u-506.96),-A+.015,color,shape);
  }
  fence('millRail',480.66,11.11,487.92,16.91);
  fence('millRail',487.92,16.91,518.09,16.86);
  fence('millRail',518.09,16.86,520.89,45.46);
  fence('millRail',480.66,11.11,477.98,33.1);
  put('pole',486.35,16.28);
  put('pole',518.75,16.09);
  put('tree',477.64,29.3,.7,{willow:true,height:11.9});
  put('tree',487.62,38.91,.54,{willow:true,height:10.3});
  row('bush',487.76,19.41,500.47,20.63,2.15);
  zone('Храм «Всех скорбящих Радость»',[439,-14],[524,-14],[524,-82],[428,-84]);
}

// Masonry arches are real semicircles, with an inset sill and a separate
// outer band. Tower openings are left hollow and use just the arch ring.
function parishArch(B,F,x,b,d,w,h,border,inside,q,trim=.126){
  const {p,plane}=F,r=w/2,y=b+h-r,n=q>1?12:6;
  if(inside)plane(x,b,d,w,h-r,inside);
  for(const s of [-1,1])plane(x+(r+trim/2)*s,b,d+.012,trim,h-r,border);
  function pt(k,R,z){const a=Math.PI*k/n;return p(x+R*Math.cos(a),y+R*Math.sin(a),z)}
  for(let i=0;i<n;i++){
    if(inside)B.tri(p(x,y,d),pt(i,r,d),pt(i+1,r,d),inside,.94);
    B.quad(pt(i,r,d+.012),pt(i+1,r,d+.012),pt(i+1,r+trim,d+.012),pt(i,r+trim,d+.012),border);
  }
  if(inside==='#485961'&&q){
    plane(x,b,d+.022,.045,h-.03,'#eaddc7');
    if(w>1&&q>1)for(const s of [-1,1])plane(x+s*w/4,b,d+.022,.035,h-w*.1,'#eaddc7');
    const m=Math.max(2,Math.round(h/1.26));
    for(let i=1;i<m;i++)plane(x,b+i*(h-r*.67)/m,d+.023,w,.058,'#eaddc7');
  }
  if(inside)plane(x,b-.083,d+.024,w+2*trim,.106,border);
}

// Tapered bands give the cupolas their characteristic silhouette from
// the far bank as well as from the bottom of the west approach.
function parishDome(B,F,x,y,z,profile,color,n,gilt=false){
  const ring=(a,k)=>F.p(x+profile[k][1]*Math.sin(a),y+profile[k][0],z+profile[k][1]*Math.cos(a));
  for(let k=1;k<profile.length;k++)for(let j=0;j<n;j++){
    const a=2*Math.PI*j/n,b=2*Math.PI*(j+1)/n;
    const light=Math.max(.31,.83+.27*Math.cos(a+1.23)+(gilt?.36*Math.sin(2*a+.41*k):0));
    const col=gilt&&Math.sin(a+.7*k)> .7?'#ffe9a4':color;
    B.quad(ring(a,k-1),ring(b,k-1),ring(b,k),ring(a,k),col,'',light);
  }
}

function goldenFinial(B,F,x,y,z,size,q){
  const {post,p}=F,brass='#e5b34d',highlight='#fbe19f';
  const bulb=[[0,.46],[.13,.53],[.22,.71],[.51,.94],[.88,1],[1.22,.93],
    [1.55,.72],[1.84,.46],[2.12,.19],[2.41,.066]];
  post(x,y-.07*size,z,.53*size,.19*size,brass,.55*size,12);
  parishDome(B,F,x,y,z,bulb.map(([a,b])=>[a*size,b*size]),brass,q>1?20:q?12:8,true);
  const c=y+2.35*size;
  const line=(u,v,U,V,r)=>B.rod(p(x,c+size*v,z+size*u),p(x,c+size*V,z+size*U),r*size,highlight,4);
  line(0,0,0,2.52,.053);
  line(-.72,1.56,.72,1.56,.054);
  if(q){line(-.38,2.073,.38,2.073,.042);line(-.39,.68,.39,.39,.051)}
  post(x,c-.03*size,z,.16*size,.31*size,brass,.076*size,7);
}

function drawLeninaChurch(B,h,y,q,spire){
  const {x,z}=h,F=B.frame(x,y,z),{box,post,p}=F;
  const brick='#ae5638',dark='#8f422f',ochre='#c87348',cream='#efdfbf',band='#d69b72';
  const blue='#284a85',navy='#1b355e',gold='#eab547',glass='#485961';
  const A=Math.PI/2,ringHeight=29.25;
  // Four axes of the cross-in-square. Projecting towers wrap the corners.
  box(0,-.52,0,15.92,16.33,18.86,brick);
  box(0,-.57,0,16.13,1.64,19.12,'#713e33');
  box(0,15.74,0,16.35,.74,19.26,dark);
  for(const d of [0,1,2,3]){
    const a=-A+d*A,front=d%2===0,t=front?7.99:9.46,R=front?6.78:5.54;
    const M=B.frame(x+t*Math.sin(a),y,z+t*Math.cos(a),a);
    const {box,plane,p:pt}=M;
    const width=R*2+1;
    box(0,.17,.22,width,15.41,.52,brick);
    for(const k of [1.15,6.65,10.03,13.61,15.32]){
      box(0,k,.52,width,.17,.22,k===6.65||k===1.15?band:cream);
      if(q)plane(0,k-.11,.506,width,.1,dark);
    }
    for(const side of [-1,1]){
      const u=(R-1.42)*side;
      box(u+.84*side,1,.56,.26,14.23,.21,ochre);
      parishArch(B,M,u,1.9,.54,1.08,4.28,cream,glass,q);
      parishArch(B,M,u,7.36,.54,.91,1.54,cream,glass,q,.085);
      plane(u,.48,.56,.9,.42,'#443933');
      if(q)M.post(u+1.1*side,.56,.72,.066,14.9,cream,.066,6);
    }
    // Raised arch and dressings over the western entrance.
    if(d===0){
      box(0,9.73,.61,7.82,6.34,.49,brick);
      box(0,10.01,.92,7.96,.14,.12,band);
      box(0,13.73,.92,7.96,.16,.12,band);
      if(q)for(let k=-13;k<=13;k++){
        plane(.29*k,13.29,.89,.118,.24,k%2?ochre:dark);
        if(k%2===0)plane(.29*k,11.12,.89,.046,1.89,ochre);
      }
      parishArch(B,M,0,14.36,.89,4.53,3.55,dark,brick,q,.35);
      parishArch(B,M,0,14.41,.94,3.28,2.61,band,cream,q,.16);
      box(0,14.19,.97,7.82,.22,.46,band);
    }else{
      for(const s of [-1,1])parishArch(B,M,1.09*s,7.53,.61,1.06,1.83,band,glass,q,.093);
      box(0,7.48,.61,.09,2,.09,cream);box(0,8.81,.61,.74,.1,.09,cream);
    }
    if(d===0||d===3){
      const large=d===0,r=large?3.04:2,depth=large?2.16:1.04,H=large?6.91:5.08;
      box(0,.48,depth/2+.63,r*2,H,depth+.22,brick);
      box(0,.06,depth/2+.63,r*2+.36,1.02,depth+.46,dark);
      const D=depth+.78;
      for(let j=0;j<6;j++)box(0,.177*j-.14,D+1.88-.34*j,(large?5.8:3.85)-.12*j,.312,.369,'#ad8e75');
      parishArch(B,M,0,1.08,D,large?3.64:2.79,4.24,band,'#53382e',q,.25);
      for(const side of [-1,1]){
        const u=(large?2.33:1.67)*side;
        box(u,.96,D,r*.19,H-1.26,.33,ochre);
        box(u,H-.52,D,.81,.21,.56,band);
        plane(.64*side,1.09,D+.022,1.19,2.34,'#835436');
        if(q){
          box(.11*side,1.74,D+.13,.036,.52,.044,gold);
          M.post(u,4.52,D+.31,.22,.33,cream,.15,9);
        }
      }
      if(large){
        M.disk(0,3.55,D+.018,1.48,'#ceb792',1.11,18);
        for(const s of [-1,1])M.box(s*.637,1.07,D+.061,1.22,2.52,.072,'#7f482d');
        M.box(0,3.51,D+.112,3.2,.119,.16,band);
        parishArch(B,M,0,6.54,D,3.26,2.67,ochre,brick,q,.2);
        // Shallow blue cap follows the curved pediment.
        for(let i=0;i<16;i++){
          const crown=u=>7.42+1.81*Math.exp(-.59*u*u),l=r*(i/8-1),b=l+r/8;
          B.quad(pt(l,crown(l),.38),pt(l,crown(l),D+.14),pt(b,crown(b),D+.14),pt(b,crown(b),.38),blue);
        }
        goldenFinial(B,M,0,9.29,1.76,.49,q);
      }
      const canopy=v=>3.77+.53*Math.cos(v*1.17);
      for(let j=0;j<10;j++){
        const l=-1.52+j*.304,b=l+.304;
        B.quad(pt(l,canopy(l),D),pt(l,canopy(l),D+.83),pt(b,canopy(b),D+.83),pt(b,canopy(b),D),navy);
      }
    }else{
      for(const u of [-1.22,1.22])parishArch(B,M,u,1.96,.545,1.18,4.14,cream,glass,q);
    }
    for(const s of [-1,1]){
      B.quad(pt(s*R,16.56,.91),pt(s*R,16.56,-.1),pt(s*3.1,19.15,-3.23),pt(s*3.1,19.15,-2.61),navy);
    }
    B.quad(pt(-R,16.56,.91),pt(R,16.56,.91),pt(R,19.41,-3.45),pt(-R,19.41,-3.45),blue);
  }

  function octagon(X,Z,r,low,high,color,top=r){
    // Align the centre of a flat facet to the entrance on each axis.
    const bevel=1/Math.cos(Math.PI/8);
    const pt=(i,Y,R)=>p(X+Math.sin((i-.5)*Math.PI/4)*R*bevel,Y,Z+Math.cos((i-.5)*Math.PI/4)*R*bevel);
    for(let i=0;i<8;i++){
      B.quad(pt(i,low,r),pt(i+1,low,r),pt(i+1,high,top),pt(i,high,top),color,'',.91+.14*Math.cos(i*.79));
    }
  }
  function sides(X,Z,r,fn){
    for(let k=0;k<8;k++){
      const a=k*Math.PI/4,fx=X+x+Math.sin(a)*r,fz=Z+z+Math.cos(a)*r;
      fn(B.frame(fx,y,fz,a),k);
    }
  }
  // The main drum, narrow balcony and arched dormers around the blue dome.
  const R=5.96;
  octagon(0,0,R,15.92,ringHeight,brick);
  for(const [b,r,h,c] of [[19.8,R+.71,.33,dark],[20.16,R+.68,.21,ochre],[20.41,R+.51,.12,cream],
    [26.91,R+.11,.13,band],[27.49,R+.24,.17,cream],[28.17,R+.32,.42,dark],[28.6,R+.47,.27,band],[28.9,R+.46,.43,brick]])
    octagon(0,0,r,b,b+h,c);
  sides(0,0,R+.025,(M)=>{
    parishArch(B,M,0,21.38,.05,1.22,4.92,cream,glass,q,.158);
    for(const d of [-1,1]){
      M.box(d*2.35,20.36,0,.33,7.36,.42,ochre);
      M.box(d*2.35,26.88,.085,.52,.41,.51,band);
    }
    if(q){
      for(let j=0;j<7;j++)M.plane(-2.01+j*.67,27.69,.13,.31,.36,band);
      for(let j=0;j<13;j++)M.plane(-2.51+j*.42,20.53,.67,.045,.93,'#443933');
      M.box(0,21.42,.67,5.51,.072,.077,'#443933');
    }
    parishArch(B,M,0,29.03,.22,2.52,2.46,ochre,brick,q,.21);
    M.disk(0,30.18,.25,.73,band,1.12,12);
    M.disk(0,30.18,.29,.55,'#625952',1,12);
    M.plane(0,29.64,.31,.054,1.08,cream);
    M.plane(0,30.17,.31,1.08,.054,cream);
  });
  const roof=[[0,6.65],[.54,6.61],[1.84,6.03],[3.16,4.99],[4.36,3.54],[5.16,1.89],[5.31,1.36]];
  parishDome(B,F,0,ringHeight,0,roof,blue,q?24:12);
  post(0,34.41,0,1.45,.42,gold,1.56,16);
  post(0,34.83,0,1.18,1.78,navy,1.18,12);
  for(let i=0;i<12;i++){
    const a=i*Math.PI/6;
    post(Math.sin(a)*1.21,34.83,Math.cos(a)*1.21,.074,1.57,gold,.069,4);
  }
  post(0,36.16,0,1.42,.25,gold,1.31,16);
  goldenFinial(B,F,0,36.31,0,(spire-36.31)/4.87,q);
  for(const X of [-6.31,6.31])for(const Z of [-7.87,7.87]){
    const radius=2.58;
    octagon(X,Z,radius,-.39,22.26,brick);
    for(const [b,t,k,c] of [[.06,2.79,1.23,dark],[1.41,2.76,.18,cream],[6.62,2.69,.23,band],
      [10.03,2.72,.15,cream],[13.62,2.71,.19,cream],[15.48,2.81,.33,dark],
      [19.26,2.78,.24,band],[19.71,2.67,.11,cream],[21.5,2.72,.73,ochre],
      [22.26,2.87,.29,band],[27.72,2.83,.23,dark],[27.95,2.94,.39,ochre]])
      octagon(X,Z,t,b,b+k,c);
    const diag=Math.sin(Math.PI/8);
    sides(X,Z,radius+.02,(M,k)=>{
      const rad=k*Math.PI/4;
      const exposed=X*Math.sin(rad)+Z*Math.cos(rad)>-3;
      if(exposed){
        parishArch(B,M,0,1.88,.032,.87,4.32,cream,k%2?glass:'#e7d4be',q,.105);
        parishArch(B,M,0,7.29,.032,.78,1.48,cream,glass,q,.093);
        M.plane(0,11.06,.08,.102,1.58,cream);
        M.plane(0,12.05,.08,.89,.103,cream);
        M.disk(0,17.63,.081,.56,band,1.14,10);
        M.disk(0,17.63,.094,.36,'#877a65',.85,10);
        if(q)for(const d of [-1,1])M.plane(.93*d,1.53,.052,.152,18.16,ochre);
      }
      // Individual jambs, with daylight between them under the bell roofs.
      const offset=radius*diag/Math.cos(Math.PI/8);
      M.post(offset,22.5,-.075,.479,5.29,brick,.487,q?6:4);
      M.box(offset,26.23,-.074,.89,.26,.88,band);
      parishArch(B,M,0,22.47,-.014,1.46,4.97,brick,null,q,.31);
      M.box(0,27.19,-.2,2.35,.61,.53,brick);
      if(q>1)for(let j=-1;j<2;j++)M.box(j*.57,28.28,.074,.31,.29,.31,brick);
    });
    parishDome(B,F,X,28.32,Z,[[0,2.91],[.22,2.73],[1.49,1.36],[1.8,.93]],blue,8);
    post(X,30,Z,.86,.54,gold,.93,10);
    goldenFinial(B,F,X,30.46,Z,1.47,q);
  }
}

function drawChurchProp(B,F,o,q,world){
  const {kind,step}=o,{box,p,post,plane}=F;
  const brick='#a4513d',cap='#c28672',iron='#363f3b',ivory='#ede9d2';
  const ball=(x,y,z,r)=>parishDome(B,F,x,y,z,[[0,r*.18],[r*.34,r*.76],[r,r],[r*1.65,r*.74],[2*r,.025]],ivory,q>1?10:6);
  if(kind==='parishStairs'){
    const {steps,half,count=7}=o;
    for(let i=1;i<steps.length;i++){
      const [v,h]=steps[i-1],[V,H]=steps[i],num=H>h?count:1;
      const t=(V-v)/num,dh=(H-h)/num;
      for(let j=0;j<num;j++){
        const Y=h+(j+1)*dh+.032;
        box(0,Y-.69,v+t*(j+.5),2*half,.69,t+.011,j%2?'#a29f97':'#aba89e');
        if(q>1)box(0,Y-.056,v+t*j,2*half,.054,.072,'#c7c5b7');
      }
      for(const d of [-1,1]){
        for(const offset of [0,.5]){
          const x=d*(half+offset);
          B.quad(p(x,h-1,v),p(x,H-1,V),p(x,H+1.06,V),p(x,h+1.06,v),brick,'',.87);
        }
        const u=(half+.25)*d;
        B.quad(p(u-.37,h+1.06,v),p(u+.37,h+1.06,v),p(u+.37,H+1.06,V),p(u-.37,H+1.06,V),cap);
        for(const side of [-.36,.36])
          B.rod(p(u+side,h+1.03,v),p(u+side,H+1.03,V),.074,cap,4);
        box(u,H-.85,V,.701,1.94,.701,brick);
        box(u,H+1.06,V,.825,.135,.825,cap);
        if(H>h){post(u,H+1.17,V,.068,.19,iron);ball(u,H+1.31,V,.223)}
        if(i===1){
          box(u,h-.54,v,.72,1.63,.69,brick);
          box(u,h+1.06,v,.84,.13,.82,cap);
        }
      }
    }
  }else if(kind==='parishRail'){
    const w=step/2;
    box(0,-.6,0,step,.94,.46,brick);box(0,.32,0,step,.078,.515,cap);
    box(-w,-.3,0,.49,2.34,.49,brick);
    box(-w,2.02,0,.65,.14,.65,cap);
    post(-w,2.16,0,.41,.13,brick,.055,4);
    if(o.gate&&q)box(-w,1.93,0,.55,.061,.55,'#e1b695');
    for(const k of [.43,1.42])box(0,k,0,step,.051,.041,iron);
    const n=q>1?13:7;
    for(let j=1;j<n;j++){
      const x=-w+j*step/n,y=1.5+.32*Math.sin(Math.PI*j/n);
      box(x,.42,0,.029,y-.42,.029,iron);
      if(q>1){
        post(x,y,0,.06,.098,iron,.001,4);
        B.rod(p(0,.51,0),p(x,y-.07,0),.018,iron,3);
      }
    }
  }else if(kind==='postLight'){
    post(0,-.4,0,.099,4.43,iron,.055,7);
    post(0,.013,0,.215,.52,'#565552',.16,8);
    post(0,3.92,0,.1,.17,iron,.25,9);
    ball(0,4.08,0,.32);
  }else if(kind==='bed'){
    // Follow the bank in world space rather than floating a flat disk.
    const at=(a,k,h)=>{
      const [x,,z]=p(Math.cos(a)*o.r*k,0,Math.sin(a)*o.b*k);
      return [x,world.ground(x,z)+h,z];
    };
    for(let j=0;j<28;j++){
      const a=j*Math.PI/14,b=(j+1)*Math.PI/14;
      B.tri(at(a,0,.17),at(a,.91,.134),at(b,.91,.134),'#6b6034',.82);
      B.quad(at(a,.87,.132),at(b,.87,.132),at(b,1,.086),at(a,1,.086),'#715236');
    }
    if(q)for(let j=0;j<(q>1?330:100);j++){
      const [x,y,z]=at(j*2.399,j/(q>1?343:106),.19);
      const c=['#a75643','#5d3d32','#846d34','#92584c','#476335'][j%5];
      B.quad([x-.17,y,z-.11],[x+.16,y,z-.11],[x+.12,y+.09,z+.16],[x-.15,y+.18,z+.11],c);
    }
  }else if(kind==='millRail'){
    const green='#2c7366';
    box(0,-.18,0,step,.57,.07,green);
    box(-step/2,-.18,0,.084,1.96,.11,'#385950');
    for(const h of [.46,1.56])box(0,h,0,step,.063,.071,green);
    if(q)for(let i=1;i<11;i++)box((-5.5+i)*step/11,.39,0,.025,1.16,.025,green);
  }else if(kind==='flatStop'){
    const L=o.length||10.6,r=L/2,c=o.blue?'#2c5082':'#285298';
    if(o.blue){
      box(0,-.17,-1.11,L,3.54,.12,'#8e9193');
      box(r-.1,-.17,.03,.18,2.76,2.47,c);
      for(let j=0;j<7;j++){
        const d=-1.52+j*.46;
        box(0,2.97-d*.247,d,L+.76,.16,.51,j%2?'#37649b':'#3e6ba2');
      }
      for(let j=0;j<4;j++)box(0,.66+j*.17,-.71,3.24,.11,.08,'#dfad4e');
      box(0,.48,-.4,3.23,.09,.62,'#d7ad4d');
      for(const u of [-1.23,1.23])box(u,-.04,-.54,.08,1.26,.105,iron);
    }else{
      box(0,3.05,0,L,.72,3.36,c);
      box(0,3.78,0,L+.04,.063,3.41,'#436382');
      box(-2.61,-.22,.04,4.56,3.34,2.48,'#d2d3d4');
      box(-2.68,.78,1.32,3.12,2.03,.22,'#476182');
      if(q)for(let i=0;i<24;i++)plane(-3.92+i%6*.49,.96+Math.floor(i/6)*.43,1.448,.421,.38,
        ['#dbcdaa','#8f9bae','#8488a9','#d5d3c7','#dbb558','#93a8bf','#dbcfc0'][i%7]);
      for(const u of [1.71,4.87])for(const v of [-1.23,1.24])post(u,-.2,v,.077,3.25,'#4e657d');
      box(2.36,-.21,-.98,5.25,.98,.28,'#b5bbc0');
      box(1.34,.48,-.44,3.67,.074,.61,'#785543');
    }
  }else if(kind==='tripSign'||kind==='limit50'||kind==='advert'){
    const small=kind==='limit50',poster=kind==='advert';
    post(0,-.2,0,.051,3,'#828683');
    if(poster){
      box(0,1.45,0,3.16,1.84,.12,'#275e91');
      plane(0,1.53,.073,3,1.69,'#dfded2');
      plane(0,2.33,.092,2.45,.49,'white','КРЕДИТ',1.06);
      plane(0,1.68,.083,2.82,.38,'#a43d3c');
    }else{
      box(0,2.11,0,.72,small?.62:.87,.068,'#204886');
      if(small)plane(0,2.19,.041,.59,.42,'white','50',1.1);
      else{
        plane(0,2.295,.041,.59,.62,'#f2eee2');
        box(0,2.42,.056,.43,.305,.03,'#353a38');
        plane(0,2.526,.076,.36,.15,'#e7e3d6');
        for(const d of [-1,1])F.disk(.14*d,2.419,.08,.063,iron);
      }
    }
  }else return false;
  return true;
}

function drawBankWillow(B,F,o,h,seed,q){
  const {p}=F;
  const trunk='#685946',leaves=['#a2b175','#b3ac64','#c4bc82','#89965e'];
  const lean=(seed%11-5)*.021*h,r=h*.019,ground=p(0,0)[1];
  B.rod(p(0,-.17),p(lean,.37*h),r*1.35,trunk,q?8:4,r*.9);
  const n=q>1?10:q?7:4;
  for(let j=0;j<n;j++){
    const a=seed*.64+2.4*j,u=Math.cos(a),v=Math.sin(a);
    const length=h*(.23+.085*Math.cos(a*1.2));
    const top=h*(.83+.16*Math.sin(a*2.7));
    const shoulder=p(lean+length*u*.54,.64*top,length*v*.54);
    const tip=p(lean+length*u,top*.81,length*v);
    if(q){
      B.rod(p(.89*lean,h*.317),shoulder,r*.59,trunk,4,.077);
      B.rod(shoulder,tip,.086,'#746448',4,.026);
    }
    const [x,t,z]=tip,shade=leaves[(seed+j)%4];
    B.tree(10,x,t-.18*h,z,.413*h,a+.72,shade,.86);
    B.tree(10,x,t-.18*h,z,.438*h,a+2.24,shade,.92);
    for(let i=0;i<(q>1?3:q?2:1);i++){
      const b=a+i*1.51,Y=ground+top*(.48+.165*Math.sin(b*1.73));
      const X=x+Math.sin(b)*.098*h,Z=z+Math.cos(b)*.098*h;
      if(q>1)B.rod(tip,[X,Y+.12*h,Z],.016,'#818449',3,.008);
      B.tree(10,X,Y,Z,t-Y+.041*h,b+.3,shade,.194+.085*Math.cos(b));
    }
  }
}

function drawPumpHouse(B,h,y,q){
  const {x,z}=h,F=B.frame(x,y,z),{post,p}=F;
  const brick='#a4513d',accent='#733833';
  post(0,-.72,0,6.81,5.22,brick,6.81,12);
  for(const [b,r,t,c] of [[-.31,6.87,.88,accent],[4.26,6.96,.29,'#c7beab']])post(0,b,0,r,t,c,r,12);
  parishDome(B,F,0,4.52,0,[[0,7.27],[1.76,.14]],'#726f5a',12);
  for(let j=0;j<12;j++){
    const a=(j+.5)*Math.PI/6;
    const A=B.frame(x+Math.sin(a)*6.61,y,z+Math.cos(a)*6.61,a);
    if(j===3||j===4){
      A.plane(0,.27,.12,2.52,3.11,'#3c3028');
      for(const d of [-1,1])A.box(1.14*d,.25,.18,.48,3.13,.14,'#975044');
      A.box(0,3.38,.26,2.97,.1,.79,'#854630');
    }else{
      A.plane(0,1.18,.05,2.12,1.85,'#2c527a');
      A.plane(0,1.31,.064,1.91,1.64,'white','window4');
    }
    if(q)A.post(1.72,.21,.03,.066,4.21,'#704036');
  }
  for(const [u,v] of [[-2.52,-2.61],[-2.47,2.1],[1.75,1.75]]){
    F.box(u,5.23,v,1.14,1.65,.8,brick);F.box(u,6.86,v,1.31,.152,.94,accent);
  }
  post(7.11,0,2.43,.31,9.43,accent,.197,9);
  post(7.11,9.43,2.43,.32,.49,accent,.011,9);
  for(const [a,b] of [[[6.32,.19,3.19],[6.32,5.36,3.19]],[[6.32,5.36,3.19],[5.91,5.78,3.19]],
    [[5.91,5.78,3.19],[3.96,5.78,3.19]]])B.rod(p(...a),p(...b),.237,'#a1a7aa',8);
}

function drawChurchFront(B,F,i,L,H,bottom,q,role){
  const {plane,box}=F,blue='#4e73a0',r=L/2;
  if(role!=='flowers')return false;
  plane(0,bottom,.044,L,.83-bottom,blue);
  box(0,H-.22,.048,L+.08,.28,.33,blue);
  if(i===1){
    const door=-.92;
    for(const d of [-1,1])plane(door+d*1.72,.76,.067,1.88,1.68,'white','window5');
    plane(door,.09,.084,1.69,2.4,'white','door');
    for(let j=0;j<10;j++){
      const T=t=>2.54+.34*Math.cos(1.08*t);
      const u=-1.43+j*.286,v=u+.286;
      B.quad(F.p(door+u,T(u),.05),F.p(door+u,T(u),1.04),F.p(door+v,T(v),1.04),F.p(door+v,T(v),.05),'#635648');
    }
    box(door,2.96,.21,3.79,.57,.076,'#a8a9a9');
    plane(door,2.98,.253,3.71,.53,'white','ФЛОРА',1.26);
    box(-r+1.15,H-.08,.067,2.31,.84,.183,'#a2a3a2');
  }
  if(i===1||i===0){
    const center=i===0?0:r-1.09;
    plane(center,.85,.083,1.98,1.91,i?'#6298ba':'#387961');
    if(q)for(let k=0;k<19;k++){
      const x=center+.53*Math.cos(k*2.39),y=1.81+.51*Math.sin(k*2.39);
      F.disk(x,y,.092+k*.001,.144+k%3*.065,i?k%2?'#c75457':'#9e203c':k%2?'#a7a5d6':'#d7ddd4',1,7);
    }
    if(!i)plane(0,2.43,.13,1.68,.35,'white','ЦВЕТЫ',1.27);
  }
  return true;
}

function paintParishRoad(ctx,x,z,size,quality){
  if(x+size< -980||x> -712||z+size<1024||z>2041)return;
  ctx.save();ctx.translate(-732.2,809);ctx.rotate(1.7685);
  if(quality&&z<1457&&z+size>1411){
    // Checker paving at the recess linking the two shopfronts.
    ctx.save();ctx.translate(632.02,-31.58);ctx.rotate(-.07);
    for(let i=0;i<14;i++)for(let j=0;j<14;j++){
      ctx.fillStyle=['#a46652','#c99770','#d1ab79','#96745f'][(i+j)%2+(i%3===0?2:0)];
      ctx.fillRect(i*.48,-j*.48,.46,.463);
    }
    ctx.restore();
  }
  for(const [u,v,w,h] of [[404,-13.33,94,.53],[407,-10.93,88,.43],[446.7,-9.6,.18,5.9]]){
    ctx.fillStyle='#aa7164';ctx.fillRect(u,v,w,h);
  }
  ctx.fillStyle='#ded9cc';
  for(let i=0;i<13;i++)ctx.fillRect(455.96+3.15*i,-9.38,.096,5.07);
  // Pairs of children on the painted warning triangles. Travel has
  // opposite directions on the two halves of the carriageway.
  for(const [u,v,side] of [[289,-.59,-1],[394,3.8,1],[480,-1.03,-1],[602,1.56,1],[671,-2.07,-1],[808.5,1.11,1],[884.3,-4.21,-1],[893.62,.49,1],[966.62,-4.76,-1],[1206.66,-5.58,1]]){
    ctx.save();ctx.translate(u,v);ctx.rotate(side*Math.PI/2);
    ctx.beginPath();ctx.moveTo(-1.28,1.99);ctx.lineTo(1.28,1.99);
    ctx.lineTo(0,-2.14);ctx.closePath();
    ctx.fillStyle='#ece8da';ctx.fill();
    ctx.strokeStyle='#b16053';ctx.lineWidth=.158;ctx.stroke();
    if(quality){
      ctx.scale(.68,1.36);ctx.lineCap='round';ctx.lineJoin='round';
      ctx.lineWidth=.125;ctx.strokeStyle=ctx.fillStyle='#464344';
      for(const [x,y,t] of [[-.35,.15,.68],[.34,-.29,1]]){
        ctx.save();ctx.translate(x,y);ctx.scale(t,t);
        ctx.beginPath();ctx.arc(-.16,0,.131,0,Math.PI*2);ctx.fill();
        ctx.beginPath();ctx.moveTo(-.11,.212);ctx.lineTo(.1,.79);
        ctx.lineTo(-.25,1.2);ctx.moveTo(.1,.79);ctx.lineTo(.47,1.07);
        ctx.lineTo(.61,.86);ctx.moveTo(-.46,.34);ctx.lineTo(-.25,.52);
        ctx.lineTo(-.12,.29);ctx.lineTo(.29,.25);ctx.lineTo(.4,.55);ctx.stroke();ctx.restore();
      }
    }
    ctx.restore();
  }
  ctx.restore();
}
