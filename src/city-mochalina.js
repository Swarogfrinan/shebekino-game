'use strict';

// Frunze continues west at the clock pavilion. The two turns at the forest
// are staggered. Right is downhill towards Lesnaya, left is the narrow track.
function detailMochalina({model,site}){
  const A=Math.PI/2,street=site(-952.63,2043.49,-2.972894656329236);
  const {car,poly,rect}=street;
  const chalk='#deddd1',slate='#827e71',pale='#b5b3a5',tile='#905a48',navy='#264e88';
  // id, front wall, surface, wall paint, roof, street openings, ridge wall,
  // roof rise, optional individual treatment. Hipped roofs follow the front.
  const fronts=[
    [-302,0,'brick','#b46244',slate,0,1,1.98,{garage:'#74797c',attic:true,highBrick:true}],
    [-303,0,'board','#754d3b','#6c6455',2,1,1.83,{wood:true}],
    [-333,0,'board','#abd5cc','#789999',3,null,1.96],
    [-304,3,'brick','#8eafbe','#726355',3,null,1.97],
    [-305,2,'brick','#88adb3',slate,4,0,2.13,{trim:'#d6e5dd'}],
    [-306,0,'brick',chalk,'#736d61',3,1,2.11,{idPlate:52,vents:true,layout:[-.32,-.094,.235],wide:true}],
    [-343,3,'brick','#acc0b6','#567d79',4,0,2.03,{bay:true,floors:2}],
    [-344,0,'brick','#a6927b',slate,0,0,.62],
    [-307,2,'brick','#ae6242','#81473a',0,2,.29,{garage:'#9b4032',flatRoof:true}],
    [-308,5,'plaster',chalk,pale,4,5,1.99,{idPlate:54,band:'#536983'}],
    [1178097842,3,'brick','#438764',slate,3,null,1.88,{idPlate:56,trim:chalk,relief:true}],
    [-309,3,'plaster','#c8bda2',slate,5,null,2.11,{trim:'#60927f',layout:[-.385,-.261,-.065,.064,.276]}],
    [-310,4,'brick','#d7d2c4',slate,4,null,2.27,{idPlate:60,base:'#974d35'}],
    [-338,0,'board','#a26940','#796a61',0,1,1.45,{garage:'#a26130'}],
    [-311,2,'brick',chalk,slate,4,3,2.13,{layout:[-.32,-.13,.061,.291],attic:true}],
    [-312,5,'plaster','#e0ded1','#827e77',2,1,1.65,{band:'#467895',attic:true}],
    [-313,1,'brick','#a35835','#835443',1,1,.39,{flatRoof:true}],
    [-314,0,'plaster','#b9ac9c','#887868',3,null,1.17],
    [-334,0,'board','#dec7ac','#aaa99f',4,0,2.24,{trim:'#995b54',layout:[-.18,.016,.164,.364],
      portico:true,base:'#774234',floorHeight:3.18}],
    [-335,0,'board','#a67566','#81615a',0,0,.69,{garage:'#8f4844'}],
    [-315,0,'board','#e3c88a',slate,3,null,1.82,{trim:'#ad765e',base:'#87513d'}],
    [-345,0,'board','#dbbd8c',slate,0,null,1.52,{garage:'#af6654',wicket:true}],
    [-346,0,'brick','#689784',slate,2,null,1.56,{trim:'#beb8a2'}],
    [-331,0,'plaster','#d9ad91','#845363',2,null,2.55,{dormer:true,triangle:true,layout:[-.237,.236],noChimney:true}],
    [-352,3,'plaster','#e5d7b8','#955764',0,2,1.69,{garage:'#83433e',triangle:true}],
    [-353,2,'brick','#b96a48','#4d6954',2,null,1.74,{floorHeight:2.61,noChimney:true}],
    [-354,0,'plaster','#e5d6a3','#905a58',3,null,2.24,{portico:true,trim:'#cdaf9b',layout:[-.112,.119,.342],base:'#b0aa9b',floorHeight:3.06}],
    [-355,3,'brick','#b06742','#625453',3,null,2.69,{floors:2,trim:'#dcb793'}],
    [-356,4,'brick','#dfc07d','#8c4840',6,null,2.84,{floors:2,trim:'#eee4d6'}],
    [-357,3,'board','#dabf9a','#797467',0,2,1.37,{garage:'#8f5b50'}],
    [-316,2,'plaster','#e6e5df',slate,3,null,1.88],
    [-317,0,'brick','#447553',slate,4,null,2.22,{trim:'#e4e6d9',layout:[-.385,-.122,.094,.319],
      relief:true,dish:true}],
    [-347,2,'brick','#bab9a4','#9d8c79',0,2,.22,{flatRoof:true,garage:'#25815e'}],
    [-348,0,'brick','#a4917b','#886f56',0,0,.22,{flatRoof:true,garage:'#4a827c'}],
    [-318,0,'brick','#43745a','#965473',3,1,2.13,{relief:true,work:true}],
    [-349,5,'board','#d4c194','#995779',1,5,1.23],
    [-339,0,'brick','#d4d4c7','#638370',0,1,1.4,{garage:'#498678'}],
    [-319,3,'plaster','#b0c6d9',tile,3,null,1.88,{trim:'#ebeae3',relief:true}],
    [-337,0,'board',chalk,'#bbc0c6',0,1,1.33,{garage:navy}],
    [-320,1,'brick','#58a4a4','#797d77',4,null,2.13,{trim:'#e1e3d8',relief:true,side:'#a4583e'}],
    [-321,3,'board','#bdd5be','#49724e',5,4,2.35,{band:'#6c818a',broad:true}],
    [-340,0,'brick','#ccc5b3','#787874',2,1,2.07,{floors:2}],
    [-322,0,'board','#7b8d95','#9e9c91',4,null,1.97,{trim:'#dbdfe0',side:'#9d6044'}],
    [-341,0,'board','#e6e1d8','#a3a29d',0,1,1.42,{garage:'#275346'}],
    [-323,3,'plaster','#acd1cb','#985031',3,null,1.95,{trim:'#e0d9c8'}],
    [-324,0,'board','#dfd8c4',pale,5,0,2.35,{band:'#ccc4b1'}],
    [-350,2,'brick','#bc9276','#836b5a',0,2,.9],
    [-325,0,'plaster','#cbc1ab','#68454b',5,null,2.53,{trim:'#a18b71',dormer:true,slit:true}],
    [-351,0,'board','#afa494','#76565c',0,0,.62,{garage:'#454242'}],
    [-326,2,'brick','#ab5e39','#928d79',4,null,2.09,{trim:'#efe7da',relief:true}],
    [-336,0,'brick','#a1593a',slate,0,1,1.41,{garage:'#3986a6',panels:true}],
    [-327,0,'board','#c7d2aa','#85636a',4,1,2.21,{attic:true}],
    [-328,0,'plaster','#dbd0b1','#4183aa',3,1,2.25,{band:'#d9ddd9',attic:true}],
    [-329,5,'brick','#ab674b',slate,3,null,2.11],
    [-330,1,'board','#77695a',slate,0,2,1.34,{wood:true}],
    [-342,0,'board','#9e5339','#bfc1b6',0,1,1.43,{garage:'#9f5139'}],
    [-332,0,'brick','#ba5e43','#396d56',2,1,3.98,{verandah:true,floorHeight:3.09}]
  ];
  for(const [id,front,moch,color,roof,bays,ridge,pitch,opt] of fronts){
    const f=streetFront(site,id,front),floors=opt?.floors||1;
    model(id,{id,front,moch,color,roof,bays,pitch,ridge:ridge??front,
      shape:ridge==null?'hipped':'gabled',sill:f.point(f.length/2,0),floors,
      floorHeight:opt?.garage?2.36:bays?2.82:2.06,noChimney:!bays||!!opt?.verandah,...opt});
  }

  // The repeated concrete slabs stop short of the lane down to Lesnaya.
  // Areas of wheel wear occupy the remaining verge. None links two plots.
  poly('gravel',[25.1,3.09],[32.16,3.08],[34.36,9.44],[34.79,14.61],[24.8,14.21],[24.34,9.22]);
  rect('gravel',27.54,-11.76,35.63,-3.02);
  rect('gravel',75.59,2.87,81.29,11.24);
  rect('gravel',117.27,-12.91,122.99,-3.29);
  rect('gravel',121.7,2.83,134.25,5.91);
  rect('gravel',132.33,-5.76,137.63,-2.96);
  rect('gravel',139.14,2.93,146.47,6.18);
  poly('gravel',[188.38,3.01],[214.09,2.95],[216.93,5.92],[196.13,5.88],[195.38,10.22],[188.96,9.93]);
  rect('gravel',316.47,-11.31,322.5,-3.72);
  for(const [u,v,w,h] of [[48,9.31,3.5,2.19],[44.22,-9.86,3.12,2.32],[61,-9.69,3.1,2],
      [89.79,9.64,4,2.67],[114.66,-10.54,4.38,3.12],[173.1,8.94,3.36,2.71],
      [233.6,8.96,4.17,3.74],[251,-9.67,4.07,3.14],[276,-9.14,3.4,2.34],
      [286,-10.73,3.46,3.9],[287.31,8.37,3.57,2.16]]){
    const d=Math.sign(v);
    rect('gravel',u-w/2,v-d*h*.5,u+w/2,v+d*h*.5);
    for(const delta of [-.816,.816])
      rect('gravel',u+delta-.233,v-d*h*.5,u+delta+.234,d*2.88);
  }
  for(const [u,v] of [[346.25,-5.31],[345.17,-6.39],[347.12,-4.52],[345.85,-10.12]]){
    poly('puddle',[u-.63,v-.17],[u-.3,v-.55],[u+.27,v-.47],[u+.39,v+.28],[u-.02,v+.36],[u-.47,v+.24]);
  }
  // Park only the vehicles seen off the carriageway. The dark blue car
  // adjacent to the tipper has changed position between the two frames.
  car(31.62,-9.097,Math.PI+.049,'#b5b1aa');
  car(78.09,9.296,.035,'#9b3933','classicRack');
  car(119.91,-10.24,Math.PI-.111,'#21272c');
  car(126.31,4.672,A-.09,'#bdbdc0','hatch');
  car(134.87,-4.64,-A-.083,'#343842');
  car(142.73,4.86,A-.062,'#2d3b44','hatch');
  car(191.91,8.925,-.045,'#262c32','wagon',{roofRails:true});
  car(205.13,4.637,A-.018,'#dedcd0','tipper');
  car(319.44,-8.86,Math.PI-.119,'#dddad1','classic');
  addMochalinaFences(street);
  addMochalinaVerge(street);
}


