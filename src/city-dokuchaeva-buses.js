'use strict';

// Northbound on Dokuchaeva. Positive b is on the forest side.
// Blend the turn-off into the slope under the pines. The bus area is a
// separate apron with a slight outward fall, not a row on the pavement.
function dokStopGrade(b,t,u,d,level,h,a,verge,sample,smooth){
  if(u>0){
    const access=530.117+.25894*(b+31.465);
    const middle=sample(dokRoad,530.117)-.043+.03134*Math.max(0,d-1.738);
    const foot=smooth((10.42-Math.abs(t-access))/6.944)*smooth(d/2.334);
    level+=foot*(middle-level);
    if(t>540){
      const cover=smooth((t-540)/25)*smooth((629-t)/25);
      const floor=verge+.0049*Math.max(0,d-1.574)-.031*smooth((d-14)/6.814);
      const field=1-smooth((d-21)/12.012);
      level+=cover*field*(floor-level);
      level+=cover*smooth((d-22)/12)*(1-foot)*(h-level);
    }
  }else if(d>0){
    // Flatten the dirt lay-by for the two buses opposite the turning
    // circle, then resume the fall to the path and the war memorial.
    const blend=smooth((t-557)/22)*smooth((629-t)/20);
    const slope=sample(dokBack,t)-a+.11;
    const floor=verge-.024*smooth(d/1.917)+.008*Math.max(0,d-2.14)
      +slope*smooth((d-4.052)/30.091);
    level+=blend*smooth((d-.147)/1.517)*smooth((39-d)/8.271)*(floor-level);
    // Opposite the bend a narrow service road descends eastwards.
    const access=559.14-.18162*(b+30.51);
    const k=smooth((7.241-Math.abs(t-access))/4.787)*smooth((d-.718)/3.864);
    const drive=sample(dokRoad,559.14)-.091-.0415*(d-3.024);
    level+=k*smooth((44-d)/9.311)*(drive-level);
  }
  return level;
}

const dokStopPoles=[[-25.793,486.328],[-24.889,516.175],[-25.091,535.538],
  [-24.948,565.661],[-23.594,609.733],[-23.31,643.09],
  [-22.64,673.7],[-21.688,706.33]];

function detailDokBuses({put,car,point},{item,panel,model}){
  let seed=932433;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const half=Math.PI*.5;
  for(const id of [-980,-981,-982])model(id,{dokStop:true,floors:id===-981?2:1});
  for(let i=0;i<dokStopPoles.length;i++){
    const [b,t]=dokStopPoles[i];
    put('spanBayLamp',b,t,i===1?.176:-.022,{step:.201,fenceWidth:.216,
      dokStopLamp:i+1,
      next:dokStopPoles[i+1]?point(...dokStopPoles[i+1]):null,meshSeat:true});
  }
  item('StopDrop',-43.065,534.021,half-.078,{step:.207,fenceWidth:.207});
  item('StopSign',-25.602,537.278,-.081,{step:.061,fenceWidth:.061});
  item('StopYield',-22.419,526.618,-half-.261,{step:.068,fenceWidth:.066});
  for(const [b,t]of [[-37.195,527.715],[-25.472,555.904]])
    item('StopPeg',b,t,.043,{step:.103,fenceWidth:.109});
  item('StopShelter',-24.409,558.652,-half-.019,{step:3.654,fenceWidth:1.886});
  item('StopSkip',-20.819,566.067,-half+.169,{step:3.737,fenceWidth:1.879});
  // The white roof is just visible over the mustard relief panels.
  car(-47.113,506.771,half+.071,'#dbdacf','van',{dokYard:true});
  // Compare adjacent views. Omit the bus in the through lane, whose
  // position changes relative to the pole and the flats.
  for(const [i,[b,t,a,c,stripe]] of [
    [-10.15,589.614,-half-.218,'#e7e2ca','#247a78'],
    [-10.309,593.119,-half-.04,'#e5e3d6','#366d9b'],
    [-10.173,596.799,-half+.214,'#efe7dc','#a33b2f'],
    [-37.251,591.72,.032,'#e8e7d9','#3a8443'],
    [-36.563,602.446,.044,'#97b481','#8bb673']
  ].entries())car(b,t,a,c,'bus41',{
    dokBus:i+1,stripe,h:i===4?2.894:i===1?2.966:3.187,
    axles:i===4?[-1.752,2.184]:[-1.963,1.657]
  });
  car(-23.189,583.869,Math.PI+.054,'#284533','classic',{l:4.181,w:1.651,h:1.495,dokEstate:true});
  const tree=(b,t,height,style)=>put('tree',b,t,rand()*6.28,
    {height,wild:true,bank:true,meshSeat:true,...style});
  const bush=(b,t,height)=>put('bush',b,t,rand()*6.28,
    {height,wild:true,bor:true,pineLane:true,meshSeat:true});
  for(const [b,t,h,white,birch]of [
    [-39.994,514.942,10.122,1],[-38.721,521.131,13.933,1],
    [-38.963,524.082,9.968],[-40.538,531.81,10.481,1],
    [-37.108,536.635,9.537],[-36.625,545.938,11.917],
    [-37.041,550.476,11.826,1],[-37.112,555.418,13.793,1],
    [-38.957,567.651,12.516,1,1],[-36.891,568.494,14.861,1],
    [-37.874,574.355,12.746],[-39.33,580.52,13.541],
    [-40.911,585.191,10.453,1],[-42.873,590.911,11.644,1],
    [-42.089,599.617,12.784,1],[-42.494,604.527,11.586,1]
  ])tree(b,t,h,{lean:rand()*1.97-.88,white,birch});
  // The understory is open. Keep the two foot trails and the drive clear.
  for(let i=0;i<14;i++){
    const t=521.453+i*5.146;
    for(let n=0;n<6;n++){
      const b=-43.702-n*5.112-rand()*3.075,z=t-1.848+rand()*3.904;
      if(Math.abs(z-559.14+.18162*(b+30.51))<3.079||n===4&&z<526.41||
        n===0&&z>543&&z<556||n===1&&z>548&&z<567||
        Math.abs(b+35.017+.397*(z-549.3))<1.225||
        z>582.9&&n>=2||i%4===0&&n>1)continue;
      tree(b,z,9.03+rand()*5.097,{birch:i%6===4&&n<3,lean:rand()*2.68-1.279,white:i%2===1&&n<2});
      if((n+i)%6===1)bush(b-.744,z+1.777,1.725+rand()*1.629);
    }
  }
  // No pine trunks across the lane, the cut through the forest or
  // the stepped flare where the buses swing in.
  for(let i=0;i<29;i++){
    const t=509.37+i*3.419;
    for(let n=0;n<6;n++){
      const b=-22.368+n*4.932+rand()*2.061,z=t-1.816+rand()*3.776;
      const foot=z<553.27?2.066-(z-538.798)*.441:
        z<568.03?-4.35-(z-553.27)*.269:z<579.01?-8.32-(z-568.03)*.069:
        z<592.16?-9.08-(z-579.01)*.033:-9.52-(z-592.16)*.234;
      if(Math.abs(z-530.117-.25894*(b+31.465))<4.326||
        z>532&&Math.abs(b-foot)<1.583||
        n===0&&z>555.93&&z<567.641||
        z>562.089&&b<Math.min(-1.238,-23+(z-562.089)*1.243))continue;
      tree(b,z,12.917+rand()*6.813,{pine:n>0||i%7!==2,bank:false,bor:true,lean:rand()*1.19-.594});
      if((i+n)%8===4&&z<559)bush(b+.545,z+(z<542&&z>536?1.686:-1.315),1.552+rand()*1.436);
    }
    if(t<566&&Math.abs(t-530.1)>5&&Math.abs(t-558.65)>3)
      put('titWestShishWeeds',...dokAxis(t,7.23),-half-.032,
        {step:3.795,depth:1.433,height:.135+rand()*.366,skipBlock:true,meshSeat:true});
  }
  for(const [b,t] of [[-40.579,516.584],[-41.591,517.477],[-41.276,519.038],
    [-39.14,520.836],[-44.827,520.834],[-48.144,522.226],[-59.129,527.398],
    [-44.321,532.831],[-45.863,541.899],[-41.916,570.755],[-39.722,575.462],
    [-16.239,555.163],[-16.526,557.488],[-18.248,561.792],[-17.032,562.942]]){
    bush(b,t,1.328+rand()*1.436);
  }
  // Low deciduous thickets among the pines leave a walkable strip
  // beyond the buses. Keep the centre of the grove visible between them.
  for(const [b,t,k]of [[-1.812,584.22,1],[.788,578.293],[-1.935,591.165,1],
    [.867,594.141],[-2.228,598.801,1],[-5.112,605.374],[.096,587.316],
    [-12.045,564.239,1],[1.082,562.226],[6.803,585.951,1],[8.53,600.668]]){
    tree(b,t,k?11.39+rand()*2.832:15.527+rand()*3.289,
      {bank:false,pine:!k,bor:true,lean:rand()*3.946-2.067});
  }
  for(const [x,z,n]of [[-.783,581.613,6],[1.163,600.737,4],[4.694,566.393,7],
    [-14.954,566.488,6],[7.841,578.151,9]]){
    for(let i=0;i<n;i++)
      bush(x+.81*Math.sin(i*2.15),z+i*1.314,1.365+rand()*1.414);
  }
  for(let i=0;i<8;i++){
    const b=-44.641-.437*i;
    bush(b,596.211+2.036*i+rand()*.327,.851+rand()*.624);
  }
  panel('silver',-42.086,518.941,-49.223,518.824,3,1.785);
  panel('plain',-51.461,518.778,-60.451,518.896,4,1.734);
}

