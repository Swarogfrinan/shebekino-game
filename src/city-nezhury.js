'use strict';

// The orchard frontage between the church and the offset turn to Nezhury.
// Footway, front gardens and shed doors each follow their own survey line.
function detailNezhury({lot,cottage,apron,path,tree,bush,garden,sheet,gate,panel,lamps,wire}){
  const {put,car,poly}=lot;
  const red='#aa583e',oyster='#d8d0b5',ash='#706b60',white='#e1ddd2',slate='#77756d',gable={shape:'gabled',ridge:0};
  const green='#266657',navy='#253f7d',grey='#999783',cream='#dcd4b9';
  cottage(-482,1,'redTree',red,ash,3.54,2.77);
  cottage(-483,1,'untreated','#988975','#6c6860',3.261,2.733);
  cottage(-484,1,'cobalt',white,'#636362',2.837,.524,{flatRoof:true});
  cottage(-485,1,'yardEnd','#9f523a','#736b59',3.547,2.526);
  cottage(-486,1,'brownPair','#985535','#69645b',2.69,.75);
  cottage(-487,3,'bandedBrick',oyster,ash,3.594,3.19,{returns:red});
  cottage(-488,3,'blueLintels','#ded7bc','#86847d',3.381,2.379,gable);
  cottage(-489,3,'redGable','#bb5c3c',slate,2.734,1.695,gable);
  cottage(-490,3,'barn','#b1997e',slate,2.7,1.311,gable);

  // Both "petal" gates use clipped corners, but the pale one across
  // the carriageway has no pedestrian leaf in its right-hand frame.
  const petals=(l,b,r,f,c,cols=4,rim=cream)=>panel('Panels',l,b,r,f,c,{cols,rim});
  const pocket=(x,z,L,W,a)=>{
    // Ground shading uses two spanning edges of the oriented rectangle.
    const pts=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>{
      const l=i*L/2,w=j*W/2;
      return [x+l*Math.cos(a)-w*Math.sin(a),z+w*Math.cos(a)+l*Math.sin(a)];
    });
    poly('puddle',...pts);
  };
  garden(584.868,-21.738,585.592,-25.393,'#75664b');
  garden(592.881,-20.591,593.472,-24.101,'#75664b');
  sheet(593.472,-24.101,594.88,-23.898,'#88a4aa',{wicket:true});
  sheet(594.88,-23.898,595.236,-23.827,grey);
  petals(595.236,-23.827,598.719,-23.301,'#86a8b8',4,'#c7c7b7');
  garden(598.719,-23.301,598.139,-19.885,'#536c8a');
  garden(598.139,-19.885,607.829,-18.308,'#536c8a');
  garden(607.829,-18.308,608.429,-21.864,'#536c8a');
  // The left shoulder is wet. Two tracks turn in below the last
  // service post, without extending the tarmac to the house.
  apron(597.02,-23.572,599.256,-12.549,2.482,'gravel');
  path(581.325,-19.182,593.985,-17.176,.731);
  path(581.093,-17.901,598.833,-15.139,.653);
  path(593.985,-17.176,604.856,-15.63,.65);
  pocket(594.261,-14.352,6.382,.784,.155);
  pocket(607.044,-12.478,5.759,.547,.158);
  car(597.043,-18.281,Math.PI+.145,'#d7cdb5','wagon',
    {l:4.115,w:1.62,h:1.464,orchardRack:true});
  // Porcelain address plaque, short bench on steel feet and an arched
  // tinted cover over the side entry. The garden is outside the porch.
  const darkBlue='#223675';
  sheet(603.549,1.22,601.54,.881,darkBlue);
  panel('Bench',603.284,.774,601.779,.523,'#b89868',{fenceWidth:.436});
  petals(608.115,2.065,603.549,1.22,'#245a96',5,white);
  sheet(610.183,2.51,608.115,2.065,darkBlue);
  garden(590.121,-.881,589.232,3.525,'#2e6387');
  garden(601.54,.881,600.682,5.614,'#2e6387');
  apron(602.922,1.279,603.559,-3.149,1.798,'pavers');
  apron(606.072,1.696,606.916,-2.496,3.244);
  apron(605.974,-2.149,606.677,-5.691,2.34,'sand');
  panel('Porch',604.479,2.237,601.711,1.681,'#ae3f38',{fenceWidth:0});
  // Two unlike driveways flank the red brick house in the next plot.
  gate(608.429,-21.864,611.157,-21.421,navy,{mail:'#b8b395'});
  sheet(611.157,-21.421,611.464,-21.399,'#38497c');
  garden(616.773,-21.233,616.031,-17.036,'#7f4133');
  garden(616.031,-17.036,624.846,-15.408,'#7f4133');
  garden(624.846,-15.408,625.58,-19.262,'#7f4133');
  sheet(615.337,-20.942,616.773,-21.233,'#958980',{wicket:true});
  apron(613.339,-21.727,612.844,-18.353,3.829,'pavers');
  apron(612.844,-18.353,611.481,-10.711,2.244);
  path(601.248,-15.889,611.842,-14.514,.681);
  path(605.524,-14.398,627.812,-11.378,.732);
  path(613.918,-13.942,628.542,-12.498,.727);
  pocket(612.412,-14.45,3.776,.584,.276);
  poly('gravel',[625.669,-19.955],[632.768,-20.379],[635.563,-17.847],[635.563,-12.426],
    [639.765,-7.433],[630.366,-8.311],[625.278,-11.931],[624.88,-15.295]);
  car(629.24,-13.694,Math.PI+.139,'#d8d6c9','van',
    {l:4.757,w:1.837,h:1.944,villageVan:true});
  pocket(635.52,-8.067,12.919,1.641,.185);
  pocket(633.995,-10.208,6.834,1.204,.194);
  // Slim metal gate between two old one-storey houses. In the front
  // garden the diamond brick motif is repeated below the sill line.
  sheet(623.566,5.281,618.805,4.409,'#8e9288');
  gate(628.763,6.13,623.566,5.281,'#89908a',{rim:'#514d42',inset:true});
  apron(626.529,5.808,627.487,1.149,3.457);
  garden(638.123,7.877,628.763,6.13,green);
  garden(628.763,6.13,628.145,9.522,green);
  garden(638.123,7.877,637.524,11.115,green);
  // Two runs of purple asters are visible on either side of the walk.
  panel('Burgundy',637.671,5.823,625.04,3.641,'#83628d',{mixed:true,fenceWidth:0});
  panel('Burgundy',637.671,1.687,626.447,-.158,'#916392',{fenceWidth:0});
  petals(642.317,8.678,638.123,7.877,'#477aa6',5);
  apron(640.631,8.361,641.782,3.458,3.544,'pavers');
  apron(643.964,12.644,645.547,4.211,3.502);
  for(const p of [[592.244,-22.801,5.638],[601.144,-17.938,4.46],[609.232,-19.617,5.014],
    [622.738,-16.407,8.253],[634.019,-16.456,6.731],[623.32,3.991,4.843],[621.526,3.771,5.316]])tree(...p);
  for(const p of [[587.73,-18.416,1.772],[589.344,-17.668,1.372],[602.693,-14.447,1.742],
    [610.112,-16.223,2.91],[616.972,-13.129,1.347],[620.272,-12.513,1.772],[623.741,-12.121,1.372],
    [592.724,-4.238,1.111],[599.643,-2.102,1.132],[608.241,.718,1.918],[612.271,2.269,2.927],
    [617.186,2.348,2.253],[625.618,4.378,1.356],[628.762,3.46,1.281],[639.662,2.143,1.052]])bush(...p);
  // Pale blue gate with a pair of painted lions. Behind it the brick
  // garage wall is set back from the blue-roofed cottage, leaving the
  // return down the side lane free for the junction box and its brace.
  cottage(-491,1,'skyHouse','#d9d3ba','#397fa3',3.551,2.782,{returns:red});
  cottage(-492,3,'walledGarden','#a85439','#6d6961',3.522,2.986);
  cottage(-493,3,'loftWindow','#a7583b','#746956',2.93,1.891,gable);
  cottage(-494,1,'barn','#a55539','#76695b',2.668,.831);
  sheet(638.548,-9.793,643.784,-8.756,'#a69b81');
  panel('Baluster',643.784,-8.756,652.797,-7.12,'#b1aa9b',{cols:5});
  panel('Baluster',652.797,-7.12,653.216,-9.155,'#b1aa9b',{cols:1});
  sheet(653.216,-9.155,654.369,-8.969,'#79adb4',{wicket:true});
  panel('Lions',654.369,-8.969,658.974,-8.176,'#689fa4');
  sheet(658.974,-8.176,663.738,-7.41,'#929184');
  sheet(663.738,-7.41,664.967,-14.068,'#a6a396');
  sheet(664.967,-14.068,667.149,-27.033,'#827d6a');
  // Terminate on the two outside corners of the broad workshop at
  // the bend. Its front wall takes the place of the fence for 7.4 m.
  sheet(667.149,-27.033,668.184,-32.943,'#867b68');
  sheet(668.184,-32.943,671.146,-33.604,'#867b68');
  sheet(671.679,-41.315,672.671,-48.98,'#a8a99d');
  panel('Sand',645.385,-6.658,648.392,-6.129,'#c6b087',{fenceWidth:1.946});
  poly('sand',[640.191,-8.084],[648.074,-7.817],[650.549,-6.283],[649.124,-4.524],
    [645.169,-4.77],[640.818,-6.211]);
  poly('gravel',[651.667,-6.816],[658.974,-8.176],[662.734,-6.88],[665.101,-6.18],
    [666.815,-12.031],[667.86,-7.206],[667.61,-.957],[654.776,-2.36],[650.814,-3.629]);
  car(655.378,-5.382,-1.732,'#6d2e35','saloon',{l:4.372,w:1.691,h:1.42,orchardRed:true});
  panel('Berries',649.495,-5.981,651.817,-5.917,'#873926',{fenceWidth:0});
  put('titWestLineBox',663.501,-6.935,-.167,{step:.603,fenceWidth:.22});
  pocket(644.397,-4.893,4.173,.539,.149);
  pocket(660.923,-3.577,3.717,.711,.189);
  pocket(665.986,-4.636,1.424,.755,.758);
  // A low section of green and white pointed pickets stops at the
  // low vehicular gate. Sheet metal screens the far end of this plot.
  panel('Picket',650.2,7.943,646.878,7.392,'#484940',{dark:true});
  panel('Picket',664.623,10.447,650.2,7.943,'#337855');
  panel('Picket',649.094,13.775,650.2,7.943,'#337855');
  gate(668.68,11.014,664.623,10.447,'#2f6147',{rim:'#4d5447',inset:true});
  sheet(677.872,12.473,674.392,11.922,'#a2a19a');
  sheet(674.392,11.922,673.31,11.75,'#297b58',{wicket:true});
  sheet(673.31,11.75,668.68,11.014,'#a2a19a');
  sheet(676.794,19.271,677.872,12.473,'#98948b');
  sheet(674.523,32.957,675.784,27.412,'#8f8778');
  sheet(675.784,27.412,676.948,20.488,'#958e81');
  sheet(676.948,20.488,676.794,19.271,'#958e81');
  sheet(673.766,38.302,674.523,32.957,'#8b7e67');
  apron(666.485,10.714,667.656,4.57,3.172);
  path(644.774,3.836,649.46,4.608,.707);
  path(648.686,4.454,664.337,7.642,.663);
  path(664.337,7.642,680.187,10.129,.554);
  path(681.623,10.239,676.363,45.28,.448);
  for(const p of [[647.461,6.136,7.926],[646.977,9.369,5.432],[652.161,12.629,3.018],
    [661.781,13.295,4.729],[664.038,-13.521,6.631],[665.896,-24.667,8.851],
    [657.044,-22.636,7.733],[649.925,-23.828,7.272],[639.311,-11.647,5.954],
    [640.244,-16.864,6.923],[675.051,16.79,4.21],[679.537,13.846,9.428],
    [679.447,22.871,6.792],[676.725,35.402,8.344]])tree(...p);
  for(const p of [[641.921,-8.443,1.883],[642.784,-6.721,2.094],[649.841,-6.218,1.644],
    [650.759,-6.317,1.894],[651.486,-6.512,1.61],[661.36,-6.438,1.092],
    [666.165,-13.364,1.564],[658.397,8.684,.857],[655.239,7.947,.882],
    [647.397,6.914,1.271],[677.564,11.474,1.425],[678.281,16.815,1.818],
    [679.155,20.933,1.412],[678.614,24.414,2.503],[676.653,33.128,1.089]])bush(...p);
  // The two lines of utility poles run past each other at different
  // intervals. Only the river side carries the bent lamp arms.
  wire.push([635.59,-11.153],[663.513,-7.022]);
  lamps.push([614.748,.691,10],[639.837,4.915,9],[669.885,7.837,8]);
}