// The position of a gate is independent of the nearest front door. Angle
// each strip towards the street so its fittings and number face the pavement.
function addMochalinaFences({put,fence}){
  const pine='#31604d',navy='#264e88',sage='#55715b',jade='#2b7856',lagoon='#387d80',
    gray='#948f84',oak='#766759',clay='#9a4332',blue='#366292',ruby='#89453c',
    chalk='#deddd1',graphite='#474846',milk='#aba797';
  const span=(l,v,r,z,s,c,h,extra)=>{
    const pts=v>0?[r,z,l,v]:[l,v,r,z];
    const opts={style:s,color:c,h,fenceWidth:s==='iron'?.072:s==='brick'?.207:.124,...extra};
    if(s==='gate'||s==='medallion'||s==='square'||s==='scallop'||s==='forge')
      put('moWall',(l+r)/2,(v+z)/2,Math.atan2(pts[1]-pts[3],pts[2]-pts[0]),{step:Math.hypot(l-r,v-z),...opts});
    else fence('moWall',...pts,opts);
  };
  const chain=(u,v,parts)=>{
    for(const [end,style,color,h,z=v,extra] of parts){
      span(u,v,end,z,style,color,h,extra);u=end;v=z;
    }
  };
  // Southern row. The white fence around the corner is built on Lenina.
  chain(25.46,-7.21,[[25.54,'sheet','#aed0d4',1.72,-10.97],[27.86,'sheet',blue,1.71]]);
  chain(34.84,-10.33,[[48.75,'wood','#807f76',1.26,-9.8],[60.43,'arc','#74b1a1',.98,-10.14],
    [62.98,'gate',pine,1.75,-10.26,{mail:'#8a917d'}],[65.59,'gate',sage,1.78],
    [71.69,'sheet','#837975',1.55,-10.11],[85.43,'diamond','#7c8b7b',1.08,-10.13],
    [88.1,'sheet',gray,1.77,-11.09],[91.14,'gate',lagoon,1.84],[93.75,'sheet',milk,1.68],
    [97.28,'gate',lagoon,1.71,-11.27,{mail:'#819083'}],[102.53,'sheet',milk,1.76,-11.39]]);
  chain(113.59,-11.58,[[117.31,'gate',clay,1.84,-11.51,{address:-306,plate:'52',towers:true}]]);
  chain(121.71,-11.9,[[123.94,'sheet',gray,1.73,-11.53]]);
  chain(123.83,-9.42,[[134.19,'precast',milk,.93,-9.53]]);
  chain(134.26,-11.66,[[135.75,'gate','#285041',1.87],[141.12,'gate',pine,1.92,-11.87,{white:true}],
    [144.21,'sheet',sage,1.8]]);
  chain(154.17,-10.77,[[156.83,'gate',jade,1.72,-12.22],[157.15,'sheet',gray,1.68,-13.21]]);
  span(154.1,-11.56,154.18,-10.71,'sheet',jade,1.68);
  chain(175.16,-12.05,[[180.14,'gate',pine,1.92,-12.22,{white:true}],[181.41,'sheet',chalk,1.64]]);
  chain(181.23,-10.03,[[193.18,'precast','#94897d',1.09,-10.66]]);
  chain(193.23,-12.34,[[195.36,'gate',gray,1.68],[198.67,'gate','#628993',1.77,-12.48,{panel:true}],
    [201.47,'gate','#a46035',1.88],[202.15,'sheet',pine,1.92]]);
  chain(215.29,-12.26,[[221.32,'gate',gray,1.86,-12.12],[226.39,'sheet','#92928a',1.87,-11.76]]);
  chain(226.51,-11.14,[[235.25,'diamond','#687c7e',1.12,-10.96],[237.83,'sheet',oak,1.9,-11.74],
    [239.29,'gate','#53769a',1.91],[253.93,'sheet','#818381',1.96,-11.23],
    [258.48,'sheet','#826d61',1.82,-11.5],[262.76,'medallion','#9a9b97',1.86,-11.6],
    [264.17,'medallion','#8f8e89',1.86,-11.57]]);
  span(254.28,-11.37,254.17,-12.65,'sheet',gray,1.74);
  chain(264.27,-10.96,[[275.52,'iron','#743932',.71,-10.79]]);
  chain(280.18,-12.33,[[284.64,'gate','#813539',1.75,-12.18],[287.52,'sheet','#7b3934',1.7,-12.1]]);
  chain(286.45,-10.77,[[306.51,'brick','#b07c46',1.02,-10.12,{mail:blue}],
    [311.46,'wood','#669789',1.01,-9.28]]);
  chain(311.46,-9.28,[[316.67,'wood','#548877',1.17,-9.79],[317.75,'sheet',pine,1.9,-11.29],
    [321.52,'gate',pine,1.87],[331.22,'sheet',pine,1.93,-11.23],[340.92,'wood','#807a6d',1.7,-13.2]]);
  chain(350.05,-10.46,[[355.74,'stucco','#ca997d',2.13,-9.93],[360.67,'gate',ruby,1.91,-9.76],
    [369.58,'stucco','#ca997d',2.14,-10.51],[369.17,'stucco','#cc9d7f',2.11,-23.09]]);
  const wine='#7c343b',caps={pilaster:true};
  chain(369.17,-23.09,[[373.97,'sheet',wine,1.96,-23.11,caps],[376.48,'sheet',wine,1.96,-23.15,caps],
    [380.36,'gate',wine,1.93,-23.18,caps],[381.44,'gate',wine,1.95,-23.15,caps],
    [384.27,'sheet',wine,1.99,-23.22,caps],[384.38,'sheet',wine,1.97,-16.71,caps],
    [388.49,'sheet',wine,1.96,-15.99,caps],[395.1,'sheet',wine,1.96,-18.54,caps],
    [396.37,'gate',wine,1.93,-19.05,caps],[400.08,'gate',wine,1.96,-21.24,caps],
    [405.92,'stucco','#ded5bb',1.97,-25.71,{stripe:true}],[410.81,'stucco','#dfd8c6',1.98,-30.68,{stripe:true}],
    [410.3,'stucco','#d9d3c3',1.95,-44.71,{stripe:true}]]);
  span(350.09,-10.47,349.26,-36.11,'stucco','#ca997d',2.1);
  // Northern row, including a low rail beside the kiosk and the return
  // around the corner property. The lane to Lesnaya stays open.
  span(17.83,9.36,18.77,9.54,'iron',graphite,.78);
  span(18.77,9.54,22.64,11.86,'iron',graphite,.78);
  span(22.64,11.86,23.14,12.98,'iron',graphite,.78);
  span(28.43,15.96,34.02,14.53,'gate',blue,1.96);
  span(34.02,14.53,34.14,8.94,'sheet',blue,1.05);
  chain(34.14,8.94,[[45.73,'precast',milk,1.07,8.78],[50.71,'sheet',gray,1.74,9.75],
    [53.72,'gate','#547c9a',1.75],[56.01,'sheet',gray,1.65]]);
  chain(52.15,8.94,[[58.64,'wood','#4e8497',1.03,8.65],[68.76,'wood','#65554a',.9,8.76]]);
  chain(68.78,10.36,[[70.06,'gate',jade,1.95,10.26],[75.59,'gate','#267658',1.94,10.31]]);
  chain(90.51,10.42,[[93.5,'gate',sage,1.77,10.56],[97.34,'gate',blue,1.73,10.91]]);
  chain(97.13,8.81,[[107.92,'wood','#356396',.88,8.88],[108.24,'wood',blue,.85,10.41],
    [109.16,'gate',navy,1.91],[116.94,'sheet',navy,1.92,10.52],[118.24,'sheet',gray,1.89]]);
  chain(131.82,10.53,[[134.12,'sheet',lagoon,1.68,10.23],[137.81,'gate','#82a299',1.93,10.11,{panel:true}]]);
  chain(151.31,9.88,[[157.21,'gate',pine,1.84,10.45,{white:true}],
    [157.91,'sheet',pine,1.85],[157.97,'sheet',pine,1.81,11.37]]);
  chain(170.61,11.08,[[176.68,'gate',pine,1.86,10.58],[178.01,'sheet',gray,1.67]]);
  chain(186.31,11.58,[[190.25,'sheet','#28534a',1.87,11.86],[193.96,'gate','#245744',1.89,12.12,{white:true}],
    [197.59,'sheet',pine,1.78,10.75]]);
  chain(197.64,9.17,[[205.88,'precast','#817c70',1.05,9.24],[215.82,'wood','#7f8981',.88,9.26]]);
  chain(216.82,9.11,[[227.04,'iron','#49463b',.84,8.85]]);
  span(227.06,8.85,227.16,11.01,'iron','#49463b',.82);
  chain(227.34,11.11,[[231.83,'forge','#41403e',2.04,11.16],[236.84,'sheet',gray,1.73,10.97],
    [238.27,'sheet',gray,1.69]]);
  chain(237.13,8.78,[[250.6,'arc','#74a6bc',.96,8.65,{contrast:true}]]);
  chain(250.91,10.47,[[253.91,'square','#3f85aa',1.86,10.34],[257.98,'square','#3f85aa',1.87]]);
  chain(258.11,8.28,[[268.96,'wood',pine,.92,8.36],[270.23,'sheet',pine,1.79,9.44],
    [277.67,'sheet','#276860',1.77,9.47]]);
  chain(278.88,8.32,[[290.33,'wood','#2a5791',.93,8.53,{contrast:true}],
    [295.28,'sheet',navy,1.84,8.96],[298.1,'gate',blue,1.77,9.25]]);
  chain(298.22,8.87,[[313.91,'sheet','#95968f',1.75,8.62],[318.73,'sheet','#868581',1.78,10.28]]);
  span(318.71,10.22,321.86,25.9,'sheet','#898781',1.81);
  span(377.61,6.49,377.92,29.24,'sheet',pine,2.1);
  chain(377.61,6.49,[[387.21,'sheet',pine,1.93,5.51,{plinth:true}],
    [388.72,'gate',pine,1.95,5.38],[389.97,'gate',pine,1.95,5.28,{mail:navy,tab:true}],
    [393.81,'gate',pine,1.94,5.01],[397.66,'sheet',pine,1.96,4.76,{plinth:true}]]);
  span(397.66,4.76,398.07,30.57,'sheet',pine,1.94,{plinth:true});
}


