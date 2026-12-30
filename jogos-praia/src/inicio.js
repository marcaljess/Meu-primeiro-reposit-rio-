/* ---------- desenhos ---------- */
const sv=s=>`<svg viewBox="0 0 64 64" aria-hidden="true">${s}</svg>`;
const siri='<g fill="none" stroke="#d23a2e" stroke-width="4" stroke-linecap="round"><path d="M16 38L6 34M16 44L6 46M20 49l-7 7M48 38l10-4M48 44l10 2M44 49l7 7M18 32L11 22M46 32l7-10"/></g><path d="M4 18q0-10 10-11l-3 7 8-2q0 12-9 11zM60 18q0-10-10-11l3 7-8-2q0 12 9 11z" fill="#d23a2e"/><path d="M12 40q0-14 20-14t20 14-20 14-20-14z" fill="#d23a2e"/><path d="M26 28v-7M38 28v-7" stroke="#d23a2e" stroke-width="3"/><circle cx="26" cy="19" r="4.5" fill="#fff"/><circle cx="38" cy="19" r="4.5" fill="#fff"/><circle cx="26" cy="19" r="2" fill="#10243e"/><circle cx="38" cy="19" r="2" fill="#10243e"/><path d="M25 43q7 6 14 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>';
const letra=(x,y,c,t,f='#10243e',r=0)=>`<g transform="rotate(${r} ${x+11} ${y+11})"><rect x="${x}" y="${y}" width="23" height="23" rx="4" fill="${c}"/><text x="${x+11.5}" y="${y+18}" text-anchor="middle" font-family="Letreiro" font-size="17" fill="${f}">${t}</text></g>`;
const ICONE={
 siri:sv(siri),
 bandeira:sv('<path d="M20 58V8" stroke="#10243e" stroke-width="6" stroke-linecap="round"/><path d="M22 8l32 12-32 13z" fill="#d23a2e"/>'),
 fogo:sv('<path d="M32 4q4 12 13 19t7 20-20 17-20-17 7-15q2 7 7 7-2-18 6-31z" fill="#fff"/>'),
 gota:sv('<circle cx="32" cy="32" r="13" fill="#fff"/>'),
 palavra:sv(letra(2,5,'#147a45','S','#fff',-5)+letra(35,8,'#ff8a1f','O','#10243e',5)+letra(20,36,'#fff','L','#10243e',-3)),
 mare:sv('<path d="M12 56V28h5v5h5v-5h6V20h8v8h6v5h5v-5h5v28z" fill="#e0ac55"/><path d="M27 56V46a5 5 0 0110 0v10z" fill="#8a5a1c"/><path d="M32 21V4" stroke="#10243e" stroke-width="2.5"/><path d="M33 4l14 5-14 5z" fill="#d23a2e"/><path d="M0 50q8-8 16 0t16 0 16 0 16 0v14H0z" fill="#0b4f63"/>'),
 paciencia:sv('<g transform="rotate(-12 24 34)"><rect x="6" y="12" width="32" height="45" rx="5" fill="#d23a2e"/><path d="M11 17h22v35H11z" fill="none" stroke="#fff" stroke-width="2.5"/></g><g transform="rotate(9 42 34)"><rect x="26" y="10" width="32" height="45" rx="5" fill="#fff"/><path d="M42 45Q29 36 31 28q4-7 11 0 7-7 11 0 2 8-11 17z" fill="#d23a2e"/></g>'),
 batalha:sv('<path d="M4 38h56l-8 15H13z" fill="#fff"/><path d="M18 38V27h22v11z" fill="#dfe6ec"/><path d="M25 27V13h8v14z" fill="#d23a2e"/><path d="M40 31l15-7" stroke="#fff" stroke-width="5" stroke-linecap="round"/><circle cx="24" cy="33" r="2.5" fill="#10243e"/><circle cx="33" cy="33" r="2.5" fill="#10243e"/><path d="M0 52q8-6 16 0t16 0 16 0 16 0v12H0z" fill="#5fb4e8"/>'),
 siris:sv(siri),
 caca:sv('<rect x="4" y="4" width="46" height="46" rx="6" fill="#fff"/><g fill="#10243e">'+[0,1,2].flatMap(y=>[0,1,2].map(x=>`<text x="${14+x*13}" y="${19+y*13}" text-anchor="middle" font-family="Letreiro" font-size="12">${'MARTOLSUR'[y*3+x]}</text>`)).join('')+'</g><circle cx="38" cy="38" r="15" fill="#ffcb3d99" stroke="#10243e" stroke-width="5"/><path d="M49 49l11 11" stroke="#10243e" stroke-width="8" stroke-linecap="round"/>'),
 2048:sv('<rect x="3" y="21" width="30" height="30" rx="6" fill="#fff"/><text x="18" y="43" text-anchor="middle" font-family="Letreiro" font-size="19" fill="#10243e">2</text><rect x="27" y="9" width="34" height="34" rx="6" fill="#d23a2e"/><text x="44" y="34" text-anchor="middle" font-family="Letreiro" font-size="21" fill="#fff">4</text>'),
 quiz:sv('<path d="M8 6h48q5 0 5 5v29q0 5-5 5H34L20 59V45H8q-5 0-5-5V11q0-5 5-5z" fill="#fff"/><text x="32" y="38" text-anchor="middle" font-family="Letreiro" font-size="32" fill="#b5224b">?</text>'),
 memoria:sv('<rect x="4" y="16" width="29" height="38" rx="5" fill="#d23a2e" transform="rotate(-8 18 35)"/><circle cx="18" cy="35" r="8" fill="#fff"/><g transform="rotate(8 45 32)"><rect x="29" y="11" width="31" height="40" rx="5" fill="#fff"/><path d="M44.5 40q-13-3-11-13l5 3 1-6 5.5 4 5.5-4 1 6 5-3q2 10-12 13z" fill="#ff8a1f"/></g>'),
 mimica:sv('<circle cx="32" cy="32" r="25" fill="#fff"/><path d="M21 22v10M43 22v10" stroke="#10243e" stroke-width="5" stroke-linecap="round"/><circle cx="32" cy="45" r="5" fill="#d23a2e"/><path d="M8 24q24-26 48 0L50 11Q32-3 14 11z" fill="#10243e"/>'),
 impostor:sv('<path d="M10 58q0-22 22-22t22 22z" fill="#d23a2e"/><circle cx="32" cy="29" r="15" fill="#ffd9ad"/><path d="M15 21h34v6H15zM8 21q24-7 48 0l-2 4H10z" fill="#10243e"/><path d="M20 19q0-15 12-15t12 15z" fill="#10243e"/><path d="M19 28h11v6h-9zM34 28h11l-2 6h-9z" fill="#10243e"/>'),
 placar:sv('<rect x="3" y="14" width="27" height="38" rx="5" fill="#0a7f93"/><rect x="34" y="14" width="27" height="38" rx="5" fill="#d23a2e"/><g font-family="Letreiro" font-size="25" fill="#fff" text-anchor="middle"><text x="16.5" y="42">7</text><text x="47.5" y="42">5</text></g><path d="M12 8v10M21 8v10M43 8v10M52 8v10" stroke="#10243e" stroke-width="3.5" stroke-linecap="round"/>')};

