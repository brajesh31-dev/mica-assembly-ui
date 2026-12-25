const states=['idle','working','waiting','error'];const display={idle:'Idle · ready for a task',working:'Working · task in progress',waiting:'Waiting · needs input',error:'Error · attention required'};
const art=n=>new URL('./art/'+n+'.webp',import.meta.url).href;
export class MicaAgentDock extends HTMLElement {
 static observedAttributes=['value','message'];#value='idle';#msg='';
 constructor(){super();this.attachShadow({mode:'open'});this.shadowRoot.innerHTML=`<style>.pose:not(.visible){opacity:0}</style><link rel="stylesheet" href="${new URL('./agent-dock.css',import.meta.url)}"><div class="dock" role="status" aria-live="polite"><div class="poses">${states.map(n=>`<img src="${art(n)}" alt="" data-state="${n}" class="pose">`).join('')}</div><div class="dock-readout"><span class="light" aria-hidden="true"></span><strong></strong><span class="message"></span></div></div>`;}
 connectedCallback(){this.value=this.getAttribute('value')||'idle';this.message=this.getAttribute('message')||''}
 attributeChangedCallback(n){if(n==='value')this.value=this.getAttribute('value');else this.message=this.getAttribute('message')||''}
 get value(){return this.#value}set value(v){this.#value=states.includes(v)?v:'idle';this.#paint()}
 get message(){return this.#msg}set message(v){this.#msg=String(v??'');this.#paint()}
 #paint(){let s=this.shadowRoot;if(!s)return;let d=s.querySelector('.dock');d.dataset.state=this.#value;s.querySelectorAll('.pose').forEach(p=>{p.classList.toggle('visible',p.dataset.state===this.#value)});s.querySelector('strong').textContent=display[this.#value];s.querySelector('.message').textContent=this.#msg}
}
if(!customElements.get('mica-agent-dock'))customElements.define('mica-agent-dock',MicaAgentDock);