function addMochalinaVerge({put,point,rect,row}){
  const A=Math.PI/2;
  put('giveWay',10.18,-4.36,A);
  const left=[[9.57,-6.8],[45.87,-4.39],[84.25,-4.68],[112.7,-9.6],
    [142.27,-5.06],[175.19,-4.82],[208.47,-5.04],[239.67,-4.89],[274.92,-4.49],
    [309.5,-4.51],[341.41,-6.74],[370.63,-11.04],[405,-20.18]],
    right=[[49.26,8.61],[69.35,8.09],[103.03,8.1],[141.11,9.27],[173.1,10.36],
      [214.43,8.16],[249.49,9.76],[288.54,8.88],[321.28,13.07],[340.62,13.09]];
  for(const [side,poles] of [left,right].entries())for(const [i,[u,v]] of poles.entries()){
    if(!side&&!i)continue;
    const pair=poles[i+1];
    if(!side&&!pair)continue; // first street light of the woodland run
    put('moPost',u,v,side?Math.PI:0,{next:pair&&point(...pair),lit:!side&&i!==3,
      brace:i===10||side&&i===5,sign:!side&&i===10});
  }
  for(const [u,v,U,V] of [[45.87,-4.39,49.26,8.61],[84.25,-4.68,69.35,8.09],
    [142.27,-5.06,141.11,9.27],[175.19,-4.82,173.1,10.36],[239.67,-4.89,249.49,9.76],
    [341.41,-6.74,340.62,13.09]]){
    put('moSpan',u,v,0,{next:point(U,V)});
  }
  // Old fruit trees, clipped privet, grape trellis and autumn gardens. The
  // centre of this run is relatively open, so the forest is visible ahead.
  for(const [x,z,h] of [[38.3,-10.51,4.42],[43.38,-8.66,4.29],[49.23,-4.7,5.63],
    [56.94,-4.4,4.92],[80.52,-9.38,4.16],[86.36,-9.46,3.98],[86.2,8.73,3.83],
    [97.71,7.8,3.64],[121.97,-9.39,4.31],[129.13,-4.47,3],
    [125.33,8.66,2.77],[136.16,8.42,3.38],[136.61,-9.63,5.9],[141.72,-9.35,5.59],
    [162.83,-5.28,5.28],[167.09,9.43,2.78],[196.1,8.5,4.81],[222.04,-5.16,4.68],
    [226.89,-4.98,3.74],[228.21,-10.7,4.48],[235.83,-6.06,5.38],[245.13,-5.27,5.68],
    [246.26,7.94,3.87],[276.96,9.09,4.73],[293.47,8.54,3.69],
    [306.55,-8.87,5.56],[309.76,-8.64,6.11],[333.82,10.28,3.41],[342.49,-13.1,5.72],
    [357.34,-8.72,7.89],[355.82,-8.56,6.43],[371.17,-9.47,5.64]]){
    put('tree',x,z,.04,{height:h,width:.72,wild:true,birch:x===357.34||x===355.82});
  }
  for(const [u,v,U,V,h] of [[57.7,7.9,68.59,7.76,.81],[70.7,-8.95,76.45,-8.94,.76],
    [102.78,-10.94,112.76,-10.73,.92],[123.29,8.68,128.39,8.85,.56],[139.27,8.45,149.11,8.71,.66],
    [158.12,-10.24,173.71,-10.93,.7],[158.63,10.67,166.62,10.28,.6],[201.9,-11.18,213.26,-10.81,.69],
    [218.26,9.84,226.41,9.86,.67],[263.81,-4.45,272.18,-4.45,.95],[279.31,7.47,287.25,7.73,.72]]){
    row('hedge',u,v,U,V,.924,{height:h,radius:.649});
  }
  for(const [u,v,U,V,h] of [[38.94,9.32,41.23,9.25,1.51],[60.31,-8.21,62.15,-8.65,1.37],
    [83.59,-8.24,85.73,-8.61,1.51],[102.11,8.11,105.58,8,1.37],[160.3,9.11,162.04,9.27,1.05],
    [203.86,-10.07,207.02,-10.73,1.43],[221.34,-10.8,225.38,-10.43,1.36],
    [235.44,-11.6,238.4,-12,1.92],[245.26,-10.65,253.68,-10.35,2.78],
    [294.32,7.77,296.25,7.81,1.85],[303.67,-8.21,306.49,-8.42,2],
    [332.8,6.91,351.81,7.09,1.21],[339.04,9.12,362.02,6.74,1.7],[367.05,5.62,374.19,7.87,1.25]]){
    row('bush',u,v,U,V,1.96,{wild:true,height:h});
  }
  for(const [u,v,w,t] of [[62.53,7.93,9.22,0],[149.5,-10.39,6.74,1],[165.55,-10.67,9.12,1],
    [161.75,8.68,6.61,2],[205.36,-10.43,7.49,1],[231.64,-11.21,3.8,1]]){
    rect('flowers',u-w/2,v-.32,u+w/2,v+.32);
    put('moBlooms',u,v,0,{w,t});
  }
  for(const [u,v,c,r] of [[37.98,-4.57,'#c7b599',1.26],[82.23,8.69,'#b67b4c',1.47],
    [161.37,-4.61,'#beb099',1.14],[163.8,-4.81,'#766853',1.19],[275.68,7.87,'#d7cdb3',.96],
    [323.73,-8.04,'#c9b698',1.48]]){
    put('moSand',u,v,0,{color:c,r});
  }
  put('moPallet',283.17,-9.51,-.14,{step:3.58,fenceWidth:1.55});
  put('moGrapes',155.44,-10.38,.22);
  put('moBox',124.72,-8.07,.124,{step:.72,fenceWidth:.47});
  put('moPlanks',197.35,5.03,.22);
  put('moStacks',181.14,8.61,-.13);
  put('moScaffold',84.93,10.28,Math.PI+.188,{step:6.41,fenceWidth:.96});
}

