'use strict';

// The one-storey museum and a separate long block behind the spruces both
// have number 93. Work from the museum's actual southern wall, not the
// direction of travel on the roundabout or the centre of its bounding box.
function detailLeninaMuseum({model,site,grades,stairs}){
  const front=streetFront(site,160393863,6);
  const {put,row,poly,rect,zone}=front,A=Math.PI/2;
  const sill=levelFront(front,grades,18.64,-14.99,4.59,4.41);
  model(160393863,{front:6,sill,museum:'hall',flatRoof:true,noChimney:true,
    floors:1,floorHeight:4.09,color:'#e6d3ac',roof:'#898683'});
  zone('Шебекинский историко-художественный музей',[0,-20],[36.83,-20],[59.4,-12],[59.4,6.6],[37,7.44],[19.65,8.74],[19.65,10.22],[12.15,10.21],[12.15,8.74],[1,7.35]);
  raisedShop(front,stairs,15.16,.444,3,3.54,1.9,{rails:[]});
  rect('pavers',.26,-.1,36.98,2.4);
  poly('pavers',[6.21,0],[19.71,0],[19.78,8.94],[19.35,10.38],[16.27,10.38],[15.64,8.65],[6.06,8.48]);
  for(const [u,v,height] of [[3.09,5.74,7.14],[36.93,6.023,8.22]])put('fir',u,v,.664,{height});
  rect('flowers',20.69,3.18,34.36,5.29);
  row('museumRose',21.04,4.17,33.87,4.17,1.11);
  put('museumFigure',13.37,3.92,.109,{step:1.04,fenceWidth:.98});
  put('museumLamp',39.02,6.06);
  // Four static exhibits, leaving the full paving width to the public path.
  poly('square',[37.02,-8.92],[56.91,-8.92],[58.33,5.9],[37.02,5.9]);
  for(const [u,v,a,tall] of [[40.44,-1.7,-.31,true],[45.14,-2.14,-.111,false],
    [50.62,-2.13,.221,true],[55.03,-1.88,.481,false]]){
    put('museumExhibit',u,v,a,{tall,step:2.08,fenceWidth:3.86});
  }
  rect('pavers',36.83,1.72,53.42,3.32);
  rect('pavers',36.88,-9.6,58.85,-8.67);
  row('bush',40.26,-10.11,56.43,-10.09,1.435,{height:.91});
  put('tree',54.61,-12.1,.12,{height:11.4});
  put('tree',47.48,-12.63,.02,{height:12.32});
  put('tree',39.53,-16.33,.81,{height:9.55});
  // Steps between the main blocks can be read in both end walls of No 93.
  const panel={flatRoof:true,floors:5,floorHeight:3.064,noChimney:true,color:'#dbcaa9'};
  model(1349756718,{...panel,museum:'west',front:56});
  model(201394107,{...panel,museum:'east',front:23,color:'#e6d79e'});
  for(const [id,wing] of [[201394078,0],[201394131,1]]){
    model(id,{...panel,museum:'wing',wing,front:4,color:'#d7c591'});
  }
  // Opposite the museum, two short diagonal paths surround the seating
  // area. Do not spread benches or planters across the connecting paths.
  put('bench',28.16,46.84,.878);
  put('bench',32.25,49.12,-.734);
  for(const [u,v] of [[27.91,43.53],[33.74,46.59],[29.63,49.73]])put('ringPlanter',u,v,.812);
  const C=site(-949.05,2060.45,-1.405);
  C.put('tree',617.26,12.86,.75,{height:15.8,width:1.26});
  C.put('tree',624.26,18.27,.66,{height:8.61});
  C.put('tree',624.69,20.06,.66,{height:6.25});
  C.put('tree',617.63,7.72,.526,{height:5.74});
  C.row('bush',622.19,22.07,626.75,16.98,1.75,{height:1.18});
  C.car(592.93,-48.67,-.51,'#702e36','classic');
  C.car(596.59,-50.21,-.51,'#d7d1c5');
}