// Trim corners in the local window plane. This keeps the seals and the
// curtain hem on a single surface even on a sloping lay-by.
function dokLight(B,f,x,y,z,w,h,r,c,l=f.s){
  const u=w*.5,pt=(a,b)=>f.p(x+a,y+b,z);
  const pts=[pt(-u+r,0),pt(u-r,0),pt(u,r),pt(u,h-r),pt(u-r,h),
    pt(-u+r,h),pt(-u,h-r),pt(-u,r)];
  for(let i=1;i<7;i++)B.tri(pts[0],pts[i],pts[i+1],c,l);
}

function drawDokBus(B,F,o,q){
  if(o.dokBus===5)return drawDokShuttle(B,F,o,q);
  const {p,box}=F,typ=o.dokBus,paint=o.color,stripe=o.stripe;
  const gas=typ!==2;
  const rubber='#202424',metal='#888d8a',cream='#e7e4d4',black='#161d22';
  const blue=typ===1||typ===3,curtain=['','#506263','#43577b','#a78273','#c6978a','','#5088a8'][typ];
  const front=B.frame(...p(0,0,3.456),F.a);
  const rear=B.frame(...p(0,0,-3.456),F.a+Math.PI);
  const wall=s=>B.frame(...p(s*1.194,0),F.a+s*Math.PI/2);
  // Pressed roof and quarter panels. The lower edge follows the wheel
  // openings, leaving both sets of tyres outside the longitudinal rails.
  roadTyres(B,F,o,q,o.axles,.419,.18);
  box(0,.333,0,1.624,.781,6.848,'#383532');
  const corner=(y,w,l,r)=>[[w-r,l],[-w+r,l],[-w,l-r],[-w,-l+r],
    [-w+r,-l],[w-r,-l],[w,-l+r],[w,l-r]].map(([x,z])=>p(x,y,z));
  const ring=(a,b,c,light)=>{
    for(let i=0;i<8;i++){
      const n=(i+1)%8;
      B.quad(a[i],a[n],b[n],b[i],c,'',light?.[i]??[front.s,.836,wall(-1).s,.754,rear.s,.812,wall(1).s,.77][i]);
    }
  };
  const top=(l,y,w,r,c)=>{const a=corner(y,w,l,r);
    for(let i=1;i<7;i++)B.tri(a[0],a[i],a[i+1],c,1.014)};
  const sill=corner(.885,1.193,3.455,.151),base=corner(2.616,1.193,3.455,.151);
  ring(sill,base,paint);
  ring(corner(.367,1.193,3.455,.151),sill,paint);
  let edge=base;
  for(const [Y,W,L,R] of [[2.677,1.211,3.474,.167],[2.774,1.166,3.441,.183],
    [2.858,1.069,3.332,.217],[2.913,.941,3.216,.223]]){
    const row=corner(Y,W,L,R);
    ring(edge,row,paint,[.887,.791,.853,.798,.811,.877,.871,.924]);
    edge=row;
  }
  top(3.216,2.913,.941,.223,paint);
  for(const s of [-1,1]){
    const f=wall(s);
    f.plane(0,2.645,.021,6.638,.028,'#827c64');
    f.plane(0,.344,.001,6.624,.079,'#544d46');
    if(typ!==1&&typ!==6)f.plane(0,1.152,.012,6.623,.049,stripe);
    f.plane(0,1.241,.011,6.619,.049,stripe);
    f.plane(0,.653,.011,6.603,.065,typ===6?'#433d38':stripe);
    f.plane(0,.908,.011,6.603,.03,typ===6?'#bfb9ae':'#74746b');
    for(const z of o.axles){
      const x=-z*s;
      f.disk(x,.413,.023,.491,'#353432',.62,q?16:9);
      if(q){
        for(let i=0;i<10;i++){
          const a=Math.PI*i/10,b=Math.PI*(i+1)/10;
          const pt=(t,r)=>f.p(x+r*Math.cos(t),.419+r*Math.sin(t),.027);
          B.quad(pt(a,.489),pt(b,.489),pt(b,.545),pt(a,.545),paint,'',.761);
        }
        f.box(x+s*.511,.145,0,.043,.298,.092,'#2c2927');
      }
    }
    const pane=(u,w,driver=false)=>{
      const x=-u*s;
      dokLight(B,f,x,1.365,.006,w,1.189,.068,rubber);
      dokLight(B,f,x,1.408,.011,w-.081,1.103,.054,'#30424a');
      if(!driver&&typ!==1){
        const c=typ===6?'#2f657f':typ===2?'#293964':typ===4?'#966f65':'#886258';
        for(const d of [-1,1]){
          const edge=x+d*(w*.5-.087);
          const cut=(y,k,z=.016)=>f.p(edge-d*k*(w-.186),y,z);
          const part=(typ===4?.31:typ===6?.236:.153)+.13*Math.cos(u*5+d)**2;
          const fold=typ===4||typ===6?.484:.366;
          B.quad(cut(1.462,0),cut(1.462,part),cut(2.449,fold),cut(2.449,0),curtain,'',.795);
          if(q)for(let j=1;j<=4;j++){
            const top=fold*j*.203,low=part*j*.203;
            B.quad(cut(1.462,low,.02),cut(1.462,low+.031,.02),
              cut(2.454,top+.036,.02),cut(2.454,top,.02),c,'',.719);
          }
        }
        f.plane(x,1.427,.024,w-.179,.017,'#89857f');
      }else if(q&&!driver){
        f.plane(x,1.445,.019,w-.154,.232,'#2b363a');
        f.plane(x+.184,1.446,.021,.027,.842,'#967950');
      }
      f.plane(x,2.197,.025,w-.058,.043,'#232a2f');
      if(!driver)f.plane(x+.123,2.215,.024,.044,.318,'#2e3537');
      if(q)f.plane(x,2.237,.022,w-.132,.237,'#47555a');
      if(driver&&q){
        f.plane(x,1.443,.021,.04,.994,'#8e8d85');
        f.plane(x-s*w*.254,1.481,.022,w*.356,.632,'#25323a');
      }
    };
    if(s>0){
      for(const [u,w]of [[-2.541,1.348],[-1.088,1.435],[.417,1.474],[1.739,1.053],[2.801,.913]])
        pane(u,w,u>2.632);
      for(const z of [-3.261,-2.323])f.plane(z,.425,.025,.02,2.121,'#6a685c');
      f.box(-2.482,1.259,.023,.146,.039,.037,'#34302e');
      f.box(-2.951,.329,.046,.64,.039,.119,metal);
    }else{
      // Double folding door between the axles, immediately behind the
      // front wheel. The narrower rear door is closed.
      pane(2.461,1.27,true);pane(1.399,.711,true);
      pane(-.721,1.379);pane(-1.904,.881);
      dokBusDoor(B,f,-2.843,.87,paint,stripe,q,false);
      dokBusDoor(B,f,.495,.984,paint,stripe,q,typ===3);
      f.plane(2.742,.933,.017,.577,.296,'#adada0');
      if(!q)continue;
      if(typ!==6)f.plane(-.726,1.533,.037,.854,.314,'white','dokSevenSide',1.076);
    }
    if(typ===6){
      // A paired orange and green flourish sweeps backwards from the
      // waist rail. The two sides of the body are mirror images.
      for(let j=0;j<2;j++){
        const a=2.195+j*.391,pt=(x,y)=>f.p(s*(a+x),y,.038);
        const c=j?'#418550':'#ca5928';
        B.quad(pt(0,1.004),pt(.177,1.004),pt(.504,1.309),pt(.351,1.284),c,'',f.s);
        B.quad(pt(.467,1.275),pt(.436,1.266),pt(.617,1.34),pt(.594,1.342),c,'',f.s);
      }
    }
    if(typ===1)for(let k=0;k<2;k++){
      const u=-s*(-2.17+.24*k);
      B.quad(f.p(u,.942,.016),f.p(u-.143*s,.942,.016),
        f.p(u-.337*s,1.318,.016),f.p(u-.194*s,1.318,.016),'#356f95','',f.s);
    }
    if(q){
      for(const i of [-3.187,-.361,3.239]){
        f.plane(i,.833,.022,.131,.079,'#5b402c');
        f.plane(i,.841,.024,.101,.061,'#dd7e27');
      }
      f.plane(-.429,.46,.028,1.112,.024,'#8d877a');
      const a=p(s*1.117,2.483,3.313),b=p(s*1.391,2.461,3.552);
      B.rod(a,b,.022,'#3d3d37',5);
      B.rod(b,p(s*1.391,2.154,3.553),.016,rubber,4);
      box(s*1.387,1.954,3.55,.14,.319,.101,rubber);
      box(s*1.391,1.968,3.495,.123,.285,.017,'#6c7776');
    }
  }
  dokBusEnds(B,front,rear,o,blue,curtain,q);
  for(const z of [-2.121,.817]){
    box(0,2.907,z,1.046,.044,.743,'#918f84');
    box(0,2.943,z,1.021,.02,.716,cream);
  }
  if(gas){
    // Visible ends of red cylinders beneath a white rack.
    for(let i=0;i<6;i++){
      const z=-2.622+i*.317;
      B.rod(p(-.894,3.063,z),p(.894,3.063,z),.149,'#933d30',q?10:6);
      if(q)for(const d of [-1,1]){
        B.rod(p(d*.892,3.063,z),p(d*1.034,3.063,z),.144,'#92392a',8,.064);
        B.rod(p(d*1.03,3.063,z),p(d*1.076,3.063,z),.047,'#48382e',6);
      }
    }
    for(const d of [-1,1]){
      box(0,2.934,-1.843+d*.997,1.987,.309,.06,paint);
      box(d*.968,2.887,-1.847,.047,.116,2.055,cream);
      if(q)for(const z of [-2.871,-1.83,-.849])box(d*.932,2.943,z,.029,.278,.043,metal);
    }
  }
  if(q)for(let j=-4;j<=4;j++)
    box(j*.197,2.913,gas?1.251:.033,.021,.014,gas?3.929:6.156,'#bdb9ac');
}

