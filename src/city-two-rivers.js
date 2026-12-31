'use strict';

// Distances are in the frame of the poplar avenue. The hotel entrance
// and the narrower lane past it share the approach but not the gate.
const twoRiversGrids=[
  {x:-5240,z:4112,X:-5160,Z:4196,pitch:1},
  {x:-5320,z:4048,X:-5240,Z:4148,pitch:1},
  {x:-5396,z:4020,X:-5320,Z:4112,pitch:1},
  {x:-5436,z:4036,X:-5396,Z:4188,pitch:1},
  {x:-5504,z:4032,X:-5436,Z:4144,pitch:1},
  {x:-5616,z:4000,X:-5504,Z:4104,pitch:1},
];
function twoRiversAxis(t){
  // Offset of the rounded centre line. Follow short chords at the
  // double pool so the rut doesn't wander onto the asphalt.
  const a=twoRiversChords;
  if(t<a[0])return a[1];
  for(let i=2;i<a.length;i+=2){
    if(t<a[i])return a[i-1]+(a[i+1]-a[i-1])*(t-a[i-2])/(a[i]-a[i-2]);
  }
  return a.at(-1);
}
const twoRiversChords=[706.52,18.18,724.27,22.93,741.82,27.33,750.39,29.67,
  758.73,32.25,766.8,35.15,774.56,38.51,784.06,42.85,799.82,49.3,
  813.68,54.63,828.58,61.05,837.33,65.37,847.44,70.8,869.85,83.5,882.78,90.33,
  888.9,93.13,894.95,95.49,900.57,97.2,905.86,98.31,910.96,98.83,
  916.01,98.78,921.1,98.2,933.92,95.57,946.2,92.22,958.26,88.3,971.9,83.41,
  988.38,78.51,1007.03,73.47,1016.7,70.99,1026.83,69.55,1032.05,69.25,
  1037.3,69.53,1043.43,70.25,1048.17,70.89,1054.27,72.19,1062.7,74.67,
  1076.06,79.49,1098.29,87.37,1125.94,96.54,1147,102.96];

function twoRiversGrade(x,z,h){
  const X=x+4471.51,Z=z-4294.48,u=-.989521*X-.144319*Z,v=.144319*X-.989521*Z;
  if(u<701||u>1217||v< -128||v>219)return h;
  const fade=t=>t<=0?0:t>=1?1:t*t*(3-2*t);
  // A low crest at the last lime trees, then a slow descent. The sign
  // and both cars stand on one near-level apron. Outside the fences
  // fall back to the smoothed elevation field.
  const join=fade((u-701)/72)*fade((1217-u)/122)*fade((v+128)/111)*fade((219-v)/111);
  const road=30.78-.691*fade((u-732)/62)-1.44*fade((u-789)/77)-
    3.802*fade((u-869)/103)-.342*fade((u-974)/57)-
    3.46*fade((u-1041)/103)-2.94*fade((u-1143)/82);
  const d=v-twoRiversAxis(u);
  const w=d>0?d:-d;
  const shoulder=fade((w-1.6)/1.07)*fade((984-u)/18);
  const worn=fade((u-712)/17)*fade((892-u)/18);
  const dip=.163*fade((1.36-Math.abs(d-3.895-.37*Math.cos(.156*u)))/1.156)*worn;
  const trench=fade((u-888)/35)*fade((973-u)/8)*fade((1.23-Math.abs(d+3.517))/1.08);
  const bed=fade((u-844)/23)*fade((890-u)/13)*fade((1.346-Math.abs(d-1.5))/1.17);
  const hill=(.187+.151*Math.sin(.096*u))*fade((w-5.3)/2.77)*fade((927-u)/27);
  const bank=(.327*fade((w-3.69)/2.298)-.318*trench)*fade((972-u)/13)*fade((u-899)/32);
  const margin=(-.064+.017*Math.sin(u*.803))*shoulder;
  const low=-.614*fade((d-6.86)/14.128)*fade((u-982)/21)*fade((1118-u)/37);
  const lodge=.214*fade((-d-7)/15.91)*fade((u-1045)/17);
  return h+(road+margin-dip-.078*bed+hill+bank+low+lodge-h)*join;
}

function twoRiversOpening(u,v){
  if(u>1162||v< -32||v>143)return false;
  if(u>970&&u<1119&&v>45&&v<121)return true;
  if(u>1044&&u<1118&&v>27&&v<=45&&besideRiversWalk(u,v,2.1))return true;
  if(v<79&&v> -24&&u>967&&u<992)return true;
  if(u>=909&&u<947&&v>95&&v<117)return true;
  return Math.abs(v-twoRiversAxis(u))<(u<904?8.78:11.42);
}

function modelTwoRivers(model){
  for(const id of [378281391,378281393,378281395,378281926,378281927,378281928,378281929,
    378281930,378281931,378281932,378281933,378281934,378281935,378281936]){
    const tall=id===378281391;
    model(id,{color:tall?'#ece7d9':id%3?'#d6c77e':'#c6c997',roof:tall?'#974839':id%2?'#9d4c43':'#766d60',
      accent:'#dfd9c0',floors:tall?3:1,floorHeight:tall?3.225:2.923});
  }
}

const riversWalks=[
  [1045.4,64.462,1051.33,63.651,1057.46,61.219,1064.74,58.872,1086.63,56.44,1103.427,42.592,1104.328,41.699],
  [1045.794,64.139,1050.812,62.12,1053.681,56.712,1055.389,50.246,1057.439,34.34,1068.568,35.136,1086.11,40.848],
  [1056.611,60.043,1068.222,49.552,1082.119,43.462,1091.178,37.954,1106.461,31.665]
];

// Keep the planted beds and trees off every fork, including the two
// short walks visible past the gate. No new through road is implied.
function besideRiversWalk(x,z,clearance){
  for(const path of riversWalks)for(let i=2;i<path.length;i+=2){
    const u=x-path[i-2],v=z-path[i-1],dx=path[i]-path[i-2],dz=path[i+1]-path[i-1];
    const t=Math.max(0,Math.min(1,(u*dx+v*dz)/(dx*dx+dz*dz)));
    if((u-t*dx)**2+(v-t*dz)**2<clearance*clearance)return true;
  }
  return false;
}
function paintRiversPavers(g,line,q){
  // The archival detail is a pale paved walk with wide red bands
  // between the trees. The exact length of its return is uncertain.
  for(const route of riversWalks){
    line('#cbc7b0',3.261,...route);
    g.setLineDash([.835,1.015]);line('#524a42',3.219,...route);
    g.setLineDash([]);line('#777574',2.971,...route);
  }
  g.save();
  g.lineCap='butt';
  for(const path of riversWalks){
    const l=path===riversWalks[2]?2:4;
    const run=path.slice(l);
    g.setLineDash([]);
    line('#b2997a',2.892,...run);
    line('#d0bfa1',2.671,...run);
    g.setLineDash([.417,3.719]);
    line('#a36556',2.843,...run);
    if(q){
      g.setLineDash([.018,.217]);line('#7866568d',2.906,...run);
      g.setLineDash([]);
      for(let j=2;j<run.length;j+=2){
        const A=run[j-2],B=run[j-1],U=run[j],V=run[j+1];
        const d=Math.hypot(U-A,V-B);
        const nx=(B-V)/d,nz=(U-A)/d;
        for(let i=-6;i<=6;i++){
          const x=i*.215*nx,z=i*.215*nz;
          line('#766a5973',.014,A+x,B+z,U+x,V+z);
        }
      }
    }
  }
  g.restore();
}

