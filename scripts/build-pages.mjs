import fs from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {root,validate} from './validate-content.mjs';
export async function buildPages(){
 const raw=await fs.readFile(root+'content/interview-data.json','utf8');validate(JSON.parse(raw));
 const hash=createHash('sha256').update(raw);
 for(const f of ['index.html','app.js','styles.css','identity.css','course.css','load-content.js'])hash.update(await fs.readFile(root+'web/'+f));
 const version=hash.digest('hex').slice(0,12);
 let html=await fs.readFile(root+'web/index.html','utf8');
 html=html.replace('<meta name="viewport"','<meta name="robots" content="noindex, nofollow">\n  <meta name="viewport"');
 html=html.replace(/href="(styles|identity|course)\.css\?v=3"/g,(_,f)=>`href="web/${f}.css?v=${version}"`);
 html=html.replaceAll('href="assets/','href="web/assets/');
 html=html.replace('  <script src="data.js?v=3"></script>\n  <script src="app.js?v=3"></script>',`  <script src="web/load-content.js?v=${version}" data-version="${version}"></script>`);
 html=html.replace('</main>','<noscript>فعّل JavaScript لعرض الأسئلة وحفظ تقدمك. Enable JavaScript to study and save progress.</noscript></main>');
 await fs.writeFile(root+'index.html',html);await fs.writeFile(root+'.nojekyll','');
 console.log({pagesEntry:'index.html',version,questions:JSON.parse(raw).questions.length});
 return {version,html};
}
if(process.argv[1]===fileURLToPath(import.meta.url))await buildPages();
