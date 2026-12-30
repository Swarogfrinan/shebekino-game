'use strict';

// Ground falls towards the Nezhegol behind these frontages. This row
// shares the street frame with the meadow and the footway at the works.
function detailCarportRow({model,site,grades,patches}){
  const lot=meadowSite(site),{put,car,fence,row,poly,point,a}=lot;
  function home(id,tit,h,pitch,color,roof,extra={}){
    const face=streetFront(site,id,1),depth=streetFront(site,id,0).length;
    const sill=levelFront(face,grades,face.length*.493,-depth-.67,.38,1.93);
    model(id,{front:1,carportRow:true,tit,depth,pitch,roof,color,floors:1,noChimney:true,
      floorHeight:h-.45,sill,...extra});
    return sill;
  }
  const grey='#737670',red='#aa5d3c',clay='#a24c33',lime='#d8d4c6',grass='#439571';
  const face={shape:'gabled',ridge:0};
  home(-425,'jade',3.68,4.62,'#aa4a32',grass,face);
  const canopy=home(-426,'port',2.92,1.53,'#aca89a','#98968b',{flatRoof:true});
  home(-427,'shingles',2.86,2.41,'#c4bcb0',grey);
  home(-428,'shell',2.65,1.62,'#847861',grey);
  home(-429,'lime',3.36,2.59,'#ada79a',grey);
  home(-430,'shell',2.84,1.79,'#967c66',grey);
  home(-431,'annex',2.83,.57,'#ac9b83','#827c73',{flatRoof:true});
  home(-432,'fret',3.44,3.54,'#974d33','#6c6d66',{shape:'gabled',ridge:1});
  home(-433,'dentil',3.39,3.28,red,'#626565');
  home(-434,'porch',3.29,.34,red,'#64372c',{flatRoof:true});
  home(-435,'shell',2.74,2.65,red,grey,face);
  home(-436,'dormer',3.39,3.65,lime,'#767a75',{flatRoof:true});
  home(-437,'blue',3.41,2.77,'#ae6944','#595952');
  home(-438,'shell',2.81,1.34,clay,grey);
  home(-439,'blueAnnex',3.16,.22,'#ac643c','#774637',{flatRoof:true});
  model(-440,{front:1,shape:'gabled',ridge:0,color:'#dbd6bc',floors:2,roof:'#417968',pitch:3.88});
  const sheet=(l,b,r,f,paint,extra)=>fence('svcSheet',l,b,r,f,{paint,fenceWidth:.085,...extra});
  const gate=(u,v,step,paint,turn=0,style='wicket')=>put('titGate',u,v,turn,{step,paint,style,fenceWidth:.123});
  const prop=(code,u,v,turn,step,fenceWidth,extra={})=>put('titYard'+code,u,v,turn,{step,fenceWidth,...extra});
  const steel='#929795',green='#108360',cobalt='#21488f',maroon='#7c2933';
  // The roof, white square panels and green diamonds belong to the same
  // gate. Keep the low concrete apron open right up to its two leaves.
  const gateU=210.294,gateV=-20.086;
  sheet(199.78,-21.65,199.87,-19.29,green);
  sheet(199.87,-19.29,207.85,-19.89,green);
  prop('Lozenges',gateU,gateV,.076,4.963,.14,{sill:canopy});
  gate(218.04,-20.47,.687,green,.096,'panel');
  poly('pavers',[207.3,-19.87],[217.66,-20.6],[218.18,-14.25],[208.89,-13.93]);
  put('titSand',204.11,-16.77,.16,{radius:1.75,paint:'#3e3936'});
  put('titSand',213.42,-16.58,.72,{radius:1.13,paint:'#d5c6a9'});
  put('titSand',214.42,-16.13,.19,{radius:.72,paint:'#bfa781'});
  sheet(224.32,-21.09,227.56,-21.37,steel);
  prop('Sale',229.69,-21.53,.074,4.28,.116);
  sheet(231.82,-21.68,236.94,-22.39,steel);
  prop('Pump',226.36,-15.31,.16,.28,.325);
  for(const [u,v] of [[219.73,-19.45],[221.54,-19.29],[223.37,-18.95]]){
    put('bush',u,v,u,{height:1.037,wild:true});
  }
  // Blue sheet fencing backs a little knee-high wire garden. The silver
  // hatch is inside the unpaved apron, turned in towards the gate.
  sheet(236.94,-22.39,237.19,-24.64,cobalt);
  sheet(237.19,-24.64,248.11,-25.03,cobalt,{tall:true});
  gate(250.91,-25.11,5.62,cobalt,.029,'panel');
  sheet(253.71,-25.19,254.19,-28.76,cobalt);
  for(const [u,v,x,z] of [[236.69,-23.25,237.11,-18.58],[237.11,-18.58,245.5,-18.93],[245.5,-18.93,245.27,-23.86]]){
    fence('titYardMesh',u,v,x,z,{fenceWidth:.062});
  }
  row('bush',238.17,-22.49,244.47,-22.91,1.42,{height:1.36,wild:true});
  row('bush',237.78,-20.05,244.17,-20.26,.91,{height:.685,wild:true});
  put('titSand',247.69,-19.14,.134,{radius:2.28,paint:'#c5a77f'});
  car(251.92,-20.37,-2.945,'#acb0b3','hatch');
  gate(266.03,-28.12,4.76,'#44634b',-.014,'panel');
  sheet(263.67,-28.1,263.5,-28.31,'#4e7054');
  sheet(268.41,-28.09,268.54,-29.41,'#4e7054');
  sheet(277.89,-28.87,279.03,-27.72,steel);
  gate(281.67,-27.75,5.31,'#9b9f9e',.019);
  sheet(284.33,-27.81,291.33,-28.04,'#888a83');
  const corner='#26507a';
  for(const [u,v,x,z] of [[291.33,-28.04,291.89,-23.78],[291.89,-23.78,301.21,-24.49],[301.21,-24.49,301.03,-29.31]]){
    fence('titFence',u,v,x,z,{fenceWidth:.058,paint:corner});
  }
  sheet(304.61,-28.87,305.08,-26.91,maroon);
  sheet(305.08,-26.91,306.46,-27.02,maroon,{wicket:true});
  sheet(306.46,-27.02,309.032,-27.334,maroon,{mailbox:'#24558b',mailOffset:-.8});
  sheet(309.032,-27.334,319.32,-28.59,maroon);
  for(const [u,v,h] of [[237.65,-27.93,10.36],[231.13,-31.67,4.32],[247.41,-27.74,4.17],
    [257.02,-27.78,4.23],[260.74,-27.65,3.72],[292.44,-27.57,5.47],[313.99,-29.4,6.41],[312.79,-24.48,2.56]]){
    put('tree',u,v,u,{wild:true,height:h});
  }
  put('titMeadowElm',294.08,-26.17,.097,{step:.442,fenceWidth:.43});
  row('bush',292.11,-26.53,296.42,-27.35,.86,{height:1.93,wild:true});
  // Back-yard sheds interrupt the tree line behind the houses.
  const offsets=[0,-4,5,0,0,0,0,0,0,-4,-13,-13,-13,5,9,0,9,5,0,0,0,0,9,13,-4,13,0,0,0,0];
  for(let i=0;i<offsets.length;i++){
    const u=208.74+3.89*i,v=-83.47-6.46*Math.cos(i*.79)+offsets[i];
    put('tree',u,v,i,{height:16.69+Math.cos(i*2.71)*2.17,wild:true,pine:true,bor:true});
  }
  patches.push(['gravel',[[201.23,-7.76],[243.99,-11.44],[287.8,-15.41],[310,-18.12],
    [311.11,-19.26],[285.68,-19.41],[284.28,-27.74],[279.23,-27.42],
    [277.42,-21.75],[268.36,-24.51],[268.28,-28],[263.61,-27.89],[262.23,-23.21],
    [253.76,-24.12],[252.79,-25.04],[248.1,-24.91],[246.08,-22.57],[245.59,-18.92],
    [235.69,-14.11],[219.47,-12.97],[217.78,-14.56],[208.51,-14.22],[205.78,-10.98]]
    .flatMap(([u,v])=>point(u,v)),{meadow:'turn',base:point(0,0),a}]);
  poly('puddle',[247,-12.51],[253.41,-13.21],[252.69,-13.63],[248.85,-13.58]);
  poly('puddle',[268.17,-14.92],[269.29,-15.21],[270.89,-15.11],[269.64,-14.43]);
  detailUpperYard({model,site,grades,lot,sheet,gate,prop});
}

