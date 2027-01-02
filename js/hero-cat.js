// O gato do hero: corre, pula no nome, atravessa, desce e dorme como ponto final. Toca uma vez (6,3 s).
// Desenho e tempos portados do canvas (GatoHero). O HTML já traz o último quadro, então sem
// JavaScript, com movimento reduzido ou no mobile este arquivo não anima nada.

// ---- drawing: one flat black shape. Head, body, legs and tail melt into a single silhouette; only the eyes are white ----
const TY=410,YF=560,SC=.8;
function bez(a,b,c2,d){const cx=3*a,bx=3*(c2-a)-cx,ax=1-cx-bx,cy=3*b,by=3*(d-b)-cy,ay=1-cy-by;const X=t=>((ax*t+bx)*t+cx)*t,Y=t=>((ay*t+by)*t+cy)*t,DX=t=>(3*ax*t+2*bx)*t+cx;return x=>{if(x<=0)return 0;if(x>=1)return 1;let t=x;for(let i=0;i<8;i++){const dx=DX(t);if(Math.abs(dx)<1e-6)break;t-=(X(t)-x)/dx;t=Math.min(1,Math.max(0,t))}return Y(t)}}
const E={io:bez(.45,0,.3,1),out:bez(.16,1,.3,1),in:bez(.5,0,.85,.4),soft:bez(.33,0,.15,1),back:bez(.34,1.45,.5,1),sine:bez(.4,0,.6,1),lin:x=>x};
const seg=(t,a,b,f)=>f(Math.min(1,Math.max(0,(t-a)/(b-a))));
const f1=v=>v.toFixed(2),P2=(a,b)=>f1(a)+' '+f1(b);
const mix=(a,b,u)=>a+(b-a)*u;
function lp(a,b,u){return typeof a==='number'?mix(a,b,u):a.map((v,i)=>lp(v,b[i],u))}
function blend(a,b,u){const o={};for(const k in a)o[k]=lp(a[k],b[k],u);return o}
// smooth curve through points [x, y, radius]
function curve(p,n){const o=[];for(let i=0;i<p.length-1;i++){const a=p[Math.max(0,i-1)],b=p[i],c=p[i+1],d=p[Math.min(p.length-1,i+2)];for(let j=0;j<n;j++){const u=j/n,q=[];for(let k=0;k<3;k++)q.push(.5*(2*b[k]+(c[k]-a[k])*u+(2*a[k]-5*b[k]+4*c[k]-d[k])*u*u+(3*b[k]-a[k]-3*c[k]+d[k])*u*u*u));o.push(q)}}o.push(p[p.length-1]);return o}
// a limb whose thickness changes along the way: overlapping discs joined by straight sides; nothing goes below the floor
function tube(p,n){const c=curve(p,n||4).filter((q,i,a)=>i===0||i===a.length-1||Math.hypot(q[0]-a[i-1][0],q[1]-a[i-1][1])>1.2).map(q=>[q[0],q[1],Math.max(.6,q[1]<-3?Math.min(q[2],-q[1]):q[2])]),N=c.length;let d='';
 for(let i=0;i<N;i++){const [x,y,r]=c[i],k=f1(r);d+='M'+P2(x-r,y)+'A'+k+' '+k+' 0 0 1 '+P2(x+r,y)+'A'+k+' '+k+' 0 0 1 '+P2(x-r,y)+'Z';
  if(i<N-1){const [X,Y,q]=c[i+1],D=Math.hypot(X-x,Y-y);if(D>Math.abs(q-r)+.01){const a=Math.atan2(Y-y,X-x),b=Math.acos((r-q)/D),A=a-b,B=a+b;
   d+='M'+P2(x+r*Math.cos(A),y+r*Math.sin(A))+'L'+P2(X+q*Math.cos(A),Y+q*Math.sin(A))+'L'+P2(X+q*Math.cos(B),Y+q*Math.sin(B))+'L'+P2(x+r*Math.cos(B),y+r*Math.sin(B))+'Z'}}}
 return d}
