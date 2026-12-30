'use strict';

// The glass opening under the ridge is a loft. The three open bays run
// along the short approach-facing wall, at right angles to that gable.
function drawBorCottage(B,F,i,L,H,m,q,peak){
  const {p,box,plane,s}=F,cream='#eadcc1',ash='#e3dbcf',red='#ae553f',roof=m.roof,R=L/2;
  const rod=(u,y,v,x,h,t,w,c)=>B.rod(p(u,y,v),p(x,h,t),w,c,5);
  if(i===1){
    const w=(L-.56)/3;
    plane(0,.84,.081,L-.41,H-1.11,'#443328','',s*.69);
    for(let j=-1;j<2;j++){
      const x=w*j;
      plane(x,1.14,.093,1.28,1.36,j?'#8b7b68':'#554b3b',j?'window2':'door',.51);
      plane(x,.41,.098,w,.75,red,'whitewash');
      box(x,1.1,.179,w,.094,.36,'#cfb397');
      if(q>1)for(let k=0;k<6;k++)plane(x,1.27+k*.229,.109,w-.21,.029,'#1b140f','',.68);
    }
    for(let k=0;k<4;k++){
      const x=(k-1.5)*w;
      box(x,.42,.196,.352,H-.6,.419,cream);
      for(const y of [.42,.59,1.11,H-.69,H-.51,H-.36])box(x,y,.192,.367,.136,.429,red);
    }
    box(0,H-.38,.197,L,.123,.456,red);
    box(0,H-.25,.209,L+.082,.104,.496,cream);
    return;
  }
  if(i!==m.front){
    for(const x of [-.24,.19])plane(x*L,1.08,.049,1.19,1.41,ash,'window4');
    return;
  }
  const sill=(x,y,w,h,t)=>{
    plane(x,y-.092,.041,w+.216,h+.196,cream);
    plane(x,y,.055,w,h,'#e1e3e1','window'+t,s*.83);
    box(x,y-.116,.106,w+.382,.102,.193,ash);
    if(q>1){
      for(const d of [-1,1])for(let j=0;j<h/.16;j++){
        plane(x+d*(w*.5+.153),y+j*.16,.046,.128,.081,cream);
      }
      box(x,y+h+.064,.092,w+.415,.112,.16,cream);
    }
  };
  for(const a of [-1,1])sill(3.35*a,1.123,1.864,1.573,2);
  box(0,.398,.061,1.482,2.428,.106,cream);
  plane(0,.401,.126,1.26,2.345,'#86442c','door');
  box(0,2.814,.39,1.77,.091,.891,roof);
  if(q>1){
    for(let j=0;j<3;j++)box(0,.13*j,.641-.217*j,1.71,.133,.46,'#967967');
    for(let k=0;k<15;k++)plane((k-7)*.09,2.742,.142,.054,.072,red);
  }
  box(0,H-.211,.129,L+.25,.13,.281,cream);
  box(0,H-.062,.148,L+.29,.113,.246,red);
  box(0,H+.05,.139,L+.31,.103,.293,cream);
  if(peak==null)return;
  const y=H+.255;
  plane(peak-.053,y,.059,1.298,1.957,'#f3ede0');
  plane(peak-.272,y+.801,.077,.697,1.093,'#667173','window3');
  plane(peak+.316,y+.06,.077,.429,1.806,'#b1b8aa');
  plane(peak+.309,y+.758,.091,.364,1.038,'#526367');
  box(peak,y-.118,.141,1.532,.116,.274,ash);
  sill(peak+2.271,y+.124,.765,1.294,4);
  for(const d of [-1,1]){
    rod(d*(R+.13),H+.09,.124,peak,H+m.pitch+.147,.124,.108,roof);
    if(q>1)for(let j=0;j<=32;j++){
      const t=j/33;
      box((1-t)*d*R+peak*t,H+.011+t*m.pitch,.219,.098,.079,.03,cream);
    }
  }
  // Two real stacks behind the ridge, each with a separate cap.
  for(const [x,v,dy] of [[-1.1,-3.39,.58],[1.88,-8.22,.21]]){
    const h=H+m.pitch+dy;
    box(x,h-2.37,v,.536,2.37,.74,'#b17852');
    box(x,h-.16,v,.617,.195,.833,'#ab6544');
    for(const a of [-.213,.213])box(x+a,h,v,.063,.323,.571,'#624638');
    box(x,h+.282,v,.837,.109,1.043,roof);
  }
}