function detailUpperYard({model,site,grades,lot,sheet,gate,prop}){
  // The garden walls, the pair of stepped outlines and the long public
  // footway have three distinct bearings. Keep the step in each yard.
  for(const [id,index,lime] of [[913222041,1,false],[913222042,0,true]]){
    const front=streetFront(site,id,index);
    model(id,{upperYard:true,front:index,lime,sill:levelFront(front,grades,
      front.length*.55,-(lime?33:28),1.5,4.35)});
  }
  const white='#d0d1cb',ox='#72313b';
  sheet(289.09,33.18,294.86,-6.32,white,{blind:true});
  sheet(289.09,33.18,342.16,40.46,'#a7a59a');
  sheet(294.86,-6.32,300.28,-6.91,white,{blind:true});
  sheet(300.28,-6.91,301.52,-7.03,white,{wicket:true,blind:true});
  sheet(301.52,-7.03,315.48,-8.71,white,{blind:true});
  const pier=u=>prop('Pier',u,-8.71-.114*(u-315.48),Math.PI+.113,.418,.418);
  for(const u of [315.48,320.08,324.31,325.71,329.14,332.57,336,340.23,341.68,345.12])pier(u);
  const brick=(u,x)=>lot.fence('titYardWall',u,-8.71-.114*(u-315.48),x,-8.71-.114*(x-315.48),
    {fenceWidth:.22});
  gate(317.78,-8.97,4.49,ox,Math.PI+.113,'panel');
  brick(320.08,324.31);gate(325.01,-9.79,1.14,ox,Math.PI+.113,'panel');
  brick(325.71,336);
  gate(338.12,-11.27,4.04,ox,Math.PI+.113,'panel');
  gate(340.96,-11.61,1.26,ox,Math.PI+.113,'panel');
  brick(341.68,345.12);
  lot.poly('gravel',[312.74,-14.94],[321.07,-15.88],[320.21,-9.08],[315.59,-8.79]);
  lot.poly('gravel',[333.07,-17.28],[343.07,-18.54],[341.65,-11.78],[336,-11.26]);
  lot.put('titSand',327.73,-10.38,1.16,{radius:.782,paint:'#725b42'});
  lot.put('titYardLight',309.48,-7.43,Math.PI+.096,{target:lot.point(307.43,-23.76)});
}

