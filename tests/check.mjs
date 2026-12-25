import {readdir,readFile,stat} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import assert from 'node:assert/strict';
const dirs=['tool-bay','assembly-progress','alignment-range','module-grid','assembly-queue','calibration-offset','diagnostic-tree','service-lock','recovery-arm','agent-dock','dock-navigation','junction-tabs','sensor-breadcrumb','carrier-pagination','station-search','module-select','tool-tags','access-pad','serial-input','repair-notes','signal-toggle','inspection-check','power-profile','torque-slider','ratio-selector'];let images=0;
for(const d of dirs){
 const p=JSON.parse(await readFile(d+'/package.json','utf8'));assert.equal(p.main,d+'.js');assert.ok(p.name.startsWith('@brajesh31-dev/'));
 for(const f of ['index.html',d+'.js',d+'.css','demo.css','README.md','LICENSE','NOTICE.md'])assert.ok((await stat(d+'/'+f)).size>0);
 execFileSync(process.execPath,['--check',d+'/'+d+'.js']);
 for(const f of await readdir(d+'/art')){const b=await readFile(d+'/art/'+f);assert.equal(b.toString('ascii',0,4),'RIFF');assert.equal(b.toString('ascii',8,12),'WEBP');images++}
}
assert.equal(images,95);
for(const f of ['gallery.js','tests/browser.mjs'])execFileSync(process.execPath,['--check',f]);
console.log('25 standalone components; 95 WebP signatures; JS syntax and package structure passed.');