function drawNezhuryFace(B,F,L,H,q,m,{window,chimney,rod,door}){
  const k=m.tit,{p,box,plane}=F,r=L/2,d=m.depth,white='#e1ddd2',red='#a65237',ash='#685e51',metal='#727675';
  if(k==='skyHouse'){
    const c='#cccab7',tan='#ab8f71';
    for(let i=0;i<3;i++)plane(0,.554+i*.909,.021,L,.917,'#dcd7be','sidings');
    for(const [j,x] of [-3.285,-1.358,1.349,3.277].entries())
      window(x,.877,1.047,1.668,white,false,j%2+4);
    if(q){
      for(const x of [-r+.18,0,r-.18])for(let i=0;i<15;i++){
        const w=i%2?.335:.397;
        box(x,.502+i*.19,.043,w,.191,.076,i%3?tan:c);
        box(x,.502+i*.19,.085,w*(i%2?.436:.69),.098,.013,i%3?c:tan);
      }
      box(0,2.876,.037,L,.131,.094,c);
      box(0,3.105,.035,L+.091,.092,.121,white);
    }
    chimney(1.562,-3.729,2.887,'#456680');
    if(q)orchardAntenna(F,-2.813,H+1.714,-3.195);
  }else if(k==='walledGarden'){
    for(const [j,x] of [-5.072,-2.751,-.123,2.509,5.083].entries()){
      window(x,.922,1.115,1.572,white,true,j%3);
      if(q)for(const e of [-1,1]){
        box(x+.535*e,.811,.136,.174,.204,.161,white);
        box(x+.588*e,2.397,.151,.239,.149,.061,'#ded4b9');
      }
    }
    if(q){
      for(let j=0;j<2;j++)box(0,3.068+.147*j,.053,L+.088,.086,.14,j?white:'#cb8460');
      for(const x of [-r+.154,r-.154])for(let i=0;i<17;i++)
        plane(x,.505+i*.151,.034,i%2?.351:.213,.133,i%2?'#b48869':white);
    }
    chimney(3.256,-4.829,3.167,'#a55037');
    chimney(-3.646,-4.21,2.794,'#af5a40');
  }else if(k==='loftWindow'){
    window(.364,1.476,.838,.919,'#cda683',false,2);
    if(q){
      box(.364,2.485,.077,1.379,.145,.154,'#dcc5a6');
      box(-.052,H+.162,.139,.489,.522,.12,'#503a2e');
      for(let i=0;i<6;i++)box(-.052,H+.228+i*.068,.233,.397,.021,.081,'#917458');
    }
  }else if(k==='redTree'){
    for(const x of [-3.022,-1.469,.076,2.597]){
      window(x,1.016,1.051,1.472,white,false,x>1?5:3);
      if(q){
        for(const t of [-1,1])box(x+t*.632,.876,.041,.134,1.807,.052,white);
        box(x,2.612,.034,1.402,.096,.071,white);
      }
    }
    chimney(-1.06,-6.76,3.012,red);
  }else if(k==='untreated'){
    for(const x of [-3.29,-.267,2.586]){
      window(x,.935,1.064,1.495,x<1?white:ash,false,3);
      if(q)box(x,.805,.102,1.335,.081,.224,ash);
    }
    chimney(-2.516,-5.483,2.512,red);
    if(q)for(let y=.541;y<H-.216;y+=.289){
      for(const s of [-1,1])box(s*(r-.14),y,.017,.278,.119,.017,'#88765c');
    }
  }else if(k==='cobalt'){
    door(0,.044,L-.897,2.282,white,'#253e82');
    for(const s of [-1,1]){
      box(s*(r-.196),-.084,.063,.382,2.611,.348,white);
      if(q)for(let y=.198;y<2.51;y+=.227)box(s*(r-.198),y,.239,.382,.018,.024,'#b4b1a3');
    }
    const a=H+.707,b=H+.067;
    for(const z of [.019,-d-.019])
      B.tri(p(-r,H,z),p(r,H,z),p(-r,a,z),white,.894);
    B.quad(p(-r-.277,a,.23),p(r+.277,b,.23),p(r+.277,b,-d-.21),p(-r-.277,a,-d-.21),m.roof,'',1);
    rod(-r-.293,a,.24,r+.277,b,.24,.064,'#5e5e58');
    plane(0,2.507,.152,1.255,.397,'#49362e');
    if(q)for(let j=-4;j<=4;j++)box(j*.13,2.529,.176,.019,.345,.033,'#888278');
  }else if(k==='brownPair'){
    for(const s of [-1,1])door(s*1.551,.081,2.568,2.162,'#796855','#563128');
    box(0,.096,.087,.364,2.261,.267,'#895039');
    if(q)for(let j=-8;j<=8;j++)box(j*.364,H-.367,.064,.148,.086,.038,'#42362e');
  }else if(k==='bandedBrick'||k==='blueLintels'){
    const band=k==='bandedBrick',blue='#457799',c=band?ash:blue;
    if(band){
      for(const y of [.634,2.729,2.945])plane(0,y,.024,L,.104,red);
      // A broken hip with an open, wood-faced vent below the short ridge.
      const apex=H+m.pitch+.078,t=r*.749,b=H+.076+m.pitch*.749;
      B.tri(p(-1.36,b,-t),p(1.36,b,-t),p(0,apex,-t),'#514439',.833);
      for(const s of [-1,1]){
        B.tri(p(0,apex,-t),p(s*1.36,b,-t),p(0,apex,-r),m.roof,.94);
        rod(s*1.393,b,-t+.09,0,apex,-t+.09,.052,metal);
        rod(s*(r-.132),.28,.136,s*(r-.132),H-.082,.136,.053,'#887562');
      }
      plane(0,b+.103,-t+.031,.566,.358,'#201f1e');
    }
    const pts=band?[-3.362,-1.173,1.013,3.248]:[-3.022,.028,2.722];
    for(const [j,x] of pts.entries()){
      window(x,.95,band?1.073:1.291,1.546,white,false,(4+j)%7);
      box(x,.826,.14,band?1.296:1.581,.106,.183,c);
      if(!band){
        box(x,2.536,.113,1.556,.168,.132,blue);
        box(x,2.691,.132,1.799,.142,.206,blue);
        for(const s of [-1,1])box(x+.679*s,2.409,.119,.122,.252,.148,blue);
      }
    }
    if(q){
      for(const s of [-1,1])for(let i=0;i<14;i++){
        const w=i%2?.171:.331;
        box(s*(r-w*.5-.028),.526+i*.186,.026,w,.086,.047,red);
      }
      if(!band){
        // Stepped single-brick lozenges between the white casements.
        for(const [x,y,size] of [[1.452,1.783,3],[-1.408,.92,2],[-3.903,.776,1],[3.985,.776,1]]){
          for(let j=-size;j<=size;j++)for(const s of [-1,1]){
            if(Math.abs(j)===size&&s===1)continue;
            box(x+s*(size-Math.abs(j))*.108,y+j*.091,.033,.193,.083,.051,red);
          }
        }
        for(let i=0;i<20;i++)plane(-r+.385+i*.463,.476+(i%2)*.098,.041,.343,.084,red);
        for(const s of [-1,1])rod(s*(r+.138),H+.074,.163,0,H+m.pitch+.122,.163,.069,white);
      }
    }
    if(!band)orchardAntenna(F,-3.22,H+1.281,-3.251);
  }else if(k==='redGable'){
    door(0,.103,L-.654,2.345,ash,'#355d91');
    for(const s of [-1,1])rod(s*(r+.098),H+.043,.167,0,H+m.pitch+.156,.167,.062,white);
  }else return false;
  return true;
}

