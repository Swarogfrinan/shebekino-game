'use strict';

// West of the church, the orchard lots turn more sharply than the road.
// Keep their walls, the track on the dry side and the walk on the river
// side independent. Use the same axis as the low crossing by the shop.
function detailTitovkaWest({site,grades,model,patches,stairs}){
  const lot=meadowSite(site),{put,poly,car,point,row,fence}=lot;
  const brick='#a5573c',fire='#ad6146',white='#dbd6c6';
  const blue='#375e96',pine='#235947',teal='#37827d',wine='#79373c';
  const gable={shape:'gabled',ridge:0};
  function cottage(id,front,tit,color,roof,h,pitch,extra={}){
    const face=streetFront(site,id,front),depth=streetFront(site,id,0).length;
    const floor=extra.floors||1;
    model(id,{front,tit,westRow:true,color,roof,pitch,depth,floors:floor,floorHeight:(h-.45)/floor,
      sill:levelFront(face,grades,face.length*.508,-depth-.102,.253,1.744),noChimney:true,...extra});
    return face;
  }
  cottage(-468,1,'darkBrow','#ddd2b5','#625e5a',3.452,2.489);
  cottage(-469,1,'darkWing','#d6c9aa','#b0ada3',3.466,1.251);
  cottage(-470,1,'clad','#d7ceb4','#6c6862',3.287,2.353);
  cottage(-471,1,'skySills',fire,'#65625c',3.486,2.647);
  cottage(-472,3,'oldTop',brick,'#838077',3.433,3.389);
  cottage(-473,3,'mansard',white,'#63645f',2.621,2.611,{flatRoof:true});
  cottage(-474,3,'workshop','#a15f40','#765e5d',3.695,3.921,{shape:'gabled',ridge:3});
  cottage(-475,3,'barn','#877162','#6d6964',2.503,1.619,gable);
  cottage(-476,3,'barn','#c8bb9a','#806453',2.821,1.163,gable);
  cottage(-477,1,'yardEnd','#ad573b','#69635c',3.252,2.43);
  cottage(-478,1,'silverSeam','#a56342','#746d62',3.493,2.555);
  cottage(-479,3,'newBrow',fire,'#6b5450',3.475,2.962,gable);
  cottage(-480,3,'sideDoor','#b8a78d','#715453',3.277,1.741,{flatRoof:true});
  cottage(-481,3,'plum','#c7b59c','#88595d',3.421,2.519);
  // Forest strip, followed by the river frontage. The roof over the
  // turquoise door and gate has its own wall, not a second storey.
  cottage(-459,1,'barn','#85867c','#61615d',2.45,1.525,gable);
  cottage(-460,1,'bands',white,'#726f67',3.31,2.619,gable);
  cottage(-461,1,'azure',white,'#7c7d72',2.588,.299);
  cottage(-462,1,'pair',brick,'#9b9b8e',3.209,2.338,{returns:white});
  cottage(-465,1,'leaf',white,'#726e61',3.342,2.854,gable);
  cottage(-456,3,'corner',fire,'#8e8d85',3.481,2.142);
  cottage(-457,3,'diamond','#509178','#78827c',3.072,2.258,gable);
  cottage(-458,3,'loft','#ede7d7','#9f493c',3.27,2.989,gable);
  cottage(-463,3,'plaster','#bba88b','#458866',3.424,2.612);
  cottage(-464,3,'dish',white,'#42825e',3.107,.419);
  cottage(-466,3,'brows',brick,'#6e706d',3.397,2.772);
  cottage(-467,3,'wing',brick,'#727572',3.138,1.238,{flatRoof:true});

  const edge=(kind,l,b,r,f,paint,extra)=>fence(kind,l,b,r,f,{paint,fenceWidth:.085,...extra});
  const sheet=(l,b,r,f,c,x)=>edge('svcSheet',l,b,r,f,c,x);
  const garden=(l,b,r,f,c)=>edge('titTempleGarden',l,b,r,f,c);
  const panel=(name,l,b,r,f,paint,extra)=>put('titWest'+name,(l+r)/2,(b+f)/2,Math.atan2(b-f,r-l),
    {paint,step:Math.hypot(r-l,f-b),fenceWidth:.097,...extra});
  // Start at the left post as seen from the road, also on the far side.
  const gate=(l,b,r,f,c,extra)=>panel('Gate',l,b,r,f,c,extra);
  const tree=(u,v,height)=>put('tree',u,v,0,{height,orchard:height<5.55});
  const bush=(u,v,height)=>put('bush',u,v,0,{height,wild:true});
  const apron=(x,y,u,v,w=3.12,surface='gravel')=>{
    const a=Math.atan2(u-x,v-y),dx=w*.5*Math.cos(a),dz=-w*.5*Math.sin(a);
    const pos=(k,t)=>[x+t*(u-x)+k*dx,y+t*(v-y)+k*dz];
    poly(surface,pos(-1,0),pos(1,0),pos(.944,.48),pos(1.41,1),pos(-1.35,1),pos(-.92,.723));
    if(surface!=='gravel')return;
    for(const d of [-1,1])poly('sand',pos(d*.413,.02),pos(d*.577,.02),pos(d*.674,.91),pos(d*.426,.88));
  };
  const path=(x,y,u,v,w=.54)=>{
    const a=Math.atan2(u-x,v-y),dx=w*.5*Math.cos(a),dz=-w*.5*Math.sin(a);
    poly('sand',[x-dx,y-dz],[x+dx,y+dz],[u+dx,v+dz],[u-dx,v-dz]);
  };
  // Blue cottage, garage and the two separate front gardens.
  gate(463.29,-36.034,467.96,-35.28,'#285486',{mail:'#20548d',inset:true});
  sheet(467.96,-35.28,469.32,-35.13,'#98988c');
  sheet(469.32,-35.13,470.66,-34.96,'#6e99a7',{wicket:true});
  sheet(470.66,-34.96,472.6,-34.55,'#93958f');
  put('titTempleBox',470.809,-34.59,-.193,{step:.225,fenceWidth:.19});
  garden(472.6,-34.55,482.27,-33.114,teal);
  garden(482.27,-33.114,483.96,-40.711,teal);
  garden(472.6,-34.55,474.379,-42.401,teal);
  garden(487.172,-32.901,497.32,-31.757,'#4e764f');
  garden(487.172,-32.901,488.33,-39.531,'#4e764f');
  garden(497.32,-31.757,498.148,-36.734,'#4e764f');
  gate(498.148,-36.734,503.185,-35.643,blue,{inset:true});
  sheet(503.185,-35.643,505.279,-35.237,'#a9a698');
  garden(505.279,-35.237,504.43,-30.366,'#bebaae');
  garden(504.43,-30.366,511.461,-29.576,'#b3b0a7');
  garden(511.461,-29.576,512.128,-35.889,'#b3b0a7');
  poly('flowers',[454.03,-38.16],[460.68,-36.874],[460.45,-36.408],[453.99,-37.677]);
  apron(465.84,-35.836,465.64,-32.12,3.239);
  apron(485.591,-40.91,483.81,-29.618,3.379);
  apron(501.071,-36.155,499.119,-28.171,3.765);
  path(452.11,-35.269,471.511,-32.948,.47);
  path(471.511,-32.948,488.439,-31.263,.69);
  path(488.439,-31.263,504.811,-29.178,.55);
  path(504.811,-29.178,516.93,-27.891,.576);
  // Sort the return into the lane into short sections. The masonry
  // plinth disappears at the gate where the gravel meets the sill.
  for(const [a,b,x,z] of [[448.33,-11.537,449.04,-17.85],[449.04,-17.85,450.68,-19.58],
    [450.68,-19.58,463.365,-17.737],[463.365,-17.737,464.085,-15.983]])
    edge('titWestStone',a,b,x,z,'#31664c');
  gate(471.537,-14.758,464.085,-15.983,'#205b43',{mail:'#263e37',label:true,tall:true});
  sheet(471.537,-14.758,480.552,-13.431,wine);
  gate(486.661,-12.47,480.552,-13.431,wine,{mail:'#b3997d',tall:true});
  sheet(486.661,-12.47,488.021,-12.312,wine);
  garden(488.021,-12.312,498.231,-10.751,teal);
  garden(488.021,-12.312,487.24,-7.914,teal);
  garden(498.231,-10.751,498.042,-8.86,teal);
  gate(505.763,-9.489,498.231,-10.751,'#9fa9a7',{rim:pine,tall:true});
  sheet(505.763,-9.489,508.207,-9.063,'#989c98');
  garden(508.207,-9.063,508.542,-11.813,pine);
  garden(508.542,-11.813,523.261,-8.464,pine);
  garden(523.261,-8.464,524.313,-4.923,pine);
  // Two flower beds face the sloped concrete path.
  poly('flowers',[489.126,-12.96],[498.232,-11.365],[498.23,-10.772],[488.733,-12.31]);
  panel('Burgundy',498.028,-11.148,489.294,-12.586,wine,{fenceWidth:0});
  put('titWestStump',471.338,-18.802,-.147,{step:.622,fenceWidth:.412});
  apron(467.975,-15.392,467.312,-26.277,3.875);
  apron(483.697,-12.832,484.427,-24.39,3.224);
  apron(502.161,-10.057,503.874,-22.343,4.217);
  poly('pavers',[500.243,-10.237],[504.773,-9.638],[505.33,-16.665],[500.737,-17.146]);
  poly('gravel',[452.23,-28.31],[472.09,-26.173],[488.424,-24.29],[507.34,-22.422],
    [504.962,-18.938],[497.013,-19.836],[491.413,-21.301],[485.64,-21.043],
    [477.531,-21.941],[471.77,-24.12],[464.96,-23.636],[457.043,-25.268]);
  poly('puddle',[460.54,-26.134],[464.012,-25.58],[463.945,-24.85],[460.458,-25.576]);
  poly('puddle',[479.96,-23.142],[484.053,-22.787],[483.923,-21.441],[479.92,-21.819]);
  poly('puddle',[495.75,-21.7],[498.72,-21.119],[498.565,-20.56],[495.733,-21.158]);
  car(502.777,-14.084,.238,'#e5e3db','jeep',{l:3.74,h:1.64,w:1.686,compact4x4:true});
  for(const p of [[451.51,-36.85,4.582],[475.11,-36.842,6.263],[482.047,-37.763,4.21],
    [475.478,-32.529,5.417],[491.621,-35.427,4.86],[506.222,-32.355,4.864],[509.717,-32.75,5.987],
    [458.417,-18.63,6.88],[480.93,-16.451,4.12],[491.32,-12.229,6.778],[508.029,-12.693,8.85]])tree(...p);
  for(const p of [[468.671,-34.417,1.499],[475.195,-36.363,1.807],[479.91,-32.319,1.991],
    [493.63,-33.763,1.229],[495.35,-31.179,2.446],[474.488,-17.731,1.631],[477.556,-17.891,3.56],
    [481.386,-15.299,2.991],[496.345,-12.338,1.577],[501.437,-28.836,1.511]])bush(...p);
  put('titTempleBrush',473.694,-32.487,.389,{step:1.723,fenceWidth:.427});
  put('titTempleBrush',509.011,-19.192,.191,{step:1.849,fenceWidth:.386});

  // A small parking pad between white pickets and the shorter wire fence.
  gate(512.128,-35.889,516.797,-34.946,'#adb1ac',{inset:true});
  sheet(516.797,-34.946,522.83,-35.898,'#adaca4');
  const wireFence=(l,b,r,f,c)=>edge('titMeadowWire',l,b,r,f,c);
  wireFence(521.326,-28.433,522.406,-35.08,'#686d68');
  wireFence(521.326,-28.433,535.137,-26.441,'#686d68');
  wireFence(535.137,-26.441,535.948,-32.554,'#666864');
  edge('titTempleX',535.137,-26.441,536.743,-26.246,'#7d7a70');
  gate(538.631,-32.385,542.891,-31.637,'#1d4182',{mail:'#225790',inset:true});
  wireFence(542.351,-28.653,548.69,-27.74,'#665c4a');
  gate(549.169,-30.697,553.219,-29.673,'#84888a',{mail:'#344b78',inset:true});
  sheet(553.219,-29.673,557.544,-28.981,'#959691');
  garden(554.366,-23.729,563.716,-22.401,'#9b9b8d');
  garden(554.366,-23.729,555.88,-29.236,'#9b9b8d');
  garden(563.716,-22.401,564.404,-26.614,'#989b8c');
  put('titTempleBox',553.92,-23.689,-.147,{step:.27,fenceWidth:.22});
  apron(514.775,-35.237,514.45,-26.252,4.676);
  apron(540.481,-31.732,539.631,-21.996,3.457);
  apron(551.376,-29.772,551.001,-20.264,3.348);
  path(516.93,-27.891,531.318,-25.006,.529);
  path(531.318,-25.006,544.654,-24.731,.513);
  path(544.654,-24.731,549.992,-23.108,.579);
  poly('flowers',[516.661,-34.409],[521.691,-33.669],[520.889,-30.669],[516.879,-30.873]);
  for(let i=0;i<3;i++)panel('Burgundy',516.96,-34.057+i*1.169,521.231-i*.187,-33.487+i*1.122,
    i===1?'#8a4764':'#775187',{fenceWidth:0});
  car(514.62,-31.721,Math.PI-.204,'#21324a','hatch',{l:3.98,h:1.55,highTail:true});
  // The gates and low front garden are staggered. The old saloon sits
  // between the footway and the green gate, nose in.
  gate(530.463,-6.953,523.733,-8.066,'#174f3b',{tall:true,rim:'#306f64'});
  panel('Lid',525.061,-8.062,523.861,-8.274,'#1a4d3e');
  put('titWestTwinBox',530.48,-9.348,Math.PI-.16,{step:.802,fenceWidth:.148});
  apron(527.397,-7.583,527.971,-18.111,3.984);
  car(527.805,-10.9,.129,'#54312f','classic');
  // A barrel canopy joins the red house and the white brick loft.
  gate(543.215,-2.742,539.476,-3.499,'#3a857a',{rim:'#30756b'});
  panel('Barrel',543.173,-2.369,539.493,-3.135,'#227574',{fenceWidth:0});
  apron(543.463,-2.598,544.945,-15.566,8.376);
  car(541.282,-7.696,-.038,'#993e33','hatch',{l:4.031,h:1.405});
  car(545.534,-6.702,-.106,'#883037','saloon',{l:4.183,h:1.518});
  // Flowers range right up to the edge of the footway. No rail here.
  const flowers=[[526.33,-16.29],[539.736,-14.114],[540.41,-15.701],[526.592,-17.895]];
  poly('flowers',...flowers);
  panel('Burgundy',539.565,-14.725,526.789,-16.821,'#85547f',{mixed:true,fenceWidth:0});

  // The plank across the unmade entrance remains clear between both ends.
  const board=(u,v,U,V)=>edge('titWestHoard',u,v,U,V,'#563731');
  board(549.203,-5.515,558.531,-3.738);
  board(549.203,-5.515,548.621,-.611);
  board(560.659,-3.353,567.225,-2.261);
  board(567.225,-2.261,568.515,-1.993);
  panel('Bridge',558.693,-4.119,560.139,-3.806,'#968268',{fenceWidth:0});
  panel('Sand',549.269,-9.173,552.417,-8.664,'#c7ae83',{fenceWidth:2.17});
  panel('Wood',551.725,-9.216,553.979,-8.796,'#a3845e',{fenceWidth:1.09});
  // The offset between the pavement and the road leaves a narrow lane past
  // the stacks. Three double loads, with a second short row behind them.
  for(let j=0;j<3;j++){
    put('titWestBlocks',561.729+j*1.578,-11.731+j*.271,-.173,
      {step:1.482,fenceWidth:1.231,count:2});
    if(j<2)put('titWestBlocks',561.437+j*1.571,-7.671+j*.254,-.16,
      {step:1.482,fenceWidth:1.231,count:1});
  }
  panel('Wood',555.349,-7.443,557.332,-7.176,'#9d8764',{fenceWidth:1.12});
  panel('Sand',567.765,-10.607,571.25,-10.006,'#c1ad81',{fenceWidth:1.922});
  put('titWestMixer',567.347,-6.319,-.797,{step:1.269,fenceWidth:.871});
  panel('SheetStack',565.156,-11.341,567.207,-11.026,'#80594c',{fenceWidth:1.178});
  poly('gravel',[546.494,-15.596],[559.447,-13.751],[579.54,-10.079],[579.799,-7.952],
    [573.144,-8.204],[569.884,-7.556],[566.332,-2.764],[559.781,-1.344],[549.063,-5.416],[548.277,-10.964]);
  // At the old gate the gravel temporarily covers the original walk.
  poly('pavers',[547.57,-11.113],[547.78,-12.436],[558.834,-10.751],[565.544,-9.718],
    [577.19,-7.861],[576.985,-6.783],[565.412,-8.498],[558.69,-9.536]);
  car(573.868,-9.63,1.415,'#bdbbb4','saloon');
  const light='#8d9f9e';
  gate(564.948,-26.681,569.429,-26.176,'#639abb',{rim:'#26518a'});
  sheet(569.429,-26.176,570.922,-26.804,'#b1aa9c');
  panel('Sand',568.868,-23.614,572.047,-23.09,'#c2af8a',{fenceWidth:1.917});
  gate(575.61,-26.077,579.951,-25.339,'#296957',{mail:'#346766',rim:'#9cb5ad'});
  sheet(579.951,-25.339,584.51,-24.681,light);
  garden(584.868,-21.738,592.881,-20.591,'#635d43');
  car(577.362,-21.615,Math.PI+.184,'#394159','hatch',{l:4.036,h:1.426});
  car(581.924,-20.294,Math.PI-.751,'#dddcd5','hatch',{l:4.05,h:1.39,repaired:'#788187'});
  apron(566.87,-26.41,565.11,-17.301,3.574);
  poly('gravel',[570.65,-17.105],[573.748,-24.212],[580.189,-25.496],[583.294,-23.041],
    [586.886,-18.127],[591.383,-13.701],[581.593,-15.072]);
  poly('puddle',[581.47,-17.663],[593.915,-15.713],[593.481,-13.822],[581.224,-16.015]);
  poly('puddle',[585.162,-10.613],[591.981,-9.443],[591.713,-7.971],[584.767,-9.135]);
  garden(571.173,-4.228,582.72,-2.17,'#918777');
  panel('Sand',583.164,-3.681,586.091,-3.224,'#9b895d',{fenceWidth:1.621});
  gate(590.121,-.881,583.454,-1.947,'#593e39',{tall:true});
  garden(590.121,-.881,601.54,.881,'#2e6387');
  panel('Burgundy',600.871,.056,590.435,-1.535,'#842a3f',{fenceWidth:0});
  for(const p of [[518.988,-26.863,2.42],[530.086,-10.808,5.384],[535.9,-28.181,3.076],
    [543.234,-27.85,5.526],[546.083,-22.995,3.443],[561.797,-25.004,4.05],
    [520.811,-13.733,3.583],[533.677,-8.055,5.641],[536.44,-6.618,3.955],[577.063,-4.463,6.51],
    [580.12,-4.214,5.87],[589.072,-23.355,4.72]])tree(...p);
  for(const p of [[524.477,-26.594,.561],[544.551,-29.448,1.862],[553.68,-25.828,1.46],
    [532.123,-9.796,2.382],[537.198,-8.375,1.932],[539.272,-9.172,1.37],[553.781,-6.995,1.57],
    [558.103,-7.113,1.099],[574.702,-3.257,1.398],[583.146,-23.379,2.029],[585.86,-21.347,2.63]])bush(...p);

  // The posts on the orchard side carry bare wire, the other run has lamps.
  const wire=[[451.296,-36.128],[469.622,-32.427],[489.546,-30.592],[525.996,-25.695],[560.112,-20.264],[595.757,-15.149]];
  const lamps=[[450.75,-22.521,15],[483.518,-22.746,14],[517.17,-17.847,13],
    [548.083,-10.071,12],[582.22,-4.263,11]];
  const yards={lot,cottage,apron,path,tree,bush,garden,sheet,gate,panel,lamps,wire,site,grades,model,patches,stairs};
  detailNezhury(yards);
  detailArchedCorner(yards);
  for(const [i,[u,v]] of wire.entries())put('titWestLine',u,v,-.159,{step:.195,fenceWidth:.222,
    tag:u===804.256,next:wire[i+1]&&point(...wire[i+1])});
  for(const [i,[u,v,num]] of lamps.entries())put('borPole',u,v,Math.PI-.144,
    {index:100+i,num,next:lamps[i+1]&&point(...lamps[i+1])});
}


