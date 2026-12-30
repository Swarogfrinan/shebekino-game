'use strict';

// Junction with the second gravel lane to Nezhury. The wall shortens
// towards the track. The windowed end and the shed face different ways.
function detailNezhuryArch(ctx){
  const {lot,cottage,apron,panel,sheet,gate,tree,bush,path}=ctx;
  const {put,point,poly}=lot;
  const red='#a55a3b',ivory='#c6c5b7',steel='#858782';
  const face=cottage(-726,3,'arch127',red,'#908e8a',3.755,6.52,
    {shape:'gabled',ridge:0,gableColor:red,closedGable:true,continuousFront:true,floors:2,noReturns:true});
  cottage(-727,3,'barn',ivory,steel,2.573,1.271,{garage:true});
  cottage(-728,3,'barn',red,'#857870',2.623,1.234,{garage:true,shape:'gabled',ridge:0});
  face.put('titWestSolid',face.length+1.123,-6.69,Math.PI/2,{step:12.496,fenceWidth:2.245});

  // Keep the lane, the gap at the wicket and the garage ramp distinct.
  poly('gravel',[1552.602,71.231],[1563.514,72.171],[1559.932,74.19],
    [1557.179,82.016],[1554.63,81.511],[1555.567,74.043]);
  apron(1579.411,83.725,1580.972,73.617,3.586,'pavers');
  path(1560.93,75.742,1561.522,72.489,1.087);
  panel('Arch127',1561.828,75.793,1560.011,75.451,red,{fenceWidth:.42});
  panel('Arch127Wall',1576.001,78.002,1561.828,75.793,red,{n:4,fenceWidth:.29});
  panel('Arch127Wall',1560.011,75.451,1556.391,94.991,red,{side:true,n:6,fenceWidth:.293});
  gate(1556.391,94.991,1555.599,98.949,'#527599',{inset:true,rim:'#425572'});
  apron(1555.951,96.941,1553.312,96.472,3.568);
  sheet(1555.599,98.949,1552.81,111.687,'#898b86');
  panel('Arch127Wall',1576.922,83.477,1577.786,78.233,red,{n:2,low:true});
  panel('Arch127Wall',1577.786,78.233,1576.001,78.002,red,{n:1,low:true});
  panel('Arch127Wall',1581.953,78.879,1581.277,84.142,red,{n:2,low:true});
  panel('Arch127Wall',1582.878,79.052,1581.953,78.879,red,{n:1,low:true});
  for(const p of [[1559.514,79.758,1.884],[1562.764,77.243,1.101],[1564.68,78.981,1.802],
    [1568.348,78.256,1.145],[1572.933,78.821,1.379],[1574.732,80.676,1.472],
    [1555.482,108.1,2.27],[1555.205,111.396,1.864]])bush(...p);
  for(const p of [[1564.497,100.878,5.427],[1569.244,104.124,5.246],[1571.001,111.241,7.127],
    [1559.875,111.476,4.812],[1563.157,113.157,6.183],[1577.953,103.412,4.55]])tree(...p);
  put('titWestLine',1566.148,74.327,Math.PI-.104,{step:.215,fenceWidth:.204,bends:true,next:point(1609.781,78.731)});
  put('titWestLine',1609.781,78.731,Math.PI-.054,{step:.215,fenceWidth:.204,next:point(1641.185,73.299)});
}