function detailTwoRivers(turn,forestTree,bush,deciduous,part){
  const pine=(u,v,height,lean=0)=>{
    // Only the narrow trunks along the opening need collision. The
    // crown and the wider root collar do not catch the sidecar.
    if(v<51||u<971||u>1051||v>90)return forestTree(u,v,height,lean);
    const step=.0166*height;
    turn.put('tree',v,-u,u*.263,{height,pine:true,lean,wild:true,bor:true,step,fenceWidth:step});
  };
  const put=(name,t,v,a=0,style)=>part('Hotel'+name,t,v,a,style);
  const post=(name,t,v,a=0,style)=>put(name,t,v,a,{step:.136,fenceWidth:.136,...style});
  function fence(u,v,U,V,style='Blue'){
    turn.fence('titWestGroveSouthHotelFence',v,-u,V,-U,{style,meshSeat:true,fenceWidth:.086});
  }
  turn.zone('Две реки',[51,-995],[80,-995],[80,-1046],[76,-1054],[103,-1117],[63,-1140],[-24,-1138],[8,-1045]);
  turn.zone('Проезд к «Электронике»',[79,-1037],[117,-1028],[145,-1152],[96,-1153],[73,-1065]);
  // One open wicket, beside a larger metal gate. Keep the raised arm
  // on the hotel side of the road, clear of the separate narrow lane.
  put('Arch',1041.932,72.712,.109,{step:.537,fenceWidth:.57});
  post('Direction',1043.19,72.02,.083);
  post('Stop',1045.265,67.642,.094,{step:.386,fenceWidth:.384});
  const gate=1045.67;
  put('Gate',gate,62.972,0,{step:1.75,fenceWidth:.092,hinge:true});
  put('Gate',gate,66.042,0,{step:2.096,fenceWidth:.092});
  put('Gate',gate-.517,63.684,1.278,{step:1.074,fenceWidth:.063,open:true});
  post('Globe',gate+.687,67.876,.05,{h:2.255});
  post('Globe',1040.726,60.647,-.095,{h:2.231});
  put('Bench',1043.277,60.596,1.044,{step:1.967,fenceWidth:.322});
  post('Bin',1042.214,60.596,.467,{step:.53,fenceWidth:.53});
  fence(gate,67.11,1046,67.931,'Mesh');
  for(const [a,b] of [[1046,1054.76],[1054.76,1061.7],[1061.7,1076.18],
    [1076.18,1093.76],[1093.76,1113.829],[1113.829,1141.218]]){
    const l=twoRiversAxis(a)-2.673,r=twoRiversAxis(b)-2.673;
    fence(a,l,b,r,'Mesh');
    const n=Math.round((b-a)/4.617);
    for(let i=1;i<=n;i++)post('Globe',a+(b-a)*i/n,l+(r-l)*i/n-.108,0,{h:1.984+.114*Math.cos(i),small:true});
  }
  post('Hood',1051.32,68.153,1.85,{h:3.156});
  // White sphere lights follow the parking edge. The row on the
  // cross street turns through the trees before reaching the car park.
  fence(gate,62.053,1043.21,55.167);
  fence(1043.21,55.167,1038.414,52.787);
  fence(1038.414,52.787,1004.37,51.57);
  fence(1004.37,51.57,985.118,64.12);
  fence(985.118,64.12,982.324,-15.27);
  fence(982.324,-15.27,981.339,-41.666);
  put('NoFire',985.92,63.35,-1.616);
  for(const [u,v] of [[1004.714,68.343],[1007.665,59.184],[1016.71,52.644],[1031.782,53.174],
    [1041.289,54.931],[1051.055,54.887],[1059.358,43.211],[1067.882,53.113],[1077.31,50.534]])
    post('Globe',u,v,0,{h:2.586+.169*Math.cos(u)});
  for(const [u,v] of [[1050.04,57.965],[1057.164,63.855],[1065.43,55.698],[1070.35,51.762]])
    put('Planter',u,v,.23,{step:1.321,fenceWidth:1.326});
  // The left vehicle points out of its bay, the silver one faces the
  // fence. Dimensions include the bumper and the long roof of the wagon.
  turn.car(55.658,-1026.012,1.216,'#712a3d','wagon',
    {hotelBay:true,l:4.124,w:1.624,h:1.463,boxEstate:true});
  turn.car(55.829,-1035.01,-1.482,'#b5bdc6','classic',
    {hotelBay:true,l:4.191,w:1.66,h:1.412});
  // The small cabins are below the level of the apron. The first
  // two have a steep overhanging tiled roof with a white corner trim.
  fence(1048.299,74.59,1050.127,85.747,'Panel');
  fence(1050.127,85.747,1050.558,89.433,'Green');
  fence(1050.558,89.433,1051.145,95.813,'Panel');
  fence(1051.145,95.813,1051.758,100.037,'Shed');
  fence(1051.758,100.037,1054.216,120.394,'Brown');
  fence(1048.299,74.59,1044.28,74.078,'Brown');
  fence(1048.299,74.59,1052.325,74.265,'Mesh');
  fence(1052.325,74.265,1056.15,74.902,'Green');
  fence(1056.15,74.902,1063.84,77.294,'Green');
  fence(1063.84,77.294,1077.43,twoRiversAxis(1077.43)+3.691,'Green');
  for(const [a,b] of [
    [1077.43,1089.189],[1089.189,1105.651],[1105.651,1126.839]])
    fence(a,twoRiversAxis(a)+3.691,b,twoRiversAxis(b)+3.691,'Green');
  // A low utility shed is visible between the globe lights on the
  // left-hand mesh. Its far wall is hidden by the pines.
  put('Shed',1068.749,66.097,1.8976,{step:6.971,fenceWidth:4.162});
  for(const [u,v,w,d,h,a,r] of [
    [1056.13,81.293,7.113,8.257,2.546,.063,'#a94753'],
    [1062.813,82.12,7.838,4.189,4.278,.099,'#64433c'],
    [1058.436,95.461,8.273,6.43,2.415,.093,'#77554c'],
    [1072.52,88.676,7.806,8.286,2.637,.342,'#b44b47'],
    [1085.34,93.943,8.694,7.918,2.821,.32,'#954b48'],
    [1064.977,114.071,7.184,5.104,2.318,.14,'#968071'],
    [1085.234,116.382,9.712,6.364,2.707,.22,'#864e49'],
    [1103.39,99.086,7.82,5.95,2.862,.358,'#8e564a'],
    [1109.83,114.867,6.354,9.043,2.643,.111,'#5f7568'],
    [1096.23,66.319,5.137,6.891,2.564,-.308,'#727069']
  ])put('Cabin',u,v,a,{step:w,fenceWidth:d,h,r});
  // The kerb forms a pointed island between the lane and a shallow
  // gravel descent. Follow every change of direction, including the tip.
  const island=[[1022.702,73.364],[1023.839,72.681],[1030.121,72.016],[1037.774,71.881],
    [1043.783,72.939],[1046.927,73.578],[1039.105,74.946],[1031.38,76.919],[1025.939,76.966],[1022.702,73.364]];
  for(let i=1;i<island.length;i++){
    const [u,v]=island[i-1],[U,V]=island[i];
    turn.fence('titWestGroveSouthHotelCurb',v,-u,V,-U,{meshSeat:true});
  }
  turn.poly('sand',...island.map(([u,v])=>[v,-u]));
  // The two close pines obscure part of the overhead letters when
  // approaching from the bend. There is a gap on the left at the bay.
  for(const [u,v,h] of [[1024.643,73.969,18.632],[1024.938,73.691,17.716],
    [1037.352,74.655,16.245],[1038.071,74.874,17.118],[1038.916,74.62,16.874],
    [1038.109,79.983,14.971],[1039.183,80.643,15.46],[1042.585,80.872,16.825],
    [1004.734,71.064,17.299],[1002.691,80.577,15.73],[1002.063,66.447,14.27],
    [1015.643,75.44,15.436],[1022.883,78.851,14.807],[1041.461,57.295,17.319],
    [1042.913,59.637,16.83],[1044.287,60.112,15.44],[983.055,74.688,19.112],
    [982.422,74.975,20.434],[982.695,74.18,16.624],[987.462,70.337,17.016],
    [992.526,70.861,19.028],[993.071,72.513,17.413],[994.477,71.778,19.236],
    [1002.59,68.785,16.539],[979.155,86.67,16.119],[974.31,87.941,16.617]])
    pine(u,v,h,.66*Math.sin(u*1.155));
  // Back the dark fence with close trunks. The gate and the narrow
  // gravel descent remain visible through the gaps between them.
  for(const [u,v] of [[1023.128,75.047],[1024.825,73.467],[1033.312,75.341],
    [1035.965,75.32],[1038.098,74.318],[1039.683,80.14],[1039.868,81.252],
    [1043.444,88.323],[1045.432,89.694],[1048.22,89.417],[1049.81,91.218],
    [1047.17,82.174],[1047.093,81.936],[1044.387,79.11],[1041.642,76.027],
    [1041.336,58.466],[1041.103,57.934],[1041.918,54.19],[1033.161,53.077],
    [1016.352,51.58],[1010.327,53.7],[1011.543,52.787],
    [1047.304,58.961],[1046.947,59.551],[1047.485,56.923],
    [1048.926,67.154],[1052.673,68.834],[1054.199,67.794],[1056.166,68.162],
    [1056.191,66.428],[1056.334,55.083],[1065.13,61.136],[1066.653,60.792],
    [1069.677,61.892],[1073.385,60.422],[1060.041,54.325],[1076.669,61.176]])
    pine(u,v,16.798+1.768*Math.sin(u),.486*Math.cos(v*2));
  for(let i=0;i<179;i++){
    const u=988.435+(i*36.891)%115,v=17.31+(i*13.481)%33;
    if(besideRiversWalk(u,v,2.1)||u>1090&&v<40&&u>1108-.217*v)continue;
    pine(u,v,16.35+2.691*Math.cos(1.34*i),.57*Math.cos(u*2.347));
  }
  for(let j=0;j<21;j++){
    const t=1055.648+j*2.233;
    const d=twoRiversAxis(t)-4.994;
    pine(t,d,15.416+2.671*Math.cos(j*2.541));
    if(j%3!==1)bush(t-.218,d-.784,.748+.334*Math.sin(j));
  }
  for(const [u,v] of [[1061.81,31.323],[1076.47,56.767],[1086.577,51.882],[1095.277,39.273],
    [1073.337,49.615],[1084.672,37.455],[1052.59,43.04],[1065.213,33.342]]){
    if(!besideRiversWalk(u,v,1.839))post('Globe',u,v,0,{h:2.324});
  }
  for(let i=0;i<11;i++){
    const u=971.691+i*4.516+.642*Math.sin(i*2.345),v=twoRiversAxis(u);
    pine(u,v+5.372+.586*Math.cos(i*1.791),14.784+3.683*Math.sin(i*1.46));
    pine(u+1.8,v+8.563+1.095*Math.sin(i),17.382+1.731*Math.sin(i*.752));
    if(i===6||i===8)deciduous(u+2.812,v+6.812,6.21+i*.33);
    bush(u-.851,v+4.218,.573+.364*Math.cos(i*2));
  }
  for(let i=0;i<73;i++){
    const t=971.377+72.68*((i*.689)%1),v=93.13+(i*4.831%24);
    if(t>1031&&v<99.2||t>1040)continue;
    pine(t,v,12.917+5.24*Math.cos(i*2.48),.17*Math.sin(i));
    if(i%5===1)deciduous(t+.69,v+1.35,6.439+i%8,true);
    if(i%3===0)bush(t-.77,v-.463,1.932+.625*Math.cos(i*.86));
  }
  for(const [u,v,h] of [[1041.51,58.73,.72],[1041.347,59.171,.642],[1045.233,58.242,.959],
    [1042.218,57.226,.882],[1045.783,61.024,1.178],[1046.122,61.311,1.093],[1046.097,66.971,1.215],
    [1047.222,67.427,1.084],[1050.591,66.607,1.135],[1053.41,66.431,1.312],
    [1059.13,63.261,1.281],[1045.21,86.335,1.254],[1048.117,88.677,.864],
    [1024.83,79.916,.533],[1011.86,76.329,.572],[1009.933,76.716,.542]])bush(u,v,h);
  // White cord at knee height on pegs around the triangular clearing.
  const stakes=[[983.172,73.764],[986.855,74.782],[991.675,74.881],[996.458,73.884],
    [1000.27,72.786],[1003.59,70.683],[1003.184,65.893],[1003.914,61.246]];
  for(let i=1;i<stakes.length;i++){
    const [u,v]=stakes[i-1],[U,V]=stakes[i];
    put('Cord',u,v,0,{du:U-u,dv:V-v,end:i===stakes.length-1});
  }
  post('Three',981.798,74.937,.432,{step:.069,fenceWidth:.069});
  post('Peg',967.14,87.89,-.412,{h:.424});
  post('Peg',1033.868,76.59,-.34,{h:.567});
  detailRiversBend(turn,pine,bush,deciduous,part,put);
}

