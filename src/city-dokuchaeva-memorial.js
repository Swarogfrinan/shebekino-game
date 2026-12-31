'use strict';

// The node and the outline denote one memorial. The long axis of
// the court meets the last segment of the path a little off centre.
// Here x increases to the right as seen from the road, z towards it.
const dokCourt={b:-84.146,t:586.389,a:.381};
const dokCourtX=Math.sin(dokCourt.a),dokCourtZ=Math.cos(dokCourt.a);
function dokCourtPoint(x,z){
  return [dokCourt.b+x*dokCourtX+z*dokCourtZ,dokCourt.t-x*dokCourtZ+z*dokCourtX];
}

function dokCourtGrade(b,t,y,smooth){
  b-=dokCourt.b;t-=dokCourt.t;
  const x=b*dokCourtX-t*dokCourtZ,z=b*dokCourtZ+t*dokCourtX;
  const edge=smooth((10.033-Math.abs(x))/4.822)*smooth((11.031-Math.abs(z))/4.864);
  // One continuous paved area, with the transition to the natural
  // grade outside the four corners. No step across the path.
  return y+edge*(30.936-y);
}

function detailDokCourt({item,put}){
  const half=Math.PI*.5-dokCourt.a;
  const part=(type,x,z,w,d,options)=>item('Kiosk'+type,...dokCourtPoint(x,z),half,
    {step:w,fenceWidth:d,...options});
  // Flat paving is walkable. Block only actual stonework and plants.
  part('Support',-.526,-3.381,5.722,.359);
  part('Relief',1.814,-3.064,1.43,1.012);
  part('Support',.689,-2.712,.813,.926);
  part('Support',-1.866,-2.716,1.127,1.069);
  part('Support',-.675,-.207,4.432,1.356);
  part('Support',-.065,2.104,1.394,1.283);
  for(let i=-5;i<=5;i++)
    part('Screen',2.027*i,-6.539,2.027,.179,{column:i});
  for(const [x,z,height,width] of [
    [-3.994,-3.847,11.967,.514],[-2.655,-5.192,12.068,.593],
    [.759,-5.132,12.922,.573],[3.951,-3.784,10.719,.524],
    [4.23,1.477,12.497,.575],[-4.334,1.537,14.814,.612],
    [5.817,5.916,11.777,.463],[-6.175,5.111,10.962,.561],
    [-7.336,-3.965,10.228,.579],[7.914,-1.314,13.314,.607],
    [-6.631,-9.774,12.784,.588],[-2.413,-8.512,11.513,.57],
    [1.71,-8.647,13.44,.534],[6.633,-8.548,14.116,.507],
    [9.629,-5.731,12.284,.571],[-9.454,-1.444,11.651,.593]
  ])put('tree',...dokCourtPoint(x,z),x*.219,{meshSeat:true,height,width,bank:true,courtLime:true});
}

function paintDokCourt(g,q){
  g.save();
  g.translate(dokCourt.b,dokCourt.t);g.rotate(dokCourt.a-Math.PI*.5);
  g.fillStyle='#82786e';g.fillRect(-3.438,-4.58,6.789,9.182);
  let seed=21729;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  if(q){
    const swatches=['#9d8e86','#998a7e','#a18e85','#a18a77','#9a8b7e','#95857b'];
    for(let i=0;i<27;i++)for(let j=0;j<37;j++){
      g.fillStyle=swatches[Math.floor(rand()*swatches.length)];
      g.fillRect(-3.43+i*.251, -4.571+j*.248,.233,.231);
    }
    for(let i=0;i<496;i++){
      const d=(rand()-.5)*8.814;
      const x=rand()<.673?(rand()<.5?-1:1)*(3.294-1.754*rand()**3):6.556*(rand()-.5);
      g.fillStyle=['#7b583bb2','#b77b349f','#dad197c4','#d4a045a9','#57483bb6'][i%5];
      g.fillRect(x,d,.031+rand()*.067,.022+rand()*.058);
    }
  }
  g.fillStyle='#584032';g.fillRect(-2.898,-.913,4.454,1.381);
  g.fillStyle='#d3cfc0';g.fillRect(-1.043,1.301,1.956,1.677);
  if(q)for(let i=0;i<118;i++){
    g.fillStyle=i%2?'#afa590':'#eddfc9';
    g.fillRect(1.844*rand()-1.027,1.57*rand()+1.312,.13*rand(),.05);
  }
  const shade=(x,z,w,d)=>{
    for(let i=0;i<5;i++){
      g.fillStyle='#231b161c';
      g.fillRect(x-w*.5-.062*i,z-d*.5-.071*i,w+.124*i,d+.142*i);
    }
  };
  shade(-.065,2.104,1.388,1.281);
  shade(1.821,-3.039,1.634,1.067);
  shade(-.397,-3.38,5.799,.59);
  shade(-1.854,-2.716,1.172,1.023);
  shade(-.675,-.227,4.42,1.299);
  g.restore();
}

