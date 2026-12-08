import fs from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {root,validate} from './validate-content.mjs';
export async function build(){
 const d=JSON.parse(await fs.readFile(root+'content/interview-data.json','utf8'));validate(d);
 await fs.rm(root+'dist',{recursive:true,force:true});await fs.cp(root+'web',root+'dist',{recursive:true});
 const data='window.INTERVIEW_DATA='+JSON.stringify(d).replace(/</g,'\\u003c')+';';
 await fs.writeFile(root+'dist/data.js',data);
 let index=await fs.readFile(root+'web/index.html','utf8');
 let hash=createHash('sha256').update(data);
 for(const f of ['index.html','styles.css','identity.css','course.css','app.js'])hash.update(await fs.readFile(root+'web/'+f));
 const version=hash.digest('hex').slice(0,12);
 await fs.writeFile(root+'dist/index.html',index.replace(/\?v=3/g,'?v='+version));
 for(const f of ['styles.css','identity.css','course.css']){
  let css=await fs.readFile(root+'web/'+f,'utf8');
  for(const font of ['Comfortaa.ttf','Zain-Regular.ttf','Zain-Bold.ttf']){
   const encoded=(await fs.readFile(root+'web/assets/'+font)).toString('base64');
   css=css.replaceAll('assets/'+font,'data:font/ttf;base64,'+encoded);
  }
  index=index.replace(new RegExp('<link rel="stylesheet" href="'+f.replace('.','\\.')+'\\?v=3">'),'<style>'+css+'</style>');
 }
 index=index.replace('<script src="data.js?v=3"></script>','<script>'+data+'</script>');
 const app=await fs.readFile(root+'web/app.js','utf8');
 index=index.replace('<script src="app.js?v=3"></script>','<script>'+app.replace(/<\/script/gi,'<\\/script')+'</script>');
 for(const font of ['Comfortaa','Zain']){const license=await fs.readFile(root+'web/assets/'+font+'-OFL.txt');index=index.replace('assets/'+font+'-OFL.txt','data:text/plain;base64,'+license.toString('base64'));}
 const notices=await fs.readFile(root+'web/assets/FONT-LICENSES.txt','utf8');
 index+='\n<!-- Font license notices\n'+notices.replaceAll('--','—')+'\n-->\n';
 await fs.mkdir(root+'downloads',{recursive:true});await fs.writeFile(root+'downloads/Mostafa_Interview_Studio.html',index);
 return {version,questions:d.questions.length};
}
if(process.argv[1]===fileURLToPath(import.meta.url))console.log(await build());
