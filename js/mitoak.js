/* Hamabi mitoen irudiak (geureak, SVG) / Ilustraciones de los doce mitos (propias, en SVG). LATINA.mitoFig[izena] = {vb, body, alt} */
(() => {
const {fig, GR, pol, seq, n1, INK} = LATINA.figK;
Object.assign(GR, {
  mNi:[0,"#6d6590",.6,"#a88fb0",1,"#e8b9a0","v"], mDa:[0,"#cfe3f3",.7,"#f7e9dc",1,"#fbf0dd","v"], mGo:[0,"#f9d98f",1,"#fbeccb","v"],
  mSe:[0,"#8fbbd3",1,"#4f86a6","v"], mGr:[0,"#c3d8a6",1,"#8fb07e","v"], mRk:[0,"#b9a99c",1,"#83736f","v"], mUn:[0,"#4b4158",1,"#2f2a3b","v"],
  mSu:[0,"#fff1b5",1,"#f4bf56","v"], mBz:[0,"#f2d08a",.5,"#c98f42",1,"#8f5f2c"], mFi:[0,"#f6c34d",1,"#d9563a","v"], mSn:[0,"#dfe8f2",1,"#f8fbff","v"], mSt:[0,"#a9b7c9",1,"#dfe3ea","v"]
});
const S4 = s => { const p = s.split("|"); return {eu:p[0], es:p[1], fr:p[2], ar:p[3]}; };
const W = 320, H = 180;
const SK = "#e2b08c", HR = "#4a3530";
/* gorputz-adarra: bi trazu (ertza + betegarria) / miembro: contorno y relleno */
const limb = (pts, w, c) => { const d = `M${pts.map(p => n1(p[0])+" "+n1(p[1])).join("L")}`; return `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w+1.6}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`; };
/* pertsonaia, artikulazioen bidez / figura definida por sus articulaciones */
const per = (G, o) => { const {n, p, h = [n[0], n[1]-10], sk = SK, tu = "#a54a63", hair = HR, len = 12, hem = 9, sh = 6.5, w = 4.6} = o;
  const dx = p[0]-n[0], dy = p[1]-n[1], q = Math.hypot(dx,dy), ux = dx/q, uy = dy/q, vx = -uy, vy = ux, at = (k,s) => [p[0]+ux*k+vx*s, p[1]+uy*k+vy*s];
  const A = [n[0]+vx*sh, n[1]+vy*sh], B = [n[0]-vx*sh, n[1]-vy*sh], C = at(len,-hem), D = at(len,hem), wa = at(-4,-5.4), wb = at(-4,5.4), hx = o.hx || 0;
  return (o.back || "")+(o.a2 ? limb([B, ...o.a2], w, sk) : "")+(o.l2 ? limb([p, ...o.l2], w+.8, sk) : "")+(o.l1 ? limb([p, ...o.l1], w+.8, sk) : "")
    +G.P(`M${pol([A,B]).slice(1)}Q${n1(wa[0])} ${n1(wa[1])} ${n1(C[0]+hx)} ${n1(C[1])}Q${n1((C[0]+D[0])/2+hx+ux*3)} ${n1((C[1]+D[1])/2+uy*3)} ${n1(D[0]+hx)} ${n1(D[1])}Q${n1(wb[0])} ${n1(wb[1])} ${n1(A[0])} ${n1(A[1])}Z`, tu, .9)
    +G.L(`M${n1(wa[0])} ${n1(wa[1])}L${n1(wb[0])} ${n1(wb[1])}`, 1.4, INK, .55)
    +G.L(`M${n1(at(0,-2)[0])} ${n1(at(0,-2)[1])}L${n1(at(len-2,-3.5)[0]+hx*.9)} ${n1(at(len-2,-3.5)[1])}M${n1(at(0,2)[0])} ${n1(at(0,2)[1])}L${n1(at(len-2,3.5)[0]+hx*.9)} ${n1(at(len-2,3.5)[1])}`, .7, INK, .4)
    +limb([n, h], 4, sk)+(o.long ? G.P(`M${h[0]-6} ${h[1]-1}Q${h[0]-9} ${h[1]+11} ${h[0]-5} ${h[1]+17}H${h[0]+4}Q${h[0]+8} ${h[1]+10} ${h[0]+6} ${h[1]-1}Z`, hair, .8) : "")
    +G.C(h[0], h[1], 5.6, sk, .9)+G.P(`M${n1(h[0]-6.2)} ${h[1]+1}A6.300 6.300 0 0 1 ${n1(h[0]+6.2)} ${h[1]-.5}Q${h[0]+2} ${h[1]-3.4} ${h[0]-2} ${h[1]-2.4}Q${h[0]-4.6} ${h[1]-1.6} ${n1(h[0]-6.2)} ${h[1]+1}Z`, hair, .7)
    +(o.a1 ? limb([A, ...o.a1], w, sk) : "")+(o.front || ""); };
const tree = (G,x,y,k,f = "#8fb07e",f2 = "#b5cc98") => G.P(`M${x-3*k} ${y}Q${x-1*k} ${y-14*k} ${x-2*k} ${y-26*k}H${x+2*k}Q${x+1.5*k} ${y-12*k} ${x+3.5*k} ${y}Z`,"#9b7455",.8)+G.P(`M${x-17*k} ${y-26*k}A9 9 0 0 1 ${x-13*k} ${y-41*k}A12 12 0 0 1 ${x+9*k} ${y-45*k}A10 10 0 0 1 ${x+17*k} ${y-27*k}Q${x} ${y-18*k} ${x-17*k} ${y-26*k}Z`,f,.8)+G.E(x-4*k,y-37*k,7*k,3.500*k,f2,0,.7);
const flame = (G,x,y,k) => G.C(x,y-8*k,15*k,"#fbd98a",0).replace("/>",' opacity=".45"/>')+G.P(`M${x} ${y-22*k}Q${x+9*k} ${y-10*k} ${x+6*k} ${y-3*k}Q${x+3*k} ${y+1*k} ${x} ${y+1*k}Q${x-6*k} ${y} ${x-6.5*k} ${y-5*k}Q${x-6*k} ${y-11*k} ${x-2*k} ${y-14*k}Q${x-1*k} ${y-17*k} ${x} ${y-22*k}Z`,"mFi",.8)+G.P(`M${x} ${y-12*k}Q${x+4*k} ${y-5*k} ${x} ${y-1*k}Q${x-4*k} ${y-4*k} ${x} ${y-12*k}Z`,"#fdeaa8",0);
const cloud = (G,x,y,k,c = "#fffaf0") => G.P(`M${x-20*k} ${y}A7 7 0 0 1 ${x-13*k} ${y-9*k}A10 10 0 0 1 ${x+6*k} ${y-12*k}A8 8 0 0 1 ${x+19*k} ${y}Z`,c,0);
const waves = (y0,n,dy,c = "#dcecf4") => seq(n, r => `<path d="M${-10+(r%2)*9} ${n1(y0+r*dy)}${seq(18, () => "q5 -4 10 0t10 0")}" fill="none" stroke="${c}" stroke-width="1.1" opacity=".7"/>`);
const flower = (G,x,y,k) => G.L(`M${x} ${y}Q${x+2*k} ${y-8*k} ${x+1*k} ${y-15*k}M${x} ${y}Q${x-4*k} ${y-7*k} ${x-5*k} ${y-12*k}`,1.3,"#5f8f5a")+seq(6, i => { const a = i*Math.PI/3; return G.E(x+1*k+3.2*k*Math.cos(a), y-17*k+3.2*k*Math.sin(a), 2.300*k, 2*k, "#fffdf2", .5); })+G.C(x+1*k,y-17*k,1.8*k,"#f0b23c",.5);
const stars = (G,n,h) => seq(n, () => { const x = G.rnd()*W, y = G.rnd()*h; return `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(.6+G.rnd()*.9)}" fill="#fff6dc" opacity=".85"/>`; });
const wheat = (G,x,y,k) => G.L(`M${x} ${y}Q${x+1} ${y-12*k} ${x+2*k} ${y-20*k}`,1.1,"#b98a35")+seq(4, i => G.T(x+(1.3+i*.25)*k, y-(13+i*3.4)*k, k, '<path d="M0 0Q-4 -2 -3.500 -5.500Q0 -4 0 0ZM0 0Q4 -2 3.500 -5.500Q0 -4 0 0Z" fill="#edbf55" stroke="#8c6420" stroke-width=".5"/>'));
const hill = (G,d,f) => G.P(d,f,.8);
/* lira / lira */
const lyre = (G,x,y,k,r = 0) => G.T(x,y,k,`<path d="M-7 -10Q-12 4 -5 9H5Q12 4 7 -10M-8 -7H8" fill="none" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/><path d="M-7 -10Q-12 4 -5 9H5Q12 4 7 -10M-8 -7H8" fill="none" stroke="#e0b04e" stroke-width="2.200" stroke-linecap="round"/><path d="M-3 -7V8M0 -7V8M3 -7V8" stroke="${INK}" stroke-width=".6"/>`,r);

const D = {};
D["Prometheus"] = [S4("Prometeo haitzari kateatuta, arranoa hurbiltzen, eta gizakiak suaren inguruan haranean|Prometeo encadenado a la roca, el águila que se acerca y unos humanos junto al fuego en el valle|Prométhée enchaîné au rocher, l’aigle qui approche et des humains près du feu dans la vallée|بروميثيوس مقيّد إلى الصخرة والنسر يقترب، والبشر حول النار في الوادي"), G =>
  G.R(0,0,W,H,"mNi",0)+stars(G,26,80)
  +hill(G,"M120 180L190 96L226 124L268 78L330 140V180Z","#8b7a9b")+hill(G,"M100 180Q200 138 330 150V180Z","#6f7f6a")
  +hill(G,"M-2 182V22L30 8L58 20L96 14L118 46L112 84L134 122L128 182Z","mRk")+G.L("M30 8L36 50L22 96M96 14L88 40M118 46L98 70M112 84L90 110L96 150M22 96L34 140",1,INK,.45)
  +G.L("M38 40L46 48M98 38L90 46",2.6,"#4a4550")+G.C(37,39,3,"#8d8792",.8)+G.C(99,37,3,"#8d8792",.8)
  +per(G,{n:[68,62],p:[68,90],h:[69,51],a1:[[57,55],[46,47]],a2:[[80,54],[90,45]],l1:[[62,110],[64,131]],l2:[[76,109],[73,131]],tu:"#d9c9ad",len:14,hem:8,hair:"#5d3f33"})
  +G.P("M52 131H88L92 140H48Z","#a4938a",.8)
  +G.T(162,48,1.15,`<path d="M-30 -14Q-12 -16 -2 -2Q8 -18 32 -22Q22 -14 24 -8Q14 -8 12 -2Q8 6 2 8L10 15L0 13L-8 16L-6 8Q-16 6 -20 -2Q-24 -6 -30 -14Z" fill="#6b4a35" stroke="${INK}" stroke-width=".9" stroke-linejoin="round"/><path d="M-6 1Q-13 -4 -18 1L-22 5L-16 5Q-10 9 -6 7Z" fill="#fff6e3" stroke="${INK}" stroke-width=".8"/><path d="M-18 1L-24 3L-20 6Z" fill="#e9b13f" stroke="${INK}" stroke-width=".6"/><circle cx="-15" cy="1.600" r=".9" fill="${INK}"/><path d="M4 -4Q14 -12 26 -17M-8 -4Q-16 -10 -24 -11" fill="none" stroke="#3d2a20" stroke-width=".8"/>`)
  +flame(G,238,160,1.25)+G.L("M226 162L250 156M226 156L250 162",4,"#6b4a35")
  +per(G,{n:[207,138],p:[205,152],h:[209,130],a1:[[216,146],[223,148]],l1:[[215,156],[214,168]],tu:"#d8a25a",len:6,hem:7,sh:5,w:3.6})
  +per(G,{n:[272,138],p:[274,152],h:[270,130],a2:[[263,145],[255,148]],l1:[[264,157],[266,168]],tu:"#6f8fb5",len:6,hem:7,sh:5,w:3.6,long:1})];
D["Ceres · Proserpina"] = [S4("Goian, Zeresen lurra: alde batean uztaila, bestean negua. Behean, Proserpina infernuan, granada eskuan, Plutonen ondoan|Arriba, la tierra de Ceres: a un lado la cosecha y al otro el invierno. Abajo, Proserpina en los infiernos, con la granada, junto a Plutón|En haut, la terre de Cérès : d’un côté la moisson, de l’autre l’hiver. En bas, Proserpine aux Enfers, la grenade à la main, près de Pluton|في الأعلى أرض كيريس: الحصاد من جهة والشتاء من الأخرى. وفي الأسفل بروسيربينا في العالم السفلي وبيدها رمّانة بجانب بلوتو"), G =>
  G.R(0,0,164,104,"mGo",0)+G.R(160,0,160,104,"mSt",0)+G.C(36,28,14,"mSu",0)+seq(10,i => { const a = i*Math.PI/5; return G.L(`M${n1(36+18*Math.cos(a))} ${n1(28+18*Math.sin(a))}L${n1(36+23*Math.cos(a))} ${n1(28+23*Math.sin(a))}`,1.6,"#eab04a"); })
  +hill(G,"M-2 104V88Q60 74 162 88V104Z","#e6c878")+hill(G,"M160 104V88Q240 72 322 86V104Z","mSn")+seq(17,i => wheat(G,6+i*8.5,102-(i%3)*3,1.05))
  +seq(26,() => { const x = 172+G.rnd()*142, y = G.rnd()*78; return `<circle cx="${n1(x)}" cy="${n1(y)}" r="1.5" fill="#fff"/>`; })
  +G.L("M262 98Q264 76 260 60M261 78Q274 68 282 52M261 72Q248 62 244 46M274 66L288 64M250 60L236 58M260 60Q262 48 268 40",3,"#5a4a4a")+G.P("M252 100Q262 92 274 100Z","#fff",.6)
  +per(G,{n:[126,50],p:[126,70],h:[127,40],a1:[[114,58],[106,48]],a2:[[137,58],[142,68]],tu:"#d99a3c",len:27,hem:11,long:1,hair:"#b98035",front:""})+G.L("M106 60L105 40",3,"#8c6420")+flame(G,105,38,.62)
  +G.R(0,100,W,80,"mUn",0)+G.P("M0 100Q80 92 160 100T320 98V110Q240 104 160 111T0 110Z","#8a6a4e",.8)+G.L("M262 108Q256 118 262 126M262 108Q270 116 270 124M30 110Q26 118 32 124",1.4,"#a78a68",.8)
  +G.E(165,176,120,14,"#5d5270",0,.6)
  +G.P("M188 122Q188 112 206 112T224 122V172H188Z","#7a4a5a",.9)+per(G,{n:[206,130],p:[206,150],h:[206,119],a1:[[196,142],[192,152]],a2:[[217,142],[220,152]],l1:[[199,156],[199,173]],l2:[[213,156],[213,173]],tu:"#4f4a78",len:10,hem:10,hair:"#1f1a26"})+G.P("M199 114L200 107L203.500 111L206 106L208.500 111L212 107L213 114Z","#e6b84c",.7)+G.L("M224 176L228 124M222 130Q222 122 225 124M228 124V118M234 131Q235 123 231 124",2,"#c9c2d6")
  +per(G,{n:[138,131],p:[138,150],h:[138,121],a1:[[127,138],[119,132]],a2:[[148,140],[150,150]],tu:"#e3b7c4",len:24,hem:11,long:1})+G.C(116,128,6,"#c23b3f",.9)+G.P("M113.500 123L112.500 118.500L116 121L119.500 118.500L118.500 123Z","#c23b3f",.7)+G.P("M114 126Q118 124 119.500 129Q117 132 114 130Z","#f7c9a8",.5)+G.C(116.4,128,.9,"#8f1f2b",0)];
D["Deucalion · Pyrrha"] = [S4("Deukalion eta Pirra, uholdearen ondoren, Parnaso mendian harriak atzera botatzen; harrietatik gizakiak sortzen dira|Deucalión y Pirra, tras el diluvio, tiran piedras a su espalda en el Parnaso; de las piedras nacen personas|Deucalion et Pyrrha, après le déluge, jettent des pierres derrière eux sur le Parnasse ; des pierres naissent des humains|ديوكاليون وبيرا بعد الطوفان يرميان الحجارة خلفهما على جبل بارناسوس، ومن الحجارة يولد البشر"), G =>
  G.R(0,0,W,H,"mDa",0)+cloud(G,60,38,1.5,"#b9c3d3")+cloud(G,92,30,1.2,"#cdd5e0")+cloud(G,268,30,1.3,"#d8dfe8")+G.L("M44 44L38 62M58 44L52 64M74 42L68 60M88 40L83 56",1.2,"#8aa4bd",.8)
  +`<path d="M150 90A70 70 0 0 1 290 90" fill="none" stroke="#e9a0a0" stroke-width="4" opacity=".6"/><path d="M155 90A65 65 0 0 1 285 90" fill="none" stroke="#f3d488" stroke-width="4" opacity=".7"/><path d="M160 90A60 60 0 0 1 280 90" fill="none" stroke="#a9cfae" stroke-width="4" opacity=".7"/>`
  +hill(G,"M176 120L214 62L236 88L262 54L304 120Z","mRk")+G.P("M214 62L204 78L214 75L222 80L227 77ZM262 54L250 71L261 68L270 74L273 71Z","#fffdf6",.7)
  +G.R(0,104,W,76,"mSe",0)+waves(114,6,11)
  +hill(G,"M-4 184Q10 128 90 126Q180 116 236 132Q300 142 314 184Z","mGr")+G.L("M30 160Q60 150 80 152M150 166Q190 158 226 164",1.2,"#7c9c6b",.7)
  +G.T(38,128,1,`<path d="M-20 -6H22Q20 7 8 8H-8Q-18 6 -20 -6Z" fill="#b98a5c" stroke="${INK}" stroke-width=".9"/><path d="M-10 -6V-16H10V-6Z" fill="#d9b483" stroke="${INK}" stroke-width=".8"/><path d="M-13 -16L0 -23L13 -16Z" fill="#a5654a" stroke="${INK}" stroke-width=".8"/>`,-8)
  +per(G,{n:[214,98],p:[212,120],h:[217,88],a2:[[202,90],[196,80]],a1:[[224,108],[226,118]],l1:[[218,136],[216,152]],l2:[[206,135],[200,151]],tu:"#5f86a8",len:11,hair:"#8d8792"})
  +per(G,{n:[252,102],p:[251,122],h:[255,92],a2:[[241,96],[234,86]],a1:[[261,110],[263,120]],tu:"#d58a7d",len:30,hem:11,long:1,hair:"#a39aa2"})
  +G.C(192,75,4,"#a89a90",.9)+G.C(172,72,4.4,"#a89a90",.9)+G.C(230,80,3.6,"#a89a90",.9)+`<path d="M190 72Q160 52 138 104" fill="none" stroke="${INK}" stroke-width=".9" stroke-dasharray="2 4" opacity=".6"/>`
  +G.E(138,150,8,5,"#a89a90",.9)+G.P("M104 152Q102 140 108 137Q104 128 111 126Q118 127 115 137Q121 141 119 152Z","#b9a99c",.9)
  +per(G,{n:[78,122],p:[78,137],h:[78,113],a1:[[70,118],[66,110]],a2:[[86,118],[90,110]],l1:[[74,148],[73,159]],l2:[[82,148],[83,159]],tu:"#cdbca9",len:6,hem:6,sh:5,w:3.6,sk:"#d3b39a"})];
D["Apollo · Daphne"] = [S4("Dafne ereinotz bihurtzen ari da, besoak adar eta hostoz beteak, eta Apolok ezin du harrapatu|Dafne se convierte en laurel, con los brazos hechos ramas, y Apolo no llega a alcanzarla|Daphné se change en laurier, les bras devenus branches, et Apollon ne peut la rattraper|دافني تتحوّل إلى شجرة غار وذراعاها أغصان، وأبولو لا يدركها"), G => {
  const lf = (x,y,a,k = 1) => G.T(x,y,k,`<path d="M0 0Q6 -5 14 0Q6 5 0 0Z" fill="#7fa868" stroke="#3f5a3c" stroke-width=".7"/><path d="M1 0H12" stroke="#3f5a3c" stroke-width=".5"/>`,a);
  const br = [[208,46,-120],[200,34,-150],[214,28,-90],[196,48,170],[222,40,-40],[206,20,-110],[190,38,-170],[262,44,-60],[270,30,-20],[256,26,-95],[276,46,10],[264,16,-70],[248,38,-130],[282,34,-30],[234,34,-90],[236,22,-60],[230,20,-120]];
  return G.R(0,0,W,H,"mDa",0)+hill(G,"M-2 140Q70 104 170 122T322 112V182H-2Z","#b9cfa3")+hill(G,"M-2 154Q120 138 322 150V182H-2Z","mGr")+tree(G,34,126,.9)+tree(G,300,122,.8)+tree(G,64,122,.6)
  +G.P("M222 156Q226 132 224 112Q222 96 227 82H243Q248 98 246 114Q244 134 252 156Q262 160 270 166Q256 164 250 165L244 160L236 167L228 160Q218 166 206 166Q216 162 222 156Z","#a9825f",.9)+G.L("M229 156Q232 130 231 108M240 158Q242 132 240 106M235 152Q236 128 236 112",1,INK,.45)
  +G.P("M227 84Q222 96 224 114Q230 108 236 114Q241 108 246 114Q248 98 243 84Q235 90 227 84Z","#d9b08c",.8)
  +G.L("M229 86Q216 74 210 52M241 86Q256 76 262 48",7,INK)+G.L("M229 86Q216 74 210 52M241 86Q256 76 262 48",5.4,"#c39a76")
  +G.L("M210 52Q206 38 208 22M210 50Q198 44 190 40M211 46Q220 38 224 32M262 48Q262 32 266 18M262 46Q274 40 284 34M262 42Q252 34 248 28",2.2,"#8a6547")+limb([[235,82],[235,72]],4,SK)
  +G.P("M229 60Q224 40 236 28Q240 42 243 60Z","#7b5236",.7)+G.C(235,66,6,SK,.9)+G.P("M228.500 67Q229 57 236 58Q242 59 241.500 67Q239 62 235 62Q231 62 228.500 67Z","#7b5236",.7)+br.map(b => lf(...b)).join("")
  +per(G,{n:[136,86],p:[126,110],h:[144,77],a1:[[152,88],[170,80]],a2:[[122,94],[112,104]],l1:[[144,126],[140,150]],l2:[[108,124],[90,136]],tu:"#e9d08e",hair:"#d9a441",len:9,back:G.P("M132 86Q112 92 92 84Q104 100 122 106Z","#b65a6c",.9)})
  +G.L("M137 71Q144 65 151 72",2.4,"#5f8f5a")+G.L("M108 118L98 92",3.2,"#7a5a38")
  +G.T(112,38,1,`<path d="M-16 0H14" stroke="${INK}" stroke-width="2.600"/><path d="M-16 0H14" stroke="#e6b84c" stroke-width="1.400"/><path d="M12 -4L22 0L12 4Z" fill="#e6b84c" stroke="${INK}" stroke-width=".7"/><path d="M-16 0L-22 -4M-13 0L-19 -4M-16 0L-22 4M-13 0L-19 4" stroke="${INK}" stroke-width="1"/>`,16)
  +G.T(150,28,1,`<path d="M-16 0H14" stroke="${INK}" stroke-width="2.600"/><path d="M-16 0H14" stroke="#8d93a0" stroke-width="1.400"/><path d="M12 -4L22 0L12 4Z" fill="#8d93a0" stroke="${INK}" stroke-width=".7"/><path d="M-16 0L-22 -4M-13 0L-19 -4M-16 0L-22 4M-13 0L-19 4" stroke="${INK}" stroke-width="1"/>`,8); }];
D["Echo · Narcissus"] = [S4("Nartziso bere islari begira iturrian, eta Eko zuhaitz baten atzean|Narciso mira su reflejo en la fuente y Eco lo observa desde detrás de un árbol|Narcisse regarde son reflet dans la source et Écho l’observe derrière un arbre|نرجس ينظر إلى صورته في الماء وإيكو تراقبه من وراء شجرة"), G => {
  const N = per(G,{n:[152,98],p:[126,100],h:[163,99],a1:[[156,112],[162,120]],a2:[[142,110],[146,121]],l1:[[104,108],[84,117]],l2:[[108,114],[90,121]],tu:"#8a7fc0",len:10,hem:8,hair:"#7a4b2c"});
  return G.R(0,0,W,H,"mDa",0)+hill(G,"M-2 100Q80 66 180 88T322 78V130H-2Z","#b9cfa3")+tree(G,196,92,.7)+tree(G,226,90,.9)+tree(G,30,92,.9)
  +G.op(.55, per(G,{n:[276,78],p:[277,96],h:[274,68],a2:[[268,86],[262,92]],tu:"#d7d9ea",sk:"#e9d9d3",hair:"#a99ab0",len:26,hem:10,long:1}))+G.P("M282 124Q286 80 280 46H298Q294 84 302 124Z","#9b7455",.9)+G.P("M252 52A16 16 0 0 1 262 26A20 20 0 0 1 300 14A24 24 0 0 1 330 40V58Q290 66 252 52Z","#8fb07e",.9)+G.E(280,34,14,6,"#b5cc98",0,.7)
  +hill(G,"M-2 124Q60 112 180 119T322 116V182H-2Z","mGr")+G.P("M56 146Q70 121 168 122Q282 122 300 148Q296 176 180 176Q66 176 56 146Z","mSe",.9)
  +G.clip("M58 146Q72 124 168 125Q280 124 298 148Q294 174 180 174Q68 174 58 146Z", `<g transform="translate(0 246) scale(1 -1)" opacity=".5">${N}</g>`+G.L("M130 158Q160 153 190 158M150 166Q172 162 200 166M210 140Q230 136 254 140M80 150Q96 146 112 150",1.3,"#e8f3f8",.9))
  +N+flower(G,58,140,1.15)+flower(G,72,130,.9)+flower(G,224,130,1)+flower(G,240,128,1.2)+flower(G,304,160,1.2)+flower(G,40,158,1)+G.L("M288 164Q290 150 286 140M294 166Q298 152 300 144M50 170Q46 158 48 150",1.5,"#5f8f5a"); }];
D["Pyramus · Thisbe"] = [S4("Piramo eta Tisbe, hormaren bi aldeetan, arrakalatik hizketan; gauez, masustondoaren ondoan|Píramo y Tisbe, a los dos lados del muro, hablan por la grieta; es de noche, junto a la morera|Pyrame et Thisbé, de part et d’autre du mur, se parlent par la fissure ; il fait nuit, près du mûrier|بيراموس وثيسبي على جانبي الجدار يتحدّثان من خلال الشقّ ليلًا قرب شجرة التوت"), G =>
  G.R(0,0,W,H,"mNi",0)+stars(G,34,90)+G.P("M70 19A16 16 0 1 0 82 44A14 14 0 0 1 70 19Z","#fff3cf",0)
  +hill(G,"M-2 150V118H20V100H44V112H66V92H72V84H84V92H90V118H130V150Z","#57506f")+G.R(26,106,5,7,"#f3cf82",0)+G.R(76,98,5,7,"#f3cf82",0)+G.R(50,120,5,7,"#f3cf82",0)
  +hill(G,"M-2 148Q160 138 322 148V182H-2Z","#6f8a68")
  +G.R(148,42,24,114,"#c98866",.9)+seq(11,r => G.L(`M148 ${52+r*10}H172M${r%2 ? 156 : 164} ${42+r*10}V${52+r*10}`,.8,INK,.5))+G.R(144,36,32,8,"#e0ac86",.9)
  +G.P("M157 82L163 88L159 95L165 102L158 112L161 101L155 95L159 88Z","#fbe3a4",.8)
  +per(G,{n:[122,92],p:[118,114],h:[131,84],a1:[[134,98],[146,92]],a2:[[112,104],[108,114]],l1:[[122,132],[124,152]],l2:[[114,132],[108,152]],tu:"#c8803f",len:12,hair:"#2f2430"})
  +per(G,{n:[198,94],p:[202,114],h:[189,86],a2:[[186,100],[175,94]],a1:[[209,104],[212,114]],tu:"#c77f9d",len:36,hem:12,long:1,hair:"#5d3a2c"})+G.P("M184 82Q190 74 197 82Q206 100 212 124Q200 112 194 92Z","#fff3e4",.8).replace("/>",' opacity=".85"/>')
  +G.P("M262 154Q268 124 262 98H276Q272 126 282 154Z","#8a6547",.9)+G.P("M226 96A18 18 0 0 1 236 66A22 22 0 0 1 272 48A24 24 0 0 1 308 70A17 17 0 0 1 310 98Q268 112 226 96Z","#5f8060",.9)+G.E(258,68,16,6,"#7fa077",0,.7)
  +seq(15,i => { const x = 236+(i*37)%72, y = 72+(i*23)%28; return seq(4,j => G.C(x+(j%2)*2.6, y+(j>>1)*2.6, 1.900, i%4 ? "#7c1f3a" : "#f5ece4", .4)); })];
D["Arachne"] = [S4("Arakneren ehundegia, eta armiarma bere sarean|El telar de Aracne y la araña en su tela|Le métier d’Arachné et l’araignée sur sa toile|نول أراكني والعنكبوت في شبكتها"), G => {
  const cx = 226, cy = 82, A = i => i*Math.PI/6+.12, rr = [16,30,45,61,78], P = (r,i) => [cx+r*Math.cos(A(i)), cy+r*Math.sin(A(i))*.95];
  return G.R(0,0,W,H,"mGo",0)+G.R(0,148,W,34,"#c9a27a",0)+G.L("M0 148H320",1.2)+seq(7,i => G.L(`M${i*56-20} 180L${i*50+10} 148`,.8,INK,.3))
  +G.L("M150 4V70M150 4H306M306 4V148",5,INK)+G.L("M150 4V70M150 4H306M306 4V148",3.4,"#a5785a")
  +seq(12,i => { const q = P(92,i); return G.L(`M${cx} ${cy}L${n1(q[0])} ${n1(q[1])}`,1,"#7b6f86",.9); })
  +rr.map(r => { let d = ""; for(let i = 0; i <= 12; i++){ const q = P(r,i), m = [cx+r*.86*Math.cos(A(i-.5)), cy+r*.86*Math.sin(A(i-.5))*.95]; d += i ? `Q${n1(m[0])} ${n1(m[1])} ${n1(q[0])} ${n1(q[1])}` : `M${n1(q[0])} ${n1(q[1])}`; } return G.L(d,1.1,"#7b6f86"); }).join("")
  +G.L("M226 82L208 68L198 74M226 82L206 80L194 90M226 84L210 92L204 106M226 78L212 58L214 46M226 82L244 68L254 74M226 82L246 80L258 90M226 84L242 92L248 106M226 78L240 58L238 46",2.200)+G.E(226,91,11,13,"#5b3a4c",.9)+G.C(226,75,7,"#7a4f63",.9)+G.P("M226 82L231 90L226 98L221 90Z","#e0a04c",.6)+G.C(223.500,73,1.2,"#fff",0)+G.C(228.500,73,1.2,"#fff",0)
  +G.R(18,14,8,138,"mBz",.9)+G.R(112,14,8,138,"mBz",.9)+G.R(12,10,114,8,"mBz",.9)
  +G.R(30,18,78,62,"#b65a6c",.8)+seq(7,i => G.P(`M${32+i*11} 28L${37.500+i*11} 22L${43+i*11} 28L${37.500+i*11} 34Z`,"#f0d08a",.4))+G.L("M30 38H108M30 60H108",1.6,"#f0d08a")
  +G.L(seq(9,i => `M${33+i*8.6} 56V48H${38.500+i*8.6}V53H${36+i*8.6}`),1.2,"#fdf0d2")+seq(7,i => G.P(`M${32+i*11} 70L${37.500+i*11} 64L${43+i*11} 70L${37.500+i*11} 76Z`,"#5f86a8",.4))
  +seq(20,i => G.L(`M${32+i*3.9} 80V128`,.9,"#8f7b86"))+seq(10,i => G.P(`M${31+i*7.8} 128H${36.500+i*7.8}L${38+i*7.8} 138H${29.500+i*7.8}Z`,"#c98866",.7))
  +G.L("M30 94H108",3.200,"#8c6420")+G.T(134,130,1,`<ellipse rx="9" ry="11" fill="#b65a6c" stroke="${INK}" stroke-width=".9"/><path d="M-8 -4Q0 0 8 -4M-9 1Q0 5 9 1M-7 6Q0 9 7 6" fill="none" stroke="#fdf0d2" stroke-width="1"/><path d="M0 -17V-11M0 11V20" stroke="${INK}" stroke-width="2.200"/>`,14)+G.L("M142 136Q168 160 196 152T230 160",1.500,"#b65a6c"); }];
D["Niobe"] = [S4("Niobe harri bihurtuta, malkoak iturri; zeruan, Apoloren eta Dianaren geziak|Níobe convertida en roca, con las lágrimas hechas fuente; en el cielo, las flechas de Apolo y Diana|Niobé changée en rocher, les larmes devenues source ; dans le ciel, les flèches d’Apollon et de Diane|نيوبي وقد تحوّلت إلى صخرة تسيل دموعها نبعًا، وفي السماء سهام أبولو وديانا"), G => {
  const ar = (x,y,a) => G.T(x,y,1,`<path d="M-15 0H13" stroke="${INK}" stroke-width="1.500"/><path d="M11 -3.500L20 0L11 3.500Z" fill="#8d8792" stroke="${INK}" stroke-width=".6"/><path d="M-15 0L-20 -3M-12 0L-17 -3M-15 0L-20 3M-12 0L-17 3" stroke="#a54a63" stroke-width="1.200"/>`,a);
  return G.R(0,0,W,H,"mSt",0)+G.C(40,34,15,"mSu",.8)+G.P("M282 18A17 17 0 1 0 296 46A13.500 13.500 0 1 1 282 18Z","#fff6dc",.8)+ar(84,52,24)+ar(70,74,34)+ar(112,40,30)+ar(240,48,152)+ar(256,72,140)+ar(218,34,146)
  +hill(G,"M-2 140L46 112L84 128L118 104L206 108L246 126L286 106L322 128V182H-2Z","#a8a5b3")
  +hill(G,"M96 182Q92 140 118 116Q124 84 146 76Q138 52 158 42Q182 36 188 60Q190 72 182 80Q206 90 210 118Q236 142 238 182Z","mRk")
  +G.P("M146 76Q136 54 156 42Q182 34 189 58Q194 80 206 92Q190 88 184 78Q188 62 176 54Q160 50 152 62Q150 72 154 82Q138 88 126 104Q132 84 146 76Z","#8f7f7a",.8)
  +G.L("M157 63Q160 60.500 164 63M171 63Q175 60.500 178 63M167 64Q165 70 168 71.500M163 76.500Q168 74 173 76.500",1.4)+G.L("M126 118Q150 128 160 112M206 116Q186 128 174 112M130 150Q150 140 170 152M200 146Q190 156 196 172M118 130Q112 150 116 170",1.2,INK,.5)
  +G.P("M147 108Q156 100 168 106Q180 100 188 108Q180 120 168 116Q156 120 147 108Z","#cbbcae",.8)
  +G.L("M160 65Q157 84 152 100Q146 124 150 146Q152 160 144 172",2.600,"#6fa6c6")+G.L("M175 65Q178 84 182 100Q186 126 182 146Q180 160 188 172",2.600,"#6fa6c6")+G.P("M70 176Q110 164 168 166Q230 164 262 176Q230 184 168 184Q100 184 70 176Z","mSe",.8)+G.L("M120 174Q140 171 160 174M176 176Q196 172 216 176",1,"#e8f3f8"); }];
D["Icarus"] = [S4("Ikaro itsasora erortzen, hegoetako lumak galduta, eguzkiaren azpian; Dedalo urrunean hegan|Ícaro cae al mar bajo el sol, perdiendo las plumas de las alas; Dédalo vuela a lo lejos|Icare tombe à la mer sous le soleil et perd les plumes de ses ailes ; Dédale vole au loin|إيكاروس يسقط في البحر تحت الشمس وريش جناحيه يتساقط، ودايدالوس يطير بعيدًا"), G => {
  const wing = (k,r,x,y,s = 1) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k*s} ${k})"><path d="M0 0Q14 -16 34 -14Q46 -12 56 -4Q50 -2 48 2Q44 2 42 7Q36 6 34 11Q28 9 25 14Q19 11 15 14Q8 10 0 8Z" fill="#fffaf0" stroke="${INK}" stroke-width=".9" stroke-linejoin="round"/><path d="M8 0Q22 -8 36 -6M12 5Q24 0 34 1M44 -5L48 2M36 -2L42 7M28 1L34 11M20 4L25 14" fill="none" stroke="#b89a6a" stroke-width=".9"/></g>`;
  const fe = (x,y,a) => G.T(x,y,.9,`<path d="M-7 0Q0 -4.500 8 0Q0 4 -7 0Z" fill="#fffaf0" stroke="${INK}" stroke-width=".7"/><path d="M-10 0H6" stroke="${INK}" stroke-width=".6"/>`,a);
  return G.R(0,0,W,H,"mDa",0)+G.C(236,36,46,"#fdeebd",0).replace("/>",' opacity=".6"/>')+seq(14,i => { const a = i*Math.PI/7; return G.L(`M${n1(236+30*Math.cos(a))} ${n1(36+30*Math.sin(a))}L${n1(236+(i%2 ? 38 : 44)*Math.cos(a))} ${n1(36+(i%2 ? 38 : 44)*Math.sin(a))}`,2.200,"#eab04a"); })+G.C(236,36,25,"mSu",.9)
  +cloud(G,40,34,1.1)+cloud(G,300,90,.9)
  +G.T(58,72,.42,wing(1,-14,4,-6)+wing(1,14,-4,-6,-1)+per(G,{n:[0,-6],p:[-2,20],h:[2,-17],a1:[[-14,-10],[-26,-16]],a2:[[14,-10],[26,-16]],l1:[[-6,40],[-10,56]],l2:[[4,40],[2,58]],tu:"#6f8fb5",hair:"#c9c2c9"}))
  +G.R(0,136,W,46,"mSe",0)+waves(144,4,10)+hill(G,"M-2 140Q14 122 40 126Q62 128 74 140Z","#a9b98c")+hill(G,"M286 140Q300 128 322 130V140Z","#a9b98c")
  +wing(1.050,38,160,92)+wing(1.050,-62,146,88,-1)
  +per(G,{n:[150,94],p:[166,72],h:[143,104],a1:[[134,92],[120,98]],a2:[[162,106],[164,120]],l1:[[178,58],[192,60]],l2:[[172,50],[178,34]],tu:"#d58a7d",len:9,hair:"#8a5a34"})
  +fe(206,74,-40)+fe(122,60,30)+fe(196,112,70)+fe(104,80,-20)+fe(216,122,15)+fe(132,34,60)+fe(90,112,-60)
  +G.C(178,84,1.800,"#f0c060",.5)+G.C(186,96,1.600,"#f0c060",.5)+G.C(140,74,1.600,"#f0c060",.5); }];
