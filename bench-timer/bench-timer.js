const art=n=>new URL('./art/'+n+'.webp',import.meta.url).href;
export class MicaBenchTimer extends HTMLElement{
 #duration=60;#remaining=60000;#deadline=0;#clock=0;#running=false;
 constructor(){super();this.attachShadow({mode:'open'});this.shadowRoot.innerHTML=`<link rel="stylesheet" href="${new URL('./bench-timer.css',import.meta.url)}"><div class="clock"><img src="${art('clock')}" alt=""><img class="hand" src="${art('hand')}" alt=""><output role="timer" aria-live="off"></output><div class="controls"><img src="${art('control')}" alt=""><button type="button" class="start">Start</button><button type="button" class="reset">Reset</button></div></div><div class="duration"><label>Seconds <input type="number" min="5" max="600" step="1" value="60"></label><span role="status"></span></div>`;let s=this.shadowRoot;s.querySelector('input').addEventListener('change',e=>{this.duration=e.target.valueAsNumber});s.querySelector('.start').addEventListener('click',()=>this.#running?this.pause():this.start());s.querySelector('.reset').addEventListener('click',()=>this.reset())}
 connectedCallback(){this.#paint()}disconnectedCallback(){this.pause()}
 get duration(){return this.#duration}set duration(v){if(!Number.isFinite(Number(v))){this.#paint();return;}this.#duration=Math.max(5,Math.min(600,Math.round(Number(v))));this.reset()}
 get remaining(){return Math.ceil(this.#remaining/1000)}get running(){return this.#running}
 start(){if(this.#running)return;if(this.#remaining===0)this.#remaining=this.#duration*1000;this.#deadline=performance.now()+this.#remaining;this.#running=true;this.#clock=setInterval(()=>this.#tick(),100);this.#paint()}
 pause(){if(!this.#running)return;this.#tick();clearInterval(this.#clock);this.#running=false;this.#paint()}
 reset(){clearInterval(this.#clock);this.#running=false;this.#remaining=this.#duration*1000;this.#paint()}
 #tick(){this.#remaining=Math.max(0,this.#deadline-performance.now());if(this.#remaining===0){clearInterval(this.#clock);this.#running=false;this.dispatchEvent(new Event('complete',{bubbles:true,composed:true}))}this.#paint()}
 #paint(){let s=this.shadowRoot,n=this.remaining;s.querySelector('input').value=String(this.duration);s.querySelector('input').disabled=this.running;s.querySelector('output').textContent=String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');s.querySelector('.clock').style.setProperty('--angle',((1-this.#remaining/(this.duration*1000))*360-90)+'deg');s.querySelector('.start').textContent=this.running?'Pause':n>0&&n<this.duration?'Resume':'Start';s.querySelector('[role=status]').textContent=this.running?'Running':n===0?'Time complete':n===this.duration?'Ready':'Paused'}
}
if(!customElements.get('mica-bench-timer'))customElements.define('mica-bench-timer',MicaBenchTimer)
