/* Premier écran : deux scènes, un cycle de 17 s. Les images fixes et leur fondu suffisent ;
   WebGL ajoute robe, fumée, étincelles et boule à facettes (reflets précalculés sous Blender). */
const VS=`attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;v.y=1.-v.y;gl_Position=vec4(p,0.,1.);}`;
const FS=`precision highp float;varying vec2 v;uniform sampler2D A,B,MA,MB,V;uniform vec4 ta,tb;uniform float t,o,vid;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*n(p);p=p*2.03+17.;a*=.5;}return s;}
const vec2 S=vec2(1672.,941.);
vec3 bal(vec2 u){
 vec2 q=u*S;vec3 m=texture2D(MA,u).rgb;
 float w1=n(q*vec2(.006,.009)+vec2(-t*.32,t*.10))-.5,w2=n(q*vec2(.008,.006)+vec2(t*.22,-t*.27)+9.)-.5;
 vec2 d=m.r*vec2(w1*11.+sin(t*.7+q.x*.006)*2.2,w2*9.);
 d+=m.g*(vec2(fbm(q*.007+vec2(-t*.10,0.)),fbm(q*.007+vec2(5.,t*.07)))-.47)*20.;
 float r=smoothstep(520.,760.,q.y)*(1.-m.r)*(1.-m.g);
 d.x+=r*sin(q.y*.16+t*1.7)*1.1;
 vec3 c=texture2D(A,(q+d)/S).rgb;
 float f=fbm(q*vec2(.0042,.0085)+vec2(-t*.075,t*.02)+fbm(q*.005+t*.04)*.9);
 c+=vec3(.95,.60,.35)*smoothstep(.40,.86,f)*m.g*.24*smoothstep(250.,1000.,q.x);
 float fx=min(abs(q.x-1015.-(580.-q.y)*.005),abs(q.x-1467.)),
  col=smoothstep(64.,18.,fx)*smoothstep(110.,190.,q.y)*smoothstep(588.,560.,q.y),l=dot(c,vec3(.33));
 float up=n(vec2(q.x*.16,q.y*.045+t*9.));
 float k=max(.12,1.+col*smoothstep(.25,.8,l)*(up*1.2-.66));c*=k>1.?vec3(k):vec3(pow(k,.35),k,pow(k,1.9));
 c*=1.-.92*col*smoothstep(.12,.55,o)*smoothstep(.2,.6,l);
 c*=1.+.075*(n(vec2(t*1.3,2.))-.5)*smoothstep(430.,60.,distance(q,vec2(1275.,300.)));
 c+=vec3(1.,.62,.3)*.05*(n(vec2(t*6.,4.))-.35)*exp(-fx*fx/9000.)*smoothstep(700.,420.,abs(q.y-420.)+200.);
 return c;}
vec3 piste(vec2 u){
 vec2 q=u*S;vec3 m=texture2D(MB,u).rgb;
 float beat=pow(.5+.5*sin(t*5.2),3.);
 vec2 d=vec2(sin(t*2.6+q.x*.02)*1.0,beat*2.4*(.4+n(vec2(q.x*.012,3.))))*m.g;
 vec3 c=texture2D(B,(q+d)/S).rgb;
 vec2 b=q-vec2(1331.,181.);float a=atan(b.y,b.x),R=length(b/vec2(124.,118.));
 float ray=n(vec2(a*11.+t*.35,1.))*.6+n(vec2(a*23.-t*.5,7.))*.4;
 c*=1.+(ray-.48)*.95*smoothstep(.98,1.1,R)*smoothstep(5.2,1.2,R)*(1.-m.r)*smoothstep(.02,.25,c.b-c.r);
 if(R<1.02&&vid>.01){vec2 k=(b/vec2(124.,118.)*.985)*.5+.5;
  vec3 g=texture2D(V,vec2(k.x*320./960.,(542.+k.y*320.)/864.)).rgb;
  float e=smoothstep(1.005,.965,R);
  g=g*1.08+vec3(.10,.17,.34)*smoothstep(.72,1.,R)*.8;
  c=mix(c,max(g,c*.22),m.b*e*vid);}
 return c;}
vec3 taches(vec2 u){return texture2D(V,vec2(u.x,u.y*538./864.)).rgb*vid;}
void main(){
 vec2 ua=v*ta.xy+ta.zw,ub=v*tb.xy+tb.zw;vec3 c;
 vec3 a=o<.999?bal(ua):vec3(0.),b=o>.001?piste(ub):vec3(0.);c=mix(a,b,o);
 /* les reflets de la boule balaient déjà la grange avant que la salle ne devienne bleue */
 if(vid>.01&&o>.002){vec3 s=taches(ub);float lum=dot(c,vec3(.3,.5,.2)),fg=mix(max(texture2D(MA,ua).b,texture2D(MA,ua).r),texture2D(MB,ub).r,o);
  float k=smoothstep(0.,.35,o)*(1.+.9*(1.-o));
  c+=s*(.025+1.2*sqrt(max(lum-.012,0.)))*(1.-fg*.82)*k*.62*smoothstep(1.35,1.02,ub.y+.25);}
 c+=(h(gl_FragCoord.xy+fract(t))-.5)/255.;gl_FragColor=vec4(c,1.);}`;
