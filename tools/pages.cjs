const fs = require('node:fs');
const path = require('node:path');
global.window = {};
require('../data/konten.js');
const k = window.KONTEN;
const output = process.argv[2] || '.lighthouse/public';
fs.mkdirSync(output, {recursive:true});
if (fs.readdirSync(output).length) throw Error('Gunakan folder keluaran kosong.');
for (const file of [
  'index.html','style.css','script.js','data/konten.js','data/en.js','data/products.js',
  'assets/vendor','assets/fonts','assets/tech','assets/previews',
  'assets/images/og.jpg','assets/images/icon.svg','assets/images/icon-180.png',
  k.profil.foto,...k.desain.map(x=>x.gambar),...k.proyek.map(x=>x.gambar)
].filter(Boolean)) {
  if (path.isAbsolute(file) || file.includes('..')) throw Error('Path tidak valid');
  fs.cpSync(file,path.join(output,file),{recursive:true});
}
fs.writeFileSync(path.join(output,'.nojekyll'),'');
