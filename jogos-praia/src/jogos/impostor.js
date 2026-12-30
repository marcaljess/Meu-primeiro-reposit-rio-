/* ---------- Impostor ---------- */
jogo('impostor',{nome:'Impostor',desc:'Quem não sabe a palavra secreta?',cor:'#3a2368',txt:'#fff',
 regras:['Todo mundo vê a mesma palavra, menos o impostor. Cada pessoa dá uma dica curta, de uma palavra, em voz alta. Depois o grupo vota.','No modo “Palavra parecida”, o impostor recebe outra palavra da mesma categoria e não sabe que é ele.','Se o grupo pegar um impostor, cada inocente ganha 1 ponto. Se errar, cada impostor ganha 2.'],
 jogar(r){let pts={};
  function abre(){let n=ler('imN',4),q=ler('imQ',1),m=ler('imM',false);const nm=nomesCampos('nomes',n),qo=h('div');const pq=()=>{if(n<6)q=1;qo.replaceChildren(n>=6?opcoes('Impostores',[[1,'1'],[2,'2']],q,v=>gravar('imQ',q=v)):'')};pq();
    menu(r,'impostor',[opcoes('Quantas pessoas?',[3,4,5,6,7,8,9,10].map(x=>[x,String(x)]),n,v=>{gravar('imN',n=v);nm.pinta(n);pq()}),nm.el,qo,opcoes('O impostor recebe',[[false,'Só o aviso'],[true,'Palavra parecida']],m,v=>gravar('imM',m=v))],()=>{pts={};joga(nm.nomes(n),q,m)})}
  function joga(js,q,par){const[c,p,irmas]=tirar('imp',SEGREDOS),imp=emb(js.map((_,i)=>i)).slice(0,q),com=sorte(js.length),outra=emb(irmas.filter(x=>x!==p))[0];let i=0;
    const tela=(...f)=>r.replaceChildren(...f.flat());
    function passa(){if(i===js.length)return conversa();tela(h('div',{className:'carta entra'},h('p',null,'Passe o celular para'),h('strong',null,js[i]),h('p',null,'Ninguém mais pode olhar.')),h('div',{className:'lin'},bt('Ver minha carta',ve,'forte largo')))}
    function ve(){const im=imp.includes(i);tela(h('div',{className:'carta entra'},h('p',null,`Categoria: ${c}`),h('strong',null,im&&!par?'Você é o impostor':im?outra:p),h('p',null,im&&!par?'Disfarce e tente descobrir a palavra.':'Não entregue a palavra na dica.')),h('div',{className:'lin'},bt('Esconder',()=>{i++;passa()},'forte largo')))}
    function conversa(){let s=0;const t=h('p',{className:'tempo',style:'margin:0'},'0:00');cada(()=>t.textContent=relogio(++s),1000);tela(h('div',{className:'carta entra'},h('p',null,`Categoria: ${c}`),h('strong',null,`${js[com]} começa`),h('p',null,'Deem duas voltas de dicas e desconfiem de todo mundo.'),t),h('div',{className:'lin'},bt('Votar',vota,'forte largo')))}
    function vota(){tela(h('p',{className:'aviso'},q>1?'Em quem o grupo votou? Basta pegar um.':'Em quem o grupo votou?'),h('div',{className:'resp'},js.map((j,k)=>h('button',{on:()=>fim(k)},j))))}
    function fim(k){const pego=imp.includes(k);js.forEach((j,x)=>pts[x]=(pts[x]||0)+(pego?(imp.includes(x)?0:1):(imp.includes(x)?2:0)));festa();
      tela(h('div',{className:'carta entra'},h('p',null,pego?`${js[k]} foi pego! O grupo venceu.`:`${js[k]} era inocente! ${q>1?'Os impostores venceram.':'O impostor venceu.'}`),h('p',null,q>1?'Os impostores eram':'O impostor era'),h('strong',null,imp.map(x=>js[x]).join(' e ')),h('p',null,`A palavra era “${p}”${par?`; a do impostor, “${outra}”`:''}.`),h('ul',{className:'lista'},js.map((j,x)=>[j,pts[x]]).sort((a,b)=>b[1]-a[1]).map(([j,v])=>h('li',null,h('span',null,j),h('b',null,v))))),h('div',{className:'lin dois'},bt('Próxima rodada',()=>joga(js,q,par),'forte'),bt('Mudar opções',abre)))}
    passa()}
  abre()}});