// Subdividing each brick panel in metres keeps the courses and mortar
// width comparable across the narrow wing and the wider principal face.
function drawTitovkaWestFace(B,F,i,L,H,bottom,q,m,{window,chimney,rod,door,arc,plank}){
  const {p,box,plane,post}=F,front=i===m.front,r=L/2,k=m.tit,ends=i%2===1;
  const white='#e6e2d7',oyster='#d7cfbb',wood='#815139',charcoal='#34372f',zinc='#b2b5b1';
  const garage=m.garage||k==='azure'||k==='barn'||k==='cobalt'||k==='brownPair'||k==='redGable',gable=m.shape==='gabled';
  const timber=k==='diamond'||k==='barn'||k==='clad'||k==='plum'||front&&k==='skyHouse',smooth=m.plastered||k==='plaster'||k==='dish'||k==='mint'||k==='paleHouse';
  const wall=front?m.color:m.returns||m.color,plinth=garage?.167:smooth?.661:.458;
  plane(0,bottom,0,L,H+.08-bottom,wall);
  const tiles=Math.ceil(L/3.388);
  if(q&&!smooth)for(let j=0;j<tiles;j++)plane(((j+.5)/tiles-.5)*L,plinth,.009,L/tiles+.003,
    H-plinth,wall,timber?'sidings':'brick');
  plane(0,bottom,.018,L,plinth-bottom,garage?'#685f56':smooth?'#756359':'#834d3e');
  if(q)box(0,plinth,.024,L,.044,.063,oyster);
  const fascia=k==='bands'?wood:m.roof;
  if(!(front&&m.continuousFront)){
    box(0,H-.111,.074,L+.188,.186,.196,fascia);
    if(q)box(0,H-.136,.101,L+.069,.041,.201,garage?fascia:wood);
  }
  if(gable&&(m.ridge%2?!ends:ends)){
    const y=H+m.pitch+.073,fill=k==='blueLintels'?'#dcded9':k==='redGable'?'#ac4e2e':k==='workshop'?'#503833':k==='newBrow'?'#c6c5b4':k==='diamond'?'#477c6b':k==='leaf'?'#685e49':k==='loft'?m.color:'#856049';
    B.tri(p(-r,H+.033,.018),p(r,H+.033,.018),p(0,y,.018),m.gableColor||fill,F.s);
    for(const d of [-1,1]){
      rod(0,y,.09,d*(r+.146),H-.033,.09,.079,k==='diamond'?white:fascia);
      if(q)rod(0,y-.152,.051,d*(r-.205),H-.016,.051,.035,k==='bands'?wood:zinc);
    }
    if(q&&!m.closedGable&&!['loft','workshop','newBrow'].includes(k))for(let j=.183;j<m.pitch-.178;j+=.152){
      const w=(r-.083)*(1-(j-.056)/m.pitch);
      if(w>0)box(0,H+j,.021,2*w,.024,.021,fill);
    }
    if(front&&!garage&&!m.closedGable&&k!=='newBrow'&&k!=='blueLintels'){
      if(k==='diamond'){
        const y0=H+.892;
        for(const e of [-1,1])for(const d of [-1,1])rod(0,y0+d*.526,.062,e*.579,y0,.062,.047,white);
        box(0,y0-.113,.062,.224,.226,.069,white);
      }else if(k==='loft'){
        for(const d of [-1,1])window(d*.403,H+.558,.573,1.103,white,false,5);
      }else{
        const y0=H+.507;
        plane(0,y0,.068,.883,1.005,white);
        plane(0,y0+.074,.076,.731,.848,'#383627');
        if(q){
          box(0,y0,.097,.053,.967,.044,white);
          box(0,y0+.671,.101,.832,.042,.044,white);
        }
      }
    }
  }
  if(!gable&&q&&ends&&!m.flatRoof){
    const high=H+m.pitch+.088,t=Math.min(r,m.depth/2),hip=r-t;
    const seam=k==='corner'||k==='pair'||m.brightSeams?zinc:m.roof;
    for(const d of [-1,1])rod(d*(r+.05),H+.074,.096,d*hip,high,-t,.042,seam);
    if(k!=='wing'&&k!=='dish'&&k!=='azure'){
      const profile=m.metalStep||(k==='plaster'?.183:.225);
      for(let x=-r+.162;x<r-.15;x+=profile){
        const f=Math.min(1,(r-Math.abs(x))/t);
        rod(x,H+.079,.12,x,H+.1+m.pitch*f,-t*f,.014,m.roof);
      }
    }
  }
  if(m.shishkina)return drawShishkinaHouse(B,F,i,L,H,q,m,{window,rod,chimney,door});
  if(!front){
    if(k==='looseBlock'){drawBlockFace(B,F,L,H,q,m,window,rod,i);return}
    if(k==='whiteEnd'&&i===2){
      window(-1.806,.957,2.313,1.735,white,false,6);
      if(q)for(const d of [-1,1])box(-1.806+.381*d,.951,.095,.073,1.719,.071,white);
      return;
    }
    if(drawArchedRowReturn(B,F,L,H,q,i,m,{window,rod,door,arc}))return;
    if(garage||k==='workshop'||!q)return;
    const n=k==='corner'&&i===0?1:Math.max(1,Math.floor(L/3.16));
    for(let j=0;j<n;j++){
      if(k==='corner'&&i===0)window(-1.861,1.413,.782,.918,oyster,false,5);
      else if(n===1||i%2===0||j%2)window(((j+.5)/n-.5)*L,.931,1.025,1.468,oyster,false,(j+2)%7);
    }
    return;
  }
  if(drawArchedRowFace(B,F,L,H,q,m,{window,chimney,rod,door,arc,plank}))return;
  if(drawNezhuryFace(B,F,L,H,q,m,{window,chimney,rod,door,arc,plank}))return;
  drawOrchardRoof(B,F,L,H,m,q,rod);
  if(k==='workshop')return;
  if(k==='mansard'){
    door(.04,.053,3.246,2.348,white,'#397e77');
    box(0,.034,.141,L,.222,.08,'#9b4e37');
    for(let i=0;i<4;i++)box(0,2.348+i*.062,.047,L,.043,.07,i%2?white:'#ad5b47');
    return;
  }
  if(k==='darkBrow'||k==='darkWing'){
    const n=k==='darkBrow'?2:3;
    for(let i=0;i<n;i++){
      const x=(i-(n-1)/2)*(k==='darkBrow'?2.74:2.994);
      const short=i===2;
      if(short)box(x,1.104,.056,1.659,1.305,.047,'#aa6549');
      window(x,short?1.229:.931,short?1.482:1.079,short?1.173:1.566,white,false,i+1);
      box(x,short?1.123:.802,.144,short?1.821:1.363,.11,.217,short?'#974839':'#283a38');
      if(!short){
        box(x,2.638,.114,1.579,.144,.129,'#304c42');
        box(x,2.768,.119,1.749,.081,.157,'#304a40');
      }
    }
    if(n===3){
      box(r-.211,1.376,.093,.297,.392,.182,'#335c80');
      box(r-.211,1.692,.189,.218,.019,.018,charcoal);
      box(r-.424,2.093,.036,.683,.213,.071,'#499067');
      chimney(.788,-4.301,2.025,white);
    }
    return;
  }
  if(k==='clad'||k==='plum'){
    const count=k==='clad'?2:4;
    for(let i=0;i<count;i++){
      const x=k==='plum'?[-3.566,-.733,1.193,3.126][i]:(i-.5)*3.664;
      window(x,.935,k==='plum'?1.333:1.416,k==='plum'?1.556:1.464,white,false,3+i%3);
    }
    for(const d of [-1,1])box(d*(r-.112),.53,.057,.176,H-.649,.086,white);
    if(k==='plum'){
      F.disk(-r+.413,2.597,.363,.321,white,.914,12);
      rod(-r+.36,2.404,.247,-r+.403,2.529,.646,.028,'#696553');
      rod(-r+.25,.182,.148,-r+.25,H,.148,.073,'#793739');
      rod(-r+.25,.182,.148,-r+.25,.138,.461,.073,'#793739');
      chimney(3.128,-5.51,2.312,'#593e3b');
      chimney(-2.093,-7.545,2.133,'#6f3a38');
      box(-1.811,.529,.022,.589,H-.638,.038,'#82787b');
      for(const d of [-1,1])box(-1.811+d*.289,.534,.043,.036,H-.648,.038,white);
    }
    return;
  }
  if(k==='sideDoor'){
    window(.454,.897,1.398,1.403,white,false,6);
    box(.481,2.398,.083,1.739,.151,.078,'#76593c');
    F.disk(1.475,2.992,.224,.364,white,.874,13);
    return;
  }
  if(['newBrow','oldTop','skySills','yardEnd','silverSeam'].includes(k)){
    const cold=k==='skySills',large=k==='silverSeam'||k==='newBrow';
    const n=large?4:3;
    for(let i=0;i<n;i++){
      const x=(i-(n-1)/2)*L/(n+.358),w=large?.987:1.086;
      window(x,.966,w,1.561,white,false,(i+2)%7);
      box(x,.861,.127,w+.244,.114,.211,cold?'#347891':white);
      if(cold){
        box(x,2.657,.115,1.412,.188,.104,'#cccebe');
        box(x,2.835,.077,1.545,.151,.141,'#deddd1');
        box(x,2.144,.11,w,.059,.053,white);
        box(x,.765,.133,1.318,.067,.095,'#246589');
      }
    }
    if(k==='skySills'||k==='yardEnd')chimney(.447,-m.depth*.53,m.pitch+.092,'#a45239');
    if(k==='oldTop')F.disk(-1.747,H-.325,.221,.374,white,.923,12);
    return;
  }
  if(k==='azure'){
    // High courtyard wall, blue enamel letter box, separate pedestrian door.
    const c='#4c9d9a';
    door(.728,.071,2.972,2.256,oyster,c);
    plank(-1.776,.064,.043,1.243,2.22,c);
    box(-1.072,.068,.04,.176,2.347,.11,'#995039');
    box(-1.298,.966,.106,.066,.148,.044,charcoal);
    box(-2.532,1.256,.098,.25,.377,.143,'#284370');
    return;
  }
  if(k==='barn'){door(0,.15,L-.634,H-.33,zinc,'#7c8079');return}
  if(k==='bands'){
    for(const e of [-1,1])for(const y of [.51,2.703]){
      box(e*L*.235,y,.027,L*.47,.091,.053,'#955239');
      for(let j=0;j<7;j++)box(e*(r-.187),y-.079+j*.082,.033,j%2?.278:.16,.081,.065,'#a95938');
    }
    for(const x of [-1.953,1.925])window(x,.978,1.159,1.502,white,true,6);
    chimney(-1.564,-5.3,m.pitch+.247,'#a29b8a');
    if(q)for(const d of [-1,1])rod(d*(r-.121),H-.119,.18,d*(r-.121),.34,.18,.061,'#885747');
  }else if(k==='diamond'||k==='loft'){
    for(const d of [-1,1])window(d*L*.228,.925,1.375,1.506,white,true,5);
  }else if(k==='dish'){
    window(1.605,.834,1.205,1.556,white);
    if(q){
      // A pair of shallow dishes, bolted at independent angles.
      for(const [x,y,t] of [[-.67,2.742,.35],[.469,2.604,.588]]){
        const D=B.frame(...p(x,y,.364),F.a+t);
        D.disk(0,0,.074,.425,'#dedcd0',.83,18);
        B.rod(D.p(.043,-.313,.049),D.p(.013,-.179,.438),.015,charcoal,5);
        rod(x,.34,.241,x,y,.241,.029,zinc);
      }
    }
  }else{
    const n=k==='wing'||k==='pair'?2:k==='plaster'?4:3;
    const w=k==='wing'?1.398:k==='leaf'?1.212:k==='pair'?1.013:1.168;
    for(let j=0;j<n;j++){
      const x=(j-(n-1)/2)*(k==='plaster'?1.831:k==='corner'?2.537:k==='leaf'?2.82:k==='pair'?3.438:2.196);
      if(k==='plaster')box(x,.962,.031,w+.464,1.868,.048,'#95765d');
      window(x,.991,w,k==='plaster'?1.362:1.514,white,false,(j+3)%7);
      if(k==='brows'||k==='pair'){
        box(x,2.611,.104,w+.34,.109,.119,white);
        box(x,2.72,.098,.24,.188,.107,white);
        if(q)box(x,2.112,.103,w,.043,.039,white);
      }
      if(q&&k==='plaster')box(x,.885,.107,w+.27,.061,.215,'#d7cabe');
    }
    if(k==='pair')chimney(1.583,-3.324,2.493,'#b3b0a1');
    if(k==='corner'){
      for(const d of [-1,1])rod(d*(r-.138),.24,.146,d*(r-.138),H-.147,.146,.039,'#934931');
      if(q){
        rod(-r+.058,1.851,.164,-r+.899,1.851,.164,.023,white);
        rod(-r+.899,1.851,.164,-r+.899,H-.171,.164,.022,white);
      }
    }
  }
}


