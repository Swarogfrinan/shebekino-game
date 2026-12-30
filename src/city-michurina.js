'use strict';

// The west side of Michurina faces the open oval at Yunost. Local u runs
// south, v west. The distance between each front garden and the verge
// changes perceptibly as the street swings away from the property lines.
function detailMichurina({model,site,stairs}){
  const street=site(...yunostOrigin),{put,poly,row,fence,poles}=street;
  const blocks=[
    [201776782,3,'МИЧУРИНА  5','#c18264'],
    [201776787,1,'МИЧУРИНА  7','#cd9077'],
    [201776763,1,'РАБОЧАЯ  2','#c99878'],
    [201776778,1,'РАБОЧАЯ  4','#c48566']
  ];
  for(const [id,front,number,color] of blocks){
    const long=id===201776782||id===201776787;
    model(id,{front,michurina:'block',number,color,flatRoof:true,floors:5,floorHeight:3.015,
      wings:long?0:4,court:id===201776787});
    // Four entrances on the courtyard side. The two outer blocks step
    // with the grade along Rabochaya, in the same four pieces as the doors.
    const back=streetFront(site,id,(front+2)%4),bay=back.length/4;
    for(let i=0;i<4;i++){
      const u=(i+.5)*bay;
      raisedShop(back,stairs,u,.578,4,1.215,1.147,{rails:[-1.144,1.144]});
      back.rect('pavers',u-1.24,.03,u+1.24,id===201776782?6.85:id===201776787?8.23:4.34);
    }
  }
  // Opposite the school entrance, the lower corners of the birches and
  // rowans are close to the curb. Leave the existing through walk intact.
  for(const [u,h,birch] of [[169.4,4.2],[179.6,4.8],[189.87,5.75],[194.72,7.63],
    [199.91,12.85,true],[204.65,11.43,true],[208.5,8.48],[213.51,7.9],[220.86,7.22],
    [225.98,5.35],[230.81,6.12],[236.8,5.06],[244.55,7.65],[250.65,8.51],
    [259.05,10.94,true],[263.61,12.87,true]])
    put('tree',u,183.17-.109*u,.1,{height:h,width:.49,birch});
  for(const [l,r] of [[167.71,175.82],[184.45,188.27],[211.92,217.73],
    [230.85,234.62],[238.86,245.82],[253.78,262.55]]) {
    const start=182.41-.109*l,end=182.41-.109*r;
    poly('flowers',[l,start],[r,end],[r,end+1.03],[l,start+1.03]);
    row('streetFlowers',l+.23,start+.41,r-.23,end+.47,.94,{yellow:l>245});
    if(l<200||l>245)row('bush',l+.81,start+.94,r-.76,end+.94,1.63,{height:l>245?.674:1.168});
  }
  for(const [l,b,r,f,gap] of [[189.29,196.1,197.67,277.79,11.9],[201.31,192.85,231.16,189.95,9.42],
    [213.6,193.87,219.87,236.36,8.45],[230.8,196.33,239.69,280.45,9.14],
    [224.67,207.65,229.38,238.71,14.01],[263.81,189.1,270.15,204.11,9.44],
    [278.9,248.5,289.12,270.14,6.51],[280.56,300.54,302.26,302.22,7.12]])
    row('tree',l,b,r,f,gap,{height:8.97,birch:l<212});
  for(const [u,v] of [[212.74,216.84],[221.67,284.72],[237.8,190.54],[266.3,209.6],[280.34,246.38]])
    put('yardLight',u,v);

  // The integer key identifies a roof, not a postal address. All footprint
  // edges retain their surveyed azimuth. Ridge hints point along roof ridges.
  const houses=[
    // roof, street wall, colour, roof colour, rise, gable ridge, windows
    [-268,1,'#e1e2dc','#716c62',1.795,null,3],
    [-269,1,'#d2ba89','#546058',2.674,0,2],
    [-280,1,'#b4b1a3','#79665b',.13,null,0],
    [-270,3,'#e0dbcd','#958f86',2.065,null,3],
    [-271,1,'#9b9383','#9ba494',.36,null,0],
    [-272,1,'#b96440','#8d877d',2.326,null,4],
    [-273,3,'#aeaca1','#7e827a',.42,null,0],
    [-274,1,'#d9d3bb','#9b9687',2.08,2,4],
    [-275,1,'#e4dcca','#b8b6a8',2.33,0,4],
    [-276,1,'#e6e1d3','#347243',2.237,null,4],
    [-277,1,'#beb6a1','#918776',.28,null,0],
    [-278,5,'#2d5349','#9c988d',2.245,null,3],
    [-279,1,'#c7bba7','#77766a',.18,null,0]
  ];
  for(const [id,front,color,roof,pitch,ridge,count] of houses)
    model(id,{michurina:'garden',front,id,color,roof,pitch,ridge,count,
      shape:ridge===null?'hipped':'gabled',noChimney:!count||id===-269||id===-272||id===-276,
      floors:1,floorHeight:count?2.798:2.085});
  // Segments are ordered south to north so the box, hinges and handle
  // of each gate always face the public path. No through lane into a lot.
  function driveway(u,v,x,z){
    const len=Math.hypot(u-x,v-z),dx=(x-u)/len,dz=(z-v)/len;
    const at=(d,k)=>[u+dx*d-dz*k,v+dz*d+dx*k];
    poly('gravel',at(-.08,-1.69),at(1.39,-1.54),at(.8,1.63),at(-.08,1.74));
    for(const dir of [-1,1]){
      const left=.788*dir-.269,right=.788*dir+.263;
      poly('gravel',at(.14,left-.25),at(1.82,left),at(len*.57,left-.078),at(len-.69,left-.123),
        at(len,left-.3),at(len,right+.3),at(len*.69,right+.092),at(len*.41,right-.066),
        at(1.23,right+.113),at(.186,right+.29));
    }
  }
  // The roof lines and the carriageway follow different bearings.
  // Take the car ruts through the grass right up to the asphalt.
  const drives=[[285.17,157.41,284.91,149.23],[305.67,154.26,305.24,146.47],
    [322.58,154.39,321.83,144.58],[339.24,149.76,338.7,142.18],
    [355.73,152.26,354.65,140.32],[378.8,144.81,377.91,137.22],
    [396.39,142.94,397.23,135.37],[414.04,142.68,413.28,134.31],
    [428.77,143.08,428.44,134.59],[434.03,144.15,432.46,134.86],
    [439.12,160.85,443.07,160.89]];
  for(const path of drives)driveway(...path);
  put('yardCover',302.37,150.97,.115);
  const garden=michurinaBoundary(street);
  const blue='#648589',tin='#afaea6',iron='#317f70',teal='#1e725a',leaf='#557946',white='#e1ddd2';
  // A common corner at 269.8 marks the end of the asphalt sidewalk.
  garden(271.58,159.42,282.68,157.78,'slats',blue,.908,{brick:true});
  garden(282.68,157.78,287.77,157.12,'gate','#797f83',1.81,{mail:'#b19357'});
  garden(287.77,157.12,290.69,156.74,'sign',tin,2.018);
  garden(290.69,156.74,290.89,160.23,'sheet',tin,1.63);
  garden(299.68,155.21,303.55,154.6,'sheet',white,1.846);
  garden(303.55,154.6,307.84,153.97,'gate',white,1.867);
  garden(307.84,153.97,309.53,153.72,'sheet',white,1.816);
  garden(309.53,153.72,320.62,152.34,'slats',iron,.951);
  garden(320.62,152.34,320.94,154.48,'sheet',tin,1.771);
  garden(324.66,154.07,326.85,153.77,'sheet',tin,1.72);
  garden(326.85,153.77,327.14,151.36,'sheet',teal,1.797);
  garden(327.14,151.36,337.08,150.03,'slats',iron,.992);
  garden(337.08,150.03,341.82,149.41,'gate',teal,1.823,{mail:'#235578'});
  garden(341.82,149.41,352.14,148.38,'sheet',tin,1.783,{brick:true});
  garden(352.14,148.38,352.67,152.69,'sheet',tin,1.67);
  garden(358.73,151.72,360.47,151.39,'sheet','#7e6952',1.702);
  garden(360.47,151.39,360.1,147.44,'sheet','#75644f',1.642);
  garden(360.1,147.44,375.11,145.21,'slats','#40654e',1.105,{diamonds:true});
  garden(375.11,145.21,376.65,145.02,'sheet',tin,1.806);
  garden(376.65,145.02,380.95,144.58,'gate',tin,1.803,{frame:leaf});
  garden(380.95,144.58,383.47,144.3,'sheet',tin,1.815);
  garden(383.47,144.3,392.92,143.28,'slats','#2d7067',.956);
  garden(392.92,143.28,394.17,143.18,'sheet',tin,1.813);
  garden(394.17,143.18,398.74,142.79,'gate',tin,1.823,{frame:'#326453'});
  garden(398.74,142.79,400.26,142.62,'sheet',tin,1.813);
  garden(400.26,142.62,411.72,142.64,'slats','#3b8747',.918);
  garden(411.72,142.64,416.49,142.72,'gate','#549452',1.876,{frame:'#43824a'});
  garden(416.49,142.72,418.66,142.75,'sheet',tin,1.805);
  garden(418.66,142.75,426.67,142.93,'weave','#ccc6b8',.849);
  garden(426.67,142.93,430.74,143.17,'gate','#285f50',1.794);
  garden(430.74,143.17,431.71,144.43,'sheet',tin,1.725);
  garden(437.71,150.57,438.83,158.73,'sheet',tin,1.842,{mail:'#ede9df'});
  garden(438.83,158.73,439.38,162.92,'gate',tin,1.843);
  garden(439.38,162.92,441.68,180.54,'sheet','#969081',1.811);
  for(const [l,b,r,f,purple] of [[311.4,153.16,318.76,152.23],[327.97,150.92,336.66,149.63,true],
    [364.32,146.46,374.86,144.89],[384.38,143.8,391.82,143.02],[420.07,142.49,425.89,142.65]]){
    poly('flowers',[l,b-.22],[r,f-.22],[r,f+.286],[l,b+.286]);
    row('streetFlowers',l,b,r,f,.686,{purple});
  }
  // Utility wires follow the unpaved side of the road. The fruit trees
  // sit between wires and gardens and alternate with breaks for driveways.
  poles([[272.33,154.31],[313.37,148.22],[356.84,142.36],[394.24,138.03],[434.77,137.56],
    [465.67,135.92],[492.28,134.11],[519.89,132.16]]);
  for(const [u,v,h] of [[272.82,158.58,8.9],[304.15,156.62,4.12],[349,151.12,4.18],
    [365.24,143.23,4.64],[372.14,142.63,3.54],[382.84,141.55,3.53],[388.68,140.58,3.02],
    [401.13,139.61,2.83],[405.01,139.28,3.74],[409.91,138.98,3.87],
    [419.77,138.45,3.28],[424.72,138.16,4.37],[430.69,138.46,3.55],[437.16,138.3,2.51]])
    put('tree',u,v,.296,{height:h,width:.68,wild:true});
  for(const [u,v,h] of [[324.68,153.67,1.38],[342.41,148.93,2.57],[343.73,149.64,2.26],
    [350.77,147.85,1.29],[357.87,149.56,1.04],[398.88,141.94,1.22],
    [417.72,138.46,1.7],[423.82,137.64,1.95],[432.17,137.49,1.55],[440.27,174.8,1.97]])
    put('bush',u,v,.1,{height:h,wild:true});
  // Tufts, scattered yellow heads and a worn margin. Interrupt them at
  // every vehicular entrance. The public footpath is on the other side.
  for(const [l,b,r,f] of [[275.21,152.9,280.72,152.19],[289.16,150.98,301.76,149.27],
    [308.88,148.36,318.7,146.82],[325.0,146.03,335.74,144.7],
    [342.2,143.83,351.77,142.39],[358.14,141.69,374.39,139.43],
    [381.0,138.57,392.65,137.19],[400.21,137.,410.16,136.128],[417.56,136.14,425.15,136.41],
    [435.25,137.07,438.1,137.34]]){
    const length=r-l;
    for(let i=0;i<length;i+=.78){
      const u=l+i,v=b+(f-b)*i/length;
      put('vergeGrass',u,v+Math.sin(5.35*u)*.718,.11,{height:.267+.12*Math.sin(u)});
      if(Math.sin(u*.87)>.04)put('vergeGrass',u-.316,v+1.236+.63*Math.cos(u*1.713),.11,
        {height:.292+.155*Math.cos(4.23*u),yellow:true});
    }
  }
  for(const [l,b,r,f] of [[275.47,178.96,288.49,177.46],[300.51,185.19,333.33,181.13],
    [341.72,170.27,357.21,166.56],[365.2,168.61,379.46,165.92],[395.62,170.55,424.36,165.6],
    [436.26,181.14,438.72,192.34],[302.68,211.9,305.08,204.78],[325.72,205.56,338.19,203.46]])
    row('tree',l,b,r,f,6.54,{height:5.76,width:.78,wild:true});
  for(const [u,v,h] of [[308.7,162.92,4.35],[324.71,167.66,6.5],[345.99,157.73,5.91],[359.89,162.46,5.42],
    [396.86,168.46,6.01],[416.99,158.9,6.42],[431.6,160.19,7.19]])
    put('tree',u,v,.761,{height:h,width:.81,wild:true});
  for(const [u,v] of [[285.43,187.31],[291.39,186.73],[300.31,184.84],[321.33,182.27],
    [346.25,162.19],[355.31,165.46],[361.07,159.81],[380.53,163.51],
    [399.77,168.58],[412.53,161.61],[425.46,162.36],[438.87,176.1]])
    put('bush',u,v,.22,{height:2.08,wild:true});
  // Low crowns behind fences break up the skyline. The lane behind the
  // houses remains continuous from the junction beside No.7 to Rabochaya.
  for(const [l,b,r,f] of [[287.72,186,329.52,180.91],[345.6,180.73,399.76,172.57],
    [300.84,230.45,344.21,225.18],[375.7,218.5,444.19,211.45],
    [318.62,286.37,391.95,277.21],[432.29,225.19,436.37,241.76]])
    row('tree',l,b,r,f,10.43,{height:6.42,width:.72});
}

