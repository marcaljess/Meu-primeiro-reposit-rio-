/* ---------- Enguias ---------- */
// Sorteio com semente: o mesmo nível é sempre igual.
const semente=a=>()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const embS=(a,R)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=R()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const DIR=[[1,0],[0,1],[-1,0],[0,-1]];
// Cabeças mais fundas entram primeiro, para as seguintes taparem o caminho delas.
// Monta de trás para a frente: cada enguia nova tem a saída livre das que já estão no tabuleiro.
// Assim, tirar na ordem inversa sempre funciona, e nenhuma jogada pode travar o nível.
function montaEnguias(n){const R=semente(n*7919+11),L=Math.min(10,5+(n>>2)),A=Math.min(14,6+(n>>1)),oc=Array(L*A).fill(false),es=[],raio=(x,y,d)=>{const r=[];for(let a=x+DIR[d][0],b=y+DIR[d][1];a>=0&&a<L&&b>=0&&b<A;a+=DIR[d][0],b+=DIR[d][1])r.push(b*L+a);return r},maxT=Math.min(9,3+(n>>1));
  for(const fundo of[Math.ceil(L*.6),3,2,1,0,0])for(const c of embS([...oc.keys()],R)){if(oc[c])continue;const x=c%L,y=c/L|0;for(const d of embS([0,1,2,3],R)){const ra=raio(x,y,d);if(ra.length<fundo||ra.some(k=>oc[k]))continue;const px=x-DIR[d][0],py=y-DIR[d][1];if(px<0||px>=L||py<0||py>=A||oc[py*L+px])continue;
      const corpo=[c,py*L+px],alvo=2+(R()*maxT|0);while(corpo.length<alvo){const u=corpo.at(-1),ux=u%L,uy=u/L|0,o=embS(DIR,R).map(([a,b])=>[ux+a,uy+b]).filter(([a,b])=>a>=0&&a<L&&b>=0&&b<A).map(([a,b])=>b*L+a).filter(k=>!oc[k]&&!corpo.includes(k)&&!ra.includes(k));if(!o.length)break;corpo.push(o[0])}
      corpo.forEach(k=>oc[k]=true);es.push({c:corpo,d});break}}
  return{L,A,es:es.reverse()}}
