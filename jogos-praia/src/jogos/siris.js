/* ---------- Cuidado, siri! ---------- */
const NIVEIS={1:['Fácil',8,10,10],2:['Médio',9,13,20],3:['Difícil',10,15,32]};
function vizinhos(i,L,A){const x=i%L,y=i/L|0,o=[];for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)if((a||b)&&x+a>=0&&x+a<L&&y+b>=0&&y+b<A)o.push((y+b)*L+x+a);return o}
jogo('siris',{nome:'Cuidado, siri!',desc:'Cave a areia sem acordar os siris',cor:'#ffb45c',salvo:()=>{const s=ler('siris');return s?.m&&!s.fim},
 regras:['Toque para cavar. O número mostra quantos siris estão escondidos nas casas em volta.','Segure o dedo, ou use o botão direito, para fincar uma bandeira onde você acha que há um siri.','Tocar em um número que já tem todas as bandeiras em volta abre as outras casas. O primeiro toque é sempre seguro.'],
 jogar(r){let e=ler('siris'),band=false,rel;const nv=ler('sirN',1);
  const novo=n=>{gravar('sirN',n);e={n,m:null,a:[],b:[],t:0,fim:''};joga()};
  function abre(){let n=ler('sirN',nv);clearInterval(rel);menu(r,'siris',[opcoes('Nível',[1,2,3].map(k=>[k,`${NIVEIS[k][0]}: ${NIVEIS[k][3]} siris`]),n,v=>n=v),h('div',{style:'margin-bottom:16px'},placas([1,2,3].filter(k=>ler('sirR'+k)).map(k=>`Recorde ${NIVEIS[k][0].toLowerCase()}: ${relogio(ler('sirR'+k))}`)))],()=>novo(n))}
  function joga(){const[,L,A,Q]=NIVEIS[e.n],N=L*A,pl=h('div'),av=h('p',{className:'aviso','aria-live':'polite'}),g=h('div',{className:'campo',style:`grid-template-columns:repeat(${L},1fr)`+`;max-width:min(520px,calc(62dvh*${L}/${A}))`}),modo=h('div',{className:'lin dois'});r.replaceChildren(pl,g,av,modo);
    const conta=i=>vizinhos(i,L,A).filter(v=>e.m.includes(v)).length,placa=()=>pl.replaceChildren(placas([`Siris: ${Q-e.b.length}`,relogio(e.t)]));
    const cs=[...Array(N).keys()].map(i=>{let seg,longo;const c=h('button',{on(){if(longo){longo=false;return}band&&!e.a.includes(i)?marca(i):cava(i)}});
      c.onpointerdown=()=>{longo=false;seg=setTimeout(()=>{longo=true;marca(i);vibra(30)},380)};c.onpointerup=c.onpointerleave=c.onpointercancel=()=>clearTimeout(seg);
      c.oncontextmenu=v=>{v.preventDefault();clearTimeout(seg);if(!longo&&v.button===2&&v.pointerType!=='touch')marca(i)};return c});g.append(...cs);
    function marca(i){if(e.fim||e.a.includes(i))return;e.b=e.b.includes(i)?e.b.filter(x=>x!==i):[...e.b,i];som.vira();des()}
    function cava(i){if(e.fim||e.b.includes(i))return;if(!e.m){const livre=[i,...vizinhos(i,L,A)];e.m=emb([...Array(N).keys()].filter(x=>!livre.includes(x))).slice(0,Q)}
      let fila=[i];if(e.a.includes(i)){const v=vizinhos(i,L,A);if(!conta(i)||v.filter(x=>e.b.includes(x)).length!==conta(i))return;fila=v.filter(x=>!e.b.includes(x)&&!e.a.includes(x));if(!fila.length)return}
      const a=new Set(e.a);while(fila.length){const c=fila.pop();if(a.has(c)||e.b.includes(c))continue;a.add(c);if(e.m.includes(c)){e.fim='perdeu';e.x=c;break}if(!conta(c))fila.push(...vizinhos(c,L,A))}e.a=[...a];
      if(!e.fim&&e.a.length===N-Q){e.fim='venceu';e.b=[...e.m];const m=ler('sirR'+e.n);e.r=!m||e.t<m;if(e.r)gravar('sirR'+e.n,Math.max(1,e.t))}
      if(e.fim==='perdeu'){som.bum();vibra(300)}else if(e.fim)festa();else som.toque();des()}
    function des(){gravar('siris',e);placa();cs.forEach((c,i)=>{const ab=e.a.includes(i),si=e.m?.includes(i),n=ab&&!si?conta(i):0;c.className=(ab?'a n'+n:'')+(e.x===i&&e.fim?' b0m':'');
        c.innerHTML=(e.fim==='perdeu'&&si&&!e.b.includes(i))?ICONE.siri:e.b.includes(i)?ICONE.bandeira:n||'';if(e.x===i&&e.fim)c.innerHTML=ICONE.siri.replaceAll('#d23a2e','#fff');c.setAttribute('aria-label',`Linha ${(i/L|0)+1}, coluna ${i%L+1}: ${e.b.includes(i)?'bandeira':ab?(si?'siri':n||'vazia'):'fechada'}`)});
      av.textContent=e.fim==='venceu'?`Praia segura em ${relogio(e.t)}!${e.r?' Novo recorde!':''}`:e.fim?'Ai! O siri beliscou.':'';
      modo.replaceChildren(...(e.fim?[bt('Jogar de novo',()=>novo(e.n),'forte'),bt('Mudar nível',abre)]:[bt(band?'Marcando: toque finca bandeira':'Cavando: toque abre a areia',()=>{band=!band;des()},band?'forte':''),bt('Desistir',()=>confirma('Desistir desta praia?','A partida atual será perdida.','Desistir',()=>{e.fim='x';gravar('siris',e);abre()}))]))}
    clearInterval(rel);rel=cada(()=>{if(e.m&&!e.fim&&!document.hidden){e.t++;placa();if(e.t%5===0)gravar('siris',e)}},1000);des()}
  e&&e.m&&!e.fim?joga():abre()}});
