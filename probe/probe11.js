const fs = require('fs');
const h = fs.readFileSync('/tmp/testpkg/album.html', 'utf8');
console.log('batchexecute occurrences:', (h.match(/batchexecute/g)||[]).length);
// find the form used for batchexecute and any "f.req" hidden input
const mreq = h.match(/name="f\.req"[^>]*value="([^"]*)"/);
if (mreq) console.log('f.req value head:', mreq[1].slice(0,200));
else { const i=h.indexOf('f.req'); console.log('f.req idx', i, JSON.stringify(h.slice(i-100,i+300))); }
// look for a page token param pattern in f.req like [[...,"TOKEN",...]]
if (mreq) { try { const arr = JSON.parse(decodeURIComponent(mreq[1])); console.log('parsed ok'); } catch(e){ console.log('parse err', e.message); } }
// also check total count declared somewhere e.g. "158" near album metadata
const mc = h.match(/"(\d{2,4})","Tanee"/); console.log('countNearTitle:', mc && mc[1]);
const i2 = h.indexOf('"Tanee"');
console.log('title ctx:', JSON.stringify(h.slice(i2-60, i2+260)).replace(/https:\/\/lh3[^"']*/g,'GUC').slice(0,420));
