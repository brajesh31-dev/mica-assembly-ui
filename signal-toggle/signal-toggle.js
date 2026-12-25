const art=n=>new URL('./art/'+n+'.webp',import.meta.url).href;
export class MicaSignalToggle extends HTMLElement{
 static formAssociated=true;static observedAttributes=['checked','disabled'];#f;
 constructor(){super();this.#f=this.attachInternals();this.attachShadow({mode:'open'});this.shadowRoot.innerHTML=`<link rel="stylesheet" href="${new URL('./signal-toggle.css',import.meta.url)}"><label class="machine"><img class="base" src="${art('switch')}" alt=""><input type="checkbox" role="switch" aria-label="Signal notifications"><img class="lever" src="${art('lever')}" alt=""><img class="lamp" src="${art('lamp')}" alt=""></label><output aria-live="polite"></output>`;this.shadowRoot.querySelector('input').addEventListener('change',()=>{this.#paint();this.dispatchEvent(new Event('change',{bubbles:true,composed:true}))})}
 connectedCallback(){this.checked=this.hasAttribute('checked')}attributeChangedCallback(n){if(n==='checked')this.checked=this.hasAttribute('checked');else this.#paint()}
 get checked(){return this.shadowRoot.querySelector('input').checked}set checked(v){this.shadowRoot.querySelector('input').checked=!!v;this.#paint()}get value(){return this.checked?'on':'off'}set value(v){this.checked=v==='on'||v===true}
 formResetCallback(){this.checked=this.hasAttribute('checked')}formStateRestoreCallback(v){this.value=v}formDisabledCallback(){this.#paint()}
 #paint(){let s=this.shadowRoot,i=s.querySelector('input');i.disabled=this.hasAttribute('disabled')||this.matches(':disabled');s.querySelector('.machine').classList.toggle('on',i.checked);s.querySelector('output').textContent=i.checked?'Notifications enabled':'Notifications muted';this.#f.setFormValue(i.checked?'on':null,i.checked?'on':'off')}
}
if(!customElements.get('mica-signal-toggle'))customElements.define('mica-signal-toggle',MicaSignalToggle)
