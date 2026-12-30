'use strict';

// The shoulder and the path bend away from the property lines along
// Mochalina. Keep the courts orthogonal to the houses, not the asphalt.
function titovkaSite(site){
  const bearing=-2.972894656329236;
  return site(...site(-952.63,2043.49,bearing).point(1345.1,76.3),bearing+.221);
}

function detailTitovka({site,grades,model,patches}){
  const yard=titovkaSite(site),{point,car,poly,put,row,fence}=yard;
  const a=-2.972894656329236+.221,A=Math.PI/2;
  const ash='#858785',red='#aa6041',chalk='#d6d3c3';
  const face=(id,tit,u,v,color,roof,h,pitch,extra={})=>model(id,{
    tit,front:v<0?1:3,color,roof,floorHeight:h-.45,floors:1,noChimney:true,sill:point(u,v),pitch,...extra
  });
  const gable={shape:'gabled',ridge:0};
  face(-374,'loft',-21.61,-21.02,chalk,'#7c98a9',3.76,4.52,gable);
  face(-375,'lime',0,-13.28,'#c7b99f',ash,3.54,2.44);
  face(-376,'porch',7.09,-14.18,'#ae9983','#737974',2.97,0,{flatRoof:true});
  face(-377,'blue',12.71,-13.51,'#e1ddc9','#497365',2.9,1.64,gable);
  face(-378,'timber',21.42,-14.86,red,'#807e74',3.58,2.71,gable);
  face(-379,'work',25.07,-22.92,'#78523d','#80786c',2.61,0,{flatRoof:true});
  face(-380,'mansard',35.81,-19.02,'#ae593d',ash,3.78,4.21,{flatRoof:true,depth:12.2});
  face(-381,'back',30.67,-34.31,red,'#867e70',3.38,1.47);
  face(-382,'shed',-1.85,28.37,'#b67e60',ash,2.75,.97);
  face(-383,'peach',5.51,27.64,'#c67a54',ash,3.57,2.25);
  face(-384,'shell',17.02,29.33,'#c8c3ae','#736558',3.42,0,{floors:2,flatRoof:true});
  face(-385,'arcade',13.49,26.95,'#b3a995','#8f7561',3.14,0,{flatRoof:true});
  face(-386,'block',30.19,25.73,'#cfcbc1','#8ea8b0',3.95,3.43,gable);
  face(-387,'twins',39.39,28.05,'#b1aa9c','#6a7579',2.79,1.14);
  face(-388,'tiles',55.08,-17.63,'#aa6345','#725c46',3.31,2.38);
  face(-389,'tilesWing',59.25,-20.12,'#94604a','#70614e',2.96,2.06,{shape:'gabled',ridge:1});
  face(-390,'orchard',69.41,-17.49,'#ac654a','#6a6964',3.48,2.52);
  face(-391,'four',105.1,-18.82,'#a15439','#72726d',3.55,2.54);
  face(-392,'blueBay',112.4,-18.84,'#c7ab85','#77716b',2.82,.38);
  face(-393,'dormer',120.14,-20.11,'#aa6248','#9b4546',3.75,2.72);
  face(-394,'lowGarage',130.52,-20.71,'#a86549',ash,2.43,.345);
  face(-395,'ochre',138.4,-23.19,'#b97550',ash,3.39,2.34);
  face(-396,'slate',155.07,-24.02,'#a65d42','#85847c',3.76,2.63);
  face(-397,'mintGable',49.1,25.22,'#ac684a','#72847a',3.45,2.09,gable);
  face(-398,'mint',61.87,23.89,'#acd5b7','#8fa6ac',3.55,2.29);
  face(-399,'buff',84.35,23.98,'#a47750',ash,3.46,2.4);
  face(-400,'redTrim',100.05,23.04,'#d7cdb5',ash,3.63,2.49);
  face(-401,'greenDoor',112.65,22.27,'#ac6742',ash,2.75,1.97,gable);
  face(-402,'garden',122.91,20.79,'#cbc6b4',ash,3.88,3.33);
  face(-403,'stairs',154.31,13.87,'#b6b5aa','#8b9b9d',3.66,2.96,{...gable,floors:2});
  face(-404,'villa',173.76,16.08,'#e1e1dc','#7d4e4b',3.62,3.29,{...gable,floors:2});
  // Patios flatten out at the thresholds. Preserve the longitudinal
  // grade of the street and keep the path out of the apron transitions.
  for(const [u,v,half,b,f,fade] of [
    [-21.61,-21.01,6.85,-13.78,2.03,4.64],[1.68,-13.27,8.07,-8.84,1.87,3.25],
    [12.73,-13.52,2.37,-8.41,.7,2.54],[21.4,-14.86,3.62,-8.18,1.61,3.22],
    [35.81,-19.01,5.17,-12.59,2.63,3.31],
    [5.51,27.64,3.7,-3.12,10.43,4.02],[17.04,29.33,6.83,-3.71,13.43,4.53],
    [30.18,25.73,5.37,-3.38,11.64,4.01],[39.39,28.05,3.4,-3.91,7.99,3.62]
  ]){
    const [x,z]=point(u,v);
    grades.push({x,z,a,half,fade,anchor:[x,z],profile:[[b,0],[f,0]]});
  }
  const sheet=(l,b,r,f,paint,extra={})=>fence('svcSheet',l,b,r,f,{paint,fenceWidth:.087,...extra});
  const wall=(l,b,r,f)=>fence('svcWall',l,b,r,f,{garden:true,fenceWidth:.228});
  const gate=(u,v,w,paint,style,turn=0)=>put('titGate',u,v,turn,{step:w,paint,style,fenceWidth:.115});
  const blue='#386487',gray='#908f82';
  wall(-37.56,-11.64,-29.17,-10.51);
  wall(-29.17,-10.51,-15.86,-9.62);
  gate(-13.33,-9.62,5.06,'#303335','iron');
  wall(-10.8,-9.62,-8.64,-9.62);
  sheet(-8.64,-9.62,-5.22,-9.62,'#d3cbb6');
  sheet(-5.22,-9.62,.26,-10.48,'#774838');
  sheet(.26,-10.48,1.3,-10.49,blue,{wicket:true});
  sheet(1.3,-10.49,4.19,-10.62,'#875948');
  gate(6.26,-10.62,4.14,gray,'panel');
  sheet(8.33,-10.62,9.43,-10.61,blue,{wicket:true});
  sheet(9.43,-10.61,10.66,-13.54,'#78787a');
  sheet(15.03,-13.51,17.1,-13.37,'#766353',{short:true});
  fence('titFence',17.1,-13.37,24.94,-13.37,{paint:'#847363',fenceWidth:.089});
  gate(27.29,-13.36,4.7,'#35618a','wicket');
  sheet(29.64,-13.36,30.52,-13.36,'#5081a1');
  fence('titFence',30.52,-13.36,40.93,-13.36,{paint:'#3a709a',fenceWidth:.089});
  gate(43.55,-13.36,5.24,'#2771a0','wicket');
  sheet(46.17,-13.36,48.06,-13.36,'#5089a5');
  for(const [u,v,w,d] of [[-13.31,-9.62,5.36,8.27],[.77,-10.55,1.14,7.73],
    [6.11,-10.61,3.61,7.95],[12.69,-13.49,3.48,10.34],[27.2,-13.35,4.65,8.79],[43.51,-13.41,4.62,7.64]]){
    const l=u-w/2,r=u+w/2;
    poly(w>5?'pavers':'gravel',[l,v],[r,v],[r+.14,v+d*.66],[r+1.08,v+d],[l-.78,v+d],[l+.16,v+d*.78]);
  }
  const shoulder=[[12.38,-5.26],[14.31,-10.24],[16.36,-12.6],[19.9,-12.69],[21.69,-11.27],
    [25.14,-11.71],[26.24,-12.37],[28.82,-11.93],[31.68,-12.5],[39.86,-12.46],
    [42.46,-13.15],[46.92,-12.62],[50.41,-11.73],[53.72,-9.51],[56.63,-8.12],
    [49.56,-7.16],[41.81,-5.94],[32.6,-5.37],[20.23,-4.18],[15.4,-4.01]];
  const [x,z]=point(0,0);
  patches.push(['gravel',shoulder.flatMap(([u,v])=>point(u,v)),{titovka:true,x,z,a}]);
  put('titSand',22.96,-11.23,.3,{radius:1.55});
  put('titSand',17.33,-10.8,-.52,{radius:.72});
  put('titLid',24.24,-6.24);
  put('speed',32.64,-6.76,A+.088,{bends:true});
  // The white car closer to the garage is parked below the lamp. The
  // dark car next to it is almost perpendicular to the street.
  car(5.58,-7.83,-2.253,'#cecfc8','saloon');
  car(14.98,-8.91,-2.871,'#343f51','saloon',{l:4.66});
  car(31.29,-10.33,-1.834,'#e1e2d9','saloon');
  car(43.67,-10.39,-2.919,'#999d9e','hatch');
  // Across the road there are two grass strips. Wheel ruts cross the
  // walking path and spread out in front of the double garage.
  const grassTrack=(l,b,r,f)=>{
    for(const k of [-.8,.8]){
      const x=l+k,z=r+k;
      poly('gravel',[x-.42,b],[x+.42,b],[z+.22,f],[z-.22,f],[x-.25+(z-x)*.35,b+(f-b)*.34]);
    }
  };
  grassTrack(9.82,1.91,9.17,27.45);
  grassTrack(35.14,-.27,39.12,20.07);
  poly('gravel',[34.01,17.05],[36.57,14.84],[41.55,15.3],[44.15,18.11],[43.58,27.54],
    [41.39,28.12],[36.02,28.23],[35.42,24.68],[34.43,22.17]);
  car(37.09,19.74,.215,'#602930','saloon');
  car(40.91,20.7,-.083,'#59655d','hatch');
  fence('titFence',-7.18,25.21,1.81,25.21,{paint:'#724d37',fenceWidth:.085});
  fence('titFence',1.81,25.21,7.88,25.15,{paint:'#777755',fenceWidth:.085});
  sheet(10.31,26.81,11.09,26.81,'#7a675e',{short:true});
  sheet(23.29,26.24,24.8,25.82,'#a49d88',{short:true});
  sheet(35.54,25.73,36.12,25.73,'#5c797b');
  put('svcPost',18.68,16.91,0,{next:point(44.78,14.48)});
  put('svcPost',44.78,14.48,0,{next:point(75.16,9.92)});
  for(const [l,b,r,f,h] of [[-31,-9.68,-25.23,-9.24,2.27],[-25.1,-9.24,-16.45,-8.74,2.42],
    [-24,-8.71,-17.03,-8.34,1.45],[-24.56,-18.54,-16.63,-17.51,1.74],[-10.73,-9.15,-7.17,-8.73,1.63],
    [1.73,-9.81,3.22,-9.92,1.07],[17.33,-12.64,21.57,-12.67,1.73],[29.78,-12.84,30.47,-12.83,1.1],
    [32.13,-14.53,39.93,-15.71,.81],[-3.13,22.23,1.46,21.32,1.87],
    [3.68,18.26,7.78,18.71,2.83],[20.31,21.84,24.81,19.39,1.91],[28.57,22.02,32.61,21.76,1.22],
    [45.39,17.53,48.67,17.56,2.16]]){
    row('bush',l,b,r,f,Math.min(1.31,h*.6),{height:h,wild:true});
  }
  for(const [u,v,h] of [[-27.45,-14.03,7.54],[-24.92,-13.41,6.23],[-18.79,-12.17,6.78],[-10.56,-16.47,8.12],
    [-7.61,-18.96,9.32],[2.83,-12.15,5.31],[16.89,-16.16,6.32],[24.27,-14.18,6.54],
    [26.31,-19.62,6.93],[41.83,-21.49,6.75],[-1.85,16.65,12.66],[1.33,13.69,9.57],
    [7.03,21.31,5.22],[21.66,22.53,6.5],[24.16,16.33,9.48],[32.44,23.41,3.8],
    [46.79,13.63,13.5],[49.48,13.21,15.22]]){
    put(u>46?'poplar':'tree',u,v,u+v,{height:h,wild:true});
  }
  titovkaGardens(yard,grades,a,{gate,sheet});
}

