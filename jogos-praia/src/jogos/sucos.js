/* ---------- Sucos ---------- */
const SUCO=[['#e5322d','●'],['#ffc21a','▲'],['#1f9d55','■'],['#2f6fe0','◆'],['#ff7fb0','★'],['#7a3fb5','✚'],['#ff8a1f','♥'],['#7ad7e0','♣'],['#8a5a2b','♠']];
const pronto=c=>!c.length||c.length===4&&c.every(x=>x===c[0]);
function cabeSuco(cs,a,b){const A=cs[a],B=cs[b];if(a===b||!A.length||B.length===4||B.length&&B.at(-1)!==A.at(-1))return 0;let n=0;while(n<A.length&&A[A.length-1-n]===A.at(-1))n++;return Math.min(n,4-B.length)}
const serve=(cs,a,b)=>{const n=cabeSuco(cs,a,b),c=cs.map(x=>[...x]);for(let i=0;i<n;i++)c[b].push(c[a].pop());return c};
// Busca em profundidade; devolve o caminho de jogadas ou null se não achar dentro do limite.
function resolveSucos(ini,lim=40000){const vis=new Set();let n=0;const p=[{c:ini,j:null,pai:null}];while(p.length&&n++<lim){const s=p.pop();if(s.c.every(pronto)){const r=[];for(let x=s;x.pai;x=x.pai)r.unshift(x.j);return r}const k=s.c.map(x=>x.join('')).sort().join('|');if(vis.has(k))continue;vis.add(k);
  const js=[];for(let a=0;a<s.c.length;a++){const A=s.c[a];if(!A.length||A.length===4&&pronto(A))continue;const uni=A.every(x=>x===A[0]);let vz=false;for(let b=0;b<s.c.length;b++){if(!cabeSuco(s.c,a,b))continue;if(!s.c[b].length){if(uni||vz)continue;vz=true;js.unshift([a,b])}else js.push([a,b])}}js.forEach(j=>p.push({c:serve(s.c,...j),j,pai:s}))}return null}
function montaSucos(n){const q=Math.min(9,3+Math.ceil(n/3)),R=semente(n*104729+5);for(;;){const l=embS(Array.from({length:q*4},(_,i)=>i/4|0),R),c=Array.from({length:q},(_,i)=>l.slice(i*4,i*4+4));c.push([],[]);if(!c.some(x=>x.length&&pronto(x))&&resolveSucos(c))return c}}
jogo('sucos',{nome:'Sucos',desc:'Um sabor em cada copo',cor:'#ffd9c7',salvo:()=>ler('suN',1)>1&&`Nível ${ler('suN',1)}`,
 regras:['Toque em um copo e depois em outro para virar o suco de cima.','Só dá para virar em um copo vazio ou sobre o mesmo sabor, e cada copo cabe 4 doses. Separe todos os sabores.','Travou? Desfaça à vontade ou peça um copo extra, uma vez por nível.'],
 jogar(r){function nivel(n){gravar('suN',n);let c=montaSucos(n),sel=-1,volta=[],extra=false;const pl=h('div'),g=h('div',{className:'copos'}),av=h('p',{className:'aviso','aria-live':'polite'}),bx=h('div');r.replaceChildren(pl,g,av,bx);
    const fim=()=>c.every(pronto);
    function vira(a,b){volta.push(c);c=serve(c,a,b);som.agua();sel=-1;if(fim()){gravar('suN',n+1);festa()}else if(c[b].length===4&&pronto(c[b]))som.certo();des(b)}
    function toca(i){if(fim())return;if(sel<0){if(c[i].length&&!(c[i].length===4&&pronto(c[i]))){sel=i;som.toque()}}else if(sel===i)sel=-1;else if(cabeSuco(c,sel,i))return vira(sel,i);else{sel=c[i].length?i:-1;som.vira()}des()}
    function des(novo=-1){pl.replaceChildren(placas([`Nível ${n}`,`Jogadas: ${volta.length}`]));const col=c.length>10?6:c.length>8?5:c.length>6?5:Math.min(4,c.length);g.style.gridTemplateColumns=`repeat(${col},minmax(0,62px))`;
      g.replaceChildren(...c.map((x,i)=>h('button',{className:'copo'+(sel===i?' sel':'')+(i===novo?' cai':''),'aria-label':`Copo ${i+1}: ${x.length?x.map(k=>'sabor '+(k+1)).reverse().join(', '):'vazio'}`,on:()=>toca(i)},x.map(k=>h('i',{style:`background:${SUCO[k][0]};color:${[1,4,6,7].includes(k)?'#10243e':'#fff'}`},SUCO[k][1]+'\uFE0E')))));
      const preso=!fim()&&!c.some((_,a)=>c.some((_,b)=>cabeSuco(c,a,b)));av.textContent=fim()?'Tudo separado!':preso?'Não há mais jogadas. Desfaça ou peça um copo.':'';const u=bt('Desfazer',()=>{c=volta.pop();sel=-1;des()}),x=bt('Copo extra',()=>{extra=true;c=[...c,[]];volta=volta.map(v=>[...v,[]]);des()});u.disabled=!volta.length;x.disabled=extra;
      bx.replaceChildren(h('div',{className:'lin dois'},fim()?bt('Próximo nível',()=>nivel(n+1),'forte'):[u,x,bt('Dica',()=>{const s=resolveSucos(c);if(s?.length)vira(...s[0]);else av.textContent='Daqui não achei saída. Desfaça algumas jogadas.'}),bt('Recomeçar',()=>nivel(n)),n>1&&bt('Nível anterior',()=>nivel(n-1))]))}
    des()}
  nivel(ler('suN',1))}});