function drawTitovkaWestProp(B,F,o,q,rod,relief,world){
  const {p,box,plane,post}=F,{paint,step:L}=o,k=o.kind.slice(7),r=L*.5;
  const iron='#373c37',chalk='#e6e2d7';
  if(k.startsWith('Shish'))return drawShishkinaProp(B,F,o,q,rod,relief,k.slice(5),world);
  if(drawWestCrossingProp(B,F,o,q,rod,relief,k,world))return;
  if(k==='Solid'||drawArchedRowProp(B,F,o,q,rod,relief,k)||drawOrchardSite(B,F,o,q,rod,relief,k)||drawNezhuryProp(B,F,o,q,rod,relief,k))return;
  if(k==='Line'){
    if(o.bends)drawNezhuryBends(B,F);
    B.rod(p(0,-.17),p(.041,1.115),.131,chalk,7,.119);
    B.rod(p(.041,1.115),p(.198,7.138),.119,'#8e8879',7,.083);
    for(const y of [5.66,6.392,6.879]){
      box(.199,y,0,.197,.052,.343,iron);
      if(q)for(const d of [-1,1])post(.199,y+.009,.148*d,.038,.134,'#5e5346');
    }
    if(q&&o.tag){
      box(.054,1.378,.112,.166,.294,.028,chalk);
      box(.054,1.506,.133,.137,.018,.016,iron);
      for(const x of [.013,.092])box(x,1.423,.134,.023,.072,.018,iron);
    }
    if(q&&o.next){
      const [x,z]=o.next;
      const D=B.frame(x,world.ground(x,z),z,o.a);
      for(const h of q>1?[5.75,6.48,6.974]:[6.974]){
        const v=h<6?-.136:.132;
        B.wire(p(.199,h,v),D.p(.199,h,v),.476,.016,iron,9);
      }
    }
    return;
  }
  if(k==='Stone'){
    const a=relief(-r),b=relief(r),s=.359;
    for(const d of [-1,1]){
      B.quad(p(-r,a-.198,.126*d),p(r,b-.198,.126*d),p(r,b+s,.126*d),p(-r,a+s,.126*d),'#736b58','',.794);
      B.quad(p(-r,a+s,.013*d),p(r,b+s,.013*d),p(r,b+1.251,.013*d),p(-r,a+1.251,.013*d),paint,'fluted',.9);
    }
    box(-r,a-.126,0,.107,1.436,.115,paint);
    if(q){
      const colors=['#8b806e','#665946','#968b75','#7b735f'];
      for(let j=0;j<2;j++)for(let n=0;n<6;n++){
        const w=L/6,x=w*(n+.5)-r;
        box(x,relief(x)+.014+j*.162,.111,w-.021,.149,.081,colors[(n+2*j)%4]);
      }
    }
    rod(-r,a+s,.129,r,b+s,.129,.033,'#b1aa9b');
    return;
  }
  if(k==='Gate'){
    const trim=o.rim||paint,h=o.tall?2.224:1.961;
    const c=-r+(o.inset||o.tall?1.137:0),split=c+(r-c)/2;
    const low=Math.max(-.1,Math.min(relief(-r),relief(r)));
    const supports=c===-r?[-r,split,r]:[-r,c,split,r];
    for(const x of supports)box(x,low-.159,0,.113,h+.192,.111,trim);
    for(let i=1;i<supports.length;i++){
      const a=supports[i-1],b=supports[i],x=(a+b)*.5,w=b-a;
      box(x,low+.049,0,w-.08,h-.102,.053,paint);
      for(const d of [-1,1])plane(x,low+.055,.032*d,w-.093,h-.136,paint,'fluted');
      if(!q)continue;
      box(x,low+h-.047,.015,w,.065,.096,trim);
      if(i===1&&c!==-r)box(c-.194,1.048,.074,.143,.044,.043,iron);
      for(const v of [.29,h-.33])box(a+.085,low+v,.065,.179,.063,.029,trim);
    }
    if(o.mail){
      const x=split+.417;
      box(x,1.177,.086,.371,.41,.126,o.mail);
      box(x,1.564,.097,.402,.052,.17,iron);
      box(x,1.469,.153,.278,.033,.016,iron);
      box(x+.084,1.194,.153,.054,.047,.049,'#938a7a');
    }
    if(q&&o.oval){
      const x=-r+.602;
      for(let j=0;j<20;j++){
        const edge=i=>p(x+.246*Math.cos(Math.PI*i/10),1.582+.122*Math.sin(Math.PI*i/10),.063);
        B.tri(p(x,1.582,.063),edge(j),edge(j+1),'#a99461',.927);
      }
      box(x,1.564,.078,.304,.019,.021,'#6c4a31');
    }
    if(q&&o.enamel){
      box(r-.43,1.518,.056,.326,.219,.044,'#e1e2d4');
      plane(r-.43,1.523,.083,.301,.205,'white',o.enamel,1.016);
    }
    if(q&&o.label){
      // The short enamel plate is visible, the lettering is unresolved.
      box(r-.728,1.842,.078,.933,.181,.036,'#637784');
      for(const y of [1.859,2.002])box(r-.728,y,.098,.914,.013,.008,chalk);
    }
    return;
  }
  if(k==='Burgundy'){
    const n=Math.round(L/.095);
    for(let i=0;i<n;i++){
      const x=L*(i+.48)/n-r,b=relief(x),d=.148*Math.sin(i*1.713),h=.297+.121*Math.cos(i*1.519);
      const u=p(x,b+.02,d),v=p(x+.073*Math.sin(i),b+h,d);
      const tint=o.mixed?['#8d5779','#a15342','#879748','#d2b37c','#7e466b'][Math.floor(i/4)%5]:paint;
      B.rod(u,v,.046,i%4?tint:'#586733',4,.094);
      if(q&&i%3)post(x+.073*Math.sin(i),b+h,d,.057,.058,tint,.082,5);
      if(q)B.tri(p(x-.085,b+h-.034,d),p(x+.046,b+h+.097,d+.133),p(x+.068,b+h*.56,d-.114),
        i%3?tint:'#4b6636',1.084);
    }
    return;
  }
  if(k==='Stump'){
    post(0,-.148,0,.382,.398,'#756349',.211,9);
    post(0,.248,0,.209,.029,'#aa8d63',.218,9);
    for(let i=0;i<6;i++)rod(0,.164,0,.525*Math.sin(i*2.087),.008,.561*Math.cos(i*2.087),.085,'#65563f');
  }
}


