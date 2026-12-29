'use strict';

// At the three-way circle by the museum the striped forks are paint on
// pavement. The two sides of each fork are still distinct one-way arcs in
// the street graph. Share this outline among ground, kerbs and navigation.
function makeMuseumCircle(site){
  const axis=site(-949.05,2060.45,-1.405);
  const c=[587.91,17.24],edge=12.52,lawn=10.05,lanes=16.48;
  const outline=[],strips=[];
  function append(path,bevel=false){
    const pts=[path[0]];
    const add=(start,finish,control)=>{
      const length=(l,r)=>Math.hypot(l[0]-r[0],l[1]-r[1]);
      const n=Math.ceil((control?length(start,control)+length(control,finish):length(start,finish))/.91);
      for(let j=1;j<=n;j++){
        const t=j/n,u=1-t;
        pts.push([0,1].map(k=>control?u*u*start[k]+2*u*t*control[k]+t*t*finish[k]:
          u*start[k]+t*finish[k]));
      }
    };
    for(let i=1;i<path.length;i++){
      const p=path[i];
      add(pts.at(-1),p.slice(-2),p.length===4?p.slice(0,2):null);
    }
    const coords=pts.map(([u,v])=>axis.point(u,v));
    if(!bevel)outline.push(...coords.flat());
    strips.push({pts:coords,low:false});
  }
  // Arcs are interrupted by the two narrow service drives. Coordinates
  // are measured from the direction of Lenina at Frunze, not true north.
  append([[532.17,2.65],[545.86,-1.22,565.38,-5.99],[582.81,-8.93],
    [591.52,-10.51,591.28,-13.68]]);
  append([[595.36,-14.51],[596.42,-9.62,600.66,-9.45],[611.38,-9.06,620.11,-8.46]]);
  append([[623.09,-1.74],[611.84,3.54,610.1,10.33],[607.99,17.46,608.37,36.29],
    [608.4,47.87],[608.22,60.87,609.05,61.78]]);
  // Overlap the two lanes at the merge by a metre, past the kerb ends.
  outline.push(...axis.point(610.38,63.26),...axis.point(604.92,68.13));
  append([[603.59,66.65],[583.47,44.82],[577.63,38.52,570.76,35.14],
    [555.28,27.23],[548.43,23.18,547.62,21.03]]);
  append([[543.37,22.29],[541.49,16,536.07,13.85],[530.62,11.94]]);
  // The border is flush on the outside and a step up at the lawn.
  function circle(r,count,low){
    const pts=Array.from({length:count+1},(_,i)=>{
      const t=i*Math.PI*2/count;
      return axis.point(c[0]+r*Math.cos(t),c[1]+r*Math.sin(t));
    });
    strips.push({pts,low});
  }
  circle(edge,90,true);circle(lawn,72,false);
  const island=axis.point(...c);
  const covers=s=>s.id===154319947||s.id>=201483127&&s.id<=201483132||
    s.id===201483133&&s.z>2585||s.id===154319938&&s.d<6&&s.z<2677;
  return {outline,strips,island,edge,lawn,lanes,c,axis,covers};
}

function mapMuseumCircle(ctx,apron,x,z,width,height){
  if(!apron||Math.abs(x-apron.island[0])>width/2+57||Math.abs(z-apron.island[1])>height/2+65)return;
  ctx.save();
  ctx.beginPath();
  for(let i=0;i<apron.outline.length;i+=2)ctx.lineTo(apron.outline[i],apron.outline[i+1]);
  ctx.closePath();ctx.fillStyle='#ffe3a3';ctx.fill();
  for(const [r,hex] of [[apron.edge,'#b8a88a'],[apron.lawn,'#94b679']]){
    ctx.beginPath();ctx.arc(...apron.island,r,0,Math.PI*2);
    ctx.fillStyle=hex;ctx.fill();
  }
  ctx.restore();
}

