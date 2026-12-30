'use strict';

// The paved forecourt, recessed dormitory balconies and white fire
// escapes in Titov Bor. Positions here are in metres, not screen space.
function detailMayResort({site,grades,stairs,model}){
  const A=Math.PI/2,streetAngle=-2.972894656329236;
  const mo=site(-952.63,2043.49,streetAngle),a=streetAngle-.148;
  const ground=site(...mo.point(1177.87,48.26),a);
  const {put,car,fence,row,poly,rect,point}=ground;
  // A 32 m sample here combines the high road and the bank below the
  // grounds. Keep the two separate foundations and grade their connection.
  const pad=(u,v,half,fade,profile,anchor,angle=a+A)=>{
    const [x,z]=point(u,v);
    grades.push({x,z,a:angle,half,fade,profile,anchor:point(...anchor)});
  };
  pad(0,15.82,20.13,11.74,[[-17,1.08],[-6,.43],[-1,.1],[19.4,0],[29,-.58],
    [43,-1.47],[54.1,-2.36],[75,-2.52],[81,-2.89]],[8.49,.33]);
  pad(0,45.22,14.31,16.4,[[50,-2.7],[54,-3.24],[75,-3.32],[82,-4.29],[90,-5.32]],[8.49,.33]);
  pad(0,28.23,5.81,6.21,[[-6,-.13],[19,-.15],[25,-1.164],[41,-1.164],[53,-2.177],[71,-2.52]],[8.49,.33]);
  pad(0,85,11.87,11.03,[[-12,.11],[-8,.04],[21,-.31],[34,-.81]],[1.77,83.17]);
  const style=(id,resort,floors,floorHeight,u,v,extra={})=>model(id,{
    id,resort,floors,floorHeight,sill:point(u,v),color:'#d2b292',
    flatRoof:true,roof:'#635750',noChimney:true,...extra});
  style(-358,'east',2,3.8,9,13);
  style(-359,'west',2,3.8,65,13);
  style(-360,'link',1,5.62,36,26);
  style(-361,'front',1,3.88,36,6);
  style(-362,'gallery',1,3.42,63,29);
  style(-363,'hall',1,6.78,62,47);
  style(-364,'rear',2,3.04,3,83);
  style(-365,'side',2,3.08,26,87);
  style(-366,'dining',1,3.67,-32,96);
  ground.zone('Санаторий «1 Мая»',[-94,7],[-58,2],[-29,-2],[-23,-10],[49,-14],[81,-2],
    [83,61],[65,101],[19,121],[-48,109],[-90,54]);

  // A manoeuvring apron, not striped parallel bays. The turn-in is
  // distinct from the gate. The five cars outside are nose-in.
  mo.poly('parking',[1108.64,26.89],[1156.23,29.24],[1155.37,44.82],[1145.47,44.39],
    [1141.78,42.96],[1109.49,41.28],[1108.49,39.19]);
  mo.fence('mayCurb',1109.49,41.28,1141.78,42.96);
  mo.fence('mayCurb',1109.49,41.28,1108.89,34.65);
  mo.fence('mayCurb',1141.78,42.96,1144.78,43.72);
  mo.put('mayCover',1135.29,34.56,-.119);
  for(const [u,v,theta,color,shape] of [
    [1113.51,38.52,.185,'#cbcfc7','hatch'],[1122.34,38.92,.168,'#325251','hatch'],
    [1125.24,39.1,.131,'#1b2434','hatch'],[1131.18,39.09,.254,'#b3bfbf','saloon'],
    [1134.65,39.33,.223,'#282a2d','saloon']]){
    mo.car(u,v,theta,color,shape);
  }
  // The gates are open. Give each leaf and both jambs their own
  // footprint. The two parking rows do not intrude on the driveway.
  const rail=(u,v,U,V)=>mo.fence('mayRail',u,v,U,V,{fenceWidth:.092});
  rail(1061.41,72.77,1064.09,39.24);
  rail(1064.09,39.24,1110.24,42.02);
  rail(1110.24,42.02,1144.24,43.97);
  rail(1144.24,43.97,1145.56,44.82);
  rail(1154.73,45.31,1155.42,45.43);
  rail(1155.42,45.43,1155.95,32.55);
  rail(1155.95,32.55,1171.71,33.34);
  rail(1171.71,33.34,1200.59,36.16);
  rail(1200.59,36.16,1223.19,38.39);
  rail(1223.19,38.39,1231.46,39.95);
  rail(1231.46,39.95,1241.52,43.64);
  rail(1241.52,43.64,1252.16,49.94);
  rail(1252.16,49.94,1256.01,53.01);
  rail(1256.01,53.01,1247.28,117.06);
  for(const d of [-1,1]){
    mo.put('mayGate',1150.15+3.53*d,45.08+.168*d,-.05,{step:2.13,d,fenceWidth:.162,address:-358});
    mo.put('mayGate',1150.06+2.52*d,46.36+.122*d,-A-.056,{step:2.58,d,open:true,fenceWidth:.12});
  }
  mo.put('mayKiosk',1155.74,47.51,-.08,{step:2.76,fenceWidth:2.79});
  mo.put('mayNoEntry',1146.55,52.39,Math.PI-.03);
  mo.poly('parking',[1145.87,44.11],[1155.39,44.52],[1154.84,52.35],
    [1148.64,54.28],[1146.75,72.51],[1132.27,72.04],[1132.42,67.17],[1144.41,65.36]);
  // Cold asphalt encircles the island with planted firs and benches.
  poly('parking',[-31.88,17.29],[-20.37,16.91],[-19.71,35.87],[-23.94,43.01],
    [-24.48,51.57],[-26.08,54.34],[-29.97,53.53],[-29.47,35.88],[-32.22,32.52]);
  poly('parking',[-26.48,53.69],[-24.76,44.18],[-22.97,40.46],[-11.46,33.65],[-4.36,31.98],
    [43.76,32.41],[47.39,34.52],[47.57,42.17],[42.69,47.71],[2.75,47.33],[-6.71,48.91],[-19.41,55.19]);
  poly('parking',[-28.52,54.48],[-21.08,51.14],[-9.79,66.59],[20.26,68.62],
    [23.84,69.99],[23.43,76.72],[-11.11,76.92],[-15.46,75.61]);
  for(const [u,v,theta,color,shape] of [[-21.87,19.71,A+.13,'#394047','saloon'],
    [-21.92,22.64,A+.093,'#323137','hatch'],[-21.48,25.39,A+.1,'#b0a88d','jeep'],
    [-21.21,28.28,A-.051,'#8e9a90','saloon'],[-21.14,31.17,-A+.082,'#edeadd','classic']]){
    car(u,v,theta,color,shape);
  }
  rect('pavers',-12.72,76.94,26.25,80.99);
  rect('pavers',-5.67,27.56,49.28,32.27);
  rect('pavers',-9.16,30.77,-4.76,38.61);
  rect('pavers',30.91,24.81,43.37,32.97);
  rect('pavers',-6.46,-5.19,-4.72,29.14);
  rect('pavers',-5.76,-4.35,76.59,-2.74);
  rect('pavers',76.38,-4.35,77.78,59.18);
  rect('pavers',31.36,44.26,34.81,74.62);
  rect('pavers',22.91,54.13,41.63,55.91);
  rect('pavers',22.6,54.24,24.41,76.17);

  // Escapes slope into the grass. Leave the low corridor fully accessible.
  for(const u of [9.28,64.57]){
    put('mayBase',u+(u>30?.53:1.79),-.67,0,{step:u>30?2.36:5.82,fenceWidth:1.13});
    put('mayBase',u-1.11,-.96,0,{step:1.64,fenceWidth:1.61});
  }
  for(const [u,v] of [[-11.19,7.77],[-11.21,24.55],[-11.52,42.04],[3.57,48.65],
    [27.07,48.83],[47.19,45.43],[39.34,30.51],[-5.66,65.38],[23.83,65.44]]){
    put('globe',u,v);
  }
  for(const [u,v,U,V] of [[-.17,48.15,31.09,48.41],[-4.33,65.28,22.19,67.05],
    [-4.94,33.29,29.62,33.34],[-6.12,77.03,20.43,76.93]]){
    fence('mayCurb',u,v,U,V);
  }
  for(const [u,v] of [[-19.87,2.4],[-14.99,13.47],[-12.17,28.73],
    [-6.31,62.33],[8.21,53.21],[15.35,54.83],[20.01,57.66]]){
    put('fir',u,v,0,{height:2.23+Math.abs(Math.cos(u+v))*3.46,width:.58});
  }
  for(let i=0;i<4;i++)for(const d of [-1,1]){
    put('bench',-1+i*5.77,57.32+d*6.66,d<0?Math.PI:0);
  }
  rect('flowers',-.38,56.59,10.64,59.47);
  // Two open-sided shelters and a low hedge, behind the road-side lot.
  for(const [u,v,color] of [[-40.13,8.35,'#3865a3'],[-48.64,9.04,'#b94236']]){
    rect('pavers',u-3.74,v-2.37,u+3.74,v+2.32);
    put('mayCanopy',u,v,-.009,{color});
    put('bench',u,v+.97,Math.PI);
    put('bench',u,v-.92,0);
  }
  row('bush',-56.13,5.17,-54.39,26.67,1.08,{height:.91,wild:true});
  for(const [u,v,h,lean,angle] of [
    [-16.41,-5.67,17.35,1.62,1.35],[-13.55,-4.15,18.42,-1.01,1.14],
    [6.82,-9.41,18.32,2.76,.23],[12.32,-10.77,17.35,-1.91,.54],
    [46.81,-12.33,16.46,2.77,-.65],[64.12,-6.69,11.27,-1.47,1.98],
    [69.09,-7.77,13.15,.84,.71],[-18.72,38.08,16.21,.77,-.9]]){
    put('tree',u,v,angle,{wild:true,bor:true,pine:true,height:h,lean});
  }
  for(const [u,v,h] of [[22.84,3.26,6.44],[26.36,.71,4.38],[50.12,2.36,5.17],[51.67,-.29,3.86]]){
    put('fir',u,v,0,{height:h,width:.47});
  }
  for(const [u,v,U,V,h] of [[15.83,-1.91,17.41,-1.88,1.27],[37.19,.67,45.71,.13,.69],
    [46.12,7.76,46.71,3.37,.67],[66.38,-1.89,70.16,-2.05,.99],[76.02,.16,75.74,10.82,.81]]){
    row('bush',u,v,U,V,1.34,{height:h,wild:true});
  }
  // Match the stairs to the back wall. The long platform next to
  // them slopes down in the direction of the gallery and the tall hall.
  const entrance=streetFront(site,-360,1),start=entrance.length/2-1.11;
  raisedShop(entrance,stairs,start,1.654,10,3.54,1.39,{iron:'#343436',rails:[0]});
  const rampX=start+3.54,run=14.85,base=entrance.point(rampX,.874),lo=entrance.point(rampX+run,.874);
  stairs.push({x:base[0],z:base[1],a:entrance.a+A,anchor:base,half:.887,profile:[[0,1.654],[run,-1.007]]});
  entrance.put('maySlope',rampX,.874,0,{run,lo});
  entrance.put('mayBase',rampX+run*.5,1.741,0,{fenceWidth:.066,step:run});
  const rear=streetFront(site,-364,0);
  raisedShop(rear,stairs,rear.length*.7,.521,4,1.649,.957,{rails:[]});
  // The axis from the front steps runs through two rows of benches
  // to the pavement and the paired blue panels of the opposite building.
  rect('pavers',28.71,30.03,41.73,34.41);
  rect('pavers',29.61,46.84,41.32,67.57);
  rect('pavers',23.37,63.41,31.89,67.64);
  rect('pavers',38.46,65.66,47.51,67.91);
  for(const [u,v] of [[28.17,31.14],[40.46,34.83],[26.19,42.01],[46.92,34.53]]){
    put('globe',u,v);
  }
  for(const u of [29.81,41.49])for(let i=0;i<3;i++){
    const v=49.47+i*6.51;
    put('mayOrb',u,v);
    if(i===2)continue;
    put('bench',u+(u<31?1:-1),v+3.21,u<31?-A:A);
    put('mayBin',u+(u<31?1:-1),v+1.6);
  }
  for(let i=0;i<5;i++){
    put('fir',36.16+i*.078,49.19+i*3.189,0,{height:2.08+(i%3)*.286,width:.457});
    rect('flowers',35.12,48.09+i*3.189,37.31,50.43+i*3.189);
  }
  rect('flowers',25.81,48.79,28.27,60.74);
  rect('flowers',42.82,50.21,46.34,54.44);
  for(const [x,z,c] of [[10.32,28.48,'#6a7943'],[14.18,30.23,'#627b4a'],[20.48,28.57,'#666735']]){
    put('bush',x,z,0,{height:1.027,color:c,wild:true});
  }
  // Old pines, the entrance greenery and the rear terraces are distinct
  // stands. Avoid the aisle next to the windowed two-storey block.
  for(const [u,v,h,lean,yaw] of [
    [-16.18,4.81,13.07,-1.07,1.9],[-18.69,5.51,17.41,2.38,-1.86],
    [40.54,-8.04,13.11,4.46,1.711],[41.81,-8.49,15.77,-1.83,.649],
    [49.25,44.71,16.28,.615,.34],[51.12,53.42,14.23,1.55,1.07],
    [-13.48,85.3,17.3,.74,2.1],[-56.14,1.35,15.81,1.341,2.21],
    [-58.12,10.43,15.45,3.45,.49],[-63.89,14.62,13.82,2.89,2.68],
    [-65.66,3.4,16.98,-1.26,.841],[-61.02,1.15,18.48,.63,1.756],
    [-8.74,-8.66,16.39,-1.248,.64]]){
    put('tree',u,v,yaw,{height:h,wild:true,pine:true,lean});
  }
  for(const [u,v,h] of [[-19.82,-.58,3.94],[-20.45,-2.61,2.42],[-21.24,-3.39,1.55],
    [-17.19,2.89,1.91],[-14.48,.67,1.66],[-13.49,1.01,1.24],[31.81,-1.1,2.56],
    [41.31,-8.77,.68],[40.76,-7.51,.931],[-47.87,23.71,1.301]]){
    put('bush',u,v,0,{height:h,wild:true});
  }
  for(const [l,b,r,f] of [[-83.62,52.4,-59.37,98.78],[-80.86,107.41,10.88,146.26],
    [16.82,123.83,65.76,168.61],[55.19,76.21,65.37,103.72],[41.16,71.94,50.87,107.18]]){
    rect('pine',l,b,r,f);
  }
  // A break in high pine near the grey sheet-metal shelter, with a
  // sandy path behind the pavilion and a clump of juniper at either end.
  for(const [u,v,h,yaw,lean] of [[1258.1,40.86,15.23,1.1,.51],
    [1259.48,40.63,13.83,.41,3.917],[1252.7,36.98,15.87,.12,.87],
    [1265.6,32.48,17.27,1.09,-1.69],[1272.33,30.18,16.42,-.45,2.51]]){
    mo.put('tree',u,v,yaw,{height:h,pine:true,wild:true,lean});
  }
  for(const [u,v,h] of [[1256.13,42.96,2.61],[1255.21,42.21,2.08],[1255.15,40.61,1.08],
    [1272.15,55.4,1.257],[1273.48,55.31,.91],[1257.64,41.66,1.14]]){
    mo.put('bush',u,v,0,{height:h,wild:true});
  }
  mo.poly('pine',[1221.81,23.41],[1240.83,30.21],[1255.41,38.94],[1279.73,35.81],
    [1288.35,25.79],[1282.54,-10.51],[1236.72,-10.37]);
  mo.poly('gravel',[1255.41,42.34],[1256.19,42.46],[1262.51,32.15],[1264.48,24.49],
    [1263.74,24.36],[1261.77,32.17]);
  // One crossing by the gate, another beside the shelter at Shishkina.
  mo.put('mayStop',1259.62,45.62,-.683,{step:4.71,fenceWidth:.102});
  // Side returns stop short of the road. Keep the centre of the canopy open.
  const shelter=site(...mo.point(1259.62,45.62),streetAngle-.683);
  for(const d of [-1,1])shelter.put('mayBase',2.355*d,.875,A,{step:1.75,fenceWidth:.074});
  mo.poly('gravel',[1254.52,43.57],[1259.11,43.17],[1265.48,48.25],[1263.25,51.85]);
  mo.poly('gravel',[1234.2,36.56],[1238.54,34.02],[1246.33,31.89],[1246.96,36.78],[1245.76,40.44]);
}


