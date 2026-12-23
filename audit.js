'use strict';
const cutouts=(()=>{
 const statuses={all:'Tümü',pending:'Bekleyen',error:'Hatalı',ok:'Sorunsuz',covers:'Kapaklar',banners:'Bannerlar'};
 const buttons=new Map();
 let filter='all';
 function state(x){
  const r=revisions.get(x);
  return r.requested?'error':r.checked?'ok':'pending'
 }
 function node(tag,cls,text){
  const el=document.createElement(tag);el.className=cls;
  if(text)el.textContent=text;
  return el
 }
 function link(href,label){
  const a=node('a','auditLink',label+' ↗');
  a.href=href;a.target='_blank';a.rel='noopener';return a
 }
 function sources(x){
  const box=node('details','sources');
  box.append(node('summary','',x.sources.length===1?'Mağazadaki konumu':x.sources.length+' konumda kullanılıyor'));
  for(const s of x.sources){
   const text=[s.area,s.title,s.label,s.slot?s.slot+'. görsel':''].filter(Boolean).join(' · ');
   box.append(link('https://lagoma.com'+s.href,text))
  }
  return box
 }
 function magnify(button,on){
  $('auditViewport').classList.toggle('magnified',on);
  button.setAttribute('aria-pressed',String(on));
  button.textContent=on?'Sığdır':'Yakınlaştır';
  if(on){
   const viewport=$('auditViewport');
   viewport.scrollLeft=(viewport.scrollWidth-viewport.clientWidth)/2;
   viewport.scrollTop=(viewport.scrollHeight-viewport.clientHeight)/2
  }
 }
 function refreshCover(x){
  const info=$('auditInfo'),previous=info.querySelector('.makeCover');
  if(previous)previous.replaceWith(coverPicker.button(x));
  else info.prepend(coverPicker.button(x))
 }
 function detail(x){
  const box=$('auditInfo');
  const plus=node('button','shade');
  plus.onclick=()=>magnify(plus,plus.getAttribute('aria-pressed')!=='true');
  magnify(plus,false);
  box.replaceChildren(plus,link(x.full,'Tam boy aç'));
  refreshCover(x);
  box.querySelector('.makeCover').after(bannerPicker.button(x));
  if(x.surface==='Şeffaf'){
   const dark=node('button','shade','Koyu fon');
   const update=()=>dark.setAttribute('aria-pressed',String($('canvasBox').classList.contains('dark')));
   dark.onclick=()=>{$('canvasBox').classList.toggle('dark');update()};
   update();box.append(dark)
  }else $('canvasBox').classList.remove('dark');
  $('canvasBox').classList.toggle('transparent',x.surface==='Şeffaf');
  const size=node('span','pixelSize');
  box.append(size);
  $('big').onload=()=>{size.textContent=$('big').naturalWidth+' × '+$('big').naturalHeight+' px'};
  $('big').onerror=()=>{size.textContent='Görsel açılamadı';size.classList.add('error')};
  $('modalStatus').replaceChildren(sources(x))
 }
 async function load(){
  if(params.get('secim')==='kapak')filter='covers';
  if(params.get('secim')==='banner')filter='banners';
  $('app').classList.add('audit');
  const viewport=node('div','');viewport.id='auditViewport';
  $('canvasBox').before(viewport);viewport.append($('canvasBox'));
  $('cutoutList').setAttribute('aria-current','page');
  $('pageTitle').textContent='Dekupe denetimi';
  document.title='Lagoma · Dekupe denetimi';
  $('wowIntro').textContent='Görseli açıp hatalı bölgeyi işaretle. Not eklediğinde görsel Hatalı listesine girer. Sorunsuz seçersen notlar korunur.';
  $('wowIntro').nextElementSibling.textContent='İşaretler ekipçe görünür. Mağazadaki görseller değişmez.';
  const items=await readGallery('dekupe');
  for(const x of items){
   x.full='https://lagoma.com/cdn/shop/files/'+encodeURIComponent(x.file);
   x.src=x.full+'?width=640';
   x.search=fold([x.code,x.title,x.desc,x.file,...x.sources.flatMap(s=>[s.title,s.label])].join(' '))
  }
  for(const [key,text] of Object.entries(statuses)){
   const b=node('button','',text);b.dataset.state=key;
   b.onclick=()=>{filter=key;reset()};
   buttons.set(key,b);$('auditModes').append(b)
  }
  for(const f of [...new Set(items.map(x=>x.family))].sort((a,b)=>a.localeCompare(b,'tr')))$('family').add(new Option(f,f));
  $('model').replaceChildren(new Option('Tüm fonlar',''),new Option('Şeffaf','Şeffaf'),new Option('Düz fon','Düz fon'));
  $('model').setAttribute('aria-label','Görsel fonu');
  $('q').placeholder='Ürün, renk, kod veya not';$('q').setAttribute('aria-label',$('q').placeholder);
  const code=params.get('kod')?.toUpperCase();
  if(items.some(x=>x.code===code))$('q').value=code;
  for(const name of ['tools','auditModes','model','auditInfo'])$(name).hidden=false;
  for(const name of ['all','notes','wowZoom','wowInfo','pick','others','zoomFile'])$(name).hidden=true;
  dlg.querySelector('.annotate').hidden=true;
  const transparent=items.filter(x=>x.surface==='Şeffaf').length;
  $('summary').textContent=items.length+' benzersiz görsel · '+transparent+' şeffaf · '+(items.length-transparent)+' düz fonlu · 22 Aralık 2026 taraması';
  return items
 }
 function card(x){
  const el=$('card').content.firstElementChild.cloneNode(true);
  el.querySelectorAll('.pick,.wow,.download,.write').forEach(n=>n.remove());
  const image=el.querySelector('img'),photo=el.querySelector('.photo');
  image.alt=[x.title,x.desc].filter(Boolean).join(' · ');
  photo.setAttribute('aria-label',image.alt+' · '+x.code+' · Denetle');
  photo.onclick=()=>zoom(x);
  const status=node('span','auditState '+(revisions.ready?state(x):''),revisions.ready?statuses[state(x)]:'…');
  photo.append(status);
  image.onerror=()=>{status.textContent='Açılamadı';status.className='auditState error'};
  photo.classList.toggle('transparent',x.surface==='Şeffaf');
  image.src=x.src;
  el.querySelector('.name').textContent=x.title;
  el.querySelector('.caption').before(node('div','variant',x.desc));
  el.querySelector('.caption span').textContent=x.surface;
  el.querySelector('.caption span:last-child').textContent=x.code;
  revisions.card(el,x);
  el.querySelector('.revTools').append(coverPicker.button(x),bannerPicker.button(x));
  el.append(sources(x));
  return el
 }
 function draw(){
  if(!synced)return;
  const f=$('family').value,surface=$('model').value,q=fold($('q').value);
  const all=data.filter(x=>(!f||x.family===f)&&(!surface||x.surface===surface)&&
   (!q||x.search.includes(q)||revisions.get(x).marks.some(m=>fold(m.note).includes(q))));
  const lists={all,pending:[],error:[],ok:[],covers:all.filter(coverPicker.selected),banners:bannerPicker.list(all)};
  for(const x of all)lists[state(x)].push(x);
  for(const [k,b] of buttons){
   const ready=k==='banners'?bannerPicker.ready():k==='covers'?coverPicker.ready():k==='all'||revisions.ready;
   const count=node('span','modeCount',ready?String(lists[k].length):'…');
   b.replaceChildren(statuses[k]+' ',count);
   b.disabled=!ready;
   b.setAttribute('aria-pressed',String(filter===k))
  }
  view=lists[filter];
  $('status').textContent=revisions.ready?(data.filter(x=>state(x)!=='pending').length+' / '+data.length+' denetlendi'):'İşaretler yükleniyor…';
  $('grid').replaceChildren(...view.slice(0,shown).map(card));
  $('more').hidden=view.length<=shown;
  $('empty').textContent=filter==='error'&&!q&&!surface&&!f?'Henüz hatalı olarak işaretlenen görsel yok.':'Bu filtreye uygun görsel bulunamadı.';
  $('empty').hidden=!!view.length
 }
 return {load,draw,detail,refreshCover}
})();