function ik(R,F,L1,L2,b){let dx=F[0]-R[0],dy=F[1]-R[1],dd=Math.hypot(dx,dy)||1;if(dd>L1+L2-.5){const k=dd/(L1+L2-.5);L1*=k;L2*=k}const d=Math.max(Math.abs(L1-L2)+.5,dd),ux=dx/dd,uy=dy/dd,a=(L1*L1-L2*L2+d*d)/(2*d),h=Math.sqrt(Math.max(0,L1*L1-a*a));return[R[0]+a*ux-b*h*uy,R[1]+a*uy+b*h*ux]}
// H hip · S shoulder · k spine bend · R radii rump, waist, chest · hd head from S · fN fF front feet · hN hF hind feet · hk hock from foot · tb tl tail
const P={
 stand:{H:[-32,-49],S:[27,-51],k:1,R:[21,21,22],hd:[15,-32],hrot:0,fN:[36,0],fF:[17,0],hN:[-43,0],hF:[-23,0],hk:[0,-14],tb:[-16,-8],tl:[[-26,10],[-46,4],[-54,-24]]},
 crouch:{H:[-34,-37],S:[30,-27],k:-5,R:[25,23,20],hd:[24,-14],hrot:0,fN:[52,0],fF:[36,0],hN:[-34,0],hF:[-18,0],hk:[-9,-10],tb:[-18,-8],tl:[[-26,-6],[-44,-26],[-40,-54]]},
 air:{H:[-48,-50],S:[44,-60],k:-3,R:[18,18,20],hd:[25,-12],hrot:0,fN:[94,-36],fF:[84,-45],hN:[-104,-22],hF:[-92,-38],hk:[13,-6],tb:[-14,-2],tl:[[-24,0],[-54,6],[-82,-12]]},
 reach:{H:[-36,-68],S:[34,-46],k:-6,R:[19,19,20],hd:[25,-15],hrot:4,fN:[64,-4],fF:[48,-10],hN:[-44,-26],hF:[-28,-30],hk:[-2,-13],tb:[-14,-9],tl:[[-20,-18],[-34,-52],[-16,-82]]},
 land:{H:[-34,-40],S:[30,-28],k:-7,R:[24,22,21],hd:[23,-15],hrot:0,fN:[54,0],fF:[38,0],hN:[-32,0],hF:[-15,0],hk:[-7,-11],tb:[-15,-12],tl:[[-20,-22],[-34,-50],[-14,-82]]},
 gather:{H:[-26,-53],S:[24,-48],k:-13,R:[21,21,20],hd:[25,-20],hrot:0,fN:[6,-2],fF:[22,-8],hN:[12,-2],hF:[-4,-8],hk:[-8,-12],tb:[-16,-6],tl:[[-24,-2],[-50,-8],[-72,-26]]},
 bow:{H:[-30,-58],S:[32,-25],k:8,R:[21,18,19],hd:[27,-5],hrot:0,fN:[88,0],fF:[80,0],hN:[-40,0],hF:[-22,0],hk:[-1,-16],tb:[-12,-14],tl:[[-16,-26],[10,-48],[-14,-78]]},
 front:{H:[-1,-27],S:[1,-47],k:0,R:[26,26,25],hd:[0,-29],hrot:0,fN:[9,0],fF:[-9,0],hN:[13,0],hF:[-13,0],hk:[-5,-7],tb:[-8,4],tl:[[-22,8],[-36,4],[-42,-14]]},
 sit:{H:[-13,-25],S:[8,-48],k:-5,R:[25,26,24],hd:[6,-29],hrot:0,fN:[20,0],fF:[12,0],hN:[8,0],hF:[2,0],hk:[-14,-5],tb:[-18,18],tl:[[-26,0],[-40,-2],[-38,-30]]},
 sleep:{H:[-24,-26],S:[10,-23],k:-7,R:[26,27,23],hd:[28,-2],hrot:0,fN:[30,0],fF:[22,0],hN:[-6,0],hF:[-10,0],hk:[-14,-6],tb:[-18,20],tl:[[-20,1],[-32,2],[-31,-18]]}};