function paintMochalinaPath(ctx,s,line){
  const slab=s.id===-131,h=s.width*.47,pitch=slab?.766:.247;
  ctx.save();
  ctx.lineCap='butt';
  const w=Math.min(1,Math.max(0,(s.atStart-138)/50));
  if(slab){
    line(s.x,s.z,s.X,s.Z,s.width,'#b3af9f');
    line(s.x,s.z,s.X,s.Z,.077+.082*(1-w),w>.55?'#958e80':'#707044');
  }
  for(let t=(pitch-s.atStart%pitch)%pitch;t<s.d;t+=pitch){
    const x=s.x+t*s.dx,z=s.z+t*s.dz;
    const grout=(a,b,k)=>line(x+s.dz*a,z-s.dx*a,x+s.dz*b,z-s.dx*b,k,slab?'#6c634e9b':'#41352750');
    if(slab){
      grout(-h,-.05,.045);
      grout(.044,h,.033);
    }else if(Math.round((s.atStart+t)/pitch)%2===0)grout(-h,h,.025);
  }
  if(!slab){
    for(let i=-2;i<=2;i++){
      const d=i*h/3;
      line(s.x+s.dz*d,s.z-s.dx*d,s.X+s.dz*d,s.Z-s.dx*d,.018,'#635a4c73');
    }
  }
  ctx.restore();
}




