/* Fit-ro's original silhouette, with a grounded walk and an end-of-page celebration. */
(()=>{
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
 [0,34,0,-10],[.10,32,0,0],[.30,24,0,0],[.50,15,0,5],
 [.60,13,0,20],[.70,17,84,-8],[.82,27,82,-15],[.94,33.5,87,-12],[1,34,0,-10]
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
 const angle=interpolate(3),contact=t<=.60,x=interpolate(1),y=contact?strideGround-soleDepth(angle):Math.min(strideGround-soleDepth(angle),interpolate(2));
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
 const victory=clamp01(signature),cycle=phase,hipBob=-2*(1-m)+.38*m*(1-Math.cos(cycle*2)),nearHip=point(25.16,58.83+hipBob),farHip=point(22.06,58.83+hipBob),nearTrack=strideTrack(cycle/(2*Math.PI)),farTrack=strideTrack(cycle/(2*Math.PI)+.5);
 function leg(hip,upper,lower,theta,flex,track){const rest=point(hip.x+(hip===nearHip?4:-4),strideGround-soleDepth(0)),target=point(mix(rest.x,track.ankle.x,m),mix(rest.y,track.ankle.y,m));return solveLeg(hip,upper,lower,target);}
 const nearLeg=leg(nearHip,18.77,14.36,59.2,91.9,nearTrack),farLeg=leg(farHip,18.77,14.36,-31.3,7.5,farTrack);
 function arm(shoulder,upper,lower,theta,flex){const elbow=endPoint(shoulder,upper,theta),wrist=endPoint(elbow,lower,theta+flex);return {shoulder,elbow,wrist,d:`M ${shoulder.x} ${shoulder.y} L ${elbow.x} ${elbow.y} L ${wrist.x} ${wrist.y}`,swing:theta};}
 // Opposing arms, a relaxed elbow and a smaller foot lift make this a walk, not a run.
 const nearArm=arm(point(31.36,37.13),18,16,mix(10-20*m*Math.sin(cycle),148,victory),mix(-24-5*m*Math.cos(cycle),16,victory));
 const farArm=arm(point(16.79,30.93),16,15,mix(-5+22*m*Math.sin(cycle),-141,victory),mix(20+4*m*Math.cos(cycle),-17,victory));
 const torso=`M ${16.79-1.8*s} ${27.52-1.5*s} Q 24 ${25-2*s} ${31.67+2*s} ${30.93-1.5*s} Q ${38+3*s} 34 ${41.59+3*s} 41.78 Q ${37-s} 46 ${34.46-1.6*s} 52.01 L ${28.26+1.3*s} 63.79 Q 20 63 ${13.69-.6*s} 59.14 L ${24.23+.8*s} 38.06 Q 19 37 ${14.93-1.2*s} 35.27 Z`;
 const upperArm=mix(3.15,6.0,s),elbow=mix(2.4,3.1,s),forearm=mix(3.2,4.95,s),wrist=mix(2.1,2.7,s),thigh=mix(4.1,7.05,s),knee=mix(3.2,3.8,s),calf=mix(3.7,4.9,s),ankle=mix(2.6,2.95,s);
 const armMesh=a=>segmentMesh(a.shoulder,a.elbow,upperArm,elbow,mix(.3,1.9,s))+' '+segmentMesh(a.elbow,a.wrist,forearm,wrist,mix(.2,.95,s));
 const legMesh=a=>legSilhouette(a.hip,a.knee,a.ankle,thigh,knee,calf,ankle,mix(.2,1.55,s));
 return {level,phase,strengthRatio:progress,signature,motion:clamp01(motion),shoulder:mix(16,25,s),waist:mix(16,12.8,s),armWidth:upperArm*2,limb:thigh*2,stride:nearLeg.swing,headY:18.22,headTilt:0,lean:0,
  torso,nearArm:nearArm.d,farArm:farArm.d,nearLeg:nearLeg.d,farLeg:farLeg.d,nearJoints:nearArm,farJoints:farArm,nearAnkle:nearLeg.ankle,farAnkle:farLeg.ankle,nearFootAngle:mix(0,nearTrack.angle,m),farFootAngle:mix(0,farTrack.angle,m),nearContact:nearTrack.contact&&m>.999,farContact:farTrack.contact&&m>.999,hipBob,
  nearArmMesh:armMesh(nearArm),farArmMesh:armMesh(farArm),nearLegMesh:legMesh(nearLeg),farLegMesh:legMesh(farLeg),
  nearArmLight:segmentLight(nearArm.shoulder,nearArm.elbow,upperArm)+' '+segmentLight(nearArm.elbow,nearArm.wrist,forearm),
  nearLegLight:segmentLight(nearLeg.hip,nearLeg.knee,thigh)+' '+segmentLight(nearLeg.knee,nearLeg.ankle,calf),
  pitch:mix(-9+.7*m*Math.sin(cycle),-5,victory),bob:0,muscles:.2+.8*s};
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
function runnerFigureMarkup(pose,signature=0){const p=runnerPose(pose.level,pose.phase,pose.strengthRatio,signature,pose.motion===undefined?1:pose.motion);return `<ellipse class="brand-ground" cx="23" cy="96" rx="17" ry="1.8"/><g data-branded-body transform="translate(0 ${p.bob})"><path data-far-leg class="brand-mesh brand-far" d="${p.farLegMesh}"/>${footMarkup(p,'far')}<path data-near-leg class="brand-mesh" d="${p.nearLegMesh}"/>${footMarkup(p,'near')}<path data-leg-light class="brand-highlight" d="${p.nearLegLight}" opacity="${p.muscles*.3}"/><g data-upper-body transform="translate(0 ${p.hipBob}) rotate(${p.pitch} 25 58)"><path data-far-arm class="brand-mesh brand-far" d="${p.farArmMesh}"/><path data-torso class="brand-torso" d="${p.torso}"/><path data-body-shade class="brand-depth" d="M19 32Q25 28 32 33Q36 35 38 39Q31 34 26 37Q22 38 19 35ZM25 47Q29 50 32 50L28 57Q24 57 22 55Z" opacity="${p.muscles*.13}"/><path data-body-contour class="brand-contour" d="M26 34Q32 33 36 38M24 48Q27 51 30 51" opacity="${p.muscles*.4}"/>${freeHand(p)}<g data-head transform="rotate(${-p.pitch} 38.49 18.22)"><circle class="brand-head" cx="38.49" cy="18.22" r="8.99"/><path class="brand-head-light" d="M33 13Q36 9 42 12"/><g class="brand-headband" data-headband><path d="M30.4 13.5Q38.5 10.8 46.6 13.7L47.2 17.5Q38.5 14.6 29.7 17.4Z"/><path d="M30.8 15.1 24 11.4 22.2 13.8 28.3 17.2 24.1 22.7 27.3 23.3 32 17.3Z"/><circle cx="30.3" cy="16" r="2.1"/></g></g><path data-near-arm class="brand-mesh" d="${p.nearArmMesh}"/><path data-arm-light class="brand-highlight" d="${p.nearArmLight}" opacity="${p.muscles*.32}"/><g data-weight transform="${weightTransform(p)}">${heldDumbbell}</g></g></g>`;}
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

window.FitroWalker={runnerPose,runnerFigureMarkup,cacheRunnerNodes,applyRunnerPose};
})();