D["Orpheus · Eurydice"] = [S4("Orfeok, lira eskuan, atzera begiratzen du haitzuloaren irteeran, eta Euridize itzaletan desagertzen da|Orfeo, con la lira, mira atrás a la salida de la cueva y Eurídice se desvanece en la sombra|Orphée, la lyre à la main, se retourne à la sortie de la grotte et Eurydice disparaît dans l’ombre|أورفيوس وبيده القيثارة يلتفت إلى الوراء عند مخرج الكهف، ويوريديس تتلاشى في الظلّ"), G =>
  G.R(0,0,W,H,"mUn",0)+G.P("M-2 182V26Q34 0 74 30Q100 60 96 104Q104 140 118 182Z","mDa",0)+G.C(30,46,12,"mSu",0)+hill(G,"M-2 142Q34 124 98 134Q104 152 118 182H-2Z","mGr")+tree(G,22,140,.8)+flower(G,58,156,.8)+flower(G,40,166,.9)
  +G.P("M-2 26Q34 0 74 30Q100 60 96 104Q104 140 118 182H140Q118 140 116 100Q122 52 84 16Q40 -14 -2 8Z","#6b5a62",.9)+G.P("M180 0L188 26L196 0ZM214 0L220 38L230 0ZM256 0L262 22L270 0ZM140 0L146 16L152 0ZM296 0L302 34L312 0Z","#5d5270",.8)
  +G.P("M110 182Q200 158 322 168V182Z","#5d5270",.8)
  +G.op(.35,G.P("M96 60Q170 70 250 176H120Q104 130 96 104Z","#f7e6bd",0))
  +per(G,{n:[142,92],p:[138,115],h:[147,82],a1:[[128,102],[122,96]],a2:[[156,98],[172,96]],l1:[[128,134],[118,154]],l2:[[146,134],[150,156]],tu:"#f0dfb8",len:12,hair:"#a8703c",back:G.P("M138 92Q156 108 160 136Q144 128 132 112Z","#5f86a8",.9)})+lyre(G,119,96,1.150,-14)
  +G.op(.62,per(G,{n:[232,94],p:[236,114],h:[228,84],a2:[[218,98],[202,94]],a1:[[244,104],[250,96]],tu:"#e3e6f3",sk:"#e6dbe2",hair:"#9a8ba6",len:32,hem:11,hx:9,long:1})+G.P("M238 146Q262 150 270 132Q276 152 256 160Q240 164 232 154Z","#e3e6f3",0))
  +G.op(.35,G.P("M262 150Q286 146 290 124Q300 150 278 162Z","#c9c6de",0))
  +G.C(272,82,2.200,"#e6b84c",0)+G.C(284,82,2.200,"#e6b84c",0)+G.C(298,118,2,"#e6b84c",0)+G.C(307,118,2,"#e6b84c",0)];
