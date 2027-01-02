import{courseGround as me,BURN as T}from"../putting/course-ground.js";import{CUPS as U}from"../putting/course-holes.js";import{createCups as pe,createPracticePins as fe,SHORT_STICK_R as Z}from"./pin.js";function ge({root:L,glsl:V="",lmap:K=null,lbox:Q=null,uOff:Y={value:new THREE.Vector2},coarse:J=!1}){const r=me(),l=r.FIELD,d=new THREE.Group;d.userData.keep=!0,L.add(d);function G(e){const t=l.x1-l.x0,v=l.z1-l.z0,i=Math.round(t/e),E=Math.round(v/e),h=new THREE.PlaneGeometry(t,v,i,E);h.rotateX(-Math.PI/2);const b=h.attributes.position,o=b.count,s=new Float32Array(o*3),c=new Float32Array(o),w=new Float32Array(o);for(let u=0;u<o;u++){const p=b.getX(u)+l.x0+t/2,m=b.getZ(u)+l.z0+v/2,y=r.heightAt(p,m),n=.25;b.setXYZ(u,p,y,m);const k=(r.heightAt(p+n,m)-r.heightAt(p-n,m))/(2*n),f=(r.heightAt(p,m+n)-r.heightAt(p,m-n))/(2*n),R=Math.hypot(k,1,f);s.set([-k/R,1/R,-f/R],u*3),c[u]=r.edgeAt(p,m);const z=c[u]<l.bank[0]?r.burnAt(p,m):null;w[u]=z?z.d:99}return h.setAttribute("normal",new THREE.BufferAttribute(s,3)),h.setAttribute("aEdge",new THREE.BufferAttribute(c,1)),h.setAttribute("aBurn",new THREE.BufferAttribute(w,1)),h.computeBoundingSphere(),h}const W=Object.values(U).map(e=>new THREE.Vector2(...e.at)),q=new THREE.MeshStandardMaterial({roughness:.92,metalness:0,envMapIntensity:.25});q.onBeforeCompile=e=>{Object.assign(e.uniforms,{uCups:{value:W},uOff:Y,uLmap:{value:K},uLbox:{value:Q||new THREE.Vector4(0,0,1,1)}}),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute float aEdge, aBurn; varying float vEdge, vBurn; varying vec3 vWP, vN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vEdge = aEdge; vBurn = aBurn; vN = normal; vWP = (modelMatrix * vec4(position, 1.0)).xyz;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying float vEdge, vBurn; varying vec3 vWP, vN; uniform vec2 uCups[${W.length}]; uniform vec2 uOff;
uniform sampler2D uLmap; uniform vec4 uLbox;
${V}`).replace("#include <map_fragment>",`
vec2 p = vWP.xz + uOff;
float camD = length(vViewPosition), nearF = 1.0 - smoothstep(4.0, 18.0, camD), farF = smoothstep(14.0, 45.0, camD);
float fine = fb(p * 6.0), mot = vn(p * 0.7), mid = fb(p * 0.18), grain = mix(0.5, vn(p * 38.0) * 0.6 + vn(p * 83.0) * 0.4, nearF);

float ua = (p.x + p.y) * 0.7071, ub = (p.x - p.y) * 0.7071;
float sa = smoothstep(-0.35, 0.35, sin(ua * 5.61)), sb = smoothstep(-0.35, 0.35, sin(ub * 5.61 + 1.1));
float chk = mix(abs(sa - sb), 0.5, farF);
vec3 g = mix(lin(vec3(0.285, 0.44, 0.21)), lin(vec3(0.32, 0.49, 0.24)), chk * 0.6) * (0.95 + 0.07 * fine + 0.04 * mot) * (0.93 + 0.14 * grain);
for (int i = 0; i < ${W.length}; i++) {
float d = length(p - uCups[i]);
if (d > 1.6) continue;
g = mix(g, g * vec3(1.06, 1.04, 0.9), smoothstep(0.22, 0.45, d) * (1.0 - smoothstep(0.7, 1.5, d)) * (0.55 + 0.45 * vn(p * 9.0 + float(i))));
}

vec3 fr = lin(vec3(0.19, 0.35, 0.14)) * (0.86 + 0.2 * fine) * (0.86 + 0.28 * mix(0.5, vn(p * 29.0), nearF));
float st = smoothstep(-0.6, 0.6, sin(p.x * 0.42 + 0.3 * sin(p.y * 0.05)));
vec3 ro = mix(lin(vec3(0.215, 0.335, 0.16)), lin(vec3(0.255, 0.385, 0.19)), st * 0.7) * (0.9 + 0.16 * mid) * (0.88 + 0.24 * grain);
vec3 rb = lin(vec3(0.225, 0.30, 0.145)) * 1.75 * (0.72 + 0.42 * mid) * (0.85 + 0.3 * fine) * (0.82 + 0.36 * grain);
vec3 col = mix(rb, ro, smoothstep(-6.5, -5.0, vEdge));
col = mix(col, fr, smoothstep(-1.62, -1.38, vEdge));
col = mix(col, g, smoothstep(-0.08, 0.08, vEdge));
col *= 1.0 - 0.16 * (1.0 - smoothstep(0.0, 0.09, abs(vEdge + 0.04)));

{ float e = vBurn + (vn(p * 1.7) - 0.5) * 0.9 + (vn(p * 6.0) - 0.5) * 0.35, pb = vn(p * 9.0) * 0.5 + vn(p * 23.0) * 0.5;
col = mix(col, lin(mix(vec3(0.31, 0.29, 0.25), vec3(0.41, 0.385, 0.34), smoothstep(0.3, 0.8, pb))) * (0.75 + 0.4 * fine), 1.0 - smoothstep(${(T.half+.1).toFixed(2)}, ${(T.half+.45).toFixed(2)}, e)); }

vec3 n = normalize(vN); float rake = n.x * 0.8 + n.z * 0.25;
col *= clamp(1.0 + 7.0 * rake - 1.5 * (1.0 - n.y), 0.62, 1.5);

vec2 lu = (p - uLbox.xy) / uLbox.zw;
vec4 lm = (lu.x > 0.0 && lu.x < 1.0 && lu.y > 0.0 && lu.y < 1.0) ? texture2D(uLmap, lu) : vec4(0.17 / 1.25, 0.0, 1.0, 1.0);
float L = lm.r * 1.25, Wl = lm.g * 1.25, pd = lm.b * 16.0 - 3.0;
if (pd < 0.6) {
vec2 q = vec2(p.x + step(0.5, fract(p.y / 1.2)) * 0.3, p.y);
vec2 sl = floor(q / 0.6), f = fract(q / 0.6);
float joint = 1.0 - smoothstep(0.0, 0.05, min(min(f.x, 1.0 - f.x), min(f.y, 1.0 - f.y)));
vec3 pav = lin(vec3(0.50, 0.465, 0.40)) * (0.9 + 0.14 * h21(sl)) * (0.94 + 0.1 * fine) * (1.0 - 0.28 * joint * (1.0 - smoothstep(10.0, 40.0, camD)));
pav = mix(pav, lin(vec3(0.60, 0.565, 0.50)), smoothstep(-0.3, -0.2, pd) * 0.7);
col = mix(col * (1.0 - 0.18 * smoothstep(0.6, 0.0, pd)), pav, 1.0 - smoothstep(-0.04, 0.04, pd));
}
col *= max(clamp(L, 0.0, 1.25) - 0.17, 0.0) * vec3(0.86, 0.82, 0.74) + vec3(0.47, 0.49, 0.56) + vec3(1.0, 0.66, 0.36) * min(Wl, 1.0) * 0.9;
diffuseColor.rgb = col;`)};const S=new THREE.Mesh(G(2),q);S.receiveShadow=!0,d.add(S);let x=null;function ee(e){e&&!x&&(x=new THREE.Mesh(G(J?.75:.5),q),x.receiveShadow=!0,d.add(x)),x&&(x.visible=!!e),S.visible=!e}{const e=l.burn,t=[],v=[];for(let o=0;o<e.length;o++){const s=e[Math.max(0,o-1)],c=e[Math.min(e.length-1,o+1)],w=Math.hypot(c[0]-s[0],c[1]-s[1])||1,u=-(c[1]-s[1])/w,p=(c[0]-s[0])/w,m=r.burnAt(e[o][0],e[o][1]),y=m?m.y:r.heightAt(...e[o])-T.under;for(const n of[-1,1])t.push(e[o][0]+u*n*(T.half+.3),y,e[o][1]+p*n*(T.half+.3));if(o){const n=(o-1)*2;v.push(n,n+2,n+1,n+1,n+2,n+3)}}const i=new THREE.BufferGeometry;i.setAttribute("position",new THREE.Float32BufferAttribute(t,3)),i.setIndex(v),i.computeVertexNormals();const E=new THREE.Mesh(i,new THREE.ShaderMaterial({side:THREE.DoubleSide,vertexShader:"varying vec3 vP, vW; void main() { vP = position; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`varying vec3 vP, vW; ${V}
void main() {
vec3 V = normalize(cameraPosition - vW); float d = distance(cameraPosition, vW), k = 1.0 - smoothstep(6.0, 60.0, d);
vec2 q = vP.xz; float a = vn(q * vec2(2.2, 5.0)) + 0.5 * vn(q * vec2(6.0, 11.0) + 9.0), b = vn(q * vec2(5.0, 2.4) + 31.0) + 0.5 * vn(q * vec2(12.0, 6.0));
vec3 n = normalize(vec3((a - 0.75) * 0.10 * (0.2 + k), 1.0, (b - 0.75) * 0.10 * (0.2 + k)));
float f = 0.04 + 0.96 * pow(1.0 - clamp(dot(n, V), 0.0, 1.0), 4.0); vec3 r = reflect(-V, n);
vec3 sky = mix(vec3(0.50, 0.38, 0.47), vec3(0.22, 0.25, 0.42), smoothstep(0.0, 0.4, abs(r.y)));
vec3 bed = mix(vec3(0.075, 0.085, 0.08), vec3(0.13, 0.13, 0.115), smoothstep(0.35, 0.8, vn(q * 3.6)));
gl_FragColor = vec4(mix(bed, sky, clamp(f * 1.15 + 0.10, 0.0, 0.92)), 1.0);
}`}));E.receiveShadow=!0,d.add(E);const h=new THREE.MeshStandardMaterial({color:5915686,roughness:.8}),b=new THREE.MeshStandardMaterial({color:4206620,roughness:.8});for(const[o,s]of l.bridges){let c=null;for(let a=0;a<e.length-1;a++){const H=(e[a][0]+e[a+1][0])/2,O=(e[a][1]+e[a+1][1])/2,C=Math.hypot(H-o,O-s);(!c||C<c.d)&&(c={d:C,k:a})}const[w,u]=e[c.k],[p,m]=e[c.k+1],y=Math.atan2(p-w,m-u)+Math.PI/2,n=r.burnAt(o,s),k=n?n.y:r.heightAt(o,s),f=6.2,R=Math.sin(y),z=Math.cos(y),ce=Math.max(r.heightAt(o+R*f/2,s+z*f/2),r.heightAt(o-R*f/2,s-z*f/2),k+.5)+.12,B=new THREE.Group;B.position.set(o,ce,s),B.rotation.y=y;const A=(a,H,O,C,le,ve,ue)=>{const F=new THREE.Mesh(new THREE.BoxGeometry(a,H,O),C);F.position.set(le,ve,ue),F.castShadow=!0,F.receiveShadow=!0,B.add(F)};for(let a=0;a<31;a++)A(1.5,.05,.185,h,0,.03,(a-15)*.2);for(const a of[-.55,.55])A(.12,.2,f,b,a,-.1,0);for(const a of[-1,1]){A(.12,.05,f+.2,h,a*.7,.93,0),A(.05,.05,f,b,a*.7,.5,0);for(const H of[-.45,0,.45])A(.09,.9,.09,b,a*.7,.45,H*f)}d.add(B)}}const D=Object.entries(U).map(([e,t])=>({n:+e,x:t.at[0],z:t.at[1],y:r.heightAt(...t.at)})),I=D.length,te=new THREE.Matrix4,oe=new THREE.Quaternion,ne=new THREE.Vector3(1,1,1),ae=new THREE.Vector3,P=pe(I),M=fe(I),_=e=>D.findIndex(t=>t.n===e);D.forEach((e,t)=>{const i=r.heightAt;P.set(t,e.x,e.y,e.z,{gx:(i(e.x+.12,e.z)-i(e.x-.12,e.z))/(2*.12),gz:(i(e.x,e.z+.12)-i(e.x,e.z-.12))/(2*.12),stick:Z}),M.set(t,e.x,e.y,e.z)}),d.add(P.mesh,M.sticks,M.flags);const j=18,g=new THREE.InstancedMesh(new THREE.CylinderGeometry(.075,.075,.008,20),new THREE.MeshStandardMaterial({color:16777215,roughness:.6}),j);g.count=0,g.receiveShadow=!0,d.add(g);const re=new THREE.Color(13223610),ie=new THREE.Color(5199694);let X=0,N=[],se=-1;const $=(e,t)=>M.face(e-L.position.x,t-L.position.z);return $(0,60),{group:d,setDetail:ee,get ground(){return x&&x.visible?x:S},BOX:{x0:l.x0,x1:l.x1,z0:l.z0,z1:l.z1},setActive(e){X=e,M.active(_(e))},pinOut(e,t){const v=_(e);M.out(v,t),P.stick(v,t>.02?0:Z)},ball(e){P.ball(e)},get active(){return X},setStarts(e=[],t=-1){N=e.slice(0,j),se=t,N.forEach(([v,i],E)=>{g.setMatrixAt(E,te.compose(ae.set(v,r.heightAt(v,i)+.004,i),oe,ne)),g.setColorAt(E,E===t?re:ie)}),g.count=N.length,g.instanceMatrix.needsUpdate=!0,g.instanceColor&&(g.instanceColor.needsUpdate=!0)},facePins:$}}export{ge as createPuttingCourse};
