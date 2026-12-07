const fs = require('fs');
const h = fs.readFileSync('/tmp/testpkg/album.html', 'utf8');
// batchexecute rpcids for shared album
const rpcids = [...new Set([...h.matchAll(/"(\d+):[^"]*batchexecute/g)].map(m=>m[1]))];
console.log('rpcids w/ batchexecute ctx:', rpcids.slice(0,20));
const m2 = h.match(/AF_initDataCallback\(\{key: 'ds:1'.*?\n/s);
const i = h.indexOf("AF_initDataCallback({key: 'ds:1'");
const e = h.indexOf('</script>', i);
const seg = h.slice(i, e);
const raw = seg.slice(seg.indexOf('data:') + 5, seg.lastIndexOf(', sideChannel')).trim();
const d = JSON.parse(raw);
// search whole parsed structure for continuation-token-like strings (long base64ish)
function walk(o, path, out){ if(typeof o==='string'){ if(o.length>=40 && /^[A-Za-z0-9_\-]+$/.test(o)) out.push(path+' len'+o.length+' '+o.slice(0,10)+'…'); } else if(Array.isArray(o)){ o.forEach((v,k)=>walk(v,path+'.'+k,out)); } else if(o&&typeof o==='object'){ for(const k in o) walk(o[k],path+'.'+k,out); } }
const out=[]; walk(d,'d',out); console.log('token candidates:', out.slice(0,12)); console.log('total candidates', out.length);
// check the "AP1Gcz" ones specifically
const ap = out.filter(s=>s.includes('AP1')); console.log('AP1 tokens:', ap.slice(0,6));
// where do AP1 strings live?
for (const m of seg.matchAll(/"(AP1[A-Za-z0-9_\-]{30,})"/g)) { const pos=m.index; console.log('AP1 at', pos, 'ctx', JSON.stringify(seg.slice(Math.max(0,pos-60),pos+20))); break; }
