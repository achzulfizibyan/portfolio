const fs = require('node:fs');
const { ImagePool } = require('@squoosh/lib');
global.window = {};
require('../data/konten.js');

async function build() {
  const pool = new ImagePool(1);
  const dir = 'assets/previews';
  const sizes = {};
  fs.mkdirSync(dir, {recursive:true});
  try {
    for (const {gambar} of [...window.KONTEN.desain, ...window.KONTEN.proyek]) {
      if (!gambar || !fs.existsSync(gambar)) continue;
      const image = pool.ingestImage(fs.readFileSync(gambar));
      const {bitmap:{width,height}} = await image.decoded;
      const src = dir + '/' + require('node:path').parse(gambar).name + '.webp';
      await image.preprocess({resize:{width: Math.min(width, 1100, Math.round(900 * width / height))}});
      await image.encode({webp:{quality:82}});
      const {binary} = await image.encodedWith.webp;
      fs.writeFileSync(src,binary);
      sizes[gambar] = {width,height,src};
      console.log(src, width, height, binary.length);
    }
    fs.writeFileSync(dir+'/index.js', 'window.PREVIEWS = '+JSON.stringify(sizes,null,2)+';\n');
  } finally { await pool.close(); }
}
build().catch(err => {console.error(err.message);process.exitCode=1});
