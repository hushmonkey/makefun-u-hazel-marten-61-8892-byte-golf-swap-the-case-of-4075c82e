const fs = require('fs');
const inDir = '/input';
const outDir = '/output';
const name = fs.readdirSync(inDir).find((f) => f.endsWith('.in'));
const id = name.slice(0, -3);
const buf = fs.readFileSync(inDir + '/' + name);
const out = Buffer.alloc(buf.length);
for (let i = 0; i < buf.length; i++) {
  const c = buf[i];
  out[i] = c > 64 && c < 91 ? c + 32 : c > 96 && c < 123 ? c - 32 : c;
}
fs.writeFileSync(outDir + '/' + id + '.out', out);
fs.chmodSync(outDir + '/' + id + '.out', 0o644);
