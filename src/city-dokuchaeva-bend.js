'use strict';

// Between the second bin shelter and the paved return from the lower
// lane. Local coordinates, roof profiles and panel work are shared with
// the upper stretch of Dokuchaeva.
function detailDokWorkshops({point,put},{item,panel}){
  let seed=12753;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const half=Math.PI*.5,edge=(u,t)=>dokAxis(t,-u);
  const tree=(b,t,height,style)=>put('tree',b,t,rand()*6.28,{height,wild:true,bank:true,meshSeat:true,...style});
  const bush=(b,t,height)=>put('bush',b,t,rand()*6.28,{height,wild:true,bor:true,pineLane:true,meshSeat:true});
  // The concrete poles sit close to the carriageway. The unpaved track
  // passes behind them, in front of a small brick hut at the forest edge.
  const poles=[[-4.186,287.507],...[[5.453,321.114],[5.692,355.886],
    [5.327,389.211],[5.602,423.17],[5.329,452.833]].map(([u,t])=>dokAxis(t,u))];
  for(let i=0;i<poles.length;i++){
    const [b,t]=poles[i];
    put('spanBayLamp',b,t,.11,{step:.201,fenceWidth:.216,
      next:poles[i+1]?point(...poles[i+1]):point(...dokStopPoles[0]),meshSeat:true});
  }
  for(let i=0;i<60;i++){
    const t=277.442+2.903*i;
    for(let n=0;n<4;n++){
      const b=dokAxis(t)[0]+9.123+n*3.976+rand()*2.68;
      const u=t-1.6+rand()*3.265;
      if(u>384&&u<400&&n>0||u>415&&n===0&&i%3||u>436&&n===0)continue;
      tree(b,u,9.43+rand()*6.206,{bor:true,pine:u<404?i%9!==4:n>=2||i%4>0,bank:false,lean:rand()*3.2-1.6});
      if(!n&&i%6===2&&u>365)bush(b-1.234,u+1.273,2.426);
    }
    if(i%5!==1)put('titWestShishWeeds',...dokAxis(t,7.994),-half+.105,
      {step:3.231,depth:1.757,height:.093+rand()*.221,skipBlock:true,meshSeat:true});
  }
  item('EdgeHut',...dokAxis(391.264,17.565),half+.166,{step:3.192,fenceWidth:2.679});
  // A second line passes behind the roofs. Its concrete brace is
  // visible above the gates of the last house.
  const behind=[[-80.51,218.7],[-81.254,246.732],[-81.407,277.555],
    [-83.025,307.728],[-82.437,335.271],[-83.217,361.349],[-84.446,389.657],
    [-85.473,421.982],[-86.113,452.402]];
  for(const [i,[b,t]]of behind.entries()){
    item('EdgeBeam',b,t,0,{step:.201,fenceWidth:.197,slot:i,
      next:behind[i+1]?point(...behind[i+1]):null});
  }
  const wall=(k,u,t,T,h,n,style={})=>{
    const [b]=edge(u,t),[B]=edge(u,T);
    const step=Math.hypot(T-t,B-b)/n;
    for(let j=0;j<n;j++){
      const p=(j+.5)/n;
      item('EdgeFence',b+p*(B-b),t+p*(T-t),Math.atan2(T-t,b-B),{
        type:k,step,height:h,fenceWidth:.083,slot:j,limit:n,...style});
    }
  };
  // The green, blue and rusty red gates do not form one continuous
  // front. A low shed and two garages project between the houses.
  wall('rust',5.942,270.19,271.117,1.861,1);
  wall('slate',5.942,271.117,273.409,1.742,1);
  wall('slate',5.942,273.409,280.275,1.685,3,{grapes:true});
  wall('slate',5.942,280.275,296.249,1.751,7);
  wall('bay',5.961,296.249,299.417,1.874,2);
  wall('ocean',5.961,299.417,302.37,1.933,1);
  wall('bay',5.961,302.37,306.719,1.884,2);
  wall('white',5.983,306.719,309.62,1.84,2);
  wall('bright',6.159,313.846,316.799,2.016,1);
  wall('door10',6.159,316.799,317.73,2.164,1);
  wall('vine',6.327,317.73,323.417,1.444,3);
  wall('navy',6.329,323.417,327.669,1.971,2);
  wall('door8',6.329,327.669,331.392,2.026,1);
  wall('navy',6.329,331.392,334.22,1.987,1);
  wall('red',6.425,338.624,342.653,1.734,1);
  wall('slate',6.691,342.653,343.218,1.723,1);
  wall('slate',7.393,356.957,357.891,1.647,1);
  wall('door6',7.393,357.891,358.839,2.113,1);
  wall('slate',7.393,358.839,373.8,1.658,7);
  wall('prism',7.391,373.8,383.616,1.856,4);
  wall('arch',7.391,383.616,387.524,1.979,1);
  wall('prism',7.391,387.524,406.942,1.856,8);
  wall('slate',7.433,406.942,427.46,1.732,9);
  wall('brown',7.433,427.46,429.901,1.677,2);

  // The gates and unfinished brick walls of the workshop come into view
  // on the bend. The cabinet and seven floor planks are across the lane.
  const auxiliary=(name,b,t,a,w,d)=>item('Edge'+name,b,t,a,{step:w,fenceWidth:d});
  auxiliary('Cabinet',-44.761,440.241,.09,3.349,2.088);
  auxiliary('Stack',-49.553,438.225,half+.01,2.15,5.74);
  auxiliary('Loose',-44.595,410.576,.184,9.731,3.897);
  auxiliary('Sign',-31.897,445.175,Math.PI-.073,.139,.129);
  panel('chestnut',-32.901,429.901,-36.533,429.552,2,1.733);
  panel('silver',-36.537,429.552,-44.661,428.861,4,1.814);
  panel('chestnut',-44.661,428.861,-48.219,428.361,2,1.488);
  panel('silver',-48.22,428.361,-59.929,425.497,6,1.342);
  panel('silver',-59.929,425.497,-64.885,424.179,3,1.29);
  panel('plain',-65.182,423.286,-64.856,395.279,12,1.982);
  panel('plain',-64.856,395.279,-62.411,370.435,10,1.981);
  panel('plain',-73.971,387.282,-74.899,421.81,14,1.847);
  panel('grey',-74.899,421.81,-74.95,423.599,1,1.731);
  panel('rust',-74.95,423.599,-75.06,430.673,2,2.127);
  panel('chestnut',-75.062,430.673,-76.53,430.531,1,1.728);
  panel('mesh',-76.977,434.578,-77.866,443.263,4,2.028);
  panel('plain',-77.866,443.263,-75.242,466.849,11,1.812);
  panel('chestnut',-94.788,428.917,-95.431,435.924,2,2.313);
  panel('mesh',-94.788,428.917,-93.719,414.071,6,2.147);
  panel('mesh',-95.431,435.924,-95.76,448.963,6,2.115);
  // A gap separates the blue door from the long double garage.
  panel('silver',-16.871,294.86,-23.689,294.553,2,1.674);
  panel('plain',-26.859,301.492,-28.701,301.411,1,1.686);
  panel('mesh',-48.998,307.331,-59.804,306.324,6,1.418);
  panel('cream',-48.61,329.132,-60.563,328.419,5,1.747);
  panel('plain',-46.526,356.977,-61.311,356.221,7,1.792);
  panel('silver',-57.317,390.278,-36.517,392.12,10,1.684);

  // Mature trees behind the gable, ivy on the blue lean-to and flowers
  // on the forecourt grow out of the earth, clear of the wheel tracks.
  for(const [b,t,h]of [[-22.491,281.35,7.851],[-16.962,290.955,8.07],
    [-26.281,302.272,6.874],[-34.816,310.192,5.659],[-30.284,335.068,6.642],
    [-30.938,339.745,5.192],[-30.981,344.066,6.669],[-28.607,358.323,7.417],
    [-40.213,384.598,5.633],[-37.806,389.94,8.912],[-44.805,404.337,8.226]])
    tree(b,t,h,{lean:.415});
  for(const [b,t,h]of [[-15.142,278.623,1.003],[-17.751,296.973,3.376],
    [-17.914,297.89,2.553],[-22.994,309.094,4.273],[-29.816,334.486,4.688],
    [-29.312,339.94,3.126],[-34.277,343.208,4.647],[-27.016,357.426,2.082]])
    item('Spray',b,t,rand()*6.2,{height:h,skipBlock:true});
  for(const [t,u,h]of [[296.116,5.613,.39],[298.674,5.765,.476],[303.551,5.726,.38],
    [307.957,5.572,.433],[308.977,5.441,.527],[334.069,6.162,.317],
    [338.873,6.152,.413],[339.294,6.106,.379],[339.711,6.118,.297],
    [346.729,6.565,.476],[348.355,6.7,.572],[350.838,6.649,.367]]){
    item('Spray',...edge(u,t),rand()*6.23,{height:h,skipBlock:true});
  }
  for(const [t,u,h]of [[342.79,6.186,.966],[343.191,5.819,.727],[342.43,5.684,.489],
    [343.644,6.366,.761],[347.186,6.533,.412],[358.983,6.939,.319]])
    item('EdgeMarigold',...edge(u,t),t*2.39,{height:h,skipBlock:true});
  // The garage stands a little behind its two neighbours.
  panel('chestnut',-22.546,338.641,-22.212,338.591,1,1.707);
  panel('silver',-22.976,342.741,-23.39,342.733,1,1.61);
  // Three narrow poplars in line with the end of the lane.
  for(const [b,t,h]of [[-84.839,435.936,15.165],[-76.421,446.016,19.483],
    [-84.032,451.76,16.418],[-87.237,469.241,19.687],[-72.531,451.71,19.194]]){
    put('poplar',b,t,.347,{height:h,wild:true,bank:true,meshSeat:true});
  }
  for(const [b,t,h]of [[-80.016,439.133,14.671],[-76.732,442.641,12.338],
    [-81.454,455.581,14.534],[-71.759,457.126,12.532],[-72.522,470.883,14.931],
    [-80.546,479.143,16.148],[-68.173,490.437,15.913],[-66.38,498.618,16.343],
    [-60.096,508.401,13.589],[-56.14,505.818,15.149],[-48.631,514.74,13.978]])
    tree(b,t,h,{lean:.716});
  for(let i=0;i<18;i++){
    const [b,t]=[-74.12+rand()*1.82,437.316+rand()*12.615];
    bush(b,t,1.278+rand()*1.772);
  }
  item('EdgeSplit',...dokAxis(435.072,7.433),.214,{step:.419,fenceWidth:.355});
  item('EdgeLean',...edge(7.192,364.933),half+.111,{step:1.425,fenceWidth:.341});
  for(let j=0;j<37;j++){
    const t=409.41+j*.533;
    if(j%9===1)continue;
    item('EdgeDry',...edge(8.145+rand()*.886,t),rand()*6.25,
      {height:1.664+rand()*.938,skipBlock:true});
  }
  for(let i=0;i<6;i++)put('titWestShishWeeds',-50.24+i*2.655,427.372+i*.339,.087,
    {step:2.813,depth:1.288,height:.261+.36*rand(),skipBlock:true,meshSeat:true});
}

