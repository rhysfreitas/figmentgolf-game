import{createRollPlates as m}from"./roll-plates.js";import{MID as p,R as c,DROP as l}from"../roll-logic.js";async function u(v){const e=await m(v,{place:"pinball",sun:[-.25,.86,.35],ao:.72,shade:.1,reflect:.42,light:[13619455,3812442,.8,16773340,.8],glow:[1,.3,.02],ringBurst:16761946,pulse:"0.12",glsl:"if (kind == 8.0) { float k = max(0.0, sin(length(P.xz - uLc.xz) * 0.22 + uTime * 5.0)); col *= 0.35 + 1.0 * k * k; }"}),o=await e.load("roll_pinball_env.webp");o.generateMipmaps=!0,o.minFilter=THREE.LinearMipmapLinearFilter,o.wrapS=THREE.RepeatWrapping,o.needsUpdate=!0;const s=new THREE.Mesh(new THREE.SphereGeometry(c,72,48),e.material(`uniform sampler2D uEnv;
vec3 look(vec3 d, float lod){ return pow(texture2DLodEXT(uEnv, vec2(0.5 + atan(d.x, -d.z) / 6.28318, 0.5 + asin(clamp(d.y, -1.0, 1.0)) / 3.14159), lod).rgb, vec3(2.2)); }
float box(vec3 r, vec3 c, vec3 u, vec2 s, float soft){ float f = dot(r, c); if (f < 0.1) return 0.0; vec3 v = cross(c, u); vec2 p = abs(vec2(dot(r, u), dot(r, v)) / f) - s; return (1.0 - smoothstep(-soft, soft, p.x)) * (1.0 - smoothstep(-soft, soft, p.y)); }
void main(){
vec3 V = normalize(vW - cameraPosition), n0 = normalize(vN), o = normalize(vO);

float s1 = n3(vO * vec3(9.0, 1.2, 9.0)) - 0.5, s2 = n3(vO * vec3(1.2, 11.0, 2.0) + 9.0) - 0.5; vec3 n = normalize(n0 + vec3(s1, s2, s1 - s2) * 0.022);
vec3 r = reflect(V, n); vec3 c;
const vec3 C0 = vec3(0.0, ${(-l+c*.985).toFixed(2)}, ${(-p).toFixed(3)});
if (r.y < -0.02) { vec3 h = vW + r * ((${(-l).toFixed(1)} - vW.y) / r.y), e = h - C0; float far = length(h.xz - C0.xz); c = look(normalize(mix(r, normalize(e), smoothstep(190.0, 80.0, far))), 3.4);
float q = length(h.xz - uLc.xz); c = mix(c, vec3(1.0, 0.24, 0.0) * 1.25, uGk * (1.0 - smoothstep(13.0, 16.5, q)) * 0.9); }
else c = look(r, 3.8);
float lt = box(r, normalize(vec3(0.0, 0.82, 0.57)), vec3(1.0, 0.0, 0.0), vec2(0.26, 0.10), 0.20) * 1.5 + box(r, normalize(vec3(0.62, 0.62, 0.48)), normalize(vec3(-0.61, 0.79, 0.0)), vec2(0.10, 0.20), 0.26) * 0.5;
float fr = pow(1.0 - max(0.0, dot(-V, n0)), 4.0);
c = c * vec3(0.80, 0.80, 0.84) * (0.92 + fr * 0.3) + litBy(n) * 0.10 + lt * vec3(1.0, 0.96, 0.90) + warm(vW, n0) * 0.10;
c *= 0.94 + 0.10 * n3(vO * 2.2) - 0.20 * smoothstep(0.80, 0.86, n3(vO * vec3(5.0, 0.8, 5.0) + 3.0));
c *= mix(0.45, 1.0, smoothstep(-1.0, -0.72, n0.y));
gl_FragColor = vec4(c, 1.0);
#include <encodings_fragment>
}`,{uniforms:{uEnv:{value:o}},extensions:{shaderTextureLOD:!0}}));e.big(s);const i=new THREE.Quaternion,f=new THREE.Vector3;return e.finish({roll(t,a,n){f.set(a,0,-t).normalize(),i.setFromAxisAngle(f,n/c),s.quaternion.premultiply(i)},land(t,a,n){const r=n==="miss";e.sparks(t,-l+1,a,r?10134480:8382975,r?1.1:1.8,r?6:11)},thud(t,a,n){e.sparks(t,a,n,16773808,3.4,16)},mapLook:{banks:["#6f7896","#8a93b3","#a8b0cc"],field:"#3d43b4",ball:"#e4e8f0",edge:"#1b1d2e",dim:"#aab2dd"}})}export{u as createPinballTable};
