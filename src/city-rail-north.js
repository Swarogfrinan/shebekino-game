'use strict';

// The same frame as the first block. The third side of each T lies on
// the house side. Only narrow footpaths go across the ballast.
function detailRailNorth({model,site,grades}){
  const A=Math.PI/2,D=site(-444.41,2644.5,1.707);
  const {put,row,poly,rect,car,point,poles,fence}=D;
  const panel={floors:5,floorHeight:3.18,noChimney:true,flatRoof:true,color:'#c8ab92'};
  model(201394087,{...panel,rail:'pairedBrick',front:7,color:'#c9bda5',number:'19А',ends:[0,6]});
  model(-245,{...panel,rail:'paired',front:2,number:18,ends:[1,3],color:'#c6a188'});
  model(13498889,{...panel,rail:'paired',front:0,ends:[1,3],color:'#c9a589'});
  model(201394086,{...panel,rail:'paired',front:6,ends:[5,7],number:16,color:'#c8a78d',
    flatRoof:false,shape:'gabled',roof:'#83867f',pitch:2.036});
  model(201483092,{...panel,rail:'paired',front:0,second:1,ends:[2,5],michExit:'gasEnd',plain:true,color:'#ba9e83'});
  model(-246,{color:'#aaa399',roof:'#817b76',noChimney:true});
  model(-247,{color:'#aa7158',flatRoof:true,roof:'#898477',noChimney:true});
  model(-248,{color:'#b8a783',roof:'#90887e'});
  model(-249,{color:'#a0664e',roof:'#8f5749',noChimney:true});
  model(-250,{color:'#69978c',roof:'#985644',shape:'gabled'});
  model(876457819,{rail:'unfinished',color:'#e4dfcf',floors:1,floorHeight:4.56,flatRoof:true,
    roof:'#918578',noChimney:true,sill:levelFront(streetFront(site,876457819,3),grades,13.55,-4.7,.157,2.4)});
  model(6089999,{color:'#d2c8a7',floorHeight:3.67,roof:'#7b7061',flatRoof:true,noChimney:true,civic:true});
  model(6090003,{color:'#d6c6a3',floorHeight:3.67,flatRoof:true,noChimney:true,civic:true});
  // Survey 28583193 corrected the apparent through drive behind No.18.
  // Leave the two paved ends open for turning, with a footpath between
  // planted strips. The 1.8 m side path joins it from the south.
  const yard=site(-584.39,2284.51,-2.9342477);
  for(const [u,v,n] of [[2.93,1.34,9],[2.93,-1.34,2],[8.34,-1.34,5]]){
    for(let i=0;i<n;i++)yard.put('hedge',u+i*1.27,v,0,{
      radius:.723,step:1.28,height:.84+.083*Math.sin(2*i+v),fenceWidth:1.404
    });
  }
  for(const [u,v] of [[3.46,4.35],[13.93,-6.27],[11.3,4.52],[1.14,-5.92]])
    yard.put('tree',u,v,0,{height:8.2+1.12*Math.cos(u),birch:v>0});
  // Stopped against the kerb, with grass and trees between it and the
  // pedestrian strip. The moving grey hatch on the centre lane is omitted.
  for(const [u,c,k] of [[233.4,'#959690','saloon'],[240.12,'#bec0bd','saloon'],
    [246.73,'#382f32','classic'],[277.1,'#858a87','wagon'],[312.4,'#833c3d','jeep'],
    [328.31,'#255897','hatch']])car(u,3.027+.044*Math.cos(u),-A+.014*Math.sin(u),c,k);
  car(414.34,3.981,A-.009,'#384049','semi');
  car(435.02,4.114,-A-.009,'#e1ddc9','bus41');
  car(434.08,8.981,A-.019,'#32445b','spare');
  put('railSkip',294.21,11.38,Math.PI,{step:10.81,fenceWidth:3.31});
  put('skipBlue',301.483,11.594,Math.PI,{step:3.151,fenceWidth:1.55});
  rect('gravel',288.24,9.23,303.52,13.251);
  for(const u of [233.15,238.7,251.98,264.82,268.17,276.8,281.68,292.72,298.58,
      304.27,309.01,317.25,331.5,358.2,361.47,368.9,376.5,381.74,389.91,398.72,404.84,
      412.65,419.44,425.08,432.36,473.16,482.91,494.22,499.35,506.67,512.54,518.32,532.57]){
    const v=(u<341?.081:u<450?-1.27:-6.718)+.738*Math.sin(u*.87);
    put('tree',u,v,0,{height:u<270?11.92+Math.cos(u):7.573+1.81*Math.sin(u),birch:u<270||u>490});
  }
  for(const u of [231.53,234.21,269.65,277.97,288.62,315.38,335.74,354.7,358.91,360.5,366.4,
      370.1,375.8,379.8,382.6,385.36,391.35,415.36,425.2,494.1,503.47,521.4,525.3,529.78])
    put('bush',u,-7.16+1.122*Math.cos(u),0,{height:2.528+.675*Math.cos(u)});
  for(const [u,v,h] of [[441.87,-1.21,10.64],[448.65,-7.82,8.52],[450.72,-15.62,9.08],
    [504.13,3.75,7.56],[512.51,3.97,7.32]])put('tree',u,v,0,{willow:true,height:h});
  // Kerb-side lighting with narrow arms and a separate row of line poles.
  poles([[262,-.14,0],[301.13,.061,0],[341.86,.37,0],[373.13,.14,0],[404.27,.53,0],
    [445.66,1.03,0],[477.17,1.593,0],[511.72,2.253,0],[540.02,3.07,0],[571.44,6.63,0],
    [608.97,13.56,0],[647.22,19.86,0]]);
  for(const u of [230.48,236.86,242.36,249.36,255.51,259.89,264.33,269.77,275.65,281.23])
    put('tree',u,13.04+Math.cos(u)*1.6,0,{height:14.48+Math.cos(u),pine:true,wild:true});
  row('tree',224.54,24.76,291.1,21.98,6.12,{pine:true,wild:true,height:14.03});
  for(const [l,b,r,f,gap] of [[254.26,48.73,392.12,44.82,5.63],[409.64,44.29,441.82,43.56,5.73],
    [490.02,47.51,519.3,49.12,7.4],[594.51,70.54,652.72,99.63,5.41]])
    row('poplar',l,b,r,f,gap,{height:16.5});
  const masts=[[253.04,28.27],[286.44,26.99],[319.96,25.79],[353.47,22.03],[386.87,18.61],
    [420.17,15.46],[453.5,15.49],[486.72,20.11],[519.83,26.81],[553.08,35.04],[586.52,46.36]];
  for(let i=0;i<masts.length;i++){
    const [u,v]=masts[i];
    put('railPower',u,v,0,{brace:i===6||i===10,next:masts[i+1]&&point(...masts[i+1])});
  }
  // An unmade path climbs the bank. The next one is at the construction site.
  poly('gravel',[471,11.31],[472.46,11.4],[477.59,29.89],[476.57,29.69]);
  poly('gravel',[524.57,13.11],[525.49,13.22],[550.27,43.31],[548.94,43.12]);
  // The gates and bent boundary follow the changes of direction after Chkalova.
  const metal={tint:'#cacbc0',fenceWidth:.108},grey={...metal,tint:'#969990'};
  fence('coopStone',550.51,-24.86,552.37,-7.04,{fenceWidth:.157});
  fence('siteHoard',552.37,-7.04,553.36,1.81,grey);
  fence('siteHoard',553.36,1.81,593.59,9.12,metal);
  fence('coopScreen',593.59,9.12,629.56,15.38,{...metal,tint:'#705e48'});
  fence('siteHoard',629.56,15.38,666.95,23.58,grey);
  fence('siteHoard',666.95,23.58,675.88,20.83,grey);
  fence('siteHoard',675.88,20.83,681.18,7.64,grey);
  for(const u of [554.42,558.73,562.37,568.19,571.12,597.14,605.22,623.93,645.27,660.46])
    put('tree',u,1.37+.175*(u-557),0,{height:4.13+1.42*Math.cos(u)});
  poly('gravel',[554.1,15.03],[563.1,18.58],[600.93,32.36],[617.7,44.8],[644.32,57.03],
    [674.58,75.61],[685.02,62.88],[664.1,45.55],[628.57,31.72],[599.73,24.64]);
  car(654.12,38.13,-2.059,'#b2b4a4','spare');
  car(663.65,55.82,-.45,'#4e4b47','hatch');
  put('supplyYard',670.67,61.93,-.629);
  put('fruitShade',696.91,75.41,-.651+Math.PI,{step:6.443,fenceWidth:2.633});
  put('poplar',707.72,53.62,0,{height:18.71});
  for(const u of [701.71,708.86,715.48,726.3,738.11,741.24,745.32,751.17])
    put('tree',u,41.16+(u-709)*1.226,0,{height:8.123+2.271*Math.cos(u),birch:u>727});
}