// A low corrugated roof with a slight fall to the road and a visible
// timber fascia. Each garage has its own pitch, overhang and worn edge.
function dokSlope(B,F,W,D,H,rise,q,roof,wall,front=.24){
  const w=W/2+.116,{p}=F,z=-D-.12;
  const pt=(x,d,y=0)=>p(x,H+.027+y+rise*(front-d)/(front-z),d);
  B.quad(pt(-w,front),pt(w,front),pt(w,z),pt(-w,z),roof,'',.987);
  B.quad(pt(-w,front),pt(w,front),pt(w,front,-.082),pt(-w,front,-.082),'#494339','',.79);
  F.box(0,H-.104,.046,W+.149,.122,.129,'#52483c');
  for(const s of [-1,1]){
    const x=s*W*.5;
    B.tri(p(x,H,0),p(x,H,-D),pt(x,-D),wall,.923);
    B.rod(pt(s*w,front),pt(s*w,z),.052,'#7f7667',4);
  }
  F.box(0,H-.089,-D,W+.018,rise+.103,.058,wall);
  if(!q)return;
  const n=Math.ceil(2*w/(q>1?.137:.213));
  for(let i=0;i<n;i++){
    const x=w*((2*i+1)/n-1);
    B.rod(pt(x,front+.004),pt(x,z),.027,i%3?'#928e82':'#838074',5);
    if(i%5===1)B.rod(p(x,H-.151,.017),pt(x,front,-.072),.055,'#59493b',4);
  }
  for(let d=-1.569;d>z;d-=1.663)B.rod(pt(-w,d,.015),pt(w,d,.015),.022,'#726955',4);
}

function dokBlockwork(f,w,h,dw,dh,q,color,joint,offset=0){
  f.plane(offset,-.109,.011,w,h+.109,color);
  if(!q)return;
  const n=Math.max(2,Math.round(h/dh)),row=h/n;
  for(let i=0;i<n;i++){
    f.plane(offset,i*row,.013,w,.015,joint);
    const stride=q>1?dw:dw*2;
    for(let j=-w/2+(i%2?.286:.817)*stride;j<w/2-.022;j+=stride){
      f.plane(offset+j,i*row,.014,.013,row,joint);
      if(q>1&&Math.sin(i*28+j*56)>.717&&j+stride<w/2)
        f.plane(offset+j+stride*.501,i*row+.016,.014,stride-.016,row-.021,
          color,'',.887*f.s);
    }
  }
}

function dokAerial(B,F,x,z,y,d,q){
  const steel='#393939',p=F.p;
  B.rod(p(x,y,z),p(x,y+d,z-.071),.025,steel,4,.015);
  if(!q)return;
  for(const t of [0,.37]){
    B.rod(p(x-.427,y+d-t,z-.057),p(x+.367,y+d-t,z-.057),.013,steel,4);
    for(let j=0;j<4;j++)B.rod(p(x-.302+.172*j,y+d-t,z-.271),p(x-.302+.172*j,y+d-t,z+.118),
      .014,steel,4);
  }
  B.rod(p(x,y+d*.729,z),p(x+.133,y+.136,z+.309),.008,'#2d2824',3);
}

function dokVine(B,F,x,y,z,w,q,summer=false){
  const {p}=F;
  const shade=summer?['#445628','#526633','#66733c','#3e5523']:['#7c7127','#60692a','#8a7428','#50572b'];
  const n=Math.ceil(w*(q?3.11:1.75));
  const arm=(u,v)=>p(x+w*(u-.5),y+Math.sin(u*29)*.082-.149*Math.sin(u*3.14),z+v);
  B.rod(arm(.004,0),arm(.997,.093),.039,'#685139',5,.025);
  for(let i=0;i<n;i++){
    const u=(i+.513)/n,s=.616+.222*Math.sin(i*4.74);
    const [a,b,c]=arm(u,.202*Math.cos(i*3.014));
    B.tree(10,a,b-.251,c,s,i*2.39,shade[i%4],1.487);
    if(q&&i%3){
      const end=p(x+w*(u-.5)+.086,y-s*(.52+i%4*.206),z+.118);
      B.rod([a,b,c],end,.012,'#684331',4);
      B.tree(10,end[0],end[1]-.061,end[2],.372,i*2.61,shade[(i+2)%4],.929);
    }
  }
}

