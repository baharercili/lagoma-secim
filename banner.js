'use strict';
const bannerPicker=(()=>{
 const rows=new Map(),busy=new Set(),previous=new Map();
 let ready=false,loading=false,error='';
 const live=new Map('L2220 L3210 L2813 L8147 L2307 L2337 L2424 L2317 L1879 L2269 L2347 L2102 L1929 L1867 L2475 L1844 L2168 L2313 L8120 L2376 L2340 L1858 L2367 L2053 L2280 L1849 L2192 L2349 L2421 L2144'.split(' ').map((code,i)=>[code,String(i+1)]));
 const key=x=>x.copy||x.code;
 const blank=code=>({eyebrow:'',title:'',body:'',button:'',href:'',alt:'',color:'#285544',position:live.get(code)||''});
 const read=code=>rows.get(code)||ortak.selected('banner',code)||(live.has(code)?{code,draft:blank(code),version:0}:null);
 const selected=x=>!!read(key(x))?.draft;
 const rank=x=>Number(read(key(x))?.draft?.position)||Infinity;
 const list=items=>items.filter(selected).sort((a,b)=>rank(a)-rank(b));
 function apply(row){
  if(!row.code||!Number.isSafeInteger(row.version))throw Error();
  if((rows.get(row.code)?.version||0)>=row.version)return false;
  rows.set(row.code,row);return true
 }
 function render(){
  $('localGallery')?.refreshSelection?.();const alert=$('bannerWarning');
  alert.replaceChildren();
  if(error){
   const retry=document.createElement('button');
   retry.textContent='Yeniden dene';retry.onclick=sync;
   alert.append(error+' ',retry)
  }
  if(!synced)return;
  draw();
  if(dlg.open&&current){
   const old=dlg.querySelector('.makeBanner');
   if(old)old.replaceWith(button(current));
   $('pos').textContent=view.includes(current)?(view.indexOf(current)+1)+' / '+view.length:'—'
  }
 }
 async function sync(){
  if(!coverPicker.active()||loading||document.hidden||!data.length)return;
  loading=true;
  let changed=!ready||!!error;
  try{
   const r=await fetch(api+'banner'+(auditPage?'?gallery=dekupe':''),{cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(14000)});
   if(!r.ok)throw Error();
   for(const row of (await r.json()).rows)changed=apply(row)||changed;
   ready=true;error=''
  }catch{changed=!error;error='Banner seçimleri alınamadı.'}
  finally{loading=false;if(changed)render()}
 }

 async function post(code,draft,version){
  const r=await fetch(api+'banner',{method:'POST',credentials:'omit',headers:{'Content-Type':'text/plain;charset=UTF-8'},
   body:JSON.stringify({code,draft,version}),signal:AbortSignal.timeout(15000)});
  if(r.status===409){await sync();throw Error('conflict')}
  if(!r.ok)throw Error();
  const row=await r.json();
  if(row.code!==code||row.version!==version+1||!!row.draft!==!!draft)throw Error();
  apply(row);return row.version
 }
 async function toggle(x,b){
  const code=key(x),old=read(code),local=lgCollection.localCode(code);
  if(busy.has(code)||!local&&!ready)return;
  const draft=old?.draft?null:previous.get(code)||blank(code);
  let version=old?.version||0;
  if(old?.draft)previous.set(code,old.draft);
  busy.add(code);b.disabled=true;b.setAttribute('aria-busy','true');
  try{
   if(local){
    if(!cardReview.set('banner',code,{code,version:version+1,draft}))throw Error()
   }else{
    // A live store photo may have no editable row yet. Register it before clearing it.
    if(!draft&&!version)version=await post(code,old.draft,0);
    await post(code,draft,version)
   }
   error=''
  }catch(e){
   error=e.message==='conflict'?'Banner seçimi başka bir cihazda değişti. Güncel durumu kontrol et.':'Banner seçimi kaydedilemedi.';
   mobile.tell(error)
  }finally{busy.delete(code);render()}
 }
 function button(x){
  const b=document.createElement('button'),code=key(x),on=selected(x);
  b.type='button';b.className='makeBanner';
  b.textContent=on?'✓ Banner':'Banner';
  b.disabled=busy.has(code)||!ready&&!lgCollection.localCode(code);
  b.setAttribute('aria-pressed',String(on));
  b.title=on?'Banner seçimini kaldır':'Banner olarak işaretle';
  b.setAttribute('aria-label',x.code+' · '+b.title);
  b.onclick=()=>toggle(x,b);
  return b
 }
 function actions(x){
  const el=document.createElement('div');el.className='editorialActions';
  el.append(coverPicker.button(x),button(x));return el
 }
 return {ready:()=>ready,selected,list,button,sync,actions}
})();
