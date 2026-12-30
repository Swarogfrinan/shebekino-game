'use strict';

// The last two pairs of lots before the highway. Coordinates in the
// street frame used for the west end of Mochalina, in metres.
function detailIceberg(context){
  const {lot,cottage,apron,tree,bush,sheet,gate,panel,lamps,wire}=context;
  const {put,poly,fence,point}=lot;
  const silver='#a5a6a0',green='#245744',clay='#b46746',cream='#d8d1b6';
  cottage(-533,1,'greenCopper','#dfc29c','#417765',3.216,1.935,{brightSeams:true});
  cottage(-534,1,'mintGable','#dbe0c9','#939a94',3.778,2.965,
    {shape:'gabled',ridge:0,gableColor:'#b9cabd',plastered:true});
  cottage(-535,1,'blueThree','#ac5e40','#706f69',3.568,2.437,{brightSeams:true});
  cottage(-536,1,'blueKitchen',clay,'#635a4f',2.958,.4,{flatRoof:true,noReturns:true});
  cottage(-537,3,'pineGarage','#e3dfd1',silver,2.633,1.751,
    {shape:'gabled',ridge:0,gableColor:green,garage:true});
  cottage(-538,3,'barn','#8c7557','#706554',2.5,1.48,{shape:'gabled',ridge:0,garage:true});
  // Only the central pair of windows has a second storey. The two
  // adjacent roofs are steep narrow gables, the outer hips lower again.
  for(const d of [-1,1]){
    cottage(-541+d,3,'highEaves',cream,'#aaa9a1',3.866,4.217,
      {shape:'gabled',ridge:0,gableColor:'#c1bba8',noReturns:true});
    cottage(-541+2*d,3,'lowEaves','#dcd5bd',silver,3.519,3.247,
      {brightSeams:true,side:d,noReturns:true});
  }
  cottage(-541,3,'highPair','#dbd5c2','#9fa19d',6.714,2.463,{floors:2,brightSeams:true,noReturns:true});
  // Enamel number on the brick pier, doors set behind the masonry.
  panel('BrickPier',840.249,19.169,846.875,20.051,green,{entry:true,fenceWidth:.34});
  panel('BrickPier',846.875,20.051,858.973,21.943,green,{fenceWidth:.271});
  panel('BrickPier',858.973,21.943,859.121,20.562,green,{fenceWidth:.271});
  poly('pavers',[840.73,19.295],[846.48,20.04],[847.22,26.143],[839.181,25.342]);
  apron(843.307,24.015,842.638,28.192,5.673);
  tree(840.717,21.433,3.139);
  panel('Scroll',846.973,20.146,846.519,23.338,green);
  for(let i=0;i<7;i++){
    const x=846.519+i*1.795,z=23.338+i*.264;
    panel('Scroll',x,z,x+1.795,z+.264,green);
    put('titWestFlowers',x+.985,z-.513,-.147,{step:1.757,paint:i%2?'#8a6da8':'#a6a6d9'});
  }
  panel('Scroll',859.084,25.186,859.495,22.047,green);
  for(const [x,z,h] of [[848.613,21.774,2.848],[849.772,22.143,1.967],
    [853.777,22.423,2.843],[857.537,23.341,3.612]])tree(x,z,h);
  for(const [x,z,h] of [[847.589,22.477,.943],[851.272,22.826,.881],[852.467,22.883,.628],
    [855.548,23.674,.826],[858.519,24.142,.594]])bush(x,z,h);
  for(const x of [850.432,854.747,856.527])
    put('tree',x,22.073+.153*(x-850),0,{pine:true,height:1.856,orchard:true});

  // The cut-down sheet fence leaves the blue frames visible. The high
  // section begins at the kitchen and follows the service yard round.
  const blue='#375a96';
  fence('titWestCutSheet',859.674,24.956,869.567,26.122,{paint:blue,fenceWidth:.071});
  fence('titWestCutSheet',859.674,24.956,860.353,20.734,{paint:blue,fenceWidth:.071});
  panel('BlueLeaf',869.567,26.122,871.086,26.271,blue);
  sheet(871.086,26.271,877.416,26.854,blue);
  sheet(877.416,26.854,877.93,20.934,blue);
  gate(877.898,21.53,882.739,21.766,blue,{rim:'#294875'});
  for(const [u,v,h] of [[860.867,24.068,1.658],[862.379,24.211,.734],
    [868.822,25.42,.817],[871.654,26.066,2.127],[876.775,26.121,1.994]])bush(u,v,h);
  for(const i of [0,1,2,3])put('titWestStems',861.481+i*2.365,28.017+i*.271,-.136,{step:2.41});
  put('titWestSeat',838.251,41.136,Math.PI-.142,{step:1.751,paint:'#426953',fenceWidth:.406});
  gate(844.21,46.965,840.149,45.978,green,{inset:true,rim:'#1f4b39'});
  apron(845.338,47.255,845.539,33.627,6.14);
  put('titWestIronCover',845.85,38.358,-.125,{step:.746});
  for(const p of [[840.718,44.317,.963],[841.487,41.813,1.553],[849.491,44.162,1.451],
    [850.838,42.589,1.046],[857.172,42.611,.721],[889.117,43.6,.951],[895.475,46.662,.897]])bush(...p);
  sheet(848.581,47.741,849.474,45.008,'#939386');
  // Stagger the short lengths of patched sheet above the timber doors.
  const board=[[849.474,45.008],[851.654,45.262],[855.108,45.855],[866.401,47.123],
    [877.998,48.114],[883.711,48.243],[887.527,48.498],[891.021,48.421],
    [899.517,49.172],[902.25,56.128],[902.581,69.297]];
  for(let i=1;i<board.length;i++){
    const [l,b]=board[i-1],[r,f]=board[i];
    if([2,6,7].includes(i)){
      panel('YardBoard',r,f,l,b,i===2?'#654a3e':'#564638');
      apron((l+r)*.5,(b+f)*.5,(l+r)*.5-.747,i===2?34.264:38.118,r-l+.28);
    }else fence('titWestPatchTin',r,f,l,b,{paint:i%2?'#9b9b8e':'#8c8981',fenceWidth:.094});
  }
  poly('gravel',[848.117,44.761],[851.348,43.669],[886.265,46.073],[899.431,47.624],
    [899.572,49.517],[879.018,48.31],[863.447,47.394],[848.99,45.116]);
  wire.push([876.308,29.744]);
  lamps.push([865.684,42.744,3],[900.342,49.826,2],[911.174,65.816,1]);
  put('titWestLineFrame',864.345,42.556,Math.PI-.146,{step:2.681,link:point(876.308,29.744)});
  put('titWestNoLorries',876.549,29.701,1.439,{step:.727});
  put('titWestGiveWay',900.108,46.92,-1.34,{step:.081,fenceWidth:.084});
  for(const [x,z] of [[895.111,44.988],[905.256,49.118],[910.111,56.415]])
    put('titWestWingPost',x,z,-.19,{step:.182,fenceWidth:.165});
  // The broad right rut reaches the edge of the usable carriageway.
  const rim=(u,d)=>[u,28.25+.14317*(u-826.67)+d];
  for(const [x,w,l,d] of [[840.231,.749,5.142,1],[840.893,1.064,16.321,-1],
    [847.952,3.252,27.775,1],[875.851,.763,3.236,1],[862.68,.514,4.312,-1]]){
    const p=(u,v)=>rim(x+u*l,d*(3.174+w*v));
    poly('gravel',p(-.093,-.141),p(.673,-.118),p(1.05,.096),p(1.112,1.167),
      p(.584,1.437),p(.291,1.23),p(-.105,1.064));
    poly('puddle',p(0,.121),p(.086,.045),p(.154,.102),p(.194,-.085),p(.321,-.139),
      p(.45,-.204),p(.511,-.184),p(.699,-.193),p(.919,.064),p(.951,.054),p(1,.17),
      p(.978,.392),p(.837,.56),p(.756,.831),p(.598,.913),p(.512,1),p(.316,.723),
      p(.244,.764),p(.171,.576),p(.15,.644),p(.06,.308));
    poly('puddle',p(.339,1.02),p(.36,.916),p(.458,1.017),p(.461,1.113),p(.416,1.169),p(.359,1.088));
  }
  detailIcebergMarket(context);
  detailWestCrossing(context);
}


