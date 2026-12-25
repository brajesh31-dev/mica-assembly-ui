const art=n=>new URL('./art/'+n+'.webp',import.meta.url).href;
export class MicaServiceLock extends HTMLElement{
 static formAssociated=true;static observedAttributes=['checked','disabled'];
 #checked=false;#internals;#drag=null;#skip=false;#audio;
 constructor(){super();this.#internals=this.attachInternals();this.attachShadow({mode:'open'});this.shadowRoot.innerHTML=`<link rel="stylesheet" href="${new URL('./service-lock.css',import.meta.url)}"><div class="lock"><div class="fixture"><img src="${art('enclosure')}" class="housing" alt=""><img src="${art('pin')}" class="pin" alt=""><button type="button" class="handle" role="switch" aria-label="Service lock" aria-checked="false"><img src="${art('handle')}" alt=""></button><span class="lamp" aria-hidden="true"></span></div><output aria-live="polite"></output><p>Click, press Space or drag the handle to engage or release the preference lock.</p></div>`;
 const b=this.shadowRoot.querySelector('.handle');b.addEventListener('click',()=>{if(!this.#skip)this.#set(!this.#checked,true)});
 b.addEventListener('pointerdown',e=>{if(this.disabled||!e.isPrimary||e.button!==0)return;this.#drag={id:e.pointerId,x:e.clientX,moved:false}});
 b.addEventListener('pointermove',e=>{let d=this.#drag;if(!d||d.id!==e.pointerId)return;let dx=e.clientX-d.x;if(Math.abs(dx)<7&&!d.moved)return;d.moved=true;if(!b.hasPointerCapture(e.pointerId))b.setPointerCapture(e.pointerId);this.shadowRoot.querySelector('.fixture').style.setProperty('--preview',Math.max(-35,Math.min(35,dx))+'px')});
 for(let t of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(t,e=>this.#finish(e,t!=='pointerup'));
 }
 connectedCallback(){this.checked=this.hasAttribute('checked')}attributeChangedCallback(n){if(n==='checked')this.checked=this.hasAttribute('checked');else this.#paint()}
 get checked(){return this.#checked}set checked(v){this.#set(!!v,false)}get value(){return this.#checked?'locked':'unlocked'}set value(v){this.checked=v==='locked'}
 get disabled(){return this.hasAttribute('disabled')||this.matches(':disabled')}set disabled(v){this.toggleAttribute('disabled',!!v)}
 formResetCallback(){this.checked=this.hasAttribute('checked')}formStateRestoreCallback(v){this.value=v}formDisabledCallback(){this.#paint()}
 #finish(e,cancel){const d=this.#drag;if(!d||e.pointerId!==d.id)return;this.#drag=null;const s=this.shadowRoot,b=s.querySelector('.handle');s.querySelector('.fixture').style.removeProperty('--preview');if(b.hasPointerCapture(d.id))b.releasePointerCapture(d.id);if(d.moved){this.#skip=true;setTimeout(()=>this.#skip=false,0);if(!cancel&&Math.abs(e.clientX-d.x)>15)this.#set(e.clientX>d.x,true)}}
 #set(v,user){if(user&&this.disabled)return;let changed=v!==this.#checked;this.#checked=v;this.#paint();if(user&&changed){this.#sound();for(let type of ['input','change'])this.dispatchEvent(new Event(type,{bubbles:true,composed:true}))}}
 #paint(){let s=this.shadowRoot;if(!s)return;this.#internals.setFormValue(this.value,this.value);s.querySelector('.lock').dataset.locked=String(this.#checked);let b=s.querySelector('.handle');b.setAttribute('aria-checked',String(this.#checked));b.disabled=this.disabled;s.querySelector('output').textContent=this.#checked?'Service locked':'Service unlocked'}
 #sound(){if(!this.hasAttribute('sound'))return;try{this.#audio ||=new AudioContext();let a=this.#audio;a.resume().then(()=>{let o=a.createOscillator(),g=a.createGain(),t=a.currentTime;o.type='triangle';o.frequency.setValueAtTime(280,t);o.frequency.exponentialRampToValueAtTime(95,t+.045);g.gain.setValueAtTime(.05,t);g.gain.exponentialRampToValueAtTime(.0001,t+.09);o.connect(g).connect(a.destination);o.start(t);o.stop(t+.1)}).catch(()=>{})}catch{}}
}
if(!customElements.get('mica-service-lock'))customElements.define('mica-service-lock',MicaServiceLock);
