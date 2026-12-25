const ids=['cooling','logic','actuator'];const title={cooling:'Cooling',logic:'Logic board',actuator:'Actuator'};
const art=n=>new URL('./art/'+n+'.webp',import.meta.url).href;
export class MicaDiagnosticTree extends HTMLElement{
 static observedAttributes=['value'];
 #open=[];#data={cooling:['Fan assembly','Vent channels'],logic:['Memory socket','Controller board'],actuator:['Drive motor','Gear housing']};
 constructor(){super();this.attachShadow({mode:'open'});this.shadowRoot.innerHTML=`<link rel="stylesheet" href="${new URL('./diagnostic-tree.css',import.meta.url)}"><div class="tree" role="group" aria-label="Diagnostic sections">${ids.map(n=>`<div class="branch"><button type="button" data-branch="${n}" aria-expanded="false" aria-controls="panel-${n}"><span class="station"><img class="inside" src="${art(n)}" alt=""><img class="cover" src="${art(n+'-cover')}" alt=""></span><span>${title[n]}</span><span class="chevron" aria-hidden="true">+</span></button><div id="panel-${n}" class="details" hidden><ul></ul></div></div>`).join('')}</div><p>Open a physical plate to inspect its child entries. This is a display of supplied diagnostic information, not a hardware scan.</p>`;
 this.shadowRoot.querySelector('.tree').addEventListener('click',e=>{const b=e.target.closest('[data-branch]');if(!b)return;const n=b.dataset.branch;this.#set(this.#open.includes(n)?this.#open.filter(x=>x!==n):[...this.#open,n],true)});
 }
 connectedCallback(){this.value=(this.getAttribute('value')||'').split(',');this.#renderData()}
 attributeChangedCallback(){this.value=(this.getAttribute('value')||'').split(',')}
 get value(){return [...this.#open]}set value(v){this.#set(v,false)}
 get diagnostics(){return structuredClone(this.#data)}set diagnostics(data){for(let n of ids)if(Array.isArray(data?.[n]))this.#data[n]=data[n].map(String);this.#renderData()}
 #renderData(){for(let n of ids){let ul=this.shadowRoot.querySelector('#panel-'+n+' ul');ul.replaceChildren(...this.#data[n].map(name=>{let li=document.createElement('li');li.textContent=name;return li}))}}
 #set(v,user){const next=ids.filter(n=>Array.isArray(v)&&v.includes(n)),changed=next.join()!=this.#open.join();this.#open=next;for(let b of this.shadowRoot.querySelectorAll('[data-branch]')){let on=next.includes(b.dataset.branch);b.setAttribute('aria-expanded',String(on));b.querySelector('.chevron').textContent=on?'−':'+';this.shadowRoot.getElementById('panel-'+b.dataset.branch).hidden=!on}if(user&&changed)this.dispatchEvent(new Event('change',{bubbles:true,composed:true}))}
}
if(!customElements.get('mica-diagnostic-tree'))customElements.define('mica-diagnostic-tree',MicaDiagnosticTree);
