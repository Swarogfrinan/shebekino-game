'use strict';

// The unfinished house faces the bend of the dirt lane, not the
// centreline of Mochalina. The corner, the low bay and the brick annex
// have independent outlines in the survey and share a single footing.
function detailArchedCorner(context){
  const {lot,cottage,tree,bush,gate,panel,wire,model,grades}=context;
  const {car,point,put,poly}=lot;
  const anchor=point(698.227,34.682);
  grades.push({x:anchor[0],z:anchor[1],a:lot.a+.712,anchor,half:8.322,fade:4.15,profile:[[-5.923,0],[7.74,0]]});
  for(const [i,name] of ['core','porch','annex'].entries())
    model(-496-i,{archWing:name,sill:anchor});
  const slate='#706f69',oyster='#ddd7c1',ash='#b9b7aa',brick='#a95940';
  const garage={garage:true,shape:'gabled',ridge:0,gableColor:'#bfb395'};
  cottage(-495,3,'pineGarage','#c5b99c','#655f54',2.705,2.321,garage);
  cottage(-499,1,'ashlar','#bc885b','#706c61',3.439,2.288);
  cottage(-500,1,'atticBuff','#ad815f',slate,3.349,2.467,{shape:'gabled',ridge:1});
  cottage(-501,1,'azureTrim',oyster,slate,2.646,2.916,{...garage,gableColor:oyster});
  cottage(-502,1,'mint','#acd0ce','#78746b',3.424,2.621,{returns:brick});
  // The wheel ruts fan out to the road on both sides of the short grass island.
  const turnout=(name,...pts)=>context.patches.push(['gravel',
    pts.flatMap(v=>point(...v)),{turnout:name,base:point(0,0),a:lot.a}]);
  turnout('lane',[682.065,8.52],[689.615,8.941],[691.551,10.891],[693.434,12.834],
    [695.121,14.514],[698.919,15.791],[702.331,18.447],[706.311,20.79],[708.836,22.26],
    [707.887,23.91],[700.731,21.477],[695.364,19.442],[690.213,19.807],[687.658,22.571],
    [686.337,25.127],[684.882,32.412],[678.94,36.611],[683.362,16.056]);
  turnout('lane',[685.713,17.146],[693.391,14.732],[701.875,18.047],[704.088,23.665],
    [699.974,25.342],[696.793,27.17],[689.931,25.414],[684.477,28.391]);
  turnout('corner',[687.411,28.527],[691.083,24.017],[697.91,22.724],[702.335,24.668],
    [703.089,26.166],[700.259,25.998],[696.956,28.836],[693.784,31.366],[690.443,34.968],
    [690.017,36.7],[688.469,36.355],[688.826,32.276]);
  for(const p of [[690.434,29.022,.471],[692.417,31.164,.521],[693.434,29.78,.854],[694.268,29.911,1.016],
    [694.891,29.316,.809],[695.413,28.832,.577],[696.374,28.796,.439],[697.113,28.568,.518],
    [695.27,26.983,.458],[688.856,27.052,.681],[703.567,26.842,.572],[705.794,28.258,.424],
    [705.796,26.348,.783],[705.631,25.334,.596],[702.683,24.909,.514],[707.163,28.844,.605],
    [704.989,30.591,.934],[708.022,34.424,1.186],[698.78,24.331,.771],[698.356,25.222,.561],
    [697.246,25.628,.757],[695.981,25.801,.724]])bush(...p);
  for(const [u,v,a,l] of [[696.79,28.735,.705,3.586],[700.105,26.183,.699,3.561],
    [703.821,27.73,-.84,4.832],[704.809,31.474,.726,2.947],[711.214,26.14,1.342,12.76]])
    put('titWestStems',u,v,a,{step:l});
  put('titWestRubble',692.152,29.316,.671,{step:4.233,fenceWidth:1.886});
  put('titWestRubble',705.735,32.13,1.36,{small:true,step:1.391,fenceWidth:.753});
  for(const [u,v,w,d] of [[684.21,12.512,1.434,.46],[686.16,15.148,.865,.48],[691.383,15.5,1.71,.653],
    [692.891,16.341,.494,.351],[690.431,20.182,1.639,.731],[693.474,22.441,.753,.262],
    [682.867,30.398,1.297,.539],[698.736,20.867,1.462,.328],[706.937,23.028,.77,.468]]){
    poly('puddle',[u-w,v-d],[u+w,v-d+.22],[u+w,v+d+.22],[u-w,v+d]);
  }
  // Old tyres mark the edge of a small patch of currants.
  panel('Tyres',721.868,21.616,715.261,20.476,'#302f2f',{fenceWidth:.166});
  for(const p of [[707.365,23.411,.954],[710.667,28.696,1.278],[712.316,26.975,2.177],
    [713.273,26.485,2.516],[714.502,23.352,2.721],[715.173,21.71,2.268],[716.775,22.071,2.352],
    [718.872,22.503,2.662],[720.614,22.901,2.295],[722.082,23.36,1.944],
    [720.461,26.97,2.197],[724.19,24.997,1.391],[714.29,30.4,1.874]])bush(...p);
  // A low wooden fence, the red double gate and the blue edged garage.
  panel('YardWall',688.582,-1.815,690.659,-1.754,'#c6c3a9',{high:1.93});
  gate(690.659,-1.754,694.664,-1.182,'#92b198',{rim:'#5d6654',inset:true});
  panel('YardWall',694.664,-1.182,695.418,-3.027,'#ae805e',{high:2.01});
  const grey='#9b9481';
  panel('Laths',694.56,-1.213,694.181,.277,grey);
  panel('Laths',694.181,.277,702.092,1.247,grey);
  panel('Laths',702.092,1.247,703.147,-1.893,grey);
  panel('YardWall',703.186,-1.899,703.794,-1.894,oyster);
  panel('RustGate',703.794,-1.894,708.212,-1.202,'#9b463a');
  panel('YardWall',708.212,-1.202,708.651,-1.072,oyster);
  panel('YardWall',712.773,-.456,713.369,-.481,oyster);
  poly('pavers',[702.939,-2.019],[708.509,-1.137],[707.701,3.813],[702.137,2.921]);
  for(let i=0;i<7;i++){
    const u=703.202+i*.823,v=-1.884+i*.13;
    poly('square',[u,v],[u+.201,v+.023],[u-.498,v+4.161],[u-.693,v+4.138]);
  }
  turnout('garage',[708.516,-1.234],[713.273,-.592],[712.493,4.213],[710.285,4.118],
    [711.429,7.166],[702.043,5.666],[702.743,3.177],[707.689,3.859]);
  poly('gravel',[690.41,-1.793],[694.275,-1.144],[693.616,3.477],[688.611,3.106]);
  // The hatchback is on the unpaved strip, clear of the footway.
  car(706.146,4.797,-1.748,'#212530','hatch',{l:3.983,w:1.687,h:1.482,smallHatch:true});
  panel('WaveRail',713.397,-.449,712.559,3.075,ash,{pillar:'#d6c38c',count:2});
  panel('WaveRail',712.559,3.075,723.223,4.868,ash,{pillar:'#d6c38c',count:6});
  panel('WaveRail',723.223,4.868,723.764,.974,ash,{pillar:'#d6c38c',count:2});
  tree(696.641,-.994,3.986);tree(719.752,2.752,4.118);
  bush(717.216,2.817,1.242);bush(714.164,1.487,.72);
  bush(696.831,-1.521,1.282);bush(695.688,-.697,1.174);
  wire.push([693.447,2.814]);
  detailBeyondArches(context);
}

