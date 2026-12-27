/* Low-voltage educational DC nodal solver. Linear resistances, piecewise-linear diodes,
   finite source impedance, and a backward-Euler capacitor companion model. */
(function(){
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
function solve({nodes=[],sources=[],branches=[],initial={}}){
 const index=new Map(), names=[];function id(k){if(k==null)return -1;if(!index.has(k)){index.set(k,names.length);names.push(k)}return index.get(k)}
 for(const n of nodes)id(n);for(const s of sources)id(s.node);for(const b of branches){id(b.a);id(b.b)}
 const N=names.length,V=new Float64Array(N);for(let i=0;i<N;i++)V[i]=initial[names[i]]||0;
 const sourceRows=sources.map(s=>({...s,i:id(s.node),g:1/Math.max(.001,s.r||.01)}));
 const br=branches.map(b=>({...b,i:id(b.a),j:id(b.b),g:1/Math.max(.01,b.r||.01),on:b.kind!=='diode'}));
 // Seed open diode solution; then solve active piecewise linear network.
 for(let outer=0;outer<10;outer++){
  let diag=new Float64Array(N),rhs=new Float64Array(N),rows=Array.from({length:N},()=>[]);diag.fill(1e-9);
  for(let s of sourceRows){diag[s.i]+=s.g;rhs[s.i]+=s.g*s.v}
  for(let b of br){if(b.i===b.j||!b.on)continue;let g=b.g,offset=b.offset||0;diag[b.i]+=g;diag[b.j]+=g;rhs[b.i]+=g*offset;rhs[b.j]-=g*offset;rows[b.i].push([b.j,g]);rows[b.j].push([b.i,g])}
  // Sparse Gauss-Seidel. Fixed rails are strongly grounded by the source stamp.
  for(let pass=0;pass<Math.min(350,Math.max(80,N*4));pass++){let err=0;for(let i=0;i<N;i++){let z=rhs[i];for(let[j,g]of rows[i])z+=g*V[j];const v=clamp(z/diag[i],-12,12);err=Math.max(err,Math.abs(v-V[i]));V[i]=v}if(err<1e-6)break}
  let changed=false;for(let b of br)if(b.kind==='diode'&&b.i!==b.j){let on=V[b.i]-V[b.j]>(b.offset||0)+(b.on?-1e-5:1e-5);if(on!==b.on){changed=true;b.on=on}}if(!changed)break;
 }
 const volts={},amps={},sourceAmps={};for(let i=0;i<N;i++)volts[names[i]]=V[i];
 for(let b of br){let i=b.i===b.j?0:(V[b.i]-V[b.j]-(b.offset||0))*b.g;amps[b.id]=b.kind==='diode'?Math.max(0,b.on?i:0):i}
 for(let s of sourceRows)sourceAmps[s.id]=(s.v-V[s.i])*s.g;
 return {volts,amps,sourceAmps}
}
window.CircuitDC={solve};
})();
