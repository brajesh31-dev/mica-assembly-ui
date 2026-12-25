import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,extname,join,sep} from 'node:path';
const root=resolve('.'),mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.webp':'image/webp','.md':'text/plain'};
const server=createServer(async(req,res)=>{try{let p=resolve(root,'.'+new URL(req.url,'http://localhost').pathname);if(!p.startsWith(root+sep)&&p!==root){res.writeHead(403);return res.end()}if(p.endsWith(sep)||!extname(p))p=join(p,'index.html');const b=await readFile(p);res.writeHead(200,{'content-type':mime[extname(p)]||'application/octet-stream'});res.end(b)}catch{res.writeHead(404);res.end()}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const url='http://127.0.0.1:'+server.address().port;
let browser;try{browser=await chromium.launch({headless:true});
for(const width of [930,390,320])for(const reducedMotion of ['no-preference','reduce']){
 const page=await browser.newPage({viewport:{width,height:900},reducedMotion});const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(url,{waitUntil:'networkidle'});await page.evaluate(()=>Promise.all(['mica-tool-bay','mica-assembly-progress','mica-alignment-range'].map(s=>customElements.whenDefined(s))));
 const tool=page.locator('mica-tool-bay');await tool.getByRole('radio',{name:'Grip',exact:true}).click();assert.equal(await tool.evaluate(el=>el.value),'grip');
 await tool.getByRole('radio',{name:'Grip',exact:true}).press('ArrowLeft');assert.equal(await tool.evaluate(el=>el.value),'probe');
 await tool.getByRole('button',{name:'Eject',exact:true}).click();assert.equal(await tool.evaluate(el=>el.value),'');
 const from=await tool.getByRole('radio',{name:'Brush',exact:true}).boundingBox(),dock=await tool.getByRole('button',{name:'Empty socket'}).boundingBox();
 await page.mouse.move(from.x+from.width/2,from.y+from.height/2);await page.mouse.down();await page.mouse.move(dock.x+dock.width/2,dock.y+dock.height/2,{steps:12});await page.mouse.up();assert.equal(await tool.evaluate(el=>el.value),'brush');
 await page.mouse.move(dock.x+dock.width/2,dock.y+dock.height/2);await page.mouse.down();await page.mouse.move(from.x+from.width/2,from.y+from.height/2,{steps:12});await page.mouse.up();assert.equal(await tool.evaluate(el=>el.value),'');
 const p=page.locator('mica-assembly-progress');await p.evaluate(e=>e.value=5);assert.equal(await p.getByRole('progressbar').getAttribute('aria-valuenow'),'5');await p.evaluate(e=>e.value=2);assert.equal(await p.getByRole('progressbar').getAttribute('aria-valuenow'),'2');
 const range=page.locator('mica-alignment-range');const left=range.getByRole('slider',{name:'Lower limit'});await left.press('ArrowRight');assert.deepEqual(await range.evaluate(el=>el.value),[25,78]);await left.press('End');assert.deepEqual(await range.evaluate(el=>el.value),[73,78]);await range.getByRole('button',{name:'Reset'}).click();assert.deepEqual(await range.evaluate(el=>el.value),[24,78]);
 const geometry=await page.evaluate(()=>({width:innerWidth,scroll:document.documentElement.scrollWidth,overflow:(function deep(root){return [...root.querySelectorAll('*')].flatMap(e=>[e,...(e.shadowRoot?deep(e.shadowRoot):[])])})(document).map(e=>({name:e.tagName,className:String(e.className),right:Math.round(e.getBoundingClientRect().right),left:Math.round(e.getBoundingClientRect().left),scroll:e.scrollWidth,width:e.clientWidth})).filter(e=>e.right>innerWidth+1||e.left<-1||e.scroll>e.width+2).slice(0,30)}));assert.ok(geometry.scroll<=geometry.width,JSON.stringify(geometry));assert.deepEqual(errors,[]);
 await page.goto(url+'/tool-bay/');await page.evaluate(()=>customElements.whenDefined('mica-tool-bay'));assert.equal(await page.locator('form').evaluate(f=>new FormData(f).get('tool')),'probe');await page.getByRole('radio',{name:'Brush',exact:true}).click();assert.equal(await page.locator('form').evaluate(f=>new FormData(f).get('tool')),'brush');await page.getByRole('button',{name:'Reset form'}).click();assert.equal(await page.locator('form').evaluate(f=>new FormData(f).get('tool')),'probe');
 await page.goto(url+'/alignment-range/');await page.evaluate(()=>customElements.whenDefined('mica-alignment-range'));assert.equal(await page.locator('form').evaluate(f=>new FormData(f).get('range')),'24,78');
 await page.getByRole('slider',{name:'Upper limit'}).press('Home');assert.equal(await page.locator('form').evaluate(f=>new FormData(f).get('range')),'24,29');await page.getByRole('button',{name:'Reset form'}).click();assert.equal(await page.locator('form').evaluate(f=>new FormData(f).get('range')),'24,78');
 await page.close();console.log('PASS',width,reducedMotion);
}
}finally{await browser?.close();server.close()}