// The datum is a 32 m grid. A track occupies only one tenth of a cell.
// Follow the centre of the track and blend to the undisturbed shoulders
// across the earthwork. Taper longitudinally towards the two ends.
function railwayGrade({x,z,dist},ground,sample){
  const u=(2644.5-z)*.99074-(x+444.41)*.13578;
  const smooth=t=>t<=0?0:t>=1?1:t*t*(3-2*t);
  const reach=smooth((u-229)/142)*smooth((1134-u)/167);
  const crest=sample(x,z)+1.285+.613*smooth((u-357)/114)-.274*smooth((u-807)/96);
  return ground+(crest-ground)*reach*(1-smooth((dist-2.864)/5.636));
}

// Detail only the nearby track. The sleepers stay at constant chainage
// across changes of direction and are assigned to just one streaming cell.
// At a level road crossing the rails are flush with the asphalt.
function drawStreetTrack(B,world,cell,q){
  const brown='#5c4d43',rail='#594940',steel='#b1a18d';
  const step=.705;
  for(const s of cell.roads){
    if(s.level!==6)continue;
    const {x,z,dx,dz,d}=s;
    const lightTies=s.id===474201707&&s.atStart>1190&&s.atStart<1540;
    const approach=cell.roads.filter(t=>t.level<6&&t.deck==null&&!(t.flags&1));
    const edge=(t,v)=>{
      const X=x+t*dx-v*dz,Z=z+t*dz+v*dx;
      return [X,world.surface(X,Z),Z];
    };
    const firstTie=Math.ceil(s.atStart/step)*step-s.atStart;
    function clearance(x,z){
      let gap=5.1;
      for(const road of approach){
        const X=x-road.x,Z=z-road.z,t=Math.max(0,Math.min(road.d,X*road.dx+Z*road.dz));
        const u=X-t*road.dx,v=Z-t*road.dz;
        const d2=u*u+v*v;
        if(d2<(road.width*.5+gap)**2)gap=Math.sqrt(d2)-road.width*.5;
      }
      return gap;
    }
    // Ease the change in exposed rail height over several sleepers. Keep
    // both support faces below the head as the ballast meets the crossing.
    const lift=P=>{
      const t=Math.max(0,Math.min(1,(clearance(P[0],P[2])-.129)/4.43));
      return .019+.146*t*t*(3-2*t);
    };
    for(let i=0,n=Math.ceil(d/(q>1&&approach.length?.864:1.94));i<n;i++){
      const lo=d*i/n,hi=d*(i+1)/n,mid=(lo+hi)*.5;
      const X=x+mid*dx,Z=z+mid*dz;
      if(world.at(X,Z)!==cell)continue;
      for(const v of [-.76,.76]){
        const left=edge(lo,v),right=edge(hi,v),low=lift(left),high=lift(right);
        const point=([X,H,Z],k,h)=>[X-dz*k,H+h,Z+dx*k];
        for(const k of [-.044,.044]){
          if(low<.04&&high<.04)continue;
          B.quad(point(left,k,-.02),point(right,k,-.02),point(right,k,high),point(left,k,low),rail);
        }
        B.quad(point(left,-.047,low),point(left,.047,low),
          point(right,.047,high),point(right,-.047,high),steel);
      }
    }
    if(q>1)for(let t=firstTie;t<d-1e-6;t+=step){
      const X=x+t*dx,Z=z+t*dz;
      if(world.at(X,Z)!==cell||clearance(X,Z)<.61||
        clearance(X-dz*1.318,Z+dx*1.318)<.39||clearance(X+dz*1.318,Z-dx*1.318)<.39)continue;
      const seat=(T,v,h)=>{
        const a=edge(T,v);
        a[1]+=Math.min(h,(lift(a)-.019)*.461+.003);
        return a;
      };
      B.quad(seat(t-.12,-1.318,.067),seat(t-.12,1.318,.067),
        seat(t+.12,1.318,.067),seat(t+.12,-1.318,.067),lightTies?'#b9b1a3':brown);
      for(const dir of [-1,1]){
        const a=t+dir*.12;
        B.quad(seat(a,-1.318,-.016),seat(a,1.318,-.016),seat(a,1.318,.067),seat(a,-1.318,.067),lightTies?'#857e76':'#473e37');
      }
    }
  }
}

