/* ---------- Batalha Naval ---------- */
const FROTA=[4,3,3,2,2];
const casas=(p,t,v)=>{const x=p%8,y=p>>3;if((v?y:x)+t>8)return null;return Array.from({length:t},(_,i)=>p+i*(v?8:1))};
function frotaSorteada(){const f=[],oc=new Set();for(const t of FROTA){let c;do c=casas(sorte(64),t,sorte(2)===1);while(!c||c.some(x=>oc.has(x)));c.forEach(x=>oc.add(x));f.push(c)}return f}
// Tiro do computador: conta em quantas posições possíveis cada casa ainda pode esconder um navio.
function mira(frota,tiros){const af=frota.filter(n=>n.every(c=>tiros.includes(c))),fora=new Set(af.flat()),ac=tiros.filter(c=>!fora.has(c)&&frota.some(n=>n.includes(c))),nao=new Set([...tiros.filter(c=>!ac.includes(c))]),peso=Array(64).fill(0);
  frota.filter(n=>!af.includes(n)).forEach(n=>{for(let p=0;p<64;p++)for(const v of[false,true]){const c=casas(p,n.length,v);if(!c||c.some(x=>nao.has(x)))continue;const q=c.filter(x=>ac.includes(x)).length;c.forEach(x=>{if(!tiros.includes(x))peso[x]+=q?100**q:1})}});
  const m=Math.max(...peso);const o=peso.map((p,i)=>p===m&&!tiros.includes(i)?i:-1).filter(i=>i>=0);return o[sorte(o.length)]}
