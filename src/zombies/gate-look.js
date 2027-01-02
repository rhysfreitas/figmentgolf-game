const m=.00187,t=[.4,.444,.4],c=o=>o*(2.51*o+.03)/(o*(2.43*o+.59)+.14);function x([o,e,r]){let a=[o,e,r].map(n=>c(n*.92));const p=(a[0]+a[1]+a[2])/3;return a=a.map((n,g)=>Math.max(0,Math.min(1,(p+(n-p)*1.05)*(g===2?.955:1)))**(1/2.2)),a.map(n=>Math.max(0,Math.min(1,n+(n-.55)*.3*4*n*(1-n))))}const i=x(t);function l(o){const e=THREE.ShaderChunk;e.tonemapping_pars_fragment=e.tonemapping_pars_fragment.replace(/vec3 CustomToneMapping\( vec3 color \) \{ return color; \}/,`vec3 CustomToneMapping( vec3 color ) {
vec3 x = color * 0.92; x = (x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14);
float m = (x.r + x.g + x.b) / 3.0; x = clamp((m + (x - m) * 1.05) * vec3(1.0, 1.0, 0.955), 0.0, 1.0);
x = pow(x, vec3(1.0 / 2.2)); x = clamp(x + (x - 0.55) * 1.2 * x * (1.0 - x), 0.0, 1.0);
return mix(pow((x + 0.055) / 1.055, vec3(2.4)), x / 12.92, vec3(lessThanEqual(x, vec3(0.04045)))); }`),e.tonemapping_fragment=`#if defined( TONE_MAPPING )
gl_FragColor.rgb *= 1.12;
#ifdef USE_FOG
gl_FragColor.rgb = mix(vec3(${t.map(r=>r.toFixed(3)).join(", ")}), gl_FragColor.rgb, exp(-vFogDepth * ${.00187}));
#endif
gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,e.fog_fragment="",o.toneMapping=THREE.CustomToneMapping,o.toneMappingExposure=1}export{i as FOG_SHOWN,x as curve,l as lookOn};
