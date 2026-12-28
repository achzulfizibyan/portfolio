const {execFileSync} = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
fs.mkdirSync('.lighthouse', {recursive:true});
const dir = fs.mkdtempSync(path.resolve('.lighthouse/pages-'));
const out = path.join(dir, 'public');
const git = (...args) => execFileSync('git', args, {
  encoding:'utf8', env:{...process.env, GIT_INDEX_FILE:path.join(dir, 'index')}
}).trim();
execFileSync(process.execPath, ['tools/pages.cjs',out], {stdio:'inherit'});
const ref = 'refs/heads/gh-pages';
const parent = git('ls-remote','--heads','origin',ref).split(/\s/)[0];
if (parent) git('fetch','origin',ref);
git('--work-tree='+out,'add','-f','-A');
const tree = git('write-tree');
const files = git('ls-tree','-r','--name-only',tree).split('\n');
if (!files.includes('index.html') || files.some(file => !/^(assets\/|data\/|index\.html$|style\.css$|script\.js$|\.nojekyll$)/.test(file))) {
  throw Error('Berkas publik tidak sesuai');
}
if (parent && git('rev-parse',parent+'^{tree}') === tree) {
  console.log('GitHub Pages sudah diperbarui.');
} else {
  const commit = git('commit-tree',tree,...(parent ? ['-p',parent] : []),'-m','Publish portfolio '+git('rev-parse','--short','HEAD'));
  git('push','origin',commit+':'+ref);
}
