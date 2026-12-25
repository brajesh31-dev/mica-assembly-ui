const asset=n=>new URL('./art/'+n+'.webp',import.meta.url).href;
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
export function normalizeRange(pair){const a=Number(pair?.[0]),b=Number(pair?.[1]);let lo=Number.isFinite(a)?clamp(Math.round(a),0,95):24;let hi=Number.isFinite(b)?clamp(Math.round(b),5,100):78;if(hi-lo<5)hi=lo+5;return [lo,hi]}
export class MicaAlignmentRange extends HTMLElement{
 static formAssociated=true;static observedAttributes=['value','disabled'];
 #range=[24,78];#internals;#drag=null;
 constructor(){super();this.#internals=this.attachInternals();this.attachShadow({mode:'open'});this.shadowRoot.innerHTML=`<link rel="stylesheet" href="${new URL('./alignment-range.css',import.meta.url)}">
 <div class="instrument"><div class="rail"><img class="base" src="${asset('rail')}" alt=""><div class="track">
 <div class="fill"></div><div class="ticks" aria-hidden="true">${Array.from({length:11},(_,i)=>`<span>${i*10}</span>`).join('')}</div>
 ${['left','right'].map((n,i)=>`<button class="jaw ${n}" type="button" role="slider" aria-label="${i?'Upper':'Lower'} limit" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" data-index="${i}"><span class="reading"></span><img src="${asset('jaw-'+n)}" alt=""></button>`).join('')}</div></div>
 <div class="readout"><output aria-live="polite"></output><button type="button" class="reset">Reset</button></div></div>`;
 const t=this.shadowRoot.querySelector('.track');t.addEventListener('pointerdown',e=>this.#start(e));t.addEventListener('pointermove',e=>this.#move(e));t.addEventListener('pointerup',e=>this.#finish(e,false));t.addEventListener('pointercancel',e=>this.#finish(e,true));t.addEventListener('lostpointercapture',e=>this.#finish(e,true));t.addEventListener('keydown',e=>this.#key(e));this.shadowRoot.querySelector('.reset').addEventListener('click',()=>{if(this.disabled)return;const old=this.value;this.value=this.#default();if(old.join()!=this.#range.join()){this.#emit();this.#emit(true)}});
 }
 connectedCallback(){this.value=this.#default()} attributeChangedCallback(n){if(n==='value')this.value=this.#default();else this.#paint()}
 #default(){return (this.getAttribute('value')||'24,78').split(',')}
 get value(){return [...this.#range]}set value(v){this.#range=normalizeRange(v);this.#paint()}
 get disabled(){return this.hasAttribute('disabled')||this.matches(':disabled')}set disabled(v){this.toggleAttribute('disabled',Boolean(v))}
 formResetCallback(){this.value=this.#default()}formStateRestoreCallback(v){this.value=String(v).split(',')}formDisabledCallback(disabled){if(disabled&&this.#drag)this.#finish({pointerId:this.#drag.id},true);this.#paint()}
 #paint(){const s=this.shadowRoot;if(!s)return;const [lo,hi]=this.#range,t=s.querySelector('.track');t.style.setProperty('--low',lo+'%');t.style.setProperty('--high',hi+'%');s.querySelectorAll('.jaw').forEach((b,i)=>{b.setAttribute('aria-valuemin',String(i?lo+5:0));b.setAttribute('aria-valuemax',String(i?100:hi-5));b.setAttribute('aria-valuenow',String(this.#range[i]));b.querySelector('.reading').textContent=this.#range[i];b.disabled=this.disabled});s.querySelector('.reset').disabled=this.disabled;s.querySelector('output').textContent='Range: '+lo+' – '+hi;this.#internals.setFormValue(lo+','+hi,lo+','+hi)}
 #emit(change=false){this.dispatchEvent(new Event(change?'change':'input',{bubbles:true,composed:true}))}
 #set(i,n){const old=this.#range[i];this.#range[i]=i?clamp(Math.round(n),this.#range[0]+5,100):clamp(Math.round(n),0,this.#range[1]-5);if(old!==this.#range[i]){this.#paint();this.#emit();return true}return false}
 #start(e){if(this.disabled||e.button!==0||!e.isPrimary)return;const track=this.shadowRoot.querySelector('.track'),r=track.getBoundingClientRect(),n=clamp((e.clientX-r.x)/r.width*100,0,100),b=e.target.closest('.jaw');const i=b?Number(b.dataset.index):Math.abs(n-this.#range[0])<=Math.abs(n-this.#range[1])?0:1;this.#drag={id:e.pointerId,i,before:this.value,offset:b?n-this.#range[i]:0};e.preventDefault();track.querySelectorAll('.jaw')[i].focus();track.setPointerCapture(e.pointerId);if(!b)this.#set(i,n)}
 #move(e){const d=this.#drag;if(!d||d.id!==e.pointerId)return;const r=this.shadowRoot.querySelector('.track').getBoundingClientRect();this.#set(d.i,(e.clientX-r.x)/r.width*100-d.offset)}
 #finish(e,cancel){const d=this.#drag;if(!d||d.id!==e.pointerId)return;this.#drag=null;const t=this.shadowRoot.querySelector('.track');if(t.hasPointerCapture(d.id))t.releasePointerCapture(d.id);const changed=d.before.join()!=this.#range.join();if(cancel&&changed){this.value=d.before;this.#emit()}else if(changed)this.#emit(true)}
 #key(e){const b=e.target.closest('.jaw');if(!b||this.disabled)return;if(e.key==='Escape'&&this.#drag){this.#finish({pointerId:this.#drag.id},true);e.preventDefault();return}const i=Number(b.dataset.index),n=this.#range[i];const choices={ArrowLeft:n-1,ArrowDown:n-1,ArrowRight:n+1,ArrowUp:n+1,PageDown:n-10,PageUp:n+10,Home:i?this.#range[0]+5:0,End:i?100:this.#range[1]-5};if(!(e.key in choices))return;e.preventDefault();if(this.#set(i,choices[e.key]))this.#emit(true)}
}
if(!customElements.get('mica-alignment-range'))customElements.define('mica-alignment-range',MicaAlignmentRange);
