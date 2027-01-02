import{TURF as h}from"./tips-turf.js";const v=.42,g={},y={},p=(e,s)=>!!g[e]&&!(y[e]||[]).includes(s)&&(e==="hollowmere"||!!h[e]),d=(e,s)=>p(e,s)?v:0,M="varying vec3 q; varying vec3 n; void main() { q = position; n = normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",q=`varying vec3 q; varying vec3 n; uniform vec3 turf, edge; uniform vec2 half_; uniform float big;
float h2(vec2 p) { p = fract(p * vec2(0.1031, 0.1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float vn(vec2 p) { vec2 i = floor(p), f = p - i; f = f * f * (3.0 - 2.0 * f); return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + 1.0), f.x), f.y); }
void main() {
float d = min(half_.x - abs(q.x), half_.y - abs(q.z));
vec3 c;
if (n.y > 0.5 && d > 0.16) {
float s = sin(q.x * 3.14159 / 1.1), far = clamp(fwidth(q.z) * 14.0, 0.0, 1.0);
c = turf * (1.0 + 0.055 * clamp(s * 6.0, -1.0, 1.0));
c *= 1.0 + 0.10 * (vn(q.xz * 1.3) - 0.5) + (1.0 - far) * (0.16 * (vn(q.xz * vec2(70.0, 45.0)) - 0.5) + 0.12 * (vn(q.xz * 19.0) - 0.5));
c *= 0.82 + 0.18 * smoothstep(0.16, 0.5, d);
} else {
float u = n.x * n.x > 0.5 || (n.y > 0.5 && half_.x - abs(q.x) < half_.y - abs(q.z)) ? q.z : q.x;
float seam = smoothstep(0.0, 0.03, abs(fract(u / 1.5 + 0.5) - 0.5) * 1.5);
c = edge * big * (0.80 + 0.30 * vn(vec2(u * 2.0, q.y * 26.0 + q.x * 3.0))) * mix(0.55, 1.0, seam) * (n.y > 0.5 ? 1.12 : 0.74 + 0.3 * q.y);
}
gl_FragColor = vec4(c, 1.0);
}`;function z(e,s,r,a,x,c){if(!p(s,r))return null;const m=a.w+.3,u=a.l+.3,t=c?[.075*c[0],.16*c[1],.022*c[2]]:h[s][r],l=c?1:Math.min(1.1,.12+1.5*(.3*t[0]+.6*t[1]+.1*t[2])),f=g[s].map((i,n)=>c?i*c[n]:i),o=new e.Mesh(new e.BoxGeometry(m,v+.5,u).translate(0,-(v+.5)/2,0),new e.ShaderMaterial({vertexShader:M,fragmentShader:q,toneMapped:!1,extensions:{derivatives:!0},uniforms:{turf:{value:new e.Vector3(...t)},edge:{value:new e.Vector3(...f)},half_:{value:new e.Vector2(m/2,u/2)},big:{value:l}}}));return o.position.set(a.x,x+.004,a.z),o.rotation.y=-Math.atan2(a.s,a.c),o}const b=/trunk|card|gull|column|car/i;function _(e,s,r){const a=new e.Vector3;let x=0;s.updateMatrixWorld(!0);const c=()=>{const t=a.x-r.x,l=a.z-r.z,f=t*r.c+l*r.s,o=t*r.s-l*r.c;return Math.abs(f)<r.w/2+.9&&o>-r.l/2-.9&&o<12},m=new e.Matrix4().makeScale(0,0,0),u=new e.Matrix4;return s.traverse(t=>{if(!t.isMesh||b.test(t.name))return;const l=/tree/i.test(t.name),f=t.geometry&&t.geometry.attributes.aQ;let o=!1;if(t.isInstancedMesh){if(t.name!=="tuft")return;for(let n=0;n<t.count;n++)t.getMatrixAt(n,u),a.setFromMatrixPosition(u).applyMatrix4(t.matrixWorld),c()&&(t.setMatrixAt(n,m),o=!0,x++);o&&(t.instanceMatrix.needsUpdate=!0);return}const i=t.geometry&&t.geometry.attributes.aP;if(!(!i||!i.isInstancedBufferAttribute)){for(let n=0;n<i.count;n++)a.set(i.getX(n),i.getY(n),i.getZ(n)).applyMatrix4(t.matrixWorld),c()&&(!l||f&&Math.max(f.getX(n),f.getY(n))<2.6)&&(i.setZ(n,-9999),o=!0,x++);o&&(i.needsUpdate=!0)}}),x}export{d as boxHeight,z as buildBox,_ as clearBox,p as hasBox};