function paintDokTablets({g,rect,circle,text,paint,reserve}){
  // Depict the aluminium lettering, without generating invented names.
  paint('dokNames',448,64,()=>{
    rect(0,0,448,64,'#403d44');
    for(let i=0;i<6;i++){
      const left=i*75;
      const h=g.createLinearGradient(0,0,5,64);
      h.addColorStop(0,['#747078','#78747d','#716f75','#756e75'][i%4]);
      h.addColorStop(.52,'#534e53');h.addColorStop(1,'#514c51');
      rect(left,0,73.87,64,h);
      for(const x of [3,70])for(const y of [2.632,17.1,22.228,61.228])circle(left+x,y,.639,'#bab7b1');
      rect(left,19,74,1.374,'#37343a');
      rect(left,20,74,.481,'#989391');
    }
    text('СЛАВА ПАВШИМ',43,10,10,'#dddcd9',73);
    for(let i=0;i<5;i++){
      const u=2.1+.75*Math.sin(i),w=43+16*Math.sin(i*1.479);
      rect(211-w,4+i*2.661,2*w,u*.654,'#c6c1bb88');
    }
    for(let col=0;col<10;col++)for(let row=0;row<11;row++){
      const u=29+34.89*col,d=22+3.517*row;
      const v=12+8*Math.abs(Math.sin(.964*row+col));
      rect(u,d,1,1.564,'#b4aba2');
      rect(u+2.274,d,v,1.238,'#c5c1bb');
      rect(u+v+3,d,1.711,.988,'#bcb8b4');
      rect(u+26,d,4.981,1.26,'#d4d0c8');
    }
    // Small outline of the emblem at the foot of the wall.
    const star=(r,color)=>{
      g.fillStyle=color;g.beginPath();
      for(let i=0;i<10;i++){
        const a=i*Math.PI/5,v=i%2?r*.454:r;
        g.lineTo(14+v*Math.sin(a),41-v*Math.cos(a));
      }
      g.closePath();g.fill();
    };
    star(13,'#c7c7c0');star(10,'#7e7973');
    circle(14,41,4.665,'#bcbab2');circle(14,41,3.407,'#5f5a5a');
    rect(3.229,52,21.547,.876,'#d6d1cc');
  },...reserve(448,64));
}

function dokCourtScreen(B,f,o,q){
  const {box,plane}=f;
  box(0,-.196,0,2.025,1.955,.131,'#c3c4bd');
  box(0,-.215,0,2.037,.802,.158,'#969591');
  box(-.951,-.271,0,.117,2.083,.207,'#dddccd');
  box(0,.558,0,2.003,.067,.201,'#ccc9bb');
  box(0,1.754,0,2.035,.069,.17,'#d7d3c9');
  if(q){
    for(let j=0;j<12;j++){
      const y=.055+.144*j+(j>3?.017:0);
      for(const d of [-1,1]){
        plane(.056,y,d*(j<4?.082:.07),1.864,.022,j<4?'#727373':'#a4a39e');
        plane(.056,y+.018,d*(j<4?.084:.071),1.864,.016,j<4?'#bebeb6':'#e0e1da');
        for(let i=0;i<4;i++)plane(-.838+(j%2?.261:.079)+.457*i,y+.035,
          d*(j<4?.082:.07),.016,.098,j<4?'#818483':'#a29e94');
      }
    }
  }
}

