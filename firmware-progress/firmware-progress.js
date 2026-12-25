const art=n=>new URL('./art/'+n+'.webp',import.meta.url).href;
export class MicaFirmwareProgress extends HTMLElement{
 static observedAttributes=['value','message'];#value=0;
 constructor(){super();this.attachShadow({mode:'open'});this.shadowRoot.innerHTML=`<link rel="stylesheet" href="${new URL('./firmware-progress.css',import.meta.url)}"><div class="console" role="progressbar" aria-label="Firmware progress" aria-valuemin="0" aria-valuemax="100"><img class="base" src="${art('console')}" alt=""><img class="cartridge" src="${art('cartridge')}" alt=""><strong></strong><div class="cells">${[0,1,2,3,4].map(()=>'<i><span></span></i>').join('')}</div><img class="lamp" src="${art('lamp')}" alt=""></div><output aria-live="polite"></output>`}
 connectedCallback(){this.value=this.getAttribute('value')||0}attributeChangedCallback(n){if(n==='value')this.value=this.getAttribute('value')||0;else this.#paint()}
 get value(){return this.#value}set value(v){let n=Number(v);if(Number.isFinite(n))this.#value=Math.max(0,Math.min(100,Math.round(n)));this.#paint()}
 #paint(){let s=this.shadowRoot,c=s.querySelector('.console');c.setAttribute('aria-valuenow',String(this.value));c.querySelector('strong').textContent=this.value+'%';c.querySelectorAll('.cells span').forEach((el,i)=>el.style.width=Math.max(0,Math.min(100,(this.value-i*20)*5))+'%');c.classList.toggle('complete',this.value===100);c.classList.toggle('started',this.value>0);s.querySelector('output').textContent=this.getAttribute('message')||'Supplied progress: '+this.value+'% · No hardware update performed.'}
}
if(!customElements.get('mica-firmware-progress'))customElements.define('mica-firmware-progress',MicaFirmwareProgress)