function dokBusDoor(B,f,u,w,paint,stripe,q,open){
  const {box,plane,p}=f;
  box(u,.349,.022,w,2.273,.043,'#202021');
  if(open){
    plane(u,.382,.047,w-.087,2.116,'#121518');
    for(let i=0;i<3;i++){
      const d=(3-i)*.067;
      box(u,.329+i*.224,.038+d*.5,w-.143,.116,d,'#59564e');
      box(u,.421+i*.224,.041+d,w-.119,.025,.03,'#c7c7b1');
    }
    for(const s of [-1,1]){
      const x=u+s*(w/2-.121);
      const leaf=B.frame(...p(x,0,.048),f.a-s*1.314);
      for(const d of [0,.084]){
        leaf.box(-s*.105,.395,d,.254,2.144,.034,paint);
        leaf.plane(-s*.105,1.221,d+.025,.222,1.225,'#1c2927');
        leaf.plane(-s*.105,.486,d+.025,.215,.691,'#36433f');
      }
    }
    B.rod(p(u+.317,.754,.092),p(u+.317,2.549,.092),.019,'#cd9b36',5);
    B.rod(p(u+.326,.896,.191),p(u+.314,1.157,.089),.019,'#cc9433',5);
  }else{
    for(const s of [-1,1]){
      const x=u+s*w*.235;
      box(x,.377,.048,w*.449,2.177,.028,paint);
      dokLight(B,f,x,1.351,.066,w*.364,1.103,.044,'#263033');
      dokLight(B,f,x,.489,.066,w*.364,.532,.044,'#363838');
      plane(x,1.126,.067,w*.443,.119,stripe);
      if(q)plane(x,2.187,.069,w*.366,.039,'#898884');
    }
  }
}

function dokBusEnds(B,front,rear,o,blue,curtain,q){
  const typ=o.dokBus,metal='#b5b4ac',rim='#292d2e';
  const face=typ===1?'#c3c4b8':'#252b2a';
  const{box,plane,disk}=front;
  for(const f of [front,rear]){
    f.box(0,.334,-.019,2.364,.211,.169,'#b1b2a9');
    f.box(0,.361,.071,2.326,.054,.021,'#a4a39a');
    f.box(0,.492,.035,.507,.123,.051,'#dedac8');
    f.plane(0,.522,.063,.331,.033,'#848174');
    for(const s of [-1,1]){
      const h=f===front?'#cf862a':'#963528';
      f.box(s*.873,2.666,.013,.149,.063,.081,'#4f4a42');
      f.plane(s*.873,2.674,.057,.118,.049,h);
      f.box(s*1.111,.356,-.024,.082,.141,.205,'#333133');
    }
  }
  // Flat front panels, split windscreens and individual headlamps.
  box(0,.634,.013,2.14,.562,.028,face);
  box(0,.641,.036,1.171,.363,.041,o.color);
  // Horizontal air intakes run along the brow above both lamp clusters.
  box(0,.993,.063,2.139,.201,.031,'#363637');
  for(let i=0;i<4;i++)plane(0,1.012+i*.047,.083,2.109,.013,typ===3?'#54565a':'#686960');
  if(q)for(let i=-16;i<=16;i++)plane(i*.063,.996,.087,.009,.193,'#898b8b');
  for(let i=-1;i<2;i++)plane(.246*i,.779,.062,.214,.031,'#474843');
  box(0,1.218,.007,2.173,.093,.027,o.color);
  box(0,2.624,.009,1.922,.141,.032,typ===1?'#827e76':'#2f3431');
  for(let i=0;i<3;i++)plane(0,2.639+.041*i,.029,1.598,.017,'#929592');
  if(typ===3)plane(0,.858,.069,.645,.043,'#943239');
  if(q){
    disk(0,1.127,.096,.089,'#bebba8',.828,12);
    disk(0,1.127,.099,.073,typ===3?'#ac412b':'#464d4c',.845,12);
    for(const x of [-.035,.035])plane(x,1.106,.104,.011,.061,metal);
    plane(0,1.157,.107,.08,.008,metal);
    plane(0,1.11,.107,.092,.008,metal);
  }
  for(const s of [-1,1]){
    const x=s*.842,X=s*.546;
    box(x,.628,.036,.472,.373,.065,face);
    disk(x,.812,.071,.153,metal,.884,14);
    disk(x,.812,.074,.129,'#a9a698',.76,14);
    disk(x,.812,.079,.102,'#e1dbcd',1.134,12);
    if(q)for(let i=-2;i<3;i++)plane(x+.028*i,.746,.081,.013,.121,'#e7e4c9');
    disk(s*.925,.628,.034,.081,'#363634',.744,12);
    disk(s*.925,.628,.038,.059,'#b1aa94',.935,10);
    box(s*1.012,.824,.069,.096,.073,.028,'#de8325');
    dokLight(B,front,X,1.337,.005,1.081,1.258,.092,rim);
    dokLight(B,front,X,1.38,.014,.991,1.161,.076,typ===2?'#293645':'#35454c');
    if(blue)dokLight(B,front,X,1.397,.017,.956,.287,.032,'#32568e');
    if(typ===2)plane(X,1.396,.019,.977,.133,'#34445c');
    plane(X,2.26,.022,1.014,.042,rim);
    if(q){
      plane(X+.274,1.677,.022,.021,.531,'#8e7951');
      plane(X,1.708,.025,.32,.092,'#2c3437');
      plane(X,2.313,.019,.928,.184,typ===2?'#1f272c':'#49565a');
      plane(X,2.211,.022,.91,.022,'#688084');
      // Both blades have separate arms, resting against the bottom rail.
      B.rod(front.p(X+.192,1.366,.05),front.p(X-.062,1.717,.075),.013,rim,4);
      B.rod(front.p(X-.393,1.629,.081),front.p(X+.284,1.829,.077),.017,'#181c1d',4);
    }
    rear.box(s*.907,.616,.014,.211,.452,.092,'#33332c');
    for(let j=0;j<3;j++)
      rear.plane(s*.907,.635+j*.141,.062,.157,.115,['#e4d4b8','#962c24','#ca7427'][j]);
    if(q)for(let j=0;j<8;j++)rear.plane(s*.554,.667+.061*j,.041,.301,.027,'#575451');
  }
  if(typ!==6)front.plane(-.573,1.435,.088,.794,.299,'white','dokSevenSide',1.126);
  if(typ===2)front.plane(-.856,1.464,.093,.034,.218,'#863d36');
  if(typ!==6){
    rear.plane(0,1.13,.013,2.171,.116,o.stripe);
    rear.plane(0,1.255,.012,2.174,.047,o.stripe);
  }else{
    rear.box(0,.622,.016,1.397,.709,.026,'#a6a69d');
    rear.box(0,.629,.03,1.364,.674,.019,o.color);
    rear.box(0,1.215,.046,.128,.051,.041,'#55544d');
  }
  dokLight(B,rear,0,1.418,.018,2.054,1.118,.077,rim);
  dokLight(B,rear,0,1.473,.023,1.958,.996,.054,curtain,.71);
  if(q)for(let i=-7;i<=7;i++){
    const u=i*.119;
    B.quad(rear.p(u,1.49,.029),rear.p(u+.051,1.49,.029),
      rear.p(u*.973+.037,2.467,.031),rear.p(u*.973,2.467,.031),curtain,'',.562);
  }
  rear.plane(0,2.203,.039,2,.042,rim);
  if(typ===3)rear.plane(.674,1.615,.042,.268,.314,'white','dokSeven',1.083);
}

