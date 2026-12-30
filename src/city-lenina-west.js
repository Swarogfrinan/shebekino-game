'use strict';

// South-west of the museum the main road bends away from the straight
// frontage. Negative u follows the outgoing lane, v points into the wash.
function detailMuseumExit({model,site,grades,stairs}){
  const front=streetFront(site,160393863,6);
  const {put,row,poly,fence,car,poles}=front,A=Math.PI/2;
  const panel={flatRoof:true,floors:5,floorHeight:3.064,noChimney:true};
  model(201394109,{...panel,color:'#dac9aa',museum:'annex',front:5});
  model(1194339125,{southwest:'office',front:0,noChimney:true,roof:'#315482',
    pitch:3.04,floors:2,floorHeight:2.86,color:'#c9cecb'});
  model(-239,{flatRoof:true,noChimney:true,floors:1,floorHeight:5.74,
    southwest:'garage',front:3,color:'#a8a9a4'});
  model(-238,{flatRoof:true,noChimney:true,floors:1,floorHeight:3.17,
    southwest:'hut',front:3,color:'#e9d8b3'});
  model(-240,{noChimney:true,floors:1,floorHeight:6.25,shape:'gabled',ridge:0,
    southwest:'hangar',front:3,pitch:1.55,roof:'#787d78',color:'#a6a7a4'});

  put('noParking',-15.53,9.54,A,{both:true});
  put('westBox',-17.02,-4.4);
  put('tree',-21.1,20.33,0,{height:5.71});
  put('tree',-26.48,22,0,{height:6.91});
  row('bush',-29.1,23.41,-34.9,22.94,1.3);
  put('parkSign',-35.64,18.42,A,{arrow:-1});
  // The wash has its own loop. Keep the two links on its west side
  // separate from the driveway on the east. Do not pave the flower island.
  poly('parking',[-41.31,18.85],[-60.87,18.08],[-61.96,34.2],[-44.33,36.73]);
  poly('parking',[-62.1,18.36],[-88.8,17.41],[-90.81,30.94],[-88.71,37.31],[-63.31,39.46]);
  poly('flowers',[-73.77,20.21],[-74.19,19.36],[-75.14,19],[-80.68,18.72],
    [-81.6,19.03],[-82.02,19.89],[-82.61,29.3],[-81.84,30.22],[-75.76,30.75],[-74.62,29.51]);
  paintStreetCurb(put,[[-73.77,20.21],[-74.19,19.36],[-75.14,19],[-80.68,18.72],
    [-81.6,19.03],[-82.02,19.89],[-82.61,29.3],[-81.84,30.22],[-75.76,30.75],[-74.62,29.51],[-73.77,20.21]]);
  row('museumRose',-75.81,20.17,-76.38,29,1.12);
  row('bush',-80.1,20.37,-80.67,28.7,1.65,{height:.73});
  put('tree',-78.61,26.8,0,{height:4.29});
  car(-70.25,23.63,-A+.09,'#263448','hatch');
  poly('parking',[-67.03,39.24],[-68.55,55.25],[-85.63,57.96],[-95.08,45.21],[-90.41,37.11]);
  poly('gravel',[-65.3,36.85],[-61.24,34.01],[-42.21,34.26],[-44.11,52.02],[-67.26,58.4]);
  fence('washRail',-64.61,46.6,-48.11,50.61,{fenceWidth:.085});
  fence('washRail',-97.22,39.26,-88,41.53,{fenceWidth:.085});
  fence('washRail',-81.65,43.04,-71.91,45.36,{fenceWidth:.085});
  fence('washRail',-88,41.53,-89.06,46.46,{fenceWidth:.085});
  fence('washRail',-81.65,43.04,-82.71,47.87,{fenceWidth:.085});
  put('washOffers',-54.56,48.74,Math.PI-.238);
  put('ticketBox',-71.43,45.11,A-.21);
  row('bush',-29.87,42.84,-7.2,38.39,1.51,{height:1.04});
  row('tree',-103,54.89,-136.9,68.16,7.14,{height:8.81});
  car(-72.7,49.12,-.07,'#e5e0d1','van');
  car(-75.63,48.74,-.11,'#385578','saloon');
  car(-78.55,48.92,-.16,'#874932','classic');
  car(-50.23,41.67,-.23,'#b3b5ae');
  car(-53.23,41.02,-.26,'#7c7d7a','hatch');
  row('tree',-34.42,49.16,-21.6,43.36,6.2,{height:9});
  put('poplar',-94.03,30.68,0,{height:14.11});
  put('poplar',-96.06,32,0,{height:16.5});

  // The solid fence is continuous until the service gate, then ends
  // at the cabin. The setbacks on either side of the main road differ.
  const posts=[[-97.22,39.26],[-99.52,25.17],[-149.26,24.03],[-227.85,22.62],
    [-273.77,21.04],[-306.13,19.94],[-343.25,18.7]];
  for(let i=1;i<posts.length;i++)fence('diamondWall',...posts[i-1],...posts[i],{fenceWidth:.136});
  poly('gravel',[-99.55,24.87],[-99.1,17.27],[-163.8,15.92],[-264.17,14.58],
    [-344.71,12.41],[-343.27,18.83],[-270.56,21.36],[-180,23.74]);
  put('oldBarn',-234.91,29.55,Math.PI-.04,{step:10.45,fenceWidth:6.66});
  for(const [u,v] of [[-102.12,23.63],[-106.06,23.59],[-177.36,21.46],[-271.82,19.51],[-334.07,17.45]]){
    put('bush',u,v,0,{height:1.29});
    put('tyre',u+.59,v-.95);
  }
  for(const [u,v] of [[-110.22,22.28],[-186.52,21.29],[-289.84,17.72],[-310.81,17.16]]){
    poly('puddle',[u,v],[u+2.67,v+.35],[u+4.38,v-.03],[u+2.94,v-.85],[u+.11,v-.7],[u-.84,v-.3]);
  }
  poly('parking',[-126.63,16.2],[-134,18.88],[-152.37,18.51],[-159.24,15.71]);
  paintStreetCurb(put,[[-126.63,16.42],[-134,18.88],[-152.37,18.51],[-159.24,15.94]]);
  put('westStop',-152.24,19.09,A);
  put('noParking',-157.1,6.45,A);
  poles([[-35.55,19.62],[-67.31,19.2],[-107.63,18.75],[-141.6,20.61],[-178.53,16.96],[-212.55,16.36],
    [-246.8,15.9],[-282.11,15.23],[-319.1,14.43],[-347.91,13.69]],Math.PI);
  for(const [u,v] of [[-35.55,19.62],[-107.63,18.75],[-212.55,16.36],[-319.1,14.43],[-347.91,13.69]]){
    put('poleStay',u,v,0,{out:u<-340?-1:1});
  }
  for(let j=0;j<39;j++){
    const u=-28.21-j*5.96,t=7.21+j*.024+u*.012;
    if(Math.abs(u+168.2)<5.2||Math.abs(u+68.8)<3.73||Math.abs(u+157)<1.9)continue;
    put('tree',u+.76*Math.sin(j),t,0,{height:8.61+3.46*Math.cos(j*2.7),birch:j%3===0});
    if(j<22&&j%4!==1)put('tree',u-.5,.73-j*.023,0,{height:10.71+(j%5),birch:j%3!==0});
  }
  row('bush',-28.28,1.55,-54.77,1.21,1.42,{height:1.156});
  row('bush',-127.41,1.05,-153.55,.97,1.96,{height:1.41});

  const yard=streetFront(site,201972164,3),width=yard.length;
  const sill=levelFront(yard,grades,width/2,.27,2.38,4.52);
  model(201972164,{southwest:'court',front:3,floors:5,floorHeight:2.92,shape:'gabled',
    ridge:3,pitch:2.39,noChimney:true,color:'#e6d3ac',roof:'#a94436',sill});
  yard.rect('pavers',0,0,width,3.98);
  yard.rect('parking',.02,5.63,9.34,11.44);
  yard.rect('parking',6.9,14.23,32.45,20.07);
  yard.rect('parking',41.63,5.69,57.28,11.53);
  yard.car(2.84,8.35,.043,'#232631');
  yard.car(6.11,8.35,Math.PI-.08,'#313633');
  for(const [j,color] of ['#dad7cc','#afbab9','#264570','#55644f','#893b34','#7e7b73','#cbc8bb','#383936'].entries()){
    yard.car(9.26+2.88*j,17.43,j%3===1?.06:Math.PI+.04,color,['hatch','saloon','classic'][j%3]);
  }
  yard.car(46.43,8.61,-.18,'#35486b','classic');
  yard.fence('courtMesh',7.23,20.32,31.72,20.32,{fenceWidth:.092});
  for(let i=0;i<4;i++){
    const t=(i+.5)*width/4;
    raisedShop(yard,stairs,t,.445,3,1.01,1.21);
    yard.put('vineBench',t+3.22,2.21);
    yard.rect('flowers',t+1.57,3.48,t+7.61,5.39);
    yard.fence('rail',t+1.61,5.29,t+7.62,5.29,{fenceWidth:.085});
    yard.row('museumRose',t+2,4.35,t+7.16,4.35,.95);
    yard.put('tree',t+5.73,4.33,0,{height:4.25+(i%2)});
  }
  poly('parking',[-273.84,6.17],[-280.93,3.32],[-297.06,2.34],[-303.98,4.8]);
  fence('stopKerb',-273.84,6.17,-280.93,3.32);
  fence('stopKerb',-280.93,3.32,-297.06,2.34);
  fence('stopKerb',-297.06,2.34,-303.98,4.8);
  put('westStop',-281.3,2.91,-A);
  for(let j=0;j<2;j++)for(let i=0;i<16;i++){
    const u=-276.23-i*7.26+Math.sin(5.41*i)*1.84;
    put('fir',u,-3.69-i*.56-j*7.74-2.17*Math.sin(i),0,{height:11+j*2.4+3.55*Math.cos(i*1.25+j*1.69)});
  }
  poly('gravel',[-364.66,11.02],[-399.05,8.52],[-397.99,13.68],[-380.14,20.23],[-368.72,15.63]);
  poly('gravel',[-377.11,14.18],[-364.42,26.67],[-371.51,30.54],[-383.33,16.06]);
  fence('washRail',-363.38,22.58,-367.86,25.9,{fenceWidth:.13});
  fence('washRail',-372.51,28.46,-377.39,31.2,{fenceWidth:.13});
  put('westSale',-365.83,23.93,-2.505);
  row('tree',-375.84,33.44,-367.89,45.28,5.77,{height:7.85,wild:true});
  row('bush',-373.14,32.13,-362.25,45.88,1.44,{height:1.04});
  for(const [u,v] of [[-367.89,25.91],[-372.51,28.45]])put('gateFoot',u,v,0,{step:.49,fenceWidth:.492});
  put('pole',-362.54,12.88,Math.PI,{next:front.point(-347.91,13.69)});
  put('poleStay',-362.54,12.88,.085,{out:-1});
  // Return the fencing around the access lane behind the cabin.
  fence('diamondWall',-343.25,18.7,-348.84,18.72,{fenceWidth:.126});
  fence('diamondWall',-348.84,18.72,-349.03,28.46,{fenceWidth:.126});
  fence('diamondWall',-349.03,28.46,-361.76,28.24,{fenceWidth:.126});
  fence('diamondWall',-361.76,28.24,-346.41,51.61,{fenceWidth:.126});
  for(let i=0;i<5;i++){
    const u=-328.47-i*3.07;
    put('bush',u,17.29-.2*Math.sin(i),0,{height:.51+i*.13});
  }
  row('tree',-365.06,22.58,-363.09,16.9,4.52,{height:7.01});
  row('bush',-365.46,22.14,-358.28,12.86,1.51,{height:1.36});
  row('tree',-273.12,-36.71,-289.02,-34.06,5.25,{height:8.72});
}

