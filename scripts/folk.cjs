// Two original 6/8 walking airs. Run with node scripts/folk.cjs and ffmpeg on PATH.
const {spawnSync}=require('node:child_process');
const rate=32000,tau=2*Math.PI;
const tunes=[
 ['willow',.414,[
 [50,57,62,65],[48,55,60,64],[46,53,58,62],[45,52,57,60],
 [50,57,62,65],[41,48,57,60],[48,55,60,64],[50,57,62,65]],
 ['69--67-65-62--','64--67--','65--62-60--','57---60-','62--65-69-','72--69--','67--64-60-','62----']],
 ['lantern',.473,[
 [45,52,57,60],[43,50,55,59],[41,48,53,57],[40,47,52,55],
 [45,52,57,60],[48,55,60,64],[43,50,55,59],[45,52,57,60]],
 ['64--60-57-','59-62--','60--57--','55---52-','57-60-64--','67---64-','62--59-55-','57----']]
];
for(const [name,beat,chords,lines] of tunes){
 const out=new Float32Array(Math.ceil((48*6*beat+5)*rate));
 function note(key,t,len,level,type){
  const hz=440*2**((key-69)/12),w=hz*tau,offset=Math.round(rate*t);
  for(let i=0;i<rate*len;i++){
   const x=i/rate,phase=w*x;
   const amp=level*(1-Math.exp(-x/[.016,.22,.52][type]))*Math.exp(-x*[2.38,.54,.31][type])*Math.min(1,(len-x)/.36);
   const p=phase+(type===1?.036*Math.sin(29*x):0);
   out[offset+i]+=amp*(Math.sin(p)+[.31,.125,.18][type]*Math.sin(2.001*p)+[.105,.041,.067][type]*Math.sin(3.003*p));
  }
 }
 for(let bar=0;bar<48;bar++){
  const t=bar*6*beat,part=Math.floor(bar/8),b=bar%8,ch=chords[b];
  note(ch[0],t,beat*7,.098,2);
  if(part===2||part===4)note(ch[1],t+.16,beat*6,.043,2);
  const pattern=part%2?[1,3,2,1,-1,2]:[0,-1,1,3,2,-1];
  pattern.forEach((v,i)=>{if(v>=0)note(ch[v],t+i*beat+.009*Math.sin(i+bar)+.025,2.4,i===0?.139:.081,0)});
  if((part===0&&b<4)||(part===3&&b<4)||(part===5&&b>3))continue;
  const phrase=lines[b].match(/[0-9]+-*/g);
  let u=0;
  for(const a of phrase){
   const dur=(a.length-1)*6/(lines[b].length-phrase.length);
   note(parseInt(a)-(part===3?12:0),t+u*beat+.035,beat*dur+.25,.091,part===2?0:1);
   u+=dur;
  }
 }
 for(const time of [.091,.157,.293,.407]){
  const n=Math.round(rate*time);
  for(let i=n;i<out.length;i++)out[i]+=.145*out[i-n];
 }
 for(let i=0;i<out.length;i++)out[i]*=Math.min(1,i/(rate*5),(out.length-i)/(rate*11));
 const r=spawnSync('ffmpeg',['-v','error','-y','-f','f32le','-ar',String(rate),'-ac','1','-i','pipe:0','-af','highpass=f=60,lowpass=f=2400','-c:a','aac','-b:a','72k','src/assets/'+name+'.m4a'],{input:Buffer.from(out.buffer)});
 if(r.status)throw Error(r.stderr.toString());
}
