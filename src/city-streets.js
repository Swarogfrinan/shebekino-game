'use strict';

// Observations from October 2013. Footprints and road centre lines are kept
// separately in city-data.js. These are hand modelled details in local metres.
function shebekinoStreetDetails(){
  const props=[],patches=[],buildings=new Map();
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
  // Lenina 8–14, the forecourt and the short parking bay on the south side.
  model(554568470,{color:'#bfdbd3',roof:'#457291',front:5,retail:['ДЕНЬГИ СРАЗУ','ДИКСИС'],floors:2});
  model(406466363,{color:'#dfcfb4',roof:'#507f73',lobby:2,lobbyEnd:true,floors:2,ac:true,civic:true});
  model(554568472,{color:'#efd7a7',roof:'#ad4c41',accent:'#e5a078',front:5,shop:'ЭЛСИ',far:true,balcony:true,open:true});
  model(554568474,{color:'#e9d8b2',accent:'#9fb896',roof:'#56816c',balcony:true,open:true});
  model(202426109,{color:'#ddd9cd',bank:0,floors:3,flatRoof:true,ac:true});
  model(554568468,{color:'#e8d59f',accent:'#a6bb9f',roof:'#698996',floors:2,balcony:true});
  model(1349553052,{color:'#e9d7af',accent:'#d8b580',roof:'#896156',front:4,shop:'КОЖА И МЕХА',far:true,balcony:true});
  model(201776873,{color:'#efd490',accent:'#eae7d8',roof:'#805a49',front:2,shop:'ЗОЛОТО  ЧАСЫ',balcony:true});
  model(202426111,{color:'#eccca9',accent:'#d79674',roof:'#866353',front:4,shop:'НОТАРИУС',balcony:true});
  model(201776781,{color:'#e6ab9a',accent:'#f2eade',roof:'#a24b40',front:2,shop:'Акварель',balcony:true,open:true});
  model(201776866,{color:'#e09e86',accent:'#ede0cf',flatRoof:true,ac:true,floors:2});
  model(60236643,{color:'#e7d4a9',roof:'#a14b3f',floors:2,floorHeight:3.85});
  model(60236648,{color:'#edd8a8',roof:'#877a67',floors:3,floorHeight:4.2});
  line('hedge',75,-38,103,-48.5,1.4);
  line('hedge',72,-22,97,-32,1.42);
  line('rail',-7,-11,11,-18,2.7,{step:2.7});
  park(151,-69,-2.8,'#b49d80','hatch');
  park(222,-94,1.92,'#af987e','classic');
  model(202426148,{color:'#eee1ad',roof:'#426886',front:0,block:true,balcony:true,
    retail:['ЕВРОСЕТЬ','АПТЕКА','СТОМАТОЛОГИЯ','САЛОН КРАСОТЫ','МТС','СВЯЗНОЙ','Ригла']});
  model(201776890,{color:'#a6b1b8',front:0,shop:'АЙСБЕРГ',floors:2,flatRoof:true});
  patches.push(['parking',[-4,3.8,-7.3,12.8,-43.1,31.8,-48.3,20.3,-17,6.6]],
    ['pavers',[-7.3,12.8,-6.1,15.2,-41.8,34.9,-43.1,31.8]],
    ['pavers',[-29.7,-9.6,-85.7,11.3,-81.4,18.3,-27.1,-2.8]],
    ['pavers',[-135,2,-103,13,-100,20,-133,7]],
    ['pavers',[-72,62,-69,65,-46,40,-49,37]],
    ['pavers',[-105,99,-101,103,-74,70,-77,67]]);
  park(-10.8,11.1,.42,'#bfc4c8');
  park(-27.6,20.1,.39,'#244882','hatch');
  park(-30.8,21.8,.46,'#464d50');
  park(-34.2,23.5,.51,'#2d4b68','hatch');
  park(-40.1,26.8,.43,'#3f5149','jeep');
  park(-35.6,6.45,-1.19,'#2b424e');
  park(-56.8,16.9,-1.03,'#464546','classic');
  park(-63.7,21.65,-.88,'#c7c6bb');
  ['#243040','#9d3433','#939ca3','#e6e2d4','#2e4d60','#a9afb3','#43555f','#1f2429'].forEach((c,i)=>
    park(-132+i*3.65,10.65+i*1.41,2.77,c,i===2?'jeep':i%3===0?'hatch':'saloon'));
  line('globe',-8,20.3,-36,35.8,9);
  line('topiary',-6,29,-18.5,35,3.2);
  line('bench',-12.5,22.3,-19.5,26,8);
  line('hedge',-41.7,2.7,-73.8,14.7,1.25);
  line('planter',-55,31,-64,39,4);
  part('caution',-30.5,2,-1.18);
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
  line('rail',-174.4,113,-146.5,81.1,2.6,{step:2.7});
  line('rail',-201.3,144,-178.1,117,2.6,{step:2.7});
  // The two corners and the narrow part of Bogdana Khmelnitskogo.
  model(554568475,{color:'#ebcf9f',roof:'#a84339',accent:'#de9374',front:1,shop:'Билайн',balcony:true,ac:true});
  model(554568498,{color:'#efdcaf',roof:'#b3b0a4',accent:'#a0b483',front:5,shop:'ДАМСКОЕ СЧАСТЬЕ',far:true,balcony:true,wrap:0,sideShops:['ЖЕНСКАЯ ОДЕЖДА','ЛОМБАРД','АПТЕКА']});
  model(554568477,{color:'#d9926d',roof:'#a6a6a0',balcony:true});
  model(554568479,{color:'#d6a177',roof:'#978474',balcony:true});
  model(554568497,{color:'#d39a76',roof:'#917b66'});
  patches.push(['parking',[-98.8,152.4,-95.7,147.2,-86.5,153.4,-89.5,158.6]],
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
  return {buildings,props,patches};
}
