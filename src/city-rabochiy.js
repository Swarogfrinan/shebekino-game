'use strict';

// From the rear of the shopping centre to Michurina. Use the same axes as
// the previous block so that the offset alleys and the two corner aprons join.
function detailRabochiy({model,site}){
  const A=Math.PI/2,frame=site(-732.2,809,-1.7685);
  const {put,row,poly,fence,car,zone}=frame;
  const centre=d=>622.87-.1068*d;
  model(201776886,{lane:'market',flatRoof:true,color:'#ede7df',floors:2,floorHeight:3.74});
  model(201483095,{lane:'north',flatRoof:true,color:'#dbd2be',floors:5,floorHeight:3.03});
  model(201776753,{lane:'south',flatRoof:true,color:'#e6e9e3',floors:5,floorHeight:2.9});
  model(201776782,{lane:'east',flatRoof:true,color:'#ce9171',floors:5});
  model(-101,{lane:'grocer',flatRoof:true,color:'#dfdede',floors:1,floorHeight:3.37});
  model(-102,{lane:'school',flatRoof:true,color:'#e5d7bd',floors:3,floorHeight:3.29});
  // Service yard behind the emporium. Leave both gates and the neighbouring
  // drive around the market free of parked vehicles.
  poly('pavers',[559,-71.7],[603.8,-74.7],[603.9,-68.86],[559,-68.14]);
  fence('iron',603.94,-71.68,604.17,-76.31,{paint:'#a27651'});
  fence('iron',604.15,-83.12,603.64,-87.56,{paint:'#a27651'});
  fence('iron',603.64,-87.56,594.3,-87.03,{paint:'#a27651'});
  car(598.43,-90.62,-A+.04,'#b3afa2','boxVan');
  for(const [u,v,c,t,rot] of [[596,-102.86,'#e1e3d8','hatch',0],[590,-102.3,'#e2dfd8','saloon',3.13],
    [587,-102.03,'#a8b1b1','saloon',.06],[580,-101.67,'#404143','hatch',-.11],
    [578.56,-108.18,'#efeee7','boxVan',-.08],[582,-109.13,'#494c4d','wagon',-.11],
    [586,-109.15,'#863d36','saloon',-.07]])car(u,v,rot,c,t);
  for(const [u,v] of [[607.8,-87.9],[606,-103.01],[619,-90.08],[618.8,-93.57]])
    put('bed',u,v,A-.11,{r:3.31,b:1.04});
  put('childrenSign',618.45,-93.2,.1);
  poly('pavers',[572.6,-120],[590.66,-121.4],[594.5,-117.9],[602.93,-118.99],
    [598,-153.15],[589.25,-152.05],[572.5,-140.72]);
  zone('«Олимп»',[570,-119.4],[602.7,-119.6],[599,-152],[570,-151]);
  for(const [u,v] of [[582.11,-105.42],[599.96,-99.1],[599,-119.22],[578.5,-120.88],[599.78,-131.07]])
    put('globe',u,v,.1);
  put('bin',576.02,-123.58);
  put('bin',593.09,-125.85);
  put('melonTent',622.66,-114.38,-A+.09);
  put('kvassTank',622.9,-119.29,-A+.09);
  car(625.51,-108.57,-A+.11,'#e1ded1','wagon');
  poly('parking',[602.84,-164.6],[593.94,-248.43],[587.94,-245.72],[596.36,-166]);
  poly('parking',[605.78,-131.05],[603.28,-151.82],[598.04,-151.99],[599.94,-132.88]);
  // Small paving break between the supermarket and the second parking bay.
  for(const [d,c,t,turn=0] of [[134,'#c7c6ba','saloon'],[136.86,'#babfc5','saloon'],
    [139.7,'#eee8df','classic'],[149.8,'#31598b','hatch'],[169.7,'#41474c','van'],
    [175.53,'#e7e3db','classic'],[178.42,'#394779','hatch'],[183.08,'#b9bdbe','saloon'],
    [188.96,'#3f4446','saloon'],[192.2,'#475152','hatch'],[199.42,'#ddddce','hatch'],
    [211.63,'#e8ac45','minibus',Math.PI],[223.36,'#274c42','hatch'],[239.15,'#2c3b4b','classic']]){
    const dist=t==='minibus'||t==='van'?6.07:5.68;
    car(centre(d)-dist,-d,-A+.107+.038*Math.cos(d)+turn,c,t);
  }
  car(592.64,-154.92,A+.067,'#6b7374','hatch');
  // Eight shared paths in the source line up with the entries, not the
  // corners of eight separate houses. Keep the low gardens between them.
  for(const [k,d] of [132.52,146.99,160.41,174.89,189.12,203.27,217.56,230.9].entries()){
    const u=centre(d),a=.106;
    put('seat',u+14.52,-d-5.64,-A+a);
    put('bin',u+14.41,-d-4.01,-A+a);
    put('tree',u+6.5,-d-6.12,a,{height:7.45+k*.33,birch:k===5});
    row('bush',u+12.56,-d-5.85,u+12.05,-d-12.31,1.58);
    if(k<7)put('tree',u+4.4,-d-11.82,1.23*k,{height:5.41+(k%4),wild:false});
    if(k%2===0)put('lamp',u+7.61,-d-9.17,-A+a);
    if(k===3||k===5)put('yardTable',u+5.94,-d-8.51,.115);
  }
  for(const d of [151,156.3,168,174.54,182.74,189.9,199.03,212.9,219.6,231.7,242])
    put('tree',centre(d)-12.8,-d,d*.37,{height:d<161?14.14:5.75+1.01*Math.sin(d),width:d<161?.25:.84});
  for(const d of [155.3,219.88,228.18,244.69])
    put('tree',centre(d)-19.56,-d,.54*d,{height:11.05+3.46*Math.cos(d),width:.27});
  put('lamp',596.11,-150.88,A+.114);
  put('tree',598.68,-163.05,.1,{height:5.27});
  // The kiosk faces south towards the mouth of the lane, with a low
  // wrought-iron enclosure to its west. The pedestrian gate is opposite it.
  fence('iron',584.89,-257.95,568.31,-255.81);
  fence('iron',568.31,-255.81,567.24,-265.44);
  poly('pavers',[584.63,-258.4],[589.06,-258.96],[587.27,-271],[581.28,-271.88],[580.47,-267.5]);
  put('bin',584.08,-268.97,.1);
  put('streetName',599.78,-268.12,.1,{label:'МИЧУРИНА'});
  put('tree',586.4,-272.93,.11,{height:17.3,width:.23});
  put('tree',606.41,-269.81,.1,{height:16.82,width:.24});
  put('pole',604.86,-255.33,-A);
  for(const d of [257.7,266.47])put('bush',606.12,-d);
  // Each paved approach has its own wicket in the school railings.
  fence('schoolRail',520.67,-282.52,533.57,-283.91,{fenceWidth:.09});
  fence('schoolRail',535.84,-284.15,597.76,-290.82,{fenceWidth:.09});
  fence('schoolRail',601.89,-291.23,630.15,-294.31,{fenceWidth:.09});
  poly('pavers',[597.77,-287.91],[601.19,-288.27],[598.74,-315.02],[595.27,-314.58]);
  poly('pavers',[522.03,-296.6],[609.14,-305.99],[608.94,-309.33],[521.6,-299.8]);
  for(let k=0;k<15;k++){
    const u=518.74+k*7.61;
    if(Math.abs(u-598)>4.1)put('tree',u,-299.97-(u-538)*.105,u*.5,{height:5.52+2.01*Math.cos(u),birch:k%3===0});
  }
  put('twenty',574.32,-281.26,A+.11);
  poly('parking',[552.91,-270.12],[536.83,-268.41],[537.06,-266.45],[553.15,-268.17]);
  car(549.61,-268.692,-A+.107,'#536558','wagon');
  car(540.32,-267.714,-A+.107,'#979da1','saloon');
}


