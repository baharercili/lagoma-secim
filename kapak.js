'use strict';
// Shared product cover choices. Never publish a selection to the shop here.
const coverPicker=(()=>{
 const rows=new Map(), options=new Map(), chosen=new Map();
 const byCode=new Map(), defaults=new Map();
 let products=[],loading=false,saving=false,error='',pending;
 const active=()=>!inspiration&&!auditPage&&params.get('sekme')!=='eksik';
 const key=x=>x.copy||x.code;
 const multiple=x=>/^\d+ (üründe|seçenekte)/.test(x.desc||'');
 const picked=x=>chosen.get(key(x));
 const selected=x=>!!picked(x);
 const eligible=x=>active()&&x.kind!=='ref'&&/^[LG]\d{4}$/.test(x.code);
 const label=id=>{const t=options.get(id);return t?t.name+' · '+t.label:''};
 function index(catalog){
  // Mirror the styling gallery's finish names. Variant IDs stay as listed by the shop.
  products=catalog.map(p=>({...p,options:Object.fromEntries(
   Object.entries(p.options).map(([id,name])=>[id,name.replaceAll('Ceviz','Koyu meşe')])
  )}));
  for(const p of products){
   for(const [id,name] of Object.entries(p.options))options.set(id,{...p,label:name})
  }
  for(const x of data){
   byCode.set(x.code,x);
   if(options.has(x.cover)&&!multiple(x))defaults.set(key(x),x.cover)
  }
 }
 function apply(list){
  let changed=false;
  for(const row of list){
   if(!row.variant||typeof row.code!=='string'||!Number.isSafeInteger(row.version))throw Error();
   if((rows.get(row.variant)?.version||0)>=row.version)continue;
   rows.set(row.variant,row);changed=true
  }
  if(changed){
   chosen.clear();
   for(const row of rows.values()){
    if(!row.code)continue;
    const x=byCode.get(row.code);
    chosen.set(x?key(x):row.code,row)
   }
  }
  return changed
 }
 function repaint(){
  $('coverModalError').textContent=error;
  const msg=$('coverWarning');
  msg.replaceChildren();
  if(error){
   const retry=document.createElement('button');retry.textContent='Yeniden dene';
   retry.onclick=sync;msg.append(error+' ',retry)
  }
  if(!synced)return;
  draw();
  if(dlg.open&&current){
   if(library)album.modal(current);
   else modal(current);
   $('pos').textContent=view.includes(current)?(view.indexOf(current)+1)+' / '+view.length:'—'
  }
 }
 async function sync(){
  if(!active()||loading||document.hidden||!data.length)return;
  loading=true;
  let changed=!products.length||!!error;
  try{
   const res=await fetch(api+'kapak-secimi'+(!products.length?'?katalog=1':''),{cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(14000)});
   if(!res.ok)throw Error();
   const out=await res.json();
   if(!products.length)index(out.products);
   changed=apply(out.rows)||changed;
   error=''
  }catch{error='Kapak seçimleri güncellenemedi.';changed=true}
  finally{loading=false;if(changed)repaint()}
 }
 const available=x=>products.filter(p=>x.family.includes(p.family)||x.family.includes('Diğer sayfalar'));
 function suggest(x,items){
  if(multiple(x))return [];
  const id=defaults.get(key(x)),exact=options.get(id);
  if(exact)return [exact.id,id];
  const models={'Orta Sehpa I':53,'Orta Sehpa II':54,'Yan Sehpa':55,'Orta I + Orta II':121,'Orta I + Yan':122,'Orta II + Yan':123,'Üçlü takım':95};
  const luceaModel=x.family.includes('Lucea')&&models[x.model];
  const same=new Set(data.filter(y=>y.title===x.title&&y.cover).map(y=>options.get(y.cover)?.id).filter(Boolean));
  const hint=luceaModel||(same.size===1?[...same][0]:null);
  const p=items.find(t=>t.id===hint)||items.find(t=>fold(t.name)===fold(x.title))||(items.length===1?items[0]:null);
  if(!p)return [];
  const ids=Object.keys(p.options);
  const variant=ids.length===1?ids[0]:ids.find(v=>fold(p.options[v])===fold((x.desc||'').replace(' (orijinal ton)','')));
  return [p.id,variant]
 }
 function open(x){
  if(saving||!products.length)return;
  const selectedRow=picked(x),items=available(x),[pid,vid]=suggest(x,items);
  const pop=$('coverDialog'),product=$('coverProduct'),variant=$('coverVariant'),action=$('coverSave');
  const selectedProduct=options.get(selectedRow?.variant);
  $('coverTitle').textContent=selectedRow?'Kapak seçimini kaldır':'Ürün kapağı seç';
  $('coverPhoto').src=x.src;$('coverPhoto').alt=x.title;
  $('coverName').textContent=x.code+' · '+x.title;
  $('coverError').textContent='';
  product.replaceChildren(new Option('Ürün seç',''));
  for(const t of items)product.add(new Option(t.name,String(t.id)));
  product.value=String(selectedProduct?.id||pid||(items.length===1?items[0].id:''));
  const update=()=>{
   const id=variant.value,old=rows.get(id);
   pending={variant:id,version:old?.version||0,code:selectedRow?'':x.code};
   const other=old?.code&&!selectedRow?old.code:'';
   $('coverReplace').textContent=other?'Bu seçim '+other+' yerine geçecek.':'';
   action.disabled=!id||saving;
   action.textContent=selectedRow?'Seçimi kaldır':other?'Kapağı değiştir':'Kapak yap'
  };
  const fill=preferred=>{
   const p=items.find(t=>String(t.id)===product.value);
   const names=Object.entries(p?.options||{});
   variant.replaceChildren(new Option('Renk veya seçenek seç',''));
   for(const [id,title] of names)variant.add(new Option(title,id));
   variant.value=preferred||(names.length===1?names[0][0]:'');
   variant.disabled=!!selectedRow||names.length<2||saving;
   update()
  };
  product.disabled=!!selectedRow||items.length===1||saving;
  product.onchange=()=>fill();
  variant.onchange=update;
  fill(selectedRow?.variant||vid);
  action.onclick=()=>save(pending);
  $('coverCancel').onclick=()=>pop.close();
  pop.oncancel=e=>{if(saving)e.preventDefault()};
  pop.showModal()
 }
 async function save(change){
  if(saving||!change.variant)return;
  saving=true;
  const pop=$('coverDialog'),inDialog=pop.open;
  const controls=Array.from(pop.querySelectorAll('button,select')).filter(el=>!el.disabled);
  for(const el of controls)el.disabled=true;
  const fail='Kapak seçimi kaydedilemedi. Tekrar dene.';
  let issue='';
  try{
   const res=await fetch(api+'kapak-secimi',{method:'POST',credentials:'omit',
    headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify(change),
    keepalive:true,signal:AbortSignal.timeout(15000)});
   if(res.status===409){
    issue='Başka bir seçim kaydedildi. Güncel kapağı kontrol edip tekrar dene.';
    await sync()
   }else{
    if(!res.ok)throw Error();
    const row=await res.json();
    if(row.code!==change.code||row.variant!==change.variant||row.version!==change.version+1)throw Error();
    apply([row]);
    error=''
   }
  }catch{issue=fail}
  finally{
   saving=false;
   for(const el of controls)el.disabled=false;
   if(issue===fail&&inDialog)$('coverError').textContent=issue;
   else{
    if(inDialog)pop.close();
    error=issue
   }
   repaint()
  }
 }
 function button(x){
  const b=document.createElement('button'),row=picked(x);
  const variant=multiple(x)?undefined:defaults.get(key(x)),target=row?.variant||variant;
  b.className='makeCover';b.type='button';
  b.textContent=row?'✓ Kapak':'Kapak yap';
  b.title=(row?'Kapak seçimini kaldır':'Ürün kapağı olarak seç')+(target?' · '+label(target):'')+'. Mağazayı değiştirmez.';
  b.setAttribute('aria-pressed',String(!!row));
  b.setAttribute('aria-label',x.code+' · '+b.textContent+' · '+b.title);
  b.disabled=!products.length||saving;
  b.onclick=()=>{
   if(saving)return;
   const old=rows.get(variant);
   if(!row&&variant&&!old?.code){
    b.disabled=true;
    save({variant,code:x.code,version:old?.version||0})
   }else open(x)
  };
  return b
 }
 function modal(x){
  $('modalStatus').replaceChildren();
  if(eligible(x))$('modalStatus').append(button(x))
 }
 return {sync,button,selected,eligible,active,modal,ready:()=>products.length>0}
})();