function drawShopShell(B,F,i,L,H,bottom,q){
  const {box,plane}=F,R=L*.5;
  const pale='#dfd8c6',frame='#d1d0c3',steel='#979993',trim='#684b3e',window='#49595b';
  const end=i===0||i===2,finished=i===4;
  plane(0,bottom,.066,L,H-bottom,pale,end?'brick':'');
  if(end||i===1){
    plane(0,3.291,.08,L,.386,'#975637','brick');
    if(i!==2)return true;
  }else{
    for(let j=0;j<5;j++)box(0,.429+.936*j,.121,L,.042,.049,steel);
    if(finished){
      plane(0,bottom,.138,L,1.748-bottom,'#c7bca9');
      box(0,.013,.173,L,.784,.074,trim);
      const n=Math.floor(L/.68);
      for(let j=1;j<n;j++){
        const u=(j/n-.5)*L;
        box(u,.84,.143,.029,q?2.185:.916,.073,steel);
      }
      for(const y of [1.315,1.742])box(0,y,.154,L,.033,.055,steel);
      plane(-R+1.885,.813,.202,3.71,3.48,'#c2b9a3');
      for(let j=0;j<6;j++)box(-R+.237+j*.654,.803,.217,.022,3.526,.018,steel);
    }
    box(0,H-.066,.206,L,.086,.557,'#6b6154');
    if(q)for(let u=-R+.276;u<R;u+=.623)box(u,H-.253,.18,.132,.179,.529,'#907252');
  }
  function opening(u,w,door=false,n=3){
    const y=door?.181:1.074,h=3.12-y;
    box(u,y,.136,w+.147,h+.108,.294,frame);
    plane(u,y+.073,.295,w,h-.062,window);
    if(door){
      box(u,.19,.348,w,.611,.084,'#65a8bb');
      box(u,.09,.455,w+.263,.149,.917,'#a39888');
    }
    for(let k=1;k<n;k++)box(u+(k/n-.5)*w,y+.066,.341,.074,h,.067,frame);
    box(u,2.69,.325,w,.087,.07,frame);
    box(u,3.169,.414,w+.247,.089,.641,'#948a73');
    for(let k=0;k<n;k++)plane(u+((k+.5)/n-.5)*w,2.827,.322,.107,.053,'#e1dfc7');
  }
  if(i===2)opening(.21,2.656,true,4);
  if(i===3){
    for(const t of [.141,.364,.589])opening((t-.5)*L,3.427,false,4);
    opening(R-5.276,3.193,true,4);opening(R-1.42,1.023,false,1);
    if(q)for(const t of [-R+5.33,R-4.537]){
      for(let j=-3;j<=3;j++)box(t+.386*j,.051,.985,.18,.072,1.618,'#816344');
      for(const d of [-1,1])box(t,.029,1+d*.59,2.713,.074,.09,'#896849');
    }
  }
  if(i===4){
    opening(-R+3.681,3.628,false,4);
    for(const n of [8.276,11.346,14.163,17.625])opening(n-R,1.133,false,1);
  }
  return true;
}