// The dirt verge runs in a single frame on both sides of each 96 m tile
// boundary. The gravel on the river side is wider at vehicle accesses.
function paintTitovkaSand(ctx,s,quality){
  ctx.save();
  ctx.transform(s.dx,s.dz,-s.dz,s.dx,s.x,s.z);
  const a=s.atStart,b=s.width*.5;
  for(const d of [-1,1]){
    const span=d===1?1.77:1.482;
    const gradient=ctx.createLinearGradient(0,d*(b-.03),0,d*(b+span));
    gradient.addColorStop(0,'#806f62');
    gradient.addColorStop(.33,'#a4947f');
    gradient.addColorStop(.7,'#ad9c84b8');
    gradient.addColorStop(1,'#96846b00');
    ctx.fillStyle=gradient;
    ctx.fillRect(0,d*b,s.d,d*span);
    if(!quality)continue;
    ctx.beginPath();
    for(let i=0;i<Math.floor(s.d*2);i++){
      const v=d*(b+.27+.086*Math.sin(i*.47+a));
      if(!i)ctx.moveTo(i*.5,v);else ctx.lineTo(i*.5,v);
    }
    ctx.lineWidth=.195;ctx.strokeStyle='#49373143';ctx.stroke();
    for(let i=0;i<s.d*4;i++){
      const x=i*.25,y=d*(b+.833+.59*Math.sin(x*5.73+a*2.15));
      ctx.fillStyle=i%3?'#8d764840':'#e3cf9d57';
      ctx.beginPath();ctx.ellipse(x,y,.213+.079*Math.cos(x),.096,i*.097,0,Math.PI*2);ctx.fill();
    }
  }
  ctx.restore();
}


