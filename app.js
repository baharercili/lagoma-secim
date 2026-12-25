'use strict';
const api='https://lagoma-fotograf-notlari.createandgotr.chatgpt.site/api/';
const params=new URLSearchParams(location.search);
const lucea=params.get('sekme')==='lucea';
const inspiration=params.get('sekme')==='ilham'||(params.get('sekme')==='prompt'&&params.get('galeri')==='ilham');
const auditPage=params.get('sekme')==='dekupe';
const library=!auditPage&&!lucea&&params.get('sekme')!=='eksik';
let synced=false;
const wowPage=params.get('sekme')==='wow';
const revisionPage=params.get('sekme')==='revize';
const gallery=lucea&&['katalog','takimlar'].includes(params.get('galeri'))?params.get('galeri'):'renk';
const teams=gallery==='takimlar';
const $=id=>document.getElementById(id),dlg=$('zoom'),modes=['pending','keep','all','notes'];
let lib,hasText=false;
if(library&&!wowPage&&!revisionPage)modes.push('reviewWow');
if(coverPicker.active())modes.push('covers','banners');

const fold=s=>s.toLocaleLowerCase('tr').replaceAll('ı','i').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
const key='lagoma-secim:1:', records=new Map(), shared=new Map(), historyStack=[];
const label=c=>c==='k'?'Kalsın':c==='g'?'Gitsin':'Karar yok';
let data=[],view=[],mode='all',shown=48,current,token,person,storage=true,loading=false,sending=false,offline=false,failed=false,cursor={updated:0,id:0};
const wowButtons={};
function stats(x){
 const all=choices(x.code);
 const keep=all.some(r=>r.choice==='k'),drop=all.some(r=>r.choice==='g');
 return {blocked:drop&&!keep,conflict:drop&&keep,wows:all.filter(r=>r.wow).length}
}
function wowCaption(el,x){
 const active=!!mine(x.code).wow,{wows,blocked}=stats(x);
 const action=active?'WOW işaretimi kaldır':'WOW ver';
 const count=wows?wows+' kişi WOW verdi':'Henüz WOW yok';
 const info=x.kind==='ref'?'Bu işaret İlham görselleri sekmesinde görünür.':blocked?'Gitsin oyu olduğu için WOW seçkisine girmez.':'Instagram, ana sayfa ve blog için öncelikli seçim.';
 el.setAttribute('aria-pressed',String(active));
 el.setAttribute('aria-label',x.code+' · '+action+' · '+count);
 el.title=action+' · '+count+'. '+info;
 el.classList.toggle('popular',wows>0);
 el.querySelector('span').textContent=active?'✓':'✦';
 el.querySelector('.wowCount').textContent=wows?String(wows):'';
 if(el===$('wowZoom'))$('wowInfo').textContent=(wows?count+'. ':'')+(blocked||!wows?info:'');
}
function toggleWow(x){
 const me=mine(x.code),idx=view.indexOf(x);
 save(x.code,me.choice,me.note,true,!me.wow);
 draw();
 if(!dlg.open){
  wowButtons[x.code]?.focus({preventScroll:true});
  return
 }
 // A WOW mark never submits or discards a draft error note.
 if(!view.includes(x)&&$('note').value.trim()===me.note&&!revisions.editing()){
  if(!view.length)dlg.close();
  else zoom(view[Math.min(Math.max(0,idx),view.length-1)]);
  return
 }
 wowCaption($('wowZoom'),x);
 $('pos').textContent=view.includes(x)?(view.indexOf(x)+1)+' / '+view.length:'—';
}
function persist(k,v){
 try{localStorage.setItem(key+k,JSON.stringify(v))}catch{storage=false}
}
function get(k){
 try{return JSON.parse(localStorage.getItem(key+k))}catch{storage=false;return null}
}
function loadRecord(code){
 const r=get(code);
 if(r&&['','k','g'].includes(r.choice)&&typeof r.note==='string'&&Number.isSafeInteger(r.version))records.set(code,r)
}
const mine=code=>records.get(code)||{choice:'',note:'',version:0};
const others=code=>[...(shared.get(code)?.values()||[])].filter(r=>r.person!==person);
function choices(code){
 const me=mine(code),rows=others(code);
 if(me.choice||me.note||me.wow)rows.unshift({...me,person});
 return rows
}
function syncStatus(){
 const n=[...records.values()].filter(x=>x.dirty).length;
 $('status').textContent=n?(sending?'Kaydediliyor…':'Bekleyen kayıt · '+n):offline?'Bağlantı bekleniyor':(storage?'Ortak kayıt · ':'Geçici oturum · ')+person;
 $('alert').hidden=!offline&&!failed;
 $('failure').textContent=failed?'Bazı seçimler ortak kayda ulaşmadı. Sayfayı kapatmadan tekrar dene.':'Ortak kayıt güncellenemedi. Bağlantını kontrol et.';
}
function storeRow(row){
 const local=mine(row.code);
 if(row.person===person&&!local.dirty&&row.version>local.version){
  const {choice,note,version,wow}=row;
  const entry={choice,note,version,wow,dirty:false};
  records.set(row.code,entry);persist(row.code,entry)
 }
 if(!shared.has(row.code))shared.set(row.code,new Map());
 const m=shared.get(row.code);
 if(row.choice||row.note||row.wow)m.set(row.person,row);else m.delete(row.person)
}
async function refresh(){
 if(loading||document.hidden||!data.length)return;
 loading=true;
 try{
  let more=true,changed=false;
  while(more){
   const res=await fetch(api+'ortak?since='+cursor.updated+'&id='+cursor.id,{cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(14000)});
   if(!res.ok)throw Error();
   const page=await res.json();
   if(!Array.isArray(page.rows))throw Error();
   for(const row of page.rows){storeRow(row);cursor=row;changed=true}
   more=page.more&&page.rows.length>0
  }
  offline=false;
  if(changed||!synced){
   synced=true;
   draw();
   if(dlg.open&&current){
    if(library)album.modal(current);
    pick($('pick'),current);showOthers();wowCaption($('wowZoom'),current);
    $('pos').textContent=view.includes(current)?(view.indexOf(current)+1)+' / '+view.length:'—'
   }
  }
 }catch{offline=true}
 finally{loading=false;syncStatus()}
}
async function send(){
 if(sending)return;
 sending=true;syncStatus();
 try{
  for(;;){
   const batch=[...records].filter(([,r])=>r.dirty).slice(0,4);
   if(!batch.length)break;
   const results=await Promise.allSettled(batch.map(async([code,row])=>{
    const {choice,note,version}=row;
    const res=await fetch(api+'secim',{method:'POST',credentials:'omit',headers:{'Content-Type':'text/plain;charset=UTF-8'},
     body:JSON.stringify({token,code,choice,note,version,wow:row.wow}),keepalive:true,signal:AbortSignal.timeout(16000)});
    if(!res.ok)throw Error();
    const out=await res.json();
    if(!out.saved||out.version!==version||out.code!==code||(row.wow!==undefined&&out.wow!==row.wow))throw Error();
    if(mine(code).version===version){
     row.dirty=false;
     const latest=get(code);
     if(!latest||latest.version<=version)persist(code,row)
    }
   }));
   if(results.some(r=>r.status==='rejected'))throw Error()
  }
  failed=false
 }catch{failed=true}
 finally{sending=false;syncStatus();if(dlg.open&&current&&$('note').value.trim()===mine(current.code).note)noteStatus()}
}
function noteStatus(){
 const r=mine(current.code);
 $('hint').textContent=r.dirty?(failed?'Gönderilemedi. Yeniden dene.':'Kaydediliyor…'):r.note?'Ortak kayıtta görünüyor.':'Notunu herkes görebilir. Kişisel bilgi yazma.';
 $('hint').classList.toggle('error',r.dirty&&failed)
}
function save(code,choice,note,remember=true,wow=!!mine(code).wow){
 const before=mine(code);
 if(before.choice===choice&&before.note===note&&!!before.wow===wow)return;
 if(remember)historyStack.push({code,choice:before.choice,note:before.note,wow:!!before.wow});
 const row={choice,note,wow,version:Math.max(Date.now(),before.version+1),dirty:true};
 records.set(code,row);persist(code,row);syncStatus();send()
}
function choose(x,choice){
 if(dlg.open&&!revisions.canLeave())return;
 if(dlg.open&&library&&!lib.allowLeave())return;
 if(dlg.open)revisions.close();
 const i=view.indexOf(x),me=mine(x.code);
 const note=dlg.open?$('note').value.trim():me.note;
 save(x.code,choice,note);
 draw();
 if(dlg.open){
  if(!view.length)dlg.close();
  else zoom(view.includes(x)?x:view[Math.min(Math.max(i,0),view.length-1)],false,true)
 }
}
function pick(el,x){
 el.replaceChildren();
 for(const v of ['k','g']){
  const b=document.createElement('button');b.className=v;b.textContent=(v==='k'?'✓ ':'✕ ')+label(v);
  const active=mine(x.code).choice===v;b.setAttribute('aria-pressed',String(active));b.disabled=active;
  b.onclick=()=>choose(x,v);el.append(b)
 }
}
function cardFooter(card,x){
 const el=card.querySelector('.write'),code=x.code;
 const action=mine(code).note?'Notumu düzenle':'Hata notu ekle';
 const rows=choices(code),k=rows.filter(x=>x.choice==='k').length,g=rows.filter(x=>x.choice==='g').length,notes=rows.filter(x=>x.note).length;
 el.setAttribute('aria-label',code+' · '+k+' Kalsın · '+g+' Gitsin · '+notes+' not · '+action);
 if(library&&x.kind!=='ref')return album.footer(card,x,{k,g,notes,action});
 for(const [cls,title] of [['yes',k?'✓ '+k:''],['no',g?'✕ '+g:''],['count',notes?notes+' not':'']]){
  if(!title)continue;const s=document.createElement('span');s.className=cls;s.textContent=title;el.append(s)
 }
 if(k&&g){const badge=document.createElement('span');badge.className='conflict';badge.textContent='Oylar farklı';el.append(badge)}
 const t=document.createElement('span');t.textContent=action;el.append(t)
}
function setVideoLink(){
 const selected=lucea?'Lucea':$('family').value;
 const a=$('videoList');
 const showPhotos=photoFamilies.has(selected);
 $('photoList').href='./influencer.html?v=ev46'+(showPhotos?'&koleksiyon='+encodeURIComponent(selected):'');
 $('photoList').textContent=showPhotos?selected+' influencer fotoğrafları':'Influencer fotoğrafları';
 const family=videoFamilies.has(selected)?selected:'';
 a.href='./videolar.html?v=ev46'+(family?'&koleksiyon='+encodeURIComponent(family):'');
 a.textContent=family?family+' videoları':'Influencer videoları';
}
const photoFamilies=new Set(['Avina','Bianca','Cosmos','Delta','Ganos','Harmonia','Helsinki','Lirya','Lucea','Mercan','Rattan','Velora']);
const videoFamilies=new Set(['Alaca','Avina','Bianca','Cosmos','Delta','Ganos','Harmonia','Helsinki','Lirya','Lucea','Mercan','Pena','Rattan','Tigris','Velora']);
function restoreFamily(){
 const requested=params.get('koleksiyon');
 if(requested&&[...$('family').options].some(x=>x.value===requested))$('family').value=requested;
}
function draw(){
 setVideoLink();
 if(auditPage)return cutouts.draw();
 if(!synced||!revisions.ready)return;
 $('grid').removeAttribute('aria-busy');
 const q=fold($('q').value),f=$('family').value,model=$('model').value;
 const matches=x=>(!hasText||x.text)&&(!f||(teams?x.series===f||x.palette===f:lucea?x.desc===f:x.family.includes(f)));
 const marked=new Set(data.filter(x=>revisions.get(x).realHome||homeAliases.has(x.code)).map(x=>x.copy||x.code));
 const base=data.filter(x=>!marked.has(x.copy||x.code)&&(library?album.visible(x):!stats(x).blocked));
 const styleView=library&&!wowPage&&!revisionPage&&!inspiration;
 let shade='';
 if(styleView){
   const choices=$('styleShade'),prev=choices.value,opts=new Set();
   for(const x of base)if((!f||x.family.includes(f))&&(!lib.grouping||!['solo','teams'].includes(lib.grouping)||x.isTeam===(lib.grouping==='teams')))for(const c of x.colors||[])opts.add(c);
   const labels=[...opts].sort((a,b)=>a.localeCompare(b,'tr'));
   if(choices.dataset.options!==labels.join('|')){
    choices.replaceChildren(new Option('Tüm renkler',''),...labels.map(x=>new Option(x,x)));
    choices.dataset.options=labels.join('|');
    if(opts.has(prev))choices.value=prev;
   }
   choices.onchange=()=>{const u=new URL(location.href);if(choices.value)u.searchParams.set('renk',choices.value);else u.searchParams.delete('renk');history.replaceState(null,'',u);reset()};
   if(!choices.dataset.started){const first=new URL(location.href).searchParams.get('renk');if(opts.has(first))choices.value=first;choices.dataset.started='1'}
   choices.hidden=false;shade=choices.value
 }
 const find=data.find(x=>x.code===q.toUpperCase()&&marked.has(x.copy||x.code));
 if(find&&!dlg.open){location.replace('./influencer.html?v=ev46&ara='+encodeURIComponent(revisions.get(find).realHome?find.code:data.find(y=>(y.copy||y.code)===(find.copy||find.code)&&revisions.get(y).realHome)?.code||find.code));return}
 if(revisionPage){
  const n=base.reduce((sum,x)=>sum+revisions.get(x).marks.length,0);
  $('summary').textContent=base.length+' fotoğraf · '+n+' işaretli bölge';
 }
 if(lucea)$('summary').textContent=base.length+' fotoğraf · Aynı fotoğrafın tüm galerilerde tek kaydı var.';
 const room=library&&!inspiration&&!wowPage&&!revisionPage&&album.searchRoom(base,q);
 let all=base.filter(x=>(!shade||x.colors?.includes(shade))&&matches(x)&&(!model||x.model===model)&&(!q||(room&&(room===x.room||room===x.soloGroup))||x.search.includes(q)||revisions.notes(x).some(n=>fold(n).includes(q))));
 if(wowPage){
  all=all.map(x=>({x,...stats(x)})).filter(r=>r.wows&&!r.blocked&&!r.x.review)
   .sort((a,b)=>b.wows-a.wows||a.x.code.localeCompare(b.x.code)).map(r=>r.x);
 }
 if(library)all=album.bySite(all);
 const lists={all,homes:all.filter(x=>revisions.get(x).realHome),pending:all.filter(x=>wowPage?mine(x.code).wow:library?!album.accepted(x):!mine(x.code).choice),keep:all.filter(x=>library?album.accepted(x):mine(x.code).choice==='k'),notes:all.filter(x=>revisions.notes(x).length)};
 if(coverPicker.active()){lists.covers=all.filter(coverPicker.selected);lists.banners=bannerPicker.list(all)}
 if(library)lists.reviewWow=all.filter(x=>stats(x).wows);
 if(library&&lib.grouping){
  for(const k of modes)if(k!=='covers'&&k!=='banners')lists[k]=album.filter(lists[k],lib.grouping);
  if(lists.banners)lists.banners=bannerPicker.list(lists.all);
  if(lists.covers)lists.covers=lists.all.filter(coverPicker.selected)
 }
 if(library&&!wowPage&&!revisionPage)album.summary(lib.grouping||q?lists[mode]:base,lib.grouping);
 const grouped=library?album.group(lists[mode]):lists[mode].map(x=>[x]);
 if(styleView&&!['banners','covers'].includes(mode)){
  const cmp=new Intl.Collator('tr',{numeric:true,sensitivity:'base'});
  const rank=list=>Math.max(...list.map(x=>x.code.startsWith('L')?+x.code.slice(1):0));
  grouped.sort((a,b)=>{const x=a[0],y=b[0];
   if(!!x.isTeam!==!!y.isTeam)return x.isTeam?1:-1;
   if(x.isTeam)return rank(b)-rank(a);
   return cmp.compare(x.title,y.title)||cmp.compare(x.soloLabel||'',y.soloLabel||'')})
 }
 const limit=styleView?grouped.length:shown;
 view=grouped.flat();
 for(const k of modes){
  $(k).setAttribute('aria-pressed',String(k===mode));
  const modeName=({covers:'Kapaklar',banners:'Bannerlar',homes:'Gerçek ev',pending:wowPage?'Benimkiler':'Bekleyen',keep:'Kalsın',all:'Tümü',notes:'Notlar',reviewWow:'✦ WOW'})[k];
  const count=library&&!revisionPage?album.count(lists[k]):lists[k].length;
  if($(k).parentElement===$('modes')&&coverPicker.active()){
   const number=document.createElement('span');number.className='modeCount';number.textContent=count;
   $(k).replaceChildren(modeName+' ',number)
  }else $(k).textContent=modeName+' '+count
 }
 $('homes').hidden=true;
 $('covers').hidden=!coverPicker.active();$('covers').disabled=!coverPicker.ready();
 $('banners').hidden=!coverPicker.active();$('banners').disabled=!bannerPicker.ready();
 $('undo').disabled=!historyStack.length;
 const cards=document.createDocumentFragment();
 for(const code in wowButtons)delete wowButtons[code];
 for(const list of grouped.slice(0,limit)){
  const x=library?album.face(list):list[0];
  const el=$('card').content.firstElementChild.cloneNode(true),getPart=s=>el.querySelector(s),img=getPart('img');
  img.src=x.src;img.alt=lucea?x.title+' · '+x.desc:x.title;
  const photo=getPart('.photo');photo.onclick=()=>zoom(x);photo.setAttribute('aria-label',img.alt+' · '+x.code+' · Büyüt');
  getPart('.name').textContent=x.title;getPart('.caption span').textContent=x.desc;getPart('.caption span:last-child').textContent=x.code;
  if(library){lib.card(el,x);album.decorate(el,x,list)}
  if(lucea){
   getPart('.name').textContent=x.model;
   if(coverPicker.eligible(x))getPart('.pick').after(bannerPicker.actions(x));
   if(teams){
    const series=document.createElement('div');series.className='series';
    series.textContent=[x.series+' seri',x.palette,x.ref].filter(Boolean).join(' · ');
    getPart('.name').append(series)
   }
   if(x.cover){
    const tag=document.createElement('span');tag.className='original';tag.textContent='Orijinal renk';photo.append(tag)
   }
  }
  const wow=wowButtons[x.code]=getPart('.wow');wowCaption(wow,x);wow.onclick=()=>toggleWow(x);
  photos.control(getPart('.download'),x);
  pick(getPart('.pick'),x);
  revisions.card(el,x);
  cardFooter(el,x);getPart('.write').onclick=()=>zoom(x,true);
  cards.append(el)
 }
 $('grid').replaceChildren(cards);
 if(library)$('empty').textContent='Bu filtrelere uygun kayıt bulunamadı.';
 if(revisionPage&&!base.length)$('empty').textContent='Henüz revize edilecek fotoğraf yok. Fotoğraf kartındaki “Revize edilecek” düğmesine dokun veya bir bölgeye not ekle.';
 if(wowPage)$('empty').textContent=q||f||mode!=='all'?'Bu filtreye uygun WOW seçimi yok.':'Henüz öncelikli kare yok. Styling seçimi veya Lucea sekmesinde fotoğrafın sol üstündeki ✦ WOW düğmesine dokun.';
 if(mode==='banners'&&!view.length)$('empty').textContent=bannerPicker.ready()?'Bu görünümde banner yok. Fotoğrafın altındaki “Banner” düğmesiyle ekleyebilirsin.':'Bannerlar yükleniyor…';
 else if(mode==='covers'&&!view.length)$('empty').textContent=coverPicker.ready()?'Bu görünümde seçilmiş kapak yok. Fotoğrafın altındaki “Kapak yap” düğmesini kullanabilirsin.':'Kapaklar yükleniyor…';
 else if(lucea)$('empty').textContent='Bu filtrelere uygun kayıt bulunamadı.';
 $('empty').hidden=view.length>0;$('more').hidden=grouped.length<=limit
}
function showOthers(){
 const box=$('others');box.replaceChildren();
 const rows=others(current.code);
 for(const r of rows){
  const p=document.createElement('p'),s=document.createElement('b');
  s.textContent='Katılımcı '+r.person+' · '+label(r.choice)+(r.wow?' · ✦ WOW':'');p.append(s,document.createTextNode(r.note));
  box.append(p)
 }
}
function zoom(x,focus=false,checked=false){
 if(!checked&&current&&(!revisions.canLeave()||library&&!lib.allowLeave()))return;
 current=x;$('pos').textContent=(view.indexOf(x)+1)+' / '+view.length;
 if(library){lib.open(x);album.modal(x)}else if(lucea)coverPicker.modal(x);
 photos.open(x);$('big').alt=lucea?x.title+' · '+x.desc:x.title;$('label').textContent=x.title;
 $('details').textContent=[x.desc,x.info?.description,x.scene,x.palette,x.ref,x.code].filter(Boolean).join(' · ');$('note').value=mine(x.code).note;
 if(auditPage)cutouts.detail(x);
 else{pick($('pick'),x);noteStatus();showOthers();wowCaption($('wowZoom'),x)}
 if(!dlg.open)dlg.showModal();
 revisions.open(x,focus==='mark');
 dlg.scrollTop=0;
 if(focus===true){$('note').focus();$('note').scrollIntoView({block:'center'})}
}
function saveNote(){
 const {code}=current;save(code,mine(code).choice,$('note').value.trim());
 $('note').value=mine(code).note;noteStatus();draw();showOthers();
 if(view.includes(current))$('pos').textContent=(view.indexOf(current)+1)+' / '+view.length;
 else if(!revisions.editing()&&(!library||lib.allowLeave()))dlg.close()
}
function step(n){
 if(!view.length)return;
 const idx=view.indexOf(current);
 if($('note').value.trim()!==mine(current.code).note&&!window.confirm('Kaydetmediğin notu silip diğer görsele geçmek istiyor musun?'))return;
 if(view.length)zoom(view[(idx+n+view.length)%view.length])
}
$('note').oninput=()=>{$('hint').textContent='Kaydettiğinde veya karar verdiğinde notun herkese görünür.'};
$('saveNote').onclick=saveNote;
$('wowZoom').onclick=()=>toggleWow(current);
$('prev').onclick=()=>step(-1);$('next').onclick=()=>step(1);
function closeCheck(){if(!revisions.canLeave()||library&&!lib.allowLeave())return false;return !current||$('note').value.trim()===mine(current.code).note||window.confirm('Kaydetmediğin notu silip kapatmak istiyor musun?')}
$('close').onclick=()=>{if(closeCheck())dlg.close()};
dlg.oncancel=e=>{if(!closeCheck())e.preventDefault()};
dlg.onclose=()=>{
 revisions.close();
 photos.close();
 if(library)lib.close();
 current=null;draw()
};
dlg.onkeydown=e=>{
 if(e.target.matches('textarea,input')||revisions.editing()||e.altKey||e.metaKey||e.ctrlKey)return;
 if(e.key==='ArrowLeft')step(-1);if(e.key==='ArrowRight')step(1);
 if(auditPage)return;
 if(!e.repeat&&['g','k'].includes(e.key))choose(current,e.key)
 if(!e.repeat&&e.key.toLowerCase()==='w')toggleWow(current)
};
let touchStart;
$('big').ontouchstart=e=>{touchStart=e.touches.length===1?e.touches[0]:null};
$('big').ontouchend=e=>{
 if(!touchStart||e.touches.length||auditPage&&$('auditViewport').classList.contains('magnified'))return;
 const dx=e.changedTouches[0].clientX-touchStart.clientX,dy=e.changedTouches[0].clientY-touchStart.clientY;
 if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.4)step(dx>0?-1:1);
 touchStart=null
};
$('undo').onclick=()=>{const prev=historyStack.pop();if(!prev)return;save(prev.code,prev.choice,prev.note,false,prev.wow);draw()};
const reset=()=>{shown=lucea?data.length:48;draw();window.scrollTo(0,0)};
for(const k of modes)$(k).onclick=()=>{mode=k;reset()};
$('family').onchange=reset;$('model').onchange=reset;$('q').oninput=()=>{
 if(params.has('ara')){
  const url=new URL(location.href);
  url.searchParams.delete('ara');
  params.delete('ara');
  history.replaceState(null,'',url)
 }
 reset()
};
$('more').onclick=()=>{shown+=48;draw()};
function retry(){bannerPicker.sync();if(auditPage){coverPicker.sync();return revisions.sync()}if(params.get('sekme')==='eksik')return;refresh();send();revisions.sync();if(library)album.sync();coverPicker.sync()}
$('retry').onclick=()=>{if(!data.length)location.reload();else retry()};
window.addEventListener('online',retry);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)retry()});
window.addEventListener('storage',e=>{
 if(!e.key?.startsWith(key))return;
 const code=e.key.slice(key.length);
 if(!/^[LPG]\d+$/.test(code)||!data.some(x=>x.code===code))return;
 loadRecord(code);draw();
 if(dlg.open&&current?.code===code){
  wowCaption($('wowZoom'),current);pick($('pick'),current);
 }
});
async function readGallery(file){
 const res=await fetch('./'+file+'.json?v=ev53',{cache:'no-cache'});
 if(!res.ok)throw Error();
 return res.json()
}
const homeAliases=new Set(['L0247']);
async function start(){
 if(params.get('sekme')==='eksik')return openMissing();
 const hex=bytes=>Array.from(bytes,v=>v.toString(16).padStart(2,'0')).join('');
 token=get('visitor');
 if(typeof token!=='string'||!/^[a-f0-9]{64}$/.test(token)){token=hex(crypto.getRandomValues(new Uint8Array(32)));persist('visitor',token)}
 person=hex(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(token)))).slice(0,7).toUpperCase();
 if(auditPage){
  data=await cutouts.load();restoreFamily();
  revisions.init();synced=true;draw();retry();
  setInterval(()=>{if(!document.hidden)retry()},20000);
  return
 }
 const files=readGallery('boyutlar').catch(()=>({}));
 $(inspiration?'inspirationList':lucea?'luceaList':wowPage?'wowList':revisionPage?'revisionList':'normalList').setAttribute('aria-current','page');
 if(lucea){
  $('pageTitle').textContent=teams?'Takımlar':'Lucea';
  document.title='Lucea · '+({renk:'Renkler',katalog:'Renk ve model kataloğu',takimlar:'Takımlar'})[gallery];
  mode='all'
 }
 const file=lucea?(gallery==='renk'?'lucea':'lucea-'+gallery):'fotograflar';
 if(library){
  lib=await openLibrary();
  data=lib.items;mode='all'
 }else data=await readGallery(file);
 if(wowPage||revisionPage){
  const extra=await Promise.all(['lucea-katalog','lucea-takimlar'].map(readGallery));
  const pool=new Map(data.map(x=>[x.code,x]));
  for(const x of extra.flat())pool.set(x.code,{...pool.get(x.code),...x});
  data=[...pool.values()];
  $('app').classList.add(revisionPage?'revisionPage':'wowPage');
  $('pageTitle').textContent=revisionPage?'Revize edilecek':'WOW seçkisi';
  document.title='Lagoma · '+$('pageTitle').textContent;
  if(revisionPage)$('wowIntro').textContent='İşaretleri görmek için fotoğrafı aç. “Revizeyi bitir” kareyi bu listeden çıkarır ve notlarını korur.';
  mode='all'
 }
 const sizes=await files;
 for(const x of data)x.asset=sizes[x.code];
 for(const x of data){x.search=fold([x.title,x.originalTitle,x.desc,x.colors?.join(' '),x.code,...x.family,x.ref,x.series,x.palette,x.scene,x.summary,x.layout,x.vibe,x.tags?.join(' '),x.room,x.info?.name,x.info?.description,x.info?.styles?.join(' '),x.text&&lib?.texts[x.text]].join(' '));loadRecord(x.code)}
 if(lucea){
  shown=data.length;
  $('app').classList.add('lucea');
  $('luceaGalleries').hidden=false;
  $(gallery).setAttribute('aria-current','page');
  $('family').setAttribute('aria-label',teams?'Seri veya palet':'Lucea rengi');
  $('family').replaceChildren(new Option(teams?'Seri ve palet':'Tüm renkler',''));
  if(teams){
   for(const f of new Set(data.map(x=>x.series)))$('family').add(new Option(f+' seri',f));
   for(const f of new Set(data.map(x=>x.palette).filter(Boolean)))$('family').add(new Option(f+' paleti',f));
  }else for(const f of new Set(data.map(x=>x.desc)))$('family').add(new Option(f,f));
  for(const m of new Set(data.map(x=>x.model)))$('model').add(new Option(m,m));
  $('model').hidden=false;
 }else for(const f of [...new Set(data.flatMap(x=>x.family))].sort((a,b)=>a.localeCompare(b,'tr')))$('family').add(new Option(f,f));
 if(library&&!inspiration)restoreFamily();
 if(coverPicker.active()&&params.get('secim')==='kapak')mode='covers';
 if(coverPicker.active()&&params.get('secim')==='banner')mode='banners';
 const query=params.get('ara')?.trim();
 if(query&&library&&!inspiration&&!wowPage&&!revisionPage)$('q').value=query;
 const code=(params.get('kod')||'').toUpperCase();
 if(/^[LPG][0-9]{4}$/.test(code)&&data.some(x=>x.code===code)){$('q').value=code;mode='all'}
 $('summary').textContent='Ortak seçimler yükleniyor…';

 if(wowPage){
  $('summary').textContent='Instagram, ana sayfa ve blog için en çok WOW alan kareler önce gelir.';
  $('wowIntro').textContent='Styling ve Lucea ürün fotoğrafları burada birleşir. Yalnızca Gitsin oyu olanlar görünmez.';
 }
 if(library)lib.init();
 for(const id of ['tools','modes','undo'])$(id).hidden=false;
 $('grid').setAttribute('aria-busy','true');
 revisions.init();
 draw();retry();setInterval(()=>{if(!document.hidden)retry()},20000)
}
start().catch(()=>{$('status').textContent='Liste yüklenemedi';$('alert').hidden=false;$('failure').textContent='Fotoğraflar açılamadı.'});