// A pair of ochre silhouettes, painted across both leaves of a worn gate.
// Use the shared atlas so the flaking paint doesn't add transparent meshes.
function paintLionGate({g,rect,circle,paint,reserve}){
  paint('lionGate',176,64,()=>{
    rect(0,0,176,64,'#76a8ac');
    for(let i=0;i<42;i++)rect(i*4.244,0,1.121,64,i%5?'#719fa4':'#81b5b4');
    const lion=(x,y,d)=>{
      const wheat='#c29958',light='#dfbd74',shade='#815836';
      g.save();g.translate(x,y);g.scale(d,Math.abs(d));
      g.fillStyle=wheat;
      g.beginPath();g.ellipse(.5,0,18,8,-.102,0,Math.PI*2);g.fill();
      g.lineCap='round';g.lineJoin='round';
      function line(c,w,...pts){
        g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(...pts[0]);
        for(let i=1;i<pts.length;i++)g.lineTo(...pts[i]);g.stroke();
      }
      line(shade,3,[10,2],[8,9],[8,15],[11,15]);
      line(shade,3,[-6,3],[-10,9],[-8,14],[-5,14]);
      line(wheat,4,[15,2],[16,8],[18,15],[21,15]);
      line(wheat,4,[-12,0],[-17,8],[-18,14],[-15,14]);
      line(wheat,1.7,[-14,-3],[-20,-2],[-24,4],[-28,5],[-31,2],[-30,-2]);
      circle(-30,-4,2.1,shade);
      circle(15,-7,11,shade);circle(18,-8,8.5,'#aa7742');
      for(const s of [-1,1])circle(19+s*5,-14,2.4,wheat);
      circle(21,-9,5.6,light);circle(25,-6,3.8,light);circle(27,-7,1.5,shade);
      circle(22,-10,1,shade);
      g.restore();
    };
    lion(48,33,-1.24);lion(124,37,-1.029);
    for(let i=0;i<317;i++){
      const x=88+87*Math.sin(78.09*i),y=32+31*Math.cos(21.33*i);
      rect(x,y,.5+i%3,.9+i%2,i%5?'#85adaf':'#a9b5b2');
    }
    for(let i=0;i<41;i++)rect(88+87*Math.cos(4.44*i),59-i%5,.99+i%4,9,'#757f72');
  },...reserve(176,64));
}