function drawTitovkaArches(B,world,h,m,q){
  const base=world.ground(...m.sill),annex=m.archWing==='annex',porch=m.archWing==='porch';
  const H=annex?3.218:porch?4.128:7.676;
  const concrete='#a19d8a',brick='#9b5136',tone=annex?brick:concrete;
  const footing='#968b73',seam='#686253',cap='#796f5b',strip='#ada997';
  const p=h.p,centre=B.frame(h.x,base,h.z,Math.atan2(p[3]-p[5],p[4]-p[2]));
  const W=Math.hypot(p[4]-p[2],p[5]-p[3]),D=Math.hypot(p[2]-p[0],p[3]-p[1]);
  centre.box(0,-.8,0,W,.977,D,footing);
  centre.box(0,.177,0,W-.217,.148,D-.216,'#534f44');
  // Interior cross-wall and exposed slab. Leave the openings open through
  // the full wall thickness so the reveals change as the player walks past.
  if(!annex&&!porch){
    centre.box(-.991,3.843,0,W-2.297,.222,D-.322,'#6a6251');
    centre.box(W*.5-1.144,3.843,-1.621,1.995,.222,D-3.601,'#6a6251');
    centre.box(.667,.32,.115,.284,H-1.024,D-1.32,'#615e51');
    centre.box(-.934,.32,.617,W*.64,H-.942,.283,'#585346');
  }else if(annex)centre.box(0,H-.258,0,W,.255,D,cap);
  else centre.box(0,H-.56,0,W-.144,.224,D-.138,'#696355');
  for(let i=0;i<4;i++){
    const j=i*2,t=(j+2)%8,dx=p[t]-p[j],dz=p[t+1]-p[j+1];
    const F=B.frame(p[j]+dx*.5,base,p[j+1]+dz*.5,Math.atan2(-dz,dx));
    const {box,plane,p:P,s}=F,L=Math.hypot(dx,dz),r=L*.5;
    const dark='#625e54',inside='#4e4b40',depth=.338;
    const field=(l,b,x,y,c=tone)=>{
      if(x-l<=.001||y-b<=.001)return;
      const w=x-l,mid=(l+x)/2;
      plane(mid,b,0,w,y-b,c,annex?'brick':'',s);
      plane(mid,b,-depth,w,y-b,inside,'',.761);
    };
    const joint=(l,b,x,y,c=seam)=>{
      if(!q||x<=l||y<=b)return;
      plane((l+x)*.5,b,.008,x-l,y-b,c);
    };
    const horizontal=(l,x,y,d,c)=>{
      B.quad(P(l,y),P(x,y),P(x,y,-depth),P(l,y,-depth),c,'',d);
    };
    function row(b,y,openings,sill,spring,rx,ry,left=-r,right=r){
      field(left,b,right,sill);field(left,spring+ry,right,y);
      let prev=left;
      for(const mid of openings){
        const l=mid-rx,x=mid+rx;
        field(prev,sill,l,spring+ry);prev=x;
        horizontal(l,x,sill,.96,footing);
        for(const z of [l,x]){
          B.quad(P(z,sill),P(z,spring),P(z,spring,-depth),P(z,sill,-depth),dark,'',z===l?.85:.655);
        }
        if(!ry)horizontal(l,x,spring,.58,dark);
        else{
          const n=q?13:6;
          for(let k=0;k<n;k++){
            const angle=k*Math.PI/n,next=(k+1)*Math.PI/n;
            const a=mid-rx*Math.cos(angle),A=mid-rx*Math.cos(next);
            const c=spring+ry*Math.sin(angle),C=spring+ry*Math.sin(next);
            B.quad(P(a,c),P(A,C),P(A,spring+ry),P(a,spring+ry),tone,'',s);
            B.quad(P(a,c,-depth),P(A,C,-depth),P(A,spring+ry,-depth),P(a,spring+ry,-depth),inside,'',.72);
            B.quad(P(a,c),P(A,C),P(A,C,-depth),P(a,c,-depth),dark,'',.755-.267*Math.sin(angle));
          }
        }
        if(!annex){
          if(q){
            for(const z of [l-.202,x+.152])joint(z,b+.113,z+.012,y-.233);
            for(let yy=sill+.412;yy<spring+.149;yy+=.638){
              joint(l-.318,yy,l,yy+.018);joint(x,yy,x+.409,yy+.018);
            }
          }
        }
      }
      field(prev,sill,right,spring+ry);
    }
    if(annex){
      if(i===2){
        row(.158,2.879,[-.78],.991,2.271,.452,0,-r,0);
        row(.158,2.879,[.818],.303,2.271,.452,0,0,r);
      }else if(i===3){
        row(.158,2.879,[-1.01],.303,2.422,.564,0);
      }else field(-r,.158,r,2.9);
      box(0,2.862,-.142,L,.35,.393,cap);
    }else{
      const primary=i===3,side=i===2;
      const bays=(n)=>Array.from({length:n},(_,k)=>L*((k+.5)/n-.5));
      const openings=porch?(side||primary?[0]:[]):primary?bays(4):side?[-2.143,1.567]:i===0?[-2.431,.013,2.428]:[-2.13,1.87];
      const stair=side&&!porch,stop=stair?-.994:-r;
      if(stair){
        // The tall side arch lights the stair. The intermediate floor
        // stops at the return, leaving one opening across both levels.
        row(.158,7.649,[-2.301],1.22,6.01,.851,.872,-r,stop);
        field(stop,.158,r,3.866);
        row(3.866,7.649,[.212,2.469],4.697,6.287,.582,.675,stop,r);
        if(q){
          for(let j=0;j<20;j++){
            const l=-3.711+.201*j;
            box(l,.34+j*.182,-1.018,.216,.146,1.071,'#615445');
            if(j%3===0)box(l,.437+j*.182,-.516,.039,.873,.039,'#4e4235');
          }
          for(const d of [-.516,-1.524]){
            B.rod(P(-3.79,.325,d),P(.171,3.899,d),.079,'#443933',6);
            B.rod(P(-3.79,1.303,d),P(.171,4.877,d),.032,'#4e4338',5);
          }
        }
      }else{
        row(.158,3.866,openings,1.043,2.644,porch?.81:.579,.697);
        if(!porch)row(3.866,7.649,primary?bays(4):bays(3),4.697,6.287,.582,.675);
        else field(-r,3.865,r,H);
      }
      // A regular lower block course gives way to rough poured shuttering.
      for(let y=.183;y<H-.01;y+=3.654){
        const stop=Math.min(H,y+.835);
        const left=y>1&&stair?-.994:-r;
        plane((left+r)/2,y,.003,r-left,stop-y,strip);
        for(let l=left+.113;l<r-.05;l+=1.392)joint(l,y,l+.026,stop);
        for(const b of [y+.384,stop-.039])joint(left,b,r,b+.029);
        joint(left,y-.012,r,y+.031,footing);
      }
      for(const y of [3.374,3.771,4.449,6.977,H-.712,H-.201])if(y<H){
        const left=y<6.9?stop:-r;
        if(y===3.374||y===6.977){
          plane((left+r)/2,y+.021,.009,r-left,.073,'#908a78');
          for(let x=left+.172;q&&x<r-.09;x+=.683){
            const w=.103+.087*Math.sin(11.34*x),e=.186+.151*Math.cos(23.4*x);
            B.tri(P(x,y+.117,.011),P(x+w,y+.116,.011),P(x+w*.33,y+.116-e*.334,.011),'#716a54',.876);
          }
        }
        joint(left,y,r,y+.034);
        if(q)for(let k=left+.068;k<r-.09;k+=1.2)joint(k,y-.081,k+.021,Math.min(y+.368,H));
      }
      box(0,H-.122,-.16,L+.026,.144,.386,cap);
      if(q){
        for(let j=0;j<L*1.282;j++){
          const x=-r+.139+(L-.345)*(j/(L*1.282));
          const y=H-.131,lower=y-.139-.492*Math.pow(Math.sin(j*4.43),2);
          B.tri(P(x,y,.018),P(x+.039,y,.018),P(x+.027,lower,.018),'#776954',.83);
        }
        for(const k of i===2?[.06,.112,.191,.314,.349,.64]:[.044,.088,.63,.747,.808]){
          const x=(k-.5)*L,bend=Math.sin(x*5.2);
          if(!porch)B.rod(P(x,H-.1,-.114),P(x+.087*bend,H+.266+.155*bend,-.085),.018,'#594837',4);
        }
      }
    }
  }
}