function detailRiversBend(turn,pine,bush,deciduous,part,put){
  const at=(t,v)=>twoRiversAxis(t)+v;
  const pool=points=>turn.poly('puddle',...points.map(([u,v])=>[at(u,v),-u]));
  pool([[764.664,-2.262],[765.353,-2.698],[767.482,-2.776],[769.043,-2.512],[769.631,-2.316],
        [768.435,-2.218],[767.515,-2.046],[765.867,-1.906],[765.362,-2.06]]);
  pool([[779.265,-2.413],[780.434,-2.671],[781.144,-2.64],[781.82,-2.42],[779.966,-2.29]]);
  pool([[872.171,1.58],[873.11,1.084],[874.34,.898],[875.439,.976],[876.97,1.31],[878.76,1.787],
        [879.366,2.184],[878.355,2.351],[877.246,2.166],[875.823,1.991],[874.22,2.14],[872.953,1.93]]);
  pool([[876.29,.88],[876.94,.691],[877.766,.65],[878.55,.743],[879.24,1.12],
        [880.014,1.64],[878.73,1.5],[877.581,1.195]]);
  pool([[872.39,-1.92],[873.4,-2.03],[874.971,-1.99],[875.27,-1.682],[874.361,-1.117],[873.516,-1.234]]);
  // The cut on the right follows the lane until it fans into light
  // sand. Leave a space between the trunk pairs and the tyre tracks.
  const row=(t,d,n,w,far)=>{
    for(let i=0;i<n;i++){
      const u=t+i*w+.802*Math.sin(i*2.15+t);
      const v=d+.596*Math.cos(i*1.98+.233*t);
      if(u>895&&v>0&&u<957&&!far||u>906&&u<920&&v<0&&v< -6)continue;
      if(u>919&&u<955&&v>0&&far)continue;
      if(u>968&&v<0)continue;
      const h=14.686+2.394*Math.sin(.762*u+v);
      pine(u,at(u,v),h,.675*Math.cos(1.569*u));
      if(i%3===0)bush(u+1.52,at(u+1.52,v-.34),1.136+.627*Math.sin(u),i%4===0);
    }
  };
  row(712.077,-5.985,42,6.113,false);
  row(710.995,5.495,34,5.22,false);
  row(711.284,10.825,55,4.521,true);
  row(708.286,-10.841,54,4.8,true);
  for(const [t,v,h] of [[711.697,3.54,16.3],[714.411,3.096,16.2],[715.327,3.991,18.3],
    [735.525,3.341,16.89],[736.125,3.424,17.521],[749.862,3.17,17.616],[754.13,3.713,19.961],
    [779.52,3.226,17.889],[800.385,3.04,18.237],[801.067,3.144,16.844],
    [813.639,3.288,14.682],[815.927,3.844,16.28],[822.762,3.548,16.529],[841.342,-6.656,17.324],
    [850.241,-4.332,17.561],[873.82,-3.346,15.95],[874.455,-4.102,18.53],[875.001,-3.327,16.075],
    [888.993,-3.282,17.721],[902.741,-3.739,17.986],[911.053,-5.675,16.316],
    [920.436,-6.335,15.458],[934.496,5.757,18.27],[942.836,4.037,16.53],[951.272,3.711,17.36],
    [962.134,-7.172,18.672],[964.738,-7.541,17.174],[978.229,6.478,17.667]])
    pine(t,at(t,v),h,.75*Math.sin(.617*t));
  for(const [t,v,h] of [[708.772,-4.1,10.726],[714.733,-3.564,12.554],[744.359,-4.516,10.987],
    [758.447,-7.109,9.472],[783.63,-3.719,5.48],[807.244,-4.532,8.314],[858.617,3.658,11.28],
    [862.461,4.888,13.119],[871.127,5.386,11.046],[879.512,5.007,12.68],[885.689,7.44,11.17]])
    deciduous(t,at(t,v),h);
  for(const [t,v,h] of [[831.48,4.142,14.97],[837.153,3.525,15.4],[837.882,3.85,14.102],
    [853.467,-4.296,12.34],[859.795,-4.953,14.659],[884.284,3.647,11.814]])
    deciduous(t,at(t,v),h,true);
  for(const [u,v] of [[754,3.764],[781.618,-4.369],[800.117,-2.981],[823.981,3.994],
    [839.787,4.815],[855.13,-3.357],[863.582,-3.619],[887.545,-4.786],[894.254,4.322],
    [932.611,-6.53],[943.551,6.138],[953.762,4.21]])
    for(let j=0;j<4;j++)bush(u+.723*j,at(u+.723*j,v+.509*Math.cos(j*2.6)),
      1.275+.681*Math.cos(j+u),j===1);
  part('Tag',920.107,92.921,1.119);
  part('Sticks',802.786,53.885,.317);
  part('Sticks',836.26,67.937,2.35,{small:true});
  part('Windfall',798.185,56.854,-1.187,{step:6.148,fenceWidth:.195});
  part('Windfall',904.117,111.73,-1.442,{step:9.12,fenceWidth:.174});
  part('Windfall',953.74,97.591,-1.894,{step:5.622});
  part('Twist',871.13,88.714,-.426,{step:.427,fenceWidth:.462,fork:true});
  part('Bow',849.56,68.482,-1.103,{step:.354,fenceWidth:.419});
  put('Peg',801.493,55.467,-.111,{h:.476,blue:true,step:.101,fenceWidth:.094});
  put('Poster',921.819,110.706,-1.416,{step:1.886,fenceWidth:.086});
  put('Red',922.611,114.773,-1.491,{step:.493,fenceWidth:.081});
  for(const [t,v] of [[920.198,92.824],[920.695,104.565],[918.375,107.442],[921.54,114.682],
    [924.674,111.595],[937.52,110.827],[941.446,112.158],[945.77,114.322],
    [946.92,96.791],[950.553,98.142],[961.81,91.527],[963.795,92.871],[965.292,89.384]])
    pine(t,v,17.631+1.976*Math.sin(t*.92));
  // Pines on either side of the old southward asphalt. The near
  // corner stays clear of trunks for the turn past the tilted sign.
  for(let i=0;i<30;i++){
    const v=-43.083+3.777*i+.267*Math.cos(i*2.186),t=976.1+(v+29.34)*.0405;
    pine(t-4.478+.449*Math.sin(i*1.048),v,16.641+1.39*Math.cos(i*2.426));
    if(i%3===0)pine(t-6.726,v+.82,15.911+1.861*Math.sin(i));
    if(i!==3&&i!==4)pine(t+7.328+.62*Math.sin(i*1.567),v+1.559,15.887+1.892*Math.sin(i*1.26));
  }
}

