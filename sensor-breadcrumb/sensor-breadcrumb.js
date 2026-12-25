const defaults=[{label:'Factory',href:'#sensor-factory',art:'hub'},{label:'Workshop',href:'#sensor-workshop',art:'waypoint'},{label:'Diagnostics',href:'#sensor-diagnostics',art:'diagnostic'},{label:'Terminal',href:'#sensor-terminal',art:'terminal'}];
const art=n=>new URL('./art/'+n+'.webp',import.meta.url).href;
export class MicaSensorBreadcrumb extends HTMLElement {
 static observedAttributes=['value'];#depth=4;#items=defaults.map(x=>({...x}));#hash=()=>{let n=this.#items.findIndex(x=>new URL(x.href,location.href).href===location.href);if(n>=0)this.#set(n+1,true)};
 constructor(){super();this.attachShadow({mode:'open'});this.shadowRoot.innerHTML=`<link rel="stylesheet" href="${new URL('./sensor-breadcrumb.css',import.meta.url)}"><nav aria-label="Breadcrumb"><div class="path"><img class="rail" src="${art('rail')}" alt=""><ol></ol></div><output aria-live="polite"></output></nav>`}
 connectedCallback(){this.value=this.getAttribute('value')||4;this.#hash();window.addEventListener('hashchange',this.#hash)}disconnectedCallback(){window.removeEventListener('hashchange',this.#hash)}
 attributeChangedCallback(){this.value=this.getAttribute('value')||4}
 get value(){return this.#depth}set value(v){this.#set(v,false)}
 #set(v,user){let n=Math.max(1,Math.min(4,Math.round(Number(v)||4))),changed=n!==this.#depth;this.#depth=n;this.#paint();if(changed&&user)this.dispatchEvent(new Event('change',{bubbles:true,composed:true}))}
 #paint(){let s=this.shadowRoot;if(!s)return;const ol=s.querySelector('ol');ol.replaceChildren(...this.#items.slice(0,this.#depth).map((n,i)=>{let li=document.createElement('li'),current=i===this.#depth-1,target=document.createElement(current?'span':'a');if(current)target.setAttribute('aria-current','page');else{target.href=n.href}const img=document.createElement('img');img.src=art(n.art);img.alt='';const text=document.createElement('span');text.textContent=n.label;target.append(img,text);li.append(target);return li}));s.querySelector('.path').style.setProperty('--depth',String(this.#depth));s.querySelector('output').textContent=this.#items.slice(0,this.#depth).map(x=>x.label).join(' / ')}
}
if(!customElements.get('mica-sensor-breadcrumb'))customElements.define('mica-sensor-breadcrumb',MicaSensorBreadcrumb);
