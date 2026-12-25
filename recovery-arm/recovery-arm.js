const art=n=>new URL('./art/'+n+'.webp',import.meta.url).href;
export class MicaRecoveryArm extends HTMLElement{
 #value='Ready';#history=[];#audio;
 constructor(){super();this.attachShadow({mode:'open'});this.shadowRoot.innerHTML=`<link rel="stylesheet" href="${new URL('./recovery-arm.css',import.meta.url)}"><div class="recovery"><div class="station"><img class="robot" src="${art('robot')}" alt=""><img class="tray" src="${art('cradle')}" alt=""><button type="button" class="undo" aria-label="Undo last placement"><img class="cube" src="${art('module')}" alt=""></button></div><div class="state"><output aria-live="polite"></output><button class="plain" type="button">Undo</button></div><p>Tap the actual held module or Undo to recover the previous application value.</p></div>`;for(let b of this.shadowRoot.querySelectorAll('button'))b.addEventListener('click',()=>this.undo(true))}
 connectedCallback(){this.#paint()}
 get value(){return this.#value}set value(v){this.#value=String(v);this.#history=[];this.#paint()}
 get canUndo(){return this.#history.length>0}
 record(v){const next=String(v);if(next===this.#value)return;this.#history.push(this.#value);this.#value=next;this.#paint()}
 undo(user=false){if(!this.canUndo)return false;this.#value=this.#history.pop();this.#paint();if(user){this.#sound();this.dispatchEvent(new CustomEvent('change',{bubbles:true,composed:true,detail:{value:this.#value,operation:'undo'}}))}return true}
 #paint(){const s=this.shadowRoot;if(!s)return;s.querySelector('.recovery').dataset.placed=String(this.canUndo);s.querySelectorAll('button').forEach(b=>b.disabled=!this.canUndo);s.querySelector('output').textContent=this.#value+' · '+this.#history.length+' recoverable'}
 #sound(){if(!this.hasAttribute('sound'))return;try{this.#audio ||=new AudioContext();const a=this.#audio;a.resume().then(()=>{let o=a.createOscillator(),g=a.createGain(),t=a.currentTime;o.type='triangle';o.frequency.setValueAtTime(380,t);o.frequency.exponentialRampToValueAtTime(170,t+.08);g.gain.setValueAtTime(.04,t);g.gain.exponentialRampToValueAtTime(.0001,t+.12);o.connect(g).connect(a.destination);o.start(t);o.stop(t+.13)}).catch(()=>{})}catch{}}
}
if(!customElements.get('mica-recovery-arm'))customElements.define('mica-recovery-arm',MicaRecoveryArm);
