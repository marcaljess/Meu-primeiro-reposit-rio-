/* ---------- 2048 ---------- */
jogo('2048',{nome:'2048',desc:'Junte peças iguais e vá dobrando',cor:'#ff9d85',salvo:()=>ler('g48')?.p.length>2,
 regras:['Arraste o dedo no tabuleiro, ou use as setas do teclado, para empurrar todas as peças.','Duas peças iguais que se encontram viram uma só, com o dobro do valor. Chegue a 2048 e continue se quiser.','“Desfazer” volta até 5 jogadas.'],
 jogar(r){let id=0,volta=[];const nasce=p=>{const v=[...Array(16).keys()].filter(i=>!p.some(t=>t.i===i));if(v.length)p.push({id:++id,v:Math.random()<.9?2:4,i:v[sorte(v.length)]})};
  const nova=()=>{const p=[];nasce(p);nasce(p);return{p,s:0}};let e=ler('g48')||nova();e.p.forEach(t=>t.id=++id);
  const linhas=d=>[0,1,2,3].map(i=>[0,1,2,3].map(j=>{const k=d==='E'||d==='C'?j:3-j;return d==='E'||d==='D'?i*4+k:k*4+i}));
  function calcula(d){const vivas=[],some=[],soma=new Set();let s=0,mudou=false;for(const ix of linhas(d)){let n=0,u=null;for(const c of ix){const t=e.p.find(x=>x.i===c);if(!t)continue;
      if(u&&u.v===t.v&&!soma.has(u.id)){u.v*=2;s+=u.v;soma.add(u.id);some.push({...t,i:u.i});mudou=true}else{const m={...t,i:ix[n++]};if(m.i!==t.i)mudou=true;vivas.push(m);u=m}}}return{p:vivas,s:e.s+s,some,soma,mudou}}
  const pl=h('div'),t=h('div',{className:'g48',tabIndex:0,role:'group','aria-label':'Tabuleiro'},[...Array(16).keys()].map(i=>h('i',{style:pos(i)}))),av=h('p',{className:'aviso','aria-live':'polite'}),el=new Map();
  function pos(i){return`transform:translate(${(i%4)*108.5}%,${(i>>2)*108.5}%)`}
  const cor={2:'#fff4e0',4:'#ffe3a6',8:'#ffcb3d',16:'#ffa23a',32:'#ff7a3d',64:'#f0503f',128:'#7fdcd6',256:'#33b6bb',512:'#0a7f93',1024:'#147a45',2048:'#10243e'};
  const des_=bt('Desfazer',()=>{if(volta.length){e=volta.pop();el.forEach(x=>x.remove());el.clear();des()}});
  r.append(pl,t,av,h('div',{className:'lin dois'},des_,bt('Recomeçar',()=>acabou()?zera():confirma('Recomeçar?','A partida atual será perdida.','Recomeçar',zera))));
  function zera(){e=nova();volta=[];el.forEach(x=>x.remove());el.clear();des()}
  const acabou=()=>!'EDCB'.split('').some(d=>calcula(d).mudou);
  function move(d){const n=calcula(d);if(!n.mudou)return;volta.push(structuredClone(e));if(volta.length>5)volta.shift();const antes=Math.max(...e.p.map(x=>x.v));e={p:n.p,s:n.s};nasce(e.p);n.soma.size?nota(300+Math.log2(n.s-volta.at(-1).s)*60,0,.12):som.vira();des(n);
    if(antes<2048&&Math.max(...e.p.map(x=>x.v))>=2048)festa();else if(acabou())som.perdeu()}
  function des(n){gravar('g48',e);const rec=Math.max(ler('r48',0),e.s);gravar('r48',rec);pl.replaceChildren(placas([`Pontos: ${e.s}`,`Recorde: ${rec}`]));
    n?.some.forEach(x=>{const d=el.get(x.id);if(d){d.style.transform=pos(x.i).slice(10);d.style.zIndex=0;el.delete(x.id);setTimeout(()=>d.remove(),110)}});
    e.p.forEach(x=>{let d=el.get(x.id);const novo=!d;if(!d){d=h('div',{style:pos(x.i)},h('b'));el.set(x.id,d);t.append(d)}d.style.transform=pos(x.i).slice(10);d.style.background=cor[x.v]||'#5a2a91';d.style.color=x.v>=512?'#fff':'#10243e';
      d.className=(x.v>999?'d4':x.v>99?'d3':'')+(novo?' novo':n?.soma.has(x.id)?' soma':'');d.style.zIndex=1;d.firstChild.textContent=x.v});
    des_.disabled=!volta.length;av.textContent=acabou()?'Não há mais movimentos. Desfaça ou recomece.':Math.max(...e.p.map(x=>x.v))>=2048?'Você chegou a 2048!':''}
  let x,y;t.onpointerdown=v=>{x=v.clientX;y=v.clientY;try{t.setPointerCapture(v.pointerId)}catch(_){}};t.onpointercancel=()=>x=null;
  // Responde durante o arrasto, sem esperar o dedo sair da tela.
  t.onpointermove=v=>{if(x==null)return;const a=v.clientX-x,b=v.clientY-y;if(Math.max(Math.abs(a),Math.abs(b))<28)return;x=null;move(Math.abs(a)>Math.abs(b)?(a<0?'E':'D'):(b<0?'C':'B'))};t.onpointerup=()=>x=null;
  tecla(v=>{const d={ArrowLeft:'E',ArrowRight:'D',ArrowUp:'C',ArrowDown:'B'}[v.key];if(d){v.preventDefault();move(d)}});des()}});