function dokStone(B,F,q){
  const {p,box}=F;
  const W=1.44,D=1.003;
  box(0,-.103,0,W-.047,1.12,D-.054,'#514e4d');
  if(!q)return;
  // Irregular broken faces of the dark rubble on all four sides.
  for(let i=0;i<4;i++){
    const L=i%2?D:W,d=i%2?W:D;
    const g=dokFace(B,F,0,0,i*Math.PI/2);
    for(let j=0;j<4;j++){
      const n=(i%2?3:4)+(j%2),w=L/n;
      for(let k=0;k<n;k++){
        const a=j*7+k*4.371+i*1.541;
        const x=-L/2+k*w,y=.251*j;
        const l=x+(k?.035*Math.sin(a):0),r=x+w+(k<n-1?.035*Math.sin(a+4.371):0);
        const t=y+.255,b=y-.037;
        const c=['#5f5e5e','#6b6867','#676563','#625f5e','#615e60'][(j*3+k*2+i)%5];
        const pts=[[l+.071,b+.027],[r-.058,b+.009],[r,b+.061],[r-.021,t-.049],
          [r-.079,t],[l+.069,t-.011],[l,t-.056],[l+.01,b+.088]];
        const point=([x,y])=>g.p(x,y,d/2+.011);
        const face=g.p((l+r)*.5,b+.149,d/2+.036+.027*Math.abs(Math.sin(a)));
        for(let m=0;m<8;m++)B.tri(point(pts[m]),point(pts[(m+1)%8]),face,c,
          [.801,.832,.904,1.081,1.153,1.053,.925,.824][m]);
      }
    }
  }
}

// Layered folds form the projecting wings on either side of the
// helmet. Each profile is [x, bottom, lower fold, ridge, top, depth].
// Keep the full silhouette at distance, even when the head is simplified.
function dokCourtRelief(B,F,q){
  const {p}=F;
  const profiles=[
    [-2.311,1.329,1.462,1.643,1.657,.292],
    [-2.177,1.368,1.488,1.885,1.935,.273],
    [-2.051,1.372,1.519,1.931,1.972,.25],
    [-1.742,1.364,1.512,2.127,2.242,.29],
    [-1.425,1.327,1.493,2.096,2.218,.321],
    [-1.112,1.283,1.4,1.962,2.193,.368],
    [-.837,1.173,1.244,1.785,2.187,.435],
    [-.703,.978,1.168,1.619,2.221,.501],
    [-.272,.953,1.113,1.398,2.293,.521],
    [.114,.961,1.099,1.344,2.307,.538],
    [.506,1.003,1.157,1.438,2.198,.455],
    [.746,1.017,1.219,1.574,2.189,.407],
    [.919,1.08,1.252,1.663,2.132,.311],
    [1.046,1.183,1.348,1.687,1.836,.303],
    [1.275,1.201,1.308,1.596,1.852,.348],
    [1.441,1.223,1.297,1.523,1.779,.262],
    [1.554,1.32,1.342,1.395,1.43,.528]
  ];
  const rings=profiles.map(([x,b,f,r,t,z],i)=>{
    const l=i<8,m=Math.min(1,Math.abs(x-.108)*.91);
    return [
      p(x,b,-.356),p(x,b+.021,z),p(x,f,z+.077),p(x,f+.043,z+.194),
      p(x,f+.079,z+.148),p(x,f*.53+r*.47,z+.111),
      p(x,r-.042,z+.088),p(x,r,z+.103+m*.134),
      p(x,r+.019,z-.017),p(x,r*.594+t*.406,z-.039+(l?0:.092)),
      p(x,t-.032,z+.07),p(x,t,z-.053),p(x,t-.033,-.308)
    ];
  });
  const face=['#655f57','#8e8a84','#aaa59c','#c7c3bb','#bcb7af','#b0ada7',
    '#d0cdc2','#8e8a84','#adaaa3','#b7b3a9','#d0cdc1','#c4c0b9','#89857f'];
  const light=[.67,.88,.929,1.153,1.09,1,.957,.704,.923,1.023,1.123,1.072,.793];
  for(let i=1;i<profiles.length;i++){
    const a=rings[i-1],b=rings[i];
    for(let j=0;j<a.length;j++){
      const k=(j+1)%a.length;
      B.quad(a[j],b[j],b[k],a[k],face[j],'',light[j]*(.959+.038*Math.cos(i*.727)));
    }
  }
  for(const r of [rings[0],rings.at(-1)])
    for(let i=1;i<r.length-1;i++)B.tri(r[0],r[i],r[i+1],'#a7a49f',.859);
  if(q){
    // Slender raised lines catch the light along the left return.
    for(let j=0;j<3;j++)for(let i=4;i<=8;i++){
      const pt=n=>{
        const [x,b,l,r,t,d]=profiles[n];
        return p(x,l+.09+(t-l)*(.316+.114*j),d+.139-j*.023);
      };
      B.rod(pt(i-1),pt(i),.013,'#c4bfb4',5,.009);
    }
  }
  dokCourtHead(B,dokFace(B,F,-.159,.548,-.306),q);
}

