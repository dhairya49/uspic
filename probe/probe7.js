const fs = require('fs');
const h = fs.readFileSync('/tmp/testpkg/album.html', 'utf8');
const i = h.indexOf("AF_initDataCallback({key: 'ds:1'");
const e = h.indexOf('</script>', i);
const seg = h.slice(i, e);
const raw = seg.slice(seg.indexOf('data:') + 5, seg.lastIndexOf(', sideChannel')).trim();
const d = JSON.parse(raw);
console.log('items', d[1].length);
console.log('d[2]', JSON.stringify(d[2]).slice(0,60));
console.log('tail of item array region (last item summary):');
const last = d[1][d[1].length-1];
console.log(JSON.stringify(last).replace(/https:\/\/lh3[^"']*/g,'GUC').slice(0,300));
// search for continuation token-ish strings anywhere in html
const tokens = [...h.matchAll(/"([A-Za-z0-9_\-]{20,})"/g)].map(m=>m[1]);
console.log('longstring candidates near ds:1 block:', [...new Set(seg.match(/[A-Za-z0-9_\-]{40,}/g)||[])].slice(0,10).map(s=>s.length+':'+s.slice(0,8)));
// check video markers: does any item have different structure? count items with url starting lh3
let vids=0, imgs=0;
for (const it of d[1]) { if (Array.isArray(it) && Array.isArray(it[1]) && typeof it[1][0]==='string') imgs++; else vids++; }
console.log('with string detail[0]:', imgs, 'other:', vids);
// album title & count
const t = h.match(/<title>([^<]*)<\/title>/); console.log('title:', t && t[1]);
const meta = h.match(/content="(\d+)\s*(photos|items)/i); console.log('meta count:', meta && meta[0]);
// total declared in d[3]?
console.log('d[3] sample', JSON.stringify(d[3]).slice(0,120));
console.log('d[5]', d[5]);
