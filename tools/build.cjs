const fs = require('node:fs');
const esbuild = require('esbuild');
const dir = 'assets/vendor';
fs.mkdirSync(dir, { recursive: true });
for (const [src, dest] of [
  ['photoswipe/dist/umd/photoswipe.umd.min.js', 'photoswipe.js'],
  ['photoswipe/dist/photoswipe.css', 'photoswipe.css'],
  ['gsap/dist/gsap.min.js', 'gsap.js'],
  ['three/LICENSE', 'LICENSE-Three.txt'],
  ['photoswipe/LICENSE', 'LICENSE-PhotoSwipe.txt'],
  ['lucide/LICENSE', 'LICENSE-Lucide.txt']
]) fs.copyFileSync('node_modules/' + src, dir + '/' + dest);
esbuild.buildSync({entryPoints:['tools/interface.js'], bundle:true, minify:true, outfile:dir+'/interface.js'});
esbuild.buildSync({entryPoints:['tools/studio.js'], bundle:true, minify:true, outfile:dir+'/studio.js'});