D["Perseus · Medusa"] = [S4("Perseok Medusa ezkutuaren islan ikusten du, ezpata altxatuta; atzean, Pegaso hegan|Perseo ve a Medusa reflejada en el escudo, con la espada en alto; al fondo vuela Pegaso|Persée voit Méduse reflétée dans le bouclier, l’épée levée ; au fond, Pégase s’envole|بيرسيوس يرى انعكاس ميدوسا في الترس وسيفه مرفوع، وفي الخلف يطير بيغاسوس"), G => {
  const cx = 206, cy = 100, sn = seq(11,i => { const a = Math.PI+.02+i*(Math.PI-.04)/10, r = i%2 ? 40 : 34, x = cx+15*Math.cos(a), y = cy-8+13*Math.sin(a), X = cx+r*Math.cos(a), Y = cy-6+r*Math.sin(a), k = (i%2 ? 7 : -7), d = `M${n1(x)} ${n1(y)}Q${n1((x+X)/2-k*Math.sin(a))} ${n1((y+Y)/2+k*Math.cos(a))} ${n1(X)} ${n1(Y)}`; return G.L(d,5.600)+G.L(d,4,i%2 ? "#7fa868" : "#5f8a5c")+G.C(X,Y,2.900,i%2 ? "#7fa868" : "#5f8a5c",.8)+G.C(X+.6,Y-.6,.8,"#fdeaa8",0); });
  return G.R(0,0,W,H,"mSt",0)+cloud(G,280,40,1.1)+cloud(G,40,28,.9)
  +G.T(276,46,.78,`<path d="M-26 8Q-20 -4 -4 -2Q8 -2 12 -10Q14 -22 24 -22L27 -27L29 -21L38 -13L34 -9L26 -12Q26 0 18 8L30 14L28 18L12 13L-2 12L-18 20L-20 17L-12 10L-22 14L-34 12L-34 9Z" fill="#fffdf6" stroke="${INK}" stroke-width="1.200" stroke-linejoin="round"/><path d="M0 -2Q-10 -20 -30 -30Q-28 -20 -22 -16L-28 -15Q-22 -8 -16 -7L-18 -4Q-8 2 0 -2Z" fill="#e8eef6" stroke="${INK}" stroke-width="1.100" stroke-linejoin="round"/><path d="M-26 8Q-38 6 -42 16" fill="none" stroke="${INK}" stroke-width="2"/>`)
  +hill(G,"M-2 150Q100 132 322 146V182H-2Z","#b7ab9c")+G.P("M24 154Q22 128 28 122Q24 110 31 107Q39 108 36 122Q43 128 41 154Z","#b9b2ae",.9)+G.P("M276 160Q274 138 279 132Q275 122 282 119Q290 120 287 132Q293 138 291 160Z","#c6bfba",.9)
  +per(G,{n:[98,88],p:[96,114],h:[104,78],a2:[[118,96],[140,100]],a1:[[82,78],[78,58]],l1:[[86,134],[78,158]],l2:[[108,134],[114,158]],tu:"#c8623f",len:12,hem:10,hair:"#3a2a26",back:G.P("M94 88Q72 104 66 138Q84 130 96 112Z","#5f86a8",.9)})
  +G.P("M95 76Q96 66 105 67Q113 68 112 77L117 78Q112 81 95 78Z","#d9ad67",.8)+G.P("M99 68Q92 58 84 60Q88 66 95 72Z","#fffaf0",.7)
  +G.P("M76 60L72 22Q74 14 80 12Q82 18 80 26L81 59Z","#d5dbe4",.9)+G.L("M71 60H86",3.400)+G.L("M71 60H86",2,"#d9ad67")
  +G.C(cx,cy,60,"mBz",1.200)+G.C(cx,cy,53,"#eadcae",.9)+`<circle cx="${cx}" cy="${cy}" r="56.500" fill="none" stroke="#6f4a22" stroke-width="2" stroke-dasharray="3 5"/>`
  +G.clip(`M${cx-52} ${cy}a52 52 0 1 0 104 0a52 52 0 1 0 -104 0Z`,sn)+G.P(`M${cx-16} ${cy-8}Q${cx-16} ${cy-24} ${cx} ${cy-24}Q${cx+16} ${cy-24} ${cx+16} ${cy-8}Q${cx+16} ${cy+12} ${cx} ${cy+20}Q${cx-16} ${cy+12} ${cx-16} ${cy-8}Z`,"#cfd6a8",.9)
  +G.E(cx-6.500,cy-5,4.200,3,"#fffdf2",.8)+G.E(cx+6.500,cy-5,4.200,3,"#fffdf2",.8)+G.C(cx-6.500,cy-5,1.500,"#a54a63",.4)+G.C(cx+6.500,cy-5,1.500,"#a54a63",.4)+G.L(`M${cx-12} ${cy-12}L${cx-3} ${cy-9}M${cx+12} ${cy-12}L${cx+3} ${cy-9}M${cx} ${cy-4}L${cx-2} ${cy+3}H${cx+2}`,1.400)+G.P(`M${cx-7} ${cy+8}Q${cx} ${cy+5} ${cx+7} ${cy+8}Q${cx} ${cy+15} ${cx-7} ${cy+8}Z`,"#8f2f3f",.8)+G.P(`M${cx-4.500} ${cy+7.500}L${cx-3} ${cy+11}L${cx-1.500} ${cy+7}ZM${cx+4.500} ${cy+7.500}L${cx+3} ${cy+11}L${cx+1.500} ${cy+7}Z`,"#fffdf2",.4)
  +`<path d="M${cx-44} ${cy-18}Q${cx-36} ${cy-40} ${cx-14} ${cy-47}" fill="none" stroke="#fffdf2" stroke-width="4" stroke-linecap="round" opacity=".75"/>`; }];