function drawMuseumFace(B,F,i,L,H,bottom,q,m){
  const {box,plane,p}=F;
  if(m.museum==='wing')return drawBlock107(B,F,i,L,H,bottom,q,m);
  if(m.museum!=='hall')return drawPairedPanels(B,F,i,L,H,bottom,q,m);
  const white='#ede9d8',stone='#bcb9a9',ochre='#d2aa57';
  const R=L/2;
  if(q)ringBrick(F,L,H-.4,'#efdcac',.48);
  plane(0,bottom,.065,L,.641-bottom,stone);
  if(q){
    const n=Math.max(Math.round(L/1.26),1);
    for(let k=0;k<n;k++){
      const u=L*((k+.5)/n-.5);
      plane(u,-.154,.079,L/n+.001,.811,'white','rubble');
    }
  }
  box(0,.622,.073,L,.054,.172,white);
  box(0,H-1.189,.091,L+.035,1.291,.241,'#e6e5e1');
  box(0,H+.101,.145,L+.13,.066,.358,'#8d8272');
  if(i!==6)return true;
  const x=15.16-R;
  const windows=[6.83,10.36,19.44,22.54,25.71,28.88,32.05,35.22];
  for(let j=0;j<windows.length;j++){
    const u=windows[j]-R;
    box(u,1.064,.075,1.73,2.029,.163,'#b49663');
    plane(u,1.105,.168,1.65,1.927,'white','window'+(j%3===0?2:1));
    if(!q)continue;
    box(u,1.007,.161,1.846,.099,.272,white);
    for(const d of [-1,1])box(u+.77*d,1.084,.178,.081,1.945,.042,white);
    box(u,2.965,.18,1.61,.086,.038,white);
    if(j%2===1)plane(u,1.169,.204,1.471,1.79,'white','lattice');
  }
  // Shallow double door, plaques, two piers and a free-standing top beam.
  box(x,.404,.061,5.675,2.634,.148,'#e8e5d9');
  box(x,.42,.154,2.51,2.582,.31,'#706455');
  for(const d of [-1,1]){
    const u=x+d*.567;
    box(u,.469,.32,1.116,2.412,.071,'#bbbcb0');
    plane(u,1.17,.366,.912,1.538,'#a5a9a0');
    plane(u,.57,.367,.912,.49,'#969b94');
    box(x+d*.168,1.303,.403,.038,.29,.097,'#514c43');
    box(x+d*1.268,.459,.298,.235,2.465,.162,'#e1ddc7');
    box(x+d*2.88,.398,1.66,.464,3.99,.524,'#ded09f');
    box(x+d*2.88,.431,1.66,.66,.228,.674,stone);
    box(x+d*2.88,4.169,1.66,.47,1.32,.524,'#f1ce7b');
    box(x+d*2.88,4.149,.81,.41,.154,1.81,ochre);
    if(q)box(x+d*2.88,.73,1.92,.121,2.22,.055,'#eeca82');
  }
  for(const y of [1.32,2.182]){
    box(x-1.998,y,.165,.648,.657,.13,'#392c26');
    plane(x-1.998,y+.254,.236,.536,.128,'white','МУЗЕЙ');
    if(q)for(let k=0;k<3;k++)plane(x-1.998,y+.103+k*.046,.237,.424,.012,'#c7ae88');
  }
  // A shallow gable on the projecting canopy below the open upper frame.
  box(x,2.876,1.073,6.52,.118,2.26,'#d7c79d');
  box(x,2.991,1.067,6.48,1.13,2.25,'#e6cc91');
  for(const d of [-1,1]){
    const u=x+d*3.24;
    B.quad(p(u,2.871,2.196),p(x,3.104,2.267),p(x,4.442,2.267),p(u,4.119,2.196),'#ecd499','',d<0?.93:.79);
    B.tri(p(u,4.119,2.2),p(x,4.442,2.267),p(x,4.119,2.2),'#dec085',.771);
    B.quad(p(u,4.133,2.226),p(x,4.455,2.302),p(x,4.455,-.036),p(u,4.133,-.036),'#847965','',1);
    B.rod(p(u,4.144,2.22),p(x,4.465,2.294),.041,'#746857',5);
    box(x+d*2.88,5.492,1.66,.5,.315,.565,'#e3ce9c');
    box(x+d*2.88,5.801,1.66,.563,.065,.601,'#807765');
  }
  box(x,5.133,1.668,6.13,.418,.511,'#e6ce93');
  return true;
}