// The rear hatch is raised, exposing the cargo floor, inner wheel boxes,
// struts and folded load. Leave the space below the glass open.
function drawDokEstate(B,F,o,q){
  const {p,box,plane}=F,c=o.color,chrome='#b2b1ab',rubber='#242627',glass='#35434c';
  const hood='#3a5044',rear=dokFace(B,F,0,-2.047,Math.PI);
  const axles=[-o.l*.5+.77,o.l*.5-.77];
  roadTyres(B,F,o,q,axles,.299,.094);
  box(0,.184,0,1.551,.302,4.059,c);
  box(0,.469,.443,1.581,.302,3.151,c);
  box(0,.748,1.51,1.584,.043,1.026,hood);
  box(0,.314,2.035,1.675,.127,.097,rubber);
  box(0,.396,2.083,1.586,.039,.025,chrome);
  box(0,.473,2.027,.834,.254,.038,'#1b2020');
  if(q)for(let i=0;i<5;i++)plane(0,.504+.045*i,2.049,.78,.014,'#828181');
  box(0,.313,2.088,.415,.103,.015,'#c7c7b3');
  box(0,1.409,-.766,1.385,.066,2.387,c);
  box(0,1.463,-.737,1.329,.029,2.272,hood);
  box(0,.495,-1.566,1.433,.062,.938,'#24221d');
  box(0,.554,-1.324,1.319,.472,.062,'#292725');
  for(const s of [-1,1]){
    const f=dokFace(B,F,s*.783,0,s*Math.PI/2);
    box(s*.728,.48,-1.558,.104,.334,.953,c);
    box(s*.568,.493,2.03,.319,.192,.032,'#d7d2be');
    box(s*.756,.485,2.03,.055,.21,.036,'#b06028');
    box(s*.576,.587,-1.595,.178,.204,.628,'#302d26');
    const corner=p(s*.785,.797,1.012),ridge=p(s*.684,1.415,.414);
    B.quad(corner,ridge,p(s*.684,1.414,-1.916),p(s*.784,.799,-2.021),
      glass,'',.733);
    // Gutters, seals and three pillars on each side.
    B.rod(ridge,corner,.039,c,5);
    for(const [z,Z,r] of [[.352,.492,.018],[-.247,-.237,.043],[-1.097,-1.16,.037],[-1.9,-2.03,.064]])
      B.rod(p(s*.783,.782,Z),p(s*.676,1.419,z),r,c,5);
    B.rod(p(s*.69,1.424,.436),p(s*.69,1.424,-1.962),.018,chrome,5);
    B.rod(p(s*.784,.791,1.021),p(s*.784,.791,-2.023),.013,chrome,4);
    for(const z of [-1.189,-.266,.937])f.plane(-s*z,.277,.012,.013,.484,'#1a2726');
    for(const z of [-1.057,-.122])f.box(-s*z,.703,.023,.153,.022,.031,chrome);
    f.plane(0,.441,.017,4.041,.033,'#181e22');
    if(q){
      f.plane(0,.449,.019,4.023,.008,chrome);
      for(const z of axles)for(let j=0;j<12;j++){
        const a=Math.PI*j/12,b=Math.PI*(j+1)/12;
        B.rod(f.p(-s*z+.326*Math.cos(a),.288+.325*Math.sin(a),.016),
          f.p(-s*z+.326*Math.cos(b),.288+.325*Math.sin(b),.016),.02,'#161c1a',4);
      }
      f.box(-s*1.692,.65,.021,.128,.057,.032,'#cd7623');
      f.box(-s*.743,.857,.085,.134,.097,.161,rubber);
    }
    rear.box(s*.637,.482,-.003,.267,.232,.053,'#383433');
    for(let i=0;i<3;i++)rear.plane(s*(.55+i*.082),.502,.027,.077,.171,
      ['#bcbcaa','#9c3426','#b0682b'][i]);
    rear.box(s*.676,.712,-.033,.135,.066,.094,c);
    B.rod(p(s*.566,.781,-1.872),p(s*.586,1.106,-2.181),.02,rubber,5);
    B.rod(p(s*.586,1.106,-2.181),p(s*.614,1.096,-2.202),.013,chrome,5);
  }
  B.quad(p(-.778,.787,1.019),p(.778,.787,1.019),p(.674,1.419,.414),p(-.674,1.419,.414),
    '#394953','',.921);
  if(q)for(const u of [-.38,.304])
    B.rod(p(u-.237,.835,.983),p(u+.287,.878,.939),.012,rubber,4);
  rear.box(0,.271,.019,1.667,.148,.098,rubber);
  rear.box(0,.36,.069,1.621,.035,.018,chrome);
  rear.box(0,.459,.011,1.09,.042,.054,'#8e928a');
  box(-.052,.555,-1.631,.932,.149,.53,'#54423a');
  for(let i=0;i<5;i++){
    const x=-.394+i*.177;
    B.rod(p(x,.697,-1.423),p(x+.062,.668,-1.94+(i%2)*.201),
      .139-i*.012,i%2?'#743829':'#643429',6,.102);
  }
  const hatch=(x,t,d=0)=>p(x,1.432-.776*t-.631*d,-1.926-.631*t+.776*d);
  const pane=(w,lo,hi,c,d=0)=>B.quad(hatch(-w,lo,d),hatch(w,lo,d),hatch(w,hi,d),
    hatch(-w,hi,d),c,'',.887);
  pane(.68,0,.718,'#53626a');pane(.667,.701,1.044,c);
  pane(.664,.684,.728,rubber,-.008);pane(.638,.737,1.024,'#222926',-.01);
  pane(.176,.781,.924,'#c2bbab',.015);
  for(const s of [-1,1]){
    B.rod(hatch(s*.649,0),hatch(s*.649,1.047),.045,c,5);
    box(s*.421,1.419,-1.904,.112,.038,.127,chrome);
  }
  B.rod(p(.521,.376,-2.037),p(.551,.036,-2.129),.009,'#b5a090',4);
  for(const s of [-1,1])box(s*.722,.076,-1.673,.178,.187,.041,'#343334');
  for(const l of [.048,.711,1.031])B.rod(hatch(-.661,l),hatch(.661,l),.021,c,5);
  if(q)for(let j=1;j<8;j++)B.rod(hatch(-.641,.083*j),hatch(.641,.083*j),.004,'#3a3530',3);
}

