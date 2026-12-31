'use strict';

// Observations from October 2013. Footprints and road centre lines are kept
// separately in city-data.js. These are hand modelled details in local metres.
function shebekinoStreetDetails(){
  const props=[],patches=[],zones=[],grades=[],stairs=[],buildings=new Map();
  modelTwoRivers(model);
  function model(id,style){buildings.set(id,style)}
  function part(kind,x,z,a=0,opts={}){props.push({kind,x,z,a,...opts})}
  function park(x,z,a,color,shape='saloon',options={}){
    const [l,w,h]=shape==='tipper'?[8.94,2.52,3.456]:shape==='trailer'?[10.07,2.4,2.99]:shape==='yardTruck'?[5.53,2.07,2.19]:
      shape==='semi'?[16.43,2.51,3.98]:shape==='bus41'?[7.04,2.48,2.97]:
      shape==='spare'?[4.22,1.81,1.937]:shape==='van'||shape==='minibus'?[5.49,1.98,2.38]:
      shape==='pickup'?[5.34,1.92,1.84]:shape==='boxVan'?[6.41,2.22,2.96]:shape==='flatbed'?[7.28,2.38,2.8]:shape==='hatch'?[3.74,1.64,1.45]:shape==='jeep'?[4.36,1.82,1.72]:
      shape==='wagon'?[4.68,1.8,1.5]:shape.startsWith('classic')?[4.15,1.63,1.44]:[4.47,1.76,1.46];
    part('car',x,z,a,{color,shape,l,w,h,...options});
  }
  function line(kind,x,z,X,Z,step,options={}){
    const count=Math.max(1,Math.round(Math.hypot(X-x,Z-z)/step));
    const a=Math.atan2(z-Z,X-x);
    for(let i=0;i<=count;i++)part(kind,x+(X-x)*i/count,z+(Z-z)*i/count,a,options);
  }
  // Work in the frame of a façade or a street instead of rounding placements
  // to the cardinal directions. w runs along the wall, t away from it.
  function site(x,z,a){
    const c=Math.cos(a),s=Math.sin(a);
    const point=(w,t)=>[x+w*c+t*s,z-w*s+t*c];
    const put=(kind,w,t,turn=0,opts)=>part(kind,...point(w,t),a+turn,opts);
    const row=(kind,l,b,r,f,gap,opts={})=>line(kind,...point(l,b),...point(r,f),gap,opts);
    const rect=(kind,l,b,r,f)=>patches.push([kind,[...point(l,b),...point(r,b),...point(r,f),...point(l,f)]]);
    function fence(kind,l,b,r,f,opts={}){
      const length=Math.hypot(l-r,b-f),n=Math.ceil(length/2.75);
      for(let j=0;j<n;j++){
        const d=(j+.5)/n;
        put(kind,l+(r-l)*d,b+(f-b)*d,Math.atan2(b-f,r-l),{step:length/n,...opts});
      }
    }
    const car=(w,t,turn,color,shape,options)=>park(...point(w,t),a+turn,color,shape,options);
    const poly=(kind,...pts)=>patches.push([kind,pts.flatMap(([u,v])=>point(u,v))]);
    const zone=(name,...pts)=>zones.push({name,p:pts.flatMap(([u,v])=>point(u,v))});
    function poles(coords,turn=Math.PI){
      coords.forEach(([u,t,a=turn],i)=>put('pole',u,t,a,{next:coords[i+1]&&point(...coords[i+1])}));
    }
    return {point,put,row,rect,fence,car,poly,zone,poles};
  }
  // Lenina 8–14, the forecourt and the short parking bay on the south side.
  model(554568470,{color:'#bfdbd3',roof:'#457291',front:5,retail:['ДЕНЬГИ СРАЗУ','ДИКСИС'],floors:2});
  model(406466363,{color:'#dfcfb4',roof:'#507f73',lobby:2,lobbyEnd:true,floors:2,ac:true,civic:true});
  model(554568472,{kiosk:4,color:'#efd7a7',roof:'#ad4c41',accent:'#e5a078',front:5,shop:'ЭЛСИ',far:true,balcony:true,open:true});
  model(554568474,{gable:0,color:'#e9d8b2',accent:'#9fb896',roof:'#56816c',balcony:true,open:true});
  model(202426109,{color:'#ddd9cd',bank:0,floors:3,flatRoof:true,ac:true});
  model(554568468,{color:'#e8d59f',accent:'#a6bb9f',roof:'#698996',floors:2,balcony:true});
  model(1349553052,{color:'#e9d7af',accent:'#d8b580',roof:'#896156',front:4,shop:'КОЖА И МЕХА',far:true,balcony:true});
  model(201776873,{color:'#efd490',accent:'#eae7d8',roof:'#805a49',front:2,shop:'ЗОЛОТО  ЧАСЫ',balcony:true});
  model(202426111,{color:'#eccca9',accent:'#d79674',roof:'#866353',front:4,shop:'НОТАРИУС',balcony:true});
  model(201776781,{color:'#e6ab9a',accent:'#f2eade',roof:'#a24b40',front:2,shop:'Акварель',balcony:true,open:true});
  model(201776866,{color:'#e09e86',accent:'#ede0cf',flatRoof:true,ac:true,floors:2});
  model(60236643,{color:'#f1e0bb',roof:'#a14b3f',floors:2,floorHeight:3.85,musicSchool:true});
  model(60236648,{color:'#f3dcab',roof:'#928b78',floors:3,floorHeight:5.15,palace:true,flatRoof:true});
  {
    // Moskovskaya 19. The axis of the portico follows the existing mapped
    // path to the pedestrian crossing on Moskovskaya. Keep the centre open.
    const {rect,put,row,fence,car}=site(217.6,-36.8,1.95);
    const {point}=site(217.6,-36.8,1.95);
    zones.push({name:'Площадь у ДК',p:[...point(-26,-1),...point(34,-1),...point(34,65),...point(-26,65)]});
    rect('pavers',-22,0,23,5.9);
    rect('pavers',-8,5.8,8,62.2);
    rect('pavers',-27,60,35.9,64);
    rect('pavers',-3.1,62.1,1.6,76.2);
    rect('pavers',-24,20.5,26,23.5);
    rect('pavers',-24,45.1,26,48.1);
    rect('pavers',21.1,3.8,23.9,62.2);
    rect('pavers',-26,1,-23,60.9);
    rect('pavers',-22.8,14,-4.3,17);
    rect('pavers',-46.1,63.5,35,75.9);
    rect('parking',-41.7,64,-6.5,77.2);
    rect('flowers',-2.55,24,2.55,44.5);
    rect('flowers',-3.01,49,3.01,55.25);
    for(const dir of [-1,1]){
      rect('flowers',dir*9,8,dir*11.6,19.5);
      put('fir',dir*14.3,7.8,0,{height:17.2});
      put('fir',dir*16.8,10.4,0,{height:15.7});
      put('fir',dir*13.72,13,0,{height:13});
      row('pair',dir*8.46,18,dir*8.46,57.4,19.6);
      row('seat',dir*9.75,23.98,dir*9.75,44.56,6.6);
      row('seat',dir*15.3,44.55,dir*20.55,44.55,4.6);
      row('topiary',dir*10.4,51,dir*10.4,58.4,3);
      row('bush',dir*2.15,25.15,dir*2.15,43.4,1.64);
      fence('iron',dir*2.76,64.4,dir*26.36,64.4);
      put('bin',dir*3.4,64.92);
    }
    row('tree',31,-40.2,31.28,41.75,7.65,{height:11.2});
    row('tree',39.35,-39.38,38.62,48.75,9.3,{height:8.6});
    row('tree',-23.56,26,-23.32,54.1,7.8,{height:9});
    fence('iron',40.32,-44.3,39.34,56.2);
    fence('iron',39.29,58.45,39.25,59.86);
    fence('iron',26.36,64.4,35.15,64.4);
    put('pair',-23,57.7);
    put('pair',18.4,59.2);
    put('pair',32.9,58.4);
    put('seat',.3,56.3);
    put('seat',-5.3,45.08);
    put('seat',5.3,45.08);
    // West of Moskovskaya. Keep the pedestrian crossing and the drive clear.
    car(-12.2,69.39,2.85,'#2d4d47','jeep');
    car(-23.6,70.59,Math.PI/2,'#42726d','classic');
    car(-30.1,70.61,Math.PI/2,'#d7c6a9','classic');
    row('tree',-15.15,61.5,-39.2,61.25,8,{height:8.13});
  }
  {
    // Parking flanking the narrower arm of the Karl Marx T junction.
    const {rect,car,put}=site(145.49,-59.77,-1.19);
    rect('parking',12.15,-7.95,41.9,-2.61);
    rect('parking',12.6,2.61,28.44,7.57);
    rect('pavers',18.4,-12.52,40.5,-7.95);
    rect('pavers',10.7,7.57,31.5,9.08);
    car(14.55,-5.24,.037,'#bfc4c6');
    car(17.16,-5.24,.006,'#e1e2d6','classic');
    car(20.24,-5.33,.16,'#304050','wagon');
    car(23.23,-5.25,.071,'#454346');
    car(33.34,-5.53,3.16,'#59564f','hatch');
    car(36.65,-5.45,3.17,'#898987');
    car(39.49,-5.5,.04,'#5e3d3d','classic');
    car(16.7,5.47,3.25,'#c7c7c2','hatch');
    car(21.3,5.31,3.07,'#b0976c','jeep');
    put('lamp',7.9,-6.47,0);
  }
  line('hedge',75,-38,103,-48.5,1.4);
  part('tree',50.9,-17.35,0,{height:8.4});
  line('tree',66.6,-35.1,69.9,-36.4,4,{height:9});
  line('tree',79.7,-28,103,-36.7,8,{height:9.6});
  line('tree',122.3,-57.64,138.6,-63.7,7.3,{height:9.3});
  line('tree',184.7,-81.8,199.4,-87.5,7,{height:7.7});
  line('tree',234.3,-100.7,247.8,-105.9,6.45,{height:11});
  part('tree',-75.87,66.1,0,{height:9});
  part('tree',-98.8,40.5,0,{height:12.3});
  line('tree',-129.7,58.4,-104,32.51,8.5,{height:10});
  line('tree',-89.8,-19,-88.6,-8.6,6.6,{height:10.4});
  line('hedge',72,-22,97,-32,1.42);
  line('rail',-7,-11,11,-18,2.7,{step:2.7});
  park(151,-69,-2.8,'#b49d80','hatch');
  park(222,-94,1.92,'#af987e','classic');
  model(202426148,{color:'#eee1ad',roof:'#426886',front:0,block:true,balcony:true,
    retail:['ЕВРОСЕТЬ','АПТЕКА','СТОМАТОЛОГИЯ','САЛОН КРАСОТЫ','МТС','СВЯЗНОЙ','Ригла']});
  model(201776890,{color:'#a6b1b8',front:0,shop:'АЙСБЕРГ',floors:2,flatRoof:true});
  patches.push(['parking',[-3.4,2.1,-7.3,12.8,-43.1,31.8,-46.5,21.1,-14.5,5.6]],
    ['pavers',[-7.3,12.8,-6.1,15.2,-41.8,34.9,-43.1,31.8]],
    ['pavers',[-29.7,-9.6,-85.7,11.3,-81.4,18.3,-27.1,-2.8]],
    ['pavers',[-135,2,-103,13,-100,20,-133,7]],
    ['pavers',[-72,62,-69,65,-46,40,-49,37]],
    ['pavers',[-105,99,-101,103,-74,70,-77,67]]);
  park(-10.8,11.1,.47,'#bfc4c8');
  park(-27.6,20.1,.39,'#244882','hatch');
  park(-30.8,21.8,.46,'#464d50');
  park(-34.2,23.5,.51,'#2d4b68','hatch');
  park(-40.1,26.8,.43,'#3f5149','jeep');
  // Parked parallel with the kerb, outside the two through lanes.
  const kerb=site(-50.33,16.57,-2.544);
  kerb.rect('parking',.88,4.36,17.74,6.12);
  kerb.car(5.5,4.86,1.56,'#464546','classic');
  kerb.car(13.45,4.84,1.614,'#c7c6bb');
  site(0,-3.71,.376).rect('parking',-53.91,-6.11,-31.66,-4.32);
  park(-36.1,5.56,-1.19,'#2b424e');
  ['#243040','#9d3433','#939ca3','#e6e2d4','#2e4d60','#a9afb3','#43555f','#1f2429'].forEach((c,i)=>
    park(-132+i*3.65,10.65+i*1.41,2.77,c,i===2?'jeep':i%3===0?'hatch':'saloon'));
  line('globe',-8,20.3,-36,35.8,9);
  line('topiary',-6,29,-18.5,35,3.2);
  line('bench',-12.5,22.3,-19.5,26,8);
  line('hedge',-41.8,1.93,-73.8,14.7,1.25);
  line('planter',-55,31,-64,39,4);
  part('caution',-30.5,2,1.96);
  part('stop',-80.8,64.7,Math.PI-.72);
  // Kosmos and the side facade of School No. 4, seen from Bogdana Khmelnitskogo.
  model(60236649,{color:'#c3703f',roof:'#83867d',cinema:3,floors:2,floorHeight:4.7});
  model(-406466363,{color:'#e3ded2',roof:'#91948d',school:0,floors:2,floorHeight:4.2});
  model(1130910557,{color:'#e1cfb1',flatRoof:true,floors:3});
  patches.push(['square',[-158,71,-143,79,-115,46,-113,36,-129,30,-148,53]],
    ['pavers',[-147,75,-172,103,-170,105,-144,76]],
    ['pavers',[-188.3,98.4,-156.3,127.4,-153.3,124,-185.7,95.3]]);
  park(-123,78.8,-.72,'#313633','wagon');
  park(-128,84.6,-.72,'#c3c0ba');
  line('fir',-152,69,-157,65,2.7,{height:8});
  line('fir',-139,45,-145,40,3.8,{height:9});
  line('globe',-139,81,-115,54,10);
  line('bench',-140,74,-135,68,6);
  part('kiosk',-124,45,.85);
  part('slide',-123.4,55.8,.8);
  line('tree',-163.7,92.2,-155,82,6.8,{height:10});
  line('tree',-179,131,-196,152,5.5,{height:10});
  line('rail',-174.4,113,-155.7,91.62,2.6,{step:2.7});
  line('rail',-149.7,84.8,-146.5,81.1,2.6,{step:2.54});
  line('rail',-201.3,144,-178.1,117,2.6,{step:2.7});
  // The two corners and the narrow part of Bogdana Khmelnitskogo.
  model(554568475,{color:'#ebcf9f',roof:'#a84339',accent:'#de9374',front:1,shop:'Билайн',balcony:true,ac:true});
  model(554568498,{color:'#efdcaf',roof:'#b3b0a4',accent:'#a0b483',front:5,shop:'ДАМСКОЕ СЧАСТЬЕ',far:true,balcony:true,wrap:0,sideShops:['ЖЕНСКАЯ ОДЕЖДА','ЛОМБАРД','АПТЕКА']});
  model(554568477,{color:'#d9926d',roof:'#a6a6a0',balcony:true});
  model(554568479,{color:'#d6a177',roof:'#978474',balcony:true});
  model(554568497,{color:'#d39a76',roof:'#917b66'});
  {
    // The parking pocket is part of the road, with the light and birch
    // on the pavement side of the stones, not on the asphalt.
    const {put,row,rect}=site(-107.83,149.98,-.596);
    rect('parking',9.36,-7.85,20.71,-2.61);
    rect('pavers',9.12,-10.65,50,-7.84);
    rect('pavers',9.14,4.98,53,7.12);
    rect('puddle',9.8,-5.7,12.7,-2.72);
    put('pole',19.12,-8.19,0);
    put('tree',13.28,-8.42,0,{height:12.4,width:.43});
    put('tree',9.1,-8.34,0,{height:11.2});
    row('tree',22.89,-4.76,47.5,-4.68,6.52,{height:12.13});
    row('bush',21.46,-5.79,31.48,-5.9,1.32);
    row('bush',2.4,-5.12,8.52,-5.18,1.34);
  }
  {
    const {rect,put,row}=site(-146.35,115.76,-.757);
    rect('pavers',16.66,-30,20.3,30);
    rect('pavers',5.04,10.05,19.1,13.3);
    rect('pavers',-19,10.22,-4.62,13.62);
    rect('pavers',20.5,3.8,51,6.02);
    rect('pavers',20.5,-11.16,51,-8.58);
    row('tree',11.77,-28.3,11.02,-8.9,6.2,{height:9});
    row('tree',12.15,16.9,12.36,30.68,5.27,{height:12.6});
    put('tree',17.2,8.82,0,{height:16.5,width:.34});
    put('tree',-11.21,6.49,0,{height:11.61,width:.51});
    put('tree',-11.32,17.41,0,{height:10.73});
    put('tree',-10.31,23.54,0,{height:9.78});
    row('tree',-26.09,15.92,-26.44,36,6.1,{height:11.56});
    put('tree',24.7,3.82,0,{height:9.37,width:.49});
    put('tree',30.4,3.28,0,{height:10.54,width:.42});
    put('tree',36.37,2.95,0,{height:11.05,width:.53});
    put('tree',19.23,-6.69,0,{height:8.22});
    put('lamp',9.82,14.4,-1.57);
    put('lamp',-8.73,15.27,1.57);
  }
  patches.push(
    ['pavers',[-139,132,-128,119,-125,121,-136.9,134.6]],
    ['pavers',[-154,145,-145,135,-122,164,-125,167]],
    ['pavers',[-134,133,-108,103,-106.5,104.5,-132.3,134.2]]);
  park(-92.2,153.3,2.65,'#712839','classic');
  part('speed',-127.1,139.5,-2.22);
  part('streetName',-142,128,-.73,{label:'Б. ХМЕЛЬНИЦКОГО'});
  part('pole',-121,133,.78);
  line('hedge',-119.5,134.2,-100.5,147.2,1.46);
  line('tree',-126.8,141.5,-68,182.5,6.4,{height:11});
  part('tree',-107,142,0,{height:12});
  detailLeninaWest({model,site,part,line,patches,zones});
  detailLeninaClinic({model,site,patches,zones});
  detailLeninaSquare({model,site,grades,stairs});
  detailLeninaChurch({model,site,grades,stairs});
  detailLeninaTrade({model,site,grades,stairs});
  detailRabochiy({model,site,grades,stairs});
  detailLeninaLesnaya({model,site,grades,stairs});
  detailLeninaBasin({model,site,grades,stairs});
  detailLeninaNezhegol({model,site,grades,stairs});
  detailLeninaDairy({model,site,grades,stairs});
  detailLeninaFrunze({model,site,grades,stairs});
  detailLeninaMarket({model,site,grades,stairs});
  detailLeninaBhz({model,site,grades,stairs});
  detailLeninaRing({model,site,grades,stairs});
  detailLeninaMuseum({model,site,grades,stairs});
  detailMuseumExit({model,site,grades,stairs});
  detailLeninaSouth({model,site,grades,stairs});
  detailCoop({model,site,grades,stairs});
  detailRail({model,site,grades,stairs});
  detailRailNorth({model,site,grades});
  detailRailCrossing({model,site,grades,stairs});
  detailRailShops({model,site,grades,stairs});
  detailParkYards({model,site,grades,stairs});
  detailParkSchool({model,site,grades,stairs});
  detailStadium({model,site,grades,stairs});
  detailMichurina({model,site,stairs});
  detailOrchard({model,site,grades,stairs});
  detailMichurinaExit({model,site,grades,stairs});
  detailFrunzeGrill({model,site,grades,stairs});
  detailFrunzeEast({model,site,grades,stairs});
  detailFrunzeMill({model,site,grades,stairs});
  detailMochalina({model,site});
  detailBor({site});
  detailLitvinova({site});
  detailMayResort({site,grades,stairs,model});
  detailBorService({site,grades,model,patches});
  detailTitovka({site,grades,model,patches});
  detailMeadow({site,grades,model,patches});
  detailCarportRow({site,grades,model,patches});
  detailTikhvin({site,grades,model,stairs});
  detailTitovkaWest({site,grades,model,patches,stairs});
  detailPineTrails({site});
  detailPineFork(site,model);
  detailAgrosnab(site,model);
  detailPrichal({site,grades,stairs,model});
  // Wooded verge beyond the railway and lines of poplars by the exit.
  // Leave the actual openings, ballast and triangular islands free.
  patches.push(
    ['wood',[-2372,3749,-2295,3692,-2242,3721,-2254,3777,-2320,3793]],
    ['wood',[-2225,3704,-2094,3673,-2039,3719,-2209,3755]],
    ['wood',[-2154,3855,-2088,3811,-1995,3819,-2005,3934,-2080,3940]],
    ['wood',[-2221,3893,-2197,3948,-2210,3951,-2234,3900]]);
  for(const [x,z,X,Z] of [[-2265,3664,-2220,3745],[-2307,3667,-2262,3754],
      [-2164,3857,-2115,3968],[-2205,3870,-2155,3972]]){
    for(let i=0;i<=15;i++){
      const j=i/15;
      part('tree',x+j*(X-x)+1.2*Math.sin(i*2.7),z+j*(Z-z),0,
        {height:13+i%6,width:.25+.012*(i%5),wild:true});
    }
  }
  part('lamp',-2181,3812,0);
  part('lamp',-2247,3828,0);
  for(const [x,z,X,Z] of [[-2217,3845,-2193,3837],[-2193,3837,-2163,3840],
      [-2163,3840,-2141,3849],[-2141,3849,-2128,3864]]){
    const len=Math.hypot(X-x,Z-z),a=Math.atan2(z-Z,X-x),n=Math.ceil(len/3.2);
    for(let i=0;i<n;i++)part('barrier',x+(X-x)*(i+.5)/n,z+(Z-z)*(i+.5)/n,a,{step:len/n});
  }
  return {buildings,props,patches,zones,grades,stairs,museum:makeMuseumCircle(site),fineGrids:[pineSpurGrid,pineLoopGrid,...pineSouthGrids,...twoRiversGrids,...shishkinaGrids,...pineTrailGrids,...pineForkGrids,agrosnabGrid]};
}