// Paint a whole balcony run as recessed rooms. The rails sit at the
// footprint line, with the windows and sill about 1.2 m behind them.
function mayLoggias(B,F,l,r,H,bottom,n,q,inner){
  const {p,box,plane,s}=F;
  const pier='#d4b69a',trim='#594440',stone='#69453b',ink='#473932';
  const w=(r-l)/n,cx=(l+r)/2,depth=1.19,story=3.12;
  const rod=(u,y,v,x,h,t,w,c)=>B.rod(p(u,y,v),p(x,h,t),w,c,4);
  plane(cx,bottom,-depth,r-l,H-bottom,'#c49e80','',.62*s);
  plane(cx,bottom,-.27,r-l,1.161-bottom,stone,'',.733*s);
  box(cx,H-.36,-depth*.5,r-l,.482,depth,pier);
  plane(cx,H+.062,.01,r-l,.094,trim);
  for(let i=0;i<=n;i++){
    const u=l+w*i,wide=(i===0||i===n||i===4&&!inner),half=wide?.327:.219;
    const x=i===0?u+half:i===n?u-half:u,h=H+(i%2?.091:.27);
    box(x,bottom,-.537,half*2,1.13-bottom,1.409,stone);
    box(x,1.123,-.537,half*2,h-1.123,1.409,pier);
    if(q>1&&!wide)plane(x,1.584,.17,.074,h-1.964,'#b99c7e');
    box(x,h,.001,half*2+.046,.091,.421,trim);
    if(i===n)continue;
    const m=u+w*.5,D=(i%2?1:-1);
    for(let k=0;k<2;k++){
      const y=1.13+k*story,W=w-.454;
      box(m,y-.149,-.657,W,.173,depth+.111,stone);
      if(q)plane(m,y+.023,-.235,W,.05,'#534239');
      // Some doors turn towards their neighbours, giving pairs of rooms.
      const pane=Math.min(1.472,w*.429),ds=w*.217;
      const slot=m+ds*D,center=slot-(pane/2+.427)*D,tint=(k*3+i*5)%7;
      const white='#e8dfd1',glass='#929d98';
      plane(center,y+.748,-depth+.04,pane+.083,1.527,white);
      plane(center,y+.816,-depth+.056,pane-.036,1.365,glass,'window'+tint,.83);
      plane(slot,y+.02,-depth+.064,.911,2.25,white,'',.79);
      plane(slot,y+.561,-depth+.079,.767,1.604,glass,'window'+((i+2)%5),.791);
      if(q>1){
        plane(slot,y+.091,-depth+.078,.756,.379,'#c4bfaf');
        box(slot-D*.318,y+.887,-depth+.101,.045,.147,.05,ink);
        box(center,y+.719,-depth+.102,pane+.163,.073,.178,white);
        box(m,y+2.796,-.93,.19,.076,.188,'#b6ad98');
      }
      // Black painted, bowed steel, visible from underneath and both sides.
      if(q){
        for(const y1 of [.089,.457,.955])box(m,y+y1,-.114,W,.029,.045,ink);
        if(k===1&&(i===1||i===5)&&!inner)plane(m,y+.11,-.138,W-.01,.502,'#aa8c74');
        const count=q>1?Math.round(W/.165):8;
        for(let j=1;j<count;j++){
          const x=m+W*(j/count-.5);
          if(q===1)plane(x,y+.109,-.106,.028,.821,ink);
          else{
            const shift=(j%4-1.5)*.046;
            rod(x,y+.101,-.112,x+shift,y+.461,-.008,.013,ink);
            rod(x+shift,y+.461,-.008,x,y+.952,-.112,.013,ink);
          }
        }
      }else plane(m,y+.021,-.11,W,.88,'#825f51','',.954);
    }
  }
}