function dokCourtHead(B,F,q){
  const {p}=F;
  const pale='#c6c2b9',granite='#b7b3ac',cool='#a29e96';
  const n=q?18:9;
  const shape=(rows,colours)=>{
    const layers=rows.map(([y,w,r,z,k=0])=>{
      const nodes=[];
      for(let j=0;j<n;j++){
        const a=2*Math.PI*j/n,d=Math.cos(a);
        nodes.push(p(w*Math.sin(a),y+k*d,z+r*d));
      }
      return nodes;
    });
    for(let i=1;i<layers.length;i++)for(let j=0;j<n;j++){
      const m=(j+1)%n,a=layers[i-1],b=layers[i],v=(j+.5)*Math.PI*2/n;
      B.quad(a[j],a[m],b[m],b[j],colours[i-1],'',.949+.079*Math.cos(v+.856));
    }
  };
  // Strong planes under the brow, projected jaw and the pitched lip
  // of the helmet. The back is embedded in the stone, not a hollow mask.
  shape([[1.511,.114,.092,.225],[1.566,.166,.202,.163,-.015],
    [1.672,.239,.237,.101,-.019],[1.855,.311,.284,.064,.034],
    [1.971,.328,.307,.041,.013],[2.074,.322,.269,.032,-.036],
    [2.15,.332,.352,.018,-.042],[2.322,.337,.33,.019,.016]],
    ['#908b84',granite,'#bdb9b2',pale,'#b4b1aa','#95928c',granite]);
  shape([[2.069,.336,.333,.029,.052],[2.11,.47,.497,.026,.067],
    [2.147,.481,.523,.029,.074],[2.188,.427,.416,.011,.068],
    [2.415,.419,.415,0,.025],[2.552,.368,.376,0,.018],
    [2.659,.254,.258,.003,.012],[2.705,.127,.122,0],[2.715,0,0,0]],
    ['#7a766f','#b0ada7','#cdc9bf',granite,pale,'#cac5bc','#d5d0c6','#c7c2b8']);
  // Outline incised on the helmet. Project each vertex onto the dome.
  const star=i=>{
    const a=i*Math.PI/5,r=i%2?.085:.189;
    const x=r*Math.sin(a),y=2.411+r*Math.cos(a);
    const shell=.423-.219*Math.max(0,y-2.423)-.713*Math.max(0,y-2.57);
    return p(x,y,.021+Math.sqrt(shell*shell-x*x));
  };
  for(let i=0;i<10;i++)B.rod(star(i),star(i+1),.0123,'#9b4440',5);
  if(!q)return;
  for(const s of [-1,1]){
    const pt=(x,y,z)=>p(s*x,y,z);
    const inner=pt(.036,2.05,.389),out=pt(.274,2.079,.246);
    B.tri(inner,out,pt(.123,2.126,.357),granite,1.036);
    B.tri(inner,pt(.123,2.126,.357),pt(0,2.136,.334),granite,1.087);
    B.tri(inner,out,pt(.116,2.008,.303),cool,.712);
    B.tri(pt(.063,1.998,.316),pt(.162,1.978,.294),out,granite,1.034);
    B.tri(pt(.063,1.998,.343),pt(.151,2.028,.324),pt(.234,2.018,.268),'#69655f',.649);
    B.tri(pt(.063,1.998,.343),pt(.16,1.996,.321),pt(.234,2.018,.268),cool,.711);
    B.tri(pt(.073,1.879,.342),pt(.123,1.96,.331),pt(.278,1.951,.192),pale,.933);
    B.tri(pt(.077,1.871,.344),pt(.268,1.946,.206),pt(.174,1.767,.274),cool,.957);
    B.tri(pt(.109,1.745,.314),pt(.172,1.764,.272),pt(.079,1.87,.351),pale,.987);
    B.tri(pt(.012,2.077,.38),pt(.086,1.868,.342),pt(.068,1.894,.389),cool,.89);
    B.tri(pt(0,2.078,.387),pt(.088,1.879,.363),pt(0,1.869,.462),granite,s>0?.901:1.074);
    B.tri(pt(.083,1.877,.371),pt(0,1.869,.462),pt(0,1.827,.358),cool,.716);
    B.tri(pt(0,1.742,.371),pt(.036,1.762,.363),pt(.14,1.715,.302),'#ada9a1',.883);
    B.tri(pt(0,1.74,.371),pt(.136,1.715,.306),pt(0,1.713,.367),cool,.699);
    B.tri(pt(0,1.711,.371),pt(.134,1.716,.307),pt(0,1.672,.36),pale,1.027);
    B.tri(pt(.096,1.579,.339),pt(.186,1.677,.268),pt(.296,1.849,.182),cool,1.043);
    B.rod(pt(.31,1.826,.058),pt(.361,1.998,.06),.033,'#b8b2a7',6,.052);
    B.rod(pt(.326,1.868,.089),pt(.361,1.956,.097),.014,'#7f7970',5,.021);
  }
}

