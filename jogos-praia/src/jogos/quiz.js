/* ---------- Quiz ---------- */
const nomesCampos=(ch,n,rot='Jogador')=>{const v=ler(ch,[]),d=h('div',{className:'nomes'});const pinta=k=>d.replaceChildren(...Array.from({length:k},(_,i)=>h('input',{value:v[i]||'',placeholder:`${rot} ${i+1}`,'aria-label':`Nome: ${rot} ${i+1}`,maxLength:16,autocomplete:'off',oninput(){v[i]=this.value;gravar(ch,Array.from(v,x=>x||''))}})));pinta(n);
  return{el:d,pinta,nomes:k=>Array.from({length:k},(_,i)=>(v[i]||'').trim()||`${rot} ${i+1}`)}};
jogo('quiz',{nome:'Quiz',desc:`${QUIZ.length} perguntas, de 1 a 6 pessoas`,cor:'#b5224b',txt:'#fff',
 regras:['Cada pessoa responde na sua vez, até completar a rodada. São 20 segundos por pergunta.','Acertar vale 100 pontos, mais um bônus de até 50 pela rapidez. As perguntas só se repetem depois que todas já apareceram.'],
 jogar(r){function abre(){let n=ler('qzN',1),q=ler('qzQ',10),c=ler('qzC','Tudo');const nm=nomesCampos('nomes',n);nm.el.hidden=n===1;
   menu(r,'quiz',[opcoes('Quantas pessoas?',[1,2,3,4,5,6].map(x=>[x,String(x)]),n,v=>{gravar('qzN',n=v);nm.pinta(n);nm.el.hidden=n===1}),nm.el,opcoes('Assunto',['Tudo',...new Set(QUIZ.map(x=>x[0]))].map(x=>[x,x]),c,v=>gravar('qzC',c=v)),opcoes('Perguntas para cada um',[[5,'5'],[10,'10']],q,v=>gravar('qzQ',q=v))],()=>joga(nm.nomes(n),q,c))}
  function joga(js,Q,cat){const pts=js.map(()=>0),ac=js.map(()=>0),lista=cat==='Tudo'?QUIZ:QUIZ.filter(x=>x[0]===cat);let k=0;
    function prox(){if(k===Q*js.length)return fim();const v=k%js.length,[c,p,...o]=tirar('quiz'+cat,lista),certa=o[0],pe=h('div',{className:'lin','aria-live':'polite',style:'min-height:58px'}),T=20000,ini=Date.now(),bi=h('i');k++;let ok=false,ult=6;
      const rel=cada(()=>{const s=T-(Date.now()-ini);bi.style.transform=`scaleX(${Math.max(0,s/T)})`;const q=Math.ceil(s/1000);if(q<ult&&q>0){ult=q;som.tique()}if(s<=0)resp(null)},100);
      const bs=emb(o).map(x=>h('button',{on(){resp(this,x)}},x));
      function resp(b,x){if(ok)return;ok=true;clearInterval(rel);const bom=x===certa,g=bom?100+Math.round(50*Math.max(0,1-(Date.now()-ini)/T)):0;pts[v]+=g;if(bom){ac[v]++;som.certo()}else{som.erro();vibra(80)}bs.forEach(z=>{if(z.textContent===certa)z.className='certa'});if(b&&!bom)b.className='ruim';
        const pr=bt(k===Q*js.length?'Ver resultado':js.length>1?`Próximo: ${js[k%js.length]}`:'Próxima',prox,'forte largo');pe.append(h('strong',null,bom?`Certo! +${g} pontos`:b?'Não foi dessa vez.':'O tempo acabou.'),pr);pr.focus({preventScroll:true});pe.scrollIntoView({block:'nearest'})}
      r.replaceChildren(js.length>1?placas(js.map((j,i)=>`${j}: ${pts[i]}`),v):placas([`Pergunta ${k} de ${Q}`,`Pontos: ${pts[0]}`]),h('div',{className:'barra'},bi),h('p',{className:'perg entra'},p),h('div',{className:'resp'},bs),pe)}
    function fim(){const rk=js.map((j,i)=>[j,pts[i],ac[i]]).sort((a,b)=>b[1]-a[1]),ch='qzR'+Q;let ex='';if(js.length===1){const m=ler(ch,0);if(pts[0]>m){gravar(ch,pts[0]);ex=m?'Novo recorde!':''}else ex=`Recorde: ${m}`}(ac.reduce((a,b)=>a+b)/k>=.5||js.length>1)?festa():som.perdeu();
      r.replaceChildren(h('div',{className:'carta entra'},js.length>1?[h('p',null,rk[1][1]===rk[0][1]?'Empate na frente!':'Quem venceu'),h('strong',null,rk[1][1]===rk[0][1]?`${rk[0][0]} e ${rk[1][0]}`:rk[0][0]),h('ul',{className:'lista'},rk.map(([j,p,a])=>h('li',null,h('span',null,j),h('b',null,`${p} pontos, ${plural(a,'acerto','acertos')}`))))]:[h('p',null,`Você acertou ${ac[0]} de ${Q}`),h('strong',null,`${pts[0]} pontos`),h('p',null,ex)]),h('div',{className:'lin dois'},bt('Jogar de novo',()=>joga(js,Q,cat),'forte'),bt('Mudar opções',abre)))}
    prox()}
  abre()}});
