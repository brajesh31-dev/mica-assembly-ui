const art=n=>new URL('./art/'+n+'.webp',import.meta.url).href,states={safe:{angle:-58,label:'Safe'},warning:{angle:0,label:'Warning'},error:{angle:58,label:'Error'},unknown:{angle:-90,label:'Unknown'}};
export class MicaHeatStatus extends HTMLElement{
 static observedAttributes=['value','message'];#value='unknown';
 constructor(){super();this.attachShadow({mode:'open'});this.shadowRoot.innerHTML=`<link rel="stylesheet" href="${new URL('./heat-status.css',import.meta.url)}"><div class="tower"><img class="base" src="${art('tower')}" alt=""><img class="pointer" src="${art('pointer')}" alt=""><img class="lamp" src="${art('lamp')}" alt=""><strong></strong></div><div role="status"></div>`}
 connectedCallback(){this.value=this.getAttribute('value')||'unknown'}attributeChangedCallback(n){if(n==='value')this.value=this.getAttribute('value')||'unknown';else this.#paint()}
 get value(){return this.#value}set value(v){this.#value=Object.hasOwn(states,v)?v:'unknown';this.#paint()}
 #paint(){let s=this.shadowRoot,c=states[this.value],tower=s.querySelector('.tower');tower.dataset.state=this.value;tower.style.setProperty('--angle',c.angle+'deg');s.querySelector('strong').textContent=c.label;s.querySelector('[role=status]').textContent=c.label+' · '+(this.getAttribute('message')||'Caller-supplied status; no temperature measurement.')}
}
if(!customElements.get('mica-heat-status'))customElements.define('mica-heat-status',MicaHeatStatus)