function mayEscape(B,F,L,H,bottom,western,q){
  const {p,plane,box,s}=F,white='#e5e3d6',stone='#69453b',dark='#614d41',wall='#d6b79a';
  const rod=(u,y,v,x,h,t,w,c=white)=>B.rod(p(u,y,v),p(x,h,t),w,c,5);
  const x=western?-.08:-.116,y=4.25;
  plane(0,bottom,.004,L,1.127-bottom,stone);
  box(1.86,1.127,.074,.34,H-1.025,.176,wall);
  box(0,H+.05,.047,L+.08,.088,.133,'#483a32');
  plane(x+.299,y,.053,1.45,2.27,white);
  plane(x-.026,y+.051,.063,.713,2.128,'#d7d4be');
  plane(x-.026,y+.558,.084,.625,1.622,'white','window1');
  plane(x+.667,y+.86,.089,.568,1.32,'white','window3');
  plane(x+.308,y-2.27,.048,1.38,1.453,white);
  plane(x+.308,y-2.197,.084,1.218,1.313,'white','window4');
  if(!western){
    plane(L*.5-1.266,3.588,.035,.87,.634,'white','mayPlaque');
  }
  // White metal escape landing on the second floor. The stringers are
  // parallel to the façade. The stair occupies real space at ground level.
  box(x-.587,y-.111,.614,2.041,.124,1.17,'#918573');
  for(const z of [.138,1.027]){
    rod(x+.353,y-.067,z,x+2.35,.03,z,.06);
    if(q)rod(x+.353,y-.067,z,x+2.35,.03,z,.025,'#6d6c60');
  }
  for(const d of [x-1.599,x-.648,x+.311])rod(d,y-.021,1.152,d,y+1.062,1.152,.026);
  for(const k of [.093,.56,1.062]){
    rod(x-1.613,y+k,1.152,x+.322,y+k,1.152,.026);
    rod(x-1.613,y+k,1.152,x-1.613,y+k,.041,.026);
  }
  for(let j=1;j<=16;j++){
    const x0=x+.353+j*1.997/16,yy=y-j*(y-.025)/17;
    box(x0,yy,.584,.134,.042,.92,q?white:'#bfb8a9');
  }
  if(q){
    rod(x+.362,y+1.05,1.019,x+2.36,1.087,1.019,.028);
    for(let i=0;i<4;i++)rod(x+.361+i*.655,y-i*1.379,1.019,x+.361+i*.655,y+1.052-i*1.379,1.019,.023);
    for(const d of [-.26,.621])rod(x+d,y+2.654,.021,x+d,y+2.654,.829,.049,dark);
    for(const d of [-1.34,.183])rod(x+d,y-.789,.047,x+d,y-.098,1.126,.037,'#9b9686');
  }
  if(western)return;
  const i=x-4.72,j=x-.89;
  for(const z of [.027,1.281])B.quad(p(i,-.135,z),p(j,-.135,z),p(j,.51,z),p(i,1.81,z),dark,'',.746*s);
  box((i+j)/2,.236,.633,j-i,.35,1.22,'#49463e');
  B.quad(p(i-.07,1.849,1.393),p(j+.079,.468,1.393),p(j+.079,.468,0),p(i-.07,1.849,0),'#827e72','',.92);
  if(q)for(let k=1;k<11;k++)rod(i-.07+.36*k,1.879-.125*k,0,i-.07+.36*k,1.879-.125*k,1.395,.018,'#5e554d');
}