// Extrude the two different heights within the actual six-corner outlines.
// Each rectangular gable looks onto the street. The lower side bay and
// the long flat-roofed rooms behind it should not inherit the main ridge.
function drawUpperYard(B,world,h,m,q){
  const y=world.ground(...m.sill),light=m.lime;
  const wall=light?'#cbc6b4':'#928c80',roof=light?'#a4474c':'#933d39',trim='#e7e7dc';
  const p=Array.from({length:6},(_,i)=>h.p.slice((i+m.front)%6*2,(i+m.front)%6*2+2));
  const mix=(l,r,t)=>l.map((n,i)=>n+(r[i]-n)*t);
  const pt=(o,dy)=>[o[0],y+dy,o[1]];
  function screen(l,r,hgt,side,group){
    const u=(l[0]+r[0])/2,v=(l[1]+r[1])/2,length=Math.hypot(l[0]-r[0],l[1]-r[1]);
    const f=B.frame(u,y,v,Math.atan2(l[1]-r[1],r[0]-l[0])),{box,plane}=f;
    const bottom=Math.min(-.46,world.surface(...l)-y-.18,world.surface(...r)-y-.18);
    const color=group===2?'#b9b19f':wall;
    plane(0,bottom,0,length,hgt-bottom+.036,color);
    if(q){
      const repeat=Math.ceil(length/3.46),rows=Math.ceil(hgt/3);
      for(let j=0;j<rows;j++)for(let i=0;i<repeat;i++){
        plane(length*((i+.5)/repeat-.5),hgt*j/rows,.012,length/repeat,hgt/rows+.005,color,light?'sidings':'brick');
      }
    }
    plane(0,bottom,.031,length,.266-bottom,'#695952');
    if(group<2&&!light)for(const h of [2.78,3.126,5.844])if(h<hgt)plane(0,h,.024,length,.113,'#9b5335','brick');
    if(side===-1)return;
    const glazing=(x,t,w,H=1.38)=>{
      plane(x,t-.051,.044,w+.146,H+.118,'#514c46');
      plane(x,t,.071,w,H,'white','window1');
      box(x,t-.097,.107,w+.176,.083,.194,trim);
      if(q){
        for(const d of [-1,1])box(x+d*w*.496,t,.091,.077,H,.09,trim);
        box(x,t+H-.036,.087,w+.069,.069,.085,trim);
        box(x-w*.138,t,.102,.056,H,.082,trim);
      }
    };
    if(group===0){
      const width=light?1.31:1.75;
      if(side===0||side===2){
        for(const x of [-.24,.249])for(let n=0;n<2;n++)glazing(x*length,.936+3.066*n,width);
      }else if(side===1){
        for(const H of [.836,4.07])glazing(length*.361,H,width*.84);
        plane(length*.171,.09,.047,1.137,2.31,'#894f49');
        box(length*.171,2.39,.11,1.176,.097,.225,'#524335');
      }else if(side===3)for(const H of [.84,3.99])glazing(-length*.196,H,width);
    }else if(group===1&&side===0){
      const w=length*.66;
      plane(0,.086,.061,w,2.575,light?'#99948c':'#4a423b',light?'fluted':'');
      box(0,2.67,.074,w+.23,.131,.163,'#594e43');
    }else if(group===2&&length>5){
      const n=Math.floor(length/3.15);
      for(let i=0;i<n;i++)glazing(length*((i+.5)/n-.5),.895,1.15,1.26);
    }
    if(!group&&q&&(side===1||side===3)){
      const x=-length*.483;
      box(x,.15,.117,.11,hgt-.1,.108,'#8e4c42');
      box(0,hgt-.164,.155,length+.246,.108,.174,'#dcdad3');
    }
  }
  const block=(ring,base,n,peak)=>{
    const [a,b,c,d]=ring;
    ring.forEach((v,i)=>screen(v,ring[(i+1)%4],base,
      n===2&&i===0||n===1&&(i===1||i===2)||n===0&&i===3?-1:i,n));
    const corner=v=>pt(v,base+.02);
    if(!peak){
      B.quad(...ring.map(corner),'#878176','',.9);
      ring.forEach((v,i)=>B.rod(corner(v),corner(ring[(i+1)%4]),.105,'#713c38',4));
      return;
    }
    const front=pt(mix(a,b,.5),base+peak),back=pt(mix(d,c,.5),base+peak);
    for(const [l,r,A] of [[a,b,front],[c,d,back]]){
      B.tri(corner(l),corner(r),A,wall,.801);
      B.rod(corner(l),A,.105,trim,5);B.rod(A,corner(r),.105,trim,5);
    }
    for(const [l,r,shade] of [[a,d,.93],[b,c,1.09]]){
      const start=corner(l),end=corner(r);
      B.quad(start,end,back,front,roof,'',shade);
      B.rod(start,end,.118,trim,5);
      if(q)for(let t=.013;t<1;t+=.026){
        const edge=mix(start,end,t),ridge=mix(front,back,t);
        B.rod(edge,ridge,.027,roof,4);
      }
    }
    B.rod(front,back,.097,'#a75350',6);
  };
  const [a,b,c,d,e,f]=p,middle=mix(a,b,light?.264:.315);
  const crosser=end=>(d[0]-c[0])*(end[1]-a[1])-(d[1]-c[1])*(end[0]-a[0]);
  const joint=mix(a,f,crosser(c)/crosser(f));
  const r=mix(joint,c,light?.264:.315);
  block([middle,b,c,r],6.361,0,2.66);
  block([a,middle,r,joint],3.64,1,1.17);
  block([joint,d,e,f],3.21,2,0);
}