function dokCourtStar(B,F,q){
  const {p,box,post}=F;
  const w=.642,d=.589;
  box(0,-.071,0,1.411,.251,1.318,'#676361');
  box(0,.172,0,1.389,.042,1.292,'#827c79');
  // Folded metal star with the five rays lifted to a circular hub.
  const pt=(i,r,h)=>{
    const a=2*Math.PI*i/10;
    return p(r*Math.sin(a),h,r*Math.cos(a));
  };
  for(let i=0;i<10;i++){
    const a=pt(i,.081,.382),b=pt(i+1,.081,.382);
    const edge=j=>pt(j,j%2?.209:.489,j%2?.251:.228);
    const u=edge(i),v=edge(i+1);
    const light=[.989,1.129,.873,.963,.723,.843,.919,1.123,.849,1.066][i];
    B.tri(u,v,a,'#817870',light);
    B.tri(v,b,a,'#8e867c',light*.98);
    B.quad(u,v,pt(i+1,i%2?.489:.209,.204),pt(i,i%2?.209:.489,.204),'#524e4b','',.781);
  }
  post(0,.377,0,.081,.029,'#544b43',.081,12);
  post(0,.402,0,.064,.006,'#302d2d',.062,12);
  for(let i=0;i<12;i++){
    const ring=j=>pt(j*10/12,.066,.408);
    B.tri(p(0,.408,0),ring(i),ring(i+1),'#222124',.839);
  }
  const corners=[[-w,-d],[w,-d],[w,d],[-w,d],[-w,-d]];
  for(let i=0;i<4;i++){
    const [x,z]=corners[i],[X,Z]=corners[i+1];
    post(x,.205,z,.027,.175,'#38383a',.017);
    post(x,.371,z,.032,.037,'#85827c',.015);
    const pos=(u,h=0,v=0)=>p(x+u*(X-x)+(X===x?v:0),
      .37-.351*u*(1-u)+h,z+u*(Z-z)+(Z===z?v:0));
    const n=q>1?24:7;
    for(let j=0;j<n;j++){
      if(q>1){
        const m=(j+.5)/n;
        const pt=(u,r)=>pos(m+u/n,j%2?0:r,j%2?r:0);
        const ring=[pt(-.64,0),pt(-.323,.014),pt(.336,.014),pt(.64,0),pt(.336,-.014),pt(-.323,-.014)];
        for(let l=0;l<6;l++)B.rod(ring[l],ring[(l+1)%6],.0068,l<3?'#5e5e5f':'#373739',4);
      }else B.rod(pos(j/n),pos((j+1)/n),.013,'#454346',4);
    }
  }
}

