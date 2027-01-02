import{createRollPlates as p}from"./roll-plates.js";import{R as r}from"../roll-logic.js";async function x(h){const n=await p(h,{place:"snow",sun:[-.62,.42,.45],ao:.62,shade:.12,track:[.5,2,6.4],trackTint:"1.15, 0.95, 0.55",light:[11125486,5991828,.9,13162751,.7],glow:[1,.4,.12],blaze:!0,ringBurst:16757850}),l=new THREE.SphereGeometry(r,72,48),i=l.attributes.position,u=(e,t,o)=>.5*Math.sin(e*3.1+1)*Math.sin(t*2.7+2)*Math.sin(o*3.3)+.32*Math.sin(e*6.3+t*4.1)*Math.sin(o*5.7+1)+.16*Math.sin(t*11+o*7)*Math.sin(e*9.5);for(let e=0;e<i.count;e++){const t=i.getX(e)/r,o=i.getY(e)/r,a=i.getZ(e)/r,c=r*(.992+.022*u(t,o,a));i.setXYZ(e,t*c,o*c,a*c)}l.computeVertexNormals();const s=new THREE.Mesh(l,n.material(`uniform mat4 modelMatrix;
float hh(vec3 p){ return n3(p * 0.34) * 1.5 + n3(p * 0.9 + 7.0) * 0.42 + n3(p * 2.4 + 3.0) * 0.13 + n3(p * 6.0) * 0.045; }
void main(){
float e = 0.12, h = hh(vO); vec3 gr = vec3(hh(vO + vec3(e, 0, 0)) - h, hh(vO + vec3(0, e, 0)) - h, hh(vO + vec3(0, 0, e)) - h) / e;
vec3 n = normalize(normalize(vN) - mat3(modelMatrix) * gr * 0.42); float low = smoothstep(-13.2, -6.0, vO.y * 0.0 + (vW.y + 0.0) - uBy.x);
vec3 c = litBy(n) * (0.84 + 0.10 * h) * mix(0.55, 1.0, low) + warm(vW, n) * 0.55;
float sp = step(0.985, h3(floor(vO * 9.0))) * 0.25; c *= 1.0 + sp;
gl_FragColor = vec4(c, 1.0);
#include <encodings_fragment>
}`.replace("uniform mat4 modelMatrix;","uniform mat4 modelMatrix; uniform vec2 uBy;"),{uniforms:{uBy:{value:new THREE.Vector2}}}));n.big(s);const m=new THREE.Quaternion,f=new THREE.Vector3;return n.finish({roll(e,t,o){f.set(t,0,-e).normalize(),m.setFromAxisAngle(f,o/r),s.quaternion.premultiply(m)},tick(){s.material.uniforms.uBy.value.x=s.position.y},land(e,t,o){n.press(e,t,2.6,.8),n.puffAt(e,t,.5,14674427,o==="miss"?6:11,2.3,6)},thud(e,t,o){n.sparks(e,t,o,16777215,2.6,13);const a=n.at(e,t,o);n.puff(a.x,a.y,a.z,15134460,12,3,4)},mapLook:{}})}export{x as createSnowfield};