// The upper windows in the brick villa and the light-brick house belong
// to the actual gable. Neither house has a full-height rectangular storey.
function drawCarportFace(B,F,i,L,H,bottom,q,m,{window,chimney,rod,door,plank}){
  const {p,box,plane,post,s}=F,r=L/2,street=i===1,k=m.tit;
  const white='#e9e9de',wood='#735343',grey='#898982',jade='#138553',blue='#2171a2',green='#508374';
  const brown='#503a2f',raw=k==='shingles',washed=raw||k==='lime'||k==='port';
  const plinth=k.startsWith('blue')?blue:k==='jade'?'#6e3728':'#73503e';
  plane(0,bottom,0,L,H+.096-bottom,m.color);
  if(q){
    const n=Math.ceil(L/3.31);
    for(let j=0;j<n;j++)plane((j+.5-n/2)*L/n,.372,.012,L/n+.001,H-.30,m.color,washed?'whitewash':'brick');
  }
  plane(0,bottom,.019,L,.402-bottom,plinth,raw?'brick':'');
  if(q)box(0,.381,.036,L,.046,.078,plinth);
  box(0,H-.046,.114,L+.11,.133,.244,raw?grey:brown);
  const hip=k==='dormer',port=k==='port',villa=k==='jade',carved=k==='fret';
  if(port||hip){
    // The almost flat top of the clipped gable is set back. On the garage
    // a shallower rafter carries on above the open parking bay.
    const tip=port?.28:0,cap=port?0:.893,top=H+m.pitch,t=H+.062;
    if(street||i===3){
      const offset=street?tip:-tip,span=hip?.13:.019;
      B.quad(p(-r,t,span),p(r,t,span),p(offset+cap,top,span),p(offset-cap,top,span),
        port?white:m.color,hip?'brick':'sidings',s);
      for(const d of [-1,1]){
        const x=d*(r+.41),end=offset+d*cap,ny=t-(top-t)*.41/(r-d*offset-cap);
        if(hip||!street||d>0)rod(x,ny,.27,end,top,.27,.078,hip?'#37564f':white);
        if(!street)continue;
        if(port&&d===-1){
          const left=-r-5.254,lo=3.09;
          B.quad(p(left,lo,.263),p(left,lo,-6.47),p(tip,top,-6.47),p(tip,top,.263),m.roof,'',1.125);
          B.tri(p(left,lo,.222),p(tip,lo,.222),p(tip,top,.222),white,s);
          rod(left,lo,.281,tip,top,.281,.073,white);
          box((-r-5.144+tip)*.5,lo-.105,.216,r+5.144+tip,.148,.154,white);
          for(const z of [-.118,-3.23,-6.34])post(left+.13,-.52,z,.063,lo+.52,'#dad9ce',.063,5);
          for(const z of [-.06,-3.24,-6.38])box(-r-2.53,lo-.102,z,5.08,.087,.124,brown);
          B.quad(p(-r,t,-6.422),p(tip,top,-6.422),p(tip,top,-m.depth-.28),
            p(-r,t,-m.depth-.28),m.roof,'',.936);
          continue;
        }
        B.quad(p(x,ny,.26),p(x,ny,-m.depth-.27),p(end,top,-m.depth-.27),p(end,top,.26),
          m.roof,'',d>0?.934:1.04);
        rod(x,ny,.23,x,ny,-m.depth-.24,.065,grey);
        if(q)for(let z=.114;z<m.depth+.02;z+=.241)rod(x,ny,-z,end,top,-z,.023,m.roof);
      }
      if(hip&&street){
        box(0,top-.012,-m.depth/2,cap*2+.023,.095,m.depth+.472,'#777c74');
        box(0,H+.77,.154,1.71,1.73,.107,white);
        const frame=B.frame(...p(0,0,.104),F.a);
        frame.plane(0,H+.91,.134,1.46,1.426,'white','window1');
        frame.box(0,H+.886,.171,.066,1.48,.064,white);
      }
    }
  }else if(m.shape==='gabled'){
    const end=i%2!==m.ridge,peak=H+m.pitch+.076;
    if(end){
      const col=carved?'#adb5b1':m.color;
      B.tri(p(-r,H+.046,.021),p(r,H+.046,.021),p(0,peak+.046,.021),col,s);
      if(q){
        for(let y=H+.154;y<peak-.052;y+=carved?.248:.119){
          const width=L*(peak-y)/m.pitch;
          box(0,y,.034,width,.019,.027,carved?'#8a9492':'#9a4933');
        }
      }
      for(const d of [-1,1]){
        rod(0,peak+.106,.107,d*(r+.211),H-.062,.105,.087,villa?white:grey);
        if(villa&&street&&q){
          for(let t=.058;t<.963;t+=.077){
            const x=d*(r*t),y=peak-t*m.pitch;
            rod(x,y,-.089,x,y,-m.depth,.025,'#467e60');
          }
        }
      }
      if(villa&&street){
        for(const x of [-1.57,1.54])window(x,H+.667,1.271,1.435,white,false,x<0?2:0);
        box(0,peak-.136,-m.depth*.53,.176,.197,m.depth+.31,green);
        post(-3.872,H,-m.depth*.64,.098,2.52,'#372a2b');
      }
      if(carved){
        plane(0,H+.618,.069,.966,1.174,'#273236','window4');
        for(const x of [-.48,0,.48])box(x,H+.62,.097,.046,1.18,.06,grey);
      }
    }else if(carved&&q){
      for(let x=-r+.113;x<r;x+=.186)rod(x,H+.112,.071,x,peak,-m.depth/2,.021,'#787973');
    }
  }
  if(villa)box(0,H-.108,.054,L,.117,.211,'#7d392b');
  if(hip){
    for(const [dy,tint] of [[.28,'#b58662'],[.047,'#a08965']])plane(0,H-dy,.031,L,.112,tint);
    if(street)post(4.29,H-.269,.142,.024,4.52,brown);
  }
  if(!street){
    if(port||m.tit==='shell'||k==='porch'||k==='blueAnnex')return;
    if(raw&&i===0)for(let j=0;j<7;j++)box((j-3)*L/7,.07,.092,.057,H-.08,.113,'#756859');
    if(i===2&&k==='dentil')door(.19,0,1.087,2.297,grey,brown);
    else if(L>5.233){
      const count=Math.floor(L/4.15);
      for(let j=0;j<count;j++)window((j+.5-count/2)*L/count,.99,1.076,1.388,white,false,(i+j)%5);
    }
    return;
  }
  if(port){
    door(.107,.018,2.826,2.351,grey,'#196548');
    for(const x of [-1.958,1.968])post(x,-.135,1.65,.042,2.74,'#6a959b');
    B.quad(p(-2.086,2.592,1.797),p(2.086,2.592,1.797),p(2.086,2.827,0),p(-2.086,2.827,0),
      '#6d7575','fluted',.742);
    box(0,2.51,1.764,4.184,.101,.102,'#6c979c');
    return;
  }
  if(raw&&q){
    // Irregular patches of exposed wooden lath under the broken plaster.
    for(const [x,y,w,h] of [[-2.18,.64,1.22,1.71],[.087,.31,1.57,1.1],[2.43,.95,.93,.84],[-.26,1.91,.73,.75]]){
      const strip=j=>p(x+w*(j%2-.5),y+h*(Math.floor(j/2)+.052*Math.sin(13*x+j)),.024);
      B.quad(strip(0),strip(1),strip(3),strip(2),'#a9987f','',.961);
      for(let d=-1;d<=1;d+=2)for(let t=.028;t<1.936;t+=.183){
        const l=Math.max(0,t-1),u=Math.min(1,t);
        rod(x+d*w*(l-.5),y+h*(t-l),.029,x+d*w*(u-.5),y+h*(t-u),.029,.014,'#77644d');
      }
    }
  }
  if(k==='annex'||k==='shell'){
    if(L>3)door(.064,.037,2.51,2.27,grey,'#776350');
    return;
  }
  if(k==='lime'){
    window(-1.3,1.05,1.24,1.362,wood);
    window(1.3,1.05,1.24,1.362,wood);
    chimney(-1.82,-2.16,2.89);
    return;
  }
  const tone=k==='dentil'||k==='porch'?'#dacaac':carved?green:k.startsWith('blue')?blue:raw?'#636964':white;
  const xs=villa?[-2.81,1.061]:raw?[-1.28,1.109]:carved?[-2.36,-.19,2.41]:
    k==='dentil'?[-1.17,1.092]:k==='porch'?[.053]:hip?[-3.23,.37,2.91]:
    k==='blue'?[-2.65,-.13,2.46]:k==='blueAnnex'?[-.41]:[];
  for(const [j,x] of xs.entries()){
    const w=villa?1.506:hip?1.27:raw?.937:1.096;
    const h=raw?1.357:1.479,y=raw?.743:hip?1.109:.91;
    window(x,y,w,h,tone,!villa&&!raw,j===0?2:raw?4:j%3);
    if(!q)continue;
    if(carved||k==='dentil'||k.startsWith('blue')){
      for(let i=-3;i<=3;i++)box(x+i*.139,y+h+.276,.129,.072,.118-Math.abs(i)*.022,.067,tone);
      for(const d of [-1,1])box(x+d*(.5*w+.049),y+h-.211,.145,.116,.502,.087,tone);
    }
    if(raw){
      box(x,y+h*.702,.092,w,.063,.078,tone);
      for(const u of [-.251,0,.251])box(x+u,y+.021,.107,.041,h-.042,.044,tone);
      if(j===1)plane(x+.11,y+.512,.144,.228,.373,'#201e1c');
    }
  }
  if(k==='dentil'||k==='blue')chimney(.85,-3.76,3.271);
  if(carved&&q){
    for(const d of [r+.016,r-.53])rod(d,.323,.044,d,6.617,.044,.022,grey);
    for(let y=.635;y<6.57;y+=.342)rod(r-.51,y,.054,r+.031,y,.053,.017,grey);
  }
  if(k==='porch'||k==='blueAnnex'){
    box(0,H+.012,.05,L,.166,.185,brown);
    if(k==='porch'){
      const dish=B.frame(...p(.682,H+.417,-.098),F.a-.591);
      dish.disk(0,0,0,.386,'#ddd6c9',1.04,13);
    }
  }
}