/* étincelles : trajectoires balistiques calculées sans état, une par point */
const PV=`attribute vec4 a;uniform vec4 ta;uniform vec2 box;uniform float t,dpr;varying vec3 k;varying vec2 dir;
void main(){float life=.55+a.y*.75,g=t/life+a.x,ph=fract(g),s=ph*life,id=floor(g);
 float r1=fract(sin(id*12.99+a.z*78.2)*43758.5),r2=fract(sin(id*39.3+a.w*11.1)*24634.6);
 vec2 v0=vec2((r1-.5)*(70.+90.*r2),-(560.+r2*430.)),acc=vec2(0.,620.);
 vec2 q=vec2(a.w>.5?1467.:1016.,574.)+v0*s+.5*acc*s*s;vec2 vel=v0+acc*s;dir=normalize(vel);
 vec2 u=(q/vec2(1672.,941.)-ta.zw)/ta.xy;float px=box.x/ta.x/1672.;
 gl_Position=vec4(u.x*2.-1.,1.-u.y*2.,0.,1.);gl_PointSize=(7.+10.*(1.-ph))*px*(.7+.6*r2)*1.25;
 float f=smoothstep(0.,.06,ph)*pow(1.-ph,1.3)*(.65+.35*sin(t*40.+a.z*60.));k=mix(vec3(1.,.55,.2),vec3(1.,.93,.75),1.-ph)*f;}`;
const PF=`precision mediump float;varying vec3 k;varying vec2 dir;uniform float o;void main(){vec2 p=gl_PointCoord*2.-1.;
 float al=dot(p,dir),ac=dot(p,vec2(-dir.y,dir.x));float i=exp(-al*al*4.5-ac*ac*46.);gl_FragColor=vec4(k*i*1.25*smoothstep(.45,0.,o),1.);}`;


const image = (src: string) => new Promise<HTMLImageElement>((ok, ko) => { const i = new Image(); i.onload = () => ok(i); i.onerror = ko; i.src = src; });