// The counter on Lenina and the club of the same name are separate
// places. Here the entrance faces the bypass and the gable overlooks
// the stopping bay on Mochalina.
function detailIcebergMarket({site,grades,stairs,model,lot,panel,bush,tree,patches}){
  const id=929165429,face=streetFront(site,id,0);
  const {put,car,poly,zone}=lot;
  const sill=levelFront(face,grades,12.76,-21.68,5.24,4.76);
  model(id,{iceberg:true,front:0,wrap:3,shape:'gabled',ridge:0,roof:'#afb6b4',color:'#e4e6df',
    floorHeight:5.33,floors:1,noChimney:true,pitch:1.482,sill});
  zone('«Айсберг» · Мочалина, 144',[879,-5],[912,-5],[914,26.239],[884,30.317]);
  // One continuous tiled landing. The two flights run *along* the
  // wall so the area directly in front of the doors remains level.
  const half=1.332,u=1.17,v=1.327,anchor=face.point(u,v);
  const profile=[[0,0],[1.381,.615],[9.139,.615],[10.52,0]];
  stairs.push({x:anchor[0],z:anchor[1],a:face.a+Math.PI/2,anchor,half,profile});
  face.put('shopStairs',u,v,Math.PI/2,{profile,half,counts:[4,1,4],rails:[-1.278],iron:'#bec4c0'});
  face.put('titWestRiser',u+5.26,2.618,0,{step:10.512,fenceWidth:.067});
  for(const x of [3.77,9.135])face.put('titWestTinBin',x,1.296,0,{step:.373,fenceWidth:.413,onTop:true});
  face.rect('pavers',.23,-.063,face.length+.25,4.27);
  const court=patches.length;
  face.poly('parking',[0,4.17],[face.length+.167,4.17],[face.length+.152,14.4],[-1.222,14.48],
    [-4.786,9.794],[-4.414,5.425]);
  poly('parking',[878.024,33.106],[883.339,29.684],[900.533,28.287],[906.771,25.864],
    [914.928,16.381],[918.527,13.512],[918.052,56.147],[914.041,54.042],
    [911.403,48.484],[906.647,43.462],[900.372,40.804],[891.668,39.562],[877.186,38.558]);
  poly('parking',[873.297,33.507],[880.367,30.09],[884.119,29.61],[887.482,34.071],[882.255,37.147]);
  poly('parking',[921,36.131],[924.238,30.121],[928.327,26.523],[936.121,23.092],
    [946.125,19.614],[950.512,17.093],[947.193,13.73],[935.133,15.39],
    [929.83,15.317],[925.763,13.893],[923.393,10.031],[921.6,3.291]);
  poly('parking',[902.163,-1.289],[905.389,-1.733],[906.846,-25.249],[908.117,-28.432],
    [917.589,-29.295],[918.459,3.911],[903.751,1.98]);
  for(let j=court;j<patches.length;j++)patches[j][2]={bypass:true};
  poly('pavers',[882.498,23.864],[901.262,22.858],[901.263,28.253],[887.442,29.325],
    [886.011,27.846],[885.704,26.296],[882.651,26.472]);
  poly('gravel',[875.95,21.341],[882.58,21.507],[882.691,24.076],[880.918,27.283],
    [880.657,30.207],[876.471,33.018],[876.671,30.314],[878.041,27.296]);
  // A short planted corner and its railing divide the door from the
  // shelter. Leave the strip between them open for walking.
  for(const [x,z,X,Z] of [[901.141,27.884,903.965,26.984],[903.965,26.984,906.61,25.565],
    [906.61,25.565,906.487,23.999],[901.141,27.884,901.034,24.298]])
    panel('IceRail',x,z,X,Z,'#2d413e');
  for(const p of [[902.248,26.956,.702],[903.131,26.611,.664],[905.411,25.319,.65],[885.967,28.164,.413]])
    bush(...p);
  paintStreetCurb(put,[[882.939,29.654],[901.268,28.213],[904.133,27.267],[906.971,25.887],[907.212,23.927]]);
  paintStreetCurb(put,[[906.231,-1.115],[905.872,-9.438],[905.873,-17.381],[906.241,-24.497]]);
  put('titWestIronCover',880.311,23.749,.051,{step:.718});
  put('titWestIronCover',884.161,29.099,.04,{step:.612});
  put('titWestBlueBox',884.92,27.082,.088,{step:1.152,fenceWidth:.56});
  put('titWestBusArc',893.68,26.87,.067,{step:4.29});
  for(const [x,z,width,depth] of [[893.633,26.04,4.33,.092],[893.643,26.365,3.42,.451],
    [891.564,27.007,.122,1.613],[895.795,26.728,.121,1.612]])
    put('titWestSolid',x,z,.067,{step:width,fenceWidth:depth});
  put('titWestTinBin',896.356,27.634,.081,{step:.381,fenceWidth:.372});
  car(890.348,31.12,-1.51,'#dfdfd5','jeep',{l:3.74,h:1.64,w:1.686,compact4x4:true});
  car(909.277,18.558,Math.PI+.048,'#282c33','saloon');
  car(908.736,-13.688,.018,'#d7ad35','semi',{coldStore:true});
  // The concrete shoulders are discontinuous, with unsealed edges.
  for(const [x,z,h] of [[901.832,62.654,5.295],[898.033,53.561,4.188],[889.535,52.213,7.36],
    [898.83,57.52,5.434],[880.591,16.651,4.325]])tree(x,z,h);
}