function drawLeninaWestFace(B,F,i,L,H,bottom,q,m){
  const {p,plane,box,post}=F,kind=m.southwest,R=L/2,street=i===m.front;
  const white='#ede9dd',blue='#265581',steel='#656b6d',glass='#334956';
  if(kind==='court'){
    if(!street){
      if(L<15){
        plane(0,.66,.044,2.38,H-.81,'#d69970');
        for(let k=0;k<5;k++)plane(0,1.34+k*2.92,.063,1.371,1.58,'white','window1');
        return true;
      }
      return false;
    }
    const crown=(x,y,w,depth,color)=>{
      const l=p(x-w,y,depth),r=p(x+w,y,depth),t=p(x,y+1.25,depth);
      B.tri(l,r,t,color,F.s);
      for(const d of [-1,1])B.rod(t,p(x+d*(w+.18),y-.067,depth),.101,m.roof,5);
      box(x,y-.16,depth-.08,w*2+.28,.24,.31,white);
      plane(x,y+.13,depth+.019,.819,.666,'#654738','balcony');
    };
    for(let j=0;j<4;j++){
      const u=(j-1.5)*L/4;
      plane(u,.48,.052,3.54,H-.49,'#d89769');
      for(const d of [-1,1])plane(u+1.72*d,.48,.067,.201,H-.49,white);
      plane(u,.407,.085,1.707,2.649,'white','door');
      box(u,2.97,.763,2.631,.202,1.643,white);
      box(u,3.16,.767,2.716,.121,1.765,m.roof);
      crown(u,H-.12,1.77,.345,white);
      box(u+4.53,H+.05,-3.91,.826,2.739,1.44,'#be8664');
      box(u+4.53,H+2.724,-3.91,.931,.136,1.57,'#655555');
      for(let k=0;k<5;k++){
        const y=k*2.92+.577;
        if(k>0)plane(u,y+.115,.111,1.466,1.612,'white','window1');
        for(const d of [-1,1]){
          plane(u+d*6.86,y+.713,.073,1.758,1.57,'white','window'+((j+2*k+(d>0?1:0))%6));
          const x=u+d*3.84;
          // The two wings of the bay are bevelled. Run the upright frame
          // continuously from the sill to the slab above the panes.
          if(!q){
            plane(x,y,.206,3.64,1.037,white);
            plane(x,y+1.034,.226,3.64,1.76,'white','window3');
            continue;
          }
          for(const [a,b,c,e] of [[-1.84,.045,-1.23,.87],[-1.23,.87,1.23,.87],[1.23,.87,1.84,.045]]){
            const f=B.frame(...p(x+(a+c)/2,y,(b+e)/2),F.a+Math.atan2(b-e,c-a)),w=Math.hypot(a-c,b-e);
            f.plane(0,0,0,w,1.027,white,'balcony');
            f.plane(0,1.025,0,w,1.761,'white',a===-1.23?'window3':'window1');
            f.plane(0,2.778,0,w,.153,'#bfa580');
            f.plane(-w/2,0,.015,.082,2.93,white);
          }
          if(!k||k===4){
            const yy=k?y+2.914:y;
            B.quad(p(x-1.84,yy,.045),p(x+1.84,yy,.045),p(x+1.23,yy,.87),p(x-1.23,yy,.87),k?m.roof:steel);
          }
        }
      }
    }
    return true;
  }
  if(kind==='office'){
    plane(0,bottom,.04,L,.57-bottom,steel);
    for(const d of [-1,1])box(d*(R-.27),.06,.08,.51,H-.04,.24,blue);
    box(0,H-.38,.05,L,.44,.74,blue);
    box(0,3.04,.061,L,.276,.23,blue);
    const n=Math.max(2,Math.round(L/3.03));
    for(let j=0;j<n;j++){
      const u=(j+.5)*L/n-R;
      for(let k=0;k<2;k++){
        if(street&&j===1&&!k){
          plane(u,.113,.067,1.56,2.45,'white','door');
          box(u,-.28,.411,1.849,.465,.88,'#999a99');
        }else plane(u,k*2.73+1.04,.081,L/n*.674,1.279,'white','window1');
      }
    }
    if(street){
      plane(0,2.657,.343,L-.49,.852,'white','АВТОМОЙКА',1);
      post(0,H+2.85,-6.8,.056,1.51,blue,.013);
      box(0,H-.033,.521,L+.48,.19,.63,blue);
    }
    return true;
  }
  if(kind==='garage'||kind==='hangar'){
    const wash=kind==='garage',n=Math.ceil(L/3.1),sheet=wash?'#c5c6c1':'#a2a3a1';
    for(let j=0;j<n;j++)plane((j+.5)*L/n-R,.681,.056,L/n,H-.78,sheet,'balcony');
    plane(0,bottom,.079,L,.713-bottom,'#89857b','ceramic');
    box(0,H-.299,.065,L+.16,.286,.28,wash?blue:steel);
    if(wash&&street){
      box(-2.21,-.19,.07,4.52,4.71,.211,blue);
      plane(-2.21,.091,.198,4.22,4.187,'#96938e');
      if(q)for(let k=0;k<28;k++)plane(-2.21,.22+.143*k,.219,4.143,.024,'#5d6163');
      for(const u of [1.73,3.41,5.09]){
        plane(u,1.767,.129,1.567,2.412,'white','window4');
      }
      plane(.13,4.568,.192,8.837,.913,'white','АВТОСЕРВИС',1);
    }
    if(!wash&&street){
      box(-R*.46,-.53,1.46,R,4.81,3.013,'#858984','balcony');
      box(-R*.46,4.273,1.51,R+.55,.22,3.46,'#596063');
      box(R*.505,-.61,.987,R*.911,3.58,2.41,'#a5a098','ceramic');
      box(R*.505,2.91,1.18,R*.97,.16,2.829,steel);
      const n=5,w=L/n;
      for(let j=0;j<n;j++){
        const u=(j+.5)*w-R;
        box(u,-.41,3.126,w-.073,2.671,.151,'#aaa79f');
        box(u,2.26,3.126,w-.073,.131,.205,'#86857d');
        if(q)for(let k=-1;k<=1;k++){
          const x=u+k*w*.314;
          for(const d of [-1,1]){
            B.tri(p(x-.46,1.21,3.221),p(x,1.21+d*.741,3.221),p(x+.46,1.21,3.221),'#86877d',d>0?.912:.765);
          }
        }
      }
    }
    return true;
  }
  if(kind==='hut'){
    const teal='#41847c';
    plane(0,bottom,.05,L,.741-bottom,teal);
    for(const d of [-1,1])box(d*(R-.189),.26,.051,.365,H-.24,.19,teal);
    box(0,H-.19,.06,L+.151,.346,.43,'#65635a');
    if(street){
      plane(.28,1.128,.074,2.03,1.71,'white','window1');
      if(q)for(let k=0;k<11;k++)box(-.68+k*.189,1.127,.141,.029,1.71,.037,'#43716c');
    }else if(i===0)for(const d of [-1,1]){
      const u=d*L*.231;
      plane(u,1.111,.083,1.556,1.653,'white','window2');
      if(q)for(let k=-4;k<=4;k++)box(u+k*.176,1.116,.143,.031,1.643,.039,teal);
    }else if(i===2)plane(0,.21,.066,1.24,2.31,teal,'balcony');
    return true;
  }
  return false;
}

