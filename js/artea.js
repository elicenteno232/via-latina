/* Artearen irudiak (geureak, SVG) / Dibujos de Arte (propios, en SVG).
   LATINA.fig.X() -> {vb, body}; app.js-ek legenda eta zenbakiak jartzen ditu. */
(() => {
const INK = "#4a3f46", ACC = "#a54a63", n1 = n => +(+n).toFixed(1);
let U = 0;
const GR = {
  cy:[0,"#b8a88d",.18,"#e9dec8",.38,"#fffaf0",.62,"#f0e5d0",1,"#a8977b"],           /* zutabe borobila */
  mb:[0,"#fffaf0",1,"#e2d5bd","v"], st:[0,"#f0e4cb",1,"#d8c6a3","v"], s2:[0,"#dcc9a4",1,"#c2ab80","v"],
  dk:[0,"#5d5057",1,"#8b7a77","v"], sk:[0,"#bfdcf0",1,"#fbf3e4","v"], gr:[0,"#cddcb4",1,"#a9c08d","v"],
  br:[0,"#c98866",1,"#a9654a","v"], wt:[0,"#a9d0e6",1,"#6fa6c6","v"], bz:[0,"#6f5030",.35,"#d9ad67",.6,"#b07f42",1,"#5e4227"],
  lg:[0,"#fff3b8",1,"#fff3b800","v"], rd:[0,"#b9493c",1,"#9c3a31","v"]
};
function fig(vb, draw){
  const u = "a"+(U++)+"_";
  const g = k => `url(#${u}${k})`;
  const used = new Set(), F = k => GR[k] ? (used.add(k), g(k)) : k;
  let seed = 7;
  const G = {F,
    rnd:() => (seed = (seed*16807)%2147483647)/2147483647,
    R:(x,y,w,h,f,s = .8,rx = 0) => `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}"${rx ? ` rx="${rx}"` : ""} fill="${F(f)}"${s ? ` stroke="${INK}" stroke-width="${s}"` : ""}/>`,
    P:(d,f,s = .8,c = INK) => `<path d="${d}" fill="${f ? F(f) : "none"}"${s ? ` stroke="${c}" stroke-width="${s}" stroke-linejoin="round"` : ""}/>`,
    L:(d,w = .7,c = INK,o = 1) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${o < 1 ? ` opacity="${o}"` : ""}/>`,
    C:(x,y,r,f,s = .8) => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="${F(f)}"${s ? ` stroke="${INK}" stroke-width="${s}"` : ""}/>`,
    E:(x,y,a,b,f,s = .8,o = 1) => `<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${n1(a)}" ry="${n1(b)}" fill="${F(f)}"${s ? ` stroke="${INK}" stroke-width="${s}"` : ""}${o < 1 ? ` opacity="${o}"` : ""}/>`,
    T:(x,y,s,b,r = 0) => `<g transform="translate(${n1(x)} ${n1(y)})${r ? ` rotate(${r})` : ""} scale(${s})">${b}</g>`,
    op:(o,b) => `<g opacity="${o}">${b}</g>`,
    clip:(d,b) => { const id = u+"c"+(G.k = (G.k||0)+1); return `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${b}</g>`; }
  };
  const body = draw(G);
  const defs = [...used].map(k => { const a = GR[k].slice(), v = a[a.length-1] === "v" && a.pop(); let s = ""; for(let i = 0; i < a.length; i += 2) s += `<stop offset="${a[i]}" stop-color="${a[i+1]}"/>`; return `<linearGradient id="${u}${k}" x1="0" y1="0" x2="${v ? 0 : 1}" y2="${v ? 1 : 0}">${s}</linearGradient>`; }).join("");
  return {vb, body:`<defs>${defs}</defs>${body}`};
}
const pol = p => "M"+p.map(q => n1(q[0])+" "+n1(q[1])).join("L");
const seq = (n,f) => Array.from({length:n}, (_,i) => f(i)).join("");
/* kiribila / espiral */
const spi = (x,y,r,t,dir = 1,a0 = 0) => { const p = []; for(let i = 0; i <= t*16; i++){ const k = i/(t*16), a = a0+dir*k*t*2*Math.PI, q = r*(1-k*.88); p.push([x+q*Math.cos(a), y+q*Math.sin(a)]); } return pol(p); };
/* bi kurbaren arteko tolesak / pliegues entre dos curvas */
const folds = (A,B,n) => seq(n, i => { const k = n === 1 ? .5 : i/(n-1), c = A.map((v,j) => n1(v+(B[j]-v)*k)); return `M${c[0]} ${c[1]}C${c.slice(2).join(" ")}`; });
const arrow = (G,x,y,a,c = ACC) => G.L(`M${n1(x-6*Math.cos(a-.45))} ${n1(y-6*Math.sin(a-.45))}L${x} ${y}L${n1(x-6*Math.cos(a+.45))} ${n1(y-6*Math.sin(a+.45))}`,2,c);
/* harlanduzko horma / sillares */
const ash = (G,x,y,w,h,rh,bw) => { let s = "", r = 0; for(let v = y; v < y+h-.5; v += rh, r++){ const q = Math.min(rh,y+h-v); for(let u = x-(r%2 ? bw/2 : 0); u < x+w-.5; u += bw){ const a = Math.max(u,x), b = Math.min(u+bw,x+w); if(b-a < .5) continue; const k = G.rnd(); s += `<rect x="${n1(a)}" y="${n1(v)}" width="${n1(b-a)}" height="${n1(q)}" fill="${k < .33 ? "#eddfc3" : k < .66 ? "#e4d3b1" : "#f2e8d2"}" stroke="#a8966f" stroke-width=".5"/>`; } } return s; };
const man = (G,x,y,h,c = "#6d5b63") => G.T(x,y,h/30,`<path d="M0 -30A3.6 3.6 0 1 1 -.1 -30ZM-4.5 -21Q0 -23.5 4.5 -21L6 -8L4.5 0H-4.5L-6 -8Z" fill="${c}"/>`);

/* ---- zutabeak ---- */
const leaf = (x,y,w,h,f = "#dfe6c8") => { const p = (a,b,s) => `${n1(x+s*a*w)} ${n1(y-b*h)}`; const L = [[.55,.04],[.72,.2],[.48,.28],[.84,.32],[.82,.5],[.5,.55],[.76,.62],[.66,.8],[.36,.79],[.3,.95],[.12,1.02],[0,1]];
  const side = s => { let d = ""; for(let i = 0; i < 12; i += 3) d += `C${p(...L[i],s)} ${p(...L[i+1],s)} ${p(...L[i+2],s)}`; return d; };
  return `<path d="M${n1(x)} ${n1(y)}${side(-1)}" fill="${f}" stroke="${INK}" stroke-width=".7"/><path d="M${n1(x)} ${n1(y)}${side(1)}" fill="${f}" stroke="${INK}" stroke-width=".7"/><path d="M${n1(x)} ${n1(y)}V${n1(y-h*.9)}M${n1(x)} ${n1(y-h*.2)}L${n1(x-w*.5)} ${n1(y-h*.42)}M${n1(x)} ${n1(y-h*.2)}L${n1(x+w*.5)} ${n1(y-h*.42)}M${n1(x)} ${n1(y-h*.48)}L${n1(x-w*.42)} ${n1(y-h*.68)}M${n1(x)} ${n1(y-h*.48)}L${n1(x+w*.42)} ${n1(y-h*.68)}" fill="none" stroke="${INK}" stroke-width=".45" opacity=".7"/>`; };
const vol = (G,x,y,r,d) => G.C(x,y,r,"mb",.8)+G.L(spi(x,y,r*.96,2.3,d,d > 0 ? Math.PI : 0),.8)+G.C(x,y,r*.16,INK,0);
const CAPH = {t:26,d:27,i:27,c:46,m:46};
function cap(G,k){
  const eggs = (y,w,n) => seq(n, i => G.E(-w+w*2*(i+.5)/n,y,w/n*.72,2.6,"#fffaf0",.5));
  if(k === "t") return G.R(-14.5,-10,29,10,"cy",.7)+G.R(-15.5,-3,31,3,"cy",.6,1.5)+G.P("M-14.5 -10Q-15 -17 -22 -18H22Q15 -17 14.5 -10Z","cy")+G.R(-24,-26,48,8,"mb");
  if(k === "d") return G.R(-14.5,-7,29,7,"cy",.6)+G.L("M-14.5 -5H14.5M-14.5 -3H14.5",.6)+G.P("M-14.5 -7Q-17 -16 -25 -17.5H25Q17 -16 14.5 -7Z","cy")+G.R(-27,-27,54,9.5,"mb");
  if(k === "i") return G.R(-15.5,-3,31,3,"cy",.6,1.5)+G.R(-15,-12,30,9,"cy",.6)+eggs(-8,14,5)+G.P("M-21 -21H21Q24 -21 24 -17Q0 -9 -24 -17Q-24 -21 -21 -21Z","mb")+vol(G,-21,-11,10,1)+vol(G,21,-11,10,-1)+G.R(-24,-27,48,5.5,"mb");
  const a = G.R(-15.5,-3,31,3,"cy",.6,1.5)+G.P("M-14.5 -3Q-14 -26 -20 -39H20Q14 -26 14.5 -3Z","cy");
  const back = [-15.5,-5.2,5.2,15.5].map(x => leaf(x,-3,6.5,28,"#cbd6ae")).join(""), front = [-10.5,0,10.5].map(x => leaf(x,-2.5,7,17,"#e3ebcd")).join("");
  if(k === "c") return a+G.L("M-9 -28Q-12 -36 -19 -37M9 -28Q12 -36 19 -37M-4 -28Q-5 -35 -7 -36M4 -28Q5 -35 7 -36",1.2)+back+front+vol(G,-20,-35.5,5,1)+vol(G,20,-35.5,5,-1)+vol(G,-5,-35,3.2,-1)+vol(G,5,-35,3.2,1)+G.P("M-26 -46H26L23 -40Q0 -37 -23 -40Z","mb")+G.C(0,-42,2.8,"#e9c87c",.6);
  return a+back+front+G.R(-17,-38,34,6,"cy",.6)+eggs(-35,16,6)+vol(G,-19.5,-34,8.5,1)+vol(G,19.5,-34,8.5,-1)+G.P("M-26 -46H26L23 -40Q0 -37 -23 -40Z","mb")+G.C(0,-42,2.8,"#e9c87c",.6);
}
/* y0: abakoaren goia; y1: oinarriaren behea; d: diametroa */
function column(G,x,y0,y1,d,k,o = {}){
  const s = d/34, H = (y1-y0)/s, ch = CAPH[k], bh = k === "d" && !o.rb ? 0 : 17, b = H-bh, fl = k !== "t" && !o.plain;
  let z = "";
  if(bh) z += G.R(-25,H-6,50,6,"mb")+G.R(-23,H-11.5,46,5.5,"cy",.7,2.7)+G.R(-19.5,H-13.5,39,2,"cy",.5)+G.R(-20.5,H-17,41,3.5,"cy",.7,1.7);
  z += G.P(`M-14.5 ${ch}Q-17.3 ${n1(ch+(b-ch)*.55)} -17 ${n1(b)}H17Q17.3 ${n1(ch+(b-ch)*.55)} 14.5 ${ch}Z`,"cy",.9);
  if(fl) z += G.L([-62,-42,-24,-8,8,24,42,62].map(a => { const q = Math.sin(a*Math.PI/180); return `M${n1(14.5*q)} ${ch+3}Q${n1(17.2*q)} ${n1(ch+(b-ch)*.55)} ${n1(17*q)} ${n1(b-3)}`; }).join(""),.9,"#8d7c62",.75);
  z += G.T(0,ch,1,cap(G,k));
  return G.T(x,y0,n1(s*100)/100 === s ? s : +s.toFixed(3),z);
}
/* zutabe txikia, xehetasun gutxirekin / columna pequeña */
function colS(G,x,y0,y1,d,k){
  const c = k === "c" ? d*1.05 : d*.6;
  return (k === "d" ? "" : G.R(x-d*.72,y1-d*.28,d*1.44,d*.28,"mb",.4))+G.P(`M${n1(x-d*.42)} ${n1(y0+c)}L${n1(x-d*.5)} ${n1(y1-(k === "d" ? 0 : d*.28))}H${n1(x+d*.5)}L${n1(x+d*.42)} ${n1(y0+c)}Z`,"cy",.6)+(d > 6 ? G.L([-.22,0,.22].map(q => `M${n1(x+d*q)} ${n1(y0+c+1)}V${n1(y1-d*.4)}`).join(""),.4,"#8d7c62",.8) : "")
    +(k === "c" ? G.P(`M${n1(x-d*.42)} ${n1(y0+c)}Q${n1(x-d*.5)} ${n1(y0+c*.4)} ${n1(x-d*.72)} ${n1(y0+c*.18)}H${n1(x+d*.72)}Q${n1(x+d*.5)} ${n1(y0+c*.4)} ${n1(x+d*.42)} ${n1(y0+c)}Z`,"#dfe6c8",.5)+G.L([-.2,.05,.3].map(q => `M${n1(x+d*q)} ${n1(y0+c)}Q${n1(x+d*(q-.18))} ${n1(y0+c*.6)} ${n1(x+d*(q-.05))} ${n1(y0+c*.4)}`).join(""),.4) : k === "i" ? G.C(x-d*.6,y0+c*.6,d*.24,"mb",.5)+G.C(x+d*.6,y0+c*.6,d*.24,"mb",.5) : G.P(`M${n1(x-d*.42)} ${n1(y0+c)}L${n1(x-d*.7)} ${n1(y0+c*.45)}H${n1(x+d*.7)}L${n1(x+d*.42)} ${n1(y0+c)}Z`,"cy",.5))
    +G.R(x-d*.78,y0,d*1.56,c*(k === "c" ? .18 : .45),"mb",.5);
}
/* arku-dobelak / dovelas */
const ring = (G,cx,cy,ri,ro,n,key,a0 = 0,a1 = 180) => seq(n, i => { const t = q => (a0+(a1-a0)*q/n)*Math.PI/180, p = (r,a) => `${n1(cx+r*Math.cos(a))} ${n1(cy-r*Math.sin(a))}`, k = i === (n-1)/2, R = k ? ro+(key ? 4 : 0) : ro; return G.P(`M${p(R,t(i))}L${p(ri,t(i))}A${ri} ${ri} 0 0 0 ${p(ri,t(i+1))}L${p(R,t(i+1))}A${R} ${R} 0 0 1 ${p(R,t(i))}Z`, k && key ? key : i%2 ? "st" : "mb",.8); });
const F = LATINA.fig = {};

/* 1. dintela, arkua, ganga, kupula */
F.eg = () => fig("0 0 440 356", G => {
  const {R,P,L,C,E} = G; let s = "";
  const ground = (x,y) => E(x+110,y+3,92,5,"#8a7a5c",0,.28)+L(`M${x+14} ${y}H${x+206}`,1);
  /* A */
  s += ground(0,160)+R(28,152,164,8,"st")+column(G,62,52,152,25,"d")+column(G,158,52,152,25,"d")+R(34,28,152,24,"st")+L("M34 34H186",.5)+R(30,20,160,8,"mb")
    +L("M112 52L109 46L113 42L110 37",1.1,"#8c3b3b")+L("M103 52L101 48M119 52L121 47",.8,"#8c3b3b")+L("M110 2V14",2.2,ACC)+arrow(G,110,16,Math.PI/2);
  /* B */
  s += ground(220,160)+ash(G,246,30,168,130,13,28)+R(246,30,168,130,"none",1)+R(241,22,178,8,"mb")+P("M290 160V100A40 40 0 0 1 370 100V160Z","sk",.8)+P("M290 160V146Q310 138 330 146T370 142V160Z","gr",0)
    +ring(G,330,100,40,60,11,"#e9b9a6")+R(268,100,22,7,"mb")+R(370,100,22,7,"mb")+R(270,107,20,53,"st")+R(370,107,20,53,"st")+L("M270 125H290M270 142H290M370 125H390M370 142H390",.5)
    +L("M316 32Q276 42 264 88M344 32Q384 42 396 88",2.2,ACC)+arrow(G,262,94,1.75)+arrow(G,398,94,1.39);
  /* C: kanoi-ganga, perspektiban */
  const cx = 110, lerp = (a,b,t) => a+(b-a)*t, st = t => ({r:lerp(60,21,t), y:lerp(262,266,t), f:lerp(334,300,t)});
  s += ground(0,334)+ash(G,24,184,172,150,15,30)+R(24,184,172,150,"none",1)+R(18,176,184,8,"mb");
  s += P("M50 334V262A60 60 0 0 1 170 262V334Z","dk",0);
  for(let i = 0; i < 7; i++){ const a = st(1-Math.pow(1-i/7,1.7)), b = st(1-Math.pow(1-(i+1)/7,1.7)), c = 236-i*17;
    for(let j = 0; j < 9; j++){ const t1 = Math.PI*j/9, t2 = Math.PI*(j+1)/9, q = c-(j < 3 ? 26 : j > 5 ? -4 : 8)-((i+j)%2 ? 9 : 0), f = `rgb(${q},${q-14},${q-42})`;
      s += P(pol([[cx+a.r*Math.cos(t1),a.y-a.r*Math.sin(t1)],[cx+a.r*Math.cos(t2),a.y-a.r*Math.sin(t2)],[cx+b.r*Math.cos(t2),b.y-b.r*Math.sin(t2)],[cx+b.r*Math.cos(t1),b.y-b.r*Math.sin(t1)]])+"Z",f,.4,"#7d6b52"); }
    for(const d of [-1,1]){ const q = c-(d > 0 ? 34 : 6); s += P(pol([[cx+d*a.r,a.y],[cx+d*b.r,b.y],[cx+d*b.r,b.f],[cx+d*a.r,a.f]])+"Z",`rgb(${q},${q-14},${q-42})`,.4,"#7d6b52"); }
    s += P(pol([[cx-a.r,a.f],[cx+a.r,a.f],[cx+b.r,b.f],[cx-b.r,b.f]])+"Z",i%2 ? "#d9c8a6" : "#c9b58f",.4,"#7d6b52"); }
  s += P("M89 300V266A21 21 0 0 1 131 266V300Z","sk")+P("M89 300V292Q100 286 110 292T131 290V300Z","gr",0)+man(G,110,304,17)+ring(G,cx,262,60,72,13,0)+L("M196 262L206 254M196 184L206 176",0);
  /* D: kupula */
  s += ground(220,334)+R(262,270,136,64,"cy")+L("M262 280H398M262 324H398",.6)+[280,303,330,357,380].map((x,i) => { const w = [6,8.5,10,8.5,6][i]; return P(`M${x-w} 324V${298}A${w} ${w} 0 0 1 ${x+w} 298V324Z`,"dk",.7); }).join("")
    +R(256,262,148,8,"mb")+R(264,255,132,7,"mb")+R(270,249,120,6,"mb");
  const D = "M274 249A56 56 0 0 1 386 249Z"; s += P(D,"cy",1);
  s += L([15,33,54].map(a => { const x = 56*Math.sin(a*Math.PI/180); return `M${n1(330-x)} 249A${n1(x)} 56 0 0 1 330 193M${n1(330+x)} 249A${n1(x)} 56 0 0 0 330 193`; }).join("")+[16,33,50].map(a => { const y = 249-56*Math.sin(a*Math.PI/180), w = 56*Math.cos(a*Math.PI/180); return `M${n1(330-w)} ${n1(y)}Q330 ${n1(y+7)} ${n1(330+w)} ${n1(y)}`; }).join(""),.7,"#8d7c62")+E(330,196,11,3.4,"dk")
    +L("M306 184Q330 174 354 184",2.2,ACC)+arrow(G,357,186,.6);
  return s;
});

/* 2. bost ordenak */
F.or = () => fig("0 0 440 336", G => {
  const {R,P,L} = G; let s = G.E(220,314,214,7,"#8a7a5c",0,.25)+R(4,302,432,10,"st");
  ["t","d","i","c","m"].forEach((k,i) => { const x = 46+i*87, w = 39;
    s += R(x-w,40,2*w,12,"st")+(k !== "t" && k !== "d" ? L(`M${x-w} 44H${x+w}M${x-w} 48H${x+w}`,.5) : R(x-w,49.5,2*w,2.5,"mb",.5));
    s += R(x-w,25,2*w,15,k === "d" ? "mb" : "st")+(k === "d" ? [-30,0,30].map(q => R(x+q-7,25,14,15,"s2",.6)+L(`M${x+q-3} 27V39M${x+q+3} 27V39`,1.2)).join("") : k === "c" || k === "m" ? L(`M${x-36} 34`+seq(6, j => `q3 -7 6 0t6 0`),.7,"#7f8f5c") : "");
    s += (k === "t" || k === "d" ? "" : seq(13, j => R(x-w+j*6.2,21,3.6,4,"mb",.4)))+P(`M${x-w-1} 21L${x-w-3} 12H${x+w+3}L${x+w+1} 21Z`,"mb")+L(`M${x-w-2} 16H${x+w+2}`,.5);
    s += column(G,x,52,302,41,k); });
  return s;
});

/* 3. tenplu grekoa eta erromatarra */
function temple(G,cx,yb,rom){
  const {R,P,L,C} = G, d = rom ? 11 : 12.5, W = 142, n = 6, x = i => cx-W/2+d*.8+i*(W-d*1.6)/(n-1); let s = "", y = yb;
  s += G.E(cx,yb+2,W*.66,5,"#8a7a5c",0,.28);
  if(rom){ y = yb-25; s += R(cx-W/2-5,y,W+10,25,"st")+L(`M${cx-W/2-5} ${y+4}H${cx+W/2+5}M${cx-W/2-5} ${yb-4}H${cx+W/2+5}`,.5); }
  else for(let i = 0; i < 3; i++){ s += R(cx-W/2-10+i*4,yb-5-i*5,W+20-i*8,5,"mb"); y = yb-15; }
  const h = rom ? 84 : 74, t = y-h;
  s += R(cx-W/2+10,t,W-20,h,"#b9a88c",.6)+R(cx-13,t+18,26,h-18,"dk",.8)+R(cx-16,t+13,32,5,"mb",.6)+L(`M${cx} ${t+18}V${y}`,.6,"#d9c8a6");
  for(let i = 0; i < n; i++) s += colS(G,x(i),t,y,d,rom ? "c" : "d");
  s += R(cx-W/2,t-6,W,6,"st",.7)+R(cx-W/2,t-14,W,8,"mb",.7);
  if(!rom) s += seq(11, i => { const q = cx-W/2+i*(W-7)/10; return R(q,t-14,7,8,"s2",.4)+L(`M${n1(q+2.4)} ${t-13}V${t-7}M${n1(q+4.7)} ${t-13}V${t-7}`,.5); }); else s += L(`M${cx-W/2+6} ${t-9}`+seq(16, () => "q2 -3 4 0t4 0"),.5,"#8d7c62");
  s += R(cx-W/2-4,t-18,W+8,4,"mb",.7)+P(`M${cx-W/2-6} ${t-18}L${cx} ${t-46}L${cx+W/2+6} ${t-18}Z`,"mb",.9)+P(`M${cx-W/2+14} ${t-21}L${cx} ${t-40}L${cx+W/2-14} ${t-21}Z`,rom ? "#e6c9b6" : "#c9d9e6",.6);
  s += [-34,-20,-8,8,20,34].map(q => man(G,cx+q,t-21,14-Math.abs(q)*.22,"#f6eedd")).join("")+[-W/2-5,0,W/2+5].map(q => P(`M${cx+q-3} ${q ? t-18 : t-45}q-2 -6 3 -8q5 2 3 8Z`,"#d9a94a",.6)).join("");
  if(rom){ s += seq(8, i => R(cx-34-i*.6,y+i*3.1,68+i*1.2,3.4,"mb",.6)); for(const q of [-1,1]) s += R(cx+q*41-6,y+3,12,22,"st")+R(cx+q*41-7,y,14,3.5,"mb"); }
  return s+man(G,cx+(rom ? 88 : 90),yb+3,15);
}
F.tp = () => fig("0 -8 440 432", G => {
  const {R,P,L,C} = G, wall = "#8d7b66", c = (x,y,r = 4.6) => C(x,y,r,"mb",1.1); let s = temple(G,106,184,0)+temple(G,322,184,1);
  s += L("M14 198H426",.6,INK,.35);
  /* oinplano grekoa */
  s += [0,4,8].map(k => R(38+k,212+k,136-2*k,186-2*k,k === 8 ? "mb" : "st",.8)).join("");
  const gx = [55,75.4,95.8,116.2,136.6,157], gy = [229,248,267,286,305,324,343,362,381];
  s += P("M78 258H134V352H124V342H128V264H84V342H88V352H78Z",wall,.9)+P("M84 342V264H128V342",0,.6)+R(98,274,16,12,"#e9c87c",.8)+gx.map(x => c(x,229)+c(x,381)).join("")+gy.slice(1,-1).map(y => c(55,y)+c(157,y)).join("")+[96,116].map(x => c(x,347)).join("");
  /* oinplano erromatarra */
  s += R(262,212,120,150,"st")+R(286,362,72,34,"mb")+seq(6, i => L(`M286 ${367+i*5}H358`,.7))+R(276,362,10,24,"st")+R(358,362,10,24,"st");
  const rx = [274,293.2,312.4,331.6,350.8,370];
  s += P("M274 222H370V312H334V304H362V230H282V304H310V312H274Z",wall,.9)+R(282,230,80,74,"mb",.6)+R(312,238,20,12,"#e9c87c",.8);
  s += [...[222,240,258,276,294,312].map(y => c(274,y,3.9)+c(370,y,3.9)),...rx.slice(1,-1).map(x => c(x,222,3.9))].join("")+rx.map(x => c(x,352)).join("")+c(274,332)+c(370,332);
  return s+L("M106 414V402",2,ACC)+arrow(G,106,400,-Math.PI/2)+L("M322 414V404",2,ACC)+arrow(G,322,401,-Math.PI/2);
});

/* 4. Panteoia: ebakidura */
F.pn = () => fig("0 0 440 306", G => {
  const {R,P,L,E,C} = G, cx = 304, cy = 166, r = 112, ox = 164, oX = 440-(440-cx-r-22); let s = R(0,0,440,280,"sk",0)+R(0,278,440,28,"s2",0)+L("M0 278H440",1);
  const X1 = cx-r-22, X2 = cx+r+20;
  s += P(`M${X1} 278V136H${X1+8}V120H${X1+16}V106H${X1+26}Q${cx-84} 74 ${cx-52} 57L${cx-46} 49Q${cx-30} 45 ${cx-17} 44V${cy-r+1.5}A${r} ${r} 0 0 0 ${cx-r} ${cy}V278ZM${X2} 278V136H${X2-8}V120H${X2-14}V106H${X2-24}Q${cx+84} 74 ${cx+52} 57L${cx+46} 49Q${cx+30} 45 ${cx+17} 44V${cy-r+1.5}A${r} ${r} 0 0 1 ${cx+r} ${cy}V278Z`,"s2",1);
  s += seq(420, () => { const a = X1+2+G.rnd()*(X2-X1-4), b = 48+G.rnd()*228, dx = Math.abs(a-cx), dy = Math.min(0,b-cy), q = Math.hypot(dx,dy); const top = b < 106 ? r+14-(cy-b-60)*.09 : b < 136 ? r+8 : r+17; return q > r+3.5 && q < top && dx > 20 ? C(a,b,.7+G.rnd()*1.1,G.rnd() > .5 ? "#a98f62" : "#efe2c4",0) : ""; });
  s += P(`M${cx-r} 278V${cy}A${r} ${r} 0 0 1 ${cx-17} ${cy-r+1.5}H${cx+17}A${r} ${r} 0 0 1 ${cx+r} ${cy}V278Z`,"#cdb996",1);
  const pr = (la,lo) => { la *= Math.PI/180; lo *= Math.PI/180; return [cx+r*Math.cos(la)*Math.sin(lo), cy-r*Math.sin(la)]; };
  for(let i = 0; i < 5; i++){ const a = 5+i*12.5, h = 9.8-i*.7; for(let j = -7; j < 7; j++){ const l = j*12.86, w = 9.6, k = 1-Math.abs(l+6)/115; const q = m => pol([pr(a+m,l+1.6+m),pr(a+m,l+1.6+w-m),pr(a+h-m,l+1.6+w-m),pr(a+h-m,l+1.6+m)])+"Z"; const g = Math.round(120+60*k); s += P(q(0),`rgb(${g+26},${g+8},${g-22})`,.5)+P(q(1.6),`rgb(${g-16},${g-32},${g-54})`,.3)+P(q(3),`rgb(${g+4},${g-14},${g-40})`,0); } }
  s += L(`M${cx-r} ${cy-4}H${cx+r}`,.8)+R(cx-r,cy,2*r,5,"mb",.7)+R(cx-r,cy+5,2*r,27,"#dbc7a4",.6)+seq(10, i => R(cx-r+9+i*21.5,cy+9,13,18,i%2 ? "#b98672" : "#c9d3c4",.6))+R(cx-r,cy+32,2*r,5,"mb",.7)+R(cx-r,cy+37,2*r,75,"#e6d6b8",.6);
  s += P(`M${cx-21} 278V${cy+63}A21 21 0 0 1 ${cx+21} ${cy+63}V278Z`,"dk")+[-86,-52,52,86].map(q => R(cx+q-13,cy+50,26,62,"dk",.7)).join("")+[-99,-73,-65,-39,-27,27,39,65,73,99].map(q => colS(G,cx+q,cy+37,278,6.4,"c")).join("");
  s += G.op(.5,P(`M${cx-17} 54H${cx+17}L${cx-54} 206L${cx-98} 186Z`,"lg",0))+E(cx-76,197,25,11,"#fff3b8",0,.6);
  s += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${ACC}" stroke-width="1.6" stroke-dasharray="5 4"/>`;
  /* ataria, alboz */
  s += R(X1-24,94,24,184,"st",1)+R(18,262,X1-42,16,"st")+L(`M18 270H${X1-24}`,.5)+R(X1-36,150,12,112,"#cbb792",.7)+[31,66,101].map(x => colS(G,x,150,262,14,"c")).join("")+R(18,138,X1-42,12,"st")+L(`M18 142H${X1-24}`,.5)+R(14,133,X1-38,5,"mb");
  s += R(18,104,X1-42,29,"#c98866",1)+seq(18, i => L(`M${18+i*7.1} 105V132`,.9,"#9c5a42"))+seq(18, i => P(`M${19.5+i*7.1} 133q2 -6 4 0Z`,"#e0a283",.4))+R(16,101,X1-40,4,"#b9775a",.8);
  return s+man(G,8,278,14)+man(G,cx-42,278,14)+man(G,cx+45,278,14);
});
/* 4b. Panteoiaren aurrealdea */
F.pf = () => fig("0 0 440 262", G => {
  const {R,P,L,C} = G, cx = 220; let s = R(0,0,440,240,"sk",0)+R(0,238,440,24,"s2",0);
  s += P("M88 118Q110 62 180 54H260Q330 62 352 118Z","s2",1)+[[74,100,292,20],[64,114,312,126]].map(a => R(...a,"br",1)).join("")+G.clip("M64 114H376V240H64Z", seq(11, i => L(`M64 ${124+i*11}H376`,.4,"#8c4f3a",.6)))+L("M112 88Q220 60 328 88M98 104Q220 80 342 104",.6,"#8d7c62");
  s += R(86,86,268,40,"st",1)+R(70,226,300,12,"st",1)+R(86,132,268,94,"#8b7a70",.6)+R(199,146,42,80,"dk")+L("M220 146V226",.6,"#d9c8a6");
  s += [94,130,166,202,238,274,310,346].map(x => colS(G,x,128,226,14,"c")).join("");
  s += R(80,108,280,20,"mb",1)+`<text x="220" y="122" text-anchor="middle" textLength="256" lengthAdjust="spacingAndGlyphs" style="font:700 11px/1 var(--serif,serif);letter-spacing:.5px;fill:#6b4a36;stroke:none">M·AGRIPPA·L·F·COS·TERTIVM·FECIT</text>`;
  s += R(76,102,288,6,"mb")+P("M70 102L220 44L370 102Z","mb",1.1)+P("M96 98L220 51L344 98Z","#e6d6b8",.8)+seq(24, i => C(110+i*9.6,95.5,.7,"#8d7c62",0));
  s += seq(16, i => C(220+15*Math.cos(i*Math.PI/8),78+11*Math.sin(i*Math.PI/8),.7,"#8d7c62",0));
  return s+[40,52,400,186,256].map((x,i) => man(G,x,i > 2 ? 238 : 246,14,i%2 ? "#7a5560" : undefined)).join("");
});
/* 5. lau horma: opus ... */
F.mu = () => fig("0 0 440 156", G => {
  const {R,P,L,C} = G; let s = "";
  [8,116,224,332].forEach((x,k) => {
    const W = 78, H = 104, y = 26;
    s += G.E(x+48,y+H+2,50,4,"#8a7a5c",0,.25)+P(`M${x} ${y}l16 -14h${W}l-16 14Z`,k ? "#bfae8c" : "#efe3cb",.9);
    const side = `M${x+W} ${y}l16 -14v${H}l-16 14Z`;
    s += P(side,k ? "#c4b391" : "#dcc9a4",.9);
    if(k) s += G.clip(side+`M${x} ${y}l16 -14h${W}l-16 14Z`, seq(70, () => C(x+4+G.rnd()*92,y-14+G.rnd()*(H+14),1+G.rnd()*2.2,["#9d8a66","#e6dabd","#b58a6e"][Math.floor(G.rnd()*3)],.3))); else s += L(`M${x+W} ${y+26}l16 -14M${x+W} ${y+52}l16 -14M${x+W} ${y+78}l16 -14`,.8);
    const f = `M${x} ${y}h${W}v${H}h-${W}Z`; let z = "";
    if(k === 0) z = [0,1,2,3].map(r => (r%2 ? [-20,20,60] : [0,40]).map(q => { const a = Math.max(0,q), b = Math.min(W,q+40); return R(x+a,y+r*26,b-a,26,["#f0e4ca","#e6d6b4","#dcc99f"][(r+(q>0))%3],1)+L(`M${x+a+3} ${y+r*26+23}V${y+r*26+3}H${x+b-3}`,.7,"#fff",.8); }).join("")).join("");
    if(k === 1){ z = R(x,y,W,H,"#cfc0a0",0); for(let r = 0; r < 11; r++) for(let c = 0; c < 8; c++){ const cx = x+c*10.6+(r%2 ? 5 : 0)+G.rnd()*3, cy = y+4+r*9.8+G.rnd()*2, n = 6, a0 = G.rnd()*3; z += P(pol(Array.from({length:n}, (_,i) => { const a = a0+i*2*Math.PI/n, q = 4.2+G.rnd()*1.6; return [cx+q*1.1*Math.cos(a),cy+q*.92*Math.sin(a)]; }))+"Z",["#e9dcc0","#d9c79f","#b9a683","#efe6d2"][Math.floor(G.rnd()*4)],.6); } }
    if(k === 2){ z = R(x,y,W,H,"#cfc0a0",0); for(let r = -1; r < 23; r++) for(let c = -1; c < 9; c++){ const cx = x+c*10+(r%2 ? 5 : 0), cy = y+r*5; z += P(`M${cx} ${cy-4.5}l4.5 4.5l-4.5 4.5l-4.5 -4.5Z`,["#e6d6b4","#cdb78e","#f0e6cf","#c2a27c"][Math.floor(G.rnd()*4)],.5); } }
    if(k === 3){ z = R(x,y,W,H,"#e9dcc2",0); for(let r = 0; r < 21; r++) for(let c = -1; c < 6; c++) z += R(x+c*16+(r%2 ? 8 : 0)+.6,y+r*5+.5,14.8,4,["#c9785a","#b9654a","#d38b6b","#a95a42"][Math.floor(G.rnd()*4)],.3); }
    s += G.clip(f,z)+P(f,null,1.2);
  });
  return s;
});
/* 6. arkua nola egin / cimbra */
F.ci = () => fig("0 0 440 176", G => {
  const {R,P,L,C} = G; let s = L("M4 150H436",1)+G.E(220,154,214,4,"#8a7a5c",0,.25);
  [74,220,366].forEach((x,k) => {
    const y = 92; for(const d of [-1,1]) s += [0,1,2].map(i => R(d < 0 ? x-52 : x+32,y+7+i*17,20,17,i%2 ? "st" : "mb",.8)).join("")+R(d < 0 ? x-54 : x+30,y,24,7,"mb",.8);
    if(k < 2){ s += [-24,-8,8,24].map(q => R(x+q-2,y-Math.sqrt(900-q*q)*.9,4,150-y+Math.sqrt(900-q*q)*.9,"#c08a52",.6)).join("")+R(x-31,y+2,62,5,"#a9703c",.7)+R(x-31,y+34,62,4,"#a9703c",.6)+L(`M${x-28} ${y+34}L${x+26} ${y+7}M${x+28} ${y+34}L${x-26} ${y+7}`,2,"#a9703c")+P(`M${x-32} ${y}A32 32 0 0 1 ${x+32} ${y}H${x+27}A27 27 0 0 0 ${x-27} ${y}Z`,"#c98f54",.9); }
    if(k === 0) s += ring(G,x,y,32,52,9,0).split("<path").filter((_,i) => i && ![4,5,6].includes(i)).map(q => "<path"+q).join("")+P(`M${x-8} 14L${x+8} 14L${x+6} 32H${x-6}Z`,"mb",.9)+L(`M${x} 2V14M${x-8} 14L${x} 6L${x+8} 14`,1.1,"#7a5a36")+L(`M${x} 34V42`,1.8,ACC)+arrow(G,x,44,Math.PI/2);
    if(k === 1) s += ring(G,x,y,32,52,9,"#e9b9a6").replace(/<path/g,"<path")+L(`M${x} 14V30`,1.8,ACC)+arrow(G,x,33,Math.PI/2);
    if(k === 2) s += P(`M${x-32} 150V${y}A32 32 0 0 1 ${x+32} ${y}V150Z`,"sk",0)+P(`M${x-32} 150V140Q${x-10} 132 ${x+8} 139T${x+32} 136V150Z`,"gr",0)+ring(G,x,y,32,52,9,"#e9b9a6")+man(G,x-6,150,22)+man(G,x+9,150,20,"#7a5560")+[-1,1].map(d => L(`M${x+d*6} 34Q${x+d*52} 36 ${x+d*60} 76`,1.8,ACC)+arrow(G,x+d*60,80,Math.PI/2-d*.1)).join("");
  });
  return s+[147,293].map(x => L(`M${x-9} 60H${x+7}`,2)+arrow(G,x+9,60,0,INK)).join("");
});
/* 7. Koliseoa */
F.co = () => fig("0 0 440 262", G => {
  const {R,P,L} = G, cx = 146, A = 136, B = 15; let s = R(0,0,440,236,"sk",0)+R(0,232,440,30,"s2",0)+G.E(cx,236,A+6,18,"#8a7a5c",0,.35);
  const pt = (t,y,b = B) => [cx+A*Math.sin(t), y+b*Math.cos(t)], T = i => -Math.PI/2+Math.PI*i/27;
  const band = (y1,y2,f,sw) => { const up = [], dn = []; for(let i = 0; i <= 54; i++){ const t = -Math.PI/2+Math.PI*i/54; up.push(pt(t,y1)); dn.unshift(pt(t,y2)); } return P(pol(up.concat(dn))+"Z",f,sw); };
  /* goiko ertza, atzealdea eta toldoa */
  s += seq(28, i => { const [a,b] = pt(T(i),62), q = Math.sin(T(i)); return L(`M${n1(a)} ${n1(b)}l${n1(q*3)} -20`,1.3,"#7a5a36")+L(`M${n1(a+q*3)} ${n1(b-20)}L${n1(cx+q*A*.4)} ${n1(48-b*.0)}`,.35,"#7a5a36",.7); });
  s += G.op(.75,G.E(cx,49,A*.99,11,"#f4e6cf",.6))+G.op(.9,G.E(cx,48,A*.4,4.5,"#8b7a70",.6));
  s += band(62,222,"cy",1);
  const LV = [[172,222],[128,168],[86,124]];
  for(const [y1,y2] of LV) for(let i = 0; i < 27; i++){ const t = T(i+.5), w = .036, H = y2-y1, k = Math.cos(t); if(k < .1) continue;
    const a = pt(t-w,0), b = pt(t+w,0), m = pt(t,0), top = y1+8, sp = y1+16; s += P(`M${n1(a[0])} ${n1(y2+a[1])}V${n1(sp+a[1])}Q${n1(a[0])} ${n1(top+m[1])} ${n1(m[0])} ${n1(top+m[1])}T${n1(b[0])} ${n1(sp+b[1])}V${n1(y2+b[1])}Z`,"#5d5057",.4);
    if(y1 < 170 && k > .3) s += R(m[0]-1.8*k,y2-15+m[1],3.6*k,15,"#f6eedd",.3,1.2); }
  for(const [y1,y2] of LV) for(let i = 1; i < 27; i++){ const [a,b] = pt(T(i),0), k = Math.cos(T(i)); s += R(a-1.7*k-.3,y1+4+b,3.4*k+.6,y2-y1-4,"mb",.35); }
  s += band(124,129,"mb",.5)+band(167,173,"mb",.5)+band(82,87,"mb",.5)+band(60,64,"mb",.6)+band(220,226,"mb",.6);
  for(let i = 1; i < 27; i++){ const [a,b] = pt(T(i),0), k = Math.cos(T(i)); s += L(`M${n1(a)} ${n1(64+b)}V${n1(82+b)}`,1.1,"#a8977b"); if(i%2){ const [c,d] = pt(T(i+.5),0); s += R(c-1.6*k,71+d,3.2*k,4.5,"#5d5057",.3); } }
  /* tarte bat, handituta */
  s += R(304,10,130,226,"#fffaf0",1.2,6)+L("M228 72L304 16M228 230L304 232",.8,ACC,.7);
  const bay = (y1,y2,k) => { const H = y2-y1, u = 369, r = 21, sp = y2-H*.5+2; return R(318,y1,102,H,"#eadcc0",.6)+P(`M${u-r} ${y2}V${n1(sp)}A${r} ${n1(H*.38)} 0 0 1 ${u+r} ${n1(sp)}V${y2}Z`,"dk",.8)+L(`M${u-r-5} ${y2}V${n1(sp)}A${r+5} ${n1(H*.38+4)} 0 0 1 ${u+r+5} ${n1(sp)}V${y2}`,.7,"#8d7c62")+column(G,330,y1+7,y2,9.5,k)+column(G,408,y1+7,y2,9.5,k)+R(315,y1,108,7,"mb",.8); };
  s += bay(182,232,"t")+bay(128,182,"i")+bay(74,128,"c")+R(318,28,102,46,"#eadcc0",.6)+[330,408].map(x => R(x-4,36,8,38,"mb",.6)+R(x-6,33,12,5,"#dfe6c8",.5)).join("")+R(361,46,16,16,"dk",.8)+R(315,24,108,7,"mb",.8)+[342,369,396].map(x => L(`M${x} 38V14`,2,"#7a5a36")+R(x-3,38,6,4,"mb",.5)).join("");
  s += P("M361 128V112Q369 104 377 112V128Z",null,0)+[[369,128],[369,182]].map(([x,y]) => man(G,x,y,21,"#f6eedd")).join("")+man(G,361,232,13)+man(G,377,232,13,"#7a5560");
  return s+[20,34,262,276].map((x,i) => man(G,x,250,10,i%2 ? "#7a5560" : undefined)).join("");
});
/* 8. garaipen-arkua */
F.ga = () => fig("0 -20 440 312", G => {
  const {R,P,L,C} = G, cx = 220; let s = R(0,-20,440,286,"sk",0)+R(0,264,440,28,"s2",0);
  s += R(116,98,208,166,"st",1.1)+R(108,250,82,14,"mb",1)+R(250,250,82,14,"mb",1);
  s += P(`M184 264V160A36 36 0 0 1 256 160V264Z`,"sk",.8)+P("M184 264V160A36 36 0 0 1 220 124Q200 132 200 162V256Z","#b9a47e",.8)+P("M256 264V160A36 36 0 0 0 220 124Q240 132 240 162V256Z","#8f7c5e",.8)+[0,1,2,3].map(i => L(`M${184+i*1.8} ${180+i*0}`,0)).join("");
  s += P("M186 214L199 208V178L186 180Z","#d8c49c",.6)+[188.5,192,195.5].map(x => man(G,x,211,17,"#7d6a50")).join("")+P("M254 214L241 208V178L254 180Z","#a8946f",.6)+[244,247.5,251].map(x => man(G,x,211,17,"#5f5040")).join("");
  s += ring(G,cx,160,36,48,13,"#e9b9a6")+R(172,160,12,6,"mb",.7)+R(256,160,12,6,"mb",.7);
  /* Victoriak */
  for(const d of [-1,1]) s += `<g transform="translate(${cx+d*41} 122) scale(${d*.72} .72)">`+P("M3 -1Q10 -10 20 -7Q19 2 9 9Z","#e9dcc0",.7)+P("M-3 1Q2 -4 6 1Q9 9 13 14Q17 22 12 27Q9 18 2 13Q-3 8 -3 1Z","#fffaf0",.8)+C(0,-3,2.8,"#fffaf0",.7)+L("M-1 3L-9 0",1.5,INK)+C(-11.5,-1,2.8,"none",1.2)+"</g>";
  s += [127,155,285,313].map(x => column(G,x,116,250,12.5,"m")).join("");
  s += R(108,106,224,10,"mb",.9)+R(112,95,216,11,"#e4d3b1",.8)+[...Array(17).keys()].map(i => i === 8 ? "" : man(G,120+i*12.5,105.5,9,"#fffaf0")).join("")+R(104,89,232,6,"mb",.9);
  s += R(118,38,204,51,"st",1.1)+R(112,33,216,6,"mb",.9)+R(150,45,140,38,"mb",.9)+[["SENATVS",57],["POPVLVSQVE",67.5],["ROMANVS",78]].map(([t,y]) => `<text x="220" y="${y}" text-anchor="middle" style="font:700 10.5px/1 var(--serif,serif);letter-spacing:1.5px;fill:#6b4a36;stroke:none">${t}</text>`).join("")+[128,310].map(x => R(x-5,43,12,44,"mb",.6)).join("");
  /* kuadriga */
  const h = (x,d) => `<g transform="translate(${x} 33) scale(${d} 1)">`+P("M-4 0L-3.6 -14Q-7 -19 -4.5 -26Q-6 -33 -4.5 -38L-3.5 -42L-2 -39.5Q1 -39.5 2 -37L4 -30Q3.5 -27.5 1 -28.5Q3 -24 4.5 -21Q5.5 -16 3.8 -13L5.5 -8L3.5 -4L2.5 -5L3.2 -8L1 -12L-.5 -12L-1 0Z","bz",.7)+L("M-4 -37Q-1.5 -32 -3.5 -26",1,"#4a341d")+"</g>";
  s += P("M203 10Q220 17 237 10L234 33H206Z","bz",.8)+L("M206 16Q220 22 234 16",.6)+man(G,cx,14,24,"#8c6233")+L("M224 -4L234 -13",1.6,"#8c6233")+h(188,1)+h(202,1)+h(238,-1)+h(252,-1);
  return s+man(G,212,268,20)+man(G,229,270,20,"#7a5560")+man(G,66,272,20)+man(G,382,272,20,"#7a5560");
});
/* 9. akueduktua */
F.aq = () => fig("0 0 440 232", G => {
  const {R,P,L,C,E} = G; let s = R(0,0,440,232,"sk",0);
  s += P("M0 74L34 30L62 58L92 40L150 96L440 130V232H0Z","#cdd3b4",0)+P("M34 30L26 41Q34 44 42 38ZM92 40L84 46Q92 52 101 48Z","#fffaf0",0);
  s += P("M150 104L160 110Q180 150 226 156Q262 154 290 126L310 118V210H150Z","gr",0);
  const topA = 113, spn = 14;
  const wall = (y1,y2,n,w,rise) => { let d = `M157 ${y1}H297V${y2}H157Z`; for(let i = 0; i < n; i++){ const a = 157+i*w+(w > 20 ? 3 : 1.8), b = 157+(i+1)*w-(w > 20 ? 3 : 1.8), r = (b-a)/2; d += `M${n1(a)} ${y2}V${n1(y1+rise+r)}A${n1(r)} ${n1(r)} 0 0 1 ${n1(b)} ${n1(y1+rise+r)}V${y2}Z`; } return `<path fill-rule="evenodd" d="${d}" fill="${G.F("st")}" stroke="${INK}" stroke-width=".7"/>`; };
  s += P("M212 176H242L254 232H200Z","wt",0)+wall(150,206,5,28,8)+wall(119,150,10,14,4)+R(155,147,144,4,"mb",.6)+R(152,topA,150,7,"mb",.8)+R(152,topA+1.2,150,2.6,"#7fb6d6",0)+R(152,topA+3.6,150,.8,"#5f97ba",0);
  s += P("M0 92Q30 80 58 88Q96 100 128 106L156 110Q172 168 211 182L198 232H0ZM440 232V124H330L298 120Q284 168 243 182L256 232Z","#c9b184",1)+P("M0 92Q30 80 58 88Q96 100 128 106L156 110Q172 168 211 182L209 189Q166 178 150 117L126 112Q94 106 58 94Q30 86 0 98ZM440 124H330L298 120Q284 168 243 182L245 189Q290 176 304 127L330 130H440Z","gr",0);
  s += seq(70, () => { const x = G.rnd()*430, y = 142+G.rnd()*86; return x > 158 && x < 292 ? "" : E(x,y,1.5+G.rnd()*3,1+G.rnd()*1.5,"#a98f62",0,.6); })+L("M212 196q7 -4 13 0t13 0M208 212q9 -4 17 0t17 0",.8,"#fff",.85);
  /* iturburua */
  s += E(40,101,17,6,"wt",.9)+R(27,86,26,13,"mb",.8)+P("M24 86L40 76L56 86Z","#c98866",.8)+P("M35 99V93A5 5 0 0 1 45 93V99Z","dk",.6);
  /* lurpeko kanala */ s += L("M54 104L156 115",8,"#8b7a70")+L("M54 105L156 115.5",4,"#7fb6d6");
  for(const x of [82,112,140]) { const y = 104+(x-54)*.113, t = x < 100 ? 92 : x < 130 ? 101 : 107; s += R(x-4,t,8,y-t,"#8b7a70",.7)+R(x-6,t-4,12,4,"mb",.7); }
  /* castellum eta hiria */
  s += R(298,104,30,26,"mb",.9)+P("M294 104L313 92L332 104Z","#c98866",.9)+R(308,114,10,16,"dk",.6)+L("M328 122H424",3.2,"#8b7a70")+L("M328 122H424",1.4,"#7fb6d6");
  s += R(346,96,28,28,"#f0e4ca",.8)+P("M342 96L360 84L378 96Z","#c98866",.8)+[352,364].map(x => R(x,103,5,7,"dk",.4)).join("")+R(384,84,40,40,"#e9cdb9",.8)+P("M384 84A20 14 0 0 1 424 84Z","cy",.8)+[391,401,411].map(x => P(`M${x} 112V101A3.5 3.5 0 0 1 ${x+7} 101V112Z`,"dk",.5)).join("");
  s += R(332,134,22,8,"mb",.8)+E(343,134,9,2,"wt",.5)+L("M343 122V130",1.4,"#7fb6d6")+man(G,362,143,13);
  return s+L("M176 98L270 100",2,ACC)+arrow(G,274,100.2,.02);
});

/* ===== ESKULTURA ===== */
const MB = "#f3e9d5", limb = (G,p,w,f = MB) => G.L(pol(p),w+1.7)+G.L(pol(p),w,f);
/* burua, aurrez aurre. k: rep, aug, fla, had, sol, con, fay */
function head(G,k,o = {}){
  const {P,L,C,E} = G, m = o.m || MB, hr = o.h || "#e2d3b6", dk = o.d || "#8d7c62"; let s = "", back = "";
  const wd = {rep:21,aug:20,fla:18.5,had:21,sol:21.5,con:24,fay:18}[k], jaw = {rep:32,aug:31,fla:30,had:33,sol:32,con:36,fay:30}[k], jw = {con:17,sol:15,had:14,rep:13.5,aug:13,fla:11,fay:11.5}[k];
  const curls = (n,rx,ry,r,a0,a1,cy = -10) => seq(n, i => { const a = (a0+(a1-a0)*i/(n-1))*Math.PI/180, x = rx*Math.cos(a), y = cy-ry*Math.sin(a); return C(x,y,r,hr,.7)+L(spi(x,y,r*.8,1.5,i%2 ? 1 : -1,a),.6,dk); });
  if(k === "fla") back = P("M-23 6Q-30 -40 0 -58Q30 -40 23 6Q15 24 0 24Q-15 24 -23 6Z",hr,.8)+curls(9,27,46,6,8,172)+curls(8,22,37,5.6,14,166)+curls(7,17,28,5.2,20,160);
  if(k === "fay") back = P("M-23 10Q-27 -38 0 -41Q27 -38 23 10Q20 18 16 12L-16 12Q-20 18 -23 10Z",hr,.8);
  if(k === "had") back = curls(13,24,30,6,-22,202,-8);
  /* lepoa eta bularra */
  s += P(`M-11 22Q-10 38 -15 44H15Q10 38 11 22Z`,m,.8)+(o.noBust ? "" : P("M-38 70Q-37 48 -15 42Q0 50 15 42Q37 48 38 70Q20 78 0 78Q-20 78 -38 70Z",o.b || MB,.9)+L("M-30 50Q-14 66 6 74M-22 46Q-4 62 24 72M-14 43Q6 58 34 64M20 44Q24 52 36 58",.8,o.bd || dk));
  s += [-1,1].map(d => P(`M${d*wd} -8Q${d*(wd+6)} -11 ${d*(wd+5)} -1Q${d*(wd+3)} 8 ${d*(wd-1)} 6Z`,m,.7)+L(`M${d*(wd+1)} -5Q${d*(wd+3.5)} -5 ${d*(wd+2)} 2`,.5,dk)).join("");
  s += P(`M${-wd} -12Q${-wd} 10 ${-jw} ${jaw-8}Q${-jw*.62} ${jaw} 0 ${jaw}Q${jw*.62} ${jaw} ${jw} ${jaw-8}Q${wd} 10 ${wd} -12Q${wd-1} -36 0 -36Q${1-wd} -36 ${-wd} -12Z`,m,.9);
  s += G.op(.16,P(`M5 -34Q${wd} -34 ${wd} -12Q${wd} 10 ${jw} ${jaw-8}Q${jw*.62} ${jaw} 2 ${jaw}Q13 14 12 -6Q12 -24 5 -34Z`,"#7a6242",0));
  /* begiak */
  const eb = {con:1.45,fay:1.35,had:1.05}[k] || 1, ey = k === "con" ? -6 : -4, pu = ["had","sol","con","fla","fay"].includes(k);
  for(const d of [-1,1]){ const x = d*(k === "con" ? 10 : 9); s += P(`M${n1(x-5.4*eb)} ${ey+.6}Q${x} ${n1(ey-4.2*eb)} ${n1(x+5.4*eb)} ${ey+.6}Q${x} ${n1(ey+3.2*eb)} ${n1(x-5.4*eb)} ${ey+.6}Z`,o.w || "#fffaf0",.8)+(pu ? C(x,ey-(k === "con" ? 1.5 : .3),2*eb,o.i || "#b9a583",.5)+C(x,ey-(k === "con" ? 1.7 : .3),1*eb,INK,0) : "")+L(`M${n1(x-6*eb)} ${n1(ey-1-3*eb)}Q${n1(x)} ${n1(ey-4.5*eb-2)} ${n1(x+6*eb)} ${n1(ey-1-3*eb)}`,k === "fay" || k === "con" ? 1.5 : 1,o.h || INK)+L(`M${n1(x-5*eb)} ${n1(ey+3.6*eb)}Q${x} ${n1(ey+5.2*eb)} ${n1(x+5*eb)} ${n1(ey+3.4*eb)}`,.5,dk); }
  const nw = k === "rep" ? 6 : k === "con" ? 5.6 : k === "fla" || k === "fay" ? 4 : 4.8, ny = k === "con" ? 12 : 11;
  s += L(`M-2.8 -2Q-2 3 ${-nw+1} ${ny-3}Q${-nw-1} ${ny+1} ${-nw+2} ${ny+1.5}Q0 ${ny+4} ${nw-2} ${ny+1.5}Q${nw+1} ${ny+1} ${nw-1} ${ny-3}`,.9)+(k === "rep" || k === "con" ? L("M2.5 -4Q4 1 3 6",.6,dk) : "");
  const my = jaw-12.5+(k === "con" ? -1 : 0), mw = k === "rep" ? 7.5 : k === "con" ? 7.5 : 6;
  s += o.lip ? P(`M${-mw} ${my}Q-3 ${my-3} 0 ${my-1.6}Q3 ${my-3} ${mw} ${my}Q0 ${my+5} ${-mw} ${my}Z`,o.lip,.4)+L(`M${-mw} ${my}Q0 ${my+1.6} ${mw} ${my}`,.7) : L(`M${-mw} ${my+(k === "sol" ? .7 : k === "fla" || k === "aug" ? -.7 : 0)}Q-3 ${my-1.8} 0 ${my-.4}Q3 ${my-1.8} ${mw} ${my+(k === "sol" ? .7 : k === "fla" || k === "aug" ? -.7 : 0)}`,1)+L(`M${-mw*.6} ${my+3.2}Q0 ${my+4.6} ${mw*.6} ${my+3.2}`,.6,dk);
  if(k === "rep") s += L("M-13 -20Q0 -23 13 -20M-14 -16Q0 -18.5 14 -16M-12 -24Q0 -26 11 -24M-2 -10V-13M2 -10V-13M-6 11Q-11 15 -10 22M6 11Q11 15 10 22M-15 1L-19 -1M-15 3L-19 4M15 1L19 -1M15 3L19 4M-14 8Q-16 14 -12 19M14 8Q16 14 12 19M-9 3Q-6 5 -3 2M9 3Q6 5 3 2M-4 26Q0 24 4 26",.75,dk)+P("M-21 -6Q-26 -22 -16 -33Q-18 -22 -18 -14Z",hr,.7)+P("M21 -6Q26 -22 16 -33Q18 -22 18 -14Z",hr,.7)+L("M-20 -12L-17 -17M-21 -18L-17 -23M-19 -24L-14 -29M20 -12L17 -17M21 -18L17 -23M19 -24L14 -29M-9 -33Q-4 -36 0 -33M-3 -34Q3 -37 8 -33",.7,dk);
  if(k === "aug" || k === "con"){ const T = k === "con" ? -42 : -40, B = k === "con" ? -20 : -19; s += P(`M${-wd-1} -4Q${-wd-5} -30 -12 ${T+2}Q0 ${T-3} 12 ${T+2}Q${wd+5} -30 ${wd+1} -4Q${wd-1} -12 ${wd-3} ${B+2}Q0 ${B-5} ${3-wd} ${B+2}Q${1-wd} -12 ${-wd-1} -4Z`,hr,.8); const n = k === "con" ? 11 : 9; s += seq(n, i => { const x = -wd+4+i*(2*wd-8)/(n-1), d = k === "con" ? .2 : (i < 3 ? 1 : i === 3 ? -1 : i === 4 ? 1 : -1); return P(`M${n1(x-2.6)} ${B-7}Q${n1(x-3)} ${B-1} ${n1(x+d*2.6)} ${n1(B+1.5-Math.abs(x)*.02)}Q${n1(x+2.8)} ${B-2} ${n1(x+2.6)} ${B-7}`,hr,.6); })+seq(7, i => L(`M${n1(-15+i*5)} ${B-9}Q${n1(-13+i*5)} ${B-14} ${n1(-15+i*4.8)} ${T+3}`,.6,dk)); }
  if(k === "con") s += L("M0 31V34M-7 12Q-12 17 -11 22M7 12Q12 17 11 22",.7,dk);
  if(k === "fla" || k === "fay") s += k === "fla" ? curls(7,17.5,20,4.6,18,162,-10) : P("M-19 -8Q-18 -30 0 -31Q18 -30 19 -8Q24 -36 0 -40Q-24 -36 -19 -8Z",hr,.7)+curls(9,18.5,20,3.4,8,172,-9);
  if(k === "had"){ s += curls(9,20,22,5.2,8,172,-10)+P("M-21 0Q-21 16 -13 26Q-6 36 0 36Q6 36 13 26Q21 16 21 0Q17 12 9 14Q0 11 -9 14Q-17 12 -21 0Z",hr,.7)+P("M-7 21Q0 17.5 7 21Q0 25.5 -7 21Z".replace(".5",".5"),m,.6)+L("M-5.5 21Q0 22 5.5 21",.9)+[[-17,10],[-14,18],[-9,25],[-3,30],[4,30],[10,25],[14,18],[17,10],[-8,16.5],[8,16.5],[-4,26],[4,26]].map(([x,y],i) => L(spi(x,y,3.2,1.2,i%2 ? 1 : -1,i),.65,dk)).join(""); }
  if(k === "sol"){ s += G.op(.5,P("M-22 -6Q-25 -38 0 -39Q25 -38 22 -6L18 -18Q12 -26 0 -25Q-12 -26 -18 -18Z","#c9b793",0))+L("M-22 -6L-18 -18Q-12 -26 0 -25Q12 -26 18 -18L22 -6",.7,dk)+seq(70, () => { const a = Math.PI*(G.rnd()*1.1-.05), q = .82+G.rnd()*.17, x = 22*q*Math.cos(a), y = -14-24*q*Math.sin(a); return Math.hypot(x/19,(y+8)/17) > 1 ? L(`M${n1(x)} ${n1(y)}l1.2 1.6`,.7,dk) : ""; })+seq(80, () => { const x = (G.rnd()*2-1)*17, y = 9+G.rnd()*23; return Math.abs(x) < 7 && y < 24 || Math.hypot(x/18,(y-4)/28) > 1 ? "" : L(`M${n1(x)} ${n1(y)}l.8 1.4`,.7,dk); })+L("M-3 -9L-4 -16M3 -9L4 -16M-12 -17Q-6 -19 -4 -16M12 -17Q6 -19 4 -16M-10 -21Q0 -19 10 -21M-6 11Q-11 15 -9 21M6 11Q11 15 9 21M-15 -9L-5 -7M15 -9L5 -7",.95,INK); }
  return back+s;
}
const HD = (G,k,x,y,z,o) => G.T(x,y,z,head(G,k,o));
/* gorputz osoa: oinak (0,0), garaiera ~200 */
function togatus(G,o = {}){
  const {P,L,C} = G, m = o.m || MB, d = "#9c8a6c"; let s = "";
  s += P("M-14 -6Q-20 0 -22 3H-6L-6 -8Z",m)+P("M10 -6Q16 0 20 3H4L4 -8Z",m);
  s += P("M-12 -166Q-28 -162 -30 -140Q-34 -100 -30 -70Q-32 -34 -24 -5Q0 3 24 -5Q34 -40 31 -74Q38 -112 31 -142Q27 -162 12 -166Q0 -158 -12 -166Z",m,1.1);
  s += L(folds([-24,-60,-25,-40,-23,-20,-18,-5],[24,-58,27,-40,25,-22,19,-5],9),.8,d);
  s += P("M14 -166Q-8 -146 -24 -116Q-34 -88 -20 -66Q2 -50 28 -84L34 -116Q34 -150 24 -162Z",m,.9)+L(folds([16,-164,-4,-140,-26,-112,-24,-82],[27,-158,22,-132,14,-112,18,-92],7),.8,d)+L("M-26 -88Q-14 -58 10 -66Q24 -72 31 -92M-22 -96Q-8 -70 12 -78Q24 -84 32 -104M-14 -100Q0 -84 14 -92Q24 -98 33 -116",.8,d);
  s += limb(G,[[-25,-150],[-34,-124],o.arm || [-50,-116]],10,m)+L("M-28 -152Q-36 -138 -36 -126L-28 -122",.7,d);
  if(!o.child) s += G.T((o.arm || [-50,-116])[0]-3,(o.arm || [-50,-116])[1],1,G.R(-3,-9,6,18,"#fffaf0",.8,2))+C((o.arm || [-50,-116])[0],(o.arm || [-50,-116])[1],4.5,m,.8);
  s += limb(G,[[29,-128],[32,-106],[20,-98]],9,m)+P("M22 -106Q36 -112 40 -100Q42 -70 36 -40Q30 -46 28 -70Q28 -90 22 -96Z",m,.9)+L("M34 -100Q38 -74 35 -48M29 -98Q33 -78 32 -58",.7,d);
  if(o.velum) s += P("M-15 -166Q-20 -204 0 -206Q20 -204 15 -166Q8 -160 0 -160Q-8 -160 -15 -166Z",m,1);
  s += HD(G,o.k || "rep",0,-180,.42,{noBust:1,m});
  if(o.velum) s += P("M-14 -168Q-17 -200 0 -201Q17 -200 14 -168Q13 -192 0 -193Q-13 -192 -14 -168Z",m,.8);
  return s;
}
function cuirass(G,o = {}){
  const {P,L,C,R} = G, m = o.m || MB, d = "#9c8a6c"; let s = "";
  if(o.cape) s += P("M-26 -160Q-42 -120 -34 -60Q-30 -48 -20 -44L26 -44Q44 -70 38 -120Q36 -150 26 -162Z",o.cape,.9)+L("M-32 -120Q-34 -80 -26 -52M36 -120Q38 -80 28 -50",.8,"#7d3a31");
  if(o.spear) s += L("M42 -204L30 0",2.4,"#7a5a36")+P("M42.5 -218L46 -204H38.5Z".replace(/\.5/g,".5"),"#c9c2b4",.8);
  s += P("M-24 -94Q-27 -70 -21 -52Q-25 -36 -19 -10L-24 0Q-16 4 -8 1L-9 -10Q-6 -30 -8 -50Q-3 -72 -2 -92Z",m,1)+P("M3 -92Q6 -70 11 -52Q9 -34 17 -12L16 -1Q24 4 35 0L26 -12Q26 -32 24 -52Q28 -74 25 -94Z",m,1)+L("M-20 -53Q-14 -47 -9 -52M12 -53Q18 -47 23 -53M-15 -44Q-17 -30 -14 -14M19 -44Q20 -30 22 -16",.7,d);
  if(o.bare) s += L("M-21 0V-3M-17 1.5V-2M-13 1.5V-2M20 1V-2M25 1.5V-2M30 1V-2".replace(/\.5/g,".5"),.6,d); else s += L("M-23 -12H-8M-22 -20L-9 -14M-22 -14L-9 -20M15 -14H27M15 -20L27 -14M15 -13L27 -20",1.1,"#8a5a3a");
  s += P("M-27 -112L-31 -80Q0 -70 31 -80L27 -112Z",m,1)+L(folds([-25,-108,-27,-98,-28,-90,-29,-81],[25,-108,27,-98,28,-90,29,-81],11),.7,d);
  s += seq(9, i => { const x = -26+i*5.8; return P(`M${n1(x)} -112L${n1(x*1.08)} -92L${n1(x*1.08+2.8)} -89L${n1((x+5.6)*1.08)} -92L${n1(x+5.6)} -112Z`,o.c || "cy",.7); });
  s += P("M-27 -166Q-31 -150 -25 -134Q-24 -120 -27 -110Q0 -98 27 -110Q24 -122 25 -134Q31 -150 27 -166Q14 -172 9 -175Q0 -164 -9 -175Q-14 -172 -27 -166Z",o.c || "cy",1.1);
  if(o.pp){ s += L("M-20 -160Q0 -172 20 -160",.7,d)+G.T(0,-153,.32,P("M-24 6Q-20 -22 0 -24Q20 -22 24 6Q12 -8 0 -8Q-12 -8 -24 6Z","#dfe9ee",1.2)+C(0,-6,6,MB,1.2)); s += man(G,-6,-124,18,"#a9764a")+man(G,7,-124,18,"#8a6f9a")+L("M10 -128L6 -146",1.1,"#9b7b2f")+P("M3.5 -149L6 -153L8.5 -149L6 -146Z".replace(/\.5/g,".5"),"#e2b84c",.5)+man(G,-17,-128,11,"#b7a07c")+man(G,18,-128,11,"#b7a07c")+P("M-11 -111Q0 -119 11 -111Q0 -106 -11 -111Z","#a9bd86",.6)+C(-6,-114,1.8,MB,.5); }
  else s += L("M0 -164V-116M-20 -148Q-12 -138 -1 -145M20 -148Q12 -138 1 -145M-11 -132Q-6 -129 0 -131Q6 -129 11 -132M-10 -123Q-5 -120 0 -122Q5 -120 10 -123",.9,d)+G.T(0,-154,.28,C(0,0,12,MB,2)+L("M-12 -5Q-18 -14 -10 -14M12 -5Q18 -14 10 -14M-5 -2V0M5 -2V0M-5 6Q0 9 5 6",2));
  if(o.mantle) s += P("M-31 -112Q-4 -94 30 -122L46 -120Q54 -82 46 -34Q40 -30 34 -38Q40 -78 32 -92Q0 -66 -31 -88Z",o.mantle,1)+L("M-30 -106Q-2 -88 32 -114M-30 -100Q0 -82 36 -106M-30 -94Q2 -74 38 -98M42 -112Q48 -78 41 -38M37 -104Q44 -76 38 -40",.8,"#a87a6a");
  const a = o.arm || [[-27,-160],[-48,-152],[-60,-178]];
  s += limb(G,a,10,m)+C(a[2][0],a[2][1]-3,4.6,m,.8)+(o.point ? limb(G,[[a[2][0]-1,a[2][1]-6],[a[2][0]-3,a[2][1]-15]],2.4,m)+limb(G,[[a[2][0]+3,a[2][1]-3],[a[2][0]+8,a[2][1]-7]],2.4,m) : "");
  s += limb(G,[[28,-158],[42,-132],[37,-112]],10,m)+C(37,-111,4.8,m,.8);
  const sl = (x,y,u,v) => { const q = Math.hypot(u-x,v-y), a = (u-x)/q, b = (v-y)/q, w = 7.5; return P(`M${n1(x-b*w)} ${n1(y+a*w)}Q${n1(x-a*9)} ${n1(y-b*9)} ${n1(x+b*w)} ${n1(y-a*w)}L${n1(x+a*13+b*w)} ${n1(y+b*13-a*w)}L${n1(x+a*13-b*w)} ${n1(y+b*13+a*w)}Z`,o.c || "cy",.9)+L([-4,0,4].map(e => `M${n1(x-a*2-b*e)} ${n1(y-b*2+a*e)}L${n1(x+a*13-b*e)} ${n1(y+b*13+a*e)}`).join(""),.7,d); };
  s += sl(a[0][0]+1,a[0][1],a[1][0],a[1][1])+sl(27,-158,42,-132);
  return s+HD(G,"aug",0,-189,.42,{noBust:1,m});
}
function horse(G,f = "bz"){
  const {P,L,C} = G, far = "#6b4c2c"; let s = P("M56 -80Q74 -76 69 -42Q66 -28 73 -18Q58 -24 60 -46Q61 -64 53 -72Z",f,.9);
  s += limb(G,[[-36,-60],[-58,-50],[-55,-30]],8,far)+P("M-60 -31H-50L-52 -23H-61Z",far,.8)+limb(G,[[40,-56],[27,-32],[30,-6]],8,far)+P("M25 -7H35L36 0H24Z",far,.8);
  s += P("M-56 -128L-53 -137L-49 -127Q-34 -118 -25 -98Q-10 -91 8 -93Q30 -98 44 -92Q57 -86 58 -70Q59 -58 52 -50Q56 -38 58 -30L54 -12L58 -1H46L45 -13L47 -30Q40 -38 35 -49Q10 -42 -15 -49L-17 -30L-16 -8L-12 -1H-24L-25 -10L-27 -30Q-31 -44 -36 -54Q-47 -66 -46 -84Q-50 -98 -57 -105L-68 -100Q-78 -97 -81 -103Q-81 -110 -73 -114Q-65 -126 -56 -128Z",f,1.1);
  s += L("M-50 -128Q-40 -108 -28 -98M-54 -126Q-46 -108 -34 -98M-44 -124L-50 -112M-38 -118L-45 -106M-32 -110L-39 -100",1,"#4a341d")+C(-66,-114,1.6,INK,0)+L("M-79 -104L-74 -105M-60 -106Q-55 -114 -58 -122M-72 -112L-58 -106M36 -52Q44 -66 40 -80M-34 -58Q-26 -70 -30 -82",.8,"#4a341d");
  return s;
}
F.et = () => fig("0 0 440 250", G => {
  const {R,P,L} = G, b = (x,w,y = 196,h = 34) => R(x-w/2-4,y,w+8,6,"mb",.9)+R(x-w/2,y+6,w,h-12,"st",.9)+R(x-w/2-4,y+h-6,w+8,7,"mb",.9)+G.E(x,y+h+3,w*.6,3.5,"#8a7a5c",0,.3);
  let s = b(56,58)+b(156,62)+b(276,122)+b(396,44,162,68);
  s += G.T(56,195,.83,togatus(G))+G.T(156,195,.83,cuirass(G,{cape:"#b9574a",spear:1}));
  s += G.T(280,196,.98,horse(G)+P("M6 -132Q34 -126 40 -92Q20 -84 8 -94Z","bz",.9)+P("M-12 -96Q8 -84 26 -98L24 -90Q6 -78 -12 -88Z","#8a3b34",.7)+limb(G,[[2,-98],[-14,-76],[-6,-56]],10,"#b98a4c")+P("M-9 -57L-2 -56L-6 -48L-19 -49L-18 -53Z","#6b4c2c",.7)+P("M-9 -98Q-13 -118 -7 -134Q4 -140 14 -134Q20 -116 16 -96Q4 -90 -9 -98Z","bz",1)+L("M-6 -128Q2 -112 14 -100M0 -134Q8 -118 17 -108M8 -136Q14 -126 17 -118",.8,"#4a341d")+limb(G,[[-4,-129],[-24,-130],[-42,-146]],8,"#b98a4c")+L("M-45 -149L-51 -154M-46 -147L-53 -149",2.2,"#b98a4c")+HD(G,"had",2,-150,.4,{noBust:1,m:"#d9ad67",h:"#a87b40",d:"#5e4227",w:"#f0d9a6"}));
  return s+R(385,153,22,10,"mb",.8)+HD(G,"rep",396,82,.98);
});
F.pp = () => fig("0 0 440 366", G => {
  const {R,P,L,C} = G; let s = G.E(220,344,104,8,"#8a7a5c",0,.3)+R(136,322,176,20,"st",1)+R(130,316,188,8,"mb",1);
  /* Kupido eta izurdea */
  s += `<g transform="translate(160 316)">`+P("M6 0Q-14 2 -20 -14Q-22 -34 -8 -50Q-12 -60 -20 -64Q-8 -68 -2 -60Q6 -66 14 -60Q6 -58 4 -50Q-4 -34 2 -22Q6 -12 20 -8Q18 0 6 0Z","#cfdbe0",1.1)+C(6,-6,1.6,INK,0)+L("M10 -3L20 -5M-14 -30L-24 -38L-15 -40",1)+P("M-14 -34Q-20 -46 -12 -56Q-2 -58 0 -46Q0 -34 -6 -30Z",MB,.9)+limb(G,[[-4,-36],[8,-28]],5)+limb(G,[[-2,-50],[10,-58]],4.5)+limb(G,[[-14,-50],[-22,-40]],4.5)+P("M-14 -54Q-28 -62 -30 -48Q-22 -44 -14 -48Z","#fffaf0",.8)+C(-6,-64,8,MB,1)+L("M-13 -67q2 -6 7 -5t7 4M-9 -64h1M-4 -64h1M-8 -60q2 2 4 0",.9)+"</g>";
  return s+G.T(224,317,1.44,cuirass(G,{pp:1,bare:1,point:1,mantle:"#e3b9a8",arm:[[-27,-160],[-47,-166],[-58,-188]]}));
});
F.bt = () => fig("0 0 440 322", G => [["rep",74,66],["aug",220,66],["fla",366,72],["had",74,220],["sol",220,220],["con",366,222]].map(([k,x,y]) => G.E(x,y+75,36,4,"#8a7a5c",0,.3)+HD(G,k,x,y,.98)).join(""));
/* Ara Pacis */
const scroll = (G,x,y,w,h) => { const {P,L} = G; let s = "", c = "#6f8754"; const cx = x+w/2, b = y+h;
  const ro = (u,v,r,d,a) => { let z = L(spi(u,v,r,1.7,d,a),1.5,c); for(let i = 0; i < 6; i++){ const t = a+d*i*1.05, q = r*(1-i*.05); z += P(`M${n1(u+q*Math.cos(t))} ${n1(v+q*Math.sin(t))}Q${n1(u+(q+4)*Math.cos(t+d*.15))} ${n1(v+(q+4)*Math.sin(t+d*.15))} ${n1(u+(q+3)*Math.cos(t+d*.6))} ${n1(v+(q+3)*Math.sin(t+d*.6))}Q${n1(u+(q+.5)*Math.cos(t+d*.4))} ${n1(v+(q+.5)*Math.sin(t+d*.4))} ${n1(u+q*Math.cos(t))} ${n1(v+q*Math.sin(t))}Z`,"#b9cb95",.4,c); } return z+seq(6, i => G.C(u+2.2*Math.cos(i*1.05),v+2.2*Math.sin(i*1.05),1.5,"#f0d9b0",.3))+G.C(u,v,1.3,"#d9a94a",.3); };
  s += L(`M${cx} ${b-10}V${y+8}`,1.8,c);
  for(const d of [-1,1]){ s += L(`M${cx} ${b-12}Q${cx+d*w*.16} ${b-6} ${n1(cx+d*w*.3)} ${b-12}`,1.4,c)+ro(cx+d*w*.29,b-h*.3,h*.2,d,Math.PI/2)+ro(cx+d*w*.29,y+h*.27,h*.17,-d,Math.PI/2)+L(`M${cx} ${b-h*.45}Q${cx+d*8} ${b-h*.6} ${n1(cx+d*w*.2)} ${b-h*.56}`,1.2,c)+ro(cx+d*w*.105,y+h*.45,h*.09,d,0); }
  return s+leaf(cx,b-3,11,h*.3,"#cbd9ac")+leaf(cx-9,b-3,8,h*.18,"#dbe6c4")+leaf(cx+9,b-3,8,h*.18,"#dbe6c4")+G.C(cx,y+8,3,"#f0d9b0",.6); };
F.ap = () => fig("0 -14 440 474", G => {
  const {R,P,L,C} = G; let s = R(0,0,440,248,"sk",0)+R(0,246,440,50,"s2",0)+R(26,30,388,196,"mb",1.2);
  s += R(18,18,404,8,"mb",1)+R(24,26,392,10,"st",.9);
  /* atea eta aldarea */
  s += R(178,46,84,180,"#a39172",1)+R(184,46,72,100,"#c9bb9c",.6)+L("M186 62Q220 78 254 62",2.4,"#7f9a5c")+[196,220,244].map((x,i) => C(x,65+(i === 1 ? 5 : 1.5),2.6,"#d98c5f",.5)).join("");
  s += R(190,176,60,40,"st",1)+R(186,170,68,7,"mb",.9)+P("M186 170Q186 156 196 160L199 170ZM254 170Q254 156 244 160L241 170Z","mb",.9)+L("M194 186H246M194 206H246",.6)+[202,214,226,238].map(x => man(G,x,205,17,"#fffaf0")).join("")+L("M220 168Q214 158 220 150Q227 142 221 132",1.6,"#fff",.8);
  /* pilastrak */
  for(const x of [28,164,262,398]) s += R(x,40,14,186,"mb",.9)+P(`M${x-1} 52Q${x+1} 46 ${x-2} 40H${x+16}Q${x+13} 46 ${x+15} 52Z`,"#dfe6c8",.7)+L(`M${x+7} 218V60`+seq(9, i => `M${x+7} ${214-i*17}q-6 -5 -3 -11M${x+7} ${214-i*17}q6 -5 3 -11`),.7,"#8d9a6b");
  for(const x of [42,276]){ const w = 122;
    s += R(x,40,w,84,"#eadfc7",.8)+R(x,124,w,12,"mb",.8)+G.clip(`M${x} 124h${w}v12h${-w}Z`, L(seq(11, i => `M${x+i*12} 133v-6h8v4h-4`),1.1,"#8d7c62"))+R(x,136,w,90,"#eadfc7",.8)+scroll(G,x+2,138,w-4,86); }
  /* Luperkal */
  s += L("M96 122Q100 96 92 76Q84 60 72 54M93 80Q104 64 122 56M94 92Q82 84 70 84",3,"#9b8a6a")+[[70,52],[84,48],[104,52],[122,54],[66,82],[112,62]].map(([x,y]) => G.E(x,y,10,5.5,"#c3cfa0",.5)).join("");
  s += P("M80 118L82 104Q78 100 72 104L66 102Q70 96 76 96L80 92L84 97Q98 94 114 98Q120 100 120 118H115L113 107Q100 110 90 107L86 118Z","#cdbd9b",.9)+[[94,117],[104,117]].map(([x,y]) => G.E(x,y-3,3.5,4.5,MB,.6)+C(x,y-9,2.6,MB,.6)).join("")+man(G,54,120,52,"#c0ae8a")+G.op(.6,man(G,148,120,56,"#c0ae8a"));
  s += L("M132 44L138 64L130 78L140 98L134 122M60 42L66 58L58 72",.9,"#8d7c62")+G.op(.35,P("M132 44L138 64L130 78L140 98L134 122H164V44Z","#a8977b",0));
  /* Eneas */
  s += G.T(372,122,.4,togatus(G,{velum:1,k:"had",m:"#efe4cc",arm:[-52,-106]}))+R(332,98,20,24,"st",.8)+R(329,95,26,4,"mb",.7)+L("M333 104Q342 110 351 104",1,"#7f9a5c")+G.T(318,122,.3,togatus(G,{k:"aug",m:"#efe4cc"}))+P("M288 121V113Q284 110 281 113L278 109Q284 102 292 105Q302 102 308 107Q312 112 309 121H305L303 114H294L292 121Z","#d8c49c",.8)+L("M309 109q4 -3 2 -6",.8);
  s += P("M280 78Q292 70 312 76L318 88Q298 94 278 88Z","#cdbd9b",.7)+R(284,58,24,18,"mb",.7)+P("M281 58L296 49L311 58Z","mb",.7)+[287,293,299,305].map(x => L(`M${x} 60V75`,1.2,"#9c8a6c")).join("");
  /* eskailerak */
  s += R(20,226,400,12,"st",1)+seq(6, i => R(150-i*3,226+i*8,140+i*6,8,i%2 ? "st" : "mb",.8));
  /* oinplanoa */
  const wl = d => P(d,"#8d7b66",1), rl = "#d9b98c";
  s += R(112,322,216,116,"st",.8)+R(118,328,204,104,"mb",.6)+wl("M122 332H318V362H308V342H132V362H122Z")+wl("M122 428H318V398H308V418H132V398H122Z");
  s += [[122,332,196,4],[122,424,196,4],[122,332,4,30],[122,398,4,30],[314,332,4,30],[314,398,4,30]].map(q => R(...q,rl,.5)).join("");
  s += R(172,350,96,60,"st",.9)+L("M179 350V410M186 350V410M193 350V410M200 350V410",.8)+R(214,356,40,48,"mb",.9)+R(222,362,24,36,"#e9c87c",.8);
  s += L("M70 362H112M70 370H112M70 380H112M70 390H112M70 398H112",.8)+L("M70 362V398M84 362V398M98 362V398",.8)+L("M34 380H58",2,ACC)+arrow(G,62,380,0);
  s += seq(12, i => i === 5 || i === 6 ? "" : man(G,132+i*16,454,13,i%3 === 2 ? "#7a5560" : undefined))+seq(12, i => man(G,132+i*16,320,11,i%3 === 1 ? "#7a5560" : undefined));
  s += L("M398 372V340",2,INK)+arrow(G,398,337,-Math.PI/2,INK)+`<text x="398" y="388" text-anchor="middle" style="font:700 13px/1 system-ui,sans-serif;fill:${INK};stroke:none">N</text>`;
  return s+man(G,120,276,30)+man(G,106,278,22,"#7a5560")+man(G,350,280,30,"#7a5560");
});

/* prozesioa: hegoaldeko frisoa (eskematikoa) */
F.pr = () => fig("0 0 440 176", G => {
  const {R,P,L} = G; let s = R(4,6,432,162,"#e4d6ba",1.2)+R(4,6,432,9,"mb",.9)+R(4,152,432,16,"mb",.9)+L("M4 156H436",.5);
  const t = (x,z,o) => G.T(x,151,z*.9,togatus(G,o));
  s += G.op(.55,[60,128,206,282,352,404].map((x,i) => t(x,.62,{k:["aug","sol","had","rep","aug","fla"][i],m:"#d9caa9"})).join(""));
  s += t(48,.66,{k:"sol"})+t(100,.7,{k:"aug",velum:1})+t(158,.68,{k:"rep",velum:1})+t(196,.36,{k:"aug",child:1,arm:[-60,-140]})+t(236,.68,{k:"fla"})+t(312,.68,{k:"aug"})+t(282,.38,{k:"aug",child:1,arm:[-46,-132]})+t(348,.32,{k:"fla",child:1,arm:[-60,-150]})+t(384,.68,{k:"fla"})+t(418,.42,{k:"aug",child:1,arm:[-44,-140]});
  return s;
});
/* argizari galdua */
F.cv = () => fig("0 8 440 184", G => {
  const {R,P,L,C,E} = G; let s = "";
  const B = "M-16 40Q-14 26 -8 21Q-19 13 -17 -6Q-15 -24 0 -24Q15 -24 17 -6Q19 13 8 21Q14 26 16 40Z", K = "M-11 40Q-10 29 -4 23Q-14 12 -12.5 -5Q-11 -19 0 -19Q11 -19 12.5 -5Q14 12 4 23Q10 29 11 40Z".replace(".5",".5");
  const face = c => L("M-8 -6Q-6 -8 -3 -6M3 -6Q6 -8 8 -6M0 -5Q-1 2 -2.5 4H2M-4 10Q0 11.5 4 10",1,c);
  const M = "M-33 46V-34Q-33 -42 -25 -42H25Q33 -42 33 -34V46Z";
  [46,133,220,307,394].forEach((x,k) => { let z = E(0,48,36,4,"#8a7a5c",0,.3);
    if(k === 0) z += P(B,"#ecc65e",1)+P(K,"#b5815b",.8)+face("#8a6518")+P("M18 -34L30 -22L26 -18L15 -30Z","#a9703c",.8)+L("M15 -30L11 -26",2,"#8d8d8d");
    if(k > 0 && k < 4) z += P(M,"#a96f4d",1)+seq(26, () => { const a = -30+G.rnd()*60, b = -38+G.rnd()*80; return Math.abs(a) > 20 || b < -28 ? C(a,b,.9,"#7e4d33",0) : ""; })+P("M-4 -42V-22H4V-42Z",k === 1 ? "#ecc65e" : k === 2 ? "#fdf3dc" : "#e08a3c",.7)+[-1,1].map(d => P(`M${d*14-2} 46V36H${d*14+2}V46Z`,k === 1 ? "#ecc65e" : k === 2 ? "#ecc65e" : "#e08a3c",.6)).join("")+P(B,k === 1 ? "#ecc65e" : k === 2 ? "#fdf3dc" : "#e08a3c",.9)+P(K,"#b5815b",.8)+L("M-17 0H-10M10 0H17M0 -24V-17",1.6,INK);
    if(k === 2) z += [-20,0,20].map((q,i) => P(`M${q} 74Q${q-11} 66 ${q-4} 55Q${q-2} 61 ${q+1} ${50+i%2*2}Q${q+10} 62 ${q} 74Z`,"#e88a3a",.6)+P(`M${q} 74Q${q-5} 69 ${q} 61Q${q+5} 69 ${q} 74Z`,"#f8d66b",0)).join("")+[-14,14].map(q => P(`M${q} 47q4 6 0 8q-4 -2 0 -8Z`,"#ecc65e",.6)).join("");
    if(k === 3) z += P("M8 -74L32 -66L26 -50Q14 -48 7 -58Z","#6d5b63",1)+P("M8 -72Q0 -64 0 -44",null,0)+L("M9 -70Q0 -66 0 -44",4,"#e9973f")+L("M31 -62L46 -70",2.4,"#7a5a36");
    if(k === 4) z += P(B,"bz",1.1)+face("#3f2b16")+P("M-17 -6Q-15 -24 0 -24Q15 -24 17 -6Q10 -15 0 -14Q-10 -15 -17 -6Z","#8c6233",.7)+L("M-10 -20l2 6M-3 -23l1 8M4 -23l-1 8M11 -19l-2 5",.8,"#3f2b16")+P("M-36 46L-30 32L-20 36L-22 46Z","#a96f4d",.8)+P("M22 46L26 34L37 38L38 46Z","#a96f4d",.8)+L("M20 -22L30 -34",2,"#8d8d8d")+R(27,-42,12,7,"#a9703c",.8);
    s += G.T(x,92,1,z)+(k < 4 ? L(`M${x+38} 92H${x+46}`,1.8)+arrow(G,x+49,92,0,INK) : ""); });
  return s;
});

/* ===== PINTURA ETA MOSAIKOA ===== */
const RED = "#b5473a", OCH = "#dfae55", GRN = "#7f9f83", BLK = "#3d353b", CRM = "#f7eedb", BLU = "#a9cddd";
F.st = () => fig("0 0 440 226", G => {
  const {R,P,L,C,E} = G, W = 98, H = 176, y0 = 16; let s = "";
  const wall = (x,b) => G.T(x,y0,1,G.clip(`M0 0H${W}V${H}H0Z`,b)+R(0,0,W,H,"none",1.4));
  /* I */
  const blk = (x,y,w,h,f) => { const v = seq(3, () => { const a = x+4+G.rnd()*(w-14), b = y+4+G.rnd()*(h-8); return L(`M${n1(a)} ${n1(b)}q5 -4 8 1t6 0`,.6,"#fffaf0",.6); }); return R(x,y,w,h,f,.9)+v+L(`M${x+2} ${y+h-2}V${y+2}H${x+w-2}`,1.1,"#fffaf0",.75)+L(`M${x+w-1.5} ${y+3}V${y+h-1.5}H${x+3}`,1.1,INK,.35); };
  s += wall(8, R(0,0,W,16,CRM,.8)+seq(14, i => R(2+i*7,9,4,6,"mb",.4))+R(-2,16,W+4,5,"mb",.8)+[[0,21,38,25,"#c96b57"],[38,21,60,25,"#e3b765"],[0,46,56,25,GRN],[56,46,42,25,"#c96b57"],[0,71,30,25,"#e3b765"],[30,71,40,25,"#8f4f5e"],[70,71,28,25,GRN],[0,96,52,25,"#c96b57"],[52,96,46,25,"#b9c9b0"]].map(a => blk(...a)).join("")+R(-2,121,W+4,5,"mb",.8)+blk(0,126,49,34,"#e9c98d")+blk(49,126,49,34,"#e9c98d")+R(0,160,W,16,"#8b7a70",.8));
  /* II */
  s += wall(116, R(0,0,W,H,RED,0)+R(22,44,54,92,"sk",.9)+P("M22 98Q34 82 46 92Q60 76 76 90V136H22Z","#a9bf93",.7)+P("M22 112Q44 102 76 110V136H22Z","#8fab7c",.6)+P("M44 136Q46 118 49 108L52 108Q56 120 60 136Z","#e6d3a8",.6)+R(41,96,18,12,CRM,.6)+[43,48,52,57].map(x => L(`M${x} 97V108`,1.1,"#9c8a6c")).join("")+P("M39 96Q50 84 61 96Z","#c98866",.7)+[[29,104,7],[69,102,8]].map(([x,y,r]) => L(`M${x} ${y+8}V${y}`,1.4,"#7a5a36")+E(x,y-3,r*.6,r,"#6f8f63",.5)).join("")
    +P("M4 40L49 12L94 40Z",OCH,1)+P("M16 38L49 18L82 38Z","#c98f45",.6)+C(49,31,5,"mb",.7)+R(4,40,90,6,"mb",.8)+colS(G,14,46,140,11,"c")+colS(G,84,46,140,11,"c")+G.op(.35,P("M20 46H25V140H20ZM74 46H78V140H74Z","#3d1f1a",0))+R(0,140,W,8,"mb",.9)+R(0,148,W,28,OCH,.8)+[8,56].map(x => R(x,153,34,18,"#c98f45",.7)).join("")+L("M24 44Q38 58 49 46Q60 58 74 44",1.8,"#5f8a52")+[36,49,62].map(x => C(x,51,1.8,"#d98c5f",.3)).join(""));
  /* III */
  const cd = x => L(`M${x} 142V30`,1.3,"#d9a94a")+seq(7, i => L(`M${x} ${134-i*15}q-6 -3 -5 -9M${x} ${134-i*15}q6 -3 5 -9`,.9,"#d9a94a")+C(x,134-i*15,1.3,"#f0d9a0",0))+P(`M${x-4} 30h8l-2 -5h-4Z`,"#d9a94a",.4);
  s += wall(224, R(0,0,W,H,BLK,0)+R(4,28,24,114,RED,.6)+R(34,28,30,114,RED,.6)+R(70,28,24,114,RED,.6)+cd(31)+cd(67)+L("M0 24H98M0 21H98M0 146H98",.8,"#d9a94a")+seq(8, i => L(`M${3+i*12} 14q3 -6 6 0t6 0`,.7,"#8fab7c")).toString()+R(39,62,20,26,"sk",.9)+P("M39 80Q47 72 59 78V88H39Z","#a9bf93",.4)+man(G,46,86,13,"#7a3f36")+man(G,53,86,12,"#c98f45")+[16,82].map(x => P(`M${x-5} 82Q${x-6} 76 ${x} 77Q${x+3} 78 ${x+3} 74Q${x+1} 70 ${x+5} 69Q${x+8} 72 ${x+6} 78Q${x+4} 84 ${x-1} 84Z`,CRM,.4)).join("")+R(0,150,W,26,BLK,.6)+seq(6, i => L(`M${8+i*17} 172q-3 -8 0 -14q3 6 0 14M${8+i*17} 172q-6 -3 -6 -8M${8+i*17} 172q6 -3 6 -8`,.7,"#8fab7c")));
  /* IV */
  const pav = (x,d) => { const q = u => x+d*u; return P(`M${q(0)} 142V46L${q(9)} 34L${q(20)} 46V142Z`,CRM,.7)+L(`M${q(3)} 142V52M${q(17)} 142V52M${q(3)} 52Q${q(10)} 40 ${q(17)} 52M${q(3)} 96H${q(17)}M${q(3)} 70L${q(17)} 66M${q(3)} 118L${q(17)} 122M${q(7)} 142V54M${q(13)} 142V54`,.8,"#a5603f")+P(`M${q(4)} 96L${q(4)} 76Q${q(10)} 68 ${q(16)} 76V96Z`,BLU,.5)+R(Math.min(q(7),q(13)),24,6,11,OCH,.5)+P(`M${q(5)} 24h${10*d}l${-5*d} -7Z`,RED,.5)+man(G,q(10),142,18,"#c98f45"); };
  s += wall(332, R(0,0,W,H,OCH,0)+R(0,0,W,16,RED,.8)+L("M4 6Q14 14 24 6T44 6T64 6T84 6T104 6",1.2,"#f0d9a0")+pav(1,1)+pav(97,-1)+R(25,42,48,72,CRM,.9)+R(28,45,42,66,"sk",.8)+P("M28 92Q38 84 46 92L58 78Q66 74 70 84V111H28Z","#b7a07c",.6)
    +HD(G,"aug",41,62,.13,{noBust:1,m:"#c98a5f",h:"#6b4028"})+P("M36 68Q41 65 46 68L48 88L46 106H36L34 88Z","#c98a5f",.7)+P("M35 82Q42 88 48 80L50 104H33Z",RED,.6)+limb(G,[[46,70],[53,74]],2.6,"#c98a5f")+HD(G,"fay",58,64,.13,{noBust:1,m:"#f2dcc0",h:"#8a5a30"})+P("M53 70Q58 67 63 70L66 92L65 108H51L51 90Z",CRM,.7)+L("M55 74L54 106M59 76V107M62 74L63 106",.6,"#b9a583")
    +L("M26 30Q37 44 49 32Q61 44 72 30",2.2,"#5f8a52")+[31,43,55,67].map(x => C(x,37,1.8,"#c9574a",.3)).join("")+man(G,49,136,16,"#fffaf0")+P("M44 124q-8 -5 -10 2q5 3 10 1ZM54 124q8 -5 10 2q-5 3 -10 1Z","#fffaf0",.4)+R(0,142,W,34,RED,.8)+[6,37,68].map(x => R(x,149,25,20,"#8c2f28",.6)+L(`M${x+5} 159q4 -5 7.5 0t7.5 0`,.8,"#f0d9a0")).join(""));
  return s;
});
/* freskoaren geruzak */
F.fr = () => fig("0 8 440 220", G => {
  const {R,P,L,C,E} = G; let s = G.E(220,204,214,4,"#8a7a5c",0,.3);
  const y = 18, b = 200, X = [16,98,180,262], TR = X.map((x,i) => i);
  /* adreilua */
  s += G.clip(`M16 ${y}H424V${b}H16Z`, R(16,y,408,182,"#e9dcc2",0)+seq(23, r => seq(8, c => R(16+c*16-(r%2 ? 8 : 0)+.6,y+r*8+.5,14.8,7,["#c9785a","#b9654a","#d38b6b","#a95a42"][Math.floor(G.rnd()*4)],.3))));
  const lay = (x,f,j,dots) => { let d = `M424 ${y}H${x+j}`; for(let i = 1; i <= 12; i++) d += `L${n1(x+Math.sin(i*2.3)*5+(i%2 ? 0 : 5))} ${n1(y+i*182/12)}`; d += `H424Z`; return P(d,"#8a7355",0).replace("<path",'<path transform="translate(-3 2)" opacity=".45"')+P(d,f,1)+(dots ? G.clip(d,seq(dots[0], () => C(x+G.rnd()*92,y+G.rnd()*182,dots[1]*(.6+G.rnd()),dots[2+Math.floor(G.rnd()*2)],0))) : ""); };
  s += lay(100,"#b39a76",4,[110,1.8,"#8b7350","#d8c6a3"])+lay(182,"#d6c19a",2,[150,.9,"#a98f62","#f0e4ca"])+lay(264,"#f6eedd",3,[50,.7,"#fff","#dccfb4"]);
  /* pintura */
  s += G.clip("M330 18Q338 50 327 80Q318 112 332 140Q342 172 330 200H424V18Z", R(316,18,120,182,RED,0)+R(316,18,120,16,BLK,0)+L("M316 36H430M316 164H430",1.6,"#f0d9a0")+R(316,168,120,40,BLK,0)+L("M330 60Q352 78 378 60T426 60",2.4,"#5f8a52")+[340,352,366,390,402,414].map((x,i) => C(x,66+(i%3 === 1 ? 4 : 1),2.4,"#e3b765",.3)).join("")
    +`<g transform="translate(378 122)">`+P("M-18 4Q-14 -12 4 -12Q10 -20 18 -16L25 -13L18 -10Q18 4 4 10Q-6 12 -18 4Z","#7fb0c4",.9)+P("M-18 4Q-30 6 -36 14Q-24 14 -12 7Z","#5f8ea6",.8)+P("M-8 0Q0 -8 8 -2Q2 8 -8 0Z","#4f7d96",.6)+C(15,-14,1.1,INK,0)+L("M0 11L-1 20M5 10L6 20M-6 20H12",1.1,"#6b4028")+"</g>"+L("M348 150Q376 138 412 146M396 143q4 -8 10 -8M362 145q-2 -9 -9 -10",1.8,"#6f8f63")+[[353,134],[406,134],[380,140]].map(([x,q]) => E(x,q,6,3,"#8fab7c",.5)).join(""));
  s += P("M330 18Q338 50 327 80Q318 112 332 140Q342 172 330 200",null,1)+L(`M16 ${y}H424V${b}H16Z`,1.4);
  /* margolariaren eskua */
  s += G.T(318,104,1,limb(G,[[-44,42],[-20,16]],15,"#dca983")+P("M-26 18Q-24 4 -12 2Q-4 0 -2 6Q-6 12 -8 18Q-14 26 -24 22Z","#dca983",1)+L("M-14 8L-6 7M-15 12L-6 11M-17 17L-8 15",.7)+P("M-26 24L22 -16L24 -13L-22 27Z","#a9703c",.8)+P("M21 -17Q30 -26 34 -26Q32 -20 24 -12Z","#2f5f78",.7)+P("M-54 36L-36 54L-30 46L-46 30Z",CRM,.9));
  return s;
});
/* Fayum */
F.fy = () => fig("0 0 440 232", G => {
  const {R,P,L,C} = G; let s = "";
  [[128,"fay"],[312,"had"]].forEach(([x,k],i) => {
    const w = 132, y = 10, h = 208, d = `M${x-w/2} ${y+22}L${x-w/2+22} ${y}H${x+w/2-22}L${x+w/2} ${y+22}V${y+h}H${x-w/2}Z`;
    s += G.E(x,y+h+4,w*.52,4,"#8a7a5c",0,.3)+P(d,i ? "#a8a48c" : "#b9ab8c",1.4)+G.clip(d, seq(16, j => L(`M${n1(x-w/2+G.rnd()*w)} ${y}q${n1(G.rnd()*6-3)} 100 0 210`,.6,"#7d6b4c",.4))+G.T(x,102,1.5,
      i ? P("M-46 80Q-46 48 -14 42Q0 52 14 42Q46 48 46 80Z","#f1e9d8",1)+head(G,k,{noBust:1,m:"#c98f63",h:"#33241e",d:"#8f5a38",w:"#fffaf0",i:"#4a2d1c",lip:"#a9574a"})+L("M-34 54Q-20 66 -16 80M-24 48Q-10 60 -4 80M22 47Q16 60 18 80M32 54Q28 66 30 80",1,"#b3a589")+P("M18 44L30 50L24 80H14Z","#8a4f86",.7)
        : P("M-46 80Q-46 48 -14 42Q0 54 14 42Q46 48 46 80Z","#9a3f45",1)+head(G,k,{noBust:1,m:"#d9a67c",h:"#3a261d",d:"#9c6440",w:"#fffaf0",i:"#4a2d1c",lip:"#b8554c"})+L("M-34 54Q-20 66 -16 80M-24 48Q-12 62 -8 80M24 48Q16 62 18 80",1,"#6d2a30")+P("M-30 50L-22 46L-20 80H-28Z","#e2b84c",.5)+P("M30 50L22 46L20 80H28Z","#e2b84c",.5)
          +seq(11, j => { const a = (-60+j*12)*Math.PI/180; return C(15*Math.sin(a),34+7*Math.cos(a),2.1,j%2 ? "#5f8a6e" : "#e2b84c",.5); })+[-1,1].map(q => L(`M${q*20.5} 7V11`,1,"#e2b84c")+C(q*20.5,13,2,"#fffaf0",.5)+C(q*20.5,17,1.6,"#e2b84c",.5)).join("")+seq(9, j => { const a = (20+j*17.5)*Math.PI/180; return `<g transform="translate(${n1(19*Math.cos(a))} ${n1(-15-21*Math.sin(a))}) rotate(${n1(90-(20+j*17.5))})">`+P("M0 -4Q3 0 0 4Q-3 0 0 -4Z","#e2b84c",.5)+"</g>"; }))) ;
    s += P(d,null,1.4);
  });
  return s;
});
/* mosaiko-zoruak */
F.mo = () => fig("0 0 440 142", G => {
  const {R,P,L,C} = G, W = 98, y0 = 14; let s = "";
  const cell = (x,b,bg) => G.T(x,y0,1,G.clip(`M0 0H${W}V${W}H0Z`,R(0,0,W,W,bg,0)+b)+R(0,0,W,W,"none",1.4));
  const t = (x,y,w,f,a = 0) => { const q = w/2, k = () => (G.rnd()-.5)*w*.16; const c = Math.cos(a), z = Math.sin(a), p = [[-q,-q],[q,-q],[q,q],[-q,q]].map(([u,v]) => { u += k(); v += k(); return `${n1(x+u*c-v*z)} ${n1(y+u*z+v*c)}`; }); return `<path d="M${p.join("L")}Z" fill="${f}"/>`; };
  const pk = (...a) => a[Math.floor(G.rnd()*a.length)];
  s += cell(8, seq(150, () => t(G.rnd()*98,G.rnd()*98,1.5+G.rnd()*3,pk("#b9705c","#cf8b74","#a95f4a","#ecd2c4"),G.rnd()*3))+seq(5, i => seq(5, j => t(9+i*20,9+j*20,5,"#fffaf0",.78)+t(9+i*20+5,9+j*20,2.4,"#4a4048",.78)+t(9+i*20-5,9+j*20,2.4,"#4a4048",.78))),"#dba893");
  s += cell(116, seq(14, i => seq(14, j => { const u = Math.abs(i-6.5), v = Math.abs(j-6.5), m = u+v, e = Math.max(u,v); return t(3.6+i*7,3.6+j*7,6.1,e > 6 ? pk("#4a4048","#3d353b") : e > 5 ? pk("#fbf6ea","#efe6d2") : m > 5.5 && m < 7.5 ? pk("#4a4048","#3d353b") : m < 2 ? pk("#c9574a","#b5473a") : m < 4.5 ? pk("#e3b45c","#d9a448") : pk("#fbf6ea","#f2e9d6")); })),"#c9bb9f");
  /* vermiculatum: ilarak arrainaren ingeradari jarraituz */
  let v = ""; const cx = 46, cy = 49, A = 25, B = 13;
  for(let k = 15; k >= -3; k--){ const a = A+k*3.4, b = B+k*3.4; if(b < 1) continue; const n = Math.round(Math.PI*(3*(a+b)-Math.sqrt((3*a+b)*(a+3*b)))/3.5); for(let i = 0; i < n; i++){ const q = i/n*2*Math.PI, x = cx+a*Math.cos(q), y = cy+b*Math.sin(q), an = Math.atan2(b*Math.cos(q),-a*Math.sin(q)); if(x < -3 || x > 101 || y < -3 || y > 101) continue; const tl = x > 71 && x < 90 && Math.abs(y-cy) < (x-66)*.72; if(tl && k > 0) continue;
    v += t(x,y,3,k > 1 ? pk("#7fa9a3","#6f9a96","#8fb8b0") : k === 1 ? "#fbf6ea" : k === 0 ? "#3d353b" : y < cy-3 ? pk("#5f8ea6","#7fb0c4") : y < cy+3 ? pk("#e3b45c","#e9c273") : pk("#fbf6ea","#efe0c8"),an); } }
  for(let x = 72.5; x < 90; x += 3.3) for(let y = cy-18; y < cy+19; y += 3.3) if(Math.abs(y-cy) < (x-66)*.72) v += t(x,y,3,Math.abs(y-cy) > (x-66)*.72-3.4 || x > 87 ? "#3d353b" : pk("#c9574a","#d9705c"),(y-cy)*.03);
  s += cell(224, v+t(30,45,3.4,"#fffaf0")+t(30,45,2,INK)+[0,1,2,3].map(i => t(39+Math.sin(i)*1.2,43+i*4,2.6,"#c9574a")).join(""),"#cfc3ad");
  const vn = (x,y,c) => L(`M${x} ${y}q6 -5 11 1t10 -2`,.7,c,.6);
  s += cell(332, P("M0 0H49L0 49Z","#8fae86",1)+P("M98 0H49L98 49Z","#b5473a",1)+P("M0 98H49L0 49Z","#b5473a",1)+P("M98 98H49L98 49Z","#8fae86",1)+P("M49 0L98 49L49 98L0 49Z","#f7eedb",1.1)+R(24.5,24.5,49,49,"#e3b45c",1.1)+C(49,49,20,"#84475d",1.1)+C(49,49,8,"#f7eedb",.9)+[[4,14,"#e9f0e0"],[68,12,"#f0c9bf"],[3,84,"#f0c9bf"],[72,86,"#e9f0e0"],[38,12,"#c9b893"],[40,88,"#c9b893"],[4,50,"#c9b893"],[76,52,"#c9b893"],[34,36,"#c99aae"],[44,62,"#c99aae"]].map(a => vn(...a)).join(""),CRM);
  return s;
});
/* zoruaren geruzak */
F.pl = () => fig("0 0 440 196", G => {
  const {R,P,L,C} = G; let s = G.E(220,186,206,5,"#8a7a5c",0,.3); const pk = (...a) => a[Math.floor(G.rnd()*a.length)];
  const step = (x,y,h,f) => P(`M${x} ${y}L${x+22} ${y-16}H420V${y-16+h}L398 ${y+h}H${x}Z`,"#a3906b",1)+P(`M${x} ${y}L${x+22} ${y-16}H420L398 ${y}Z`,f,1)+R(x,y,398-x,h,f,1);
  s += R(18,170,380,12,"#8c7350",1)+P("M18 170L40 154H420V166L398 182V170Z","#a58c66",1);
  s += step(28,134,36,"#cdbb96")+G.clip("M28 134H398V170H28ZM28 134L50 118H420L398 134Z", seq(20, i => G.E(38+i*19.5,159+G.rnd()*3,10,8.5,pk("#e6dabd","#b9a683","#d3c19a"),.8)+G.E(30+i*19.5,143+G.rnd()*3,9.5,7.5,pk("#e6dabd","#b9a683","#d3c19a"),.8))+[36,54,72,92].map((x,i) => G.E(x+6,126,9,5,pk("#e6dabd","#b9a683"),.7)).join(""));
  s += step(112,104,30,"#c4ab86")+G.clip("M112 104H398V134H112ZM112 104L134 88H420L398 104Z", seq(230, () => C(112+G.rnd()*300,88+G.rnd()*46,1+G.rnd()*2.2,pk("#a08a62","#ece0c4","#b98a6c"),.3)));
  s += step(196,84,20,"#d79a80")+G.clip("M196 84H398V104H196ZM196 84L218 68H420L398 84Z", seq(170, () => C(196+G.rnd()*220,68+G.rnd()*36,.6+G.rnd()*1.1,pk("#b9654a","#f0cdbd","#a95a42"),0)));
  s += step(280,75,9,"#efe4cb");
  for(let j = 0; j < 4; j++) for(let i = 0; i < 20; i++){ const x = 281+i*5.9+j*5.5, y = 75-j*4, m = (i+j)%6; s += P(`M${n1(x+.4)} ${y-.4}l5.5 -4h5.100l-5.5 4Z`.replace(/\.5/g,".5").replace(".1",".1"),j === 0 || j === 3 ? "#4a4048" : m < 2 ? "#c9574a" : m < 4 ? "#fbf6ea" : "#e3b45c",.3); }
  s += seq(20, i => R(280.5+i*5.9,75.5,5.2,8,i%5 === 2 ? "#e3b45c" : pk("#fbf6ea","#4a4048","#c9574a"),.4));
  return s+man(G,350,64,46)+P("M362 38L376 50L373 53L359 41Z","#a9703c",.7);
});
/* CAVE CANEM */
const inP = (p,x,y) => { let c = 0; for(let i = 0, j = p.length-1; i < p.length; j = i++) if((p[i][1] > y) !== (p[j][1] > y) && x < (p[j][0]-p[i][0])*(y-p[i][1])/(p[j][1]-p[i][1])+p[i][0]) c = !c; return c; };
F.cc = () => fig("0 0 440 342", G => {
  const N = 72, M = 55, q = 6, pk = (...a) => a[Math.floor(G.rnd()*a.length)];
  /* txakurra, ezkerrera begira / perro mirando a la izquierda */
  const dog = [[6,17],[9,14],[13,12],[16,9],[17,5.5],[20,8],[22,6],[23.5,10],[27,13],[33,15],[42,15.5],[49,15],[54,17],[57,20],[61,17],[63,12],[62,8],[64.5,8],[66,13],[64,19],[60,23.5],[58.5,26],[59,30],[62,34],[62,38],[64,39],[63.5,41],[57,41],[56.5,36],[53,32],[48,31],[42,30],[34,30],[29,30],[26,33],[21,36],[15,38],[11,39.5],[8,39],[9,37],[15,34],[20,30],[20,27],[19,24],[16,22],[12,22],[8,21.5],[10,19.5]],
    leg2 = [[30,28],[33,33],[31,37],[29,39],[25,39.5],[25,38],[28,35],[26,30]], leg3 = [[48,29],[50,34],[50,38],[51.5,39],[51,41],[45,41],[45.5,36],[43,30]];
  const FT = {C:["01110","10001","10000","10000","10000","10001","01110"],A:["00100","01010","01010","10001","11111","10001","10001"],V:["10001","10001","10001","01010","01010","01010","00100"],E:["11111","10000","10000","11110","10000","10000","11111"],N:["10001","11001","11001","10101","10011","10011","10001"],M:["10001","11011","10101","10101","10001","10001","10001"]};
  const txt = {}; let x0 = 7; for(const ch of "CAVE CANEM"){ if(ch === " "){ x0 += 4; continue; } FT[ch].forEach((r,j) => [...r].forEach((b,i) => { if(b === "1") txt[(x0+i)+","+(43+j)] = 1; })); x0 += 6; }
  let s = G.R(0,0,440,342,"#bfb296",0);
  for(let j = 0; j < M; j++) for(let i = 0; i < N; i++){ const e = Math.min(i,j,N-1-i,M-1-j), u = i+.5, v = j+.5; let f = pk("#f7f0df","#efe5cf","#fbf6ea");
    if(e < 2) f = pk("#3d353b","#4a4048","#332c31"); else if(e === 3) f = pk("#3d353b","#4a4048");
    else { const d = inP(dog,u,v) || inP(leg2,u,v) || inP(leg3,u,v); if(d){ f = pk("#3d353b","#4a4048","#332c31"); if(v > 24.5 && v < 28 && u > 24 && u < 54 && G.rnd() > .45 || Math.abs(v-16.5) < .6 && u > 30 && u < 48) f = pk("#7d6f6a","#8b7a70");
        if(i === 14 && j === 14) f = "#fbf6ea"; if(j === 18 && i > 7 && i < 14) f = "#b5473a"; if(j === 19 && i > 8 && i < 14) f = i%2 ? "#fbf6ea" : "#b5473a"; if(j === 17 && i > 7 && i < 13 && i%2 === 0) f = "#fbf6ea"; if(Math.abs((u-22.5)*.95+(v-17)*.5) < 1.3 && v > 9 && v < 25) f = pk("#c9574a","#b5473a"); }
      else if(u > 25 && u < 48 && Math.abs(v-(12-2.5*Math.sin((u-25)/23*Math.PI)-(u-25)*.12)) < .6 || u > 47 && u < 52 && Math.abs(v-(9-(u-47)*.6)) < .7) f = i%2 ? "#a08a8a" : "#6d5b63"; }
    if(txt[i+","+j]) f = pk("#3d353b","#332c31");
    const k = () => (G.rnd()-.5)*.9, x = 4+i*q, y = 6+j*q; s += `<path d="M${n1(x+.4+k()/2)} ${n1(y+.4+k()/2)}L${n1(x+5.5+k()/2)} ${n1(y+.4+k()/2)}L${n1(x+5.5+k()/2)} ${n1(y+5.5+k()/2)}L${n1(x+.4+k()/2)} ${n1(y+5.5+k()/2)}Z" fill="${f}"/>`; }
  return s;
});
/* js/marrazkiak.js-rako tresnak / utilidades compartidas */
LATINA.figK = {fig, GR, pol, seq, spi, folds, arrow, ash, man, colS, temple, togatus, head, limb, INK, ACC, n1, MB};
})();