function drawBypassHouse(B,F,L,H,q,m,{window,rod,chimney,door,relief,hipVent}){
  if(drawWestCrossingHouse(B,F,L,H,q,m,{window,rod,chimney,door,relief,hipVent}))return true;
  const {p,box,plane,post}=F,r=L/2,white='#eeeee5',pine='#27523e',blue='#3976ae',grey='#999d99';
  const pvc=(x,y,n=2,w=1.38)=>{
    window(x,y,w,1.321,white);
    if(!q)return;
    for(let j=1;j<n;j++)box(x+(j/n-.5)*w,y,.088,.071,1.353,.063,white);
    box(x,y+.958,.092,w,.057,.058,white);
  };
  switch(m.tit){
    case 'greenCopper':
      for(const x of [-2.814,0,2.904])pvc(x,1.061,2,1.227);
      chimney(2.086,-3.212,2.134,'#974d39');
      break;
    case 'mintGable':
      for(const x of [-2.975,-.099,2.88])pvc(x,1.238,3,1.594);
      chimney(-2.532,-4.32,2.381,'#e1dfc7');
      break;
    case 'blueThree':
      for(const x of [-2.329,.087,2.388]){
        relief(x,.975,.941,1.549,white,blue,4);
        box(x,2.817,.117,1.419,.09,.121,blue);
        box(x,.861,.151,1.379,.077,.136,blue);
        if(q)for(const d of [-1,1]){
          box(x+d*.528,.954,.114,.114,1.664,.073,blue);
          box(x+d*.504,2.666,.159,.053,.133,.029,white);
        }
      }
      chimney(1.176,-3.368,2.59,'#ab6850');
      if(q)orchardAntenna(F,3.349,H+.484,-1.837);
      break;
    case 'blueKitchen':
      door(-.14,.167,1.014,2.165,grey,'#354974');
      box(-.09,2.563,.487,2.041,.09,1.099,'#3c6196');
      for(const d of [-1,1])rod(d*.811-.09,2.109,.04,d*.811-.09,2.598,.92,.032,'#394143');
      break;
    case 'pineGarage':
      door(.034,.079,3.451,2.361,grey,pine);
      for(const d of [-1,1])rod(0,H+1.787,.157,d*r,H+.027,.157,.088,white);
      plane(0,H+.347,.093,.695,.514,'#26332c');
      if(q)for(let j=0;j<7;j++)box(0,H+.383+j*.067,.177,.716,.03,.044,pine);
      break;
    case 'highPair':
      for(const d of [-1,1])for(const y of [1.328,4.468])pvc(d*1.516,y,2,1.337);
      hipVent(1.321,.62,'#837f6f',.803);
      break;
    case 'highEaves':
      pvc(0,1.281,3,1.992);
      break;
    case 'lowEaves':{
      const d=m.side,x=d*1.061;
      pvc(-d*.293,1.167,2,1.233);
      chimney(x,-3.17,4.201,'#b65437');
      if(q){
        for(let j=0;j<26;j++)box(x,H+.96+j*.119,-2.845,.469,.015,.013,'#804334');
        box(x,H+4.606,-3.167,.716,.097,.94,'#3d4545');
      }
      break;
    }
    default:return false;
  }
  return true;
}