// Ceramic panels with projecting pairs of loggias. Each is aligned to its
// own setback, including the small rotation halfway along the west block.
function drawPairedPanels(B,F,i,L,H,bottom,q,m){
  const annex=m.museum==='annex',west=m.museum==='west'||annex,{box,plane,p}=F,R=L*.5;
  const front=(annex?[5,9]:west?[32,36,42,46,52,56]:[23,29]).includes(i);
  const bay=(annex?[7,11]:west?[34,38,44,48,54,58]:[21,25,27,31]).includes(i);
  const blank=annex?(i===2||i===12):west?(i===29||i===59||i===60):i===20||i===0;
  const darker=annex?'#c3ac91':west?'#9b4b3b':'#ca7e48',white='#e5dfd1',n=Math.max(1,Math.round(L/3.36));
  const rise=2.997;
  plane(0,bottom,.049,L,.79-bottom,west?'#8f5043':'#ad765c');
  for(let k=0;k<5;k++){
    const y=.779+rise*k,color=west?m.color:k===0?'#e09659':k===4?white:'#efdfae';
    if(q){
      for(let j=0;j<n;j++)plane(L*((j+.5)/n-.5),y,.042,L/n,rise,color,'ceramic');
    }else plane(0,y,.042,L,rise,color);
  }
  if(blank){
    if(west&&(i===59||i===29)){
      for(const d of [-1,1])plane(d*.86,.78,.062,.395,H-.917,darker);
      if(i===59)plane(-R+.979,3.11,.132,1.56,.367,'white','Ленина  93',1);
    }
    if(!west&&i===20)plane(R-1.11,3.11,.132,1.56,.367,'white','Ленина  92',1);
    return true;
  }
  if(annex&&i===11)plane(R-.25,3.71,1.238,.96,.53,'white','93А',1);
  if(L<2.82)return true;
  if(front){
    box(1.11,H-.12,-3.81,2.38,.83,1.165,'#98897c');
    box(1.11,H+.711,-3.81,2.68,.125,1.38,'#534f49');
    if(q){
      F.post(-3.43,H-.1,-3.11,.044,3.61,'#504c46');
      for(const t of [2.67,3.35])box(-3.43,H+t,-3.11,1.53,.042,.042,'#504c46');
    }
  }
  for(let j=0;j<n;j++){
    const u=L*((j+.5)/n-.5);
    const balcony=front&&(j===0||j===n-1)||bay&&n===2;
    const w=Math.min(L/n-.041,3.68);
    for(let k=0;k<5;k++){
      const y=.812+k*rise,choice=(j*31+k*11+i)%6;
      if(balcony){
        box(u,y,.566,w,1.034,1.224,white,'balcony');
        const open=choice===1||choice===5;
        if(!open){
          plane(u,y+1.034,1.129,w,1.829,'white','window'+(choice%2?5:3));
          if(q)for(const d of [-1,1]){
            const side=B.frame(...p(u+d*w*.499,y+1.035,.565),F.a+d*Math.PI/2);
            side.plane(0,0,0,1.133,1.857,'white','window3');
          }
        }else plane(u,y+.19,.096,w-.34,2.34,'white','window3',.481);
        box(u,y+2.863,.58,w,.126,1.254,'#9b9080');
        const start=p(u,y+1.014,1.192);
        const point=t=>p(u+w*.384*Math.sin(t),y+1.014-.87*Math.cos(t),1.192);
        const slices=q?12:5;
        for(let l=0;l<slices;l++){
          const a=Math.PI*(l/slices-.5);
          if(annex&&q)B.rod(point(a),point(a+Math.PI/slices),.038,darker,4);
          else if(!annex)B.tri(start,point(a),point(a+Math.PI/slices),darker,F.s);
        }
      }else if(!k&&!bay&&!front&&n>=4&&j===2){
        plane(u,.15,.166,1.509,2.54,'white','door');
        box(u,2.66,.594,2.82,.198,1.318,'#938c7f');
        box(u,-.151,.438,2.13,.379,.997,'#aaa59a');
      }else{
        const wid=Math.min(w-.34,j%2?2.16:1.55);
        plane(u,y+.647,.074,wid,1.609,'white','window'+choice);
        if(q>1)box(u,y+.563,.13,wid+.12,.091,.213,white);
      }
    }
  }
  return true;
}

