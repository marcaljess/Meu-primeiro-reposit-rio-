/* ---------- Memória ---------- */
jogo('memoria',{nome:'Memória',desc:'Só, em grupo ou contra o celular',cor:'#8fd0f5',
 regras:['Vire duas cartas por vez e forme pares. Quem acerta joga de novo.','Contra o celular, ele também lembra das cartas que já apareceram, mas às vezes esquece.'],
 jogar(r){const F=[...'🦀🐠🐙🌴🥥🍉⛵🐚🐬🍦🦈🌞🍍🐳🏐'];
  function abre(){let n=ler('memJ',1),p=ler('memP',8);menu(r,'memoria',[opcoes('Quem joga?',[[1,'Só eu'],[0,'Contra o celular'],[2,'2 pessoas'],[3,'3'],[4,'4']],n,v=>gravar('memJ',n=v)),opcoes('Cartas',[[6,'12'],[8,'16'],[12,'24'],[15,'30']],p,v=>gravar('memP',p=v))],()=>joga(n,p))}
  function joga(m,pares){const pc=m===0,n=pc?2:m,cartas=emb(emb(F).slice(0,pares).flatMap(x=>[x,x])),ach=new Set(),pts=Array(n).fill(0),lem=new Map();let ab=[],vez=0,jog=0,trava=false;const nome=i=>pc?['Você','Celular'][i]:`Jogador ${i+1}`;
    const pl=h('div'),cl=pares===15?5:4,g=h('div',{className:'mem',style:`grid-template-columns:repeat(${cl},1fr);max-width:min(480px,calc(70dvh*${cl}/${Math.ceil(pares*2/cl)}))`}),fim=h('div');r.replaceChildren(pl,g,fim);
    const bs=cartas.map((c,i)=>h('button',{on:()=>{if(!(pc&&vez===1))vira(i)}},h('span',null,h('i',{className:'fr'}),h('i',{className:'ve'}))));g.append(...bs);
    function vira(i){if(trava||ab.includes(i)||ach.has(i))return;ab.push(i);if(Math.random()<.75)lem.set(i,cartas[i]);som.vira();
      if(ab.length===2){jog++;if(cartas[ab[0]]===cartas[ab[1]]){ab.forEach(x=>{ach.add(x);lem.delete(x)});pts[vez]++;ab=[];depois(som.certo,200)}else{trava=true;depois(()=>{ab=[];trava=false;vez=(vez+1)%n;des();robo()},1000)}}des();if(ab.length===0)robo()}
    function robo(){if(!pc||vez!==1||trava||ach.size===cartas.length)return;const livre=cartas.map((_,i)=>i).filter(i=>!ach.has(i)),sab=[...lem.keys()];let a,b;for(const x of sab){const y=sab.find(z=>z!==x&&lem.get(z)===lem.get(x));if(y!=null){a=x;b=y;break}}
      if(a==null){const nv=livre.filter(i=>!lem.has(i));a=(nv.length?nv:livre)[sorte((nv.length?nv:livre).length)]}
      depois(()=>{vira(a);depois(()=>{if(b==null){b=sab.find(z=>z!==a&&lem.get(z)===cartas[a]);if(b==null){const o=livre.filter(i=>i!==a);b=o[sorte(o.length)]}}vira(b)},800)},750)}
    function des(){bs.forEach((b,i)=>{const v=ab.includes(i)||ach.has(i);b.className=(v?'v':'')+(ach.has(i)?' f':'');if(v)b.querySelector('.ve').textContent=cartas[i];b.setAttribute('aria-label',v?cartas[i]:`Carta ${i+1} virada para baixo`)});
      const ok=ach.size===cartas.length,rk='memR'+pares,rec=ler(rk);pl.replaceChildren(n===1?placas([`Jogadas: ${jog}`,rec&&`Recorde: ${rec}`].filter(Boolean)):placas(pts.map((p,i)=>`${nome(i)}: ${p}`),ok?-1:vez));
      if(ok&&!fim.children.length){let t;if(n===1){t=`Completou em ${plural(jog,'jogada','jogadas')}!`;if(!rec||jog<rec){gravar(rk,jog);if(rec)t+=' Novo recorde!'}}else{const M=Math.max(...pts),w=pts.map((p,i)=>p===M?nome(i):0).filter(Boolean);t=w.length>1?`Empate: ${w.join(' e ')}!`:w[0]==='Você'?'Você venceu!':`${w[0]} venceu!`}
        t.startsWith('Celular')?som.perdeu():festa();fim.append(h('p',{className:'aviso'},t),h('div',{className:'lin dois'},bt('De novo',()=>joga(m,pares),'forte'),bt('Mudar opções',abre)))}}
    des()}
  abre()}});
