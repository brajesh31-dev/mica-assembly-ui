const names=['fan','memory','optical'];const label={fan:'Cooling fan',memory:'Memory',optical:'Optical sensor'};const art=n=>new URL('./art/'+n+'.webp',import.meta.url).href;
export class MicaModuleGrid extends HTMLElement{
 static formAssociated=true;static observedAttributes=['value','disabled','name'];
 #values=[];#internals;
 constructor(){super();this.#internals=this.attachInternals();this.attachShadow({mode:'open'});this.shadowRoot.innerHTML=`<link rel="stylesheet" href="${new URL('./module-grid.css',import.meta.url)}"><div class="grid"><div class="fixture"><img class="dock" src="${art('dock')}" alt=""><div class="modules" role="group" aria-label="Installed modules">${names.map(n=>`<button type="button" role="checkbox" aria-checked="false" data-module="${n}"><img src="${art(n)}" alt=""><span>${label[n]}</span></button>`).join('')}</div></div><div class="status"><output aria-live="polite"></output><button type="button" class="clear">Remove all</button></div></div>`;
 this.shadowRoot.querySelector('.modules').addEventListener('click',e=>{let b=e.target.closest('[data-module]');if(!b||this.disabled)return;let n=b.dataset.module;this.#set(this.#values.includes(n)?this.#values.filter(x=>x!==n):[...this.#values,n],true)});
 this.shadowRoot.querySelector('.clear').addEventListener('click',()=>this.#set([],true));}
 connectedCallback(){this.value=this.#default()}attributeChangedCallback(n){if(n==='value')this.value=this.#default();else this.#paint()}
 #default(){return (this.getAttribute('value')||'').split(',').filter(Boolean)}
 get value(){return [...this.#values]}set value(v){this.#set(v,false)}
 get disabled(){return this.hasAttribute('disabled')||this.matches(':disabled')}set disabled(v){this.toggleAttribute('disabled',!!v)}
 formResetCallback(){this.value=this.#default()}formStateRestoreCallback(v){try{this.value=JSON.parse(v)}catch{this.value=[]}}formDisabledCallback(){this.#paint()}
 #set(v,user){if(user&&this.disabled)return;const next=names.filter(n=>Array.isArray(v)&&v.includes(n)),changed=next.join()!=this.#values.join();this.#values=next;this.#paint();if(user&&changed)for(const type of ['input','change'])this.dispatchEvent(new Event(type,{bubbles:true,composed:true}))}
 #paint(){const s=this.shadowRoot;if(!s)return;const f=new FormData(),name=this.getAttribute('name');if(name)for(const v of this.#values)f.append(name,v);this.#internals.setFormValue(f,JSON.stringify(this.#values));s.querySelectorAll('[data-module]').forEach(b=>{b.setAttribute('aria-checked',String(this.#values.includes(b.dataset.module)));b.disabled=this.disabled});s.querySelector('output').textContent=this.#values.length+' / 3 installed';s.querySelector('.clear').disabled=this.disabled||!this.#values.length}
}
if(!customElements.get('mica-module-grid'))customElements.define('mica-module-grid',MicaModuleGrid);
