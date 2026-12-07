const fs = require('fs');
const h = fs.readFileSync('/tmp/testpkg/album.html', 'utf8');
// count <img tags with lh3 src and their alt text
const imgs = [...h.matchAll(/<img[^>]*src="https:\/\/lh3\.googleusercontent\.com\/pw\/([^"]+)"[^>]*>/g)];
console.log('img lh3 count:', imgs.length);
const alts = imgs.map(m => { const a = m[0].match(/alt="([^"]*)"/); return a ? a[1] : null; });
console.log('sample alts:', alts.slice(0,5));
// photo links
const links = [...new Set([...h.matchAll(/photos\.google\.com\/shared\/api\/photo\/([A-Za-z0-9_\-]+)/g)].map(m=>m[1]))];
console.log('unique photo links:', links.length);
// ds:1 uids
const i = h.indexOf("AF_initDataCallback({key: 'ds:1'");
const seg = h.slice(i, h.indexOf('</script>', i));
const d = JSON.parse(seg.slice(seg.indexOf('data:') + 5, seg.lastIndexOf(', sideChannel')).trim());
const uids = d[1].map(x=>x[0]);
console.log('ds1 items:', uids.length, 'links subset of uids?', links.every(l=>uids.includes(l)));
// check any "load more" / pagination markers
console.log('has data-next-page-token:', h.includes('next-page'), h.includes('continuation'));
// dimensions from ds:1 vs natural? print first item detail
console.log(JSON.stringify(d[1][0]).replace(/https:\/\/lh3[^"']*/g,'GUC').slice(0,200));