function drawNezhuryProp(B,F,o,q,rod,relief,k){
  const {p,box,post,plane}=F,{paint,step:L}=o,r=L*.5;
  if(k==='Lions'){
    const a=relief(-r),b=relief(r),iron='#425951';
    B.quad(p(-r,a+.044,.026),p(r,b+.044,.026),p(r,b+1.969,.026),p(-r,a+1.969,.026),
      'white','lionGate',F.s);
    B.quad(p(r,b+.044,-.026),p(-r,a+.044,-.026),p(-r,a+1.969,-.026),p(r,b+1.969,-.026),paint,'fluted',.84);
    for(const x of [-r,0,r])box(x,relief(x)-.038,0,.063,2.061,.109,iron);
    for(const h of [.041,1.954])rod(-r,a+h,0,r,b+h,0,.046,iron);
    if(q){
      box(-.112,.851,.079,.173,.064,.043,'#52514a');
      for(const d of [-1,1])for(const y of [.377,1.661])box(d*(r-.161),y,.055,.314,.069,.032,'#536663');
    }
  }else if(k==='Baluster'){
    const {cols}=o,w=L/cols,light='#cbc3b4',dark='#8f8878';
    for(let j=0;j<=cols;j++){
      const x=-r+w*j,y=relief(x);
      box(x,y-.092,0,.154,1.463,.163,paint);
      box(x,y+1.368,0,.209,.081,.207,light);
      if(j===cols)break;
      const X=x+w,Y=relief(X);
      for(const d of [-1,1]){
        B.quad(p(x,y-.161,.038*d),p(X,Y-.161,.038*d),p(X,Y+.85,.038*d),
          p(x,y+.85,.038*d),paint,'',.987);
        if(q)for(const e of [-1,1])for(const t of [-1,1])
          rod(x+w*.5,(y+Y)/2+.44+e*.296,.055*d,x+w*(.5+t*.376),(y+Y)/2+.44,.055*d,.037,light);
      }
      for(const h of [.084,.863])rod(x,y+h,0,X,Y+h,0,.058,light);
      const n=q?11:5,arch=t=>p(x+w*t,y+(Y-y)*t+1.16+.153*Math.cos(t*6.283),0);
      for(let t=0;t<n;t++){
        const f=t/n;
        B.rod(arch(f),arch((t+1)/n),.054,light);
        if(t===0)continue;
        B.rod(p(x+w*f,y+(Y-y)*f+.811),arch(f),.043,t%4?paint:dark,4,.028);
      }
    }
  }else if(k==='Picket'){
    const n=Math.ceil(L/(q?.141:.251)),w=L/n;
    for(const h of [.224,.886])rod(-r,relief(-r)+h,0,r,relief(r)+h,0,.047,paint);
    for(let j=0;j<n;j++){
      const x=w*(j+.5)-r,y=relief(x),d=o.dark?1.209:1.04,c=o.dark?paint:'#e3e3d6';
      box(x,y-.038,.02,w*.737,d,.041,paint);
      box(x,y+d-.039,.02,w*.737,.087,.042,c);
      B.tri(p(x-w*.369,y+d+.044,.044),p(x+w*.369,y+d+.044,.044),p(x,y+d+.153,.044),c,.983);
      if(j%15===0)box(x,y-.086,-.041,.094,d+.31,.093,paint);
    }
  }else if(k==='LineBox'){
    rod(-1.949,-.137,-.334,.161,4.099,-.064,.097,'#766445');
    box(.048,1.455,.147,.477,.595,.241,'#305187');
    if(q){
      box(.038,1.497,.277,.409,.516,.041,'#44679c');
      box(.045,1.831,.309,.134,.093,.027,'#e7d2ab');
      box(.207,1.685,.303,.025,.089,.03,'#464237');
      rod(.137,2.014,.193,.199,5.942,-.053,.026,'#534f42');
      box(-.553,.724,-.077,.416,1.034,.074,'#a29174');
      for(let i=0;i<4;i++)box(-.553,1.507-i*.132,-.016,.364,.02,.031,'#65563f');
    }
  }else if(k==='Berries'){
    if(q)for(let j=0;j<20;j++){
      const x=-r+L*j/20,y=.842+.223*Math.cos(3.47*j)+.271*Math.sin(j*.176),v=.113+.24*Math.cos(4.531*j);
      rod(x*.746,.266,v-.606,x,y,v,.009,'#656337');
      for(let m=0;m<4;m++)post(x+.037*Math.cos(1.59*m),y-.022*m,v+.031*Math.sin(1.59*m),
        .029,.051,m%2?'#b74832':paint,.017,5);
    }
  }else if(k==='Panels'){
    const {cols,rim}=o,w=L/cols,half=w/2-.022;
    box(0,.038,0,L,1.927,.073,rim);
    for(let i=0;i<cols;i++){
      const x=-r+(i+.5)*w;
      for(const y of [.524,1.463]){
        const cut=Math.min(.127,half*.386),h=.44;
        const oct=[[-half+cut,h],[half-cut,h],[half,h-cut],[half,-h+cut],
          [half-cut,-h],[-half+cut,-h],[-half,-h+cut],[-half,h-cut]];
        for(const e of (q?[1,-1]:[1])){
          const at=j=>p(x+oct[j][0],y+oct[j][1],e*.045);
          for(let j=0;j<8;j++)B.tri(p(x,y,e*.045),at(j),at((j+1)%8),paint,F.s);
        }
      }
      if(i===2||cols===5&&i===4)box(x-w*.5,.037,.025,.048,1.944,.066,'#526780');
    }
    for(const d of [-1,1]){
      post(d*r,-.127,.059,.061,2.167,paint,.067,6);
      if(q)post(d*r,2.019,.059,.098,.127,rim,.018,8);
    }
    if(q)box(r-.183,.972,.068,.071,.145,.041,'#5a5144');
  }else if(k==='Bench'){
    for(const d of [-1,1]){
      post(d*(r-.207),-.185,.01,.036,.643,'#32453f');
      box(0,.415,d*.081,L,.054,.143,paint);
    }
    box(-r+.217,1.381,-.184,.379,.313,.03,'#dcd5ac');
    plane(-r+.217,1.397,-.163,.356,.281,'white','49');
  }else if(k==='Porch'){
    // A red, pitched polycarbonate half barrel turns down towards the
    // freestanding gate. Longitudinal ribs are visible through the gaps.
    const rib=(j,z)=>p(-r+r*2*j/12,2.208+1.199*Math.sin(j/12*1.57),z);
    for(let i=0;i<12;i++){
      B.quad(rib(i,.316),rib(i+1,.316),rib(i+1,-4.954),rib(i,-4.954),paint,'',.838+i*.033);
      if(q){
        for(const z of [.326,-2.262,-4.955])B.rod(rib(i,z),rib(i+1,z),.041,'#702827');
        if(!(i%3))B.rod(rib(i,.336),rib(i,-4.964),.03,'#6b2823');
      }
    }
    for(const z of [.247,-4.867])post(-r,.025,z,.054,2.205,'#702926');
    box(0,.105,-4.883,L,2.753,.078,'#c7aa85');
    for(let j=0;j<3;j++)box(.337+j*.458,1.26,-4.801,.381,1.123,.067,'#632d24');
    plane(-.677,.174,-4.795,.82,2.034,'#382b21');
  }else return false;
  return true;
}