D["Theseus · Minotaurus"] = [S4("Labirintoa, Minotauroa erdian; Ariadnaren hariak irteerara eramaten du Teseo|El laberinto, con el Minotauro en el centro; el hilo de Ariadna guía a Teseo hacia la salida|Le labyrinthe, avec le Minotaure au centre ; le fil d’Ariane guide Thésée vers la sortie|المتاهة وفي وسطها المينوتور، وخيط أريادني يقود ثيسيوس إلى المخرج"), G => {
  const cx = 124, cy = 90, R = [80,66,52,38,24], gap = [0,2.500,-1.100,1.700,-.35], w = r => 8/r;
  const wall = R.map((r,i) => { const a = gap[i]+w(r), b = gap[i]+2*Math.PI-w(r), d = `M${n1(cx+r*Math.cos(a))} ${n1(cy+r*Math.sin(a))}A${r} ${r} 0 1 1 ${n1(cx+r*Math.cos(b))} ${n1(cy+r*Math.sin(b))}`; return G.L(d,6.400)+G.L(d,4.600,"#d9b98c"); }).join("");
  const pt = (r,a) => [cx+r*Math.cos(a), cy+r*Math.sin(a)], arc = (r,a,b) => seq(Math.max(3,Math.round(Math.abs(b-a)*8)),k => { const n = Math.max(3,Math.round(Math.abs(b-a)*8)), q = pt(r,a+(b-a)*(k+1)/n); return `L${n1(q[0])} ${n1(q[1])}`; });
  const th = `M268 112Q240 124 226 100L${n1(pt(80,0)[0])} ${n1(pt(80,0)[1])}L${n1(pt(73,0)[0])} ${n1(pt(73,0)[1])}${arc(73,0,2.500)}L${n1(pt(59,2.500)[0])} ${n1(pt(59,2.500)[1])}${arc(59,2.500,2*Math.PI-1.100)}L${n1(pt(45,-1.100)[0])} ${n1(pt(45,-1.100)[1])}${arc(45,-1.100,1.700)}L${n1(pt(31,1.700)[0])} ${n1(pt(31,1.700)[1])}${arc(31,1.700,-.35)}L${n1(pt(20,-.35)[0])} ${n1(pt(20,-.35)[1])}`;
  return G.R(0,0,W,H,"mDa",0)+G.R(0,150,W,32,"mGr",0)+hill(G,"M214 150Q250 126 322 134V152H214Z","#b9cfa3")+G.C(290,30,13,"mSu",0)+cloud(G,250,40,.8)
  +G.C(cx,cy,86,"#efe0c0",1)+wall+G.L(th,2.200,"#c0304a")
  +G.T(cx-2,cy+1,.92,`<path d="M-9 -8Q-20 -8 -19 -20Q-13 -14 -6 -13M9 -8Q20 -8 19 -20Q13 -14 6 -13" fill="#fffaf0" stroke="${INK}" stroke-width="1"/><path d="M-9 -6L-17 -4L-10 0ZM9 -6L17 -4L10 0Z" fill="#7a5238" stroke="${INK}" stroke-width=".8"/><path d="M-9 -9Q0 -16 9 -9Q11 2 6 10Q0 15 -6 10Q-11 2 -9 -9Z" fill="#8f6243" stroke="${INK}" stroke-width="1"/><ellipse cy="9" rx="6.500" ry="5" fill="#d3a98a" stroke="${INK}" stroke-width=".8"/><circle cx="-2.500" cy="9" r="1" fill="${INK}"/><circle cx="2.500" cy="9" r="1" fill="${INK}"/><circle cx="-4.500" cy="-3" r="1.500" fill="#fdeaa8"/><circle cx="4.500" cy="-3" r="1.500" fill="#fdeaa8"/><circle cx="-4.500" cy="-3" r=".7" fill="${INK}"/><circle cx="4.500" cy="-3" r=".7" fill="${INK}"/>`)
  +per(G,{n:[232,96],p:[231,118],h:[229,86],a1:[[222,104],[216,96]],a2:[[241,106],[246,116]],l1:[[224,136],[220,156]],l2:[[238,136],[243,156]],tu:"#5f86a8",len:11,hair:"#6b4a35"})+G.P("M216 97L210 74L213.500 72L219 96Z","#d5dbe4",.8)
  +per(G,{n:[288,98],p:[288,118],h:[285,88],a2:[[277,106],[268,112]],a1:[[296,106],[298,116]],tu:"#c77f9d",len:36,hem:12,long:1,hair:"#3a2a26"})+G.C(266,113,6,"#c0304a",.9)+G.L("M261 111Q266 115 271 111M262 116Q266 111 270 116",.9,"#f3b9c0"); }];
LATINA.figM = {per, tree, flame, cloud, waves, flower, stars, wheat, hill, lyre};
LATINA.mitoFig = {}; Object.keys(D).forEach(k => { let f; LATINA.mitoFig[k] = {alt:D[k][0], get svg(){ return f || (f = fig(`0 0 ${W} ${H}`, D[k][1])); }}; });
})();