function drawArchedRowReturn(B,F,L,H,q,i,m,{window,rod,door,arc}){
  if(drawBrickworkReturn(B,F,L,H,q,i,m,window,rod))return true;
  if(drawGardensReturn(B,F,L,H,q,i,m,window,rod))return true;
  if(drawSplitReturn(B,F,L,H,q,i,m,window,rod))return true;
  if(m.noReturns||m.tit==='peachEnd'&&i===2)return true;
  const {p,box,plane}=F,k=m.tit,r=L/2;
  if(k==='ashlar'&&i===2){
    for(const x of [-r+.191,r-.193])box(x,.232,.021,.387,H-.265,.083,'#683a2d');
    window(-r+1.347,1.411,.932,1.186,'#703f2f',false,2);
    return true;
  }
  if(k==='atticBuff'&&i===2){
    window(0,H+.193,.884,1.164,'#734231',false,6);
    window(.039,1.134,1.092,1.385,'#72412f');
    return true;
  }
  if(k==='walledGarden'&&i===2){
    const x=r-2.084,green='#2e5550';
    door(x,.123,.993,2.079,'#806856','#dad8ce');
    if(q){
      box(x,.049,.317,1.163,.126,.65,'#887865');
      for(const d of [0,.449,.902])for(let j=0;j<12;j++){
        const pt=(n,z)=>p(x+.906*Math.cos(n),2.27+.463*Math.sin(n),z);
        const a=j*Math.PI/12,b=a+Math.PI/12;
        B.rod(pt(a,d),pt(b,d),.027,green,5);
        if(d>0)B.quad(pt(a,d-.456),pt(b,d-.456),pt(b,d),pt(a,d),'#447464','',.94);
      }
    }
    window(-r+2.188,1.239,1.036,1.338);
    return true;
  }
  return false;
}
function drawArchedRowFace(B,F,L,H,q,m,{window,rod,chimney,door,arc}){
  const {box,plane,p,post}=F,k=m.tit,r=L/2;
  const white='#e4dfd1',dark='#623831',slate='#505454';
  if(drawBranchFace(B,F,L,H,q,m,{window,rod,chimney,door,arc}))return true;
  if(k==='pineGarage'||k==='azureTrim'){
    const pine=k==='pineGarage',pitch=m.pitch;
    const c=pine?'#327056':'#934334',rim=pine?'#7b7970':'#587689',brick=m.gableColor;
    const h=H+pitch+.09;
    plane(0,.098,.038,L,.344,pine?'#806956':'#944433');
    door(0,.037,2.637,2.157,'#9b9485',c);
    box(0,2.282,.079,2.914,.162,.116,'#a8a397');
    if(q){
      for(const d of [-1,1])rod(0,h,.18,d*(r+.166),H-.036,.18,.061,rim);
      for(let j=.136;j<pitch*.693;j+=.124){
        const w=(r-.04)*(1-(j-.04)/pitch);
        plane(0,H+j-.101,.056,2*w,.102,brick);
        plane(0,H+j+.001,.06,2*w,.017,'#9d9681');
        for(let x=-w+.045;x<w;x+=.29)plane(x,H+j-.101,.063,.012,.101,'#968f7b');
      }
    }
    const a=H+pitch*.7,w=r*.255;
    B.tri(p(-w,a,.094),p(w,a,.094),p(0,h-.3,.094),'#2d302f',.94);
    if(q){
      box(0,a-.034,.119,w*2+.178,.072,.089,rim);
      box(0,a,.116,.034,h-a-.253,.047,rim);
    }
  }else if(k==='ashlar'){
    plane(0,.099,.034,L,.388,'#7b533e');
    for(const x of [-r+.19,1.812,r-.189]){
      plane(x,.319,.047,.388,H-.388,dark,'brick');
      if(q)for(let i=0;i<17;i++)box(x,.359+i*.176,.051,i%2?.371:.406,.161,.03,i%3?dark:'#784636');
    }
    for(const [j,x] of [-2.347,-.731].entries()){
      plane(x,1.27,.028,1.288,1.691,dark,'brick');
      window(x,1.384,.914,1.326,dark,false,j+4);
      if(q)for(const d of [-1,1])box(x+.478*d,1.349,.124,.045,1.437,.039,white);
    }
    if(q)for(const x of [r-.716,r-.557]){
      post(x,2.952,.097,.025,.113,'#54433c');
      post(x,3.015,.104,.047,.048,'#d7cdb5');
    }
    chimney(.745,-4.32,2.717,'#754530');
    if(q)orchardAntenna(F,-1.34,H+2.004,-3.93);
  }else if(k==='mint'){
    for(const d of [-1,1])box(d*(r-.249),.287,.033,.504,H-.308,.032,white);
    for(let i=0;i<3;i++){
      const x=-1.85+1.836*i;
      plane(x,1.143,.031,1.255,1.682,white);
      window(x,1.228,.932,1.492,white,false,i?4:6);
      if(!i&&q)box(x+.054,2.177,.074,.777,.076,.06,white);
    }
    for(const d of [-1,1])rod(d*(r+.05),H+.09,.118,0,H+m.pitch+.122,-r,.046,'#daded8');
    chimney(-1.049,-4.218,2.781,'#80513c');
    if(q){
      box(r-.389,1.96,.073,.291,.205,.048,'#9baca4');
      for(const d of [-1,1])box(r-.389,2.055+d*.087,.099,.272,.022,.009,'#d7d4be');
      rod(r-.737,.152,.108,r-.737,3.911,.32,.034,'#747363');
    }
  }else return false;
  return true;
}