function drawBorDormer(B,F,h,w,z,roof){
  const {box,p,s}=F;
  for(const [u,y,v,c] of [[w,h,z,'#ebe7d8'],[w*.794,h+.074,z+.019,'#45555a']]){
    B.tri(p(-u,y,v),p(u,y,v),p(0,y+u*.851,v),c,s);
  }
  for(const d of [-1,1]){
    B.quad(p(d*w,h,z+.095),p(0,h+w*.855,z+.095),p(0,h+w*.86,-4.41),p(d*w,h,-4.41),roof,'',.895);
    B.tri(p(w*d,h,z),p(0,h+w*.855,z),p(w*d,h,-3.883),'#c4b799',s*.92);
  }
  box(0,h,z+.041,.06,w*.796,.074,'#eee9df');
  box(0,h-.065,z+.042,2*w+.13,.08,.173,'#e6decb');
}



// From the last red-gabled house into the mixed pine wood. Same datum and
// orientation as the two rows of houses east of the bend, in metres.
function detailBor({site}){
  const A=Math.PI/2,street=site(-952.63,2043.49,-2.972894656329236);
  const {put,car,fence,row,poly,rect,point}=street;
  poly('pavers',[376.38,-22.6],[380.69,-22.7],[381.81,-28.64],[376.26,-28.65]);
  poly('gravel',[395.93,-18.68],[400.47,-21.03],[402.23,-15.58],[396.12,-12.52]);
  poly('gravel',[385.77,5.46],[395.58,4.91],[395.34,-5.65],[390.19,-3.86],[387.54,-2.14]);
  put('borShed',401.58,-30.33,-.073,{step:5.86,fenceWidth:4.43});
  put('moPost',386.32,2.52,Math.PI,{service:point(390.14,8.94)});
  put('moSpan',386.32,2.52,Math.PI,{next:point(370.63,-11.04)});
  // Isolated high pear tree beside the paving, two birches shading the entrance.
  for(const [u,v,h] of [[374.7,-10.93,9.47],[359.89,-11.32,6.61],[384.13,-13.62,6.51],
    [390.2,-14.26,9.54],[403.21,-25.99,10.37],[401.98,-21.13,8.24],
    [408.67,-28.87,10.81],[411.10,-23.99,6.91],[407.83,-7.12,5.38],[405.36,3.98,6.02],
    [420.53,-15.53,7.36],[424.14,-35.92,13.7],[432.17,-27.12,13.6],[439.24,-35.28,14.4]]){
    put('tree',u,v,0,{height:h,wild:true,birch:u===403.21||u===401.98||u===408.67});
  }
  for(const [u,v,l,z,h] of [[371.19,-12.36,372.51,-16.08,1.9],
    [410.85,-7.82,417.48,-11.11,1.79],[420.76,-12.43,428.51,-20.57,2.28],
    [412.12,-25.15,416.45,-28.13,1.14],[429.81,-17.23,452.82,-34.18,1.68],
    [435.72,-43.72,453.02,-55.97,1.99],[467.26,-48.98,474.24,-51.02,1.86],
    [519.74,-80.26,524.46,-83.56,1.42],[586.61,-100.36,594.89,-97.42,1.56],
    [654.54,-95.31,672.18,-93.42,1.13],[757.21,-88.69,766.61,-89.12,1.65],
    [795.21,-86.34,799.27,-86.32,1.27],[844.41,-82.09,853.61,-80.65,1.2]]){
    row('bush',u,v,l,z,1.67,{height:h,wild:true});
  }
  // The number plates on three of the standards are readable. The wiring
  // passes above the footpaths and follows the inside of the grass verge.
  const poles=[[405,-20.18,.54,22],[430.5,-36.81,.59],[459,-56.2,.59],[485,-74.01,.59],
    [514,-93.81,.56],[545,-108.74,.22],[581,-110,-.06],[615.07,-108.74,-.065,16],
    [647,-106.14,-.066],[681.2,-104.05,-.067],[714,-101.79,-.062,13],[746,-99.56,-.066],
    [781,-97.42,-.071],[817,-94.79,-.071],[849,-92.37,-.057],[886,-83.79,-.67],[911,-63.51,-.66]];
  for(const [i,[u,v,a,num]] of poles.entries()){
    const next=poles[i+1];
    put('borPole',u,v,a,{num,index:i,next:next&&point(...next)});
  }
  put('borSign',412.39,-9.41,-1.03,{step:2.16,fenceWidth:.092});
  put('borSign',891.26,-85.35,-1.68,{step:2.16,fenceWidth:.092});
  put('priority',800.46,-88.47,-A-.083);
  for(const [u,v] of [[535.62,-105.9],[553.43,-110.33],[689.47,-95.71]]){
    put('borMarker',u,v,-A+.09);
  }
  put('borBranch',586.48,-109.87,0);
  for(const u of [588.6,594.86,598.15,605.42,609.38,623.49,645.24,652.72,685.2]){
    put('tree',u,-110+.067*(u-592)-.72*Math.cos(u),u,{pine:true,wild:true,height:16.9+Math.cos(u*2)*2.1});
  }
  // Split in the sand, first passage around the white fence, and the two
  // smaller openings. The only parked car here is beside the first gate.
  poly('sand',[392.32,-5.13],[404.27,-13.11],[401.56,-4.32],[404.42,.51],[403.04,3.54],
    [400.91,.73],[398.89,2.72],[398.51,-3.21]);
  poly('sand',[490.67,-76.13],[502.43,-83.11],[505.92,-73.02],[503.17,-71.07],[497.65,-72.13]);
  poly('sand',[541.41,-50.21],[549.26,-55.37],[569.24,-55.68],[565.4,-49.44],[550.13,-47.33]);
  poly('sand',[642.29,-99.82],[655.89,-99.04],[652,-94.74],[649.3,-91.19]);
  poly('sand',[727.07,-94.34],[738.62,-93.98],[733.43,-89.06],[730.02,-87.29]);
  car(560.73,-52.12,.816,'#dbdcd7','jeep',{roofRails:true});
  // Wall steps follow the outline of the old enclosure. The three
  // short black gates do not join the driveways through the grounds.
  const wall=(u,v,U,V,style='cast')=>fence('borWall',u,v,U,V,{style,fenceWidth:.128});
  const gate=(u,v,U,V)=>put('borWall',(u+U)/2,(v+V)/2,Math.atan2(v-V,U-u),{
    style:'gate',step:Math.hypot(u-U,v-V),fenceWidth:.114});
  wall(548.91,-24.47,547.52,-46.34);
  wall(547.52,-46.34,551.87,-46.83);
  gate(551.87,-46.83,556.01,-47.3);
  wall(556.01,-47.3,646.3,-57.47);
  gate(646.3,-57.47,649.85,-57.87);
  wall(649.85,-57.87,679.08,-61.16);
  wall(679.08,-61.16,693.08,-52.25);
  wall(693.08,-52.25,703.42,-45.67,'sheet');
  gate(703.42,-45.67,706.94,-43.42);
  wall(706.94,-43.42,714.97,-38.31,'sheet');
  wall(714.97,-38.31,738.65,-23.22);
  wall(738.65,-23.22,732.56,-1.13);
  for(const [u,v,w,h] of [[881.72,-88.56,1.47,.73],[885.16,-89.63,1.08,.45],
    [892.31,-89.74,2.22,.67],[899.7,-88.86,.51,.28],[912.53,-92.69,.75,.39]]){
    rect('puddle',u-w*.5,v-h*.5,u+w*.5,v+h*.5);
  }
}


