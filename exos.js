/* Exercices générés et banque d'exercices corrigés — fonctionne sans connexion ni IA */
(function(){
'use strict';
const rnd=Math.random;
const int=(a,b)=>a+Math.floor(rnd()*(b-a+1));
const nz=(a,b)=>{let x=0;while(x===0)x=int(a,b);return x};
const pick=a=>a[Math.floor(rnd()*a.length)];
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a||1};
/* fractions */
const F=(n,d=1)=>{if(d<0){n=-n;d=-d}const g=gcd(n,d);return{n:n/g,d:d/g}};
const fadd=(a,b)=>F(a.n*b.d+b.n*a.d,a.d*b.d),fsub=(a,b)=>F(a.n*b.d-b.n*a.d,a.d*b.d),fmul=(a,b)=>F(a.n*b.n,a.d*b.d),fdiv=(a,b)=>F(a.n*b.d,a.d*b.n);
const fv=f=>f.n/f.d;
const fs=f=>f.d===1?neg(f.n):neg(f.n)+'/'+f.d;
const neg=n=>(n<0?'−':'')+Math.abs(n);
const fsp=f=>f.n<0?'('+fs(f)+')':fs(f);
/* nombres */
const nf=(x,d=3)=>{const r=Math.round(x*10**d)/10**d;return (r<0?'−':'')+String(Math.abs(r)).replace('.',',')};
const sig=(x,s=3)=>{if(x===0)return'0';const e=Math.floor(Math.log10(Math.abs(x)));const r=Number((x/10**e).toPrecision(s))*10**e;return Math.abs(e)>4?sci(r,s):nf(r,Math.max(0,s-1-e))};
const SUP={'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','-':'⁻'};
const sup=n=>String(n).split('').map(c=>SUP[c]||c).join('');
const sci=(x,s=3)=>{const e=Math.floor(Math.log10(Math.abs(x)));let m=Number((x/10**e).toPrecision(s));let ee=e;if(Math.abs(m)>=10){m/=10;ee++}return nf(m,s-1)+' × 10'+sup(ee)};
/* polynômes et expressions */
const term=(c,v,first)=>{if(c===0)return'';const s=c<0?(first?'−':' − '):(first?'':' + ');const a=Math.abs(c);return s+(v&&a===1?'':a)+v};
const poly=cs=>{const vs=cs.length===3?['x²','x','']:['x',''];let o='';cs.forEach((c,i)=>{const t=term(c,vs[i],o==='');o+=t});return o||'0'};
const lin=(a,b)=>poly([a,b]);
const p=n=>n<0?'('+neg(n)+')':String(n);
/* lecture des réponses */
function parseNum(s){
  s=String(s||'').trim().replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+/g,m=>'^'+m.split('').map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)<0?'-':'⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)).join('')).replace(/\s/g,'').replace(/−/g,'-').replace(/,/g,'.').replace(/[×x*]10\^?\(?(-?\d+)\)?/i,'e$1').replace(/⁻/g,'-');
  if(!s)return NaN;
  const m=s.match(/^(-?[\d.]+(?:e[+-]?\d+)?)\/(-?[\d.]+)$/i);if(m)return parseFloat(m[1])/parseFloat(m[2]);
  return /^-?[\d.]+(e[+-]?\d+)?$/i.test(s)?parseFloat(s):NaN}
