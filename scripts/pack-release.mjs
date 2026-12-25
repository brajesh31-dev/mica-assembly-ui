import { readFile, writeFile, mkdir, mkdtemp, cp, rm, readdir } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { resolve, join } from 'node:path';
import { tmpdir } from 'node:os';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
const root=resolve('.'),out=resolve(process.argv[2]||'dist');
await mkdir(out,{recursive:true});
const manifest=JSON.parse(await readFile('package.json','utf8')),dirs=Object.keys(manifest.exports).map(x=>x.slice(2));
assert.equal(dirs.length,55);
const build=await mkdtemp(join(tmpdir(),'mica-release-'));
try {
 for (const d of dirs) {
  const data=JSON.parse(await readFile(join(d,'package.json'),'utf8'));
  assert.equal(data.name,'@brajesh31-dev/mica-'+d);
  execFileSync('npm',['pack','./'+d,'--pack-destination',out,'--json'],{stdio:['ignore','ignore','inherit']});
 }
 for (const f of manifest.files) await cp(join(root,f),join(build,f),{recursive:true});
 const umbrella={...manifest,repository:{type:'git',url:'git+https://github.com/brajesh31-dev/mica-assembly-ui.git'},publishConfig:{registry:'https://npm.pkg.github.com'}};
 delete umbrella.private; delete umbrella.devDependencies; delete umbrella.scripts;
 await writeFile(join(build,'package.json'),JSON.stringify(umbrella,null,2)+'\n');
 execFileSync('npm',['pack',build,'--pack-destination',out,'--json'],{stdio:['ignore','ignore','inherit']});
 const tarballs=(await readdir(out)).filter(n=>n.endsWith('.tgz')).sort();
 assert.equal(tarballs.length,56);
 const sums=[];
 for (const f of tarballs) sums.push(createHash('sha256').update(await readFile(join(out,f))).digest('hex')+'  '+f);
 await writeFile(join(out,'SHA256SUMS'),sums.join('\n')+'\n');
 const install=await mkdtemp(join(tmpdir(),'mica-install-'));
 try {
  await writeFile(join(install,'package.json'),JSON.stringify({name:'mica-release-verification',version:'1.0.0',private:true}));
  execFileSync('npm',['install','--offline','--ignore-scripts','--no-audit','--no-fund',...tarballs.map(f=>join(out,f))],{cwd:install,stdio:'inherit'});
  for (const d of dirs) {
   const base=join(install,'node_modules','@brajesh31-dev','mica-'+d);
   for (const file of [d+'.js',d+'.css','index.html']) assert.deepEqual(await readFile(join(base,file)),await readFile(join(root,d,file)));
   for (const file of await readdir(join(root,d,'art'))) assert.deepEqual(await readFile(join(base,'art',file)),await readFile(join(root,d,'art',file)));
  }
  for (const d of dirs) {const base=join(install,'node_modules','@brajesh31-dev','mica-assembly-ui',d);for(const file of [d+'.js',d+'.css','index.html']) assert.deepEqual(await readFile(join(base,file)),await readFile(join(root,d,file)));for(const file of await readdir(join(root,d,'art')))assert.deepEqual(await readFile(join(base,'art',file)),await readFile(join(root,d,'art',file)));}
  console.log('Verified 55 individual and one umbrella install; all component code and art match source.');
 } finally {await rm(install,{recursive:true,force:true})}
} finally {await rm(build,{recursive:true,force:true})}