// trot: opposite legs move together
const GAIT={lh:0,rf:.05,rh:.5,lf:.55};
function step(ph,off,w){if(!w)return[0,0];let p=((ph+off)%1+1)%1;const st=74;if(p<.58)return[w*st*(.5-p/.58),0];const u=(p-.58)/.42;return[w*st*(-.5+E.sine(u)),-w*12*Math.sin(Math.PI*u)]}
// an eye is an ellipse cut by a flat lid; yl is where the lid sits
function cut(x,y,rx,ry,yl){if(yl>=y+ry-.4)return'';if(yl<=y-ry)return'M'+P2(x-rx,y)+'A'+rx+' '+ry+' 0 1 0 '+P2(x+rx,y)+'A'+rx+' '+ry+' 0 1 0 '+P2(x-rx,y)+'Z';const q=(yl-y)/ry,dx=rx*Math.sqrt(1-q*q);return'M'+P2(x-dx,yl)+'A'+rx+' '+ry+' 0 '+(yl<y?1:0)+' 0 '+P2(x+dx,yl)+'Z'}
const EY={x:12.6,y:-2,rx:9.6,ry:10.4,px:4.6,py:7.2};
function shapes(s){
 const p=s.pose,w=s.w||0,ph=s.ph||0,o={},bob=w*2*Math.cos(4*Math.PI*ph);
 const H=[p.H[0],p.H[1]+bob],S=[p.S[0],p.S[1]+bob];
 const a=Math.atan2(S[1]-H[1],S[0]-H[0]),c=Math.cos(a),n=Math.sin(a),m=[(H[0]+S[0])/2-n*p.k,(H[1]+S[1])/2+c*p.k];
 const R=p.R,hd=s.hd||p.hd,hx=S[0]+hd[0],hy=S[1]+hd[1];
 const q0=[H[0]-c*3,H[1]-n*3],q1=[S[0]+c*3,S[1]+n*3],qc=[2*m[0]-(q0[0]+q1[0])/2,2*m[1]-(q0[1]+q1[1])/2],sp=[];
 for(let i=0;i<=8;i++){const u=i/8,v=1-u;sp.push([v*v*q0[0]+2*v*u*qc[0]+u*u*q1[0],v*v*q0[1]+2*v*u*qc[1]+u*u*q1[1],v*v*R[0]+2*v*u*(2*R[1]-(R[0]+R[2])/2)+u*u*R[2]])}
 let d=tube(sp,1)+tube([[S[0],S[1],R[2]],[mix(S[0],hx,.55),mix(S[1],hy,.5)+2,(R[2]+27)/2],[hx,hy+1,25]],3);
 const foot=f=>[[f[0],f[1]-7,7],[f[0]+3.5,f[1]-6.6,6.6]];
 const fore=(F,g)=>{const J=[S[0]+2,S[1]+8],f=[F[0]+g[0],F[1]+g[1]],K=ik(J,[f[0],f[1]-7],22,22,-1);d+=tube([[J[0],J[1],12],[mix(K[0],(J[0]+f[0])/2,.75),mix(K[1],(J[1]+f[1]-7)/2,.75),8.6],...foot(f)],4)};
 const hind=(F,g)=>{const J=[H[0]+2,H[1]+6],f=[F[0]+g[0],F[1]+g[1]],k=[f[0]+p.hk[0],f[1]+p.hk[1]],K=ik(J,k,20,20,-1);d+=tube([[J[0],J[1],16],[mix(K[0],(J[0]+k[0])/2,.75),mix(K[1],(J[1]+k[1])/2,.75),11.5],[k[0],k[1],7.6],...foot(f)],4)};
 fore(p.fF,step(ph,GAIT.rf,w));hind(p.hF,step(ph,GAIT.rh,w));fore(p.fN,step(ph,GAIT.lf,w));hind(p.hN,step(ph,GAIT.lh,w));
 const B=[H[0]+p.tb[0],H[1]+p.tb[1]],tl=s.tail||p.tl,TP=[];
 for(let i=0;i<=9;i++){const u=i/9,v=1-u,q=(typeof tl==='function'?tl(u):tl),sw=(s.sway||0)*Math.pow(u,1.5)*Math.sin((s.t||0)/1000*2*Math.PI*.8-u*2.4);TP.push([B[0]+3*v*v*u*q[0][0]+3*v*u*u*q[1][0]+u*u*u*q[2][0]+sw,B[1]+3*v*v*u*q[0][1]+3*v*u*u*q[1][1]+u*u*u*q[2][1],8-1.4*Math.sin(Math.PI*Math.min(1,u*1.15))])}
 d+=tube(TP,2);o.d=d;
 o.head='translate('+P2(hx,hy)+') scale('+(s.un||1)+' 1) rotate('+f1(p.hrot+(s.ht||0))+')';
 const e=s.ear||0;o.eL='rotate('+f1(-e+(s.fl||0))+' -18 -16)';o.eR='rotate('+f1(-e)+' 18 -16)';
 const lx=s.lx||0,ly=s.ly||0,fx=s.fx||0,W=[],B2=[],C=[];
 [-1,1].forEach((k,i)=>{const op=(s.eyes||[s.eye,s.eye])[i],x=k*EY.x+fx,yl=EY.y-EY.ry+(1-op)*2*EY.ry;if(op<.1)C.push('M'+P2(x-7.5,EY.y+1.5)+'Q'+P2(x,EY.y+7.5)+' '+P2(x+7.5,EY.y+1.5));else{W.push(cut(x,EY.y,EY.rx,EY.ry,yl));B2.push(cut(x+lx,EY.y+ly,EY.px,EY.py,yl))}});
 o.white=W.join('');o.pup=B2.join('');o.shut=C.join('');o.fx='translate('+f1(fx)+' 0)';return o}
