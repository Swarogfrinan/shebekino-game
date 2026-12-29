'use strict';

// Observations from October 2013. Footprints and road centre lines are kept
// separately in city-data.js. These are hand modelled details in local metres.
function shebekinoStreetDetails(){
  const props=[],patches=[],zones=[],buildings=new Map();
  function model(id,style){buildings.set(id,style)}
  function part(kind,x,z,a=0,opts={}){props.push({kind,x,z,a,...opts})}
  function park(x,z,a,color,shape='saloon'){
    const [l,w,h]=shape==='hatch'?[3.74,1.64,1.45]:shape==='jeep'?[4.36,1.82,1.72]:
      shape==='wagon'?[4.68,1.8,1.5]:shape==='classic'?[4.15,1.63,1.44]:[4.47,1.76,1.46];
    part('car',x,z,a,{color,shape,l,w,h});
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
    const car=(w,t,turn,color,shape)=>park(...point(w,t),a+turn,color,shape);
    return {point,put,row,rect,fence,car};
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
    car(-12.2,67.1,2.85,'#2d4d47','jeep');
    car(-23.6,67.8,Math.PI/2,'#42726d','classic');
    car(-30.1,67.3,Math.PI/2,'#d7c6a9','classic');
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
  // Wooded verge beyond the railway and lines of poplars by the exit.
  // Leave the actual openings, ballast and triangular islands free.
  patches.push(
    ['wood',[-2372,3749,-2295,3692,-2242,3721,-2254,3777,-2320,3793]],
    ['wood',[-2225,3704,-2094,3673,-2039,3719,-2209,3755]],
    ['wood',[-2154,3855,-2088,3811,-1995,3819,-2005,3934,-2080,3940]],
    ['wood',[-2221,3893,-2197,3948,-2210,3951,-2234,3900]]);
  part('lamp',-2181,3812,0);
  part('lamp',-2247,3828,0);
  for(const [x,z,X,Z] of [[-2217,3845,-2193,3837],[-2193,3837,-2163,3840],
      [-2163,3840,-2141,3849],[-2141,3849,-2128,3864]]){
    const len=Math.hypot(X-x,Z-z),a=Math.atan2(z-Z,X-x),n=Math.ceil(len/3.2);
    for(let i=0;i<n;i++)part('barrier',x+(X-x)*(i+.5)/n,z+(Z-z)*(i+.5)/n,a,{step:len/n});
  }
  return {buildings,props,patches,zones};
}
