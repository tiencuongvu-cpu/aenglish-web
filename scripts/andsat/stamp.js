/* Gives every js and css file of ADSAT an address with its own version (?v= + a short hash of the file) in public/andsat/index.html,
   so phones keep files that did not change and fetch the ones that did. Runs by itself in `npm run build`; never type ?v= by hand.
   node scripts/andsat/stamp.js */
const fs = require('fs'), path = require('path'), { createHash } = require('crypto');
const P = path.join(__dirname, '../../public/andsat'), F = P + '/index.html', old = fs.readFileSync(F, 'utf8');
const now = old.replace(/((?:src|href)=")((?:js|css|vendor)\/[\w.-]+\.(?:js|css))(?:\?v=\w+)?"/g, (m, a, f) => `${a}${f}?v=${createHash('sha1').update(fs.readFileSync(path.join(P, f), 'utf8').replace(/\r\n/g, '\n')).digest('hex').slice(0, 8)}"`);
if (now !== old) fs.writeFileSync(F, now); console.log('ADSAT file versions', now === old ? 'are current' : 'updated');
