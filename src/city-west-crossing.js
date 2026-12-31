'use strict';

// The bend out of the junction. The left properties follow the shoulder
// quite closely. The right ones follow the older line of the gardens.
function detailWestCrossing(context){
  const {lot,cottage,apron,tree,bush,sheet,garden,gate,panel,path}=context;
  const {put,car,poly,point,fence}=lot;
  const clay='#ad6245',grey='#766f66',mint='#468878',zinc='#acaea7',cream='#e1ddc9';
  cottage(-544,1,'wineVerge','#8c4231','#837f74',3.391,2.369,{brightSeams:true});
  cottage(-545,1,'darkCorner','#ac654b','#737267',2.628,.177,{garage:true,flatRoof:true});
  cottage(-546,1,'seaWindows','#bf7757','#837e76',3.311,2.47,{brightSeams:true});
  cottage(-547,1,'greenWall','#ac6c4d','#65655c',2.722,.377,{garage:true,flatRoof:true});
  cottage(-548,1,'blueLedges',cream,grey,3.257,2.406,{plastered:true});
  cottage(-549,3,'whiteEnd',clay,'#706159',3.531,2.777,
    {shape:'gabled',ridge:0,gableColor:'#e0dedb',closedGable:true,noReturns:true});
  cottage(-550,3,'barn','#907e67',grey,2.353,1.688,{shape:'gabled',ridge:3,garage:true});
  cottage(-551,3,'lowerPlum','#bc825e','#817c6c',3.177,2.342);
  // Two groups of three delineators along the flaring edge and the
  // shorter return. There is no kerb or raised path through this bend.
  for(const [x,z,turn] of [
    [927.357,12.631,1.4],[932.352,13.631,1.662],[937.818,13.432,1.759],
    [945.709,12.051,1.768],[949.655,11.284,1.76],[953.527,10.741,1.758],
    [925.327,32.243,-1.167],[930.223,28.076,-1.126],[935.482,25.559,-1.254]])
    put('titWestWingPost',x,z,turn,{step:.18,fenceWidth:.169});
  put('titWestGiveWay',930.039,11.702,1.826,{step:.088,fenceWidth:.071});
  poly('gravel',[922.836,46.525],[924.33,30.77],[926.5,26.45],[929.772,23.88],
    [940.593,20.129],[951.144,17.334],[961,16.96],[967.293,16.932],[956.016,19.675],
    [947.563,21.632],[940.502,23.756],[934.014,25.779],[925.973,31.584],[924.55,39.156]);
  // The orchard runs all the way to the small detached garage, with
  // just one shared entrance between the first two houses.
  garden(940.594,.411,941.784,6.967,'#394e31');
  garden(941.784,6.967,955.991,4.528,'#394e31');
  garden(955.991,4.528,955.16,-2.253,'#394e31');
  gate(955.138,-1.975,958.776,-2.391,'#2d7b85',{rim:'#225c67'});
  apron(957.201,-1.833,959.606,12.561,3.558);
  garden(958.961,-2.407,960.637,7.503,'#88846d');
  garden(960.637,7.503,972.621,5.808,'#84866c');
  garden(972.621,5.808,971.606,-2.564,'#605e50');
  gate(969.013,-3.596,972.275,-4.119,'#285541');
  put('titWestSand',955.722,2.281,-.315,{step:1.775,fenceWidth:1.226,paint:'#524a41'});
  poly('gravel',[956.722,5.271],[961.384,7.982],[968.639,7.179],[971.046,11.948],
    [964.158,13.191],[956.991,13.252],[955.517,10.481]);
  car(959.548,9.164,1.864,'#dedfd8','jeep',{compact4x4:true,l:3.74,h:1.64,w:1.686});
  car(965.864,9.348,1.363,'#b6b9b6','saloon');
  // Corner plot with an unused side strip, three parts of grey
  // sheeting, and a wire fence starting at the meter cabinet.
  const posts=[[956.738,35.224],[955.064,45.755],[953.494,56.012],[951.872,66.665]];
  for(let i=1;i<posts.length;i++)sheet(...posts[i-1],...posts[i],i===3?'#8f8776':zinc);
  fence('titWestStakes',934.571,36.484,952.586,50.066,{paint:'#685443',fenceWidth:.051});
  poly('gravel',[937.311,44.097],[951.836,52.394],[951.178,62.749],[949.676,65.72],
    [936.451,58.512],[933.881,51.561]);
  // The posts form a separate ornamental enclosure below the windows.
  panel('CopperPiers',956.738,35.224,957.325,29.027,'#ae5337',{count:2,fenceWidth:.319});
  panel('CopperPiers',966.218,30.119,957.325,29.027,'#ae5337',{count:4,fenceWidth:.319});
  panel('CopperPiers',965.637,36.294,966.218,30.119,'#ae5337',{count:2,fenceWidth:.319});
  gate(972.243,36.811,966.607,36.339,'#448e82',{inset:true,rim:'#426963'});
  westWheelTracks(lot,context.patches,969.598,36.162,969.127,16.669);
  garden(976.992,36.218,972.363,36.736,'#86a094');
  path(972.833,36.512,972.649,27.037,.78);
  const orchard=[
    [932.778,4.047,7.5],[934.866,.324,10.73],[945.579,9.563,5.148],
    [948.453,3.296,5.466],[953.191,5.343,5.329],[961.842,1.572,3.083],
    [966.547,-.915,4.248],[970.133,3.509,5.413],[974.226,3.511,3.523],
    [947.515,27.199,4.598],[950.261,26.137,4.318],[955.143,25.529,4.871],
    [960.836,23.452,4.954],[964.071,24.054,4.488],[966.126,24.391,5.153],
    [954.748,41.639,5.633],[959.716,33.113,2.369],[963.435,31.671,2.717]];
  for(const [x,z,h] of orchard)tree(x,z,h);
  for(const [x,z,h] of [[944.012,8.314,1.02],[952.243,3.235,1.73],[969.46,.771,1.315],
    [934.651,31.773,1.047],[942.242,25.572,1.383],[957.054,26.801,1.103],[954.756,24.664,1.019]])
    bush(x,z,h);
  detailWestBend(context);
  detailStoneYards(context);
  detailTyreLane(context);
  detailVineyardRow(context);
  detailNezhuryLink(context);
  detailBrickwork(context);
  detailShishkina(context);
  detailLukoshko(context);
  detailPineCrossing(context);
  detailPineLane(context);
  detailTitovkaGardens(context);
  detailSplitGables(context);
  detailNezhuryArch(context);
  detailWhiteArches(context);
  detailArcadeShell(context);
  detailWestVerge(context);
  detailForestStop(context);
}

// The directional plates are mounted high up on the pole, in front of
// the small cabinet. The two taller standards do not carry road lighting.
function detailWestVerge({lot,bush}){
  const {put,point}=lot;
  put('titWestCornerSign',929.762,31.865,-1.521,{step:.277,fenceWidth:.28});
  put('titWestCabinet',930.628,35.114,-1.475,{step:2.397,fenceWidth:1.591});
  put('titWestBrace',932.532,35.246,Math.PI/2+.033,{step:3.794,fenceWidth:.21,taps:true,
    span:point(946.018,24.768),supply:point(930.628,35.114)});
  put('titWestBrace',946.018,24.768,Math.PI-.201,{step:2.743,fenceWidth:.205,
    span:point(983.281,22.706)});
  // Separate low-tension cable along the river side, with a connection
  // across to the lamp by the spruce.
  const row=[[983.281,22.706],[1021.968,21.943],[1054.207,20.358]];
  for(const [i,[x,z]] of row.entries())put('titWestLine',x,z,Math.PI-.119,
    {step:.19,fenceWidth:.189,tag:true,next:row[i+1]&&point(...row[i+1])});
  for(const [x,z,height] of [[933.68,29.292,1.123],[936.147,30.281,.776],[938.271,29.841,1.121],
    [944.246,27.979,.613],[949.958,32.142,.747],[954.196,34.068,.829]])bush(x,z,height);
}