function paintMuseumApron(ctx,apron,x,z,size,q){
  if(!apron||x+size< -938||x> -827||z+size<2490||z>2708)return;
  const {outline,island,c,edge,lawn,lanes}=apron;
  ctx.save();
  ctx.lineJoin='round';ctx.lineCap='butt';
  ctx.fillStyle='#686767';
  ctx.beginPath();
  for(let i=0;i<outline.length;i+=2)ctx.lineTo(outline[i],outline[i+1]);
  ctx.closePath();ctx.fill();
  const tau=Math.PI*2;
  function show(r,col){
    ctx.beginPath();ctx.arc(island[0],island[1],r,0,tau);
    ctx.fillStyle=col;ctx.fill();
  }
  function trace(r,col,w){
    ctx.beginPath();ctx.arc(island[0],island[1],r,0,tau);
    ctx.strokeStyle=col;ctx.lineWidth=w;ctx.stroke();
  }
  for(const r of [edge+.13,lanes-2.85,lanes-.89,lanes+1.91])
    trace(r,'#28242120',.348);
  show(edge,'#84908a');
  // Concentric pavers, ochre scallops and a wine-coloured half disc.
  ctx.save();ctx.clip();
  ctx.translate(...island);
  for(let i=0;i<15;i++){
    const a=tau*i/15;
    for(const [r,col] of [[2.031,'#c7a86f'],[.606,'#9b6151']]){
      ctx.beginPath();ctx.arc(lawn*Math.cos(a),lawn*Math.sin(a),r,0,tau);
      ctx.fillStyle=col;ctx.fill();
    }
  }
  if(q){
    ctx.lineWidth=.024;ctx.strokeStyle='#403a336b';
    ctx.beginPath();
    for(let i=0;i<14;i++){
      const r=lawn+(edge-lawn)*(i/14);
      ctx.moveTo(r,0);ctx.arc(0,0,r,0,tau);
      const n=195+Math.round(i/3)*8;
      for(let j=0;j<n;j++){
        const a=tau*(j+.5*(i%2))/n,u=Math.cos(a),v=Math.sin(a);
        ctx.moveTo(u*r,v*r);ctx.lineTo(u*(r+.18),v*(r+.18));
      }
    }
    ctx.stroke();
  }
  ctx.restore();
  show(lawn,'#727f49');show(7.84,'#55483b');
  if(q){
    for(let j=0;j<620;j++){
      const phi=j*2.39996323,r=7.76*Math.sqrt((j+.5)/620);
      ctx.fillStyle=['#7b664b','#605036','#868048','#46392c','#5e6031'][j%5];
      ctx.fillRect(island[0]+Math.cos(phi)*r,island[1]+Math.sin(phi)*r,.167,.12);
    }
    show(.45,'#8e8a7f');
    trace(.45,'#47463f',.08);
  }
  for(const r of [lawn,edge]){
    trace(r,'#e1dcd0',.18);
    ctx.setLineDash([.89,1.79]);trace(r,'#434346',.193);ctx.setLineDash([]);
  }
  ctx.translate(-949.05,2060.45);ctx.rotate(1.405);
  ctx.strokeStyle='#d5d2c8';ctx.lineWidth=.123;
  function stripe(start,...parts){
    ctx.beginPath();ctx.moveTo(...start);
    for(const p of parts)if(p.length===2)ctx.lineTo(...p);else ctx.quadraticCurveTo(...p);
    ctx.stroke();
  }
  // Three painted Y junctions. No longitudinal arrows or narrow grassy wedges.
  stripe([531.35,7.26],[542.72,9.12],[549.5,8.37,577.38,4.52]);
  stripe([542.72,9.12],[564.02,16.87,573.26,25.22]);
  stripe([621.75,-5.21],[612.94,-1.28],[601.19,.26,591.87,1.33]);
  stripe([612.94,-1.28],[604.79,4.8,604,13.84]);
  stripe([606.38,64.3],[601.12,57.29],[586.05,39.12,580.77,32.06]);
  stripe([601.12,57.29],[600.77,33.94,603.69,22.0]);
  ctx.setLineDash([1.66,1.2]);ctx.lineWidth=.113;
  ctx.beginPath();ctx.arc(c[0],c[1],lanes,0,tau);ctx.stroke();ctx.setLineDash([]);
  ctx.fillStyle='#48433f';
  ctx.beginPath();ctx.ellipse(606.37,39.32,1.47,.71,.24,0,tau);ctx.fill();
  ctx.fillStyle='#767470';ctx.beginPath();ctx.ellipse(606.15,39.32,1.23,.574,.24,0,tau);ctx.fill();
  ctx.restore();
}

// The bevel on the blue paving is distinct from the upright garden kerb.
function drawMuseumKerbs(B,world,cell){
  const a=world.museum;
  if(!a||cell.x+world.tileSize< -934||cell.x> -828||cell.z+world.tileSize<2580||cell.z>2690)return;
  for(const {pts,low} of a.strips){
    for(let j=1;j<pts.length;j++){
      const [x,z]=pts[j-1],[u,v]=pts[j],mx=(x+u)/2,mz=(z+v)/2;
      if(mx<cell.x||mx>=cell.x+world.tileSize||mz<cell.z||mz>=cell.z+world.tileSize)continue;
      const len=Math.hypot(x-u,z-v),dx=(z-v)/len,dz=(u-x)/len;
      const y=world.surface(x,z),h=world.surface(u,v);
      const col=j%3?'#ece7db':'#47484a',rise=low?.061:.131;
      const p=(end,t,Y)=>[(end?u:x)+dx*t,(end?h:y)+Y,(end?v:z)+dz*t];
      const band=(l,b,r,f,k)=>B.quad(p(0,l,b),p(1,l,b),p(1,r,f),p(0,r,f),col,'',k);
      band(-.098,-.034,-.098,rise*.55,.76);band(-.098,rise*.55,-.046,rise,.94);
      band(-.046,rise,.105,rise,1);band(.105,rise,.105,-.027,.7);
    }
  }
}