function drawNorthRailProp(B,F,o,q){
  const {box,post,p,plane}=F,{step:L,kind}=o;
  if(kind==='skipBlue'){
    box(0,.054,0,L,1.532,1.53,'#344e6a');
    box(0,1.605,0,L+.093,.057,1.689,'#283e55');
    box(0,1.654,0,L-.11,.042,1.434,'#202b39');
    for(const d of [-1,1])for(const u of [-1,0,1])box(u*1.392,.183,.761*d,.083,1.416,.079,'#506c8c');
    return true;
  }
  if(kind==='siteHoard'){
    box(0,-.091,0,L+.022,1.946,.069,o.tint);
    box(-L/2,-.191,0,.115,2.136,.135,'#817f77');
    if(q)for(let i=0;i<12;i++)
      box(L*((i+.5)/12-.5),-.081,0,.038,1.946,.092,'#a6a399');
    return true;
  }
  if(kind==='supplyYard'){
    for(let i=0;i<17;i++){
      const k=i*Math.PI*2/17,j=(i+1)*Math.PI*2/17;
      const edge=t=>p(3.152*Math.sin(t),-.143,2.015*Math.cos(t));
      B.tri(edge(k),edge(j),p(.678,1.154,.349),'#bf9c64',.926+.124*Math.sin(k));
    }
    return true;
  }
  if(kind==='fruitShade'){
    box(0,-.176,-1.089,L,2.486,.157,'#356940');
    for(const d of [-1,1])box((L*.5-.1)*d,-.176,0,.134,2.51,2.387,'#356744');
    box(0,2.185,.06,L+.316,.153,2.765,'#275e42');
    plane(0,2.104,1.456,L-.038,.497,'white','ОВОЩИ   ФРУКТЫ');
    for(let i=0;i<3;i++){
      const u=(i-1)*1.885;
      box(u,.037,.472,1.759,.822,.963,i===1?'#8f623b':'#6d8d38');
      for(let j=0;j<5;j++)box(u,.113+.14*j,.954,1.74,.026,.034,'#526237');
      if(q>1)for(let j=0;j<12;j++)post(u+(j%6-2.5)*.251,.873,.358+.26*(j%2),
        .127,.211,i===1?'#8e4430':j%3?'#ac9246':'#668241',.081,6);
    }
    return true;
  }
  return false;
}