// The lintel of each door is level. The roofs of the attached garages
// fall across the frontage in opposite directions, even above the eaves.
function dokAcross(B,F,W,D,H,rise,q,wall){
  const w=W/2+.138,z=-D-.143,front=.292,{p}=F;
  const edge=(x,d,delta=0)=>p(x,H+.027+rise*x/(2*w)+delta,d);
  B.quad(edge(-w,front),edge(w,front),edge(w,z),edge(-w,z),'#716d61','',1.133);
  for(const a of [-1,1]){
    const x=w*a,u=(w-.137)*a;
    B.quad(edge(x,front),edge(x,z),edge(x,z,-.107),edge(x,front,-.107),'#453d34');
    B.quad(edge(u,0,-.055),edge(u,-D,-.055),p(u,H-Math.abs(rise),-D),p(u,H-Math.abs(rise),0),wall,'',.936);
  }
  for(const d of [0,-D]){
    B.quad(edge(-w+.139,d,-.055),edge(w-.139,d,-.055),
      p(w-.139,H-Math.abs(rise)*.58,d),p(-w+.139,H-Math.abs(rise)*.58,d),wall,'',.945);
    B.rod(edge(-w,d+.061,-.089),edge(w,d+.061,-.089),.078,'#574d40',5);
  }
  B.quad(edge(-w,front),edge(w,front),edge(w,front,-.082),edge(-w,front,-.082),'#544d42');
  if(q){
    const n=Math.ceil((front-z)/(q>1?.148:.294));
    for(let i=0;i<n;i++){
      const d=front-(front-z)*i/n;
      B.rod(edge(-w,d),edge(w,d),.024,i%3?'#928e82':'#838074',5);
    }
    for(let j=1;j<=6;j++){
      const x=w*(j/3.5-1);
      B.rod(edge(x,front,-.09),edge(x,-.027,-.09),.043,'#564635',4);
    }
  }
}

function drawDokWorkshops(B,world,h,q){
  const k=-h.id;
  const {F,width:W}=dokBuildingFrame(B,world,h,1,0);
  const D=Math.hypot(h.p[2]-h.p[4],h.p[3]-h.p[5]);
  const {p,box,plane}=F;
  const face=(x,z,a=0)=>dokFace(B,F,x,z,a);
  const dark='#3a342e',ash='#827e71',red='#974536';
  if(k===958)return dokWorksite(B,F,W,D,q);
  if(k===944){
    // Wide peach brick return under the walnut tree. Two unpainted
    // timber doors and a high lintel are visible above the grey sheeting.
    const H=3.271;
    const {left}=dokWalls(B,F,W,D,H,q,'#a85e3e');
    dokSlope(B,F,W,D,H,.129,q,ash,'#ac6843');
    for(let i=0;i<4;i++)box(0,2.947+.067*i,.041,W+.088,.056,.117,i%2?'#7b4833':'#9a583a');
    for(const s of [-1,1]){
      const x=-.352+1.79*s;
      box(x,-.036,.028,2.285,2.772,.142,'#47382e','sidings');
      for(const d of [-1,1])box(x+d*1.103,.016,.115,.121,2.756,.106,'#5c4638');
      if(q)for(let i=0;i<7;i++)plane(x+.278*(i-3),.175,.105,.244,2.533,'#534233');
    }
    dokSash(left,.885,q,1.493,1.296,1.228,true);
    return;
  }
  if(k===965||k===966||k===967||k===972){
    const high=k===966,back=k===972;
    const H=back?2.619:high?2.665:k===967?2.295:1.877;
    const wall=high?'#6a9582':k===967?'#315160':back?'#97704a':'#695747';
    const {right}=dokWalls(B,F,W,D,k===967?H-.367:H,q,wall);
    if(high||back){
      dokRoof(B,right,D,W,H,high?1.387:1.851,q,
        {wall,roof:back?'#54534a':'#737569',apron:.189,side:true,port:.201});
      if(high)dokAerial(B,F,-1,-1.923,3.54,2.667,q);
      if(back){
        const {box:b}=right;
        for(let i=-16;i<=16;i++)b(i*.219,H-.081,.024,.021,1.873-.109*Math.abs(i),.026,'#785435');
        b(0,3.821,.037,.853,.356,.049,'#473f32');
        box(0,1.69,.2,W+.23,.104,.592,'#706c61');
        if(q)for(let j=0;j<53;j++)B.rod(p(.208*(j-26),1.81,.489),p(.208*(j-26),2.921,-.84),.037,'#6e6a5e',4);
      }
    }else{
      if(k===967)dokAcross(B,F,W,D,H,.499,q,wall);
      else dokSlope(B,F,W,D,H,.208,q,'#736e60',wall,.269);
      if(k===965){
        dokVine(B,F,.867,H+.175,.178,W*.742,q);
        if(q)dokVine(B,F,-.715,H+.205,-1.065,W*.76,q);
      }else{
        // A tyre weighs down a loose sheet on the garage roof.
        const Y=H+.239;
        for(let i=0;i<15;i++){
          const a=i/15*Math.PI*2,b=(i+1)/15*Math.PI*2;
          const r=t=>p(1.299+.47*Math.cos(t),Y+.041*Math.cos(t),-.994-.47*Math.sin(t));
          B.rod(r(a),r(b),.125,'#282826',6);
        }
        dokVine(B,F,2.437,H+.294,.232,1.144,q,true);
        if(q)for(let i=0;i<8;i++){
          const x=(i-4)*.631;
          B.rod(p(x,H+.038+.085*x,.22),p(x+.065,H+.043+.085*x,-1.876),.048,'#62673a',4);
        }
      }
    }
    return;
  }
  if(k===948||k===969||k===970||k===951||k===953){
    const white=k===951,grey=k===953,redGate=k===970;
    const W2=W/2,wall=white?'#d6cebb':grey?'#978979':redGate?'#b98d77':'#b2987a';
    const H=grey?3.286:white?2.781:redGate?2.665:2.577;
    const skew=redGate?-.494:k===948?-.409:0;
    const {left,right,back}=dokWalls(B,F,W,D,H-Math.abs(skew)*.524,q,wall,'#847462',.112);
    if(skew)dokAcross(B,F,W,D,H,skew,q,wall);
    else dokSlope(B,F,W,D,H,grey?.349:white?.355:.277,q,ash,wall,grey?.718:.331);
    if(white||grey){
      dokBlockwork(F,W,H-.131,grey?.578:.396,grey?.287:.194,q,
        grey?'#948779':'#d4cfc3',grey?'#bfae9a':'#a6a091');
      const door=face(white?2.424:.893,.022);
      dokMetalDoors(door,white?2.409:2.552,white?2.305:2.682,white?'#8f3a29':'#775323',q);
      if(white){
        left.box(0,H+.051,.039,D,.412,.092,'#a9aca5');
        left.box(0,H+.439,.043,D+.139,.081,.173,'#d7d2c3');
        box(-W2,H+.039,.071,.104,.469,.144,'#84796e');
        F.post(3.079,H+.093,-3.717,.097,1.379,'#2c2d29',.089,7);
      }else{
        // Narrow wooden ladder resting on the rear roof.
        const foot=-D*.29;
        for(const x of [-.446,.171])B.rod(p(x,H-.081,foot),p(x,H+1.843,foot-2.833),.044,dark,5);
        for(let i=1;i<9;i++){
          const y=H+i*.216,z=foot-i*.311;
          B.rod(p(-.446,y,z),p(.171,y,z),.033,'#806c59',4);
        }
      }
    }else{
      dokMetalDoors(F,W*(k===969?.827:.793),H-(skew?.416:.274),redGate?'#1e4478':'#216e9e',q);
      if(redGate){
        right.box(-1.414,2.549,.022,2.133,.052,.109,'#acaa99');
        dokAerial(B,F,-1.507,-3.388,H-.032,3.419,q);
      }
    }
    if(q){
      dokMetalDoors(back,Math.min(W*.71,2.813),2.178,white?red:'#786352',q);
      for(const x of [-.256,.246])left.plane(x*D,H-.582,.011,.944,.273,'#434341');
    }
    return;
  }
  if(k===957||k===955||k===956||k===961||k===963||k===962||k===946||k===947||k===973){
    const large=k===955||k===957,office=k===962;
    const H=office?3.304:k===957?2.561:large?2.92:2.55;
    const wall=k===957||office?'#d5d3c7':k===955||k===947?'#aa734f':k===961?'#91816b':'#9b8871';
    const {left,right,back}=dokWalls(B,F,W,D,H,q,wall,'#777667',.153);
    dokSlope(B,F,W,D,H,k===957?.854:large?.389:.223,q,k===957?'#c3c0ae':'#817c68',wall);
    if(k===957){
      F.box(-.287,H-.068,.091,W-.954,.087,.194,'#aba594');
      left.box(-.536,2.158,.048,1.766,.138,.128,'#60483e');
      if(q)dokSash(left,-.54,q,1.147,.442,1.671);
    }else if(office){
      box(.46,-.064,.074,.884,2.267,.101,'#793e2e');
      plane(-.639,2.343,.034,.678,.387,'#38486c');
      plane(-.639,2.507,.035,.532,.064,'#eeede0');
      box(-.711,2.291,.042,.117,.357,.085,'#433c35');
      if(q)dokSash(right,1.126,q,1.165,1.049,.859,true);
    }else if(large){
      for(const x of [-.33,0,.33])dokMetalDoors(face(x*W,0),3.417,2.464,'#5c6e71',q);
    }else dokMetalDoors(F,Math.min(W*.727,3.133),2.152,k%2?'#645445':'#714437',q);
    if(q)dokSash(back,W*.111,q,1.206,.583,1.399,true);
    return;
  }
  dokRowCottage(B,F,W,D,q,k);
}

