import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');const out=path.join(root,'dist');
fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out,{recursive:true});
const list=['index.html','our-heart/index.html','care-and-ages/index.html','questions/index.html','contact/index.html','site.css','site.js','robots.txt'];
for(const name of list){const dst=path.join(out,name);fs.mkdirSync(path.dirname(dst),{recursive:true});fs.copyFileSync(path.join(root,name),dst)}
fs.cpSync(path.join(root,'assets'),path.join(out,'assets'),{recursive:true});
const htmls=list.filter(p=>p.endsWith('.html'));
for(const name of htmls){const html=fs.readFileSync(path.join(out,name),'utf8');if(!html.includes('/site.css')||!html.includes('wee-little-lambs-logo.png')||!html.includes('facebook.com/WLLChristianChildcare')||!/<!doctype html>/i.test(html))throw Error('Validation failed: '+name);if(/licensed capacity|\bcapacity\s*[:=]|\b83\s*children/i.test(html))throw Error('Forbidden licensed-capacity content: '+name)}
console.log(`Built ${htmls.length} static pages to dist/ (no installation required).`);