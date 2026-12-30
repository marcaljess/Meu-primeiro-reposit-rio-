/* ---------- Palavra ---------- */
function avaliar(t,a){const r=Array(5).fill(0),s=[...a];[...t].forEach((c,i)=>{if(c===s[i]){r[i]=2;s[i]=null}});
  [...t].forEach((c,i)=>{if(!r[i]){const j=s.indexOf(c);if(j>=0){r[i]=1;s[j]=null}}});return r}
const conhecidas=new Set((DICIONARIO.match(/.{5}/g)||[]).map(w=>w.toUpperCase()));PALAVRAS.forEach(p=>conhecidas.add(sem(p)));
jogo('palavra',{nome:'Palavra',desc:'Uma ou duas palavras por vez',cor:'#ffcb3d',salvo:()=>[1,2].some(n=>ler('pal'+n)?.t.length&&!ler('pal'+n).fim),
 regras:['Descubra a palavra de 5 letras. São 6 tentativas; no modo com duas palavras, 7. Não precisa digitar acento.','Verde: a letra está no lugar certo. Laranja: a letra existe, mas em outro lugar. Cinza: não tem.','No modo com duas palavras, cada tentativa vale para as duas ao mesmo tempo.'],
 jogar(r){let n=ler('palN',1),j,dig='',teimou='';const max=()=>5+n;
  const troca=h('div'),av=h('p',{className:'aviso','aria-live':'polite'}),qs=h('div'),tec=h('div',{className:'tec'});r.append(troca,qs,av,tec);
  const nova=()=>{j={p:Array.from({length:n},()=>tirar('p5',PALAVRAS)),t:[],fim:false};if(n===2&&j.p[0]===j.p[1])return nova();gravar('pal'+n,j)};
  function modo(v){document.activeElement?.blur();n=v;gravar('palN',n);j=ler('pal'+n);if(!j)nova();dig='';des()}
  troca.append(opcoes('Palavras por vez',[[1,'Uma'],[2,'Duas']],n,modo));troca.querySelector('strong').hidden=true;troca.firstChild.style.marginBottom='12px';
  const certo=i=>j.t.includes(sem(j.p[i]));
  function encerra(ok){j.fim=true;const e=ler('palE'+n,{j:0,v:0,seq:0,max:0,d:{}});e.j++;if(ok){e.v++;e.seq++;e.max=Math.max(e.max,e.seq);e.d[j.t.length]=(e.d[j.t.length]||0)+1}else e.seq=0;gravar('palE'+n,e);gravar('pal'+n,j);
    depois(()=>{ok?festa():som.perdeu();resumo(ok)},950)}
  function resumo(ok){const e=ler('palE'+n),m=Math.max(1,...Object.values(e.d)),L=[];for(let i=n===1?1:2;i<=max();i++)L.push(h('span',null,i),h('i',{className:ok&&i===j.t.length?'eu':'',style:`width:${8+92*(e.d[i]||0)/m}%`},e.d[i]||0));
    dialogo(ok?['','Que sorte!','Genial!','Incrível!','Muito bem!','Boa!','Ufa!','Ufa!'][j.t.length]:'Quase!',h('div',null,h('p',null,n===1?`A palavra era “${j.p[0]}”.`:`As palavras eram “${j.p[0]}” e “${j.p[1]}”.`),
      h('div',{className:'nums'},[[e.j,'jogos'],[Math.round(e.v/e.j*100)+'%','vitórias'],[e.seq,'seguidas'],[e.max,'recorde']].map(([a,b])=>h('div',null,h('b',null,a),h('span',null,b)))),h('p',{style:'font-weight:700;margin-bottom:6px'},'Em quantas tentativas'),h('div',{className:'dist'},L)),[['Nova palavra',()=>{nova();dig='';des()}],['Ver o jogo']])}
  function entra(k){if(j.fim){if(k==='ENTER'){nova();dig='';des()}return}
    if(k==='APAGA'){dig=dig.slice(0,-1);som.vira();return des()}
    if(k!=='ENTER'){if(dig.length<5){dig+=k;som.toque();des()}return}
    const treme=m=>{som.erro();av.textContent=m;qs.querySelectorAll('.tent').forEach(q=>{q.classList.remove('treme');void q.offsetWidth;q.classList.add('treme')})};
    if(dig.length<5)return treme('Faltam letras.');
    if(!conhecidas.has(dig)&&teimou!==dig){teimou=dig;return treme('Não conheço essa. Envie de novo para usar assim mesmo.')}
    j.t.push(dig);dig='';gravar('pal'+n,j);const ok=j.p.every((_,i)=>certo(i));des(true);[0,1,2,3,4].forEach(i=>nota(360+i*70,i*.12,.07));if(ok||j.t.length===max())encerra(ok);if(j.fim)des(true)}
  function des(giro){const cor=[];
    qs.className='quadros'+(n===2?' duplo':'');qs.replaceChildren(...j.p.map((p,q)=>{const a=sem(p),c0=cor[q]={},pronto=j.t.indexOf(a),g=h('div',{className:'tent'});
      for(let l=0;l<max();l++){const t=pronto>=0&&l>pronto?null:j.t[l],nn=t?avaliar(t,a):null,s=t||(l===j.t.length&&!j.fim&&pronto<0?dig:'');
        for(let c=0;c<5;c++){if(t)c0[t[c]]=Math.max(c0[t[c]]??0,nn[c]);const novo=giro&&t&&l===j.t.length-1;
          g.append(h('div',{className:(nn?'c'+nn[c]:s[c]?'cheia':'')+(novo?' gira':''),style:novo?`animation-delay:${c*.12}s`:null,title:nn?['não tem','em outro lugar','lugar certo'][nn[c]]:''},s[c]||''))}}return g}));
    const CL=['#56677a','#ff8a1f','#147a45'],fundo=c=>{const v=cor.map(x=>x[c]);if(v.every(x=>x==null))return'';if(n===1||v[0]===v[1])return`background:${CL[v[0]]};color:${v[0]===1?'#10243e':'#fff'}`;const f=v.map(x=>x==null?'#fff':CL[x]);return`background:linear-gradient(90deg,${f[0]} 50%,${f[1]} 50%);color:#fff;text-shadow:0 0 3px #10243e,0 0 3px #10243e,0 0 3px #10243e`};
    tec.replaceChildren(...(j.fim?[bt('Nova palavra',()=>{nova();dig='';des()},'forte largo')]:FILAS.map((f,i)=>h('div',null,i===2&&h('button',{className:'g',on:()=>entra('ENTER')},'Enviar'),
      [...f].map(c=>h('button',{style:fundo(c)||null,on:()=>entra(c)},c)),i===2&&h('button',{className:'g',on:()=>entra('APAGA')},'Apagar')))));
    av.textContent=j.fim?(j.p.every((_,i)=>certo(i))?'Acertou!':`Era “${j.p.join('” e “')}”.`):''}
  tecla(e=>{if(e.key==='Enter'){if(e.target.closest?.('.op'))return;e.preventDefault();entra('ENTER')}else if(e.key==='Backspace')entra('APAGA');else{const k=sem(e.key);if(/^[A-Z]$/.test(k))entra(k)}});modo(n)}});
