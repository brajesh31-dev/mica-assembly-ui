const art=n=>new URL('./art/'+n+'.webp',import.meta.url).href,states=['pending','passed','failed'];
export class MicaVerificationSeal extends HTMLElement{
 static observedAttributes=['value','message'];#state='pending';
 constructor(){super();this.attachShadow({mode:'open'});this.shadowRoot.innerHTML=`<link rel="stylesheet" href="${new URL('./verification-seal.css',import.meta.url)}"><div class="press"><img class="base" src="${art('press')}" alt=""><img class="stamp" src="${art('pass')}" alt=""><strong></strong></div><div role="status"></div>`}
 connectedCallback(){this.value=this.getAttribute('value')||'pending'}attributeChangedCallback(n){if(n==='value')this.value=this.getAttribute('value')||'pending';else this.#paint()}get value(){return this.#state}set value(v){this.#state=states.includes(v)?v:'pending';this.#paint()}
 #paint(){let s=this.shadowRoot,p=s.querySelector('.press'),state=this.value;p.dataset.state=state;s.querySelector('.stamp').src=art(state==='failed'?'fail':'pass');s.querySelector('strong').textContent=state==='passed'?'VERIFIED':state==='failed'?'FAILED':'PENDING';s.querySelector('[role=status]').textContent=state[0].toUpperCase()+state.slice(1)+' · '+(this.getAttribute('message')||'Caller-supplied verification, not a new check.')}
}
if(!customElements.get('mica-verification-seal'))customElements.define('mica-verification-seal',MicaVerificationSeal)
