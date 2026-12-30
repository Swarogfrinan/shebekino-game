'use strict';

// The shop, porch and enclosed veranda are on the *side* lane.
// The foot of the stairs is clear of the wheel tracks. Keep the two
// staggered turnoffs independent of the pedestrian crossing on Mochalina.
function detailPrichal({site,grades,stairs,model}){
  const front=streetFront(site,1442790175,1),long=streetFront(site,1442790175,2);
  model(1442790175,{prichal:true,front:1,eaves:{0:-.721,7:-.721},floorHeight:3.26,floors:1,flatRoof:true,noChimney:true,
    roof:'#476748',sill:levelFront(long,grades,9.117,-11.26,1.881,2.89)});
  raisedShop(front,stairs,front.length/2,.521,3,.966,1.764,{rails:[]});
  // Collision strips share the centre line of the railings drawn with
  // the entrance. Leave the space between them open all the way up.
  for(const d of [-1,1])front.put('titWestSolid',front.length/2+.905*d,1.421,0,
    {step:.081,fenceWidth:2.592});
  front.put('titWestSolid',front.length/2+1.411,1.654,0,{step:.42,fenceWidth:.42});
  front.rect('pavers',-.084,-.068,front.length+.545,3.319);
  long.rect('gravel',.01,.026,long.length+.491,1.214);
  const {put,car,fence,poly}=meadowSite(site);
  // There is a planted edge, with sitting room for the sign between the
  // tarmac and the planter. The spur behind the summer room is unpaved.
  for(const [u,v,h] of [[674.316,-3.069,1.014],[675.247,-2.921,.927],[676.07,-2.791,1.161],
    [677.01,-2.572,1.303],[677.973,-2.531,1.214],[678.93,-2.39,1.315],[679.72,-2.16,1.107],[680.44,-1.973,1.07],[681.396,-1.898,.791],[682.191,-1.801,.927],
    [682.81,-1.67,.88],[683.68,-1.548,1.099],[684.479,-1.459,1.39],[685.326,-1.314,1.315],[686.141,-1.223,1.322],[686.914,-1.162,1.164],[687.667,-1.101,1.237],[689.442,-1.076,.97],
    [671.762,-14.019,1.262],[672.394,-14.695,1.78],[672.694,-15.149,1.172]])
    put('bush',u,v,0,{height:h,wild:true});
  for(let j=0;j<13;j++)
    put('bush',671.65-j*.062,-13.07+j*.524,0,{height:.478+.154*Math.cos(j*2.39),wild:true});
  const blue='#375884';
  fence('svcSheet',674.977,-14.731,676.322,-19.821,{paint:blue,fenceWidth:.087});
  fence('svcSheet',676.322,-19.821,680.401,-39.27,{paint:blue,fenceWidth:.087});
  fence('svcSheet',680.401,-39.27,682.999,-57.212,{paint:blue,fenceWidth:.087});
  poly('gravel',[670.145,-15.996],[674.405,-16.587],[676.142,-20.218],[680.327,-39.178],
    [682.178,-52.941],[677.556,-53.655],[674.433,-37.145],[672.799,-28.45]);
  // Nose-to-tail along the blue fence, on the loose shoulder.
  car(674.698,-22.12,2.895,'#797b77','classic',{prichal:true});
  car(676.236,-28.624,2.956,'#d7d5c6','saloon',{prichal:true});
  car(677.625,-35.582,2.974,'#72787a','hatch',{prichal:true});
  car(679.715,-46.533,2.986,'#deded3','van',{prichal:true});
}