// From Mochalina one sees the blank ends of two wings. The tall windows
// at the western end have a different spacing and a higher sill than
// the small openings under the gallery roof. Do not repeat office windows.
function drawMayFace(B,F,i,L,H,bottom,q,m){
  const {p,box,plane,s}=F,kind=m.resort,R=L/2;
  const plaster='#d4b69a',plinth='#6a483d',lintel='#58463a',rim='#50423b';
  const white='#e7e5d7',olive='#8b877b',warm='#d7cfb6';
  function room(x,y,w=1.54,h=1.51,k=1){
    plane(x,y-.025,.017,w+.059,h+.091,'#847365');
    plane(x,y,.043,w,h,'white','window'+k);
    if(q>1)box(x,y-.02,.067,w+.126,.062,.141,white);
  }
  function entry(x,y,w){
    box(x,y,.205,w+.68,2.77,.407,'#a6957f');
    plane(x,y+.017,.437,w+.17,2.565,rim);
    plane(x,y+.041,.471,w,2.44,'white','door');
    box(x,y+2.606,.826,w+1,.156,1.821,rim);
    if(q)for(const d of [-1,1])box(x+d*(w/2+.319),-.187,1.543,.083,y+2.821,.08,olive);
  }
  if(kind==='east'||kind==='west'){
    const west=kind==='west';
    if(i===(west?2:0))return mayLoggias(B,F,-R,R,H,bottom,8,q,false);
    if(i===(west?0:2)){
      const end=west?-R+12.21:R-12.21;
      const l=west?end:-R,r=west?R:end;
      mayLoggias(B,F,west?-R:end,west?end:R,H,bottom,3,q,true);
      plane((l+r)*.5,bottom,-.001,r-l,H+.05-bottom,plaster);
      plane((l+r)*.5,H-.086,.004,r-l,.146,lintel);
      for(let j=0;j<4;j++)room(l+1.93+j*3.59,5.468,1.427,1.47,1);
      return;
    }
    if(!west&&i===1)return mayLoggias(B,F,-R,R,H,bottom,5,q,false);
    plane(0,bottom,0,L,H+.08-bottom,plaster);
    if(i===3)return mayEscape(B,F,L,H,bottom,west,q);
    plane(0,bottom,.01,L,1.122-bottom,plinth);
    box(0,H-.03,.03,L,.125,.141,rim);
    for(const x of [-7.25,-4.26,-1.27,1.69,4.68,7.66])room(x,5.059,1.58,1.52,3);
    return;
  }
  if(kind==='link'||kind==='front'){
    const low=kind==='front',back=i===1;
    plane(0,bottom,-.02,L,H-bottom,low?'#c4a489':plaster);
    plane(0,bottom,.007,L,.673-bottom,plinth);
    box(0,H-.056,.013,L+.095,.099,.206,lintel);
    if(low&&i===3){
      for(const x of [-4.02,-.682,3.89])room(x,1.63,1.86,1.47,0);
      for(const d of [-1,1]){
        box(d*(R-.94),0,.085,.261,H,.213,plaster);
        box(d*(R-.94),-.135,.089,.261,.81,.21,plinth);
      }
    }else if(!low&&i===3){
      for(const x of [-14.11,-10.511,10.47,14.01])room(x,1.43,1.44,1.458,0);
      for(const x of [-14.03,13.97])room(x,4.012,1.274,.957,1);
    }else if(!low&&back){
      // The entrance stands higher than the courtyard. On one side is
      // a horizontal strip window, on the other blind panels and a ramp.
      const centre=-1.11,x=centre-.026;
      for(const d of [-1,1]){
        box(x+3.478*d,.31,.335,1.083,H+.073,.744,'#d7c1a2');
        box(x+3.478*d,1.77,.711,.438,3.319,.093,'#ae9679');
      }
      plane(x,1.593,.079,5.977,2.733,'#5d625f');
      for(let j=0;j<5;j++){
        const left=x+(j-2)*1.162;
        plane(left,1.654,.111,1.119,2.53,'#d3d8d1');
        plane(left,2.341,.143,1.024,1.761,'#3f5050');
        plane(left,3.824,.158,1.041,.039,'#b3c5c6');
        if(q&&j>0&&j<4)box(left+.339,2.549,.183,.043,.245,.089,'#c7c7af');
      }
      box(x,4.25,.25,6.37,1.844,.536,plaster);
      box(x,4.514,.562,5.289,1.201,.12,'#e0e1ce');
      plane(x,4.65,.638,4.98,.754,'white','mayTitle');
      plane(-9.374,1.587,.011,6.171,2.56,'#c4cbd0');
      for(let j=0;j<4;j++)room(-11.593+1.452*j,2.578,1.497,1.553,j%2?1:4);
      for(const u of [-12.94,-5.173,3.363,11.28,17.4]){
        box(u,.26,.137,.456,H-.108,.349,plaster);
        box(u,H-.135,.124,.548,.135,.426,lintel);
      }
      for(let j=0;j<3;j++){
        const t=4.797+j*2.159;
        box(t,1.354,.02,1.893,3.096,.113,'#9b816d');
        box(t,1.352,.04,1.845,2.974,.111,'#c5a587');
        const k=11.658+j*1.173;
        room(k,3.848,.86,.784,1);
        box(k,.611,.013,.842,2.702,.149,'#ae9583');
        box(k,.641,.061,.783,2.621,.121,plaster);
      }
      room(15.91,.735,2.531,4.05,3);
    }
    return;
  }
  const gallery=kind==='gallery',hall=kind==='hall';
  if(hall||gallery){
    plane(0,bottom,-.027,L,H-bottom,hall?'#ddd0ae':'#dccebe');
    plane(0,bottom,.003,L,.657-bottom,'#8a7361');
    box(0,H-.24,.024,L+.27,.318,.437,'#493a34');
    if(gallery){
      if(i===2||i===0)for(const d of [-1,1])room(d*1.35,.93,.95,1.34,1);
    }else{
      for(const d of [-1,1])box(d*(R-.29),bottom,.095,.597,H-bottom,.263,rim);
      if(i===0||i===2){
        for(let j=0;j<6;j++){
          const x=(j-2.5)*3.66;
          plane(x,1.301,.014,2.468,4.769,'#7c715d');
          plane(x,1.361,.038,2.348,4.625,'#313b3d');
          for(const d of [-1,1]){
            box(x+d*1.161,1.377,.053,.099,4.625,.119,white);
            plane(x+d*.385,1.396,.065,.063,4.612,white);
          }
          for(const y of [1.341,2.828,4.375,5.942])plane(x,y,.072,2.32,.081,white);
          if(q)box(x,1.302,.104,2.56,.092,.183,warm);
        }
      }else if(i===1){
        // A separate high gable faces the lower yard, with painted panels.
        room(.376,1.064,3.511,1.463,3);
        room(-.713,4.022,.49,1.787,1);
        for(const x of [-6.218,5.629]){
          plane(x,.501,.009,5.081,H-.76,'#665445');
          plane(x,.512,.028,2.838,H-.831,'#77aec5');
        }
      }
    }
    return;
  }
  // The lower two-storey block slopes away from the road behind the gate.
  // Pairs of casements and pale blue panels alternate with stone piers.
  const diner=kind==='dining',direct=kind==='rear'&&i===0;
  plane(0,bottom,0,L,H-bottom,warm);
  plane(0,bottom,.012,L,.521-bottom,olive);
  box(0,H-.102,.018,L+.104,.134,.217,'#60514a');
  if(L<3.12)return;
  if(diner){
    if(i===2){
      box(0,H-.378,.035,L,.458,.183,'#86644c');
      plane(-2.041,.123,.062,2.154,2.556,'#413426');
      for(const x of [-L*.5+.15,-3.18,-.911,L*.5-.135])box(x,.035,.086,.291,H-.321,.229,'#79523e');
      for(const x of [-6.05,-4.31,.45,2.17,3.87,5.64])room(x,.908,1.437,1.714,5);
    }else if(i!==0)for(const x of [-.3,-.117,.117,.3])room(L*x,1.038,L*.153,1.969,5);
    return;
  }
  const count=direct?5:Math.max(1,Math.round(L/5.93)),pitch=L/count;
  for(let j=0;j<=count;j++){
    const u=j*pitch-R;
    box(u,.37,.075,.305,H-.27,.213,'#a29d8e');
    if(j===count)break;
    const c=u+pitch*.5,main=direct&&j===3,w=Math.min(2.074,pitch*.373);
    if(!main)plane(c,2.769,.031,pitch*.766,.993,'#9eafb4');
    if(main)entry(c,.521,1.85);
    for(const d of [-1,1])for(let k=0;k<2;k++){
      if(main&&!k)continue;
      room(c+d*pitch*.215,1.021+k*2.941,w,1.64,(j+d+k)%4?3:5);
    }
  }
}


