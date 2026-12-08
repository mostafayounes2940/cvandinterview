import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
export const root=fileURLToPath(new URL('../',import.meta.url));
export function validate(d,baseline=JSON.parse(fs.readFileSync(root+'docs/IMPORT_BASELINE.json'))){
 const fail=m=>{throw new Error(m)};
 const unique=(a,label)=>{const ids=a.map(x=>x.id);if(new Set(ids).size!==ids.length)fail('Duplicate '+label);return new Map(a.map(x=>[x.id,x]));};
 const qs=unique(d.questions,'question'), ss=unique(d.sources,'source'),cs=unique(d.chapters,'chapter');
 for(const id of baseline.originalLessonIds)if(!qs.has(id))fail('Lost baseline lesson '+id);
 const refs=a=>{if(!Array.isArray(a))fail('Missing source references');for(const id of a)if(!ss.has(id))fail('Unknown source '+id)};
 for(const s of d.sources)if(!/^https:\/\//.test(s.url))fail('Invalid source URL '+s.id);
 const seen=new Set();
 for(const c of d.chapters)for(const id of c.questionIds){const q=qs.get(id);if(!q||q.chapter!==c.id||q.category!==c.category||seen.has(id))fail('Chapter mismatch '+id);seen.add(id)}
 for(const q of d.questions){
  if(!q.id||!q.qAr||!q.qEn||!seen.has(q.id)||!cs.has(q.chapter))fail('Incomplete lesson '+q.id);
  if(!['core','advanced'].includes(q.priority)||!['online','reference','cv'].includes(q.origin)||q.day<1||q.day>6)fail('Invalid metadata '+q.id);
  refs(q.sourceIds);if(q.onlineQuestionSourceId)refs([q.onlineQuestionSourceId]);
  if(q.origin==='online'&&!q.onlineQuestionSourceId)fail('Missing online provenance '+q.id);
  for(const lang of ['ar','en']){const a=q[lang];if(!a?.answer?.trim()||typeof a.example!=='string'||!a.explanation?.length)fail('Missing answer '+q.id);
   if(a.followupAnswers?.length<4||a.followups?.length!==a.followupAnswers?.length)fail('Incomplete follow-ups '+q.id);
   a.followupAnswers.forEach((f,i)=>{if(!f.answer?.trim()||!f.question?.trim()||f.question!==a.followups[i])fail('Follow-up mismatch '+q.id);refs(f.sourceIds)});
  }
  if(q.ar.followupAnswers.length!==q.en.followupAnswers.length)fail('Bilingual count mismatch '+q.id);
  for(const f of q.facts||[]){if(!['physical','code','manufacturer','training','rule_of_thumb','provider','standard','guidance'].includes(f.basis))fail('Invalid fact basis '+q.id);refs(f.sourceIds);for(const l of ['ar','en'])if(!f[l]?.item||!f[l]?.value||!f[l]?.conditions)fail('Missing fact conditions '+q.id)}
 }
 return {questions:qs.size,followups:d.questions.reduce((n,q)=>n+q.ar.followupAnswers.length,0),chapters:cs.size,sources:ss.size};
}
if(process.argv[1]===fileURLToPath(import.meta.url))console.log(validate(JSON.parse(fs.readFileSync(root+'content/interview-data.json'))));