function drawMichurinaWall(B,F,i,L,H,bottom,q,m){
  if(m.michurina==='garden')return drawMichurinaHouse(B,F,i,L,H,bottom,q,m);
  const {p,plane,box}=F,half=L*.5;
  if(m.joint?.includes(i))return true;
  const outer=i===m.front,back=i===(m.front+2)%4;
  const long=m.section===undefined,section=m.section||0;
  const head=m.number==='МИЧУРИНА  5',base=.96,step=(H-base-.22)/5;
  // Tiled panels laid in full window bays, with exposed expansion joints.
  const bays=outer||back?long?36:9:4,span=L/bays;
  const phase=section*9+i*7+(m.court?17:0);
  plane(0,bottom,.057,L,base-bottom,'#a86452');
  if(q)box(0,base-.063,.086,L,.09,.16,'#975b49');
  for(let f=0;f<5;f++){
    const y=base+f*step;
    plane(0,y-.023,.084,L,.06,'#998477');
    for(let j=0;j<bays;j++){
      const x=-half+span*(j+.5),n=phase+j+f*9;
      const shade=n%13===1?.92:n%9===5?.96:1;
      if(q>1)plane(x,y+.028,.075,span-.059,step-.053,m.color,'ceramic',F.s*shade);
      if(q)plane(x-span*.5+.023,y,.091,.046,step,'#aca194');
      if(!outer&&!back)continue;
      if(back&&j%9===4)continue;
      const wide=j%4===0||j%9===2;
      if(q>1)plane(x,y+.68,.104,wide?1.88:1.55,1.553,'#755946');
      const h=y+.718,w=wide?1.796:1.466;
      const dark=head&&!f&&j<2;
      plane(x,h,.118,w,1.466,n%31===3?'#5e8ca6':'#f9f8ef',
        'window'+(dark?6:wide?(n%3===0?5:3):n%11===5?6:n%4));
      if(!q)continue;
      if(q>1)box(x,h-.039,.123,w+.041,.055,.188,'#ebe5d6');
      if(!f&&j%3===2){
        plane(x,.401,.089,.623,.347,'#553e32');
        plane(x,.434,.093,.535,.275,'#332827');
        if(q>1)for(const d of [-1,0,1])plane(x+d*.143,.427,.098,.017,.293,'#876451');
      }
      if(q>1&&n%23===1&&f!==4){
        box(x-span*.359,h+.015,.296,.699,.489,.452,'#c7c5b9');
        plane(x-span*.359,h+.022,.532,.673,.465,'white','ac');
      }
    }
  }
  if(!outer&&!back){
    if(q){
      box(-half+.16,.93,.079,.186,H-1.11,.116,'#e1d7c1');
      box(half-.16,.93,.079,.186,H-1.11,.116,'#d7c5b0');
      if(i===0)plane(-half+1.195,3.519,.161,1.49,.348,'white',m.number);
      if(head&&i===2)plane(-.4,.953,.111,L-.82,.89,'#d4a08c');
    }
    return true;
  }
  if(q&&outer){
    // Roof guard rail, upright TV antennas, and the short vent stacks.
    const n=Math.ceil(L/2.29);
    for(let j=0;j<n;j++)box(-half+j*L/n,H,.032,.033,.566,.045,'#464640');
    for(const y of [.29,.531])box(0,H+y,.03,L,.031,.04,'#555450');
    for(let j=0;j<(long?4:1);j++){
      const u=(j+.37)*L/(long?4:1)-half;
      box(u,H,-3.041,1.286,.59,.79,'#967565');
      box(u,H+.58,-3.04,1.384,.078,.853,'#6b6962');
      if((j+section)%2===0){
        box(u+.31,H+.63,-3,.037,2.1,.035,'#595954');
        for(const y of [2.4,2.63])box(u+.31,H+y,-3,.896,.028,.028,'#686459');
      }
    }
  }
  // With two apartments sharing a slab, the glass can be a different
  // colour on either side. Keep the unglazed balconies open above the rail.
  function balcony(x,b,w,n,ground=false){
    const dark=head&&ground&&n%2===0;
    const steel=n%5===1||n%7===5;
    const open=n%12===2&&!ground;
    const deep=1.074+(n%3===0?.12:0);
    const col=dark?'#606978':n%7===0?'#d1c5ad':'#ece9da';
    const texture=ground&&head&&x>half-3?'brick':'castPanel';
    if(q){
      box(x,b-.128,deep*.5,w,.186,deep,'#afa99f');
      box(x,b+.031,deep-.054,w-.021,.958,.117,col,texture);
      for(const sign of [-1,1]){
        const side=B.frame(...p(x+sign*(w*.5-.027),b,deep*.5),F.a+sign*Math.PI*.5);
        side.plane(0,.01,0,deep,.976,col,texture);
        if(!open)side.plane(0,.985,0,deep,step-1.069,'#dddeda',steel?'steelFrame':'pvcFrame');
      }
      if(q>1&&!ground&&texture==='castPanel'){
        const s=x+((n%2===0)?-1:1)*w*.29;
        plane(s,b+.703,deep+.014,.859,.286,'#66584b');
        const railing=steel?'#69645c':'#a3845f';
        for(let j=-4;j<=4;j++)plane(s+j*.091,b+.704,deep+.019,.039,.266,railing);
      }
    }else plane(x,b,.16,w,.953,col,'castPanel');
    if(open){
      if(q){
        for(let j=0;j<7;j++)box(x+(j-3)*.286,b+.97,deep,.026,.284,.026,'#836145');
        box(x,b+1.23,deep,w,.041,.039,'#675c51');
      }
      return;
    }
    plane(x,b+.973,q?deep+.006:.16,w-.021,step-1.004,n%11===0?'#b3c2c7':'#f4f3e9',steel?'steelFrame':'pvcFrame');
    if(q){
      box(x,b+step-.112,.557,w+.055,.118,deep+.179,'#908b80');
      if(ground)box(x,bottom,deep-.061,w,b-bottom,.148,'#a46b5a');
    }
  }
  if(outer){
    const centre=[.5,4,8,12,16,20,24,28,32,35.5];
    const bands=long?centre:[.5,4,8];
    bands.forEach((v,j)=>{
      const single=v===.5||v===35.5;
      const count=single?1:2;
      const lower=head&&(single||v===12||v===28)||m.court&&(j===2||j===7);
      if(q&&j>0&&j<bands.length-1&&j%2===1){
        box(-half+(v+1.11)*span,base,.171,.187,H-base-.123,.192,'#d2c2b0');
      }
      for(let f=lower?0:1;f<5;f++)for(let d=0;d<count;d++)
        balcony((v+d-(count-1)*.5)*span-half,base+f*step,span*.993,phase+f*5+j*3+d,!f);
    });
    if(q&&head)plane(-half+span*10.36,1.088,.149,2.14,.63,'white','spray');
  }else{
    for(let j=0;j<(long?4:1);j++){
      const x=(j+.5)*span*9-half;
      for(let f=1;f<5;f++){
        plane(x,base+f*step-.41,.165,1.467,1.82,'#e0e3db','window3');
        for(const sign of [-1,1])balcony(x+sign*span*2,base+f*step,span*.989,phase+j+f+(sign===1?9:0));
      }
      box(x,.491,.12,2.11,2.535,.34,'#c2af9d');
      plane(x,.568,.306,1.574,2.197,'#594239');
      plane(x-.287,.614,.314,.908,2.063,'#734f43');
      if(q){
        box(x-.1,1.448,.347,.052,.247,.097,'#a8a18e');
        box(x,2.91,.891,2.685,.187,1.89,'#797c79');
        box(x,3.09,.891,2.756,.105,1.96,'#534f47');
        plane(x-1.792,2.214,.169,1.362,.295,'white',m.number);
      }
    }
  }
  return true;
}


