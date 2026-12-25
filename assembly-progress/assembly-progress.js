const asset=n=>new URL('./art/'+n+'.webp',import.meta.url).href;
const names=['Legs','Chassis','Arms','Head','Sensors'];
export class MicaAssemblyProgress extends HTMLElement {
 static observedAttributes=['value'];
 #value=0;
 constructor(){super();this.attachShadow({mode:'open'});this.shadowRoot.innerHTML=`<style>.part:not(.done){opacity:0}</style><link rel="stylesheet" href="${new URL('./assembly-progress.css',import.meta.url)}">
 <div class="assembly"><div class="stage" aria-hidden="true"><img class="arm" src="${asset('arm')}" alt=""><img class="platform" src="${asset('platform')}" alt="">
  ${['legs','torso','arms','head','sensors'].map((n,i)=>`<img class="part ${n}" data-stage="${i+1}" src="${asset(n)}" alt="">`).join('')}
  <span class="contact"></span></div>
 <div class="meter" role="progressbar" aria-label="Assembly progress" aria-valuemin="0" aria-valuemax="5" aria-valuenow="0"><strong>0%</strong><span>0 / 5 stages</span><ol>${names.map((n,i)=>`<li data-stage="${i+1}"><span class="mark" aria-hidden="true"></span>${n}</li>`).join('')}</ol></div></div>`;}
 connectedCallback(){this.value=this.getAttribute('value')||0}
 attributeChangedCallback(){this.value=this.getAttribute('value')||0}
 get value(){return this.#value} set value(v){let n=Number(v);if(!Number.isFinite(n))n=0;this.#value=Math.max(0,Math.min(5,Math.round(n)));this.#render()}
 get max(){return 5}
 #render(){const s=this.shadowRoot;if(!s)return;const n=this.#value;
  s.querySelectorAll('[data-stage]').forEach(e=>e.classList.toggle('done',Number(e.dataset.stage)<=n));
  const p=s.querySelector('.meter');p.setAttribute('aria-valuenow',String(n));p.setAttribute('aria-valuetext',n+' of 5 stages complete');p.querySelector('strong').textContent=(n*20)+'%';p.querySelector('span').textContent=n+' / 5 stages';s.querySelector('.assembly').dataset.complete=String(n===5);
 }
}
if(!customElements.get('mica-assembly-progress'))customElements.define('mica-assembly-progress',MicaAssemblyProgress);