// The concrete garden rail is in front of the house with the blue sills.
// The blue gate, sand heap and paved garage entrance belong to the next lot.
function detailWestBend({lot,patches,cottage,apron,tree,bush,sheet,garden,gate,panel,path}){
  const {put,point,car,poly,fence}=lot;
  const plaster='#e6c6ab',clay='#a65d42',stone='#92877a',brown='#5b4034',slate='#6d685f';
  const gable={shape:'gabled',ridge:0,closedGable:true};
  cottage(-552,1,'slenderVent',plaster,'#6d5857',3.455,2.452,
    {...gable,gableColor:'#e4ddcb',plastered:true,noReturns:true});
  // One plane from the main wall down to the outer side of the garage.
  cottage(-553,1,'slenderLean',plaster,brown,2.841,.52,
    {flatRoof:true,garage:true,eaves:[.641,.641,0,0],plastered:true});
  cottage(-554,1,'threeBays',clay,slate,3.376,2.837,{brightSeams:true});
  cottage(-555,1,'backRoom',clay,slate,3.117,1.825,{noReturns:true});
  cottage(-556,1,'chocolateBand','#d3ac74','#54616e',3.461,2.396);
  cottage(-557,1,'backRoom',clay,slate,3.059,1.889,{noReturns:true});
  cottage(-558,1,'wineBands','#733834','#735f62',3.631,2.783,
    {...gable,gableColor:'#d9dad5',noReturns:true});
  cottage(-559,1,'barn','#776e60','#717574',2.28,.855,{garage:true});
  // River side, three distinct pairs of garage and gate.
  cottage(-560,3,'limeDoor',clay,'#63544d',2.555,1.546,{...gable,gableColor:'#ab664a',garage:true});
  cottage(-561,3,'broadPair',clay,slate,3.347,2.584,{brightSeams:true});
  cottage(-562,3,'raisedHips','#a86443',slate,3.438,2.443);
  cottage(-563,3,'sideSquare',clay,stone,3.206,.243,{flatRoof:true,noReturns:true});
  cottage(-564,3,'barnDoor','#9a4f3d',slate,2.547,1.319,{...gable,gableColor:'#6e4937',garage:true});
  cottage(-565,3,'darkFirDoor','#bfb07f',slate,2.629,1.775,{...gable,gableColor:'#28473c',garage:true});
  cottage(-566,3,'looseBlock','#cecebd','#605962',5.746,2.648,
    {...gable,ridge:3,gableColor:'#cac9b6',floors:2,plastered:true});
  cottage(-567,3,'backRoom','#866858',slate,2.734,1.384,{noReturns:true});
  const green='#385d3c',teal='#33918f',zinc='#96978a',slabs='#787d7a';
  // Gate, concrete balusters, paint chipped back to the concrete on this side.
  const rail=(x,z,u,v,count,paint,accent)=>panel('Baluster',x,z,u,v,paint,{count,accent:accent||paint,fenceWidth:.169});
  const bench=(x,z,turn,paint,step=2.081,back=true)=>
    put('titWestSlatBench',x,z,turn,{step,paint,back,fenceWidth:.457});
  rail(973.347,2.181,973.886,6.422,2,slabs);
  rail(973.886,6.422,983.479,5.368,4,slabs);
  rail(983.479,5.368,982.753,1.034,2,slabs);
  put('titWestLetterRow',975.288,6.624,.112,{step:1.118,fenceWidth:.207});
  put('fir',980.098,3.437,0,{height:12.542,width:.696});
  gate(982.737,.572,989.427,1.396,'#243775',{rim:'#243059',inset:true});
  apron(985.796,1.113,986.286,9.759,3.479);
  tree(988.025,2.133,8.168);
  put('titWestSand',988.722,5.534,.186,{step:3.74,fenceWidth:2.891,paint:'#baa37b'});
  panel('LinedPiers',990.359,5.916,998.239,4.653,plaster,{count:3,fenceWidth:.247});
  panel('LinedPiers',998.239,4.653,997.814,.238,plaster,{count:2,fenceWidth:.259});
  path(990.361,6.297,998.181,5.062,.297);
  poly('pavers',[997.927,-.128],[1005.176,-1.215],[1006.243,7.452],[999.08,8.061]);
  panel('ArchLeaf',1001.96,-.784,1004.915,-1.133,brown);
  for(const [x,z,h] of [[991.465,3.865,4.256],[992.351,2.915,1.713],[994.852,3.84,1.071],
     [996.985,3.159,1.858],[1006.591,1.054,2.018],[1010.153,1.734,1.126]])bush(x,z,h);
  // Three wooden bays behind one tree, a second bench just off the
  // pavement and the narrow ruts leading to the green pair of doors.
  const diamonds=(x,z,u,v,count)=>panel('DiamondRail',x,z,u,v,green,{count});
  diamonds(1005.247,-.963,1006.023,4.657,3);
  diamonds(1006.023,4.657,1015.872,3.575,5);
  diamonds(1015.872,3.575,1015.247,-2.496,3);
  bench(1005.329,1.406,-1.7,'#785138',2.226);
  bench(1015.979,.896,1.482,'#968068',2.639,false);
  gate(1015.581,-2.516,1019.694,-2.311,'#295d52',{rim:'#dbddd1',inset:true});
  panel('SkinnyWall',1019.694,-2.311,1021.898,-2.191,clay,{fenceWidth:.22});
  apron(1017.78,-2.306,1018.835,8.269,3.399);
  car(1018.146,3.097,-2.95,'#407c96','saloon',{l:4.294,w:1.689,h:1.438,highTail:true});
  put('titWestSand',1020.958,.504,.06,{step:2.495,fenceWidth:1.817,paint:'#c5ae89'});
  fence('titWestCutSheet',1022.247,-2.105,1022.629,3.739,{paint:'#454949',fenceWidth:.063});
  fence('titWestCutSheet',1022.629,3.739,1030.972,3.544,{paint:'#454949',fenceWidth:.063});
  fence('titWestCutSheet',1030.972,3.544,1030.292,-2.391,{paint:'#494c4c',fenceWidth:.063});
  gate(1030.442,-2.688,1037.926,-2.553,'#474e53',{rim:'#929599',mail:'#242c2e',inset:true});
  apron(1034.584,-2.526,1034.105,8.478,3.631);
  garden(1038.224,-3.06,1038.387,2.284,'#45845a');
  garden(1038.387,2.284,1047.182,2.157,'#3b704e');
  garden(1047.182,2.157,1046.862,-3.484,'#3a7247');
  for(const [x,z,h] of [[1009.201,5.959,8.172],[1023.441,.667,2.316],[1025.683,.965,2.886],
     [1028.927,.186,2.42],[1040.106,-.67,1.49],[1044.203,.422,2.308],[1046.143,4.081,3.796]])
    tree(x,z,h);
  const lamps=[[977.221,6.607],[1014.451,5.556],[1040.224,5.412]];
  for(const [j,[x,z]] of lamps.entries()){
    if(j===1)put('titWestLine',x,z,.087,{step:.214,fenceWidth:.19,next:point(...lamps[2])});
    else put('borPole',x,z,.107,{index:100+j,next:!j?point(...lamps[1]):point(1073.439,6.163)});
  }
  // Opposite: painted balusters, low blue pickets, then a short group
  // of young fruit trees. Leave both sets of tyre marks on the grass.
  rail(975.583,30.176,974.742,36.373,3,teal,'#dee2d4');
  rail(986.72,31.998,975.583,30.176,5,teal,'#dee2d4');
  rail(985.687,37.967,986.72,31.998,3,teal,'#dee2d4');
  bench(967.696,35.881,Math.PI-.085,'#548980',1.607,false);
  gate(996.406,38.338,992.491,38.201,'#52733b',{rim:'#456233'});
  garden(1007.641,33.316,996.979,31.278,'#294c75');
  garden(996.979,31.278,996.624,37.926,'#2d4f7d');
  garden(1007.641,33.316,1007.333,40.196,'#284873');
  gate(1012.119,39.501,1007.351,40.246,'#204f4c',{rim:'#d0d5c7',inset:true,mail:'#23558a'});
  gate(1020.362,39.672,1017.101,39.963,'#733634',{rim:'#eadac8'});
  for(const [x,z,u,v] of [[990.011,37.614,990.032,14.403],[994.757,38.064,992.296,14.063],
    [1009.427,39.792,1009.03,13.783],[1014.609,39.485,1013.256,13.772],
    [1018.982,39.531,1016.214,13.967]]){
    westWheelTracks(lot,patches,x,z,u,v);
  }
  poly('gravel',[1007.817,15.975],[1011.796,13.994],[1018.397,13.726],[1016.839,19.934],
    [1013.618,20.679],[1009.358,17.332]);
  poly('puddle',[1009.018,15.761],[1012.712,14.168],[1016.611,14.056],[1013.57,14.968],
    [1015.734,15.151],[1015.053,15.728],[1011.77,16.372],[1009.282,16.114]);
  diamonds(1021.633,34.302,1020.527,39.421,2);
  diamonds(1033.687,36.069,1021.633,34.302,6);
  diamonds(1033.386,41.298,1033.687,36.069,2);
  apron(1035.836,41.39,1034.556,14.238,4.912);
  poly('gravel',[1038.331,41.286],[1037.812,38.359],[1041.638,25.191],
    [1056.736,19.471],[1054.873,38.437],[1050.293,39.267],[1041.124,38.987]);
  put('titWestSand',1045.356,36.279,-.094,{step:4.49,fenceWidth:3.34,paint:'#c6b293'});
  put('titWestSheetStack',1042.484,37.913,-.154,{step:2.115,fenceWidth:1.197,paint:'#699590'});
  panel('BarePosts',1039.109,27.086,1038.13,40.899,'#6b4c3f');
  for(const [x,z,h] of [[975.812,27.373,6.069],[977.656,20.225,6.599],[982.655,18.652,5.767],
    [985.665,22.386,6.123],[981.137,27.295,5.867],[985.261,30.208,4.791],[986.895,24.556,4.644],
    [995.815,23.436,6.215],[1001.784,19.474,6.846],[1003.799,24.405,4.558],[1005.562,27.342,3.718],
    [1021.341,31.008,3.314],[1022.118,27.399,2.963],[1024.831,21.298,2.578],
    [1026.822,28.042,2.816],[1028.322,31.038,3.432],[1028.652,23.024,2.179]])tree(x,z,h);
  for(const [x,z,h] of [[973.992,29.925,2.433],[975.183,29.115,3.211],[976.523,25.18,1.343],
    [980.361,19.149,1.861],[984.991,18.077,1.721],[982.236,23.215,2.716],[986.148,18.072,2.398],
    [1005.432,24.351,1.796],[1023.978,22.231,1.21],[1029.65,33.414,1.072]])bush(x,z,h);
}


