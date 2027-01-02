const s=.02,u=1.15,r={gallery_oldwest:1.3,gallery_carnival:1.3,fountains:1.15,spot_table:1.15,spot_tourney:1.15,spot_chess:1.15,duel_forts:1.15,duel_pirate:1.15,duel_space:1.15},l=t=>`uniform sampler2D uUC, uUZ; uniform vec3 uUp;
float over(vec2 v, vec4 sp, inout vec3 c, inout float z, inout float kind, inout float past){
float k = uUp.x * smoothstep(uUp.y + 0.002, sp.w - 0.002, v.y); if (k <= 0.0) return 0.0;
vec2 b = clamp(vec2((v.x - sp.x) / (sp.y - sp.x), (v.y - uUp.y) / (uUp.z - uUp.y)), 0.0005, 0.9995); past = max(max((v.y - uUp.z) / (sp.w - sp.z), sp.x - v.x), v.x - sp.y);
c = mix(c, ${t("texture2D(uUC, b).rgb")}, k); if (k > 0.5) { vec3 e = texture2D(uUZ, b).rgb * 255.0; z = zOf(e.rg); kind = floor(e.b + 0.5); } return k; }`,a=(t,e,o,p=.45)=>t?o/e*t.width/t.dist-p:0;export{s as LAP,u as TALL,r as UP,a as topOf,l as upGlsl};
