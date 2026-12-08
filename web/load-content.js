'use strict';
(() => {
 const version=document.currentScript.dataset.version;
 const fail=()=>{
  const main=document.querySelector('main');
  main.textContent='تعذّر تحميل المحتوى. راجع الاتصال وحدّث الصفحة. ملاحظاتك المحفوظة في المتصفح لم يتم حذفها. / Content could not load. Check your connection and reload; local progress has not been deleted.';
  main.setAttribute('role','alert');
 };
 fetch('./content/interview-data.json?v='+encodeURIComponent(version))
  .then(response=>{if(!response.ok)throw new Error('Content unavailable');return response.json();})
  .then(data=>{
   if(!Array.isArray(data.questions)||!data.questions.length)throw new Error('Invalid content');
   window.INTERVIEW_DATA=data;
   const script=document.createElement('script');
   script.src='./web/app.js?v='+encodeURIComponent(version);
   script.onerror=fail;
   document.body.appendChild(script);
  }).catch(fail);
})();
