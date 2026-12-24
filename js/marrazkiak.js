/* Azaleko irudia, ikonoak eta Historiako planoak (geureak, SVG) / Portada, iconos y planos de Historia (propios, en SVG).
   js/artea.js-eko tresnak erabiltzen ditu (LATINA.figK). */
(() => {
const K = LATINA.figK, F = LATINA.fig, {fig, GR, pol, seq, spi, arrow, man, colS, togatus, head, limb, INK, ACC, n1, MB} = K;
Object.assign(GR, {
  h1:[0,"#cfe0f5",.5,"#eedff0",.82,"#fde3cf",1,"#fff0d2","v"], h2:[0,"#cbbfe0",1,"#e3d5e6","v"], h3:[0,"#b9b4d6",1,"#d5cfe0","v"],
  gn:[0,"#cfe0b8",1,"#a8c48e","v"], g3:[0,"#b9d0a0",1,"#8fb07a","v"], pn:[0,"#8fb48a",1,"#5f8d6b","v"], tk:[0,"#8a6a58",.45,"#b48f76",1,"#6f5347"],
  aq:[0,"#f3dfc2",1,"#d9b994","v"], ml:[0,"#cdbfae",.35,"#fffaf0",.7,"#f0e4d2",1,"#b7a792"], sd:[0,"#f7e6b8",1,"#ecd49b","v"], ts:[0,"#cd7b5c",1,"#b9654a","v"], td:[0,"#b05d44",1,"#97492f","v"]
});
const SH = (G,d) => `<path d="${d}" fill="#4a3f46" opacity=".16" transform="translate(3 4)"/>`;
const rp = (x,y,w,h) => `M${n1(x)} ${n1(y)}h${n1(w)}v${n1(h)}h${n1(-w)}Z`;
const pick = (G,a) => a[Math.floor(G.rnd()*a.length)];

/* ===== planoetarako piezak ===== */
/* teilatua goitik: dir h = gailurra horizontala */
const roof = (G,x,y,w,h,dir = "h",sh = 1) => { const {R,L} = G, H = dir === "h", n = Math.round((H ? w : h)/3.4), a = H ? R(x,y,w,h/2,"#d08465",0)+R(x,y+h/2,w,h/2,"#b3634a",0) : R(x,y,w/2,h,"#d08465",0)+R(x+w/2,y,w/2,h,"#b3634a",0);
  return (sh ? SH(G,rp(x,y,w,h)) : "")+a+L(seq(n-1, i => H ? `M${n1(x+(i+1)*w/n)} ${y}v${h}` : `M${x} ${n1(y+(i+1)*h/n)}h${w}`),.45,"#7f3d2a",.6)+L(H ? `M${x} ${n1(y+h/2)}h${w}` : `M${n1(x+w/2)} ${y}v${h}`,1.3,"#f0c3a4")+R(x,y,w,h,"none",.8); };
const tree = (G,x,y,r) => `<circle cx="${x+1.5}" cy="${y+2}" r="${r}" fill="#4a3f46" opacity=".16"/>`+G.C(x,y,r,"#8fb48a",.4)+G.C(x-r*.25,y-r*.25,r*.55,"#b3d0a4",0);
const ppl = (G,n,x,y,w,h) => seq(n, () => G.C(x+G.rnd()*w,y+G.rnd()*h,1.25,pick(G,["#8a5a6e","#5f5570","#a54a63","#7d6a4c","#fffaf0"]),.25));
const colD = (G,x,y,r) => `<circle cx="${n1(x+1.2)}" cy="${n1(y+1.5)}" r="${r}" fill="#4a3f46" opacity=".25"/>`+G.C(x,y,r,"#fffaf0",.7);

/* ===== domus ===== */
F.dm = () => fig("0 0 420 500", G => {
  const {R,P,L,C,E} = G, W = "#a87a66"; let s = R(0,0,420,500,"#efe6d4",0);
  /* kalea */
  s += R(0,474,420,26,"#8e8594",0)+seq(3, r => seq(17, i => P(`M${n1(i*26-(r%2)*13+1)} ${475+r*9}h23l1.5 4l-2 3.6h-22l-1.6 -3.8Z`,pick(G,["#cdc3cf","#bcb1c0","#dad1d9","#b2a6b7"]),0)))+R(0,464,420,10,"st",.7);
  s += SH(G,rp(40,18,340,444))+R(37.5,15.5,345,449,W,1.1);
  const room = (x,y,w,h,f) => R(x+2.5,y+2.5,w-5,h-5,f,.7);
  const checks = (x,y,w,h,q,a,b) => G.clip(rp(x,y,w,h),R(x,y,w,h,a,0)+seq(Math.ceil(h/q), j => seq(Math.ceil(w/q), i => (i+j)%2 ? R(x+i*q,y+j*q,q,q,b,0) : "")));
  /* peristiloa */
  s += room(40,18,340,150,"#f3e6cc")+L(seq(8, i => `M${42.5+i*42} 20.5V165.5`)+"M42.5 34H377.5M42.5 152H377.5",.4,"#c9b28a");
  s += R(75,48,270,90,"#b9d3a4",.8)+R(80,53,260,80,"gn",.4)+P("M80 88H168Q178 74 210 74Q242 74 252 88H340V98H252Q242 112 210 112Q178 112 168 98H80Z","#f0e1bd",.6);
  s += [[118,70],[302,70],[118,116],[302,116]].map(([x,y]) => R(x-24,y-10,48,18,"#9dbf88",.5,3)+seq(5, i => C(x-18+i*9,y-1,3.6,"#7fa870",.3)+C(x-19+i*9,y-2,1.2,["#d4574e","#fffaf0","#e2b84c"][i%3],0))).join("")+tree(G,92,62,8)+tree(G,328,62,8)+tree(G,92,124,8)+tree(G,328,124,8);
  s += [150,270].map(x => C(x,93,8,"mb",.8)+C(x,93,5.6,"wt",.4)+C(x,93,1.4,"#fffaf0",.3)).join("");
  s += L("M75 48H345V138H75Z",3.4,"#d9c7a4")+[75,120,165,210,255,300,345].map(x => colD(G,x,48,4.6)+colD(G,x,138,4.6)).join("")+colD(G,75,93,4.6)+colD(G,345,93,4.6);
  /* triclinium */
  s += room(40,168,120,62,"#ecd3c4")+checks(74,194,52,31,5,"#fffaf0","#c9b0b8")+R(46,174,24,50,"#b85a54",.8,3)+R(70,174,58,17,"#b85a54",.8,3)+R(130,174,24,50,"#b85a54",.8,3)+[[49,177,6,12],[49,193,6,12],[49,208,6,12],[145,177,6,12],[145,193,6,12],[145,208,6,12],[74,176,12,5],[92,176,12,5],[110,176,12,5]].map(a => R(...a,"#f3d9a0",.4,2)).join("")+C(100,214,8,"#b98a5c",.8)+C(97,212,2.2,"#fffaf0",.3)+C(103,216,2.2,"#8a3b34",.3);
  /* tablinum */
  s += room(160,168,100,62,"#e9dcc2")+checks(172,176,76,46,7.7,"#fffaf0","#6d6170")+R(172,176,76,46,"none",1.4)+R(190,184,40,8,"#8a6248",.7,1)+C(210,179,3.4,"#b85a54",.5);
  /* culina */
  s += room(260,168,120,62,"#ddc7a6")+R(266,173,64,14,"#b98f74",.8)+[276,292,308].map(x => C(x,180,4.6,"#5d4a44",.5)+C(x,180,2.6,"#e58a3c",0)).join("")+R(342,176,30,16,"#c9a37a",.7,1)+[[349,184],[358,182],[366,185]].map(([x,y]) => C(x,y,3,"#c96f4e",.4)).join("")+[[270,222],[280,223],[368,221],[358,223],[290,222]].map(([x,y]) => E(x,y,4,3.2,"#c98866",.5)).join("");
  /* atrium */
  s += room(120,230,180,160,"#f6ecd6")+checks(130,240,160,140,10,"#f6ecd6","#ebdcc0")+R(128,238,164,144,"none",.9)+L("M131 241H289V379H131Z",2.4,"#6d6170",.8);
  s += R(168,281,84,60,"mb",.9)+R(175,288,70,46,"wt",.9)+L("M184 298Q192 295 200 298M214 306Q222 303 230 306M182 322Q190 319 198 322M220 326Q228 323 236 326",1,"#e8f5fb")+[[168,281],[252,281],[168,341],[252,341]].map(([x,y]) => colD(G,x,y,5)).join("")+R(134,360,16,22,"#e2c9a0",.7)+P("M132 360H152L142 350Z","#c96f4e",.7)+R(276,240,14,24,"#c9a37a",.7);
  /* cubicula */
  [0,1,2].forEach(i => { const y = 230+i*53.3; s += room(40,y,80,53.4,"#e8dcc6")+room(300,y,80,53.4,"#e8dcc6")+[[46,1],[334,-1]].map(([x,d]) => R(x,y+7,40,18,["#8fb0c9","#c9a0a8","#a9c08d"][(i+(d > 0 ? 0 : 1))%3],.7,2)+R(d > 0 ? x+1.5 : x+29,y+9,9.5,14,"#fffaf0",.5,2)).join("")+R(48,y+37,13,9,"#b98a5c",.5)+R(357,y+37,13,9,"#b98a5c",.5); });
  /* fauces eta dendak */
  s += room(170,390,80,72,"#efdfbf")+G.clip(rp(176,396,68,60),L(seq(16, i => `M${168+i*6} 396l-20 60M${148+i*6} 396l20 60`),.5,"#a98f6a"))+R(176,396,68,60,"none",.7);
  s += room(40,390,130,72,"#e6d3b2")+room(250,390,130,72,"#e6d3b2")+[[46,1],[254,1]].map(([x]) => R(x+4,440,74,14,"#c98866",.8)+seq(4, i => C(x+15+i*17,447,5,"#7d4a38",.6)+C(x+15+i*17,447,3,pick(G,["#e2b84c","#8a3b34","#a9c08d"]),0))).join("")+R(48,396,44,8,"#a9825f",.6)+seq(5, i => E(53+i*8.6,400,3,2.8,"#d7a184",.4))+R(324,396,48,8,"#a9825f",.6)+seq(5, i => E(330+i*9,400,3,2.8,"#d7a184",.4))+[[352,420],[362,428],[350,432]].map(([x,y]) => C(x,y,5.4,"#c98866",.6)+C(x,y,2.6,"#7d4a38",0)).join("");
  /* ateak */
  const door = (x,y,w,h) => R(x,y,w,h,"#f0e1bd",0);
  s += [[172,227.2,76,5.6],[172,165.2,76,5.6],[182,387.2,56,5.6],[190,459,40,6],[117.2,262,5.6,16],[117.2,315,5.6,16],[117.2,368,5.6,14],[297.2,262,5.6,16],[297.2,315,5.6,16],[297.2,368,5.6,14],[92,165.2,20,5.6],[340,165.2,18,5.6],[128,459,36,6],[336,459,38,6]].map(a => door(...a)).join("")+R(190,462,40,3,"#8a6248",.5);
  return s;
});

/* ===== theatrum ===== */
F.th = () => fig("15 35 430 325", G => {
  const {R,P,L,C} = G, X = 230, Y = 250, arc = r => `M${n1(X-r)} ${Y}A${r} ${r} 0 0 1 ${n1(X+r)} ${Y}`, hf = (r,f,w = .9) => P(arc(r)+"Z",f,w), at = (a,r) => [n1(X+r*Math.cos(a*Math.PI/180)),n1(Y-r*Math.sin(a*Math.PI/180))];
  let s = R(15,35,430,325,"gn",0)+`<path d="${arc(206)}V350H60V250Z" fill="#4a3f46" opacity=".16" transform="translate(4 5)"/>`;
  s += hf(205,"#c9b28a",1.2)+seq(31, i => { const [x,y] = at(3+i*5.8,200.5); return C(x,y,2.5,"#5d5057",.3); });
  [[196,157,"#efe2c6"],[147,112,"#f5ead2"],[102,64,"#fbf3e0"]].forEach(([a,b,f],k) => { s += hf(a,f)+L(seq(Math.floor((a-b)/5.6), i => arc(n1(a-(i+1)*5.6))),.55,"#a8906a")+hf(b,"#d3bd94")+L(arc(b-4),.5,"#8d7b56"); s += seq(k === 0 ? 150 : k === 1 ? 110 : 60, () => { const r0 = b+4+Math.floor(G.rnd()*((a-b-6)/5.6))*5.6, [x,y] = at(4+G.rnd()*172,r0); return C(x,y,1.5,pick(G,k === 0 ? ["#8a7a5c","#6d5b63","#a98a6a"] : k === 1 ? ["#fffaf0","#fffaf0","#c9a0a8","#8a5a6e"] : ["#fffaf0","#a54a63","#fffaf0"]),.25); }); });
  s += [18,45,72,108,135,162].map(a => { const [x,y] = at(a,196), [u,v] = at(a,62); return L(`M${x} ${y}L${u} ${v}`,5.5,"#8d7b56")+L(`M${x} ${y}L${u} ${v}`,4,"#fffaf0")+`<path d="M${x} ${y}L${u} ${v}" stroke="#a8906a" stroke-width="4" stroke-dasharray=".7 2.6" fill="none"/>`; }).join("");
  s += [31,58,90,122,149].map(a => { const [x,y] = at(a,152); return `<rect x="-5" y="-4" width="10" height="8" rx="1" fill="#5d5057" transform="translate(${x} ${y}) rotate(${90-a})"/>`; }).join("");
  /* orchestra */
  s += hf(60,"mb",1)+hf(50,"#e6c9b8",.6)+G.clip(arc(50)+"Z",seq(10, i => seq(6, j => P(`M${180+i*10+(j%2 ? 5 : 0)} ${200+j*9}l5 -4.5l5 4.5l-5 4.5Z`,(i+j)%2 ? "#a9654a" : "#8fb48a",.2))))+seq(9, i => { const [x,y] = at(12+i*19.5,55); return C(x,y,2.6,"#fffaf0",.6); });
  /* agertokia */
  s += SH(G,rp(60,250,340,95))+R(60,250,50,95,"st",1)+R(350,250,50,95,"st",1)+R(110,250,240,35,"#c99c6c",1)+L(seq(6, i => `M110 ${255+i*5.4}H350`)+seq(12, i => `M${120+i*20} ${255+(i%5)*5.4}v5.4`),.6,"#8a6248")+R(110,250,240,3.5,"mb",.6);
  s += R(110,285,240,18,"#8d7b66",.9)+[150,230,310].map((x,i) => P(`M${x-(i === 1 ? 19 : 14)} 285Q${x} ${i === 1 ? 306 : 301} ${x+(i === 1 ? 19 : 14)} 285Z`,"#c99c6c",.8)+R(x-4,i === 1 ? 294 : 292,8,i === 1 ? 9 : 11,"#f0e1bd",.4)).join("")+[116,128,172,184,196,205,255,264,276,288,332,344].map(x => colD(G,x,287,3.5)).join("");
  s += R(110,303,240,42,"st",1)+L("M190 303V345M270 303V345",2.6,"#8d7b66")+[150,230,310].map(x => R(x-6,342.5,12,4,"#5d5057",0)).join("")+[[64,256,42,40],[354,256,42,40],[64,302,42,38],[354,302,42,38]].map(a => R(...a,"#f0e4cb",.6)).join("")+R(106.5,262,6,12,"#f0e1bd",0)+R(347.5,262,6,12,"#f0e1bd",0);
  s += [[128,316,"#a54a63"],[136,328,"#e2b84c"],[212,318,"#6a54a3"],[300,330,"#a54a63"]].map(([x,y,c]) => C(x,y,4.4,"#fffaf0",.7)+L(`M${x-2} ${y-1}h.1M${x+2} ${y-1}h.1M${x-2} ${y+1.6}q2 1.6 4 0`,1,c)).join("")+man(G,205,280,17,"#a54a63")+man(G,268,278,17,"#5f7f9a")+man(G,290,281,15,"#8a6f4a");
  return s+tree(G,40,60,11)+tree(G,60,82,8)+tree(G,424,62,12)+tree(G,402,84,7)+tree(G,30,330,10)+tree(G,428,326,10);
});

/* ===== circus ===== */
F.cr = () => fig("15 0 405 180", G => {
  const {R,P,L,C} = G, trk = q => `M45 ${10+q}H330A${80-q} ${80-q} 0 0 1 330 ${170-q}H45Z`; let s = R(15,0,405,180,"gn",0)+SH(G,trk(0));
  s += P(trk(0),"#c9b28a",1)+P(trk(3),"#efe2c6",.6)+[7,11,15,19].map(q => P(trk(q),q%8 === 3 ? "#f5ead2" : "#fbf3e0",.5,"#a8906a")).join("");
  const inn = [[330,146],[330,34]]; s += seq(260, () => { const k = G.rnd(), q = [5,9,13,17,21][Math.floor(G.rnd()*5)]; let x, y; if(k < .37) x = 50+G.rnd()*280, y = 10+q; else if(k < .74) x = 50+G.rnd()*280, y = 170-q; else { const a = (G.rnd()-.5)*Math.PI; x = 330+(80-q)*Math.cos(a); y = 90+(80-q)*Math.sin(a); } return C(x,y,1.3,pick(G,["#a54a63","#5f7f9a","#6f9a68","#fffaf0","#8a7a5c"]),.2); });
  s += P("M45 34H330A56 56 0 0 1 330 146H45Z","sd",1)+L("M60 44H328A46 46 0 0 1 328 136H60M64 54H326A36 36 0 0 1 326 126H64M66 62H322A28 28 0 0 1 322 118H66",1.6,"#d6b878",.6);
  /* carceres */
  s += R(24,30,21,120,"#c98866",1)+seq(8, i => R(27,34+i*14.2,15,10.6,"#6b4438",.5)+R(42,34+i*14.2,3,10.6,["#b9493c","#4f7ba3","#5f8f5a","#fffaf0"][i%4],.4));
  /* spina */
  s += SH(G,"M122 81H298A9 9 0 0 1 298 99H122A9 9 0 0 1 122 81Z")+R(113,81,194,18,"mb",1,9)+[[126,60],[214,22],[250,48]].map(([x,w]) => R(x,85,w,10,"wt",.6,3)).join("")+R(236,86,8,8,"#c9785a",.9)+L("M236 86L244 94M244 86L236 94",.7)+[[104,90],[316,90]].map(([x,y]) => C(x,y,8.6,"mb",.9)+[[0,-3.6],[-3.2,2.4],[3.2,2.4]].map(([a,b]) => C(x+a,y+b,2.7,"#e2b84c",.6)).join("")).join("")+seq(7, i => C(256+i*6,83.4,1.5,"#e9e2d2",.4));
  s += L("M250 99V146",3.4,"#fffaf0")+L("M250 99V146",.5,"#c9b28a");
  s += R(386,74,24,32,"#c9b28a",1)+R(386,82,24,16,"#5d5057",.6)+R(384,72,28,4,"mb",.6)+R(384,104,28,4,"mb",.6);
  /* gurdiak */
  const q4 = (x,y,d,c,r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${d} 1)">`+`<ellipse cx="3" cy="3" rx="19" ry="7" fill="#4a3f46" opacity=".16"/>`+[-6,-2,2,6].map((v,i) => G.E(10-Math.abs(v)*.2,v,6.4,1.55,["#8a5a3a","#fffaf0","#5d4337","#b98a5c"][i],.4)+G.E(17-Math.abs(v)*.2,v,1.9,1,["#8a5a3a","#fffaf0","#5d4337","#b98a5c"][i],.3)).join("")+L("M3 -5L-7 -2M3 5L-7 2",.5)+G.R(-13,-4.5,7,9,c,.6,2)+L("M-11 -6.4H-7.5M-11 6.4H-7.5",1.7,"#5d4337")+G.C(-9.6,0,2.4,"#e9c39c",.4)+"</g>";
  s += q4(120,48,-1,"#b9493c")+q4(214,68,-1,"#4f7ba3")+q4(212,128,1,"#5f8f5a")+q4(357,68,-1,"#fffaf0",52);
  s += L("M92 118H146",2,ACC)+arrow(G,148,118,0)+L("M302 52H250",2,ACC)+arrow(G,248,52,Math.PI);
  return s;
});

/* ===== forum ===== */
F.fo = () => fig("0 8 440 222", G => {
  const {R,P,L,C,E} = G; let s = R(0,8,440,222,"#e9dcc0",0)+seq(90, () => R(G.rnd()*440,8+G.rnd()*222,6+G.rnd()*8,3+G.rnd()*3,"#ddcca8",0,1));
  /* muinoak */
  s += P("M0 8H32Q54 60 42 120T36 230H0Z","gn",.8)+P("M0 8H18Q36 60 27 120T22 230H0Z","g3",.5)+P("M300 230Q350 206 440 210V230Z","gn",.8);
  s += tree(G,30,28,6)+tree(G,42,214,6)+tree(G,34,196,5)+tree(G,300,226,5)+tree(G,426,220,7)+tree(G,412,60,7)+tree(G,426,74,6)+tree(G,398,72,5)+tree(G,430,44,6);
  /* Via Sacra */
  s += L("M430 138L406 134L352 152L286 155H108L62 148L42 138",13,"#9d92a2")+L("M430 138L406 134L352 152L286 155H108L62 148L42 138",11.4,"#cdc3cf")+`<path d="M430 138L406 134L352 152L286 155H108L62 148L42 138" fill="none" stroke="#a79bac" stroke-width="11" stroke-dasharray="1 5"/>`;
  /* plaza */
  s += R(108,98,178,50,"#f8efda",1)+L(seq(17, i => `M${118.5+i*10.5} 98V148`)+seq(4, i => `M108 ${108+i*10}H286`),.45,"#c9b28a")+[[150,110],[200,134],[246,112]].map(([x,y]) => R(x-5,y-4,10,8,"mb",.7)+C(x,y,2.4,"#b07f42",.5)).join("")+seq(7, i => colD(G,130+i*24,146,2.6))+ppl(G,34,112,100,170,44);
  /* tenplua: aurrealdea f */
  const tmp = (x,y,w,h,f) => { const H = f === "l" || f === "r", c = H ? h : w, n = Math.max(3,Math.round(c/7)); let z = SH(G,rp(x,y,w,h))+R(x,y,w,h,"mb",.9);
    const t = 9; if(f === "t") z += roof(G,x+2,y+t+3,w-4,h-t-5,"v",0)+L(`M${x} ${y+2.4}h${w}M${x} ${y+4.8}h${w}`,.5)+seq(n, i => colD(G,x+4+i*(w-8)/(n-1),y+t,1.9));
    if(f === "l") z += roof(G,x+t+3,y+2,w-t-5,h-4,"h",0)+L(`M${x+2.4} ${y}v${h}M${x+4.8} ${y}v${h}`,.5)+seq(n, i => colD(G,x+t,y+4+i*(h-8)/(n-1),1.9)); 
    if(f === "r") z += roof(G,x+2,y+2,w-t-5,h-4,"h",0)+L(`M${x+w-2.4} ${y}v${h}M${x+w-4.8} ${y}v${h}`,.5)+seq(n, i => colD(G,x+w-t,y+4+i*(h-8)/(n-1),1.9)); return z; };
  const bas = (x,y,w,h,b) => SH(G,rp(x,y,w,h))+R(x,y,w,h,"mb",.9)+R(x+2,y+2,w-4,h-4,"#dba083",.6)+L(seq(Math.round(w/4), i => `M${x+4+i*4} ${y+2}v${h-4}`),.4,"#7f3d2a",.5)+roof(G,x+12,y+h*.27,w-24,h*.46,"h",0)+seq(Math.round(w/7), i => R(x+3+i*7,b ? y+h-3 : y-0,4,3,"#5d5057",0));
  s += roof(G,108,22,36,36,"v")+R(120,55,12,4,"#5d5057",.4)+R(106,57,40,3,"mb",.5);
  s += [15,11.5,8,4.5].map((r,i) => C(126,77,r,["#d9c7a4","#e9dcc0","#f5ead2","#fffaf0"][i],.6)).join("")+ppl(G,8,117,70,18,14);
  s += bas(158,46,114,40,1)+bas(106,170,118,44,0)+tmp(238,170,38,44,"t")+tmp(48,164,36,32,"r")+tmp(290,104,26,36,"l");
  /* rostra */
  s += SH(G,rp(84,110,18,38))+R(84,110,18,38,"mb",.9)+L(seq(6, i => `M84 ${115+i*6}h18`),.4)+seq(5, i => P(`M102 ${113+i*7}l6 1.8l-6 1.8Z`,"#b07f42",.5))+man(G,96,126,9,"#a54a63");
  /* arkuak */
  const arc = (x,y,w,h) => SH(G,rp(x,y,w,h))+R(x,y,w,h,"mb",1)+R(x+2.5,y+2.5,w-5,h-5,"#f0e4cb",.5);
  s += arc(74,83,28,18)+L("M83 83V101M93 83V101",1.4,"#8d7b66")+arc(402,120,24,28)+R(407,130,14,8,"#b07f42",.5);
  /* Vesta */
  s += `<circle cx="309" cy="184" r="16" fill="#4a3f46" opacity=".16"/>`+C(306,180,16,"mb",.9)+seq(12, i => colD(G,306+13*Math.cos(i*Math.PI/6),180+13*Math.sin(i*Math.PI/6),1.7))+C(306,180,10,"#c9785a",.7)+L(seq(12, i => `M306 180L${n1(306+10*Math.cos(i*Math.PI/6))} ${n1(180+10*Math.sin(i*Math.PI/6))}`),.5,"#7f3d2a");
  /* Vestalen etxea */
  s += SH(G,rp(330,166,62,30))+R(330,166,62,30,"#c9785a",.9)+L(seq(15, i => `M${334+i*4} 166v7M${334+i*4} 189v7`),.4,"#7f3d2a")+R(338,173,46,16,"#b9d3a4",.7)+R(348,178,10,6,"wt",.5)+R(364,178,10,6,"wt",.5);
  return s+ppl(G,12,300,146,90,8)+ppl(G,8,60,146,40,6);
});

/* ===== castra ===== */
F.lg = () => fig("28 4 384 322", G => {
  const {R,P,L,C} = G; let s = R(28,4,384,322,"gn",0)+seq(40, () => C(30+G.rnd()*380,6+G.rnd()*318,1.4,"#8fb07a",0));
  s += R(32,8,376,314,"#8a7a5c",.8,34)+R(36,12,368,306,"#a8946c",.6,31)+R(41,17,358,296,"#c9b98f",.5,28);
  s += R(46,22,348,286,"#8d7b66",1.1,25)+`<rect x="49.5" y="25.5" width="341" height="279" rx="22" fill="none" stroke="#efe2c6" stroke-width="5" stroke-dasharray="7 3.6"/>`+R(56,32,328,266,"#d9c79f",.9,17)+R(61,37,318,256,"#efe3c4",.6,14);
  s += [[96,27],[158,27],[282,27],[344,27],[96,303],[158,303],[282,303],[344,303],[51,78],[51,196],[51,262],[389,78],[389,196],[389,262]].map(([x,y]) => SH(G,rp(x-7,y-6,14,12))+R(x-7,y-6,14,12,"#e4d3b1",.9)+R(x-4,y-3.4,8,6.8,"#b39c74",.4)).join("");
  s += R(62,129,316,22,"#e2cfa0",.5)+R(209,38,22,92,"#e2cfa0",.5)+R(209,222,22,70,"#e2cfa0",.5)+L("M64 136H376M64 144H376M216 40V128M224 40V128M216 224V290M224 224V290",.8,"#c4ab74",.8);
  [46,64,82,100,238,256,274].forEach(y => [76,246].forEach(x => { s += roof(G,x,y,118,11,"h")+R(x === 76 ? x+104 : x,y-1,14,13,"#e9b795",.7); }));
  /* principia */
  s += SH(G,rp(180,160,80,60))+R(180,160,80,60,"#c9785a",1)+L(seq(19, i => `M${184+i*4} 160v8`)+seq(6, i => `M180 ${172+i*4}h8M252 ${172+i*4}h8`),.4,"#7f3d2a")+R(188,168,64,24,"#f8efda",.7)+seq(8, i => colD(G,191+i*8.3,170,1.6)+colD(G,191+i*8.3,190,1.6))+roof(G,182,198,76,20,"h",0)+R(211,212,18,9,"mb",.7)+P("M220 206l-5 4.4l3.4 -.6L220 214l1.6 -4.2l3.4 .6Z","#e2b84c",.5);
  /* praetorium eta valetudinarium */
  const crt = (x,y,g) => SH(G,rp(x,y,56,60))+R(x,y,56,60,"#c9785a",1)+L(seq(13, i => `M${x+4+i*4} ${y}v12M${x+4+i*4} ${y+48}v12`)+seq(8, i => `M${x} ${y+16+i*4}h13M${x+43} ${y+16+i*4}h13`),.4,"#7f3d2a")+R(x+13,y+12,30,36,g ? "#b9d3a4" : "#f8efda",.7)+(g ? R(x+23,y+34,10,8,"wt",.5)+tree(G,x+19,y+18,3.4)+tree(G,x+37,y+18,3.4) : R(x+18,y+38,8,4,"#fffaf0",.5)+R(x+30,y+38,8,4,"#fffaf0",.5))+seq(4, i => colD(G,x+15+i*8.6,y+13.5,1.4)+colD(G,x+15+i*8.6,y+46.5,1.4));
  s += crt(272,160,1)+crt(112,160,0);
  s += SH(G,rp(70,166,30,48))+roof(G,70,164,13,52,"v")+roof(G,87,164,13,52,"v")+roof(G,340,164,13,52,"v")+roof(G,357,164,13,52,"v");
  /* ateak */
  const gate = (x,y,v) => v ? R(x-13,y-7,26,14,"#d9c79f",.8)+[-15,15].map(d => SH(G,rp(x-13,y+d-7,26,14))+R(x-13,y+d-7,26,14,"#efe2c6",1)+R(x-9,y+d-4,18,8,"#b39c74",.4)).join("") : R(x-7,y-13,14,26,"#d9c79f",.8)+[-17,17].map(d => SH(G,rp(x+d-7,y-13,14,26))+R(x+d-7,y-13,14,26,"#efe2c6",1)+R(x+d-4,y-9,8,18,"#b39c74",.4)).join("");
  s += gate(220,25,0)+gate(220,305,0)+gate(48,140,1)+gate(392,140,1)+ppl(G,16,212,42,16,84)+ppl(G,22,130,132,230,16);
  s += seq(4, r => seq(5, i => C(150+i*3.4+(r > 1 ? 118 : 0),226+(r%2)*3.6,1.2,"#b9493c",.25)));
  return s;
});

/* ===== lararium (argazkia) ===== */
K.PH("rg","0 0 440 350",["bizimodua"], K.IM("l-lar",0,0,440,350,"bizimodua")+K.LD(225,124,225,150)+K.LD(150,124,150,152)+K.LD(288,124,288,152)+K.LD(340,322,309,298)+K.LD(222,332,222,306)
  +'<circle class="pin" cx="288" cy="122" r="10"/><text class="num" x="288" y="126.3" text-anchor="middle">2</text>');

/* ===== ikonoak (48 x 48) ===== */
const ic = b => `<svg class="ico" viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${b}</svg>`;
const w = 'fill="#fffaf0"', g = 'fill="#e9c46a"', a = 'fill="#c9788c"', b = 'fill="#a9cbe3"', v = 'fill="#a9cba0"', p = 'fill="#c4b5e3"';
LATINA.icon = {
  gramatika:ic(`<rect x="5" y="9" width="17" height="28" rx="2" ${g}/><rect x="22" y="9" width="17" height="28" rx="2" ${g}/><rect x="8.5" y="13" width="10" height="20" ${w}/><rect x="25.5" y="13" width="10" height="20" ${w}/><path d="M11 18h5M11 22.500h5M11 27h3M28 18h5M28 22.500h5"/><path d="M44 21L33 41l-1 3 2.600-1.800L45.500 22Z" ${a}/>`),
  ariketak:ic(`<rect x="9" y="7" width="30" height="35" rx="3" ${w}/><path d="M18 4h12v6H18z" ${g}/><path d="M14 18l2.500 2.500 4-5M14 27l2.500 2.500 4-5M14 36l2.500 2.500 4-5" stroke="#2d7350" stroke-width="2.400"/><path d="M25 19h9M25 28h9M25 37h6"/>`),
  itzulpena:ic(`<path d="M11 10h26v28H11z" ${w}/><rect x="7" y="6" width="5" height="36" rx="2.500" ${g}/><rect x="36" y="6" width="5" height="36" rx="2.500" ${g}/><path d="M16 17h9M16 22h16M16 27h12M16 32h14"/>`),
  hiztegia:ic(`<path d="M24 13Q16 8 5 10v27q11-2 19 3 8-5 19-3V10q-11-2-19 3Z" ${w}/><path d="M24 13v27"/><path d="M10 17q5-.500 9 1.500M10 23q5-.500 9 1.500M29 18.500q4-2 9-1.500M29 24.500q4-2 9-1.500"/><path d="M32 9v11l3-2.500 3 2.500V9.500Q35 9 32 9Z" ${a}/>`),
  mitologia:ic(`<path d="M13 7Q4 20 12 32q4 7 12 7t12-7q8-12-1-25-2 1-2 4 5 10-1 18-3 4-8 4t-8-4q-6-8-1-18 0-3-2-4Z" ${g}/><path d="M12 14h24" stroke-width="2.600"/><path d="M19 14v18M24 14v19M29 14v18" stroke-width="1.300"/><path d="M18 39h12v4H18z" ${a}/>`),
  bilbo:ic(`<path d="M5 17L20 8l15 9Z" ${a}/><path d="M7 17h26v4H7zM6 37h22v4H6z" ${w}/><path d="M9 21h4v16H9zM17 21h4v16h-4z" ${w}/><circle cx="32" cy="29" r="8.500" ${b}/><path d="M38.500 35.500L45 42" stroke-width="3.600"/><path d="M28 28q1-3.500 4-4"/>`),
  latinismoak:ic(`<path d="M8 8h32q3 0 3 3v19q0 3-3 3H23l-9 9v-9H8q-3 0-3-3V11q0-3 3-3Z" ${w}/><text x="24" y="26" text-anchor="middle" style="font:italic 700 14px Georgia,serif;fill:#a54a63;stroke:none">etc.</text>`),
  fonetika:ic(`<circle cx="18" cy="25" r="13" ${b}/><text x="18" y="31" text-anchor="middle" style="font:700 19px Georgia,serif;fill:currentColor;stroke:none">ā</text><path d="M34 17q5 8 0 16M39 12q8 13 0 26" stroke="#a54a63" stroke-width="2.400"/>`),
  ebau:ic(`<path d="M10 5h20l8 8v30H10z" ${w}/><path d="M30 5v8h8"/><path d="M15 17h12M15 22h17M15 27h10"/><circle cx="31" cy="34" r="5.500" ${g}/><path d="M28 39l-1 6 4-2 4 2-1-6" ${a}/>`),
  literatura:ic(`<path d="M9 9q15-5 30 0 2 16-3 24-5 8-12 8t-12-8Q7 25 9 9Z" ${w}/><path d="M14 19q3-3.500 6.500 0M27.500 19q3.500-3.500 6.500 0" stroke-width="2.400"/><path d="M14 26q10 3 20 0-1 9-10 9t-10-9Z" ${a}/><path d="M24 20v4"/><path d="M9 11q4 2 7-1 4 3 8 0 4 3 8 0 3 3 7 1" ${g}/>`),
  historia:ic(`<path d="M5 17L24 6l19 11Z" ${a}/><path d="M7 17h34v4H7zM6 37h36v5H6z" ${w}/><path d="M10 21h5v16h-5zM21.500 21h5v16h-5zM33 21h5v16h-5z" ${g}/>`),
  artea:ic(`<path d="M18 6h12v3l-2 2v4q9 4 9 13 0 9-9 13H20q-9-4-9-13 0-9 9-13v-4l-2-2Z" fill="#d98f6c"/><path d="M20 13Q9 12 11 22M28 13q11-1 9 9"/><path d="M12 26h24M12 31h24" /><path d="M13 28.500l2-1.500 2.500 3 2.500-3 2.500 3 2.500-3 2.500 3 2.500-3 2.500 3 2-1.500" stroke-width="1.300"/><path d="M19 41h10v2.500H19z" ${w}/>`),
  mark:`<svg class="mk" viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" rx="11" fill="#a54a63"/><path d="M8 40V23a16 16 0 0 1 32 0v17h-7V23a9 9 0 0 0-18 0v17Z" fill="#fdf3df"/><path d="M22.600 22h2.800L31 40H17Z" fill="#e9c46a"/><path d="M24 25v2.500M24 30v3M24 35.500v3.500" stroke="#a54a63" stroke-width="1.500"/></svg>`
};
for(const k in LATINA.icon) LATINA.icon[k] = LATINA.icon[k].replace(/(\.\d)00\b/g,"$1");
})();