function drawNezhuryArchFront(B,F,L,H,q,m,{window,rod,door}){
  if(m.tit!=='arch127')return false;
  const {p,box,post,plane}=F,r=L/2;
  const red=m.color,sand='#c9c6b7',milk='#e2e1d7',ocean='#446b88',tin='#999b93',dark='#5a483b';
  const half=5.66,cap=H+m.pitch,t=cap-half*m.pitch/r-.063;
  // The silicate masonry runs up into the gable. The two brick ends
  // flank the lower windows and do not have a cornice between floors.
  const n=q?4:1;
  for(let i=0;i<n;i++)
    plane(((2*i+1)/n-1)*half,.486,.025,2*half/n+.003,t-.484,sand,q?'brick':'');
  B.tri(p(0,cap-.069,.026),p(-half,t,.026),p(half,t,.026),sand,F.s);
  if(q){
    for(let i=0;i<27;i++){
      const y=t+i*.129;
      plane(0,y,.045,2*(cap-y-.082)*r/m.pitch,.014,'#bbb5a6');
    }
    for(const d of [-1,1])for(let i=0;i<9;i++)
      plane(d*half,.613+i*.668,.033,.266,.138,sand);
    const x=-7.781,w=1.926;
    for(const d of [-1,1]){
      const len=r-x*d-w-.009;
      box(x+d*(w+len/2),.388,.058,len,.086,.173,'#beb6a1');
    }
  }
  const sill=(x,y,w,h,panes)=>{
    window(x,y,w,h,milk,false,5);
    for(let i=1;i<panes;i++)
      box(x+(i/panes-.5)*w,y,.097,.055,h,.057,milk);
    if(!q)return;
    const N=Math.round((w+.452)/.167);
    for(let i=0;i<N;i++)box(x+(i-(N-1)/2)*.167,y+h+.113,.07,.159,.217,.138,i%2?red:sand);
    box(x,y+h+.321,.066,w+.541,.071,.172,red);
    box(x,y-.162,.109,w+.317,.082,.258,red);
  };
  for(const d of [-1,1])for(const y of [1.345,4.633])sill(d*2.731,y,2.156,1.574,3);
  sill(7.21,1.342,1.815,1.502,3);
  sill(-7.021,3.988,1.056,.813,2);
  sill(0,8.107,.712,1.087,1);
  // Shallow trapezoidal light under the return of the roof.
  const x0=6.305,x1=8.06,y0=4.178,top=x=>cap-m.pitch/r*x-.512;
  B.quad(p(x0,y0,.058),p(x1,y0,.058),p(x1,top(x1),.058),p(x0,top(x0),.058),'#4d6065','',F.s);
  rod(x0-.025,top(x0-.025),.092,x1+.026,top(x1+.026),.092,.057,milk);
  box((x0+x1)/2,y0-.08,.102,x1-x0+.193,.088,.174,milk);
  for(let i=0;i<=3;i++){
    const x=x0+(x1-x0)*i/3;
    box(x,y0,.077,.068,top(x)-y0,.089,milk);
  }
  door(-7.781,.017,3.546,2.379,tin,'#637fa6');
  box(-7.781,2.434,.154,3.788,.087,.433,'#9b9485');
  for(const d of [-1,1])box(-7.781+d*1.852,.014,.061,.118,2.414,.138,'#bfc4bf');
  if(q){
    const mount=B.frame(...p(-5.325,4.263,.491),F.a-.69);
    mount.disk(0,0,0,.371,'#cdcac0',.957,16);
    mount.disk(.01,-.052,.011,.221,'#b9b8b2',.904,14);
    B.rod(mount.p(0,-.331,.012),mount.p(0,-.034,.353),.023,'#717164',5);
    mount.box(0,-.064,.356,.108,.089,.092,milk);
    rod(-5.32,4,.02,-5.32,4.214,.473,.044,dark);
    // From further west, both the small dormer and the six separate
    // flues above the long eave are visible in silhouette.
    const inset=3.276,wing=B.frame(...p(-r+inset,0,-4.132),F.a-Math.PI/2);
    const y=H+inset*m.pitch/r-.281,steel='#838480';
    wing.box(0,y,-.929,1.423,1.385,1.86,'#aaa9a1','sidings');
    B.tri(wing.p(-.713,y+1.366,0),wing.p(.713,y+1.366,0),
      wing.p(0,y+1.936,0),'#cccfc9',wing.s);
    wing.plane(0,y+.142,.021,1.079,1.106,'white','window5');
    for(const x of [-.538,0,.538])wing.box(x,y+.122,.063,.071,1.133,.06,milk);
    for(const d of [-1,1])splitSlope(B,wing,0,y+1.973,d*.863,y+1.379,.218,-2.613,steel,milk,q);
    box(-4.158,H+3.582,-8.179,.953,2.066,1.964,red,'brick');
    box(-4.158,H+5.623,-8.179,1.036,.123,2.081,'#884e36');
    for(let i=0;i<6;i++)F.post(-4.159,H+5.704,-8.988+i*.311,.057,.917,steel);
  }
  // Along the lane a continuous lean-to covers a dark boarded gallery.
  const v=B.frame(...p(r,0,-6.69),F.a+Math.PI/2),wide=12.496;
  v.box(0,-.356,1.092,wide,.989,2.187,'#80543f');
  v.box(0,.621,1.106,wide,2.108,2.179,tin,'fluted');
  v.box(0,2.719,1.126,wide,.146,2.244,'#655347');
  v.box(0,2.849,1.071,wide,.958,2.149,'#705441');
  v.box(0,3.812,1.06,wide,.063,2.174,dark);
  v.plane(0,3.891,.021,wide,.127,'#665a4d');
  for(let i=0;i<4;i++){
    const x=(i/3-.5)*(wide-.147);
    v.box(x,.02,2.18,.107,3.648,.128,ocean);
    v.box(x,.523,2.173,.215,.145,.145,'#b3b0a5');
    if(i===3)continue;
    const a=x+(wide-.147)/6;
    if(i===0)v.plane(a,.698,2.201,3.619,1.958,'#727a74','sidings');
    else v.plane(a,.897,2.201,2.811,1.438,'white','window5');
  }
  v.box(0,3.678,2.226,wide+.142,.134,.139,'#777970');
  const roof=(x,z)=>v.p(x,4.167-.2*z,z);
  for(let i=0;i<(q?48:1);i++){
    const l=-(wide+.428)/2+i*(wide+.428)/(q?48:1),b=l+(wide+.428)/(q?48:1);
    B.quad(roof(l,0),roof(b,0),roof(b,2.487),roof(l,2.487),i%2?'#898b82':tin,'',.987);
  }
  box(r+1.073,.632,-.433,2.076,2.054,.077,'#716154','sidings');
  box(r+1.064,2.856,-.406,2.148,.945,.083,'#71513d','sidings');
  if(q){
    for(let i=1;i<=5;i++)v.box(0,2.836+i*.156,2.155,wide,.038,.063,dark);
    post(r+2.17,.239,-.298,.062,3.448,milk);
    rod(r+2.171,.244,-.291,r+2.172,.138,.047,.061,milk);
    for(let i=0;i<5;i++){
      const u=i*.428;
      rod(r+u,3.801,-.349,r+u,4.167-.2*u,-.349,.051,dark);
    }
    rod(r,4.145,-.31,r+2.477,3.654,-.31,.062,tin);
  }
  return true;
}