// View along 14К-3. The October pass looking down the bypass and the
// lengthwise pass were made at different times. Use the latter on this strip.
function detailForestStop({site,grades,cottage,lot,tree,bush,panel,patches}){
  const {point,car,put,poly,fence}=lot;
  cottage(-568,1,'noticeWall','#e0dfd4','#757568',2.47,.224,
    {garage:true,plastered:true,flatRoof:true,eaves:[0,0,.159,.159]});
  const peak={shape:'gabled',ridge:0,closedGable:true,plastered:true};
  cottage(-569,1,'barnDoor','#ac7751','#716860',2.815,1.968,
    {...peak,garage:true,gableColor:'#b89369'});
  cottage(-570,1,'forestLoft','#c2b9a2','#827f73',3.331,4.117,
    {...peak,gableColor:'#e4ddc9'});
  cottage(-571,1,'forestLoft','#dbdbcc','#dad9ce',3.105,4.052,
    {...peak,gableColor:'#e6e3d7'});
  cottage(-572,1,'forestLoft','#e4ddc9','#497955',3.356,3.636,
    {...peak,gableColor:'#dedcc9'});
  cottage(-573,1,'barn','#926852','#766b5a',2.479,1.454,
    {...peak,garage:true,gableColor:'#725b4f'});
  // All four sides of the clear surface in front of the forest lot are
  // outside the old field. The low remains of its fence stop at the sign.
  const rail=(...p)=>fence('titWestPatchTin',...p,{paint:'#959895',fenceWidth:.087});
  rail(951.023,-65.048,950.647,-95.862);
  rail(950.647,-95.862,939.122,-96.33);
  rail(939.122,-96.33,938.956,-113.98);
  rail(951.023,-65.048,989.036,-61.745);
  for(const [x,z,h] of [[944.375,-96.99,4.657],[951.601,-92.291,3.748],
    [950.342,-78.753,3.271],[962.045,-62.785,4.735],[968.623,-62.912,3.931]])tree(x,z,h);
  for(let i=0;i<32;i++){
    const u=931.55+(i%9)*3.131+1.543*Math.cos(i*3.86),v=-106.51-Math.floor(i/9)*3.233-2.37*Math.cos(i*1.76);
    if(u>=937.821&&v>=-114.508||v< -119)continue;
    put('tree',u,v,i,{height:13.177+2.771*Math.cos(i*2.159),pine:true,bor:true,wild:true});
  }
  for(const [x,z,h] of [[935.632,-94.016,13.69],[941.049,-115.387,15.284],
    [933.372,-101.023,12.911],[937.118,-84.631,14.279],[947.532,-114.964,14.584]])
    put('tree',x,z,x,{height:h,pine:true,bor:true,wild:true});
  // The text should follow the bypass rather than either nearby street.
  lot.zone('Остановка «Титовка»',[924.717,-88.421],[934.218,-88.701],[934.118,-74.163],[925.134,-74.433]);
  lot.zone('Трасса 14К-3',[902.321,-122.425],[924.187,-123.117],[925.334,-68.57],
    [931.642,-56.935],[932.039,6.902],[913.863,8.243],[912.166,-23.319],[904.121,-34.719]);
  const stop=site(...point(929.86,-81.55),lot.a-Math.PI/2+.043);
  levelFront({...stop,a:lot.a-Math.PI/2+.043,length:0},grades,3.376,-2.712,3.259,2.868);
  stop.put('titWestSquares',0,0,0,{step:6.25});
  stop.rect('pavers',-2.914,-1.757,2.994,4.039);
  // Return walls and the short bench are separate. The opening faces
  // the carriageway and the mason's gap behind the right return stays open.
  for(const [x,z,width,depth] of [[-.012,-1.515,5.859,.121],[-2.576,.025,.166,2.946],
    [2.414,.236,.153,2.493],[-2.228,.038,.435,1.706],[2.671,1.252,.374,.393]])
    stop.put('titWestSolid',x,z,0,{step:width,fenceWidth:depth});
  const edge=(x,z,u,v,c)=>fence('titWestPatchTin',x,z,u,v,{paint:c,fenceWidth:.085});
  edge(933.575,-5.173,934.119,.852,'#82827a');
  edge(933.058,-13.373,932.892,-30.817,'#8e8f86');
  edge(932.892,-30.817,936.637,-31.248,'#71675e');
  edge(932.891,-30.817,932.781,-36.642,'#6f695e');
  panel('Ragged',932.781,-36.642,930.627,-48.856,'#675540',{count:6});
  panel('Ragged',930.627,-48.856,928.621,-63.972,'#51493c',{count:8,open:true});
  panel('Ragged',928.621,-63.972,928.004,-69.187,'#5a5340',{count:3,open:true});
  for(const [x,z,h] of [[931.88,-14.351,9.717],[932.006,-19.06,9.319],
    [931.844,-23.676,10.679],[931.715,-26.664,9.242],[933.92,-29.157,7.138],
    [938.547,-21.38,4.417],[944.28,-16.32,4.753],[950.69,-19.226,3.546]])put('tree',x,z,x,{birch:x<932.541,wild:true,height:h});
  for(const [x,z,h] of [[934.539,2.891,2.639],[936.31,5.868,1.653],[933.68,6.115,1.966],
    [931.868,-27.78,1.183],[933.748,-32.19,2.862],[934.914,-38.298,1.224],
    [930.276,-35.658,1.867],[934.6,-40.545,2.441],[933.324,-39.78,1.763]])bush(x,z,h);
  const wear=(field,...pts)=>patches.push([field?'wornGrass':'gravel',pts.flatMap(t=>point(...t)),
    {forest:true,field,base:point(0,0),a:lot.a}]);
  wear(true,[932.794,-37.911],[988.416,-40.519],[986.381,-59.076],[949.175,-64.137],
    [944.322,-78.677],[929.951,-70.886],[929.692,-54.249]);
  wear(false,[922.474,11.685],[922.697,-25.769],[921.143,-49.928],[921.081,-71.22],
    [920.067,-106.14],[923.584,-103.188],[925.763,-92.43],[926.882,-83.424],
    [926.551,-66.819],[927.817,-50.384],[929.623,-32.788],[930.759,-17.381],
    [930.952,-1.431],[930.034,5.734],[931.731,10.997]);
  for(const [x,z,w,h] of [[925.831,7.373,1.002,1.46],[927.682,4.82,.624,.694],
    [926.829,-23.17,1.212,.749],[925.208,-34.127,2.423,2.745],
    [924.854,-39.751,1.594,1.293],[923.217,-47.066,.751,1.746]]){
    poly('puddle',...[[.146,-1],[.738,-.616],[.95,-.199],[.843,.814],[.476,.72],[.175,.95],
      [-.683,.934],[-.844,.621],[-.97,.003],[-.549,-.743]].map(([u,v])=>[x+u*w,z+v*h]));
  }
  car(926.694,-12.369,Math.PI+.034,'#6a343c','saloon',{l:4.294,h:1.482,w:1.694,byBanner:true});
  for(const [x,z] of [[930.915,-2.61],[930.937,1.36]])
    put('titWestWingPost',x,z,-.022,{step:.18,fenceWidth:.175});
  put('titWestClean',930.949,-13.509,-.016,{step:.105,fenceWidth:.099});
  const poles=[[930.607,5.271],[929.248,-37.753],[926.878,-68.247],[925.24,-104.05]];
  for(const [i,[x,z]] of poles.entries()){
    put('titWestForestPole',x,z,-1.527,{step:.227,fenceWidth:.211,section:i,
      next:poles[i+1]&&point(...poles[i+1])});
    if(i===0||i===3)put('titWestSolid',x-.116,z-2.543,0,{step:.247,fenceWidth:.232});
  }
}