function dokBakeryEnd(B,F,q,world){
  const [u,v]=dokPoint(...dokStopPoles[0]),y=world.surface(u,v);
  F.post(-3.05,4.264,-.079,.047,.62,'#584738');
  for(const s of [-1,1])B.wire(F.p(-3.05,4.702+s*.124,-.072),
    [u,y+6.331+s*.128,v],.62,.017,'#363431',q?10:4);
  const f=dokFace(B,F,-19.454,-3.452,-Math.PI/2),{box,plane,p}=f;
  box(-2.307,-.551,.032,1.052,2.77,.111,'#344247');
  box(-2.307,-.554,.086,.937,2.714,.054,'#286780');
  plane(-2.055,.851,.122,.138,.059,'#a4a099');
  box(-2.342,2.315,.331,1.489,.117,.873,'#575950');
  B.rod(p(-2.881,1.907,.127),p(-2.881,2.334,.699),.027,'#554c45',4);
  dokBakeGlass(f,.476,q,1.259,1.326,1.055);
  box(2.005,2.211,.056,.644,.435,.129,'#52483c');
  if(q)for(let i=0;i<6;i++)plane(2.005,2.216+i*.068,.132,.608,.028,'#827860');
  for(const z of [-5.102,-6.387]){
    F.box(-18.477,4.213,z,.61,.981,.688,'#95826a');
    F.box(-18.477,5.148,z,.741,.079,.812,'#574d40');
  }
  F.post(-17.869,4.144,-5.918,.117,2.333,'#6a4132');
  F.post(-17.869,6.435,-5.918,.162,.169,'#433934');
  B.rod(p(-8.384,2.954,.28),p(3.399,2.954,.28),.042,'#d7ad43',6);
  B.rod(p(3.395,2.954,.278),p(3.395,.57,.278),.037,'#b98d34',6);
  if(q)for(const x of [-7.87,-5.42,-3.21,-.37,2.853])
    B.rod(p(x,2.937,.027),p(x,2.937,.316),.021,'#55473c',5);
}

function drawDokStopHouse(B,world,h,q){
  const {F,width:W}=dokBuildingFrame(B,world,h,1,0);
  const D=Math.hypot(h.p[2]-h.p[4],h.p[3]-h.p[5]);
  const {box,post,p}=F;
  if(h.id===-982){
    dokWalls(B,F,W,D,2.67,q,'#a19a82','#5e584a');
    dokSlope(B,F,W,D,2.663,.689,q,'#848781','#91876d');
    for(const s of [-1,1])dokMetalDoors(dokFace(B,F,1.979*s,0),3.347,2.343,s>0?'#75796b':'#666a62',q);
    return;
  }
  if(h.id===-980){
    // Isolated brick shaft. The overhanging dark upper drum and the
    // ventilation cap rise behind the birches at the end of the wall.
    const center=-D*.5;
    post(0,-.619,center,2.384,1.342,'#696151',2.352,12);
    post(0,.564,center,2.125,8.097,'#a1553a',2.125,16);
    post(0,8.618,center,2.18,.431,'#854733',2.431,16);
    post(0,8.994,center,2.414,.431,'#975639',2.53,16);
    post(0,9.393,center,2.559,3.719,'#424745',2.569,16);
    post(0,13.07,center,2.777,.223,'#282e2f',2.758,16);
    post(0,13.262,center,2.731,.753,'#505757',.074,16);
    post(0,13.962,center,.285,.443,'#252b2a',.277,9);
    post(0,14.389,center,.408,.186,'#383d3a',.011,9);
    for(const y of [9.47,11.263,12.913])post(0,y,center,2.608,.082,'#272e2e',2.604,16);
    if(q)for(let j=0;j<68;j++)post(0,.69+j*.116,center,2.135,.015,
      j%21===16?'#653c2d':'#ac7861',2.133,16);
    box(0,.096,center+2.068,1.072,2.124,.195,'#674537');
    if(q){
      for(const s of [-1,1])
        B.rod(p(s*.209,.52,center-2.345),p(s*.209,9.259,center-2.488),.018,'#423633',5);
      for(let j=0;j<28;j++)
        B.rod(p(-.213,.746+.294*j,center-2.459),p(.211,.746+.294*j,center-2.459),.016,'#413931',4);
    }
    return;
  }
  const side=dokFace(B,F,W/2,-D/2,Math.PI*.5);
  const back=dokFace(B,F,0,-D,Math.PI);
  const far=dokFace(B,F,-W/2,-D/2,-Math.PI*.5);
  const red='#8f554b',brick='#c99a83';
  const H=6.881;
  for(const [f,w] of [[F,W],[side,D],[back,W],[far,D]]){
    f.box(0,-1.207,-.047,w,1.624,.129,'#7d4339');
    if(q){
      // Reuse the running bond with a light salmon wash.
      const cols=Math.ceil(w/2.39);
      for(let j=0;j<cols;j++)for(let r=0;r<7;r++)
        f.plane(w*((j+.5)/cols-.5),.413+r*.924,0,w/cols+.003,.927,'#ffe0d1','dokIvory',f.s*1.119);
    }else f.plane(0,.41,0,w,H-.401,brick);
    f.box(0,3.259,.019,w+.039,.094,.141,red);
    f.box(0,3.354,.02,w+.054,.029,.151,'#cd9580');
    f.box(0,H-.213,.024,w+.142,.139,.189,'#e1c4ab');
    f.box(0,H-.078,.053,w+.196,.079,.255,'#836657');
  }
  const width=W/13;
  for(const [f,backside]of [[F,false],[back,true]])for(let j=0;j<13;j++){
    const u=(j-6)*width;
    if(j===1&&!backside||backside&&(j===3||j===9)){
      const door=dokFace(B,f,u,0);
      door.box(0,.222,.046,1.319,2.494,.084,'#493b34');
      door.box(0,.282,.112,1.156,2.156,.098,'#20628b');
      door.box(0,2.484,.141,1.72,.119,.714,'#82635c');
      door.box(0,-.431,.459,1.774,.626,.825,'#8e8370');
      door.box(0,-.458,.33,1.658,.813,.683,'#908a78');
      door.box(-.88,1.377,.146,.367,.314,.273,'#265b87');
      door.plane(-.88,1.536,.284,.297,.051,'#252b2e');
      door.box(.349,1.062,.193,.038,.171,.089,'#b8bab6');
      if(q){
        door.plane(0,.403,.164,1.021,1.106,'#2c6190');
        door.plane(0,1.577,.166,1.021,.739,'#205784');
        B.wire(door.p(-.279,2.734,.063),door.p(-5.097,3.412,.053),.223,.012);
      }
    }else if(j!==6||backside){
      dokSash(f,u,q,1.132,1.684,.787,true);
    }
    dokSash(f,u,q,1.147,1.703,4.004,j!==5&&j!==11);
  }
  for(const x of [-W/2+.24,-5.846,4.217,W/2-.304]){
    box(x,-.345,.087,.086,7.143,.114,'#6c5345');
    B.rod(p(x,.232,.111),p(x,.066,.358),.062,'#5d4838',6);
    B.rod(p(x,H-.217,.115),p(x,H-.046,.367),.069,'#5e493d',6);
  }
  box(0,-.658,.176,1.59,3.604,.277,'#9b6150');
  box(0,.099,.311,1.302,2.55,.069,'#714b3e');
  box(0,2.803,.36,1.949,.118,.872,'#675445');
  F.plane(.032,5.935,.076,3.273,.554,'white','dokAd',1.033);
  side.plane(-1.834,3.716,.04,3.528,1.136,'white','dokWallAd',1.093);
  if(q){
    B.wire(p(-W/2+.213,5.331,.127),p(-5.847,6.317,.164),.418,.018,'#443531',9);
    B.wire(p(-5.846,6.316,.162),p(4.216,6.317,.165),.434,.018,'#443531',9);
    const pt=(x,z)=>side.p(x,6.726,z);
    B.wire(pt(-5.831,.122),pt(5.831,.122),.377,.021,'#302d2a');
  }
  dokRoof(B,side,D,W,H,2.019,q,{hip:4.07,roof:'#5b5650',port:.414,apron:.443});
  for(const u of [-12.762,-4.963,2.886,11.523]){
    box(u,7.541,-D*.557,.524,1.367,.449,'#965e4e');
    box(u,8.886,-D*.557,.644,.121,.586,'#654c42');
  }
  dokAerial(B,F,-10.217,-D*.486,8.827,2.372,q);
}

