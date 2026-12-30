/* ---------- Mímica ---------- */
jogo('mimica',{nome:'Mímica',desc:'Dois times contra o relógio',cor:'#ff8142',
 regras:['Formem dois times. Quem faz a mímica segura o celular e não pode falar nem fazer som.','Cada acerto vale 1 ponto. Pular não tira ponto. Vence quem chegar primeiro à meta, com o mesmo número de rodadas para os dois times.'],
 jogar(r){function abre(){let s=ler('miS',60),m=ler('miM',10),c=ler('miC','Tudo');const nm=nomesCampos('times',2,'Time');menu(r,'mimica',[nm.el,opcoes('O que vai aparecer',['Tudo',...Object.keys(MIMICAS)].map(x=>[x,x]),c,v=>gravar('miC',c=v)),opcoes('Tempo da rodada',[[30,'30 s'],[60,'60 s'],[90,'90 s']],s,v=>gravar('miS',s=v)),opcoes('Meta de pontos',[[10,'10'],[20,'20'],[30,'30']],m,v=>gravar('miM',m=v))],()=>joga(nm.nomes(2),s,m,c))}
  function joga(ts,seg,meta,cat){const lista=cat==='Tudo'?Object.values(MIMICAS).flat():MIMICAS[cat],pts=[0,0];let vez=0,lock;const pl=v=>placas(ts.map((t,i)=>`${t}: ${pts[i]}`),v);aoSair(()=>lock?.release?.());
    function pre(){r.replaceChildren(pl(vez),h('div',{className:'carta entra'},h('p',null,'Agora é a vez de'),h('strong',null,ts[vez]),h('p',null,`Meta: ${meta} pontos`)),h('div',{className:'lin'},bt('Começar',conta,'forte largo')))}
    function conta(){let n=3;const s=h('strong',{style:'font-size:110px'},3);r.replaceChildren(pl(vez),h('div',{className:'carta'},h('p',null,'Prepare-se'),s));som.tique();const t=cada(()=>{if(--n){s.textContent=n;som.tique()}else{clearInterval(t);roda()}},800)}
    async function trava(){try{lock=await navigator.wakeLock?.request('screen')}catch(e){}}
    function roda(){trava();som.certo();const fim=Date.now()+seg*1000,feitas=[];let ult=6,p;const te=h('div',{className:'tempo'},seg),bi=h('i'),w=h('strong'),ct=h('div',{className:'carta'},w);const troca=()=>{p=tirar('mi'+cat,lista);w.textContent=p;ct.classList.remove('entra');void ct.offsetWidth;ct.classList.add('entra')};troca();
      const t=cada(()=>{const f=fim-Date.now(),s=Math.ceil(f/1000);if(s<=0){clearInterval(t);acaba(feitas);return}te.textContent=s;bi.style.transform=`scaleX(${f/seg/1000})`;if(s<ult){ult=s;som.tique()}},100);
      const marca=ok=>()=>{feitas.push([p,ok]);ok?som.certo():som.vira();troca()};
      r.replaceChildren(te,h('div',{className:'barra',style:'margin-bottom:14px'},bi),ct,h('div',{className:'lin dois'},h('button',{className:'b largo',style:'flex:1',on:marca(false)},'Pular'),h('button',{className:'b ok largo',style:'flex:2',on:marca(true)},'Acertaram')))}
    function acaba(f){lock?.release?.();const n=f.filter(x=>x[1]).length;pts[vez]+=n;som.bum();vibra([200,80,200]);const era=vez;vez=1-vez;const fimj=vez===0&&Math.max(...pts)>=meta&&pts[0]!==pts[1];
      const res=()=>{const g=pts[0]>pts[1]?0:1;festa();r.replaceChildren(h('div',{className:'carta entra'},h('p',null,'Quem venceu'),h('strong',null,ts[g]),h('p',null,`${pts[g]} a ${pts[1-g]}`)),h('div',{className:'lin dois'},bt('Revanche',()=>joga(ts,seg,meta,cat),'forte'),bt('Mudar opções',abre)))};
      r.replaceChildren(pl(-1),h('div',{className:'carta'},h('p',null,`Tempo! ${ts[era]} fez`),h('strong',null,plural(n,'ponto','pontos')),h('ul',{className:'lista'},f.map(([p,ok])=>h('li',null,h('span',null,p),h('b',null,ok?'acertou':'pulou'))))),h('div',{className:'lin'},bt(fimj?'Ver o vencedor':'Continuar',fimj?res:pre,'forte largo')))}
    pre()}
  abre()}});
