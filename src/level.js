// Mini level in the header: it builds itself from blocks, then the visitor clicks a tile and the character walks there.
// While nobody plays with it, a drawn cursor shows how it works. Home page only.
(()=>{
const box=document.querySelector('.level');if(!box)return;
const canvas=box.querySelector('canvas'),x=canvas.getContext('2d');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const W=460,H=290,N=8,TW=26,TH=13,OX=230,OY=62,SPEED=3.6,BUILT=1.4;
const TEAL='#2dcecc',TEAL_DARK='#1c8b8d',TEXT='#f1f5f6';
// Laid out like a blockout: a house corner at the back, a wall on the right, low crates in front.
const walls={'1,1':32,'2,1':32,'3,1':32,'1,2':32,'1,3':32,'6,1':20,'6,2':20,'4,5':12,'5,5':12,'1,6':16,'2,6':16};
const hero={x:4,y:3};
let path=[],goal=null,hover=null,over=false,time=0,last=null,raf=0,visible=true;
let demo=null,shown=0,rest=0,wave=null,facing=1;
// The tile that invites a click: it rises like a button and breathes until someone presses it.
// `hint` is how visible the whole hint is: it fades out while the mouse is over the level.
let invite=null,hint=1;
// Seconds of quiet before the next hint: short at first, longer once the visitor has clicked or moved the mouse away.
const AWAY=3;let pause=.4;
const BREATH=2.4,LIFT=7,glow=new Float32Array(N*N),lift=new Float32Array(N*N);

// Winter (src/snow.js): snow piles up on the blocks, and the character treads a path through it.
const winter=window.winter,cover=new Float32Array(N*N);
let flakes=[],zoom=1;

const clamp=v=>Math.max(0,Math.min(1,v)),ease=k=>1-(1-k)**3;
const same=(cell,i,j)=>!!cell&&cell[0]===i&&cell[1]===j;
const rgb=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
const mix=(a,b,k)=>{const p=rgb(a),q=rgb(b);return `rgb(${p.map((v,i)=>Math.round(v+(q[i]-v)*k)).join()})`};
const height=(i,j)=>walls[`${i},${j}`]||0;
const inside=(i,j)=>i>=0&&j>=0&&i<N&&j<N,free=(i,j)=>inside(i,j)&&!height(i,j);
const screen=(i,j)=>[OX+(i-j)*TW,OY+(i+j)*TH];

/* ---------- movement ---------- */
function route(to){
 const from=[Math.round(hero.x),Math.round(hero.y)],queue=[from],prev=new Map([[`${from}`,null]]);
 while(queue.length){
  let n=queue.shift();
  if(n[0]===to[0]&&n[1]===to[1]){const r=[];while(n){r.unshift(n);n=prev.get(`${n}`)}return r}
  for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const k=[n[0]+dx,n[1]+dy];if(free(...k)&&!prev.has(`${k}`)){prev.set(`${k}`,n);queue.push(k)}}
 }
 return [];
}
// A click on a wall counts as the closest free tile, so no click is ignored.
function nearestFree([i,j]){
 let best=null,min=Infinity;
 for(let a=0;a<N;a++)for(let b=0;b<N;b++){const d=Math.abs(a-i)+Math.abs(b-j)+(a+b<i+j?.5:0);if(free(a,b)&&d<min){min=d;best=[a,b]}}
 return best;
}
function go(cell){
 goal=nearestFree(cell);path=route(goal);invite=null;wave={cell:goal,t:time};
 if(reduced.matches){[hero.x,hero.y]=goal;path=[];goal=null;wave=null;draw()}
}
// Front to back, so a wall wins over the floor behind it.
function pick(px,py){
 for(let s=2*N-2;s>=0;s--)for(let i=0;i<N;i++){
  const j=s-i;if(!inside(i,j))continue;
  const [sx,sy]=screen(i,j),k=Math.abs(px-sx)/TW;
  if(k<=1&&py<=sy+TH*(1-k)&&py>=sy-height(i,j)-TH*(1-k))return [i,j];
 }
 return null;
}

/* ---------- the inviting tile and the drawn cursor that demonstrates a click ---------- */
// A wall right in front would cover the tile.
const hidden=(i,j)=>!!(height(i+1,j)||height(i,j+1)||height(i+1,j+1));
function stepHint(dt){
 if(time<BUILT)return;
 hint+=((over?0:1)-hint)*(1-Math.exp(-dt*11));
 if(over){rest=0;if(hint<.02)invite=demo=null;return}
 if(demo){demo.t+=dt;if(!demo.pressed&&demo.t>1.05){demo.pressed=true;go(demo.cell)}if(demo.t>1.9)demo=null}
 if(path.length){rest=0;return}
 if(invite){
  invite.t+=dt;
  // Three demonstrations in a row, then a calmer pace.
  if(!demo&&invite.t>(shown<3?1.2:6)){demo={cell:invite.cell,t:0,pressed:false};shown++}
  return;
 }
 rest+=dt;if(rest<pause)return;
 const options=[];
 for(let i=0;i<N;i++)for(let j=0;j<N;j++)if(free(i,j)&&!hidden(i,j)){const l=route([i,j]).length;if(l>4&&l<9)options.push([i,j])}
 invite={cell:options[Math.floor(Math.random()*options.length)],t:0};rest=0;pause=.4;
}
// A soft ring that travels over the tiles from a cell.
const ring=(cell,i,j,age,speed,reach)=>{if(age<0)return 0;const d=Math.hypot(i-cell[0],j-cell[1]);return Math.exp(-2*(d-age*speed)**2)*clamp(1-d/reach)};
// Every tile eases towards its state, so nothing switches on or off abruptly.
function settle(dt){
 const k=1-Math.exp(-dt*11);
 for(let i=0;i<N;i++)for(let j=0;j<N;j++){
  const n=i*N+j;let g=0,l=0;
  if(invite&&!over&&same(invite.cell,i,j))g=l=.35+.65*(.5-.5*Math.cos(2*Math.PI*invite.t/BREATH));
  if(same(hover,i,j))g=l=1;
  if(demo&&!over&&!demo.pressed&&demo.t>.75&&same(demo.cell,i,j)){g=1;l=demo.t>.95?0:1}
  if(same(goal,i,j)){g=.7;l=0}
  glow[n]+=(g-glow[n])*k;lift[n]+=(l-lift[n])*k;
 }
}
function waveAt(i,j){
 let w=0;
 if(wave)w+=.8*ring(wave.cell,i,j,time-wave.t,8,7);
 if(invite)w+=.4*hint*ring(invite.cell,i,j,invite.t%BREATH-BREATH/2,3.2,3.2);
 return w;
}
const raised=(i,j)=>free(i,j)?LIFT*lift[i*N+j]+4*waveAt(i,j):0;
function drawDemo(){
 if(!demo)return;
 const [tx,ty]=screen(...demo.cell),k=ease(clamp(demo.t/.9)),press=1-.18*Math.sin(Math.PI*clamp((demo.t-.95)/.25));
 x.save();x.globalAlpha=hint*Math.min(clamp(demo.t/.25),1-clamp((demo.t-1.5)/.4));
 x.translate(tx+(1-k)*70,ty+(1-k)*60);x.scale(press*1.35,press*1.35);
 x.beginPath();[[0,0],[0,17],[4,13.4],[6.8,19.6],[9.6,18.4],[6.9,12.4],[12.2,12]].forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.closePath();
 x.fillStyle=TEXT;x.strokeStyle='#081315';x.lineWidth=1.4;x.lineJoin='round';x.fill();x.stroke();x.restore();
}

/* ---------- snow ---------- */
// Each flake falls onto its own tile. Tiles hidden by a wall get none, or the flakes would land on the wall's face.
function dropFlake(z){
 let i,j;do{i=Math.floor(Math.random()*N);j=Math.floor(Math.random()*N)}while(free(i,j)&&hidden(i,j));
 const a=Math.random()-.5,b=Math.random()-.5;
 return {...winter.flake(),i,j,dx:(a-b)*TW,dy:(a+b)*TH,z,top:z};
}
function stepSnow(dt){
 if(!winter||time<BUILT)return;
 for(let n=0;n<N*N;n++)cover[n]=Math.min(1,cover[n]+dt/(12+n*7%9));
 cover[Math.round(hero.x)*N+Math.round(hero.y)]=0;
 while(flakes.length<45)flakes.push(dropFlake(Math.random()*200));
 // Divided by the canvas scale, so the speed on screen matches the page on phones too.
 flakes=flakes.map(f=>{f.z-=f.speed*dt/zoom;return f.z>0?f:dropFlake(110+Math.random()*90)});
}
function drawFlakes(){
 if(!winter||reduced.matches)return;
 x.fillStyle=winter.color;
 for(const f of flakes){
  const [sx,sy]=screen(f.i,f.j);
  x.globalAlpha=.85*Math.min(clamp((f.top-f.z)/25),clamp(f.z/6));
  x.beginPath();x.arc(sx+f.dx+Math.sin(time*winter.swing+f.phase)*Math.min(4,f.z*.1),sy+f.dy-height(f.i,f.j)-f.z,Math.min(1.7,f.r),0,7);x.fill();
 }
 x.globalAlpha=1;
}

/* ---------- drawing ---------- */
function poly(points,fill){x.beginPath();points.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.closePath();x.fillStyle=fill;x.fill()}
function drawTile(i,j,t){
 const s=i+j,k=ease(clamp((t-s*.05)/.45));if(k<=0)return;
 const wall=!free(i,j),own=glow[i*N+j],w=waveAt(i,j),lit=clamp(own+w);
 const h=wall?height(i,j)*ease(clamp((t-.45-s*.04)/.45)):raised(i,j),[sx,y0]=screen(i,j),sy=y0+(1-k)*24;
 x.globalAlpha=k;
 poly([[sx-TW,sy-h],[sx,sy+TH-h],[sx,sy+TH+9],[sx-TW,sy+9]],wall?'#263540':mix('#18232c',TEAL_DARK,lit*.75));
 poly([[sx+TW,sy-h],[sx,sy+TH-h],[sx,sy+TH+9],[sx+TW,sy+9]],wall?'#1c2932':mix('#131c24',TEAL_DARK,lit*.45));
 poly([[sx,sy-TH-h],[sx+TW,sy-h],[sx,sy+TH-h],[sx-TW,sy-h]],wall?mix('#4f626f',TEAL,w*.2):mix((i+j)%2?'#263742':'#30454f','#2b8a8f',lit*.8));
 const snow=cover[i*N+j];
 if(snow>0){
  // Walls carry a thick cap; the floor keeps a thinner layer that lets the teal hints through.
  const cap=wall?5*snow:0;
  if(cap){
   poly([[sx-TW,sy-h-cap],[sx,sy+TH-h-cap],[sx,sy+TH-h],[sx-TW,sy-h]],'#9fb3bf');
   poly([[sx+TW,sy-h-cap],[sx,sy+TH-h-cap],[sx,sy+TH-h],[sx+TW,sy-h]],'#8499a6');
  }
  x.globalAlpha=k*snow*(wall?.9:.5*(1-lit*.85));
  poly([[sx,sy-TH-h-cap],[sx+TW,sy-h-cap],[sx,sy+TH-h-cap],[sx-TW,sy-h-cap]],winter.color);
  x.globalAlpha=k;
 }
 if(own>.02){x.strokeStyle=`rgba(45,206,204,${own})`;x.lineWidth=1.5;x.stroke()}
 if(same(goal,i,j)){x.strokeStyle=TEAL;x.lineWidth=2;x.beginPath();x.ellipse(sx,sy-h,TW*.5,TH*.5,0,0,7);x.stroke()}
 x.globalAlpha=1;
}
function drawHero(t){
 // Between two tiles the character stands on a blend of their heights.
 const a=[Math.floor(hero.x),Math.floor(hero.y)],b=[Math.ceil(hero.x),Math.ceil(hero.y)],part=hero.x-a[0]+hero.y-a[1];
 const [px,floor]=screen(hero.x,hero.y),ground=floor-raised(...a)*(1-part)-raised(...b)*part,land=ease(clamp((t-BUILT+.3)/.3));
 const py=ground-(path.length?Math.abs(Math.sin(t*11))*2.5:0)-(1-land)*12;
 x.globalAlpha=land;
 x.fillStyle='rgba(0,0,0,.35)';x.beginPath();x.ellipse(px,ground+1,11,5.5,0,0,7);x.fill();
 // The detective from the game: long coat, cape over the shoulders, flat cap.
 x.save();x.translate(px,py);x.scale(facing,1);
 const shape=(d,fill)=>{x.fillStyle=fill;x.fill(new Path2D(d))};
 shape('M-5-18 L-8 1 Q0 5 8 1 L5-18Z',TEAL_DARK);
 shape('M0-25 Q-8-24-10.5-11 Q0-6 10.5-11 Q8-24 0-25Z',TEAL);
 shape('M-5.5-29 a5.5 5.5 0 1 0 11 0 a5.5 5.5 0 1 0 -11 0Z',TEXT);
 shape('M-6.5-30 Q-6-37 1-37 Q6.5-36.5 6.5-31.5 L11-30.2 Q10.5-28.8 8-29Z',TEAL_DARK);
 x.restore();
 x.globalAlpha=1;
}
function draw(){
 const t=reduced.matches?99:time,row=Math.ceil(hero.x+hero.y-.001);
 if(reduced.matches)settle(Infinity);
 x.clearRect(0,0,W,H);
 for(let s=0;s<=2*N-2;s++){
  for(let i=0;i<N;i++)if(inside(i,s-i))drawTile(i,s-i,t);
  if(s===row&&t>BUILT-.3)drawHero(t);
 }
 drawFlakes();drawDemo();
}
function step(dt){
 time+=dt;
 if(path.length&&time>BUILT){
  const turn=(path[0][0]-hero.x)-(path[0][1]-hero.y);if(Math.abs(turn)>.01)facing=Math.sign(turn);
  let left=SPEED*dt;
  while(left>0&&path.length){
   const [nx,ny]=path[0],dx=nx-hero.x,dy=ny-hero.y,d=Math.hypot(dx,dy);
   if(d<=left){hero.x=nx;hero.y=ny;left-=d;path.shift()}else{hero.x+=dx/d*left;hero.y+=dy/d*left;left=0}
  }
  if(!path.length)goal=null;
 }
 if(wave&&time-wave.t>1.5)wave=null;
 stepSnow(dt);stepHint(dt);settle(dt);
}
function frame(ms){
 step(last===null?0:Math.min(.05,(ms-last)/1000));last=ms;draw();
 raf=requestAnimationFrame(frame);
}
// The still hint for reduced motion, never under the character.
const stillHint=()=>({cell:same([hero.x,hero.y],3,6)?[5,3]:[3,6],t:BREATH/2});
// Runs only while the header is on screen; with reduced motion it is a still picture that redraws on input.
function sync(){
 cancelAnimationFrame(raf);raf=0;last=null;
 if(reduced.matches){if(winter)cover.fill(1);if(goal)[hero.x,hero.y]=goal;path=[];goal=null;demo=null;wave=null;invite=stillHint();draw()}
 else if(visible)raf=requestAnimationFrame(frame);
}

/* ---------- input ---------- */
const cellAt=e=>{const r=canvas.getBoundingClientRect();return pick((e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height)};
const refresh=()=>{if(reduced.matches)draw()};
// The visitor took over: the hint steps back, then returns with one demonstration and the calmer pace.
function stepBack(){rest=0;pause=AWAY;shown=2}
function take(cell){demo=null;stepBack();go(cell)}
const point=e=>{if(e.pointerType!=='mouse')return;over=true;const c=cellAt(e);hover=c&&nearestFree(c);canvas.style.cursor=c?'pointer':'';refresh()};
canvas.addEventListener('pointerenter',point);canvas.addEventListener('pointermove',point);
canvas.addEventListener('pointerleave',e=>{if(e.pointerType!=='mouse')return;over=false;hover=null;demo=null;invite=reduced.matches?stillHint():null;stepBack();refresh()});
canvas.addEventListener('click',e=>{const c=cellAt(e);if(c)take(c)});
canvas.addEventListener('keydown',e=>{
 const d={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];if(!d)return;
 e.preventDefault();const from=goal||[Math.round(hero.x),Math.round(hero.y)],to=[from[0]+d[0],from[1]+d[1]];if(free(...to))take(to);
});

new ResizeObserver(()=>{
 const scale=canvas.clientWidth/W*Math.max(1,devicePixelRatio);if(!scale)return;
 zoom=canvas.clientWidth/W;canvas.width=Math.round(W*scale);canvas.height=Math.round(H*scale);x.setTransform(scale,0,0,scale,0,0);draw();
}).observe(canvas);
new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()}).observe(canvas);
reduced.addEventListener('change',sync);
sync();
})();