function dokRowCottage(B,F,W,D,q,k){
  const front=k===950,porch=k===971,pink=front;
  const white=porch||k===954||k===949,clay=k===945||k===968||k===964;
  const H=front?3.554:porch?2.803:k===954?3.861:3.47;
  const R=front?2.136:porch?.5:white?2.437:1.817;
  const wall=pink?'#d29a88':white?'#d6d1bc':clay?'#a56240':'#ba8658';
  const roof=k===968?'#bcbbaa':white?'#979285':k===959?'#6c4137':'#746f62';
  const {p,box,plane}=F;
  const {left,right,back}=dokWalls(B,F,W,D,H,q,wall,'#724535',.482);
  const end=k===945||k===952||k===959||k===964||k===968;
  if(porch){
    dokSlope(B,F,W,D,H,R,q,'#a4a39c',wall);
    dokSash(F,-1.136,q,1.687,1.388,.984);
    box(1.089,.109,.029,1.118,2.426,.115,'#704e33');
    box(1.089,2.553,.189,1.697,.057,.572,'#55493b');
    const strip=(x,d)=>p(x,2.839-.318*d,d);
    B.quad(strip(-2.486,.031),strip(-2.486,1.651),strip(-.437,1.651),strip(-.437,.031),'#c4c0ac');
    for(const a of [-2.414,-.538])box(a,.033,1.573,.061,2.364,.061,'#546055');
    if(q){
      for(let j=0;j<20;j++){
        const x=-2.496+j*.109;
        B.rod(strip(x,.033),strip(x,1.679),.034,j%2?'#b9b8a8':'#d7d2c4',6);
      }
      dokVine(B,F,-2.337,2.474,1.542,1.084,q,true);
      B.rod(p(-.513,2.347,1.611),p(.648,2.037,.237),.014,'#7c7870',4);
    }
    for(let i=0;i<3;i++)box(1.089,.109*(2-i),.186+.288*i,1.482,.143,.292,'#97816c');
    return;
  }
  if(end)dokRoof(B,right,D,W,H,R,q,{wall,roof,iron:k===968,apron:.261,port:.201});
  else dokRoof(B,F,W,D,H,R,q,{wall,roof,apron:.269,port:.263});
  if(front){
    // Pink gable and square attic door behind the dark blue wicket.
    dokSash(F,-.247,q,1.64,1.676,1.018);
    plane(.051,3.719,.013,.681,1.327,'#6d665c');
    box(.051,3.743,.037,.595,1.264,.039,'#989687','sidings');
    plane(.047,5.037,.043,.631,.29,'#282823');
    if(q){
      plane(-.207,4.012,.063,.118,.053,'#41352a');
      plane(.277,4.917,.063,.116,.048,'#403930');
      // Receiving dish and a ladder follow the roof towards the ridge.
      const dish=dokFace(B,F,-3.228,-3.219,-.417);
      dish.disk(0,H+.529,.038,.49,'#6f7069',.947,18);
      dish.disk(0,H+.521,.059,.443,'#bebeb5',.933,18);
      B.rod(dish.p(0,H+.098,.106),dish.p(0,H+.432,.53),.046,'#544d40',5);
      B.rod(dish.p(.01,H+.56),p(-2.328,4.033,-3.134),.056,'#56473b');
      const L=W/2;
      for(const z of [-2.276,-2.899])
        B.rod(p(L+.347,H-.137,z),p(-.058,H+R+.193,z),.052,'#665848',5);
      for(let i=0;i<12;i++){
        const x=L-i*.275,y=H+.103+(1-x/L)*R;
        B.rod(p(x,y,-2.275),p(x,y,-2.871),.033,'#635442',4);
      }
    }
    dokAerial(B,F,-2.673,-1.054,H,3.536,q);
  }else{
    const n=W<7.7?2:W<13?3:4;
    for(let j=0;j<n;j++)
      dokSash(F,W*((j+.542)/n-.5),q,1.337,1.454,1.054,k===952||k===959);
    if(k===954){
      F.plane(.26,H+.489,.017,.737,.819,'#554537');
      for(const t of [-1.648,-2.23])B.rod(p(1.824,H-.804,t),p(1.182,H+R-.115,t),.048,'#5b5146',4);
      for(let j=0;j<9;j++)B.rod(p(1.872-j*.081,H-.616+j*.31,-1.648),p(1.872-j*.081,H-.616+j*.31,-2.23),.039,'#6e5946',4);
    }
    if(!end&&q)box(-W*.217,H+R*.639,-D*.563,.458,1.432,.61,'#925636');
    else if(end)box(-.207*W,H+R*.641,-D*.384,.441,1.524,.637,'#8d5033');
  }
  if(q){
    for(const f of [left,right])for(let i=0;i<Math.floor(D/3.18);i++)
      dokSash(f,(i+.575)*D/Math.floor(D/3.18)-D*.5,q,1.295,1.454,.983,true);
    for(const x of [-.297,.254])dokSash(back,W*x,q,1.163,1.438,1.119);
    if(k===945||k===952||k===949)dokAerial(B,F,.23*W,-D*.451,H+.712,2.931,q);
    for(const x of [-W*.5+.054,W*.5-.031]){
      B.rod(p(x,.139,.109),p(x,H+.027,.109),.058,'#766758',6);
      B.rod(p(x,.194,.113),p(x,.061,.302),.062,'#766758',6);
    }
  }
}