function drawDokStop(B,F,o,q,world,k){
  const{p,post,plane,box}=F,steel='#5b5c55',blue='#36688b';
  if(k==='Drop'){
    post(0,-.17,0,.128,1.304,'#dcdac8',.122,8);
    post(0,1.119,0,.122,6.143,'#7f7869',.088,8);
    const [x,z]=dokPoint(...dokStopPoles[2]),y=world.surface(x,z);
    box(0,6.692,0,1.063,.079,.081,steel);
    for(const d of [-1,1]){
      post(d*.437,6.699,0,.057,.127,'#5e574c');
      B.wire(p(d*.437,6.802),[x,y+6.78+d*.21,z],.581,.016,'#3b3730',q?10:4);
    }
    return;
  }
  if(k==='Peg'){
    post(0,-.077,0,.058,.891,'#e1b54a',.053,6);
    post(0,.808,0,.064,.04,'#96602c',.06,6);
    return;
  }
  if(k==='Yield'){
    post(0,-.106,0,.043,2.669,'#7c7771');
    const cone=(r,z,c)=>B.tri(p(-r,2.61,z),p(r,2.61,z),p(0,2.61-r*1.729,z),c,.884);
    cone(.39,-.031,'#83827a');cone(.39,.021,'#e3dfce');cone(.369,.035,'#aa3a31');
    B.tri(p(-.29,2.566,.046),p(.29,2.566,.046),p(0,2.064,.046),'#e7e2d3');
    return;
  }
  if(k==='Sign'){
    post(0,-.061,0,.037,2.77,'#757269');
    for(let i=0;i<5;i++){
      const r=.47-i*.032;
      const pts=[p(-r,2.552,.023+i*.002),p(0,2.552+r,.023+i*.002),
        p(r,2.552,.023+i*.002),p(0,2.552-r,.023+i*.002)];
      B.quad(...pts,['#56544b','#ccc9bb','#545044','#dad5c4','#d6ae47'][i],'',.855);
    }
    B.quad(p(-.474,2.552,-.036),p(0,3.026,-.036),p(.474,2.552,-.036),
      p(0,2.078,-.036),'#797c79','',.813);
    box(0,2.479,-.036,.47,.054,.072,'#62605a');
    return;
  }
  if(k==='Shelter'){
    const iron='#524d41';
    box(0,-.26,0,3.789,.328,2.031,'#80766a');
    box(0,.041,-.851,3.579,1.764,.065,'#888884');
    box(0,1.754,-.851,3.762,.053,.128,iron);
    for(const s of [-1,1]){
      const f=dokFace(B,F,s*1.806,0,s*Math.PI/2);
      f.box(0,.043,0,1.808,1.766,.054,s<0?blue:'#315e7a');
      f.box(0,1.79,0,1.936,.039,.096,'#3f5055');
      if(q)for(let i=-9;i<=9;i++)
        f.box(i*.095,.082,.026,.037,1.699,.046,'#406887');
      for(const z of [-.873,.921])box(s*1.746,.038,z,.077,1.762,.071,iron);
      f.plane(-.17,.82,.055,.641,.441,'#c7ab44');
      f.plane(-.17,1.104,.059,.557,.092,'#304f6a');
      f.plane(-.17,.947,.057,.534,.043,'#6a553e');
    }
    if(q)for(let j=-17;j<=17;j++)
      box(j*.098,.078,-.819,.048,1.69,.035,'#75736b');
    for(const [i,x] of [-1.125,.013,1.147].entries()){
      const bin=dokFace(B,F,x,.21,[.03,-.084,.013][i]);
      const green=i===0?'#31583d':i===1?'#3c5943':'#2f6949';
      for(const s of [-1,1]){
        bin.box(s*.326,.054,0,.086,.164,.677,steel);
        bin.box(s*.476,.756,.029,.074,.202,.171,'#514c38');
      }
      bin.box(0,.191,0,.731,.256,.752,'#394e35');
      const ring=(r,y)=>[[r,r],[-r,r],[-r,-r],[r,-r]].map(([u,v])=>bin.p(u,y,v));
      const a=ring(.373,.208),b=ring(.466,1.103);
      for(let j=0;j<4;j++){
        const n=(j+1)%4;
        B.quad(a[j],a[n],b[n],b[j],green,'',.767+.159*(j%2));
        B.rod(b[j],b[n],.037,'#456346',5);
        if(q)B.rod(a[j],b[j],.021,'#51513b',4);
      }
      bin.box(0,1.061,0,.882,.042,.882,'#29261e');
      if(q){
        bin.box(.16,1.069,.057,.417,.126,.316,'#5d584b');
        bin.plane(.057,.405,.451,.191,.117,'#396449');
        bin.box(-.177,1.093,-.059,.289,.207,.324,'#2c3030');
      }
    }
    return;
  }
  if(k==='Skip'){
    // High-sided roll-off skip, with sloping sides, corner lugs and
    // worn reinforcing ribs. The open top is visible from the bend.
    const bottom=[p(-1.292,.218,.776),p(1.292,.218,.776),p(1.292,.218,-.776),p(-1.292,.218,-.776)];
    const top=[p(-1.856,1.663,.927),p(1.856,1.663,.927),p(1.856,1.663,-.927),p(-1.856,1.663,-.927)];
    box(0,.122,0,2.614,.203,1.554,steel);
    box(0,1.342,0,3.314,.048,1.763,'#302f2a');
    for(let i=0;i<4;i++){
      const j=(i+1)%4;
      B.quad(bottom[i],bottom[j],top[j],top[i],'#22557a','',i%2?.671:.818);
      B.rod(top[i],top[j],.054,'#364c5a',5);
      B.rod(bottom[i],top[i],.047,'#345e76',5);
    }
    for(const s of [-1,1]){
      for(let i=-2;i<=2;i++)
        B.rod(p(.533*i,.206,.789*s),p(.693*i,1.652,.929*s),.051,'#2c5e7d',4);
      box(1.293*s,1.217,.918,.259,.234,.129,'#53463a');
      box(s*.189,1.373,.071,.778,.078,.571,'#66533f');
      if(q)for(let j=0;j<9;j++)
        box(s*(.161+j*.166),1.626,.933,.091,.045+.101*Math.cos(j*.583)**2,.013,'#544535');
    }
    box(.306,1.371,-.245,.613,.315,.554,'#655a47');
  }
}