// ---- timing: one take of 6 s, all in ms ----
const END=6300,T={run:560,up:720,on:1100,walk:2280,edge:4120,hop:4290,down:4640,turn:4850,sit:5060,nap:5480};
const KF=[[560,'gather',E.lin],[660,'crouch',E.out],[730,'crouch',E.lin],[850,'air',E.out],[980,'air',E.lin],[1090,'reach',E.sine],[1160,'land',E.out],[1330,'land',E.lin],[1500,'stand',E.back],[1760,'bow',E.io],[2010,'bow',E.lin],[2240,'stand',E.io],[4080,'stand',E.lin],[4210,'crouch',E.out],[4300,'crouch',E.lin],[4410,'air',E.out],[4620,'reach',E.sine],[4690,'land',E.out],[4850,'front',E.io],[5060,'sit',E.back],[5480,'sit',E.lin],[5980,'sleep',E.io]];
let X0=215,X1=1265,XH=328,XL,XR,XA,XE,XS,XZ;function geo(){XL=X0+95;XR=X1-75;XA=X0-120;XE=X0-560;XS=X1+92;XZ=X1+77}
const spring=(t,t0,a,f,k)=>{const z=(t-t0)/1000;return z<0||z>1.2?0:a*Math.exp(-k*z)*Math.sin(2*Math.PI*f*z)};
// the name gives way under the cat, and springs back when it leaves
function nameSY(t){if(t<T.on)return 1;const load=.025*seg(t,T.on,T.on+160,E.out)*(1-seg(t,T.hop,T.hop+120,E.out));return 1-load-spring(t,T.on,.1,3.2,7)+spring(t,T.hop+40,.05,3.4,7)}
const topY=t=>TY-(TY-XH)*nameSY(t);
function poseAt(t){
 if(t<T.run){const u=.5-.5*Math.cos(2*Math.PI*(t/T.run*2));return blend(P.gather,P.air,u*.92)}
 let i=0;while(i<KF.length-1&&KF[i+1][0]<=t)i++;if(i>=KF.length-1)return P[KF[KF.length-1][1]];
 return blend(P[KF[i][1]],P[KF[i+1][1]],seg(t,KF[i][0],KF[i+1][0],KF[i+1][2]))}