function drawCarportProp(B,F,o,q,world,rod,relief){
  const {p,box,plane,post}=F,L=o.step,r=L/2,kind=o.kind.slice('titYard'.length);
  const chalk='#ebeae0',green='#11794e',iron='#454b48',zinc='#8d9996';
  if(kind==='Lozenges'){
    const y=world.ground(...o.sill)-world.surface(o.x,o.z);
    box(0,y-.047,0,L,2.25,.134,green,'fluted');
    for(let i=0;i<3;i++){
      const x=(i-1)*L/3,w=L/3*.407;
      // Corners nicked away at 45 degrees. The lozenges are raised panels.
      const oct=[[-w+.12,.24],[w-.12,.24],[w,.361],[w,1.862],[w-.12,1.982],
        [.12-w,1.982],[-w,1.862],[-w,.361]];
      for(let j=0;j<8;j++){
        const a=oct[j],b=oct[(j+1)%8];
        B.tri(p(x,y+1.11,.079),p(x+a[0],y+a[1],.079),p(x+b[0],y+b[1],.079),chalk,1.12);
      }
      B.quad(p(x,y+.462,.089),p(x+.432,y+1.114,.089),p(x,y+1.761,.089),p(x-.432,y+1.114,.089),green,'',.987);
      if(q){
        for(const d of [-1,1]){
          const at=j=>{
            const t=j/12;
            return p(x+d*(.22+.51*t),y+2.199+.092*(1-t)+.115*Math.sin(t*3.14),.036);
          };
          for(let j=0;j<12;j++)B.rod(at(j),at(j+1),.012,chalk,4);
        }
        rod(x,y+2.18,.011,x,y+2.449,.011,.018,chalk);
        const ring=j=>p(x+.116*Math.cos(j*.524),y+2.309+.116*Math.sin(j*.524),.019);
        for(let j=0;j<12;j++)B.rod(ring(j),ring(j+1),.013,chalk,4);
      }
    }
    for(const d of [-1,1])box(d*L/6,y+.02,.071,.036,2.174,.038,'#144933');
    box(0,y+2.189,.028,L+.091,.046,.117,chalk);
    return;
  }
  if(kind==='Sale'){
    // A flaking sheet, no real-world telephone number in the scene.
    box(0,-.116,0,L,1.979,.137,'#818675','fluted');
    box(-r+.469,-.081,.076,.959,1.999,.067,'#874d3b');
    for(const [t,h] of [['ПРО',1.076],['ДАМ',.724]])plane(-r+.471,h,.119,.811,.32,'white',t,1.127);
    for(const d of [-1,1])box(.52+d*.024,-.023,.069,.056,1.921,.05,'#705a4c');
    if(q){
      box(.501,.643,.088,L-1.026,.018,.02,'#805e47');
      for(let j=0;j<200;j++){
        const x=-r+1.038+(L-1.063)*((.6181*j)%1),h=Math.abs(Math.sin(j*1.61))**2.7;
        plane(x-.026,h+.021,.107,.041+.033*Math.sin(j*.68),.077-.045*Math.cos(j*2.319),
          j%4===0?'#aaa183':'#885e47');
      }
    }
    return;
  }
  if(kind==='Pump'){
    const blue='#53757c';
    post(0,-.19,0,.343,.211,'#a19987',.334,9);
    post(0,0,0,.093,.927,'#454e4c',.069,8);
    post(0,.788,0,.126,.352,blue,.128,9);
    post(0,1.135,0,.169,.065,'#445654',.136,9);
    post(0,1.188,0,.07,.092,iron);
    rod(.042,.944,.009,.268,.932,.007,.054,blue);
    rod(.267,.93,0,.281,.824,0,.043,iron);
    rod(.044,1.228,0,-.236,.947,0,.028,zinc);
    box(-.221,.912,0,.108,.095,.073,'#36433f');
    return;
  }
  if(kind==='Mesh'){
    for(const x of [-r,r])post(x,relief(x)-.098,0,.028,.724,iron);
    if(!q)return;
    for(const h of [.044,.175,.306,.437,.568])rod(-r,h+relief(-r),0,r,h+relief(r),0,.009,zinc);
    for(let x=-r+.182;x<r;x+=.173)post(x,relief(x),0,.007,.58,zinc);
    return;
  }
  if(kind==='Pier'||kind==='Wall'){
    const pier=kind==='Pier',height=pier?1.961:1.689,w=pier?.422:.22;
    const bricks=pier?'#aa5139':'#a35d50';
    box(0,-.218,0,L,height+.22,w,bricks,'brick');
    box(0,height,0,L+.045,.094,w+.054,pier?'#dca982':'#80463c');
    if(pier)box(0,height+.083,0,L+.021,.047,w+.018,'#80624f');
    else if(q)for(const d of [-1,1])box(0,.19,d*w/2,L,.027,.02,'#854b40');
    return;
  }
  if(kind==='Light'){
    post(0,-.246,0,.117,7.925,'#5d5750',.089,7);
    rod(0,7.48,0,0,7.967,1.49,.033,'#6e746d');
    box(.013,7.858,1.69,.294,.147,.652,'#796f63');
    box(.013,7.84,1.76,.216,.043,.527,'#d7dcce');
    const [x,z]=o.target;
    if(q)for(let i=0;i<2;i++)B.wire(p(0,6.893+.41*i,0),[x,world.ground(x,z)+6.522+i*.41,z],.361,.013,'#373731');
  }
}