function drawArchedRowProp(B,F,o,q,rod,relief,k){
  const {box,plane,p}=F,{paint,step:L}=o,r=L*.5;
  if(drawBranchProp(B,F,o,q,rod,relief,k))return true;
  if(k==='Rubble'){
    const n=o.small?7:13,h=o.small?.434:1.034;
    const point=(i,d)=>{
      const a=i*2*Math.PI/n;
      return p(r*Math.cos(a)*(d?.378:1),d?h*(.654+.135*Math.sin(2.782*i)):-.13,
        o.fenceWidth*Math.sin(a)*(d?.235:.558));
    };
    for(let i=0;i<n;i++){
      const c=i%2?'#8a806f':'#847968',s=.96+.14*Math.sin(i*1.411);
      B.quad(point(i,0),point(i+1,0),point(i+1,1),point(i,1),c,'',s);
      B.tri(point(i,1),point(i+1,1),p(.022,h,0),c,1.12);
    }
    if(q)for(let i=0;i<(o.small?21:88);i++){
      const f=Math.sqrt((i+.5)/(o.small?21:88)),a=i*2.4124;
      const x=r*f*Math.cos(a),z=o.fenceWidth*f*.548*Math.sin(a);
      const y=h*(.91-f*.992)+.082,l=.084+.049*Math.sin(i*4.006);
      const c=['#b5a488','#aa6649','#bcb7ac','#787166','#938c7d'][i%5];
      B.tri(p(x-l,y,z-l),p(x+l,y-.056,z-l),p(x,y+.137,z),c,.87);
      B.tri(p(x-l,y,z-l),p(x,y+.137,z),p(x,y,z+l),c,1.056);
    }
  }else if(k==='Stems'){
    if(!q)return true;
    const c=['#848038','#4e562d','#7a783d','#82714a','#647538'];
    for(let i=0;i<Math.floor(L*(q>1?20:9));i++){
      const x=-r+(i*.618033988%1)*L,y=relief(x)-.098,z=.287*Math.cos(i*1.325);
      const h=.304+.131*Math.sin(i*2.176),dx=.157*Math.sin(i*3.59);
      const w=q>1?.024:.049;
      B.tri(p(x-w,y,z),p(x+w,y,z+.016),p(x+dx,y+h,z-.012),c[i%5],.927);
      B.tri(p(x,y,z-w),p(x,y,z+w),p(x-.113,y+h*.863,z+dx),c[(i+2)%5],.985);
      if(q>1){
        const edge=p(x-dx*.4,y+h*.824,z+.08);
        B.tri(p(x+w*.5,y,z-.048),p(x-w,y,z-.011),edge,c[(i+3)%5],.856);
      }
    }
  }else if(k==='Tyres'){
    const m=Math.max(2,Math.floor(L/.762));
    for(let j=0;j<m;j++){
      const x=L*((j+.5)/m-.5),y=relief(x)-.038-.079*Math.cos(j*.874);
      const pt=(i,d,t)=>p(x+d*Math.cos(i),y+d*Math.sin(i),t);
      const N=q?10:5;
      for(let i=0;i<N;i++){
        const a=i*Math.PI/N,b=a+Math.PI/N;
        B.quad(pt(a,.351,-.084),pt(a,.351,.084),pt(b,.351,.084),pt(b,.351,-.084),paint,'',.761+.377*Math.sin(a));
        for(const z of [-.084,.084])
          B.quad(pt(a,.351,z),pt(b,.351,z),pt(b,.206,z),pt(a,.206,z),paint,'',.84);
      }
    }
  }else if(k==='Laths'){
    const n=Math.ceil(L/.147),a=relief(-r),b=relief(r);
    for(const y of [.164,.717])rod(-r,a+y,-.04,r,b+y,-.04,.046,'#827e6f');
    for(let i=0;i<n;i++){
      const x=(i+.5)*L/n-r,y=relief(x),d=.016*Math.cos(i*1.77),h=.859+.026*Math.sin(i*3.097);
      if(q>1)box(x,y+.071,d,.088,h,.043,paint);
      else plane(x,y+.068,d,.088,h,paint);
    }
    for(let i=0;i<=Math.ceil(L/2.1);i++){
      const x=L*i/Math.ceil(L/2.1)-r;
      box(x,relief(x)-.096,-.061,.088,1.07,.091,'#766f5f');
    }
  }else if(k==='YardWall'){
    const a=relief(-r),b=relief(r),height=o.high||2.208;
    const fill=(y,h,t,c,m='')=>{
      for(const d of [-t,t])
        B.quad(p(-r,y+a,d),p(r,y+b,d),p(r,h+b,d),p(-r,h+a,d),c,m,.94);
    };
    fill(-.155,.393,.123,'#8e4835');
    fill(.392,height,.12,paint,'brick');
    rod(-r,a+height,0,r,b+height,0,.077,'#ac9f87');
    for(const x of [-r,r])box(x,relief(x)-.111,0,.063,height+.151,.251,paint);
  }else if(k==='RustGate'){
    const cut=-r+1.064,centre=(r+cut)*.5,s=[-r,cut,centre,r],trim='#79362c';
    for(const x of s)box(x,relief(x)-.121,0,.104,2.315,.153,trim);
    for(let i=0;i<3;i++){
      const x=s[i],X=s[i+1],w=X-x,b=relief((x+X)/2);
      box((x+X)/2,b+.037,.026,w-.076,2.051,.077,paint);
      if(q){
        for(const y of [.08,1.036,2.05])box((x+X)/2,b+y,.061,w-.064,.062,.032,trim);
        for(let j=0;j<7;j++){
          const u=x+w*(.146+.102*j);
          B.tri(p(u,b+1.493,.069),p(u+.058,b+1.399,.069),p(u+.069,b+1.298+.062*Math.cos(j*2.36),.069),'#a3543e',.86);
        }
      }
    }
    box(cut-.32,1.144,.093,.132,.065,.044,'#52483c');
  }else if(k==='WaveRail'){
    // The white cast panels have a shallow, rounded crest over two rows
    // of slots. Keep the actual gaps up close instead of a solid wall.
    const C=o.count,w=L/C,t=o.pillar||paint;
    for(let j=0;j<=C;j++){
      const x=w*j-r,b=relief(x);
      box(x,b-.137,0,.122,1.377,.146,t);
      box(x,b+1.238,0,.146,.039,.159,t);
      if(j===C)break;
      const X=x+w,end=relief(X),n=q?13:7;
      const Y=f=>b+(end-b)*f,D=f=>1.083-.081*Math.cos(2*Math.PI*f);
      for(let i=0;i<n;i++){
        const f=i/n,g=(i+1)/n,u=x+f*w,U=x+g*w;
        for(const d of [-.046,.046])
          B.quad(p(u,Y(f)+D(f),d),p(U,Y(g)+D(g),d),p(U,Y(g)+D(g)+.086,d),p(u,Y(f)+D(f)+.086,d),paint,'',.987);
        if(q&&i)box(u,Y(f)+.11,0,.053,D(f)-.082,.077,paint);
      }
      const rail=(a,A,h,H,thick)=>{
        for(const d of [-.048,.048])
          B.quad(p(a,h,d),p(A,H,d),p(A,H+thick,d),p(a,h+thick,d),paint,'',.965);
      };
      for(const [h,t] of [[.027,.149],[.582,.092]])rail(x,X,b+h,end+h,t);
      rail(x,x+w*.44,b+.599,Y(.44)+.166,.089);
      rail(x+w*.56,X,Y(.56)+.166,end+.599,.089);
    }
  }else return false;
  return true;
}