function dokWorksite(B,F,W,D,q){
  // The return was open in October 2013. Leave the lintels, the window
  // openings and the unfinished parapet visible from the side lane.
  const w=W/2,wall='#89694f',bricks='#9d775b',lintel='#715b4b';
  const face=(x,z,a=0)=>dokFace(B,F,x,z,a);
  const {p,box}=F,H=4.127;
  box(0,-1.067,-D/2,W,1.307,D,'#726450');
  box(.022,.196,-D*.5,W-.241,.071,D-.46,'#3b3028');
  box(.134,.249,-D*.547,W-2.614,3.407,D-3.66,'#271e19');
  box(w-.359,.255,-D*.497,.586,3.612,D-.791,'#4b382e');
  box(0,.224,-D+.158,W,H-.216,.326,wall,'whitewash');
  box(w-.196,.226,-D/2,.416,H-.19,D,'#917560','whitewash');
  box(0,H-.387,-D/2,W-.279,.225,D-.381,'#534638');
  const side=face(-w,-D/2,-Math.PI/2);
  const bay=(f,width,n,front)=>{
    const step=(width-.718)/n;
    for(let i=0;i<=n;i++){
      const x=step*(i-n/2),top=H+(front?.573:.463)+.101*Math.sin(i*12.296);
      f.box(x,.143,-.301,.763,top-.12,.62,bricks,'whitewash');
      if(!q)continue;
      for(let j=3;j<Math.ceil((top-.1)/.113);j++){
        f.plane(x,j*.113,.011,.758,.009,'#6e5f51');
        if(q>1)for(let k=0;k<2;k++){
          const a=x-.328+k*.335+.173*(j%2);
          f.plane(a,j*.113,.012,.013,.112,'#806c58');
          if((i*5+j+k)%5===0)f.plane(a+.112,j*.113+.011,.012,.211,.098,
            j%3?'#a57955':'#76573f');
        }
      }
    }
    for(let i=0;i<n;i++){
      const x=step*(i+.5-n/2),a=step-.754;
      f.box(x,3.051,-.281,a+.069,.244,.574,lintel);
      f.box(x,3.312,-.316,a+.075,H-3.312,.608,wall,'whitewash');
      if(front&&!i||!front&&i>0){
        const h=front?1.945:1.021;
        f.box(x,.167,-.237,a+.034,h-.142,.485,bricks,'whitewash');
        f.box(x,h,-.262,a+.049,.098,.519,'#755940');
        if(q)for(let j=3;j<=h/.108;j++)f.plane(x,j*.108,.008,a+.008,.012,'#73573f');
      }
      const rubble=1+(i*4)%3;
      for(let j=0;j<rubble;j++)
        f.box(x-a*.431+.31*j,H-.002,-.257,.303,.094,.401,j%2?'#9c7356':'#b59177');
      if(q){
        f.box(x,3.043,-.313,a,.035,.616,'#493522');
        for(let j=0;j<7;j++)f.plane(x,3.353+j*.102,-.007,a,.016,'#786755');
        if(i%2===1){
          f.box(x,1.226,-1.622,.118,2.52,.118,'#625544');
          B.rod(f.p(x-a*.371,.279,-1.822),f.p(x+.114,3.072,-1.621),.061,'#64503f',4);
        }
      }
    }
  };
  bay(F,W,2,true);
  bay(side,D,6,false);
  // Torn white sheeting on the outside pillar and stacked blocks on top.
  B.quad(p(3.553,3.382,.223),p(3.791,3.587,.034),p(3.995,.343,.215),p(3.471,.236,.253),'#b2a593');
  B.tri(p(3.779,2.19,.266),p(3.302,.648,.333),p(4.097,.369,.305),'#d7cdb5',.89);
  B.rod(p(3.571,.343,.225),p(3.819,3.855,.086),.021,'#d7c5aa',4);
  if(q){
    for(let i=0;i<4;i++)for(let j=0;j<3;j++)
      box(.539+j*.436,H+.216*i,-1.717,.424,.208,.666,'#877968');
    B.rod(p(-3.849,4.114,.011),p(2.952,4.381,.069),.039,'#c7c4b8',4);
    for(let i=0;i<15;i++)box(.113+(i%5)*.251,H+.869+.098*Math.floor(i/5),-1.812,.243,.094,.544,'#7b583d');
    for(let i=0;i<8;i++)box(-w+.778+i,2.626,-D-.022,.166,.615,.135,wall);
  }
}

function dokGateNumber(B,F,x,y,z,n,s,c){
  const p=(u,v)=>F.p(x+u*s,y+v*s,z);
  for(const [j,g] of n.split('').entries()){
    const X=(j-(n.length-1)/2)*.73,l=X-.244,r=X+.235;
    const mask={'8':127,'1':36,'0':119,'6':123}[g];
    const strokes=[[l,1,r,1],[l,1,l,.51],[r,1,r,.51],[l,.51,r,.51],[l,.51,l,0],[r,.51,r,0],[l,0,r,0]];
    for(let i=0;i<strokes.length;i++)if(mask&(1<<i)){
      const [u,v,U,V]=strokes[i];
      B.rod(p(u,v),p(U,V),.057*s,c,5);
    }
    if(g==='1')B.rod(p(r,1),p(l+.114,.738),.052*s,c);
  }
}