export function demarrerAmbiance(hero: HTMLElement): () => void {
  const un = <T extends Element>(s: string) => hero.querySelector(s) as unknown as T;
  const pics = [...hero.querySelectorAll<HTMLElement>('.pic')], scenes = [...hero.querySelectorAll<HTMLButtonElement>('.scene')];
  const play = un<HTMLButtonElement>('#play'), bar = un<HTMLElement>('#bar'), cv = un<HTMLCanvasElement>('#ambiance');
  const fin = new AbortController(), { signal } = fin;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const reseau = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  const leger = Boolean(reseau?.saveData);
  const tenue = /^#(bal|piste)$/.test(location.hash);
  let time = location.hash === '#piste' ? 8 : 0, run = !reduce.matches && !tenue, live = !reduce.matches;
  let last = performance.now(), shown = 0, visible = true, amb = 0, raf = 0;
  let gl: WebGLRenderingContext | null = null, dessiner: ((dt: number) => void) | null = null;
  let vid: HTMLVideoElement | null = null, ro: ResizeObserver | null = null;

  const op = () => { const o = time <= 6 ? 0 : time < 8 ? (time - 6) / 2 : time <= 15 ? 1 : (17 - time) / 2; return o * o * (3 - 2 * o); };
  const render = () => {
    const o = op(), s = o >= 0.5 ? 1 : 0;
    pics[1].style.opacity = String(o);
    if (shown !== s) { scenes.forEach((b, i) => b.setAttribute('aria-pressed', String(i === s))); shown = s; }
    bar.style.width = `${(time / 17) * 100}%`;
  };
  const status = () => {
    play.setAttribute('aria-label', run ? 'Mettre en pause' : 'Reprendre l’animation');
    play.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${run ? '<path stroke-width="3" d="M8 5V19M16 5V19"/>' : '<path d="M7 4L19 12L7 20Z" fill="currentColor"/>'}</svg>`;
  };
  /* choix manuel : la scène reste affichée jusqu'à la reprise */
  const choose = (i: number) => { time = i ? 8 : 0; run = false; live = !reduce.matches; render(); status(); };

  scenes.forEach((s, i) => s.addEventListener('click', () => choose(i), { signal }));
  hero.querySelectorAll('#prev,#next').forEach((b) => b.addEventListener('click', () => choose(1 - shown), { signal }));
  play.addEventListener('click', () => { run = !run; live = run; if (run && !gl && !reduce.matches) void start(); status(); }, { signal });
  reduce.addEventListener('change', () => { if (reduce.matches) { choose(shown); live = false; vid?.pause(); cv.style.opacity = '0'; } }, { signal });
  document.addEventListener('keydown', (e) => {
    if (!visible || !(e.target instanceof Element) || e.target.closest('input,select,textarea,dialog')) return;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') choose(1 - shown);
  }, { signal });
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (!visible) vid?.pause(); }, { threshold: 0.15 });
  io.observe(hero);

  async function start() {
    if (gl || leger || signal.aborted) return;
    try {
      const g = cv.getContext('webgl', { alpha: false, antialias: false, preserveDrawingBuffer: true });
      if (!g) return;
      gl = g;
      cv.addEventListener('webglcontextlost', () => { cv.style.opacity = '0'; dessiner = null; }, { signal });
      const prog = (v: string, f: string) => {
        const p = g.createProgram()!;
        ([[g.VERTEX_SHADER, v], [g.FRAGMENT_SHADER, f]] as [number, string][]).forEach(([k, s]) => {
          const o = g.createShader(k)!; g.shaderSource(o, s); g.compileShader(o);
          if (!g.getShaderParameter(o, g.COMPILE_STATUS)) throw Error(g.getShaderInfoLog(o) ?? 'shader');
          g.attachShader(p, o);
        });
        g.linkProgram(p); return p;
      };
      const P = prog(VS, FS), Q = prog(PV, PF), U = (p: WebGLProgram, n: string) => g.getUniformLocation(p, n);
      const tex = (i: number, src: TexImageSource) => {
        const x = g.createTexture(); g.activeTexture(g.TEXTURE0 + i); g.bindTexture(g.TEXTURE_2D, x);
        [[g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE], [g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR]].forEach(([k, v]) => g.texParameteri(g.TEXTURE_2D, k, v));
        g.texImage2D(g.TEXTURE_2D, 0, g.RGB, g.RGB, g.UNSIGNED_BYTE, src); return x;
      };
      const im = await Promise.all(['ouverture.webp', 'piste.webp', 'masque-ouverture.png', 'masque-piste.png'].map((n) => image(`/mg/${n}`)));
      if (signal.aborted) return;
      im.forEach((x, i) => tex(i, x));
      const v = document.createElement('video');
      Object.assign(v, { muted: true, loop: true, playsInline: true, preload: 'auto', src: '/mg/reflets-boule.mp4' }); vid = v;
      let vr = 0, vt: WebGLTexture | null = null;
      const quad = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, quad); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW);
      const N = 340, D = new Float32Array(N * 4).map(Math.random); for (let i = 0; i < N; i++) D[i * 4 + 3] = i % 2 ? 0.99 : 0.01;
      const pts = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, pts); g.bufferData(g.ARRAY_BUFFER, D, g.STATIC_DRAW);
      let W = 0, H = 0, ta = [1, 1, 0, 0], tb = [1, 1, 0, 0];
      const pos = (el: Element) => getComputedStyle(el).objectPosition.split(' ').map((x) => parseFloat(x) / 100);
      const fit = () => {
        const w = cv.clientWidth, h = cv.clientHeight; if (!w || !h) return;
        const d = Math.min(devicePixelRatio || 1, 1.5, Math.sqrt(2.2e6 / (w * h))); const nw = Math.round(w * d), nh = Math.round(h * d), change = nw !== W || nh !== H;
        if (change) { W = cv.width = nw; H = cv.height = nh; }
        const m = (el: Element) => { const s = Math.max(w / 1672, h / 941), dw = 1672 * s, dh = 941 * s, [x, y] = pos(el); return [w / dw, h / dh, (-(w - dw) * x) / dw, (-(h - dh) * y) / dh]; };
        ta = m(pics[0]); tb = m(pics[1]);
        if (change) dessiner?.(0); // changer la taille efface le décor : on le redessine aussitôt
      };
      ro = new ResizeObserver(fit); ro.observe(cv); fit();
      let slow = 0, count = 0;
      dessiner = (dt) => {
        const o = op();
        if (time > 3 || tenue || shown) { if (live && v.paused) v.play().catch(() => {}); }
        if (v.readyState >= 2) { g.activeTexture(g.TEXTURE4); if (!vt) vt = tex(4, v); else g.texImage2D(g.TEXTURE_2D, 0, g.RGB, g.RGB, g.UNSIGNED_BYTE, v); vr = Math.min(1, vr + dt * 2); }
        g.viewport(0, 0, W, H); g.disable(g.BLEND); g.useProgram(P); g.bindBuffer(g.ARRAY_BUFFER, quad);
        const l = g.getAttribLocation(P, 'p'); g.enableVertexAttribArray(l); g.vertexAttribPointer(l, 2, g.FLOAT, false, 0, 0);
        ['A', 'B', 'MA', 'MB', 'V'].forEach((n, i) => g.uniform1i(U(P, n), i));
        g.uniform4fv(U(P, 'ta'), ta); g.uniform4fv(U(P, 'tb'), tb); g.uniform1f(U(P, 't'), amb); g.uniform1f(U(P, 'o'), o); g.uniform1f(U(P, 'vid'), vt ? vr : 0);
        g.drawArrays(g.TRIANGLES, 0, 3);
        if (o < 0.99) {
          g.useProgram(Q); g.enable(g.BLEND); g.blendFunc(g.ONE, g.ONE); g.bindBuffer(g.ARRAY_BUFFER, pts);
          const a = g.getAttribLocation(Q, 'a'); g.enableVertexAttribArray(a); g.vertexAttribPointer(a, 4, g.FLOAT, false, 0, 0);
          g.uniform4fv(U(Q, 'ta'), ta); g.uniform2f(U(Q, 'box'), W, H); g.uniform1f(U(Q, 't'), amb); g.uniform1f(U(Q, 'o'), o); g.drawArrays(g.POINTS, 0, N);
        }
        if (W && ++count === 2) cv.style.opacity = '1';
        /* appareil trop lent : retour aux images fixes, le fondu reste */
        slow = slow * 0.97 + dt * 0.03;
        if (count > 150 && slow > 0.055) { cv.style.opacity = '0'; v.pause(); dessiner = null; }
      };
    } catch (e) {
      console.warn('Ambiance animée indisponible, images fixes conservées', e);
      cv.style.opacity = '0'; dessiner = null;
    }
  }
  const tick = (t: number) => {
    const dt = Math.min((t - last) / 1000, 0.1); last = t;
    if (!document.hidden && visible) { if (run) { time = (time + dt) % 17; render(); } if (live) { amb += dt; dessiner?.(dt); } }
    if (!live && vid && !vid.paused) vid.pause();
    raf = requestAnimationFrame(tick);
  };
  render(); status(); raf = requestAnimationFrame(tick);
  // Le décor animé (vidéo, masques) se charge seulement une fois la page affichée
  let attente = 0;
  const armer = () => { attente = window.setTimeout(() => { if (!reduce.matches) void start(); }, 400); };
  if (document.readyState === 'complete') armer(); else addEventListener('load', armer, { once: true, signal });
  return () => { fin.abort(); clearTimeout(attente); cancelAnimationFrame(raf); io.disconnect(); ro?.disconnect(); vid?.pause(); dessiner = null; };
}
