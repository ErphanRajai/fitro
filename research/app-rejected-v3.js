/* Fit-ro homepage: progressive enhancement, real WordPress route destinations. */
(() => {
'use strict';
const root=document.querySelector('.fitro-page');
if(!root)return;
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const menuButton=root.querySelector('.menu-toggle'),menu=root.querySelector('#mobile-menu');
function closeMenu(restore=false){menu.hidden=true;menuButton.setAttribute('aria-expanded','false');menuButton.setAttribute('aria-label','باز کردن منو');if(restore)menuButton.focus();}
menuButton.addEventListener('click',()=>{const open=menuButton.getAttribute('aria-expanded')==='true';menu.hidden=open;menuButton.setAttribute('aria-expanded',String(!open));menuButton.setAttribute('aria-label',open?'باز کردن منو':'بستن منو');});
menu.addEventListener('click',event=>{if(event.target.closest('a'))closeMenu();});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!menu.hidden)closeMenu(true);});
document.addEventListener('pointerdown',event=>{if(!menu.hidden&&!menu.contains(event.target)&&!menuButton.contains(event.target))closeMenu();});
matchMedia('(min-width: 901px)').addEventListener('change',event=>{if(event.matches)closeMenu();});
const form=root.querySelector('.discovery-form'),query=form.querySelector('[name=gx_q]'),sport=form.querySelector('#sport-select');
root.querySelectorAll('[data-neighborhood]').forEach(button=>button.addEventListener('click',()=>{
 query.value=button.dataset.neighborhood;
 root.querySelectorAll('[data-neighborhood]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
 query.focus({preventScroll:true});
}));
query.addEventListener('input',()=>root.querySelectorAll('[data-neighborhood]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.neighborhood===query.value.trim()))));
form.addEventListener('submit',event=>{
 event.preventDefault();
 const url=new URL(form.action);
 url.searchParams.set('gx_city','تهران');url.searchParams.set('gx_status','active');url.searchParams.set('gx_view','grid');
 const terms=[query.value.trim(),sport.value].filter(Boolean);
 if(terms.length)url.searchParams.set('gx_q',terms.join(' '));
 window.location.assign(url.href);
});
let paused=false,raf=0,lastScroll=window.scrollY,lastTime=0,phase=0,scrollRatio=0,walkingUntil=0,walkAmount=0,celebration=0;
const figure=root.querySelector('.walker-figure'),art=figure.querySelector('[data-walker-art]');
const walker=window.FitroWalker;
let nodes=[],paletteStops=[];
if(walker){
 const markup=walker.runnerFigureMarkup(walker.runnerPose(0,0,0,0,0));
 art.innerHTML=markup;art.classList.add('walker-day');
 // The mask lives outside the posed joints, so the color boundary stays horizontal in screen space.
 figure.insertAdjacentHTML('afterbegin','<defs><linearGradient id="fitro-walker-shift" gradientUnits="userSpaceOnUse" x1="0" y1="-18" x2="0" y2="106">'+Array.from({length:17},(_,i)=>'<stop offset="'+i/16+'" stop-color="white" stop-opacity="0"/>').join('')+'</linearGradient><mask id="fitro-walker-palette" maskUnits="userSpaceOnUse" x="-40" y="-40" width="160" height="180" style="mask-type:alpha"><rect x="-40" y="-40" width="160" height="180" fill="url(#fitro-walker-shift)"/></mask></defs>');
 const inverse=document.createElementNS('http://www.w3.org/2000/svg','g');
 inverse.setAttribute('mask','url(#fitro-walker-palette)');
 inverse.innerHTML='<g class="walker-night">'+markup+'</g>';figure.append(inverse);
 nodes=[walker.cacheRunnerNodes(art),walker.cacheRunnerNodes(inverse)];
 paletteStops=[...figure.querySelectorAll('#fitro-walker-shift stop')];
}
// The same stops define both the painted background and the figure's local palette.
const bandStops=[[0,0],[.12,0],[.44,1],[.55,1],[.88,0],[1,0]];
let bandSize=2200,pageTop=0;
function measureBackdrop(){
 bandSize=innerWidth<=650?1600:2200;
 root.style.setProperty('--fitro-band-size',bandSize+'px');
 pageTop=root.getBoundingClientRect().top+scrollY;
}
function orangeAt(y){
 const at=((y-pageTop)%bandSize+bandSize)%bandSize/bandSize;
 let orange=0;
 for(let i=1;i<bandStops.length;i++){
  if(at<=bandStops[i][0]){
   const [a,av]=bandStops[i-1],[b,bv]=bandStops[i];
   orange=av+(bv-av)*(at-a)/(b-a);break;
  }
 }
 return orange;
}
function updateWalkerPalette(){
 const rect=figure.getBoundingClientRect(),ctm=figure.getScreenCTM();
 const orange=orangeAt(scrollY+rect.top+rect.height*.5);
 // Sample each height against the exact same document-space band as the background.
 // A short feather makes the change visibly reach the feet before the head.
 paletteStops.forEach((stop,i)=>{
  const y=-18+124*i/16,at=orangeAt(scrollY+ctm.f+y*ctm.d);
  const x=Math.max(0,Math.min(1,(at-.49)/.12));
  stop.setAttribute('stop-opacity',(x*x*(3-2*x)).toFixed(4));
 });
 figure.dataset.backdrop=orange>.8?'orange':orange<.32?'black':'transition';
 figure.dataset.backgroundMix=orange.toFixed(3);
}
function position(){
 const max=Math.max(1,document.documentElement.scrollHeight-innerHeight);
 scrollRatio=Math.max(0,Math.min(1,scrollY/max));
 const travel=innerWidth<=650?88:142;
 figure.style.transform='translateY('+Math.round(scrollRatio*travel)+'px)';
 updateWalkerPalette();
}
function draw(time){
 raf=0;
 if(!walker||!nodes.length||document.hidden)return;
 const dt=lastTime?Math.min(.04,(time-lastTime)/1000):1/60;lastTime=time;
 const off=paused||reduce.matches,max=Math.max(1,document.documentElement.scrollHeight-innerHeight);
 const atEnd=max-scrollY<=12;
 const targetWalk=!off&&!atEnd&&time<walkingUntil?1:0,targetCelebrate=atEnd?1:0;
 const damp=(value,target,rate)=>value+(target-value)*(1-Math.exp(-rate*dt));
 walkAmount=off?0:damp(walkAmount,targetWalk,targetWalk?8:5);
 celebration=off?targetCelebrate:damp(celebration,targetCelebrate,5);
 if(Math.abs(walkAmount-targetWalk)<.002)walkAmount=targetWalk;
 if(Math.abs(celebration-targetCelebrate)<.002)celebration=targetCelebrate;
 phase+=dt*Math.PI*2*.86*walkAmount;
 const pose=walker.runnerPose(scrollRatio*3,phase,scrollRatio,celebration,walkAmount);
 nodes.forEach(n=>walker.applyRunnerPose(n,pose));
 figure.dataset.pose=atEnd?'celebrating':walkAmount>.01?'walking':'resting';
 figure.dataset.celebration=celebration.toFixed(3);
 if(walkAmount!==targetWalk||celebration!==targetCelebrate||targetWalk)raf=requestAnimationFrame(draw);
}
function requestDraw(){if(!raf)raf=requestAnimationFrame(draw);}
addEventListener('scroll',()=>{
 const delta=Math.abs(scrollY-lastScroll);lastScroll=scrollY;position();
 if(delta>1)walkingUntil=performance.now()+180;
 requestDraw();
},{passive:true});
addEventListener('resize',()=>{measureBackdrop();position();requestDraw();},{passive:true});
function syncMotion(){
 const off=paused||reduce.matches;
 root.classList.toggle('motion-paused',off);
 root.querySelectorAll('[data-motion-toggle]').forEach(button=>{
  button.setAttribute('aria-pressed',String(off));
  button.setAttribute('aria-label',off?'روشن کردن حرکت پس‌زمینه و آدمک':'توقف حرکت پس‌زمینه و آدمک');
  const use=button.querySelector('use');if(use)use.setAttribute('href',off?'#i-play':'#i-pause');
  if(button.classList.contains('text-link'))button.firstChild.textContent=off?'روشن کردن حرکت':'توقف حرکت';
  button.disabled=reduce.matches;
  if(reduce.matches)button.title='حرکت طبق تنظیم دستگاه خاموش است.';else button.removeAttribute('title');
 });
 walkingUntil=0;requestDraw();
}
root.querySelectorAll('[data-motion-toggle]').forEach(button=>button.addEventListener('click',()=>{paused=!paused;syncMotion();}));
reduce.addEventListener('change',syncMotion);
document.addEventListener('visibilitychange',()=>{root.classList.toggle('motion-paused',document.hidden||paused||reduce.matches);if(!document.hidden){lastTime=0;position();requestDraw();}else{cancelAnimationFrame(raf);raf=0;}});
measureBackdrop();position();syncMotion();
})();