function drawNezhuryArchProp(B,F,o,q,rod,relief,k){
  const {p,box,post,plane}=F,{paint:c,step:L}=o,r=L*.5;
  const clay='#a7593c',crown='#783f2c',white='#d4cbb9',ink='#292d29',sea='#2f588a',slate='#827c6f';
  const pillar=(x,y,w,h)=>{
    box(x,y-.162,0,w,h+.152,w,c,'brick');
    box(x,y+h-.056,0,w+.047,.076,w+.04,crown);
    box(x,y+h+.021,0,w+.096,.041,w+.094,slate);
    if(!q)return;
    for(let i=1;i<Math.floor(h/.107);i+=2)
      plane(x,y+i*.107,.5*w+.007,w-.003,.016,'#84472f');
  };
  switch(k){
    case 'Arch127':{
      const R=.577,Y=2.078;
      box(0,.028,-.034,L-.449,Y,.118,sea,'fluted');
      for(const d of [-1,1])pillar(d*(R+.157),0,.323,Y+.091);
      for(const d of [-1,1])box(d*(R-.035),.025,.052,.072,2.038,.077,'#224569');
      const cap=(u,v)=>p(u,2.198+.385*(1-Math.abs(u)/r),v);
      for(const d of [-1,1]){
        B.tri(cap(0,.16),p(0,Y,.16),p(d*r,Y,.16),c,F.s);
        B.tri(cap(0,.16),cap(d*r,.16),p(d*r,Y,.16),c,F.s);
        B.quad(cap(0,.239),cap(d*r,.239),cap(d*r,-.241),cap(0,-.241),crown,'',.895);
        rod(0,2.589,.234,d*(r+.044),2.182,.234,.05,crown);
      }
      box(0,1.98,.026,1.243,.116,.277,clay);
      const n=q?13:7,point=(i,t)=>{
        const a=i*Math.PI/n;
        return p((R+t)*Math.cos(a),1.879+(.223+t)*Math.sin(a),.177+t*.11);
      };
      for(let i=0;i<n;i++){
        B.tri(p(0,1.858,.177),point(i,0),point(i+1,0),sea,F.s);
        B.quad(point(i,0),point(i+1,0),point(i+1,.148),point(i,.148),i%2?clay:'#994933','',F.s);
      }
      box(0,1.496,.104,.483,.303,.047,'#364152');
      plane(0,1.511,.136,.452,.277,'white','127',1.093);
      box(.358,.80,.149,.286,.368,.166,'#4e6970');
      box(.358,1.113,.23,.294,.048,.118,'#29546d');
      box(-.394,.922,.127,.056,.195,.093,'#313130');
      box(-.316,1.053,.174,.198,.033,.052,ink);
      const v=(a,y)=>p(.75*Math.cos(a),y,.179+.457*Math.sin(a));
      for(let j=0;j<12;j++){
        const a=j*Math.PI/12,b=a+Math.PI/12;
        B.tri(p(0,.107,.177),v(a,.107),v(b,.107),'#aba69b',1.05);
        B.quad(v(a,-.148),v(b,-.148),v(b,.107),v(a,.107),slate,'',.926);
      }
      if(q){
        for(const y of [.352,1.712]){
          box(.49,y,.109,.149,.064,.065,ink);
          post(.54,y-.052,.169,.026,.148,slate);
        }
        plane(.358,1.03,.236,.177,.024,ink);
        F.disk(.358,.865,.236,.025,'#b3b69e',.877,8);
        for(let i=1;i<=5;i++)
          plane(-R+.178*i,.232,.029,.013,1.431,'#33516a');
      }
      break;
    }

    case 'Arch127Wall':{
      const bays=o.n,w=L/bays;
      for(let i=0;i<=bays;i++){
        const x=-r+i*w,y=relief(x);
        const h=o.low?.591:o.side?1.894:1.824;
        // The tall posts at each side of the wicket belong to the arch.
        if(o.low||!(o.side?i===0:i===bays))pillar(x,y,o.low?.244:.329,h);
        if(i===bays)break;
        const b=x+w/2,t=relief(b),H=o.low?.46:o.side?.619:1.035;
        box(b,t-.203,0,w,.273,.286,slate);
        box(b,t+.059,0,w,H-.058,.225,c,'brick');
        box(b,t+H-.053,0,w,.076,.287,crown);
        if(!o.low)for(const d of [.176,.362])box(b,t+H-d,0,w,.081,.235,white);
        if(o.low)continue;
        if(o.side){
          box(b,t+H,.019,w,1.171,.053,'#979992','fluted');
          box(b,t+H+1.141,.01,w,.045,.112,'#686459');
          if(q)for(let k=1;k<11;k++)box(x+k*w/11,t+H+.016,.055,.029,1.12,.038,'#a8a99d');
          continue;
        }
        for(const v of [.076,.617])box(b,t+H+v,0,w,.039,.037,ink);
        const len=(w-.346)/5;
        for(let j=0;j<5;j++){
          const a=b+(j-2)*len,v=t+H+.083;
          post(a-len/2,v,0,.017,.577,ink);
          for(const d of [-1,1]){
            rod(a-d*len*.46,v,0,a+d*len*.46,v+.539,0,.016,ink);
            if(q===2){
              const arc=t=>[a+d*(.151+.083*Math.cos(t)),v+.268+.086*Math.sin(t),.007];
              for(let k=0;k<8;k++)rod(...arc(k*Math.PI/4),...arc((k+1)*Math.PI/4),.011,ink);
            }
          }
        }
      }
      break;
    }
    default:return false;
  }
  return true;
}