jogo('batalha',{nome:'Batalha Naval',desc:'Contra o celular ou em dupla',cor:'#134e9c',txt:'#fff',salvo:()=>{const s=ler('nav');return s&&s.et==='tiro'},
 regras:['Cada lado tem 5 navios escondidos: um de 4 casas, dois de 3 e dois de 2. Afunde todos os do adversário.','Para arrumar sua frota, toque em um navio e depois na casa onde ele deve começar. Tocar de novo no navio escolhido gira ele.','Quem acerta atira de novo. Em dupla, o celular avisa a hora de passar.'],
 jogar(r){let e=ler('nav');const salva=()=>gravar('nav',e),nome=i=>e.m==='pc'?['Você','Celular'][i]:`Jogador ${i+1}`;
  function abre(){let m=ler('navM','pc');menu(r,'batalha',[opcoes('Contra quem?',[['pc','O celular'],['2','Outra pessoa']],m,v=>m=v),h('p',{style:'margin-bottom:16px'},ler('navV',0)>0&&`Vitórias contra o celular: ${ler('navV',0)}`)],()=>{gravar('navM',m);e={m,f:[frotaSorteada(),frotaSorteada()],t:[[],[]],v:0,et:'arruma'};arruma(0)})}
  const passa=(i,t,f)=>r.replaceChildren(h('div',{className:'carta'},t&&h('p',null,t),h('p',null,'Passe o celular para o'),h('strong',null,nome(i))),h('div',{className:'lin'},bt('Estou com o celular',f,'forte largo')));
  function arruma(q){let sel=-1;const g=h('div',{className:'mapa'}),av=h('p',{className:'aviso','aria-live':'polite'});
    const vert=n=>n[1]-n[0]===8,cabe=(k,c)=>c&&!c.some(x=>e.f[q].some((n,i)=>i!==k&&n.includes(x)));
    r.replaceChildren(h('p',{style:'text-align:center;margin-bottom:12px;font-weight:600'},`${nome(q)}: arrume a sua frota`),g,av,h('div',{className:'lin dois'},bt('Sortear posições',()=>{e.f[q]=frotaSorteada();sel=-1;des()}),bt('Pronto',()=>{if(e.m==='2'&&q===0)passa(1,'',()=>arruma(1));else{e.et='tiro';salva();e.m==='2'?passa(0,'Tudo pronto!',tiro):tiro()}},'forte')));
    const cs=[...Array(64).keys()].map(i=>h('button',{on(){const k=e.f[q].findIndex(n=>n.includes(i));som.toque();if(k>=0&&k!==sel)sel=k;else if(sel>=0){const n=e.f[q][sel],c=k===sel?casas(n[0],n.length,!vert(n)):casas(i,n.length,vert(n));if(cabe(sel,c))e.f[q][sel]=c;else{som.erro();des();av.textContent='Não cabe aí.';return}}des()}}));g.append(...cs);
    function des(){av.textContent=sel<0?'Toque em um navio para mudar.':'Toque no destino, ou no navio para girar.';cs.forEach((c,i)=>{const k=e.f[q].findIndex(n=>n.includes(i));c.className=k<0?'':k===sel?'nav sel':'nav';c.setAttribute('aria-label',`${'ABCDEFGH'[i%8]}${(i>>3)+1}${k<0?'':', navio'}`)})}des()}
  function pinta(cs,f,t,mostra,ult){cs.forEach((c,i)=>{const n=f.find(n=>n.includes(i)),tt=t.includes(i),af=n&&n.every(x=>t.includes(x));c.className=(tt?(n?(af?'afu':'fogo'):'agu'):n&&mostra?'nav':'')+(i===ult?' ult':'');c.innerHTML=tt?(n?ICONE.fogo:ICONE.gota):'';c.setAttribute('aria-label',`${'ABCDEFGH'[i%8]}${(i>>3)+1}: ${tt?(n?(af?'afundado':'acertou'):'água'):'sem tiro'}`)})}
  function tiro(){const eu=e.m==='pc'?0:e.v,ini=1-eu,g=h('div',{className:'mapa'}),mi=h('div',{className:'mapa mini'}),fr=h('div',{className:'frota','aria-hidden':'true'}),av=h('p',{className:'aviso','aria-live':'polite'});let trava=false,ult=-1;
    const cs=[...Array(64).keys()].map(i=>h('button',{on:()=>atira(i)})),ms=[...Array(64).keys()].map(()=>h('button',{tabIndex:-1}));g.append(...cs);mi.append(...ms);
    r.replaceChildren(av,g,fr,h('p',{style:'text-align:center;margin:4px 0 8px;font-weight:600'},'Sua frota'),mi);
    const des=()=>{pinta(cs,e.f[ini],e.t[eu],false);pinta(ms,e.f[eu],e.t[ini],true,ult);fr.replaceChildren(...e.f[ini].map(n=>h('span',{className:n.every(c=>e.t[eu].includes(c))?'x':''},n.map(()=>h('i')))));salva()};
    const venceu=q=>e.f[1-q].flat().every(c=>e.t[q].includes(c));
    function efeito(q,c){const n=e.f[1-q].find(n=>n.includes(c));if(!n){som.agua();return'Água.'}som.bum();if(n.every(x=>e.t[q].includes(x))){vibra(200);return`Afundou um navio de ${n.length}!`}vibra(80);return'Acertou!'}
    function fim(q){trava=true;e.et='fim';if(e.m==='pc'&&q===0)gravar('navV',ler('navV',0)+1);des();q===0||e.m==='2'?festa():som.perdeu();pinta(cs,e.f[ini],e.t[eu],true);av.textContent=e.m==='pc'?(q?'O celular afundou a sua frota.':'Você venceu a batalha!'):`${nome(q)} venceu a batalha!`;r.append(h('div',{className:'lin'},bt('Nova batalha',abre,'forte largo')))}
    function atira(i){if(trava||e.v!==eu||e.t[eu].includes(i))return;e.t[eu].push(i);const m=efeito(eu,i),ac=m!=='Água.';des();if(venceu(eu))return fim(eu);
      if(ac){av.textContent=m+' Atire de novo.';return}trava=true;e.v=ini;salva();
      if(e.m==='pc'){av.textContent='Água. Vez do celular…';depois(pc,800)}else{av.textContent='Água.';depois(()=>passa(ini,'Água!',tiro),900)}}
    function pc(){trava=true;const c=mira(e.f[0],e.t[1]);e.t[1].push(c);ult=c;const m=efeito(1,c);if(m==='Água.')e.v=0;des();if(venceu(1))return fim(1);
      if(m!=='Água.'){av.textContent=`O celular ${m[0].toLowerCase()+m.slice(1)}`;depois(pc,1000)}else{trava=false;av.textContent='O celular errou. Sua vez!'}}
    av.textContent=`${nome(eu)}: escolha onde atirar`;if(e.m==='pc')av.textContent='Sua vez: escolha onde atirar';des();if(e.m==='pc'&&e.v===1){trava=true;depois(pc,700)}}
  if(e?.et==='tiro')e.m==='2'?passa(e.v,'Continuando a batalha',tiro):tiro();else abre()}});
