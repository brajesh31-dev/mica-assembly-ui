const art=n=>new URL('./art/'+n+'.webp',import.meta.url).href;
const clamp=n=>Math.min(50,Math.max(-50,Math.round(Number.isFinite(Number(n))?Number(n):0)));
export class MicaCalibrationOffset extends HTMLElement{
 static formAssociated=true;static observedAttributes=['value','disabled'];
 #value=0;#internals;#drag=null;
 constructor(){super();this.#internals=this.attachInternals();this.attachShadow({mode:'open'});this.shadowRoot.innerHTML=`<link rel="stylesheet" href="${new URL('./calibration-offset.css',import.meta.url)}"><div class="calibration"><div class="apparatus"><img class="housing" src="${art('housing')}" alt=""><img class="spindle" src="${art('spindle')}" alt=""><button type="button" class="dial" role="slider" aria-label="Calibration offset" aria-valuemin="-50" aria-valuemax="50" aria-valuenow="0"><img src="${art('dial')}" alt=""></button></div><div class="status"><output aria-live="polite"></output><button type="button" class="zero">Zero</button></div><p>Turn the physical knob clockwise or counterclockwise. Arrow keys adjust 1 µm; Page keys adjust 10 µm.</p></div>`;
 const s=this.shadowRoot,b=s.querySelector('.dial');b.addEventListener('pointerdown',e=>{if(this.disabled||!e.isPrimary||e.button!==0)return;e.preventDefault();b.focus();this.#drag={id:e.pointerId,start:this.#value,acc:this.#value,angle:this.#angle(e)};b.setPointerCapture(e.pointerId)});
 b.addEventListener('pointermove',e=>{let d=this.#drag;if(!d||d.id!==e.pointerId)return;let a=this.#angle(e),delta=((a-d.angle+540)%360)-180;d.angle=a;d.acc=Math.min(50,Math.max(-50,d.acc+delta/2.7));this.#set(d.acc,true,false)});
 for(let type of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(type,e=>this.#finish(e,type!=='pointerup'));
 b.addEventListener('keydown',e=>{if(this.disabled)return;if(e.key==='Escape'&&this.#drag){this.#finish({pointerId:this.#drag.id},true);return}let v=this.#value,m={ArrowRight:v+1,ArrowUp:v+1,ArrowLeft:v-1,ArrowDown:v-1,PageUp:v+10,PageDown:v-10,Home:-50,End:50};if(!(e.key in m))return;e.preventDefault();this.#set(m[e.key],true,true)});
 s.querySelector('.zero').addEventListener('click',()=>this.#set(0,true,true));
 }
 connectedCallback(){this.value=this.getAttribute('value')||0}attributeChangedCallback(n){if(n==='value')this.value=this.getAttribute('value')||0;else this.#paint()}
 get value(){return this.#value}set value(v){this.#set(v,false,false)}
 get disabled(){return this.hasAttribute('disabled')||this.matches(':disabled')}set disabled(v){this.toggleAttribute('disabled',!!v)}
 formResetCallback(){this.value=this.getAttribute('value')||0}formStateRestoreCallback(s){this.value=s}formDisabledCallback(disabled){if(disabled&&this.#drag)this.#finish({pointerId:this.#drag.id},true);this.#paint()}
 #angle(e){let r=this.shadowRoot.querySelector('.dial').getBoundingClientRect();return Math.atan2(e.clientY-r.y-r.height/2,e.clientX-r.x-r.width/2)*180/Math.PI}
 #finish(e,cancel){let d=this.#drag;if(!d||d.id!==e.pointerId)return;this.#drag=null;let b=this.shadowRoot.querySelector('.dial');if(b.hasPointerCapture(d.id))b.releasePointerCapture(d.id);if(cancel){if(this.#value!==d.start){this.value=d.start;this.#emit('input')}}else if(this.#value!==d.start)this.#emit('change')}
 #emit(type){this.dispatchEvent(new Event(type,{bubbles:true,composed:true}))}
 #set(v,user,commit){if(user&&this.disabled)return;let n=clamp(v),changed=n!==this.#value;this.#value=n;this.#paint();if(user&&changed){this.#emit('input');if(commit)this.#emit('change')}}
 #paint(){let s=this.shadowRoot;if(!s)return;let n=this.#value,thisDial=s.querySelector('.dial');this.#internals.setFormValue(String(n),String(n));thisDial.setAttribute('aria-valuenow',String(n));thisDial.setAttribute('aria-valuetext',n+' micrometers');thisDial.disabled=this.disabled;s.querySelector('.zero').disabled=this.disabled||n===0;s.querySelector('.apparatus').style.setProperty('--turn',n*2.7+'deg');s.querySelector('.apparatus').style.setProperty('--offset',n/50*10+'%');s.querySelector('output').textContent=(n>0?'+':'')+n+' µm'}
}
if(!customElements.get('mica-calibration-offset'))customElements.define('mica-calibration-offset',MicaCalibrationOffset);