// Work in the same frame as the cars, kerbs and trees. The fan on the
// north side has a neighbour running diagonally along the pines. The two
// asphalt mouths in the other direction meet at the edge of the gate.
function paintTwoRiversGround(g,q,cx,cz,reach){
  const X=cx+4471.51,Z=cz-4294.48,u=-.989521*X-.144319*Z,v=.144319*X-.989521*Z;
  const r=reach*1.175;
  const near=(l,b,R,t)=>l<u+r&&R>u-r&&b<v+r&&t>v-r;
  if(!near(874,4,1157,158))return;
  g.save();
  g.translate(-4471.51,4294.48);g.rotate(Math.atan2(-43.95,-301.35));
  g.lineJoin=g.lineCap='round';
  function line(color,width,...pts){
    g.beginPath();
    for(let i=0;i<pts.length;i+=2)i?g.lineTo(pts[i],pts[i+1]):g.moveTo(pts[i],pts[i+1]);
    g.strokeStyle=color;g.lineWidth=width;g.stroke();
  }
  function dot(x,y,w,h,ang,c){
    if(x<u-r-w||x>u+r+w||y<v-r-w||y>v+r+w)return;
    g.beginPath();g.ellipse(x,y,w,h,ang,0,Math.PI*2);g.fillStyle=c;g.fill();
  }
  const noise=(j,k=0)=>{const a=Math.sin(j*719.9+k*13.518)*17536.294;return a-Math.floor(a)};
  const earth=['#ccb38480','#6a503f68','#a5916c9c','#5c513a6d'];
  if(near(904,94,961,134)){
    // Distinct right-hand sand fork, spreading to the edge of the
    // pavement with two pairs of tracks and a rib of undisturbed grass.
    const roads=[
      [919.74,97.704,923.766,103.453,925.031,106.34,927.132,115.839,931.02,120.813],
      [921.127,97.273,926.25,101.404,934.058,105.477,943.25,109.551,955.82,112.861]
    ];
    dot(926.08,101.946,8.981,3.719,.448,'#a5815a');
    dot(924.332,102.331,6.741,3.314,.719,'#bd9f73');
    for(let j=0;j<roads.length;j++){
      const path=roads[j];
      line('#866446',3.391,...path);line('#b9a17c',2.99,...path);
      for(const d of [-1,1]){
        const track=[];
        for(let i=0;i<path.length;i+=2){
          const a=Math.max(0,i-2),b=Math.min(i+2,path.length-2);
          const angle=Math.atan2(path[b+1]-path[a+1],path[b]-path[a]);
          track.push(path[i]-.746*Math.sin(angle)*d,path[i+1]+.746*Math.cos(angle)*d);
        }
        line('#886c4c',.516,...track);line('#ccac7a',.268,...track);
      }
    }
    for(let i=0;i<(q?561:142);i++)dot(929.56+16.9*(noise(i)-.5),99.429+8.811*noise(i,5),
      .04+.413*noise(i,2),.026+.186*noise(i,3),noise(i,1),earth[i%4]);
  }
  if(near(977,19,1139,119)){
    // Angle of the descent on the right, with a much paler island.
    const cut=[];
    function curve(x,y,X,Y,Q,W){
      for(let j=0;j<19;j++){
        const a=j/18,b=1-a;
        cut.push(x*b*b+2*a*b*X+Q*a*a,y*b*b+2*a*b*Y+W*a*a);
      }
    }
    curve(1008.416,73.94,1019.56,73.233,1026.871,78.207);
    curve(1026.871,78.207,1038.217,81.514,1042.218,87.173);
    curve(1042.218,87.173,1049.733,99.878,1050.844,115.821);
    line('#63463495',6.163,...cut);line('#8b6950',4.388,...cut);line('#8e7555',3.408,...cut);
    for(const d of [-1,1]){
      const track=cut.map((t,i)=>t+d*(i%2?.492:-.673));
      line('#614c3a6e',.854,...track);line('#a58c686b',.634,...track);
    }
    for(let j=0;j<(q?1072:201);j++){
      const a=noise(j),x=1014.33+34.824*a,y=74.121+14.076*a*a+(noise(j,3)-.5)*7.951;
      dot(x,y,.017+.197*noise(j,2),.021+.042*noise(j,1),noise(j,6),earth[j%4]);
    }
    g.beginPath();
    for(const [x,y] of [[1022.7,73.364],[1023.839,72.681],[1030.121,72.016],[1037.774,71.881],
      [1043.783,72.939],[1046.927,73.578],[1039.105,74.946],[1031.38,76.919],[1025.939,76.966]])
      g.lineTo(x,y);
    g.fillStyle='#bdac8c';g.fill();
    // Walks visible beyond the wickets. Keep the two branches separate
    // around the trees and the white planters.
    paintRiversPavers(g,line,q);
    g.save();
    g.beginPath();g.moveTo(1045.432,62.027);g.lineTo(1045.572,67.324);
    g.lineTo(1057.569,65.754);g.lineTo(1052.451,58.706);g.closePath();
    g.fillStyle='#88867c';g.fill();g.clip();
    for(let j=-10;j<40;j++)line('#4e493e6d',.021,1045.38,57.768+j*.319,1055.29,56.479+j*.319);
    for(let j=0;j<37;j++)line('#5450466d',.019,1044.4+j*.349,56,1045.65+j*.349,68);
    for(let j=0;j<4;j++)line('#b89b63',.17,1046.14+j*2.114,62.343,1046.82+j*2.114,66.51);
    g.restore();
  }
  if(near(983,48,1051,80)){
    // Pine needles collect on top of the old bitumen. From the
    // approach the broad apron merges smoothly with the narrower lane.
    g.beginPath();
    g.moveTo(986.572,77.849);g.lineTo(997.434,74.223);
    g.quadraticCurveTo(1007.168,70.579,1006.442,64.026);
    g.lineTo(1006.454,57.314);g.lineTo(1009.43,52.413);g.lineTo(1037.789,53.302);
    g.lineTo(1041.057,54.887);g.lineTo(1042.131,57.983);g.lineTo(1042.335,60.856);
    g.lineTo(1045.687,62.17);g.lineTo(1045.709,69.714);
    g.lineTo(1034.391,70.08);g.lineTo(1014.776,72.127);g.closePath();
    g.lineWidth=1.214;g.strokeStyle='#78583ece';g.stroke();
    g.fillStyle='#66676c';g.fill();
    g.save();g.clip();
    const wear=['#9d9a964c','#a1a1a45e','#48434744','#39333628','#b0aaa252'];
    for(let i=0;i<390;i++){
      const x=1005.799+40.76*noise(i),y=51.983+20.051*noise(i,1);
      const n=.26+1.587*noise(i,3),a=noise(i,5);
      dot(x,y,n,n*.582,a,wear[i%5]);
      if(q)for(let k=0;k<8;k++){
        const d=2*(noise(i,12+k)-.5);
        dot(x+d*n,y+.685*n*Math.sin(i+k),.052+.476*noise(i,k),.137*noise(i,k+5)+.043,
          a+1.254*k,wear[i%5]);
      }
    }
    for(const [x,y,w,h] of [[1035.583,59.098,.58,.334],[1023.107,65.006,.415,.253],
      [1032.207,58.051,.339,.187],[1017.316,67.461,.355,.129],[1017.627,67.479,.278,.219]]){
      for(let j=0;j<5;j++)dot(x+.116*Math.cos(j),y+.08*Math.sin(1.756*j),
        w*(1.134-j*.141),h,j*.34,'#382b2433');
    }
    line('#35302e91',.039,1027.357,69.4,1027.844,68.193,1027.754,67.866,1028.046,66.321,
      1028.677,65.211,1028.692,64.438,1028.843,64.212);
    line('#48393080',.042,1010.284,65.76,1014.512,64.877,1014.636,64.508,1016.665,64.771);
    if(q)for(let j=0;j<2871;j++){
      const x=1005+41*noise(j,7),y=52+19*noise(j,5);
      dot(x,y,.015+.082*noise(j,1),.012+.033*noise(j,2),noise(j,9)*6.28,wear[j%5]);
    }
    g.restore();
  }
  g.restore();
}