function paintTitovkaTurnout(g,{a,base,turnout},q){
  const rubble=turnout==='corner',garage=turnout==='garage';
  const l=garage?701:678,b=garage?-2:8;
  g.save();g.clip();g.translate(...base);g.rotate(-a);
  g.fillStyle=rubble?'#82765b':garage?'#998976':'#817266';g.fillRect(l,b,33,30);
  let seed=127;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  if(q)for(let i=0;i<870;i++){
    const u=l+rand()*(garage?14:33),v=b+rand()*(garage?11:30);
    g.fillStyle=rubble&&i%3?'#5c712477':i%3?'#3e2d242b':'#e7d5ad42';
    g.beginPath();g.ellipse(u,v,.07+rand()*.697,.043+rand()*.343,rand()*3,0,Math.PI*2);g.fill();
  }
  const lines=garage?[[707.05,6.937,709.701,4.031,710.734,-.861],[708.832,7.36,711.024,4.281,711.983,-.822]]:
    rubble?[]:[[685.54,5.74,686.14,11.38,680.15,35.86],[682.742,33.961,685.242,11.16,694.941,16.734],
      [684.779,20.584,695.512,17.777,702.564,23.91],[700.713,19.582,685.227,14.18,685.24,5.723]];
  for(const [x,z,c,d,y,t] of lines){
    const ang=Math.atan2(y-x,t-z);
    for(const delta of [-.79,.79]){
      const dx=delta*Math.cos(ang),dz=-delta*Math.sin(ang);
      g.beginPath();g.moveTo(x+dx,z+dz);g.quadraticCurveTo(c+dx,d+dz,y+dx,t+dz);
      g.lineWidth=.73;g.strokeStyle='#48322855';g.stroke();
      g.lineWidth=.486;g.strokeStyle='#aa957f96';g.stroke();
      g.lineWidth=.276;g.strokeStyle='#59423373';g.stroke();
      if(q>1){g.setLineDash([.055,.111]);g.strokeStyle='#35292050';g.stroke();g.setLineDash([])}
    }
  }
  g.restore();
}