function drawWestCrossingHouse(B,F,L,H,q,m,{window,rod,chimney,door,relief,hipVent}){
  if(drawVineyardFront(B,F,L,H,q,m,{window,rod,chimney,door,relief,hipVent}))return true;
  if(drawNezhuryLinkFront(B,F,L,H,q,m,{window,rod,chimney,door,relief,hipVent}))return true;
  if(drawBrickworkFront(B,F,L,H,q,m,{window,rod,chimney,door,relief,hipVent}))return true;
  if(drawTitovkaGardensFront(B,F,L,H,q,m,{window,rod,chimney,door,relief,hipVent}))return true;
  if(drawSplitGablesFront(B,F,L,H,q,m,{window,rod,chimney,door,relief,hipVent}))return true;
  if(drawNezhuryArchFront(B,F,L,H,q,m,{window,rod,chimney,door,relief,hipVent}))return true;
  if(drawWhiteArchesFront(B,F,L,H,q,m,{window,rod,chimney,door,relief,hipVent}))return true;
  if(drawArcadeShellFront(B,F,L,H,q,m,{window,rod,chimney,door,relief,hipVent}))return true;
  if(drawTyreLaneFront(B,F,L,H,q,m,{window,rod,chimney,door,relief,hipVent}))return true;
  if(drawStoneYardFace(B,F,L,H,q,m,{window,rod,chimney,door,hipVent}))return true;
  const {p,box,plane,post}=F,r=L/2,white='#eeeae1',blue='#224f90',green='#327768';
  const hood=(x,y,w,h,trim,sill,panes=2)=>{
    window(x,y,w,h,white,false,3+panes%4);
    box(x,y+h+.11,.068,w+.396,.142,.133,trim);
    box(x,y-.111,.088,w+.333,.112,.171,sill);
    if(!q)return;
    for(const d of [-1,1]){
      box(x+d*(w*.5+.124),y-.058,.095,.075,h+.161,.088,white);
      box(x+d*(w*.5+.129),y-.168,.11,.122,.178,.068,sill);
    }
    for(let i=1;i<panes;i++)box(x+(i/panes-.5)*w,y+.05,.079,.047,h-.091,.055,white);
    box(x,y+h*.715,.08,w,.052,.054,white);
  };
  switch(m.tit){
    case 'noticeWall':
      box(0,.027,.014,L,.177,.045,'#b3af9c');
      plane(-.226,1.015,.028,4.259,.842,'#ae302e');
      plane(-.226,1.39,.039,3.226,.415,'white','ПРОДАМ');
      B.tri(p(-2.362,1.031,.057),p(-1.938,1.031,.057),p(-2.362,1.548,.057),'#e2ddcb',1);
      B.tri(p(1.909,1.021,.057),p(1.717,1.021,.057),p(1.909,1.246,.057),'#e2ddcb',1);
      if(q){
        for(let i=0;i<7;i++)box(-1.521+i*.434,1.122,.05,.334,.059,.022,'#e1c4b4');
        for(const x of [-2.341,1.896])F.disk(x,1.813,.071,.025,'#827458',1,5);
      }
      break;
    case 'forestLoft':
      for(const x of [-3.982,-1.32,1.38,4.017])hood(x,.932,1.218,1.463,white,white);
      plane(0,H+.124,.047,3.529,1.844,'#bfbcac');
      for(const x of [-1.222,0,1.222])window(x,H+.243,1.144,1.593,white,false,3);
      box(0,H+.126,.093,3.831,.099,.156,white);
      box(0,H-.117,.057,L,.109,.133,'#a49d90');
      chimney(-2.836,-4.918,3.357,'#9b7959');
      break;
    case 'wineVerge':
      for(const x of [-4.019,-1.296,1.263,3.966])hood(x,.923,1.19,1.444,white,white);
      box(0,.485,.053,L,.077,.118,'#dfcdb3');
      chimney(.199,-4.334,2.77,'#8e5643');
      if(q)orchardAntenna(F,-1.897,H+.545,-2.748);
      break;
    case 'darkCorner':
      door(-.07,.05,3.505,2.327,'#335352','#266054');
      break;
    case 'seaWindows':
      for(const x of [-2.919,-.283,2.256])hood(x,1.014,1.11,1.372,green,green);
      chimney(1.014,-4.355,2.629,'#b78562');
      if(q){
        orchardAntenna(F,-3.059,H+.497,-1.919);
        rod(3.622,H-.591,.15,4.118,H-.106,.592,.034,'#6a716c');
        F.disk(4.024,H-.214,.573,.39,'#c7c6bb',.926,15);
      }
      break;
    case 'greenWall':
      door(-.053,.091,3.14,2.264,'#5d614d','#334a39');
      break;
    case 'blueLedges':
      for(const x of [-3.319,-1.151,1.056,3.213])hood(x,1.087,.941,1.238,blue,blue);
      chimney(-2.828,-3.428,2.091,'#9b5137');
      chimney(2.221,-4.641,2.559,'#a45234');
      break;
    case 'whiteEnd':{
      for(const x of [-2.955,-.13,2.591]){
        window(x,.957,1.259,1.735,white,false,4);
        box(x,.883,.123,1.484,.109,.177,white);
      }
      box(0,H-.095,.149,L+.236,.129,.114,white);
      if(q)for(let y=.091;y<m.pitch-.052;y+=.164)
        box(0,H+y,.048,(L-.161)*(1-(y-.035)/m.pitch),.021,.073,'#b3b1a6');
      chimney(-.267,-5.538,3.382,'#52423c');
      break;
    }
    case 'lowerPlum':
      for(const x of [-3.172,0,3.197])window(x,.936,1.31,1.441,white,false,2);
      chimney(-1.741,-4.276,2.644,'#8e5135');
      break;
    case 'slenderVent':
    case 'wineBands':{
      const pale=m.tit==='slenderVent',brick=pale?'#a56f50':'#572f2c';
      if(pale){
        plane(0,H-.422,.035,L,.433,brick,'brick');
        for(const x of [-3.432,-1.023,1.281,3.407])window(x,1.103,.978,1.336,white,false,5);
        for(const x of [-r+.188,.272,r-.188])plane(x,.368,.052,.372,H-.456,brick,'brick');
      }else{
        for(const x of [-2.734,-.683,1.992]){
          hood(x,1.042,1.066,1.46,white,white);
          box(x,2.733,.119,1.678,.096,.112,white);
          box(x,2.827,.134,1.775,.057,.161,white);
        }
        box(r-.694,2.398,.041,.548,.251,.07,'#385479');
        plane(r-.694,2.514,.084,.359,.041,white);
        F.disk(r-.694,2.355,.106,.094,white,.924,10);
        box(r-.314,.832,.123,.331,.413,.18,'#2e7166');
        box(r-.314,1.143,.224,.239,.045,.02,'#3f4537');
      }
      for(const d of [-1,1]){
        rod(d*(r-.134),H-.076,.164,d*(r-.134),.356,.164,.066,white);
        rod(d*(r-.134),H-.076,.164,d*(r+.196),H+.058,.104,.062,white);
        rod(d*(r+.296),H-.107,.148,0,H+m.pitch+.175,.148,.096,m.roof);
      }
      if(q)for(let y=.122;y<m.pitch-.08;y+=.183)
        box(0,H+y,.03,(L-.074)*(1-y/m.pitch),.019,.044,pale?'#ad9e89':'#afada4');
      if(pale)window(0,H+.511,.387,1.065,white,false,2);
      chimney(pale?2.36:-2.583,-3.836,m.pitch+.245,'#724635');
      break;
    }
    case 'slenderLean':
      door(-.05,.112,L-.751,2.284,'#4e3229','#523c31');
      B.tri(p(-r,H-.012,.03),p(r,H-.012,.03),p(-r,H+.68,.03),m.color,.881);
      rod(-r-.123,H+.775,.107,r+.272,H+.076,.107,.094,m.roof);
      box(-.039,2.454,.089,L-.508,.121,.136,'#875546');
      box(r-.266,1.309,.065,.247,.302,.093,'#49362d');
      break;
    case 'threeBays':
      for(const x of [-2.694,-.716,2.593]){
        hood(x,1.01,1.012,1.471,white,white);
        box(x,2.758,.094,1.574,.086,.092,white);
        if(q)for(const d of [-1,1])box(x+d*.565,1.122,.132,.093,1.436,.033,'#e1ddc6');
      }
      if(q)orchardAntenna(F,-1.897,H+.545,-2.748);
      break;
    case 'backRoom':
      window(.127,1.186,1.066,.917,'#b4ada1');
      break;
    case 'chocolateBand':
      for(const x of [-2.784,-.587,2.498])window(x,1.161,1.031,1.339,white,true,6);
      for(const x of [-r+.194,1.161,r-.194]){
        plane(x,.453,.038,.388,H-.446,'#613a2d','brick');
        if(q)for(let j=.537;j<H-.111;j+=.149)box(x,j,.038,.372,.012,.018,'#af9687');
      }
      if(q){
        for(let y=.221;y<m.pitch;y+=.302){
          const w=(r+.051)*(1-y/m.pitch);
          if(w>.134)rod(-w,H+.109+y,-r*y/m.pitch,w,H+.109+y,-r*y/m.pitch,.033,'#3f4d5b');
        }
      }
      break;
    case 'limeDoor':
    case 'barnDoor':
    case 'darkFirDoor':{
      const paint=m.tit==='barnDoor'?'#41756a':m.tit==='limeDoor'?'#578048':'#245545';
      door(.017,.068,L-.848,2.157,paint,paint);
      box(0,2.343,.098,L-.414,.071,.157,m.tit==='darkFirDoor'?white:'#644832');
      if(q){
        box(0,1.103,.14,L-.824,.052,.038,paint);
        box(.145,1.159,.158,.217,.048,.045,'#343c38');
      }
      break;
    }
    case 'broadPair':
      for(const x of [-2.77,2.435])hood(x,1.081,2.265,1.414,white,white,3);
      chimney(1.482,-4.285,2.827,'#b3815b');
      break;
    case 'raisedHips':
      for(const x of [-3.367,-1.093,1.194,3.526]){
        window(x,.935,1.19,1.492,white,false,3);
        box(x,.445,.07,1.447,.466,.084,'#d7cdb6');
        if(q)for(const d of [-1,1])box(x+d*.658,.951,.077,.124,1.587,.081,'#d8d1c5');
      }
      F.disk(-r+.511,2.699,.235,.391,white,.966,13);
      if(q)orchardAntenna(F,.445,H+1.003,-2.992);
      break;
    case 'sideSquare':
      hood(0,1.134,1.272,1.406,white,white);break;
    case 'looseBlock':
      drawBlockFace(B,F,L,H,q,m,window,rod,3);
      break;
    default:return false;
  }
  return true;
}