function drawBorProp(B,F,o,q,world){
  const {p,box,plane,post}=F,steel='#77776f',dark='#343534',chalk='#e2e0d4';
  const rod=(u,y,v,x,h,t,w,c,n=5)=>B.rod(p(u,y,v),p(x,h,t),w,c,n);
  if(o.kind==='borWall'){
    const W=o.step,R=W*.5,pale='#dfdaca',gray='#a8a398';
    if(o.style==='gate'){
      for(const d of [-1,1])box(d*R,-.13,0,.112,2.14,.11,dark);
      for(const y of [.23,1.32])box(0,y,0,W,.042,.044,dark);
      if(q){
        for(let i=0;i<24;i++)box((i-11.5)*W/24,.122,0,.028,1.47+.151*Math.cos(i*.524+.25),.025,dark);
        box(0,.09,0,.074,1.691,.069,dark);
        box(.05,.902,.045,.163,.08,.05,steel);
      }
    }else if(o.style==='sheet'){
      plane(0,-.133,0,W,2.04,'#386550','fluted');
      box(-R,-.12,0,.087,2.13,.089,steel);
      box(0,1.878,0,W,.061,.118,'#486e54');
    }else{
      plane(0,-.174,0,W+.01,1.535,pale,'',.895);
      if(!q)return;
      box(-R,-.162,0,.15,1.895,.167,gray);
      for(const t of [.22,.988,1.263])box(0,t,.038,W,.093,.106,pale);
      const points=[];
      for(let j=0;j<=8;j++)points.push(p((j/8-.5)*W,1.331+.453*Math.sin(j*Math.PI/8),.065));
      for(let j=0;j<8;j++){
        B.rod(points[j],points[j+1],.063,pale,4);
        const t=(j+.5)/8;
        if(q>1)box(W*(t-.5),1.27,.045,.082,.062+.453*Math.sin(t*Math.PI),.079,pale);
      }
      if(q>1)for(let k=-1;k<=1;k++){
        const x=k*W*.304;
        for(const d of [-1,1]){
          rod(x,.33,.06,x+d*.27,.62,.06,.053,pale,4);
          rod(x+d*.27,.62,.06,x,.918,.06,.053,pale,4);
        }
      }
    }
    return;
  }
  if(o.kind==='borShed'){
    box(0,-.31,0,5.86,2.76,4.43,'#ded8c4');
    if(q)plane(0,.056,2.229,5.84,2.35,'#dcd7cc','whitewash');
    for(const d of [-1,1]){
      B.quad(p(-3.17,2.39,d*2.39),p(3.17,2.39,d*2.39),p(3.17,3.54,0),p(-3.17,3.54,0),'#853d3c','',1-.095*d);
      B.tri(p(2.93*d,2.37,2.34),p(2.93*d,2.37,-2.34),p(2.93*d,3.54,0),'#cec7b6',.907);
    }
    return;
  }
  if(o.kind==='borPole'){
    const lean=o.index===3?.359:.012;
    B.rod(p(0,-.16),p(lean*.151,1.084),.149,chalk,7,.133);
    B.rod(p(lean*.151,1.081),p(lean,6.83),.134,'#9b9686',7,.09);
    rod(lean,6.76,0,lean,7.99,0,.047,dark);
    rod(lean,7.99,0,lean,8.15,.11,.041,dark);
    rod(lean,8.15,.11,lean,8.61,1.42,.041,steel);
    box(lean,8.506,1.589,.288,.149,.702,'#696a66');
    box(lean,8.439,1.647,.243,.069,.502,'#dbd6bc');
    if(q){
      box(lean,5.784,0,.219,.823,.209,'#888c85');
      for(const y of [5.783,6.493])box(lean,y,0,.239,.064,.243,dark);
      box(lean,6.616,-.26,.056,.055,1.024,dark);
      for(const z of [-.693,.193])post(lean,6.64,z,.042,.133,'#6e6862');
      if(o.num){
        const g=B.frame(...p(0,1.18,0),o.a-.71);
        g.box(0,0,.134,.161,.219,.021,chalk);
        g.plane(0,.025,.146,.146,.156,'white','borNo'+o.num);
      }
      if(o.next){
        const [X,Z]=o.next,D=B.frame(X,world.ground(X,Z),Z,o.a),l=o.index===2?.359:.012;
        for(const z of q>1?[-.694,.194]:[-.694])B.wire(p(lean,6.77,z),D.p(l,6.77,z),.58,.015,'#393c34',8);
      }
    }
    return;
  }
  if(o.kind==='borMarker'){
    rod(0,-.12,0,.037,.66,.05,.083,'#d8d1c4',5);
    rod(.031,.523,.05,.043,.659,.059,.089,'#b74531',5);
    return;
  }
  if(o.kind==='borSign'){
    for(const u of [-.833,.833])post(u,-.204,0,.043,2.949,steel);
    box(0,1.491,.076,2.16,1.244,.101,'#6c7069');
    plane(0,2.107,.143,2.119,.599,'white','borWarning',1);
    plane(0,1.517,.143,2.119,.591,'white','borRules',1);
    return;
  }
  if(o.kind==='borBranch'){
    B.rod(p(0,-.184),p(.409,3.27),.288,'#504438',7,.189);
    for(const d of [-1,1]){
      B.rod(p(.409,3.21),p(d*1.592,8.59),.19,'#75533c',7,.114);
      B.rod(p(d*1.592,8.59),p(d*1.35,12.71),.12,'#94684b',5,.052);
      for(let j=0;j<(q?7:4);j++){
        const a=j*2.55+d*1.265,x=d*1.42+Math.sin(a)*1.019,y=7.65+j*.56,z=Math.cos(a)*1.51;
        const [X,Y,Z]=p(x,y+.393,z);
        if(q)rod(d*1.54,y-.2,0,x,y+.93,z,.056,'#644739',3);
        B.tree(7+(j%3),X,Y,Z,3.27,a,'#c4c6b7',1);
      }
    }
  }
}


