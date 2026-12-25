const asset = name => new URL('./art/'+name+'.webp', import.meta.url).href;
const tools = ['brush','probe','grip'];
const title = s => s[0].toUpperCase()+s.slice(1);
export class MicaToolBay extends HTMLElement {
  static formAssociated = true;
  static observedAttributes = ['value','disabled','sound'];
  #value=''; #internals; #drag=null; #animation=null; #skipClick=false; #audio;
  constructor(){
    super();
    this.#internals=this.attachInternals();
    this.attachShadow({mode:'open'});
    this.shadowRoot.innerHTML=`<link rel="stylesheet" href="${new URL('./tool-bay.css',import.meta.url)}">
      <div class="bay" aria-label="Tool bay">
        <div class="scene"><img class="robot" src="${asset('robot')}" alt="">
          <button type="button" class="socket" aria-label="Eject selected tool"><img alt="" class="mounted"></button>
          <div class="tool-list" role="radiogroup" aria-label="Select robot tool">${tools.map(t=>`<button type="button" role="radio" aria-checked="false" data-tool="${t}"><span class="well"><img src="${asset(t)}" alt=""></span><span>${title(t)}</span></button>`).join('')}</div>
          <img class="ghost" alt="" hidden>
        </div>
        <div class="readout"><output aria-live="polite"></output><button class="eject" type="button">Eject</button></div>
        <p class="hint">Tap a tool or drag it to the socket. Arrow keys choose a tool.</p>
      </div>`;
    const s=this.shadowRoot;
    s.querySelector('.tool-list').addEventListener('click',e=>{
      const b=e.target.closest('[data-tool]');if(!b||this.#skipClick)return;this.#set(b.dataset.tool,true);
    });
    s.querySelector('.tool-list').addEventListener('keydown',e=>{
      const b=e.target.closest('[data-tool]');if(!b)return;
      const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];
      if(d===undefined&&e.key!=='Home'&&e.key!=='End')return;
      e.preventDefault();const idx=e.key==='Home'?0:e.key==='End'?2:(tools.indexOf(b.dataset.tool)+d+3)%3;
      const next=s.querySelectorAll('[data-tool]')[idx];next.focus();this.#set(next.dataset.tool,true);
    });
    s.querySelector('.eject').addEventListener('click',()=>this.#set('',true));
    s.querySelector('.socket').addEventListener('click',()=>{if(!this.#skipClick)this.#set('',true)});
    const scene=s.querySelector('.scene');
    scene.addEventListener('pointerdown',e=>this.#start(e));
    scene.addEventListener('pointermove',e=>this.#move(e));
    scene.addEventListener('pointerup',e=>this.#end(e,false));
    scene.addEventListener('pointercancel',e=>this.#end(e,true));
    scene.addEventListener('lostpointercapture',e=>this.#end(e,true));
    scene.addEventListener('keydown',e=>{if(e.key==='Escape'&&this.#drag){e.preventDefault();this.#end({pointerId:this.#drag.id},true)}});
  }
  connectedCallback(){this.#set(this.getAttribute('value')||'',false)}
  attributeChangedCallback(name){if(name==='value')this.#set(this.getAttribute('value')||'',false);else this.#paint()}
  get value(){return this.#value} set value(v){this.#set(v,false)}
  get disabled(){return this.hasAttribute('disabled')||this.matches(':disabled')} set disabled(v){this.toggleAttribute('disabled',Boolean(v))}
  formDisabledCallback(disabled){if(disabled&&this.#drag)this.#end({pointerId:this.#drag.id},true);this.#paint()}
  formResetCallback(){this.#set(this.getAttribute('value')||'',false)}
  formStateRestoreCallback(state){this.#set(state||'',false)}
  #set(v,user){v=tools.includes(v)?v:'';if(user&&this.disabled)return;const old=this.#value;if(v===old){this.#paint();return}
    const s=this.shadowRoot,m=s.querySelector('.mounted'),source=v?s.querySelector('[data-tool="'+v+'"] .well'):s.querySelector('[data-tool="'+old+'"] .well');
    const start=(v?source:m).getBoundingClientRect();this.#value=v;this.#paint();
    this.#animation?.cancel();this.#animation=null;
    if(user&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
      let target=v?m:source;const end=target.getBoundingClientRect();
      if(v){this.#animation=m.animate([{transform:`translate(${start.x+start.width/2-end.x-end.width/2}px,${start.y+start.height/2-end.y-end.height/2}px) rotate(0deg) scale(.75)`},{transform:'translate(0,0) rotate(90deg) scale(1.06)',offset:.84},{transform:'rotate(90deg)'}],{duration:510,easing:'cubic-bezier(.2,.7,.2,1)'})}
      else if(source){this.#animation=source.querySelector('img').animate([{transform:`translate(${start.x+start.width/2-end.x-end.width/2}px,${start.y+start.height/2-end.y-end.height/2}px) rotate(90deg)`},{transform:'translate(0,0) rotate(0deg)'}],{duration:390,easing:'cubic-bezier(.2,.7,.2,1)'})}
    }
    if(user){this.#clickSound();for(const type of ['input','change'])this.dispatchEvent(new Event(type,{bubbles:true,composed:true}))}
  }
  #paint(){const s=this.shadowRoot;if(!s)return;this.#internals.setFormValue(this.#value||null,this.#value);
    const btns=[...s.querySelectorAll('[data-tool]')];btns.forEach((b,i)=>{const selected=b.dataset.tool===this.#value;b.setAttribute('aria-checked',String(selected));b.tabIndex=selected||(!this.#value&&i===0)?0:-1;b.disabled=this.disabled});
    const m=s.querySelector('.mounted'),socket=s.querySelector('.socket');m.hidden=!this.#value;if(this.#value)m.src=asset(this.#value);socket.disabled=this.disabled||!this.#value;socket.setAttribute('aria-label',this.#value?'Eject '+title(this.#value):'Empty socket');
    const out=s.querySelector('output');out.textContent=this.#value?title(this.#value)+' selected':'Socket available';s.querySelector('.eject').disabled=this.disabled||!this.#value;
    s.querySelector('.bay').dataset.active=String(Boolean(this.#value));
  }
  #start(e){if(this.disabled||e.button!==0||!e.isPrimary)return;const b=e.target.closest('[data-tool]'),socket=e.target.closest('.socket');if(!b&&!(socket&&this.#value))return;
    const scene=this.shadowRoot.querySelector('.scene');this.#drag={id:e.pointerId,x:e.clientX,y:e.clientY,tool:b?b.dataset.tool:this.#value,fromSocket:!!socket,moved:false};
  }
  #move(e){const d=this.#drag;if(!d||d.id!==e.pointerId)return;if(!d.moved&&Math.hypot(e.clientX-d.x,e.clientY-d.y)<7)return;d.moved=true;const scene=this.shadowRoot.querySelector('.scene');if(!scene.hasPointerCapture(e.pointerId))scene.setPointerCapture(e.pointerId);const g=scene.querySelector('.ghost'),r=scene.getBoundingClientRect();g.src=asset(d.tool);g.hidden=false;g.style.left=(e.clientX-r.x)+'px';g.style.top=(e.clientY-r.y)+'px';scene.dataset.dragging='true';
  }
  #end(e,cancel){const d=this.#drag;if(!d||d.id!==e.pointerId)return;this.#drag=null;const scene=this.shadowRoot.querySelector('.scene');scene.querySelector('.ghost').hidden=true;delete scene.dataset.dragging;if(scene.hasPointerCapture(d.id))scene.releasePointerCapture(d.id);
    if(d.moved){this.#skipClick=true;setTimeout(()=>{this.#skipClick=false},0);if(!cancel){const r=scene.querySelector('.socket').getBoundingClientRect(),tray=scene.querySelector('.tool-list').getBoundingClientRect();
      const inside=rect=>e.clientX>=rect.left&&e.clientX<=rect.right&&e.clientY>=rect.top&&e.clientY<=rect.bottom;
      if(!d.fromSocket&&inside(r))this.#set(d.tool,true);else if(d.fromSocket&&inside(tray))this.#set('',true)
    }}
  }
  #clickSound(){if(!this.hasAttribute('sound'))return;try{this.#audio ||= new AudioContext();const a=this.#audio;a.resume().then(()=>{const now=a.currentTime,o=a.createOscillator(),g=a.createGain();o.type='triangle';o.frequency.setValueAtTime(670,now);o.frequency.exponentialRampToValueAtTime(135,now+.055);g.gain.setValueAtTime(.045,now);g.gain.exponentialRampToValueAtTime(.0001,now+.08);o.connect(g).connect(a.destination);o.start(now);o.stop(now+.085)}).catch(()=>{})}catch{}}
}
if(!customElements.get('mica-tool-bay'))customElements.define('mica-tool-bay',MicaToolBay);
