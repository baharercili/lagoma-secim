'use strict';
const lagomaBackup=(()=>{
 const allowed=/^(?:lagoma-secim:1:[LPGF]\d{4,7}|lagoma\.review3\.(?:asset|banner|site|revision|cover)\..+)$/;
 function read(){
  const result=[];
  for(let i=0;i<localStorage.length;i++){
   const name=localStorage.key(i);
   if(!name||!allowed.test(name))continue;
   const raw=localStorage.getItem(name);
   if(raw!==null)result.push([name,raw]);
  }
  return result.sort(([a],[b])=>a.localeCompare(b));
 }
 function snapshot(){
  const entries=read();
  return {format:'lagoma-secim-1',created:new Date().toISOString(),entries};
 }
 function backup(name='lagoma.migration.initial.1'){
  if(localStorage.getItem(name))return true;
  const raw=JSON.stringify(snapshot());
  localStorage.setItem(name,raw);
  return localStorage.getItem(name)===raw
 }
 function download(){
  try{
   const snap=snapshot();
   const counts={local:0,assets:0,actions:0,shared:0};
   for(const [k,value] of snap.entries){
    const v=JSON.parse(value);
    if(k.startsWith('lagoma-secim:1:'))counts[v?.local||v?.dirty?'local':'shared']++;
    else if(k.startsWith('lagoma.review3.asset.'))counts.assets++;
    else if(v)counts.actions++;
   }
   const payload={...snap,counts,person:typeof person==='string'?person:'',initial:JSON.parse(localStorage.getItem('lagoma.migration.initial.1')||'null')};
   const url=URL.createObjectURL(new Blob([JSON.stringify(payload)],{type:'application/json'}));
   const a=document.createElement('a');a.href=url;a.download='Lagoma-Secim-Yedegi-'+snap.created.replace(/\D/g,'').slice(0,14)+'.json';
   document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
   document.getElementById('backupInfo').textContent='Yedek hazır · '+snap.entries.length+' kayıt';
  }catch{document.getElementById('backupInfo').textContent='Yedek alınamadı. Site verilerini temizleme.'}
 }
 document.getElementById('exportChoices').onclick=download;
 return {read,backup}
})();
