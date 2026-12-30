/* ---------- Solta o barco ---------- */
// Nível: 36 letras, linha a linha; "A" é o barco vermelho, "." é água.
function lerMarina(s){const m={};[...s].forEach((c,i)=>{if(c!=='.')(m[c]??=[]).push(i)});return Object.keys(m).sort().map(k=>{const c=m[k],v=c[1]-c[0]===6;return{v,t:c.length,f:v?c[0]%6:c[0]/6|0,p:v?c[0]/6|0:c[0]%6}})}
// Todas as jogadas possíveis: cada uma desliza um barco qualquer distância livre.
function jogadasMarina(bs,st){const o=new Uint8Array(36);bs.forEach((b,i)=>{for(let k=0;k<b.t;k++)o[b.v?(st[i]+k)*6+b.f:b.f*6+st[i]+k]=1});const r=[];
  bs.forEach((b,i)=>{const cel=p=>b.v?p*6+b.f:b.f*6+p;for(let p=st[i]-1;p>=0&&!o[cel(p)];p--)r.push([i,p]);for(let p=st[i]+1;p+b.t<=6&&!o[cel(p+b.t-1)];p++)r.push([i,p])});return r}
const chaveM=s=>s.reduce((a,x)=>a*6+x,0);
function resolveMarina(bs,ini,max=2e5){const vis=new Set([chaveM(ini)]);let fila=[[ini,null,0]];for(let q=0;q<fila.length&&q<max;q++){const[s,pri,d]=fila[q];if(s[0]===4)return{d,pri};for(const j of jogadasMarina(bs,s)){const n=[...s];n[j[0]]=j[1];const k=chaveM(n);if(!vis.has(k)){vis.add(k);fila.push([n,pri||j,d+1])}}}return null}
jogo('marina',{nome:'Solta o barco',desc:'Abra caminho para o barco vermelho',cor:'#2f9fd0',salvo:()=>ler('mrN',0)>0&&`Nível ${ler('mrN',0)+1}`,
 regras:['O barco vermelho está preso na marina. Leve-o até a saída, à direita.','Arraste os outros barcos para abrir caminho. Cada um só anda para a frente e para trás. No teclado, escolha um barco com Tab e use as setas.','Todos os níveis têm solução. Terminar com o mínimo de jogadas vale uma estrela. “Dica” faz uma jogada certa por você.'],
 jogar(r){let n=Math.min(ler('mrN',0),MARINA.length-1);const feitos=ler('mrF',{});
  function nivel(k){n=k;gravar('mrN',n);const[mi,mapa]=MARINA[n],bs=lerMarina(mapa),st=bs.map(b=>b.p),volta=[];let jog=0,ajuda=false,fim=false;
    const pl=h('div'),g=h('div',{className:'marina'}),av=h('p',{className:'aviso','aria-live':'polite'}),bx=h('div');
    const CORES=['#fff','#ffcb3d','#8ce0c4','#ffb08a','#d9b8f5','#f7f0d2'];
    const el=bs.map((b,i)=>{const L=b.t*100,cor=i?CORES[i%6]:'#d23a2e',d=h('button',{className:'barco','aria-label':i?`Barco ${i}, ${b.v?'vertical':'horizontal'}`:'Barco vermelho',style:`width:${(b.v?1:b.t)*100/6}%;height:${(b.v?b.t:1)*100/6}%`,html:`<svg viewBox="0 0 ${b.v?100:L} ${b.v?L:100}" aria-hidden="true"><g ${b.v?`transform="translate(100 0) rotate(90)"`:''}><path d="M10 26q0-14 14-14H${L-62}Q${L-22} 14 ${L-6} 50 ${L-22} 86 ${L-62} 88H24q-14 0-14-14z" fill="${cor}" stroke="#10243e" stroke-width="5"/><rect x="24" y="28" width="${L-100}" height="44" rx="9" fill="#10243e" opacity=".85"/><path d="M${L-64} 32q14 18 0 36" fill="none" stroke="#10243e" stroke-width="6" stroke-linecap="round"/></g></svg>`});
      let ini=null,min,max,at;const cel=()=>g.clientWidth/6;
      d.onpointerdown=v=>{if(fim)return;d.setPointerCapture(v.pointerId);ini=b.v?v.clientY:v.clientX;const js=jogadasMarina(bs,st).filter(j=>j[0]===i).map(j=>j[1]);min=Math.min(st[i],...js);max=Math.max(st[i],...js);at=st[i];d.style.transition='none'};
      d.onpointermove=v=>{if(ini==null)return;at=Math.max(min,Math.min(max,st[i]+((b.v?v.clientY:v.clientX)-ini)/cel()));poe(i,at)};
      d.onpointerup=d.onpointercancel=()=>{if(ini==null)return;ini=null;d.style.transition='';const p=Math.round(at);p!==st[i]?anda(i,p):poe(i,p)};
      d.onkeydown=v=>{const s={ArrowLeft:[0,-1],ArrowRight:[0,1],ArrowUp:[1,-1],ArrowDown:[1,1]}[v.key];if(!s)return;v.preventDefault();if(!!s[0]!==b.v||fim)return;const p=st[i]+s[1];if(jogadasMarina(bs,st).some(j=>j[0]===i&&j[1]===p))anda(i,p)};return d});
    const poe=(i,p)=>{const b=bs[i],x=b.v?b.f:p,y=b.v?p:b.f;el[i].style.left=x*100/6+'%';el[i].style.top=y*100/6+'%'};
    function anda(i,p){volta.push([...st]);st[i]=p;jog++;som.vira();poe(i,p);if(i===0&&p===4)venceu();des()}
    function venceu(){fim=true;const per=!ajuda&&jog<=mi;feitos[n]=Math.max(feitos[n]||0,per?2:1);gravar('mrF',feitos);if(n+1<MARINA.length)gravar('mrN',n+1);depois(()=>{el[0].style.left='125%'},120);depois(festa,450)}
    function des(){pl.replaceChildren(placas([`Nível ${n+1}`,`Jogadas: ${jog} (mínimo ${mi})`]));av.textContent=fim?(feitos[n]===2&&jog<=mi&&!ajuda?'Livre, e com o mínimo de jogadas! ★':`Livre em ${plural(jog,'jogada','jogadas')}!`):'';
      const u=bt('Desfazer',()=>{const v=volta.pop();v.forEach((p,i)=>{st[i]=p;poe(i,p)});jog--;des()});u.disabled=!volta.length;
      bx.replaceChildren(h('div',{className:'lin dois'},fim?[n+1<MARINA.length&&bt('Próximo nível',()=>nivel(n+1),'forte'),bt('Jogar de novo',()=>nivel(n))]:[u,bt('Dica',()=>{const s=resolveMarina(bs,st);if(s?.pri){ajuda=true;const e=el[s.pri[0]];e.classList.add('brilha');depois(()=>e.classList.remove('brilha'),700);anda(...s.pri)}}),bt('Recomeçar',()=>nivel(n))]),bt('Escolher nível',escolhe,'largo'))}
    r.replaceChildren(pl,h('div',{className:'cais'},g,h('span',{className:'saida','aria-hidden':'true'},'➜\uFE0E')),av,bx);g.append(...el);bs.forEach((b,i)=>poe(i,st[i]));des();r._st=()=>({st,bs})}
  function escolhe(){const d=dialogo('Escolher nível',h('div',{className:'niveis'},MARINA.map((_,k)=>h('button',{className:feitos[k]?'f':'','aria-label':`Nível ${k+1}${feitos[k]===2?', com estrela':feitos[k]?', feito':''}`,on(){d.close();nivel(k)}},k+1,feitos[k]===2&&h('i',null,'★')))),[['Fechar']])}
  nivel(n)}});
