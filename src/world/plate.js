import{screenFit as R}from"../prefs.js";import{UP as b,LAP as H,topOf as k}from"./plate-up.js";const h=Math.tan(25*Math.PI/180),U=Math.atan2(1.55,3.2)-Math.atan(.76*h),D={wide:{at:[0,1.55,3.2],pitch:U,span:[-2.5*h,2.5*h,-h,h]},screen:{at:[0,1.55,0],pitch:0,span:[-.585*2560/1498,.585*2560/1498,-.7,.47]}};function z(t,a=t){const r=document.createElement("canvas");r.width=12,r.height=2;const n=r.getContext("2d"),f=document.createElement("canvas");f.width=96,f.height=48;const d=f.getContext("2d",{willReadFrequently:!0});for(const[l,s]of[[0,0],[1,45]]){d.drawImage(l?t:a,0,0,96,48);const v=d.getImageData(0,0,96,48).data;for(let x=0;x<12;x++){const E=[0,0,0];let m=0;for(let u=s;u<s+3;u++)for(let p=Math.max(0,x*8-6);p<Math.min(96,x*8+14);p++){for(let g=0;g<3;g++)E[g]+=v[(u*96+p)*4+g];m++}n.fillStyle=`rgb(${E.map(u=>Math.round(u/m)).join()})`,n.fillRect(x,l,1,1)}}const i=new THREE.CanvasTexture(r);return i.generateMipmaps=!1,i.minFilter=i.magFilter=THREE.LinearFilter,i}const y=t=>new Promise((a,r)=>new THREE.TextureLoader().load(t,a,void 0,r));function _(t,{eye:a=R()?"screen":"wide",eyes:r=D,uniforms:n={},glsl:f="",covers:d=[],low:i=.45}={}){const l=d.length,s=r[a],v=a==="screen"&&b[t],x=s.span[3]-H,E=`assets/plates/${t}_${a}`,m=new THREE.DataTexture(new Uint8Array([0,0,0,255]),1,1);m.needsUpdate=!0;const u=new THREE.ShaderMaterial({side:THREE.BackSide,fog:!1,toneMapped:!1,uniforms:{...v?{uUC:{value:m},uUZ:{value:m},uUp:{value:new THREE.Vector3(0,x,v)}}:{},uEdgeC:{value:m},uC:{value:m},uZ:{value:m},uSpan:{value:new THREE.Vector4(...s.span)},uP:{value:new THREE.Vector2(Math.cos(s.pitch),Math.sin(s.pitch))},uAt:{value:new THREE.Vector3(...s.at)},uTime:{value:0},...l?{uCov:{value:0},uCR:{value:d.map(e=>new THREE.Vector4(e.x,-e.d,e.w,e.h))},uCS:{value:d.map(e=>new THREE.Vector3(...e.to))}}:{},...n},vertexShader:`varying vec3 vD; varying vec2 vPz;
void main(){ vD = position; vPz = vec2(projectionMatrix[2][2], projectionMatrix[3][2]); gl_Position = projectionMatrix * viewMatrix * vec4(position * 1000.0 + cameraPosition, 1.0); }`,fragmentShader:`uniform sampler2D uC, uZ, uEdgeC; uniform vec4 uSpan; uniform vec2 uP; uniform vec3 uAt; uniform float uTime; varying vec3 vD; varying vec2 vPz;
${v?`uniform sampler2D uUC, uUZ; uniform vec3 uUp;
float upK(float v){ return uUp.x * smoothstep(uUp.y + 0.002, uSpan.w - 0.002, v); }
vec2 upQ(vec2 v){ return clamp(vec2((v.x - uSpan.x) / (uSpan.y - uSpan.x), (v.y - uUp.y) / (uUp.z - uUp.y)), 0.0005, 0.9995); }`:""}
${l?`uniform float uCov; uniform vec4 uCR[${l}]; uniform vec3 uCS[${l}];`:""}
${Object.keys(n).map(e=>n[e].glsl||"").join(`
`)}
float ph(vec2 p){ p = fract(p * vec2(0.1031, 0.1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x * 43.7); }
float pn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(ph(i), ph(i + vec2(1, 0)), f.x), mix(ph(i + vec2(0, 1)), ph(i + vec2(1, 1)), f.x), f.y); }
float at(vec3 d){
float f = max(-d.z * uP.x - d.y * uP.y, 0.05), u = d.y * uP.x - d.z * uP.y; vec2 e = texture2D(uZ, clamp((vec2(d.x, u) / f - uSpan.xz) / (uSpan.yw - uSpan.xz), 0.0005, 0.9995)).rg * 255.0;
${v?"if (upK(u / f) > 0.5) e = texture2D(uUZ, upQ(vec2(d.x, u) / f)).rg * 255.0;":""}
return exp2((e.x * 256.0 + e.y) / 65535.0 * 15.0) * 0.5 / f;
}
void main(){
vec3 d = normalize(vD);
if (distance(cameraPosition, uAt) > 0.3) {
vec3 r = d; float t = 400.0; for (int i = 0; i < 4; i++) { r = normalize(cameraPosition + d * t - uAt); t = min(at(r), 6000.0); } d = r;
}
float f = -d.z * uP.x - d.y * uP.y, u = d.y * uP.x - d.z * uP.y;
if (f < 0.05) discard;
vec2 q = (vec2(d.x, u) / f - uSpan.xz) / (uSpan.yw - uSpan.xz);
float uk = 0.0, past = max(q.y - 1.0, -q.y);${v?" uk = upK(u / f); if (uk > 0.0) past = (u / f - uUp.z) / (uSpan.w - uSpan.z);":""}
q = clamp(q, 0.0005, 0.9995);
vec4 c = texture2D(uC, q); if (c.a < 0.5) discard;
vec3 e = texture2D(uZ, q).rgb * 255.0;
${v?"if (uk > 0.0) { vec2 b = upQ(vec2(d.x, u) / f); c.rgb = mix(c.rgb, texture2D(uUC, b).rgb, uk); if (uk > 0.5) e = texture2D(uUZ, b).rgb * 255.0; }":""}
float z = exp2((e.r * 256.0 + e.g) / 65535.0 * 15.0) * 0.5;
float kind = floor(e.b + 0.5); vec3 P = uAt + d * (z / f), col = pow(c.rgb, vec3(2.2));
if (past > 0.0) {
vec3 s = texture2D(uEdgeC, vec2(q.x, q.y > 0.5 ? 0.75 : 0.25)).rgb; s = pow(s, vec3(2.2));
col = mix(col, s, smoothstep(0.0, 0.09, past)) * (1.0 - 0.5 * smoothstep(0.0, 0.6, past));
}
${l?`if (uCov > 0.5 && P.y < 4.0) for (int i = 0; i < ${l}; i++) { vec2 o = abs(P.xz - uCR[i].xy); if (o.x < uCR[i].z && o.y < uCR[i].w) {
vec3 r = P + uCS[i] - uAt; float g = -r.z * uP.x - r.y * uP.y; col = pow(texture2D(uC, clamp((vec2(r.x, r.y * uP.x - r.z * uP.y) / g - uSpan.xz) / (uSpan.yw - uSpan.xz), 0.0005, 0.9995)).rgb, vec3(2.2)); break; } }`:""}
if (kind == 1.0) { float n = pn(vec2((P.x + P.z) * 1.3, P.y * 0.16 + uTime * 1.9)) * 0.6 + pn(vec2((P.x - P.z) * 3.1, P.y * 0.4 + uTime * 3.7)) * 0.4; col *= 0.5 + 1.0 * n; }
else if (kind == 3.0) col *= 0.75 + 0.5 * pn(P.xz * vec2(5.0, 2.2) + vec2(uTime * 0.3, uTime * 1.6));
else if (kind == 4.0) col *= 0.12 + 0.88 * smoothstep(0.55, 0.9, sin(uTime * 2.6 + floor(P.z * 0.02) * 1.7 + step(0.0, P.x) * 3.14));
else if (kind == 5.0) { float k = max(0.0, sin(P.z * 0.055 + uTime * 4.0)); col *= 0.3 + 0.9 * k * k; }
else if (kind == 6.0) col *= 0.86 + 0.14 * sin(uTime * 1.7);
${f}

z = z * 1.004 + (z < 9.0 ? 0.16 : 0.0);
float along = dot(uAt + d * (z / f) - cameraPosition, -vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]));
gl_FragDepth = clamp((-vPz.x + vPz.y / max(along, 0.05)) * 0.5 + 0.5, 0.0, 0.99999);
gl_FragColor = vec4(col, 1.0);
#include <encodings_fragment>
}`}),p=new THREE.Mesh(new THREE.SphereGeometry(1,32,16),u);p.frustumCulled=!1,p.renderOrder=-20,p.visible=!1;let g=!1,P=null;const T=e=>(e.generateMipmaps=!1,e.premultiplyAlpha=!1,e),C=()=>(g=!0,Promise.all([y(`assets/plates/${t}_up.webp`),y(`assets/plates/${t}_up_z.png`)]).then(([e,c])=>{T(e).minFilter=e.magFilter=THREE.LinearFilter,T(c).minFilter=c.magFilter=THREE.NearestFilter;const o=u.uniforms;o.uUC.value=e,o.uUZ.value=c,o.uUp.value.x=1,P=e.image,o.uEdgeC.value=z(u.uniforms.uC.value.image||P,P)}).catch(()=>{}));v&&(p.onBeforeRender=(e,c,o)=>{!g&&p.visible&&(o.projectionMatrix.elements[9]+1)/o.projectionMatrix.elements[5]>s.span[3]&&o.userData.step!==void 0&&C()});const S=Promise.all([y(E+".webp"),y(E+"_z.png"),...Object.keys(n).filter(e=>n[e].load).map(async e=>{const c=await y(`assets/plates/${n[e].load}_${a}.webp`);c.generateMipmaps=!1,c.minFilter=THREE.LinearFilter,n[e].value=c})]).then(([e,c])=>{for(const o of[e,c])o.generateMipmaps=!1,o.premultiplyAlpha=!1,o.minFilter=o.magFilter=o===c?THREE.NearestFilter:THREE.LinearFilter;return u.uniforms.uEdgeC.value=z(e.image,P||void 0),u.uniforms.uC.value=e,u.uniforms.uZ.value=c,v&&k(R(),innerWidth,innerHeight,i)>s.span[3]?C():null}).then(()=>{p.visible=!0});return{mesh:p,ready:S,eye:a,cover(e){l&&(u.uniforms.uCov.value=e?1:0)},tick(e){u.uniforms.uTime.value=e%3600}}}const w={},M=[];function F(t){if(w[t])return w[t];let a;M.push(new Promise(n=>{a=n}));const r=new THREE.TextureLoader().load(`assets/cards/${t}.webp`,a,void 0,a);return r.encoding=THREE.sRGBEncoding,r.anisotropy=4,w[t]=r}const q=()=>Promise.all(M);function $(t,a={}){return new THREE.MeshBasicMaterial({map:F(t),transparent:!0,alphaTest:.03,toneMapped:!1,fog:!1,side:THREE.DoubleSide,...a})}function A(t,a,r,n,f,d){const i=new THREE.PlaneGeometry(r-a,f-n);return i.translate((a+r)/2,(n+f)/2,0),new THREE.Mesh(i,$(t,d))}function L(t,a,r,n,f={}){return{yaw:0,...f,build(d){const i=A(t,...a,{depthTest:!0});return i.renderOrder=20,i.frustumCulled=!1,d.add(i),{layout({sw:l,sh:s}){i.scale.set(l/r,s/n,1),i.position.z=-.003}}}}}export{D as EYES,A as card,L as cardBody,$ as cardMat,F as cardTex,q as cardsReady,_ as createPlate,z as edgeStrip};
