const g=l=>new Promise((s,m)=>new THREE.TextureLoader().load(l,s,void 0,m)),R={value:0};async function W(l,s,{eyes:m,eye:d,tall:b=!1}){const w=await(await fetch(`${l}${s}.json`)).json(),v={};await Promise.all(Object.entries(w.layers).map(async([e,i])=>{const t=i[d]?d:i.wide&&!i.near?"wide":null;if(!t)return;const[n,c]=await Promise.all([g(`${l}${s}_${e}_${t}.webp`),g(`${l}${s}_${e}_${t}_z.png`)]);for(const r of[n,c])r.generateMipmaps=!1,r.premultiplyAlpha=!1,r.minFilter=r.magFilter=r===c?THREE.NearestFilter:THREE.LinearFilter;if(i[t].mip&&(n.generateMipmaps=!0,n.minFilter=THREE.LinearMipmapLinearFilter,n.anisotropy=4),v[e]={c:n,z:c,e:t,...i[t]},t==="screen"&&i.up&&m.up&&b){const[r,o]=await Promise.all([g(`${l}${s}_${e}_up.webp`),g(`${l}${s}_${e}_up_z.png`)]);for(const a of[r,o])a.generateMipmaps=!1,a.premultiplyAlpha=!1,a.minFilter=a.magFilter=a===o?THREE.NearestFilter:THREE.LinearFilter;v[e].up={c:r,z:o,e:"up",...i.up}}}));function z(e,i={}){const t=x(v[e],i);if(v[e]&&v[e].up){const n=x(v[e].up,i);n.position.set(0,0,0),t.add(n)}return t}function x(e,{pivot:i=[0,0,0],swing:t=null,order:n=null,near:c=1,clip:r=null}={}){const o=new THREE.BufferGeometry;if(!e){const f=new THREE.Group;return f.position.set(...i),f}const a=m[e.e],u=a.span,E=Math.cos(a.pitch),T=Math.sin(a.pitch),h=[],y=[];for(const[f,M]of[[0,0],[1,0],[1,1],[0,1]]){const H=(u[0]+(u[1]-u[0])*e.box[f])*e.d,$=(u[2]+(u[3]-u[2])*e.box[2+M])*e.d;h.push(a.at[0]+H-i[0],a.at[1]-T*e.d+E*$-i[1],a.at[2]-E*e.d-T*$-i[2]),y.push(f,M)}o.setAttribute("position",new THREE.Float32BufferAttribute(h,3)),o.setAttribute("uv",new THREE.Float32BufferAttribute(y,2)),o.setIndex([0,1,2,0,2,3]);const F=new THREE.ShaderMaterial({alphaToCoverage:!0,fog:!1,toneMapped:!1,side:THREE.DoubleSide,uniforms:{uClip:{value:r??1e6},uNear:{value:c},uC:{value:e.c},uZ:{value:e.z},uD:{value:e.d},uTime:R,uSwing:{value:new THREE.Vector4(...t||[0,0,1,0])},uW:{value:(u[1]-u[0])*(e.box[1]-e.box[0])*e.d}},vertexShader:"varying vec2 vUv; varying vec3 vW; varying float vY; varying vec2 vPz; void main(){ vUv = uv; vY = position.y; vPz = vec2(projectionMatrix[2][2], projectionMatrix[3][2]); vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform sampler2D uC, uZ; uniform float uD, uTime, uW, uNear, uClip; uniform vec4 uSwing; varying vec2 vUv; varying vec3 vW; varying float vY; varying vec2 vPz;
void main(){
if (vY > uClip) discard;
vec2 q = vUv;
if (uSwing.w > 0.0) {
float t = vW.x / uSwing.z, drop = max(0.0, uSwing.x - uSwing.y * (1.0 - t * t) - vW.y);
q.x += (sin(uTime * 1.5 + vW.x * 1.3) + 0.5 * sin(uTime * 2.7 + vW.x * 2.9)) * uSwing.w * drop / uW;
}
vec4 c = texture2D(uC, q); if (c.a < 0.12) discard;
vec3 e = texture2D(uZ, q).rgb * 255.0; float z = exp2((e.r * 256.0 + e.g) / 65535.0 * 15.0) * 0.5, kind = floor(e.b + 0.5);
vec3 col = pow(c.rgb, vec3(2.2));
if (kind == 4.0) col *= 0.25 + 0.75 * smoothstep(-0.2, 0.5, sin(uTime * 2.4 + floor(vW.x * 0.4) * 1.9));
else if (kind == 6.0) col *= 0.85 + 0.12 * sin(uTime * 9.0 + floor(vW.x) * 2.3) + 0.08 * sin(uTime * 23.0 + floor(vW.x));
float along = dot(vW - cameraPosition, -vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2])) * z / uD * uNear;
gl_FragDepth = clamp((-vPz.x + vPz.y / max(along, 0.05)) * 0.5 + 0.5, 0.0, 0.99999);
gl_FragColor = vec4(col, c.a);
#include <encodings_fragment>
}`}),p=new THREE.Mesh(o,F);return p.position.set(...i),p.frustumCulled=!1,p.renderOrder=n??-10-Math.min(9,Math.log2(e.d)),p}return{meta:w,mesh:z,has:e=>!!v[e]}}export{R as layerTime,W as loadLayers};
