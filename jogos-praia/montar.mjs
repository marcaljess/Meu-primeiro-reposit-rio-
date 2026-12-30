// Junta src/ em um único arquivo que funciona sem internet: node montar.mjs
import {readFileSync as ler,writeFileSync,readdirSync} from 'node:fs';
const d=new URL('./src/',import.meta.url),t=f=>ler(new URL(f,d),'utf8'),b=f=>ler(new URL(f,d)).toString('base64');
const css=t('estilo.css').replace(/FONTE\(([^)]+)\)/g,(_,f)=>`url(data:font/woff2;base64,${b('fontes/'+f)}) format("woff2")`);
const js=["'use strict';",t('base.js'),`const DICIONARIO='${t('dicionario.txt').trim()}';`,t('conteudo.js'),t('marina.js'),...readdirSync(new URL('jogos/',d)).sort().map(f=>t('jogos/'+f)),t('inicio.js')].join('\n');
const out=t('pagina.html').replace('/*CSS*/',()=>css).replace('/*JS*/',()=>js);
writeFileSync(new URL('./jogos-da-praia.html',import.meta.url),out);
console.log((out.length/1024).toFixed(0)+' KB');