// The light hatchback has two unpainted doors. The estate at the
// neighbouring drive has a steel basket and a dark rear window visor.
function drawNezhuryDoors(B,F,side,o,s,{W,L,front,rear,H,hood,roofRear}){
  const {p}=F;
  const extent=z=>Math.max(0,Math.min(1,(z+.17)/(hood-.17)));
  if(o.repaired){
    const edge=(x,y)=>side.p(s*x,y,y<=hood?W-.083+.095*extent(y):W+.012-.044*(y-hood)/(H-hood));
    for(const [a,b] of [[-.987,.171],[.194,.984]]){
      for(const [y,t] of [[.352,hood],[hood,H+.002]])
        B.quad(edge(a,y),edge(b,y),edge(b,t),edge(a,t),o.repaired,'',.733);
      side.box(s*(b-.193),.777,W-.003,.164,.047,.034,'#343234');
    }
    return;
  }
  const grey='#909292';
  const low=-.82,high=.051;
  if(s>0){
    for(let j=0;j<7;j++){
      const z=low-.115+j*.164;
      F.box(0,o.h+.057,z,1.171,.016,.028,grey);
    }
    for(const d of [-1,1]){
      for(const y of [.05,.138])F.box(.597*d,o.h+y,(low+high)/2,.027,.02,1.143,grey);
      for(const v of [low,high]){
        F.box(.597*d,o.h-.062,v,.049,.213,.043,grey);
        F.box(0,o.h+.139,v-.112,1.211,.023,.023,grey);
      }
      F.box(.595*d,o.h-.055,roofRear+.081,.059,.072,.237,'#826249');
    }
    F.box(0,o.h-.019,roofRear-.013,1.277,.044,.183,'#94704c');
    F.box(0,H-.265,-L-.011,.98,.109,.054,'#716656');
    B.rod(p(0,H,-L+.134),p(-.332,o.h-.112,roofRear+.003),.017,'#181f22');
  }
  for(const x of [front-.103,.191,-.921])B.rod(p(s*(W-.044),H,x),p(s*(W-.149),o.h-.057,x-.062),
    x<-.5?.054:.029,x<-.5?o.color:'#22252a');
  for(const x of [.153,.854])side.box(s*x,.784,W-.006,.138,.048,.045,'#42362e');
  side.box(s*.178,.705,W+.001,1.92,.048,.024,'#e1ddc2');
}

