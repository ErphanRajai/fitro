/* Fit-ro homepage: progressive enhancement, real WordPress route destinations. */
(() => {
'use strict';
const root=document.querySelector('.fitro-page');
if(!root)return;
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
// Category links keep their real destinations; focus/hover previews the relevant portrait.
const sportLinks=[...root.querySelectorAll('[data-sport-scene]')],sportPhotos=[...root.querySelectorAll('[data-scene-photo]')];
function previewSport(link){
 sportLinks.forEach(el=>el.classList.toggle('is-active',el===link));
 sportPhotos.forEach(img=>img.classList.toggle('is-active',img.dataset.scenePhoto===link.dataset.sportScene));
}
sportLinks.forEach(link=>{link.addEventListener('pointerenter',()=>previewSport(link));link.addEventListener('focus',()=>previewSport(link));});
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
let paused=false,raf=0,lastScroll=window.scrollY,scrollRatio=0,atEnd=false;
const motion={phase:0,stride:0,victory:0},gsap=window.gsap;
let gait=null,settle=null,finish=null;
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
function paint(){
 if(!walker||!nodes.length)return;
 const pose=walker.runnerPose(2,motion.phase,.62,motion.victory,motion.stride);
 nodes.forEach(n=>walker.applyRunnerPose(n,pose));
 figure.dataset.pose=atEnd?'celebrating':motion.stride>.01?'walking':'resting';
 figure.dataset.celebration=motion.victory.toFixed(3);
}
function requestDraw(){if(!raf)raf=requestAnimationFrame(()=>{raf=0;paint();});}
function updateFinish(){
 const end=document.documentElement.scrollHeight-innerHeight-scrollY<=10;
 if(end===atEnd)return;
 atEnd=end;settle?.kill();finish?.kill();
 if(!gsap){motion.victory=end?1:0;motion.stride=0;paint();return;}
 gsap.killTweensOf(motion,'stride,victory');
 if(paused||reduce.matches){gait?.pause();motion.stride=0;motion.victory=end?1:0;paint();return;}
 if(end){
  gait?.pause();
  finish=gsap.timeline({defaults:{ease:'power2.inOut'},onUpdate:paint})
   .addLabel('plant').to(motion,{stride:0,duration:.24},'plant')
   .addLabel('celebrate',.20).to(motion,{victory:1,duration:.68},'celebrate');
 }else gsap.to(motion,{victory:0,duration:.38,ease:'power2.inOut',overwrite:'auto',onUpdate:paint});
}
function walk(){
 if(!gait||paused||reduce.matches||atEnd)return;
 settle?.kill();gait.play();
 gsap.to(motion,{stride:1,duration:.24,ease:'power1.out',overwrite:'auto',onUpdate:paint});
 settle=gsap.delayedCall(.22,()=>{
  gait.pause();
  gsap.to(motion,{stride:0,duration:.48,ease:'power2.inOut',overwrite:'auto',onUpdate:paint});
 });
}
addEventListener('scroll',()=>{
 const delta=Math.abs(scrollY-lastScroll);lastScroll=scrollY;position();updateFinish();
 if(delta>1)walk();requestDraw();
},{passive:true});
addEventListener('resize',()=>{measureBackdrop();position();updateFinish();requestDraw();},{passive:true});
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
 settle?.kill();gait?.pause();finish?.kill();
 if(gsap)gsap.killTweensOf(motion,'stride,victory');
 motion.stride=0;motion.victory=atEnd?1:0;requestDraw();
}
root.querySelectorAll('[data-motion-toggle]').forEach(button=>button.addEventListener('click',()=>{paused=!paused;syncMotion();}));
reduce.addEventListener('change',syncMotion);
document.addEventListener('visibilitychange',()=>{root.classList.toggle('motion-paused',document.hidden||paused||reduce.matches);if(document.hidden){gait?.pause();settle?.kill();finish?.pause();}else{position();if(atEnd&&!paused&&!reduce.matches)finish?.play();requestDraw();}});
if(gsap&&nodes.length)gait=gsap.to(motion,{phase:Math.PI*2,duration:1.18,ease:'none',repeat:-1,paused:true,onUpdate:paint});
measureBackdrop();position();updateFinish();syncMotion();
})();