// The unpainted masonry ends at the gate. The profile on the number
// tablet and finials is visible at eye level from the opposite verge.
function drawIcebergProp(B,F,o,q,rod,k){
  const {box,post,p,plane}=F,{paint,step:L}=o,r=L/2;
  const green='#2c5e40',iron='#343c3d',white='#e5e4d8',grey='#959997',blue='#24528e';
  const patch=(x,y,v,w,h,c,tex)=>plane(x,y,v,w,h,c,tex,1);
  switch(k){
    case 'BrickPier':{
      const cap=(x)=>{
        box(x,-.139,0,.487,2.652,.403,'#a85e3f');
        if(q)patch(x,.006,.207,.484,2.46,'#b56b4a','brick');
        box(x,2.413,0,.54,.138,.465,'#a25739');
        box(x,2.558,0,.597,.069,.51,paint);
        const t=p(x,2.798);
        for(const d of [-1,1]){
          B.tri(p(x-.319,2.621,d*.269),p(x+.319,2.621,d*.269),t,paint,.89);
          B.tri(p(x+d*.319,2.621,-.269),p(x+d*.319,2.621,.269),t,paint,.705);
        }
      };
      if(o.entry){
        cap(-r+.237);cap(r-1.865);cap(r-.278);
        const l=-r+.476,b=r-2.108;
        for(const [a,f] of [[l,(l+b)/2],[(l+b)/2,b],[r-1.625,r-.516]]){
          const u=(a+f)/2,w=f-a;
          box(u,.044,.01,w,2.171,.081,green);
          patch(u,.067,.06,w-.028,2.116,green,'fluted');
          if(q){
            for(const d of [-1,1])box(u+d*(w/2-.022),.06,.082,.041,2.164,.036,'#284535');
            for(const h of [.044,2.153])box(u,h,.096,w,.063,.071,'#254934');
          }
        }
        box(r-.674,1.146,.121,.038,.209,.118,iron);
        box(r-.283,1.261,.251,.119,.182,.07,iron);
        box(r-.283,1.314,.293,.059,.059,.024,white);
        const x=r-.282;
        box(x,1.722,.236,.368,.229,.046,'#272d28');
        for(const d of [-1,1])for(let i=0;i<5;i++)
          box(x,1.835+d*(.129+i*.014),.232,.381-i*.058,.028,.053,'#272d28');
        patch(x,1.734,.268,.357,.191,'white','140');
      }else{
        const n=Math.ceil(L/4.074);
        box(0,-.091,0,L,2.377,.271,'#a96145');
        box(0,2.267,0,L,.077,.319,'#663f31');
        for(let i=0;i<n;i++){
          const x=(i+.5)*L/n-r;
          if(q)patch(x,-.066,.14,L/n+.007,2.331,'#bf7150','brick');
          cap(x+L/(2*n)-.105);
        }
      }
      break;
    }
    case 'Scroll':{
      const n=Math.ceil(L/2.08);
      for(const h of [.23,.34,.819,.934])box(0,h,0,L,.034,.044,green);
      for(let j=0;j<=n;j++){
        const x=j*L/n-r;
        box(x,-.09,0,.074,1.211,.074,paint);
        post(x,1.11,0,.094,.174,paint,0,4);
        if(j===n||!q)continue;
        for(const d of [-1,1]){
          const c=x+L/(2*n),w=L/(4*n);
          rod(c,.352,0,c+d*w*1.968,.811,0,.016,green);
          const arc=i=>[c+d*w+w*.985*Math.cos(i*.392699),.35+.445*Math.sin(i*.392699),.012];
          for(let i=0;i<8;i++)rod(...arc(i),...arc(i+1),.015,green);
          for(let i=1;i<=5;i++)box(c+d*i*w/3.015,.247,0,.015,.091,.022,paint);
        }
      }
      break;
    }
    case 'CutSheet':case 'BlueLeaf':case 'YardBoard':case 'PatchTin':{
      const low=k==='CutSheet',tin=k==='PatchTin',timber=k==='YardBoard';
      const h=low?.671:tin?1.372:timber?1.621:1.817;
      box(0,-.091,0,L+.012,h+.09,.061,paint);
      patch(0,-.086,.034,L,h+.08,paint,timber?'sidings':'fluted');
      if(tin){
        const m=Math.ceil(L/.918);
        for(let i=0;i<m;i++){
          const y=h-.096+.053*Math.sin(o.x+4*i),x=-r+(i+.5)*L/m;
          box(x,y,0,L/m+.014,.32,.052,'#afafa5');
          patch(x,y,.031,L/m,.314,'#b8b8ac','fluted');
        }
      }
      for(const d of [-1,1])box(d*(r-.04),-.109,-.047,.07,h+(tin?.495:.206),.106,tin?'#845946':iron);
      if(timber){
        box(0,.01,.067,.082,h,.063,iron);
        for(const h0 of [.33,1.065])box(0,h0,.071,L,.093,.063,'#644e3e');
        if(q)for(let x=-r+.122;x<r;x+=.128)box(x,.039,.037,.011,1.551,.044,'#3d3024');
      }
      if(k==='BlueLeaf'){
        patch(0,.065,.067,1.099,1.697,'#234775');
        box(-.364,.921,.127,.146,.069,.133,grey);
      }
      break;
    }
    case 'LineFrame':
      // Open rack at the concrete standard, wire across the carriageway.
      for(const y of [3.434,5.092])box(0,y,0,L,.056,.075,blue);
      for(const d of [-1,1])box(d*r,3.429,0,.054,1.718,.083,blue);
      if(q)for(const x of [-.694,.694])box(x,3.451,0,.022,1.635,.033,blue);
      if(o.link&&q)B.wire(p(-r,6.51,0),[o.link[0],p(0,6.044)[1],o.link[1]],.535,.014,iron,10);
      break;
    case 'WingPost':
      post(0,-.092,0,.104,1.138,white,.069,5);
      post(0,.745,0,.085,.184,iron,.076,5);
      box(0,.798,.074,.052,.082,.032,'#c24c39');
      break;
    case 'NoLorries':{
      const disc=(y,v,r,c)=>{
        for(let j=0;j<24;j++){
          const t=j*Math.PI/12;
          B.tri(p(0,y,v),p(r*Math.cos(t),y+r*Math.sin(t),v),
            p(r*Math.cos(t+.2618),y+r*Math.sin(t+.2618),v),c,.98);
        }
      };
      disc(2.933,-.007,.345,grey);disc(2.933,.012,.346,'#b53229');disc(2.933,.019,.287,white);
      patch(-.044,2.903,.031,.273,.142,iron);
      patch(.142,2.883,.032,.093,.11,iron);
      patch(.122,2.944,.038,.064,.033,white);
      patch(0,2.856,.03,.412,.048,iron);
      for(const x of [-.119,.133])disc(2.838,.04,.05,iron);
      patch(.023,1.55,-.043,.182,.201,'white','2а');
      break;
    }
    case 'GiveWay':{
      post(0,-.081,0,.045,3.043,grey);
      const sign=(size,v,c)=>B.tri(p(-size,2.53+.583*size,v),p(0,2.53-1.144*size,v),
        p(size,2.53+.583*size,v),c,.963);
      sign(.475,0,grey);sign(.474,.042,'#ad372c');sign(.329,.046,white);
      break;
    }
    default:return drawIcebergStop(B,F,o,q,rod,k);
  }
  return true;
}

