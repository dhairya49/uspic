const fs = require('fs');
const h = fs.readFileSync('/tmp/testpkg/album.html', 'utf8');
console.log('len', h.length);
const i = h.indexOf("key: '2'");
console.log('idx', i, JSON.stringify(h.slice(i, i + 120)));
// locate the ds:1 script block boundaries
const s = h.lastIndexOf('<script', i);
const e = h.indexOf('</script>', i);
console.log('blockStart', s, 'dataIdx', i, 'end', e, 'blockLen', e - s);
const seg = h.slice(i, e);
console.log('has sideChannel', seg.includes('sideChannel'), 'guc count in block', (seg.match(/lh3/g)||[]).length);
fs.writeFileSync('/workspace/probe/block.txt', seg);