function dokEdgeFence(B,F,o,q){
  const {p,box,plane}=F,k=o.type,w=o.step,h=o.height;
  const R=w*.5,metal='#443b34',bright='#c5cabb';
  if(k==='rearGate'){
    box(0,-.112,0,w,.243,.169,'#897356');
    for(const s of [-1,1]){
      box(s*(w*.25),.025,0,w*.5-.026,h-.025,.082,'#8e4840');
      box(s*(w*.5-.084),-.014,0,.149,h+.073,.187,'#956f52');
    }
    box(.101,.776,.042,.034,.19,.076,'#634438');
    return;
  }
  if(k==='prism'||k==='ochre'){
    const warm=k==='ochre';
    // A concrete panel is cast with three tiers of small diamond bosses.
    box(0,-.116,0,w,h+.14,.079,warm?'#b98d52':'#a69b88');
    box(-R,-.114,0,.159,h+.282,.174,warm?'#ae8852':'#a8a397');
    if(o.slot===o.limit-1)box(R,-.094,0,.14,h+.31,.154,warm?'#ad8344':'#a8a397');
    box(0,h-.107,.018,w,.127,.139,warm?'#b6a783':'#797364');
    if(!q)return;
    const hw=(w-.157)/10,hh=(h-.207)/6;
    for(let i=-2;i<=2;i++)for(let j=0;j<3;j++){
      const x=hw*2*i,y=.036+hh*(1+2*j),mid=p(x,y,.131);
      const c=warm?'#c29860':(i+j+o.slot)%4?'#a29887':'#9b9183';
      const corners=[p(x-hw+.01,y-hh+.008,.045),p(x+hw-.01,y-hh+.008,.045),
        p(x+hw-.01,y+hh-.008,.045),p(x-hw+.01,y+hh-.008,.045)];
      for(let d=0;d<4;d++)B.tri(corners[d],corners[(d+1)%4],mid,c,[.737,.864,1.116,.948][d]);
    }
    for(let j=0;j<4;j++)plane(0,j*hh*2+.024,.049,w-.145,.024,warm?'#c09b65':'#bdb3a3');
    if(q>1)for(let i=0;i<5;i++){
      const a=.43*Math.sin((o.slot+1)*i*7.9);
      plane(a*w,.019,.053,.139,.109+.083*Math.cos(i),'#777462');
    }
    return;
  }
  if(k==='arch'){
    const c='#9a9d8b',a='#abae9c';
    box(0,.026,-.036,w,h-.067,.039,'#808271');
    for(let j=0;j<2;j++){
      const x=R*(j-.5);
      box(x,.039,.006,R-.032,h-.158,.042,c);
      for(const s of [-1,1])box(x+s*(R/2-.022),-.05,.037,.039,h+.217,.062,'#555344');
      if(!q)continue;
      for(const y of [.23,.774,1.653,h-.153])box(x,y,.051,R-.019,.025,.038,a);
      for(let i=0;i<6;i++){
        const X=x+R*((i+.496)/6-.5);
        box(X,.194,.058,.031,1.411,.039,a);
        for(const y of [.481,1.589]){
          let last;
          for(let n=0;n<6;n++){
            const t=n*Math.PI/5,v=p(X+.124*Math.cos(t),y+.149*Math.sin(t),.068);
            if(last)B.rod(last,v,.018,a,4);last=v;
          }
        }
      }
    }
    box(.019,.921,.081,.099,.156,.118,metal);
    return;
  }
  if(k==='slate'||k==='vine'||k==='white'||k==='brown'){
    const c=k==='white'?'#d1d1c5':k==='brown'?'#726454':o.slot%3?'#a09a8e':'#928a7d';
    const y=h-.059+.027*Math.sin(o.slot*3.71);
    box(0,-.121,0,w+.006,y+.127,.065,c,'fluted');
    if(q){
      const n=Math.ceil(w/(q>1?.165:.266));
      for(let i=0;i<n;i++){
        const x=w*((i+.5)/n-.5),r=Math.cos((o.slot*6+i)*.76);
        plane(x,-.063,.035,w/n-.013,.227+.096*r,'#797367');
        box(x,-.088,.03,.046,y+.092,.044,'#908a7f');
        plane(x-.032,.049,.043,.018,y-.082,'#b2aa9e');
      }
    }
    if(k==='vine'){
      const top=h+.234+.179*Math.cos(o.slot*3.139);
      for(const d of [top,top-.533,.609])dokVine(B,F,0,d,.184,w+.363,q,true);
      if(q)for(let j=0;j<8;j++){
        const x=(j-3.5)*.212;
        B.rod(p(x,.06,.133),p(x+.113*Math.cos(j),top-.221,.264),.021,'#463f29',4);
        const end=p(x,.427*Math.sin(j)+.619,.457);
        B.tree(10,end[0],end[1]-.193,end[2],.564,j*2.44,j%3?'#465925':'#60692d',1.24);
      }
    }
    if(o.grapes)dokVine(B,F,0,h+.279,.221,w+.384,q);
    return;
  }
  const wicket=k.startsWith('door'),small=k==='door6'||k==='door10'||k==='rust';
  if(k==='bay'&&!o.slot&&o.limit===2)dokVine(B,F,-.139,h+.349,.079,w+.285,q,true);
  const gate=k==='ocean'||k==='red'||wicket||k==='bright';
  const c={rust:'#874438',door6:'#805a1e',door10:'#1c79a6',bright:'#266c9b',
    red:'#8c3022',bay:'#23596c',ocean:'#145f79',navy:'#193c76',door8:'#1d4588'}[k];
  const trim=k==='door6'?'#704921':k==='rust'||k==='red'?'#6a3025':'#263946';
  box(0,.009,0,w-.014,h-.044,.071,c,small||k==='red'?'':'fluted');
  box(-R,.016,.018,.051,h+.052,.066,trim);
  if(gate){
    const t=k==='door8'?-.173:k==='red'?.865:0;
    for(const j of [-1,1])box(j*(R-.034),-.071,.024,.044,h+.104,.068,trim);
    if(!small)box(t,.054,.039,.05,h-.075,.047,trim);
    box(0,h-.073,0,w,.051,.098,trim);
    if(q){
      for(const v of [.299,h-.332])for(const s of [-1,1]){
        box(s*(R-.047),v,.066,.059,.127,.045,metal);
        box(s*(R-.101),v+.043,.067,.137,.036,.027,trim);
      }
      if(k==='ocean'||k==='red')box(0,.787,.059,w-.05,.031,.034,trim);
      box(small?R-.147:t+.106,.91,.057,.091,.092,.046,metal);
      box(small?R-.117:t+.123,.851,.079,.032,.144,.041,'#726956');
    }
  }
  if(k==='door8'){
    for(const x of [-.357,.519])box(x,-.012,.041,.06,h+.047,.077,'#171c24');
    box(.079,h+.017,.042,.972,.047,.079,'#25272c');
  }
  if(k==='door6'){
    const r=R-.029;
    let last;
    for(let j=0;j<=16;j++){
      const t=j*Math.PI/16,a=p(r*Math.cos(t),h+.392*Math.sin(t),.02);
      if(last)B.rod(last,a,.018,'#987445',5);
      last=a;
    }
    if(q)for(const d of [-1,1]){
      let v=p(0,h+.403,.021);
      for(let j=1;j<=16;j++){
        const a=Math.PI*(.498-j*.133),r=.123-.086*j/16;
        const u=p(d*(.125+r*Math.cos(a)),h+.229+r*Math.sin(a),.019);
        B.rod(v,u,.013,'#b28251',4);v=u;
      }
    }
    dokGateNumber(B,F,-.061,h-.321,.048,'6',.134,'#ddad70');
  }
  if(k==='door10'||k==='door8'){
    const x=k==='door10'?-.035:.679,y=k==='door10'?h-.56:1.168;
    box(x,y,.118,.254,.318,.138,c);
    box(x,y+.315,.132,.284,.037,.157,'#6089a4');
    plane(x,y+.279,.191,.183,.034,'#152033');
    F.disk(x,y+.084,.19,.021,'#cfbca1');
    if(k==='door10')dokGateNumber(B,F,x-.034,h-.173,.059,'10',.107,'#21313a');
    else{
      const kx=-.731;
      box(kx,h-.347,.059,.39,.256,.023,'#e1e4d7');
      plane(kx,h-.337,.074,.367,.231,'#263f76');
      dokGateNumber(B,F,kx,h-.32,.089,'8',.128,'#f1eada');
      if(q)for(let i=0;i<8;i++)
        plane(kx+(i-3.5)*.033,h-.172+.038*Math.cos((i-3.5)*.564),.082,.021,.036,'#e7e2cc');
    }
  }
}

