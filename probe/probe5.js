const fs = require('fs');
const h = fs.readFileSync('/tmp/testpkg/album.html', 'utf8');
console.log('AF_init count', (h.match(/AF_initDataCallback/g) || []).length);
for (const m of h.matchAll(/AF_initDataCallback\(([\s\S]{0,80})/g)) {
  console.log('---', JSON.stringify(m[1]));
}
console.log('class ds:1 present', h.includes('class="ds:1"'), h.includes("class='ds:1'"));
console.log('key:', h.includes("key:"));
// Where are lh3 urls?
const first = h.indexOf('lh3.googleusercontent.com');
console.log('first lh3 at', first, JSON.stringify(h.slice(first - 200, first + 60)));
