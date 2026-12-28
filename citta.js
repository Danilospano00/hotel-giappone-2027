// Costruisce la pagina di una città leggendo window.CITTA (vedi citta/osaka.js).
// Se la città ha C.zone, i posti si dividono per zona secondo il campo area (vedi citta/tokyo.js).
{
const C=window.CITTA, D=C.aperte, K='hotel-giappone-tolti-'+C.id;
const $=i=>document.getElementById(i);
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const al=g=>(/^(8|11) /.test(g)?'all’':'al ')+g;
const a=C.attuale;
const prezzo=(t,notti=C.notti)=>{const n=t/notti;return `<span>${esc(t)} € <i>totale</i></span><small>${n.toLocaleString('it-IT',{minimumFractionDigits:Number.isInteger(n)?0:2,maximumFractionDigits:2})} € a notte</small>`};

document.body.insertAdjacentHTML('afterbegin',`<header><div class="in">
<a class="back" href="index.html"><span aria-hidden="true">←</span>Itinerario</a>
<h1>${esc(C.nome)}</h1>
<p>${esc(C.quando)}</p>
${a?`<div class="now row">
<div><small>Prenotato adesso</small><br><a class="n" href="${esc(a.u)}">${esc(a.n)}</a></div>
<div class="p">${prezzo(a.tot,a.notti)}<small>${esc(a.s)}</small></div>
<div class="tutta">${a.righe.map(r=>`<p class="d">${esc(r)}</p>`).join('')}</div>
</div>`:''}
</div></header>

<main class="in">
<h2>Consigliati <span id="conta" aria-live="polite"></span></h2>
<nav id="zone" aria-label="Zone" hidden></nav>
<div id="lista"></div>
<p id="vuoto" hidden>Le hai tolte tutte.</p>
<details id="box" hidden><summary id="quanti"></summary><ul id="tolti"></ul></details>
</main>`);

let via=[];
try{const s=JSON.parse(localStorage.getItem(K));if(Array.isArray(s))via=s}catch{}
const id=z=>'zona-'+z.toLowerCase().replace(/[^a-z]+/g,'-');
const salva=()=>{try{localStorage.setItem(K,JSON.stringify(via))}catch{}};
const voce=x=>`<li class="row"><div><a class="n" href="${esc(x.u)}">${esc(x.n)}</a>
${x.z===x.area?'':`<p class="d">${esc(x.z)}</p>`}
${x.col?`<p class="d">Colazione inclusa</p>`:''}
${x.com?`<p class="d">Bagno in comune</p>`:''}
${/Expedia|Agoda/.test(x.s)?`<p class="d">Su ${esc(x.s)} scegli la tariffa rimborsabile</p>`:''}
${x.alt.length?`<p class="d alt">${x.alt.map(([s,p,u])=>`<a href="${esc(u)}">${esc(s)} ${esc(p)} € totale</a>`).join('')}</p>`:''}</div>
<div class="p"><b>${prezzo(x.tot)}</b><span class="q"><small>${esc(x.s)}</small><small>gratis fino ${al(esc(x.fino))}</small></span></div>
<button class="x" data-n="${esc(x.n)}" aria-label="Togli ${esc(x.n)}">×</button></li>`;
const draw=()=>{
 const L=D.filter(x=>!via.includes(x.n)).sort((a,b)=>a.tot-b.tot);
 const Z=(C.zone||[]).filter(z=>L.some(x=>x.area===z));
 $('lista').innerHTML=Z.length?Z.map(z=>`<h3 id="${id(z)}">${esc(z)}</h3><ul>${L.filter(x=>x.area===z).map(voce).join('')}</ul>`).join(''):`<ul>${L.map(voce).join('')}</ul>`;
 $('zone').hidden=Z.length<2;
 $('zone').innerHTML=Z.map(z=>`<a href="#${id(z)}">${esc(z)}</a>`).join('');
 $('conta').textContent=`(${L.length})`;
 $('vuoto').hidden=L.length>0;
 const T=D.filter(x=>via.includes(x.n));
 $('box').hidden=!T.length;
 $('quanti').textContent=`Tolti (${T.length})`;
 $('tolti').innerHTML=T.map(x=>`<li><span>${esc(x.n)}, ${esc(x.tot)} € totale</span><button data-n="${esc(x.n)}" aria-label="Rimetti ${esc(x.n)}">Rimetti</button></li>`).join('');
};
$('lista').addEventListener('click',e=>{
 const b=e.target.closest('.x'); if(!b)return;
 const i=[...$('lista').querySelectorAll('.x')].indexOf(b);
 via.push(b.dataset.n); salva(); draw();
 const r=$('lista').querySelectorAll('.x'); r[Math.min(i,r.length-1)]?.focus({preventScroll:true});
});
$('tolti').addEventListener('click',e=>{
 const b=e.target.closest('button'); if(!b)return;
 via=via.filter(n=>n!==b.dataset.n); salva(); draw();
});
draw();
}