const blink=(t,a)=>{const d=Math.abs(t-a);return d<85?Math.pow(d/85,1.4):1};
function state(t){
 t=Math.min(END,t);const s={t,pose:poseAt(t),f:1,w:0,pitch:0,x:0,y:0,lx:1.6,ly:0,eye:1,ear:0};
 if(t<T.run){s.x=mix(XE,XA,t/T.run);const u=.5-.5*Math.cos(2*Math.PI*(t/T.run*2));s.y=YF-16*u;s.pitch=mix(4,-4,.5+.5*Math.sin(2*Math.PI*(t/T.run*2)))}
 else if(t<T.up){s.x=XA+14*seg(t,T.run,T.up,E.out);s.y=YF}
 else if(t<T.on){const u=(t-T.up)/(T.on-T.up);s.x=mix(XA+14,XL,u);s.y=mix(YF,topY(T.on),u)-250*u*(1-u)*1.15;s.pitch=mix(-30,16,E.sine(u))*Math.min(1,u*6)}
 else if(t<T.hop){const u=seg(t,T.walk-90,T.edge,E.sine);s.x=mix(XL,XR,u);s.y=topY(t);s.pitch=16*(1-seg(t,T.on,T.on+110,E.out));s.w=seg(t,T.walk-90,T.walk+120,E.sine)*(1-seg(t,T.edge-160,T.edge,E.sine));s.ph=(s.x-XL)/(74/.58*SC)}
 else if(t<T.down){const u=(t-T.hop)/(T.down-T.hop);s.x=mix(XR,XS,u);s.y=mix(topY(T.hop),TY,u*u*.55+u*.45)-190*u*(1-u);s.pitch=mix(-14,20,E.sine(u))*Math.min(1,u*6)}
 else{s.y=TY;s.pitch=20*(1-seg(t,T.down,T.down+90,E.out));s.f=t<T.turn?1:-1;s.x=mix(XS,XZ,seg(t,T.nap,5980,E.io))}
 // overlap: head, tail and ears arrive after the body
 s.hd=lp(poseAt(Math.max(0,t-45)).hd,s.pose.hd,.35);
 s.tail=t>=6200?null:(u=>poseAt(Math.max(0,t-30-u*95)).tl);
 if(t>T.down&&t<T.turn+150)s.tail=null;
 s.sway=6*seg(t,1500,1760,E.sine)*(1-seg(t,4000,4200,E.sine))+5*seg(t,5000,5150,E.sine)*(1-seg(t,5500,5900,E.sine));
 s.ear=(t<T.on?13*(1-.4*Math.sin(t/70)):0)+(t>T.hop&&t<T.down?13:0)+spring(t,T.on,-16,4,6)+spring(t,T.down,-14,4,6);
 s.fl=spring(t,5180,-16,3.6,8)+spring(t,3000,-12,3.6,8);
 s.sq=1-spring(t,T.on,.18,3,7.5)-spring(t,T.down,.15,3.2,8)-spring(t,5900,.06,1.6,5);
 // the lids act: wide in the air and on landing, unimpressed the rest of the time
 const half=.56,wide=1,lid=seg(t,1400,1520,E.io)*(1-seg(t,T.hop-60,T.hop+40,E.out))+seg(t,4960,5080,E.io);
 s.eye=mix(wide,half,Math.min(1,lid));
 s.eye=Math.min(s.eye*blink(t,3000)*blink(t,5290),1-seg(t,1560,1690,E.io)*(1-seg(t,2060,2180,E.io)),1-seg(t,5480,5760,E.sine));
 s.fx=4*(1-seg(t,T.down,T.turn,E.io));
 s.un=s.f;if(t>T.turn){s.lx=mix(-3,0,seg(t,5110,5180,E.out));s.ly=0}
 if(t<T.on&&t>T.run){s.lx=2.2;s.ly=t<900?-2:1.6}if(t>T.edge-60&&t<T.down){s.lx=2.2;s.ly=2}
 return s}