// Seven separate folded metal letters on two steel rails. Draw the
// strokes in three dimensions so daylight is visible between them.
function icebergLetters(B,F,x,y,z,size,q){
  const iron='#305686',tint='#1e67ab',shadow='#183d6a';
  const strokes=[
    [[0,0,.345,1,.71,0],[.159,.363,.55,.363]],
    [[0,1,0,0,.688,1,.688,0],[.189,1.235,.304,1.15,.42,1.15,.544,1.235]],
    [[.695,.847,.541,.993,.197,.993,.028,.812,.028,.191,.197,.027,.541,.027,.697,.19]],
    [[.685,1,.013,1,.013,0,.517,0,.668,.133,.668,.41,.526,.537,.015,.537]],
    [[.69,1,.015,1,.015,0,.692,0],[.014,.525,.557,.525]],
    [[.019,0,.019,1,.516,1,.668,.852,.668,.578,.516,.446,.016,.446]],
    [[.019,0,.019,1,.677,1]]
  ];
  for(const yy of [.197,.809])F.box(x,y+size*yy,z-.108,6.574*size,.047,.044,iron);
  for(const d of [-2,0,2])F.box(x+d*size,y-.074,z-.121,.041,size+.127,.052,iron);
  for(let i=0;i<strokes.length;i++){
    const u=x+((i-3)*.959-.346)*size;
    const P=(a,b,t)=>F.p(u+(a+.038*b)*size,y+b*size,t);
    for(const pts of strokes[i])for(let j=2;j<pts.length;j+=2){
      const a=pts[j-2],b=pts[j-1],A=pts[j],h=pts[j+1];
      const f=.086/Math.hypot(A-a,h-b),dx=(h-b)*f,dy=(a-A)*f;
      const shape=v=>[P(a+dx+dy*.61,b+dy-dx*.61,v),P(A+dx-dy*.61,h+dy+dx*.61,v),
        P(A-dx-dy*.61,h-dy+dx*.61,v),P(a-dx+dy*.61,b-dy-dx*.61,v)];
      const front=shape(z);
      B.quad(...front,tint,'',1.092);
      if(!q)continue;
      const rear=shape(z-.131);
      for(let d=0;d<4;d++){
        const e=(d+1)%4;
        B.quad(front[d],front[e],rear[e],rear[d],shadow,'',d%2?.817:.954);
      }
    }
  }
}