function drawMichurinaHouse(B,F,i,L,H,bottom,q,m){
  const {p,box,plane,post}=F,{color,roof,id,count}=m;
  const front=i===m.front,r=L*.5;
  const dark=id===-278,brick=id===-272;
  const plinth=dark?'#26483b':id===-276?'#a66140':id===-269?'#704938':id===-268?'#818582':'#807265';
  const base=id===-276?.942:count?.49:.216;
  plane(0,bottom,.067,L,base-bottom,plinth);
  plane(0,base,.073,L,H-base,color);
  if(q>1&&!dark&&id!==-268){
    const n=Math.max(1,Math.round(L/3.08));
    for(let j=0;j<n;j++)
      plane((j+.5)*L/n-r,base,.079,L/n,H-base,color,'brick');
  }
  if(q){
    box(0,H-.209,.132,L+.05,.129,.288,'#685c4d');
    box(0,H-.078,.139,L+.258,.117,.57,roof);
    if(id===-274)plane(0,H-.362,.122,L,.156,'#9b5642');
    if(dark)for(let y=.624;y<H-.22;y+=.183)plane(0,y,.102,L,.017,'#203f39');
  }
  if(!count){
    if(front){
      if(id===-280){
        plane(0,H-.206,.433,L+.012,.239,'#9c644a','brick');
        box(.67,.821,.104,.976,1.075,.1,'#645a4a');
        plane(.67,.883,.162,.903,.958,'#9a9080','balcony');
        if(q)for(let k=0;k<4;k++)box(.67,.91+k*.219,.167,.924,.025,.02,'#59493b');
      }else{
        const tint=id===-271?'#218271':id===-277?'#5c8050':'#20594a';
        const w=Math.min(id===-273?5.39:3.37,L-.164);
        box(0,.004,.131,w+.157,2.284,.146,'#383835');
        plane(0,.012,.227,w,2.216,tint);
        if(q){
          box(0,.014,.243,.054,2.208,.04,'#38423c');
          for(const d of [-1,1]){
            for(const y of [.283,1.911])box(d*(w*.5-.09),y,.245,.164,.081,.064,'#454a40');
            box(.08*d,1.02,.261,.033,.208,.082,'#a69877');
          }
          box(0,H-.106,.386,L+.432,.128,.922,roof);
          if(id===-273){
            box(w*.336,.127,.264,.041,2.068,.068,'#163d31');
            for(let x=-r;x<=r;x+=.126)box(x,H+.018,.53,.048,.045,.69,'#989d89');
          }
        }
      }
    }
    return true;
  }
  if(!front){
    if(L>5.6&&i!==(m.front+2)%4&&id!==-269){
      const step=L/3;
      for(const x of [-step*.61,step*.61])plane(x,1.034,.116,1.07,1.44,'#e1e4dc','window1');
    }
    if(id===-276&&i===0&&q){
      for(const x of [-1,1]){
        post(x+.25,H-.076,-3.39,.097,1.176,'#999890');
        post(x+.25,H+1.08,-3.39,.13,.085,'#695d56');
      }
    }
    return true;
  }
  // Old red brickwork, silicate brick, painted wood and modern render
  // have different reveals. Three of the bigger gables face the road.
  const indexes={
    '-268':[.18,.5,.82],'-269':[.47,.825],'-270':[.264,.516,.767],'-272':[.149,.436,.637,.834],
    '-274':[.205,.467,.666,.823],'-275':[.12,.537,.704,.865],'-276':[.176,.532,.7,.873],
    '-278':[.194,.47,.769]
  };
  const trim=id===-269?'#634638':id===-276?'#915743':dark?'#fff5ed':'#ebebe1';
  const wh=id===-269?1.245:dark?1.6:1.415;
  const h=id===-269?1.212:id===-276?1.102:.968;
  for(const [j,t] of indexes[id].entries()){
    const x=t*L-r,w=j===0&&brick?1.487:id===-269?1.335:dark?.91:id===-268?.873:1.081;
    const frame=dark||brick?.158:.106;
    if(q){
      box(x,h-.087,.086,w+.201,wh+.136,.118,'#736963');
      box(x,h-.049,frame,w+.152,wh+.09,.046,trim);
      box(x,h-.076,.185,w+.269,.081,.253,trim);
      if(dark||brick||id===-276){
        box(x,h+wh,.166,w+.289,.137,.157,trim);
        if(dark||brick)box(x,h+wh+.121,.183,w+.419,.075,.22,'#fff9ef');
      }
      if(dark)for(const d of [-1,1])box(x+d*(w*.5+.053),h-.059,.185,.146,wh+.073,.097,trim);
    }
    plane(x,h,.215,w,wh,'#f8f6f1',dark||id===-268?'window7':t>.7?'window1':'window0');
  }
  if(id===-269||id===-274||id===-275){
    const u=id===-275?-.062*L:0;
    if(q>1&&id===-269){
      for(let k=0;k<28;k++){
        const y=k*m.pitch/28,w=(L-.2)*(1-(k+1)/28);
        plane(0,H+y,.091,w,.018,'#95815f');
      }
    }
    if(id===-275){
      B.tri(p(-r+.17,H-.03,.132),p(r-.22,H-.03,.132),p(u,H+m.pitch+.026,.132),'#e1e3dd',F.s);
      if(q>1)for(let y=.07;y<m.pitch-.18;y+=.145){
        const t=y/m.pitch;
        plane(u*t,y+H,.142,(L-.56)*(1-t),.019,'#a8a99e');
      }
    }
    box(0,H-.09,.241,L+.19,.149,.271,id===-269?'#5a3b2b':id===-274?'#a76c56':'#e9e9df');
    if(id!==-269){
      plane(u,H+.319,.175,.857,1.116,'#756e64');
      plane(u,H+.369,.182,.77,1.019,'#c6c3b4','window6');
    }
  }
  if(!q)return true;
  if(id===-268||id===-269||brick||dark){
    const x=brick?-L*.227:id===-269?.344:dark?-r+.496:-L*.094;
    const y=brick?3.272:id===-269?H+.803:2.789;
    const disk=B.frame(...p(x,y,.668),F.a+.435);
    B.rod(p(x,y-.317,.081),p(x,y,.676),.032,'#6d6c61',5);
    disk.disk(0,0,0,.49,'#b5b6b1',.891,22);disk.disk(0,.01,.023,.47,'#ecebe5',.961,22);
    B.rod(disk.p(0,-.441,.086),disk.p(0,-.171,.599),.016,'#b3b3b0',4);
    disk.box(0,-.178,.558,.107,.116,.17,'#7c8287');
  }
  if(id===-276||brick||id===-270||dark||id===-274){
    const x=dark?-r+.574:brick?-r+.285*L:id===-270?-r+.611:-r+L*.351;
    const c=brick?'#326a6c':'#37617b';
    box(x,1.468,.209,.348,.554,.207,c);
    plane(x,1.753,.318,.251,.126,'#30434d');
    plane(x,1.575,.317,.188,.063,'#aeada3');
    B.rod(p(x,1.468,.293),p(x,.118,.292),.021,'#685541',5);
    B.rod(p(x,2.031,.252),p(x,2.711,.252),.021,'#685541',5);
    B.rod(p(-r,2.718,.257),p(x,2.718,.254),.025,'#6b5444',5);
  }
  if(id===-276)box(-r+.157,H-.079,-2.36,.31,1.58,.317,'#a9aca5');
  return true;
}