function drawDokEdge(B,F,o,q,world,k){
  const {p,box,post,plane}=F,w=o.step,d=o.fenceWidth;
  if(k==='Foot'){
    box(0,-.741,0,6.536,.925,6.536,'#6d6960');
    box(0,.154,0,6.391,.158,6.391,'#98958b');
    return;
  }
  if(k==='Fence')return dokEdgeFence(B,F,o,q);
  if(['Stairs','Porch','Cellar','Bins','Box','LeanTo'].includes(k))
    return drawDokBakeProps(B,F,o,q,world,k);
  if(k==='Beam'){
    const {next,slot}=o,h=8.752,c='#69645a';
    B.rod(p(0,-.181),p(0,h),.154,c,6,.092);
    for(const y of [1.32,1.58,6.51,7.878])B.rod(p(0,y),p(0,y+.087),y<2?.166:.127,'#514c43',6);
    if(slot===5){
      B.rod(p(-2.256,-.191,1.038),p(-.036,7.913),.166,c,5,.106);
      B.rod(p(-.107,7.529),p(-.021,8.118),.159,'#413832',6);
    }
    const D=next&&B.frame(next[0],world.ground(...next),next[1],o.a);
    for(const y of [h-.534,h-.986]){
      box(0,y,0,1.756,.079,.084,'#494438');
      for(const sign of [-1,1]){
        const x=sign*.697;
        B.rod(p(x,y),p(x,y+.182),.048,'#333029',6);
        if(q)for(const d of [.116,.173])B.rod(p(x,y+d),p(x,y+d+.037),.074,'#474239',6);
        if(D&&(q||sign>0)){
          const a=p(x,y+.213),b=D.p(x,y+.213);
          B.wire(a,b,.746+sign*.076,.021,'#3f3b35',q?10:5);
        }
      }
    }
    return;
  }
  if(k==='Lean'){
    const a=1.273;
    for(let i=0;i<13;i++){
      const x=-.613+.097*i;
      B.rod(p(x,-.067,.181),p(x+.113,a-.039*i,.043),.068,i%2?'#898677':'#9e9c92',5);
    }
    const p0=p(-.35,-.056,.306),p1=p(.43,1.565,.014);
    B.rod(p0,p1,.091,'#875633',4);
    B.rod(p(-.359,.032,.377),p(.437,1.564,.036),.033,'#b6905c',4);
    return;
  }
  if(k==='Marigold'||k==='Dry'){
    const h=o.height,flowers=k==='Marigold',n=q?13:6;
    for(let i=0;i<n;i++){
      const a=i*2.39,x=Math.cos(a)*h*.409,z=Math.sin(a)*h*.356;
      const end=p(x,(.647+Math.sin(i*3.59)*.379)*h,z);
      B.rod(p(x*.772,-.034,z*.794),end,flowers?.014:.023,flowers?'#48502a':'#866947',4,.007);
      if(!flowers){
        B.rod(end,p(x+.126,end[1]-p(0,0)[1]-.285,z+.083),.039,'#957950',4,.014);
        continue;
      }
      B.tree(10,end[0],end[1]-h*.266,end[2],.54*h,a,i%2?'#656e31':'#455824',1.04);
      if(q&&i%3)for(let j=0;j<4;j++){
        const s=j*Math.PI/2,[X,Y,Z]=end;
        B.rod([X,Y,Z],[X+.058*Math.cos(s),Y+.024,Z+.054*Math.sin(s)],.025,
          (i+j)%3?'#d2ad31':'#dab738',4,.033);
      }
    }
    return;
  }
  if(k==='Split'){
    const bark='#453c2c',base=p(0,-.116,0),joint=p(.183,1.073,.134);
    B.rod(base,joint,.288,bark,8,.239);
    const top=p(.861,1.786,.076),stub=p(-.567,1.627,.292);
    B.rod(joint,top,.193,bark,7,.133);B.rod(joint,stub,.166,bark,7,.126);
    B.rod(stub,p(-.598,1.664,.297),.119,'#8e7357',6);
    for(let i=0;i<5;i++){
      const a=i*2.39,x=.989*Math.cos(a)+1.126,z=.881*Math.sin(a),y=2.335+.541*Math.cos(2.14*i);
      const end=p(x,y,z);
      B.rod(top,end,.093,bark,5,.041);
      B.tree(10,end[0],end[1]-.312,end[2],1.731,a,i%2?'#3d592e':'#586831',1.253);
      if(q)for(let j=0;j<4;j++){
        const u=p(x+Math.cos(j*2.168)*.61,y+.193,z+.639*Math.sin(j*2.168));
        B.tree(10,u[0],u[1]-.21,u[2],1.252,a+j, j%2?'#526833':'#46612f',1.174);
      }
    }
    return;
  }
  if(k==='Hut'){
    const face=dokFace(B,F,0,d*.5);
    const {right}=dokWalls(B,face,w,d,2.489,q,'#baae9b','#844632',.492);
    dokSlope(B,face,w,d,2.489,.174,q,'#60483b','#baae9b');
    right.box(.057,.053,.041,.935,2.089,.091,'#574d40','sidings');
    for(let i=0;i<2;i++)face.plane(.825,2.017-.175*i,.063,.364,.103,'#584235');
    return;
  }
  if(k==='Cabinet'){
    box(0,-.196,0,w,.419,d,'#352f31');
    box(0,.222,0,w-.016,1.926,d-.052,'#267970');
    box(0,2.144,0,w+.142,.116,d+.157,'#185956');
    for(let i=0;i<3;i++){
      const x=w*(i-1)/3;
      box(x,.282,d/2-.012,w/3-.05,1.75,.026,'#99a39f');
      if(!q)continue;
      F.box(x,1.467,d/2+.011,.16,.149,.013,'#2d3832');
      B.tri(p(x-.071,1.479,d/2+.025),p(x+.071,1.479,d/2+.025),p(x,1.601,d/2+.025),'#dbbd46');
      for(let j=0;j<4;j++)plane(x,.439+.049*j,d/2+.011,.477,.027,'#394844');
      box(x+w/6-.113,.978,d/2+.029,.051,.172,.051,'#4e4c40');
    }
    const label=dokFace(B,F,w*.5,0,Math.PI*.5);
    const rear=dokFace(B,F,0,-d*.5,Math.PI);
    for(let i=0;i<3;i++){
      const x=w*(i-1)/3;
      rear.box(x,.282,.004,w/3-.058,1.753,.033,'#9baca4');
      rear.box(x+.309,.991,.033,.062,.105,.041,'#34413b');
    }
    label.box(.027,1.371,.01,.593,.258,.019,'#ebebdf');
    for(let i=0;i<2;i++)label.plane(0,1.392+i*.105,.023,.386,.033,i?'#692720':'#38372e');
    return;
  }
  if(k==='Stack'){
    for(let i=0;i<7;i++){
      const z=.031*Math.sin(i*37.18),x=.048*Math.cos(i);
      box(x,-.022+i*.273,z,w-.051,.227,d-.069,i%2?'#b8b8b0':'#b2ae9e');
      if(i<6)for(const s of [-1,1])box(x,.201+i*.273,z+s*d*.367,w-.136,.055,.124,'#78553c');
      if(q)for(const s of [-1,1])for(let j=0;j<11;j++)
        F.disk(x+w*(j-5)/12,.088+i*.273,z+s*(d/2-.029),.066,'#302f30',.916,9);
    }
    return;
  }
  if(k==='Loose'){
    const colors=['#97725a','#987058','#987456','#b97448','#b6a387','#a66c47'];
    const n=q>1?98:39;
    for(let j=0;j<n;j++){
      const u=Math.sin(j*13.481),v=Math.cos(j*2.445),x=.431*w*u,z=.428*d*v;
      const stone=dokFace(B,F,x,z,j*2.128);
      stone.box(0,-.123,0,.603+.229*Math.cos(j),.197+(1-u*u*.367-v*v*.541)*1.13,.592,colors[j%6]);
    }
    if(q)for(let i=0;i<45;i++){
      const a=i*2.437,x=Math.cos(a)*w*.261,z=Math.sin(a)*d*.253;
      const f=dokFace(B,F,x,z,a);
      f.box(0,.72+.146*Math.sin(a*7),0,.317,.166,.196,colors[i%6]);
    }
    return;
  }
  if(k==='Sign'){
    const steel='#989894';
    B.rod(p(0,-.11),p(-.171,2.575),.038,steel,7);
    for(const [z,r,c] of [[-.036,.495,'#706e62'],[.018,.477,'#f3efe3'],[.028,.418,'#3f3930'],
      [.04,.397,'#f0ece3'],[.049,.308,'#e1ae28']]){
      const x=-.164,y=2.308;
      B.quad(p(x-r,y-.017,z),p(x+.017,y-r,z),p(x+r,y+.017,z),p(x-.017,y+r,z),c);
    }
    return;
  }
}