// Short three-door utility body. The chassis ends at the wheel arches;
// the collision rectangle includes the projecting black bumpers.
function drawOrchardCar(B,F,{l,w,h,color},q){
  const {p,box}=F,L=l/2,W=w/2,ink='#232523',aluminium='#a6aaab',glass='#33414c';
  const loop=(v,y,head,tail)=>[p(-v,y,head),p(v,y,head),p(v,y,tail),p(-v,y,tail)];
  const surround=(a,b,c,light)=>{
    for(let i=0;i<4;i++){const j=(i+1)%4;B.quad(a[i],a[j],b[j],b[i],c,'',light[i])}
  };
  const lower=loop(W-.026,.388,L-.124,-L+.096);
  const waist=loop(W,.836,L-.079,-L+.113);
  const ledge=loop(W-.041,.956,L-.141,-L+.158);
  const base=loop(W-.068,.96,.976,-L+.164);
  const roof=loop(W-.177,h-.046,.531,-L+.319);
  const cap=loop(W-.205,h,.478,-L+.357);
  box(0,.248,0,1.261,.375,3.319,ink);
  surround(lower,waist,color,[.95,.783,.632,.822]);surround(waist,ledge,color,[.97,.91,.852,.91]);
  B.quad(...ledge,color,'',1.117);surround(base,roof,glass,[1.149,.955,.831,.868]);
  surround(roof,cap,color,[.986,.997,.947,.93]);B.quad(...cap,color,'',1.12);
  for(const d of [-1,1]){
    const side=B.frame(...p(0,0),F.a+d*Math.PI/2),end=B.frame(...p(0,0),F.a+(d>0?0:Math.PI));
    for(const [x,z,b] of [[.976,.531,.078],[-.373,-.373,.066],[-L+.155,-L+.317,-.159]]){
      const bl=p(d*(W-.048),.939,x),tl=p(d*(W-.157),h-.042,z);
      B.quad(bl,tl,p(d*(W-.157),h-.042,z-b),p(d*(W-.047),.94,x-b),color,'',.936);
      if(q)B.rod(bl,tl,.021,ink,5);
    }
    const a=side.p;
    side.box(0,.287,W-.056,1.555,.136,.081,ink);
    side.box(0,.655,W+.008,l-.233,.053,.023,ink);
    side.box(-.794*d,1.012,W+.056,.17,.121,.169,ink);
    if(q){
      side.box(.199*d,.852,W+.006,.159,.044,.023,ink);
      for(const z of [.342,-.896])side.box(z*d,.319,W-.012,.009,.618,.035,'#6b6961');
      side.box(-1.457*d,.807,W+.007,.105,.05,.024,'#ca7831');
      B.rod(a(-.504*d,h-.059,W-.17),a(1.553*d,h-.054,W-.17),.016,aluminium,5);
      B.rod(a(-.941*d,.983,W-.046),a(1.749*d,.983,W-.046),.022,ink,5);
    }
    const radius=.338,axle=1.097,N=q?16:9;
    for(const t of [-axle,axle]){
      for(let j=0;j<N;j++){
        const point=(k,z)=>a(t+radius*Math.cos(k*2*Math.PI/N),radius+.006+radius*Math.sin(k*2*Math.PI/N),z);
        B.quad(point(j,W-.213),point(j+1,W-.213),point(j+1,W+.029),point(j,W+.029),ink,'',.793);
      }
      side.disk(t,radius+.006,W+.021,radius+.069,ink,.787,N);
      side.disk(t,radius+.006,W+.032,radius,ink,1.068,N);
      side.disk(t,radius+.006,W+.036,.22,aluminium,1,N);
      side.disk(t,radius+.006,W+.042,.163,'#7e7e78',.852,N);
      side.disk(t,radius+.006,W+.054,.079,aluminium,.931,9);
      if(q)for(let j=0;j<5;j++){
        const phi=j*2*Math.PI/5;
        side.disk(t+.123*Math.cos(phi),radius+.006+.123*Math.sin(phi),W+.05,.03,ink,.877,6);
      }
    }
    end.box(0,.368,L-.073,w-.037,.127,.164,ink);
    end.box(0,.398,L+.011,w-.196,.059,.013,aluminium);
    end.plane(0,d===1?.37:.553,L+.024,.491,.118,'#d7d4ca');
    if(d===1){
      end.box(0,.563,L-.111,w-.194,.243,.126,ink);
      if(q)for(let j=0;j<5;j++)end.box(0,.583+.046*j,L-.045,1.065,.017,.024,'#797c79');
      for(const e of [-1,1]){
        end.disk(e*.615,.698,L-.033,.111,aluminium,.951,12);
        end.disk(e*.615,.698,L-.024,.083,'#e1e3d6',1.176,12);
        end.box(e*.618,.83,L-.118,.222,.063,.071,'#e2af66');
      }
    }else{
      end.box(0,.815,L-.109,.404,.055,.062,ink);
      end.box(0,.948,L-.145,1.467,.047,.046,ink);
      for(const e of [-1,1]){
        end.box(e*.727,.536,L-.102,.149,.335,.076,'#782923');
        end.box(e*.727,.772,L-.061,.135,.071,.013,'#e48432');
        end.box(e*.727,.588,L-.061,.134,.064,.013,'#d8d1b3');
      }
      if(q)B.rod(end.p(.138,1.016,L-.151),end.p(-.382,1.192,L-.177),.017,ink,5);
    }
  }
}