// Separate the front brick patterns from the rougher yard elevations.
// Gables are visible from either end. Their side flashes cover the join
// with the main roof even when viewed nearly parallel to a wall.
function drawTitovkaFace(B,F,i,L,H,bottom,q,m){
  const {p,box,plane,post,s}=F,kind=m.tit,front=i===m.front,r=L/2;
  const red='#a95136',stone='#d8d2ba',white='#eae6d7',shadow='#54483a',ink='#302c28',zinc='#969c97';
  const rod=(x,y,v,X,Y,V,r,c)=>B.rod(p(x,y,v),p(X,Y,V),r,c,5);
  const chimney=(x,v,y,color=red)=>{
    box(x,H-.1,v,.46,y+.1,.63,color);
    box(x,H+y-.08,v,.54,.156,.72,color);
    box(x,H+y+.076,v,.585,.057,.755,'#645a50');
    if(q)for(const d of [-1,1])box(x+d*.176,H+y+.122,v,.051,.23,.369,'#52483c');
    if(q)box(x,H+y+.335,v,.653,.047,.814,'#5b5853');
  };
  const arc=(x,y,t,w,h,c)=>{
    const point=a=>p(x+w*Math.cos(a),y+h*Math.sin(a),t);
    for(let k=0;k<12;k++)B.tri(p(x,y,t),point(k*Math.PI/12),point((k+1)*Math.PI/12),c,s);
  };
  const window=(x,y,w=1.09,h=1.56,trim=white,brow=false,n=3)=>{
    plane(x,y-.04,.034,w+.14,h+.09,shadow);
    plane(x,y,.055,w,h,'white','window'+n);
    if(!q)return;
    for(const d of [-1,1])box(x+d*(w/2+.033),y-.062,.061,.084,h+.13,.103,trim);
    box(x,y-.105,.069,w+.31,.119,.237,trim);
    box(x,y+h,.057,w+.24,.128,.139,trim);
    if(brow){
      box(x,y+h+.118,.085,w+.388,.078,.195,trim);
      box(x,y+h+.196,.061,w+.109,.076,.146,trim);
      box(x,y+h+.266,.045,w*.58,.078,.092,trim);
      box(x,y+h*.695,.074,w,.038,.043,white);
    }
  };
  const plank=(x,y,t,w,h,c)=>{
    plane(x,y,t,w,h,c,'fluted');
    if(!q)return;
    for(const d of [-1,1])box(x+d*(w*.5-.045),y,t+.026,.083,h,.082,'#4e585a');
    box(x,y+h-.064,t+.023,w,.064,.076,'#4e585a');
  };
  const door=(x,y,w,h,t,c)=>{
    plane(x,y,.036,w+.24,h+.126,shadow);
    for(const d of [-1,1])plank(x+d*w*.25,y,.077,w/2-.022,h,c);
    if(q){
      box(x+w*.117,y+1.04,.132,.029,.153,.056,'#454e50');
      for(const d of [-1,1])for(const Y of [.32,h-.33])box(x+d*w*.468,y+Y,.123,.161,.085,.043,'#434f50');
      box(x,y-.016,.122,w+.26,.069,.29,t);
    }
  };
  if(m.westRow)return drawTitovkaWestFace(B,F,i,L,H,bottom,q,m,{window,chimney,rod,door,arc,plank});
  if(m.tikhvinRow){
    drawTikhvinFace(B,F,i,L,H,bottom,q,m,{window,chimney,rod,door,arc});
    return;
  }
  if(m.carportRow){
    drawCarportFace(B,F,i,L,H,bottom,q,m,{window,chimney,rod,door,plank});
    return;
  }
  if(m.meadow){
    drawMeadowFace(B,F,i,L,H,bottom,q,m,{window,chimney,rod,door,plank});
    return;
  }
  const shell=kind==='shell'||kind==='arcade',garage=kind==='blue'||kind==='twins';
  const loft=kind==='loft',timber=kind==='timber',block=kind==='block',old=kind==='mansard';
  plane(0,bottom,0,L,H+.078-bottom,m.color);
  const skirt=shell?.69:garage?.17:.44;
  plane(0,bottom,.012,L,skirt-bottom,shell?red:old?'#875142':'#766355');
  if(q){
    const tiles=Math.ceil(L/(block?5.03:3.47));
    for(let j=0;j<tiles;j++)plane((j+.5-tiles/2)*L/tiles,skirt,.017,L/tiles,H+.065-skirt,m.color,block?'whitewash':'brick');
    box(0,skirt-.046,.036,L,.079,.114,shell?red:'#8f8170');
  }
  if(loft||shell||old){
    const c=old?stone:red,w=shell?.474:loft?.32:.227;
    for(const d of [-1,1]){
      const x=d*(r-w/2);
      plane(x,skirt,.031,w,H-skirt,c);
      if(q)for(let y=skirt+.1;y<H-.141;y+=shell?.703:.391)
        box(x-d*.047,y,.031,w+.102,.15,.077,c);
    }
  }
  if(shell){
    box(0,H-.04,.05,L,.187,.178,red);
    if(kind==='arcade'){
      if(front){
        plane(.29,.144,.053,2.52,1.66,ink);
        arc(.29,1.801,.053,1.26,.842,ink);
        if(q)for(let j=0;j<16;j++){
          const edge=(k,t)=>p(.29+(1.26+t)*Math.cos(k*Math.PI/16),1.801+(.842+t)*Math.sin(k*Math.PI/16),.101);
          B.quad(edge(j,0),edge(j+1,0),edge(j+1,.228),edge(j,.228),red,'',.82+.025*(j%4));
        }
        for(const d of [-1,1])box(.29+1.379*d,.143,.078,.232,1.666,.14,red);
      }
    }else{
      box(0,3.126,.071,L,.35,.184,red);
      for(const d of [-1,1])box(d*L*.164,.66,.054,.393,H-.584,.156,red);
      for(const floor of [0,1])for(const k of [-1,0,1]){
        if(front&&k===1&&!floor)continue;
        const x=L*k*.304,y=.964+floor*2.914,w=k===0?1.77:1.55,h=1.72;
        plane(x,y,.037,w,h,'#332e28');
        if(q){
          box(x,y+h-.19,.06,w,.194,.085,'#655446');
          box(x,y+h,.067,w+.44,.233,.145,red);
          box(x,y,.079,w+.21,.097,.171,'#aaa089');
          for(const d of [-1,1])plane(x+d*(w/2-.071),y,.045,.147,h,'#605448');
        }
      }
    }
    if(q)for(let j=0;j<Math.ceil(L*.78);j++){
      const x=-r+(j+.41)*1.23;
      if(x>r-.58)break;
      box(x,H+.147,-.035,.728,.076*(1+(j+i*3)%4),.256,j%3?m.color:red);
      if(j%2===0)post(x+.07,H+.157,-.032,.024,.493,shadow);
    }
    return;
  }
  const ridge=m.shape==='gabled'&&i%2!==m.ridge%2;
  if(ridge){
    const peak=H+.075+m.pitch,bar=garage?'#285846':block?'#728c92':shadow;
    B.tri(p(-r,H+.07),p(r,H+.07),p(0,peak),timber?'#657172':m.color,s);
    for(const d of [-1,1]){
      const x=d*(r+.316);
      B.quad(p(x,H-.117,-.083),p(0,peak+.056,-.083),
        p(0,peak+.056,.369),p(x,H-.117,.369),m.roof,'',d>0?.89:1.06);
      rod(x,H-.097,.326,0,peak,.326,.083,bar);
      if(q){
        rod(x,H-.023,.359,0,peak+.074,.359,.032,zinc);
        if(timber)for(let k=.057;k<r-.15;k+=.153)
          rod(k*d,H+.076,.025,k*d,H+.075+m.pitch*(1-k/r),.025,.027,'#526063');
      }
    }
    if(kind==='mintGable'){
      B.tri(p(-r,H+.085,.051),p(r,H+.085,.051),p(0,peak,.051),'#7d9c8b',s);
      plane(0,H+.387,.066,.74,.568,'#3c4745');
      plane(0,H+.387,.08,.04,.573,stone);
    }else if(kind==='greenDoor')F.disk(0,H+.43,.079,.218,ink,.95,9);
    if(front&&loft){
      const y=H+.72;
      for(const [w,t,c] of [[.892,.042,red],[.681,.064,white],[.607,.076,'#39444b']]){
        plane(0,y,t,w*2,1.34,c);
        arc(0,y+1.34,t,w,w,c);
      }
      plane(0,y,.098,.068,1.985,white);
      plane(0,y+1.17,.094,1.33,.072,white);
      box(0,y-.139,.125,1.794,.145,.263,red);
    }else if(front&&garage){
      for(const d of [-1,1])for(let j=0;j<4;j++)plane(.267*d,H+.54+j*.088,.059,.31,.05,shadow);
    }else if(front&&block)window(0,H+.533,1.34,1.18,white,false,5);
    else if(front&&timber)plank(.17,H+.266,.05,.79,1.29,'#536161');
  }else if(front&&old){
    // Flared lower eaves, steeper hipped upper section and a very short
    // level ridge. The half-width changes on both axes at each hip.
    const corners=(x,z,h)=>[p(-x,H+h,z),p(x,H+h,z),p(x,H+h,-m.depth-z),p(-x,H+h,-m.depth-z)];
    const toe=corners(r+.36,.44,.049),knee=corners(r-.573,-.695,.584);
    const cut=corners(2.94,-3.826,2.788);
    const top=corners(2.94,-m.depth/2+.059,m.pitch);
    for(let j=0;j<4;j++){
      const n=(j+1)%4,light=[.92,.76,.85,1][j];
      for(const [a,b] of [[toe,knee],[knee,cut],[cut,top]]){
        const end=a===cut&&j%2;
        B.quad(a[j],a[n],b[n],b[j],end?'#827769':m.roof,'',light+(a===toe?.12:0));
        B.rod(a[j],b[j],.047,zinc,5);
        if(q&&j===0){
          const at=(row,t)=>row[j].map((e,k)=>e+t*(row[n][k]-e)+(k===2?.016:0));
          for(let t=.03125;t<1;t+=.03125)B.rod(at(a,t),at(b,t),.016,'#93958d',4);
        }
      }
      B.rod(toe[j],toe[n],.096,'#5b5148');
    }
    B.quad(...top,zinc,'',.94);
    for(const d of [-1,1]){
      const loftEnd=B.frame(...p(2.94*d,H,-m.depth/2),F.a+d*Math.PI/2);
      loftEnd.plane(0,2.901,.017,.823,.732,'#a5a298');
      loftEnd.plane(0,2.961,.038,.721,.594,'#34393b');
      loftEnd.plane(0,2.961,.043,.054,.609,'#9b9d92');
      loftEnd.box(0,2.781,.035,4.58,.086,.092,zinc);
    }
    chimney(-1.91,-4.41,4.52,stone);
  }
  box(0,H-.104,.086,L+.127,.183,.263,garage?'#4c6352':shadow);
  if(q){
    box(0,H-.194,.049,L+.096,.077,.157,loft?red:white);
    if(!ridge&&!old&&!m.flatRoof)box(0,H-.067,.179,L+.39,.119,.446,m.roof);
    if(front&&!garage)for(const d of [-1,1]){
      const x=d*(r-.144);
      rod(x,.221,.162,x,H-.54,.162,.059,zinc);
      rod(x,H-.54,.162,x,H-.113,.239,.062,zinc);
      rod(x,.227,.162,x,.114,.379,.062,zinc);
    }
  }
  if(old&&i===2){
    // Blue lean-to and the pair of windows are visible from the west.
    for(const x of [-4.78,-2.62])window(x,.955,1.05,1.67,white,true,6);
    box(-.17,.233,.072,1.35,2.4,.15,'#684632');
    box(-.17,.115,.23,1.75,.201,.61,'#8e8879');
    B.quad(p(-1.41,2.812,.016),p(1.11,2.812,.016),p(1.11,2.532,1.31),p(-1.41,2.532,1.31),'#2359a5','',1.18);
    for(const d of [-1,1])rod(-.17+d,2.09,.086,-.17+d,2.573,1.12,.032,'#253c63');
    window(3.66,.934,1.193,1.64);
  }else if(front){
    if(['tiles','orchard','four','ochre','dormer','mint','mintGable','buff','redTrim','garden','slate'].includes(kind)){
      const trim=kind==='redTrim'?'#894a38':kind==='ochre'?'#bfd5d9':white;
      const n=kind==='tiles'?2:['four','mint','mintGable','redTrim'].includes(kind)?4:3;
      const tall=kind==='tiles'||kind==='mintGable',W=kind==='garden'?1.92:kind==='tiles'?1.09:1.199;
      if(kind==='slate'&&q){
        for(let j=0;j<9;j++){
          const count=9+j%2,w=L/9;
          for(let k=0;k<count;k++){
            const l=Math.max(-r,-r+(k-(j%2)*.5)*w),right=Math.min(r,-r+(k+1-(j%2)*.5)*w);
            plane((l+right)/2,.437+j*.358,.025,right-l-.018,.344,'#746e65');
          }
        }
      }
      if(kind==='mint')for(let j=0;j<4;j++)plane(0,.41+j*.759,.024,L,.761,'#b3d5bc','sidings');
      for(let j=0;j<n;j++){
        const x=(j-(n-1)/2)*Math.min(2.94,L/(n+.31))+(kind==='four'?(j<2?-.158:.158):0);
        const w=kind==='slate'&&j===2?1.637:W;
        window(x,.893,w,1.512,trim,kind!=='slate'&&kind!=='dormer'&&kind!=='mint',tall?5:1);
        if(tall||kind==='slate'&&j===2)plane(x,1.92,.109,w,.061,white);
        if(kind==='ochre')for(let k=0;k<4;k++)box(x,2.64+.193*k,.066,w+.65-.088*k,.191,.124,trim);
      }
      if(kind==='redTrim'||kind==='ochre')for(const d of [-1,1]){
        for(let k=0;k<9;k++)box(d*(r-.138),.431+.346*k,.036,k%2?.28:.49,.269,.085,trim);
      }
      if(!['mintGable','mint'].includes(kind))chimney(-.63,-3.76,m.pitch+.47,kind==='slate'?red:'#966354');
      if(kind==='mint')F.disk(r-.487,2.971,.31,.392,'#c7c7ba',.93,16);
      if(kind==='dormer'){
        box(.74,H+.463,-1.774,2.133,1.536,1.298,'#743e35');
        box(.74,H+1.975,-1.768,2.469,.079,1.59,m.roof);
        plane(.74,H+.59,-1.112,1.75,1.311,'white','window1');
        box(3.74,1.349,.115,.556,.79,.224,zinc);
        post(-4.22,H-.074,-1.049,.101,2.185,zinc);
        F.disk(-4.39,H+1.34,-.911,.417,white,.82,14);
      }
      if(q&&['tiles','orchard','four','slate','ochre','dormer'].includes(kind)){
        // Stop each seam exactly where the front slope meets the hip.
        const depth={tiles:7.03,orchard:9.22,four:9.6,slate:10.02,ochre:9.32,dormer:11.83}[kind];
        const rise=Math.min(r,depth*.5);
        for(let j=1;j<=Math.floor(L*4);j++){
          const x=j/4-r,y=Math.min(rise,r-Math.abs(x));
          if(y>.05)rod(x,H+.087,.006,x,H+.087+y/rise*m.pitch,-y,.018,kind==='tiles'?'#66503b':m.roof);
        }
        if(kind==='tiles')for(let k=1;k<11;k++){
          const t=k*rise/11,y=H+.088+k*m.pitch/11;
          rod(t-r,y,-t,r-t,y,-t,.039,'#685440');
        }
        for(const d of [-1,1])rod(d*r,H+.106,.016,d*(r-rise),H+m.pitch+.106,-rise,.046,zinc);
      }
    }else if(['blueBay','greenDoor','lowGarage','tilesWing'].includes(kind)){
      const green=kind==='greenDoor';
      door(0,.045,Math.min(L-.21,green?3.7:3.37),Math.min(2.37,H-.19),stone,
        green?'#175d36':kind==='lowGarage'?'#969382':'#245991');
    }else if(kind==='stairs'||kind==='villa'){
      const villa=kind==='villa';
      for(const x of [-2.87,.08,2.84]){
        if(villa||x>0)window(x,3.994,1.358,1.631,white);
        window(x,.848,1.54,1.434,stone,false,3);
      }
      box(-2.87,3.34,.033,1.116,2.443,.101,'#485359');
      box(-2.87,3.219,.706,2.197,.141,1.429,'#7e8581');
      for(let k=0;k<6;k++)post(-3.92+.413*k,3.336,1.372,.028,.966,'#565d63');
      box(-2.87,4.27,1.37,2.177,.043,.058,zinc);
      if(!villa){
        for(let j=0;j<17;j++)box(-1.658+j*.269,3.154-.188*j,.846,.301,.073,1.04,'#727a72');
        for(const d of [-1,1]){
          const v=.846+.512*d;
          rod(-1.77,3.142,v,2.82,-.016,v,.067,'#4c5153');
          rod(-1.77,4.131,v,2.82,.964,v,.041,'#555d59');
          for(let j=0;j<6;j++)post(-1.61+j*.811,3.062-j*.561,v,.036,1.012,'#565e57');
        }
        box(.08,2.751,1.093,6.136,.122,2.159,'#6d7372');
        for(const d of [-1,1])post(.08+2.865*d,-.114,2.057,.069,2.92,'#525e61');
      }else{
        box(0,0,.99,2.243,5.63,2.071,'#d7d1c2');
        plane(0,3.757,2.045,1.52,1.71,'white','window4');
        for(const d of [-1,1])B.quad(p(0,H+.523,-1.78),p(0,H+.523,2.356),p(d*1.63,H-.726,2.356),p(d*1.63,H-.726,-1.78),m.roof,'',d>0?.95:1.13);
      }
    }else if(garage){
      const blue=kind==='blue';
      for(const x of (blue?[0]:[-1.533,1.533]))door(x,.056,blue?3.29:2.79,2.387,stone,blue?'#487394':'#7194a1');
    }else if(kind==='porch'){
      box(0,.381,.066,L,.855,.147,'#967963');
      for(let j=-1;j<2;j++)window(j*L*.31,1.21,.931,1.33,'#ddd8c5',false,2+j);
    }else if(loft){
      for(const x of [-4.62,-2.16,2.16,4.62])window(x,.906,1.447,1.706,red,true,6);
      chimney(3.13,-6.8,4.16,stone);chimney(-4.33,-8.39,3.21,red);
    }else if(kind==='lime'){
      for(const x of [-1.57,1.25,4.09])window(x,.813,1.181,1.725,white,true,2);
      box(-4.64,.177,.084,1.153,2.529,.176,shadow);
      plane(-4.64,.261,.186,.957,2.329,'#735340','fluted');
      box(-4.64,2.658,.351,1.663,.087,.784,'#696759');
      box(-4.64,.036,.347,1.573,.196,.745,'#978f81');
      chimney(.99,-3.48,2.95,stone);
    }else if(old){
      for(const x of [-3.528,-1.621,1.621,3.528])window(x,.94,1.112,1.713,white,true,1);
      box(0,.46,.046,.446,H-.46,.128,red);
      if(q)for(let y=1;y<3.51;y+=.317)box(0,y,.118,.537,.112,.058,stone);
    }else if(timber){
      for(const x of [-1.611,1.522])window(x,.884,1.342,1.6,white,true,2);
      chimney(-1.29,-3.25,2.73,red);
      post(1.91,H-.072,-3.21,.039,4.841,'#464849');
      for(let j=0;j<5;j++)rod(1.34,H+4.519-j*.207,-3.19,2.56,H+4.519-j*.207,-3.19,.023,zinc);
      rod(-2.41,2.36,.174,-2.49,2.533,.741,.058,zinc);
      F.disk(-2.49,2.67,.733,.394,'#cbc6b4',.92,16);
      rod(-2.71,2.56,.758,-2.23,2.594,.963,.027,shadow);
    }else if(block){
      for(const x of [-3.69,-.45,3.42])window(x,1.04,1.47,1.72,white,false,3);
      if(q)for(let k=0;k<3;k++)plane(-1.91,.54+k*.243,.029,1.21+k*.278,.195,'#bebbae');
    }else if(kind==='peach'){
      for(let j=0;j<4;j++)window((j-1.5)*1.521,.854,.893,1.732,white,true,4);
      chimney(1.38,-4.517,2.694,stone);
    }else if(kind==='work')door(.31,.038,3.04,2.147,stone,'#584838');
    else if(kind!=='back')window(-.41,.7,1.71,1.22,'#ac9584');
  }else if(!garage&&kind!=='work'&&kind!=='porch'){
    const n=Math.floor(L/3.5);
    for(let j=0;j<n;j++){
      if((j+2*i)%5===0)continue;
      window((j+.5-n*.5)*L/n,.931,1.176,1.421,loft?red:stone,false,(i+j)%6);
    }
  }
}