// Short wheelbase combi, with one glazed sliding door and a solid load
// panel behind it. The much taller market vans share neither silhouette.
function drawNezhuryVan(B,F,o,q){
  const {p,box,plane}=F,{l,w,h,color}=o,r=w/2,d=l/2,c='#d9d7c8',glass='#33404a',tyre='#34312e';
  const section=(b,y,f,k)=>[p(-b,y,f),p(b,y,f),p(b,y,k),p(-b,y,k)];
  const band=(a,b,t)=>{
    for(let i=0;i<4;i++){const j=(i+1)%4;B.quad(a[i],a[j],b[j],b[i],t,'',[.928,.917,.874,.801][i]);}
  };
  const lower=section(r-.041,.245,d-.034,-d+.036),waist=section(r,.981,d-.127,-d);
  const waistGlass=section(r-.01,1.049,d-.449,-d+.018),roof=section(r-.108,h-.114,d-.991,-d+.095);
  const crown=section(r-.18,h,d-1.081,-d+.191);
  band(lower,waist,color);band(waist,waistGlass,color);band(waistGlass,roof,color);band(roof,crown,c);
  B.quad(...crown,c,'',1.117);
  const u=r-.083;
  B.quad(p(-u,1.061,d-.446),p(u,1.061,d-.446),p(u-.09,h-.159,d-.941),p(-u+.09,h-.159,d-.941),glass,'',1.218);
  box(0,.239,d-.019,w-.016,.217,.132,tyre);
  box(0,.226,-d+.048,w-.052,.21,.157,tyre);
  box(0,.631,d-.026,.911,.283,.129,'#45433d');
  if(q)for(let j=0;j<4;j++)box(0,.662+j*.059,d+.04,.93,.017,.031,'#736e64');
  plane(0,.439,d+.054,.482,.123,'#dcd6c4');
  const back=B.frame(...p(0,0),F.a+Math.PI);
  const pane=(s,t)=>back.p(s*(.732-.055*t),1.102+t*.591,d-.007-.061*t);
  B.quad(pane(-1,0),pane(1,0),pane(1,1),pane(-1,1),'#364347','',.867);
  if(q)for(const s of [-1,1]){
    B.rod(pane(s,0),pane(s,1),.027,'#534f45');
    back.box(.519*s,1.014,d+.013,.203,.029,.045,'#4e4c42');
  }
  back.box(0,.562,d-.029,.61,.189,.074,'#c7c4b8');
  back.plane(0,.581,d+.014,.487,.114,'#e5e0cb');
  back.box(0,.487,d-.002,.014,.607,.031,'#877f74');
  for(const s of [-1,1]){
    const side=B.frame(...p(0,0),F.a+s*Math.PI/2);
    box(s*.662,.667,d-.096,.369,.202,.125,'#ede7d7');
    box(s*.841,.659,d-.138,.08,.19,.176,'#d19549');
    box(s*r,.955,d-.624,.206,.161,.156,'#363734');
    back.box(.753*s,.482,d-.03,.155,.433,.084,'#8e2921');
    back.box(.753*s,.832,d-.008,.151,.093,.055,'#b16738');
    const g=(v,y)=>p(s*(r-.98*(y-1.047)*.123),y,v);
    B.quad(g(d-.554,1.082),g(d-1.678,1.082),g(d-1.678,h-.184),g(d-1.033,h-.184),glass,'',.938);
    B.quad(g(d-1.818,1.112),g(d-3.065,1.112),g(d-3.065,h-.198),g(d-1.818,h-.198),'#26323a','',.924);
    if(q){
      B.rod(g(d-1.089,1.111),g(d-1.095,h-.196),.021,'#373c39',5);
      side.box(-s*(d-1.564),.924,r-.009,.169,.039,.037,tyre);
      side.box(-s*(d-1.951),.931,r-.009,.195,.041,.039,'#605e58');
      side.box(s*1.316,.896,r+.001,1.812,.033,.026,'#918f83');
      side.box(0,.323,r-.016,l-.16,.068,.063,'#716d61');
      for(const z of [d-1.758,d-3.172])B.rod(p(s*(r-.027),.335,z),p(s*r,.995,z),.009,'#73665b');
      const v=d-.941;
      B.rod(p(s*(r-.107),h-.132,v),p(s*(r-.107),h-.106,-d+.105),.018,'#b5b5ac');
    }
    for(const v of [-d+1.079,d-.843]){
      const x=s*(r-.06),m=B.frame(...p(x,.331,v),F.a+s*Math.PI/2);
      B.rod(p(x-s*.126,.331,v),p(x+s*.129,.331,v),.329,tyre,q?14:7);
      m.disk(0,0,.131,.329,tyre,.853,q?14:7);
      m.disk(0,0,.137,.216,'#82817a',1,q?14:7);
      m.disk(0,0,.141,.129,'#535457',.88,9);
      if(q)for(let j=0;j<6;j++)m.disk(.156*Math.sin(j*Math.PI/3),.156*Math.cos(j*Math.PI/3),.145,.024,'#343637',1,5);
    }
  }
}
