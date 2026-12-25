const art=n=>new URL('./art/'+n+'.webp',import.meta.url).href;
export class MicaRetryStation extends HTMLElement{
 #serial=0;#pending=null;#state='idle';
 constructor(){super();this.attachShadow({mode:'open'});this.shadowRoot.innerHTML=`<link rel="stylesheet" href="${new URL('./retry-station.css',import.meta.url)}"><div class="dock"><img class="base" src="${art('dock')}" alt=""><strong></strong><button type="button" aria-label="Request retry"><img src="${art('retry')}" alt=""></button><img class="lamp" src="${art('lamp')}" alt=""></div><output aria-live="polite"></output>`;this.shadowRoot.querySelector('button').addEventListener('click',()=>this.request())}
 connectedCallback(){this.#paint()}get state(){return this.#state}get requestId(){return this.#pending}
 request(){if(this.#pending!==null)return this.#pending;this.#pending=++this.#serial;this.#state='pending';this.#paint();this.dispatchEvent(new CustomEvent('retry-request',{detail:{id:this.#pending},bubbles:true,composed:true}));return this.#pending}
 resolve(id,success){if(this.#pending===null||id!==this.#pending||typeof success!=='boolean')return false;this.#pending=null;this.#state=success?'succeeded':'failed';this.#paint();this.dispatchEvent(new CustomEvent('retry-result',{detail:{id,success},bubbles:true,composed:true}));return true}
 #paint(){let s=this.shadowRoot,d=s.querySelector('.dock'),msg={idle:'Ready',pending:'Awaiting result',succeeded:'Succeeded',failed:'Failed'}[this.state];d.dataset.state=this.state;d.querySelector('strong').textContent=msg;d.querySelector('button').disabled=this.state==='pending';s.querySelector('output').textContent=msg+' · No operation is executed by this component.'}
}
if(!customElements.get('mica-retry-station'))customElements.define('mica-retry-station',MicaRetryStation)