function drawIcebergFace(B,F,i,L,H,bottom,q){
  const {p,box,post,plane,disk}=F,r=L/2,blue='#265581',zinc='#acb4b1',white='#e5e9e2',metal='#838889';
  const dark='#3c4850',iron='#575b58';
  const line=(x,y,v,X,Y,V,w,c)=>B.rod(p(x,y,v),p(X,Y,V),w,c,6);
  plane(0,bottom,0,L,H+.061-bottom,'#e0e3de');
  plane(0,bottom,.019,L,1.173-bottom,'#53606c');
  box(0,1.117,.04,L+.046,.113,.109,white);
  if(q){
    const n=Math.ceil(L/1.008);
    for(let j=1;j<n;j++){
      const x=-r+j*L/n;
      for(const d of [0,.5])plane(x+d*L/n,bottom,.027,.018,1.144-bottom,'#393f46');
      plane(x,1.172,.018,.021,H-1.144,'#afb4b2');
      plane(x+.031,1.172,.019,.02,H-1.144,'#eff0ec');
    }
    for(const y of [.137,.636])plane(0,y,.033,L,.018,'#363f48');
    plane(0,3.988,.026,L,.03,'#a1aaa8');
  }
  if(i%2===1){
    const top=H+1.551;
    B.tri(p(-r,H,.015),p(0,top,.015),p(r,H,.015),white,F.s);
    for(const d of [-1,1]){
      line(0,top,.147,d*(r+.299),H-.024,.147,.139,blue);
      line(0,top-.182,.082,d*(r+.121),H-.158,.082,.043,zinc);
    }
    if(q)for(let x=-r+.694;x<r;x+=1.01)
      plane(x,H,.023,.02,1.468*(1-Math.abs(x)/r),'#afb4b2');
  }else{
    box(0,H-.104,.124,L+.558,.221,.473,blue);
    box(0,H-.162,.148,L+.397,.063,.361,zinc);
    for(const d of [-1,1]){
      const x=(r-.253)*d;
      post(x,.309,.179,.104,H-.404,'#e3e1d7',.104,9);
      line(x,.387,.179,x,.167,.395,.101,'#dddcd4');
      if(q)for(const y of [.54,2.4,4.27])post(x,y,.179,.123,.049,'#778387',.123,9);
    }
  }
  const band=(x,w,depth=.427)=>{
    box(x,H-1.295,depth*.5,w,1.229,depth,metal);
    box(x,H-.079,depth*.52,w+.046,.122,depth+.045,'#777e7f');
    box(x,H-1.349,depth*.51,w+.029,.076,depth+.028,'#636d70');
    if(q)for(let j=0;j<11;j++)plane(x,H-1.219+.103*j,depth+.023,w,.012,'#5d6a6c');
  };
  const panes=(x,y,w,h,n,v=.123)=>{
    box(x,y-.044,v-.072,w+.153,h+.178,.135,'#d7dcdb');
    const a=w/n;
    for(let j=0;j<n;j++){
      const u=x+(j+.5-n/2)*a;
      const glass=['#54778d','#63889c','#50738b','#648499'][j%4];
      plane(u,y,v+.027,a-.059,h,glass);
      if(q){
        plane(u,y+.697*h,v+.031,a-.063,h*.3,'#7794a1');
        plane(u,y+.037,v+.033,a-.067,.107,'#455f75');
        if(j>0)box(u-a/2,y-.018,v+.033,.055,h+.049,.068,white);
      }
    }
    box(x,y-.092,v-.032,w+.211,.104,.314,white);
    box(x,y+.69*h,v+.056,w,.062,.07,white);
    if(q)for(const d of [-1,1])box(x+d*(w/2+.033),y-.067,v+.048,.083,h+.197,.11,white);
  };
  const strip=(x,y,v,w)=>plane(x,y,v,w,.392,'white','С У П Е Р М А Р К Е Т',1.024);
  if(i===3){
    for(const d of [-1,1])band(d*(r-3.23),7.428);
    strip(r-3.257,H-.838,.477,5.614);
    for(const d of [-1,1]){
      post(d*3.082,H-1.393,.145,.047,1.276,iron);
      if(q)for(const h of [.381,.971])box(d*3.08,H-h,.421,.058,.068,.698,iron);
    }
    icebergLetters(B,F,0,H-1.211,.738,1.074,q);
    for(const x of [-5.89,4.124]){
      box(x,H+1.013,-6.488,.761,.916,.681,blue);
      box(x,H+1.877,-6.488,.881,.147,.793,'#4e7090');
    }
    return;
  }
  if(i===0){
    // Position of the doors is measured from the left (bus stop) end.
    const u=6.43-r;
    band(-r+2.134,5.134);band(r-3.321,7.452);
    band(u,6.931,1.258);
    strip(u,H-1.225,1.309,4.497);
    icebergLetters(B,F,u,H-.755,1.428,.706,q);
    for(const d of [-1,1]){
      const x=u+3.379*d;
      box(x,.593,.171,.344,H-1.755,.534,metal);
      if(q)for(let j=0;j<12;j++)box(x,.771+.265*j,.451,.311,.015,.028,'#656b6d');
    }
    panes(u,.731,6.293,3.392,6,.221);
    box(u,.651,.356,2.273,2.439,.173,'#263543');
    for(const d of [-1,1]){
      const x=u+d*.55;
      plane(x,.769,.453,1.026,2.246,'#30495e');
      for(const e of [-1,1])box(x+e*.526,.676,.472,.06,2.426,.078,white);
      for(const h of [1.223,2.441,3.006])box(x,h,.47,1.023,.068,.073,white);
      box(u+d*.124,1.433,.577,.041,.616,.112,'#c7ced3');
      if(q){
        plane(x,1.861,.487,.401,.412,'#ece8d6');
        for(let j=0;j<4;j++)plane(x,2.148-j*.066,.496,.327-j*.017,.026,j?'#4b5360':'#b64633');
      }
    }
    box(u,.578,.442,2.402,.094,.395,'#d0d0cc');
    panes(-r+1.734,1.342,2.056,2.36,2);
    box(-r+1.734,2.273,.228,2.226,1.641,.14,'#939d9e');
    if(q)for(let j=0;j<19;j++)plane(-r+1.734,2.339+j*.081,.307,2.202,.016,'#b9beba');
    for(let j=0;j<3;j++){
      panes(11.247+j*2.013-r,1.411,1.758,2.016,2);
      panes(17.484+j*2.064-r,1.867,1.491,1.39,2);
    }
    plane(r-5.22,3.511,.162,3.14,.694,'#90b7cb');
    plane(r-5.925,3.617,.164,1.51,.493,'#f3d16f');
    if(q)for(let j=0;j<5;j++)plane(r-5.115-.283*j,3.804,.178,.276,.163,j%2?'#383c40':'#f9d961');
    box(r-1.76,3.587,.085,2.18,.503,.133,white);
    plane(r-1.76,3.61,.156,2.14,.451,'white','МОЧАЛИНА  144',1.066);
    return;
  }
  if(i===2){
    // Four paired condensers, two pipe runs, and the delivery doorway.
    band(r-1.809,4.274);
    for(const y of [1.69,2.936])for(let j=0;j<4;j++){
      const x=r-1.16-1.285*j;
      box(x,y-.112,.394,1.117,.107,.795,iron);
      box(x,y,.382,1.073,.946,.616,'#e4e6de');
      disk(x,y+.477,.704,.397,'#35424a',.828,16);
      if(!q)continue;
      disk(x,y+.48,.723,.091,'#666e70',.961);
      for(let t=0;t<11;t++){
        const v=(t-5)*.069;
        plane(x,y+.483+v,.738,2*Math.sqrt(.151-v*v),.014,'#87918d');
      }
      line(x+.449,y,.196,x+.449,y-.286,.096,.037,'#9faaa8');
    }
    for(const y of [1.3,1.462])box(r-3.497,y,.166,6.307,.073,.102,zinc);
    box(r-6.548,.547,.067,1.408,2.417,.12,'#515c5e');
    plane(r-6.548,.616,.14,1.251,2.263,'#647177','fluted');
    box(r-6.548,3.156,.68,2.172,.165,1.539,blue);
    for(const d of [-1,1])line(r-6.548+d*.846,2.744,0,r-6.548+d*.846,3.157,1.29,.041,iron);
    for(const x of [r-9.075,r-11.298])panes(x,1.726,1.49,1.581,2);
  }else{
    for(const x of [-r+2.737,-r+5.312])panes(x,1.933,1.758,1.327,2);
    box(1.362,.657,.047,3.603,3.101,.113,'#67737a');
    plane(1.362,.727,.115,3.41,2.948,'#a0a7a5','fluted');
  }
}


