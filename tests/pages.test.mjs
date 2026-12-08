import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs/promises';import vm from 'node:vm';
import {buildPages} from '../scripts/build-pages.mjs';import {root} from '../scripts/validate-content.mjs';
test('Pages entry supports repository prefix, canonical content and original runtime',async()=>{
 const {html,version}=await buildPages();assert.ok(html.includes('web/load-content.js?v='+version));assert.ok(!html.includes('src="data.js'));assert.ok(!html.includes('src="app.js'));assert.ok(html.includes('href="web/assets/Comfortaa-OFL.txt"'));
 const requests=[],scripts=[];const data=JSON.parse(await fs.readFile(root+'content/interview-data.json','utf8'));const loader=await fs.readFile(root+'web/load-content.js','utf8');
 const main={textContent:'',setAttribute(){}};const window={};
 const ctx={window,document:{currentScript:{dataset:{version}},querySelector:()=>main,createElement:()=>({}),body:{appendChild:s=>scripts.push(s)}},fetch:async url=>{requests.push(url);return {ok:true,json:async()=>data}},encodeURIComponent};
 vm.runInNewContext(loader,ctx);await new Promise(setImmediate);
 assert.equal(window.INTERVIEW_DATA,data);assert.equal(requests[0],'./content/interview-data.json?v='+version);assert.equal(scripts[0].src,'./web/app.js?v='+version);
 ctx.fetch=async()=>{throw new Error('offline')};vm.runInNewContext(loader,ctx);await new Promise(setImmediate);assert.ok(main.textContent.includes('local progress has not been deleted'));
});
