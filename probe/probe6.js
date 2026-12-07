const fs = require('fs');
const h = fs.readFileSync('/tmp/testpkg/album.html', 'utf8');
const i = h.indexOf("AF_initDataCallback({key: 'ds:1'");
const e = h.indexOf('</script>', i);
const seg = h.slice(i, e);
console.log('seglen', seg.length, 'guc', (seg.match(/lh3/g)||[]).length);
// find data array end: pattern  , sideChannel
const dStart = seg.indexOf('data:') + 5;
const scIdx = seg.lastIndexOf(', sideChannel');
console.log('dStart', dStart, 'scIdx', scIdx);
const raw = seg.slice(dStart, scIdx).trim().replace(/,$/,'');
console.log('raw head', raw.slice(0,40), 'raw tail', raw.slice(-40));
let d;
try { d = JSON.parse(raw); console.log('JSON.parse OK'); }
catch(err){ console.log('JSON.parse FAIL', err.message); const J=require('/tmp/testpkg/node_modules/json5'); d=J.parse(raw); console.log('JSON5 OK'); }
console.log('top len', d.length);
console.log('items', d[1] ? d[1].length : null);
// explore other indices for pagination token / counts
for (let k=2;k<d.length;k++){ const v=d[k]; console.log('d['+k+']', Array.isArray(v)?('array len '+v.length):typeof v); }
const it = d[1][0];
console.log('item0 keys struct: len', it.length);
console.log(JSON.stringify(it).replace(/https:\/\/lh3[^"']*/g,'GUC').slice(0,600));