function place(s){const q=s.sq,sx=SC*(2-q)*s.f;return'translate('+P2(s.x,s.y)+') scale('+sx.toFixed(3)+' '+(SC*q).toFixed(3)+') rotate('+s.pitch.toFixed(2)+' 0 -45)'}

// ---- página ----
const NAME = 112, KS = NAME / 150;            // o palco é desenhado com o nome a 112 px e escala com o em
const LETTERS = [...'amanda caldas'];
const SVG = 'http://www.w3.org/2000/svg';
const html = document.documentElement;
const root = document.querySelector('.hero-name');
const canPlay = matchMedia('(min-width: 768px) and (prefers-reduced-motion: no-preference)').matches;

function measure(h1, spans) {
  const px = parseFloat(getComputedStyle(h1).fontSize), k = NAME / px;
  const cv = document.createElement('canvas').getContext('2d');
  cv.font = `400 ${NAME}px "Bowlby One SC", system-ui, sans-serif`;
  const m = cv.measureText('amanda caldas');
  const base = (NAME * .95 - (m.fontBoundingBoxAscent + m.fontBoundingBoxDescent)) / 2 + m.fontBoundingBoxAscent;
  const last = spans[spans.length - 1];
  return {
    W: h1.offsetWidth * k, base,
    x0: spans[0].offsetLeft * k, x1: (last.offsetLeft + last.offsetWidth) * k + NAME * .01,
    xh: cv.measureText('x').actualBoundingBoxAscent
  };
}