function paintPrichal({g,rect,circle,paint,reserve,text,vertical}){
  // Lettered by hand in the same palette as the rest of the town.
  paint('prichal',240,64,()=>{
    const brass='#edc470',rim='#c6422a',ink='#401614';
    vertical(0,0,240,64,'#3f1713','#75211f');
    rect(2,2,236,1.6,brass);rect(2,60,236,1.6,brass);
    g.save();g.translate(31,32);
    circle(0,0,19,'#9b2518');circle(0,0,17,'#f3d9aa');circle(0,0,15,ink);
    for(let i=0;i<8;i++){
      rect(-1.4,-23.3,2.8,25,rim);circle(0,-22.2,2.46,brass);
      g.rotate(Math.PI/4);
    }
    circle(0,0,7,'#bd4028');circle(0,0,4.7,'#f1deb2');g.restore();
    for(const [s,y] of [['ПИВНОЙ',24],['ПРИЧАЛ',46]]){
      text(s,121,y+1.4,24,ink,117,'Georgia');text(s,120,y,24,'#fee6a3',117,'Georgia');
    }
    text('М А Г А З И Н',120,8,7.6,'#fff0cc',83);
    g.save();g.translate(198,20);g.rotate(-.11);
    circle(21,15,10.5,'#fff2cd');circle(21,15,7,ink);
    rect(0,-1,22,32,'#f3d495');rect(2,1,18,26,'#ce651a');
    for(let j=0;j<3;j++)rect(3+j*5.7,3,3,22,'#eca72c');
    for(let j=0;j<5;j++)circle(1+j*4.8,-j%2*4,4+j%3,'#fbedd0');
    g.restore();
  },...reserve(240,64));
  paint('prichalRibbon',40,64,()=>{
    rect(0,0,40,64,'#ac312a');
    text('МЫ',20,7,8,'white',26);
    Array.from('ОТКРЫЛИСЬ').forEach((letter,j)=>text(letter,20,14+j*5.477,6.122,'#fdf2d7',14));
  },...reserve(40,64));
  paint('moPlate120',120,64,()=>{
    rect(0,0,120,64,'#e6e3d8');
    for(let j=0;j<2;j++){
      const a=3+j*2;
      g.beginPath();g.moveTo(a,a);g.lineTo(120-a,a);g.lineTo(120-a,29-j*2);
      g.bezierCurveTo(85,29-j*2,88,64-a,60,64-a);
      g.bezierCurveTo(32,64-a,35,29-j*2,a,29-j*2);
      g.fillStyle=j?'#284987':'#9e9e9d';g.fill();
    }
    text('ул. Мочалина',60,18,16,'white',101);
    text('120',60,43,21,'white',44);
  },...reserve(120,64));
}

