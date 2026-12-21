'use strict';
async function openLibrary(){
 const [catalog,texts]=await Promise.all([readGallery('library'),readGallery('promptlar')]);
 const {sets,images,product,plan}=catalog;
 const index=new Map(images.map(i=>[i.code,i]));
 const galleries={pSets:sets,pGallery:images.filter(x=>x.kind==='photo'),pRefs:images.filter(x=>x.kind==='ref')};
 const tab=({urunler:'pGallery',ilham:'pRefs'})[params.get('galeri')]||'pSets';
 const items=galleries[tab],body=$('pBody'),hint=$('pHint'),actions=$('versions');
 let session;
 const button=(name,action)=>{const b=document.createElement('button');b.type='button';b.textContent=name;b.onclick=action;return b};
 const picture=(path,title)=>{
  const img=document.createElement('img');img.src=path;img.alt=title;img.loading='lazy';img.decoding='async';return img
 };
 const figure=(path,title,role)=>{
  const a=document.createElement('a');a.href=path;a.target='_blank';a.rel='noopener noreferrer';
  const b=document.createElement('b');b.textContent=title;a.append(picture(path,title),b);
  if(role){const s=document.createElement('span');s.textContent=role;a.append(s)}
  return a
 };
 function init(){
  $('app').classList.add('library',tab);
  document.title='Lagoma · Prompt Library';
  $('pageTitle').textContent='Prompt Library';
  $('libraryNav').hidden=false;
  for(const [key,arr] of Object.entries(galleries)){
   const count=document.createElement('span');count.textContent=arr.length;$(key).append(count)
  }
  $(tab).setAttribute('aria-current','page');
  $('summary').textContent={
    pSets:'İki ilham görselini karşılaştır, promptu kopyala veya kendi sürümünü ekle.',
    pGallery:'Ürün fotoğraflarını incele. Metni olan kareleri Promptlu ile süz.',
    pRefs:'Stil referanslarını incele ve bir sonraki çekim için fikirlerini paylaş.'
  }[tab];
  $('wowIntro').textContent=tab==='pGallery'?'Ürün fotoğraflarındaki WOW işaretleri ortak seçkiye de girer.':'Bu bölümdeki WOW işaretleri yalnızca burada listelenir.';
  $('reviewWow').hidden=false;
  $('q').placeholder=tab==='pSets'?'Stil, set veya metin ara':'Ürün, stil veya kod ara';
  $('q').setAttribute('aria-label',$('q').placeholder);
  $('family').hidden=tab!=='pGallery';
  $('withText').hidden=tab!=='pGallery';
  $('withText').onclick=()=>{hasText=!hasText;$('withText').setAttribute('aria-pressed',String(hasText));reset()};
  $('removePrompt').onclick=()=>{if(window.confirm('Paylaştığın prompt sürümü kaldırılsın mı? Özgün metin ve diğer sürümler korunur.'))submit('')};
  $('savePrompt').onclick=()=>submit(body.value.trim());
  $('copyPrompt').onclick=async()=>{
    if(!body.value.trim())return;
    try{await navigator.clipboard.writeText(body.value);hint.textContent='Prompt kopyalandı.'}
    catch{body.focus();body.select();hint.textContent='Metin seçildi. Kopyala komutunu kullan.'}
  };
  $('resetPrompt').onclick=()=>setText(session.original,'original');
  body.oninput=()=>{renderActions();hint.textContent='Kaydedince bağlantıyı açan herkes metni görebilir.'};
  window.addEventListener('beforeunload',e=>{if(session&&(session.busy||dirty())){e.preventDefault();e.returnValue=''}});
  setInterval(()=>{if(session&&!session.busy&&!document.hidden)loadVersions(session,false)},20000);
  document.addEventListener('visibilitychange',()=>{if(session&&!session.busy&&!document.hidden)loadVersions(session,false)})
 }
 function card(el,x){
  const photo=el.querySelector('.photo');
  if(x.kind==='set'){
   const second=index.get(x.refs[1]);
   photo.append(picture(second.src,second.title));photo.classList.add('double');
   el.querySelector('.caption span').textContent=x.desc+' · 2 ilham';
  }
  if(x.text){
   const open=button('Promptu aç',()=>{zoom(x);$('promptBox').scrollIntoView({block:'start'})});
   open.className='openPrompt';photo.parentElement.append(open)
  }
 }
 const dirty=()=>!!session&&body.value!==session.start;
 function allowLeave(){
  if(session?.busy){hint.textContent='Kayıt tamamlanıyor…';return false}
  return !dirty()||window.confirm('Kaydetmediğin prompt düzenlemesini bırakmak istiyor musun?')
 }
 function renderActions(){
  const v=body.value.trim();
  $('copyPrompt').disabled=!v;
  $('savePrompt').disabled=session.busy||!session.ready||!v||v===session.original||session.edits.some(e=>e.body===v);
  $('savePrompt').textContent=session.busy?'Kaydediliyor…':session.version?'Sürümümü güncelle':'Ortak kayda ekle';
  $('resetPrompt').hidden=!session.original||body.value===session.original;
  $('removePrompt').hidden=!session.version;
  $('removePrompt').disabled=session.busy||!session.ready;
  body.readOnly=session.busy;
  for(const b of actions.children)b.setAttribute('aria-pressed',String(!dirty()&&session.selected===b.dataset.id))
 }
 function setText(value,id){
  if(session.busy||dirty()&&!window.confirm('Kaydetmediğin değişikliği bırakıp bu sürümü açmak istiyor musun?'))return;
  session.version=session.edits.find(e=>e.person===person)?.version||0;
  session.selected=id;session.start=body.value=value;body.scrollTop=0;
  hint.textContent='Özgün metin korunur. Kendi sürümünü herkes görebilir.';renderActions()
 }
 function versions(s,rows,initial){
  const own=rows.find(e=>e.person===person);
  const selected=rows.find(e=>e.person===s.selected);
  s.ready=true;s.edits=rows;
  actions.replaceChildren();
  function choice(name,value,id){
   const b=button(name,()=>setText(value,id));
   b.dataset.id=id;actions.append(b)
  }
  if(s.original)choice('Özgün metin',s.original,'original');
  for(const e of rows)choice(e.person===person?'Benim sürümüm':'Katılımcı '+e.person,e.body,e.person);
  actions.hidden=!rows.length;
  if(!dirty()){
   const next=initial?own:(!selected&&s.selected!=='original'?own:selected);
   const active=next||(!s.original?rows[0]:null);
   s.version=own?.version||0;
   if(initial||s.selected!==(active?.person||'original')||s.start!==(active?.body||s.original))
    setText(active?.body||s.original,active?.person||'original');
  }else if(initial)s.version=own?.version||0;
  renderActions()
 }
 async function loadVersions(s,initial){
  const seq=++s.seq;
  try{
   const res=await fetch(api+'prompt?code='+s.code,{cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(14000)});
   if(!res.ok)throw Error();
   const out=await res.json();
   if(session!==s||s.seq!==seq)return;
   if(out.code!==s.code||!Array.isArray(out.edits))throw Error();
   versions(s,out.edits,initial);
   if(s.failed){hint.textContent='Ortak kayıt güncellendi.';s.failed=false}
  }catch{
   if(session!==s||s.seq!==seq)return;
   s.ready=false;s.failed=true;renderActions();
   hint.textContent='Sürümler yüklenemedi. ';hint.append(button('Yeniden dene',()=>loadVersions(s,true)))
  }
 }
 async function submit(value){
  const s=session;
  if(!s||s.busy||!s.ready)return;
  s.busy=true;s.seq++;renderActions();hint.textContent='Kaydediliyor…';
  try{
   const res=await fetch(api+'prompt',{method:'POST',credentials:'omit',headers:{'Content-Type':'text/plain;charset=UTF-8'},
    body:JSON.stringify({code:s.code,token,version:s.version,body:value}),signal:AbortSignal.timeout(16000)});
   if(res.status===409){
    s.busy=false;await loadVersions(s,false);
    hint.textContent='Sürüm başka bir sekmede değişti. Metnini kopyalayıp güncel sürümü aç.';return
   }
   if(!res.ok)throw Error();
   const out=await res.json();
   if(!out.saved||out.code!==s.code)throw Error();
   s.busy=false;s.start=body.value=value||s.original;s.version=out.version;
   const rows=s.edits.filter(e=>e.person!==person);
   if(value)rows.unshift({person,version:out.version,body:value});
   versions(s,rows,true);
   hint.textContent=value?'Sürümün ortak kayda eklendi.':'Sürümün kaldırıldı.'
  }catch{hint.textContent='Kayıt doğrulanamadı. Metnin burada duruyor. Yeniden dene.'}
  finally{s.busy=false;renderActions()}
 }
 function open(x){
  const pair=$('pairView'),isSet=x.kind==='set';
  pair.hidden=!isSet;pair.replaceChildren();$('big').hidden=isSet;
  const description=$('promptDesc');description.replaceChildren();
  if(isSet){
   x.refs.forEach((id,i)=>pair.append(figure(index.get(id).src,i?'İkinci ilham':'Ana atmosfer',x.labels[i])));
   const p=document.createElement('p');p.textContent=x.summary;
   const extra=document.createElement('details'),summary=document.createElement('summary'),row=document.createElement('div'),layout=document.createElement('p');
   summary.textContent='Yerleşim ve ürün referansları';layout.textContent=x.layout;
   row.className='productRefs';row.append(figure(product,'Orijinal konsol'),figure(plan,'Ayak yerleşimi'));
   extra.append(summary,layout,row);description.append(p,extra);
  }else if(x.setId&&sets.some(t=>t.setId===x.setId)){
   const a=document.createElement('a');a.href='./?v=9&sekme=prompt&kod=P00'+x.setId;a.target='_blank';a.rel='noopener';a.textContent='Set '+x.setId+' ilhamlarını incele';description.append(a)
  }
  $('promptBox').hidden=false;
  const original=texts[x.text]||'';
  session={original,code:x.code,version:0,edits:[],start:original,selected:'original',seq:0};
  body.value=original;body.scrollTop=0;actions.replaceChildren();actions.hidden=true;
  hint.textContent='Ortak sürümler yükleniyor…';renderActions();loadVersions(session,true)
 }
 function close(){session=null;body.value='';actions.replaceChildren()}
 return {items,texts,init,card,allowLeave,open,close}
}
