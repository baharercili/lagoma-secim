'use strict';
// Separate import receipts preserve every original entry. No access to the visitor key in backups.
const ortak=(()=>{
 const prefix='lagoma.review3.',receipt='lagoma.migrated.2.',old='lagoma-secim:1:';
 const types={site:'yayin',cover:'kapak-secimi',banner:'banner',revision:'revize'};
 let live=false,restoring=false,initial=false,waiting=0,problem='',imported=0;
 const catalog=new Map(),conflicts=new Set();
 const retired=new Set(["L1128","L1132","L1134"]);
 let legacyReady=false;
 const dormant=code=>!legacyReady&&retired.has(code);
 // Two pre-existing covers were replaced explicitly in the old picker.
 // Never overwrite a later change. These are preconditions, not stored votes.
 const priorVersions={"44840562196534":["L8120",1],"44840565309494":["L8101",1]};
 const assetId=src=>'A:'+src.split('?')[0].split('/').pop();
 const validAsset=x=>x?.ref69&&typeof x.src==='string'&&/^https:\/\/lagoma\.com\/cdn\/shop\/files\/[^/?#]+(?:\?.*)?$/.test(x.src);
 function track(x){
  if(!validAsset(x))return;
  const code=assetId(x.src);catalog.set(code,x);return code
 }
 function value(code){
  const val=mine(code);
  if(val.choice||val.dirty||val.version)return val.choice;
  const list=others(code).filter(r=>r.choice);
  return list.some(r=>r.choice==='k')?'k':list.length?'g':''
 }
 function keptAssets(){
  return [...catalog].filter(([code])=>value(code)==='g').map(([code,x])=>({...x,time:Math.max(0,mine(code).version,...others(code).map(r=>r.updated))})).sort((a,b)=>b.time-a.time)
 }
 function show(){
  const box=$('carryStatus');if(!box)return;
  const dirty=[...records].filter(([k,x])=>!dormant(k)&&(x.dirty||x.local&&x.version>0)).length;
  const n=dirty+waiting;
  const msg=problem?problem:conflicts.size?'Çakışan seçimler yedekte korundu · '+[...conflicts].slice(0,8).join(', '):restoring?'Seçimler ortak kayda aktarılıyor…':n?'Ortak kayıt bekleyen · '+n:live?(imported?'Ortak kayda aktarıldı · '+imported:''):'';
  if(box.textContent!==msg)box.textContent=msg;
  box.hidden=!msg;
 }
 function init(){
  productCards69.registerAssets();
  try{
   initial=lagomaBackup.backup();
   if(!initial)throw Error();
   for(const [key,raw] of lagomaBackup.read()){
    if(key.startsWith(old)){
     if(dormant(key.slice(old.length)))continue;
     const row=JSON.parse(raw);if(row?.local||row?.dirty)loadRecord(key.slice(old.length))
    }else if(JSON.parse(raw)&&localStorage.getItem(receipt+key)!==raw)waiting++;
   }
  }catch{problem='Seçim yedeği alınamadı. Site verilerini temizleme.'}
  show()
 }
 function isLocal(code){return !live&&(/^(?:F\d+|L8\d{3,})$/.test(code)||!!mine(code).local)}
 function beforeRead(page){
  if(page.sharedGallery!==2)return;
  live=true;
  if(page.archiveVotes&&!legacyReady){
   legacyReady=true;
   for(const code of retired)loadRecord(code)
  }
  for(const [code,row] of records){
   if(initial&&row.local&&row.version>0)row.dirty=true
  }
  $('shareNotice').textContent='Seçimler ve kaydedilen notlar galeriyi açan herkese görünür. Mağaza kendiliğinden değişmez.';
 }
 function migrateAssets(){
  for(const [name,raw] of lagomaBackup.read()){
   if(!name.startsWith(prefix+'asset.')||localStorage.getItem(receipt+name)===raw)continue;
   const x=JSON.parse(raw),code=track(x);
   if(!code||!['k','g'].includes(x.choice))continue;
   const current=mine(code);
   if(current.version>=x.time){
    if(!current.dirty&&current.choice===x.choice)localStorage.setItem(receipt+name,raw);
    else if(!current.dirty)conflicts.add(x.code);
    continue
   }
   const row={choice:x.choice,version:x.time,note:'',dirty:true,local:true};
   records.set(code,row);
  }
 }
 function selected(type,id){
  const k=prefix+type+'.'+id;
  try{const raw=localStorage.getItem(k);return raw&&raw!==localStorage.getItem(receipt+k)?JSON.parse(raw):null}catch{return null}
 }
 const norm=m=>[m.x,m.y,m.w,m.h,m.note?.trim()];
 const equal=(type,x,y)=>type==='cover'?x.code===y.code:type==='site'?x.state===y.state&&x.requested===y.requested:type==='banner'?['eyebrow','title','body','button','href','alt','color','position'].every(k=>(x.draft?.[k]||'')===(y.draft?.[k]||''))&&!!x.draft===!!y.draft:!!x.requested===!!y.requested&&!!x.realHome===!!y.realHome&&JSON.stringify(x.marks.map(norm))===JSON.stringify(y.marks.map(norm));
 async function transfer(type,id,x){
  const endpoint=types[type],field=type==='cover'?'variant':'code';
  const v=type==='cover'?{variant:id,code:x.code}:type==='site'?{code:id,requested:!!x.requested,state:x.state}:type==='banner'?{code:id,draft:x.draft}:{code:id,action:'restore',requested:!!x.requested,realHome:!!x.realHome,marks:x.marks.map(({x,y,w,h,note})=>({x,y,w,h,note})),token};
  if(type==='banner'&&!x.draft)return true;
  // The user had already explicitly selected these two replacements.
  // Compare the precise old version. Intervening decisions must win over imports.
  const prev=type==='cover'?priorVersions[id]:null;
  const base=prev&&prev[0]===x.code?prev[1]:0;
  // A conditional request prevents overwriting shared edits, including clears.
  const opts={credentials:'omit',cache:'no-store',signal:AbortSignal.timeout(20000)};
  const r=await fetch(api+endpoint,{...opts,method:'POST',headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify({...v,version:base})});
  if(r.ok){const out=await r.json();return out[field]===id&&out.version===base+1&&equal(type,x,out)}
  if(r.status!==409)throw Error('sync');
  let after='';
  do{
   const check=await fetch(api+endpoint+(after?'?after='+encodeURIComponent(after):''),opts);
   if(!check.ok)throw Error('sync');
   const page=await check.json(),row=page.rows.find(t=>t[field]===id);
   if(row)return equal(type,x,row);
   if(!page.next||page.next<=after)break;
   after=page.next;
  }while(true);
  return false
 }
 async function run(){
  if(restoring)return;
  if(!initial){send();return}
  if(!live){show();send();return}
  if(!waiting&&![...records.values()].some(x=>x.local&&x.version>0)){show();send();return}
  restoring=true;show();
  try{
   problem='';migrateAssets();
   const actions=lagomaBackup.read().filter(([k,raw])=>k.startsWith(prefix)&&raw!=='null'&&localStorage.getItem(receipt+k)!==raw);
   waiting=actions.filter(([k])=>!k.startsWith(prefix+'asset.')).length;
   for(const [k,raw] of actions){
    const sub=k.slice(prefix.length),p=sub.indexOf('.'),type=sub.slice(0,p),id=sub.slice(p+1);
    if(!Object.hasOwn(types,type)||conflicts.has(id))continue;
    const x=JSON.parse(raw);
    try{
     if(await transfer(type,id,x)){
      if(localStorage.getItem(k)===raw){localStorage.setItem(receipt+k,raw);waiting--;imported++}
     }else conflicts.add(id)
    }catch{problem='Ortak kayda aktarım bekliyor. Seçimlerin korunuyor, yeniden denenecek.'}
   }
   if(actions.length&&!auditPage&&params.get('sekme')!=='elenenler'){
    coverPicker.sync();bannerPicker.sync();revisions.sync();if(library)album.sync()
   }
   await send();
   migrateAssets();
  }catch{problem='Aktarım tamamlanmadı. Yerel yedeğin korunuyor.'}
  finally{restoring=false;show()}
 }
 function saved(row){if(row.local)imported++;row.local=false}
 function refreshAsset(){waiting++;if(live&&!restoring)run();else show()}
 return {init,show,dormant,beforeRead,run,selected,saved,track,assetId,value,keptAssets,refreshAsset,isLocal,get live(){return live}}
})();