function paintTwoRiversLane({g,q,run,spot,stroke,noise,jitter,start,end,ease}){
  // The driving strip narrows beyond the paved apron. The rusty line
  // of needles is continuous even where the kerb changes direction.
  run(start,end,0);stroke('#7f7f80',2.352);
  for(const d of [-1,1]){
    const edge=t=>1.15+.407*ease((74-t)/20)+.071*jitter(t);
    const bare=d===1;
    const seam=bare?'#887769':'#74665c';
    if(bare){
      run(0,51,t=>edge(t)+.464+.346*jitter(t*.32,7));
      stroke('#886b4c',1.489);stroke('#a28a62',.826);
    }else{
      run(0,31,t=>-3.407+.319*jitter(t,18));stroke('#806345b0',3.09);stroke('#a29471a8',1.213);
    }
    run(start,end,t=>d*(edge(t)+.331+.126*jitter(t,8)),.208);
    stroke(seam+'b5',1.213);stroke('#baa17781',.932);
    run(start,end,t=>d*(edge(t)+.052+.111*jitter(t,2)),.152);
    stroke('#94785880',.747);stroke('#7654357d',.341);
    run(start,end,t=>d*(edge(t)-.319));
    stroke('#828385',.743);
    run(start,end,t=>d*(.758+.055*jitter(t*.471)));
    stroke('#a2a3a13e',.553);
    if(!bare){
      run(32,75,t=>-2.239-.15*jitter(t,5),.22);
      stroke('#765b4286',1.177);stroke('#90694c96',.469);
    }
    for(let i=Math.ceil(start*5);i<end*5;i++){
      const t=i/5,v=d*(edge(t)+.19+.416*jitter(t,7));
      spot(t,v,.26+.36*noise(i),.07+.154*noise(i,5),i%4?'#99745073':'#59422e97',.264*jitter(i,1));
      if(q)for(let k=0;k<6;k++){
        spot(t+.281*noise(i,k+1),v+.634*jitter(i,k),.022+.086*noise(i,k),
          .014+.041*noise(i,3),['#c2a678b5','#61452c9a','#bc7c3e9b','#7044278d','#d5b27793'][k%5],.714*k);
      }
    }
  }
  for(let j=Math.ceil(start*2);j<end*2;j++){
    const t=j/2,y=jitter(t,7)*1.13;
    if(t>35&&t<106||j%3===0){
      const size=.12+.54*noise(j,11);
      for(let i=0;i<6;i++)spot(t+size*jitter(i,j),y+.416*jitter(i*j,8),
        size*(.36+.595*noise(i,j+1)),.063+.226*noise(i,j),j%3===1?'#54545732':'#bebdb643',jitter(i));
    }
  }
  for(const [a,b,v] of [[15.233,18.453,.352],[37.714,38.93,-.886],
    [53.662,54.882,.022],[64.561,71.916,.917],[68.741,74.106,-.551],[77.443,80.687,.084]]){
    run(a,b,t=>v+.119*jitter(t*1.3,1),.072);stroke('#54515343',.216);stroke('#3e383976',.052);
  }
  run(113,181,t=>.107*jitter(t));stroke('#a982574e',.786);
}

function paintTwoRiversVerge({g,q,run,spot,stroke,noise,jitter,start,end,ease,d,side}){
  const north=d===-1;
  const left=t=>side(t)+d*.248*jitter(t*.256,d);
  run(0,401.3,left);
  stroke(north?'#726a4b':'#816347',3.318);
  stroke(north?'#83664c':'#956e4e',2.165);
  if(north){
    run(183,402.51,t=>left(t)-.436*jitter(t*.176,1));stroke('#7d70459c',1.064);
    const cut=t=>-3.69-.424*Math.sin((1110.701-t)*.156)-.179*jitter(t,2);
    run(187,402,cut);
    stroke('#5e442ea1',1.172);stroke('#48372d89',.589);stroke('#98755a91',.17);
    for(const d of [-1,1]){
      run(199,400,t=>cut(t)+d*.848+.122*jitter(t,d));stroke('#b1996a97',.391);
    }
    run(117.5,160.8,t=>left(t)-.815);stroke('#986b41',2.644);stroke('#8f6e4a',1.241);
    run(156.4,177.4,t=>-3.913+.417*jitter(t,2));stroke('#b99665aa',2.265);
  }else{
    // A fan of compressed needles on the inside of the long bend.
    for(const [t,h,l,y] of [[250.3,3.682,14.61,4.421],[260.81,2.786,9.573,4.13],
      [356.348,2.052,10.178,3.387],[317.468,2.241,13.118,3.584]]){
      spot(t,y,l,h,'#8e6847',-.085);
      spot(t,y,l-.62,h*.761,'#a5845a',-.075);
    }
    const swept=t=>left(t)+ease((t-231)/23)*ease((281-t)/15)*1.273;
    for(const k of [-1,1]){
      run(216,401,t=>swept(t)+k*.723+.139*jitter(t*.739),.196);
      stroke('#634a3896',.81);stroke('#a88d6399',.519);
    }
    run(118.61,192.622,t=>left(t)+.224*jitter(t,8),.259);
    stroke('#68462e',1.628);stroke('#49382b',.789);stroke('#7e583d',.413);
    run(119.11,190.45,t=>left(t)+1.244);stroke('#65703f',.646);
    run(134.51,182,t=>left(t)-.72);stroke('#c29b70ab',.343);
    run(0,100.64,t=>left(t)+.867*jitter(.122*t));stroke('#9d8053',1.631);
  }
  for(let j=Math.ceil(start*4);j<Math.min(end,402)*4;j++){
    const t=j/4,y=left(t)+(noise(j,7)-.5)*3.277;
    spot(t,y,.092+.473*noise(j,4),.088+.133*noise(j,2),
      j%2===0?'#6e492d48':j%5===3?'#5c631f6b':'#ac825b80',.273*jitter(j));
    if(q)for(let i=0;i<4;i++)spot(t+.327*noise(j,i),y+1.198*jitter(j,i),.026+.14*noise(j,i+2),
      .014+.034*noise(j,i+4),['#b48150a8','#683d21a6','#a080459d','#45332478'][i],i+j);
  }
}

function paintTwoRiversWear({g,q,run,spot,stroke,noise,jitter,start,end,ease,xy}){
  // Westbound traffic follows decreasing chainage. The pot holes and
  // the pools are therefore on opposite sides in this frame.
  for(const [l,r,y,h] of [[2.384,18.798,.738,.364],[65.477,83.714,-.176,.651],
    [110.32,119.732,.821,.419],[144.262,154.942,-1.132,.356],
    [207.425,221.114,-1.172,.918],[209.462,219.813,.931,.433],[246.429,264.747,.941,.391],
    [265.032,304.862,-.653,.246],[267.668,302.483,.873,.451],[314.642,342.13,1.049,.742],
    [325.446,343.727,-.06,.53],[378.329,393.766,.883,.359]]){
    run(l,r,t=>y+.241*jitter(t*.33,23)+.103*jitter(t,6),.15);
    stroke('#453f3949',h*1.565);stroke('#2f2c2d63',h*.681);
    if(q)for(let k=0;k<(r-l)*4;k++)
      spot(l+k*.25,y+.319*jitter(k*.333),.157*noise(k,4)+.138,h*.136,'#3328313d',jitter(k));
  }
  // The only contiguous asphalt is the junction at the old blue
  // fence. Clear the shoulder across its third arm and restore ruts.
  if(start<120&&end>103){
    const row=[[117.92,1.02],[117.654,-1.427],[113.85,-2.085],[112.43,-3.129],
      [108.43,-1.546],[107.16,-.764],[109.653,.832],[113.836,1.472]];
    g.beginPath();
    for(const [t,d] of row)g.lineTo(...xy(t,d));
    g.closePath();g.fillStyle='#858384';g.fill();
    for(let j=0;j<79;j++)spot(109.63+6.6*noise(j),-.45+1.227*jitter(j),.073+.233*noise(j,3),
      .067+.089*noise(j,5),j%2?'#5554564b':'#adaba43b',.724*jitter(j));
  }
  for(const [t,v,l,a] of [[35.827,.237,2.717,1.411],[89.174,-.37,2.047,-1.459],
    [136.42,.563,1.983,.786],[166.74,.386,1.324,.08],[182.476,-.388,1.437,-.32],
    [212.24,-.078,2.703,1.385],[244.281,.504,2.057,.154],[277.869,-.537,1.932,.156],
    [331.512,.014,2.958,-1.255],[386.081,-.814,1.37,.925]]){
    if(t<start-l||t>end+l)continue;
    g.beginPath();
    for(let j=0;j<27;j++){
      const x=l*(j/26-.5),y=.092*jitter(j,t);
      g.lineTo(...xy(t+x*Math.cos(a)-y*Math.sin(a),v+x*Math.sin(a)+y*Math.cos(a)));
    }
    stroke('#51403d73',.084);stroke('#353438ab',.027);
  }
}

