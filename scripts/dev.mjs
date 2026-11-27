import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
const here=path.dirname(fileURLToPath(import.meta.url));
const root=path.resolve(here,'..');
const base=process.argv.includes('--dist')?path.join(root,'dist'):root;
const port=Number(process.env.PORT||5173);
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.svg':'image/svg+xml','.webp':'image/webp','.json':'application/json; charset=utf-8','.txt':'text/plain; charset=utf-8','.xml':'application/xml; charset=utf-8'};
const srv=http.createServer((req,res)=>{
  let decoded;
  try{decoded=decodeURIComponent((req.url||'/').split('?')[0]);}catch{res.writeHead(400).end('Bad URL');return}
  const full=path.resolve(base,'.'+decoded);
  if(full!==base&&!full.startsWith(base+path.sep)){res.writeHead(403).end('Forbidden');return}
  let target=full;
  try{if(fs.statSync(target).isDirectory())target=path.join(target,'index.html');}
  catch{if(!path.extname(target)&&fs.existsSync(target+'.html'))target+='.html'}
  fs.readFile(target,(err,data)=>{
    if(err){res.writeHead(404,{'Content-Type':'text/plain; charset=utf-8'}).end('Not Found');return}
    res.writeHead(200,{'Content-Type':types[path.extname(target)]||'application/octet-stream','Cache-Control':'no-cache'});res.end(data)
  });
});
srv.listen(port,'0.0.0.0',()=>{
 console.log('\n  Wee Little Lambs — local preview');
 console.log('  Local:   http://localhost:'+port+'/');
 const addrs=new Set();
 for(const entries of Object.values(os.networkInterfaces()))for(const e of entries||[])if(e.family==='IPv4'&&!e.internal)addrs.add(e.address);
 for(const addr of addrs)console.log('  Network: http://'+addr+':'+port+'/');
 if(!addrs.size)console.log('  Network: connect to Wi-Fi, then check the computer IPv4 address');
 console.log('  Note: your phone and PC should use the same network.\n');
});