const close=(a,b,tol)=>{if(!isFinite(a))return false;if(b===0)return Math.abs(a)<1e-9;return Math.abs(a-b)/Math.abs(b)<=(tol||1e-6)};
const normTxt=s=>String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[35]['’′]/g,'').replace(/[^a-z0-9]/g,'');
function check(ex,ans){
  const c=ex.check;if(!c)return null;
  if(c.type==='qcm')return +ans===c.ok;
  if(c.type==='text'){const a=normTxt(ans[0]);return c.accept.some(x=>normTxt(x)===a||(c.fuzzy&&proche(sansArt(ans[0]),sansArt(x))))}
  if(c.type==='num')return close(parseNum(ans[0]),c.value,c.tol);
  if(c.type==='nums'){const v=ans.map(parseNum);
    if(c.unordered){const want=c.fields.map(f=>f.value);const used=new Set();return v.every(x=>{const i=want.findIndex((w,k)=>!used.has(k)&&close(x,w,c.tol));if(i<0)return false;used.add(i);return true})}
    return c.fields.every((f,i)=>close(v[i],f.value,c.tol))}
  return null}
/* tolérance de frappe pour les réponses écrites (articles, accents, petite faute) */
const sansArt=s=>normTxt(String(s||'').trim().replace(/^(le|la|les|l['’]|un|une|des|du|de la|de l['’]|de|d['’])\s*/i,''));
function lev(a,b){const m=a.length,n=b.length;let r=Array.from({length:n+1},(_,j)=>j);for(let i=1;i<=m;i++){const q=[i];for(let j=1;j<=n;j++)q[j]=Math.min(r[j]+1,q[j-1]+1,r[j-1]+(a[i-1]===b[j-1]?0:1));r=q}return r[n]}
const proche=(a,b)=>!!a&&(a===b||lev(a,b)<=(b.length>=10?2:b.length>=5?1:0));
const qcm=(choices,good)=>{const all=shuffle(choices);return{type:'qcm',choices:all,ok:all.indexOf(good)}};
const num=(value,tol,label,unit)=>({type:'num',value,tol,fields:[{label:label||'Réponse',unit}]});
const nums=(fields,tol,unordered)=>({type:'nums',fields,tol,unordered});
const L=a=>a.join('\n');
/* ================= MATHS ================= */
const G={};
G['maths-01']=[
 d=>{const a=nz(-5,5),b=int(-9,9),c=nz(-4,4),e=int(-9,9);let k=int(-4,4);
  // parfois on force une vraie solution
  if(rnd()<.5&&a!==c){const x=F(e-b,a-c);if(x.d===1&&Math.abs(x.n)<=6)k=x.n}
  const g=a*k+b,dd=c*k+e,ok=g===dd;
  return{enonce:`Le nombre ${k} est-il solution de l’équation ${lin(a,b)} = ${lin(c,e)} ?`,
   indice:'Remplace x par ce nombre dans chaque membre, puis compare les deux résultats.',
   correction:L([`Membre de gauche : ${a}×${p(k)} + ${p(b)} = ${g}`,`Membre de droite : ${c}×${p(k)} + ${p(e)} = ${dd}`,ok?`Les deux membres sont égaux, donc ${k} est solution.`:`${g} ≠ ${dd}, donc ${k} n’est pas solution.`]),
   check:qcm(['Oui','Non'],ok?'Oui':'Non')}},
 d=>{const a=nz(-5,5),b=int(-9,9),c=int(-10,10),k=int(-5,5),s=pick(['<','≤','>','≥']);const v=a*k+b;
  const ok={'<':v<c,'≤':v<=c,'>':v>c,'≥':v>=c}[s];
  return{enonce:`Le nombre ${k} est-il solution de l’inéquation ${lin(a,b)} ${s} ${c} ?`,
   indice:'Calcule le membre de gauche pour cette valeur de x, puis regarde si l’inégalité est vraie.',
   correction:L([`Pour x = ${k} : ${a}×${p(k)} + ${p(b)} = ${v}`,`${v} ${s} ${c} est ${ok?'vrai':'faux'}, donc ${k} ${ok?'est':'n’est pas'} solution.`]),
   check:qcm(['Oui','Non'],ok?'Oui':'Non')}},
 d=>{const items=[['2x + 3 = 7','Une équation du premier degré'],['x² − 4 = 0','Une équation du second degré'],['3x − 1 < 5','Une inéquation du premier degré'],['x² + x ≥ 2','Une inéquation du second degré'],['5x = 2x + 9','Une équation du premier degré']];
  const [e,g]=pick(items);
  return{enonce:`De quel type est : ${e} ?`,indice:'Regarde le symbole (= ou une inégalité) et la plus grande puissance de x.',
   correction:`${e} est ${g.toLowerCase()}. Le symbole = indique une équation, <, ≤, > ou ≥ une inéquation. Le degré est la plus grande puissance de x.`,
   check:qcm([g,...shuffle(['Une équation du premier degré','Une équation du second degré','Une inéquation du premier degré','Une équation produit','Une inéquation du second degré'].filter(x=>x!==g)).slice(0,3)],g)}}
];
G['maths-02']=[
 d=>{const op=d===0?pick(['+','−']):pick(['+','−','×','÷']);const den=d===0?[2,3,4,5,6]:[2,3,4,5,6,7,8,9,10,12];
  const a=F(nz(-9,9)*(d===0?1:1),pick(den)),b=F(nz(d===0?1:-9,9),pick(den));
  const A=a.d===1?F(a.n,pick([2,3,5])):a,B=b.d===1?F(b.n,pick([3,4,7])):b;
  const r={'+':fadd,'−':fsub,'×':fmul,'÷':fdiv}[op](A,B);
  let corr;
  if(op==='+'||op==='−'){const dd=A.d*B.d/gcd(A.d,B.d);corr=L([`On met au même dénominateur ${dd} :`,`${fs(A)} = ${A.n*dd/A.d}/${dd} et ${fs(B)} = ${B.n*dd/B.d}/${dd}`,`${fs(A)} ${op} ${fsp(B)} = (${A.n*dd/A.d} ${op==='+'?'+':'−'} ${p(B.n*dd/B.d)})/${dd} = ${(op==='+'?A.n*dd/A.d+B.n*dd/B.d:A.n*dd/A.d-B.n*dd/B.d)}/${dd}`,`Forme irréductible : ${fs(r)}`])}
  else if(op==='×')corr=L([`On multiplie les numérateurs entre eux et les dénominateurs entre eux :`,`${fs(A)} × ${fsp(B)} = (${A.n}×${p(B.n)})/(${A.d}×${B.d}) = ${A.n*B.n}/${A.d*B.d}`,`Forme irréductible : ${fs(r)}`]);
  else corr=L([`Diviser, c’est multiplier par l’inverse : ${fs(A)} ÷ ${fsp(B)} = ${fs(A)} × ${fsp(F(B.d,B.n))}`,`= ${A.n*B.d}/${A.d*B.n}`,`Forme irréductible : ${fs(r)}`]);
  return{enonce:`Calcule et donne le résultat sous forme de fraction irréductible :\n${fs(A)} ${op} ${fsp(B)}`,
   indice:op==='+'||op==='−'?'Commence par mettre les deux fractions au même dénominateur.':op==='×'?'Numérateur × numérateur, dénominateur × dénominateur, puis simplifie.':'Diviser par une fraction revient à multiplier par son inverse.',
   correction:corr,check:num(fv(r),1e-6,'Résultat (ex. 7/12)')}},
 d=>{const n=int(2,9),k=int(2,6),m=n*k,dd=pick([2,3,5,7])*k;const r=F(m,dd);
  return{enonce:`Simplifie la fraction ${m}/${dd} pour la rendre irréductible.`,indice:'Cherche le plus grand diviseur commun au numérateur et au dénominateur.',
   correction:L([`PGCD(${m} ; ${dd}) = ${gcd(m,dd)}`,`${m}/${dd} = (${m}÷${gcd(m,dd)})/(${dd}÷${gcd(m,dd)}) = ${fs(r)}`]),check:num(fv(r),1e-9,'Fraction irréductible')}},
 d=>{const a=F(int(1,5),pick([2,3,4])),b=F(int(1,5),pick([3,5,6])),c=F(int(1,4),pick([2,3,5]));
  const r=fadd(a,fmul(b,c));
  return{enonce:`Calcule en respectant les priorités :\n${fs(a)} + ${fs(b)} × ${fs(c)}`,indice:'La multiplication est prioritaire sur l’addition.',
   correction:L([`D’abord la multiplication : ${fs(b)} × ${fs(c)} = ${fs(fmul(b,c))}`,`Puis l’addition : ${fs(a)} + ${fs(fmul(b,c))} = ${fs(r)}`]),check:num(fv(r),1e-6,'Résultat')}}
];
G['maths-03']=[
 d=>{const a=d===0?1:nz(-3,3),b=nz(-7,7),c=d===0?1:nz(-3,3),e=nz(-7,7);const A=a*c,B=a*e+b*c,C=b*e;const m1=k=>k<0?`(${lin(k,0)})`:lin(k,0);
  return{enonce:`Développe et réduis : (${lin(a,b)})(${lin(c,e)})\nDonne les coefficients de la forme ax² + bx + c.`,indice:'Chaque terme de la première parenthèse multiplie chaque terme de la seconde (double distributivité).',
   correction:L([`(${lin(a,b)})(${lin(c,e)}) = ${m1(a)}×${m1(c)} + ${m1(a)}×${p(e)} + ${p(b)}×${m1(c)} + ${p(b)}×${p(e)}`,`= ${poly([A,0,0])}${term(a*e,'x')}${term(b*c,'x')}${term(C,'')}`,`= ${poly([A,B,C])}`]),
   check:nums([{label:'a (devant x²)',value:A},{label:'b (devant x)',value:B},{label:'c (constante)',value:C}],1e-9)}},
 d=>{const k=pick(['(a+b)²','(a−b)²','(a+b)(a−b)']);const m=d===0?1:int(1,4),b=int(1,9);let cs,form;
  if(k==='(a+b)²'){cs=[m*m,2*m*b,b*b];form='(a + b)² = a² + 2ab + b²'}else if(k==='(a−b)²'){cs=[m*m,-2*m*b,b*b];form='(a − b)² = a² − 2ab + b²'}else{cs=[m*m,0,-b*b];form='(a + b)(a − b) = a² − b²'}
  const ex=k==='(a+b)²'?`(${lin(m,b)})²`:k==='(a−b)²'?`(${lin(m,-b)})²`:`(${lin(m,b)})(${lin(m,-b)})`;
  return{enonce:`Développe avec une identité remarquable : ${ex}\nDonne les coefficients de ax² + bx + c.`,indice:`Utilise ${form}.`,
   correction:L([`On applique ${form} avec a = ${m===1?'x':m+'x'} et b = ${b}.`,`${ex} = ${poly(cs)}`]),
   check:nums([{label:'a',value:cs[0]},{label:'b',value:cs[1]},{label:'c',value:cs[2]}],1e-9)}},
 d=>{const a=nz(-4,4),b=int(-6,6),c=int(-9,9),x=nz(-4,4);const v=a*x*x+b*x+c;
  return{enonce:`Calcule la valeur de A = ${poly([a,b,c])} pour x = ${x}.`,indice:'Remplace x par sa valeur avec des parenthèses. Attention : (−2)² = 4.',
   correction:L([`A = ${a}×${p(x)}² ${b<0?'−':'+'} ${Math.abs(b)}×${p(x)} ${c<0?'−':'+'} ${Math.abs(c)}`,`= ${a}×${x*x} ${b*x<0?'−':'+'} ${Math.abs(b*x)} ${c<0?'−':'+'} ${Math.abs(c)}`,`= ${v}`]),check:num(v,1e-9,'A =')}},
 d=>{const k=int(2,6),b=int(1,9);const kind=pick(['diff','fac']);
  if(kind==='diff'){const good=`(x − ${b})(x + ${b})`;return{enonce:`Factorise : x² − ${b*b}`,indice:'Reconnais la forme a² − b².',correction:`x² − ${b*b} = x² − ${b}² = ${good} (identité a² − b² = (a − b)(a + b)).`,
   check:qcm([good,`(x − ${b})²`,`(x + ${b})²`,`x(x − ${b*b})`],good)}}
  const good=`${k}x(x ${b<0?'−':'+'} ${b})`;return{enonce:`Factorise : ${k}x² + ${k*b}x`,indice:'Cherche le facteur commun aux deux termes.',correction:`Le facteur commun est ${k}x : ${k}x² + ${k*b}x = ${k}x × x + ${k}x × ${b} = ${good}.`,
   check:qcm([good,`${k}(x² + ${b}x)`,`x(${k}x + ${b})`,`${k}x(x + ${k*b})`],good)}}
];
G['maths-04']=[
 d=>{const a=pick([2,3,5,7,10]),m=int(-5,8),n=int(-5,8),q=int(-4,6);const kind=d===0?pick([0,1]):pick([0,1,2,3]);
  let ex,e,corr;
  if(kind===0){ex=`${a}${sup(m)} × ${a}${sup(n)}`;e=m+n;corr=`aᵐ × aⁿ = aᵐ⁺ⁿ : ${m} + ${p(n)} = ${e}`}
  else if(kind===1){ex=`${a}${sup(m)} / ${a}${sup(n)}`;e=m-n;corr=`aᵐ / aⁿ = aᵐ⁻ⁿ : ${m} − ${p(n)} = ${e}`}
  else if(kind===2){const k=int(2,4);ex=`(${a}${sup(m)})${sup(k)}`;e=m*k;corr=`(aᵐ)ᵏ = aᵐˣᵏ : ${m} × ${k} = ${e}`}
  else{ex=`${a}${sup(m)} × ${a}${sup(n)} / ${a}${sup(q)}`;e=m+n-q;corr=`On ajoute les exposants du numérateur puis on soustrait celui du dénominateur : ${m} + ${p(n)} − ${p(q)} = ${e}`}
  return{enonce:`Écris sous la forme ${a}ⁿ : ${ex}\nQuelle est la valeur de n ?`,indice:'Règles : aᵐ × aⁿ = aᵐ⁺ⁿ ; aᵐ / aⁿ = aᵐ⁻ⁿ ; (aᵐ)ⁿ = aᵐˣⁿ.',correction:L([corr,`Donc ${ex} = ${a}${sup(e)}`]),check:num(e,1e-9,'n =')}},
 d=>{const m=int(11,99)/10;let e=0;while(e===0)e=d===0?int(-4,5):int(-9,9);const x=m*10**e;const s=e<0?x.toFixed(-e+1).replace(/0+$/,'').replace('.',','):String(Math.round(x)).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
  return{enonce:`Écris ${s} en notation scientifique a × 10ⁿ (avec 1 ≤ a < 10).`,indice:'Déplace la virgule pour avoir un seul chiffre non nul avant elle, et compte de combien de rangs tu l’as déplacée.',
   correction:L([`On place la virgule après le premier chiffre non nul : a = ${nf(m,1)}.`,`La virgule s’est déplacée de ${Math.abs(e)} rang${Math.abs(e)>1?'s':''} vers la ${e>=0?'gauche (grand nombre : n positif)':'droite (petit nombre : n négatif)'}.`,`${s} = ${nf(m,1)} × 10${sup(e)}`]),
   check:nums([{label:'a',value:m},{label:'n',value:e}],1e-9)}},
 d=>{const a=pick([2,3,4,5,10]),n=int(1,3);const r=F(1,a**n);
  return{enonce:`Calcule ${a}${sup(-n)} sous forme de fraction.`,indice:'a⁻ⁿ = 1 / aⁿ',correction:`${a}${sup(-n)} = 1 / ${a}${sup(n)} = ${fs(r)}`,check:num(fv(r),1e-9,'Résultat (ex. 1/8)')}},
 d=>{const a=int(2,9),b=int(2,9),e1=int(-3,5),e2=int(-5,3);const prod=a*b;const m=prod>=10?prod/10:prod,e=e1+e2+(prod>=10?1:0);
  return{enonce:`Calcule et donne le résultat en notation scientifique :\n(${a} × 10${sup(e1)}) × (${b} × 10${sup(e2)})`,indice:'Multiplie les nombres entre eux et les puissances de 10 entre elles, puis ajuste.',
   correction:L([`${a} × ${b} = ${prod} et 10${sup(e1)} × 10${sup(e2)} = 10${sup(e1+e2)}`,`Résultat : ${prod} × 10${sup(e1+e2)}${prod>=10?` = ${nf(m,1)} × 10${sup(e)}`:''}`]),check:nums([{label:'a',value:m},{label:'n',value:e}],1e-9)}}
];
G['maths-05']=[
 d=>{let a,b,c,e;do{a=nz(-9,9);c=d===0?0:nz(-6,6);b=int(-12,12);e=int(-12,12)}while(a===c);
  const x=F(e-b,a-c);if(d<2&&x.d!==1&&rnd()<.6){/* préférer une solution entière */const s=nz(-6,6);e=(a-c)*s+b;}
  const X=F(e-b,a-c);
  return{enonce:`Résous l’équation : ${lin(a,b)} = ${c?lin(c,e):neg(e)}`,indice:'Regroupe les termes en x d’un côté et les nombres de l’autre.',
   correction:L([c?`${lin(a,b)}${term(-c,'x')} = ${neg(e)}  donc  ${lin(a-c,b)} = ${neg(e)}`:`${lin(a,b)} = ${neg(e)}`,`${a-c}x = ${neg(e)} − ${p(b)} = ${e-b}`,`x = ${e-b}/${p(a-c)} = ${fs(X)}`,`S = { ${fs(X)} }`]),check:num(fv(X),1e-6,'x =')}},
 d=>{const a=d===0?1:nz(-3,3),b=nz(-8,8),c=d===0?1:nz(-3,3),e=nz(-8,8);const r1=F(-b,a),r2=F(-e,c);
  return{enonce:`Résous l’équation produit : (${lin(a,b)})(${lin(c,e)}) = 0`,indice:'Un produit est nul si et seulement si l’un de ses facteurs est nul.',
   correction:L([`Un produit est nul si l’un des facteurs est nul :`,`${lin(a,b)} = 0  donc  x = ${fs(r1)}`,`ou ${lin(c,e)} = 0  donc  x = ${fs(r2)}`,`S = { ${fs(r1)} ; ${fs(r2)} }`]),
   check:nums([{label:'Solution 1',value:fv(r1)},{label:'Solution 2',value:fv(r2)}],1e-6,true)}},
 d=>{const k=nz(-5,5),b=nz(-6,6),m=nz(-4,4),c=nz(-6,6),e=nz(-9,9);if(k===m)return G['maths-05'][0](d);
  const X=F(m*c+e-k*b,k-m);
  return{enonce:`Résous : ${(n=>n===1?'':n===-1?'−':neg(n))(k)}(x ${b<0?'−':'+'} ${Math.abs(b)}) = ${(n=>n===1?'':n===-1?'−':neg(n))(m)}(x ${c<0?'−':'+'} ${Math.abs(c)}) ${e<0?'−':'+'} ${Math.abs(e)}`,indice:'Développe chaque membre, puis regroupe.',
   correction:L([`On développe : ${lin(k,k*b)} = ${lin(m,m*c+e)}`,`${lin(k-m,0)} = ${m*c+e} − ${p(k*b)} = ${m*c+e-k*b}`,`x = ${fs(X)}`]),check:num(fv(X),1e-6,'x =')}}
];
G['maths-06']=[
 d=>{const a=int(2,12),k=pick([1.5,2,2.5,3,4,0.5,1.2,0.8]),b=int(2,15);const v=b*k*a/a;const A=a,B=Math.round(a*k*100)/100,C=b;const D=Math.round(B*C/A*1000)/1000;
  return{enonce:`Ce tableau est un tableau de proportionnalité :\n${A} → ${nf(B,2)}\n${C} → ?\nTrouve la valeur manquante.`,indice:'Utilise le produit en croix : ? = (deuxième nombre × troisième) / premier.',
   correction:L([`Produit en croix : ? = ${nf(B,2)} × ${C} / ${A} = ${nf(D,3)}`,`(Le coefficient de proportionnalité est ${nf(B/A,3)}.)`]),check:num(D,1e-3,'Valeur manquante')}},
 d=>{const pr=int(20,200),t=pick([5,10,15,20,25,30,40]),up=rnd()<.5;const cm=up?1+t/100:1-t/100,r=Math.round(pr*cm*100)/100;
  return{enonce:`Un article coûte ${pr} €. Son prix ${up?'augmente':'baisse'} de ${t} %. Quel est le nouveau prix ?`,indice:`${up?'Augmenter':'Baisser'} de t %, c’est multiplier par ${up?'(1 + t/100)':'(1 − t/100)'}.`,
   correction:L([`Coefficient multiplicateur : ${up?'1 + ':'1 − '}${t}/100 = ${nf(cm,2)}`,`Nouveau prix : ${pr} × ${nf(cm,2)} = ${nf(r,2)} €`]),check:num(r,1e-3,'Nouveau prix (€)')}},
 d=>{const t1=pick([10,20,25,30,50]),t2=pick([10,20,25,30,40]);const up1=rnd()<.6,up2=rnd()<.5;const c=(1+(up1?t1:-t1)/100)*(1+(up2?t2:-t2)/100);const g=Math.round((c-1)*10000)/100;
  return{enonce:`Un prix ${up1?'augmente':'baisse'} de ${t1} %, puis ${up2?'augmente':'baisse'} de ${t2} %. Quelle est l’évolution globale en % ? (réponds par un nombre, négatif si c’est une baisse)`,
   indice:'Multiplie les deux coefficients multiplicateurs. Attention : les pourcentages ne s’additionnent pas.',
   correction:L([`Coefficients : ${nf(1+(up1?t1:-t1)/100,2)} et ${nf(1+(up2?t2:-t2)/100,2)}`,`Coefficient global : ${nf(1+(up1?t1:-t1)/100,2)} × ${nf(1+(up2?t2:-t2)/100,2)} = ${nf(c,4)}`,`Évolution globale : ${nf(c,4)} − 1 = ${nf(c-1,4)}, soit ${g>0?'+':''}${nf(g,2)} %`]),check:num(g,1e-3,'Évolution (%)')}},
 d=>{const t=pick([10,20,25,50]),fin=int(3,20)*(100+t)/5;const ini=Math.round(fin/(1+t/100)*100)/100;
  return{enonce:`Après une hausse de ${t} %, un prix vaut ${nf(fin,2)} €. Quel était le prix de départ ?`,indice:'Prix final = prix de départ × coefficient. On divise donc par le coefficient.',
   correction:L([`Coefficient : 1 + ${t}/100 = ${nf(1+t/100,2)}`,`Prix de départ = ${nf(fin,2)} / ${nf(1+t/100,2)} = ${nf(ini,2)} €`,`Piège : retirer ${t} % du prix final ne donne pas le bon résultat.`]),check:num(ini,1e-3,'Prix de départ (€)')}},
 d=>{const v=int(4,13)*10,t=pick([0.5,1.5,2,2.5,3,0.75]);const dist=v*t;
  return{enonce:`Une voiture roule à vitesse constante de ${v} km/h pendant ${nf(t,2)} h. Quelle distance parcourt-elle (en km) ?`,indice:'La distance est proportionnelle à la durée : d = v × t.',
   correction:`d = ${v} × ${nf(t,2)} = ${nf(dist,2)} km`,check:num(dist,1e-3,'Distance (km)')}}
];
G['maths-07']=[
 d=>{let a,b,c,e;do{a=nz(-6,6);c=d===0?0:nz(-5,5);b=int(-10,10);e=int(-10,10)}while(a===c);
  const s=pick(['<','≤','>','≥']);const k=a-c,X=F(e-b,k);const flip=k<0;const sn=flip?{'<':'>','≤':'≥','>':'<','≥':'≤'}[s]:s;
  const good=`x ${sn} ${fs(X)}`;const others=['<','≤','>','≥'].filter(x=>x!==sn).map(x=>`x ${x} ${fs(X)}`);
  return{enonce:`Résous l’inéquation : ${lin(a,b)} ${s} ${c?lin(c,e):neg(e)}`,indice:'Comme une équation, mais si tu divises par un nombre négatif, tu dois changer le sens de l’inégalité.',
   correction:L([`${lin(k,0)} ${s} ${e} − ${p(b)}  soit  ${k}x ${s} ${e-b}`,flip?`On divise par ${k}, qui est négatif : on change le sens.`:`On divise par ${k}, qui est positif : le sens ne change pas.`,`${good}`]),check:qcm([good,...others.slice(0,3)],good)}},
 d=>{const a=nz(1,5),b=int(-10,10),k=int(-4,4);const v=a*k+b;
  return{enonce:`Quel est le plus petit nombre entier x tel que ${lin(a,b)} > ${v} ?`,indice:'Résous d’abord l’inéquation, puis cherche le premier entier qui convient.',
   correction:L([`${a}x > ${v} − ${p(b)} = ${v-b}`,`x > ${k}`,`Le plus petit entier strictement supérieur à ${k} est ${k+1}.`]),check:num(k+1,1e-9,'x =')}}
];
G['maths-08']=[
 d=>{const m=d===0?nz(-4,4):pick([nz(-4,4),F(nz(-3,3),2)]);const M=typeof m==='number'?F(m):m;const pp=int(-6,6);
  const x1=int(-4,2)*M.d,x2=x1+M.d*int(1,3);const y1=fv(M)*x1+pp,y2=fv(M)*x2+pp;
  return{enonce:`Détermine l’équation réduite y = mx + p de la droite passant par A(${x1} ; ${y1}) et B(${x2} ; ${y2}).`,indice:'m = (yB − yA) / (xB − xA), puis p avec les coordonnées de A.',
   correction:L([`m = (${y2} − ${p(y1)}) / (${x2} − ${p(x1)}) = ${y2-y1}/${x2-x1} = ${fs(M)}`,`p = yA − m × xA = ${y1} − ${fsp(M)} × ${p(x1)} = ${pp}`,`La droite a pour équation y = ${fs(M)}x ${pp<0?'−':'+'} ${Math.abs(pp)}`]),
   check:nums([{label:'m',value:fv(M)},{label:'p',value:pp}],1e-6)}},
 d=>{const m=nz(-4,4),pp=int(-6,6),x=int(-5,5);const on=rnd()<.5;const y=m*x+pp+(on?0:nz(-3,3));
  return{enonce:`Le point C(${x} ; ${y}) appartient-il à la droite d’équation y = ${lin(m,pp)} ?`,indice:'Remplace x par l’abscisse de C et compare avec son ordonnée.',
   correction:L([`Pour x = ${x} : y = ${m}×${p(x)} + ${p(pp)} = ${m*x+pp}`,on?`On trouve bien ${y} : C est sur la droite.`:`${m*x+pp} ≠ ${y} : C n’est pas sur la droite.`]),check:qcm(['Oui','Non'],on?'Oui':'Non')}},
 d=>{const m=nz(-4,4),pp=int(-6,6),x=int(-4,4),y=int(-6,6);const q=y-m*x;
  return{enonce:`Donne l’ordonnée à l’origine p de la droite parallèle à (d) : y = ${lin(m,pp)} qui passe par E(${x} ; ${y}).`,indice:'Deux droites parallèles ont le même coefficient directeur.',
   correction:L([`Même coefficient directeur : m = ${m}`,`p = ${y} − ${p(m)}×${p(x)} = ${q}`,`Équation : y = ${lin(m,q)}`]),check:num(q,1e-9,'p =')}}
];
G['maths-09']=[
 d=>{const x=int(-5,6),y=int(-5,6);let a,b,c,e;do{a=nz(-5,5);b=nz(-5,5);c=nz(-5,5);e=nz(-5,5)}while(a*e-b*c===0||(d===0&&Math.abs(a)!==1&&Math.abs(b)!==1));
  const r1=a*x+b*y,r2=c*x+e*y;const two=(u,v)=>`${term(u,'x',true)}${term(v,'y')}`;
  return{enonce:`Résous le système :\n${two(a,b)} = ${r1}\n${two(c,e)} = ${r2}`,indice:'Par substitution (exprime une inconnue en fonction de l’autre) ou par combinaison (multiplie les lignes pour éliminer une inconnue).',
   correction:L([`Par combinaison : on multiplie la 1ʳᵉ ligne par ${e} et la 2ᵉ par ${b}, puis on soustrait :`,`(${a*e} − ${p(b*c)})x = ${r1*e} − ${p(r2*b)}  donc  ${a*e-b*c}x = ${r1*e-r2*b}  donc  x = ${x}`,`On remplace dans la 1ʳᵉ ligne : ${a}×${p(x)}${term(b,'y')} = ${r1}  donc  y = ${y}`,`Solution : (x ; y) = (${x} ; ${y})`]),
   check:nums([{label:'x',value:x},{label:'y',value:y}],1e-9)}},
 d=>{const pa=pick([2,3,4,5]),pb=pa+int(1,4),na=int(2,9),nb=int(2,9);const tot=na+nb,mt=pa*na+pb*nb;
  return{enonce:`Au marché, une barquette de fraises coûte ${pa} € et une barquette de cerises ${pb} €. Léa achète ${tot} barquettes pour ${mt} €. Combien de barquettes de chaque sorte ?`,indice:'Pose x = fraises, y = cerises, et écris deux équations (nombre total et prix total).',
   correction:L([`x + y = ${tot} et ${pa}x + ${pb}y = ${mt}`,`De la 1ʳᵉ : x = ${tot} − y. On remplace : ${pa}(${tot} − y) + ${pb}y = ${mt}  donc  ${pb-pa}y = ${mt-pa*tot}  donc  y = ${nb}`,`x = ${tot} − ${nb} = ${na}`,`${na} barquettes de fraises et ${nb} de cerises.`]),
   check:nums([{label:'Fraises',value:na},{label:'Cerises',value:nb}],1e-9)}}
];
G['maths-10']=[
 d=>{const a=d===0?1:pick([1,-1,2]),r1=int(-6,6),r2=int(-6,6);const b=-a*(r1+r2),c=a*r1*r2,D=b*b-4*a*c;
  return{enonce:`Résous dans ℝ : ${poly([a,b,c])} = 0`,indice:'Calcule Δ = b² − 4ac, puis x = (−b ± √Δ) / 2a.',
   correction:L([`a = ${a}, b = ${b}, c = ${c}`,`Δ = ${p(b)}² − 4×${p(a)}×${p(c)} = ${D}`,D>0?`Δ > 0 : deux solutions. √Δ = ${Math.sqrt(D)}`+'\n'+`x₁ = (${-b} − ${Math.sqrt(D)}) / ${2*a} = ${neg((-b-Math.sqrt(D))/(2*a))}`+'\n'+`x₂ = (${-b} + ${Math.sqrt(D)}) / ${2*a} = ${neg((-b+Math.sqrt(D))/(2*a))}`:`Δ = 0 : une seule solution x₀ = −b / 2a = ${r1}`]),
   check:D>0?nums([{label:'x₁',value:r1},{label:'x₂',value:r2}],1e-9,true):num(r1,1e-9,'x₀ =')}},
 d=>{const a=pick([1,1,2,-1,3]),b=int(-8,8),c=int(-9,9);const D=b*b-4*a*c;
  return{enonce:`Calcule le discriminant Δ de ${poly([a,b,c])}.`,indice:'Δ = b² − 4ac',correction:L([`a = ${a}, b = ${b}, c = ${c}`,`Δ = ${p(b)}² − 4 × ${p(a)} × ${p(c)} = ${b*b} − ${p(4*a*c)} = ${D}`,D>0?'Δ > 0 : deux racines.':D===0?'Δ = 0 : une racine double.':'Δ < 0 : pas de racine réelle.']),check:num(D,1e-9,'Δ =')}},
 d=>{const a=pick([1,2,-1,3]),b=int(-8,8),c=int(-9,9);const D=b*b-4*a*c;const g=D>0?'2 solutions':D===0?'1 solution':'Aucune solution';
  return{enonce:`Combien de solutions réelles a l’équation ${poly([a,b,c])} = 0 ?`,indice:'Le signe de Δ = b² − 4ac donne le nombre de solutions.',correction:`Δ = ${p(b)}² − 4×${p(a)}×${p(c)} = ${D}. ${D>0?'Δ > 0, donc 2 solutions.':D===0?'Δ = 0, donc 1 solution (double).':'Δ < 0, donc aucune solution réelle.'}`,
   check:qcm(['Aucune solution','1 solution','2 solutions'],g)}},
 d=>{const a=pick([1,-1,2,-2]),al=int(-4,4),be=int(-6,6);const b=-2*a*al,c=a*al*al+be;
  return{enonce:`Donne les coordonnées du sommet S de la parabole y = ${poly([a,b,c])}.`,indice:'L’abscisse du sommet est α = −b / 2a, puis β = f(α).',
   correction:L([`α = −b / 2a = ${-b}/${2*a} = ${al}`,`β = f(${al}) = ${a}×${p(al)}² + ${p(b)}×${p(al)} + ${p(c)} = ${be}`,`S(${al} ; ${be}). La parabole est tournée vers le ${a>0?'haut (a > 0) : S est un minimum':'bas (a < 0) : S est un maximum'}.`]),
   check:nums([{label:'α (abscisse)',value:al},{label:'β (ordonnée)',value:be}],1e-9)}}
];
/* ================= CHIMIE ================= */
const EL=[['H','hydrogène',1,1],['He','hélium',2,4],['Li','lithium',3,7],['Be','béryllium',4,9],['B','bore',5,11],['C','carbone',6,12],['N','azote',7,14],['O','oxygène',8,16],['F','fluor',9,19],['Ne','néon',10,20],['Na','sodium',11,23],['Mg','magnésium',12,24],['Al','aluminium',13,27],['Si','silicium',14,28],['P','phosphore',15,31],['S','soufre',16,32],['Cl','chlore',17,35],['Ar','argon',18,40],['K','potassium',19,39],['Ca','calcium',20,40]];
const ORD=[['1s',2],['2s',2],['2p',6],['3s',2],['3p',6],['4s',2],['3d',10]];
const conf=z=>{let o=[],r=z;for(const[s,c]of ORD){if(r<=0)break;const k=Math.min(c,r);o.push(s+sup(k));r-=k}return o.join(' ')};
const valence=z=>{if(z<=2)return z;if(z<=10)return z-2;if(z<=18)return z-10;return z-18};
const IONS=[['Na⁺',11,1],['K⁺',19,1],['Mg²⁺',12,2],['Ca²⁺',20,2],['Al³⁺',13,3],['Cl⁻',17,-1],['F⁻',9,-1],['O²⁻',8,-2],['S²⁻',16,-2],['Li⁺',3,1]];
G['chimie-01']=[
 d=>{const e=pick(EL.slice(2));const iso=rnd()<.3?1:0;const A=e[3]+iso,Z=e[2];
  return{enonce:`Le noyau de l’atome ${e[1]} est noté ${sup(A)}${e[0]} avec Z = ${Z}.\nDonne le nombre de protons, de neutrons et d’électrons de cet atome.`,indice:'Z = protons ; N = A − Z ; un atome est neutre.',
   correction:L([`Protons : Z = ${Z}`,`Neutrons : N = A − Z = ${A} − ${Z} = ${A-Z}`,`Électrons : l’atome est neutre, donc autant que de protons : ${Z}`]),
   check:nums([{label:'Protons',value:Z},{label:'Neutrons',value:A-Z},{label:'Électrons',value:Z}],1e-9)}},
 d=>{const[i,Z,q]=pick(IONS);const e=EL[Z-1];const el=Z-q;
  return{enonce:`Combien d’électrons possède l’ion ${i} ? (élément ${e[1]}, Z = ${Z})`,indice:q>0?'Un cation a perdu des électrons.':'Un anion a gagné des électrons.',
   correction:`L’atome ${e[0]} a ${Z} électrons. L’ion ${i} ${q>0?'a perdu '+q:'a gagné '+(-q)} électron${Math.abs(q)>1?'s':''} : ${Z} ${q>0?'−':'+'} ${Math.abs(q)} = ${el} électrons. Le nombre de protons (${Z}) ne change pas.`,check:num(el,1e-9,'Électrons')}},
 d=>{const e=pick(EL.slice(1));const Z=e[2];const good=conf(Z);const bad=new Set();bad.add(conf(Z+1));if(Z>2)bad.add(conf(Z-1));
  if(Z>=19)bad.add(good.replace('4s','3d'));else if(Z+2<=20)bad.add(conf(Z+2));
  const ch=[good,...[...bad].filter(x=>x.trim()!==good).slice(0,3)].map(x=>x.trim());
  return{enonce:`Quelle est la structure électronique de l’atome ${e[1]} (Z = ${Z}) ?`,indice:'Remplis dans l’ordre 1s 2s 2p 3s 3p 4s 3d : s contient 2 électrons, p en contient 6.',
   correction:`${e[0]} possède ${Z} électrons : ${good}. Couche de valence : ${valence(Z)} électron${valence(Z)>1?'s':''}.`,check:qcm([...new Set(ch)],good)}},
 d=>{const e=pick(EL.slice(2,18).filter(x=>x[2]!==10));const Z=e[2],v=valence(Z);
  return{enonce:`Combien d’électrons de valence possède l’atome ${e[1]} (Z = ${Z}) ?`,indice:'Écris la structure électronique et compte les électrons de la dernière couche (même n).',
   correction:`${conf(Z)} : la couche externe (n = ${Z<=10?2:3}) contient ${v} électron${v>1?'s':''}.`,check:num(v,1e-9,'Électrons de valence')}}
];
const MOLS=[['H₂O','eau',8,'coudée',2],['NH₃','ammoniac',8,'pyramidale',1],['CH₄','méthane',8,'tétraédrique',0],['CO₂','dioxyde de carbone',16,'linéaire',0],['HCl','chlorure d’hydrogène',8,'linéaire',3],['Cl₂','dichlore',14,'linéaire',6],['N₂','diazote',10,'linéaire',2],['H₂S','sulfure d’hydrogène',8,'coudée',2],['CCl₄','tétrachlorométhane',32,'tétraédrique',0],['HCN','cyanure d’hydrogène',10,'linéaire',1],['PH₃','phosphine',8,'pyramidale',1]];
G['chimie-02']=[
 d=>{const[f,n,e]=pick(MOLS);
  return{enonce:`Pour la molécule ${f} (${n}), calcule le nombre total d’électrons de valence, puis le nombre de doublets à placer dans la formule de Lewis.`,indice:'Additionne les électrons de valence de chaque atome (H : 1, C : 4, N et P : 5, O et S : 6, Cl : 7), puis divise par 2.',
   correction:L([`Total des électrons de valence : ${e}`,`Nombre de doublets : ${e} / 2 = ${e/2}`]),check:nums([{label:'Électrons de valence',value:e},{label:'Doublets',value:e/2}],1e-9)}},
 d=>{const m=pick(MOLS.filter(x=>!['Cl₂','N₂','HCl'].includes(x[0])));
  return{enonce:`Quelle est la géométrie de la molécule ${m[0]} (${m[1]}) ?`,indice:'Compte les doublets (liants et non liants) autour de l’atome central, puis applique le modèle de Gillespie.',
   correction:`${m[0]} est ${m[3]}. ${m[3]==='coudée'?'L’atome central a 2 doublets liants et 2 non liants (4 directions, forme coudée ≈ 105°).':m[3]==='pyramidale'?'L’atome central a 3 doublets liants et 1 non liant (pyramide ≈ 107°).':m[3]==='tétraédrique'?'4 doublets liants autour du carbone : tétraèdre (109,5°).':'2 directions autour de l’atome central : molécule linéaire (180°).'}`,
   check:qcm(['linéaire','coudée','pyramidale','tétraédrique'],m[3])}},
 d=>{const at=pick([['H',1],['O',2],['N',3],['C',4],['Cl',1],['S',2]]);
  return{enonce:`Combien de liaisons covalentes forme habituellement l’atome ${at[0]} ?`,indice:'C’est le nombre d’électrons qui lui manquent pour respecter la règle du duet ou de l’octet.',correction:`Valence usuelle de ${at[0]} : ${at[1]} liaison${at[1]>1?'s':''}.`,check:num(at[1],1e-9,'Liaisons')}}
];
const ALC=['méthane','éthane','propane','butane','pentane','hexane','heptane','octane','nonane','décane'];
const FONCT=[['CH₃–CH₂–OH','alcool'],['CH₃–CHO','aldéhyde'],['CH₃–CO–CH₃','cétone'],['CH₃–COOH','acide carboxylique'],['CH₃–COO–CH₃','ester'],['CH₃–CH₂–NH₂','amine'],['CH₃–CH₂–CH₂–OH','alcool'],['CH₃–CH₂–COOH','acide carboxylique'],['CH₃–CH₂–CO–CH₃','cétone'],['H–CHO','aldéhyde']];
G['chimie-03']=[
 d=>{const n=int(1,10);return{enonce:`Quelle est la formule brute de l’alcane à ${n} atome${n>1?'s':''} de carbone ? Donne le nombre d’atomes d’hydrogène.`,indice:'Les alcanes ont pour formule CₙH₂ₙ₊₂.',correction:`C${n>1?n:''}H${2*n+2} : ${ALC[n-1]}. H = 2 × ${n} + 2 = ${2*n+2}.`,check:num(2*n+2,1e-9,'Atomes H')}},
 d=>{const n=int(1,10);return{enonce:`Comment s’appelle l’alcane linéaire C${n>1?n:''}H${2*n+2} ?`,indice:'méth- (1), éth- (2), prop- (3), but- (4), pent- (5)…',correction:`${n} carbone${n>1?'s':''} : ${ALC[n-1]}.`,check:qcm([ALC[n-1],...shuffle(ALC.filter((_,i)=>i!==n-1)).slice(0,3)],ALC[n-1])}},
 d=>{const[f,g]=pick(FONCT);return{enonce:`À quelle famille appartient la molécule ${f} ?`,indice:'Repère le groupe fonctionnel : –OH, –CHO, C=O dans la chaîne, –COOH, –COO–, –NH₂.',correction:`${f} contient le groupe caractéristique de la famille ${g}.`,check:qcm([g,...shuffle(['alcool','aldéhyde','cétone','acide carboxylique','ester','amine'].filter(x=>x!==g)).slice(0,3)],g)}}
];
const CHI={H:2.20,C:2.55,N:3.04,O:3.44,F:3.98,Cl:3.16,S:2.58,Br:2.96,Na:0.93,K:0.82,Mg:1.31,Li:0.98,P:2.19};
G['chimie-04']=[
 d=>{const pairs=[['C','H'],['O','H'],['N','H'],['C','O'],['C','Cl'],['H','Cl'],['C','S'],['H','F'],['C','N'],['S','H'],['P','H'],['C','Br'],['H','Br']];const[a,b]=pick(pairs);const df=Math.abs(CHI[a]-CHI[b]);const pol=df>=0.4;
  return{enonce:`Électronégativités (Pauling) : χ(${a}) = ${nf(CHI[a],2)} ; χ(${b}) = ${nf(CHI[b],2)}.\nLa liaison ${a}–${b} est-elle polarisée ?`,indice:'Une liaison est polarisée si la différence d’électronégativité est au moins 0,4.',
   correction:`Δχ = |${nf(CHI[a],2)} − ${nf(CHI[b],2)}| = ${nf(df,2)}. ${pol?`C’est ≥ 0,4 : la liaison est polarisée, ${CHI[a]>CHI[b]?a:b} porte δ− et ${CHI[a]>CHI[b]?b:a} porte δ+.`:'C’est < 0,4 : la liaison est considérée comme non polarisée.'}`,
   check:qcm(['Oui','Non'],pol?'Oui':'Non')}},
 d=>{const pairs=[['O','H'],['N','H'],['C','O'],['C','Cl'],['H','Cl'],['H','F'],['C','N'],['Na','Cl'],['C','F']];const[a,b]=pick(pairs);const neg2=CHI[a]>CHI[b]?a:b;
  return{enonce:`Dans la liaison ${a}–${b}, quel atome porte la charge partielle δ− ?\nχ(${a}) = ${nf(CHI[a],2)} ; χ(${b}) = ${nf(CHI[b],2)}`,indice:'L’atome le plus électronégatif attire les électrons de la liaison.',
   correction:`${neg2} est le plus électronégatif : il attire les électrons et porte δ−.`,check:qcm([a,b],neg2)}},
 d=>{const m=pick([['H₂O',1,'coudée : les polarités ne se compensent pas'],['CO₂',0,'linéaire : les deux liaisons C=O polarisées se compensent'],['CH₄',0,'tétraédrique et liaisons C–H peu polarisées'],['NH₃',1,'pyramidale : les polarités ne se compensent pas'],['HCl',1,'une seule liaison polarisée'],['CCl₄',0,'tétraédrique symétrique : les 4 polarités C–Cl se compensent'],['O₂',0,'deux atomes identiques'],['HF',1,'une seule liaison très polarisée']]);
  return{enonce:`La molécule ${m[0]} est-elle polaire ou apolaire ?`,indice:'Regarde si les liaisons sont polarisées, puis si la géométrie les compense.',correction:`${m[0]} est ${m[1]?'polaire':'apolaire'} : ${m[2]}.`,check:qcm(['Polaire','Apolaire'],m[1]?'Polaire':'Apolaire')}}
];
G['chimie-05']=[
 d=>{const m=pick([['butan-2-ol CH₃–CHOH–CH₂–CH₃',1],['propan-2-ol CH₃–CHOH–CH₃',0],['2-chlorobutane CH₃–CHCl–CH₂–CH₃',1],['éthanol CH₃–CH₂–OH',0],['acide lactique CH₃–CHOH–COOH',1],['alanine CH₃–CH(NH₂)–COOH',1],['glycine CH₂(NH₂)–COOH',0],['3-méthylhexane',1],['2,3-dichlorobutane CH₃–CHCl–CHCl–CH₃',2],['propane CH₃–CH₂–CH₃',0]]);
  return{enonce:`Combien de carbones asymétriques possède la molécule : ${m[0]} ?`,indice:'Un carbone asymétrique est lié à 4 groupes d’atomes tous différents.',
   correction:`${m[1]===0?'Aucun carbone n’est lié à 4 groupes différents : 0 carbone asymétrique, la molécule n’est pas chirale.':m[1]+' carbone'+(m[1]>1?'s':'')+' lié'+(m[1]>1?'s':'')+' à 4 groupes différents.'}`,check:num(m[1],1e-9,'Nombre de C*')}}
];
const COMP=[['H₂O',{H:2,O:1}],['CO₂',{C:1,O:2}],['CH₄',{C:1,H:4}],['O₂',{O:2}],['NH₃',{N:1,H:3}],['C₂H₆O',{C:2,H:6,O:1}],['C₆H₁₂O₆',{C:6,H:12,O:6}],['NaCl',{Na:1,Cl:1}],['NaOH',{Na:1,O:1,H:1}],['CaCO₃',{Ca:1,C:1,O:3}],['H₂SO₄',{H:2,S:1,O:4}],['C₃H₈',{C:3,H:8}],['HCl',{H:1,Cl:1}],['MgCl₂',{Mg:1,Cl:2}],['KCl',{K:1,Cl:1}]];
const MA={H:1,C:12,N:14,O:16,Na:23,Mg:24,S:32,Cl:35.5,K:39,Ca:40};
const molar=c=>Object.entries(c).reduce((s,[e,k])=>s+MA[e]*k,0);
const mdet=c=>Object.entries(c).map(([e,k])=>(k>1?k+' × ':'')+`M(${e})`).join(' + ')+' = '+Object.entries(c).map(([e,k])=>(k>1?k+' × ':'')+nf(MA[e],1)).join(' + ');
const massesTxt=c=>'Masses molaires (g/mol) : '+Object.keys(c).map(e=>`${e} = ${nf(MA[e],1)}`).join(' ; ');
G['chimie-06']=[
 d=>{const[f,c]=pick(COMP);const M=molar(c);return{enonce:`Calcule la masse molaire de ${f}.\n${massesTxt(c)}`,indice:'Additionne les masses molaires de tous les atomes de la formule.',correction:`M(${f}) = ${mdet(c)} = ${nf(M,1)} g/mol`,check:num(M,1e-3,'M (g/mol)')}},
 d=>{const[f,c]=pick(COMP);const M=molar(c);const m=pick([1,2,5,9,10,18,22,25,36,44,50,100,4.5,3.6]);const n=m/M;
  return{enonce:`Quelle quantité de matière (en mol) y a-t-il dans ${nf(m,1)} g de ${f} ?\n${massesTxt(c)}`,indice:'n = m / M',correction:L([`M(${f}) = ${nf(M,1)} g/mol`,`n = m / M = ${nf(m,1)} / ${nf(M,1)} = ${sig(n,3)} mol`]),check:num(n,0.02,'n (mol)')}},
 d=>{const[f,c]=pick(COMP);const M=molar(c);const n=pick([0.1,0.2,0.25,0.5,1.5,2,0.05,3]);const m=n*M;
  return{enonce:`Quelle masse faut-il peser pour avoir ${nf(n,2)} mol de ${f} ?\n${massesTxt(c)}`,indice:'m = n × M',correction:L([`M(${f}) = ${nf(M,1)} g/mol`,`m = n × M = ${nf(n,2)} × ${nf(M,1)} = ${sig(m,3)} g`]),check:num(m,0.02,'m (g)')}},
 d=>{const n=pick([0.01,0.02,0.05,0.1,0.25,0.5]),V=pick([50,100,200,250,500]);const C=n/(V/1000);
  return{enonce:`On dissout ${nf(n,3)} mol de soluté dans de l’eau pour obtenir ${V} mL de solution. Quelle est la concentration molaire C (en mol/L) ?`,indice:'C = n / V, avec V en litres.',correction:L([`V = ${V} mL = ${nf(V/1000,3)} L`,`C = n / V = ${nf(n,3)} / ${nf(V/1000,3)} = ${sig(C,3)} mol/L`]),check:num(C,0.02,'C (mol/L)')}},
 d=>{const C1=pick([0.5,1,2,0.1,0.2]),f=pick([2,4,5,10,20]),V2=pick([50,100,200,250,500]);const C2=C1/f,V1=V2/f;
  return{enonce:`On veut préparer ${V2} mL d’une solution de concentration ${sig(C2,3)} mol/L à partir d’une solution mère à ${nf(C1,2)} mol/L. Quel volume V₁ de solution mère faut-il prélever (en mL) ?`,indice:'La quantité de soluté se conserve : C₁ × V₁ = C₂ × V₂.',
   correction:L([`C₁ × V₁ = C₂ × V₂  donc  V₁ = C₂ × V₂ / C₁`,`V₁ = ${sig(C2,3)} × ${V2} / ${nf(C1,2)} = ${sig(V1,3)} mL`,`(Facteur de dilution : ${f}.)`]),check:num(V1,0.02,'V₁ (mL)')}},
 d=>{const n=pick([0.5,2,0.1,3,0.02,1.5]);const N=n*6.02e23;return{enonce:`Combien de molécules y a-t-il dans ${nf(n,2)} mol d’eau ? (Nₐ = 6,02 × 10²³ mol⁻¹)\nRéponds en écriture scientifique, par exemple 3,01e23.`,indice:'N = n × Nₐ',correction:`N = ${nf(n,2)} × 6,02 × 10²³ = ${sci(N,3)} molécules`,check:num(N,0.02,'N')}},
 d=>{const[f,c]=pick(COMP);const M=molar(c);const C=pick([0.1,0.2,0.5,0.05]),V=pick([100,250,500]);const m=C*V/1000*M;
  return{enonce:`On veut préparer ${V} mL de solution de ${f} à ${nf(C,2)} mol/L par dissolution. Quelle masse de soluté faut-il peser (en g) ?\n${massesTxt(c)}`,indice:'n = C × V, puis m = n × M.',
   correction:L([`n = C × V = ${nf(C,2)} × ${nf(V/1000,3)} = ${sig(C*V/1000,3)} mol`,`M(${f}) = ${nf(M,1)} g/mol`,`m = n × M = ${sig(m,3)} g`]),check:num(m,0.02,'m (g)')}}
];
const EQS=[{r:[['H₂',2],['O₂',1]],p:[['H₂O',2]]},{r:[['CH₄',1],['O₂',2]],p:[['CO₂',1],['H₂O',2]]},{r:[['N₂',1],['H₂',3]],p:[['NH₃',2]]},{r:[['Fe',4],['O₂',3]],p:[['Fe₂O₃',2]]},{r:[['C₃H₈',1],['O₂',5]],p:[['CO₂',3],['H₂O',4]]},{r:[['Na',2],['Cl₂',1]],p:[['NaCl',2]]},{r:[['C₂H₆O',1],['O₂',3]],p:[['CO₂',2],['H₂O',3]]},{r:[['Al',4],['O₂',3]],p:[['Al₂O₃',2]]},{r:[['Cu²⁺',1],['HO⁻',2]],p:[['Cu(OH)₂',1]]}];
const eqStr=(e,blank)=>e.r.map(([f,k])=>(blank?'… ':k>1?k+' ':'')+f).join(' + ')+' → '+e.p.map(([f,k])=>(blank?'… ':k>1?k+' ':'')+f).join(' + ');
G['chimie-07']=[
 d=>{const e=pick(EQS);const all=[...e.r,...e.p];
  return{enonce:`Équilibre l’équation (mets 1 si aucun nombre n’est nécessaire) :\n${eqStr(e,true)}`,indice:'Chaque élément doit apparaître le même nombre de fois de chaque côté. Commence par l’élément qui n’apparaît que dans une espèce de chaque côté.',
   correction:L([eqStr(e),'Vérifie en comptant chaque élément à gauche et à droite.']),check:nums(all.map(([f,k])=>({label:f,value:k})),1e-9)}},
 d=>{const e=pick(EQS.filter(x=>x.r.length===2));const[[A,a],[B,b]]=e.r;const nA=pick([1,2,3,4,5,6,0.5,1.5]),nB=pick([1,2,3,4,5,6,0.5,1.5]);const xA=nA/a,xB=nB/b;const xm=Math.min(xA,xB);const lim=xA<xB?A:xB<xA?B:'Mélange stœchiométrique';
  return{enonce:`Réaction : ${eqStr(e)}\nÉtat initial : n(${A}) = ${nf(nA,2)} mol et n(${B}) = ${nf(nB,2)} mol.\nQuel est l’avancement maximal xmax (en mol) ?`,indice:'Pour chaque réactif, calcule n(initial) / coefficient. Le plus petit rapport donne xmax et le réactif limitant.',
   correction:L([`Si ${A} est limitant : ${nf(nA,2)} − ${a>1?a:''}x = 0  donc  x = ${sig(xA,3)} mol`,`Si ${B} est limitant : ${nf(nB,2)} − ${b>1?b:''}x = 0  donc  x = ${sig(xB,3)} mol`,`xmax = ${sig(xm,3)} mol. ${lim==='Mélange stœchiométrique'?'Les deux réactifs sont épuisés en même temps : mélange stœchiométrique.':'Réactif limitant : '+lim+'.'}`]),check:num(xm,0.01,'xmax (mol)')}},
 d=>{const e=pick(EQS.filter(x=>x.r.length===2));const[[A,a],[B,b]]=e.r;let nA=pick([1,2,3,4,6]),nB=pick([1,2,3,4,6]);if(nA/a===nB/b)nB+=1;const lim=nA/a<nB/b?A:B;
  return{enonce:`Réaction : ${eqStr(e)}\nOn mélange ${nA} mol de ${A} et ${nB} mol de ${B}. Quel est le réactif limitant ?`,indice:'Compare n(initial) / coefficient pour chaque réactif.',
   correction:`${A} : ${nA}/${a} = ${sig(nA/a,3)} ; ${B} : ${nB}/${b} = ${sig(nB/b,3)}. Le plus petit rapport correspond à ${lim} : c’est le réactif limitant.`,check:qcm([A,B],lim)}},
 d=>{const e=pick(EQS.filter(x=>x.r.length===2));const[[A,a],[B,b]]=e.r;const[P,pk]=e.p[0];const nA=pick([1,2,3,4,6]),nB=pick([1,2,3,4,6,8]);const xm=Math.min(nA/a,nB/b);const nP=pk*xm;
  return{enonce:`Réaction : ${eqStr(e)}\nOn part de ${nA} mol de ${A} et ${nB} mol de ${B}. Quelle quantité de ${P} obtient-on à l’état final (en mol) ?`,indice:'Trouve xmax, puis n(produit) = coefficient × xmax.',
   correction:L([`xmax = min(${nA}/${a} ; ${nB}/${b}) = ${sig(xm,3)} mol`,`n(${P}) = ${pk>1?pk+' × ':''}xmax = ${sig(nP,3)} mol`]),check:num(nP,0.01,`n(${P}) (mol)`)}}
];
/* ================= BIOLOGIE / GÉOLOGIE : générateurs ================= */
const CODE={};(()=>{const t={Phe:'UUU UUC',Leu:'UUA UUG CUU CUC CUA CUG',Ile:'AUU AUC AUA',Met:'AUG',Val:'GUU GUC GUA GUG',Ser:'UCU UCC UCA UCG AGU AGC',Pro:'CCU CCC CCA CCG',Thr:'ACU ACC ACA ACG',Ala:'GCU GCC GCA GCG',Tyr:'UAU UAC',His:'CAU CAC',Gln:'CAA CAG',Asn:'AAU AAC',Lys:'AAA AAG',Asp:'GAU GAC',Glu:'GAA GAG',Cys:'UGU UGC',Trp:'UGG',Arg:'CGU CGC CGA CGG AGA AGG',Gly:'GGU GGC GGA GGG',STOP:'UAA UAG UGA'};for(const a in t)for(const c of t[a].split(' '))CODE[c]=a})();
const SENSE=Object.keys(CODE).filter(c=>CODE[c]!=='STOP'&&c!=='AUG');
const comp={A:'T',T:'A',G:'C',C:'G'},toR={A:'U',T:'A',G:'C',C:'G'};
const split3=s=>s.match(/.{1,3}/g).join(' ');
function gene(n){const cods=['AUG'];for(let i=0;i<n;i++)cods.push(pick(SENSE));cods.push(pick(['UAA','UAG','UGA']));return cods}
const codeExtract=cods=>{const set=new Set(cods);while(set.size<cods.length+3)set.add(pick(SENSE));return 'Extrait du code génétique : '+shuffle([...set]).map(c=>`${c} = ${CODE[c]==='STOP'?'stop':CODE[c]}`).join(' ; ')};
const transGen=[
 d=>{const c=gene(d===0?3:4);const arn=c.join('');const codant=arn.replace(/U/g,'T');const transcrit=codant.split('').map(x=>comp[x]).join('');const useT=rnd()<.6;
  return{enonce:useT?`Voici le brin transcrit d’un gène (écrit de 3’ vers 5’) :\n3’ ${split3(transcrit)} 5’\nÉcris l’ARN messager (de 5’ vers 3’).`:`Voici le brin codant d’un gène (de 5’ vers 3’) :\n5’ ${split3(codant)} 3’\nÉcris l’ARN messager (de 5’ vers 3’).`,
   indice:useT?'L’ARNm est complémentaire du brin transcrit : A→U, T→A, G→C, C→G.':'L’ARNm a la même séquence que le brin codant, avec U à la place de T.',
   correction:L([`ARNm : 5’ ${split3(arn)} 3’`,useT?'On écrit la base complémentaire de chaque base du brin transcrit, avec U face à A.':'On recopie le brin codant en remplaçant chaque T par U.']),check:{type:'text',accept:[arn],fields:[{label:'ARNm (ex. AUG GCU…)'}]}}},
 d=>{const c=gene(d===0?3:5);const pep=c.filter(x=>CODE[x]!=='STOP').map(x=>CODE[x]);
  return{enonce:`Voici un ARN messager :\n5’ ${c.join(' ')} 3’\n${codeExtract(c)}\nÉcris la séquence de la protéine (acides aminés séparés par des tirets, ex. Met-Ala-…).`,indice:'Commence au codon AUG et lis codon par codon jusqu’au codon stop, qui ne code aucun acide aminé.',
   correction:L(['On lit les codons à partir de AUG :',c.map(x=>`${x} → ${CODE[x]==='STOP'?'stop':CODE[x]}`).join(' ; '),`Protéine : ${pep.join('-')}`]),check:{type:'text',accept:[pep.join('-'),pep.join('')],fields:[{label:'Protéine'}]}}}
];
G['bio-02']=[...transGen,
 d=>{const n=int(3,8)*10;const A=int(10,n/2-5);const G2=n/2-A;
  return{enonce:`Dans un fragment d’ADN double brin, l’adénine représente ${A} % des bases. Quel est le pourcentage de guanine ?`,indice:'Règle de Chargaff : %A = %T et %G = %C, et le total fait 100 %.',
   correction:L([`%T = %A = ${A} %, donc A + T = ${2*A} %`,`G + C = 100 − ${2*A} = ${100-2*A} %, et %G = %C`,`%G = ${100-2*A} / 2 = ${(100-2*A)/2} %`]),check:num((100-2*A)/2,1e-9,'%G')}}];
G['bio-03']=[...transGen];
G['bio-04']=[
 d=>{const sp=pick([['l’être humain',46],['le chien',78],['le chat',38],['la drosophile',8],['le maïs',20],['le chimpanzé',48],['la souris',40]]);const k=pick(['gamète','mitose','fécondation']);
  const v=k==='gamète'?sp[1]/2:sp[1];
  return{enonce:k==='gamète'?`Chez ${sp[0]}, 2n = ${sp[1]}. Combien de chromosomes contient un gamète ?`:k==='mitose'?`Chez ${sp[0]}, 2n = ${sp[1]}. Combien de chromosomes possède chaque cellule fille après une mitose ?`:`Chez ${sp[0]}, un ovule et un spermatozoïde contiennent chacun ${sp[1]/2} chromosomes. Combien de chromosomes a la cellule-œuf ?`,
   indice:'Mitose : 2n → 2n. Méiose : 2n → n. Fécondation : n + n → 2n.',correction:k==='gamète'?`La méiose divise le nombre de chromosomes par 2 : n = ${sp[1]} / 2 = ${v}.`:k==='mitose'?`La mitose conserve le nombre de chromosomes : ${v}.`:`La fécondation réunit deux gamètes : ${sp[1]/2} + ${sp[1]/2} = ${v} (2n).`,check:num(v,1e-9,'Chromosomes')}}
];
G['bio-05']=[
 d=>{const n=int(2,10);return{enonce:`Une espèce a 2n = ${2*n} chromosomes. Combien de combinaisons de gamètes différentes le brassage interchromosomique seul peut-il produire ?`,indice:'Pour n paires de chromosomes : 2ⁿ combinaisons.',correction:`n = ${n} paires, donc 2${sup(n)} = ${2**n} combinaisons.`,check:num(2**n,1e-9,'Combinaisons')}}
];
G['bio-06']=[
 d=>{const N=int(4,40)*4;return{enonce:`On croise deux individus F1 hétérozygotes A//a (A dominant). On obtient ${N} descendants. Combien de descendants de phénotype [a] attend-on ?`,indice:'En F2 de monohybridisme : 3/4 [A] et 1/4 [a].',correction:L(['Échiquier : AA, Aa, aA, aa → 3/4 [A] et 1/4 [a]',`${N} × 1/4 = ${N/4} descendants [a]`]),check:num(N/4,1e-9,'Descendants [a]')}},
 d=>{const ind=rnd()<.5;const T=int(400,1000);let c;if(ind){const q=T/4;c=[q,q,q,q].map(x=>Math.round(x*(0.93+rnd()*0.14)))}else{const r=pick([0.1,0.15,0.2,0.08]);c=[T*(1-r)/2,T*(1-r)/2,T*r/2,T*r/2].map(x=>Math.round(x*(0.95+rnd()*0.1)))}
  return{enonce:`Test-cross d’un F1 double hétérozygote (gènes A/a et B/b) avec un double récessif. Résultats :\n[AB] : ${c[0]}  ·  [ab] : ${c[1]}  ·  [Ab] : ${c[2]}  ·  [aB] : ${c[3]}\nLes deux gènes sont-ils indépendants ou liés ?`,indice:'4 phénotypes à 25 % : gènes indépendants. 2 phénotypes parentaux majoritaires et 2 recombinés minoritaires : gènes liés.',
   correction:ind?'Les 4 phénotypes sont en proportions à peu près égales (25 % chacun) : les gènes sont indépendants, sur deux paires de chromosomes différentes (brassage interchromosomique).':`Les phénotypes parentaux [AB] et [ab] sont majoritaires, les recombinés [Ab] et [aB] minoritaires (${Math.round((c[2]+c[3])/(c[0]+c[1]+c[2]+c[3])*100)} %) : les gènes sont liés, et les recombinés viennent de crossing-over (brassage intrachromosomique).`,
   check:qcm(['Indépendants','Liés'],ind?'Indépendants':'Liés')}}
];
G['bio-07']=[
 d=>{let c,i,m;do{c=gene(4);i=int(1,4);const pos=int(0,2);const b=pick(['A','U','G','C'].filter(x=>x!==c[i][pos]));m=c[i].slice(0,pos)+b+c[i].slice(pos+1)}while(false);
  const a1=CODE[c[i]],a2=CODE[m];const g=a2===a1?'Mutation silencieuse':a2==='STOP'?'Mutation non-sens (codon stop)':'Mutation faux-sens';
  return{enonce:`Un ARNm normal : ${c.join(' ')}\nAprès une substitution, le codon ${i+1} (${c[i]}) devient ${m}.\nExtrait du code : ${c[i]} = ${a1} ; ${m} = ${a2==='STOP'?'stop':a2}\nQuel est l’effet de cette mutation ?`,indice:'Compare l’acide aminé codé avant et après la mutation.',
   correction:a2===a1?`${c[i]} et ${m} codent tous les deux ${a1} : la protéine ne change pas. C’est une mutation silencieuse, possible car le code génétique est redondant.`:a2==='STOP'?`${m} est un codon stop : la protéine est raccourcie. C’est une mutation non-sens.`:`${a1} est remplacé par ${a2} : un acide aminé change. C’est une mutation faux-sens.`,
   check:qcm(['Mutation silencieuse','Mutation faux-sens','Mutation non-sens (codon stop)'],g)}}
];
const COUPLES=[['carbone 14','¹⁴C',5730,'ans'],['potassium-argon','⁴⁰K',1.3e9,'ans'],['uranium-plomb','²³⁸U',4.5e9,'ans']];
G['geo-09']=[
 d=>{const k=int(1,d===0?3:5);const f=F(1,2**k);return{enonce:`Au bout de ${k} demi-vie${k>1?'s':''}, quelle fraction des atomes pères reste-t-il ?`,indice:'À chaque demi-vie, il reste la moitié de ce qu’il y avait.',correction:`(1/2)${sup(k)} = ${fs(f)}`,check:num(fv(f),1e-9,'Fraction (ex. 1/8)')}},
 d=>{const k=int(1,5);const pct=100/2**k;return{enonce:`Un os contient ${nf(pct,3)} % du carbone 14 qu’il avait à la mort de l’animal. La demi-vie du ¹⁴C est 5 730 ans. Quel est son âge (en années) ?`,indice:'Combien de fois faut-il diviser par 2 pour arriver à ce pourcentage ?',
   correction:L([`100 % → 50 % → 25 % → … : il a fallu ${k} demi-vie${k>1?'s':''}.`,`Âge = ${k} × 5 730 = ${(k*5730).toLocaleString('fr-FR')} ans`]),check:num(k*5730,1e-6,'Âge (ans)')}},
 d=>{const r=pick([0.8,0.7,0.6,0.4,0.3,0.9]);const T=5730;const t=T*Math.log(1/r)/Math.log(2);
  return{enonce:`Un échantillon de bois contient encore ${Math.round(r*100)} % de son ¹⁴C initial (T = 5 730 ans). Calcule son âge avec t = (T / ln 2) × ln(N₀ / N).`,indice:`N₀ / N = 1 / ${nf(r,2)}`,
   correction:L([`λ = ln 2 / T ; t = (5 730 / ln 2) × ln(1 / ${nf(r,2)})`,`t = ${nf(T/Math.LN2,0)} × ${nf(Math.log(1/r),4)} ≈ ${Math.round(t).toLocaleString('fr-FR')} ans`]),check:num(t,0.02,'Âge (ans)')}},
 d=>{const c=pick([['un os de mammouth de 20 000 ans','carbone 14'],['une coulée de basalte de 30 millions d’années','potassium-argon'],['un charbon de bois de 3 000 ans','carbone 14'],['un granite de 300 millions d’années','rubidium-strontium'],['un zircon de 4 milliards d’années','uranium-plomb']]);
  return{enonce:`Quel couple radioactif choisir pour dater ${c[0]} ?`,indice:'Le couple doit avoir une demi-vie adaptée à l’âge à mesurer, et convenir au matériau (organique ou roche).',correction:`Pour ${c[0]}, on utilise le couple ${c[1]}. ¹⁴C : restes organiques jusqu’à ~50 000 ans ; K-Ar : roches volcaniques de 1 à 300 Ma ; Rb-Sr : granites au-delà de 100 Ma ; U-Pb : roches très anciennes.`,
   check:qcm(['carbone 14','potassium-argon','rubidium-strontium','uranium-plomb'],c[1])}}
];
G['geo-01']=[
 d=>{const pl=pick([['Mercure','Tellurique'],['Vénus','Tellurique'],['Mars','Tellurique'],['Terre','Tellurique'],['Jupiter','Gazeuse'],['Saturne','Gazeuse'],['Uranus','Gazeuse'],['Neptune','Gazeuse']]);
  return{enonce:`${pl[0]} est-elle une planète tellurique ou gazeuse ?`,indice:'Les 4 planètes les plus proches du Soleil sont rocheuses.',correction:`${pl[0]} est une planète ${pl[1].toLowerCase()}. Telluriques : Mercure, Vénus, Terre, Mars. Gazeuses : Jupiter, Saturne, Uranus, Neptune.`,check:qcm(['Tellurique','Gazeuse'],pl[1])}},
 d=>{const ua=pick([0.4,0.7,1.5,5.2,9.5]);const km=ua*150;return{enonce:`Une planète est à ${nf(ua,1)} UA du Soleil. Quelle est cette distance en millions de km ? (1 UA ≈ 150 millions de km)`,indice:'Multiplie par 150.',correction:`${nf(ua,1)} × 150 = ${nf(km,0)} millions de km`,check:num(km,1e-6,'Millions de km')}}
];
/* ================= BANQUE : exercices rédigés et corrigés =================
   ['q', énoncé, [bonne réponse, autres…], explication]   → QCM corrigé automatiquement
   ['o', énoncé, indice, correction]                         → question ouverte, l’élève compare avec la correction */
const B={};
B['bio-01']=[
 ['q','Quelle cellule ne possède pas de noyau ?',['Une bactérie','Un globule blanc','Une cellule de feuille','Une levure'],'Les bactéries sont des procaryotes : leur ADN est libre dans le cytoplasme. La levure est un champignon unicellulaire eucaryote.'],
 ['q','Dans quel organite se déroule la respiration cellulaire ?',['La mitochondrie','Le chloroplaste','L’appareil de Golgi','Le noyau'],'La mitochondrie produit l’énergie (ATP) par la respiration cellulaire. Le chloroplaste fait la photosynthèse.'],
 ['q','Quel élément trouve-t-on dans une cellule végétale mais pas dans une cellule animale ?',['Une paroi cellulosique','Une membrane plasmique','Des mitochondries','Des ribosomes'],'Les cellules végétales ont en plus une paroi de cellulose, des chloroplastes et une grande vacuole.'],
 ['q','Le catabolisme correspond à :',['la dégradation de molécules, qui libère de l’énergie','la synthèse de molécules, qui consomme de l’énergie','la division de la cellule','la fabrication de l’ADN'],'Catabolisme = dégradation (libère de l’énergie) ; anabolisme = synthèse (consomme de l’énergie).'],
 ['o','Énonce les trois points de la théorie cellulaire.','Pense à : de quoi est fait un être vivant, quelle est la plus petite unité, et d’où vient une cellule.','1. Tous les êtres vivants sont constitués d’une ou plusieurs cellules.\n2. La cellule est la plus petite unité vivante.\n3. Toute cellule provient de la division d’une cellule préexistante.'],
 ['o','Décris la structure d’un acide aminé et dis comment les acides aminés forment une protéine.','Trois parties autour d’un carbone, et une liaison particulière.','Un acide aminé possède un groupe carboxyle –COOH, un groupe amine –NH₂ et un radical R qui varie (20 acides aminés différents). Les acides aminés s’enchaînent par des liaisons peptidiques pour former une chaîne : la protéine.'],
 ['q','Quel est le rôle des ribosomes ?',['La synthèse des protéines','Le stockage de l’ADN','La photosynthèse','La production d’ATP'],'Les ribosomes assemblent les acides aminés pour fabriquer les protéines (traduction).']
];
B['bio-02']=[
 ['q','Quelle expérience a montré que c’est l’ADN du virus, et non ses protéines, qui entre dans la bactérie ?',['Hershey et Chase (1952)','Griffith (1928)','Avery, MacLeod et McCarthy (1944)','Watson et Crick (1953)'],'Hershey et Chase ont marqué séparément l’ADN et les protéines du virus : seul l’ADN entre dans la bactérie.'],
 ['q','Quelle base trouve-t-on dans l’ARN mais pas dans l’ADN ?',['L’uracile (U)','La thymine (T)','La guanine (G)','L’adénine (A)'],'L’ARN contient A, U, G, C. L’uracile remplace la thymine.'],
 ['q','Où se déroule la transcription chez les eucaryotes ?',['Dans le noyau','Dans le cytoplasme, sur les ribosomes','Dans la mitochondrie','Dans l’appareil de Golgi'],'La transcription (ADN → ARNm) a lieu dans le noyau ; la traduction a lieu dans le cytoplasme.'],
 ['q','Le code génétique est dit redondant car :',['plusieurs codons peuvent coder le même acide aminé','il est le même chez tous les êtres vivants','chaque codon code plusieurs acides aminés','il contient trois codons stop'],'64 codons pour 20 acides aminés : plusieurs codons codent souvent le même acide aminé. « Universel » veut dire identique chez presque tous les êtres vivants.'],
 ['o','Compare l’ADN et l’ARN (sucre, bases, nombre de brins).','Trois différences.','ADN : sucre désoxyribose, bases A, T, G, C, deux brins complémentaires en double hélice.\nARN : sucre ribose, bases A, U, G, C, un seul brin.'],
 ['o','Explique ce que signifie « réplication semi-conservative ».','Que deviennent les deux brins de la molécule de départ ?','Lors de la réplication, les deux brins de l’ADN se séparent et chacun sert de modèle pour fabriquer un brin complémentaire. Chaque nouvelle molécule d’ADN contient donc un brin ancien et un brin nouveau.']
];
B['bio-03']=[
 ['q','Le brin codant de l’ADN a la même séquence que :',['l’ARN messager, avec T à la place de U','le brin transcrit','la protéine','l’ARN de transfert'],'Le brin codant (non transcrit) a la même séquence que l’ARNm ; l’ARNm est complémentaire du brin transcrit.'],
 ['q','Pendant la maturation de l’ARN pré-messager, on retire :',['les introns','les exons','la coiffe','les codons stop'],'L’excision-épissage retire les introns et raboute les exons.'],
 ['q','Dans quel sens l’ARN polymérase fabrique-t-elle l’ARN ?',['De 5’ vers 3’','De 3’ vers 5’','Dans les deux sens','Cela dépend du gène'],'Elle lit le brin matrice de 3’ vers 5’ et synthétise l’ARN de 5’ vers 3’.'],
 ['o','Explique comment un seul gène peut produire plusieurs protéines différentes.','Pense à la maturation de l’ARN.','Grâce à l’épissage alternatif : selon les cas, les exons de l’ARN pré-messager ne sont pas tous conservés ou sont assemblés différemment. On obtient plusieurs ARNm différents, donc plusieurs protéines, à partir d’un même gène.'],
 ['o','Cite les trois étapes de la traduction et décris-les en une phrase chacune.','Début, milieu, fin.','Initiation : le ribosome se fixe sur l’ARNm au codon AUG avec l’ARNt portant la méthionine.\nÉlongation : le ribosome avance codon par codon ; chaque ARNt apporte son acide aminé, relié au précédent par une liaison peptidique.\nTerminaison : au codon stop, la protéine est libérée et le ribosome se détache.']
];
B['bio-04']=[
 ['q','Combien de cellules obtient-on à la fin d’une méiose ?',['4 cellules haploïdes','2 cellules diploïdes','4 cellules diploïdes','2 cellules haploïdes'],'La méiose comporte deux divisions et donne 4 cellules à n chromosomes, génétiquement différentes.'],
 ['q','Pendant quelle phase l’ADN est-il répliqué ?',['La phase S de l’interphase','La prophase','L’anaphase','La télophase'],'La réplication a lieu en phase S de l’interphase, avant la division.'],
 ['q','Un individu de génotype A//a est :',['hétérozygote','homozygote dominant','homozygote récessif','haploïde'],'Deux allèles différents : hétérozygote.'],
 ['q','Lors de la méiose I, ce qui se sépare, ce sont :',['les chromosomes homologues','les chromatides sœurs','les gènes','les cellules filles identiques'],'Méiose I (réductionnelle) : séparation des homologues. Méiose II : séparation des chromatides.'],
 ['o','Compare mitose et méiose : nombre de divisions, nombre et type de cellules obtenues, rôle.','Fais un petit tableau à deux colonnes.','Mitose : 1 division, 2 cellules filles diploïdes (2n) identiques à la cellule mère ; sert à la croissance et à la réparation.\nMéiose : 2 divisions, 4 cellules haploïdes (n) génétiquement différentes ; sert à produire les gamètes.'],
 ['o','Définis : allèle, génotype, phénotype.','Version d’un gène, combinaison d’allèles, caractère observé.','Allèle : une version d’un gène.\nGénotype : l’ensemble des deux allèles qu’un individu possède pour un gène.\nPhénotype : le caractère observable qui résulte du génotype (et de l’environnement).']
];
B['bio-05']=[
 ['q','Le crossing-over se produit pendant :',['la prophase I de la méiose','l’anaphase I de la méiose','la mitose','la méiose II'],'Le crossing-over (brassage intrachromosomique) a lieu en prophase I, entre chromosomes homologues appariés.'],
 ['q','Le brassage interchromosomique est dû :',['à la répartition au hasard des chromosomes homologues en anaphase I','aux échanges de morceaux de chromatides','aux mutations','à la mitose'],'En anaphase I, chaque paire se sépare indépendamment des autres : 2ⁿ combinaisons.'],
 ['q','La trisomie 21 résulte le plus souvent :',['d’une mauvaise séparation des chromosomes pendant la méiose','d’un crossing-over normal','d’une mutation d’une seule base','d’une erreur de la mitose chez l’adulte'],'Un gamète reçoit deux chromosomes 21 au lieu d’un ; après fécondation, la cellule-œuf en a trois.'],
 ['o','Explique pourquoi deux frères et sœurs (non jumeaux) n’ont pas le même patrimoine génétique.','Cite les trois mécanismes de la reproduction sexuée qui créent de la diversité.','Chaque parent produit des gamètes tous différents grâce au brassage intrachromosomique (crossing-over en prophase I) et au brassage interchromosomique (répartition au hasard des homologues en anaphase I). Ensuite, la fécondation réunit au hasard un gamète de chaque parent. Les combinaisons possibles sont si nombreuses que chaque enfant est unique.']
];
B['bio-06']=[
 ['q','On croise deux lignées pures [A] × [a]. Toute la F1 est [A]. On en conclut que :',['l’allèle A est dominant','l’allèle a est dominant','les allèles sont codominants','le gène est lié au sexe'],'Les F1 sont hétérozygotes A//a et expriment [A] : A est dominant.'],
 ['q','Un test-cross consiste à croiser un individu avec :',['un homozygote récessif','un homozygote dominant','un hétérozygote','un individu de la F1'],'L’homozygote récessif ne donne que des allèles récessifs : les phénotypes des descendants révèlent les gamètes de l’individu testé.'],
 ['q','En F2 d’un dihybridisme avec gènes indépendants, les proportions sont :',['9/16, 3/16, 3/16, 1/16','1/4, 1/4, 1/4, 1/4','3/4, 1/4','1/2, 1/2'],'F1 × F1 avec deux gènes indépendants : 9/16, 3/16, 3/16, 1/16.'],
 ['q','Une personne de groupe sanguin AB illustre :',['la codominance','la dominance de A sur B','un gène lié au chromosome X','une mutation'],'Les allèles A et B s’expriment tous les deux : codominance.'],
 ['o','Pourquoi le daltonisme est-il plus fréquent chez les garçons ?','Le gène est porté par le chromosome X.','Le gène est sur le chromosome X et l’allèle responsable est récessif. Un garçon (XY) n’a qu’un X : s’il porte l’allèle, il est daltonien. Une fille (XX) doit avoir l’allèle sur ses deux X pour être atteinte, ce qui est plus rare.']
];
B['bio-07']=[
 ['q','Une mutation dans une cellule de la peau (somatique) :',['n’est pas transmise aux enfants','est toujours transmise aux enfants','touche tous les gamètes','est toujours mortelle'],'Seules les mutations des cellules germinales (lignée des gamètes) sont transmises à la descendance.'],
 ['q','Une délétion d’une seule base dans un gène a souvent un effet grave car :',['elle décale le cadre de lecture','elle crée toujours un codon stop immédiat','elle change un seul acide aminé','elle duplique le gène'],'Tous les codons suivants sont lus décalés : la protéine est très différente, ou raccourcie.'],
 ['q','Lequel n’est PAS un agent mutagène ?',['La lumière visible ordinaire','Les UV','Les rayons X','Certains produits chimiques'],'UV, rayons X et certaines molécules augmentent la fréquence des mutations.'],
 ['o','Explique comment la duplication d’un gène peut être à l’origine d’un nouveau gène.','Pense à ce que deviennent les deux copies.','Après une duplication (par exemple par un crossing-over inégal), une copie garde la fonction d’origine. L’autre copie peut accumuler des mutations sans danger pour l’individu et finir par acquérir une nouvelle fonction. On obtient une famille multigénique, comme celle des globines.'],
 ['o','Cite trois mécanismes de diversification du vivant qui ne passent pas par une modification des gènes de l’individu.','Associations entre espèces, croisements, apprentissage…','Exemples : les symbioses (lichens, mycorhizes), l’hybridation et la polyploïdie chez les végétaux, la transmission de comportements par apprentissage (chant des oiseaux). On peut aussi citer les transferts horizontaux de gènes entre espèces.']
];
B['bio-08']=[
 ['q','Quels sont les 4 symptômes de la réaction inflammatoire ?',['Rougeur, chaleur, gonflement, douleur','Fièvre, toux, fatigue, douleur','Rougeur, démangeaison, pâleur, froid','Gonflement, saignement, fièvre, frissons'],'Rougeur et chaleur (vasodilatation), gonflement (sortie de plasma), douleur (médiateurs sur les terminaisons nerveuses).'],
 ['q','La phagocytose se déroule dans cet ordre :',['Adhésion, ingestion, digestion, rejet','Ingestion, adhésion, rejet, digestion','Digestion, adhésion, ingestion, rejet','Adhésion, digestion, ingestion, rejet'],'Le phagocyte se colle au microbe, l’englobe, le digère puis rejette les déchets.'],
 ['q','L’immunité innée est :',['rapide et non spécifique','lente et spécifique','présente seulement après une vaccination','assurée uniquement par les anticorps'],'Elle agit immédiatement contre tout pathogène, sans mémoire.'],
 ['o','Explique comment l’immunité innée prépare l’immunité adaptative.','Le rôle des cellules dendritiques.','Les cellules dendritiques capturent les antigènes au site d’infection, migrent vers les ganglions lymphatiques et présentent l’antigène aux lymphocytes. Cela déclenche la réponse adaptative.'],
 ['o','Pourquoi un anti-inflammatoire ne guérit-il pas une infection ?','Sur quoi agit-il ?','Il diminue les symptômes de la réaction inflammatoire (douleur, gonflement) mais ne détruit pas le microbe. Ce sont les défenses immunitaires (ou un antibiotique pour une bactérie) qui l’éliminent.']
];
B['bio-09']=[
 ['q','Les anticorps sont produits par :',['les plasmocytes','les lymphocytes T CD8','les macrophages','les mastocytes'],'Les lymphocytes B activés se différencient en plasmocytes qui sécrètent les anticorps.'],
 ['q','Quelles cellules tuent les cellules infectées par un virus ?',['Les lymphocytes T cytotoxiques','Les plasmocytes','Les lymphocytes B','Les globules rouges'],'Les LT CD8 deviennent des LT cytotoxiques qui détruisent les cellules infectées.'],
 ['q','Le rôle des lymphocytes T CD4 est :',['de coordonner et stimuler les réponses B et T CD8','de produire des anticorps','de phagocyter les microbes','de tuer les cellules cancéreuses'],'Les LT CD4 (auxiliaires) sécrètent notamment l’interleukine 2, qui stimule la multiplication des LB et LT CD8 sélectionnés.'],
 ['q','Le principe de la vaccination repose sur :',['la mémoire immunitaire','la réaction inflammatoire','la phagocytose','les barrières naturelles'],'Le vaccin crée des cellules mémoire : au vrai contact, la réponse est plus rapide et plus forte.'],
 ['o','Décris les étapes de la réponse adaptative à médiation humorale, du contact avec l’antigène à l’élimination.','Sélection, amplification, différenciation, action.','1. Sélection : un LB dont le récepteur reconnaît l’antigène est activé.\n2. Amplification clonale : il se multiplie (aidé par les LT CD4 et l’interleukine 2).\n3. Différenciation : les LB deviennent des plasmocytes (et des cellules mémoire).\n4. Les plasmocytes sécrètent des anticorps qui se fixent sur l’antigène : complexe immun.\n5. Le complexe immun est éliminé par phagocytose.'],
 ['o','Compare la réponse au premier contact et au second contact avec le même antigène.','Délai, intensité, durée.','Au second contact, la réponse est plus rapide (délai plus court), plus intense (beaucoup plus d’anticorps) et plus durable, grâce aux cellules mémoire produites lors du premier contact.']
];
B['bio-10']=[
 ['q','Le VIH détruit principalement :',['les lymphocytes T CD4','les globules rouges','les lymphocytes B','les macrophages uniquement'],'Sans LT CD4, ni les LB ni les LT CD8 ne sont correctement activés : l’organisme ne se défend plus.'],
 ['q','On parle de phase SIDA quand :',['le taux de LT CD4 descend sous 200/mm³ et que des maladies opportunistes apparaissent','la personne devient séropositive','le virus entre dans l’organisme','les anticorps disparaissent'],'Être séropositif signifie seulement avoir des anticorps anti-VIH.'],
 ['q','Le diabète de type 1 est :',['une maladie auto-immune','une allergie','un déficit immunitaire acquis','une infection virale'],'Le système immunitaire détruit les cellules du pancréas qui produisent l’insuline.'],
 ['q','Dans une allergie, l’histamine est libérée par :',['les mastocytes','les plasmocytes','les LT CD8','les neurones'],'Lors d’un 2ᵉ contact, l’allergène se fixe sur les IgE portées par les mastocytes, qui libèrent l’histamine.'],
 ['o','Explique les deux temps d’une réaction allergique.','Premier contact puis contacts suivants.','1ᵉʳ contact (sensibilisation) : l’allergène déclenche la production d’anticorps IgE qui se fixent sur les mastocytes ; il n’y a pas de symptôme.\nContacts suivants : l’allergène se fixe sur ces IgE, les mastocytes libèrent de l’histamine, ce qui provoque les symptômes (rhinite, asthme, urticaire, voire choc anaphylactique).']
];
B['bio-11']=[
 ['q','Quelle est la valeur approximative du potentiel de repos d’un neurone ?',['−70 mV','+30 mV','0 mV','−200 mV'],'Au repos, l’intérieur du neurone est négatif : environ −70 mV.'],
 ['q','Un stimulus plus intense entraîne :',['des potentiels d’action plus nombreux (fréquence plus élevée)','des potentiels d’action plus grands','un potentiel de repos plus élevé','une synapse plus large'],'Le PA a toujours la même amplitude : l’intensité est codée en fréquence.'],
 ['q','Quel est le rôle de la gaine de myéline ?',['Accélérer la conduction du message nerveux','Produire les neurotransmetteurs','Recevoir les messages','Relier deux neurones'],'La myéline isole l’axone et rend la conduction beaucoup plus rapide.'],
 ['q','Dans une synapse chimique, le message passe grâce à :',['un neurotransmetteur libéré dans la fente synaptique','un courant électrique direct','le sang','la myéline'],'Le message électrique déclenche la libération d’un neurotransmetteur qui se fixe sur les récepteurs de la cellule suivante.'],
 ['o','Explique ce qu’est l’intégration au niveau d’un neurone.','Messages excitateurs et inhibiteurs.','Un neurone reçoit en même temps de nombreux messages, excitateurs et inhibiteurs, par ses synapses. Il les additionne : si la somme dépasse le seuil, il émet des potentiels d’action ; sinon, il reste au repos. C’est l’intégration.']
];
B['bio-12']=[
 ['q','Où se trouve le centre nerveux du réflexe myotatique ?',['Dans la moelle épinière','Dans le cortex moteur','Dans le cervelet','Dans le muscle'],'La boucle réflexe se ferme dans la moelle épinière, sans le cerveau.'],
 ['q','Le réflexe myotatique est monosynaptique car :',['il n’y a qu’une synapse entre le neurone sensitif et le motoneurone','il n’y a qu’un seul muscle','il ne dure qu’une milliseconde','il ne fait intervenir qu’un seul neurone'],'Le neurone sensitif fait directement synapse avec le motoneurone du muscle étiré.'],
 ['q','Le cortex moteur gauche commande :',['le côté droit du corps','le côté gauche du corps','les deux côtés de la même façon','seulement les jambes'],'Les voies motrices se croisent : chaque hémisphère commande le côté opposé.'],
 ['o','Cite dans l’ordre les éléments de l’arc réflexe du réflexe rotulien.','Du récepteur à l’effecteur.','Récepteur (fuseau neuromusculaire du muscle étiré) → neurone sensitif (corps cellulaire dans le ganglion rachidien) → centre nerveux (moelle épinière, une synapse) → motoneurone → effecteur (le muscle, qui se contracte).'],
 ['o','Pourquoi le muscle antagoniste se relâche-t-il pendant le réflexe myotatique ?','Un neurone supplémentaire intervient dans la moelle.','Le neurone sensitif active aussi un interneurone inhibiteur dans la moelle épinière. Celui-ci inhibe le motoneurone du muscle antagoniste, qui se relâche : le mouvement n’est pas freiné.'],
 ['o','Qu’est-ce que la plasticité cérébrale ? Donne un exemple.','Les cartes du cortex ne sont pas figées.','C’est la capacité du cerveau à modifier ses connexions et ses cartes motrices ou sensorielles. Exemples : la zone du cortex qui commande les doigts s’agrandit chez un pianiste qui s’entraîne ; après un AVC, d’autres zones peuvent prendre le relais.']
];
B['geo-01']=[
 ['q','Où se trouve la ceinture principale d’astéroïdes ?',['Entre Mars et Jupiter','Entre la Terre et Mars','Au-delà de Neptune','Entre Vénus et la Terre'],'La ceinture principale est entre Mars et Jupiter ; la ceinture de Kuiper est au-delà de Neptune.'],
 ['q','Quel est l’âge du système solaire ?',['Environ 4,6 milliards d’années','Environ 460 millions d’années','Environ 13,8 milliards d’années','Environ 46 millions d’années'],'Il s’est formé il y a 4,6 Ga par effondrement d’un nuage de gaz et de poussières.'],
 ['q','Pourquoi Pluton n’est-elle plus une planète ?',['Elle a été reclassée planète naine en 2006','Elle a été détruite','C’est un satellite de Neptune','C’est une étoile'],'Depuis 2006, Pluton est une planète naine.'],
 ['o','Cite trois caractéristiques qui rendent la Terre singulière dans le système solaire.','Eau, atmosphère, protection…','Exemples : sa distance au Soleil permet l’eau liquide ; sa masse retient une atmosphère ; son champ magnétique la protège du vent solaire ; elle a une activité interne (plaques, volcans) et une biosphère qui a enrichi l’atmosphère en dioxygène.']
];
B['geo-02']=[
 ['q','À quelle profondeur se situe la discontinuité de Gutenberg ?',['2 900 km','5 100 km','30 km','670 km'],'Gutenberg sépare le manteau du noyau, vers 2 900 km.'],
 ['q','Quelle discontinuité sépare la croûte du manteau ?',['Le Moho','Gutenberg','Lehmann','La LVZ'],'Moho : croûte / manteau, entre 5 et 60 km.'],
 ['q','Quelle preuve montre que le noyau externe est liquide ?',['Les ondes S ne le traversent pas','Les ondes P y accélèrent','Il est en fer','Il est très chaud'],'Les ondes S ne se propagent pas dans les liquides.'],
 ['q','La lithosphère comprend :',['la croûte et la partie rigide du manteau supérieur','seulement la croûte','le manteau et le noyau','seulement le manteau'],'Elle fait 100 à 150 km d’épaisseur et est découpée en plaques.'],
 ['o','Compare la croûte océanique et la croûte continentale (épaisseur, roche principale).','Deux chiffres et deux roches.','Croûte océanique : 5 à 10 km, surtout du basalte (et du gabbro).\nCroûte continentale : 30 à 60 km, surtout du granite. Elle est moins dense et plus épaisse.']
];
B['geo-03']=[
 ['q','Que se passe-t-il au niveau d’une dorsale océanique ?',['Les plaques s’écartent et de la croûte océanique se forme','Une plaque plonge sous une autre','Deux continents entrent en collision','Les plaques coulissent'],'C’est une frontière divergente.'],
 ['q','La formation de l’Himalaya est due à :',['une collision continentale','une subduction océanique','une dorsale','un point chaud'],'L’Inde est entrée en collision avec l’Asie.'],
 ['q','Pourquoi les fonds océaniques n’ont-ils jamais plus de 200 millions d’années ?',['La croûte océanique disparaît en subduction','Elle fond au contact de l’eau','Elle se transforme en granite','Elle est érodée par les courants'],'La croûte océanique, dense, plonge et disparaît dans les zones de subduction.'],
 ['q','La faille de San Andreas est une frontière :',['transformante','divergente','de subduction','de collision'],'Les plaques Pacifique et Nord-américaine coulissent l’une contre l’autre.'],
 ['o','Cite trois arguments de Wegener en faveur de la dérive des continents.','Formes des côtes, fossiles, climats.','1. Les côtes d’Afrique et d’Amérique du Sud s’emboîtent.\n2. On trouve les mêmes fossiles sur des continents aujourd’hui séparés par des océans.\n3. On trouve des traces d’anciens glaciers sur des continents aujourd’hui chauds, réparties de façon cohérente si on rassemble les continents.'],
 ['o','Quel est le principal moteur du mouvement des plaques ?','Que se passe-t-il dans les zones de subduction ?','La traction de la plaque plongeante (plus dense) dans les zones de subduction, associée à la convection du manteau, alimentée par la chaleur interne de la Terre (radioactivité).']
];
B['geo-04']=[
 ['q','Le granite est :',['une roche','un minéral','un cristal','un élément chimique'],'Le granite est formé de plusieurs minéraux : quartz, feldspaths, micas.'],
 ['q','Quelle est la brique de base des silicates ?',['Le tétraèdre SiO₄','Le cube NaCl','L’ion carbonate CO₃²⁻','La molécule H₂O'],'Les silicates (plus de 90 % de la lithosphère) sont construits à partir de tétraèdres SiO₄.'],
 ['q','Selon les séries de Bowen, quel minéral cristallise en dernier dans un magma ?',['Le quartz','L’olivine','Le pyroxène','L’amphibole'],'Les minéraux sombres (Fe-Mg) cristallisent d’abord, le quartz en dernier.'],
 ['o','Définis un minéral et une roche.','Homogène ou agrégat ?','Minéral : solide naturel homogène, à structure atomique ordonnée (cristal) et de composition chimique définie (ex. quartz SiO₂).\nRoche : assemblage cohérent de minéraux formé par un processus naturel (ex. granite).'],
 ['o','Cite les trois grandes familles de roches et leur origine.','Feu, transformation, dépôt.','Magmatiques : refroidissement d’un magma.\nMétamorphiques : transformation à l’état solide sous l’effet de la pression et de la température.\nSédimentaires : dépôt et consolidation de sédiments à la surface.']
];
B['geo-05']=[
 ['q','Une roche à texture grenue a refroidi :',['lentement, en profondeur','rapidement, en surface','au contact de l’eau','sans cristalliser'],'Tous les minéraux ont eu le temps de grossir : roche plutonique (granite, gabbro).'],
 ['q','Le basalte est une roche :',['volcanique à texture microlithique','plutonique à texture grenue','métamorphique','sédimentaire'],'Refroidissement rapide en surface : microlithes, phénocristaux et verre.'],
 ['q','Quelle roche plutonique a la même composition que le basalte ?',['Le gabbro','Le granite','La rhyolite','Le gneiss'],'Basalte et gabbro ont la même composition, mais pas la même texture.'],
 ['q','Une roche leucocrate est :',['claire et riche en silice','sombre et riche en fer et magnésium','formée en surface','toujours volcanique'],'Leucocrate : moins de 40 % de minéraux colorés (ex. granite).'],
 ['o','On observe une roche avec de grands cristaux dispersés dans une pâte fine contenant du verre. Où et comment s’est-elle formée ?','Pense aux deux temps de refroidissement.','C’est une texture microlithique : les phénocristaux ont commencé à cristalliser lentement en profondeur, puis le magma est remonté et a refroidi rapidement en surface (microlithes et verre). C’est une roche volcanique (ex. basalte, andésite).']
];
B['geo-06']=[
 ['q','Le métamorphisme se fait :',['à l’état solide','à l’état liquide','à la surface de la Terre','uniquement dans les volcans'],'Si la roche fond, c’est l’anatexie : on passe au domaine magmatique.'],
 ['q','Quelle roche métamorphique provient du calcaire ?',['Le marbre','Le quartzite','Le gneiss','L’éclogite'],'Calcaire → marbre ; grès → quartzite.'],
 ['q','Quelle est la bonne série quand la pression et la température augmentent ?',['argile → schiste → micaschiste → gneiss','gneiss → micaschiste → schiste → argile','argile → gneiss → schiste → micaschiste','schiste → argile → gneiss → micaschiste'],'Plus P et T augmentent, plus le métamorphisme est intense.'],
 ['q','La schistosité correspond à :',['l’alignement des minéraux perpendiculairement à la pression','la fusion partielle de la roche','la présence de fossiles','des bulles de gaz'],'C’est un signe de métamorphisme sous contrainte.'],
 ['o','Différencie le métamorphisme de contact et le métamorphisme régional.','Taille de la zone et cause.','Contact : autour d’un magma qui monte, la chaleur transforme les roches voisines sur une zone limitée (auréole).\nRégional : sur de très grands volumes, lors de la formation des chaînes de montagnes et en subduction (pression et température).']
];
B['geo-07']=[
 ['q','Dans quel ordre se forme une roche sédimentaire ?',['Altération, transport, sédimentation, diagenèse','Diagenèse, transport, altération, sédimentation','Sédimentation, altération, diagenèse, transport','Transport, altération, diagenèse, sédimentation'],'La diagenèse transforme le sédiment meuble en roche dure.'],
 ['q','Le grès est une roche :',['détritique, formée de sable cimenté','biogène, formée de coquilles','chimique, formée par évaporation','magmatique'],'Sable cimenté = grès ; galets = conglomérat ; particules fines = argile.'],
 ['q','Quelle roche fait effervescence avec l’acide chlorhydrique ?',['Le calcaire','Le granite','Le grès','Le basalte'],'Le calcaire (CaCO₃) libère du CO₂ au contact de l’acide.'],
 ['q','Le sel gemme et le gypse sont des roches :',['chimiques (évaporites)','détritiques','biogènes','métamorphiques'],'Elles se forment par évaporation de l’eau et précipitation des ions.'],
 ['o','Des grains de sable sont petits et bien arrondis. Que peut-on dire de leur transport ?','Taille et forme changent avec la distance.','Ils ont subi un transport long : en voyageant, les grains s’usent, deviennent plus petits et plus arrondis.']
];
B['geo-08']=[
 ['q','Une faille qui coupe trois couches est :',['plus récente que ces trois couches','plus ancienne que ces couches','du même âge que la couche du milieu','impossible à dater'],'Principe de recoupement.'],
 ['q','Quand ont disparu les dinosaures (non aviens) ?',['Il y a 66 millions d’années','Il y a 250 millions d’années','Il y a 540 millions d’années','Il y a 2 millions d’années'],'Crise de la fin du Crétacé, limite Mésozoïque / Cénozoïque.'],
 ['q','Un bon fossile stratigraphique est une espèce qui a vécu :',['peu de temps, abondante et répandue','longtemps, rare et localisée','longtemps et partout','peu de temps dans un seul lac'],'Ex. ammonites, trilobites.'],
 ['q','Un galet de granite inclus dans une couche de grès est :',['plus ancien que le grès','plus récent que le grès','du même âge','impossible à comparer'],'Principe d’inclusion.'],
 ['q','Quelle ère est celle des dinosaures ?',['Le Mésozoïque','Le Paléozoïque','Le Cénozoïque','L’Archéen'],'Mésozoïque (ère secondaire) : −250 à −66 Ma.'],
 ['o','Énonce les principes de superposition et de continuité.','Une couche par rapport à celle du dessous ; une même couche à deux endroits.','Superposition : une couche est plus récente que celle qu’elle recouvre (si les couches n’ont pas été renversées).\nContinuité : une même couche a le même âge sur toute son étendue.']
];
B['geo-09']=[
 ['q','La demi-vie d’un élément radioactif est :',['le temps pour que la moitié des atomes pères se désintègre','la moitié de l’âge de la roche','le temps de vie d’un atome','le temps pour que tous les atomes disparaissent'],'Après chaque demi-vie, il reste la moitié des atomes pères.'],
 ['q','Pourquoi ne peut-on pas dater un dinosaure au carbone 14 ?',['Après 50 000 ans il ne reste presque plus de ¹⁴C','Les dinosaures ne contenaient pas de carbone','Le ¹⁴C se désintègre trop lentement','Les os ne se fossilisent pas'],'On date plutôt les roches volcaniques qui encadrent le fossile, avec un couple à longue demi-vie.'],
 ['o','Explique le principe de la datation absolue.','Élément père, élément fils, vitesse constante.','Un élément radioactif (père) se désintègre en élément fils à une vitesse constante, connue (demi-vie). En mesurant les quantités de père et de fils dans un minéral, on calcule le temps écoulé depuis la fermeture du système (cristallisation du minéral, ou mort de l’être vivant pour le ¹⁴C).']
];
B['geo-10']=[
 ['q','Un fossile de faciès sert à :',['reconstituer l’environnement ancien','dater précisément une couche','mesurer l’âge absolu','calculer la demi-vie'],'C’est le fossile stratigraphique qui sert à dater.'],
 ['q','Quels êtres vivants ont enrichi l’atmosphère en dioxygène ?',['Les cyanobactéries','Les dinosaures','Les mammifères','Les champignons'],'Leur photosynthèse a rendu l’atmosphère oxydante au Protérozoïque.'],
 ['q','Quelle condition favorise la fossilisation ?',['Un enfouissement rapide à l’abri de l’oxygène','Une exposition longue à l’air libre','Une température très élevée','Un sol très acide et oxygéné'],'L’enfouissement rapide évite la décomposition.'],
 ['o','Remets dans l’ordre les grandes étapes de l’évolution de la vie : conquête des continents, eucaryotes, procaryotes, pluricellulaires.','Du plus simple au plus complexe.','Procaryotes → eucaryotes → pluricellulaires → conquête des continents.'],
 ['o','Qu’est-ce qu’une crise biologique ? Donne un exemple.','Extinction massive et date.','C’est la disparition d’une grande partie des espèces en peu de temps à l’échelle géologique (jusqu’à 70 à 90 %). Exemples : la crise de la fin du Permien (−250 Ma) ou celle de la fin du Crétacé (−66 Ma, disparition des dinosaures non aviens). Elles servent de limites entre les ères.']
];
B['francais-01']=[
 ['q','Candide est :',['un conte philosophique','un roman réaliste','une pièce de théâtre','un recueil de poèmes'],'Voltaire utilise un récit simple et merveilleux pour transmettre une critique.'],
 ['q','Quelle philosophie Voltaire critique-t-il à travers Pangloss ?',['L’optimisme','Le scepticisme','Le stoïcisme','L’existentialisme'],'« Tout est au mieux dans le meilleur des mondes possibles. »'],
 ['q','« L’eau bout à 100 °C. » Quelle est la valeur de ce présent ?',['Présent de vérité générale','Présent de narration','Présent d’énonciation','Présent d’habitude passée'],'C’est un fait toujours vrai.'],
 ['q','Dans un récit au passé, le passé simple sert surtout à :',['raconter les actions de premier plan','décrire le décor','exprimer une habitude','parler au moment présent'],'L’imparfait sert à l’arrière-plan (description, habitude).'],
 ['q','Qui a inventé la notion d’utopie ?',['Thomas More','Voltaire','Rousseau','Montesquieu'],'Thomas More, Utopia (1516).'],
 ['o','Pourquoi peut-on dire que l’Eldorado est un « miroir » de l’Europe ?','Que montre une société parfaite, par contraste ?','En décrivant une société idéale (abondance, tolérance, pas de prisons, sciences), Voltaire fait ressortir par contraste les défauts de la France du XVIIIᵉ siècle : misère, intolérance, injustice. Ce n’est pas un modèle à copier tel quel (Candide le quitte), mais un moyen de critiquer.'],
 ['o','Explique le sens de la phrase de l’esclave de Surinam : « C’est à ce prix que vous mangez du sucre en Europe. »','Qui paie le prix ? Qui en profite ?','L’esclave mutilé montre que le confort des Européens (le sucre) repose sur la souffrance des esclaves dans les plantations. Voltaire dénonce l’esclavage et l’hypocrisie de ceux qui en profitent sans y penser.']
];
B['francais-02']=[
 ['q','Un texte de 1 200 mots doit être réduit au sixième, avec une tolérance de ± 10 %. Combien de mots peut compter le résumé ?',['Entre 180 et 220 mots','Entre 150 et 250 mots','Exactement 200 mots','Entre 270 et 330 mots'],'1 200 / 6 = 200 mots ; 10 % de 200 = 20 ; donc de 180 à 220 mots.'],
 ['q','Selon la règle de comptage du résumé, combien de mots compte « l’enfant » ?',['2','1','3','0'],'Un mot = ce qui est entre deux espaces ou apostrophes : l’ + enfant = 2 mots (comme « l’homme »).'],
 ['q','Dans un résumé, on peut :',['reformuler les idées dans l’ordre du texte','donner son avis à la fin','écrire « l’auteur pense que »','recopier les phrases importantes'],'Le résumé reste fidèle, objectif, garde l’énonciation de l’auteur et reformule.'],
 ['q','Que fait-on des exemples du texte dans un résumé ?',['On les supprime ou on les résume d’un mot','On les recopie tous','On en ajoute d’autres','On les met entre guillemets'],'Les arguments sont essentiels ; les exemples ne font qu’illustrer.'],
 ['o','Cite les grandes étapes de la méthode du résumé.','Lire, repérer, planifier, rédiger, compter.','1. Lire plusieurs fois le texte et chercher les mots difficiles.\n2. Trouver le thème et la thèse.\n3. Souligner les idées principales et encadrer les connecteurs logiques.\n4. Dégager le plan.\n5. Séparer arguments et exemples.\n6. Reformuler avec ses mots, dans l’ordre du texte, en gardant les liens logiques.\n7. Compter les mots et l’indiquer à la fin.'],
 ['o','Résume en une phrase (20 mots maximum) : « Beaucoup pensent que les écrans isolent les jeunes. Pourtant, ils leur permettent aussi de garder le contact avec leurs amis, de rejoindre des groupes qui partagent leurs passions et même de s’engager pour des causes. Les écrans ne sont donc pas seulement un facteur d’isolement. »','Garde la concession et la conclusion, sans les exemples détaillés.','Proposition : « Les écrans, souvent accusés d’isoler les jeunes, favorisent aussi leurs liens sociaux et leur engagement. » (15 mots)\nOn garde l’idée adverse, la réfutation et la conclusion ; on remplace la liste d’exemples par un terme général.']
];
B['francais-03']=[
 ['q','« Il pleuvait ; pourtant, nous sommes sortis. » Quel lien logique exprime « pourtant » ?',['L’opposition','La cause','La conséquence','L’addition'],'Pourtant, mais, toutefois, en revanche : opposition.'],
 ['q','Quel connecteur exprime la conséquence ?',['Si bien que','Puisque','Bien que','De plus'],'Donc, c’est pourquoi, de sorte que, si bien que, ainsi : conséquence.'],
 ['q','Quel connecteur exprime la cause ?',['Puisque','Donc','Pourtant','En outre'],'Car, parce que, puisque, grâce à, en raison de : cause.'],
 ['q','Ce champignon est … : il ne faut pas le manger.',['vénéneux','venimeux','venin','vénérable'],'Vénéneux : qu’on ne doit pas manger. Venimeux : qui pique ou mord.'],
 ['q','Une décennie dure :',['10 ans','10 jours','100 ans','10 mois'],'Décade = 10 jours ; décennie = 10 ans.'],
 ['q','Le médecin a … ce médicament (il l’a conseillé).',['prescrit','proscrit','proscrire','prescrire'],'Prescrire = recommander ; proscrire = interdire.'],
 ['q','Le criminel a … un vol.',['perpétré','perpétué','perpétuel','perpétuité'],'Perpétrer = commettre (un crime) ; perpétuer = faire durer.'],
 ['q','« Certes, ce projet coûte cher, mais il créera des emplois. » Quel procédé est utilisé ?',['La concession','La comparaison','La cause','L’addition'],'On admet un argument adverse (certes), puis on le réfute (mais).'],
 ['o','Relie ces deux phrases avec un connecteur de conséquence, puis avec un connecteur de cause : « La route était verglacée. Le car a pris du retard. »','La cause est le verglas.','Conséquence : « La route était verglacée, si bien que le car a pris du retard. » (ou donc, c’est pourquoi)\nCause : « Le car a pris du retard parce que la route était verglacée. » (ou car, en raison du verglas)']
];
B['chimie-01']=[
 ['q','Deux isotopes d’un même élément ont :',['le même nombre de protons mais pas le même nombre de neutrons','le même nombre de neutrons mais pas de protons','le même nombre de masse','des propriétés chimiques très différentes'],'Ex. ¹²C et ¹⁴C : 6 protons tous les deux, 6 et 8 neutrons.'],
 ['q','Dans la classification, les éléments d’une même colonne ont :',['la même structure de la couche de valence','le même nombre de couches','le même nombre de masse','le même nombre de neutrons'],'D’où des propriétés chimiques voisines (alcalins, halogènes, gaz nobles).'],
 ['o','Énonce le principe de Pauli et la règle de Hund.','Combien d’électrons par case ? Comment remplir une sous-couche ?','Pauli : une case quantique contient au plus 2 électrons, de spins opposés.\nHund : dans une sous-couche, les électrons occupent d’abord le plus de cases possible, avec des spins parallèles, avant de s’apparier.']
];
B['chimie-02']=[
 ['q','Un doublet non liant est :',['une paire d’électrons de valence qui ne participe pas à une liaison','une liaison double','un électron seul','une paire d’électrons partagée entre deux atomes'],'Les doublets non liants comptent dans la géométrie (modèle de Gillespie).'],
 ['o','Écris la formule de Lewis de l’eau H₂O en expliquant ta démarche.','Électrons de valence : H = 1, O = 6.','Électrons de valence : 2 × 1 + 6 = 8, soit 4 doublets.\nO est lié à chaque H par un doublet liant (2 doublets liants), et porte 2 doublets non liants. O respecte l’octet (4 doublets autour de lui), chaque H respecte le duet.\nAvec 4 doublets autour de O, dont 2 non liants, la molécule est coudée (≈ 105°).']
];
B['chimie-03']=[
 ['q','Une chaîne carbonée saturée contient :',['uniquement des liaisons simples C–C','au moins une double liaison','un cycle','un atome d’oxygène'],'Insaturée = au moins une double ou triple liaison.'],
 ['q','Le 2-méthylbutane a pour formule brute :',['C₅H₁₂','C₄H₁₀','C₆H₁₄','C₅H₁₀'],'Chaîne de 4 C + 1 méthyle = 5 C ; alcane : C₅H₁₂. C’est un isomère du pentane.'],
 ['o','L’éthanol et le méthoxyméthane ont la même formule brute C₂H₆O. Comment les appelle-t-on ? Ont-ils les mêmes propriétés ?','Même formule brute, formules développées différentes.','Ce sont des isomères de constitution (ici, de fonction : un alcool et un éther). Ils n’ont pas les mêmes propriétés : l’éthanol bout à 78,5 °C, le méthoxyméthane à −25 °C.']
];
B['chimie-04']=[
 ['q','Quel est l’élément le plus électronégatif ?',['Le fluor','L’oxygène','Le chlore','Le sodium'],'L’électronégativité augmente vers la droite et vers le haut de la classification.'],
 ['q','Le sel (ionique) se dissout bien dans :',['l’eau, solvant polaire','l’huile, solvant apolaire','le cyclohexane','aucun solvant'],'« Qui se ressemble s’assemble » : un solvant polaire dissout les espèces polaires et ioniques.'],
 ['o','CO₂ possède deux liaisons polarisées. Pourquoi la molécule est-elle apolaire ?','Regarde sa géométrie.','CO₂ est linéaire (O=C=O). Les deux liaisons C=O sont polarisées de la même façon mais dans des directions opposées : les charges partielles se compensent, le centre des δ+ et celui des δ− sont confondus sur le carbone. La molécule est donc apolaire.']
];
B['chimie-05']=[
 ['q','Dans la représentation de Cram, un triangle hachuré représente une liaison :',['vers l’arrière de la feuille','vers l’avant de la feuille','dans le plan de la feuille','double'],'Triangle plein : vers l’avant ; trait simple : dans le plan.'],
 ['q','Deux énantiomères sont :',['images l’un de l’autre dans un miroir et non superposables','identiques','des isomères de constitution','des conformations différentes'],'Une molécule chirale a un énantiomère.'],
 ['q','Le passage d’une conformation à une autre se fait :',['par rotation autour d’une liaison simple','en cassant une liaison','en changeant la formule brute','par une réaction chimique'],'Deux conformations correspondent à la même molécule.'],
 ['q','Le but-2-ène où les deux CH₃ sont du même côté de la double liaison est :',['l’isomère Z','l’isomère E','un énantiomère','une conformation'],'Z : groupes prioritaires du même côté ; E : de part et d’autre.'],
 ['q','Quelle conformation de l’éthane est la plus stable ?',['Décalée','Éclipsée','Les deux sont aussi stables','Aucune'],'En conformation décalée, les atomes d’hydrogène sont le plus éloignés possible.'],
 ['o','Donne les trois types d’isomérie de constitution avec un exemple pour chacun.','Chaîne, position, fonction.','De chaîne : pentane et 2-méthylbutane (C₅H₁₂).\nDe position : pentan-1-ol et pentan-2-ol.\nDe fonction : un alcool et un éther de même formule brute (éthanol et méthoxyméthane, C₂H₆O).']
];
B['chimie-06']=[
 ['q','Que reste-t-il constant lors d’une dilution ?',['La quantité de matière de soluté','La concentration','Le volume','La masse de solution'],'On ajoute seulement du solvant : n = C₁V₁ = C₂V₂.'],
 ['q','Quelle verrerie utilise-t-on pour prélever précisément la solution mère lors d’une dilution ?',['Une pipette jaugée','Un bécher','Une éprouvette graduée','Un erlenmeyer'],'On prélève à la pipette jaugée, puis on complète dans une fiole jaugée.'],
 ['o','Décris le protocole de préparation de 100 mL d’une solution par dissolution.','Peser, introduire, dissoudre, compléter, homogénéiser.','1. Calculer et peser la masse m de soluté (m = C × V × M) dans une coupelle.\n2. L’introduire dans une fiole jaugée de 100 mL avec un entonnoir, rincer la coupelle avec de l’eau.\n3. Remplir aux trois quarts avec de l’eau et agiter pour dissoudre.\n4. Compléter avec de l’eau jusqu’au trait de jauge.\n5. Boucher et retourner plusieurs fois pour homogénéiser.']
];
B['chimie-07']=[
 ['q','Lequel est une transformation chimique ?',['La combustion du butane','L’ébullition de l’eau','La fonte de la glace','La dissolution du sucre'],'Des espèces disparaissent (butane, dioxygène) et d’autres apparaissent (CO₂, eau).'],
 ['q','Un ion spectateur :',['est présent mais ne participe pas à la réaction','est consommé par la réaction','est formé par la réaction','est toujours un cation'],'Il ne figure pas dans l’équation de la réaction.'],
 ['o','Énonce la loi de Lavoisier et explique son lien avec l’équilibrage des équations.','Rien ne se perd…','« Rien ne se perd, rien ne se crée, tout se transforme. » La masse totale se conserve, car les atomes se conservent. C’est pourquoi on équilibre les équations : chaque élément (et la charge) doit apparaître en même quantité de chaque côté.']
];
B['maths-01']=[
 ['q','Résoudre une équation, c’est :',['trouver toutes les valeurs de l’inconnue qui rendent l’égalité vraie','trouver une seule valeur qui marche','simplifier l’expression','calculer l’expression pour x = 0'],'L’ensemble des solutions peut contenir 0, 1 ou plusieurs valeurs.'],
 ['q','Quand on multiplie les deux membres d’une inéquation par un nombre négatif :',['on change le sens de l’inégalité','le sens ne change pas','on change le signe de x seulement','c’est interdit'],'Ex. −2x < 6 donne x > −3.']
];
B['maths-03']=[
 ['o','Démontre que pour tout nombre x : (x + 1)² − (x − 1)² = 4x.','Développe chaque carré avec les identités remarquables.','(x + 1)² = x² + 2x + 1 et (x − 1)² = x² − 2x + 1.\nDonc (x + 1)² − (x − 1)² = x² + 2x + 1 − x² + 2x − 1 = 4x.\nAutre méthode : a² − b² = (a − b)(a + b) = (2)(2x) = 4x.']
];
B['maths-05']=[
 ['o','Le périmètre d’un rectangle est 30 cm et sa longueur mesure 3 cm de plus que sa largeur. Trouve ses dimensions.','Appelle x la largeur et écris le périmètre.','Largeur x, longueur x + 3.\nPérimètre : 2(x + x + 3) = 30, donc 4x + 6 = 30, donc x = 6.\nLargeur 6 cm, longueur 9 cm. Vérification : 2 × (6 + 9) = 30.']
];
B['maths-08']=[
 ['q','Deux droites sont parallèles si :',['elles ont le même coefficient directeur','elles ont la même ordonnée à l’origine','leurs coefficients directeurs sont opposés','elles passent par l’origine'],'y = mx + p et y = m’x + p’ sont parallèles si m = m’.'],
 ['q','La droite d’équation y = 3 est :',['horizontale','verticale','passe par l’origine','de coefficient directeur 3'],'Son coefficient directeur est 0.']
];
B['maths-10']=[
 ['o','Un rectangle a une aire de 24 m² et sa longueur mesure 2 m de plus que sa largeur. Trouve ses dimensions.','Écris une équation du second degré en x = largeur.','x(x + 2) = 24, donc x² + 2x − 24 = 0.\nΔ = 4 + 96 = 100, √Δ = 10.\nx₁ = (−2 − 10)/2 = −6 (impossible, une longueur est positive) ; x₂ = (−2 + 10)/2 = 4.\nLargeur 4 m, longueur 6 m.']
];
/* ================= AJOUTS DE JANVIER 2027 (cours Moodle) ================= */
const d1=(v,l,u)=>num(v,0.051/Math.abs(v),l,u);          // réponse au dixième
const rad=x=>x*Math.PI/180;
const pif=(n,d)=>{const f=F(n,d);if(f.n===0)return'0';const a=Math.abs(f.n);return(f.n<0?'−':'')+(a===1?'':a)+'π'+(f.d===1?'':'/'+f.d)};
const TRIP=[[3,4,5],[6,8,10],[5,12,13],[8,15,17],[9,12,15],[12,16,20],[7,24,25]];
G['maths-11']=[
 d=>{const ang=int(20,70),L0=int(4,20);const cas=pick(['sin','cos','tan']);
  const t={sin:{k:'l’hypoténuse BC',q:'AC',f:`sin B = AC / BC`,v:L0*Math.sin(rad(ang)),c:`AC = ${L0} × sin ${ang}°`},
   cos:{k:'l’hypoténuse BC',q:'AB',f:`cos B = AB / BC`,v:L0*Math.cos(rad(ang)),c:`AB = ${L0} × cos ${ang}°`},
   tan:{k:'le côté AB',q:'AC',f:`tan B = AC / AB`,v:L0*Math.tan(rad(ang)),c:`AC = ${L0} × tan ${ang}°`}}[cas];
  return{enonce:`ABC est un triangle rectangle en A. L’angle B mesure ${ang}° et ${t.k} mesure ${L0} cm.\nCalcule ${t.q}, arrondi au dixième de cm.`,indice:'Par rapport à l’angle B : AC est le côté opposé, AB le côté adjacent, BC l’hypoténuse. Puis SOH CAH TOA.',
   correction:L([t.f,`Donc ${t.c}`,`${t.q} ≈ ${nf(t.v,1)} cm`]),check:d1(t.v,t.q+' =','cm')}},
 d=>{const hyp=int(8,20),op=int(3,hyp-2);const sn=rnd()<.5;const a=(sn?Math.asin(op/hyp):Math.acos(op/hyp))*180/Math.PI;
  return{enonce:`ABC est rectangle en A, avec BC = ${hyp} cm et ${sn?'AC':'AB'} = ${op} cm.\nCalcule la mesure de l’angle B, arrondie au degré.`,indice:sn?'AC est opposé à B et BC est l’hypoténuse : utilise le sinus, puis arcsin.':'AB est adjacent à B et BC est l’hypoténuse : utilise le cosinus, puis arccos.',
   correction:L([`${sn?'sin':'cos'} B = ${op}/${hyp}`,`B = ${sn?'arcsin':'arccos'}(${op}/${hyp}) ≈ ${nf(a,1)}°, soit environ ${Math.round(a)}°`]),check:num(Math.round(a),0.6/Math.round(a),'Angle B =','°')}},
 d=>{const[a,b,c]=pick(TRIP);const h=rnd()<.5;
  return{enonce:h?`ABC est rectangle en A, avec AB = ${a} cm et AC = ${b} cm. Calcule BC.`:`ABC est rectangle en A, avec BC = ${c} cm et AB = ${a} cm. Calcule AC.`,indice:'Pythagore : BC² = AB² + AC², où BC est l’hypoténuse.',
   correction:h?L([`BC² = ${a}² + ${b}² = ${a*a} + ${b*b} = ${c*c}`,`BC = √${c*c} = ${c} cm`]):L([`AC² = BC² − AB² = ${c*c} − ${a*a} = ${b*b}`,`AC = √${b*b} = ${b} cm`]),check:num(h?c:b,1e-9,h?'BC =':'AC =','cm')}},
 d=>{const[a,b,c]=pick(TRIP);const ok=rnd()<.5;const c2=ok?c:c+1;const s=a*a+b*b;
  return{enonce:`Un triangle a pour côtés ${a} cm, ${b} cm et ${c2} cm. Est-il rectangle ?`,indice:'Compare le carré du plus grand côté avec la somme des carrés des deux autres.',
   correction:L([`${c2}² = ${c2*c2} et ${a}² + ${b}² = ${s}`,ok?'Les deux résultats sont égaux : d’après la réciproque de Pythagore, le triangle est rectangle.':'Les deux résultats sont différents : le triangle n’est pas rectangle.']),check:qcm(['Oui','Non'],ok?'Oui':'Non')}},
 d=>{const[a,b,c]=pick(TRIP.slice(0,4));const g=F(a,c),r=F(b,c);
  return{enonce:`a est un angle aigu et cos a = ${fs(g)}. Calcule sin a (valeur exacte).`,indice:'cos² a + sin² a = 1, et le sinus d’un angle aigu est positif.',
   correction:L([`sin² a = 1 − (${fs(g)})² = 1 − ${g.n*g.n}/${g.d*g.d} = ${r.n*r.n}/${r.d*r.d}`,`sin a est positif, donc sin a = ${fs(r)}`]),check:num(fv(r),1e-3,'sin a =')}},
 d=>{const T={30:['√3/2','1/2','√3/3'],45:['√2/2','√2/2','1'],60:['1/2','√3/2','√3']};const a=pick([30,45,60]),i=int(0,2);const good=T[a][i];
  const autres=shuffle(['√3/2','1/2','√2/2','√3','√3/3','1'].filter(x=>x!==good)).slice(0,3);
  return{enonce:`Quelle est la valeur exacte de ${['cos','sin','tan'][i]} ${a}° ?`,indice:'Revois le tableau des valeurs exactes de la fiche.',correction:`Pour ${a}° : cos = ${T[a][0]} ; sin = ${T[a][1]} ; tan = ${T[a][2]}.`,check:qcm([good,...autres],good)}}
];
const ANG=[[1,6,'√3/2','1/2'],[1,4,'√2/2','√2/2'],[1,3,'1/2','√3/2'],[1,2,'0','1'],[2,3,'−1/2','√3/2'],[3,4,'−√2/2','√2/2'],[5,6,'−√3/2','1/2'],[1,1,'−1','0']];
G['maths-12']=[
 d=>{const a=pick(d===0?[30,45,60,90,180]:[30,45,60,90,120,135,150,210,240,270,300,330]);const good=pif(a,180);
  const c=[...new Set([pif(a,360),pif(a,90),pif(a+30,180),pif(a+45,180),pif(a+15,180)])].filter(x=>x!==good).slice(0,3);
  return{enonce:`Convertis ${a}° en radians.`,indice:'180° = π radians : multiplie par π/180.',correction:`${a} × π/180 = ${good}`,check:qcm([good,...c],good)}},
 d=>{const[n,q]=pick([[1,6],[1,4],[1,3],[2,3],[3,4],[5,6],[3,2],[5,4],[7,6],[4,3]]);const v=n*180/q;
  return{enonce:`Convertis ${pif(n,q)} radians en degrés.`,indice:'π radians = 180°.',correction:`${pif(n,q)} = ${n===1?'':n+' × '}180 / ${q} = ${v}°`,check:num(v,1e-9,'Angle','°')}},
 d=>{const[n,q]=pick([[1,3],[1,4],[1,6],[2,3],[3,4],[5,6],[-1,3],[-1,4],[-2,3],[-5,6]]);const k=nz(d===0?-2:-5,d===0?2:5);const N=n+2*k*q;const good=pif(n,q);
  const c=[...new Set([pif(-n,q),pif(n>0?n-q:n+q,q),pif(n>0?q-n:-q-n,q),pif(n+2*q,q)])].filter(x=>x!==good).slice(0,3);
  return{enonce:`Donne la mesure principale de l’angle ${pif(N,q)}.`,indice:'Ajoute ou retire des tours complets (2π) jusqu’à arriver dans ]−π ; π].',
   correction:L([`${pif(N,q)} ${k>0?'−':'+'} ${Math.abs(k)} × 2π = ${good}`,`${good} est bien dans ]−π ; π].`]),check:qcm([good,...c],good)}},
 d=>{const[n,q,c,s]=pick(d===0?ANG.slice(0,4):ANG);const co=rnd()<.5;const good=co?c:s;
  const aut=shuffle(['√3/2','1/2','√2/2','−1/2','−√3/2','−√2/2','0','1','−1'].filter(x=>x!==good)).slice(0,3);
  return{enonce:`Quelle est la valeur de ${co?'cos':'sin'}(${pif(n,q)}) ?`,indice:'Place le point sur le cercle : le cosinus est l’abscisse, le sinus est l’ordonnée.',correction:`Au point ${pif(n,q)} : cos = ${c} et sin = ${s}.`,check:qcm([good,...aut],good)}},
 d=>{const[e,good,w]=pick([['cos(−x)','cos x','la fonction cosinus est paire'],['sin(−x)','−sin x','la fonction sinus est impaire'],['cos(π − x)','−cos x','les deux points sont symétriques par rapport à l’axe vertical'],['sin(π − x)','sin x','les deux points ont la même ordonnée'],['cos(π + x)','−cos x','les deux points sont symétriques par rapport à O'],['sin(π + x)','−sin x','les deux points sont symétriques par rapport à O'],['cos(π/2 − x)','sin x','sinus et cosinus s’échangent pour des angles complémentaires'],['sin(π/2 − x)','cos x','sinus et cosinus s’échangent pour des angles complémentaires']]);
  return{enonce:`Simplifie : ${e}`,indice:'Dessine le cercle trigonométrique et place les deux points.',correction:`${e} = ${good}, car ${w}.`,check:qcm(['cos x','−cos x','sin x','−sin x'],good)}},
 d=>{const[a,b,c]=pick(TRIP.slice(0,4));const g=F(a,c);const neg1=rnd()<.5;const r=F(neg1?-b:b,c);
  return{enonce:`cos x = ${fs(g)} et x est dans l’intervalle ${neg1?'[−π ; 0]':'[0 ; π]'}. Calcule sin x (valeur exacte).`,indice:'cos² x + sin² x = 1, puis choisis le signe selon la position du point.',
   correction:L([`sin² x = 1 − ${g.n*g.n}/${g.d*g.d} = ${r.n*r.n}/${r.d*r.d}`,neg1?'Entre −π et 0, le sinus est négatif.':'Entre 0 et π, le sinus est positif.',`sin x = ${fs(r)}`]),check:num(fv(r),1e-3,'sin x =')}},
 d=>{const m=int(2,9),s=rnd()<.5;const good=s?`${m}cos(${m}x)`:`−${m}sin(${m}x)`;const c=s?[`cos(${m}x)`,`−${m}cos(${m}x)`,`${m}sin(${m}x)`]:[`${m}sin(${m}x)`,`−sin(${m}x)`,`${m}cos(${m}x)`];
  return{enonce:`Donne la dérivée de f(x) = ${s?'sin':'cos'}(${m}x).`,indice:s?'(sin u)′ = u′ × cos u':'(cos u)′ = −u′ × sin u',correction:`u(x) = ${m}x, donc u′(x) = ${m} et f′(x) = ${good}.`,check:qcm([good,...c],good)}}
];
G['maths-13']=[
 d=>{let a,b,c,e,g,h,N,D;do{a=int(2,9);b=int(2,9);c=int(2,9);e=int(2,9);g=int(2,9);h=int(2,9);N=fmul(F(a,b),F(c,e));D=fsub(F(a,b),F(g,h))}while(D.n===0||F(a,b).d===1||F(c,e).d===1||F(g,h).d===1);const R=fdiv(N,D);
  return{enonce:`Calcule A = N / D, avec :\nN = ${a}/${b} × ${c}/${e}\nD = ${a}/${b} − ${g}/${h}\nDonne le résultat sous forme de fraction irréductible.`,indice:'Calcule N, puis D (même dénominateur), puis multiplie N par l’inverse de D.',
   correction:L([`N = ${a*c}/${b*e}${N.d===b*e?'':' = '+fs(N)}`,`D = ${a*h}/${b*h} − ${g*b}/${b*h} = ${fs(D)}`,`A = ${fsp(N)} ÷ ${fsp(D)} = ${fs(R)}`]),check:num(fv(R),1e-3,'A =')}},
 d=>{const q=pick([4,8,5]);let n;do n=int(11,90);while(n%q===0);const s=rnd()<.7?-1:1;const v=s*n/q;
  return{enonce:`Quelle est la partie entière de ${nf(v,3)} ?`,indice:'C’est le plus grand entier inférieur ou égal au nombre. Attention aux nombres négatifs.',correction:`${neg(Math.floor(v))} ≤ ${nf(v,3)} < ${neg(Math.floor(v)+1)}, donc la partie entière est ${neg(Math.floor(v))}.`,check:num(Math.floor(v),1e-9,'Partie entière')}},
 d=>{const k=int(2,d===0?5:9),m=pick([2,3,5,6,7]);
  return{enonce:`Écris √${k*k*m} sous la forme a√b, avec b le plus petit entier possible.`,indice:'Cherche le plus grand carré parfait (4, 9, 16, 25, 36…) qui divise le nombre.',correction:`√${k*k*m} = √(${k*k} × ${m}) = ${k}√${m}`,check:nums([{label:'a',value:k},{label:'b',value:m}],1e-9)}},
 d=>{const r=pick([1.5,2,2.5,3,4]),ad=int(2,8)*2,de=int(2,9)*2;
  return{enonce:`Dans le triangle ABC, D est sur [AB], E est sur [AC] et (DE) est parallèle à (BC).\nAD = ${ad} cm, AB = ${nf(ad*r)} cm et DE = ${de} cm. Calcule BC.`,indice:'Thalès : AD/AB = AE/AC = DE/BC.',
   correction:L([`AD/AB = DE/BC, donc ${ad}/${nf(ad*r)} = ${de}/BC`,`BC = ${de} × ${nf(ad*r)} / ${ad} = ${nf(de*r)} cm`]),check:num(de*r,1e-6,'BC =','cm')}},
 d=>{const a=pick([1,-1,2,-2]),x1=int(-5,2),x2=x1+int(1,5);const b=-a*(x1+x2),c=a*x1*x2;const sup0=rnd()<.5;const ext=(a>0)===sup0;
  const E1=`]−∞ ; ${neg(x1)}[ ∪ ]${neg(x2)} ; +∞[`,I1=`]${neg(x1)} ; ${neg(x2)}[`;const good=ext?E1:I1;
  return{enonce:`Résous dans ℝ : ${poly([a,b,c])} ${sup0?'>':'<'} 0`,indice:'Cherche les racines, puis utilise le signe de a : le trinôme est du signe de a à l’extérieur des racines.',
   correction:L([`Racines : ${neg(x1)} et ${neg(x2)} (Δ = ${b*b-4*a*c})`,`a = ${neg(a)}, donc le trinôme est ${a>0?'positif':'négatif'} à l’extérieur des racines et ${a>0?'négatif':'positif'} entre elles.`,`S = ${good}`]),check:qcm([E1,I1,'ℝ','∅'],good)}},
 d=>{const q=pick([1,2,3,4,5]),s=pick([1,-1]),inv=rnd()<.5;const m=inv?F(s,q):F(s*q);const r=F(-m.d,m.n);const pp=nz(-6,6);const mx=m.d===1?term(m.n,'x',true):`(${fs(m)})x`;
  return{enonce:`La droite (d) a pour équation y = ${mx} ${pp<0?'−':'+'} ${Math.abs(pp)}.\nQuel est le coefficient directeur d’une droite perpendiculaire à (d) ?`,indice:'Le produit des deux coefficients directeurs vaut −1.',
   correction:L([`${fsp(m)} × m′ = −1`,`m′ = ${fs(r)}`]),check:num(fv(r),1e-3,'m′ =')}},
 d=>{const a=int(2,6),k=int(2,5),r=int(1,7),b=int(1,9);const f2=a*1;
  return{enonce:`Quelle est la forme factorisée de (x − ${r})(${a}x + ${b}) + ${k}(x − ${r}) ?`,indice:`Le facteur commun est (x − ${r}).`,correction:L([`(x − ${r}) × [(${a}x + ${b}) + ${k}]`,`= (x − ${r})(${f2}x + ${b+k})`]),check:qcm([`(x − ${r})(${a}x + ${b+k})`,`(x − ${r})(${a+k}x + ${b})`,`(x + ${r})(${a}x + ${b+k})`,`${k}(x − ${r})(${a}x + ${b})`],`(x − ${r})(${a}x + ${b+k})`)}}
];
const LIAIS=[['O–H',[3580,3620],'un alcool'],['C–H',[2820,2980],'un alcane'],['C=O',[1705,1745],'une cétone, un aldéhyde, un acide ou un ester'],['C=C',[1645,1655],'un alcène'],['C–O',[1050,1280],'un alcool, un acide ou un ester']];
G['chimie-08']=[
 d=>{const[t,a]=pick([[100,0],[10,1],[1,2],[50,0.301],[25,0.602],[20,0.699],[5,1.301]]);
  return{enonce:`La transmittance d’une solution est T = ${t} %. Calcule son absorbance A (à 0,01 près).`,indice:'A = −log T, avec T écrit en nombre décimal (ex. 10 % = 0,1).',correction:`A = −log(${nf(t/100)}) = ${nf(a,2)}`,check:num(a,a?0.02:1e-9,'A =')}},
 d=>{const a=pick([1,2,3,0.5,1.5]);const v=100*10**-a;return{enonce:`Une solution a une absorbance A = ${nf(a)}. Quelle est sa transmittance, en % ?`,indice:'T = 10⁻ᴬ, puis multiplie par 100.',correction:`T = 10^(−${nf(a)}) = ${nf(v/100,4)}, soit ${nf(v,2)} %.`,check:num(v,0.02,'T =','%')}},
 d=>{const e=int(2,20)*500,l=d===2?pick([1,2]):1,c=int(1,9)*1e-5,A=e*l*c;const w=pick(['A','C']);
  return w==='A'?{enonce:`Une espèce a un coefficient ε = ${e} L·mol⁻¹·cm⁻¹. La cuve mesure ${l} cm et la concentration est C = ${sci(c)} mol/L. Calcule l’absorbance A.`,indice:'Loi de Beer-Lambert : A = ε × l × C.',correction:`A = ${e} × ${l} × ${sci(c)} = ${nf(A,3)} (sans unité)`,check:num(A,0.02,'A =')}
   :{enonce:`On mesure A = ${nf(A,4)} dans une cuve de ${l} cm, avec ε = ${e} L·mol⁻¹·cm⁻¹. Calcule la concentration C en mol/L.`,indice:'A = ε × l × C, donc C = A / (ε × l).',correction:`C = ${nf(A,4)} / (${e} × ${l}) = ${sci(c)} mol/L`,check:num(c,0.02,'C =','mol/L')}},
 d=>{const[n,[a,b],f]=pick(LIAIS);const s=Math.round(int(a,b)/5)*5;const aut=shuffle(LIAIS.map(x=>x[0]).filter(x=>x!==n)).slice(0,3);
  return{enonce:`Un spectre infrarouge montre un pic à ${s} cm⁻¹. Quelle liaison peut-il révéler ?`,indice:'O–H vers 3600, C–H vers 2900, C=O vers 1700, C=C vers 1650, C–O entre 1000 et 1300.',correction:`À ${s} cm⁻¹ on attend la liaison ${n}, présente par exemple dans ${f}.`,check:qcm([n,...aut],n)}},
 d=>{const l=pick([2,2.5,4,5,8,10,20]);return{enonce:`Une radiation infrarouge a une longueur d’onde de ${nf(l)} µm. Calcule son nombre d’onde σ en cm⁻¹.`,indice:'σ = 1/λ avec λ en cm. 1 µm = 10⁻⁴ cm.',correction:L([`λ = ${nf(l)} × 10⁻⁴ cm`,`σ = 1/λ = 10⁴ / ${nf(l)} = ${nf(1e4/l)} cm⁻¹`]),check:num(1e4/l,0.005,'σ =','cm⁻¹')}},
 d=>{const P=[['bleu','jaune'],['cyan','rouge'],['vert','rose-violet']];const[a,b]=shuffle(pick(P));const aut=shuffle(P.flat().filter(x=>x!==a&&x!==b)).slice(0,3);
  return{enonce:`Une solution absorbe surtout la lumière de couleur ${a}. De quelle couleur la voit-on ?`,indice:'On voit la couleur complémentaire de celle qui est absorbée.',correction:`La couleur complémentaire de ${a} est ${b}.`,check:qcm([b,...aut],b)}}
];
const nbCod=aa=>Object.values(CODE).filter(x=>x===aa).length;
G['bio-03'].push(d=>{const n=d===0?2:3;const aas=shuffle([...new Set(Object.values(CODE))].filter(x=>x!=='STOP'&&x!=='Met')).slice(0,n);const ns=aas.map(nbCod);const tot=ns.reduce((a,b)=>a*b,1)*3;
  return{enonce:`Une protéine a pour séquence Met-${aas.join('-')}, puis la traduction s’arrête.\nNombre de codons possibles : Met 1 ; ${aas.map((a,i)=>a+' '+ns[i]).join(' ; ')} ; stop 3.\nCombien d’ARNm différents peuvent la coder ?`,indice:'Multiplie le nombre de codons possibles pour chaque position, codon stop compris.',
   correction:L([`1 × ${ns.join(' × ')} × 3 = ${tot}`,'Le code génétique est redondant : on ne peut donc pas retrouver avec certitude la séquence du gène à partir de la protéine.']),check:num(tot,1e-9,'Nombre d’ARNm')}});
G['bio-05'].push(
 d=>{let c,i,b,m;const want=pick(['silencieuse','faux-sens','non-sens']);let g;do{c=pick(SENSE);i=int(0,2);b=pick(['A','U','G','C'].filter(x=>x!==c[i]));m=c.slice(0,i)+b+c.slice(i+1);g=CODE[m]==='STOP'?'non-sens':CODE[m]===CODE[c]?'silencieuse':'faux-sens'}while(g!==want);
  const f=x=>CODE[x]==='STOP'?'stop':CODE[x];
  return{enonce:`Une substitution transforme le codon ${c} de l’ARNm en ${m}.\nCode génétique : ${c} = ${f(c)} ; ${m} = ${f(m)}.\nDe quel type de mutation s’agit-il : silencieuse, faux-sens ou non-sens ?`,indice:'Compare l’acide aminé avant et après la mutation.',
   correction:`${f(c)} → ${f(m)} : mutation ${g}. ${{silencieuse:'L’acide aminé ne change pas.','faux-sens':'Un acide aminé est remplacé par un autre.','non-sens':'Un codon stop apparaît, la protéine est plus courte.'}[g]}`,check:qcm(['silencieuse','faux-sens','non-sens'],g)}},
 d=>{const n=int(2,d===0?4:6);return{enonce:`Une espèce a 2n = ${2*n} chromosomes. Sans tenir compte des crossing-over, combien d’œufs génétiquement différents un couple peut-il produire ?`,indice:'Chaque parent fait 2ⁿ gamètes différents, et la fécondation les réunit au hasard.',
  correction:L([`Chaque parent : 2${sup(n)} = ${2**n} gamètes différents`,`Œufs : ${2**n} × ${2**n} = ${4**n}`]),check:num(4**n,1e-9,'Œufs possibles')}},
 d=>{const[a,c,w]=pick([['trisomie 21',47,'un chromosome 21 en plus'],['trisomie 18',47,'un chromosome 18 en plus'],['monosomie X0 (syndrome de Turner)',45,'un seul chromosome sexuel'],['formule XXY (syndrome de Klinefelter)',47,'un chromosome sexuel en plus']]);
  return{enonce:`Combien de chromosomes compte-t-on sur le caryotype d’une personne avec une ${a} ?`,indice:'Un caryotype humain habituel compte 46 chromosomes.',correction:`${w[0].toUpperCase()+w.slice(1)} : ${c} chromosomes au lieu de 46.`,check:num(c,1e-9,'Chromosomes')}}
);
G['bio-06'].push(
 d=>{const P=['A/A','A/O','B/B','B/O','A/B','O/O'];const a=pick(P),b=pick(P);const ph=g=>{const s=new Set(g);return s.has('A')&&s.has('B')?'AB':s.has('A')?'A':s.has('B')?'B':'O'};
  const kids=[];for(const x of a.split('/'))for(const y of b.split('/'))kids.push(ph([x,y]));const q=pick(['A','B','AB','O']);const v=kids.filter(k=>k===q).length*25;
  return{enonce:`Groupes sanguins : un parent est ${a}, l’autre est ${b}.\nQuelle est la probabilité, en %, d’avoir un enfant de groupe [${q}] ?`,indice:'Fais l’échiquier de Punnett. A et B sont codominants, O est récessif.',
   correction:L([`Les 4 cases de l’échiquier : ${kids.map(k=>'['+k+']').join(', ')}`,`[${q}] : ${v/25} case${v>25?'s':''} sur 4, soit ${v} %`]),check:num(v,1e-9,'Probabilité','%')}},
 d=>{const N=int(5,40)*16;const[t,k]=pick([['[AB]',9],['[Ab]',3],['[aB]',3],['[ab]',1]]);
  return{enonce:`On croise deux F1 doubles hétérozygotes A/a B/b, avec des gènes indépendants. On obtient ${N} descendants.\nCombien de descendants ${t} attend-on ?`,indice:'En F2 : 9/16 [AB], 3/16 [Ab], 3/16 [aB], 1/16 [ab].',correction:`${N} × ${k}/16 = ${N*k/16}`,check:num(N*k/16,1e-9,'Descendants')}},
 d=>{const r=int(1,20),T=int(2,10)*200;const rec=T*r/100;const x=Math.round(rec/2),y=rec-x,p1=Math.floor((T-rec)/2),p2=T-rec-p1;
  return{enonce:`Test-cross d’un double hétérozygote dont les parents étaient [GL] et [nv] :\n[GL] : ${p1}  ·  [nv] : ${p2}  ·  [nL] : ${x}  ·  [Gv] : ${y}\nQuel est le pourcentage de recombinés ?`,indice:'Les recombinés sont les phénotypes différents de ceux des parents : [nL] et [Gv].',
   correction:L([`Recombinés : ${x} + ${y} = ${rec} sur ${T}`,`${rec} / ${T} × 100 = ${r} %`,'Les recombinés sont minoritaires : les gènes sont liés, avec crossing-over.']),check:num(r,1e-6,'Recombinés','%')}},
 d=>{const N=int(5,40)*4;const q=pick([['roses',2],['rouges',1],['blanches',1]]);
  return{enonce:`Chez une fleur, le rouge (R/R) et le blanc (B/B) ont une dominance incomplète : les hybrides R/B sont roses. On croise deux plantes roses et on obtient ${N} plantes.\nCombien de plantes ${q[0]} attend-on ?`,indice:'Échiquier : 1/4 R/R, 2/4 R/B, 1/4 B/B.',correction:`${N} × ${q[1]}/4 = ${N*q[1]/4} plantes ${q[0]}`,check:num(N*q[1]/4,1e-9,'Plantes')}},
 d=>{const[e,v,c]=pick([['Une femme porteuse saine de l’hémophilie a un enfant avec un homme non atteint. Quelle est la probabilité qu’un de leurs fils soit atteint ?',50,'Le fils reçoit Y de son père et l’un des deux X de sa mère : 1 chance sur 2 de recevoir le X muté.'],['Un homme hémophile a un enfant avec une femme non porteuse. Quelle est la probabilité qu’une de leurs filles soit porteuse ?',100,'Chaque fille reçoit forcément le X de son père, qui porte l’allèle muté.'],['Un homme daltonien a un enfant avec une femme non porteuse. Quelle est la probabilité qu’un de leurs fils soit daltonien ?',0,'Un fils reçoit le Y de son père et un X normal de sa mère.'],['Deux parents sains sont porteurs de l’allèle récessif de la mucoviscidose. Quelle est la probabilité que leur prochain enfant soit malade ?',25,'M/m × M/m : 1 case sur 4 est m/m.']]);
  return{enonce:e+'\nRéponds en %.',indice:'Écris les génotypes des parents, puis l’échiquier de Punnett.',correction:`${c} Réponse : ${v} %.`,check:num(v,1e-9,'Probabilité','%')}}
);
B['maths-11']=[
 ['q','Dans un triangle rectangle, le cosinus d’un angle aigu est égal à :',['côté adjacent / hypoténuse','côté opposé / hypoténuse','côté opposé / côté adjacent','hypoténuse / côté adjacent'],'CAH : Cosinus = Adjacent / Hypoténuse.'],
 ['q','On connaît le côté adjacent à un angle et on cherche le côté opposé. Quelle relation utiliser ?',['La tangente','Le sinus','Le cosinus','Le théorème de Thalès'],'TOA : Tangente = Opposé / Adjacent.'],
 ['q','Dans ABC rectangle en A, sin C est égal à :',['cos B','sin B','tan B','1 − cos B'],'B et C sont complémentaires : ils échangent leur sinus et leur cosinus.'],
 ['o','La foudre a cassé un arbre à 2 m du sol. La cime touche le sol à 7 m du pied. Quelle était la hauteur de l’arbre, à 0,1 m près ?','Le morceau tombé est l’hypoténuse d’un triangle rectangle.','On suppose l’arbre vertical et le sol horizontal.\nLongueur du morceau tombé : √(2² + 7²) = √53 ≈ 7,28 m.\nHauteur : 2 + 7,28 ≈ 9,3 m.'],
 ['o','Démontre que cos² a + sin² a = 1 dans un triangle ABC rectangle en A, avec a l’angle B.','Écris cos a et sin a avec les côtés, puis utilise Pythagore.','cos a = AB/BC et sin a = AC/BC.\ncos² a + sin² a = (AB² + AC²)/BC².\nD’après Pythagore, AB² + AC² = BC², donc la somme vaut 1.']
];
B['maths-12']=[
 ['q','Sur le cercle trigonométrique, le cosinus d’un angle est :',['l’abscisse du point','l’ordonnée du point','le rayon du cercle','la longueur de l’arc'],'Cosinus = abscisse, sinus = ordonnée.'],
 ['q','Les solutions de sin x = 1/2 dans ]−π ; π] sont :',['π/6 et 5π/6','π/6 et −π/6','π/3 et 2π/3','π/3 et −π/3'],'sin(π/6) = 1/2 et sin(π − π/6) = sin(5π/6) = 1/2.'],
 ['q','Les solutions de cos x = 1/2 dans ]−π ; π] sont :',['π/3 et −π/3','π/6 et −π/6','π/3 et 2π/3','π/6 et 5π/6'],'cos(π/3) = 1/2, et cosinus est paire, donc −π/3 convient aussi.'],
 ['q','La période des fonctions sinus et cosinus est :',['2π','π','π/2','1'],'Après un tour complet (2π), on revient au même point du cercle.'],
 ['o','Résous dans ℝ l’équation cos x = sin x.','Quels points du cercle ont leur abscisse égale à leur ordonnée ?','Les points dont l’abscisse est égale à l’ordonnée sont sur la droite y = x : ils correspondent à π/4 et −3π/4.\nS = { π/4 + kπ, k entier }.'],
 ['o','Montre que f(x) = cos⁴ x − sin⁴ x + 2 sin² x est constante.','a⁴ − b⁴ = (a² + b²)(a² − b²).','cos⁴ x − sin⁴ x = (cos² x + sin² x)(cos² x − sin² x) = cos² x − sin² x.\nDonc f(x) = cos² x − sin² x + 2 sin² x = cos² x + sin² x = 1.'],
 ['o','Simplifie A = cos(x − π) − sin(π − x) + cos(π + x) − sin(−x).','Utilise les angles associés pour chaque terme.','cos(x − π) = −cos x ; sin(π − x) = sin x ; cos(π + x) = −cos x ; sin(−x) = −sin x.\nA = −cos x − sin x − cos x + sin x = −2 cos x.']
];
B['maths-13']=[
 ['q','Combien de solutions a le système 2x + y = 5 et −6x − 3y = −15 ?',['Une infinité','Aucune','Une seule','Deux'],'La 2ᵉ équation est la 1ʳᵉ multipliée par −3 : tous les points de la droite y = 5 − 2x conviennent.'],
 ['q','L’ensemble des solutions de x² − 2x + 3 > 0 est :',['ℝ','∅',']−1 ; 3[','{1 ; 3}'],'Δ = 4 − 12 = −8 < 0 et a = 1 > 0 : le trinôme est toujours strictement positif.'],
 ['o','Écris c = √48 / (3 − √48) sans racine carrée au dénominateur.','Simplifie √48, puis multiplie en haut et en bas par l’expression conjuguée.','√48 = 4√3.\nc = 4√3(3 + 4√3) / (3² − (4√3)²) = (12√3 + 48) / (9 − 48) = (12√3 + 48) / (−39)\nOn divise par 3 : c = −(4√3 + 16) / 13.'],
 ['o','Factorise D = (x − 4)² − (x² − 16).','x² − 16 est une différence de deux carrés.','x² − 16 = (x − 4)(x + 4).\nD = (x − 4)[(x − 4) − (x + 4)] = (x − 4) × (−8) = −8(x − 4).'],
 ['o','Xavier et Yann ont 34 ans à eux deux. Dans 7 ans, Xavier aura le triple de l’âge de Yann. Trouve leurs âges.','x + y = 34, puis écris la situation dans 7 ans.','x + y = 34 et x + 7 = 3(y + 7), donc x = 3y + 14.\nOn remplace : 3y + 14 + y = 34, donc 4y = 20 et y = 5.\nx = 29. Xavier a 29 ans et Yann 5 ans. Vérification : 36 = 3 × 12.'],
 ['o','Un train a 2 locomotives identiques et 10 wagons-citernes identiques : il mesure 152 m. Avec 1 locomotive et 12 wagons, il mesure 160 m. Trouve la longueur d’une locomotive et celle d’un wagon.','Pose x pour la locomotive et y pour le wagon.','2x + 10y = 152 et x + 12y = 160.\nx = 160 − 12y, donc 320 − 24y + 10y = 152, donc 14y = 168 et y = 12.\nx = 160 − 144 = 16. Une locomotive mesure 16 m et un wagon 12 m.'],
 ['o','On donne (d₁) : y = 2x − 1 et (d₂) : y = −x + 5. Trouve leur point d’intersection, puis l’équation de la droite perpendiculaire à (d₂) qui passe par B(0 ; 2).','À l’intersection, les deux ordonnées sont égales. Pour la perpendiculaire : m × m′ = −1.','2x − 1 = −x + 5, donc 3x = 6, x = 2 et y = 3 : le point est (2 ; 3).\nm₂ = −1, donc m′ = 1. La droite passe par B(0 ; 2) : y = x + 2.']
];
B['chimie-08']=[
 ['q','Que représente chaque pic d’un spectre infrarouge ?',['La vibration d’une liaison','La masse d’un atome','Une couleur absorbée','La concentration'],'Chaque pic correspond à un mode de vibration d’une liaison de la molécule.'],
 ['q','Selon la loi de Beer-Lambert, si on double la concentration, l’absorbance :',['double','est divisée par deux','ne change pas','est multipliée par quatre'],'A = ε × l × C : A est proportionnelle à C.'],
 ['q','Le spectre IR d’une molécule montre un pic fort vers 1720 cm⁻¹, mais rien vers 3600 cm⁻¹. Elle peut être :',['une cétone','un alcool','un alcane','un alcène'],'1720 cm⁻¹ : liaison C=O. Pas de pic O–H : ce n’est pas un alcool.'],
 ['q','Quel domaine correspond à des longueurs d’onde de 200 à 400 nm ?',['L’ultraviolet','Le visible','L’infrarouge','La RMN'],'UV : 200 à 400 nm ; visible : 400 à 800 nm.'],
 ['o','Cite les conditions de validité de la loi de Beer-Lambert.','Pense à la lumière, à la solution et au soluté.','La lumière est monochromatique, la solution est diluée (environ 10⁻⁴ mol/L) et homogène, et le soluté ne réagit pas sous l’effet de la lumière.'],
 ['o','On oxyde l’éthanol en éthanal. Comment le spectre infrarouge montre-t-il que la réaction a eu lieu ?','Compare les liaisons des deux molécules.','L’éthanol possède une liaison O–H (vers 3600 cm⁻¹) et une liaison C–O (1000 à 1300 cm⁻¹). L’éthanal possède une liaison C=O (1700 à 1750 cm⁻¹) et pas de O–H. On voit donc disparaître le pic O–H et apparaître le pic C=O.']
];
B['francais-04']=[
 ['q','Que signifie le A de P.A.I.R. ?',['Argument','Analyse','Accroche','Avis'],'P.A.I.R. : Présentation, Argument, Illustration, Résumé.'],
 ['q','« Dans quelle mesure les réseaux sociaux rapprochent-ils les gens ? » Ce sujet demande de :',['discuter','étayer','réfuter','résumer'],'« Dans quelle mesure » invite à peser le pour puis le contre.'],
 ['q','« Le sport rend toujours meilleur. Réfutez ce jugement. » Tu dois donner :',['seulement des arguments contre','seulement des arguments pour','le pour puis le contre','un résumé du texte'],'Réfuter, c’est développer uniquement des arguments à l’encontre de la thèse.'],
 ['q','« Voyager ouvre l’esprit. Étayez cette idée. » Tu dois donner :',['seulement des arguments pour','seulement des arguments contre','le pour puis le contre','ton avis, sans argument'],'Étayer, c’est soutenir la thèse, même si on n’est pas tout à fait d’accord.'],
 ['q','Combien d’idées traite-t-on dans un paragraphe argumenté ?',['Une seule','Deux','Trois','Autant qu’on veut'],'Chaque nouvelle idée doit avoir son propre paragraphe.'],
 ['q','Pour l’examen blanc, combien de temps le professeur conseille-t-il de consacrer à la discussion ?',['1 h 30','30 minutes','2 h 30','3 heures'],'L’épreuve dure 3 heures : 1 h 30 pour le résumé et 1 h 30 pour la discussion.'],
 ['o','Rédige un paragraphe argumenté : explique ce qui te plaît au cinéma.','Suis P.A.I.R. et garde une seule idée.','Exemple : (P) Le cinéma est d’abord un moyen de s’évader. (A) Pendant deux heures, le film nous fait oublier nos soucis, car la salle obscure et le grand écran captent toute notre attention. (I) Devant un film d’aventures comme Indiana Jones, par exemple, on voyage dans des pays lointains sans quitter son fauteuil. (R) Le cinéma offre donc une vraie parenthèse dans la vie quotidienne.\nVérifie : une seule idée, un argument, un exemple précis, une phrase de conclusion.'],
 ['o','Propose un plan pour ce sujet : « Faut-il interdire le téléphone à l’école ? »','C’est une discussion : deux parties et une transition.','Exemple : 1. L’interdiction a des avantages : meilleure attention en classe, plus d’échanges entre élèves, moins de harcèlement en ligne. Transition : mais interdire suffit-il pour éduquer ? 2. Elle a des limites : le téléphone peut servir à apprendre, et les élèves doivent apprendre à l’utiliser seuls. Conclusion : plutôt un usage encadré qu’une interdiction totale.'],
 ['o','Quelle est la différence entre un argument et un exemple ?','L’un explique, l’autre montre.','L’argument est une raison qui justifie l’idée. L’exemple est un cas concret qui illustre l’argument. Un exemple seul ne prouve rien.']
];
B['bio-03'].push(
 ['q','Chez les eucaryotes, sur le brin codant, un intron commence et finit en général par :',['GT … AG','AT … TG','TA … GC','AG … GT'],'GT au début et AG à la fin (GU et AG sur l’ARN).'],
 ['q','Un intron de 14 nucléotides n’est pas retiré de l’ARNm. Que se passe-t-il ?',['Le cadre de lecture est décalé','La protéine ne change pas','Un seul acide aminé change','L’ADN est détruit'],'14 n’est pas un multiple de 3 : tous les codons lus après sont décalés.'],
 ['o','Le codon AUG de départ d’un ARNm est détruit par une mutation. Un second AUG se trouve plus loin, dans le même cadre de lecture. Quelle protéine obtient-on ?','Où le ribosome peut-il commencer ?','Le ribosome peut commencer au second AUG. La protéine est plus courte : il lui manque les premiers acides aminés, mais la suite est identique car le cadre de lecture est conservé. Elle risque de mal fonctionner.']);
B['bio-05'].push(
 ['q','Une mutation transmissible aux enfants touche :',['une cellule germinale','une cellule de la peau','une cellule du foie','un globule blanc'],'Seules les mutations des cellules germinales, à l’origine des gamètes, passent à la descendance.'],
 ['q','À quoi sert la colchicine quand on réalise un caryotype ?',['À bloquer les cellules en métaphase','À colorer les chromosomes','À couper l’ADN','À déclencher la méiose'],'En métaphase, les chromosomes sont bien visibles.'],
 ['o','Pourquoi la mutation de l’anémie falciforme reste-t-elle fréquente dans certaines régions d’Afrique et d’Asie ?','Pense aux hétérozygotes et au paludisme.','Les homozygotes pour l’allèle muté sont gravement malades. Mais les hétérozygotes résistent au paludisme. Là où cette maladie sévit, ils ont un avantage : ils survivent mieux et transmettent l’allèle.']);
B['bio-06'].push(
 ['q','Deux parents sains ont un enfant atteint d’une maladie génétique autosomique. L’allèle de la maladie est :',['récessif','dominant','codominant','porté par le chromosome Y'],'Les parents portent l’allèle sans l’exprimer : il est récessif, et ils sont hétérozygotes.'],
 ['o','Des navets longs croisés avec des navets ronds donnent 100 % de navets ovales. Deux navets ovales croisés entre eux donnent 121 longs, 243 ovales et 119 ronds. Explique.','Calcule les proportions du second croisement.','Longs et ronds sont homozygotes (L/L et R/R) et les ovales sont hétérozygotes (L/R). Le second croisement donne environ 25 % longs, 50 % ovales et 25 % ronds, soit 1 : 2 : 1. Aucun allèle ne domine l’autre : le corrigé du cours parle d’allèles codominants.']);

/* ================= MOTEUR ================= */
function fromBank(it){
  if(it[0]==='q'){const good=it[2][0];return{enonce:it[1],indice:'',correction:`Bonne réponse : ${good}.\n${it[3]}`,check:qcm(it[2],good),bank:true}}
  return{enonce:it[1],indice:it[2],correction:it[3],bank:true}}
function fromNotions(c){const ns=(c.notions||[]).filter(n=>n&&n.terme&&n.definition);if(ns.length<4)return null;
  const n=pick(ns);const key='n:'+n.terme;const others=shuffle(ns.filter(x=>x.terme!==n.terme)).slice(0,3).map(x=>x.terme);
  if(rnd()<.5)return{enonce:`Quelle notion correspond à cette définition ?\n« ${n.definition} »`,indice:'Relis l’onglet Notions si tu hésites.',correction:`${n.terme} : ${n.definition}`,check:qcm([n.terme,...others],n.terme),key};
  const defs=shuffle(ns.filter(x=>x.terme!==n.terme)).slice(0,3).map(x=>x.definition);
  return{enonce:`Quelle est la bonne définition de « ${n.terme} » ?`,indice:'Relis l’onglet Notions si tu hésites.',correction:`${n.terme} : ${n.definition}`,check:qcm([n.definition,...defs],n.definition),key}}
function next0(id,c,diff,st){
  st=st||{};st.seen=st.seen||[];const d={facile:0,moyen:1,difficile:2}[diff]??1;
  const gens=G[id]||[],bank=B[id]||[];const hasN=(c&&c.notions||[]).length>=4;
  const avoid=st.avoid||new Set();
  for(let tries=0;tries<150;tries++){
    const r=rnd();let ex=null;const bankLeft=bank.map((b,i)=>i).filter(i=>!avoid.has('b'+i));
    const wG=gens.length?(bankLeft.length?0.6:0.85):0, wB=bankLeft.length?(gens.length?0.3:(hasN?0.75:1)):0;
    if(r<wG)ex=pick(gens)(d);
    else if(r<wG+wB){const fresh=bankLeft.filter(i=>!st.seen.includes('b'+i));const i=fresh.length?pick(fresh):pick(bankLeft);ex=fromBank(bank[i]);ex.key='b'+i;if(!fresh.length)st.seen=st.seen.filter(k=>k[0]!=='b')}
    else if(hasN)ex=fromNotions(c);
    if(!ex)continue;
    const key=ex.key||ex.enonce;if(avoid.has(key)&&tries<149)continue;if(st.seen.slice(-8).includes(key)&&tries<30)continue;avoid.add(key);
    const mn=t=>String(t||'').replace(/(^|[\s(=×/;:,{])-(?=\d)/g,'$1−');ex.enonce=mn(ex.enonce);ex.correction=mn(ex.correction);
    st.seen.push(key);if(st.seen.length>60)st.seen.splice(0,20);
    return ex}
  return{enonce:'Il n’y a pas encore d’exercice pour ce chapitre. Ajoute des notions (au moins 4) pour obtenir des questions automatiques.',indice:'',correction:''}}
/* --- deux catégories : « qcm » (choix) ou « ecrit » (réponse à écrire) --- */
const isQcm=ex=>!!(ex&&ex.check&&ex.check.type==='qcm');
function versEcrit(ex){
  if(!isQcm(ex))return ex;
  const ck=ex.check,good=ck.choices[ck.ok];
  if(/^\s*(lequel|laquelle|lesquel)/i.test(ex.enonce))return null;
  const o={...ex};delete o.check;
  if(/^n:/.test(ex.key||'')&&/^Quelle est la bonne définition/.test(ex.enonce))o.enonce=ex.enonce.replace(/^Quelle est la bonne définition de (.*) \?$/,'Donne la définition de $1.');
  if(ck.choices.length<=2)o.enonce=`${o.enonce}\n(${[...ck.choices].sort().reverse().join(' ou ')} ?)`;
  if(/^[A-Za-zÀ-ÿœŒ’'\- ]{1,30}$/.test(good)){
    o.check={type:'text',accept:[good],fuzzy:true,fields:[{label:'Ta réponse'}]};return o}
  if(/^\s*(oui|non)\s*$/i.test(good))return null;
  if(!normTxt(ex.correction).includes(normTxt(good)))o.correction=`Réponse attendue : ${good}.\n${ex.correction||''}`;
  return o}
function versQcm(ex,id){
  if(isQcm(ex))return ex;const ck=ex&&ex.check;if(!ck)return null;
  const maths=/^maths/.test(id||'');const mn=t=>t.replace(/(^|[\s(])-(?=\d)/g,'$1−');
  const enonce=String(ex.enonce).split('\n').filter(l=>!/^Réponds /.test(l)).join('\n');
  if(/fraction/i.test(enonce))return null;
  if(ck.type==='num'){
    const v=ck.value,u=ck.fields[0].unit?' '+ck.fields[0].unit:'';
    const frac=x=>{if(!maths||Number.isInteger(v))return null;for(let q=2;q<=60;q++){const r=Math.round(x*q);if(Math.abs(r/q-x)<1e-9){let a=Math.abs(r),b=q;while(b){[a,b]=[b,a%b]}return q/a===1?String(r/a):`${r/a}/${q/a}`}}return null};
    const f=x=>mn(frac(x)||(Number.isInteger(x)&&Math.abs(x)<1e6?String(x):sig(x,3)))+u;const good=f(v);const pct=u===' %';
    const cand=Number.isInteger(v)&&Math.abs(v)<1000?shuffle([-v,v*2,v+1,v-1,v+2,v-2,v*10,v+10,v-10]):shuffle([-v,v*10,v/10,v*2,v/2,v+1,v-1,v*1.5,v+2,v-2,v*100,v/100]);if(pct)cand.push(...shuffle([25,50,75,0,100]));const out=[];
    for(const x of cand){if(!isFinite(x)||(pct&&(x<0||x>100))||close(x,v,0.02)||(frac(v)&&!frac(x))||((!maths||u)&&v>0&&x<=0))continue;const t=f(x);if(t!==good&&!out.includes(t))out.push(t);if(out.length===3)break}
    if(out.length<3)return null;
    const o={...ex,check:qcm([good,...out],good)};
    const lb=String(ck.fields[0].label||'').replace(/\s*=\s*$/,'');o.enonce=lb&&lb!=='Réponse'&&!/ex\./.test(lb)?`${enonce}\n${lb} = ?`:enonce;
    return o}
  if(ck.type==='nums'&&ck.fields.length===2){
    const[a,b]=ck.fields;
    if(a.label==='a'&&b.label==='n'){const sup=n=>String(n).replace('-','⁻').replace(/\d/g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);const g=(x,y)=>`${mn(sig(x,3))} × 10${sup(y)}`;const good=g(a.value,b.value);
      const cand=shuffle([[a.value,b.value+1],[a.value,b.value-1],[a.value,-b.value],[a.value+1,b.value],[a.value-1,b.value],[a.value,b.value+2]]);const out=[];
      for(const[x,y]of cand){if(x<1||x>=10||!Number.isInteger(y))continue;const t=g(x,y);if(t!==good&&!out.includes(t))out.push(t);if(out.length===3)break}
      return out.length<3?null:{...ex,enonce,check:qcm([good,...out],good)}}
    const f=(x,y)=>`${a.label} = ${mn(sig(x,3))} ; ${b.label} = ${mn(sig(y,3))}`;const good=f(a.value,b.value);
    const cand=shuffle([[b.value,a.value],[-a.value,b.value],[a.value,-b.value],[-a.value,-b.value],[a.value+1,b.value-1],[a.value-1,b.value+1],[a.value+1,b.value],[a.value,b.value+1]]);const out=[];
    const pos=a.value>=0&&b.value>=0;for(const[x,y]of cand){if((!maths||pos)&&(x<0||y<0))continue;const t=f(x,y);if(t!==good&&!out.includes(t))out.push(t);if(out.length===3)break}
    if(out.length<3||ck.unordered)return null;
    return{...ex,enonce,check:qcm([good,...out],good)}}
  return null}
function next(id,c,diff,st){
  st=st||{};const mode=st.mode;
  if(mode!=='qcm'&&mode!=='ecrit')return next0(id,c,diff,st);
  let last=null;
  for(let i=0;i<60;i++){const ex=next0(id,c,diff,st);if(!ex.check&&!ex.indice&&!ex.correction)return ex;last=ex;
    const o=mode==='qcm'?versQcm(ex,id):versEcrit(ex);if(o)return o}
  return last||next0(id,c,diff,st)}
const count=id=>({gen:(G[id]||[]).length,bank:(B[id]||[]).length});
window.Exos={next,check,count,parseNum};
})();