// Offset the window surrounds from the real wall. The thicker band across
// the bottom hides the changing depth of foundations on the forest slope.
function drawMochalinaFace(B,F,i,L,H,bottom,q,m,peak){
  const front=i===m.front,R=L/2,T=m.trim||'#e4e0d1',white='#e5e3d8',glass='#334749';
  const {p,box,plane,disk,s}=F,wall=front?m.color:m.side||m.color;
  const rod=(u,y,v,x,h,t,w,c)=>B.rod(p(u,y,v),p(x,h,t),w,c,5);
  plane(0,bottom,.04,L,.47-bottom,m.base||'#7c7065','',s*.84);
  if(!q)return true;
  if(q>1&&(m.moch!=='plaster'||m.side&&!front)){
    const tex=m.moch==='brick'||m.side&&!front?'whitewash':'sidings',
      n=Math.max(1,Math.round((H-.47)/.97)),w=L/Math.max(1,Math.round(L/3.01)),h=(H-.47)/n;
    for(let x=-R+w/2;x<R;x+=w)for(let k=0;k<n;k++)plane(x,.47+k*h,.009,w,h,wall,tex);
  }else if(!front&&m.side)plane(0,.47,.008,L,H-.47,wall);
  if(m.verandah){drawBorCottage(B,F,i,L,H,m,q,peak);return true}
  if(m.band){
    plane(0,H-.34,.038,L,.27,m.band);
    plane(0,.49,.038,L,.16,m.band);
    if(q>1)for(let j=0;j<3;j++)plane(0,H-.36-j*.062,.04,L,.027,m.band);
  }
  if(m.trim&&L>1.92){
    for(const d of [-1,1])plane(d*(R-.152),.47,.051,.303,H-.54,T);
    if(front&&(m.portico||m.id===-309))for(const x of (m.portico?[-.274,.096,.264]:[-.171,.15,.41])){
      plane(L*x,.47,.058,.332,H-.56,T);
      if(q>1)box(L*x,.48,.082,.052,H-.65,.05,white);
    }
    if(m.relief&&q>1)for(let j=0;j<Math.floor((H-.62)/.28);j++)
      for(const d of [-1,1])plane(d*(R-.338),.48+j*.28,.062,.105,.13,T);
  }
  if(front&&m.garage){
    const W=Math.min(L-.48,m.highBrick?3.41:3.04),t=H-.39;
    plane(0,.02,.113,W+.18,t+.1,'#362f29');
    plane(0,.07,.131,W,t-.08,m.garage,m.panels?'':'fluted');
    if(q>1){
      for(const y of [.13,t-.08])box(0,y,.147,W,.06,.076,m.garage);
      for(const d of [-1,1]){
        for(const u of [.012,W*.5-.036])box(d*u,.07,.168,.052,t-.1,.076,m.garage);
        for(const y of [.27,t*.49,t-.31])box(d*(W*.5-.006),y,.161,.064,.167,.089,'#59564f');
        if(m.panels)for(const y of [.21,t*.52]){
          plane(d*W*.25,y,.177,W*.425,t*.387,white);
          plane(d*W*.25,y+.043,.185,W*.394,t*.346,m.garage);
        }
      }
      box(0,.08,.19,.018,t-.1,.021,'#463633');
      box(.074,.92,.198,.064,.111,.044,'#4e4b46');
      if(m.wicket)box(-W*.333,.09,.196,.035,1.94,.054,'#6a4330');
    }
    if(m.highBrick){
      box(0,t+.111,.219,W+.56,.09,.86,'#605855');
      if(q>1)for(const d of [-1,1])rod(d*.5*W,t-.26,.04,d*.5*W,t+.09,.61,.029,'#42433f');
    }
  }
  const bays=front?m.bays:m.bays&&L>=5.4&&m.id!==-313?Math.max(1,Math.floor(L/4)):0;
  const sill=m.wood?.92:1.04,wh=m.highBrick?1.12:m.wood?1.18:m.wide?1.53:1.47;
  for(let k=0;k<m.floors&&bays;k++){
    const y=sill+k*m.floorHeight;
    for(let j=0;j<bays;j++){
      const x=front&&m.layout?m.layout[j]*L:L*((j+.5)/bays-.5)*.918;
      const w=Math.min(L/bays*.67,m.wide?1.74:m.wood?1.06:m.broad?1.47:front?1.287:1.05);
      const n=m.wide?3:m.wood?6:m.broad?5:Math.abs(m.id+j*3+k)%5;
      const trim=m.wood?'#dec7a0':m.relief?white:m.trim&&!m.portico?T:'#d6cdbd';
      plane(x,y-.091,.056,w+.189,wh+.192,trim);
      plane(x,y,.067,w,wh,'#fdfcf9','window'+n,s*.98);
      if(front&&q>1){
        box(x,y-.127,.107,w+.283,.089,.256,trim);
        if(m.relief||m.bay||m.wood){
          box(x,y+wh+.073,.081,w+.216,.102,.159,trim);
          box(x,y+wh+.173,.087,w+.333,.06,.206,trim);
          for(const d of [-1,1])box(x+d*(w*.5+.054),y-.09,.082,.096,wh+.18,.121,trim);
        }
        if(m.id===-317&&j===3)for(let a=-2;a<=2;a++)plane(x+.209*a,y,.091,.022,wh,'#828079');
      }
    }
  }
  if(!front)return true;
  if(m.idPlate&&m.idPlate!==52){
    const x=m.idPlate===60?R-.514:-R+.506;
    plane(x,2.053,.168,.452,.297,'#ffffff','blueTab'+m.idPlate,1.03);
  }
  if(m.shape==='gabled'&&peak!=null&&!m.flatRoof){
    const h=H+m.pitch+.053;
    const c=m.work?'#cf9b5b':m.band||m.id===-311?'#708d9c':m.color;
    if(m.work||m.attic||m.band){
      B.tri(p(-R,H+.126,.023),p(R,H+.126,.023),p(peak,h,.023),c,s*.91);
      if(q>1)for(let j=1;j<m.pitch/.16-.65;j++){
        const d=1-.16*j/m.pitch;
        plane(peak*(1-d),H+.122+j*.16,.033,L*d*.946,.012,c,'',s*.56);
      }
    }
    for(const d of [-1,1])rod(d*(R+.107),H+.037,.141,peak,h+.005,.141,.083,m.work?m.roof:white);
    if(m.attic||m.work){
      const w=.912,t=.927;
      box(peak,H+.403,.081,w+.157,t+.152,.119,m.work?'#97593a':white);
      plane(peak,H+.481,.151,w,t,m.work?glass:white,m.work?'':'window4');
      box(peak,H+.393,.14,w+.273,.075,.29,T);
    }
    if(m.vents){
      disk(peak,H+1.191,.062,.222,'#a9a69a');
      disk(peak,H+1.191,.073,.164,'#343535');
      for(const d of [-1,1]){
        const x=peak+d*2.7;
        B.tri(p(x-.57,H+.27,.074),p(x+.57,H+.27,.074),p(x,H+.84,.074),'#716a5b',.72);
        for(const t of [-1,1])rod(x,H+.843,.094,x+t*.622,H+.247,.094,.049,white);
        box(x,H+.248,.086,1.21,.061,.099,white);
      }
    }
  }

  if(m.triangle)drawBorDormer(B,F,H+(m.garage?.335:.448),m.garage?.82:1.168,m.garage?.163:-.838,m.roof);
  else if(m.dormer){
    // Wide, tapered light in the street slope of the mansard.
    const z=-1.24,h=H+.49,W=m.slit?1.09:.881;
    const a=p(-W,h,z),b=p(W,h,z),c=p(.681,h+.993,z),d=p(-.681,h+.993,z);
    B.quad(a,b,c,d,T,'',s);
    B.quad(p(-W+.159,h+.12,z+.013),p(W-.159,h+.12,z+.013),p(.581,h+.887,z+.013),
      p(-.581,h+.887,z+.013),glass,'',s);
    box(0,h+.062,z+.041,.054,.886,.063,white);
    B.quad(p(-.777,h+1.027,z+.117),p(.777,h+1.027,z+.117),p(.777,h+1.109,-3.69),
      p(-.777,h+1.109,-3.69),m.roof,'',.987);
    for(const t of [-1,1])B.tri(p(t*W,h,z),p(t*.68,h+1.01,z),p(t*.68,h+1.081,-3.713),T,.77);
  }
  if(m.portico){
    const x=-R+1.912;
    disk(x,2.117,.12,.968,T);
    disk(x,2.117,.137,.772,'#523d33');
    box(x,.04,.113,1.944,2.08,.111,T);
    plane(x,.119,.19,1.555,2.119,'#806558','door');
    if(q>1){
      for(const d of [-1,1])box(x+d*.967,.12,.339,.17,2.627,.434,m.trim);
      box(x,2.992,.38,2.34,.116,1.21,m.trim);
      for(let j=0;j<2;j++)box(x,j*.128,.86-j*.201,1.943,.128,.471,'#98897c');
    }
  }
  if(q>1&&m.dish){
    const x=L*.222,y=H-.39;
    rod(x,y-.361,.06,x,y,.665,.038,'#736e60');
    const f=B.frame(...p(x,y,.668),F.a+.501);
    f.disk(0,0,0,.427,'#8e928f');
    f.disk(0,0,.026,.394,'#cccbbd',1);
    B.rod(f.p(0,-.331,.012),f.p(0,-.107,.419),.016,'#9b9b8e');
    f.box(0,-.106,.439,.092,.073,.102,'#625f5a');
  }
  if(q>1&&(m.id===-320||m.id===-324)){
    const x=R-1.6,y=H+m.pitch+1.47;
    rod(x,H,-2.14,x,y,-2.14,.026,'#75746d');
    rod(x-.91,y-.099,-2.14,x+.91,y-.099,-2.14,.016,'#837d76');
    for(let i=-3;i<4;i++)rod(x+.246*i,y-.099,-2.42,x+.246*i,y-.099,-1.86,.008,'#736f6a');
  }
  return true;
}


