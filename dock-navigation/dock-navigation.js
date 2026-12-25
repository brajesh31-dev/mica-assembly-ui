const defaults=[{id:'home',label:'Home',href:'#mica-home'},{id:'tools',label:'Tools',href:'#mica-tools'},{id:'inventory',label:'Inventory',href:'#mica-inventory'},{id:'status',label:'Status',href:'#mica-status'}];
const art=n=>new URL('./art/'+n+'.webp',import.meta.url).href;
const safeHref=v=>{try{let u=new URL(String(v),location.href);return ['https:','http:'].includes(u.protocol)?String(v):'#'}catch{return '#'}};
export class MicaDockNavigation extends HTMLElement{
 static observedAttributes=['value'];#items=defaults.map(x=>({...x}));#value='home';#hash=()=>{const selected=this.#items.find(n=>new URL(n.href,location.href).href===location.href);if(selected)this.#set(selected.id,true)};
 constructor(){super();this.attachShadow({mode:'open'});this.shadowRoot.innerHTML=`<link rel="stylesheet" href="${new URL('./dock-navigation.css',import.meta.url)}"><nav aria-label="Dock navigation"><div class="rail"><img class="base" src="${art('rail')}" alt=""><div class="links"></div></div><output aria-live="polite"></output></nav>`}
 connectedCallback(){this.#render();this.#hash();window.addEventListener('hashchange',this.#hash)}
 disconnectedCallback(){window.removeEventListener('hashchange',this.#hash)}
 attributeChangedCallback(){this.value=this.getAttribute('value')||'home'}
 get value(){return this.#value}set value(n){this.#set(n,false)}
 get items(){return this.#items.map(x=>({...x}))}set items(v){if(!Array.isArray(v)||v.length!==4||new Set(v.map(x=>x.id)).size!==4)return;this.#items=v.map((x,i)=>({id:String(x.id),label:String(x.label),href:safeHref(x.href),art:defaults[i].id}));if(!this.#items.some(x=>x.id===this.#value))this.#value=this.#items[0].id;this.#render()}
 #render(){let group=this.shadowRoot.querySelector('.links');group.replaceChildren(...this.#items.map((n,i)=>{const a=document.createElement('a');a.dataset.id=n.id;a.href=n.href;let img=document.createElement('img');img.src=art(n.art||defaults[i].id);img.alt='';let label=document.createElement('span');label.textContent=n.label;a.append(img,label);a.addEventListener('click',()=>this.#set(n.id,true));return a}));this.#paint()}
 #set(id,user){if(!this.#items.some(n=>n.id===id))return;let changed=id!==this.#value;this.#value=id;this.#paint();if(changed&&user)this.dispatchEvent(new CustomEvent('change',{bubbles:true,composed:true,detail:{value:id}}))}
 #paint(){let s=this.shadowRoot;if(!s)return;for(let a of s.querySelectorAll('[data-id]')){if(a.dataset.id===this.#value)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')}s.querySelector('output').textContent='Current station: '+this.#items.find(n=>n.id===this.#value)?.label}
}
if(!customElements.get('mica-dock-navigation'))customElements.define('mica-dock-navigation',MicaDockNavigation);
