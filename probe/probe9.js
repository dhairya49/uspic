const fs = require('fs');
const h = fs.readFileSync('/tmp/testpkg/album.html', 'utf8');
for (const m of h.matchAll(/"(AP1[A-Za-z0-9_\-]{20,})"/g)) {
  const pos = m.index;
  console.log('len', m[1].length, 'ctx:', JSON.stringify(h.slice(Math.max(0,pos-140), pos+30)));
  console.log('---');
}