// The steelwork carries cut-out letters, not a solid billboard. Keeping
// the background transparent lets the tree crowns show between the words.
function paintTwoRiversSigns(g,{rect,paint,reserve}){
  function tile(name,width,draw){
    const at=reserve(width,64);
    if(!at)throw Error('Missing hotel atlas slot '+name);
    paint(name,width,64,draw,...at);
  }
  function letters(s,x,y,font,w,fill,rim,line=3){
    g.font=font;g.textAlign='center';g.textBaseline='middle';
    g.lineJoin='round';g.lineWidth=line;
    if(rim){g.strokeStyle=rim;g.strokeText(s,x,y,w)}
    g.fillStyle=fill;g.fillText(s,x,y,w);
  }
  const ivory='#fffaf1',blue='#16358a';
  for(let i=0;i<5;i++)tile('rivers'+i,640,()=>{
    g.translate(2,2-i*60);
    const line='ГОСТИНИЧНЫЙ КОМПЛЕКС';
    for(let j=0;j<line.length;j++){
      const d=(j/(line.length-1)-.5)*2;
      const x=286+215*d,y=39+97*d*d;
      g.save();g.translate(x,y);g.rotate(Math.atan(.909*d));
      letters(line[j],0,0,'bold 35px Georgia, serif',22,blue,ivory,5.27);
      g.restore();
    }
    // Hand-traced shaped strokes keep the monogram legible on
    // browsers without a Cyrillic calligraphic face.
    g.beginPath();
    g.moveTo(182,140);
    g.bezierCurveTo(209,163,277,141,261,103);
    g.bezierCurveTo(237,57,171,87,193,113);
    g.bezierCurveTo(215,136,246,93,217,96);
    g.bezierCurveTo(211,97,208,104,214,106);
    g.moveTo(183,141);
    g.bezierCurveTo(240,150,240,74,283,88);
    g.moveTo(284,146);
    g.bezierCurveTo(326,158,330,71,376,88);
    g.moveTo(287,140);
    g.bezierCurveTo(308,138,325,157,332,141);
    g.moveTo(320,125);
    g.bezierCurveTo(365,134,373,93,337,87);
    g.bezierCurveTo(286,75,275,128,304,120);
    g.bezierCurveTo(321,116,317,93,304,102);
    for(const dir of [-1,1]){
      g.moveTo(286,167);g.bezierCurveTo(286+31*dir,143,286+137*dir,196,286+146*dir,154);
      g.moveTo(286+91*dir,176);g.quadraticCurveTo(286+80*dir,176,286+106*dir,159);
    }
    g.moveTo(286,166);g.bezierCurveTo(253,194,319,194,286,166);
    g.lineCap='round';
    g.lineWidth=13;g.strokeStyle=ivory;g.stroke();
    g.lineWidth=8.65;g.strokeStyle=blue;g.stroke();
    g.lineWidth=2.1;g.strokeStyle='#529ad3';g.stroke();
    letters('“ДВЕ РЕКИ”',349,249,'bold 96px Georgia, serif',406,blue,ivory,6.12);
  });
  // Only the lettering on the green notice is too small to transcribe.
  tile('riversTurn',224,()=>{
    rect(0,0,224,64,'#152c63');rect(3,27,218,25,'#f3d54b');
    g.beginPath();g.moveTo(4,26);g.lineTo(124,16);g.lineTo(121,21);g.lineTo(209,11);
    g.lineTo(106,25);g.lineTo(107,21);g.closePath();g.fillStyle='#be3224';g.fill();
    g.beginPath();g.moveTo(41,52);g.lineTo(92,43);g.lineTo(216,30);g.lineTo(193,49);
    g.closePath();g.fillStyle='#bd3527';g.fill();
    letters('Администрация г. Белгорода',118,6,'bold 8px Arial',148,ivory);
    letters('Муниципальное учреждение',79,12,'bold 7px Arial',120,ivory);
    letters('“ЭЛЕКТРОНИКА”',112,40,'bold 24px Georgia, serif',217,'#186494',ivory,2);
    letters('Россия, Белгородская область',119,57,'bold 8px Georgia, serif',169,ivory);
  });
  tile('riversHours',96,()=>{
    rect(0,0,96,64,'#d0cbac');rect(4,4,88,56,'#135740');
    for(let j=0;j<5;j++)for(let i=0;i<4;i++)
      rect(11+i*19,11+9.484*j,12+3.16*Math.sin(i+j*3),j?2:4,'#ecdcb8');
  });
  tile('riversMesh',96,()=>{
    for(const a of [-1,1]){
      g.beginPath();
      for(let j=-10;j<22;j++){
        g.moveTo(j*7.667,0);g.lineTo(j*7.667+55.2*a,64);
      }
      g.strokeStyle=a>0?'#344344':'#4d524a';g.lineWidth=1.168;g.stroke();
    }
  });
  for(let i=0;i<3;i++)tile('riversFire'+i,176,()=>{
    g.translate(2,2-60*i);
    rect(-2,-2,176,184,'#edc85b');rect(0,0,84,180,'#8e2718');
    for(let j=0;j<4;j++){
      g.save();g.translate(3+j%2*40,35+Math.floor(j/2)*58);
      rect(0,0,38,56,['#4a3831','#cc6332','#d78732','#462729'][j]);
      for(let k=0;k<8;k++){
        g.beginPath();
        g.moveTo(k*3.86+1,56);g.lineTo(k*3.86+4,26+17*Math.sin(k*5+j));
        g.lineTo(k*3.86+8,56);g.fillStyle=['#a32112','#efe056','#e98f1a'][k%3];g.fill();
      }
      g.restore();
    }
    letters('ЛЕС',42,17,'bold 24px Arial',71,'#f9d55d');
    letters('ОТ ОГНЯ',42,166,'bold 17px Arial',78,'#ffc554');
    for(let row=0;row<20;row++)for(let j=0;j<4;j++)
      rect(92+j*17.822,12+8*row,13.418+2.7*Math.cos(j+row*2),row%5?2.36:4.29,
        row%5?'#5c6948':'#366242');
  });
}

function drawTwoRiversArch(B,F,q){
  const {p,box}=F,steel='#22466a',blue='#16345e',rust='#94342c',red='#b14635';
  const pipe=(a,b,r,c)=>B.rod(p(...a),p(...b),r,c,q?6:4);
  // A single, laced four-angle support to the right of the driving
  // line. Do not box in the volume beneath the lettering.
  box(0,-.074,0,.579,.173,.608,'#857669');
  box(0,.099,0,.522,.04,.564,'#393936');
  for(const d of [-1,1]){
    for(const z of [-.212,.212]){
      box(.197*d,.139,z,.061,3.126,.061,steel);
      if(q){
        F.post(.216*d,.139,1.128*z,.024,.044,'#664933');
        B.tri(p(.195*d,.142,z),p(.195*d,.553,z),p(.054*d,.142,z),blue,.72);
      }
    }
    const n=q?6:3;
    for(let i=0;i<n;i++){
      const y=.229+2.982*i/n,h=2.982/n;
      pipe([-.191*d,y,.212*d],[.191*d,y+h,.212*d],.021,blue);
      pipe([.197*d,y,.212*d],[.197*d,y+h,-.212*d],.018,steel);
      if(q){
        pipe([.191*d,y,.212*d],[-.191*d,y+h,.212*d],.019,steel);
        pipe([.197*d,y,-.212*d],[.197*d,y+h,.212*d],.017,blue);
      }
    }
  }
  for(const y of [.191,1.221,2.184,2.693,3.158])
    for(const d of [-1,1]){
      box(0,y,.224*d,.444,.044,.027,steel);
      box(.21*d,y,0,.031,.044,.448,blue);
    }
  // The mast continues behind the curved band. At the top its last
  // two uprights protrude above the lettering.
  for(const d of [-1,1]){
    for(const z of [-.206,.206])
      box(.197*d,3.239,z,.038,2.822,.038,steel);
    for(let i=0;i<5;i++){
      const y=3.246+.563*i;
      pipe([.197*d,y,.206*d],[-.197*d,y+.563,.206*d],.015,steel);
      pipe([.197*d,y,.206*d],[.197*d,y+.563,-.206*d],.015,steel);
    }
    pipe([.197*d,6.061,.206*d],[.197*d,6.061,-.206*d],.031,steel);
    pipe([.197*d,6.061,.206*d],[-.197*d,6.061,.206*d],.031,steel);
    for(const side of [-1,1]){
      let last;
      for(let j=0;j<=9;j++){
        const a=j*Math.PI/18;
        const x=side*(.21+(1-Math.cos(a))*(side>0?.805:1.291));
        const e=[x,2.373+.88*Math.sin(a),(.213+.178*Math.sin(a))*d];
        if(last)pipe(last,e,.033,blue);
        last=e;
      }
    }
  }
  // Coordinates on the two red frames match the cut letters. The
  // base rail projects a little further right than the top arch.
  const scale=5.642/636,center=-1.74,H=2.349,base=3.24;
  const pos=(x,y,z)=>[center+(x-318)*scale,base+(300-y)*H/300,z];
  const arc=(t,z)=>pos(6+t*562,7+188*(t*2-1)**2,z);
  const N=q?20:10;
  for(const z of [.397,-.397]){
    const lower=t=>pos(41+t*493,67+128*(t*2-1)**2,z);
    for(let j=0;j<N;j++){
      pipe(arc(j/N,z),arc((j+1)/N,z),.033,z>0?red:rust);
      pipe(lower(j/N),lower((j+1)/N),.022,rust);
    }
    for(const [x,y,X,Y] of [[6,195,568,195],[6,195,67,296],[568,195,629,296],[67,296,629,296]])
      pipe(pos(x,y,z),pos(X,Y,z),.034,rust);
    if(q)for(const d of [-1,1]){
      const x=286+123*d;
      pipe(pos(x,43,z),pos(x,195,z),.011,rust);
      pipe(pos(x+39,195,z),pos(x+52,296,z),.009,rust);
    }
  }
  for(let i=0;i<=8;i++)
    pipe(arc(i/8,-.4),arc(i/8,.4),.026,rust);
  for(const y of [195,296])for(let i=0;i<=4;i++){
    const x=(y===195?6:67)+140.5*i;
    pipe(pos(x,y,-.403),pos(x,y,.403),.029,rust);
    if(q&&i<4)pipe(pos(x,y,-.382),pos(x+140.5,y,.382),.016,rust);
  }
  for(let i=0;i<5;i++)
    F.plane(center,base+(4-i)*H/5,.437,5.642,H/5,'white','rivers'+i,1.057);
}

