/* Fitro mobile journey. Geometry and gait retain the approved Smooth Stride artwork.
 * The only permanent observer is the breakpoint watcher; mobile listeners are disposable.
 * This module never reads card identity or sends a network request.
 */
(() => {
'use strict';
const root = document.querySelector('.frj[data-frj-home]');
if (!root || typeof window.matchMedia !== 'function') return;
const mobileQuery = window.matchMedia('(max-width: 767px)');
const world = root.querySelector('.journey-world');
const routeHost = root.querySelector('[data-frj-route]');
const portalStage = root.querySelector('.portal-stage');
if (!world || !routeHost || !portalStage) return;
const clamp01=n=>Math.max(0,Math.min(1,n));
const mix=(a,b,t)=>a+(b-a)*t;
function smooth(a,b,t){const x=clamp01((t-a)/(b-a));return x*x*(3-2*x);}
const rad=d=>d*Math.PI/180;
const point=(x,y)=>({x,y});
function endPoint(a,length,angle){return point(a.x+length*Math.sin(rad(angle)),a.y+length*Math.cos(rad(angle)));}
function segmentMesh(a,b,ra,rb,bulge=0){
 const length=Math.hypot(b.x-a.x,b.y-a.y),ux=(b.x-a.x)/length,uy=(b.y-a.y)/length,nx=-uy,ny=ux;
 const c=point(mix(a.x,b.x,.46),mix(a.y,b.y,.46)),wide=Math.max(ra,rb)+bulge;
 return `M ${a.x+nx*ra} ${a.y+ny*ra} Q ${c.x+nx*wide} ${c.y+ny*wide} ${b.x+nx*rb} ${b.y+ny*rb} Q ${b.x+ux*rb} ${b.y+uy*rb} ${b.x-nx*rb} ${b.y-ny*rb} Q ${c.x-nx*wide*.8} ${c.y-ny*wide*.8} ${a.x-nx*ra} ${a.y-ny*ra} Q ${a.x-ux*ra} ${a.y-uy*ra} ${a.x+nx*ra} ${a.y+ny*ra} Z`;
}
function segmentLight(a,b,r){const l=Math.hypot(b.x-a.x,b.y-a.y),nx=-(b.y-a.y)/l,ny=(b.x-a.x)/l;return `M ${mix(a.x,b.x,.2)+nx*r*.45} ${mix(a.y,b.y,.2)+ny*r*.45} Q ${mix(a.x,b.x,.48)+nx*r*.6} ${mix(a.y,b.y,.48)+ny*r*.6} ${mix(a.x,b.x,.7)+nx*r*.22} ${mix(a.y,b.y,.7)+ny*r*.22}`;}
const strideGround=94.4;
const strideKeys=[
 [0,33.3,0,-11],[.10,28.8,0,0],[.24,21.4,0,0],[.38,11.8,0,32],
 [.47,11.5,78,-4],[.58,18.3,72.5,-28],[.72,31,75.8,-20],[.86,36.4,83.4,-15],[1,33.3,0,-11]
];
function soleDepth(angle){
 const a=rad(angle),sn=Math.sin(a),cs=Math.cos(a),curves=[[[-2.8,1.4],[-3.5,3.4],[-2.3,4.35]],[[-2.3,4.35],[-1.6,4.8],[-.2,4.8]],[[5.6,4.8],[6.7,4.8],[6.5,3.7]]];let maximum=-Infinity;
 for(const q of curves){const [a,b,c]=q.map(([x,y])=>x*sn+y*cs),denominator=a-2*b+c,t=Math.abs(denominator)<1e-12?-1:(a-b)/denominator;maximum=Math.max(maximum,a,c);if(t>0&&t<1)maximum=Math.max(maximum,(1-t)*(1-t)*a+2*(1-t)*t*b+t*t*c);}
 return maximum;
}
// The gait curve is fixed. Resolve its knots/slopes once, not twice on every frame.
const strideResolved = strideKeys.map(k=>[k[0],k[1],k[2]||strideGround-soleDepth(k[3]),k[3]]);
function strideSlope(n,c){
 const keys=strideResolved,j=n===keys.length-1?0:n,at=keys[j],previous=j===0?[keys[keys.length-2][0]-1,...keys[keys.length-2].slice(1)]:keys[j-1],next=keys[j+1];
 if(c===2&&strideKeys[j][2]===0){const angle=at[3],epsilon=.0001;return -(soleDepth(angle+epsilon)-soleDepth(angle-epsilon))/(2*epsilon)*strideSlope(j,3);}
 const left=(at[c]-previous[c])/(at[0]-previous[0]),right=(next[c]-at[c])/(next[0]-at[0]);if(left*right<=0)return 0;
 const a=at[0]-previous[0],b=next[0]-at[0],w1=2*b+a,w2=b+2*a;return (w1+w2)/(w1/left+w2/right);
}
const strideSlopes=strideResolved.map((_,n)=>[0,strideSlope(n,1),strideSlope(n,2),strideSlope(n,3)]);
function strideTrack(t){
 t=((t%1)+1)%1;
 const keys=strideResolved,i=Math.max(0,keys.findIndex((k,n)=>n<keys.length-1&&t>=k[0]&&t<keys[n+1][0])),a=keys[i],b=keys[i+1],u=(t-a[0])/(b[0]-a[0]);
 function interpolate(c){const u2=u*u,u3=u2*u,h=b[0]-a[0];return (2*u3-3*u2+1)*a[c]+(u3-2*u2+u)*h*strideSlopes[i][c]+(-2*u3+3*u2)*b[c]+(u3-u2)*h*strideSlopes[i+1][c];}
 const angle=interpolate(3),contact=t<=.38,x=interpolate(1),y=contact?strideGround-soleDepth(angle):Math.min(strideGround-soleDepth(angle),interpolate(2));
 return {ankle:point(x,y),angle,contact,t};
}
function solveLeg(hip,upper,lower,target){
 const dx=target.x-hip.x,dy=target.y-hip.y,raw=Math.hypot(dx,dy),distance=Math.max(Math.abs(upper-lower)+.001,Math.min(upper+lower-.001,raw)),ux=dx/(raw||1),uy=dy/(raw||1);
 const along=(upper*upper-lower*lower+distance*distance)/(2*distance),height=Math.sqrt(Math.max(0,upper*upper-along*along)),knee=point(hip.x+ux*along+uy*height,hip.y+uy*along-ux*height),ankle=point(hip.x+ux*distance,hip.y+uy*distance);
 return {hip,knee,ankle,d:`M ${hip.x} ${hip.y} L ${knee.x} ${knee.y} L ${ankle.x} ${ankle.y}`,swing:Math.atan2(knee.x-hip.x,knee.y-hip.y)*180/Math.PI};
}
function legSilhouette(a,b,c,thigh,knee,calf,ankle,bulge){
 const ul=Math.hypot(b.x-a.x,b.y-a.y),ll=Math.hypot(c.x-b.x,c.y-b.y),u=point((b.x-a.x)/ul,(b.y-a.y)/ul),v=point((c.x-b.x)/ll,(c.y-b.y)/ll),n=point(-u.y,u.x),q=point(-v.y,v.x),sum=Math.hypot(n.x+q.x,n.y+q.y),join=point((n.x+q.x)/sum,(n.y+q.y)/sum);
 const innerRadius=knee/Math.max(.3,n.x*join.x+n.y*join.y),plus=point(b.x+join.x*innerRadius,b.y+join.y*innerRadius),minus=point(b.x-join.x*knee,b.y-join.y*knee),width=thigh+bulge;
 return `M ${a.x+n.x*thigh} ${a.y+n.y*thigh} C ${a.x+u.x*ul*.35+n.x*width} ${a.y+u.y*ul*.35+n.y*width} ${plus.x-u.x*ul*.15} ${plus.y-u.y*ul*.15} ${plus.x} ${plus.y} C ${plus.x+v.x*ll*.15} ${plus.y+v.y*ll*.15} ${c.x-v.x*ll*.28+q.x*ankle} ${c.y-v.y*ll*.28+q.y*ankle} ${c.x+q.x*ankle} ${c.y+q.y*ankle} Q ${c.x+v.x*ankle} ${c.y+v.y*ankle} ${c.x-q.x*ankle} ${c.y-q.y*ankle} C ${c.x-v.x*ll*.28-q.x*ankle} ${c.y-v.y*ll*.28-q.y*ankle} ${b.x+v.x*ll*.28-q.x*calf*.9} ${b.y+v.y*ll*.28-q.y*calf*.9} ${minus.x} ${minus.y} C ${b.x-u.x*ul*.2-n.x*knee} ${b.y-u.y*ul*.2-n.y*knee} ${a.x+u.x*ul*.35-n.x*width*.87} ${a.y+u.y*ul*.35-n.y*width*.87} ${a.x-n.x*thigh} ${a.y-n.y*thigh} Q ${a.x-u.x*thigh} ${a.y-u.y*thigh} ${a.x+n.x*thigh} ${a.y+n.y*thigh} Z`;
}
function runnerPose(level,phase,strength=null,signature=0,motion=1){
 const progress=clamp01(strength===null?level/3:strength),s=Math.pow(progress,.72),m=clamp01(motion)*(1-clamp01(signature));
 // Canonical normalized joint positions and angles come directly from fitro-runner.svg.
 const cycle=phase,hipBob=.7*m*(1-Math.cos(cycle*2-.7)),nearHip=point(25.16,58.83+hipBob),farHip=point(22.06,58.83+hipBob),nearTrack=strideTrack(cycle/(2*Math.PI)),farTrack=strideTrack(cycle/(2*Math.PI)+.5);
 function canonicalAnkle(x,upper,lower,theta,flex){const knee=endPoint(point(x,58.83),upper,theta);return endPoint(knee,lower,theta-flex);}
 function leg(hip,upper,lower,theta,flex,track){const rest=canonicalAnkle(hip.x,upper,lower,theta,flex),target=point(mix(rest.x,track.ankle.x,m),mix(rest.y,track.ankle.y,m));return solveLeg(hip,upper,lower,target);}
 const nearLeg=leg(nearHip,18.77,14.36,59.2,91.9,nearTrack),farLeg=leg(farHip,20.3,14.3,-31.3,7.5,farTrack);
 function arm(shoulder,upper,lower,theta,flex){const elbow=endPoint(shoulder,upper,theta),wrist=endPoint(elbow,lower,theta+flex);return {shoulder,elbow,wrist,d:`M ${shoulder.x} ${shoulder.y} L ${elbow.x} ${elbow.y} L ${wrist.x} ${wrist.y}`,swing:theta};}
 const nearArm=arm(point(31.36,37.13),19.73,19.95,46.3-7*m*Math.sin(cycle+.1),89.3+5*m*Math.sin(cycle-.45));
 const farArm=arm(point(16.79,30.93),13,13.68,-40.3+15*m*Math.sin(cycle+.55),mix(73.3,62.5,s)+8*m*Math.sin(cycle-.3));
 const torso=`M ${16.79-1.8*s} ${27.52-1.5*s} Q 24 ${25-2*s} ${31.67+2*s} ${30.93-1.5*s} Q ${38+3*s} 34 ${41.59+3*s} 41.78 Q ${37-s} 46 ${34.46-1.6*s} 52.01 L ${28.26+1.3*s} 63.79 Q 20 63 ${13.69-.6*s} 59.14 L ${24.23+.8*s} 38.06 Q 19 37 ${14.93-1.2*s} 35.27 Z`;
 const upperArm=mix(3.15,6.0,s),elbow=mix(2.4,3.1,s),forearm=mix(3.2,4.95,s),wrist=mix(2.1,2.7,s),thigh=mix(4.1,7.05,s),knee=mix(3.2,3.8,s),calf=mix(3.7,4.9,s),ankle=mix(2.6,2.95,s);
 const armMesh=a=>segmentMesh(a.shoulder,a.elbow,upperArm,elbow,mix(.3,1.9,s))+' '+segmentMesh(a.elbow,a.wrist,forearm,wrist,mix(.2,.95,s));
 const legMesh=a=>legSilhouette(a.hip,a.knee,a.ankle,thigh,knee,calf,ankle,mix(.2,1.55,s));
 return {level,phase,strengthRatio:progress,signature,motion:clamp01(motion),shoulder:mix(16,25,s),waist:mix(16,12.8,s),armWidth:upperArm*2,limb:thigh*2,stride:nearLeg.swing,headY:18.22,headTilt:0,lean:0,
  torso,nearArm:nearArm.d,farArm:farArm.d,nearLeg:nearLeg.d,farLeg:farLeg.d,nearJoints:nearArm,farJoints:farArm,nearAnkle:nearLeg.ankle,farAnkle:farLeg.ankle,nearFootAngle:mix(-12,nearTrack.angle,m),farFootAngle:mix(-25,farTrack.angle,m),nearContact:nearTrack.contact&&m>.999,farContact:farTrack.contact&&m>.999,hipBob,
  nearArmMesh:armMesh(nearArm),farArmMesh:armMesh(farArm),nearLegMesh:legMesh(nearLeg),farLegMesh:legMesh(farLeg),
  nearArmLight:segmentLight(nearArm.shoulder,nearArm.elbow,upperArm)+' '+segmentLight(nearArm.elbow,nearArm.wrist,forearm),
  nearLegLight:segmentLight(nearLeg.hip,nearLeg.knee,thigh)+' '+segmentLight(nearLeg.knee,nearLeg.ankle,calf),
  pitch:1.3*m*Math.sin(cycle+.55)-2*(1-s),bob:0,muscles:.2+.8*s};
}
function weightTransform(p){const j=p.nearJoints,angle=Math.atan2(j.wrist.y-j.elbow.y,j.wrist.x-j.elbow.x)*180/Math.PI+90;return `translate(${j.wrist.x} ${j.wrist.y}) rotate(${angle})`;}
// The handle passes through the palm. The fingers and thumb occlude it in front.
const heldDumbbell=`<g class="brand-dumbbell"><path class="weight-handle" d="M-6.3-1.15H6.3V1.15H-6.3Z"/><path class="weight-collar" d="M-6.6-2.6H-4.8V2.6H-6.6ZM4.8-2.6H6.6V2.6H4.8Z"/><path class="weight-plate" d="M-10.8-5.3Q-10.8-6-10-6H-7.1Q-6.3-6-6.3-5.2V5.2Q-6.3 6-7.1 6H-10Q-10.8 6-10.8 5.2ZM6.3-5.2Q6.3-6 7.1-6H10Q10.8-6 10.8-5.2V5.2Q10.8 6 10 6H7.1Q6.3 6 6.3 5.2Z"/><path class="weight-end" d="M-12.1-4H-10.8V4H-12.1Q-12.8 4-12.8 3.2V-3.2Q-12.8-4-12.1-4ZM10.8-4H12.1Q12.8-4 12.8-3.2V3.2Q12.8 4 12.1 4H10.8Z"/><path class="weight-edge" d="M-9.7-4.8V4.7M7.3-4.8V4.7"/><path class="brand-hand" d="M-2.5 2.3L-2.7.2Q-3.1-1.5-1.8-2.15Q-.8-3 .2-2.75Q1.1-3 1.8-2.1Q3.1-1.9 3.1-.5L2.85 1.5L2.2 3.1H-2.1Z"/><path class="grip-thumb" d="M-2.5.2Q-3.2-1.6-2.25-2.1Q-1.65-2.6-.9-1.5L.2.1Q.6.9-.25 1.35Q-1.1 1.65-1.8.8Z"/><path class="brand-hand-detail" d="M-.1-1.9L.1-.1M1.1-1.85L1.25.2M2.2-1.25L2.25.5"/></g>`;
function handTransform(j){const angle=-Math.atan2(j.wrist.x-j.elbow.x,j.wrist.y-j.elbow.y)*180/Math.PI;return `translate(${j.wrist.x} ${j.wrist.y}) rotate(${angle})`;}
function freeHand(p){
 // A closed fist extends the wrist; its thumb and rounded knuckles are a filled silhouette.
 const size=mix(.9,1.14,Math.pow(p.strengthRatio,.72));
 return `<g data-free-hand transform="${handTransform(p.farJoints)} scale(${size})"><path class="brand-hand" d="M-2.25-1.9C-2.9-1.5-3.1-.2-3.05 1.1L-2.75 4.15Q-2.65 5.65-1.35 5.8L.25 5.9Q1.65 5.95 2.2 4.65L3.05 2.2Q3.75.55 2.65-.5L1.15-1.2L.9-2Z"/><path class="brand-hand-detail" d="M1.4-.2Q-.1.1-.45 1.65L.1 3M-2.1 3.2L-.85 3.45M-1.9 4.35L-.7 4.55"/></g>`;
}
function footTransform(p,side){const a=p[side+'Ankle'];return `translate(${a.x} ${a.y}) rotate(${p[side+'FootAngle']})`;}
function footMarkup(p,side){return `<g data-${side}-foot transform="${footTransform(p,side)}" class="${side==='far'?'brand-far':''}"><path class="brand-foot" d="M-2.1-3.5C-1.8-1.5-2.15.2-2.8 1.4Q-3.5 3.4-2.3 4.35Q-1.6 4.8-.2 4.8H5.6Q6.7 4.8 6.5 3.7Q6.3 2.8 4.7 2.25L2.5 1.1L2.1-3.4Z"/><path class="foot-contour" d="M-1.8 3.95Q1.5 4.2 5.55 3.95M4.25 2.8Q5.3 3 5.6 3.5"/></g>`;}
function runnerFigureMarkup(pose,signature=0){const p=runnerPose(pose.level,pose.phase,pose.strengthRatio,signature,pose.motion===undefined?1:pose.motion);return `<ellipse class="brand-ground" cx="23" cy="96" rx="17" ry="1.8"/><g data-branded-body transform="translate(0 ${p.bob})"><path data-far-leg class="brand-mesh brand-far" d="${p.farLegMesh}"/>${footMarkup(p,'far')}<path data-near-leg class="brand-mesh" d="${p.nearLegMesh}"/>${footMarkup(p,'near')}<path data-leg-light class="brand-highlight" d="${p.nearLegLight}" opacity="${p.muscles*.3}"/><g data-upper-body transform="translate(0 ${p.hipBob}) rotate(${p.pitch} 25 58)"><path data-far-arm class="brand-mesh brand-far" d="${p.farArmMesh}"/><path data-torso class="brand-torso" d="${p.torso}"/><path data-body-shade class="brand-depth" d="M19 32Q25 28 32 33Q36 35 38 39Q31 34 26 37Q22 38 19 35ZM25 47Q29 50 32 50L28 57Q24 57 22 55Z" opacity="${p.muscles*.13}"/><path data-body-contour class="brand-contour" d="M26 34Q32 33 36 38M24 48Q27 51 30 51" opacity="${p.muscles*.4}"/>${freeHand(p)}<g data-head transform="rotate(${-p.pitch} 38.49 18.22)"><circle class="brand-head" cx="38.49" cy="18.22" r="8.99"/><path class="brand-head-light" d="M33 13Q36 9 42 12"/></g><path data-near-arm class="brand-mesh" d="${p.nearArmMesh}"/><path data-arm-light class="brand-highlight" d="${p.nearArmLight}" opacity="${p.muscles*.32}"/><g data-weight transform="${weightTransform(p)}">${heldDumbbell}</g></g></g>`;}
function cacheRunnerNodes(node){
 const names=['branded-body','upper-body','head','torso','near-arm','far-arm','near-leg','far-leg','arm-light','leg-light','free-hand','body-shade','body-contour','weight','near-foot','far-foot'];
 return Object.fromEntries(names.map(name=>[name,node.querySelector(`[data-${name}]`)]));
}
function applyRunnerPose(nodes,p){
 nodes['branded-body'].setAttribute('transform',`translate(0 ${p.bob})`);nodes['upper-body'].setAttribute('transform',`translate(0 ${p.hipBob}) rotate(${p.pitch} 25 58)`);nodes.head.setAttribute('transform',`rotate(${-p.pitch} 38.49 18.22)`);
 for(const [name,key] of [['torso','torso'],['near-arm','nearArmMesh'],['far-arm','farArmMesh'],['near-leg','nearLegMesh'],['far-leg','farLegMesh'],['arm-light','nearArmLight'],['leg-light','nearLegLight']])nodes[name].setAttribute('d',p[key]);
 nodes['free-hand'].setAttribute('transform',handTransform(p.farJoints)+` scale(${mix(.9,1.14,Math.pow(p.strengthRatio,.72))})`);
 nodes['body-shade'].setAttribute('opacity',p.muscles*.13);nodes['body-contour'].setAttribute('opacity',p.muscles*.4);
 nodes.weight.setAttribute('transform',weightTransform(p));for(const side of ['near','far'])nodes[side+'-foot'].setAttribute('transform',footTransform(p,side));
 nodes['arm-light'].setAttribute('opacity',p.muscles*.32);nodes['leg-light'].setAttribute('opacity',p.muscles*.3);
}
const runnerPowerBody=runnerFigureMarkup(runnerPose(3,0,1,1,0),1);

const maxCadence = Math.PI * 2 * .65, stride = 44, maxLead = .9, spring = 18;
const maxGeometryAttempts = 3;
const routeFollowSpring = 32, poseFollowSpring = 26, maxPoseRate = 2.4, maxFinishRate = 3.2;
let active = false, pageVisible = !document.hidden, reduceQuery = null, motionOff = false;
let paintFrame = 0, measureFrame = 0, aliasFrame = 0, aliasHash = '', sceneTimer = 0, observer = null, cleanups = [];
let svg = null, path = null, mascot = null, runnerLayer = null, runnerArt = null, poseNodes = null;
let runnerTrack = null, runnerSticky = null;
let nativeStartY = 0, nativeEndY = 1, nativeAnchorY = 0, nativeWorldTop = 0, nativeWidth = 0, nativeFallbackAnchor = 0;
let stepsLayer = null, footstepNodes = [], strengthNodes = [], routePoints = null, routeLength = 0, routeNodes = [], beats = [];
let lastGeometry = '', lastRatio = null, lastTelemetry = -Infinity, stepsDirty = true;
let geometryFailures = 0;
const observedSizes = new Map();
let phase = 0, target = 0, velocity = 0;
let previousDistance = null, gaitTime = null, direction = 0, travel = 0, blend = 0, intensity = 0;
let blendGoal = 0, renderedRatio = null, poseRatio = null, signatureBlend = null, finishBlend = null;
let poseVelocity = 0, signatureVelocity = 0, finishVelocity = 0;
let renderedX = null, xVelocity = 0, lastRunnerX = null;
let routeTime = null, routeViewportHeight = 600;
let inputTime = -Infinity, plants = [], lastPlant = 0, lastPlantTime = -10000;
let dialog = null, sharedMember = null, memberOrigin = null, lastFocus = null;
let dialogWasOpen = false, scene = 'bodybuilding';
const listen = (node, name, handler, options) => {
  if (!node) return;
  node.addEventListener(name, handler, options);
  cleanups.push(() => node.removeEventListener(name, handler, options));
};
const listenQuery = (query, handler, keep = false) => {
  if (typeof query.addEventListener === 'function') {
    query.addEventListener('change', handler);
    if (!keep) cleanups.push(() => query.removeEventListener('change', handler));
  } else if (typeof query.addListener === 'function') {
    query.addListener(handler);
    if (!keep) cleanups.push(() => query.removeListener(handler));
  }
};
const still = () => motionOff || !!(reduceQuery && reduceQuery.matches);
function cancelFrames() {
  if (paintFrame) window.cancelAnimationFrame(paintFrame);
  if (measureFrame) window.cancelAnimationFrame(measureFrame);
  if (aliasFrame) window.cancelAnimationFrame(aliasFrame);
  paintFrame = 0; measureFrame = 0; aliasFrame = 0; aliasHash = '';
}
function freezeMotion(reset = false) {
  lastRatio = null; stepsDirty = true;
  if (paintFrame) window.cancelAnimationFrame(paintFrame);
  paintFrame = 0;
  if (reset) { phase = 0; travel = 0; blend = 0; }
  blendGoal = blend;
  renderedRatio = null; poseRatio = null; signatureBlend = null; finishBlend = null;
  poseVelocity = 0; signatureVelocity = 0; finishVelocity = 0; routeTime = null;
  renderedX = null; xVelocity = 0; lastRunnerX = null;
  target = phase; velocity = 0; previousDistance = null; gaitTime = null;
  direction = 0; intensity = 0; inputTime = -Infinity;
  plants = []; lastPlant = Math.floor(phase / Math.PI); lastPlantTime = -10000;
}
function schedulePaint() {
  if (!active || !pageVisible || paintFrame || !routeLength) return;
  paintFrame = window.requestAnimationFrame(() => { paintFrame = 0; paint(); });
}
function advance(distance, paused) {
  const now = performance.now();
  const gap = gaitTime === null ? 1 / 60 : Math.max(0, (now - gaitTime) / 1000);
  const dt = gap > .1 ? 1 / 60 : Math.max(1 / 240, Math.min(.05, gap));
  const delta = previousDistance === null ? 0 : distance - previousDistance;
  gaitTime = now; previousDistance = distance;
  if (paused) { target = phase; velocity = 0; intensity = 0; direction = 0; return phase; }
  if (delta !== 0) {
    const nextDirection = Math.sign(delta);
    if (direction && nextDirection !== direction) target = phase;
    direction = nextDirection; inputTime = now;
    travel += Math.abs(delta); blendGoal = smooth(0, 2.5, travel);
    target += delta * Math.PI * 2 / stride;
    target = Math.max(phase - maxLead, Math.min(phase + maxLead, target));
  }
  if (dt > 0) {
    // Exact critically damped follower preserves tiny, sparse input between scroll events.
    const error = phase - target, c = velocity + spring * error, decay = Math.exp(-spring * dt);
    const proposed = target + (error + c * dt) * decay, rawStep = proposed - phase;
    const step = Math.max(-maxCadence * dt, Math.min(maxCadence * dt, rawStep));
    const nextVelocity = step === rawStep ? (velocity - spring * c * dt) * decay : step / dt;
    velocity = Math.max(-maxCadence, Math.min(maxCadence, nextVelocity));
    phase += step;
    target = Math.max(phase - maxLead, Math.min(phase + maxLead, target));
  }
  if (Math.abs(target - phase) < .001 && Math.abs(velocity) < .01) { phase = target; velocity = 0; }
  intensity = clamp01(Math.abs(velocity) / maxCadence);
  if (dt > 0) blend += (blendGoal - blend) * (1 - Math.exp(-12 * dt));
  if (Math.abs(blendGoal - blend) < .001) blend = blendGoal;
  if (velocity !== 0 || target !== phase || blend !== blendGoal) schedulePaint();
  return phase;
}
function createRoute() {
  const node = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  if (typeof node.createSVGPoint !== 'function') return false;
  routeHost.innerHTML = `<svg id="frj-route" class="frj-route-svg" aria-hidden="true" focusable="false"><path id="frj-route-base" class="route-base"/><path id="frj-route-progress" class="route-progress" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/><path id="frj-route-tail" fill="none" stroke="none"/><g id="frj-route-nodes"></g><g id="frj-route-strength-ticks"></g><g id="frj-route-footsteps" class="route-footsteps">${Array.from({length:5},()=>'<ellipse rx="1.8" ry="3.8" fill="#eea366" opacity="0"/>').join('')}</g></svg>`;
  // Native sticky owns vertical movement; main-thread paint never counter-translates scroll.
  // The sibling track stays outside journey-world overflow:hidden. Physical iPhone QA is separate.
  runnerTrack = document.createElement('div'); runnerTrack.className = 'frj-runner-track';
  runnerTrack.setAttribute('aria-hidden', 'true');
  runnerTrack.innerHTML = `<div class="frj-runner-sticky"><svg class="frj-runner-layer" width="160" height="160" viewBox="-64 -132 160 160" aria-hidden="true" focusable="false"><g id="frj-route-mascot" class="route-mascot"><g class="walker-art" transform="translate(-16.1 -66.08) scale(.7)">${runnerFigureMarkup(runnerPose(0, 0))}</g></g></svg></div>`;
  root.appendChild(runnerTrack); runnerSticky = runnerTrack.firstElementChild;
  svg = routeHost.querySelector('#frj-route'); path = svg.querySelector('#frj-route-progress');
  runnerLayer = runnerTrack.querySelector('.frj-runner-layer'); mascot = runnerLayer.querySelector('#frj-route-mascot');
  runnerArt = mascot.querySelector('.walker-art'); poseNodes = cacheRunnerNodes(mascot);
  stepsLayer = svg.querySelector('#frj-route-footsteps'); footstepNodes = Array.from(stepsLayer.children);
  lastGeometry = ''; lastRatio = null; lastTelemetry = -Infinity; geometryFailures = 0;
  // Do not expose the figure at the SVG's default origin before the first valid paint.
  runnerLayer.style.display = 'none'; runnerTrack.style.visibility = 'hidden'; svg.style.visibility = 'hidden'; root.dataset.frjRoute = 'pending';
  if (typeof path.getTotalLength !== 'function' || typeof path.getPointAtLength !== 'function') {
    routeHost.replaceChildren(); runnerTrack.remove(); runnerTrack = null; runnerSticky = null; svg = null; path = null; mascot = null; runnerLayer = null; poseNodes = null; return false;
  }
  const staticMark = root.querySelector('.finish-still-mark');
  if (staticMark) staticMark.innerHTML = `<svg viewBox="-5 0 90 100" aria-hidden="true" focusable="false">${runnerPowerBody}</svg>`;
  return true;
}
function scheduleMeasure() {
  if (!active || !pageVisible || measureFrame || geometryFailures >= maxGeometryAttempts) return;
  measureFrame = window.requestAnimationFrame(() => { measureFrame = 0; measure(); });
}
function recoverGeometry() {
  geometryFailures = 0;
  scheduleMeasure();
}
function handleLayoutResize(entries) {
  if (!active) return;
  let changed = false;
  for (const entry of entries) {
    const box = entry.contentRect;
    if (!box || !Number.isFinite(box.width) || !Number.isFinite(box.height)) continue;
    const size = `${Math.round(box.width * 100) / 100}:${Math.round(box.height * 100) / 100}`;
    if (observedSizes.has(entry.target) && observedSizes.get(entry.target) !== size) changed = true;
    observedSizes.set(entry.target, size);
  }
  // Repeated observer delivery cannot reopen an exhausted retry burst. A real size change can.
  if (changed) recoverGeometry();
  else scheduleMeasure();
}
function resumeVisibleRoute() {
  pageVisible = !document.hidden;
  if (!pageVisible) return;
  // Focus can return without scroll/resize after blur cancelled a pending paint.
  freezeMotion(); recoverGeometry();
}
function invalidateGeometry() {
  routeLength = 0; routePoints = null; lastGeometry = ''; lastRatio = null;
  routeNodes = []; beats = []; strengthNodes = [];
  freezeMotion(); root.dataset.frjRoute = 'unavailable';
  if (runnerLayer) runnerLayer.style.display = 'none';
  if (runnerTrack) runnerTrack.style.visibility = 'hidden';
  if (svg) svg.style.visibility = 'hidden';
  // A temporarily unrendered native SVG must not poison the cache or destroy its DOM.
  // Stop after three attempts; a later resize/focus/visible transition starts a new burst.
  geometryFailures += 1;
  if (geometryFailures < maxGeometryAttempts) scheduleMeasure();
}
function measure() {
  if (!active || !pageVisible || !svg || !path || !root.getClientRects().length) return;
  const wr = world.getBoundingClientRect(), sr = portalStage.getBoundingClientRect(), rr = root.getBoundingClientRect();
  const width = world.clientWidth, height = world.scrollHeight;
  const finish = world.querySelector('[data-waypoint="finish"]');
  if (!finish || width < 1 || height < 1) { invalidateGeometry(); return; }
  const fr = finish.getBoundingClientRect(), space = finish.querySelector('.finish-figure-space');
  const box = space && space.getBoundingClientRect();
  const startX = width / 2, startY = sr.top - wr.top + sr.height - 5;
  const endY = fr.top - wr.top + Math.min(143, fr.height - 16);
  const endX = box ? box.left - wr.left + box.width / 2 : 100;
  const tailY = Math.max(startY + 64, endY - 156);
  const tail = `M 34 ${tailY} C 34 ${tailY + 80} ${endX} ${endY - 70} ${endX} ${endY}`;
  const d = `M ${startX} ${startY} C ${startX} ${startY + 18} 34 ${startY + 3} 34 ${startY + 49} L 34 ${tailY} C 34 ${tailY + 80} ${endX} ${endY - 70} ${endX} ${endY}`;
  const waypointBoxes = Array.from(world.querySelectorAll('[data-waypoint]')).map(el => {
    const er = el.getBoundingClientRect(), final = el === finish;
    return {name: el.dataset.waypoint, final, y: final ? endY : er.top - wr.top + Math.min(30, er.height / 2)};
  });
  const geometryValues = [width, height, startY, endX, endY, ...waypointBoxes.map(n => n.y)];
  if (endY <= startY || !geometryValues.every(Number.isFinite)) { invalidateGeometry(); return; }
  const geometry = JSON.stringify(geometryValues.map(n => Math.round(n * 100) / 100));
  const changed = lastGeometry !== geometry || !routePoints;
  if (changed) {
    svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
    svg.setAttribute('width', String(width)); svg.setAttribute('height', String(height));
    svg.querySelector('#frj-route-base').setAttribute('d', d); path.setAttribute('d', d);
    const tailPath = svg.querySelector('#frj-route-tail'); tailPath.setAttribute('d', tail);
    try {
      const measuredLength = path.getTotalLength();
      const tailLength = tailPath.getTotalLength();
      if (!Number.isFinite(measuredLength) || measuredLength <= 0 || !Number.isFinite(tailLength) || tailLength <= 0 || tailLength > measuredLength) throw new Error('Invalid route length');
      // Native SVG geometry is sampled only after layout changes. Paint only interpolates numbers.
      const count = Math.min(1024, Math.max(32, Math.ceil(measuredLength / 6)));
      const sampledPoints = new Float32Array((count + 1) * 2);
      for (let i = 0; i <= count; i++) {
        const pt = path.getPointAtLength(i * measuredLength / count);
        if (!pt || !Number.isFinite(pt.x) || !Number.isFinite(pt.y)) throw new Error('Invalid route point');
        sampledPoints[i * 2] = pt.x; sampledPoints[i * 2 + 1] = pt.y;
        if (!Number.isFinite(sampledPoints[i * 2]) || !Number.isFinite(sampledPoints[i * 2 + 1])) throw new Error('Invalid sampled point');
        if (i > 0 && sampledPoints[i * 2 + 1] < sampledPoints[(i - 1) * 2 + 1]) throw new Error('Non-monotonic route');
      }
      // Publish the geometry only after every native result has passed validation.
      routeLength = measuredLength; routePoints = sampledPoints;
      routeNodes = waypointBoxes.map(n => ({name: n.name, y: n.y, x: n.final ? endX : 34,
        distance: n.final ? routeLength : Math.max(0, routeLength - tailLength - (tailY - n.y))}));
      beats = ['discovery', 'club', 'membership'].map(name => routeNodes.find(n => n.name === name)?.distance).filter(Number.isFinite);
      const nodes = svg.querySelector('#frj-route-nodes');
      nodes.innerHTML = routeNodes.map(n => `<g class="route-milestone" data-node="${n.name}" data-distance="${n.distance.toFixed(2)}"><circle class="route-node-halo" cx="${n.x}" cy="${n.y}" r="10"/><circle class="route-node" cx="${n.x}" cy="${n.y}" r="4"/></g>`).join('');
      routeNodes.forEach((n, i) => { n.element = nodes.children[i]; n.reached = null; });
      const ticks = svg.querySelector('#frj-route-strength-ticks');
      ticks.innerHTML = Array.from({length: 14}, (_, i) => {
        const at = (i + 1) / 15, pt = pointAtDistance(at * routeLength);
        return `<circle class="route-strength-tick" data-strength-tick="${at}" cx="${pt.x}" cy="${pt.y}" r="1.8"/>`;
      }).join('');
      strengthNodes = Array.from(ticks.children).map(el => ({element: el, ratio: +el.dataset.strengthTick, reached: null}));
      lastGeometry = geometry; lastRatio = null;
      plants = []; previousDistance = null;
      routeTime = null;
    } catch (_) {
      invalidateGeometry(); return;
    }
  }
  const scrollY = window.scrollY || window.pageYOffset || 0;
  routeViewportHeight = Math.max(1, window.innerHeight || 600);
  nativeStartY = startY; nativeEndY = endY; nativeWorldTop = wr.top + scrollY;
  // The 160px SVG's foot anchor is (64,132). Native sticky pins that foot and
  // unpins exactly at endY. Absolute siblings add no page height or scroll handler.
  runnerTrack.style.top = `${wr.top - rr.top + startY - 132}px`;
  runnerTrack.style.height = `${endY - startY + 160}px`;
  const stableViewport = window.CSS && typeof window.CSS.supports === 'function' && window.CSS.supports('height', '1svh');
  // Never push the first figure below its portal when the page opens at scroll zero.
  const startDocumentY = nativeWorldTop + startY;
  if (stableViewport) runnerSticky.style.top = `calc(min(55svh, ${startDocumentY}px) - 132px)`;
  else {
    if (nativeWidth !== width || !nativeFallbackAnchor) nativeFallbackAnchor = routeViewportHeight * .55;
    runnerSticky.style.top = `${Math.min(nativeFallbackAnchor, startDocumentY) - 132}px`;
  }
  nativeWidth = width;
  const stickyTop = Number.parseFloat(window.getComputedStyle(runnerSticky).top);
  if (!Number.isFinite(stickyTop)) { invalidateGeometry(); return; }
  nativeAnchorY = stickyTop + 132;
  Object.assign(runnerTrack.dataset, {nativeStart: startY.toFixed(3), nativeEnd: endY.toFixed(3), nativeAnchor: nativeAnchorY.toFixed(3)});
  // A mobile browser's address bar changes viewport height; 55svh remains stable.
  geometryFailures = 0; root.dataset.frjRoute = 'ready'; svg.style.visibility = ''; runnerTrack.style.visibility = '';
  if (paintFrame) window.cancelAnimationFrame(paintFrame);
  paintFrame = 0; schedulePaint();
}
function levelAtDistance(distance) {
  let level = 0, previous = 0;
  for (let i = 0; i < beats.length; i++) {
    const at = beats[i], approach = Math.min(95, (at - previous) * .4);
    level = i + smooth(at - approach, at, distance);
    if (distance < at) return level;
    previous = at;
  }
  return 3;
}
function pointAtDistance(distance) {
  const count = routePoints.length / 2 - 1, at = clamp01(distance / routeLength) * count;
  const i = Math.min(count - 1, Math.floor(at)), t = at - i, offset = i * 2;
  return point(mix(routePoints[offset], routePoints[offset + 2], t), mix(routePoints[offset + 1], routePoints[offset + 3], t));
}
function projectedRatioAtY(y) {
  const count = routePoints.length / 2 - 1;
  if (y <= routePoints[1]) return 0;
  if (y >= routePoints[count * 2 + 1]) return 1;
  let low = 0, high = count;
  while (high - low > 1) {
    const middle = (low + high) >> 1;
    if (routePoints[middle * 2 + 1] <= y) low = middle;
    else high = middle;
  }
  const from = routePoints[low * 2 + 1], to = routePoints[high * 2 + 1];
  return (low + (to > from ? clamp01((y - from) / (to - from)) : 0)) / count;
}
function dampValue(value, goal, speed, dt, frequency, maxSpeed) {
  const difference = goal - value;
  if (difference * speed < 0) speed = 0;
  const error = value - goal, c = speed + frequency * error, decay = Math.exp(-frequency * dt);
  const proposed = goal + (error + c * dt) * decay;
  const rawStep = proposed - value, limit = maxSpeed * dt;
  const step = Math.max(-limit, Math.min(limit, rawStep));
  const next = Math.max(Math.min(value, goal), Math.min(Math.max(value, goal), value + step));
  const nextSpeed = next === goal ? 0 : step === rawStep ? (speed - frequency * c * dt) * decay : step / dt;
  return {value: next, speed: Math.max(-maxSpeed, Math.min(maxSpeed, nextSpeed))};
}
function nativeRouteRatio(scrollY) {
  // Read only cached geometry. CSS sticky, not JavaScript, owns the figure's Y.
  const footY = Math.max(nativeStartY, Math.min(nativeEndY, scrollY + nativeAnchorY - nativeWorldTop));
  return projectedRatioAtY(footY);
}
function followRouteRatio(scrollTargetRatio, reduced) {
  const now = performance.now(), elapsed = routeTime === null ? 1 / 60 : Math.max(0, (now - routeTime) / 1000);
  const dt = elapsed > .1 ? 1 / 60 : Math.max(1 / 240, Math.min(.05, elapsed));
  routeTime = now;
  renderedRatio = scrollTargetRatio;
  if (reduced || poseRatio === null) {
    poseRatio = scrollTargetRatio;
    signatureBlend = smooth(.93, 1, poseRatio); finishBlend = smooth(.91, 1, poseRatio);
    poseVelocity = 0; signatureVelocity = 0; finishVelocity = 0;
    renderedX = pointAtDistance(renderedRatio * routeLength).x; xVelocity = 0;
    return {ratio: renderedRatio, pose: poseRatio, signature: signatureBlend, finish: finishBlend, x: renderedX, offsetX: 0, xSettled: true};
  }
  if (elapsed > .2) { poseVelocity = 0; signatureVelocity = 0; finishVelocity = 0; xVelocity = 0; }
  const pathX = pointAtDistance(renderedRatio * routeLength).x;
  // A fast scroll over either bend must not teleport the figure sideways. A short-lived
  // horizontal offset follows the lit path back to exact alignment once motion settles.
  if (renderedX === null) renderedX = pathX;
  const horizontal = dampValue(renderedX, pathX, xVelocity, dt, routeFollowSpring, routeViewportHeight * 1.6);
  renderedX = horizontal.value; xVelocity = horizontal.speed;
  if (Math.abs(renderedX - pathX) < .1 && Math.abs(xVelocity) < .5) { renderedX = pathX; xVelocity = 0; }
  const body = dampValue(poseRatio, scrollTargetRatio, poseVelocity, dt, poseFollowSpring, maxPoseRate);
  poseRatio = clamp01(body.value); poseVelocity = body.speed;
  if (Math.abs(poseRatio - scrollTargetRatio) < .0005 && Math.abs(poseVelocity) < .005) { poseRatio = scrollTargetRatio; poseVelocity = 0; }
  const signatureTarget = smooth(.93, 1, poseRatio), finishTarget = smooth(.91, 1, poseRatio);
  const signature = dampValue(signatureBlend, signatureTarget, signatureVelocity, dt, poseFollowSpring, maxFinishRate);
  const finish = dampValue(finishBlend, finishTarget, finishVelocity, dt, poseFollowSpring, maxFinishRate);
  signatureBlend = clamp01(signature.value); signatureVelocity = signature.speed;
  finishBlend = clamp01(finish.value); finishVelocity = finish.speed;
  if (Math.abs(signatureBlend - signatureTarget) < .0005 && Math.abs(signatureVelocity) < .005) { signatureBlend = signatureTarget; signatureVelocity = 0; }
  if (Math.abs(finishBlend - finishTarget) < .0005 && Math.abs(finishVelocity) < .005) { finishBlend = finishTarget; finishVelocity = 0; }
  if (renderedX !== pathX || xVelocity !== 0 || poseRatio !== scrollTargetRatio || poseVelocity !== 0 || signatureBlend !== signatureTarget || signatureVelocity !== 0 || finishBlend !== finishTarget || finishVelocity !== 0) schedulePaint();
  return {ratio: renderedRatio, pose: poseRatio, signature: signatureBlend, finish: finishBlend, x: renderedX, offsetX: renderedX - pathX, xSettled: renderedX === pathX && xVelocity === 0};
}
function paint() {
  if (!active || !pageVisible || !path || !mascot || !routeLength || !routePoints) return;
  const scrollY = window.scrollY || window.pageYOffset || 0;
  const scrollTargetRatio = nativeRouteRatio(scrollY), reduced = still();
  const followed = followRouteRatio(scrollTargetRatio, reduced), ratio = followed.ratio, bodyRatio = followed.pose;
  const distance = ratio * routeLength, level = levelAtDistance(bodyRatio * routeLength), signature = followed.signature;
  const completed = ratio >= .999 && bodyRatio >= .999 && signature >= .999 && followed.xSettled;
  const cycle = advance(distance, reduced || completed);
  const now = performance.now(), plant = Math.floor(cycle / Math.PI), oldPlantCount = plants.length;
  const crossedPlant = plant > lastPlant ? plant : lastPlant, planted = plant !== lastPlant;
  lastPlant = plant; plants = plants.filter(p => p.distance <= distance + 2);
  let stepsChanged = stepsDirty || plants.length !== oldPlantCount || lastRatio === null;
  stepsDirty = false;
  if (!reduced && ratio < .999 && intensity > .025 && now - inputTime < 160 && planted) {
    lastPlantTime = now; const spot = pointAtDistance(distance);
    plants.push({distance, side: crossedPlant % 2 ? 1 : -1, x: spot.x, y: spot.y}); plants = plants.slice(-5); stepsChanged = true;
  }
  // Native sticky owns Y even while iOS scrolls outside the main thread. Paint owns X only.
  if (lastRatio !== ratio || lastRunnerX !== followed.x) {
    runnerLayer.style.transform = `translate3d(${followed.x - 64}px,0,0)`;
    path.style.strokeDashoffset = String(reduced ? 0 : 1 - ratio);
    lastRatio = ratio; lastRunnerX = followed.x;
  } else if (reduced) path.style.strokeDashoffset = '0';
  runnerLayer.style.display = reduced ? 'none' : '';
  const pose = runnerPose(level, cycle, bodyRatio, signature, blend);
  const size = mix(.7, 1.08, followed.finish);
  runnerArt.setAttribute('transform', `translate(${-23 * size} ${-94.4 * size}) scale(${size})`);
  applyRunnerPose(poseNodes, pose);
  stepsLayer.style.display = reduced ? 'none' : '';
  if (stepsChanged) footstepNodes.forEach((el, i) => {
    const p = plants[i]; el.setAttribute('opacity', p ? String(.42 * (i + 1) / plants.length) : '0');
    if (p) { el.setAttribute('cx', p.x + p.side * 4); el.setAttribute('cy', p.y); }
  });
  routeNodes.forEach(n => {
    const reached = reduced || distance >= n.distance - 2;
    if (n.reached !== reached) { n.element.classList.toggle('reached', reached); n.reached = reached; }
  });
  strengthNodes.forEach(n => {
    const reached = bodyRatio >= n.ratio;
    if (n.reached !== reached) { n.element.classList.toggle('reached', reached); n.reached = reached; }
  });
  const state = completed ? 'signature' : level < .5 ? 'start' : level < 1.5 ? 'discovery' : level < 2.5 ? 'club' : 'membership';
  world.dataset.progress = ratio.toFixed(3); world.dataset.scrollTarget = scrollTargetRatio.toFixed(3); world.dataset.poseProgress = bodyRatio.toFixed(3); world.dataset.routeOffsetX = followed.offsetX.toFixed(3);
  if (world.dataset.runnerStage !== state) world.dataset.runnerStage = state;
  const motion = reduced ? 'still' : 'scroll'; if (world.dataset.motion !== motion) world.dataset.motion = motion;
  // Diagnostic metadata does not need animation-frequency attribute mutations.
  if (now - lastTelemetry >= 125 || ratio === 0 || ratio === 1 || velocity === 0) {
    lastTelemetry = now;
    Object.assign(mascot.dataset, {strength: bodyRatio.toFixed(3), strengthStep: String(Math.min(15, Math.floor(bodyRatio * 15))),
      level: level.toFixed(3), shoulder: pose.shoulder.toFixed(2), waist: pose.waist.toFixed(2), headTilt: pose.headTilt.toFixed(2),
      headY: pose.headY.toFixed(2), lean: pose.lean.toFixed(2), stride: pose.stride.toFixed(2), phase: cycle.toFixed(3),
      gaitIntensity: intensity.toFixed(3), gaitBlend: blend.toFixed(3), signature: signature.toFixed(3)});
  }
}
function setScene(next, immediate = false) {
  const button = Array.from(root.querySelectorAll('[data-frj-sport]')).find(b => b.dataset.frjSport === next);
  const image = root.querySelector('[data-frj-scene]');
  if (!button || !image || !button.dataset.frjSceneSrc) return;
  let url;
  try { url = new URL(button.dataset.frjSceneSrc, window.location.href); } catch (_) { return; }
  if (url.origin !== window.location.origin || !/^https?:$/.test(url.protocol)) return;
  scene = next; clearTimeout(sceneTimer); sceneTimer = 0;
  const apply = () => { image.setAttribute('href', url.href); image.classList.remove('scene-changing'); sceneTimer = 0; };
  if (still() || immediate) apply();
  else { image.classList.add('scene-changing'); sceneTimer = window.setTimeout(() => { if (active) apply(); }, 140); }
  root.querySelector('[data-frj-scene-name]')?.replaceChildren(document.createTextNode(button.dataset.frjSceneLabel || ''));
  root.querySelector('[data-frj-scene-caption]')?.replaceChildren(document.createTextNode(button.dataset.frjSceneCaption || ''));
  image.closest('svg')?.setAttribute('aria-label', button.dataset.frjSceneLabel || 'فضای ورزشی فیت‌رو');
  root.querySelectorAll('[data-frj-sport]').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
}
function syncMotionControl() {
  const button = root.querySelector('[data-frj-motion]');
  if (!button) return;
  button.setAttribute('aria-pressed', String(still()));
  button.textContent = still() ? 'حرکت خاموش' : 'حرکت روشن';
  button.disabled = !!(reduceQuery && reduceQuery.matches);
  if (button.disabled) button.setAttribute('title', 'حرکت طبق تنظیم دستگاه خاموش است.');
  else button.removeAttribute('title');
}
function syncClearControl() {
  const input = root.querySelector('[data-frj-search] input[type=search]');
  const button = root.querySelector('[data-frj-clear]');
  if (input && button) button.hidden = input.value.length === 0;
}
function dismissPrivateCard() {
  document.dispatchEvent(new CustomEvent('fitro:card-dismiss'));
}
function closeMembership(restoreFocus = true) {
  const wasOpen = dialogWasOpen || !!(dialog && dialog.open);
  if (dialog && dialog.open && typeof dialog.close === 'function') dialog.close();
  dialogWasOpen = false;
  if (wasOpen) dismissPrivateCard();
  if (restoreFocus && wasOpen && lastFocus && lastFocus.isConnected && mobileQuery.matches) lastFocus.focus({preventScroll: true});
  lastFocus = null;
}
function moveMember() {
  dialog = root.querySelector('[data-frj-member-dialog], [data-frj-membership-dialog]');
  const host = dialog && dialog.querySelector('[data-frj-card-host]');
  sharedMember = document.querySelector('[data-frj-shared-member]');
  if (!host || !sharedMember) return;
  memberOrigin = document.createComment('frj shared card origin');
  sharedMember.before(memberOrigin); host.append(sharedMember);
}
function restoreMember() {
  if (sharedMember && memberOrigin && memberOrigin.parentNode) {
    memberOrigin.parentNode.insertBefore(sharedMember, memberOrigin); memberOrigin.remove();
  }
  sharedMember = null; memberOrigin = null;
}
function openMembership(button) {
  const fallback = button.dataset.frjFallbackHref || root.dataset.frjMemberUrl;
  if (dialog && sharedMember && typeof dialog.showModal === 'function') {
    try {
      lastFocus = document.activeElement; dialog.showModal(); dialogWasOpen = true;
      dialog.querySelector('[data-frj-card-close]')?.focus({preventScroll: true}); return;
    } catch (_) { lastFocus = null; }
  }
  if (fallback) {
    try { const url = new URL(fallback, window.location.href); if (url.origin === window.location.origin && /^https?:$/.test(url.protocol)) window.location.assign(url.href); } catch (_) {}
  }
}
function homeAliasTarget(hash) {
  if (hash === '#frh-how') return root.querySelector('.three-steps');
  if (hash === '#frh-packages') return root.querySelector('.three-steps .quiet-link');
  if (hash === '#frh-sports') return root.querySelector('.journey-sports');
  return null;
}
function scheduleHomeAlias(hash) {
  if (!active || !pageVisible || !mobileQuery.matches || !homeAliasTarget(hash)) return;
  aliasHash = hash;
  if (aliasFrame) return;
  // Keep the public hash and native history; only its mobile scroll destination differs.
  aliasFrame = window.requestAnimationFrame(() => {
    aliasFrame = 0;
    const destination = homeAliasTarget(aliasHash); aliasHash = '';
    if (!active || !pageVisible || !mobileQuery.matches || !destination || !destination.getClientRects().length) return;
    const header = document.querySelector('.fitro-ui-header, .frh-header');
    const headerBox = header && header.getClientRects().length ? header.getBoundingClientRect() : null;
    const position = header ? window.getComputedStyle(header).position : '';
    const clearance = headerBox && (position === 'fixed' || position === 'sticky') && headerBox.bottom > 0 ? Math.min(headerBox.bottom, window.innerHeight / 2) : 0;
    const top = (window.scrollY || window.pageYOffset || 0) + destination.getBoundingClientRect().top - clearance - 16;
    window.scrollTo({top: Math.max(0, top), behavior: still() ? 'auto' : 'smooth'});
  });
}
function handleFooterAlias(event) {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const link = event.target instanceof Element ? event.target.closest('a[href]') : null;
  if (!link || root.contains(link) || !link.closest('.frf, .fitro-ui-footer, .frh-footer') || link.hasAttribute('download') || (link.target && link.target.toLowerCase() !== '_self')) return;
  let url;
  try { url = new URL(link.href, window.location.href); } catch (_) { return; }
  const path = value => value.replace(/\/+$/, '') || '/';
  if (url.origin !== window.location.origin || path(url.pathname) !== path(window.location.pathname)) return;
  scheduleHomeAlias(url.hash);
}
function handleClick(event) {
  const element = event.target instanceof Element ? event.target.closest('button, a') : null;
  if (!element || !root.contains(element)) return;
  if (element.hasAttribute('data-frj-clear')) {
    const input = root.querySelector('[data-frj-search] input[type=search]');
    if (input) { input.value = ''; syncClearControl(); input.focus({preventScroll: true}); }
    return;
  }
  if (element.hasAttribute('data-frj-sport')) { setScene(element.dataset.frjSport); return; }
  if (element.hasAttribute('data-frj-cycle-scene')) {
    const names = Array.from(root.querySelectorAll('[data-frj-sport]')).map(b => b.dataset.frjSport);
    if (names.length) setScene(names[(names.indexOf(scene) + 1) % names.length]); return;
  }
  if (element.hasAttribute('data-frj-motion')) {
    motionOff = !motionOff; syncMotionControl();
    root.classList.toggle('frj-reduce-motion', still()); freezeMotion(); paint(); return;
  }
  if (element.hasAttribute('data-frj-membership')) { event.preventDefault(); openMembership(element); return; }
  if (element.hasAttribute('data-frj-card-close')) { event.preventDefault(); closeMembership(); return; }
  if (element.hasAttribute('data-frj-discover')) {
    const destination = root.querySelector('[data-waypoint="discovery"]');
    if (destination) { event.preventDefault(); destination.scrollIntoView({block: 'start', behavior: still() ? 'auto' : 'smooth'}); }
  }
}
function activate() {
  if (active || !mobileQuery.matches || !root.getClientRects().length) return;
  active = true; pageVisible = !document.hidden; root.dataset.frjActive = 'true'; root.dataset.frjBuild = '2.0.0-rc55-native-anchor'; root.classList.remove('frj-no-js');
  observedSizes.clear();
  reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  root.classList.toggle('frj-reduce-motion', still()); syncMotionControl(); syncClearControl(); moveMember();
  if (!createRoute()) root.dataset.frjRoute = 'unavailable';
  freezeMotion(true);
  listen(root, 'click', handleClick);
  listen(document, 'click', handleFooterAlias);
  listen(window, 'hashchange', () => scheduleHomeAlias(window.location.hash));
  listen(root.querySelector('[data-frj-search] input[type=search]'), 'input', syncClearControl);
  listen(window, 'scroll', schedulePaint, {passive: true});
  listen(window, 'resize', recoverGeometry, {passive: true});
  listen(window, 'orientationchange', recoverGeometry, {passive: true});
  listen(window, 'blur', () => { freezeMotion(); closeMembership(false); });
  listen(window, 'focus', resumeVisibleRoute);
  listen(window, 'pagehide', () => { pageVisible = false; cancelFrames(); freezeMotion(); setScene(scene, true); closeMembership(false); });
  listen(window, 'pageshow', () => { closeMembership(false); resumeVisibleRoute(); });
  listen(document, 'visibilitychange', () => {
    pageVisible = !document.hidden;
    if (!pageVisible) { cancelFrames(); freezeMotion(); setScene(scene, true); closeMembership(false); }
    else resumeVisibleRoute();
  });
  listenQuery(reduceQuery, () => {
    root.classList.toggle('frj-reduce-motion', still()); syncMotionControl();
    clearTimeout(sceneTimer); sceneTimer = 0; setScene(scene); freezeMotion(); paint();
  });
  if (dialog) {
    listen(dialog, 'close', () => {
      if (!dialogWasOpen) return;
      dialogWasOpen = false; dismissPrivateCard();
      if (lastFocus && lastFocus.isConnected && active) lastFocus.focus({preventScroll: true});
      lastFocus = null;
    });
    listen(dialog, 'cancel', event => { event.preventDefault(); closeMembership(); });
    listen(dialog, 'click', event => {
      if (event.target !== dialog) return;
      const bounds = dialog.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) closeMembership();
    });
  }
  if (typeof ResizeObserver === 'function') {
    observer = new ResizeObserver(handleLayoutResize); observer.observe(root); observer.observe(world);
    const finish = world.querySelector('[data-waypoint="finish"]'); if (finish) observer.observe(finish);
  }
  if (document.fonts) {
    listen(document.fonts, 'loadingdone', recoverGeometry);
    document.fonts.ready.then(() => { if (active) recoverGeometry(); });
  }
  scheduleMeasure();
  scheduleHomeAlias(window.location.hash);
}
function deactivate() {
  if (!active) return;
  active = false; cancelFrames(); clearTimeout(sceneTimer); sceneTimer = 0;
  freezeMotion(true); cleanups.splice(0).forEach(remove => remove());
  if (observer) observer.disconnect(); observer = null;
  observedSizes.clear();
  closeMembership(false); restoreMember(); dialog = null; reduceQuery = null;
  routeHost.replaceChildren(); if (runnerTrack) runnerTrack.remove(); runnerTrack = null; runnerSticky = null; nativeWidth = 0; nativeAnchorY = 0; nativeFallbackAnchor = 0; svg = null; path = null; mascot = null; runnerLayer = null; runnerArt = null; poseNodes = null;
  stepsLayer = null; footstepNodes = []; strengthNodes = []; routePoints = null; routeNodes = []; beats = []; routeLength = 0; lastGeometry = ''; lastRatio = null; geometryFailures = 0;
  root.dataset.frjActive = 'false'; root.classList.remove('frj-reduce-motion');
  delete world.dataset.progress; delete world.dataset.scrollTarget; delete world.dataset.poseProgress; delete world.dataset.routeOffsetX; delete world.dataset.runnerStage; delete world.dataset.motion;
  root.querySelector('[data-frj-scene]')?.classList.remove('scene-changing');
}
listenQuery(mobileQuery, () => { if (mobileQuery.matches) activate(); else deactivate(); }, true);
if (mobileQuery.matches) activate();
})();