function michurinaBoundary({put,fence}){
  return (l,b,r,f,mode,color,h,extra={})=>{
    const opts={mode,color,h,fenceWidth:.085,...extra};
    if(mode==='gate'||mode==='sign'){
      const step=Math.hypot(r-l,f-b);
      put('michurinaFence',(l+r)/2,(b+f)/2,Math.atan2(f-b,l-r),{...opts,step});
    }else fence('michurinaFence',r,f,l,b,opts);
  };
}

function drawMichurinaProp(B,F,o,q){
  const {p,box,plane,post}=F;
  if(o.kind==='yardCover'){
    post(0,-.139,0,.703,.24,'#aaa089',.638,19);
    post(0,.094,0,.4,.023,'#4e493e',.389,18);
    if(q>1)for(let i=-3;i<=3;i++)
      box(i*.084,.116,0,.024,.01,.64*Math.sqrt(1-i*i/16),'#706b60');
    return true;
  }
  if(o.kind==='vergeGrass'){
    if(q>1){
      const seed=Math.abs(Math.sin(o.x*13.8+o.z*.741)*84.748),h=o.height;
      F.plane(0,-.021,0,1.285,h,'white',o.yellow?'weedsYellow':'weeds',1);
      const alt=B.frame(...p(.04,-.026,.061),F.a+.568+seed%1.834);
      alt.plane(0,0,0,.891,h*.895,'white','weeds',.86);
    }
    return true;
  }
  if(o.kind==='streetFlowers'){
    if(!q)return true;
    const c=o.purple?['#c093bd','#a278b8','#d6bbdf']:
      o.yellow?['#f5be2c','#ef7429','#eb8f0d']:['#e78a26','#c75225','#e5b620'];
    // Clumps spanning less than a metre with individual heads at eye level.
    const seed=Math.floor(Math.abs(o.x*279+o.z*81));
    for(let i=0;i<3;i++){
      const x=.207*(i-1),z=Math.sin(seed+i*5.61)*.127,h=.164+.116*(.5+.5*Math.sin(seed+6.6*i));
      post(x,-.047,z,.08,h+.056,'#476536',.099,5);
      if(q>1)plane(x,-.034,z+.078,.618,h+.041,'#94bf82','weeds');
      if(q>1)for(let k=0;k<4;k++){
        const d=.079*Math.cos(k*2.39+seed),b=h+.066*Math.sin(k*2.39);
        const s=Math.sin(k*2.39+seed)*.079;
        post(x+d,b,z+s,.028,.064,c[(seed+i+k)%3],.056,4);
      }
    }
    return true;
  }
  if(o.kind!=='michurinaFence')return false;
  const {step:w,h,color,mode}=o;
  if(mode==='gate'){
    const c=o.frame||color;
    box(0,.032,0,w,h-.04,.055,color);
    if(!q)return true;
    for(const d of [-1,1]){
      const x=w*.5*d;
      box(x,-.103,0,.108,h+.186,.147,c);
      box(x*.5,.086,.038,w*.5-.19,h-.183,.066,color,'balcony');
      box(x*.5,h-.072,.08,w*.5,.067,.043,c);
      box(x*.5,.096,.08,w*.5,.067,.043,c);
      for(const y of [.229,h-.246])box(x-.122*d,y,.076,.259,.062,.032,'#6e6759');
      box(.068*d,h*.488,.111,.025,.165,.072,'#504c43');
      if(o.frame){
        for(const y of [0,h*.5]){
          const x=w*.25*d;
          box(x,.11+y,.097,w*.43,.065,.061,c);
          box(x,h*.5+y-.153,.097,w*.43,.065,.061,c);
          for(const j of [-1,1]){
            const a=x+j*(w*.211);
            box(a,y+.11,.099,.063,h*.5-.218,.063,c);
            B.rod(p(a,y+h*.5-.246,.137),p(a-.144*j,y+h*.5-.111,.137),.026,c,4);
          }
        }
      }
    }
    box(0,.027,.077,.062,h-.026,.127,c);
    box(w*.292,.068,.084,.057,h-.061,.084,c);
    if(o.plate){
      for(const x of [-w*.5,w*.292,w*.5]){
        box(x,-.084,.126,.112,h+.193,.125,c);
        post(x,h+.106,.11,.136,.099,c,.014,4);
      }
      plane(w*.402,1.505,.137,.267,.273,'white',o.plate,1.11);
      if(!o.mail)box(w*.396,1.203,.134,.267,.03,.067,'#272e37');
    }
    if(o.mail){
      box(w*.382,1.008,.141,.32,.412,.153,o.mail);
      plane(w*.382,1.344,.223,.219,.034,'#483f33');
    }
    return true;
  }
  const lattice=mode==='slats'||mode==='weave';
  if(lattice){
    plane(0,.033,.026,w,h-.024,color,mode==='slats'?'gardenSlats':'vineFence');
    if(q&&o.diamonds){
      const shape=[[0,.84],[.29,.484],[0,.126],[-.29,.484]];
      for(let j=0;j<4;j++)B.rod(p(...shape[j],.047),p(...shape[(j+1)%4],.047),.021,'#f3edde',4);
    }
    if(mode==='weave')box(0,-.074,0,w,.191,.083,'#a49d90');
  }else if(mode==='sign'){
    box(0,-.153,-.18,w,h+.152,.432,'#746c5d');
    box(0,h,.04,w+.176,.08,.523,'#615949');
    plane(0,.043,.061,w,.626,'#9c9b95','balcony');
    plane(0,.76,.062,w,1.12,'#423633');
    for(let i=-1;i<=1;i++)plane(i*w*.329,.81,.073,w*.311,h-.999,'#babbbb');
    box(.196,.656,.137,w*.761,.193,.128,'#8e8d85');
  }else{
    box(0,-.085,0,w+.011,h+.103,.065,color,'balcony');
    if(q)box(0,h,.005,w+.019,.039,.096,'#888575');
  }
  if(q||lattice&&o.brick){
    if(o.brick){
      box(w/2,-.141,0,.292,h+.196,.268,'#b59f81','brick');
      box(w/2,h+.049,0,.361,.091,.353,'#856f56');
    }else box(w/2,-.087,0,.068,h+.138,.081,mode==='weave'?'#aba595':color);
  }
  return true;
}
