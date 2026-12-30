/* ---------- utilidades ---------- */
const app=document.getElementById('app');
function h(tag,p,...f){const e=document.createElement(tag);
  for(const k in p||{}){const v=p[k];if(k==='on')e.onclick=v;else if(k==='html')e.innerHTML=v;else if(k in e&&k!=='style'&&k!=='list')e[k]=v;else if(v!=null&&v!==false)e.setAttribute(k,v)}
  e.append(...f.flat(3).filter(x=>x!=null&&x!==false));return e}
const sorte=n=>Math.floor(Math.random()*n);
const emb=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=sorte(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const sem=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase();
const plural=(n,um,mais)=>`${n} ${n===1?um:mais}`;
const relogio=s=>`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;
// Alguns celulares bloqueiam o armazenamento em arquivos locais; aí vale só enquanto a página estiver aberta.
const memo={};
const ler=(k,d)=>{if(k in memo)return structuredClone(memo[k]);try{const v=localStorage.getItem('praia2:'+k);if(v!=null)return JSON.parse(v)}catch(e){}return d};
const gravar=(k,v)=>{memo[k]=structuredClone(v);try{localStorage.setItem('praia2:'+k,JSON.stringify(v))}catch(e){}};
// Baralho: só repete um item depois que todos já saíram.
function tirar(nome,lista){let r=ler('b:'+nome,[]).filter(i=>i<lista.length);if(!r.length)r=emb(lista.map((_,i)=>i));const i=r.pop();gravar('b:'+nome,r);return lista[i]}
let sair=[];const aoSair=f=>sair.push(f);
const depois=(f,ms)=>{const t=setTimeout(f,ms);aoSair(()=>clearTimeout(t));return t};
const cada=(f,ms)=>{const t=setInterval(f,ms);aoSair(()=>clearInterval(t));return t};
function tecla(f){const g=e=>{if(!document.querySelector('dialog[open]')&&!e.target.closest?.('.topo,input')&&!e.ctrlKey&&!e.metaKey&&!e.altKey)f(e)};addEventListener('keydown',g);aoSair(()=>removeEventListener('keydown',g))}
const FILAS=['QWERTYUIOP','ASDFGHJKL','ZXCVBNM'];

/* ---------- som: tudo sintetizado, nenhum arquivo ---------- */
let audio;
function nota(f,t=0,d=.12,tipo='triangle',v=.13){if(ler('mudo',false))return;try{audio??=new AudioContext();if(audio.state==='suspended')audio.resume();
  const o=audio.createOscillator(),g=audio.createGain(),i=audio.currentTime+t;o.type=tipo;o.frequency.value=f;g.gain.setValueAtTime(v,i);g.gain.exponentialRampToValueAtTime(.001,i+d);o.connect(g).connect(audio.destination);o.start(i);o.stop(i+d)}catch(e){}}
const som={toque:()=>nota(420,0,.06),certo(){nota(660);nota(880,.09,.18)},erro(){nota(190,0,.2,'sawtooth',.06)},vira:()=>nota(540,0,.05,'sine'),
  vitoria(){[523,659,784,1047].forEach((f,i)=>nota(f,i*.11,.28))},perdeu(){[392,330,262].forEach((f,i)=>nota(f,i*.16,.3))},tique:()=>nota(900,0,.04,'square',.04),bum(){nota(95,0,.4,'sawtooth',.16);nota(60,.04,.5,'triangle',.2)},agua(){nota(300,0,.12,'sine');nota(210,.07,.16,'sine')}};
const vibra=p=>{if(!ler('mudo',false))try{navigator.vibrate?.(p)}catch(e){}};
function festa(){som.vitoria();vibra([60,40,120]);if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  const c=h('div',{className:'confete','aria-hidden':'true'}),cor=['#ffcb3d','#d23a2e','#0a7f93','#147a45','#fff'];
  for(let i=0;i<70;i++)c.append(h('i',{style:`left:${sorte(100)}%;background:${cor[i%5]};animation-duration:${1.6+Math.random()*1.6}s;animation-delay:${Math.random()*.5}s;--x:${sorte(120)-60}px;--r:${sorte(1400)-700}deg`}));
  document.body.append(c);setTimeout(()=>c.remove(),4200)}

/* ---------- peças de interface ---------- */
const traco=d=>`<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const SOMON=traco('<path d="M4 9v6h4l5 4V5L8 9zM17 9q2 3 0 6M19.5 6q4 6 0 12"/>'),SOMOFF=traco('<path d="M4 9v6h4l5 4V5L8 9zM17 9l5 6M22 9l-5 6"/>');
function botaoSom(){const b=h('button',{className:'ic som',on(){gravar('mudo',!ler('mudo',false));pinta();som.certo()}});
  const pinta=()=>{const m=ler('mudo',false);b.innerHTML=m?SOMOFF:SOMON;b.setAttribute('aria-label',m?'Ligar o som':'Desligar o som')};pinta();return b}
function dialogo(titulo,corpo,botoes=[['Entendi']]){const d=h('dialog',{'aria-label':titulo},h('h3',null,titulo),corpo,h('div',{className:'lin dois'},botoes.map(([t,f],i)=>h('button',{className:'b'+(i?'':' forte'),on(){d.close();f?.()}},t))));
  d.onclose=()=>d.remove();aoSair(()=>d.remove());document.body.append(d);d.showModal();return d}
const confirma=(t,p,sim,f)=>dialogo(t,h('p',null,p),[[sim,f],['Cancelar']]);
function opcoes(rot,lista,atual,f){const d=h('div',{role:'group','aria-label':rot});
  lista.forEach(([v,t])=>d.append(h('button',{'aria-pressed':String(v===atual),on(){som.toque();[...d.children].forEach(b=>b.setAttribute('aria-pressed',String(b===this)));f(v)}},t)));
  return h('div',{className:'op'},h('strong',null,rot),d)}
const bt=(t,f,c='')=>h('button',{className:'b '+c,on(){som.toque();f.call(this)}},t);
const placas=(l,vez=-1)=>h('div',{className:'placas','aria-live':'polite'},l.map((t,i)=>h('span',{className:i===vez?'vez':''},t)));
const desenho=k=>{const d=h('div',{html:ICONE[k]}).firstChild;return d};
// Menu de abertura: desenho, opções e botão de começar.
const menu=(r,k,itens,f,rotulo='Começar')=>r.replaceChildren(h('div',{className:'menu'},desenho(k),itens,bt(rotulo,f,'forte largo')));
const JOGOS={};
const jogo=(id,j)=>JOGOS[id]=j;