function start() {
  const h1 = root.querySelector('h1');
  // letras separadas só para a cor passar de ink para azul uma a uma; o leitor de tela lê o nome inteiro
  const spans = LETTERS.map((ch) => Object.assign(document.createElement('span'), { textContent: ch }));
  const drawn = document.createElement('span');
  drawn.setAttribute('aria-hidden', 'true');
  drawn.append(...spans);
  const spoken = Object.assign(document.createElement('span'), { className: 'visually-hidden', textContent: 'amanda caldas' });
  h1.replaceChildren(spoken, drawn);

  const m = measure(h1, spans);
  X0 = 740 + (m.x0 - m.W / 2) / KS; X1 = 740 + (m.x1 - m.W / 2) / KS; XH = TY - m.xh / KS; geo();

  const stage = document.createElementNS(SVG, 'svg');
  stage.setAttribute('class', 'hero-name__stage');
  stage.setAttribute('aria-hidden', 'true');
  stage.setAttribute('viewBox', `0 0 ${m.W.toFixed(1)} ${(NAME * .95).toFixed(1)}`);
  stage.style.width = (m.W / NAME) + 'em';
  stage.style.height = '.95em';
  stage.innerHTML = `<g transform="translate(${(m.W / 2).toFixed(1)} ${m.base.toFixed(1)}) scale(${KS.toFixed(4)}) translate(-740 ${-TY})"><g data-p="g">
<path data-p="d" fill="var(--ink)" stroke="var(--ink)" stroke-width=".8" stroke-linejoin="round"/>
<g data-p="head"><g style="fill:var(--ink)"><path data-p="eL" d="M-30 -8L-29.6 -38C-29.5 -41.2 -26.6 -42 -24.6 -40L-7 -23Z"/><path data-p="eR" d="M30 -8L29.6 -38C29.5 -41.2 26.6 -42 24.6 -40L7 -23Z"/><path d="M-32 1C-32 -12 -29.5 -19.5 -24 -23C-17 -26.4 17 -26.4 24 -23C29.5 -19.5 32 -12 32 1C32 17.5 21 26 0 26C-21 26 -32 17.5 -32 1Z"/></g>
<path d="M-27 9L-43 6M-27 14.5L-42 17M27 9L43 6M27 14.5L42 17" style="fill:none;stroke:var(--ink)" stroke-width="2.6" stroke-linecap="round"/><path data-p="white" style="fill:var(--paper)"/><path data-p="pup" style="fill:var(--ink)"/><path data-p="shut" style="fill:none;stroke:var(--paper)" stroke-width="2.4" stroke-linecap="round"/></g>
</g></g>`.replace('fill="var(--ink)" stroke="var(--ink)"', 'style="fill:var(--ink);stroke:var(--ink)"');
  const part = Object.fromEntries([...stage.querySelectorAll('[data-p]')].map((el) => [el.dataset.p, el]));
  root.append(stage);

  const css = getComputedStyle(html);
  const rgb = (name) => { const h = css.getPropertyValue(name).trim(); return [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); };
  const from = rgb('--ink'), to = rgb('--blue');

  function draw(t, pk) {
    const s = state(t);
    if (pk) { // dormindo, abre um olho
      s.eyes = [.52 * seg(pk, 0, 130, E.out) * (1 - seg(pk, 1150, 1400, E.sine)), 0]; s.lx = 0; s.t = t + pk;
      s.sway = 5 * seg(pk, 0, 200, E.sine) * (1 - seg(pk, 1000, 1400, E.sine)); s.fl = spring(pk, 60, -14, 3.6, 8);
    }
    const c = shapes(s), ns = nameSY(t);
    part.g.setAttribute('transform', place(s));
    part.head.setAttribute('transform', c.head);
    part.eL.setAttribute('transform', c.eL);
    part.eR.setAttribute('transform', c.eR);
    for (const k of ['d', 'white', 'pup', 'shut']) part[k].setAttribute('d', c[k]);
    drawn.style.transform = `scale(${(1 + (1 - ns) * .3).toFixed(4)}, ${ns.toFixed(4)})`;
    if (t < 2100 || t >= END) spans.forEach((el, i) => {
      const u = seg(t, T.on + i * 34, T.on + 320 + i * 34, E.out);
      el.style.color = `rgb(${from.map((v, k) => Math.round(v + (to[k] - v) * u)).join(', ')})`;
    });
  }
  drawn.style.display = 'inline-block';
  drawn.style.transformOrigin = `50% ${(m.base / NAME).toFixed(4)}em`;

  draw(0, 0);
  root.querySelector('.hero-name__cat').hidden = true;
  html.classList.remove('hero-play');

  let t = 0, pk = 0, last = 0;
  function tick(now) {
    const dt = Math.min(50, now - (last || now)); last = now;
    if (t < END) t = Math.min(END, t + dt);
    else if (pk) pk = pk + dt >= 1400 ? 0 : pk + dt;
    draw(t, pk);
    if (t < END || pk) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
  root.addEventListener('pointerenter', () => { if (t >= END && !pk) { pk = 1; last = 0; requestAnimationFrame(tick); } });
}

if (root && canPlay) document.fonts.load(`${NAME}px "Bowlby One SC"`).then(start, start);

// mobile: um toque no gato e ele abre um olho por um instante
const nap = document.querySelector('.role-cat');
if (nap) nap.addEventListener('click', () => {
  if (nap.classList.contains('is-peeking')) return;
  nap.classList.add('is-peeking');
  setTimeout(() => nap.classList.remove('is-peeking'), 1400);
});