function paintDokBuses(g,q,{stroke,line,path,fill},tracks,dust,shale,ash,rand){
  g.save();
  g.lineJoin='round';g.lineCap='round';
  const brown=['#5b4835a1','#b49975af','#8f7761bd','#3724168b'];
  const grit=['#a3977899','#5c503eee','#3832328f','#65554a89'];
  const laid=(way,w,c,p=grit)=>{
    stroke(way,w,c);
    dust(way,0,w,p,27);
  };
  const broken=(pts,r=.28,step=.52)=>{
    const a=[];
    for(let i=1;i<pts.length;i++){
      const [x,z]=pts[i-1],[X,Z]=pts[i],n=Math.ceil(Math.hypot(X-x,Z-z)/step);
      for(let j=0;j<n;j++)
        a.push([x+(X-x)*j/n+r*(rand()-.5),z+(Z-z)*j/n+r*(rand()-.5)]);
    }
    a.push(pts.at(-1));return a;
  };
  // Continue the dirt strip in front of the side gate. There is no
  // kerb or raised grass between the end of the asphalt and the ruts.
  const shade=g.createLinearGradient(-7,582,7,582);
  for(const [d,c]of [[0,'#2d241d00'],[.257,'#1c1c1280'],[.798,'#211f1883'],[1,'#29190700']])
    shade.addColorStop(d,c);
  fill([[-6.994,558.867],[7.534,549.624],[7.384,616.28],[-1.42,605.289],
    [-11.774,601.11],[-8.336,576.132]],shade);
  const gate=[[-35.31,497.527],[-39.082,498.736],[-43.034,501.26],[-42.054,517.667],
    [-40.62,519.174],[-38.877,518.713],[-36.319,516.338],[-35.228,515.241]];
  const field=g.createLinearGradient(-42.381,498.61,-35.471,515.771);
  field.addColorStop(0,'#846f55');field.addColorStop(.487,'#897964');
  field.addColorStop(1,'#8878628a');
  fill(broken(gate),field);
  const road=[[-35.599,496.451],[-37.972,499.894],[-41.668,502.438],[-46.454,502.936]];
  for(const s of [-1,1])tracks(road,.886*s,.462,'#4e4236b3');
  const twin=[[-35.735,496.724],[-36.102,500.832],[-36.912,506.326],
    [-36.959,513.14],[-36.207,520.397],[-36.227,528.423]];
  laid(twin,2.351,'#87756493',brown);
  for(const s of [-1,1])tracks(twin,.723*s,.361,'#503e2d81');
  const cover=[[-37.278,507.953],[-39.088,507.502],[-39.538,509.103],[-37.667,509.537]];
  fill(cover,'#a1937b');stroke([...cover,cover[0]],.064,'#5d514365');
  for(const [r,c] of [[.512,'#51493d'],[.382,'#322c25'],[.32,'#67584b']]){
    g.beginPath();g.arc(-38.357,508.596,r,0,6.284);g.fillStyle=c;g.fill();
  }
  g.lineCap='butt';
  const paint=g.createLinearGradient(-32,500,-32,629);
  for(const [d,c]of [[0,'#8e827200'],[.113,'#92847354'],[.602,'#9b8b7c63'],[.9,'#8d7e7463'],[1,'#85765c00']])
    paint.addColorStop(d,c);
  line(dokAxis,500,629,0,7.218,paint);
  for(const s of [-1,1]){
    const end=s>0?558:606,start=s>0?507:511;
    line(dokAxis,start,end,s*3.794,1.08,'#89765e89');
    line(dokAxis,start,end,s*3.721,.124,'#4a403276',[.89,.083,1.431,.034,.25,.081]);
    dust(path(dokAxis,start,end,s*3.98),0,1.162,shale,19);
  }
  const edge=[[-27.994,522.814],[-26.314,525.879],[-23.127,528.921],
    [-18.537,530.494],[-5.637,534.021],[-5.789,539.456],[-21.948,535.742],
    [-25.87,535.54],[-27.897,537.378]];
  fill(broken(edge,.441),'#7a7469');
  const axis=[[-28.657,530.822],[-21.442,532.695],[-13.482,534.793],
    [2.066,538.799],[15.088,541.507]];
  laid(axis,5.47,'#777268b0',ash);
  for(const s of [-1,1]){
    tracks(axis,1.231*s,.744,'#5d544863');
    dust(axis,2.974*s,1.002,shale,24);
  }
  const lip=broken([[-28.227,525.177],[-27.902,527.574],[-27.763,529.918],
    [-28.124,532.237],[-28.036,535.72]],.297,.213);
  stroke(lip,.23,'#40352d87');stroke(lip,.091,'#4d443d');
  for(let i=0;i<14;i++){
    const [x,z]=lip[3+i*2];
    stroke(broken([[x,z],[x+.433,z+.234],[x+.823+rand()*.764,z+.557]],.136,.122),
      .018+rand()*.054,'#38322a96');
  }
  g.lineCap='round';
  const lane=[[-34.102,559.628],[-51.697,562.794],[-67.18,565.8],
    [-79.146,563.52],[-99.972,559.534]];
  laid(lane,3.951,'#827766',shale);
  for(const s of [-1,1])tracks(lane,s*.854,.602,'#4f3e3098');
  const verge=[[-34.504,518.321],[-35.386,533.824],[-35.06,549.68],
    [-34.968,555.193],[-35.189,562.741],[-34.431,573.303],[-34.859,579.335],
    [-34.836,587.864],[-34.148,603.316]];
  laid(verge,1.403,'#79645176',brown);
  const pathEast=[[-35.297,549.046],[-37.686,554.625],[-40.811,559.032],
    [-41.537,566.048],[-43.65,570.094],[-46.065,578.162],[-49.221,585.247],
    [-50.912,588.658]];
  laid(pathEast,1.081,'#987e56ab',brown);stroke(pathEast,.57,'#ad926aaa');
  const walk=[[-42.268,595.405],[-44.156,599.413],[-47.225,606.897],
    [-50.392,613.353],[-56.619,626.244]];
  laid(walk,1.534,'#938c7c',ash);
  fill(broken([[-33.83,577.831],[-37.263,582.911],[-39.365,587.613],
    [-39.282,596.739],[-39.227,605.183],[-38.581,608.291],[-34.167,610.45]]),'#847966');
  const stop=[[-34.64,577.473],[-36.151,584.626],[-37.563,591.481],[-36.519,602.13],
    [-35.765,605.881],[-34.228,610.336]];
  for(const s of [-1,1])tracks(stop,.994*s,.734,'#55483884');
  dust(stop,0,4.432,shale,37);
  // Rutted footpath under the pines. The asphalt fans out past the
  // waste enclosure and continues right beneath the parked vehicles.
  const pine=path(dokAxis,497.165,557.62,7.342);
  for(const s of [-1,1]){
    tracks(pine,.716*s,.468,'#7957398f');
    dust(pine,.715*s,.556,brown,12);
  }
  laid([[-27.105,555.866],[-24.638,557.679],[-24.166,560.714],
    [-22.854,564.295],[-23.437,566.853]],3.84,'#846e56a7',brown);
  const contour=[[-26.834,564.434],[-25.12,566.459],[-21.774,567.281],
    [-17.048,568.895],[-12.741,569.654],[-7.488,571.952],[-5.007,580.676],
    [-4.84,594.328],[-6.437,601.492],[-12.041,604.102],
    [-17.655,606.629],[-21.638,608.086],[-26.267,611.637]];
  const margin=broken(contour,.591,.338);
  stroke(margin,2.934,'#8e7653c9');fill(margin,'#716960');
  dust(margin,.34,2.818,brown,38);
  const bay=g.createLinearGradient(-26.21,564.922,-8.22,599.642);
  for(const [d,c]of [[0,'#8b7e6f'],[.317,'#776d61'],[.657,'#685f56'],[1,'#716860']])
    bay.addColorStop(d,c);
  fill(broken(margin,.582,.819),bay);
  const rims=[[-26.783,554.615],[-26.467,572.876],[-26.458,587.562],
    [-26.273,593.892],[-26.343,609.469]];
  laid(rims,.658,'#5b504685',grit);
  const tire=[[-27.454,562.465],[-25.823,567.872],[-23.956,572.182],[-21.764,575.929],
    [-16.819,581.813],[-12.397,586.461],[-11.153,590.342],[-11.1,594.671],
    [-13.553,598.938],[-17.237,602.244],[-22.619,604.837],[-27.423,607.441]];
  for(const s of [-1,1]){
    tracks(tire,.952*s,.554,'#40372d59');dust(tire,.988*s,1.169,ash,18);
    tracks(tire,3.522+.932*s,.624,'#43372b50');
  }
  for(const [x,z,w,d]of [[-23.054,572.175,1.93,2.736],[-19.053,578.01,2.623,1.389],
    [-15.611,582.974,3.711,1.777],[-21.136,588.383,3.814,2.738],
    [-22.131,595.527,2.623,1.873],[-25.644,603.423,.653,2.19],
    [-29.301,575.294,.441,1.431],[-32.898,592.467,.824,2.641]]){
    const patch=broken([[x-w,z-d],[x+w,z-d*.916],[x+.772*w,z+d],[x-w,z+.833*d],[x-w,z-d]],.312,.42);
    fill(patch,'#5951475c');stroke(patch,.092,'#42392e77',[.556,.088,.643,.277,.442,.129]);
    dust(patch,0,.864,ash,13);
  }
  if(q)for(let i=0;i<260;i++){
    const x=-25.741+17.04*rand(),z=573.51+28.937*rand();
    const pt=[[x,z],[x+rand()*1.04,z+.157],[x+rand()*1.086,z+.366]];
    if(i%11===1)stroke(broken(pt,.258,.108),.031,'#493f3296');
    dust(pt,0,.775,grit,4);
  }
  for(const row of [[-36.499,502.38,.938,.261,.524],[-37.678,505.461,1.034,.374,.233],
    [-36.843,512.54,1.623,.291,-.023],[-36.763,516.371,.763,.243,-.236],
    [-25.811,530.867,.696,.289,.822],[-25.017,534.117,.786,.241,1.19],
    [-35.183,560.84,.841,.266,1.511],[-24.214,570.888,4.336,1.73,.231],
    [-24.821,574.618,1.842,.764,-.274],[-21.447,573.872,1.064,.441,.537],
    [-19.161,577.541,2.417,.874,.628],[-24.107,580.968,.969,.542,-.383],
    [-22.827,582.451,.705,.866,-.477],[-21.596,589.215,.764,.388,.533],
    [-19.213,600.351,2.133,.562,-.865],[-22.719,603.454,.957,.417,.327],
    [-34.793,578.213,1.046,.241,.179],[-34.912,588.572,1.681,.442,-.128],
    [-34.636,590.778,.682,.238,.366],[-35.372,600.615,1.433,.477,.27]]){
    wetPineRut(g,...row);
  }
  // Two worn walks continue across the fan and behind the first
  // three buses. Neither crossing had painted zebra stripes.
  const trail=[[-7.894,569.097],[-5.298,575.432],[-4.449,585.312],
    [-4.513,597.277],[-6.813,604.182],[-15.04,618.234]];
  const steps=[[-33.782,606.626],[-38.926,607.226],[-40.023,604.67],
    [-41.288,598.99],[-42.11,594.296],[-45.294,592.133],[-55.257,587.694]];
  for(const way of [steps,trail]){
    const dirt=broken(way,.182,.763);
    stroke(dirt,1.149,'#94755599');
    stroke(dirt,.73,'#b3906b99');
    dust(dirt,0,1.37,brown,16);
  }
  for(const [b,t]of [[-25.488,573.438],[-19.47,595.533],[-8.534,583.562],
    [-13.938,602.331],[-45.768,584.236],[-39.19,576.525]]){
    const leaf=[[b,t],[b+1.488,t+1.77],[b+.163,t+3.777]];
    dust(leaf,0,2.411,['#7f5727a2','#ac84349d','#c78e3769','#5c4628a2'],39);
  }
  g.restore();
}

