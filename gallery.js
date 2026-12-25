import './diagnostic-tree/diagnostic-tree.js';
import './service-lock/service-lock.js';
import './recovery-arm/recovery-arm.js';
import './agent-dock/agent-dock.js';
import './module-grid/module-grid.js';
import './assembly-queue/assembly-queue.js';
import './calibration-offset/calibration-offset.js';
import './tool-bay/tool-bay.js';
import './assembly-progress/assembly-progress.js';
import './alignment-range/alignment-range.js';
const sound=document.querySelector('#sound');sound.addEventListener('change',()=>document.querySelectorAll('mica-tool-bay,mica-service-lock,mica-recovery-arm').forEach(el=>el.toggleAttribute('sound',sound.checked)));
const progress=document.querySelector('#progress'),part=document.querySelector('mica-assembly-progress'),buttons=[...document.querySelectorAll('[data-step]')];
function sync(){part.value=Number(progress.value);buttons[0].disabled=part.value===0;buttons[1].disabled=part.value===5}
progress.addEventListener('input',sync);buttons.forEach(b=>b.addEventListener('click',()=>{progress.value=String(Math.min(5,Math.max(0,Number(progress.value)+Number(b.dataset.step))));sync()}));sync();

const recovery=document.querySelector('mica-recovery-arm');let nextModule=1;recovery.record('Module A installed');document.querySelector('#place-module').addEventListener('click',()=>recovery.record('Module '+(++nextModule)+' installed'));
const agent=document.querySelector('mica-agent-dock');document.querySelector('#agent-state').addEventListener('change',e=>{agent.value=e.target.value;agent.message='Supplied demo state: '+e.target.value});