// A short broken guide through the fork only. The rest of the road has
// no centre stripe, and there is no zebra on the side turning.
function paintBorFork(ctx,line){
  const a=-2.972894656329236,c=Math.cos(a),s=Math.sin(a);
  ctx.save();
  ctx.transform(c,-s,s,c,-952.63,2043.49);
  ctx.lineCap='butt';
  for(let i=0;i<7;i++){
    const u=871.3+i*1.73,v=-89.26+.021*(u-868.37)**2;
    line(u,v,u+.858,v+.037*(u-868),.157,'#e1dbc6bc');
  }
  ctx.restore();
}

// Small clumps of needles and fallen leaves at the feet of the trees.
// Keep the pattern tied to each trunk across tile reloads and LOD changes.
function paintBorFloor(ctx,cell,quality){
  const tone=['#60483357','#884f2f47','#d19a4d45','#dabc5b70','#8985499f'];
  ctx.save();
  for(const o of cell.props){
    if(!o.bor)continue;
    const {x,z}=o;
    let seed=Math.floor(x*103+z*1547);
    const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
    ctx.fillStyle=o.pine?'#69493139':'#85643729';
    ctx.beginPath();ctx.ellipse(x,z,.85+rand()*1.71,.76+rand()*1.46,rand()*3,0,Math.PI*2);ctx.fill();
    if(quality<2)continue;
    for(let i=0;i<34;i++){
      const a=rand()*Math.PI*2,r=rand()*2.49+.36;
      ctx.fillStyle=tone[i%tone.length];
      ctx.fillRect(x+Math.sin(a)*r,z+Math.cos(a)*r,.044+rand()*.106,.07+rand()*.038);
    }
  }
  ctx.restore();
}