function drawWestProp(B,F,o,q){
  const {p,box,post,plane}=F,{kind,step}=o,white='#e1ddcf',blue='#356298',grey='#88837d';
  if(kind==='ticketBox'){
    box(0,-.157,0,.62,.345,.57,grey);
    box(0,.162,0,.417,1.522,.325,'#4e6774');
    box(0,1.65,.029,.483,.077,.466,grey);
    plane(0,1.207,.17,.336,.174,'#283334');
    plane(0,1.09,.17,.318,.074,white);
    plane(.068,.953,.17,.16,.042,'#332c29');
    return true;
  }
  if(kind==='westBox'){
    box(0,-.191,0,1.26,1.93,.72,'#37537d');
    box(0,1.731,0,1.31,.082,.758,'#254a6a');
    plane(0,1.09,.371,.36,.25,white);
    return true;
  }
  if(kind==='diamondWall'){
    box(0,-.47,0,step+.026,2.073,.143,'#bebbad');
    box(-step/2,-.33,0,.127,2.056,.226,blue);
    if(q){
      plane(0,.098,.076,step-.247,1.374,'#dedbcf');
      for(const d of [-1,1]){
        const u=d*step/4;
        B.quad(p(u-.47,.792,.084),p(u,.224,.084),p(u+.47,.792,.084),p(u,1.35,.084),blue,'',F.s);
      }
    }
    return true;
  }
  if(kind==='washRail'){
    box(-step/2,-.18,0,.145,2.19,.17,blue);
    box(0,-.26,0,step,1.28,.105,blue,'balcony');
    if(q)for(let k=0;k<14;k++)box(step*((k+.5)/14-.5),1.019,0,.034,.78,.045,white);
    for(const y of [1.01,1.76])box(0,y,0,step,.06,.062,white);
    return true;
  }
  if(kind==='washOffers'){
    box(0,.184,0,11.38,1.656,.102,white);
    plane(-2.51,.249,.06,6.239,1.52,'white','ШИНОМОНТАЖ',1);
    plane(3.12,.765,.06,4.929,1.007,'white','Автокредит',1);
    plane(3.12,.231,.06,4.929,.551,'white','без переплат',1);
    return true;
  }
  if(kind==='gateFoot'){
    box(0,-.243,0,.49,.729,.492,'#ada79d');
    box(0,.455,0,.133,1.655,.154,blue);
    return true;
  }
  if(kind==='westSale'){
    plane(0,.682,.122,3.55,.88,'white','ПРОДАЁТСЯ',1);
    return true;
  }
  if(kind==='oldBarn'){
    box(0,-.951,0,step,3.74,6.52,'#64513d','balcony');
    for(const d of [-1,1]){
      B.quad(p(-5.41,2.72,d*3.48),p(5.41,2.84,d*3.48),p(5.41,4.55),p(-5.41,4.26),'#5f554d','',d<0?.84:.72);
      B.tri(p(5.2*d,2.73,-3.22),p(5.2*d,2.87,3.22),p(5.2*d,4.55),'#65543d',.88);
    }
    return true;
  }
  if(kind==='poleStay'){
    B.rod(p(1.81*o.out,-.26,.08),p(0,5.63,.02),.146,'#908b83',6,.108);
    return true;
  }
  if(kind==='tyre'){
    post(0,-.14,0,.333,.291,'#353430',.321,12);
    post(0,.148,0,.218,.019,'#514537',.225,10);
    return true;
  }
  if(kind==='westStop'){
    post(0,-.12,0,.042,3.02,grey);
    box(0,2.12,0,.606,.897,.055,grey);
    plane(0,2.13,.033,.606,.882,'#174688');
    plane(0,2.404,.042,.489,.538,white);
    plane(0,2.516,.05,.444,.233,'#292d31');
    for(let i=0;i<4;i++)plane(-.158+i*.105,2.624,.058,.086,.093,white);
    for(const d of [-1,1])F.disk(d*.14,2.505,.059,.044,'#292d31');
    return true;
  }
  if(kind==='stopKerb'){
    for(let i=0;i<4;i++)box((i-1.5)*step/4,-.14,0,step/4,.319,.19,i%2?'#477652':'#dac077');
    return true;
  }
  if(kind==='vineBench'){
    for(const d of [-1,1]){
      post(d*1.14,-.27,.14,.037,2.442,'#466048');
      box(d*.94,-.1,.07,.092,.606,.51,'#476147');
      if(q)for(let j=0;j<4;j++)B.rod(p(d*1.14,1.977,-.42+j*.36),p(0,2.04,-.42+j*.36),.04,'#657542');
    }
    for(let i=0;i<4;i++)box(0,.491,.21-.141*i,2.23,.073,.128,'#d7aa41');
    for(let i=0;i<2;i++)box(0,.731+i*.145,-.31,2.21,.13,.06,'#d7aa41');
    box(0,2.036,.143,2.45,.111,1.31,'#4e6744');
    if(q)for(let j=0;j<18;j++)post(-1.21+j*.144,1.884+.108*Math.sin(j),.731,.154,.354,'#547443',.298);
    return true;
  }
  return false;
}