// The new white blockwork house in the October 2013 views was unfinished.
// Exposed bonding courses and unpainted doorways continue on the return.
// The balcony gable intersects the long ridge at right angles.
function drawBlockFace(B,F,L,H,q,m,window,rod,i){
  const {p,box,plane}=F,r=L/2,cream='#d0cfc4',wood='#564337',clay='#a16b53';
  const mortar='#989a92',gable=i%2===0;
  const courses=(base,h,w,trim)=>{
    for(let n=0;n<h/.303;n++){
      const y=base+.303*n,b=trim?w*Math.max(.004,1-n*.303/h):w;
      plane(0,y,.034,b,.016,mortar);
      if(q>1)for(let x=(n%2?.409:0);x<b*.5-.086;x+=.818){
        for(const d of x?[-1,1]:[1])plane(x*d,y,.032,.016,.298,mortar);
      }
    }
  };
  if(q)courses(.307,H-.296,L,false);
  plane(0,.176,.027,L,.265,'#8e735e');
  plane(0,2.966,.044,L,.292,clay,'brick');
  if(gable){
    if(q)courses(H+.066,m.pitch,L,true);
    for(const x of [-3.321,.337,3.376])window(x,1.103,1.157,1.382,'#eeeae1',false,2);
    for(const x of [-2.338,2.218])window(x,4.104,1.255,1.572,'#ece8dc',false,3);
  }else if(i===3){
    plane(1.472,.318,.074,1.323,2.326,'#302d2b');
    for(const x of [-3.136,-.795])window(x,1.115,1.313,1.423);
    plane(-1.551,3.284,.083,3.191,2.126,'#3b3b37');
    for(const x of [-3.266,.193])box(x,3.101,.675,.133,2.531,.141,wood);
    box(-1.541,3.116,.362,3.637,.179,.911,cream);
    for(const x of [-1.541,-3.212,.139])box(x,3.289,.753,.121,.865,.127,cream);
    for(let j=0;j<3;j++)box(-1.544,3.306+j*.337,.774,3.412,.088,.096,cream);
    const A=p(-1.54,H+1.516,1.134),C=p(-1.54,H+1.516,-3.236);
    for(const d of [-1,1]){
      const x=-1.54+d*2.166,P=p(x,H-.253,1.134);
      B.quad(A,C,p(x,H-.253,-3.236),P,m.roof,'',d>0?.97:.81);
      rod(-1.54,H+1.522,1.122,x,H-.253,1.122,.086,wood);
      B.tri(A,P,p(-1.54,H-.254,1.134),'#665043',.78);
    }
    for(const x of [1.971,3.658])window(x,4.287,1.016,1.212);
  }else for(const y of [1.175,4.221])for(const x of [-2.314,1.896])window(x,y,1.311,1.292);
}