// The reverse lies against the pole, directly behind the red rim.
function drawNezhuryBends(B,F){
  const g=B.frame(...F.p(.073,0,0),F.a+Math.PI/2+.013);
  const {p,box}=g,ink='#232521';
  const face=(z,s,c)=>{
    const a=p(-.466*s,2.369-.268*s,z),b=p(.466*s,2.369-.268*s,z),h=p(0,2.369+.536*s,z);
    B.tri(a,b,h,c,g.s);
    return [a,b,h];
  };
  for(const y of [2.251,2.576])box(0,y,-.008,.141,.064,.276,'#716960');
  const front=face(.159,1,'#b3352c'),rear=face(.129,1,'#88877c');
  for(let i=0;i<3;i++){
    const j=(i+1)%3;
    B.quad(front[i],rear[i],rear[j],front[j],'#655f54','',g.s);
  }
  face(.168,.789,'#f1efe3');
  const path=[[.034,2.196],[.034,2.29],[-.098,2.366],[-.098,2.442],[.034,2.532],[.034,2.579]];
  for(let i=1;i<path.length;i++){
    const [x,y]=path[i-1],[u,v]=path[i];
    B.rod(p(x,y,.19),p(u,v,.19),.029,ink,6);
    g.disk(u,v,.197,.028,ink,.837,7);
  }
}
