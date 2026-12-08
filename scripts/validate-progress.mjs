import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
import {root} from './validate-content.mjs';
export function validateProgress(d,ids){
 const fail=m=>{throw new Error(m)};
 if(d.app!=='mostafa-interview-studio'||d.version!==1)fail('Incompatible progress format');
 if(!d.entries||typeof d.entries!=='object'||Array.isArray(d.entries)||!d.tasks||typeof d.tasks!=='object'||Array.isArray(d.tasks))fail('Invalid progress maps');
 const date=x=>typeof x==='string'&&Number.isFinite(Date.parse(x));
 for(const [id,e] of Object.entries(d.entries))if(!ids.has(id)||!Number.isInteger(e.score)||e.score<0||e.score>3||typeof e.note!=='string'||e.note.length>20000||typeof e.saved!=='boolean'||!date(e.updatedAt))fail('Invalid lesson entry '+id);
 for(const [id,t] of Object.entries(d.tasks))if(!/^day[1-6]-\d+$/.test(id)||typeof t.done!=='boolean'||!date(t.updatedAt))fail('Invalid task '+id);
 if(d.lastId!=null&&!ids.has(d.lastId))fail('Unknown resume lesson');
 return {entries:Object.keys(d.entries).length,tasks:Object.keys(d.tasks).length};
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
 const p=process.argv[2];if(!p)throw new Error('Pass a progress JSON path');if(fs.statSync(p).size>20*1024*1024)throw new Error('Progress file exceeds 20 MB');
 const ids=new Set(JSON.parse(fs.readFileSync(root+'content/interview-data.json')).questions.map(q=>q.id));console.log(validateProgress(JSON.parse(fs.readFileSync(p)),ids));
}