// In this block the even side faces north-west. The two opposite approaches
// are staggered. The zebra is beyond the side street, not across its mouth.
function detailLeninaWest({model,site,patches,zones}){
  // shop fronts: distance from the left edge as viewed from the street,
  // frontage, inscription, cladding, optional entrance treatment.
  const cream='#e7d9b8',ivory='#ece9dd',pink='#dcab9a',straw='#d6c6a1',blue='#356797';
  model(554568500,{floors:2,flatRoof:true,color:'#dddcd0',office26:3});
  model(554568499,{floors:2,roof:'#6082a0',color:'#e4d7c6',shape:'gabled',ridge:1,phoneShop:0,pitch:1.55});
  model(201483105,{floors:2,roof:'#668573',color:'#d2a368',floorHeight:3.37,pizza:true,pitch:2.08});
  model(554568502,{floors:5,color:cream,ends:true,flatRoof:true,plinth:'#aa6757',
    balconyPaint:straw,coat:'ochre',front:3});
  model(554568503,{floors:5,color:ivory,ends:true,flatRoof:true,coat:'rose',balconyPaint:straw,
    front:2,units:{2:[[9,8,'КАРАТ','#d6ae9b','green'],[33,9,'TELE2','#696a64','dark']]}});
  model(554568516,{floors:5,color:cream,roof:blue,ends:true,coat:'blue',balconyPaint:straw,front:1,
    units:{1:[[5,17,'','#8d8053'],[22,18,'','#856e5c']]}});
  model(554568517,{floors:4,color:cream,roof:blue,ends:true,coat:'lemon',balconyPaint:straw,front:1,
    units:{1:[[.9,6.1,'ЖИВЫЕ ЦВЕТЫ','#e5b7a3'],[9,6.7,'У З И','#bda78c','shut'],
      [15.7,6.2,'ДИАГНОСТИКА','#bda78c','shut'],[21.9,9,'ЛАДУШКИ','#d8cbb5'],
      [30.9,5.7,'','#77b368','green'],[50.8,7.3,'СВЕЖЕСТЬ','#d8cfc1','blue'],
      [64.55,10.55,'ВЕСНА','#be886d','display']],2:[[0,13.63,'ВЕСНА','#b58067','curtain']]}});
  model(554568518,{floors:4,color:ivory,roof:'#aaa79b',ends:true,coat:'sand',balconyPaint:straw,front:1,
    units:{1:[[1,6,'ГРАД СТИЛЬ','#b3967a'],[7,6,'ОПТИКА','#adbec1'],
      [13,9.3,'Модный','#674937','high'],[22.3,11.8,'А до Я','#bf9f67']],
      2:[[0,12.5,'СУМКИ • ОДЕЖДА • ОБУВЬ','#c5a77d','side']]}});
  model(554568519,{floors:4,color:ivory,roof:'#aa483b',ends:true,coat:'white',balconyPaint:straw,front:2,
    units:{2:[[15,10.8,'Веста','#b8bcc0','high'],[25.8,10.5,'Миледи','#b8bcc0','high']]}});
  model(554568461,{floors:1,color:'#eae9df',roof:'#3976a3',shape:'gabled',shed32:4,floorHeight:3.76,pitch:2.14});

  model(554568460,{floors:1,color:'#e6b797',roof:blue,ridge:1,pitch:1.55,front:1,stationery:1});
  model(1004879554,{floors:1,roof:'#6c856a',color:'#e4c69d',floorHeight:3.34,ridge:7,shape:'gabled',pitch:1.55,
    front:7,roofBands:[[30.8,'#863d3d'],[54.47,'#45745c'],[Infinity,'#4379a5']],
    units:{7:[[0,15.91,'','#dcc3a2','display'],[15.91,5.08,'Хорошие люди','#d3ac8a','dormer'],
      [20.99,4.87,'Любимый','#edc783','dormer'],[25.86,4.94,'РЕМОНТ','#cebca0','dormer'],
      [30.8,11.29,'МАГАЗИН ДЕТСКИХ ТОВАРОВ','#edcc99'],[42.09,5.13,'СЕМКИ','#d8bc92'],
      [47.22,7.25,'СТАМБУЛ','#e4c99c'],[54.47,13.3,'АПТЕКА','#e3e3da','blue']]}});
  model(554568523,{floors:4,color:cream,ends:true,coat:'mint',balconyPaint:ivory,roof:'#a54d40',front:0,
    units:{0:[[0,8,'АПТЕКА','#eddfc6','green'],[8,7.85,'МИР ОКОН','#d1d8da','high'],
      [15.85,7.18,'МТС','#c3433c'],[23.03,9.3,'','#7d9bb5','blue']]}});
  model(554568524,{floors:4,color:'#e3deb9',ends:true,coat:'pistachio',roof:blue,balconyPaint:ivory,front:0,
    units:{0:[[0,10.26,'ПАРИКМАХЕРСКАЯ','#d0bfa4','high']]}});
  model(554568525,{floors:4,color:cream,ends:true,coat:'jade',roof:'#447963',balconyPaint:ivory,front:0,
    units:{0:[[0,9.86,'АПТЕЧНЫЙ ПУНКТ','#dddeda','green'],[9.86,10.2,'PODIUM','#594846'],
      [20.06,9.7,'RELAX','#cebba6','high']],3:[[4.82,7.7,'АПТЕЧНЫЙ ПУНКТ','#e1e3df','display']]}});
  model(554568513,{floors:1,color:'#ac7656',roof:'#80513c',pitch:1.23});
  model(554568528,{floors:5,color:'#e9e2cd',ends:true,coat:'arcade',flatRoof:true,balconyPaint:cream,front:0,
    units:{0:[[0,10.2,'','#d1bc8a','arcade'],[10.2,12.58,'','#d9c6a9','gable'],
      [22.78,10.7,'','#d7c4a4','arcade'],[33.48,10.64,'','#d7c4a4','gable'],[44.12,10.46,'','#bfb392','arcade']]}});

  const {put,row,point,fence,rect,car}=site(-171.2,142.88,-2.295);
  const poly=(kind,...pts)=>patches.push([kind,pts.flatMap(([u,v])=>point(u,v))]);
  const along=Math.PI/2;
  // No. 26 has a long parallel lay-by. Keep a strip of grass to the footway.
  poly('parking',[7,-4],[10,-7.16],[56,-6.61],[59,-3.3]);
  rect('pavers',3,-21.65,38,-18.48);
  rect('pavers',17,-19,18.55,-6.4);
  rect('pavers',38,-21.39,53.35,-18.6);
  rect('pavers',43,-19,45,-15.08);
  rect('flowers',35.3,-17,40.5,-15);
  rect('flowers',45.8,-18.29,53.4,-16.3);
  rect('pavers',73.5,-17.8,89.86,-13.1);
  rect('pavers',86.63,-33.5,91.51,-14);
  rect('flowers',65,-18.37,72,-15.98);
  rect('parking',53.6,-53,67,-32);
  rect('parking',-3.1,-19.5,3.8,-8);
  car(2.56,-13.4,0,'#868585','hatch');
  car(13.45,-5.84,-along,'#78363b','classic');
  car(34.15,-5.59,-along,'#41494f','wagon');
  car(51.24,-5.45,-along,'#424e58');
  car(59,-40.58,-.34,'#874143','classic');
  car(64.2,-42.9,-.35,'#c6c6c1');
  for(const [w,t] of [[4,-11.2],[8.46,-10.7],[13.84,-10.5],[21.5,-10.5],[22.87,-11.16],[35.3,-10.21]]){
    put('tree',w,t,0,{height:11.2+w%4,width:.43,birch:true});
  }
  put('tree',4.4,-8.6,0,{height:10});
  // School fence, corner of the school yard and the low hedging across it.
  fence('iron',22,17.92,75.2,17.44);
  fence('iron',75.2,17.44,75.38,73.29);
  rect('square',22,23.5,66,34.4);
  row('hedge',27,19.5,67,19,1.3);
  row('bench',37,21,65,21,13);
  rect('pavers',18,15.92,76.45,17.26);
  row('tree',73.34,26.8,73.68,65.35,8.65,{height:6.4,width:.5});
  row('tree',28,42,70,43,9.61,{height:7.7});
  rect('pavers',81.55,13.67,102.4,16.15);
  rect('pavers',94.29,14.2,101.89,41.43);
  rect('pavers',97.41,40,100.63,103);
  rect('parking',83.11,43.89,97.43,92);
  for(const [u,v,c,t] of [[93.8,49.2,'#d7d4ca','jeep'],[93.5,63.4,'#40505c'],[93.7,67.1,'#80434b'],[94.12,71,'#404143']])
    car(u,v,-along+.27,c,t);
  // Matching corner strips, opening to the alley and to Peschany Lane.
  poly('pavers',[100,-15.4],[159,-15.8],[160,-12.39],[100,-12.23]);
  poly('pavers',[173,-16.64],[231.7,-18.7],[232,-12.63],[172.9,-12.52]);
  poly('pavers',[99,13.88],[176.7,11.59],[177.4,15.64],[99,17.42]);
  poly('pavers',[185,11.93],[221,11.52],[221,16.7],[185,16.81]);
  poly('pavers',[234,11.25],[274,10.63],[274,14.88],[234,15.6]);
  rect('pavers',94.44,16,101.97,31);
  row('hedge',108,10.82,123.8,10.18,1.47);
  row('hedge',142.96,9.84,163.91,9.25,1.4);
  row('tree',103.16,-7.8,153.4,-8.63,3.26,{height:12.75,width:.46,birch:true});
  row('tree',174.9,-8.66,202,-9.22,8.91,{height:11.2,width:.49,birch:true});
  row('tree',207.74,-9.13,218.2,-9.34,5.25,{height:13.33,width:.39,birch:true});
  put('tree',202,-9.71,0,{height:9.33,width:.44});
  put('tree',229.44,-9.6,0,{height:13.44,width:.44,pine:true});
  row('tree',127.08,7.43,138.6,7.3,4.52,{height:8.73,width:.46});
  // Kerb parking, not the cars or vans passing through the junction.
  car(108.2,4.62,along+.024,'#81353b');
  car(125.38,4.24,along+.024,'#594e41','jeep');
  car(140.3,3.84,along+.024,'#b3b0a9');
  car(148.7,3.36,along+.024,'#316364','flatbed');
  car(192.15,2.83,along+.012,'#bbc363','hatch');
  car(199.09,2.40,along+.012,'#8a9499','flatbed');
  rect('parking',176,17,185,31.25);
  car(178.01,21.5,Math.PI,'#823935','classic');
  car(177.98,26.8,Math.PI,'#384149','hatch');
  rect('puddle',180,15.8,184.1,18.8);
  rect('parking',221.77,12.08,235.82,33.61);
  rect('puddle',220.99,10.52,231.7,14.6);
  ['#bebdb3','#626367','#3d4448','#a7b3b1','#526376'].forEach((c,i)=>
    car(233.16,16.63+i*2.88,-along,c,i===0?'wagon':'saloon'));
  car(223.36,17.94,along,'#484947','wagon');
  // Six cars in the paved pocket by the walk, alternating their orientation.
  rect('parking',232.81,-14.28,261.93,-5.52);
  rect('pavers',231.84,-20,263,-14.14);
  ['#46454a','#a7b0b8','#4b5357','#4b5155','#4f555c','#242a28'].forEach((c,i)=>
    car(235.22+i*3.03,-11.23,i===0||i===3?.08:Math.PI-.015,c,
        ['saloon','saloon','hatch','hatch','wagon','saloon'][i]));
  put('walkWarning',230.58,-7.56,along);
  put('walkArch',250.92,-27.65,0,{width:5.86});
  rect('pavers',247.24,-43.15,254.86,-16);
  // Mature belts on the two sides of the commemorative walk. The line
  // through the trees follows the mapped path all the way to the monument.
  poly('wood',[8,-40],[51,-35],[51,-63],[84,-60],[87,-110],[22,-110]);
  poly('wood',[111,-33],[168,-37],[176,-102],[114,-107]);
  poly('wood',[205,-34],[240,-39],[243,-176],[213,-172]);
  poly('wood',[262,-44],[351,-39],[343,-145],[262,-170]);
  for(const s of [-1,1]){
    for(let i=0;i<17;i++){
      const u=251.6+i*.04+s*(7.5+Math.cos(i*13.53)*.63),t=-35.6-i*10.4;
      put('tree',u,t,0,{height:11.2+Math.sin(i*17+s)*2.21,width:.49,birch:i%3===0,pine:i%3!==0});
      put('bush',u-s*1.77,t-2.37);
      if(!(i%2))put('globe',u-s*3.23,t+3.46);
    }
    for(const v of [-40,-63,-84,-126,-162,-182])put('seat',251.9+s*4.42,v,s*along);
    for(let i=0;i<12;i++){
      const v=-45-i*12.98;
      put('honour',251.8+s*3.86,v,-s*along,{side:s});
      put('fir',251.7+s*5.77,v-2.85,0,{height:4.3+.68*Math.cos(i*17)});
    }
  }
  rect('pavers',248.04,-208,255.7,-43.1);
  rect('square',237.47,-231.6,266.91,-207.96);
  put('monument',252.2,-221);
  zones.push({name:'Аллея Славы',p:[...point(241,-12.1),...point(262,-12.1),...point(262,-195),...point(241,-195)]});
  zones.push({name:'Вечный огонь',p:[...point(237,-195),...point(267,-195),...point(267,-232),...point(237,-232)]});
  fence('iron',261.75,-38,288.81,-37.76,{paint:'#37608c'});
  fence('iron',261.74,-38.01,261.91,-21.57,{paint:'#37608c'});
  // Vehicle bays of No. 38 are set back behind a break in the pines.
  rect('pavers',264.17,-19.45,307.65,-14.38);
  poly('parking',[279.21,-19.56],[294.02,-19.62],[294.46,-10],[296.52,-5.27],[276.6,-5.56],[279.17,-10]);
  for(const u of [264.4,268.71,272.43,276.8,297.45,304.5])
    put('tree',u,-11.67,0,{pine:true,height:11.89+Math.sin(u*11)*2.25,width:.43});
  rect('parking',308.82,-34.2,318.9,-13.1);
  put('gateHouse',316.9,-19.79);
  fence('iron',309,-18.48,315.16,-18.52,{paint:'#3a5f7c'});
  rect('pavers',319.71,-18.78,343.34,-13.56);
  rect('pavers',346,-17.5,414,-13.3);
  rect('pavers',353,-14.3,356.3,-4.75);
  rect('pavers',398,-14.48,415,-5.04);
  rect('flowers',389,-12.39,397,-10.61);
  row('tree',320,-10.6,340,-10,5.41,{height:11.2,birch:true});
  for(const u of [309,311.52,345.12,349.13,357.21,376,379.48,387.12,395])
    put('tree',u,-9.6+.5*Math.sin(u),0,{birch:u%2>.65,height:10.64+Math.sin(u*11)*1.76});
  car(358.18,-4.12,along-.012,'#8e3744','classic');
  car(364.72,-4.02,-along-.012,'#b4b1a3');
  car(382,-3.96,-along-.014,'#767a7b');
  car(395.77,-3.68,-along-.014,'#babbbe','hatch');
  car(402.91,-3.51,-along-.014,'#843b33','wagon');
  // Остановка «Больница». Kiosk and shelter form one line, with the
  // pedestrian route on the back of the shelter, clear of the crossing.
  put('stop',406.03,-8.59,0,{blue:true});
  put('kiosk',410.68,-8.87,0,{plain:true});
  put('bin',403.28,-8.12);
  rect('pavers',285,11.34,319.7,15.64);
  rect('pavers',334.35,11.19,368.68,15.52);
  rect('pavers',383.79,10.84,418.51,15.46);
  rect('pavers',370.31,5.25,379.56,12.04);
  rect('parking',320.09,14.4,333.78,27.87);
  car(324.08,23.1,Math.PI,'#375282');
  car(327.36,23,Math.PI,'#373f45','wagon');
  car(344.62,3.01,along-.014,'#b9b8b2');
  rect('pavers',389.1,4.32,392.18,11.23);
  row('hedge',287.81,10.16,297,9.86,1.27);
  row('hedge',351,9.28,362.42,9.19,1.31);
  put('seat',376,9.23);
  put('bin',374.45,9.2);
  for(const u of [306,314.5,335.1,349.8,371.61,379.27,383.05,400.72])
    put('tree',u,6.65+.011*(u-304),0,{birch:true,width:.39,height:10.22+1.31*Math.sin(u)});
  rect('parking',418.8,12.18,432.87,29.3);
  ['#cbccc7','#696b6c','#374974'].forEach((c,i)=>car(421.15,15.15+i*3.46,-along,c,i===2?'hatch':'saloon'));
  // No. 33 is recessed by another twelve metres, on a distinct service
  // lane. Its edge and the extra stopping bay use separate kerbs.
  poly('parking',[432.73,12.52],[499.8,13.97],[501.37,24.92],[435.32,23.41]);
  poly('pavers',[437.84,23.35],[494,24.67],[493.88,28.27],[437.89,27.18]);
  fence('iron',445.12,10.79,454.27,10.91);
  car(447.1,13.86,along-.024,'#49685a','classic');
  car(458.24,14.05,along-.024,'#304d6b');
  row('tree',438.35,-14.92,492.84,-14.2,5.96,{pine:true,width:.46,height:14.25});
  row('tree',441.04,-21.19,496.93,-20.4,7.23,{pine:true,width:.48,height:15.7});
  rect('pavers',430.35,-17.78,497.13,-15.42);
  put('walkWarning',437.58,-6.29,-along);
  // Cables to the next support use both ground samples, including on slopes.
  const poles=[[14.41,6.09],[45,6.58],[73.82,6.85],[117.83,6.82],[146.2,5.84],
    [176.33,5.45],[208.46,4.81],[227.06,4.45],[264.87,4.08],[293.94,4.98],[324.78,5.36],
    [357.86,5.64],[386.39,5.97],[412.68,6.64],[424.87,6.45]];
  poles.forEach(([u,t],i)=>put('pole',u,t,Math.PI,{next:poles[i+1]&&point(...poles[i+1])}));
  for(const [u,v,turn] of [[73.87,6.92,-along],[175.22,5.52,-along]])put('priority',u,v,turn);
}