function drawMochalinaWall(B,F,o,q){
  const {p,box,plane,disk,s,post}=F,C=o.color||'#736c60',S=o.style,L=o.step,R=L*.5,H=o.h,
    W='#e5e3d8',dark='#343533',clay='#b36041',pale='#c4b8a2';
  const rod=(u,y,v,x,h,t,w,c)=>B.rod(p(u,y,v),p(x,h,t),w,c,5);
  if(!q){
    plane(0,-.071,0,L,H+.071,C,'',s*.81);
    return;
  }
  if(o.pilaster){
    for(const x of S==='gate'?[-R,R]:[-R]){
      box(x,-.15,0,.343,H+.317,.36,W);
      if(q>1)plane(x,.081,.187,.342,H+.047,W,'whitewash');
      box(x,H+.162,0,.4,.061,.423,pale);
      post(x,H+.219,0,.272,.129,'#9b795a',.023,4);
    }
    if(S!=='gate')box(0,-.139,0,L,.458,.197,'#e1dbcd');
  }
  if(o.plinth)box(0,-.168,0,L,.471,.173,'#934b3c');
  if(S==='stucco'||S==='sheet'){
    plane(0,-.162,0,L+.008,H+.162,C,S==='sheet'?'fluted':'',s);
    if(q>1){
      box(0,H-.046,0,L+.008,.057,.091,S==='stucco'?'#863a31':C);
      box(-R,-.12,-.029,.064,H+.136,.087,S==='stucco'?C:'#716961');
      if(S==='stucco')box(0,-.09,0,L,.32,.101,o.stripe?'#888681':'#bc7356');
      if(o.stripe)box(0,H-.38,0,L,.088,.128,'#953d3d');
    }
    return;
  }
  if(['wood','iron','diamond','arc','brick'].includes(S)){
    const stone=S==='brick',metal=S==='iron',t=C,n=Math.max(2,Math.round(L/(metal?.201:.16)));
    const shape=S==='arc'||S==='diamond'||stone;
    for(const y of [.161,H*.771])box(0,y,-.021,L,.056,.046,metal?t:'#73695d');
    for(let i=0;i<n;i++){
      const f=(i+.5)/n,u=L*(f-.5),h=H+(shape?.172*(1-4*(f-.5)**2):0),w=L/n*(metal?.152:.774);
      const c=o.contrast&&i%2===0?W:C;
      plane(u,.041,.016,w,h-.047,c,'',s*(i%3===0?.955:1));
      if(q>1&&!metal){
        B.tri(p(u-w*.5,h-.008,.016),p(u+w*.5,h-.008,.016),p(u,h+.063,.016),c,s);
        if(S==='diamond')plane(u,H*.433+Math.abs(f-.5)*.49,.029,w,.149,W);
      }
    }
    if(stone){
      box(-R,-.136,0,.264,H+.391,.277,pale);
      box(-R,H+.222,0,.307,.077,.32,'#996448');
      box(0,-.126,-.009,L,.326,.153,pale);
    }else box(-R,-.124,-.031,.076,H+.239,.075,C);
  }else if(S==='precast'){
    plane(0,-.118,-.003,L,H+.08,C,'castPanel');
    box(-R,-.143,0,.129,H+.177,.162,pale);
    for(let j=0;j<6;j++){
      const a=L*(j/6-.5),b=L*((j+1)/6-.5);
      const y=x=>H-.041+.133*(1-(x/R)**2);
      B.quad(p(a,H-.057,0),p(b,H-.057,0),p(b,y(b),0),p(a,y(a),0),C,'',s);
      if(q>1)rod(a,y(a),0,b,y(b),0,.032,pale);
    }
  }else{
    const mon=S==='medallion',carved=S==='forge'||mon,towers=o.towers||mon;
    const postColor=towers?clay:C,leaves=L>2?2:1,span=L/leaves;
    const bar=o.white?W:carved?dark:C;
    for(const d of [-1,1]){
      const x=d*(R-(towers?.094:.026)),w=towers?.291:.083;
      box(x,-.116,0,w,H+.192,w,postColor);
      if(towers){
        plane(x,0,w*.51,w,H+.062,clay,'whitewash');
        box(x,H+.042,0,.364,.088,.352,towers?clay:dark);
      }
      if(q>1&&mon&&(d<0||leaves>1)){
        box(x,H+.125,0,.177,.077,.177,dark);
        box(x,H+.201,0,.153,.239,.153,'#b4a880');
        post(x,H+.44,0,.178,.166,dark,.029,4);
        for(const t of [-1,1])box(x+t*.071,H+.193,.079,.023,.24,.024,dark);
      }
    }
    for(let j=0;j<leaves;j++){
      const x=-R+(j+.5)*span,w=span-.044;
      plane(x,.052,0,w,H-.075,C,carved||S==='square'?'':'fluted');
      for(const y of [.033,H-.08])box(x,y,0,w,.065,.074,bar);
      for(const d of [-1,1])box(x+d*(w*.5-.025),.044,.021,.043,H-.074,.073,bar);
      if(q<2)continue;
      if(S==='square'||o.panel)for(const y of [.371,1.103]){
        const v=Math.min(w*.79,.574),k=v*.211,t=S==='square'?W:'#538094';
        for(const d of [-1,1]){
          plane(x,y+v*.47+d*v*.48,.069,v-2*k,.045,t);
          plane(x+d*(v*.496-.014),y+k,.069,.043,v-2*k,t);
          for(const e of [-1,1])rod(x+d*(v*.5-k),y+v*.5+e*v*.48,.072,x+d*v*.48,y+v*.5+e*(v*.5-k),.072,.022,t);
        }
      }
      if(carved){
        const half=w*.5,cy=H*.48;
        for(const d of [-1,1])for(const e of [-1,1]){
          rod(x+d*half,cy+e*.061,.072,x,cy+e*.58,.07,.023,dark);
          rod(x+d*half,H-.023,.072,x,H+.138,.07,.022,dark);
          disk(x+d*half*.72,cy+e*.47,.081,.068,dark);
          disk(x+d*half*.72,cy+e*.47,.087,.042,C);
        }
        for(const [w,c,z] of [[.228,dark,.073],[.203,C,.078],[.09,dark,.082],[.055,'#b89b6d',.088]])disk(x,cy,z,w,c);
        for(let i=0;i<8;i++){
          const a=i*Math.PI*.25;
          rod(x+Math.sin(a)*.07,cy+Math.cos(a)*.07,.085,x+Math.sin(a)*.213,cy+Math.cos(a)*.213,.085,.014,dark);
        }
      }
    }
    if(q>1){
      box(-.053,1.003,.061,.084,.162,.065,'#343734');
      box(-.003,1.089,.117,.141,.032,.063,'#abb0a7');
    }
  }
  if(o.mail&&L>1.17&&(S!=='brick'||Math.floor(Math.abs(o.z))%7===0)){
    box(-R+.436,H*.54,.141,.353,.331,.143,o.mail);
    plane(-R+.436,H*.54+.228,.221,.239,.031,dark);
    if(o.tab){
      plane(-R+.436,H-.428,.19,.382,.207,W);
      plane(-R+.436,H-.408,.201,.35,.167,'#23548a');
      plane(-R+.436,H-.349,.209,.269,.027,W);
    }
  }
  if(o.plate)plane(.562,H-.49,.14,.473,.315,'#ffffff','blueTab'+o.plate,1.09);
}


