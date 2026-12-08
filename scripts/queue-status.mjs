import fs from 'node:fs';import {root} from './validate-content.mjs';
const text=fs.readFileSync(root+'study/QUESTIONS.md','utf8');
const records=text.split(/^### (?=STUDY-\d{3,})/m).slice(1).map(t=>({id:t.match(/^STUDY-\d+/)?.[0],published:/^- Status: published\s*$/mi.test(t)}));
console.log({recorded:records.length,pending:records.filter(r=>!r.published).length,published:records.filter(r=>r.published).length});