function drawTitovkaProp(B,F,o,q,world){
  const {p,box,plane,post}=F,{kind,step:L,paint}=o;
  const rod=(x,y,v,X,Y,V,r,c)=>B.rod(p(x,y,v),p(X,Y,V),r,c,5);
  const relief=u=>{const [x,,z]=p(u,0);return world.surface(x,z)-world.surface(o.x,o.z)};
  if(kind.startsWith('titWest'))return drawTitovkaWestProp(B,F,o,q,rod,relief,world);
  if(kind.startsWith('titYard'))return drawCarportProp(B,F,o,q,world,rod,relief);
  if(kind.startsWith('titMeadow'))return drawMeadowProp(B,F,o,q,world,rod,relief);
  if(kind==='titBench'){
    for(const d of [-1,1]){
      box(d*.59,-.121,0,.088,.544,.267,'#473f33');
      box(0,.381,d*.112,1.58,.073,.207,'#497363');
    }
    return;
  }
  if(kind==='titSlabs'){
    const left=relief(-L/2),right=relief(L/2),base=Math.max(left,right);
    for(const h of [base+.057,base+.34,base+.594]){
      for(const d of [-1,1])box(d*(L*.362),h-.109,0,.153,.127,1.44,'#4e4337');
      box(0,h,0,L,.164,1.534,'#938571');
      if(q)for(const d of [-1,1])for(let i=0;i<5;i++){
        const end=B.frame(...p(d*(L/2+.011),h,0),o.a+d*Math.PI/2);
        end.disk((i-2)*.281,.083,0,.056,'#413e39',.73,8);
      }
    }
    return;
  }
  if(kind==='titTyres'){
    for(let i=0;i<4;i++){
      const y=.172*i-.043;
      post(0,y,0,.308,.162,'#282928',.308,14);
      for(let j=0;j<14;j++){
        const pt=(k,r)=>p(Math.cos(k*Math.PI/7)*r,y+.161,Math.sin(k*Math.PI/7)*r);
        B.quad(pt(j,.308),pt(j+1,.308),pt(j+1,.18),pt(j,.18),'#434343');
      }
    }
    return;
  }
  if(kind==='titBaluster'){
    const h=o.pale?.431:.564,bar=o.pale?'#eee8df':'#444b4c';
    box(0,-.214,0,L,.241+h,.174,paint);
    for(const d of [-1,1]){
      const x=d*(L/2-.078);
      box(x,-.181,0,.197,o.pale?1.31:1.923,.346,paint,q?'brick':'');
      box(x,o.pale?1.084:1.709,0,.264,.098,.413,paint);
    }
    for(const y of [h+.037,h+.643])box(0,y,0,L,.081,.099,bar);
    const n=q?13:7;
    for(let i=1;i<n;i++){
      const x=L*(i/n-.5);
      box(x,h,0,o.pale?.097:.035,.711,.05,bar);
      if(q&&!o.pale)post(x,h+.695,0,.056,.139,bar,.002,5);
    }
    return;
  }
  if(kind==='titGate'){
    const iron=o.style==='iron',tinted=iron?'#292d2a':paint,top=iron?1.09:1.824;
    const divider=o.style==='wicket'?L/2-1.09:L/2;
    const borders=[-L/2,(divider-L/2)/2,divider];
    if(o.style==='wicket')borders.push(L/2);
    for(let i=1;i<borders.length;i++){
      const left=borders[i-1],right=borders[i],x=(left+right)/2,w=right-left;
      box(x,.052,0,w-.032,top-.052,.066,tinted,iron?'':'fluted');
      box(x,top,.009,w,.053,.106,iron?'#373733':'#696f6e');
      if(!iron&&q){
        for(const y of [.24,1.63])box(left+.103,y,.062,.197,.056,.084,'#494c4e');
        box(right-.174,.92,.063,.071,.18,.062,'#5d6366');
      }
      if(o.style==='edged')for(const v of [-.067,.067]){
        for(const y of [.137,top/2,top-.061])box(x,y,v,w,.086,.036,'#e0e1cd');
        for(const d of [-1,1])box(x+d*(w/2-.039),0,v,.078,top,.038,'#e0e1cd');
      }
      if(o.style==='gold'){
        for(const v of [-.065,.065]){
          plane(x,.719,v,w,.381,'#bd9b59');
          if(q)for(let k=0;k<8;k++)F.disk(x+(k-3.5)*w/8,.928,v*1.14,.074,'#54402f',.88,8);
        }
        if(i===1||i===2){
          const u=i===1?left:right;
          box(u,-.19,0,.418,2.073,.412,'#a65036','brick');
          box(u,1.878,0,.492,.14,.486,'#7f3727');
          post(u,2.012,0,.086,.166,'#464038');
          post(u,2.173,0,.083,.11,'#ebecdd',.148,8);
          post(u,2.283,0,.148,.154,'#f3edde',.04,8);
        }
      }
      if(!iron)continue;
      const rise=u=>1.901+.346*(1-Math.pow(u*2/L,2));
      for(let j=0;j<14;j++){
        const u=left+j*w/14,U=u+w/14,h=rise(u),H=rise(U);
        rod(u,h,0,U,H,0,.033,'#30332e');
        if(!q&&j%2)continue;
        rod(u,top,0,u,h+.108,0,.022,'#2d2f2c');
        post(u,h+.063,0,.05,.134,'#504c43',.001,4);
        if(q&&j%3===0)for(const d of [-1,1]){
          const curl=t=>p(u+d*.111*(1-Math.cos(t)),h-.31+.139*Math.sin(t),.047);
          for(let k=0;k<8;k++)B.rod(curl(k*.71),curl((k+1)*.71),.014,'#574d40',4);
        }
      }
    }
    for(const x of borders){
      const edge=Math.abs(x)===L/2,width=edge?.168:.067;
      box(x,-.136,0,width,(iron?2.206:1.934)+.136,width,edge?'#cabaa1':'#383e40');
    }
    return;
  }
  if(kind==='titFence'){
    for(const y of [.234,.779])box(0,y,-.031,L,.067,.065,paint);
    box(-L/2,-.132,0,.102,1.215,.123,paint);
    const n=Math.ceil(L/(q?.126:.244));
    for(let i=0;i<n;i++){
      const x=(i+.5-n/2)*L/n,h=.962+relief(x),w=L/n*.708;
      box(x,.037,.021,w,h-.037,.047,paint);
      B.tri(p(x-w/2,h,.043),p(x+w/2,h,.043),p(x,h+.056,.043),paint,.91);
    }
    return;
  }
  if(kind==='titSand'){
    const r=o.radius,point=i=>{
      const t=i*Math.PI/7,d=r*(.94+.16*Math.cos(3*t)+.079*Math.sin(5*t));
      return p(d*Math.cos(t),-.127,.71*d*Math.sin(t));
    };
    for(let i=0;i<14;i++)B.tri(point(i),point(i+1),p(.19*r,.533*r,.067),o.paint||'#c3a378',.889+.138*Math.sin(i*.48));
  }
  if(kind==='titLid'){
    for(let i=0;i<18;i++){
      const pt=(j,d,y)=>p(Math.cos(j*Math.PI/9)*d,y,Math.sin(j*Math.PI/9)*d);
      B.tri(pt(i,.416,.043),pt(i+1,.416,.043),p(0,.046),'#514a3e',.86);
      B.quad(pt(i,.416,.043),pt(i+1,.416,.043),pt(i+1,.48,-.04),pt(i,.48,-.04),'#867762');
      if(q)for(const r of [.166,.27,.374])B.rod(pt(i,r,.047),pt(i+1,r,.047),.012,'#726453',4);
    }
  }
}