// A different minibus in the lay-by. Its tall, almost uninterrupted
// window line runs back from the swept driver's window to the tail.
function drawDokShuttle(B,F,o,q){
  const {p,box}=F,paint=o.color,low='#8a9375',rim='#242a2b',glass='#354444',trim='#5f6652';
  const face=dokFace(B,F,0,3.456,0),rear=dokFace(B,F,0,-3.456,Math.PI);
  const axles=o.axles;
  roadTyres(B,F,o,q,axles,.37,.18);
  box(0,.271,0,1.612,.772,6.672,'#3f4035');
  box(0,.348,-.012,2.344,.772,6.813,low);
  box(0,.801,0,2.374,.628,6.844,paint);
  box(0,1.424,-.331,2.354,1.286,6.147,paint);
  box(0,2.667,-.34,2.38,.146,6.16,paint);
  box(0,2.792,-.297,2.251,.071,6.024,'#a5b88d');
  box(0,2.848,-1.648,1.072,.043,.697,'#8e9b7a');
  const nose=(x,y,d=0)=>p(x,y,3.44-(y-1.239)*.399+d);
  const visor=(w,y,Y,c,d=0)=>B.quad(nose(-w,y,d),nose(w,y,d),nose(w,Y,d),nose(-w,Y,d),c,'',.936);
  visor(1.186,1.228,2.816,paint);
  visor(1.122,1.273,2.67,rim,.011);
  visor(1.067,1.328,2.632,glass,.021);
  visor(1.069,2.516,2.642,'#232828',.036);
  for(const s of [-1,1]){
    const f=dokFace(B,F,s*1.186,0,s*Math.PI/2);
    const glint=(front,back,bottom,top,d,c,inset=0)=>{
      const v=(t,h)=>f.p(-s*t,h,d);
      B.quad(v(back,bottom),v(front-inset,bottom),v(front-inset-.399*(top-bottom),top),
        v(back,top),c,'',f.s);
    };
    for(const z of axles){
      f.disk(-s*z,.385,.026,.419,'#313130',.641,14);
      if(q)for(let i=0;i<8;i++){
        const over=(j,r)=>f.p(-s*z+r*Math.cos(Math.PI*j/8),.371+r*Math.sin(Math.PI*j/8),.036);
        B.quad(over(i,.421),over(i+1,.421),over(i+1,.459),over(i,.459),'#9ca483','',.768);
      }
    }
    f.plane(0,.787,.017,6.736,.029,trim);
    glint(3.478,2.691,1.161,2.813,0,paint);
    f.plane(.764*s,1.362,.013,5.074,1.311,rim);
    if(s>0){
      glint(3.367,1.621,1.283,2.518,.014,rim);
      glint(3.323,1.669,1.337,2.451,.023,glass);
      f.plane(-2.307,1.575,.035,1.194,.036,rim);
      f.plane(-1.609,.857,.024,.014,1.702,trim);
      f.plane(-2.268,.888,.03,1.307,.018,'#55584a');
      f.box(-3.158,1.13,.027,.063,.389,.044,trim);
      f.box(-3.032,1.504,.044,.103,.119,.086,trim);
      f.box(-1.823,1.131,.033,.184,.029,.041,rim);
      f.box(-1.475,.948,.014,.078,.073,.02,'#c67534');
      if(q){
        f.plane(-1.124,.98,.014,.375,.104,'#719071');
        f.plane(-.999,.961,.021,.147,.079,'#a6a67d');
        f.plane(-1.953,1.593,.034,.027,.875,rim);
      }
    }else{
      glint(3.362,1.741,1.267,2.601,.016,rim);
      glint(3.327,1.764,1.316,2.559,.027,glass);
      dokBusDoor(B,f,1.179,.939,paint,trim,q,false);
    }
    const ends=s>0?[1.747,.538,-.599,-1.732,-2.841,-3.231]:[.681,-.599,-1.732,-2.841,-3.231];
    for(let i=1;i<ends.length;i++){
      const middle=-s*(ends[i]+ends[i-1])/2,w=ends[i-1]-ends[i]-.033;
      f.plane(middle,1.419,.019,w,1.203,glass);
      if(i%2===0)f.plane(middle,2.342,.037,w,.053,'#181e22');
      for(const d of [-1,1]){
        const edge=middle+d*w*.496;
        const cloth=(y,k,h)=>f.p(edge-d*k*w,y,h);
        B.quad(cloth(1.45,0,.022),cloth(1.45,.162,.022),
          cloth(2.6,.352,.022),cloth(2.6,0,.022),'#a6a69c','',.717);
        if(q)for(let j=1;j<=3;j++){
          B.quad(cloth(1.45,j*.041,.027),cloth(1.45,j*.041+.021,.027),
            cloth(2.6,j*.088+.052,.027),cloth(2.6,j*.088,.027),'#767d79','',.734);
        }
      }
      f.plane(middle,.348,.005,.014,.424,trim);
    }
    for(const [j,c]of ['#8a3026','#a33927','#c47432'].entries()){
      rear.box(s*1.003,.633+j*.146,.022,.251,.141,.064,'#403a35');
      rear.plane(s*1.003,.654+j*.146,.056,.197,.101,c);
    }
    rear.box(s*.979,.474,.033,.175,.064,.039,'#963e2b');
    face.box(s*.863,.697,.023,.383,.169,.04,'#c3c4af');
    face.box(s*1.087,.693,.022,.078,.168,.044,'#c67b3a');
    if(q){
      B.rod(nose(s*1.149,1.514),p(s*1.427,1.902,2.978),.028,'#282924',5);
      B.rod(p(s*1.427,1.902,2.978),p(s*1.449,2.186,2.999),.018,rim,5);
      box(s*1.453,1.842,2.991,.155,.331,.115,rim);
      B.rod(nose(s*.152,1.307,.074),nose(s*.546,1.648,.074),.018,rim,4);
    }
  }
  face.box(0,.356,-.045,2.382,.223,.171,paint);
  face.box(0,.652,.022,1.129,.455,.049,rim);
  for(let i=0;i<5;i++)face.plane(0,.679+.088*i,.051,1.127,.029,'#6e7466');
  rear.box(0,.356,-.037,2.367,.243,.17,paint);
  rear.box(0,.615,-.061,2.279,2.121,.089,paint);
  rear.plane(0,1.325,.006,2.108,1.221,rim);
  rear.plane(0,1.377,.013,2.017,1.104,'#52514a');
  rear.plane(0,.609,.013,1.724,.027,trim);
  rear.box(0,.311,.031,.412,.101,.027,'#adae97');
  rear.plane(.773,1.209,.027,.309,.084,'#e1ddc2');
  if(q)for(let j=-1;j<2;j++)rear.plane(.771+.061*j,1.223,.029,.039,.049,'#556465');
}