// Parked vehicles have one rigid body with the same dimensions used by
// the collision solver. Axle positions also drive the tyre contact plane.
function roadTyres(B,F,o,q,axles,r,half){
  for(const z of axles)for(const d of [-1,1]){
    const x=(o.w/2-half)*d;
    const side=B.frame(...F.p(d*o.w*.5,0,z),F.a+d*Math.PI/2);
    B.rod(F.p(x-half,r,z),F.p(x+half,r,z),r,'#232329',q?16:9);
    side.disk(0,r,.001,r,'#202023',.88,q?16:9);
    side.disk(0,r,.008,r*.599,'#797974',.9,q?12:7);
    side.disk(0,r,.013,r*.291,'#45464a',.884,9);
    if(q>1)for(let k=0;k<6;k++)
      side.disk(Math.cos(k*Math.PI/3)*r*.418,r+Math.sin(k*Math.PI/3)*r*.418,.018,r*.063,'#38383a',1,5);
  }
}

function drawNorthTruck(B,F,o,q){
  const {p,plane,box}=F,L=o.l*.5,W=o.w*.5,color=o.color;
  const local=o.stripe;
  const dark='#252b2e',glass='#33444c',edge='#a9a599',ivory='#e3dbc4',blue=local||'#294574';
  const face=d=>B.frame(...p(0,0,d*L),F.a+(d<0?Math.PI:0));
  const side=d=>B.frame(...p(d*W,0,0),F.a+d*Math.PI/2);
  if(o.shape==='bus41'){
    roadTyres(B,F,o,q,[-1.963,1.657],.419,.18);
    box(0,.35,0,2.403,.996,6.977,color);
    box(0,1.317,0,2.385,1.259,6.965,glass);
    box(0,2.564,0,2.422,.237,6.986,color);
    box(0,2.786,0,2.146,.116,6.671,color);
    for(const z of [-2.114,.931])box(0,2.888,z,1.112,.083,.792,'#b3b0a7');
    for(const d of [-1,1]){
      const wall=side(d),f=face(d);
      wall.plane(0,1.352,-.039,6.834,1.229,glass);
      for(const y of [.975,1.102])wall.plane(0,y,-.021,6.971,.068,blue);
      for(let j=0;j<5;j++){
        const u=(j-2)*1.355;
        wall.box(u-.647,1.246,-.026,.082,1.419,.072,color);
        const door=d===1&&(j===0||j===4);
        if(door){
          wall.box(u,.36,-.029,1.092,2.233,.074,color);
          wall.plane(u,.962,.02,.916,1.467,glass);
          wall.box(u,.363,.04,.064,2.226,.075,dark);
        }else if(j!==4||d>0){
          wall.plane(u,1.401,-.024,1.071,1.094,local?'#807d79':'#2f4d75');
          if(q)for(let k=-2;k<=2;k++)
            wall.plane(u+.216*k,1.431,-.016,.031,1.057,local?'#57595f':'#263d5a');
        }
        wall.box(u,2.127,-.017,1.29,.047,.061,edge);
      }
      for(const s of [-1,1]){
        wall.box(s*3.377,1.232,-.026,.157,1.378,.073,color);
        f.box(s*1.133,1.112,-.043,.164,1.526,.116,color);
        f.box(s*.873,.643,-.041,.36,.226,.133,d>0?ivory:'#af3c31');
      }
      f.box(0,.348,-.036,2.394,.167,.109,'#7c7c75');
      f.box(0,1.174,-.029,2.367,.117,.086,color);
      f.box(0,.52,.034,.476,.115,.029,'#cbc7b5');
      f.box(0,1.256,-.016,.071,1.38,.074,color);
      if(d>0){
        f.box(0,.692,.003,1.153,.459,.054,dark);
        if(q)for(let j=0;j<4;j++)f.box(0,.754+.088*j,.058,1.092,.024,.021,edge);
        if(!local){
          f.box(-.603,2.046,.012,.753,.389,.038,'#e1dfce');
          f.plane(-.603,2.113,.036,.499,.274,'white','41');
        }
        f.box(0,2.638,-.013,1.41,.106,.064,'#5b5f5e');
      }else{
        f.plane(0,1.377,-.027,1.98,1.102,local?'#67676c':'#2e4871');
        if(local)for(const y of [.975,1.102])f.plane(0,y,-.007,2.35,.052,blue);
      }
    }
    return;
  }
  roadTyres(B,F,o,q,[-6.71,-5.411,-4.12,3.319,6.86],.499,.18);
  // A black high cab and a blue curtain-sided, three-axle semitrailer.
  box(0,.522,3.988,1.984,.462,7.311,dark);
  box(0,.862,-1.455,2.328,.329,13.418,'#454746');
  box(0,1.165,-1.456,2.477,2.752,13.467,o.coldStore||o.plainWhite?'#e4e0d6':'#435874');
  box(0,3.899,-1.456,2.505,.094,13.484,'#73787b');
  box(0,.753,6.908,2.387,1.073,2.524,color);
  box(0,1.799,6.908,2.359,1.126,2.522,glass);
  box(0,2.91,6.87,2.41,.529,2.591,color);
  box(0,3.425,6.636,2.29,.367,2.104,color);
  box(0,3.783,6.49,2.21,.12,1.777,color);
  const nose=face(1),rear=face(-1);
  nose.box(0,.365,-.144,2.376,.343,.285,'#444a4a');
  nose.box(0,.889,-.05,1.634,.861,.151,'#242a2c');
  for(let j=0;j<5;j++)nose.box(0,1.013+j*.147,.062,1.582,.031,.064,'#555b5e');
  nose.box(0,.476,.008,.588,.133,.05,edge);
  nose.box(0,2.83,-.041,2.37,.136,.184,dark);
  rear.plane(0,1.113,.001,2.479,2.819,o.coldStore||o.plainWhite?'#dadbd2':'#977947');
  rear.box(0,.426,-.106,2.408,.128,.26,edge);
  for(const d of [-1,1]){
    const s=side(d);
    nose.box(d*.991,.579,-.003,.321,.231,.086,ivory);
    nose.box(d*1.081,1.68,-.096,.154,1.236,.118,color);
    s.box(-d*6.124,1.703,-.115,.943,1.235,.169,color);
    s.box(-d*8.01,1.77,-.085,.193,1.416,.132,color);
    s.box(-d*7.923,1.982,.125,.253,.581,.155,dark);
    s.box(-d*7.92,2.416,.048,.282,.088,.352,dark);
    s.box(-d*1.47,.554,-.297,2.402,.547,.36,'#868781');
    s.box(d*1.431,1.19,-.029,13.469,.091,.092,'#6b675e');
    if(o.coldStore||o.plainWhite){
      for(const h of [1.209,3.827])s.box(d*1.451,h,-.024,13.469,.067,.078,'#adaea6');
      s.box(d*1.468,.492,-.247,3.851,.594,.375,'#8e928e');
      rear.box(d*1.183,1.032,-.006,.082,2.895,.047,edge);
      rear.box(d*.894,.793,-.03,.423,.204,.116,'#913827');
      continue;
    }
    s.disk(3.564*d,2.629,.013,.744,'#aaa189',.779,24);
    s.disk(3.564*d,2.629,.023,.671,'#516378',.893,24);
    for(let i=0;i<5;i++){
      const a=i*2*Math.PI/5;
      B.rod(s.p(3.564*d,2.629,.044),s.p(3.564*d+.545*Math.sin(a),2.629+.545*Math.cos(a),.044),.04,'#b9b29d',5);
    }
    if(q)for(let j=0;j<23;j++){
      const u=d*(-5.051+.583*j);
      s.box(u,1.103,.029,.063,.272,.05,dark);
      s.box(u,1.375,.027,.112,.061,.043,'#a8a397');
    }
    rear.box(d*1.183,1.032,-.006,.082,2.895,.047,edge);
    rear.box(d*.894,.793,-.03,.423,.204,.116,'#913827');
  }
}