function drawPrichalFace(B,F,i,L,H,bottom,q){
  const {p,box,plane,post}=F,r=L/2;
  const white='#e9e5d7',skirt='#766857',green='#396747',mint='#abcba1',steel='#3b4137';
  const rod=(u,y,v,x,h,z,w,c)=>B.rod(p(u,y,v),p(x,h,z),w,c,5);
  const veranda=i===0||i===6||i===7;
  const top=veranda?3.018:H+.08;
  plane(0,bottom,0,L,top-bottom,white);
  plane(0,bottom,.01,L,.432-bottom,skirt);
  const tiles=Math.ceil(L/3.188);
  for(let j=0;j<tiles;j++)plane(L*((j+.5)/tiles-.5),.413,.011,L/tiles+.003,top-.415,
    white,q?'sidings':'');
  if(!veranda){
    for(const y of [.858,2.113])plane(0,y,.024,L,.217,mint);
    box(0,.381,.036,L,.062,.123,'#d6d2c2');
    box(0,H-.158,.078,L+.181,.229,.191,'#ece8d9');
    box(0,H+.071,.091,L+.29,.113,.258,green);
  }else{
    // The veranda sits lower than the shop. A horizontal gap remains
    // above the green windbreak and a narrow white shutter on the left.
    const n=i===7?4:2;
    plane(0,1.116,.021,L,1.834,'#27352e');
    plane(0,.239,.047,L,.903,white,'fluted');
    for(let j=0;j<n;j++){
      const l=-r+L*j/n+.019,t=l+L/n-.038;
      for(let f=0;f<6;f++){
        const hem=(x,v)=>p(x,1.136+1.197*v/6,.097+.021*Math.cos(v*3)+.018*Math.sin(x*5));
        B.quad(hem(l,f),hem(t,f),hem(t,f+1),hem(l,f+1),
          j%2?'#2a604b':'#295943','',F.s*(.963+.068*Math.cos(f*3.1)));
      }
    }
    for(let j=0;j<=n;j++)post(L*(j/n-.5),.148,.057,.043,2.911,green);
    for(const y of [1.124,2.297,2.921])box(0,y,.066,L,.059,.129,green);
    box(0,2.937,.121,L+.257,.136,.268,'#2d573b');
    if(i===7){
      plane(-r+1.044,2.221,.133,1.941,.65,white,'sidings');
      B.quad(p(-r-.144,3.073,.347),p(r+.144,3.073,.347),
        p(r+.144,H+.116,-2.61),p(-r-.144,H+.116,-2.61),'#537f53','',1.092);
      box(0,3.001,.352,L+.319,.088,.148,'#467752');
      if(q)for(let x=-r;x<=r;x+=.134)rod(x,3.092,.362,x,H+.142,-2.604,.02,'#486f49');
      if(q){
        rod(-1.429,-.033,.247,-1.316,2.917,.222,.036,'#654633');
        for(let j=0;j<38;j++){
          const x=-1.316+Math.sin(j*3.87)*.497,y=.882+j*.054;
          rod(-1.316,y-.46,.209,x,y,.313,.014,'#6a5739');
          for(let m=0;m<4;m++){
            const l=x+.119*Math.sin(m*1.806),v=.346+.085*Math.cos(m*2.731),a=y-.057*m;
            B.quad(p(l-.096,a,v),p(l,a-.116,v+.007),p(l+.093,a,v),
              p(l,a+.081,v-.028),j%3?'#385231':'#657338','',.853+.062*m);
          }
        }
      }
    }
    if(i===0||i===6)B.tri(p(-r,3.028,.137),p(r,3.028,.137),p(i===0?r:-r,H+.062,.137),white,F.s);
    return;
  }
  if(i===2){
    // Green wave sheets. From across the road a strip of galvanised
    // metal is visible half way along the eaves below the low pitch.
    const edge=(x,t)=>p(x,H-.079+.719*t,.568-1.998*t);
    for(const [x,X,c] of [[-r,-3.11,green],[-3.11,-.937,'#b3b0a7'],[-.937,r,green]])
      B.quad(edge(x,0),edge(X,0),edge(X,1),edge(x,1),c,'',1.117);
    B.quad(edge(-r,1),edge(r,1),p(r,H,-9.984),p(-r,H,-9.984),'#427045','',.95);
    if(q)for(let x=-r+.02;x<r;x+=.128)
      B.rod(edge(x,0),edge(x,1),.027,x>-3.11&&x<-.937?'#a6998a':'#577554',5);
  }
  if(i===1){
    const centre=r-5.354;
    for(let j=0;j<3;j++){
      const w=10.821-j*3.389,y=H+j*.426-.034;
      box(centre,y,-.066,w,.467,.312,white);
      box(centre,y+.426,-.048,w+.091,.079,.423,green);
      if(q)for(let k=0;k<3;k++)plane(centre,y+k*.146,.096,w,.012,'#b4b1a2');
    }
    const sign=r-1.338;
    box(sign,H+.133,.136,1.844,.63,.089,'#523129');
    plane(sign,H+.161,.186,1.811,.589,'white','prichal',1.045);
    if(q)for(const d of [-1,1]){
      const x=centre+.614*d;
      rod(x,H+.81,.091,x,H+1.092,.797,.026,steel);
      rod(x,H+.599,.121,x,H+1.055,.623,.014,steel);
      box(x,H+.986,.712,.258,.107,.194,'#42443f');
      box(x,H+.964,.687,.204,.033,.178,'#d6d2b6');
      B.wire(p(x,H+.991,.176),p(centre+4.91*d,H+.119,.19),.487,.012,'#645a53',10);
    }
    box(.026,.478,.049,1.348,2.286,.103,steel);
    plane(.015,.522,.107,1.14,2.166,'#30342e','fluted');
    box(.486,1.335,.133,.035,.337,.098,'#b3a78c');
    plane(-.931,1.296,.063,.366,.791,'white','prichalRibbon');
    // Shallow arched valance between the two awnings.
    const cap=t=>p(-2.436+t*2.489,3.087+.395*Math.sin(t*Math.PI),2.884);
    for(let j=0;j<12;j++)B.tri(p(-1.198,3.065,2.884),cap(j/12),cap((j+1)/12),white,.959);
    const w=1.169;
    B.quad(p(-w,2.92,2.823),p(w,2.92,2.823),p(w,3.46,-.064),p(-w,3.46,-.064),green,'',1.062);
    box(0,2.809,2.804,2*w,.116,.107,green);
    if(q)for(let x=-w;x<=w;x+=.113)rod(x,2.951,2.823,x,3.472,-.064,.018,'#366442');
    for(const d of [-1,1]){
      const x=.905*d;
      rod(d*w,2.862,2.824,d*w,3.396,-.058,.049,green);
      for(const z of [.222,1.744,2.714])post(x,z>2?.022:.507,z,.038,z>2?.997:1.034,steel);
      for(const y of [.776,1.422,1.477]){
        rod(x,y,.131,x,y,1.744,.022,steel);
        rod(x,y,1.744,x,y-.499,2.714,.022,steel);
      }
      post(x,1.452,1.744,.041,1.551,green);
      if(q)for(let j=0;j<5;j++){
        const z=.226+j*.303;
        for(const t of [-1,1]){
          rod(x,1.063+t*.343,z,x,1.063,z+.152,.014,steel);
          rod(x,1.063,z+.152,x,1.063+t*.343,z+.303,.014,steel);
        }
      }
    }
    box(1.411,.019,1.654,.396,.647,.396,steel);
    box(1.411,.632,1.654,.445,.069,.445,'#454e41');
    box(1.411,.699,1.654,.36,.008,.36,'#1c201b');
  }else if(i===2){
    // Two pairs of barred windows, a narrow return light and the
    // wall-mounted condenser above the first pair.
    for(const [j,x,w] of [[0,-4.649,1.444],[1,-1.908,1.444],[2,2.214,.951]]){
      const base=j===2?1.041:.956,h=j===2?1.178:1.757;
      plane(x,base-.034,.054,w+.217,h+.16,'#766e5c');
      plane(x,base,.074,w,h,j===2?'#8f7658':'#768383');
      box(x,base-.119,.107,w+.31,.107,.228,white);
      if(!q)continue;
      for(const d of [-1,1])box(x+d*(w/2+.033),base-.061,.094,.084,h+.157,.122,white);
      box(x,base+h,.087,w+.197,.11,.14,white);
      const n=j===2?4:7;
      for(let t=0;t<=n;t++)box(x+(t/n-.5)*w,base,.163,.019,h,.027,steel);
      for(const y of [base+.037,base+h-.042])box(x,y,.169,w,.031,.036,steel);
      for(let t=0;t<n;t++){
        const a=x+(t/n-.5)*w,b=a+w/n;
        for(const d of [-1,1])
          rod(a,base+h*.508+d*.237,.167,b,base+h*.508-d*.237,.167,.011,steel);
      }
      if(j!==2)for(const d of [-1,1]){
        const arch=t=>p(x+d*(.047+(w*.47-.047)*t),base+h-.187+.148*Math.sin(t*5.024),.173);
        for(let t=0;t<8;t++)B.rod(arch(t/8),arch((t+1)/8),.017,steel,4);
      }
    }
    box(-4.954,2.872,.274,.94,.624,.431,'#bdbda9');
    plane(-4.954,2.884,.493,.923,.596,'white','ac');
    plane(-3.286,1.182,.048,.383,1.491,'white','prichalRibbon');
    plane(r-.723,2.625,.063,1.287,.677,'white','moPlate120');
    if(q)for(const x of [-r+.138,-5.24,.354,5.246,r-.145])
      post(x,-.084,.093,.037,H-.013,'#edecde');
    box(.051,.035,1.429,14.803,.36,.19,'#777268');
    plane(.051,.026,1.533,14.797,.361,'#857e72','brick');
    box(.051,.395,1.444,14.87,.043,.249,'#948c7b');
    for(let j=0;j<3;j++)box(r+j*.527,.039,.726,.536,.363-j*.095,1.471,'#8e8879');
    for(const x of [-r+.314,1.552,r-.22])
      for(let j=0;j<7;j++){
        const span=.464-j*.053;
        post(x,.319+j*.257,.849,span,.682,j%2?'#435535':'#344e36',.032,8);
        if(q)for(let z=0;z<6;z++){
          const a=j*3.27+z*1.047;
          B.rod(p(x,.571+j*.262,.849),p(x+span*Math.cos(a),.702+j*.251,.849+span*Math.sin(a)),
            span*.414,z%3?'#3e5a36':'#55683e',5,.025);
        }
      }
  }else if(i===3||i===4){
    for(const d of [-1,1])plane(d*.261*L,1.706,.043,1.24,.913,'white','window1');
    if(i===3)plane(0,.147,.044,1.181,2.268,'#636d5d','fluted');
  }
}