function drawLaneVan(B,F,o,q){
  const {p,box,plane}=F,{color,shape}=o,W=o.w*.5,L=o.l*.5;
  const cargo=shape==='boxVan',bus=shape==='minibus',glass='#334551',rubber='#262527';
  const cab=cargo?'#e4e3d8':color,cabW=cargo?.94:W;
  box(0,.35,0,o.w-.19,.34,o.l-.23,'#494646');
  box(0,.57,L-1.11,2*cabW,1.56,1.29,cab);
  box(0,.61,L-.39,2*cabW-.059,.59,.78,cab);
  box(0,2.088,L-1.19,2*cabW-.046,.18,1.23,cab);
  B.quad(p(-cabW+.074,1.2,L-.165),p(cabW-.074,1.2,L-.165),
    p(cabW-.07,2.095,L-.671),p(-cabW+.07,2.095,L-.671),glass,'',1);
  box(0,.51,L,2*cabW,.19,.15,'#515453');
  box(0,.756,L+.024,.92,.306,.06,'#383b3c');
  box(0,.56,-.87,o.w,cargo?2.36:1.75,o.l-1.76,color);
  if(!cargo)box(0,2.295,-.87,o.w-.111,.088,o.l-1.86,color);
  for(const d of [-1,1]){
    box(d*.687,.783,L+.009,.37,.28,.05,'#eee8ca');
    box(d*(W-.15),.731,-L-.007,.19,.61,.037,'#982e2b');
    box(d*cabW,1.25,L-1.17,.041,.75,.93,glass);
    B.tri(p(d*cabW,1.2,L-.171),p(d*cabW,2.103,L-.667),p(d*cabW,1.21,L-.71),glass,.74);
    B.rod(p(d*cabW,1.15,L-.14),p(d*cabW,2.14,L-.639),.057,cab,5);
    box(d*(cabW+.11),1.29,L-.53,.141,.35,.189,rubber);
    if(bus)for(let k=0;k<3;k++)box(d*W,1.236,-L+.641+1.23*k,.034,.799,1.17,glass);
    if(cargo)for(const y of [.72,2.846])box(d*W,y,-.87,.043,.081,o.l-1.76,'#79766b');
    else box(d*W,.811,-.84,.041,.091,o.l-1.86,rubber);
    for(const z of [-L+1.13,L-.931]){
      const x=d*(cabW-.118);
      // A rod has open ends. Cap the outward tyre and each hub layer.
      const outward=B.frame(...p(x,.386,z),F.a+d*Math.PI/2);
      for(const [w,r,h] of [[.171,.38,rubber],[.191,.238,'#87877d'],[.21,.075,'#42443f']]){
        B.rod(p(x-w,.386,z),p(x+w,.386,z),r,h,q?14:7);
        outward.disk(0,0,w+.001,r,h,.85,q?14:7);
      }
    }
    if(!cargo)box(.451*d,1.23,-L,.798,.77,.048,glass);
  }
  plane(0,.56,-L-.02,.034,cargo?2.36:1.726,'#6a665b');
  box(0,.379,-L-.026,2*W,.182,.129,'#414341');
}