function drawRailJeep(B,F,o,q){
  const {p,box}=F,c=o.color,glass='#34464b',front=o.l*.5;
  roadTyres(B,F,o,q,[-front+.77,front-.77],.382,.098);
  box(0,.359,-.073,1.748,.706,3.917,c);
  box(0,1.051,-.523,1.697,.677,2.922,glass);
  box(0,1.692,-.523,1.756,.203,2.974,c);
  box(0,1.876,-.521,1.686,.057,2.871,'#84877e');
  box(0,1.032,1.409,1.679,.144,1.001,c);
  box(0,.401,1.947,1.798,.105,.173,'#444747');
  box(0,.587,1.904,.801,.459,.073,'#262d2f');
  for(const d of [-1,1]){
    for(const z of [-1.921,-1.041,.068,.88])box(d*.836,1.022,z,.081,.732,.099,c);
    box(d*.649,.687,1.914,.302,.227,.084,'#dcd3b3');
    box(d*.696,.579,-2.047,.182,.238,.091,'#9b3b2b');
    box(d*.624,1.253,.138,.057,.046,1.23,'#405359');
  }
  const back=B.frame(...p(0,0,-1.979),F.a+Math.PI);
  B.rod(p(0,1.007,-1.974),p(0,1.007,-2.226),.417,'#26272a',14);
  back.disk(0,1.007,.254,.415,'#25272a',.83,14);
  back.disk(0,1.007,.261,.21,'#63645e',.94,12);
  if(o.spareCover){
    B.rod(p(0,1.007,-2.163),p(0,1.007,-2.246),.429,c,16,.406);
    back.disk(0,1.007,.269,.408,c,.881,16);
    back.disk(0,1.007,.273,.36,c,.958,16);
    for(const d of [-1,1])back.box(.722*d,.862,.066,.148,.353,.054,'#8e3b36');
  }
}
