import './removal-interlock/removal-interlock.js';
import './retry-station/retry-station.js';
import './change-history/change-history.js';
import './export-manifest/export-manifest.js';
import './assembly-review/assembly-review.js';
import './firmware-progress/firmware-progress.js';
import './verification-seal/verification-seal.js';
import './tool-copy/tool-copy.js';
import './work-order-save/work-order-save.js';
import './archive-drawer/archive-drawer.js';
import './queue-filter/queue-filter.js';
import './sort-rack/sort-rack.js';
import './inventory-grid/inventory-grid.js';
import './capacity-budget/capacity-budget.js';
import './part-quantity-split/part-quantity-split.js';
import './inspection-zoom/inspection-zoom.js';
import './color-calibration/color-calibration.js';
import './material-rating/material-rating.js';
import './heat-status/heat-status.js';
import './signal-notice/signal-notice.js';
import './batch-intake/batch-intake.js';
import './connector-drop/connector-drop.js';
import './cable-route/cable-route.js';
import './task-dependencies/task-dependencies.js';
import './parts-compare/parts-compare.js';
import './precision-stepper/precision-stepper.js';
import './bench-timer/bench-timer.js';
import './shift-calendar/shift-calendar.js';
import './maintenance-window/maintenance-window.js';
import './cycle-schedule/cycle-schedule.js';
import './signal-toggle/signal-toggle.js';
import './inspection-check/inspection-check.js';
import './power-profile/power-profile.js';
import './torque-slider/torque-slider.js';
import './ratio-selector/ratio-selector.js';
import './module-select/module-select.js';
import './tool-tags/tool-tags.js';
import './access-pad/access-pad.js';
import './serial-input/serial-input.js';
import './repair-notes/repair-notes.js';
import './dock-navigation/dock-navigation.js';
import './junction-tabs/junction-tabs.js';
import './sensor-breadcrumb/sensor-breadcrumb.js';
import './carrier-pagination/carrier-pagination.js';
import './station-search/station-search.js';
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

document.querySelector('#restore-path').addEventListener('click',()=>{location.hash='sensor-terminal';document.querySelector('mica-sensor-breadcrumb').value=4});

const gallerySearch=document.querySelector('#gallery-search'),galleryCategory=document.querySelector('#gallery-category'),galleryCount=document.querySelector('#gallery-count'),entries=[...document.querySelectorAll('.entry')];
function filterGallery(){const q=gallerySearch.value.trim().toLocaleLowerCase();let count=0;for(const entry of entries){const matchesText=(entry.querySelector('h2').textContent+' '+entry.querySelector('.desc').textContent).toLocaleLowerCase().includes(q);const matchesCategory=!galleryCategory.value||entry.dataset.category===galleryCategory.value;entry.hidden=!(matchesText&&matchesCategory);if(!entry.hidden)count++}galleryCount.textContent=count+' of '+entries.length+' components'}
gallerySearch.addEventListener('input',filterGallery);galleryCategory.addEventListener('change',filterGallery);document.querySelector('#gallery-reset').addEventListener('click',()=>{gallerySearch.value='';galleryCategory.value='';filterGallery();gallerySearch.focus()});filterGallery();

document.querySelector("#demo-heat").addEventListener("change",e=>document.querySelector("mica-heat-status").value=e.target.value);

document.querySelector("#firmware-demo").addEventListener("input",e=>document.querySelector("mica-firmware-progress").value=Number(e.target.value));
document.querySelector("#verification-demo").addEventListener("change",e=>document.querySelector("mica-verification-seal").value=e.target.value);

const retryStation=document.querySelector('mica-retry-station'),retryButtons=[document.querySelector('#retry-success'),document.querySelector('#retry-fail')];retryStation.addEventListener('retry-request',()=>retryButtons.forEach(b=>b.disabled=false));retryButtons.forEach((b,i)=>b.addEventListener('click',()=>{retryStation.resolve(retryStation.requestId,i===0);retryButtons.forEach(x=>x.disabled=true)}));