function drawLaneProp(B,F,o,q){
  const {p,plane,box,post,disk}=F,{kind}=o;
  if(kind==='schoolRail'){
    const w=o.step,ink='#2e342e';
    box(-w*.5,-.35,0,.071,2.24,.071,ink);
    for(const h of [.14,1.63])box(0,h,0,w,.04,.034,ink);
    for(let i=0;i<(q>1?12:7);i++)box(((i+.5)/(q>1?12:7)-.5)*w,.12,0,.024,1.676,.024,ink);
  }else if(kind==='melonTent'){
    const green='#2c5e40';
    box(0,0,-.8,4.52,2.36,.091,green);
    for(const x of [-2.21,2.21])box(x,-.14,0,.09,2.59,1.76,green);
    box(0,2.31,0,4.58,.16,1.955,green);
    box(0,-.08,.72,4.45,.75,.134,'#9b7952');
    box(0,.62,.08,4.42,.09,1.67,'#84684a');
    plane(0,2.062,1.023,4.53,.44,'white','АРБУЗЫ',1.18);
    for(const x of [-1.57,-.62,.31,1.2,1.93])post(x,.69,.38,.31,.33,'#687643',.15);
  }else if(kind==='kvassTank'){
    box(0,.54,0,2.57,.156,1.2,'#303837');
    for(const x of [-.88,.88])B.rod(p(x,.39,-.76),p(x,.39,.76),.374,'#323332',10);
    B.rod(p(-1.3,1.22,0),p(1.3,1.22,0),.582,'#e1a533',16);
    for(const d of [-1,1])B.rod(p(d*1.3,1.22,0),p(d*1.43,1.22,0),.58,'#df9f2d',16,.071);
    post(.32,1.76,0,.228,.085,'#bf7b24');
    plane(0,1.05,.59,1.24,.398,'white','КВАС');
  }else if(kind==='yardTable'){
    for(const x of [-.74,.74])for(const z of [-.6,.6])box(x,0,z,.08,.54,.08,'#594634');
    for(const x of [-.75,.75])box(x,.47,0,.38,.081,1.91,'#b3894e');
    box(0,0,0,.4,.817,.22,'#615039');
    box(0,.79,0,.96,.091,2.06,'#9a7241');
  }else if(kind==='childrenSign'||kind==='twenty'){
    post(0,-.08,0,.042,3.21,'#adada3');
    const limit=kind==='twenty';
    plane(0,limit?1.64:2.33,.052,.928,.92,'white',limit?'bump':'children');
    if(limit){
      disk(0,2.97,.05,.391,'#bb2d25',.99,24);
      disk(0,2.97,.061,.335,'#eeeade',.99,24);
      plane(0,2.78,.075,.495,.4,'white','20');
    }
  }else return false;
  return true;
}