// Rail panels follow both endpoints of each span (curbs do too). This
// matters along the bank, where the edge drops through several metres.
function drawMayProp(B,F,o,q,world){
  const {p,box,plane,post,disk}=F,{kind,step:L}=o;
  const dark='#323638',iron='#36302f',stone='#cec7b6',gray='#888982',light='#e8e4d7';
  const rod=(u,y,v,x,h,t,w,c=iron)=>B.rod(p(u,y,v),p(x,h,t),w,c,5);
  const relief=(x,z=0)=>{const [U,Y,V]=p(x,0,z);return world.surface(U,V)-Y};
  if(kind==='mayBase')return;
  if(kind==='mayRail'||kind==='mayCurb'){
    if(!q&&kind==='mayCurb')return;
    const r=L/2,A=relief(-r),D=relief(r),slope=(D-A)/L;
    const at=(x,y)=>A+slope*(x+r)+y;
    const band=(l,u,h,k,t,c)=>{
      B.quad(p(l,at(l,h),t),p(u,at(u,h),t),p(u,at(u,k),t),p(l,at(l,k),t),c,'',.936);
    };
    if(kind==='mayCurb'){
      for(let j=0;j<3;j++){
        const l=-r+j*L/3,d=l+L/3,c=j===1?'#444343':'#d6d3c7';
        for(const z of [-.082,.082])band(l,d,-.109,.115,z,c);
        B.quad(p(l,at(l,.115),.082),p(d,at(d,.115),.082),p(d,at(d,.115),-.082),p(l,at(l,.115),-.082),c,'',1);
      }
      return;
    }
    const jamb='#292b29',bar='#393939';
    box(-r,A-.17,0,.074,1.58,.075,jamb);
    band(-r,r,1.28,1.329,0,jamb);
    band(-r,r,.936,.975,0,jamb);
    band(-r,r,.08,.113,0,jamb);
    if(!q)return;
    const num=Math.max(2,Math.round(L/.286)),pitch=L/num;
    // The top strip repeats a short stepped rectangle, with two narrow
    // pickets below. Leave the holes open to see the garden through it.
    for(let i=0;i<num;i++){
      const left=-r+i*pitch,right=left+pitch,m=(left+right)*.5;
      for(const x of [left,m]){
        const end=x===m?1.122:1.291;
        band(x-.014,x+.014,.102,end,.002,bar);
        if(q>1)B.quad(p(x,at(x,.11),-.014),p(x,at(x,.11),.014),
          p(x,at(x,end),.014),p(x,at(x,end),-.014),bar,'',.89);
      }
      band(m,right,1.104,1.127,.003,bar);
      if(q>1)band(m-.011,m+.029,1.273,1.323,.004,iron);
    }
    return;
  }
  if(kind==='mayGate'){
    const r=L/2;
    box(0,.089,0,L,.644,.081,'#292929');
    for(const y of [.129,.746,1.996,2.284])box(0,y,0,L,.063,.078,'#252829');
    for(const d of [-1,1]){
      const x=d*(r-.06),h=o.open?2.36:2.55,w=o.open?.067:.17;
      box(x,-.138,0,w,h,w,iron);
      box(x,h-.16,0,w+.09,.073,w+.09,dark);
      if(!o.open)box(x,h-.086,0,.123,.082,.123,gray);
      for(const j of [1,-1])rod(0,1.372+j*.624,.013,x,1.372,.013,.028);
    }
    for(let i=-5;i<=5;i++){
      box(i*r/6,.684,0,.025,1.599,.028,dark);
      if(q)box(i*r/6,2.358,0,.042,.084,.042,dark);
    }
    if(!o.open&&q)box(0,.83,0,.054,1.65,.054,'#424347');
    return;
  }
  if(kind==='mayKiosk'){
    box(0,-.17,0,2.76,3.051,2.79,'#d7c6a9');
    box(0,-.116,0,2.807,.435,2.837,'#6d6055');
    for(const d of [-1,1])for(const x of [-1.352,1.352])box(x,.244,d*1.374,.112,2.68,.112,dark);
    for(let i=0;i<4;i++){
      const W=B.frame(...p(0,0),o.a+i*Math.PI/2),door=i===3;
      W.box(0,door?.136:1.078,1.417,door?1.13:1.765,door?2.566:1.599,.093,dark);
      W.plane(0,door?.201:1.167,1.473,door?.961:1.608,door?2.42:1.406,'white',door?'door':'window0');
      if(!door)W.plane(0,1.792,1.481,1.581,.052,light);
    }
    box(0,2.803,0,3.055,.15,3.081,'#493f37');
    box(0,2.953,0,2.964,.066,2.986,'#6c6860');
    return;
  }
  if(kind==='mayNoEntry'){
    post(0,-.076,0,.039,2.54,'#858983');
    disk(0,2.36,.047,.38,gray,.94,24);
    disk(0,2.36,.055,.363,light,1,24);
    disk(0,2.36,.061,.335,'#b52e25',1,24);
    plane(0,2.298,.075,.53,.133,light,'',1);
    return;
  }
  if(kind==='mayCover'){
    if(!q)return;
    const vertex=(t,r,f)=>{
      const x=Math.cos(t)*r,z=Math.sin(t)*r;
      return p(x,relief(x,z)+f,z);
    };
    for(let j=0;j<16;j++){
      const a=j*.392699,b=a+.392699,h=.634+Math.cos(j*2.35)*.175;
      B.tri(vertex(a,.363,.034),vertex(b,.363,.034),p(0,relief(0,0)+.034),'#524c43',.92);
      B.quad(vertex(a,.364,.033),vertex(b,.364,.033),vertex(b,.43,.021),vertex(a,.43,.021),'#aaa18b','',.941);
      B.tri(vertex(a,.436,.017),vertex(b,.436,.017),vertex(a,h,.012),'#6b674e',.963);
      if(j%3!==1)rod(Math.sin(j)*.272,.04,-.148,Math.sin(j)*.271,.04,.148,.009,'#403930');
    }
    return;
  }
  if(kind==='mayOrb'){
    post(0,-.048,0,.043,1.119,dark);
    post(0,1.047,0,.067,.124,light,.152,9);post(0,1.171,0,.152,.151,'#fff7dd',.031,9);
    return;
  }
  if(kind==='mayBin'){
    box(0,.026,0,.339,.529,.34,dark);
    box(0,.549,0,.362,.043,.363,iron);
    return;
  }
  if(kind==='maySlope'){
    const lo=world.ground(...o.lo)-p(0,0)[1]+.025,end=o.run,top=1.654;
    const h=x=>top+(lo-top)*x/end;
    const left=0,right=end;
    B.quad(p(left,h(left),.873),p(right,h(right),.873),p(right,h(right),-.873),p(left,h(left),-.873),stone,'',1);
    B.quad(p(left,-1.481,.873),p(right,-1.481,.873),p(right,h(right),.873),p(left,h(left),.873),iron,'',.869);
    for(const H of [.081,.559,1.011])rod(left,h(left)+H,.862,right,h(right)+H,.862,.028,dark);
    for(let i=0;i<=26;i++){
      const x=left+(right-left)*i/26;rod(x,h(x),.852,x,h(x)+1.02,.852,i%3?.016:.024,dark);
    }
    return;
  }
  if(kind==='mayCanopy'){
    for(const d of [-1,1])for(const x of [-3.26,0,3.26]){
      post(x,-.21,d*1.843,.049,2.428,gray);
      if(q)rod(x,1.564,d*1.843,x,2.417,d*1.12,.021,gray);
    }
    const edge=(x,t)=>p(x,1.151+1.548*Math.cos(t),2.725*Math.sin(t));
    for(let i=0;i<10;i++){
      const a=(i-5)*.167,b=a+.167;
      B.quad(edge(-3.535,a),edge(3.535,a),edge(3.535,b),edge(-3.535,b),o.color,'',.946-.024*Math.abs(i-4));
      for(const x of [-3.535,3.535])B.rod(edge(x,a),edge(x,b),.047,gray);
      if(q)for(const x of [-1.769,0,1.769])B.rod(edge(x,a),edge(x,b),.018,o.color);
    }
    for(const d of [-1,1])box(0,2.126,1.893*d,6.574,.084,.096,dark);
    return;
  }
  if(kind==='mayStop'){
    // Weathered sheet steel on three sides, open above waist level.
    const r=L/2,metal='#797d7d',edge='#515453',rust='#7a5141';
    box(0,2.416,.864,L+.31,.206,2.159,metal);
    box(0,2.386,.858,L+.34,.06,2.204,edge);
    for(const x of [-r,0,r])box(x,-.234,0,.066,2.65,.074,edge);
    for(const x of [-r,r])box(x,-.204,1.752,.069,2.624,.069,metal);
    box(0,.264,0,L,1.077,.052,metal);
    for(const x of [-r,r])box(x,.247,.859,.067,1.094,1.73,metal);
    box(0,.412,.232,L,.084,.374,'#494741');
    if(!q)return;
    for(const d of [-1,1]){
      rod(d*(r-.437),-.139,0,d*(r-.317),.397,.33,.041);
      for(let i=0;i<9;i++){
        const z=.032+i*.209;
        box(r*d,.265,z,.082,1.064,.037,i===2||i===6?rust:edge);
      }
    }
    for(let i=0;i<23;i++){
      const x=(i/22-.5)*L;
      box(x,.264,0,.023,1.074,.089,i%5?edge:rust);
      if(i%4===0||i===17)plane(x,1.019,.05,.101,.224-i%3*.061,'#c7c7bf');
    }
  }
}