// The open gable above the loft and the continuous lean-to beside the
// red-brick house rise from the same footprint as the walls below.
function drawOrchardRoof(B,F,L,H,m,q,rod){
  const {p,box,plane}=F,r=L/2,d=m.depth,k=m.tit,c=m.roof,white='#d2cdbd',zinc='#b4aea0';
  if(k==='wing'||k==='sideDoor'){
    const a=H+.098,h=a+m.pitch,t=-d-.096;
    B.tri(p(-r,a,.028),p(r,a,.028),p(r,h,.028),m.color,F.s);
    B.tri(p(-r,a,t),p(r,a,t),p(r,h,t),m.color,.68);
    B.quad(p(r,H,-d),p(r,H,0),p(r,h,0),p(r,h,-d),m.color,'',.747);
    B.quad(p(-r-.201,a,.221),p(r+.08,h,.221),p(r+.08,h,t),p(-r-.201,a,t),c,'',1.076);
    rod(-r-.219,a,.227,r+.091,h,.227,.058,c);
    if(q)for(let y=H+.209;y<h;y+=.099){
      const w=L*(h-y)/m.pitch;
      box(r-w*.5,y,.041,w,.014,.026,'#805541');
    }
    return;
  }
  if(k==='mansard'){
    const top=H+m.pitch,tone='#5a544f',f=H+.094;
    const profile=[[-r-.106,f],[-r*.674,top-.831],[0,top],[r*.674,top-.831],[r+.106,f]];
    for(let i=1;i<profile.length;i++){
      const [x,y]=profile[i-1],[u,v]=profile[i],b=-d-.172;
      B.quad(p(x,y,.21),p(u,v,.21),p(u,v,b),p(x,y,b),c,'',[0,.746,1.04,1.17,.878][i]);
      for(const z of [.022,-d-.022]){
        B.quad(p(x,f,z),p(u,f,z),p(u,v,z),p(x,y,z),m.color,'brick',.953);
        const edge=z>0?.214:z-.238;
        rod(x,y,edge,u,v,edge,.057,tone);
      }
      if(q)for(let j=1;j<10;j++){
        const a=j/10,l=x*(1-a)+u*a,h=y*(1-a)+v*a;
        rod(l,h+.008,.216,l,h+.008,b,.015,c);
      }
    }
    plane(0,H+.384,.052,1.017,1.541,'#46392d');
    plane(0,H+.467,.069,.848,1.365,'#292b2a');
    box(0,H+.452,.085,.043,1.444,.042,zinc);
    for(const y of [.903,1.39])box(0,H+y,.088,.949,.047,.038,zinc);
    if(q){
      box(-1.215,H+1.406,.087,.658,.163,.063,'#48403c');
      for(const x of [-1.473,-1.233,-1.003])box(x,H+1.401,.136,.078,.179,.062,m.color);
    }
    return;
  }
  if(k==='oldTop'){
    const t=Math.min(r,d*.5)*.732,b=H+.075+m.pitch*.732;
    const apex=H+m.pitch+.078;
    B.tri(p(-1.397,b,-t),p(1.397,b,-t),p(0,apex,-t),'#443e36',.75);
    for(const e of [-1,1]){
      B.tri(p(0,apex,-t),p(e*1.397,b,-t),p(0,apex,-r),m.roof,.88);
      rod(e*1.494,b,-t+.1,0,apex,-t+.1,.061,m.roof);
    }
    orchardAntenna(F,-1.324,H+2.041,-5.631);
  }
  if(k==='workshop'){
    for(let j=0;j<2;j++){
      const x=j?3.854:-6.226;
      for(let d=-1;d<=1;d++)plane(x+d*1.208,.133,.029,1.224,3.535,j?'#ab7555':'#b79260','brick');
    }
    for(const x of [-4.56,5.386]){
      const w=x<0?3.616:3.298;
      plane(x,.516,.046,w,2.411,'#2b241f');
      for(let i=0;i<4;i++){
        const u=x+(i-1.5)*(w-.08)/4;
        plane(u,.621,.062,(w-.327)/4,2.219,'#414849','window1',.79);
        box(u,.934,.102,(w-.217)/4,.136,.076,'#42362e');
        box(u+(w-.082)/8,.556,.11,.08,2.345,.077,'#3a3028');
      }
    }
    const x=1.177;
    box(x,.274,.068,2.637,2.793,.089,'#433929');
    for(const u of [x-.965,x+.965])plane(u,.352,.121,.453,2.606,'#576364','window3');
    plane(x,.339,.126,1.288,2.586,'#302820');
    for(let i=0;i<3;i++)box(x,i*.136-.112,.765-i*.215,2.216,.223,1.563-i*.404,'#936454');
    for(const e of [-1,1]){
      box(x+e*1.371,-.069,1.387,.252,3.502,.266,'#978668');
      box(x+e*1.371,3.242,1.387,.382,.181,.383,white);
      const H0=H-.137,K=H+1.124;
      B.tri(p(x,K,-.762),p(x+e*2.091,H0,1.984),p(x+e*2.091,H0,-.013),c,.902);
      B.tri(p(x,K,-.762),p(x+e*2.091,H0,1.984),p(x,H0,1.984),c,1.097);
      rod(x+e*2.091,H0,1.984,x,K,-.762,.078,c);
      rod(x+e*2.081,H0,1.993,x,H0,1.993,.068,'#493531');
    }
    if(q){
      for(let i=0;i<=30;i++){
        const t=i/30;
        box(0,H+.079+t*m.pitch,.121-t*m.depth*.5,L+.227,.073,.105,c);
      }
      for(const x of [-r+.123,r-.123])box(x,.003,.138,.101,H,.092,'#493331');
      for(let i=0;i<20;i++){
        const a=i*Math.PI*.1,b=(i+1)*Math.PI*.1;
        rod(8.13+.425*Math.sin(a),2.284+.443*Math.cos(a),.108,8.13+.425*Math.sin(b),2.284+.443*Math.cos(b),.108,.039,'#2d2926');
      }
    }
  }
}