function drawMochalinaProp(B,F,o,q,world){
  const k=o.kind;
  if(!k.startsWith('mo'))return false;
  const {p,box,plane,post}=F,steel='#757677',iron='#463c37',chalk='#e0dfd4',
    wood='#84603d',teal='#24868c';
  const seg=(u,y,v,x,h,t,w,c)=>B.rod(p(u,y,v),p(x,h,t),w,c,5);
  switch(k){
  case 'moWall':drawMochalinaWall(B,F,o,q);break;
  case 'moPost':
  case 'moSpan':{
    const cross=k==='moSpan';
    if(!cross){
      box(0,-.153,0,.224,1.234,.23,chalk);
      box(0,1.04,0,.185,5.557,.184,'#938c7c');
      box(0,6.115,0,.093,.092,1.21,iron);
      if(q>1)for(const d of [-.482,.482]){
        post(0,6.18,d,.022,.126,iron);
        post(0,6.277,d,.066,.132,'#aca494');
      }
      if(o.lit){
        seg(0,5.741,0,0,6.71,1.52,.045,steel);
        seg(0,5.079,.063,0,6.35,.96,.027,steel);
        box(0,6.658,1.748,.326,.168,.653,'#686d6b');
        box(0,6.581,1.759,.284,.091,.527,'#d7cdb5');
      }
      if(o.brace){
        seg(0,5.452,0,-1.371,-.17,-.493,.114,'#a39c8b');
        for(const y of [5.232,5.371])box(-.028,y,0,.268,.067,.25,'#4e4b42');
      }
      if(o.sign)plane(0,1.31,.109,.147,.179,chalk);
      if(o.service&&q){
        // Cable ends at the bracket fixed into the gable brickwork.
        const [u,v]=o.service,D=B.frame(u,world.ground(u,v),v,o.a);
        D.box(0,5.641,.142,.352,.063,.436,iron);
        for(const d of [-1,1]){
          D.post(.11*d,5.681,.278,.043,.125,steel);
          B.wire(p(0,6.337,.482*d),D.p(.11*d,5.781,.278),.293,.015,iron,6);
        }
      }
    }
    if(o.next&&q){
      const [x,z]=o.next,D=B.frame(x,world.ground(x,z),z,o.a);
      if(cross)B.wire(p(0,5.51),D.p(0,5.69),.342,.015,'#43433d',6);
      else for(const z of q>1?[-.482,0,.482]:[0]){
        const h=z?6.334:6.514;
        B.wire(p(0,h,z),D.p(0,h,z),.662+.31*z,.014,'#3b3e39',8);
      }
    }
    break;
  }
  case 'moBlooms':{
    if(q<2)break;
    const c=['#ec992f','#9f8bb0','#d68581'][o.t],alt=['#ebba49','#7d7398','#b64342'][o.t];
    for(let i=0;i<o.w*6;i++){
      const u=(i+.28)/6-o.w*.5,h=.165+.187*Math.cos(i*1.94)**2,
        z=.284*Math.sin(i*3.34);
      B.tri(p(u-.158,.053,z),p(u+.107,.064,z),p(u+.147,h+.106,z-.151),'#6b8134',.941);
      B.tri(p(u,.041,z-.15),p(u,.075,z+.17),p(u-.09,h+.021,z),'#5f6b3b',.89);
      F.disk(u,h,z,.089,i%5>1?c:alt,1.09,5);
      F.disk(u+.055,h-.052,z+.066,.067,i%5>1?alt:c,1,5);
    }
    break;
  }
  case 'moSand':{
    const r=o.r,summit=p(.151*r,r*.652,.09);
    const v=j=>{
      const a=j*Math.PI/6,d=r*(1-.23*Math.sin(a*3));
      return p(d*Math.sin(a),-.139,d*.827*Math.cos(a));
    };
    for(let j=0;j<12;j++)B.tri(v(j),v(j+1),summit,o.color,.88+.13*Math.cos(j*.81));
    if(q>1)for(let j=0;j<7;j++){
      const x=r*.772*Math.cos(j*2.7),z=r*.71*Math.sin(j*2.7);
      post(x,-.072,z,.27,.25,o.color,.015,5);
    }
    break;
  }
  case 'moScaffold':{
    for(const z of [-.379,.379]){
      for(let j=-1;j<2;j++){
        const d=3.116*j;
        post(d,-.063,z,.048,4.613,'#81634f');
        if(j!==1){
          seg(d,.381,z,d+3.09,2.52,z,.044,wood);
          seg(d,2.47,z,d+3.09,4.133,z,.044,wood);
        }
      }
      for(const y of [.27,2.371,3.951])box(0,y,z,6.544,.125,.061,'#ac835c');
    }
    box(0,2.398,0,6.627,.082,1.029,'#a58160');
    if(q>1){
      for(const d of [-1,1])seg(-2.141+d*.228,.013,1.293,-2.141+d*.228,2.837,.426,.04,wood);
      for(let j=1;j<=9;j++)box(-2.141,j*.272,1.3-j*.084,.501,.04,.052,wood);
      plane(1.63,.092,-.421,2.464,2.241,'#c69965');
    }
    break;
  }
  case 'moPallet':
  case 'moStacks':{
    const stone=k==='moStacks',w=1.073;
    for(let j=-1;j<=1;j++){
      const u=j*1.12,h=stone?.77:.798+(j===0?.473:j*.118);
      box(u,-.064,0,w,.211,.991,wood);
      box(u,.148,0,w,h,.934,stone?'#bfb7a5':'#b76441');
      if(!q)continue;
      if(stone){
        for(let l=0;l<3;l++)plane(u,.31+l*.207,.481,w,.028,'#797061');
      }else{
        plane(u,.15,.476,w,h,'#b7603f','whitewash');
        for(let l=0;l<3;l++)box(u-.34+l*.34,.146,0,.021,h+.007,.976,'#bdb9ac');
        for(let l=0;l<3;l++)box(u+.009,.148+h,.294*(l-1),.861,.092,.271,'#c67a59');
      }
    }
    break;
  }
  case 'moGrapes':{
    const green='#57703c';
    for(const d of [-1,1]){
      post(d*1.68,-.17,0,.04,2.98,'#3f5145');
      post(-2.762+.723*d,0,.179,.064,.502,wood);
    }
    box(-2.762,.461,.192,1.771,.09,.401,'#805e37');
    for(let j=0;j<3;j++)box(-2.762,.619+j*.122,-.031,1.74,.092,.096,wood);
    box(0,2.7,0,3.527,.093,.067,'#3e5b40');
    for(let j=-6;j<=6;j++){
      const h=2.697-.016*j*j+.115*Math.sin(j*1.62),u=.292*j;
      const c=j%3===0?'#69773f':green;
      post(u,h-.148,.084,.331,.511,c,.044,5);
      post(u,h-.351,.082,.048,.22,c,.34,5);
      if(q>1)for(const d of [-1,1])F.disk(u+.074*d,h-.107*d,.355,.193,c,1.01,6);
    }
    break;
  }
  case 'moBox':
    for(const d of [-1,1])box(.28*d,-.042,0,.054,.687,.051,'#3f5d53');
    box(0,.381,0,.682,.611,.444,teal);
    plane(0,.511,.237,.533,.304,'#253732');
    box(0,1,0,.768,.062,.519,'#44959c');
    box(-.23,1.139,-.086,.096,.231,.063,'#716656');
    box(-.23,1.051,-.071,.432,.323,.188,'#539fa3');
    plane(-.23,1.278,.036,.342,.036,iron);
    break;
  case 'moPlanks':
    for(let j=0;j<5;j++)box(.124*Math.cos(j*4),.072*j,0,2.419+j*.115,.068,.459,j%2?'#bb9768':'#a47b4e');
    break;
  default:return false;
  }
  return true;
}



