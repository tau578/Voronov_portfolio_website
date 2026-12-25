// Winter mode: snow falls behind the panels on every page, and src/level.js covers the mini level with it.
// It switches itself on from 1 December to 15 January, by the visitor's clock.
(()=>{
const now=new Date();
if(!(now.getMonth()===11||(now.getMonth()===0&&now.getDate()<=15)))return;
// One kind of flake for the page and the mini level, so both fall at the same speed (CSS pixels per second).
// `near` is 0 for the far, small and slow flakes and 1 for the close ones.
const flake=()=>{const near=Math.random()**2;return {near,r:.8+near*1.8,speed:16+near*34,phase:Math.random()*7}};
window.winter={flake,color:'#dce8ee',swing:.6};
const canvas=document.createElement('canvas'),x=canvas.getContext('2d');
canvas.className='snow';canvas.setAttribute('aria-hidden','true');document.body.prepend(canvas);
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let w=0,h=0,flakes=[],time=0,last=null,raf=0;
function draw(){
 x.clearRect(0,0,w,h);x.fillStyle=winter.color;
 for(const f of flakes){
  const px=(f.x*w+time*5*(.5+f.near))%(w+40)-20+Math.sin(time*winter.swing+f.phase)*f.sway,py=(f.y*h+time*f.speed)%(h+10)-5;
  x.globalAlpha=.25+f.near*.45;x.beginPath();x.arc(px,py,f.r,0,7);x.fill();
 }
}
function frame(ms){time+=last===null?0:Math.min(.05,(ms-last)/1000);last=ms;draw();raf=requestAnimationFrame(frame)}
// No falling snow with reduced motion.
function sync(){cancelAnimationFrame(raf);last=null;if(reduced.matches)x.clearRect(0,0,w,h);else raf=requestAnimationFrame(frame)}
new ResizeObserver(()=>{
 const dpr=Math.min(2,Math.max(1,devicePixelRatio));w=canvas.clientWidth;h=canvas.clientHeight;
 canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);x.setTransform(dpr,0,0,dpr,0,0);
 const count=Math.min(180,Math.round(w*h/9000));
 while(flakes.length<count)flakes.push({...flake(),x:Math.random(),y:Math.random(),sway:6+Math.random()*14});
 flakes.length=count;if(!reduced.matches)draw();
}).observe(canvas);
reduced.addEventListener('change',sync);
sync();
})();
