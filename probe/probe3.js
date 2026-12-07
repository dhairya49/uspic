const fs = require('fs');
const h = fs.readFileSync('/workspace/probe/album.html', 'utf8');
const i = h.indexOf("key: '2'");
console.log(JSON.stringify(h.slice(i, i + 160)));
// find the end of that script tag
const j = h.indexOf('</script>', i);
console.log('blocklen', j - i, 'tail', JSON.stringify(h.slice(j - 120, j + 12)));