const saidaLivre=(m,vivas,i)=>{const{c,d}=m.es[i],oc=new Set(vivas.flatMap(k=>m.es[k].c));for(let x=c[0]%m.L+DIR[d][0],y=(c[0]/m.L|0)+DIR[d][1];x>=0&&x<m.L&&y>=0&&y<m.A;x+=DIR[d][0],y+=DIR[d][1])if(oc.has(y*m.L+x))return false;return true};
jogo('enguias',{nome:'Enguias',desc:'Liberte uma de cada vez, na ordem certa',cor:'#123f4a',txt:'#fff',salvo:()=>ler('enN',1)>1&&`Nível ${ler('enN',1)}`,
 regras:['Toque em uma enguia para ela sair nadando na direção da cabeça.','Ela só consegue sair se não houver nenhuma outra no caminho. Se bater, você perde uma das 3 vidas.','Esvazie a água para passar de nível. Todos têm solução, e eles vão ficando maiores.'],
 jogar(r){const CR=['#ffcb3d','#ff9d85','#7fe3c9','#8ec5ff','#e0b0ff','#c4ea7b'];
  function nivel(n){gravar('enN',n);const m=montaEnguias(n),NS='http://www.w3.org/2000/svg';let vivas=m.es.map((_,i)=>i),vid=3,fim=false;const pl=h('div'),av=h('p',{className:'aviso','aria-live':'polite'}),bx=h('div'),cx=h('div',{className:'aquario',style:`aspect-ratio:${m.L}/${m.A};width:min(100%,calc(62dvh*${m.L}/${m.A}))`});
    const cria=(t,a,p)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);p.append(e);return e},svg=cria('svg',{viewBox:`0 0 ${m.L*10} ${m.A*10}`},cx),pt=k=>[k%m.L*10+5,(k/m.L|0)*10+5];
    for(let i=0;i<m.L*m.A;i++){const[x,y]=pt(i);cria('circle',{cx:x,cy:y,r:.7,fill:'#ffffff40'},svg)}
    const gs=m.es.map((e,i)=>{const g=cria('g',{tabindex:0,role:'button','aria-label':`Enguia ${i+1}, para ${['a direita','baixo','a esquerda','cima'][e.d]}`,class:'enguia'},svg),[hx,hy]=pt(e.c[0]),[dx,dy]=DIR[e.d],ps=[...e.c].reverse().map(pt),far=Math.max(m.L,m.A)*10+20,T=(e.c.length-1)*10,d='M'+ps.map(p=>p.join(' ')).join('L')+`L${hx+dx*far} ${hy+dy*far}`;
      const toque=cria('path',{d:'M'+ps.map(p=>p.join(' ')).join('L'),fill:'none',stroke:'transparent','stroke-width':10,'stroke-linecap':'square'},g),corpo=cria('path',{d,fill:'none',stroke:CR[i%6],'stroke-width':4.6,'stroke-linecap':'round','stroke-linejoin':'round','stroke-dasharray':`${T} 9999`},g),cab=cria('g',{},g);
      cria('path',{d:'M-3.6-3.8Q3-4.2 5 0 3 4.2-3.6 3.8z',fill:CR[i%6],transform:`translate(${hx} ${hy}) rotate(${e.d*90})`},cab);[-1.9,1.9].forEach(o=>cria('circle',{cx:.8,cy:o,r:.95,fill:'#10243e',transform:`translate(${hx} ${hy}) rotate(${e.d*90})`},cab));
      const vai=()=>toca(i);toque.parentNode.onclick=vai;g.onkeydown=v=>{if(v.key==='Enter'||v.key===' '){v.preventDefault();vai()}};return{g,corpo,cab,far,dx,dy}});
    function toca(i){if(fim||!vivas.includes(i))return;const q=gs[i];if(!saidaLivre(m,vivas,i)){vid--;som.erro();vibra(120);q.g.classList.remove('bate');void q.g.getBoundingClientRect();q.g.style.setProperty('--bx',q.dx*3+'px');q.g.style.setProperty('--by',q.dy*3+'px');q.g.classList.add('bate');if(!vid){fim=true;som.perdeu()}return des()}
      vivas=vivas.filter(x=>x!==i);nota(380+(m.es.length-vivas.length)*14,0,.15);const op={duration:620,easing:'ease-in',fill:'forwards'},dist=q.far;q.g.style.pointerEvents='none';q.g.setAttribute('tabindex',-1);q.corpo.animate([{strokeDashoffset:0},{strokeDashoffset:-dist}],op);q.cab.animate([{transform:'none'},{transform:`translate(${q.dx*dist}px,${q.dy*dist}px)`}],op);depois(()=>q.g.remove(),640);
      if(!vivas.length){fim=true;gravar('enN',n+1);depois(festa,350)}des()}
    function des(){pl.replaceChildren(placas([`Nível ${n}`,`Faltam ${vivas.length}`,`Vidas: ${vid}`]));av.textContent=fim?(vid?'Todas livres!':'Acabaram as vidas. Olhe para onde cada cabeça aponta.'):'';
      bx.replaceChildren(h('div',{className:'lin dois'},fim?[vid?bt('Próximo nível',()=>nivel(n+1),'forte'):bt('Tentar de novo',()=>nivel(n),'forte')]:[bt('Dica',()=>{const i=vivas.find(i=>saidaLivre(m,vivas,i)),g=gs[i].g;g.classList.add('brilha');depois(()=>g.classList.remove('brilha'),1300)}),bt('Recomeçar',()=>nivel(n)),n>1&&bt('Nível anterior',()=>nivel(n-1))]))}
    r.replaceChildren(pl,cx,av,bx);des()}
  nivel(ler('enN',1))}});