function westWheelTracks({point},patches,x,z,u,v){
  const start=point(x,z),end=point(u,v),a=Math.atan2(u-x,v-z);
  const dx=Math.cos(a)*2.17,dz=-Math.sin(a)*2.17;
  const p=(s,t)=>point(x+(u-x)*t+s*dx,z+(v-z)*t+s*dz);
  patches.push(['wornGrass',[...p(-1,0),...p(1,0),...p(1.37,1),...p(-1.37,1)],
    {ruts:true,start,end,seed:Math.round(x*594)}]);
}


// Pavilion facing the highway. One wall is painted on the outside
// only. The rear steel sheets are wider than the waiting space.
function drawTitovkaSquares(B,F,q,rod){
  const {p,box,plane}=F,white='#d4d4ca',tin='#999f9c',iron='#414741',blue='#454d55';
  box(0,-.196,.689,5.972,.299,4.994,'#8e8d85');
  box(.067,-.136,3.57,5.813,.232,1.197,'#9b9990');
  if(q){
    const t=(x,z,w,d,c,y)=>B.quad(p(x,y,z),p(x+w,y,z),p(x+w,y,z+d),p(x,y,z+d),c,'',.987);
    for(let i=0;i<4;i++)for(let j=0;j<3;j++){
      const u=-2.844+i*1.41,v=-1.482+1.418*j;
      t(u,v,1.392,1.406,['#959189','#918d89','#888681','#938f89'][(7*i+11*j)%4],.108);
      for(let k=1;k<10;k++){
        const a=i*67+j*11+k;
        t(u+.582+.565*Math.sin(2.42*a),v+.69+.612*Math.cos(4.024*a),
          .079+.038*Math.cos(a*2.78),.052,a%2?'#736f67':'#aca69a',.111);
      }
    }
    for(const z of [-1.36,-1.301,-1.223])t(-2.594,z,4.923,.061,'#57544a',.112);
  }
  box(-2.576,.068,.025,.166,2.287,2.946,white);
  box(2.414,.068,.236,.153,2.287,2.493,'#c7c7bf');
  for(let i=0;i<6;i++)for(let j=0;j<5;j++){
    const c=(i+j)%2?blue:white;
    box(2.496,.104+j*.434,1.273-i*.411,.026,.434,.412,c);
  }
  for(const z of [-1.019,1.485])box(2.416,.056,z,.236,2.323,.083,'#dcdcd7');
  for(const [x,w] of [[-1.304,2.959],[1.505,2.657]]){
    box(x,.246,-1.519,w,2.074,.12,'#858983','fluted');
    for(const y of [.205,1.163,2.178])box(x,y,-1.44,w,.051,.056,'#686d68');
    if(q){
      box(x,.294,-1.441,.044,1.939,.077,tin);
      for(let j=0;j<7;j++){
        const s=(j%3)*.233+.928+(x>0?.23:0);
        plane(x+(j-3.1)*.349,s,-1.405+.002*j,.14+(j%4)*.053,.177+(j%2)*.128,
          ['#aeaa8e','#afa99c','#c8c0ab','#865b38'][j%4]);
      }
    }
  }
  for(const x of [-2.793,.193,2.847])box(x,.024,-1.517,.09,2.281,.161,tin);
  // Three folded lips on the fascia and a thin shadow under each one.
  box(0,2.253,.045,6.35,.527,3.561,'#7c8079');
  for(let j=0;j<3;j++){
    const y=2.221+j*.196;
    box(0,y,.045,6.477,.145,3.674,j===2?'#b3b8b2':'#a0a5a0');
    box(0,y-.021,.045,6.514,.039,3.708,'#6f726e');
  }
  box(0,2.765,.045,6.465,.064,3.66,'#838780');
  box(-.315,2.801,1.693,1.374,.338,.076,white);
  plane(-.315,2.821,1.736,1.345,.304,'white','Титовка',1.084);
  for(const z of [-.596,.657]){
    rod(-2.496,.178,z,-2.117,.51,z,.036,blue);
    box(-2.291,.459,z,.534,.043,.046,blue);
  }
  for(let i=0;i<3;i++)box(-2.343+.147*i,.499,.038,.131,.071,1.706,'#787061');
  // Faded red galvanised litter bin, in the recess on the right.
  for(const x of [2.508,2.838])box(x,.065,1.252,.031,.671,.037,iron);
  box(2.671,.22,1.252,.317,.451,.322,'#9d573c');
  box(2.671,.653,1.252,.372,.088,.368,tin);
  box(2.671,.73,1.252,.318,.016,.313,iron);
  if(q)for(let i=0;i<4;i++)box(2.563+i*.068,.24,1.417,.014,.415,.017,'#7a452f');
}