function drawTwoRiversGate(B,F,o,q){
  const {p,box}=F,w=o.step,tube='#49372b',edge='#574737',dark='#362d2b';
  const rod=(x,y,X,Y,r,c)=>B.rod(p(x,y,.002),p(X,Y,.002),r,c,4);
  for(const d of [-1,1]){
    box(d*(w/2-.022),.05,0,.043,2.034,.058,tube);
    if(!o.open){
      F.post(d*(w/2-.016),-.087,-.012,.045,2.244,dark,.045,7);
      box(d*(w/2-.016),2.146,-.012,.096,.037,.089,edge);
    }
  }
  for(const y of [.105,.727,.949,2.021])box(0,y,0,w,.039,.045,tube);
  const n=Math.ceil(w/.15);
  for(let i=1;i<n;i++)box(w*(i/n-.5),.135,-.013,.018,1.883,.018,tube);
  for(const d of [-1,1]){
    rod(d*(w/2-.019),.968,0,2.021,.019,edge);
    if(q)rod(d*(w/2-.047),.122,0,.742,.018,dark);
  }
  if(q){
    const c=Math.floor(w/.205),r=Math.min((w-.062)/(2*c),.091);
    for(let i=0;i<c;i++){
      const x=(i+.5-c/2)*r*2;
      for(let j=0;j<10;j++){
        const a=j*Math.PI/5,b=a+Math.PI/5;
        rod(x+r*Math.cos(a),.857+r*Math.sin(a),x+r*Math.cos(b),.857+r*Math.sin(b),.011,edge);
      }
    }
    for(const y of [.289,1.794]){
      const x=o.open?w/2-.066:-w/2+.065;
      box(x,y,.043,.125,.043,.04,dark);
      F.post(x,y-.054,.035,.02,.157,'#655342');
    }
    if(o.open)box(-w/2+.081,.893,.054,.137,.04,.114,edge);
  }
  if(!o.open&&!o.hinge){
    box(.154,1.078,.05,.707,.457,.049,dark);
    F.plane(.154,1.096,.076,.674,.421,'white','riversHours');
  }
}

function drawTwoRiversFence(B,F,o,q,world){
  // Sample both feet. This keeps the posts buried on the dip between
  // the drive and the red-roofed lodge without bending a whole fence.
  const {p,box}=F,w=o.step,L=-w/2,R=w/2,type=o.style;
  const y=x=>{const [a,b,c]=p(x,0);return world.surface(a,c)-b};
  const yl=y(L),yr=y(R);
  const strip=(base,h,z,color,m='',light=.872)=>
    B.quad(p(L,yl+base,z),p(R,yr+base,z),p(R,yr+base+h,z),p(L,yl+base+h,z),color,m,light);
  const bar=(h,r,c,z=0)=>B.rod(p(L,yl+h,z),p(R,yr+h,z),r,c,4);
  if(type==='Blue'||type==='Mesh'){
    const blue=type==='Blue',H=blue?1.314:1.923;
    const c=blue?'#22648b':'#384440',light=blue?'#3984a6':'#515858';
    box(L,yl-.128,0,.074,H+.205,.078,c);
    for(const h of [.121,H])bar(h,.034,c);
    if(blue)bar(.686,.024,c);
    if(!blue){
      if(q)strip(.131,H-.121,.004,'#dcdeda','riversMesh',.94);
      else bar(.864,.012,c);
    }else{
      const n=Math.ceil(w/(q?.096:.246));
      for(let j=1;j<n;j++){
        const t=j/n;
        box(L+w*t,yl+(yr-yl)*t+.123,.003,q?.022:.025,H-.079,.019,light);
      }
    }
    return;
  }
  if(type==='Panel'){
    strip(-.118,1.467,0,'#939c9b');
    box(L,yl-.16,.012,.132,1.647,.163,'#b8bfbc');
    for(const h of [.081,.689,1.326]){
      strip(h-.036,.039,.007,'#636d70');
      bar(h,.038,'#c4c6be',.014);
    }
    if(q)for(let i=1;i<Math.floor(w/.16);i++){
      const t=i*.16/w;
      box(L+w*t,yl+(yr-yl)*t+.127,.01,.021,1.153,.016,'#abb3b1');
    }
    return;
  }
  const green=type==='Green',shed=type==='Shed';
  const H=green?1.847:shed?2.009:1.589;
  const color=green?'#33604c':shed?'#77624e':'#654f3f';
  strip(-.087,H+.084,0,color);
  box(L,yl-.124,-.023,.081,H+.178,.075,green?'#253c35':'#433930');
  bar(H,.039,green?'#697864':'#867568');
  if(q){
    const n=Math.ceil(w/.181);
    for(let j=1;j<n;j++)box(L+j*w/n,yl+(yr-yl)*j/n,.007,.039,H-.039,.031,
      green?'#416957':'#6d5945');
    bar(.34,.027,'#393c35',-.037);
    bar(H-.27,.029,'#42443c',-.037);
  }
}

function drawRiversLodge(B,F,o,q){
  const {p,box}=F,half=o.step/2,D=o.fenceWidth/2,R=half+.31,Z=D+.36;
  const flat=o.h>4,primary=o.r==='#a94753',small=o.h<2.5;
  const wall=flat?'#c3d6c6':small?'#bccbb2':'#a0c6b7';
  const skirt=flat?'#695067':'#647469',trim=flat?'#bb9aaf':'#e5e5d7';
  const eaves=primary?1.983:o.h,top=primary?4.463:o.h+(small?1.25:1.824);
  box(0,-.896,0,2*half,1.169,2*D,skirt);
  box(0,.27,0,2*half,eaves-.27,2*D,wall);
  if(flat){
    box(0,eaves-.313,0,o.step+.226,.335,o.fenceWidth+.23,skirt);
    box(0,eaves,0,o.step+.317,.083,o.fenceWidth+.321,o.r);
    box(0,eaves-.089,0,o.step+.279,.07,o.fenceWidth+.288,trim);
  }else{
    for(const d of [-1,1]){
      B.tri(p(half*d,eaves,D),p(half*d,top,0),p(half*d,eaves,-D),wall,d===1?.71:.839);
      const Y=eaves-(top-eaves)*.36/D;
      B.quad(p(-R,Y,Z*d),p(R,Y,Z*d),p(R,top,0),p(-R,top,0),o.r,'',d>0?.992:.752);
      box(0,Y-.141,Z*d,R*2,.157,.081,trim);
      box(0,Y+.009,Z*d,R*2+.047,.058,.094,o.r);
      for(const side of [-1,1]){
        const x=R*side;
        B.quad(p(x,Y-.151,Z*d),p(x,top-.153,0),p(x,top,0),p(x,Y,Z*d),trim,'',.761);
        B.rod(p(x,Y+.023,Z*d),p(x,top+.023),.052,o.r,5);
        box(half*side,.152,D*d,.111,eaves-.152,.114,trim);
      }
      if(q){
        for(let i=1;i<=16;i++){
          const f=i/17;
          B.rod(p(-R,Y+(top-Y)*f+.012,Z*d*(1-f)),p(R,Y+(top-Y)*f+.012,Z*d*(1-f)),
            .011,primary?'#843f46':'#653e37',3);
        }
        for(let i=1;i<40;i++){
          const x=R*(i/20-1);
          B.rod(p(x,Y+.041,Z*d),p(x,top+.028,0),.027,primary?'#bc5554':o.r,4);
        }
        for(let y=.387;y<Y-.088;y+=.152){
          B.quad(p(-half,y,d*(D+.003)),p(half,y,d*(D+.003)),
            p(half,y+.02,d*(D+.003)),p(-half,y+.02,d*(D+.003)),skirt,'',.935);
        }
      }
    }
    B.rod(p(-R-.047,top+.041,0),p(R+.047,top+.041,0),.093,o.r,7);
    if(q&&primary){
      box(-1.532,3.717,-.052,.493,1.088,.445,'#7f7972');
      box(-1.532,4.822,-.052,.578,.096,.579,'#52514d');
    }
  }
  for(const a of [0,Math.PI,Math.PI/2,-Math.PI/2]){
    const face=B.frame(...p(0,0),F.a+a),side=Math.abs(a)===Math.PI/2;
    const d=side?half:D,w=side?D:half,n=w>3.32?3:2;
    for(let i=0;i<n;i++){
      const x=w*1.466*((i+.5)/n-.5),door=a===0&&i===0&&!flat;
      const bottom=door?.24:.628,h=door?Math.min(eaves-.354,1.811):1.056;
      const width=door?.922:w<2.759?.836:1.064;
      face.plane(x,bottom-.053,d+.027,width+.14,h+.136,'#68716d');
      face.plane(x,bottom,d+.042,width,h,door?'#738776':'#d7e3de',door?'':'window'+(primary?2:5),.895);
      if(q){
        for(const y of [bottom-.05,bottom+h])
          face.box(x,y,d+.07,width+.183,.066,.136,trim);
        for(const s of [-1,1])face.box(x+s*(width+.071)/2,bottom,d+.06,.063,h,.081,trim);
        if(door){
          face.box(x+.293,1.073,d+.099,.151,.025,.096,skirt);
          face.box(x,-.22,d+.222,1.164,.448,.443,'#848579');
        }
      }
      if(flat&&a!==0)
        face.plane(x,3.02,d+.036,width,1.083,'#d7dfdc','window1');
    }
    if(!flat&&side&&w>2.66){
      face.plane(0,eaves+.277,d+.022,.694,.585,'#e1dfd3','window3');
      face.box(0,eaves+.211,d+.063,.857,.067,.136,trim);
    }
  }
}