/* ---------- navegação ---------- */
const onda=(c,f)=>`<svg class="${c}" viewBox="0 0 1200 70" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0h1200v34q-75 34-150 12t-150 8-150 2-150-8-150 10-150-6-150 8-150-12z" fill="${f}"/></svg>`;
const SO=['palavra','paciencia','siris','2048','caca','mare'],GRUPO=['impostor','mimica','quiz','batalha','memoria','placar'];
function inicio(){
  document.body.className='';document.body.style.cssText='';
  const canga=k=>{const j=JOGOS[k];return h('button',{className:'canga',style:`--c:${j.cor};--t:${j.txt||'#10243e'}`,on(){som.toque();location.hash=k}},desenho(k),j.salvo?.()&&h('em',null,'Continuar'),h('b',null,j.nome),h('small',null,j.desc))};
  const agua=h('div',{className:'agua',html:onda('o3','#e4bf7c')+onda('o2','#fff')+onda('o1','#0a7f93')});
  app.replaceChildren(h('div',{className:'praia'},agua,h('div',{className:'dentro'},botaoSom(),h('header',{className:'cab'},h('h1',{className:'letreiro'},'Jogos',h('br'),'da Praia'),h('div',{className:'boia','aria-hidden':'true',html:'<svg viewBox="0 0 100 100"><circle cx="50" cy="54" r="44" fill="#075f70"/><circle cx="50" cy="50" r="33" fill="none" stroke="#fff" stroke-width="22"/><circle cx="50" cy="50" r="33" fill="none" stroke="#d23a2e" stroke-width="22" stroke-dasharray="25.92"/></svg>'})),
    h('h2',{className:'grupo'},'Para jogar só'),h('nav',{className:'varal','aria-label':'Para jogar só'},SO.map(canga)),
    h('h2',{className:'grupo'},'Com a turma'),h('nav',{className:'varal','aria-label':'Com a turma'},GRUPO.map(canga)))))}
function rota(){sair.forEach(f=>f());sair=[];document.querySelectorAll('.confete').forEach(c=>c.remove());const k=location.hash.slice(1),j=JOGOS[k];scrollTo(0,0);
  document.querySelector('meta[name=theme-color]').content=j?.cor||'#0a7f93';
  if(!j)return inicio();
  document.body.className=(j.txt?'escuro ':'')+(k==='mimica'?'laranja':'');document.body.style.cssText=`--fundo:${j.cor};--txt:${j.txt||'#10243e'}`;
  const r=h('section'),ajuda=()=>dialogo('Como jogar',j.regras.map(t=>h('p',null,t)));
  app.replaceChildren(h('div',{className:'tela'},h('header',{className:'topo'},h('button',{className:'ic','aria-label':'Voltar',html:traco('<path d="M14 5l-7 7 7 7M8 12h13"/>'),on(){location.hash=''}}),h('h2',null,j.nome),
    h('button',{className:'ic','aria-label':'Como jogar',html:traco('<path d="M8.5 9a3.5 3.5 0 117 .2c0 2.3-3.5 2.8-3.5 5M12 18.500v.1"/>'),on:ajuda}),botaoSom()),r));j.jogar(r)}
addEventListener('hashchange',rota);rota();