// Five-door hatch opposite the unroofed corner. Its collision box and
// tyre contact points are the same dimensions as the parked mesh.
function drawMochalinaHatch(B,F,o,q){
  const {p,box}=F,{color,l,w,h}=o,L=l/2,W=w/2;
  const iron='#13191d',bright='#979b99',black='#1b1b1c',tint='#30414b',trim='#2c323b';
  const rod=(a,b,r,c)=>B.rod(a,b,r,c,5);
  const corners=[[-1,1],[1,1],[1,-1],[-1,-1]];
  function ring(y,r,f,b,k){
    const out=[];
    for(const [x,z] of corners){
      const t=z>0?f:b;
      const a=p(x*(r-k),y,t),b0=p(x*r,y,t-z*k);
      if(x===z)out.push(a,b0);else out.push(b0,a);
    }
    return out;
  }
  function strip(A,C,c,shade=1){
    for(let i=0;i<A.length;i++){
      const n=(i+1)%A.length;
      B.quad(A[i],A[n],C[n],C[i],c,'',shade*[.79,1.05,.866,.823,.72,.68,.767,.718][i%8]);
    }
  }
  if(o.roofBasket)drawHatchBasket(B,F,h,q);
  const estate=o.longRoof,back=o.roundBack?.158:estate?-.143:0;
  const sill=ring(.177,W-.068,L-.152,-L+.162,.199);
  const lower=ring(.309,W-.025,L-.019,-L+.017,.167);
  const bumper=ring(.584,W,L,-L,.166),belt=ring(.755,W-.004,L-.134,-L+.068,.172);
  const waist=ring(.908,W-.046,.912,-L+.167+back*.267,.132);
  strip(sill,lower,trim,.767);strip(lower,bumper,color,1.013);strip(bumper,belt,color,1.431);
  strip(belt,waist,color,1.184);
  const base=ring(.92,W-.066,.862,-L+.19+back*.34,.096);
  const top=ring(h-.248,W-.137,.378,-L+.379+back*.733,.09);
  const high=ring(h-.092,W-.196,.063,-L+.493+back,.127);
  strip(waist,base,iron,.899);
  strip(base,top,tint,1.006);strip(top,high,'#435764',.946);
  const lip=ring(h-.048,W-.207,.039,-L+.506+back,.139);
  strip(high,lip,color,1.186);
  for(let i=0;i<8;i++)B.tri(lip[i],lip[(i+1)%8],p(0,h,-.69),color,i===1?1.531:1.174);
  const n=q>1?18:q?13:8;
  for(const d of [-1,1]){
    const [x,y,z]=p(0,0);
    const side=B.frame(x,y,z,F.a+d*Math.PI/2);
    const edge=(u,Y,v)=>p(d*u,Y,v);
    const dPillar=estate?[-2.028,-1.92,-1.856,.08,color]:
      [-1.733-back*.506,-1.508-back*.2,-1.421,.089,color];
    for(const [v,a,b,r,t] of [[.804,.301,.029,.045,color],o.roofBasket?[-.694,-.747,-.81,.056,iron]:[-.194,-.249,-.264,.044,iron],
      [-1.12,-1.087,-1.052,estate?.053:.014,iron],dPillar]){
      const mid=edge(W-.127,h-.246,a);
      rod(edge(W-.057,.922,v),mid,r*.82,t);
      rod(mid,edge(W-.184,h-.077,b),r*.81,t);
    }
    rod(edge(W-.049,.924,.776),edge(W-.049,.924,estate?-1.926:-1.648),.014,'#57595a');
    if(q){
      // A-pillar mirror, both handles and the lower crease.
      box(d*(W+.037),.954,.62,.183,.092,.146,color);
      box(d*(W+.049),.969,.55,.124,.063,.029,'#79848d');
      for(const v of (o.roofBasket?[-.56]:[-.034,-1.021])){
        box(d*(W-.001),.787,v,.037,.036,.172,'#555b62');
        box(d*W,.801,v,.048,.021,.131,trim);
      }
      rod(edge(W-.02,.329,-1.364),edge(W-.02,.329,1.391),.016,'#33373b');
      if(estate){
        box(d*(W+.003),.536,-.035,.037,.058,3.994,'#494948');
        box(d*(W-.018),.249,-.039,.049,.097,1.912,'#494747');
        const x=d*(W-.216);
        let last=p(x,h-.047,.048);
        for(const [z,y] of [[-.277,h+.079],[-1.567,h+.078],[-1.912,h-.057]]){
          const pt=p(x,y,z);
          rod(last,pt,.035,trim);
          last=pt;
        }
        for(const z of [-.439,-1.337]){
          box(x,h+.007,z,.083,.087,.168,black);
          if(o.forestPair)continue;
          box(0,h+.074,z,1.596,.058,.081,'#696e69');
          box(d*.797,h+.072,z,.067,.067,.103,iron);
        }
        if(!o.forestPair)rod(edge(W-.198,.869,-L+.104),edge(W-.168,.536,-L-.009),.061,'#892325');
      }
      for(const v of (o.roofBasket?[.763,-.717]:[.763,-.232,-1.132])){
        const A=edge(W-.046,.907,v),M=edge(W+.002,.581,v-.035),C=edge(W-.023,.29,v+.019);
        rod(A,M,.007,iron);rod(M,C,.007,iron);
      }
      rod(edge(.519,.788,L-.239),edge(.536,.901,.993),.011,'#464a51');
      rod(edge(.12,.929,.86),edge(.498,.948,.799),.014,'#181e22');
    }
    for(const v of (estate?[-1.314,1.356]:[-1.237,1.239])){
      const c=-d*v,r=.301;
      for(let j=0;j<n;j++){
        const a=j*2*Math.PI/n,t=(j+1)*2*Math.PI/n;
        const pt=(A,z)=>side.p(c+Math.sin(A)*r,r+.011+Math.cos(A)*r,z);
        B.quad(pt(a,W-.202),pt(t,W-.202),pt(t,W+.018),pt(a,W+.018),black,'',.936);
        if(q&&Math.cos(a)>.014)rod(pt(a,W+.011),pt(t,W+.011),.033,'#17191b');
      }
      side.disk(c,.312,W+.02,r,black,.826,n);
      side.disk(c,.312,W+.024,.209,o.roofBasket?'#8f8271':'#bbbcb6',.912,n);
      side.disk(c,.312,W+.026,.184,'#777978',.885,n);
      side.disk(c,.312,W+.028,.123,'#a7aaa9',1,n);
      if(q){
        for(let i=0;i<12;i++){
          const a=Math.PI*i/6,t=a+.135;
          const pt=(a,r)=>side.p(c+Math.sin(a)*r,.312+Math.cos(a)*r,W+.031);
          B.quad(pt(a,.074),pt(a+.218,.074),pt(t+.204,.195),pt(t,.195),'#c3c4bf','',.867);
        }
        side.disk(c,.312,W+.036,.049,'#62686b',1,11);
      }
    }
    const lamp=(r,y,z)=>p(d*r,y,z);
    const light='#d0d5d3',red='#bc2826';
    B.quad(lamp(.432,.564,L+.026),lamp(.685,.561,L+.029),lamp(.684,.727,L-.075),lamp(.471,.702,L-.058),light,'',1.138);
    B.quad(lamp(.685,.561,L+.029),lamp(.824,.589,L-.114),lamp(.81,.714,L-.184),lamp(.684,.727,L-.075),light,'',.936);
    if(o.highLamps){
      const base=lamp(W-.15,.673,-L-.017),mid=lamp(W-.113,1.016,-L+.094);
      const top=lamp(W-.197,h-.076,-L+.291);
      rod(base,mid,.071,'#a32f2f');
      rod(mid,top,.061,red);
      rod(lamp(W-.15,.729,-L-.063),lamp(W-.129,.812,-L-.035),.044,'#ebdbb3');
      if(q)rod(lamp(W-.111,1.016,-L+.05),lamp(W-.177,h-.137,-L+.222),.019,'#eb5044');
    }
    const tail=o.forestPair?'#762b30':red;
    B.quad(lamp(.478,.579,-L-.022),lamp(.688,.582,-L-.021),lamp(.684,.797,-L+.056),lamp(.469,.764,-L+.034),tail,'',1.115);
    B.quad(lamp(.688,.582,-L-.021),lamp(.855,.584,-L+.145),lamp(.83,.798,-L+.191),lamp(.684,.797,-L+.056),red,'',.933);
    B.quad(lamp(.855,.584,-L+.145),lamp(.856,.609,-L+.388),lamp(.828,.781,-L+.457),lamp(.83,.798,-L+.191),red,'',.872);
    if(o.roundBack){
      B.quad(lamp(.58,.777,-L+.047),lamp(.683,.772,-L+.041),
        lamp(.667,.976,-L+.239),lamp(.522,.946,-L+.216),red,'',1.106);
      B.quad(lamp(.683,.772,-L+.041),lamp(.835,.765,-L+.168),
        lamp(.757,.946,-L+.331),lamp(.667,.976,-L+.239),red,'',.936);
      for(const y of [.619,.728])rod(lamp(.471,y,-L+(y-.623)*.247-.019),
        lamp(.686,y,-L+(y-.623)*.247-.021),.021,y<.68?'#e1934a':'#d7c8b3');
      rod(lamp(0,.841,-L+.112),lamp(.047,.789,-L+.029),.014,bright);
      rod(lamp(0,.707,-L+.009),lamp(.047,.789,-L+.029),.014,bright);
    }
    if(q){
      rod(lamp(.506,.682,-L),lamp(.677,.682,-L),.019,'#eb6143');
      rod(lamp(.489,.589,L+.026),lamp(.677,.589,L+.026),.017,'#9b9d92');
      rod(lamp(.72,.639,L-.049),lamp(.785,.642,L-.112),.019,'#e59841');
    }
  }
  box(0,.307,L-.007,1.137,.134,.047,iron);
  box(0,.534,L-.024,.898,.136,.075,black);
  box(0,.382,L+.022,.461,.106,.017,'#dddcd5');
  box(0,.345,-L-.013,.466,.106,.013,'#dcdcd4');
  if(q){
    for(const y of [.557,.606,.646])box(0,y,L+.02,.849,.013,.018,bright);
    F.disk(0,.603,L+.037,.061,bright,.944,12);
    F.disk(0,.603,L+.043,.042,iron,.947,12);
    box(0,h-.068,estate?-1.929:-1.579,1.129,.048,.12,trim);
    if(estate){
      box(0,.266,-L,1.381,.068,.071,trim);
      box(0,.608,-L+.01,.347,.036,.047,iron);
      if(o.forestPair){
        // Tinted horizontal lights and a dark infill panel under the
        // tailgate glass, with slim silver trim below.
        box(0,.595,-L-.008,.955,.161,.038,'#383337');
        box(0,.579,-L-.019,1.262,.019,.016,'#b4b1a9');
        box(0,.699,-L-.027,.162,.026,.008,'#ccc7bb');
        for(const d of [-1,1]){
          box(.417*d,.61,-L-.032,.122,.094,.014,'#7f272b');
          box(.738*d,.619,-L+.036,.097,.097,.059,'#682e38');
          box(.541*d,.646,-L-.019,.095,.086,.02,'#ada79c');
        }
      }
      rod(p(-.447,.902,-L+.127),p(.447,.902,-L+.127),.024,'#b1b2ac');
      box(0,h-.076,-1.937,.432,.048,.124,'#bb2f1e');
    }
    rod(p(.03,h-.03,-1.248),p(.03,h+.217,-1.415),.012,iron);
    rod(p(0,.908,-L+.158+back*.314),p(.405,.948,-L+.187+back*.368),.016,iron);
  }
}
