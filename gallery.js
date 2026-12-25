'use strict';
const album=(()=>{
 const selected=new Map(),places=new Map(),busy=new Set();
 let fetching=false,ready=false,syncError='',saveError='';
 const keyOf=x=>x.copy||x.code;
 const groupId=x=>x.room||x.soloGroup||keyOf(x);
 const liveTeams={"L2111":"focus-rattan-ve-cosmos-uclu-yemek-odasi-takimi-l2111","L2114":"ganos-ve-cosmos-uclu-takim-bej-grej-ve-mese-l2114","L2108":"nebula-ve-cosmos-uclu-takim-grej-ve-mese-l2108","L2105":"cosmos-uclu-takim-orta-sehpa-yan-sehpa-ve-kitaplik-l2105","L2102":"alaca-ve-cosmos-uclu-takim-traverten-ve-ceviz-l2102","L2099":"madra-ve-cosmos-uclu-takim-kare-yan-ve-kitaplik-l2099","L2096":"elvora-rattan-ve-cosmos-uclu-takim-siyah-cam-ve-ceviz-l2096","L2093":"atlas-ganos-ve-harmonia-uclu-takim-siyah-mese-ve-grej-l2093","L2070":"vista-ve-menora-uclu-takim-orta-sehpa-yan-sehpa-ve-puf","L2018":"amora-sehpa-takimi","L1861":"alaca-sehpa-takimi","L1862":"mercan-i%CC%87kili-sehpa-takimi-ceviz","L2063":"kuvars-sehpa-takimi?mekan=L2063","L2060":"delta-uclu-sehpa-takimi-orta-70-ve-50-cm-ahsap-yan?mekan=L2060","L2040":"lucea-sehpa-takimi?mekan=L2040","L2007":"lucea-sehpa-takimi?mekan=L2007","L1875":"alaca-i%CC%87kili-sehpa-takimi-dikdortgen-ve-yan?mekan=L1875","L1864":"addis-sehpa-takimi?mekan=L1864","L1851":"addis-sehpa-takimi?mekan=L1851","L1853":"amora-sehpa-takimi?mekan=L1853"};
 const teamKey=x=>({code:'T-'+x.teamScene});
 function prepareTeams(pool,rooms){
  const candidates=new Map();
  for(const x of pool.values()){
   if(x.kind!=='photo')continue;
   const scene=rooms[x.room]||[keyOf(x)],live=scene.find(c=>Object.hasOwn(liveTeams,c))||(Object.hasOwn(liveTeams,x.code)?x.code:'');
   if(!live&&!(/takım|ikili|üçlü|dörtlü|\+|sehpa.*sehpa|sehpa.*kitaplık|konsol.*kitaplık|kuvars i .*kuvars ii/i.test(x.title)||/takım|[İi]kili|üçlü|dörtlü/i.test([x.room,x.tags?.join(' ')].join(' ')))&&!(x.family?.length>1&&/masa|sehpa|kitaplık|konsol/i.test(x.title)))continue;
   x.teamScene=live||scene[0];
   if(live)x.teamPath=liveTeams[live];
   else candidates.set(x.teamScene,teamKey(x))
  }
  if(candidates.size)infVotes.init([{photos:[...candidates.values()],posts:[]}],()=>{
   if($('siteFilter').value==='teamQueue'&&synced)draw()
  })
 }
 function groupSingles(pool){
  const variants=new Map(),candidates=[];
  const norm=t=>String(t||'').toLocaleLowerCase('tr-TR').normalize('NFC').replace(/[·.,–—-]+/g,' ').replace(/\s+/g,' ').trim();
  const keys=new Map();
  for(const x of pool.values()){
   if(x.room||x.copy||x.kind!=='photo'||x.family?.length!==1||/takım|üçlü|ikili|\+| ve |Ana sayfa|Stilini tamamla|[0-9] üründe|[0-9] seçenekte/i.test(x.title+' '+(x.desc?.match(/^\d+ (?:üründe|seçenekte)/)?.[0]||'')))continue;
   const name=norm(x.title),detail=norm(x.desc);
   if(!name||!norm(x.family[0])||!name.startsWith(norm(x.family[0])))continue;
   const label=name+'|'+detail;
   if(x.cover){if(!keys.has(label))keys.set(label,new Set());keys.get(label).add(x.cover)}
   candidates.push({x,label,detail})
  }
  for(const {x,label,detail} of candidates){
   const matches=keys.get(label);
   const sku=x.cover||(matches?.size===1?[...matches][0]:'');
   if(!sku&&(!detail||/mekân fotoğrafı|mekan fotoğrafı|çekim|üründe|seçenekte|katalog|arşiv|takım/.test(detail)||matches?.size>1))continue;
   const k='tekil/'+(sku||label);
   if(!variants.has(k))variants.set(k,[]);
   variants.get(k).push(x)
  }
  for(const [id,rows] of variants)if(rows.length>1){
   const desc=rows.find(r=>!r.tags?.length&&r.desc&&!r.desc.includes(' · ')&&!/üründe|seçenekte|mekân fotoğrafı/i.test(r.desc))?.desc||rows.find(r=>!r.tags?.length&&r.desc&&!/üründe|seçenekte|mekân fotoğrafı/i.test(r.desc))?.desc;
   for(const r of rows){r.soloGroup=id;r.soloLabel=desc||''}
  }
 }
 const blank={state:'',requested:false,version:0};
 const place=x=>places.get(keyOf(x))||blank;
 const node=(tag,cls,text)=>{
  const el=document.createElement(tag);el.className=cls;
  if(text)el.textContent=text;
  return el
 };
 function combine(styling,images,groups){
  const pool=new Map();
  for(const x of styling)pool.set(x.code,{...x,fromStyle:true,kind:'photo'});
  for(const x of images){
   if(x.kind==='cutout')continue;
   if(!revisionPage&&x.kind!==(inspiration?'ref':'photo'))continue;
   const first=pool.get(x.code),info=groups.details[x.code];
   pool.set(x.code,{...x,...first,fromPrompt:true,info,
    family:[...new Set([...x.family,...(first?.family||[])])]})
  }
  for(const [room,codes] of Object.entries(groups.rooms)){
   for(const code of codes)if(pool.has(code)&&!(codes.length===1&&pool.get(code).cover&&pool.get(code).family?.length===1&&!/takım|\+| ve /i.test(pool.get(code).title)))pool.get(code).room=room
  }
  for(const codes of groups.copies){
   for(const code of codes)if(pool.has(code))pool.get(code).copy=codes[0]
  }
  if(!inspiration&&!wowPage&&!revisionPage)groupSingles(pool);
  if(!inspiration&&typeof infVotes!=='undefined')prepareTeams(pool,groups.rooms);
  return [...pool.values()]
 }
 const accepted=x=>choices(x.code).some(r=>r.choice==='k');
 function visible(x){
  if(stats(x).blocked)return false;
  if(revisionPage)return revisions.get(x).requested;
  return inspiration||x.fromStyle||!x.fromPrompt||accepted(x)
 }
 function group(items){
  const map=new Map();
  for(const x of items){
   const id=groupId(x);
   if(!map.has(id))map.set(id,[]);
   map.get(id).push(x)
  }
  return [...map.values()]
 }
 const count=items=>new Set(items.map(keyOf)).size;
 let lastCode;
 function searchRoom(items,q){
  const target=/^[lg][0-9]{4}$/.test(q)?items.find(x=>x.code===q.toUpperCase()):null;
  if(target&&(target.room||target.soloGroup)&&lastCode!==target.code)selected.set(groupId(target),target.code);
  lastCode=target?.code;
  return target?.room||target?.soloGroup
 }
 function bySite(items){
  const rule=$('siteFilter').value;
  if(!rule)return items;
  return items.filter(x=>{
   const p=place(x);
   if(rule==='teamQueue')return !!x.teamScene&&!x.teamPath&&infVotes.matches(teamKey(x),'k');
   if(rule==='teamOpen')return !!x.teamPath;
   return rule==='add'?p.requested&&p.state==='yok':rule==='none'?!p.state:p.state===rule
  })
 }
 function filter(items,kind){
  if(!kind)return items;
  if(kind==='room')return group(items).filter(a=>a.length>1&&(a[0].room||a[0].soloGroup)).flat();
  const property=kind==='room'?'room':'copy';
  const multiple=new Set(group(items).filter(a=>a.length>1).map(a=>a[0][property]));
  return items.filter(x=>x[property]&&multiple.has(x[property]))
 }
 function summary(items){
  const n=count(items),rooms=group(items).filter(a=>a.length>1&&a[0].room).length;
  const parts=[n+(inspiration?' ilham görseli':' fotoğraf')];
  if(rooms)parts.push(rooms+' mekân grubu');
  const singles=group(items).filter(a=>a.length>1&&a[0].soloGroup).length;
  if(singles)parts.push(singles+' tekil ürün grubu');
  if(items.length>n)parts.push((items.length-n)+' kopya birleştirildi');
  $('summary').textContent=parts.join(' · ');
 }
 function face(list){
  return list.find(x=>x.code===selected.get(groupId(x)))||list.find(coverPicker.selected)||list[0]
 }
 function strip(x,list,modal){
  const div=node('div','room');
  if(list.length<2)return div;
  const title=x.room?x.room+' · '+list.length+' kare':x.soloGroup?'Tekil ürün · '+(x.soloLabel?x.soloLabel+' · ':'')+list.length+' kare':'Aynı fotoğraf · '+list.length+' kayıt';
  const bar=node('div','thumbs');
  bar.setAttribute('role','group');bar.setAttribute('aria-label',title);
  for(const y of list){
   const btn=node('button','thumb'),img=node('img','');
   img.src=y.src;img.alt='';img.loading='lazy';
   btn.title=y.code+' · '+y.title;
   btn.setAttribute('aria-label',btn.title);
   btn.setAttribute('aria-pressed',String(y===x));
   btn.append(img);
   btn.onclick=()=>{
    if(y===x)return;
    if(modal){
     if($('note').value.trim()!==mine(x.code).note&&!window.confirm('Kaydetmediğin notu bırakıp diğer kareye geçmek istiyor musun?'))return;
     zoom(y)
    }else{
     selected.set(groupId(y),y.code);draw();
     const active=$('grid').querySelector('[data-code="'+y.code+'"] .thumb[aria-pressed=true]');
     if(active){active.focus({preventScroll:true});active.parentNode.scrollLeft=active.offsetLeft-active.parentNode.clientWidth/2+active.offsetWidth/2}
    }
   };
   bar.append(btn)
  }
  div.append(node('span','roomTitle',title),bar);
  return div
 }
 function siteActions(x){
  const p=place(x),code=keyOf(x),el=node('div','placement');
  el.setAttribute('role','group');el.setAttribute('aria-label',x.code+' · Site durumu');
  for(const [key,label] of [['var','Sitede var'],['yok','Yok'],['add','Eklensin']]){
   if(key==='add'&&p.state!=='yok')continue;
   const b=node('button',key,label);
   const active=key==='add'?p.requested:p.state===key;
   b.setAttribute('aria-pressed',String(active));
   b.title=key==='add'?(active?'Ekleme listesinden çıkar':'Ekleme listesine al'):active?'İşareti kaldır':key==='var'?label:'Sitede yok';
   b.disabled=!ready||busy.has(code);
   b.onclick=()=>savePlace(x,key);
   el.append(b)
  }
  if(coverPicker.eligible(x))el.append(coverPicker.button(x),bannerPicker.button(x));
  if(x.teamPath){
   const a=node('a','teamOpen','Takım açık ↗');
   a.href='https://lagoma.com/products/'+x.teamPath;a.target='_blank';a.rel='noopener noreferrer';a.title=x.teamScene+' · Mağazadaki takımı aç';
   el.append(a)
  }else if(x.teamScene)el.append(infVotes.siteControl(teamKey(x)));
  return el
 }
 function decorate(el,x,list){
  el.dataset.code=x.code;
  const row=strip(x,list,false);
  if(row.childElementCount)el.querySelector('.frame').after(row);
  if(x.kind!=='ref')el.querySelector('.pick').after(siteActions(x))
 }
 const icons={
  classification:'M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z',
  revFlag:'M5 22V4m0 10c5-4 9 4 15 0V4C14 8 10 0 5 4',
  markArea:'M8 3H5a2 2 0 0 0-2 2v3m13-5h3a2 2 0 0 1 2 2v3M3 16v3a2 2 0 0 0 2 2h3m8 0h3a2 2 0 0 0 2-2v-3M9 12h6m-3-3v6',
  write:'M6 4h12a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H9l-5 3v-4a3 3 0 0 1-1-2V7a3 3 0 0 1 3-3ZM8 9h8m-8 4h5'
 };
 function tool(button,kind,label,count){
  const icon=document.createElementNS('http://www.w3.org/2000/svg','svg');
  icon.setAttribute('viewBox','0 0 24 24');
  icon.setAttribute('aria-hidden','true');
  const path=document.createElementNS(icon.namespaceURI,'path');
  path.setAttribute('d',icons[kind]);
  icon.append(path);
  if(!button.title)button.title=button.textContent;
  if(!button.hasAttribute('aria-label'))button.setAttribute('aria-label',label+' · '+button.title);
  button.replaceChildren(icon,document.createTextNode(label));
  if(count)button.append(node('span','toolCount',String(count)))
 }
 function footer(card,x,{k,g,notes,action}){
  const part=selector=>card.querySelector(selector);
  card.classList.add('compactCard');
  const info=node('div','cardInfo');
  part('.name').before(info);
  info.append(part('.name'),part('.caption'),part('.download'));
  if(x.desc?.length>18)info.classList.add('longCaption');
  for(const [cls,count] of [['k',k],['g',g]]){
   if(count)part('.'+cls).append(node('span','voteCount',String(count)))
  }
  if(k&&g)part('.pick').before(node('span','voteConflict','Oylar farklı'));
  const rev=revisions.get(x),write=part('.write');
  part('.revTools').append(write);
  write.title=action;
  tool(part('.classification'),'classification','Gerçek ev');
  tool(part('.revFlag'),'revFlag',rev.requested?(revisionPage?'Bitir':'Revizede'):'Revize');
  tool(part('.markArea'),'markArea',rev.marks.length?'Bölgeler':'İşaretle',rev.marks.length);
  tool(write,'write',mine(x.code).note?'Notum':notes?'Notlar':'Not ekle',notes)
 }
 function modal(x){
  const list=view.filter(y=>groupId(y)===groupId(x));
  $('angles').replaceChildren();
  if(list.includes(x)){
   selected.set(groupId(x),x.code);
   if(list.length>1){
    $('angles').append(strip(x,list,true));
    const bar=$('angles').querySelector('.thumbs');
    bar.scrollLeft=bar.querySelector('[aria-pressed=true]').offsetLeft-bar.clientWidth/2
   }
  }
  $('modalStatus').replaceChildren();
  if(x.kind!=='ref'){
   const msg=node('p','warning',saveError||syncError);
   msg.setAttribute('role','status');
   $('modalStatus').append(siteActions(x),msg)
  }
 }
 function repaint(){
  const el=$('syncPlace'),message=saveError||syncError;
  el.hidden=!message;el.replaceChildren();
  if(message){
   const b=node('button','','Durumu yenile');
   b.onclick=()=>{saveError='';repaint();sync()};
   el.append(document.createTextNode(message+' '),b)
  }
  if(!synced)return;
  draw();
  if(dlg.open&&current){
   modal(current);
   $('pos').textContent=view.includes(current)?(view.indexOf(current)+1)+' / '+view.length:'—'
  }
 }
 function apply(row){
  if(!row.code||!Number.isSafeInteger(row.version))throw Error();
  if((places.get(row.code)?.version||0)>=row.version)return false;
  places.set(row.code,row);return true
 }
 async function sync(){
  if(inspiration||fetching||document.hidden||!data.length)return;
  fetching=true;
  let changed=!ready||!!syncError;
  try{
   const res=await fetch(api+'yayin',{cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(12000)});
   if(!res.ok)throw Error();
   const out=await res.json();
   for(const p of out.rows)if(apply(p))changed=true;
   ready=true;syncError=''
  }catch{syncError='Site durumları güncellenemedi.';changed=true}
  finally{fetching=false;if(changed)repaint()}
 }
 async function savePlace(x,key){
  const code=keyOf(x),old=place(x);
  if(!ready||busy.has(code)||(key==='add'&&old.state!=='yok'))return;
  const state=key==='add'?'yok':old.state===key?'':key;
  const requested=key==='add'&&!old.requested;
  busy.add(code);saveError='';repaint();
  try{
   const res=await fetch(api+'yayin',{method:'POST',headers:{'Content-Type':'text/plain;charset=UTF-8'},credentials:'omit',
    body:JSON.stringify({code,state,requested,version:old.version}),keepalive:true,signal:AbortSignal.timeout(12000)});
   if(res.status===409){
    saveError=x.code+' başka bir ekranda değişti. Güncel durumu kontrol et.';
    await sync();return
   }
   if(!res.ok)throw Error();
   const saved=await res.json();
   if(saved.code!==code||saved.version!==old.version+1||saved.state!==state||saved.requested!==requested)throw Error();
   apply(saved)
  }catch{saveError=x.code+' için kayıt doğrulanamadı. Durumu yenileyip tekrar dene.'}
  finally{busy.delete(code);repaint()}
 }
 return {combine,visible,accepted,group,bySite,filter,searchRoom,face,count,summary,decorate,footer,modal,sync}
})();