function drawIcebergStop(B,F,o,q,rod,k){
  const {p,box,plane,post}=F,{paint,step:L}=o,r=L/2;
  const blue='#37598b',white='#e1ddd2',rust='#775043',grey='#99988f',iron='#3d4641';
  switch(k){
    case 'IceRail':
      for(const d of [-1,1])box(d*(r-.032),-.071,0,.066,.944,.066,paint);
      for(const h of [.172,.781])box(0,h,0,L,.037,.052,paint);
      if(q){
        const n=Math.ceil(L/.691),w=L/n;
        for(let i=0;i<n;i++)for(let j=0;j<2;j++){
          const x=(i+.5)*w-r,u=w*(.437-.106*j);
          for(const d of [-1,1])box(x+d*u,.18+j*.124,0,.024,.621-j*.243,.029,paint);
          if(j)for(const h of [.298,.642])box(x,h,0,u*2,.021,.029,paint);
        }
      }
      break;
    case 'Riser':
      // Lower rail and end supports. Treads, top rail and walk height
      // share the profile in detailIcebergMarket.
      for(const [x,X,h,H] of [[-r,-r+1.381,.042,.657],[-r+1.381,r-1.381,.657,.657],[r-1.381,r,.657,.042]])
        rod(x,h+.468,0,X,H+.468,0,.024,'#adb5b1');
      for(const x of [-1.76,0,1.76])post(x,.64,0,.035,.966,'#aeb4b1');
      break;
    case 'TinBin':{
      const h=o.onTop?.671:.022;
      box(0,h+.164,0,.337,.531,.356,blue);
      box(0,h+.691,0,.347,.023,.357,iron);
      for(const d of [-1,1]){
        box(d*.183,h,0,.031,.74,.053,blue);
        box(d*.174,h,0,.061,.031,.364,iron);
      }
      break;
    }
    case 'BlueBox':
      box(0,-.153,0,1.038,.55,.497,'#8e8d86');
      box(0,.381,0,1.126,1.46,.542,blue);
      box(0,1.802,0,1.195,.089,.639,'#364c6a');
      plane(0,.433,.289,1.011,1.351,'#486991');
      box(.423,1.01,.324,.059,.175,.057,iron);
      if(q){
        for(let i=0;i<5;i++)box(0,.52+i*.046,.295,.627,.019,.035,'#2d4458');
        B.tri(p(-.094,1.329,.312),p(.094,1.329,.312),p(0,1.483,.312),'#f1cb52',1);
        rod(.013,1.438,.326,-.031,1.354,.326,.012,iron);
      }
      break;
    case 'BusArc':{
      const arc=t=>[2.225+.522*Math.cos(1.397*t),1.054*t];
      const n=q?18:8;
      box(0,-.153,0,L+.357,.255,2.095,'#918d84');
      for(const d of [-1,1]){
        box(d*(r-.021),.193,0,.068,1.848,1.662,d<0?'#344d77':'#a3a39a','fluted');
        for(const z of [-.838,.838])box(d*(r-.021),0,z,.072,2.528,.075,rust);
        for(const y of [.196,2.032,2.326])box(d*(r-.021),y,0,.079,.063,1.721,rust);
      }
      for(let j=0;j<3;j++){
        const w=L/3,x=(j-1)*w;
        box(x,.183,-.825,w-.032,1.942,.054,'#8b8b83','fluted');
        if(j)box(x-w/2,0,-.796,.052,2.389,.068,rust);
        if(!q)continue;
        // Remnants of notices in the grooves of the back sheet.
        for(let a=0;a<8;a++){
          const u=x-.496+a*.143,h=.752+.106*((a*3+j)%7),l=.086+.044*((a+j)%3);
          plane(u,h,-.78+a*.003,l,.108+.092*(a%3),[white,'#c9b9a2','#dfd8b8','#d3cfc6'][a%4]);
          if(a%3===2)for(let f=0;f<3;f++)plane(u,h+.079+f*.039,-.778+a*.003,l*.778,.015,'#797265');
        }
      }
      for(const y of [.179,2.092,2.298])box(0,y,-.793,L,.067,.067,rust);
      for(let j=0;j<n;j++){
        const [h,v]=arc(2*j/n-1),[H,V]=arc(2*(j+1)/n-1);
        B.quad(p(-r-.111,h,v),p(r+.111,h,v),p(r+.111,H,V),p(-r-.111,H,V),
          j%4===0?'#acae97':'#c6c5a5','',.921+.117*j/n);
        for(const x of q?[-r,-r/3,r/3,r]:[-r,r])rod(x,h,v,x,H,V,.034,rust);
      }
      for(const d of [-1,1])box(0,2.281,d*1.05,L+.257,.093,.058,'#75564c');
      for(const x of [-1.529,0,1.529]){
        box(x,.084,-.506,.064,.466,.069,rust);
        box(x,.461,-.506,.053,.044,.447,rust);
      }
      for(const t of [-.612,-.411])box(0,.502,t,3.389,.067,.181,'#795a43');
      break;
    }
    default:return false;
  }
  return true;
}