function drawBlock107(B,F,i,L,H,bottom,q,m){
  const {p,box,plane}=F,R=L/2,white='#e2dbcc',brown='#805d40';
  if(q)ringBrick(F,L,H-.2,m.color,.61);
  plane(0,bottom,.072,L,.741-bottom,'#a46349');
  if(i===2){
    plane(0,.761,.081,L,5.984,'#dfc384','ceramic');
    plane(0,6.745,.081,L,H-6.92,'#ede2c7','ceramic');
    for(const d of [-1,1])for(const x of [.18,.68])plane(d*(R-x),.769,.101,.27,H-.91,'#79523f');
    plane(R-1.81,3.291,.159,1.517,.428,'white','Ленина  107',1);
    return true;
  }
  if(i===5)return true;
  const n=Math.max(Math.round(L/3.32),2);
  if(i===3)for(const d of [-1,1])plane(d*L*.277,.73,.081,2.24,H-.83,'#b69a68','brick');
  for(let j=0;j<n;j++){
    const u=((j+.5)/n-.5)*L,bay=(i===4&&j===0)||(i===8&&j===n-1);
    for(let k=0;k<5;k++){
      const y=.823+2.984*k;
      if(!bay||k===0){
        plane(u,y+.661,.099,Math.min(i===3?2.027:1.52,L/n-.37),1.618,'white','window'+(j+k*2+i)%6);
        continue;
      }
      const w=Math.min(4.09,L-.281),x=i===4?-R+w*.52:R-w*.52;
      box(x,y,.579,w,1.054,1.264,m.wing?brown:white,'balcony');
      if(!m.wing||k>2){
        plane(x,y+1.044,1.184,w,1.85,'white','window'+(k%2?3:5));
        if(q)for(const d of [-1,1]){
          const side=B.frame(...p(x+d*w*.5,y+1.042,.6),F.a+d*Math.PI/2);
          side.plane(0,0,0,1.195,1.851,'white','window3');
        }
      }else plane(x,y+.418,.12,2.581,2.2,'white','window3',.52);
      box(x,y+2.893,.601,w+.041,.132,1.278,'#a99784');
    }
  }
  return true;
}


