const u=Math.PI/180,f=(s,c,t)=>Math.max(c,Math.min(t,s));import{fillClubTable as P}from"../world/clubs.js";const M=(s,c=1)=>(Math.abs(s)<.05?0:s).toFixed(c),H={DR:{smash:1.49,aoa:-1.3},"3W":{smash:1.48,aoa:-2.9},"5W":{smash:1.47,aoa:-3.1},HY:{smash:1.46,aoa:-3.3},"4i":{smash:1.42,aoa:-3.2},"5i":{smash:1.38,aoa:-3.1},"6i":{smash:1.36,aoa:-3.7},"7i":{smash:1.33,aoa:-4.3},"8i":{smash:1.31,aoa:-4.5},"9i":{smash:1.28,aoa:-4.7},PW:{smash:1.23,aoa:-5},GW:{smash:1.19,aoa:-5},SW:{smash:1.15,aoa:-5},LW:{smash:1.12,aoa:-5}};P(H);function E(s){const c=(s.SpinAxis||0)/1.6,t=(s.HLA||0)+.2*c;return{face:t,path:t-c}}function w(s,c){const t=s.shot,a=t.Club||null,l=H[c]||H["7i"],e=!!(a&&+a.Speed>0),n=!e,p=E(t),h=e?+a.Speed:t.Speed/l.smash,y=a&&a.Path!==void 0?+a.Path:p.path,$=a&&a.FaceToTarget!==void 0?+a.FaceToTarget:p.face,d=a&&a.AngleOfAttack!==void 0?+a.AngleOfAttack:l.aoa,r=t.SpinAxis||0,x=t.TotalSpin||0,o=s.r;return{source:s.live?"R10":"Sim",est:n&&s.live,sim:!s.live,clubSpeed:h,smash:t.Speed/h,aoa:d,path:y,face:$,ftp:$-y,ballSpeed:t.Speed,launch:t.VLA,dir:t.HLA||0,spin:x,axis:r,back:x*Math.cos(r*u),side:x*Math.sin(r*u),carry:o.carry,total:o.totalDown,roll:o.totalDown-o.carry,carryOff:o.carryOffline,totalOff:o.offline,apexFt:o.apexFt,descent:o.descent,hang:o.flightTime,shape:I(t.HLA||0,r)}}function I(s,c){const t=s<-1.5?"Pull":s>1.5?"Push":"",a=c<-8?"hook":c<-2.5?"draw":c>8?"slice":c>2.5?"fade":"";if(!t&&!a)return"Straight";const l=a&&(s<0&&c>0||s>0&&c<0);return!t||l?a[0].toUpperCase()+a.slice(1):a?`${t} ${a}`:t}const L=(s,c,t,a=1)=>Math.abs(s)<.05?"0.0°":`${M(Math.abs(s),a)}° <em>${s>0?c:t}</em>`,A=(s,c="")=>Math.abs(s)<.5?`0${c}`:`${Math.round(Math.abs(s))}${c} <em class="${s<0?"L":"R"}">${s<0?"L":"R"}</em>`,i=(s,c,t="",a="")=>`<div class="dm"><span class="lbl">${s}</span><span class="num">${c}${t?`<small>${t}</small>`:""}${a}</span></div>`;function B(s,c,t,a,l){const e=t+Math.PI*.82,n=t-Math.PI*.82;return`<path class="${l}" d="M${s},${c} L${s+Math.cos(e)*a},${c+Math.sin(e)*a} L${s+Math.cos(n)*a},${c+Math.sin(n)*a} Z"/>`}function O(s){const l=f(s.path*3,-40,40)*u,e=f(s.face*3,-40,40)*u,n=f(s.dir*3,-35,35)*u,p=110-Math.sin(l)*58,h=72+Math.cos(l)*58,y=110+Math.sin(l)*44,$=72-Math.cos(l)*44,d=110-Math.sin(e)*8,r=72+Math.cos(e)*8,x=Math.cos(e)*22,o=Math.sin(e)*22,g=110+Math.sin(n)*40,b=72-Math.cos(n)*40,R=f(s.axis*3*.9,-40,40),v=110+Math.sin(n)*66+R,S=72-Math.cos(n)*62,C=Math.atan2(S-b,v-g);return`<svg viewBox="0 0 220 112" class="dIll" role="img" aria-label="Club path and face from above">
    <line class="tgt" x1="110" y1="108" x2="110" y2="4"/>
    <text class="cap" x="114" y="12">target</text>
    <path class="ballLine" d="M110,72 Q${g},${b} ${v},${S}"/>
    ${B(v,S,C,6,"ballHead")}
    <line class="path" x1="${p}" y1="${h}" x2="${y}" y2="${$}"/>
    ${B(y,$,Math.atan2($-h,y-p),8,"pathHead")}
    <line class="face" x1="${d-x}" y1="${r-o}" x2="${d+x}" y2="${r+o}"/>
    <circle class="ball" cx="110" cy="72" r="5"/>
    <g class="legend"><circle class="lgPath" cx="10" cy="100" r="3.5"/><text x="17" y="103">Path</text>
      <circle class="lgFace" cx="52" cy="100" r="3.5"/><text x="59" y="103">Face</text>
      <circle class="lgBall" cx="94" cy="100" r="3.5"/><text x="101" y="103">Ball</text></g>
    <text class="cap" x="216" y="108" text-anchor="end">angles ×3</text>
  </svg>`}function D(s,c){const e=f(s.aoa*2,-40,40)*u,n=f(s.launch,0,60)*u,p=Math.cos(e),h=-Math.sin(e),y=c.r.pts,$=Math.max(1,y.findIndex(m=>m.phase!=="flight")),d=y.slice(0,$+1),r=Math.max(1,-d[d.length-1].p[2]),x=Math.max(.5,...d.map(m=>m.p[1])),o=184/r,g=Math.min(70/x,o*4);let b="";d.forEach((m,F)=>{F%4&&F!==d.length-1||(b+=(b?" L":"M")+(22+-m.p[2]*o).toFixed(1)+","+(92-m.p[1]*g).toFixed(1))});const R=d.reduce((m,F)=>F.p[1]>m.p[1]?F:m,d[0]),v=22+-R.p[2]*o,S=92-R.p[1]*g,C=22+r*o;return`<svg viewBox="0 0 220 112" class="dIll" role="img" aria-label="Launch and trajectory from the side">
    <line class="ground" x1="4" y1="${92+3.5}" x2="216" y2="${92+3.5}"/>
    <path class="traj" d="${b}"/>
    <line class="launchLine" x1="22" y1="92" x2="${22+Math.cos(n)*54}" y2="${92-Math.sin(n)*54}"/>
    <line class="path" x1="${22-p*26}" y1="${92-h*26}" x2="${22-p*6}" y2="${92-h*6}"/>
    ${B(22-p*5,92-h*5,Math.atan2(h,p),6,"pathHead")}
    <circle class="ball" cx="22" cy="92" r="3.5"/>
    <circle class="apexDot" cx="${v}" cy="${S}" r="3"/>
    <text class="val" x="${v}" y="${Math.max(10,S-7)}" text-anchor="middle">${Math.round(s.apexFt)} ft</text>
    <text class="val" x="${Math.min(212,C)}" y="86" text-anchor="end">${Math.round(s.descent)}°</text>
    <text class="cap" x="30" y="88">${M(s.launch)}°</text>
  </svg>`}function T(s){const l=f(s.axis*1.5,-50,50),e=150,n=92,h=74/Math.max(1500,Math.abs(s.back),Math.abs(s.side)*1.4),y=0,$=-s.back*h,d=s.side*h,r=[];for(let x=0;x<26;x++){const o=x*2.39996,g=34*.86*Math.sqrt((x+.5)/26);r.push(`<circle cx="${(62+Math.cos(o)*g).toFixed(1)}" cy="${(56+Math.sin(o)*g).toFixed(1)}" r="2.2"/>`)}return`<svg viewBox="0 0 220 112" class="dIll" role="img" aria-label="Spin axis and spin components">
    <circle class="ballBig" cx="62" cy="56" r="34"/>
    <g class="dimples">${r.join("")}</g>
    <g transform="rotate(${l.toFixed(1)} 62 56)">
      <line class="axis" x1="62" y1="10" x2="62" y2="102"/>
      <ellipse class="spinRing" cx="62" cy="56" rx="40" ry="9"/>
      ${B(102,57,Math.PI/2,6,"ringHead")}
    </g>
    <line class="ground" x1="${e-34}" y1="${n}" x2="${e+60}" y2="${n}"/>
    <line class="comp" x1="${e}" y1="${n}" x2="${e+y}" y2="${n+$}"/>
    <line class="comp side" x1="${e}" y1="${n}" x2="${e+d}" y2="${n}"/>
    <line class="axis" x1="${e}" y1="${n}" x2="${e+d}" y2="${n+$}"/>
    <text class="cap" x="${e+4}" y="${n+$+10}">back</text>
    <text class="cap" x="${e+d+(s.side>=0?3:-3)}" y="${n-4}" text-anchor="${s.side>=0?"start":"end"}">side</text>
  </svg>`}function j(s,c,t){const a=w(s,t),l=a.est?'<i class="estMark" title="Estimated from ball data">≈</i>':"",e=a.est?'<p class="note">≈ estimated from ball data: no club data came with this shot.</p>':"";return`
    <div class="dHead">
      <div class="dBig"><span class="num">${Math.round(a.carry)}</span><small>yd carry</small></div>
      <div class="dBig"><span class="num">${Math.round(a.total)}</span><small>yd total</small></div>
      <div class="dSmall">${i("Roll",Math.round(a.roll),"yd")}${i("Offline",A(a.totalOff))}</div>
      <div class="dShape"><b>${a.shape}</b><span>${c} · ${a.source}</span></div>
    </div>
    <div class="dGrid">
      <section class="dCard"><h3>Club</h3>${O(a)}
        <div class="dMetrics">
          ${i("Club speed",l+M(a.clubSpeed),"mph")}${i("Smash",l+a.smash.toFixed(2))}
          ${i("Club path",l+L(a.path,"in-out","out-in"))}${i("Face angle",l+L(a.face,"open","closed"))}
          ${i("Face to path",l+L(a.ftp,"open","closed"))}${i("Attack",l+L(a.aoa,"up","down"))}
        </div>${e}
      </section>
      <section class="dCard"><h3>Launch</h3>${D(a,s)}
        <div class="dMetrics">
          ${i("Ball speed",M(a.ballSpeed),"mph")}${i("Launch",M(a.launch),"°")}
          ${i("Launch dir",L(a.dir,"R","L"))}${i("Apex",Math.round(a.apexFt),"ft")}
          ${i("Descent",M(a.descent,0),"°")}${i("Hang time",M(a.hang),"s")}
        </div>
      </section>
      <section class="dCard"><h3>Spin</h3>${T(a)}
        <div class="dMetrics">
          ${i("Total spin",Math.round(a.spin).toLocaleString(),"rpm")}${i("Spin axis",L(a.axis,"R","L"))}
          ${i("Backspin",Math.round(a.back).toLocaleString(),"rpm")}${i("Sidespin",A(a.side,""),"rpm")}
          ${i("Carry off",A(a.carryOff),"yd")}${i("Curve",A(a.carryOff-Math.tan(a.dir*u)*a.carry),"yd")}
        </div>
      </section>
    </div>`}export{H as CLUB_DELIVERY,E as deliveryFromBall,j as renderShotDetail,w as shotMetrics,I as shotShape};