function dokCourtFlowers(B,f,q){
  const {p,box}=f;
  box(-.677,-.008,-.207,4.421,.032,1.391,'#513f2c');
  let seed=105128;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  if(!q){
    box(-.677,.022,-.207,4.36,.196,1.374,'#72713a');
    return;
  }
  for(let i=0;i<(q>1?126:54);i++){
    const x=-2.804+rand()*4.258,z=-.846+rand()*1.239,h=.185+rand()*.173;
    const c=['#787b3e','#85934c','#999e57','#837f44','#6d773c'][(rand()*5)|0];
    const a=rand()*6.28,n=q>1?8:5;
    for(let j=0;j<n;j++){
      const v=a+j*6.28/n,l=.093+rand()*.185;
      const at=(d,u,r=0)=>p(x+d*Math.cos(v)-r*Math.sin(v),u,z+d*Math.sin(v)+r*Math.cos(v));
      const tip=at(l,h*(.665+rand()*.479)),mid=at(l*.62,h*.681);
      for(const s of [-1,1]){
        const side=at(l*.52,h*.517,s*.056);
        B.quad(at(0,.018),side,tip,mid,c,'',s>0?1.09:.817);
      }
    }
  }
  // Two wreaths leaning against the rough return of the stone.
  for(const s of [-1,1]){
    const pt=(a,r=1,h=0)=>{
      const v=.5+.452*r*Math.sin(a);
      return p(.531+s*.181+.274*r*Math.cos(a)+v*.148,v,-2.253-.742*v+h+s*.117);
    };
    for(let i=0;i<24;i++){
      const a=i/12*Math.PI,b=(i+1)/12*Math.PI;
      B.rod(pt(a),pt(b),.085,'#293527',6);
      if(q>1)for(let j=0;j<4;j++){
        const d=a+j*.063;
        B.tri(pt(d,1.414),pt(d+.12,.677),pt(d+.085,1.124,.131),'#414833',j%2?.834:1.074);
      }
      const c=s>0?['#a33d3a','#e8d8ae','#e4c378']:['#893541','#d08374','#b26d37'];
      B.rod(pt(a,1,.04),pt(b,1,.092),.048,c[i%3],6,.061);
    }
    B.quad(pt(1.11,1.186,.127),pt(1.497,1.12,.121),
      pt(4.197,1.319,.127),pt(4.537,1.162,.138),'#383136','',.817);
  }
}

function drawDokCourt(B,relief,q){
  const F=dokFace(B,relief,-1.814,3.064);
  const {p,plane,box}=F;
  const dark='#403d41';
  box(-.526,-.094,-3.381,5.722,1.204,.359,dark);
  box(-.526,1.11,-3.381,5.743,.036,.381,'#706c6a');
  if(q){
    plane(-1.164,.087,-3.196,4.412,1.036,'white','dokNames',1.004);
    for(const x of [-3.388,-2.631,-1.895,-1.158,-.421,.316,1.053,1.79])
      box(x,.016,-3.189,.012,1.101,.012,'#373739');
  }
  // Inclined plaque in front of the vertical wall.
  box(-1.866,-.061,-2.716,1.028,.393,.974,'#514b4c');
  const corners=[[-2.441,-2.146],[-2.441,-3.255],[-1.291,-3.255],[-1.291,-2.146]];
  const pt=(i,d)=>p(corners[i][0],.393+d-(corners[i][1]+2.146)*.163,corners[i][1]);
  B.quad(pt(0,0),pt(1,0),pt(2,0),pt(3,0),'#686568','',1.038);
  for(let i=0;i<4;i++){
    const j=(i+1)%4;
    B.quad(pt(i,-.102),pt(j,-.102),pt(j,0),pt(i,0),dark,'',.936);
  }
  if(q)drawDokCourtJoints(B,F,q);
  dokCourtFlowers(B,F,q);
  dokStone(B,relief,q);
  dokCourtRelief(B,relief,q);
  dokCourtStar(B,dokFace(B,F,-.065,2.104),q);
}