// Separate the frontages from the through carriageway. All dimensions below
// share the frame of the preceding block, including short driveways.
function detailLeninaClinic({model,site,patches,zones}){
  const origin=site(-171.2,142.88,-2.295),{put,point,rect,row,fence,car}=origin;
  const along=Math.PI/2,gray='#d9d4c2';
  const poly=(kind,...pts)=>patches.push([kind,pts.flatMap(([u,v])=>point(u,v))]);
  model(554568530,{floors:5,color:'#e8e4d7',ends:true,coat:'arcade',roof:'#928b7f',pitch:1.04,
    balconyPaint:'#e4ce93',front:3,units:{3:[[0,9.54,'Fashion   студия красоты','#214577','display'],
      [9.56,2.4,'','#214577'],[16.31,7.19,'ФОТО','#d4c5ac','high'],[27.19,7.3,'','#603735','high'],
      [34.49,6.53,'','#778597','high'],[41.02,12.7,'ПРОДУКТЫ','#7488a8','blue']]}});
  model(554568537,{floors:5,color:'#edbea4',flatRoof:true,coat:'peach',ends:true,balconyPaint:'#deded9'});
  model(554568538,{floors:5,color:'#eac0a2',flatRoof:true,coat:'saffron',ends:true,balconyPaint:'#e8e6e3'});
  model(1547542879,{floors:2,flatRoof:true,color:'#dfb796'});
  model(554568547,{floors:1,flatRoof:true,front:0,color:'#ecece6',
    units:{0:[[0,13.85,'АПТЕЧНЫЙ ПУНКТ','#dfdfd7','green']]}});
  model(554568552,{floors:4,color:'#e6d6bc',flatRoof:true,ac:true,civic:true,coat:'clinic'});
  model(554568553,{floors:2,color:'#dddacc',flatRoof:true,civic:true});
  model(554568554,{floors:4,flatRoof:true,color:'#dbc09c',floorHeight:3.47,clinic:3,front:3,ac:true,civic:true,platform:1.24});

  // The straight edge of the wide asphalt pocket is a kerb, including the
  // transition back to the grass. Tall street lights are on the pine side.
  poly('parking',[434.33,4.35],[439.24,9.82],[481.62,10.43],[487.2,4.24]);
  poly('pavers',[437.12,9.73],[484.12,10.36],[484.15,13.5],[437.1,13]);
  fence('lowKerb',438.91,9.93,481.78,10.42);
  fence('lowKerb',434.53,4.85,438.91,9.93);
  fence('lowKerb',481.78,10.42,486.85,5.02);
  put('bin',479.2,14.18);
  rect('parking',493.17,17.81,505.33,40.44);
  rect('parking',496.24,14.91,508.48,22.94);
  rect('pavers',505.23,23.91,559.34,28.28);
  rect('pavers',518.36,12.81,520.44,24.73);
  rect('pavers',544.13,13.33,548.69,24.55);
  rect('pavers',551.71,13.43,559.52,25.72);
  rect('pavers',558.56,14.39,571.07,42.38);
  rect('parking',558.68,15.46,570.86,42.3);
  rect('parking',556.54,34.65,560.26,43.18);
  rect('puddle',566.34,13.84,569.13,23.35);
  car(497.9,25.18,.19,'#9b9f9e','hatch');
  car(505.63,20.61,-along,'#c7c8c0');
  car(505.31,17.33,along-.1,'#a1a7b3','classic');
  car(495.42,34.84,-along-.08,'#b3b0a7');
  car(546.41,19.92,Math.PI,'#e1e2dd','hatch');
  car(559.42,16.72,-along+.04,'#3b434f');
  car(559.61,19.74,-along+.08,'#bcc16c','hatch');
  car(560.08,23.62,Math.PI,'#657585','jeep');
  car(568.02,25.45,-.04,'#6089ac','hatch');
  car(567.22,35.18,-.21,'#49564e','wagon');
  car(559.79,37.42,Math.PI,'#3f4651');
  car(562.18,37.57,Math.PI,'#c5c6bf');
  car(564.61,37.65,Math.PI,'#8e949a');
  for(const u of [482,484.3,488,493,503.47,508.47,514.67,523,529,534,541,553,556])
    put('tree',u,15.45+Math.sin(u*19)*.89,0,{height:11.2+Math.cos(u)*1.79,width:.39,birch:true});
  for(const u of [476,499.6,531.2,564.75,650.18])put('bin',u,12.23);
  put('priority',565.6,7.02,-along);
  put('noParking',565.6,7.02,-along,{low:true});
  put('noParking',589.5,6.78,-along);
  put('noParking',656.58,7.16,-along,{both:true});
  poly('pavers',[572.22,13.58],[645.77,14.23],[645.94,17.56],[572.34,16.62]);
  poly('pavers',[655.02,13.75],[740.28,14.03],[740.31,18.86],[655.02,18.8]);
  for(const u of [581,597,604,621,632,641,684,690,698,712,723])
    put('tree',u,8.4+Math.sin(u)*.86,0,{height:9.96+1.6*Math.cos(u),width:.41,birch:true});
  row('hedge',576.08,8.46,580.19,8.55,1.26);
  row('hedge',623.16,9.68,642.02,9.99,1.28);
  // A line of slender pines and a two-part pedestrian approach. The drive
  // to the gate at the pharmacy has no confirmed through-road beyond it.
  fence('iron',431.01,-20.4,566.52,-22.79);
  fence('iron',582.7,-23,583.01,-33.5);
  fence('iron',594.01,-31,618.37,-31.55);
  rect('pavers',487,-18.48,579.21,-15.58);
  poly('parking',[583.1,-3.35],[584.81,-12.94],[584.82,-29.97],[590.83,-29.97],[591.49,-14],[594.59,-3.59]);
  put('gateHouse',592.79,-30.4);
  fence('iron',584.62,-26.41,591.54,-26.51);
  row('tree',499.64,-11,545.2,-11.47,5.54,{height:13.33,pine:true,width:.42});
  row('tree',501.27,-20.16,548.71,-19.67,7.38,{height:15.16,pine:true,width:.49});
  row('tree',438.78,-8.84,493.48,-9.41,6.01,{height:13.68,pine:true,width:.4});
  poly('pine',[420,-28],[532,-27],[543,-43],[532,-96],[443,-102]);
  rect('pavers',566.43,-20.22,582.65,-16.49);
  poly('sand',[554,-4.75],[560.19,-15.72],[576,-15.79],[570.69,-4.82]);
  car(572.44,-3.22,-along-.037,'#4786b7','classic');
  for(const u of [548,552,560,580.8,599,603,610.22,619.67,631,636,643.49,648.86,657.46,675.58,689,695,702.71])
    put('tree',u,-11.66+2.49*Math.sin(u),0,{pine:!(u%5<1.53),birch:u%5<1.53,height:12.27+Math.sin(u)*2.12,width:.41});
  put('tree',571.66,-13.95,0,{birch:true,height:10.91});
  rect('pine',596.51,-50.21,624.15,-20.81);
  zones.push({name:'Поликлиника · Ленина, 46',p:[...point(626,-5),...point(703,-5),...point(703,-37),...point(626,-37)]});
  put('clinicTerrace',664.84,-19.46,0,{half:37.32,stairs:13.86});
  rect('pavers',647.82,-22.23,680.2,-16.11);
  rect('pavers',664.45,-16.61,667.27,-4.01);
  put('seat',638.15,-18.93,Math.PI);
  put('bin',636.22,-18.94);
  put('seat',689.44,-18.89,Math.PI);
  car(675.81,-2.75,-along-.018,'#516579');
  const poles=[[444,-7.12],[471.5,-7.33],[501,-6.62],[530.4,-6.63],[559.16,-6.44],[590.06,6.79],[622.22,7.03],
    [649.97,7.17],[683.53,7.38],[715.1,7.55]];
  poles.forEach(([u,t],i)=>put('pole',u,t,t>0?Math.PI:0,{next:poles[i+1]&&point(...poles[i+1])}));
}
