'use strict';
const api='https://lagoma-fotograf-notlari.createandgotr.chatgpt.site/api/';
const params=new URLSearchParams(location.search);
const lucea=params.get('sekme')==='lucea';
const inspiration=params.get('sekme')==='ilham'||(params.get('sekme')==='prompt'&&params.get('galeri')==='ilham');
const library=!lucea&&params.get('sekme')!=='eksik';
let synced=false;
const wowPage=params.get('sekme')==='wow';
const gallery=lucea&&['katalog','takimlar'].includes(params.get('galeri'))?params.get('galeri'):'renk';
const teams=gallery==='takimlar';
const $=id=>document.getElementById(id),dlg=$('zoom'),modes=['pending','keep','all','notes','rated'];
let lib,hasText=false;
if(library&&!wowPage)modes.push('reviewWow');

const fold=s=>s.toLocaleLowerCase('tr').replaceAll('ı','i').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
const key='lagoma-secim:1:', records=new Map(), shared=new Map(), historyStack=[];
const label=c=>c==='k'?'Kalsın':c==='g'?'Gitsin':'Karar yok';
let data=[],view=[],mode='all',shown=48,current,token,person,storage=true,loading=false,sending=false,offline=false,failed=false,cursor={updated:0,id:0};
const wowButtons={};
const criteria=['Ürüne uygunluk','Gerçekçilik','Satın alma isteği'];
const grades=r=>r?.scores||[0,0,0];
const rated=r=>grades(r).some(Boolean);
const complete=r=>grades(r).every(Boolean);
const average=rows=>rows.reduce((sum,r)=>sum+grades(r).reduce((a,b)=>a+b,0),0)/(3*rows.length);
const pretty=n=>n.toFixed(1).replace('.',',');
function stats(x){
 const all=choices(x.code),rows=all.filter(complete);
 return {votes:rows.length,mean:rows.length?average(rows):0,blocked:all.some(r=>r.choice==='g'),wows:all.filter(r=>r.wow).length}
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
 save(x.code,me.choice,me.note,true,grades(me),!me.wow);
 draw();
 if(!dlg.open){
  wowButtons[x.code]?.focus({preventScroll:true});
  return
 }
 // A WOW mark never submits or discards a draft error note.
 if(!view.includes(x)&&$('note').value.trim()===me.note){
  if(!view.length)dlg.close();
  else zoom(view[Math.min(Math.max(0,idx),view.length-1)]);
  return
 }
 wowCaption($('wowZoom'),x);
 $('pos').textContent=view.includes(x)?(view.indexOf(x)+1)+' / '+view.length:'—';
}
function rateCaption(el,x){
 const r=mine(x.code),s=stats(x);
 const label=complete(r)?'Puanım '+pretty(average([r])):rated(r)?'Puanı tamamla':'Puan ver';
 el.textContent='★ '+label+(s.votes?' · Ort. '+pretty(s.mean):'');
 el.setAttribute('aria-label',x.code+' · '+el.textContent)
}
function setGrade(i,n){
 const code=current.code,me=mine(code),next=[...grades(me)];
 next[i]=next[i]===n?0:n;
 save(code,me.choice,me.note,true,next);
 draw();paintScores();
}
function paintScores(){
 const me=mine(current.code),s=stats(current);
 $('avg').textContent=s.votes?'Ortalama '+pretty(s.mean)+'/5 · '+s.votes+' kişi':'Henüz ortalama yok';
 const grade=$('grade');
 if(!grade.children.length)criteria.forEach((name,i)=>{
  const group=document.createElement('div'),title=document.createElement('span');
  group.setAttribute('role','group');group.setAttribute('aria-label',name);
  title.textContent=name;group.append(title);
  for(let n=1;n<=5;n++){
   const b=document.createElement('button');b.textContent=n;
   b.setAttribute('aria-label',name+' · '+n+' / 5');
   b.onclick=()=>setGrade(i,n);group.append(b)
  }
  grade.append(group)
 });
 Array.from(grade.children).forEach((g,i)=>Array.from(g.children).slice(1).forEach((b,j)=>b.setAttribute('aria-pressed',String(grades(me)[i]===j+1))));
 const progress=complete(me)?'Puanın '+pretty(average([me]))+'/5.':rated(me)?'Ortalamaya katılmak için üç alanı da puanla.':'1 en düşük, 5 en yüksek puan.';
 const info=!current.cover?'Yalnızca değerlendirme.':s.blocked?'Gitsin oyu olduğu için kapak adayı değil.':'En yüksek ortalama bu seçeneğin kapağını belirler.';
 $('scoreInfo').textContent=progress+' '+info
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
 if(me.choice||me.note||rated(me)||me.wow)rows.unshift({...me,person});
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
  const {choice,note,version,scores,wow}=row;
  const entry={choice,note,version,scores,wow,dirty:false};
  records.set(row.code,entry);persist(row.code,entry)
 }
 if(!shared.has(row.code))shared.set(row.code,new Map());
 const m=shared.get(row.code);
 if(row.choice||row.note||rated(row)||row.wow)m.set(row.person,row);else m.delete(row.person)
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
    pick($('pick'),current);showOthers();paintScores();wowCaption($('wowZoom'),current);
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
     body:JSON.stringify({token,code,choice,note,version,scores:row.scores,wow:row.wow}),keepalive:true,signal:AbortSignal.timeout(16000)});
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
function save(code,choice,note,remember=true,scores=grades(mine(code)),wow=!!mine(code).wow){
 const before=mine(code);
 if(before.choice===choice&&before.note===note&&!!before.wow===wow&&grades(before).every((v,i)=>scores[i]===v))return;
 if(remember)historyStack.push({code,choice:before.choice,note:before.note,scores:grades(before),wow:!!before.wow});
 const row={choice,note,scores,wow,version:Math.max(Date.now(),before.version+1),dirty:true};
 records.set(code,row);persist(code,row);syncStatus();send()
}
function choose(x,choice){
 const i=view.indexOf(x),me=mine(x.code);
 const note=dlg.open?$('note').value.trim():me.note;
 save(x.code,choice,note);
 draw();
 if(dlg.open){
  if(!view.length){if(!library||lib.allowLeave())dlg.close()}
  else zoom(view.includes(x)?x:view[Math.min(Math.max(i,0),view.length-1)])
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
function noteCaption(el,code){
 el.replaceChildren();
 const rows=choices(code),k=rows.filter(x=>x.choice==='k').length,g=rows.filter(x=>x.choice==='g').length,notes=rows.filter(x=>x.note).length;
 for(const [cls,title] of [['yes',k?'✓ '+k:''],['no',g?'✕ '+g:''],['count',notes?notes+' not':'']]){
  if(!title)continue;const s=document.createElement('span');s.className=cls;s.textContent=title;el.append(s)
 }
 const t=document.createElement('span');t.textContent=mine(code).note?'Notumu düzenle':'Hata notu ekle';el.append(t);
 el.setAttribute('aria-label',code+' · '+k+' Kalsın · '+g+' Gitsin · '+notes+' not · '+t.textContent)
}
function draw(){
 if(library&&!synced)return;
 $('grid').removeAttribute('aria-busy');
 const q=fold($('q').value),f=$('family').value,model=$('model').value;
 const matches=x=>(!hasText||x.text)&&(!f||(teams?x.series===f||x.palette===f:lucea?x.desc===f:x.family.includes(f)));
 const base=library?data.filter(album.visible):data;
 if(library&&!wowPage)album.summary(base);
 let all=base.filter(x=>matches(x)&&(!model||x.model===model)&&(!q||x.search.includes(q)));
 if(wowPage){
  all=all.map(x=>({x,...stats(x)})).filter(r=>r.wows&&!r.blocked&&!r.x.review)
   .sort((a,b)=>b.wows-a.wows||b.mean-a.mean||a.x.code.localeCompare(b.x.code)).map(r=>r.x);
 }
 if(library)all=album.filter(all);
 const sorted=all.map(x=>({x,...stats(x)})).filter(x=>x.votes)
  .sort((a,b)=>b.mean-a.mean||b.votes-a.votes||a.x.code.localeCompare(b.x.code));
 const lists={all,rated:sorted.map(v=>v.x),pending:all.filter(x=>wowPage?mine(x.code).wow:library?!album.accepted(x):!mine(x.code).choice),keep:all.filter(x=>library?album.accepted(x):mine(x.code).choice==='k'),notes:all.filter(x=>choices(x.code).some(r=>r.note))};
 if(library)lists.reviewWow=all.filter(x=>stats(x).wows);
 const grouped=library?album.group(lists[mode]):lists[mode].map(x=>[x]);
 view=grouped.flat();
 for(const k of modes){
  $(k).setAttribute('aria-pressed',String(k===mode));
  $(k).textContent=({pending:wowPage?'Benimkiler':'Bekleyen',keep:'Kalsın',all:'Tümü',notes:'Notlar',rated:'Puanlar',reviewWow:'✦ WOW'})[k]+' '+(library?album.count(lists[k]):lists[k].length)
 }
 $('undo').disabled=!historyStack.length;
 const cards=document.createDocumentFragment();
 for(const code in wowButtons)delete wowButtons[code];
 for(const list of grouped.slice(0,shown)){
  const x=library?album.face(list):list[0];
  const el=$('card').content.firstElementChild.cloneNode(true),getPart=s=>el.querySelector(s),img=getPart('img');
  img.src=x.src;img.alt=lucea?x.title+' · '+x.desc:x.title;
  const photo=getPart('.photo');photo.onclick=()=>zoom(x);photo.setAttribute('aria-label',img.alt+' · '+x.code+' · Büyüt');
  getPart('.name').textContent=x.title;getPart('.caption span').textContent=x.desc;getPart('.caption span:last-child').textContent=x.code;
  if(library){lib.card(el,x);album.decorate(el,x,list)}
  if(lucea){
   getPart('.name').textContent=x.model;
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
  const rate=getPart('.rate');rateCaption(rate,x);rate.onclick=()=>zoom(x,false,true);
  pick(getPart('.pick'),x);
  const btn=getPart('.write');noteCaption(btn,x.code);btn.onclick=()=>zoom(x,true);
  cards.append(el)
 }
 $('grid').replaceChildren(cards);
 if(library)$('empty').textContent='Bu filtrelere uygun kayıt bulunamadı.';
 if(wowPage)$('empty').textContent=q||f||mode!=='all'?'Bu filtreye uygun WOW seçimi yok.':'Henüz öncelikli kare yok. Styling seçimi veya Lucea sekmesinde fotoğrafın sol üstündeki ✦ WOW düğmesine dokun.';
 $('empty').hidden=view.length>0;$('more').hidden=grouped.length<=shown
}
function showOthers(){
 const box=$('others');box.replaceChildren();
 const rows=others(current.code);
 for(const r of rows){
  const p=document.createElement('p'),s=document.createElement('b');
  s.textContent='Katılımcı '+r.person+' · '+label(r.choice)+(r.wow?' · ✦ WOW':'');p.append(s,document.createTextNode(r.note));
  if(rated(r)){
   const line=document.createElement('span');line.className='peer';
   line.textContent=criteria.map((c,i)=>c+' '+(grades(r)[i]||'–')).join(' · ');p.append(line)
  }
  box.append(p)
 }
}
function zoom(x,focus=false,rate=false){
 if(library&&current&&!lib.allowLeave())return;
 current=x;$('pos').textContent=(view.indexOf(x)+1)+' / '+view.length;
 if(library){lib.open(x);album.modal(x)}
 $('big').src=x.full||x.src;$('big').alt=lucea?x.title+' · '+x.desc:x.title;$('label').textContent=x.title;
 $('details').textContent=[x.desc,x.info?.description,x.scene,x.palette,x.ref,x.code].filter(Boolean).join(' · ');$('note').value=mine(x.code).note;
 pick($('pick'),x);noteStatus();showOthers();paintScores();wowCaption($('wowZoom'),x);
 if(!dlg.open)dlg.showModal();
 dlg.scrollTop=0;
 if(rate)$('grade').scrollIntoView({block:'nearest'});
 if(focus){$('note').focus();$('note').scrollIntoView({block:'center'})}
}
function saveNote(){
 const {code}=current;save(code,mine(code).choice,$('note').value.trim());
 $('note').value=mine(code).note;noteStatus();draw();showOthers();
 if(view.includes(current))$('pos').textContent=(view.indexOf(current)+1)+' / '+view.length;
 else if(!library||lib.allowLeave())dlg.close()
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
function closeCheck(){if(library&&!lib.allowLeave())return false;return !current||$('note').value.trim()===mine(current.code).note||window.confirm('Kaydetmediğin notu silip kapatmak istiyor musun?')}
$('close').onclick=()=>{if(closeCheck())dlg.close()};
dlg.oncancel=e=>{if(!closeCheck())e.preventDefault()};
dlg.onclose=()=>{
 if(library)lib.close();
 current=null;draw()
};
dlg.onkeydown=e=>{
 if(e.target===$('note')||e.target===$('pBody')||e.altKey||e.metaKey||e.ctrlKey)return;
 if(e.key==='ArrowLeft')step(-1);if(e.key==='ArrowRight')step(1);
 if(!e.repeat&&['g','k'].includes(e.key))choose(current,e.key)
 if(!e.repeat&&e.key.toLowerCase()==='w')toggleWow(current)
};
let touchStart;
$('big').ontouchstart=e=>{touchStart=e.touches.length===1?e.touches[0]:null};
$('big').ontouchend=e=>{
 if(!touchStart||e.touches.length)return;
 const dx=e.changedTouches[0].clientX-touchStart.clientX,dy=e.changedTouches[0].clientY-touchStart.clientY;
 if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.4)step(dx>0?-1:1);
 touchStart=null
};
$('undo').onclick=()=>{const prev=historyStack.pop();if(!prev)return;save(prev.code,prev.choice,prev.note,false,prev.scores,prev.wow);draw()};
const reset=()=>{shown=lucea?data.length:48;draw();window.scrollTo(0,0)};
for(const k of modes)$(k).onclick=()=>{mode=k;reset()};
$('family').onchange=reset;$('model').onchange=reset;$('q').oninput=reset;$('more').onclick=()=>{shown+=48;draw()};
function retry(){if(params.get('sekme')==='eksik')return;refresh();send();if(library)album.sync()}
$('retry').onclick=()=>{if(!data.length)location.reload();else retry()};
window.addEventListener('online',retry);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)retry()});
window.addEventListener('storage',e=>{
 if(!e.key?.startsWith(key))return;
 const code=e.key.slice(key.length);
 if(!/^[LPG]\d+$/.test(code)||!data.some(x=>x.code===code))return;
 loadRecord(code);draw();
 if(dlg.open&&current?.code===code){
  wowCaption($('wowZoom'),current);pick($('pick'),current);paintScores();
 }
});
async function readGallery(file){
 const res=await fetch('./'+file+'.json?v=19',{cache:'no-cache'});
 if(!res.ok)throw Error();
 return res.json()
}
async function start(){
 if(params.get('sekme')==='eksik')return openMissing();
 $(inspiration?'inspirationList':lucea?'luceaList':wowPage?'wowList':'normalList').setAttribute('aria-current','page');
 if(lucea){
  $('pageTitle').textContent='Lucea';
  document.title='Lucea · '+({renk:'Renkler',katalog:'Renk ve model kataloğu',takimlar:'Sehpa takımları'})[gallery];
  mode='all'
 }
 const file=lucea?(gallery==='renk'?'lucea':'lucea-'+gallery):'fotograflar';
 if(library){
  lib=await openLibrary();
  data=lib.items;mode='all'
 }else data=await readGallery(file);
 if(wowPage){
  const extra=await Promise.all(['lucea-katalog','lucea-takimlar'].map(readGallery));
  const pool=new Map(data.map(x=>[x.code,x]));
  for(const x of extra.flat())pool.set(x.code,{...pool.get(x.code),...x});
  data=[...pool.values()];
  $('app').classList.add('wowPage');
  $('pageTitle').textContent='WOW seçkisi';document.title='Lagoma · WOW seçkisi';
  mode='all'
 }
 const hex=bytes=>Array.from(bytes,v=>v.toString(16).padStart(2,'0')).join('');
 token=get('visitor');
 if(typeof token!=='string'||!/^[a-f0-9]{64}$/.test(token)){token=hex(crypto.getRandomValues(new Uint8Array(32)));persist('visitor',token)}
 person=hex(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(token)))).slice(0,7).toUpperCase();
 for(const x of data){x.search=fold([x.title,x.desc,x.code,...x.family,x.ref,x.series,x.palette,x.scene,x.summary,x.layout,x.vibe,x.tags?.join(' '),x.room,x.info?.name,x.info?.description,x.info?.styles?.join(' '),x.text&&lib?.texts[x.text]].join(' '));loadRecord(x.code)}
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
 const code=(params.get('kod')||'').toUpperCase();
 if(/^[LPG][0-9]{4}$/.test(code)&&data.some(x=>x.code===code)){$('q').value=code;mode='all'}
 $('summary').textContent='Ortak seçimler yükleniyor…';

 if(wowPage){
  $('summary').textContent='Instagram, ana sayfa ve blog için en çok WOW alan kareler önce gelir.';
  $('wowIntro').textContent='Styling ve Lucea ürün fotoğrafları burada birleşir. Gitsin oyu alanlar bu listede görünmez.';
 }
 if(library)lib.init();
 if(lucea)$('summary').textContent=({renk:'3 model · 31 fotoğraf. Yalnızca orijinal renkler kapak adayıdır.',katalog:'86 fotoğraf · Tekli sehpalar, ikili ve üçlü takımlar.',takimlar:'68 fotoğraf · Yeni seride 16, önceki seride 52 takım.'})[gallery]+' Aynı fotoğrafın tüm galerilerde tek kaydı var.';
 for(const id of ['tools','modes','undo'])$(id).hidden=false;
 if(library)$('grid').setAttribute('aria-busy','true');
 draw();retry();setInterval(()=>{if(!document.hidden)retry()},20000)
}
start().catch(()=>{$('status').textContent='Liste yüklenemedi';$('alert').hidden=false;$('failure').textContent='Fotoğraflar açılamadı.'});