function drawIcebergTruck(B,F,o,q){
  // In the October view the white rectangle behind the tractor is
  // the refrigeration unit at the head of the same three-axle box.
  drawNorthTruck(B,F,o,q);
  const {p,box,plane}=F;
  box(0,2.351,5.445,2.34,1.58,.394,'#e1e2dd');
  box(0,3.546,7.727,1.96,.249,.096,'#cccec5');
  for(const d of [-1,1]){
    const f=B.frame(...p(d*1.173,2.421,5.418),F.a+d*Math.PI/2);
    for(let i=0;i<9;i++)f.plane(0,.204+i*.111,.007,.315,.045,'#4e585c');
    for(let i=0;i<2;i++)box(d*(.45+i*.398),.393,8.225,.265,.133,.071,'#e3e3d8');
    if(q)box(d*.797,1.048,-8.224,.27,2.213,.064,'#9b9e97');
  }
  plane(0,2.982,8.188,1.96,.283,'#cfdbc9');
  B.rod(p(-.681,.938,8.328),p(.651,1.723,8.328),.032,'#b3b4ae',5);
}

// The broken turn markings supplement the bypass centre line. No
// signal or signal stop bar on the two approaches in the 2013 views.
function paintIcebergJunction(ctx,line){
  const {a,point}=meadowSite((x,z,t)=>{
    const c=Math.cos(t),s=Math.sin(t);
    return {point:(u,v)=>[x+u*c+v*s,z-u*s+v*c]};
  });
  const c=Math.cos(a),s=Math.sin(a);
  ctx.save();
  ctx.transform(c,-s,s,c,...point(0,0));
  ctx.lineCap='butt';
  const w='#e4e0d2df';
  for(let j=0;j<17;j++){
    const v=6.16+j*1.886;
    if(v>17.9&&v<32.3)line(923.018,v,923.019,v+.987,.133,w);
    if(v<39.402&&v>19.65)line(915.036,v,915.048,v+.917,.132,w);
  }
  for(const [x,z,u,v] of [[913.832,27.295,-.022,.515],[924.216,22.603,.018,-.507]]){
    ctx.fillStyle=w;
    for(let i=0;i<9;i++){
      const X=x+i*u,Z=z+i*v;
      ctx.beginPath();ctx.moveTo(X,Z);ctx.lineTo(X+u*.71,Z+v*.71);
      ctx.lineTo(X-v*.963,Z+v*.357+u);ctx.closePath();ctx.fill();
    }
  }
  ctx.restore();
}