function orchardAntenna(F,x,h,z){
  F.post(x,h,z,.024,2.627,'#6d6c68');
  for(let i=0;i<4;i++)F.box(x,h+2.417+i*.072,z,.518-i*.074,.017,.024,'#777974');
}


// Construction frontage beside the walk. The wrapped blocks are separate
// stacks, never a wall across the entrance. The wire handles and drum are
// drawn only on the close approach.
function drawOrchardSite(B,F,o,q,rod,relief,k){
  const {p,box,plane,post}=F,{paint,step:L}=o,r=L/2;
  const metal='#484843',wood='#957452',steel='#959694',zinc='#bebdb2',cream='#d5ccad';
  if(k==='Barrel'||k==='Lid'){
    if(k==='Lid'){
      B.quad(p(-r,2.117,-.56),p(r,2.117,-.56),p(r,2.344,.97),p(-r,2.344,.97),paint,'fluted',.887);
      for(const d of [-1,1])rod(d*r,1.816,.033,d*r,2.337,.937,.025,metal);
      return true;
    }
    const arch=(i,z)=>p(-r*Math.cos(i*Math.PI/14),2.209+.931*Math.sin(i*Math.PI/14),z);
    for(let i=0;i<14;i++){
      B.quad(arch(i,-1.842),arch(i+1,-1.842),arch(i+1,.443),arch(i,.443),'#277080','',.776+.316*Math.sin(i*Math.PI/14));
      if(q)for(const z of [-1.829,-.707,.447])B.rod(arch(i,z),arch(i+1,z),.028,metal,5);
    }
    for(const d of [-1,1])post(d*r,-.09,.366,.054,2.344,paint);
    return true;
  }
  if(k==='TwinBox'){
    for(const d of [-1,1]){
      const x=d*.219;
      post(x,-.084,-.057,.043,1.387,metal);
      box(x,.963,0,.382,.461,.221,'#7c5235');
      plane(x,1.028,.116,.329,.33,'#94795c');
      plane(x,1.277,.129,.277,.035,metal);
      box(x,1.398,0,.423,.064,.271,wood);
    }
    return true;
  }
  if(k==='Hoard'){
    const b=relief(-r),a=relief(r);
    box(-r,b-.147,0,.107,2.493,.1,paint);
    for(const d of [-1,1]){
      const sheet=(lo,hi,x,c,tex='')=>B.quad(p(-r,b+lo,d*x),p(r,a+lo,d*x),p(r,a+hi,d*x),p(-r,b+hi,d*x),c,tex,.947);
      sheet(-.131,.219,.096,'#a4a198');
      sheet(.219,2.293,.043,paint,'fluted');
    }
    rod(-r,b+2.291,0,r,a+2.291,0,.037,paint);
    return true;
  }
  if(k==='Bridge'){
    for(let i=0;i<7;i++)box(0,.084,.796-i*.228,L,.092,.221,'#94826a');
    for(const d of [-1,1])box(d*r*.773,.014,0,.134,.078,1.66,wood);
    return true;
  }
  if(k==='Sand'){
    const ring=(j,t)=>{
      const phi=j*Math.PI/8;
      const h=1+.168*Math.sin(j*2.39+o.z);
      const x=t*r*Math.cos(phi)*h;
      return p(x,.829*(1-t)*h-.057*t,t*o.fenceWidth*.506*Math.sin(phi)*h);
    };
    for(let i=0;i<16;i++){
      const b=.759+.192*Math.sin(i*1.347);
      B.quad(ring(i,1),ring(i+1,1),ring(i+1,.453),ring(i,.453),paint,'',b+.088);
      B.tri(ring(i,.453),ring(i+1,.453),p(.15,.927,.139),paint,b+.214);
    }
    if(q)for(let i=0;i<21;i++){
      const u=Math.sin(i*3.14521+i*.28)*r*.987,v=.734*Math.cos(i*1.752);
      box(u,.023,v,.11,.083,.087,i%3?paint:cream);
    }
    return true;
  }
  if(k==='Wood'||k==='SheetStack'){
    const n=k==='Wood'?10:4;
    for(const d of [-1,1])box(d*r*.623,-.076,0,.116,.192,.988,wood);
    for(let j=0;j<n;j++){
      const g=B.frame(...p(Math.sin(j*2.385)*.068,j*.056+.113,0),F.a+(k==='Wood'?.096*Math.sin(1.71*j):0));
      if(k==='Wood')for(let t=0;t<4;t++)g.box(0,0,(t-1.5)*.216,L-.114*Math.sin(t+j),.053,.21,(j+t)%4?paint:wood);
      else g.box(0,0,0,L,.054,.966,j%2?'#9b6b57':paint);
    }
    if(k==='SheetStack')box(-.152,.339,-.024,L*.711,.038,.49,'#c7af94');
    return true;
  }
  if(k==='Blocks'){
    const W=o.fenceWidth/2;
    for(let level=0;level<o.count;level++){
      const y=level*1.065;
      for(let j=-1;j<=1;j++)box(j*r*.82,y,0,.142,.133,W*1.926,wood);
      for(let j=0;j<5;j++)box(0,y+.105,(j-2)*.238,L-.025,.056,.192,wood);
      box(0,y+.16,0,L-.046,.905,W*2-.038,'#acaeaf');
      const cx=o.paint||(level%2?'#c6c6bf':'#b8b8b8');
      for(const d of [-1,1]){
        for(let i=0;i<(q?4:1);i++){
          const h=q?.225:.897,t=y+.164+i*h;
          box(0,t,d*(W-.018),L-.01,h-.019,.034,cx);
          box(d*(r-.017),t,0,.036,h-.019,W*2-.021,cx);
          if(q){
            for(let j=-1;j<=1;j++)box((j+(i%2?.24:-.24))*L*.281,t,d*(W+.002),.015,h-.021,.011,steel);
            box(d*(r+.003),t,0,.015,h-.021,.013,steel);
          }
        }
        box(.438*d,y+.167,0,.025,.897,W*2+.019,metal);
        box(.438*d,y+1.061,0,.024,.014,2*W,metal);
      }
    }
    return true;
  }
  if(k==='Mixer'){
    const yellow=o.paint||'#d2943e',dark='#4f4c47';
    for(const e of [-1,1]){
      rod(e*.451,.052,-.312,e*.292,.952,.009,.047,dark);
      rod(e*.372,.101,.355,e*.346,.673,.026,.032,dark);
      F.disk(e*.354,.132,.344,.127,metal,.789,10);
      F.disk(e*.354,.132,.35,.069,steel,1,7);
    }
    const a=p(-.481,1.131,-.164),b=p(.2,.926,.074),c=p(.434,.862,.147);
    B.rod(a,b,.284,'#806543',12,.411);
    B.rod(b,c,.409,'#918275',12,.196);
    B.rod(a,p(-.49,1.139,-.168),.247,'#443a2e',12);
    rod(-.513,.915,.017,.525,.915,.017,.039,metal);
    if(q){
      const wheel=t=>p(.229+.328*Math.sin(t),.951+.325*Math.cos(t),-.517);
      for(let i=0;i<16;i++)B.rod(wheel(i*Math.PI/8),wheel((i+1)*Math.PI/8),.022,yellow,5);
      for(let i=0;i<3;i++)B.rod(p(.23,.947,-.524),wheel(2*i*Math.PI/3),.019,yellow,5);
    }
    return true;
  }
  return false;
}
