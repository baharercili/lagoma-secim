'use strict';
// Use the same participant as Styling, with separate decisions for each archive frame / Instagram post.
const infVotes=(()=>{
 const api='https://lagoma-fotograf-notlari.createandgotr.chatgpt.site/api/';
 const prefix='lagoma-secim:1:', mine=new Map(), peers=new Map(), valid=new Set(), selectedIG=new Set();
 const code=p=>p.fromHome?p.code:'inf:'+(p.code||'IG-'+p.id);
 let storageOK=true,token,person,update=()=>{},since=0,lastId=0,stylingSince=0,stylingId=0,busy=false,sending=false,offline=false,failed=false;
 const hex=bytes=>Array.from(bytes,v=>v.toString(16).padStart(2,'0')).join('');
 function read(key){try{return JSON.parse(localStorage.getItem(prefix+key))}catch{storageOK=false;return null}}
 function write(key,value){try{localStorage.setItem(prefix+key,JSON.stringify(value))}catch{storageOK=false}}
 function status(){
  const n=[...mine.values()].filter(v=>v.dirty).length;
  const msg=n?(failed?'Ortak kayda ulaşmayan '+n+' seçim var. Yeniden denenecek.':'Kaydediliyor…'):offline?'Bağlantı bekleniyor. Seçimlerin bu cihazda saklanıyor.':!storageOK?'Tarayıcı kayıtları kapalı. Bu oturumun seçimlerini daha sonra değiştiremeyebilirsin.':'';
  for(const x of document.querySelectorAll('#saveInfo,.inDialogStatus')){
   x.textContent=msg;x.hidden=!msg;x.classList.toggle('error',failed||offline||!storageOK)
  }
 }
 const own=key=>mine.get(key)?.choice??(selectedIG.has(key)?'k':'');
 function state(key){
  const vals=new Set([own(key),...(peers.get(key)?.values()||[])]);
  return vals.has('k')?(vals.has('g')?'both':'k'):vals.has('g')?'g':'pending'
 }
 function paint(node){
  const key=node.dataset.inf, value=own(key),group=state(key);
  node.dataset.state=group;
  for(const b of node.querySelectorAll('button[data-choice]')){
   const picked=value===b.dataset.choice;
   b.setAttribute('aria-pressed',String(picked));
   if(key.startsWith('inf:T-')){
    const wait=mine.get(key)?.dirty,added=group==='k';
    b.textContent=wait?(failed?'Kaydedilemedi · Tekrar dene':'Kaydediliyor…'):added?'✓ Eklendi · Takım listesi':'Takım olarak aç · Ekle';
    b.disabled=!!(wait&&!failed||added&&!picked);
    b.title=wait?'Ortak kayıt bekleniyor':added?(picked?'Takım açma isteğimi geri al':'Takım açma listesine eklendi'):'Bu sahneyi takım açma listesine ekle';
    b.setAttribute('aria-pressed',String(added&&!wait))
   }else if(node.classList.contains('siteControl')){
    b.textContent=picked?'✓ Siteye eklensin':'Siteye eklensin';
    b.title=picked?'Ekleme isteğimi geri al':'Yayın listesine ekle'
   }else b.title=picked?'Seçimimi kaldır':b.textContent
  }
  const other=node.querySelector('.otherVotes');
  if(other){other.textContent=group==='both'?'Çakışan kararlar':!value&&group!=='pending'?'Ortak seçim · '+(group==='k'?'Kalsın':'Gitsin'):'';
   if(key.startsWith('inf:T-'))other.textContent='';
   if(node.classList.contains('siteControl')&&other.textContent)other.textContent='Ortak seçim · Eklensin';other.hidden=!other.textContent}
 }
 function repaint(){document.querySelectorAll('[data-inf]').forEach(paint);status();update()}
 function choose(key,choice){
  if(!valid.has(key))return;
  const prev=mine.get(key);
  const row={...prev,choice:own(key)===choice?'':choice,version:Math.max(Date.now(),(prev?.version||0)+1),dirty:true};
  mine.set(key,row);write(key,row);repaint();send()
 }
 function siteControl(p){
  const key=code(p),block=document.createElement('div');
  block.dataset.inf=key;block.className='siteControl';
  const b=document.createElement('button');b.type='button';b.dataset.choice='k';b.textContent='Siteye eklensin';
  b.onclick=()=>{if(key.startsWith('inf:T-')&&mine.get(key)?.dirty){send();return}choose(key,'k')};block.append(b);
  const s=document.createElement('small');s.className='otherVotes';block.append(s);
  paint(block);return block
 }
 function controls(p){
  const key=code(p),block=document.createElement('div');
  block.className='infChoice';block.dataset.inf=key;block.setAttribute('role','group');
  block.setAttribute('aria-label',(p.code||'Instagram · '+p.id)+' için seçim');
  for(const [value,title] of [['k','✓ Kalsın'],['g','× Gitsin']]){
   const b=document.createElement('button');b.type='button';b.textContent=title;b.dataset.choice=value;
   b.onclick=()=>choose(key,value);block.append(b)
  }
  if(p.realHome!==false){
   const home=document.createElement('span');home.className='homeChecked';home.textContent='✓ Gerçek ev';home.setAttribute('role','checkbox');home.setAttribute('aria-checked','true');home.setAttribute('aria-readonly','true');block.append(home)
  }
  const s=document.createElement('small');s.className='otherVotes';block.append(s);
  paint(block);return block
 }
 async function send(){
  if(sending||!person)return;
  sending=true;
  try{
   for(;;){
    const batch=[...mine].filter(([,r])=>r.dirty).slice(0,4);
    if(!batch.length)break;
    const result=await Promise.allSettled(batch.map(async([key,row])=>{
     const {version,choice}=row;
     const r=await fetch(api+'secim',{method:'POST',headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify({token,choice,version,code:key,note:row.note||''}),credentials:'omit',keepalive:true,signal:AbortSignal.timeout(15000)});
     if(!r.ok)throw Error();
     const data=await r.json();
     if(!data.saved||data.code!==key||data.version!==version)throw Error();
     if(mine.get(key)===row){row.dirty=false;if(!(read(key)?.version>version))write(key,row)}
    }));
    if(result.some(r=>r.status==='rejected'))throw Error()
   }
   failed=false
  }catch{failed=true}finally{sending=false;status();if([...valid].some(k=>k.startsWith('inf:T-')))repaint()}
 }
 async function refresh(){
  if(busy||document.hidden||!person)return;
  busy=true;let changed=false;
  try{
   for(const secondary of [false,true]){
   if(secondary&&![...valid].some(k=>!k.startsWith('inf:')))continue;
   let more=true;
   while(more){
    const r=await fetch(api+'ortak?'+(secondary?'':'scope=influencer&')+'since='+(secondary?stylingSince:since)+'&id='+(secondary?stylingId:lastId),{credentials:'omit',cache:'no-store',signal:AbortSignal.timeout(15000)});
    if(!r.ok)throw Error();
    const page=await r.json();
    for(const row of page.rows){
     const key=row.code;if(secondary){stylingSince=row.updated;stylingId=row.id}else{since=row.updated;lastId=row.id}
     if(!valid.has(key))continue;
     if(row.person===person){
      const local=mine.get(key);
      if(!local||row.version>local.version){
       const v={choice:row.choice,version:row.version,dirty:false,...(secondary?{note:row.note||'',wow:!!row.wow}:{})};
       mine.set(key,v);write(key,v);changed=true
      }
     }else{
      if(!peers.has(key))peers.set(key,new Map());
      const m=peers.get(key);
      if(row.choice)m.set(row.person,row.choice);else m.delete(row.person);
      changed=true
     }
    }
    more=page.more&&page.rows.length>0
   }
   }
   offline=false
  }catch{offline=true}finally{busy=false;if(changed)repaint();else status()}
 }
 async function init(groups,onChange){
  update=onChange;
  token=read('visitor');
  if(typeof token!=='string'||!/^[a-f0-9]{64}$/.test(token)){
   token=hex(crypto.getRandomValues(new Uint8Array(32)));write('visitor',token)
  }
  for(const g of groups)for(const p of [...g.photos,...g.posts]){
   const key=code(p),v=read(key);valid.add(key);if(p.selectedIG)selectedIG.add(key);
   if(v&&['','k','g'].includes(v.choice)&&Number.isSafeInteger(v.version))mine.set(key,v)
  }
  person=hex(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(token)))).slice(0,7).toUpperCase();
  function retry(){if(!document.hidden){refresh();send()}}
  window.addEventListener('storage',e=>{
   const key=e.key?.slice(prefix.length);if(!e.key?.startsWith(prefix)||!valid.has(key))return;
   const row=read(key);if(row&&row.version>=(mine.get(key)?.version||0)){mine.set(key,row);repaint()}
  });
  window.addEventListener('online',retry);document.addEventListener('visibilitychange',retry);
  setInterval(retry,25000);retry()
 }
 async function returnHome(p){
  if(!p.fromHome||!token)return false;
  const r=await fetch(api+'revize',{method:'POST',headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify({token,action:'home',realHome:false,code:p.code,version:p.version}),credentials:'omit'});
  return r.ok&&(await r.json()).realHome===false
 }
 return {init,siteControl,controls,code,paint,status,returnHome,matches:(p,s)=>!s||state(code(p))===s}
})();