// Loaded four-axle tipper on the north verge. Front is local +Z, so the two
// rear axles sit under the steel body and the front two under the white cab.
function drawMochalinaTruck(B,F,o,q){
  const {box,p,plane}=F,steel='#75716a',edge='#968f80',soil='#746451',
    dark='#343433',tire='#292928',paint=o.color||'#dddacf',glass='#354746',board='#8a6443';
  const axles=[-3.286,-1.96,1.43,3.307];
  box(0,.622,-.064,1.713,.448,8.107,dark);
  box(0,.902,-1.061,2.139,.464,6.613,steel);
  for(const z of axles)for(const d of [-1,1]){
    const face=B.frame(...p(1.222*d,.531,z),F.a+d*Math.PI/2);
    B.rod(p((z<0?.561:.838)*d,.53,z),p(1.22*d,.53,z),.531,tire,q>1?16:9);
    face.disk(0,0,.002,.531,tire,.77,16);
    face.disk(0,0,.011,.351,steel,.891,12);
    face.disk(0,0,.016,.281,'#555452',.854,12);
    face.disk(0,0,.023,.139,edge,.96,10);
    if(q>1)for(let j=0;j<8;j++){
      const a=j*Math.PI/4;
      face.disk(.219*Math.sin(a),.219*Math.cos(a),.023,.031,edge,.81,5);
    }
    box(.935*d,1.096,z,.633,.128,1.151,steel);
  }
  // Body with raised wooden top boards, dust and exposed steel ribs.
  box(0,1.309,-1.739,2.403,1.467,5.305,'#797369');
  box(0,2.789,-1.739,2.218,.108,5.064,soil);
  for(const d of [-1,1]){
    box(1.168*d,2.776,-1.733,.084,.359,5.305,board);
    for(const y of [1.357,2.698,2.964,3.077])
      box(1.199*d,y,-1.739,.099,y===2.964?.027:.091,5.378,y===2.964?'#694935':edge);
    for(let i=0;i<9;i++){
      const z=-4.337+i*.649;
      box(1.213*d,1.339,z,.091,1.431,.116,'#969187');
      if(i%2===0)box(1.219*d,2.738,z,.079,.417,.086,steel);
    }
    box(.944*d,.492,.192,.578,.665,.971,'#595651');
    box(1.173*d,.697,-.014,.054,.084,1.4,edge);
    box(.93*d,.211,-3.909,.574,.891,.064,dark);
  }
  box(0,1.403,-4.405,2.372,1.388,.074,steel);
  for(const y of [1.441,1.942,2.623,3.017])box(0,y,-4.412,2.409,.119,.1,edge);
  box(0,2.739,-4.379,2.33,.327,.058,board);
  for(const x of [-1.12,-.581,.581,1.12])box(x,1.444,-4.414,.122,1.355,.106,edge);
  box(0,.481,-4.196,2.266,.175,.149,steel);
  for(const d of [-1,1])box(.903*d,.969,-4.317,.421,.176,.107,'#9b3930');
  // Brow protecting the cab; the two windscreens lean back towards it.
  box(0,2.763,.947,2.444,.536,.129,steel);
  box(0,3.239,1.114,2.485,.095,.679,edge);
  box(0,1.237,3.107,2.379,.944,2.583,paint);
  box(0,2.18,3.087,2.296,1.038,2.187,glass);
  box(0,3.194,3.05,2.387,.197,2.341,paint);
  B.quad(p(-1.146,2.137,4.389),p(1.146,2.137,4.389),p(1.146,3.208,4.182),p(-1.146,3.208,4.182),
    '#435451','',.9);
  box(0,1.039,4.283,1.752,.816,.281,'#363532');
  box(0,.622,4.191,2.362,.488,.509,steel);
  plane(0,.771,4.455,.631,.144,'#c7c5b6');
  if(q)for(let j=0;j<6;j++)box(0,1.134+j*.119,4.432,1.673,.044,.036,'#69665f');
  for(const d of [-1,1]){
    box(d*1.034,.782,4.413,.32,.201,.106,'#d7d4be');
    box(d*1.142,1.417,4.367,.075,.175,.118,'#bb7730');
    box(d*1.13,2.069,2.349,.109,1.236,.977,paint);
    box(d*1.131,2.086,3.18,.106,1.18,.074,'#474740');
    B.rod(p(d*1.132,2.088,4.38),p(d*1.132,3.237,4.168),.064,paint,5);
    if(q>1){
      box(d*1.168,.628,2.336,.106,.581,.614,dark);
      for(const y of [.647,.897,1.123])box(d*1.19,y,2.334,.119,.066,.616,edge);
      box(d*1.204,1.974,2.978,.066,.067,.201,dark);
      box(d*1.207,2.596,4.09,.139,.474,.212,dark);
      box(d*1.164,3.088,4.11,.191,.043,.041,dark);
      B.rod(p(d*.114,2.192,4.401),p(d*.807,2.403,4.34),.018,tire);
      for(const z of [1.122,1.545])box(d*1.021,1.207,z,.056,2.013,.064,steel);
      for(let j=0;j<6;j++)box(d*1.042,1.347+.325*j,1.345,.061,.041,.506,edge);
    }
  }
  box(0,1.947,4.399,.883,.058,.051,'#968e82');
}
