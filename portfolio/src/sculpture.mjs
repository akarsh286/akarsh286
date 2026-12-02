// A fluted tube following a (2, 3) torus knot. Coordinates are projected into the illustration plane.
const tau = 2 * Math.PI;
const dot = (a,b) => a[0]*b[0] + a[1]*b[1] + a[2]*b[2];
const sub = (a,b) => a.map((v,i) => v-b[i]);
const unit = a => { const l=Math.hypot(...a); return a.map(v=>v/l); };
const cross = (a,b) => [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]];
function center(t) {
  const r=1.48+.66*Math.cos(3*t);
  return [r*Math.cos(2*t),r*Math.sin(2*t),.94*Math.sin(3*t)];
}
function ring(t,radius,sides) {
  const c=center(t);
  const tangent=unit(sub(center(t+.0001),center(t-.0001)));
  const side=unit(cross(tangent,[0,0,1]));
  const up=cross(tangent,side);
  return Array.from({length:sides},(_,i)=>{
    const a=tau*i/sides;
    return c.map((v,k)=>v+radius*(side[k]*Math.cos(a)+up[k]*Math.sin(a)));
  });
}
let mesh;
function geometry() {
  if(mesh) return mesh;
  const vertices=[],faces=[],rings=140,sides=28;
  for(let i=0;i<rings;i++){
    for(const [step,radius] of [[0,.405],[.13,.515],[.62,.515],[.78,.405]]){
      vertices.push(...ring(tau*(i+step)/rings,radius,sides));
    }
  }
  for(let k=0;k<rings*4;k++){
    for(let i=0;i<sides;i++){
      const k2=(k+1)%(rings*4), j=(i+1)%sides;
      const points=[k*sides+i,k*sides+j,k2*sides+j,k2*sides+i];
      const [a,b,c]=points.map(n=>vertices[n]);
      faces.push({p:points,n:unit(cross(sub(b,a),sub(c,a))),ridge:k%4});
    }
  }
  mesh={vertices,faces}; return mesh;
}
export const initialView={yaw:-.24,pitch:-.43,roll:-.39};
function rotation({yaw,pitch,roll}) {
  const cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch),cr=Math.cos(roll),sr=Math.sin(roll);
  return ([x,y,z])=>{
    const a=x*cy+z*sy,b=z*cy-x*sy,c=y*cp-b*sp;
    return [a*cr-c*sr,a*sr+c*cr,y*sp+b*cp];
  };
}
export function renderSculpture(ctx,w,h,view=initialView) {
  ctx.clearRect(0,0,w,h);
  const {vertices,faces}=geometry(),rot=rotation(view);
  const moved=vertices.map(rot),scale=Math.min(w/5.85,h/5.85);
  const points=moved.map(([x,y,z])=>{const f=10.5/(10.5-z);return [w*.5+x*scale*f,h*.50-y*scale*f,z]});
  const visible=[];
  const light=[-.43,.70,.56];
  for(const face of faces){
    const n=rot(face.n),a=points[face.p[0]];
    if(n[2]<-.22)continue;
    const depth=face.p.reduce((s,i)=>s+points[i][2],0)/4;
    const diffuse=Math.max(0,dot(n,light));
    const gloss=Math.pow(Math.max(0,dot(n,[-.23,.37,.90])),14);
    const exposure=.55+.46*diffuse+.044*depth-(face.ridge===3?.065:0);
    const color=[252*exposure+23*gloss,85*exposure+68*gloss,31*exposure+48*gloss].map(v=>Math.min(255,Math.round(v)));
    visible.push({p:face.p,depth,color:'rgb('+color.join(',')+')'});
  }
  visible.sort((a,b)=>a.depth-b.depth);
  ctx.lineWidth=Math.min(w/900,.65);
  for(const {p,color} of visible){
    ctx.fillStyle=color;ctx.strokeStyle=color;
    ctx.beginPath();ctx.moveTo(points[p[0]][0],points[p[0]][1]);
    for(let i=1;i<4;i++)ctx.lineTo(points[p[i]][0],points[p[i]][1]);
    ctx.closePath();ctx.fill();ctx.stroke();
  }
}