function drawMuseumProp(B,F,o,q){
  const {p,box,post,plane}=F,{kind}=o;
  if(kind==='museumRose'){
    for(let i=0;i<5;i++){
      const x=Math.sin(9*i+o.x)*.453,z=Math.cos(o.z-4*i)*.782;
      const h=.275+.096*Math.cos(i*2+o.x);
      post(x,0,z,.098,h*.65,'#536837',.219,6);
      post(x,h*.65,z,.219,h*.35,'#698047',.123,6);
      for(let j=0;j<3;j++){
        const a=i+j*2.094,u=x+Math.sin(a)*.12,v=z+Math.cos(a)*.125;
        post(u,h-.037,v,.023,.091,j===0?'#d86469':'#ec998d',.068,5);
        post(u,h+.054,v,.068,.046,j===0?'#f68c8a':'#f1bcac',.016,5);
      }
    }
    return true;
  }
  if(kind==='museumFigure'){
    const bronze='#645a4b',patina='#716853';
    box(0,-.17,0,1.465,.487,1.29,'#c7c1ae');
    box(0,.317,0,1.59,.094,1.41,'#ece8d5');
    box(0,.412,0,1.369,.048,1.187,'#554737');
    post(0,.429,0,.39,.468,'#a69b84',.341,8);
    post(0,.897,0,.328,.87,bronze,.371,8);
    post(0,1.746,0,.412,.267,patina,.273,8);
    post(0,1.977,0,.162,.369,patina,.193,7);
    post(0,2.284,0,.245,.201,bronze,.099,9);
    post(0,2.481,0,.049,.112,patina,.032,5);
    for(const d of [-1,1]){
      B.rod(p(d*.286,1.833,0),p(d*.521,1.426,.078),.119,bronze,6,.086);
      B.rod(p(d*.521,1.426,.078),p(d*.313,1.41,.217),.091,patina,6,.067);
      box(d*.183,.794,.221,.208,.148,.315,bronze);
    }
    if(q){
      box(0,2.068,.183,.076,.137,.067,patina);
      plane(0,1.26,.381,.665,.079,'#867456');
      for(let j=0;j<8;j++)post(Math.cos(j*.81)*.612,.459,Math.sin(j*.81)*.49,.153,.143,'#677531',.073);
    }
    return true;
  }
  if(kind==='museumExhibit'){
    const olive=o.tall?'#646341':'#525939',shadow='#363b2c';
    box(0,-.236,0,2.716,.347,4.354,'#b7b2a0');
    box(0,.11,0,2.591,.064,4.22,'#d7cdb5');
    box(0,.51,0,1.75,.295,.67,shadow);
    post(0,.78,0,.43,.341,olive,.375);
    box(0,.67,.173,1.51,o.tall?1.13:.828,.125,olive);
    for(const d of [-1,1]){
      const f=B.frame(...p(.879*d,0),F.a+d*Math.PI/2);
      f.disk(0,.685,.145,.515,'#272626',.79,18);
      f.disk(0,.685,.152,.348,olive,.94,14);
      f.disk(0,.685,.16,.131,shadow,.98,9);
      B.rod(p(d*.683,.685,0),p(d*1.019,.685,0),.506,'#2d2b24',16);
      B.rod(p(d*.348,.606,-.08),p(d*.912,.226,-1.842),.118,olive,5);
      box(d*.906,.162,-1.86,.51,.159,.3,shadow);
    }
    const y=o.tall?1.46:1.157;
    B.rod(p(0,y,-.68),p(0,y+(o.tall?.88:.26),2.71),.138,olive,8,.078);
    return true;
  }
  if(kind==='museumLamp'){
    post(0,-.173,0,.158,.951,'#363a3a',.109);
    post(0,.748,0,.083,3.126,'#353432',.058);
    for(const d of [-1,1]){
      B.rod(p(0,3.342),p(.58*d,3.816),.034,'#363a3a');
      post(.58*d,3.805,0,.138,.461,'#e5e2c9',.226);
      post(.58*d,4.266,0,.273,.17,'#363a3a',.024,6);
    }
    return true;
  }
  if(kind==='ringPlanter'){
    box(0,-.079,0,.84,.662,.84,'#e2dfd1');
    box(0,.588,0,.927,.117,.927,'#c9bfb1');
    box(0,.709,0,.78,.033,.78,'#715641');
    for(let j=0;j<4;j++){
      const f=B.frame(...p(0,0),F.a+j*Math.PI/2);
      f.plane(0,.146,.425,.072,.326,'#38352f');
      f.plane(0,.269,.427,.343,.072,'#38352f');
    }
    return true;
  }
  return false;
}
