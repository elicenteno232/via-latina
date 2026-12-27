/* Erantzun zuzenaren tokia ez da asmatu behar: serie hauetan ordena irregularra da.
   ORD.o: aukeren ordena aldatu; ORD.q: aukera finkoak dituzten serieetan, galderen ordena. */
{
const A = LATINA.ariketak;
const o = "e2 iz1 iz2 pn2 vb1 bz2 bz3 m1 eh2 gz2 gz3 pz1 pz2 pz4 pz5 em2 hk1 hk2 hk3 gk1 gk2 hs3 vi1 vi2 eg2 eg4 eg5 ik1 fo1 eb2 eb3 hx3 lx4 fx6 bg1".split(" ");
const q = {ks1:[1,0,2,3,4,6,5,8,7,9], gd1:[0,3,1,2,5,4,6,8,7,9,11,10], eh3:[1,0,2,5,3,4,7,6], ar1:[0,1,3,2,5,4,7,6,8,9], lg5:[0,2,1,3,4,5,7,6], my4:[1,0,2,3,5,4,6,9,8,7]};
const POS = [1,0,2,2,1,0,0,2,1,1,2,0,1,2,2,0,1,0,2,0,0,1,2,1];
o.forEach((k,n) => A[k] = A[k].map((it,i) => {
  const m = it.o.length, to = m === 4 ? [2,0,3,1,1,3,0,2,2,1][i % 10] : POS[(i + n*5) % POS.length] % m;
  const rest = it.o.filter((_,j) => j !== it.a);
  rest.splice(to, 0, it.o[it.a]);
  return Object.assign({}, it, {o:rest, a:to});
}));
Object.entries(q).forEach(([k,p]) => A[k] = p.map(i => A[k][i]));
}