// The shoulder in front of the blue gates is a gradual change from
// compacted gravel to sand. Lay tyre marks up to each gate individually.
function paintTitovkaVerge(g,o,q){
  const c=Math.cos(o.a),s=Math.sin(o.a);
  g.save();g.clip();g.transform(c,-s,s,c,o.x,o.z);
  const grad=g.createLinearGradient(22,-12,22.64,-4);
  grad.addColorStop(0,'#a3947b');grad.addColorStop(.4,'#af9f85');grad.addColorStop(.91,'#918370');
  g.fillStyle=grad;g.fillRect(10,-16,48,14);
  let seed=2801;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  for(let i=0;i<166;i++){
    const u=12+45*rand(),v=-13.21+rand()*9;
    g.beginPath();g.ellipse(u,v,.27+rand()*1.42,.09+rand()*.45,rand()*.418-.23,0,2*Math.PI);
    g.fillStyle=['#5f4e3b18','#e5cda933','#2e2a2615'][i%3];g.fill();
  }
  for(const [x,z,r,f,u,v] of [[11,-3,25,-5.7,51,-8.83],[26.8,-13.8,27,-8.44,33.7,-5.1],
    [24,-3.9,37,-11.16,50,-7.72],[43.24,-13.72,43.81,-7.58,37,-5.67],[14,-12.43,14.4,-5.9,20,-4.47]]){
    const ang=Math.atan2(u-x,v-z);
    for(const d of [-.79,.79]){
      const dx=d*Math.cos(ang),dz=-d*Math.sin(ang);
      g.beginPath();g.moveTo(x+dx,z+dz);g.quadraticCurveTo(r+dx,f+dz,u+dx,v+dz);
      g.strokeStyle='#6b5c452c';g.lineWidth=.63;g.stroke();
      g.strokeStyle='#e7d3b438';g.lineWidth=.24;g.stroke();
      if(q>1){g.setLineDash([.09,.12]);g.lineWidth=.21;g.strokeStyle='#4639334a';g.stroke();g.setLineDash([])}
    }
  }
  if(q)for(let i=0;i<791;i++){
    g.fillStyle=i%2?'#e1c49c50':'#392f2849';g.fillRect(12+rand()*45,-14+rand()*10,.04+.12*rand(),.105);
  }
  g.restore();
}