function drawWestCrossingProp(B,F,o,q,rod,relief,k,world){
  if(drawVineyardProp(B,F,o,q,rod,relief,k,world))return true;
  if(drawNezhuryLinkProp(B,F,o,q,rod,relief,k,world))return true;
  if(drawPineCrossingProp(B,F,o,q,rod,relief,k,world))return true;
  if(k.startsWith('Grove')&&drawPineLaneProp(B,F,o,q,rod,relief,k,world))return true;
  if(k.startsWith('Spur')&&drawPineSpurProp(B,F,o,q,rod,relief,k,world))return true;
  if(drawBrickworkProp(B,F,o,q,rod,relief,k,world))return true;
  if(drawTitovkaGardensProp(B,F,o,q,rod,relief,k,world))return true;
  if(drawSplitGablesProp(B,F,o,q,rod,relief,k,world))return true;
  if(drawNezhuryArchProp(B,F,o,q,rod,relief,k,world))return true;
  if(drawWhiteArchesProp(B,F,o,q,rod,relief,k,world))return true;
  if(drawArcadeShellProp(B,F,o,q,rod,relief,k,world))return true;
  if(drawTyreLaneProp(B,F,o,q,rod,relief,k,world))return true;
  if(drawStoneYardProp(B,F,o,q,rod,relief,k,world))return true;
  const {p,box,post,plane}=F,{paint,step:L}=o,r=L/2;
  const grey='#9f9788',zinc='#b5b7ad',white='#e1e3d6',iron='#363f3d',teal='#326d79';
  switch(k){
    case 'Squares':
      drawTitovkaSquares(B,F,q,rod);
      break;
    case 'Ragged':{
      const n=o.count;
      for(let j=0;j<=n;j++){
        const x=-r+L*j/n,h=.932+.118*Math.cos(2.921*x),y=relief(x);
        const a=x+.148*Math.sin(j*2.886);
        rod(x,y-.078,0,a,y+h,0,.053,paint);
        if(!j)continue;
        const t=x-L/n,b=relief(t);
        for(const v of [.199,.574])rod(t,b+v,0,x,y+v+.121*Math.sin(j),0,.031,paint);
        if(o.open)continue;
        const m=q?11:3;
        for(let l=0;l<m;l++){
          if((j+l)%8===0)continue;
          const u=t+(l+.5)*L/(m*n);
          box(u,relief(u)-.087,0,.929*L/(m*n),.746+.084*Math.cos(u*2.171),.041,
            l%3?'#5c5140':'#6b6251');
        }
      }
      break;
    }
    case 'Clean':{
      // Yellow pictogram above the open verge.
      post(0,-.183,0,.031,3.29,white);
      box(0,2.161,0,.657,1.012,.052,zinc);
      plane(0,2.175,.029,.637,.982,'#dbaa3b');
      F.disk(.124,3.021,.044,.069,iron,1,7);
      box(.135,2.566,.046,.138,.371,.018,iron);
      for(const d of [-1,1])rod(.129,2.595,.046,.134+d*.092,2.292,.046,.035,iron);
      rod(.089,2.924,.061,-.036,2.734,.061,.031,iron);
      rod(-.036,2.734,.061,-.143,2.771,.061,.027,iron);
      if(q){
        for(const y of [2.32,2.405,2.497,2.563])box(-.159,y,.043,.194,.027,.02,iron);
        for(let i=0;i<4;i++)rod(-.256+i*.066,2.562,.067,-.237+i*.05,2.279,.067,.013,iron);
        for(let i=0;i<3;i++)box(-.174+.014*i,2.606+i*.049,.055,.038,.031,.011,iron);
      }
      break;
    }
    case 'ForestPole':{
      const i=o.section,h=8.126;
      rod(0,-.184,0,0,h,0,.111,grey);
      if(!i||i===3)rod(-2.546,-.163,0,-.033,6.765,0,.114,grey);
      box(0,h-.406,0,.141,.064,1.403,iron);
      for(const z of [-.572,.572])post(0,h-.377,z,.052,.203,iron);
      if(!i){
        box(0,3.064,.117,.679,.41,.057,zinc);
        plane(0,3.159,.153,.643,.292,'white','РАКИ');
        if(q){
          box(0,3.094,.157,.533,.044,.018,iron);
          box(.106,2.262,.113,.265,.411,.036,'#c59641');
          for(let j=0;j<4;j++)box(.103,2.293+j*.088,.136,.207,.025,.023,'#614124');
          plane(0,1.16,.119,.191,.259,'#e1ddc6');
        }
      }else if(i===1){
        for(const y of [3.132,4.291])for(const x of [-.31,.31]){
          box(x,y,.27,.059,.047,2.937,zinc);
          box(x,y-.128,.27,.049,.043,2.87,iron);
        }
        for(const x of [-.336,.336])box(x,3.805,.27,.047,.878,2.94,x<0?'#697679':'#36566e');
        box(.345,2.579,.27,.047,.488,2.94,white);
      }else if(i===2){
        rod(0,h-.154,0,0,h+.278,1.967,.044,iron);
        box(0,h+.206,1.806,.349,.184,.871,'#505350');
        box(0,h+.164,1.955,.26,.061,.544,'#e0e0cb');
      }
      if(q&&o.next){
        const [u,v]=o.next,D=B.frame(u,world.ground(u,v),v,F.a);
        for(const z of [-.562,0,.562]){
          const y=z?7.921:8.102;
          B.wire(p(0,y,z),D.p(0,y,z),.477,.013,iron,10);
        }
      }
      break;
    }
    case 'Baluster':
    case 'LinedPiers':
    case 'DiamondRail':{
      const slender=k==='LinedPiers',bars=k==='DiamondRail',wire=o.accent||paint;
      const n=o.count,w=L/n;
      for(let j=0;j<=n;j++){
        const x=-r+w*j,y=relief(x);
        const s=slender?.313:bars?.084:.164,h=slender?1.292:1.034;
        box(x,y-.084,0,s,h+.081,s,paint);
        if(slender){
          const tip=p(x,y+1.439);
          box(x,y+1.266,0,.409,.052,.408,iron);
          for(let a=0;a<4;a++){
            const vertex=b=>p(x+.296*Math.cos(.7854+b*Math.PI/2),y+1.305,.296*Math.sin(.7854+b*Math.PI/2));
            B.tri(vertex(a),vertex(a+1),tip,zinc,.88+.048*a);
          }
        }
        if(!j)continue;
        const u=x-w,b=relief(u),m=x-w/2;
        if(slender){
          const base=Math.min(b,y);
          box(m,base-.043,0,w-.239,.574,.174,'#8e624c');
          plane(m,base+.048,.09,w-.288,.478,'#9b795e','brick');
          box(m,base+.519,0,w-.231,.066,.235,'#59453b');
          box(m,base+1.047,.062,w-.255,.052,.058,'#674035');
          if(q)for(const d of [-1,1])box(m+d*(w/2-.186),base+.539,.062,.047,.512,.061,'#674035');
        }else if(bars){
          for(const d of [.204,.766])rod(u,b+d,0,x,y+d,0,.043,paint);
          const parts=Math.round(w/(q?.167:.277));
          for(let a=0;a<parts;a++){
            const v=u+(a+.5)*w/parts,t=relief(v)+.051;
            box(v,t,0,.081,.876,.041,paint);
            if(q)B.tri(p(v-.039,t+.876,.026),p(v+.039,t+.876,.026),p(v,t+.957,.026),paint,.966);
          }
          for(const d of [-1,1])for(const a of [-1,1])
            rod(m,relief(m)+.494+d*.205,.083,m+a*.338,relief(m)+.494,.083,.026,'#ddddc7');
        }else{
          // Pairs of short cast balusters below the saddle-shaped rails.
          const h=t=>b+(y-b)*t,cap=t=>h(t)+.83+.197*(2*t-1)**2;
          const count=q?12:5;
          for(let a=0;a<count;a++){
            const t=a/count,v=u+t*w,T=(a+1)/count,U=u+T*w;
            rod(v,cap(t),0,U,cap(T),0,.049,wire);
            const c=(v+U)*.5,top=cap((t+T)*.5),low=relief(c);
            if(q)for(const d of [.09,.261,.496,.658])post(c,low+d,0,.05,.101,wire,.031,5);
            post(c,low+.046,0,q?.033:.062,top-low-.043,wire,.033,5);
          }
          for(const t of [.089,.367,.453])rod(u,b+t,0,x,y+t,0,.056,paint);
          if(q)for(const a of [u,x])for(let t=.163;t<1;t+=.169)
            box(a,relief(a)+t,.084,.162,.019,.016,wire);
        }
      }
      break;
    }
    case 'LetterRow':
      for(const d of [-1,1])box(.417*d,-.067,0,.062,.881,.069,'#42635b');
      box(0,.381,0,L,.568,.225,'#306764');
      box(0,.924,.042,L+.094,.063,.331,'#999c92');
      for(let i=0;i<6;i++){
        const x=(i-2.5)*.177;
        box(x,.419,.12,.166,.467,.026,i%2?'#377672':'#397c78');
        box(x,.78,.139,.123,.032,.014,iron);
        if(q){
          box(x,.465,.143,.093,.092,.017,white);
          box(x,.504,.157,.037,.023,.009,zinc);
          box(x+.051,.649,.142,.023,.027,.02,zinc);
        }
      }
      break;
    case 'ArchLeaf':
      for(const x of [-r,0,r])box(x,-.074,0,.087,2.088,.118,paint);
      for(const d of [-1,1]){
        box(d*r/2,.132,0,r-.036,1.699,.095,paint);
        box(d*r/2,.177,.058,r,.074,.058,iron);
        for(let j=0;j<12;j++){
          const x=d*(j+.5)*r/12;
          box(x,1.822,0,r/12+.003,.487-.295*(x/r)**2,.108,paint);
        }
        for(const y of [.37,1.72])box(d*(r-.11),y,.096,.144,.069,.056,iron);
      }
      break;
    case 'SkinnyWall':
      box(0,-.214,0,L,2.491,.222,paint);
      plane(0,.054,.119,L,2.229,paint,'brick');
      for(const d of [-1,1])box(r*d,-.063,.146,.114,2.375,.11,teal);
      box(0,2.191,.1,L+.148,.125,.297,teal);
      break;
    case 'BarePosts':
      for(let j=0;j<=6;j++){
        const x=r-L*j/6;
        box(x,relief(x)-.096,0,.068,1.589,.071,paint);
        if(j)rod(x,relief(x)+.247,0,x+L/6,relief(x+L/6)+.247,0,.029,paint);
      }
      break;
    case 'SlatBench':
      for(const x of [-r*.827,r*.827]){
        for(const d of [-1,1])box(x,-.055,d*.154,.05,.536,.046,iron);
        if(o.back)rod(x,.137,-.116,x,.887,-.313,.031,iron);
      }
      for(const z of [-.141,0,.141])box(0,.418,z,L,.048,.133,paint);
      if(o.back)for(const y of [.61,.759,.908])box(0,y,-.066-y*.259,L,.114,.048,paint);
      break;
    case 'Stakes':
      for(const x of [-r,r])rod(x,relief(x)-.068,0,x-.093,relief(x)+.738,0,.047,paint);
      for(const y of [.286,.631])rod(-r-.042,relief(-r)+y,0,r-.042,relief(r)+y,0,.012,iron);
      break;
    case 'CopperPiers':
      for(let j=0;j<=o.count;j++){
        const x=L*j/o.count-r,y=relief(x),c='#53443c';
        if(j){
          const a=x-L/o.count,b=relief(a);
          rod(a,b+.129,0,x,y+.129,0,.084,c);
          if(q){
            for(const h of [.322,.783])rod(a,b+h,0,x,y+h,0,.021,iron);
            const n=Math.ceil((x-a)/.19);
            for(let i=1;i<n;i++){
              const u=a+(x-a)*i/n;
              post(u,relief(u)+.247,0,.012,.611,iron);
            }
          }
        }
        if(!j)continue;
        box(x,y-.092,0,.397,1.235,.384,paint);
        if(q)for(const d of [-1,1])plane(x,y+.039,d*.196,.394,1.103,paint,'brick');
        box(x,y+1.123,0,.467,.067,.466,c);
        const apex=p(x,y+1.352);
        for(let i=0;i<4;i++){
          const base=t=>p(x+.307*Math.cos(t*Math.PI/2+.7854),y+1.19,.307*Math.sin(t*Math.PI/2+.7854));
          B.tri(base(i),base(i+1),apex,c,.77+i*.09);
        }
      }
      break;
    case 'CornerSign':
      box(0,-.116,0,.236,1.241,.238,white);
      box(0,1.125,0,.236,7.355,.238,grey);
      for(const [w,y,h,c] of [[2.334,3.319,.474,'#37597a'],[2.157,3.798,.788,'#376656']]){
        box(0,y,.217,w,h,.101,c);
        plane(0,y+.031,.158,w-.077,h-.064,zinc);
        if(q){
          plane(0,y+.02,.277,w-.049,h-.043,white);
          plane(0,y+.038,.283,w-.094,h-.081,c);
          for(const j of [1,2,3])box(-w/2+j*w/4,y,.155,.036,h,.057,grey);
          for(let j=1;j<=Math.round(h/.273);j++)
            plane(-.083,y+.171*j,.292,w*(j===1?.59:.72),.081,white);
        }
        box(0,y+.056,0,.287,.034,.316,iron);
      }
      box(0,1.319,.122,.207,.254,.026,white);
      break;
    case 'Cabinet':
      for(const x of [-.927,.927])box(x,-.154,0,.296,.619,1.647,'#545450');
      box(0,.388,0,L,.247,1.583,iron);
      box(0,.559,0,L,1.378,1.503,teal);
      box(0,1.928,0,L+.117,.083,1.609,white);
      box(.339,1.985,0,1.327,1.078,1.487,teal);
      box(.339,3.053,0,1.397,.088,1.546,'#859494');
      for(const d of [-1,1]){
        box(-.079, .678,d*.774,1.833,1.146,.053,white);
        if(!q)continue;
        box(-.068,.703,d*.819,.019,1.087,.02,grey);
        for(const x of [-.539,.396]){
          box(x,1.403,d*.821,.437,.035,.02,zinc);
          box(x+.151,.996,d*.835,.039,.159,.05,iron);
        }
        const warn=(u,c,v)=>B.tri(p(-.14-u,1.035,v*d),p(-.14+u,1.035,v*d),p(-.14,1.028+u*1.72,v*d),c,.992);
        warn(.194,iron,.849);warn(.158,'#e6be41',.856);
        rod(-.155,1.126,d*.874,-.075,1.207,d*.874,.022,iron);
      }
      break;
    case 'Brace':{
      const h=o.taps?8.906:8.083;
      rod(0,-.116,0,0,1.08,0,.136,white);
      rod(0,1.08,0,0,h,0,.119,grey);
      rod(-r,-.139,0,-.063,h-1.071,0,.117,grey);
      for(const v of [h-1.043,h-.777])box(0,v,0,.441,.047,.361,iron);
      box(0,h-.245,0,.102,.087,1.482,iron);
      if(!q)break;
      for(const v of [-.612,.612])for(let i=0;i<3;i++)post(0,h-.125+i*.084,v,.079,.049,iron);
      if(o.span){
        const [u,v]=o.span,end=B.frame(u,world.ground(u,v),v,F.a);
        for(const z of [-.602,0,.602])B.wire(p(0,h+.058,z),end.p(.013,o.taps?8.134:7.102,z),.513,.013,iron,9);
      }
      if(o.supply){
        const [u,v]=o.supply;
        for(const x of [-.197,.197])B.wire(p(0,6.814,x),[u+x,world.ground(u,v)+3.114,v],.493,.017,iron,7);
      }
      break;
    }
    default:return false;
  }
  return true;
}