function drawRabochiyFace(B,F,i,L,H,bottom,q,role){
  const {p,plane,box}=F,R=L*.5;
  const red='#c73230',ivory='#f1ede4';
  if(role==='market'){
    box(0,bottom,.11,L,.41-bottom,.29,'#9a7062');
    box(0,3.51,.224,L+.27,.64,.59,red);
    if(i===1){
      box(0,.06,.24,L,7.63,.65,'#b1b8c0');
      plane(0,.52,.64,3.78,2.93,'white','door');
      plane(0,4.35,.61,3.58,2.14,'white','window5');
      plane(0,6.53,.62,L-.2,1.24,'white','ОЛИМП',1.13);
      box(0,3.45,1.1,L+.65,.79,2.185,red);
      plane(0,3.49,2.213,L+.55,.754,'white','СУПЕРМАРКЕТ',1.11);
      for(const d of [-1,1])box(d*(R-.14),-.25,1.89,.286,3.8,.286,red);
      for(let j=0;j<4;j++)box(0,j*.14,(3-j)*.169+1.11,L+1.8-j*.42,.141,3.21-j*.31,'#a39c90');
      for(const s of [-1,1])B.rod(p(s*.39,.69,3.04),p(s*.39,1.42,1.73),.035,'#c7c8bf',6);
    }else if(i===0){
      const x=-R+2.35;
      box(x,3.42,1.72,5.25,.693,3.48,red);
      plane(x,3.48,3.492,4.41,.551,'white','БАНКОМАТ 24');
      for(const d of [-1,1])box(x+d*2.35,-.3,3.14,.28,3.86,.28,red);
      plane(x,.68,.069,2.16,2.73,'white','door');
      for(let j=0;j<5;j++)box(x,j*.151,(4-j)*.18+1.08,6.04-j*.17,.154,3.96-j*.346,'#a2988c');
      plane(3.21,4.41,.077,7.4,2.9,'white','БЫТОВАЯ ТЕХНИКА • ЭЛЕКТРОНИКА',1);
      for(const t of [1.71,4.81])plane(t,1.03,.099,1.68,1.897,'white','window0');
    }else if(i===2){
      for(const x of [-6.4,-2,0,2,6.4])plane(x,1.04,.063,2.009,1.842,'white','window1');
      box(.16,4.36,.085,L*.74,3.07,.2,'#719243');
      plane(.16,5.07,.198,L*.71,1.227,'white','БЫТОВАЯ ТЕХНИКА • ЭЛЕКТРОНИКА');
      if(q)for(let j=0;j<10;j++)box(-R+(j+.5)*L/10,3.611,.536,.78,.436,.091,['#e7d09a','#9d3e2e','#d99c57'][j%3]);
    }
    return true;
  }
  if(role==='grocer'){
    const blue='#537ba2',rise=2.095;
    if(q)for(let k=0;k<29;k++)plane(0,.041+k*.127,.078,L,.018,'#a2a3a2');
    plane(0,.676,.089,L,.203,'#9cabb6');
    if(i===0||i===2){
      B.tri(p(-R,H,.024),p(R,H,.024),p(0,H+rise,.024),'#dbdedb',.85);
      for(const d of [-1,1])B.rod(p((R+.3)*d,H,.2),p(0,H+rise+.12,.2),.098,blue,5);
      if(i===0){
        plane(.24,H-.05,.16,3.48,.769,'#972a2c');
        plane(.24,H+.06,.18,1.72,.59,'white','ДОЙНА',1);
        plane(.24,3.25,.18,4.17,.528,'white','ПРОДУКТЫ КРУГЛОСУТОЧНО',1.16);
        box(R-.23,.01,.095,.46,3.75,.224,'#a45741');
        plane(-1.41,.86,.161,1.67,1.974,'white','window0');
        plane(2.33,.17,.184,1.87,2.771,'white','door');
        box(2.22,0,.51,2.63,.18,1.04,'#928573');
        box(-.02,2.32,.37,.92,.61,.65,'#deddd8');
        plane(-.02,2.32,.707,.92,.61,'white','ac');
        for(const x of [-1.58,-.91])F.post(x,.04,.72,.24,.31,'#755842',.337);
      }
    }else{
      const a=p(-R-.21,H,.43),b=p(R+.21,H,.43),c=p(R+.21,H+rise,-4.18),d=p(-R-.21,H+rise,-4.18);
      B.quad(a,b,c,d,blue,'',i===1?.93:.83);
      if(q)for(let u=-R;u<R;u+=.365)B.rod(p(u,H,.43),p(u,H+rise,-4.18),.028,'#6589a9',4);
    }
    return true;
  }
  if(role==='school'){
    if(i!==27&&i!==25)return false;
    const main=i===27,n=main?14:12;
    const left=main?-R+7:0;
    for(let j=0;j<n;j++){
      const x=(j+.5)*L/n-R;
      for(let k=0;k<(main?2:3);k++)
        plane(x,k*(main?4.25:3.18)+1.08,.08,L/n*.86,main?2.73:1.83,'white','window5');
      if(main&&j%3===0)box(x-L/n*.48,.47,.23,.805,H-.83,.514,'#e1b746');
    }
    if(main){
      box(left,.11,.91,12.58,7.81,1.94,'#d7b884');
      for(const x of [-3.6,0,3.6])plane(left+x,.51,1.91,2.16,2.59,'white','door');
      for(let j=0;j<4;j++){
        const x=left-6.29+j*3.13;
        B.quad(p(x,7.88,1.94),p(x+1.12,7.88,1.94),p(x+3.46,3.29,1.94),p(x+2.34,3.29,1.94),'#7890a3');
      }
      box(left,3.06,2.23,12.85,.245,1.81,'#7d8996');
      F.disk(left,5.85,1.975,.708,'#e8c777',.96,16);
      F.disk(left,5.85,1.993,.47,'#88a6ae',.95,16);
    }
    return true;
  }
  if(role==='east'&&i===0){
    for(let k=0;k<5;k++)plane(0,.26+k*3.07,.056,L,.047,'#a68473');
    for(const x of [-L*.26,0,L*.26])plane(x,.46,.057,.058,H-.67,'#b38b78');
    return true;
  }
  if(role==='north'&&i===1){
    plane(0,bottom,.074,L,1.06-bottom,'#b27068');
    return false;
  }
  if(role!=='south'||i===1)return false;
  const end=i===0||i===2;
  for(let k=0;k<5;k++){
    const y=.32+k*2.89;
    plane(0,y,.094,L,.081,'#8a8e8d');
    for(const t of [-1,1]){
      const x=t*(end?1.12:L*.207);
      plane(x,y+.69,.105,1.42,1.68,'white','window'+((k+i+(t===1?2:1))%5));
      if(!end){
        plane(t*(R-1.21),y+.69,.107,1.32,1.675,'white','window0');
        if(q&&k>0){
          const painted=(i+k+t)%3?'#dcdeda':'#c6c6bf';
          box(x,y-.07,.496,2.73,.941,1.17,painted,'balcony');
          box(x,y+.86,.493,2.719,1.78,1.123,'#a8b0ad');
          plane(x,y+.94,1.067,2.65,1.62,'white',(k+t+i)%4?'window5':'window6');
        }
      }
    }
    if(!end&&i>=4&&k===0){
      plane(-R+1.06,.124,.24,1.926,2.492,'white','door');
      box(-R+1.06,2.67,.8,2.61,.224,1.697,'#8f9289');
      box(-R+1.06,.013,.78,2.36,.126,1.495,'#9d9688');
      if(q)for(const d of [-1,1])box(-R+1.06+d*1.13,.124,1.49,.085,2.56,.091,'#9f9e96');
    }
  }
  plane(0,bottom,.115,L,.56-bottom,'#3b7776');
  if(i===2){
    box(0,.1,.79,5.1,3.01,1.689,'#746059');
    plane(0,.61,1.66,2.109,2.34,'white','door');
    for(let j=0;j<4;j++)box(0,j*.156,2.14-j*.127,3.614,.159,1.81-j*.231,'#99594e');
  }
  return true;
}