function drawTwoRivers(B,F,o,q,k,world){
  const {p,box,post,plane,disk}=F;
  const dark='#3a3b36',green='#264843',brown='#665345',ivory='#e0dfd4';
  const rod=(a,b,r,c)=>B.rod(p(...a),p(...b),r,c,q?6:4);
  switch(k){
    case 'Arch':drawTwoRiversArch(B,F,q);break;
    case 'Fence':drawTwoRiversFence(B,F,o,q,world);break;
    case 'Gate':drawTwoRiversGate(B,F,o,q);break;
    case 'Cabin':drawRiversLodge(B,F,o,q);break;
    case 'Shed':{
      const R=o.step/2,D=o.fenceWidth/2;
      box(0,-.339,0,R*2,3.222,D*2,'#acb8b2');
      box(0,2.842,0,R*2+.57,.163,D*2+.567,'#ccc9bb');
      box(0,3.004,0,R*2+.733,.116,D*2+.598,'#59564d');
      box(0,-.292,0,R*2+.11,.567,D*2+.069,'#666e68');
      for(const x of [-1.742,.784,1.872]){
        const door=x<0;
        plane(x,door?.248:1.074,D+.027,door?1.626:.82,door?2.119:.992,'#838e87',door?'':'window2');
        if(door){
          box(x,.24,D+.046,.039,2.152,.06,dark);
          box(x-.117,1.218,D+.111,.132,.029,.08,brown);
        }
      }
      break;
    }
    case 'Direction':{
      post(0,-.127,0,.026,2.553,dark,.026,6);
      box(.212,2.101,0,1.181,.513,.068,'#293843');
      plane(.212,2.113,.038,1.16,.486,'white','riversTurn',1.125);
      if(q){
        for(const x of [-.368,.79])rod([0,1.698,0],[x,2.121,0],.011,dark);
        rod([0,.631,.023],[.074,.588,.043],.023,dark);
        rod([.074,.588,.043],[.137,.69,.041],.02,dark);
      }
      break;
    }
    case 'Stop':{
      const orange='#eb5826';
      box(0,-.104,0,.412,.197,.479,'#838077');
      box(0,.096,0,.314,.986,.364,orange);
      box(-.104,.707,.189,.057,.313,.033,'#322c2e');
      box(0,1.078,0,.348,.077,.393,'#d26835');
      if(q){
        for(const x of [-.114,.114])box(x,.57,.19,.043,.039,.022,'#2d292a');
        box(0,1.161,0,.093,.122,.113,'#da9135');
        box(-.004,1.284,.001,.109,.024,.126,'#985221');
      }
      disk(.161,1.008,.204,.109,dark);
      const at=t=>[.162-.106*t,1.008+t,.083];
      rod(at(-.29),at(4.543),.059,ivory);
      for(let j=0;j<7;j++){
        const a=.249+.649*j;
        rod(at(a),at(a+.147),.063,'#bd2b1c');
      }
      break;
    }
    case 'Globe':{
      post(0,-.123,0,.039,o.h+.071,green,.029,6);
      post(0,o.h-.204,0,.032,.141,dark,.081,6);
      const r=o.small?.142:.179;
      for(let i=0;i<5;i++){
        const a=Math.PI*i/5,b=Math.PI*(i+1)/5;
        post(0,o.h+r*(.5-Math.cos(a)),0,r*Math.sin(a),r*(Math.cos(a)-Math.cos(b)),ivory,
          r*Math.sin(b),q?9:6);
      }
      break;
    }
    case 'Hood':{
      const h=o.h;
      post(0,-.131,0,.046,h+.137,green,.027);
      rod([0,h,0],[.424,h+.29,0],.024,green);
      post(.425,h+.084,0,.212,.127,dark,.075,9);
      post(.425,h-.017,0,.091,.112,ivory,.123,7);
      break;
    }
    case 'Bench':{
      for(const d of [-1,1]){
        box(d*.67,-.116,0,.091,.524,.131,dark);
        box(d*.67,.355,0,.076,.057,.328,dark);
        box(d*.67,-.036,0,.128,.081,.343,'#918270');
      }
      for(let i=-1;i<=1;i++)box(0,.412,i*.107,o.step,.049,.097,i===1?'#af7641':'#955f36');
      if(q)for(const d of [-1,1])for(let i=-1;i<=1;i++)
        post(.672*d,.462,i*.108,.008,.003,dark);
      break;
    }
    case 'Bin':{
      const body='#3c726a';
      post(0,.068,0,.198,.563,body,.228,12);
      post(0,.635,0,.25,.039,green,.248,12);
      post(0,.671,0,.226,.003,dark,.224,12);
      for(const d of [-1,1])box(.25*d,-.05,0,.028,.599,.046,green);
      if(q)for(let j=0;j<12;j++){
        const a=j*Math.PI/6;
        rod([.201*Math.cos(a),.067,.201*Math.sin(a)],[.227*Math.cos(a),.626,.227*Math.sin(a)],.008,'#315856');
      }
      break;
    }
    case 'Planter':{
      const w=o.step;
      box(0,-.141,0,w,.474,w,'#c8c0ab');
      box(0,.328,0,w+.079,.068,w+.079,'#e6d9c5');
      box(0,.398,0,w-.147,.012,w-.147,'#443424');
      for(let i=0;i<6;i++){
        const a=i*Math.PI/3;
        B.tree(9,...p(.246*Math.cos(a),.346,.243*Math.sin(a)),.476+.192*Math.sin(i),a,'#869151',1.363);
      }
      break;
    }
    case 'Curb':{
      const a=o.step/2;
      const end=(x,h,d)=>{
        const [u,,v]=p(x,0);
        return [u+F.v*d,world.surface(u,v)+h,v+F.u*d];
      };
      for(const d of [-.074,.074])
        B.quad(end(-a,-.138,d),end(a,-.138,d),end(a,.122,d),end(-a,.122,d),'#928e83','',d<0?.781:.851);
      B.quad(end(-a,.122,-.074),end(a,.122,-.074),end(a,.122,.074),end(-a,.122,.074),'#d0c8b3');
      if(q)for(let x=-a+.992;x<a;x+=.994)
        B.quad(end(x,.126,-.074),end(x+.021,.126,-.074),end(x+.021,.126,.074),end(x,.126,.074),'#59534b');
      break;
    }
    case 'Cord':{
      post(0,-.121,0,.031,.842,brown);
      const [x,,z]=p(o.dv,0,-o.du),Y=world.surface(x,z);
      B.wire(p(0,.648,0),[x,Y+.648,z],.142,.013,'#ece8d6',q?8:4);
      if(o.end)box(o.dv,-.156,-o.du,.061,.883,.063,brown);
      break;
    }
    case 'Three':{
      post(0,-.108,0,.037,1.498,brown);
      box(0,.983,0,.863,.328,.04,'#8e8477');
      plane(0,.995,.024,.841,.308,'#e5ddc8');
      for(const d of [-1,0,1])disk(d*.271,1.147,.032,.115,'#292725',.864,14);
      break;
    }
    case 'Peg':{
      box(0,-.126,0,.087,o.h+.126,.091,'#d8ae34');
      box(0,o.h-.142,0,.093,.056,.095,o.blue?'#38618b':'#a36615');
      break;
    }
    case 'Poster':{
      const w=o.step,H=1.881;
      for(const d of [-1,1]){
        box(d*.654,-.125,-.036,.078,2.859,.072,brown);
        if(q)box(0,d*.659+1.782,-.098,w+.044,.054,.072,'#59493e');
      }
      box(0,.838,0,w+.073,H+.074,.076,'#796648');
      for(let i=0;i<3;i++)plane(0,.871+(2-i)*H/3,.044,w,H/3,'white','riversFire'+i,1.023);
      break;
    }
    case 'Red':{
      post(0,-.138,0,.036,2.257,dark);
      box(0,1.413,.027,o.step,.712,.069,'#b52e23');
      plane(0,1.498,.066,.416,.079,ivory);
      plane(0,1.666,.066,.316,.329,'#cb4429');
      break;
    }
    case 'NoFire':{
      box(0,1.002,.049,.347,.461,.045,'#c9b392');
      disk(0,1.265,.078,.139,'#b82f26');
      disk(0,1.265,.082,.107,ivory);
      rod([-.095,1.168,.101],[.095,1.359,.101],.016,'#b82f26');
      break;
    }
    default:return false;
  }
  return true;
}