// The canopy over the court is closer to the player than most street
// trees. Fork the trunk below the crown, then grow each spray from a
// different point of the fork so it remains connected in side view.
function drawDokCourtLime(B,F,h,seed,q){
  const {p}=F;
  const r=h*(.0119+.00068*(seed%4)),bend=(seed%11-5)*.177;
  const bark=['#665444','#5f4e3e','#534534'][seed%3];
  const base=(t,x=0,z=0)=>p(bend*t*.79+x,h*t,-.53*bend*t+z);
  const a=1/h;
  const split=.161+(seed%15)*.004;
  const knots=[[-.023,1.31],[.034,1.074],[a,.96],[split,.793],[.463,.665],[.749,.417],[.927,.143]];
  for(let i=1;i<knots.length;i++){
    const [u,w]=knots[i-1],[v,t]=knots[i];
    B.rod(base(u),base(v),r*w,i<3?'#e1ddce':bark,q?8:5,t*r);
  }
  if(q){
    for(let i=0;i<8;i++){
      const b=i*.785398+seed,c=b+.785398;
      const pt=(A,v,u)=>base(v,r*u*Math.cos(A),r*u*Math.sin(A));
      B.tri(pt(b,a*.93,1.047),pt(c,a*.93,1.027),pt(c-.38,a*(1.119+.12*Math.sin(seed+i)),.95),
        '#ddd7c3',.821);
      if(i%2===0)B.rod(base(.013),pt(c,-.011,2.095),r*.461,'#706455',5,r*.192);
    }
  }
  const n=q>1?12:q?8:5;
  const leaf=['#bc8442','#dcc886','#b7b671','#ceb875','#9f9e71','#b0aa63','#b8a162'];
  for(let i=0;i<n;i++){
    const t=i/n,b=split+.599*t;
    const ang=2.4*i+seed*.713,c=Math.cos(ang),s=Math.sin(ang);
    const length=h*(.139+.031*Math.cos(seed+.697*i))*(1-.547*t*t);
    const elbow=base(b+.069,.435*length*c,.427*length*s);
    const v=b+.152+.051*Math.sin(seed*.41+i*1.516);
    const tip=base(v,length*c,length*s);
    B.rod(base(b),elbow,r*(.49-.157*t),bark,q?6:4,r*.292);
    B.rod(elbow,tip,r*.293,bark,q?5:3,r*.101);
    const a=ang+.512;
    const roof=base(v+.091,1.193*length*Math.cos(a),1.186*length*Math.sin(a));
    if(q){
      B.rod(elbow,roof,r*.175,bark,4,.013);
      const side=base(v+.046,.823*length*Math.cos(a-.951),.817*length*Math.sin(a-.951));
      B.rod(elbow,side,r*.192,bark,5,.021);
      if(q>1)B.tree(10,side[0],side[1]-.041*h,side[2],.173*h,a+1.353,leaf[(seed+i)%7],1.164);
    }
    const size=h*(.331+.066*Math.sin(ang))*(q?1:1.291);
    B.tree(10,tip[0],tip[1]-.144*size,tip[2],size,ang,leaf[(seed+i)%7],1.122);
    B.tree(10,roof[0],roof[1]-.298*size,roof[2],size*.889,a+1.257,leaf[(seed*3+i)%7],1.281);
  }
}

// Flush joints retain the square pattern at eye level. Their geometry
// follows the level court rather than the fall of the surrounding verge.
function drawDokCourtJoints(B,F,q){
  const {p}=F;
  const seam=(x,z,X,Z,w,c)=>{
    const dx=X===x?w:0,dz=Z===z?w:0;
    B.quad(p(x-dx,.008,z-dz),p(X-dx,.008,Z-dz),p(X+dx,.008,Z+dz),p(x+dx,.008,z+dz),c,'',.936);
  };
  for(let i=0;i<=27;i++){
    const x=-3.428+i*.251;
    if(Math.abs(x)<.969){
      seam(x,-4.571,x,1.296,.005,'#74675e');
      seam(x,2.973,x,4.59,.005,'#74675e');
    }else seam(x,-4.571,x,4.59,.005,'#74675e');
  }
  for(let i=0;i<=37;i++){
    const z=-4.571+i*.24759;
    if(z>1.3&&z<2.978){
      seam(-3.419,z,-1.035,z,.006,'#71665e');
      seam(.913,z,3.349,z,.006,'#71665e');
    }else seam(-3.419,z,3.349,z,.006,'#71665e');
  }
  if(q<2)return;
  // Windrows along the outside edge and around the base of each slab.
  let seed=81237;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  for(let i=0;i<597;i++){
    const dx=rand()<.5?-1:1;
    const x=dx*(i%3?3.421-rand()**2*1.085:rand()*3.344);
    const z=i%3?9.13*rand()-4.54:i%2?-.918-rand()**2*.619:4.584-8.482*rand();
    const rad=.017+rand()*.046,a=rand()*6.28,c=Math.cos(a),s=Math.sin(a);
    const pt=(u,v,h)=>p(x+rad*(u*c+v*s),.012+rad*h,z+rad*(u*s-v*c));
    const col=['#c79049','#724334','#af8d3f','#845327','#c4ac67','#968357'][i%6];
    B.tri(pt(-1,0,.066),pt(.177,.571,.214),pt(1,0,.071),col,.947);
    B.tri(pt(-1,0,.066),pt(.234,-.394,.032),pt(1,0,.071),col,1.123);
  }
}
