const fs = require('fs');
const JSON5 = require('/tmp/testpkg/node_modules/json5');
const h = fs.readFileSync('/tmp/testpkg/album.html', 'utf8');
const m = h.match(/AF_initDataCallback\(\{key: '2', data:(\[[\s\S]*?\]), sideChannel/);
console.log('found', !!m, m ? m[1].length : 0);
const d = JSON5.parse(m[1]);
console.log('top len', d.length, 'items', d[1] && d[1].length);
console.log(JSON.stringify(d[1][0]).replace(/https:\/\/lh3[^"']*/g, 'GUC').slice(0, 900));
