// Gera src/marina.js: tabuleiros sorteados, sempre na posição mais distante da saída. Uso: node gerar-marina.mjs [segundos]
import {readFileSync,writeFileSync} from 'node:fs';
const f=readFileSync(new URL('./src/jogos/marina.js',import.meta.url),'utf8'),{ler,jog,ch,res}=new Function('jogo',f+';return{ler:lerMarina,jog:jogadasMarina,ch:chaveM,res:resolveMarina}')(()=>{});
const R=n=>Math.floor(Math.random()*n),fim=Date.now()+1000*(+process.argv[2]||35),por={};
const texto=(bs,st)=>{const o=Array(36).fill('.');bs.forEach((b,i)=>{for(let k=0;k<b.t;k++)o[b.v?(st[i]+k)*6+b.f:b.f*6+st[i]+k]=String.fromCharCode(65+i)});return o.join('')};
while(Date.now()<fim){const o=Array(36).fill(0),bs=[{v:false,t:2,f:2,p:4}];o[16]=o[17]=1;const q=7+R(6);
  for(let t=0;t<200&&bs.length<=q;t++){const v=R(2)===1,l=R(4)?2:3,fx=R(6),p=R(7-l);if(!v&&fx===2)continue;const c=Array.from({length:l},(_,k)=>v?(p+k)*6+fx:fx*6+p+k);if(c.some(x=>o[x]))continue;c.forEach(x=>o[x]=1);bs.push({v,t:l,f:fx,p})}
  // Todos os estados alcançáveis; depois a distância de cada um até o barco vermelho sair.
  const ini=bs.map(b=>b.p),vis=new Map([[ch(ini),ini]]),l=[ini];for(let i=0;i<l.length&&l.length<25000;i++)for(const[a,p]of jog(bs,l[i])){const n=[...l[i]];n[a]=p;const k=ch(n);if(!vis.has(k)){vis.set(k,n);l.push(n)}}
  if(l.length>=25000)continue;const d=new Map(),w=l.filter(s=>s[0]===4);w.forEach(s=>d.set(ch(s),0));let u=w[0];for(let i=0;i<w.length;i++)for(const[a,p]of jog(bs,w[i])){const n=[...w[i]];n[a]=p;const k=ch(n);if(!d.has(k)){d.set(k,d.get(ch(w[i]))+1);w.push(n);u=n}}
  const D=d.get(ch(u));if(D>=3)(por[D]??=[]).push(texto(bs,u))}
const ds=Object.keys(por).map(Number).sort((a,b)=>a-b),max=ds.at(-1),out=[],us=new Set();
for(let i=0;i<60;i++){const alvo=3+(max-3)*(i/59)**1.15;const D=ds.filter(x=>por[x].some(s=>!us.has(s))).sort((a,b)=>Math.abs(a-alvo)-Math.abs(b-alvo))[0],s=por[D].find(s=>!us.has(s));us.add(s);out.push([D,s])}
out.sort((a,b)=>a[0]-b[0]);for(const[D,s]of out){const b=ler(s);if(res(b,b.map(x=>x.p))?.d!==D)throw Error('nível errado '+s)}
writeFileSync(new URL('./src/marina.js',import.meta.url),`// Gerado por gerar-marina.mjs: [mínimo de jogadas, tabuleiro].\nconst MARINA=${JSON.stringify(out)};\n`);console.log(out.map(x=>x[0]).join(' '));
