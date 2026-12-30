/* ---------- Paciência ---------- */
const NAIPE=['♠','♥','♦','♣'].map(x=>x+'\uFE0E'),VALOR=['A','2','3','4','5','6','7','8','9','10','J','Q','K'];
const np=c=>c/13|0,vl=c=>c%13,verm=c=>np(c)===1||np(c)===2;
jogo('paciencia',{nome:'Paciência',desc:'O clássico das cartas',cor:'#0c6b4a',txt:'#fff',salvo:()=>{const s=ler('pac');return s?.m>0&&!s.fim},
 regras:['Monte os quatro naipes no alto, do ás ao rei. Nas colunas, as cartas descem em ordem e alternam vermelho e preto.','Toque em uma carta: se só houver um lugar possível, ela vai sozinha. Se houver mais de um, escolha entre os destacados, ou toque de novo na carta para usar o primeiro.','Só um rei pode ocupar uma coluna vazia. Toque no monte para comprar. Como no baralho de verdade, algumas partidas não têm solução.'],
 jogar(r){let e=ler('pac'),volta=[],sel=null,rel;
  function novo(q){const b=emb([...Array(52).keys()]),c=[];for(let i=0;i<7;i++){c.push(b.splice(0,i+1).map((n,k)=>({n,v:k===i})))}e={q,e:b,d:[],b:[[],[],[],[]],c,m:0,t:0,fim:false};volta=[];sel=null;gravar('pacQ',q);mesa()}
  function abre(){clearInterval(rel);let q=ler('pacQ',1);const s=ler('pacS',{j:0,v:0});menu(r,'paciencia',[opcoes('Comprar do monte',[[1,'1 carta'],[3,'3 cartas']],q,v=>q=v),s.v>0&&h('div',{style:'margin-bottom:16px'},placas([plural(s.v,'vitória','vitórias'),s.r&&`Melhor tempo: ${relogio(s.r)}`].filter(Boolean)))],()=>novo(q))}
  // origem: ['d'] descarte, ['b',i] naipe, ['c',i,k] coluna a partir da carta k
  const grupo=o=>o[0]==='d'?e.d.slice(-1):o[0]==='b'?e.b[o[1]].slice(-1):e.c[o[1]].slice(o[2]).map(x=>x.n);
  function destinos(o){const g=grupo(o),c=g[0],R=[];if(c==null)return R;if(g.length===1&&o[0]!=='b'&&e.b[np(c)].length===vl(c))R.push(['b',np(c)]);let vazia=false;
    e.c.forEach((k,i)=>{if(o[0]==='c'&&o[1]===i)return;const t=k.at(-1);if(t?t.v&&vl(t.n)===vl(c)+1&&verm(t.n)!==verm(c):vl(c)===12&&!vazia&&!(o[0]==='c'&&o[2]===0)){if(!t)vazia=true;R.push(['c',i])}});return R}
  const lembra=()=>{volta.push(JSON.stringify(e));if(volta.length>200)volta.shift()};
  function leva(o,d){lembra();const g=grupo(o);if(o[0]==='d')e.d.pop();else if(o[0]==='b')e.b[o[1]].pop();else{e.c[o[1]].length=o[2];const t=e.c[o[1]].at(-1);if(t)t.v=true}
    if(d[0]==='b'){e.b[d[1]].push(g[0]);nota(520+vl(g[0])*40,0,.14)}else{e.c[d[1]].push(...g.map(n=>({n,v:true})));som.vira()}e.m++;sel=null;if(e.b.every(b=>b.length===13)){e.fim=true;const s=ler('pacS',{j:0,v:0});s.v++;s.r=Math.min(s.r||1e9,Math.max(1,e.t));gravar('pacS',s);festa()}}
  const igual=(a,b)=>a&&b&&a.join()===b.join();
  function toca(o){if(e.fim)return;if(sel){const D=destinos(sel);if(igual(sel,o)){leva(sel,D[0]);return des()}const d=D.find(d=>d[0]===o[0]&&d[1]===o[1]);if(d){leva(sel,d);return des()}sel=null}
    const D=destinos(o);if(D.length===1)leva(o,D[0]);else if(D.length){sel=o;som.toque()}else{som.erro();vibra(20)}des()}
  function compra(){if(e.fim||!e.e.length&&!e.d.length)return;lembra();sel=null;if(e.e.length)e.d.push(...e.e.splice(-e.q).reverse());else e.e=e.d.reverse(),e.d=[];e.m++;som.vira();des()}
  const facil=()=>!e.fim&&!e.e.length&&!e.d.length&&e.c.every(c=>c.every(x=>x.v));
  function completa(){const i=e.c.findIndex((c,i)=>c.length&&destinos(['c',i,c.length-1])[0]?.[0]==='b');if(i<0||e.fim)return;leva(['c',i,e.c[i].length-1],['b',np(e.c[i].at(-1).n)]);volta=[];des();depois(completa,90)}
  let pl,area,bs;
  function mesa(){pl=h('div');area=h('div',{className:'mesa'});bs=h('div',{className:'lin dois'});r.replaceChildren(pl,area,bs);clearInterval(rel);rel=cada(()=>{if(e.m&&!e.fim&&!document.hidden){e.t++;placa();if(e.t%5===0)gravar('pac',e)}},1000);des()}
  const placa=()=>pl.replaceChildren(placas([`Tempo: ${relogio(e.t)}`,`Jogadas: ${e.m}`]));
  function carta(n,o,cl=''){const nm=`${VALOR[vl(n)]} de ${['espadas','copas','ouros','paus'][np(n)]}`;return h('button',{className:`crt ${verm(n)?'vm':''} ${igual(sel,o)?'sel':''} ${cl}`,'aria-label':nm,on:o&&(()=>toca(o))},h('b',null,VALOR[vl(n)],h('i',null,NAIPE[np(n)])),h('u',null,NAIPE[np(n)]))}
  function des(){gravar('pac',e);placa();const D=sel?destinos(sel):[],al=(t,i)=>D.some(d=>d[0]===t&&d[1]===i)?'alvo':'';
    area.replaceChildren(h('div',{className:'fila',style:'margin-bottom:12px'},e.b.map((b,i)=>b.length?carta(b.at(-1),['b',i],al('b',i)):h('button',{className:'crt vazia '+al('b',i),'aria-label':'Monte de '+['espadas','copas','ouros','paus'][i],on:()=>sel&&toca(['b',i])},h('u',null,NAIPE[i]))),
      h('span'),e.d.length?carta(e.d.at(-1),['d']):h('span',{className:'crt vazia'}),h('button',{className:'crt '+(e.e.length?'costas':'vazia'),'aria-label':e.e.length?`Comprar, restam ${e.e.length}`:'Virar o descarte',on:compra},!e.e.length&&h('u',null,'↻'))),
     h('div',{className:'fila',style:'align-items:start'},e.c.map((c,i)=>h('div',{className:'col'},c.length?c.map((x,k)=>x.v?carta(x.n,['c',i,k],k===c.length-1?al('c',i):''):h('div',{className:'crt costas'})):h('button',{className:'crt vazia '+al('c',i),'aria-label':'Coluna vazia',on:()=>sel&&toca(['c',i])})))));
    const n=bt('Nova partida',()=>e.fim||!e.m?abre():confirma('Começar outra?','A partida atual será perdida.','Nova partida',abre),e.fim?'forte':''),d=bt('Desfazer',()=>{if(volta.length){const t=e.t;e=JSON.parse(volta.pop());e.t=t;sel=null;des()}});d.disabled=!volta.length||e.fim;
    bs.replaceChildren(...(e.fim?[h('p',{className:'aviso',style:'flex:1 1 100%'},`Você venceu em ${relogio(e.t)}!`),n]:[facil()&&bt('Completar sozinho',completa,'forte'),d,n].filter(Boolean)))}
  e&&e.m>0&&!e.fim?mesa():abre()}});