// Shorter fences wind around the gardens at the eastern end. Farther
// west one brick garden returns at a right angle behind a shared drive.
function titovkaGardens(yard,grades,a,{gate,sheet}){
  const {point,car,put,fence,poly,row}=yard;
  const A=Math.PI/2,green='#2e6654',gray='#928f85',blue='#275c93';
  const low=(l,b,r,f,paint='#736457')=>fence('titFence',l,b,r,f,{paint,fenceWidth:.087});
  const brick=(l,b,r,f)=>fence('titBaluster',l,b,r,f,{paint:'#a74d36',fenceWidth:.211});
  for(const [u,v,w,d] of [[55.1,-17.63,2.95,7],[69.42,-17.49,4.14,9.24],
    [105.19,-18.82,5.32,9.6],[112.51,-18.84,1.97,7.61],[120.13,-20.11,5.65,11.86],
    [138.38,-23.19,3.98,9.33],[155.04,-24.02,4.46,10.02],[49.14,25.22,5.22,8.05],
    [61.88,23.89,5,10.69],[84.36,23.98,3.83,11.11],[99.98,23.04,5.76,9.35],
    [112.67,22.27,2.98,11.32],[122.92,20.79,6.94,13.25],[154.29,13.87,6.14,14.9],[173.76,16.08,4.98,11.64]]){
    const [x,z]=point(u,v);
    grades.push({x,z,a,half:w,fade:v<0?2.36:3.88,anchor:[x,z],profile:v<0?[[-d,0],[.82,0]]:[[-2.3,0],[d,0]]});
  }
  // Old tile-roofed extension and loose wire over the turquoise gate.
  sheet(48.06,-13.36,51.25,-13.36,'#225996');
  low(51.25,-13.36,58.17,-13.36,'#7c795f');
  sheet(58.17,-13.36,61.34,-13.36,'#276665');
  sheet(61.34,-13.36,62.38,-13.36,'#b3b0a7',{wicket:true});
  sheet(62.38,-13.36,65.11,-13.36,'#206363');
  low(65.11,-13.36,74.62,-13.36,'#96938e');
  sheet(74.62,-13.36,81.89,-14.5,gray);
  sheet(81.89,-14.5,92.56,-15.31,'#706857');
  sheet(92.56,-15.31,97.91,-15.75,gray);
  sheet(97.91,-15.75,99.02,-15.76,blue,{wicket:true});
  low(99.02,-15.76,110.11,-15.92,gray);
  gate(111.94,-16.29,3.7,blue,'wicket',.186);
  low(114.53,-17.16,125.44,-17.16,'#6d674c');
  sheet(125.45,-17.16,125.45,-20.07,'#b3a68e');
  gate(127.08,-20.46,3.35,'#d7c49f','panel',.162);
  sheet(132.81,-21.04,134.41,-21.53,'#79745d');
  sheet(142.37,-22.77,143.48,-22.77,'#746857',{wicket:true});
  gate(145.65,-22.77,4.34,'#6e7466','panel');
  sheet(147.82,-22.77,150.67,-22.77,'#9b9686');
  sheet(159.68,-24.4,161.79,-24.87,'#a4a192');
  gate(164.14,-25.47,4.846,'#227a69','wicket',.241);
  sheet(166.49,-26.05,169.75,-26.91,'#a4a192');
  for(const [u,v,w,d] of [[53,-9.41,7.7,3.78],[75.7,-10.65,8.42,2.37],[109.77,-15.14,6.8,2.5],
    [123.97,-16.64,9.36,3.51],[138.14,-18.42,14.33,2.74],[155,-21.01,12.41,3.21]]){
    poly('gravel',[u-w,v+1.24],[u+w,v+.18],[u+w-1.11,v-d*.68],[u+.71*w,v-d],
      [u+.15*w,v-1.14],[u-.44*w,v-1.32],[u-.78*w,v-d*.682]);
  }
  poly('gravel',[109.81,-18.78],[114.62,-18.78],[113.51,-14.87],[109.89,-14.21]);
  poly('gravel',[124.9,-20.76],[132.31,-20.81],[132.73,-17.57],[130.02,-15.31],[124.62,-15.04]);
  put('titTyres',108.56,-14.37);
  put('titSlabs',144.01,-18.34,.107,{step:6.23,fenceWidth:1.55});
  // Fronts on the river side, including the pale green scalloped fence.
  low(43.06,22.38,54.32,22.38,green);
  sheet(54.32,22.38,56.67,22.38,'#135a3e');
  fence('titBaluster',56.67,19.83,67.26,19.83,{paint:'#b1d1b3',fenceWidth:.162,pale:true});
  sheet(67.26,19.83,72.54,19.99,green);
  sheet(72.54,19.99,78.88,20.61,'#87877b');
  low(78.88,20.61,88.18,20.61);
  gate(90.97,20.62,5.59,'#285ea0','panel');
  low(93.76,20.62,105.5,20.62,green);
  gate(107.68,21.18,4.5,'#226e45','edged',-.244);
  brick(116.08,20.74,116.08,2.68);
  brick(116.08,2.68,132.14,.91);
  brick(132.14,.91,132.14,6.73);
  gate(134.82,6.73,5.36,'#292623','gold');
  sheet(137.5,6.73,140.13,11.05,'#83847c');
  gate(143.37,11.05,6.48,'#165496','panel');
  fence('iron',146.61,11.05,161.18,11.05,{fenceWidth:.082});
  sheet(161.18,11.05,168.16,11.05,blue);
  sheet(168.16,11.05,182.13,10.43,'#693930');
  poly('gravel',[84.52,2.3],[88.86,5.91],[93.42,18.19],[94.51,20.79],
    [79.89,20.19],[74.51,16.31],[78.53,12.04],[84.23,11.21],[86.6,7.02]);
  poly('gravel',[107.46,-2.61],[111.4,-2.31],[115.57,.69],[115.67,20.93],
    [105.67,21.1],[106.33,13.9],[106.66,6.31],[108.4,2.23]);
  poly('gravel',[134.78,-4.67],[138.12,-4.91],[144.3,-1.03],[146.71,11.07],
    [140.04,11.07],[139.73,5.41],[132.31,6.02],[132.4,1.12]);
  // The box van faces towards the east, the car by the blue gate turns
  // into the plot. Preserve the gap between them and the sidewalk.
  car(78.48,15.28,-1.413,'#b7b6ac','boxVan',{cab:'#273f59'});
  car(84.76,17.4,-.418,'#d3d5d4','saloon');
  car(114.32,8.41,-.327,'#c4c6c5','saloon');
  car(140.52,4.21,.224,'#363d47','saloon');
  put('titBench',74.08,11.19,.828,{step:1.58,fenceWidth:.39});
  for(const [u,v] of [[74.64,-21.22],[76.92,-18.39],[89.24,-20.47],[94.51,-21.38],[99.13,-17.31],
    [94.03,8.92],[97.43,10.43],[113.01,2.15],[124.72,13.43],[127.94,15.46]]){
    put('tree',u,v,u+v,{height:5.74+(Math.sin(u)+1)*.92,wild:true});
  }
  for(const [u,v,x,z,h] of [[93.72,7.36,103.81,10.93,1.21],[112.67,.27,114.21,1.71,.78],
    [117.71,2.07,123.67,1.28,.65],[71.12,8.06,72.18,9.3,.52],[79.61,-18.06,90.13,-21.4,2.98]]){
    row('bush',u,v,x,z,h*.78,{wild:true,height:h});
  }
  for(const [u,v,U,V] of [[75.16,9.92,107.24,14.82],[107.24,14.82,142.05,8.38],[142.05,8.38,174.78,4.33],[174.78,4.33]]){
    put('svcPost',u,v,0,{next:U&&point(U,V)});
  }
  for(const [l,b,r,f,h] of [[51.86,-14.41,57.23,-14.7,.71],[65.43,-14.48,73.43,-14.73,2.28],
    [79.28,-13.21,86.2,-14.21,3.66],[83.85,-16.77,94.42,-17.29,4.33],[91.3,-14.08,96.52,-14.73,2.77],
    [99.66,-15.13,106.98,-15.32,1.29],[109.46,-18.13,110.37,-17.42,.83],[115.13,-18.75,123.62,-18.64,.78],
    [152.67,-20.72,159.32,-21.92,1.97],[160.41,-22.67,161.12,-23.28,1.42],[46.65,21.44,53.01,21.84,.83],
    [91.45,10.71,92.76,11.61,1.21],[93.71,18.27,97.12,18.32,1.61],[118.81,10.67,119.44,16.31,3.78],
    [118.83,4.26,128.17,3.51,2.69],[124.41,1.22,130.23,.54,1.227],[130.4,-.76,132.28,-1.36,1.57],
    [149.32,4.72,154.84,4.27,2.83],[154.16,2.89,157.84,2.12,2.47],[170.13,-2.14,175.71,-3.96,2.16]]){
    row('bush',l,b,r,f,Math.min(h*.83,2.22),{height:h,wild:true});
  }
  for(const [u,v,h] of [[63.7,5.41,11.17],[68.3,3.93,10.96],[74.11,5.74,12.24],
    [77.25,4.17,14.11],[78.26,4.55,13.74],[79.61,4.24,14.86],[80.4,4.35,12.98]]){
    put('poplar',u,v,u,{height:h,wild:true});
  }
  for(const [u,v,h] of [[49.67,-20,7.47],[65.11,-16.08,4.47],[74.44,-15.71,5.32],
    [82.42,-18.61,9.51],[87.42,-16.91,7.44],[91.13,-23.53,8.65],
    [56.76,15.99,5.42],[60.43,15.02,5.52],[66.94,11.48,9.61],[71.87,13.83,9.18],[73.39,13.05,9.48],
    [81.41,9.53,7.59],[93.05,12.06,6.21],[98.54,14.74,7.02],[104.52,13.94,7.84],[119.54,7.12,8.12],
    [122.41,14.44,5.64],[127.94,12.34,6.83],[153.81,5.12,7.13],[157.02,4.51,7.14],[167.08,3.81,6.83]]){
    put('tree',u,v,u/2,{height:h,wild:true});
  }
  // Pine crowns behind the last row of one-storey houses.
  for(let i=0;i<32;i++){
    const u=46+i*3.65,v=-48.97-3.46*Math.cos(i*1.41);
    if(u>94&&u<114||u<49)continue;
    put('tree',u,v,i,{height:13.6+Math.sin(i*3.94)*2.1,wild:true,pine:true});
  }
}