// The link returning to Dokuchaeva is paved. The narrow, brown tracks
// follow either side of the tarmac and continue onto the loading yard.
function paintDokWorkshops(g,q,brush,cx,cz,r){
  const {stroke,fill,line,path}=brush;
  let seed=92773;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const local=(x,z)=>Math.abs(x-cx)<r+1&&Math.abs(z-cz)<r+1;
  const sand=['#cbb69478','#806645a4','#503a2e66','#b08f636c'];
  const shale=['#a89a7cb8','#62492da1','#c4b5988d','#978063ba'];
  const ash=['#51484391','#b1a5939c','#96867199','#39312e5f'];
  const dust=(pts,offset,w,palette,n=25)=>{
    if(!q)return;
    for(let i=1;i<pts.length;i++){
      const [x,z]=pts[i-1],[X,Z]=pts[i],dx=X-x,dz=Z-z,length=Math.hypot(dx,dz);
      for(let j=0;j<Math.ceil(length*n);j++){
        const d=rand(),u=(offset+(rand()-.5)*w)/length;
        const b=x+dx*d+u*dz,t=z+dz*d-u*dx;
        const l=.044+.119*rand(),h=.066+.144*rand();
        if(!local(b,t))continue;
        g.fillStyle=palette[j%palette.length];g.fillRect(b,t,l,h);
      }
    }
  };
  const tracks=(way,offset,w,c)=>{
    const pts=way.map(([x,z],i)=>{
      const [X,Z]=way[Math.min(i+1,way.length-1)],[u,v]=way[Math.max(i-1,0)];
      const l=offset/Math.hypot(X-u,Z-v);return [x+l*(Z-v),z-l*(X-u)];
    });
    stroke(pts,w,c,[2.93,.079,1.12,.041,1.945,.162,3.813,.052]);
    if(q){
      stroke(pts,w*.327,'#4439334d',[1.439,.163,.086,.128,3.719,.071]);
      stroke(pts,w*.729,'#503a2a33',[.079,.057,.083,.061]);
      dust(pts,0,w*1.63,ash,12);
    }
  };
  const wear=(t,T,b,w,color)=>{
    const length=T-t,n=Math.ceil(length/.392),left=[],right=[];
    for(let i=0;i<=n;i++){
      const a=i/n,u=t+a*length;
      const f=w*.5*(.84+.162*Math.sin(16*a)+.099*Math.sin(11*a+.934)+rand()*.16);
      left.push(dokAxis(u,b-f));right.push(dokAxis(u,b+f));
    }
    fill([...left,...right.reverse()],color);
  };
  g.save();g.lineCap='round';g.lineJoin='round';
  // Shallow variations along the road edge, in front of each entrance.
  const blend=g.createLinearGradient(0,260,0,512);
  for(const [a,c]of [[0,'#a4958100'],[.11,'#aa9d8e41'],[.734,'#9b908347'],[.936,'#ab9a8548'],[1,'#ae989400']])
    blend.addColorStop(a,c);
  line(dokAxis,262,510,0,6.927,blend);
  for(const side of [-1,1]){
    const f=side>0?508.15:429.241;
    line(dokAxis,268.901,f,side*3.812,.793,'#927b6068');
    line(dokAxis,272,f,side*3.572,.083,'#62523e51',[2.134,.341,1.465,.042,.717,.038]);
    dust(path(dokAxis,272,f,side*3.745),0,.831,sand,19);
  }
  for(const [t,T]of [[272,298.718],[301.2,331.479],[334.14,351.861],[355.82,379.079],
    [381.023,424.514],[429.941,497.128]]){
    const way=path(dokAxis,t,T,7.357);
    wear(t-.782,T+1.079,7.367,2.188,'#816c4a49');
    for(const a of [-.752,.734]){
      const f=a*1.013;
      line(dokAxis,t,T,7.357+f,.599,'#87633c74',[2.937,.237,4.181,.383,.791,.112]);
      line(dokAxis,t+.105,T-.446,7.357+f,.23,'#47331e54',[1.024,.082,3.806,.771]);
      dust(way,f,.658,['#78603e87','#9f8052a1','#c2ad8f89','#41342970'],11);
    }
  }
  wear(405.831,428.44,6.919,2.293,'#57412d51');
  for(const [t,T]of [[269,296.249],[296.25,309.62],[309.63,317.73],[317.79,332.81],[332.98,342.74],
    [343.012,357.97],[358.025,373.8],[373.827,406.942],[407.053,429.901]]){
    const d=t<308?5.942:t<331?6.161:t<343?6.442:t<358?6.994:7.393;
    line(dokAxis,t,T,-d,1.589,'#37271132');
    line(dokAxis,t,T,-d,.459,'#271a1156');
    dust(path(dokAxis,t,T,.417-d),0,.793,shale,13);
  }
  // Old wheel marks at the blue garages, grass and lichen by the gates.
  wear(291.321,308.111,-4.131,.992,'#92795197');
  wear(307.475,319.776,-5.077,2.823,'#99846cce');
  wear(326.51,342.878,-4.104,.945,'#978165af');
  wear(333.77,338.441,-4.793,2.341,'#ae977acc');
  wear(347.529,357.788,-4.773,2.459,'#907458a1');
  wear(351.03,373.58,-5.381,2.782,'#a18c6ece');
  wear(360.31,426.49,-5.73,3.472,'#88765fd1');
  wear(377.433,402.831,-5.456,3.132,'#a8957d6e');
  wear(407.231,429.711,-4.898,2.379,'#5b463964');
  wear(409.353,429.715,-4.008,1.118,'#473b2b61');
  for(const [t,l,p]of [[300.788,5.921,true],[311.577,5.979],[315.347,6.218],
    [329.436,6.373,true],[336.253,6.34],[340.328,6.525,true],[344.793,7.394,true],
    [353.841,7.023],[385.657,7.344]]){
    const r=[dokAxis(t,-l),dokAxis(t+.131,-l+.617),dokAxis(t+.314,-4.333),dokAxis(t+.513,-3.528)];
    if(t===311.577||t===315.347)stroke(r,2.615,'#c2af90a2');
    for(const s of [-1,1]){
      if(!p)tracks(r,s*.724,.334,'#5c49374f');
      else stroke(r.map(([x,z])=>[x,z+s*.687]),.414,'#806d4d62');
      dust(r,s*.735,.644,shale,14);
    }
  }
  for(const [t,T]of [[355.719,369.337],[370.483,383.839],[389.261,397.663],[401.84,429.24]]){
    const way=path(dokAxis,t,T,-4.488);
    tracks(way,.258,.473,'#52413374');tracks(way,-1.082,.481,'#42342268');
    dust(way,-.714,3.348,shale,41);
  }
  for(const [t,u,l,w,a]of [[282.413,-4.186,.415,.114,-.17],[307.916,-4.015,.863,.191,-.117],
    [348.981,-4.118,.524,.203,-.093],[359.521,-4.632,.813,.319,-.172],
    [361.132,-4.281,.414,.126,-.021],[367.576,-5.134,1.626,.281,-.052],
    [368.219,-4.574,.612,.11,.203],[372.052,-4.241,.517,.142,-.065],
    [373.934,-4.801,.474,.298,-.137],[382.974,-5.434,1.738,.336,-.125],
    [383.195,-4.716,.347,.161,.014],[393.814,-4.391,1.363,.247,-.053],
    [394.94,-5.626,.642,.219,-.157],[408.687,-4.406,.457,.183,.212],
    [410.261,-4.916,.819,.287,-.165],[411.709,-4.736,.491,.117,-.131],
    [419.614,-4.519,.768,.166,-.063],[425.669,-4.387,.604,.159,-.103],
    [431.41,6.643,.628,.134,-.103]]){
    const [x,z]=dokAxis(t,u);
    if(local(x,z))wetPineRut(g,x,z,l,w,a);
  }
  // The unsealed spur ends short of the rails. Preserve the bend back
  // towards the paved lane instead of painting through the junction.
  const spur=[[-64.763,349.355],[-69.11,348.047],[-81.981,343.874],[-96.15,339.642],
    [-107.857,335.916],[-117.481,332.967]];
  stroke(spur,3.197,'#987e5fdb');
  for(const s of [-1,1])tracks(spur,s*.786,.566,'#705a43bf');
  dust(spur,0,3.036,shale,21);
  const exit=[[-69.499,416.171],[-69.508,423.867],[-68.88,428.13],[-66.633,429.578],
    [-62.748,430.844],[-57.44,431.923],[-51.33,432.829],[-44.879,433.763],
    [-38.793,434.482],[-33.167,435.046],[-29.636,435.461]];
  stroke(exit,4.886,'#725c4a92');
  stroke(exit,4.057,'#695d52de');
  stroke(exit,3.768,'#938b81');
  fill([[-29.714,429.221],[-31.247,431.834],[-33.742,432.775],[-37.51,434.321],
    [-36.805,436.718],[-33.194,437.383],[-31.853,438.413],[-30.707,442.838],
    [-29.969,441.61],[-29.073,436.521],[-28.969,432.997]],'#92897cee');
  for(const s of [-1,1]){
    tracks(exit,s*2.091,.337,'#41352a87');
    dust(exit,s*1.876,.52,ash,15);
  }
  const corner=[[-29.334,413.053],[-30.498,422.777],[-31.244,428.637],
    [-32.608,431.312],[-35.034,432.262],[-42.133,432.351]];
  for(const s of [-1,1])tracks(corner,s*.611,.441,'#50403399');
  stroke([[-33.082,429.877],[-44.777,428.71],[-59.832,425.456],[-64.914,424.079]],1.162,'#3321104a');
  stroke([[-52.172,435.479],[-45.673,436.411],[-36.772,437.422],
    [-34.077,438.745],[-31.947,441.573]],3.125,'#65554374');
  dust(exit,.273,3.019,ash,31);
  const gate=[[-67.023,428.349],[-74.93,427.054],[-85.764,425.763],[-96.362,421.341]];
  stroke(gate,5.737,'#938571');
  for(const s of [-1,1])tracks(gate,s*.741,.44,'#4e42399d');
  dust(gate,0,4.997,shale,34);
  if(cz<r+523)paintDokYard(g,q,brush,tracks,dust,shale,ash,rand);
  // Lay identical aggregate at both edges of a tile even when the
  // loading yard is culled on one of them.
  seed=271449;
  if(cz>489-r&&cz<633+r)paintDokBuses(g,q,brush,tracks,dust,shale,ash,rand);
  if(cz>578-r&&cz<594+r)paintDokCourt(g,q);
  seed=61433;
  if(cz>590-r&&cz<749+r)paintDokKiosk(g,q,brush,tracks,dust,shale,ash,rand);
  g.restore();
}
