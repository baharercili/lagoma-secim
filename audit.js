'use strict';
const cutouts=(()=>{
 const flagged=new Set(["D471BE615","DBC71538A","DA001127F","DD6FA72F4","DE66641B2","D1387DAD6"]);
 const excluded70=new Set(["D1975D225","DC81A25E6","D1387DAD6","D182F4C41","DBE688494","D26DF2DCA","DA800872D","D698FC0E8","D8B02E1DE","D7BA71943","DBCF919A5","DF0E02C03","D8152659D","DCBE52AEE","DF4CBD5F6","DE3265E63","DB5B2F5BE","DFAF10A7B","D491275ED","D5E1BB730","DA9A45F59","D495C3CE6","DA6F18E7F","DA8BB16D5","DDC778235","D95796950","D797DDD4A","D9ACDDF84","DF9C2A415","DDAE483B1","DE4E3D466","D44859D03","D234024C1","D5B426441","D4D932DAB","D2286FFE7","D5A4050DA","DCF758BD0","D8355EF08","DA2328BD4","D471BE615","DA001127F","DBC71538A","D7584AC41","DA9DA42BB","D089DB8D0","D551D1C5C","D304D2DCC","DDF917CC8","D95951E15","D10E2A61B","D3C6165FD","D5CAFBDB7","DB91C8FAE","D9E41B0E7","D4636E8CA","D44452B6B","DD6FA72F4","DD5AE6116","DF2D89EA9","D43B5B227","DE66641B2","DC9F78871","D7A177D5E","D50A16D3D"]);
 const statuses={all:'Güncel',archive:'Yayından çıkanlar',pending:'Bekleyen',error:'Hatalı',ok:'Sorunsuz',covers:'Kapaklar',banners:'Bannerlar'};
 const buttons=new Map();
 let filter='all';
 function state(x){
  const r=revisions.get(x);
  return (r.requested||(flagged.has(x.code)&&r.version<=1))?'error':r.checked?'ok':'pending'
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
  box.append(node('summary','',excluded70.has(x.code)?'Önceki kullanım yerleri':x.sources.length===1?'Mağazadaki konumu':x.sources.length+' konumda kullanılıyor'));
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
  if(params.get('secim')==='arsiv')filter='archive';
  if(params.get('secim')==='kapak')filter='covers';
  if(params.get('secim')==='banner')filter='banners';
  $('app').classList.add('audit');
  const viewport=node('div','');viewport.id='auditViewport';
  $('canvasBox').before(viewport);viewport.append($('canvasBox'));
  $('cutoutList').setAttribute('aria-current','page');
  $('pageTitle').textContent='Dekupe denetimi';
  document.title='Lagoma · Dekupe denetimi';
  $('wowIntro').textContent='Küçük görsellerden renk veya açı seç. İşaretin yalnızca seçtiğin kareye uygulanır.';
  $('wowIntro').nextElementSibling.textContent='Her açı ve renk ayrı değerlendirilir. Fon hataları Hatalı bölümünde de görünür.';
  const items=await readGallery('dekupe');
  const catalog=typeof productCards69!=='undefined'&&productCards69.cutIndex?productCards69.cutIndex():new Map();
  const known=new Set(items.map(x=>x.code));
  for(const [code,r]of catalog)if(!known.has(code))items.push({...r,sources:[...r.sources]});
  for(const x of items){
   const fresh=catalog.get(x.code);
   if(fresh&&fresh.file===x.file){
    x.sources=[...fresh.sources.map(s=>({...s,slot:x.sources.find(w=>w.href===s.href)?.slot||0})),...x.sources.filter(s=>!fresh.sources.some(y=>y.href===s.href))];
    x.title=fresh.title;x.desc=fresh.desc||x.desc;
   }
  }
  for(const x of items){
   x.full='https://lagoma.com/cdn/shop/files/'+encodeURIComponent(x.file);
   x.src=x.full+'?width=640';
   const [group,title]=lagomaProducts.resolve(x,true);
   x.productGroup=group;x.productTitle=title;
   if(/^harmonia (orta|yan)$/.test(group)){
    x.productGroup='harmonia yuvarlak '+group.split(' ')[1]+' sehpa';
    x.productTitle=group.endsWith('yan')?'Harmonia Yuvarlak Yan Sehpa':'Harmonia Yuvarlak Orta Sehpa';
    if(!x.desc)x.desc=x.title.split(' - ').pop().split(' yuvarlak ')[0]
   }
   const direct=x.sources.find(s=>s.area==='Ürün'||s.area==='Yedek parça');
   const canonicalProduct=direct?.href?.split('?')[0]||x.productTitle;
   x.productGroup=[canonicalProduct,fold(x.desc||''),excluded70.has(x.code)?'eski':'yeni'].join('/');
   x.search=fold([x.code,x.productTitle,x.title,x.desc,x.file,...x.sources.flatMap(s=>[s.title,s.label])].join(' '))
  }
  for(const [key,text] of Object.entries(statuses)){
   const b=node('button','',text);b.dataset.state=key;
   b.onclick=()=>{filter=key;reset()};
   buttons.set(key,b);$('auditModes').append(b)
  }
  // Keep the original catalog strips reachable only here. Their asset votes
  // stay separate from the audit counts and D-code revision records.
  if(typeof productCards69!=='undefined'&&productCards69.catalogRefs){
   const {studio,teams}=productCards69.catalogRefs();
   for(const [label,seq] of [['Takım dekupeleri',teams],['Stüdyo görselleri',studio]]){
    if(!seq.length)continue;
    const b=node('button','',label);b.type='button';
    b.onclick=async()=>{
     // The D-code review screen normally only loads audit records. Load shared
     // asset choices before opening the old catalog strips, as on product cards.
     const controls=$('auditModes').querySelectorAll('button:not([data-state])');
     for(const el of controls)el.disabled=true;
     try{
      await refresh();
      if(!dlg.open&&!$('localGallery').open){
       draw();
       lgCollection.display({name:label,label:'Katalog',catalogStrip:true},seq)
      }
     }finally{for(const el of controls)el.disabled=false}
    };
    $('auditModes').append(b)
   }
  }
  for(const f of [...new Set(items.map(x=>x.family))].sort((a,b)=>a.localeCompare(b,'tr')))$('family').add(new Option(f,f));
  $('model').replaceChildren(new Option('Tüm fonlar',''),new Option('Şeffaf','Şeffaf'),new Option('Düz fon','Düz fon'));
  $('model').setAttribute('aria-label','Görsel fonu');
  $('q').placeholder='Ürün, renk, kod veya not';$('q').setAttribute('aria-label',$('q').placeholder);
  const code=params.get('kod')?.toUpperCase();
  if(items.some(x=>x.code===code)){$('q').value=code;if(excluded70.has(code))filter='archive'}
  for(const name of ['tools','auditModes','model','auditInfo'])$(name).hidden=false;
  for(const name of ['all','notes','wowZoom','wowInfo','pick','others','zoomFile'])$(name).hidden=true;
  dlg.querySelector('.annotate').hidden=true;
  const transparent=items.filter(x=>x.surface==='Şeffaf').length;
  $('summary').textContent=items.length+' benzersiz görsel · '+transparent+' şeffaf · '+(items.length-transparent)+' düz fonlu · 26 Aralık 2026 denetimi';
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
  if(flagged.has(x.code)&&state(x)==='error')status.textContent='Fon hatası';
  if(excluded70.has(x.code))status.textContent='Yayından çıktı · '+status.textContent;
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
 const picks=new Map();
 const canonical=t=>fold(t).replace(/\s+/g,' ').trim();
 function productName(x){
  const direct=x.sources.find(s=>s.area==='Ürün'||s.area==='Yedek parça');
  if(direct)return direct.title;
  const collection=x.sources.find(s=>s.area==='Koleksiyon'&&s.title&&!/takım|koleksiyon/i.test(s.title));
  if(collection)return collection.title;
  const set=x.sources.find(s=>s.area==='Takım'&&s.label?.includes(' · '));
  if(set){const title=set.label.split(' · ')[0].trim();return (canonical(title).startsWith(canonical(x.family))?'':x.family+' ')+title}
  return x.title
 }
 function productGroups(items){
  const byName=new Map();
  for(const x of items){
   const title=x.productTitle||productName(x),key=x.productGroup||canonical(x.family)+'/'+canonical(title);
   if(!byName.has(key))byName.set(key,{title,key,items:[]});
   byName.get(key).items.push(x)
  }
  return [...byName.values()]
 }
 function productCard(group){
  const {key,title,items}=group;
  const x=items.find(y=>y.code===picks.get(key))||items[0],el=card(x);
  el.querySelector('.name').textContent=x.productTitle||title;
  el.dataset.product=key;
  if(items.length<2)return el;
  const row=node('div','dekupeStrip thumbs'),index=items.indexOf(x);
  const summary=node('div','dekupeCount',(index+1)+' / '+items.length+' görsel');
  const bad=items.filter(y=>state(y)==='error').length;
  if(bad)summary.append(node('span','dekupeBad',bad+' hatalı'));
  row.setAttribute('role','group');row.setAttribute('aria-label',title+' görselleri');
  for(const y of items){
   const b=node('button','thumb');b.type='button';b.setAttribute('aria-pressed',String(x===y));
   b.dataset.quality=state(y);b.title=[y.desc,y.code,statuses[state(y)]].filter(Boolean).join(' · ');b.setAttribute('aria-label',b.title);
   const im=node('img','');im.alt='';im.loading='lazy';im.src=y.full+'?width=140';b.append(im);
   b.onclick=()=>{picks.set(key,y.code);const next=productCard(group);el.replaceWith(next);next.querySelector('.thumb[aria-pressed=true]').focus({preventScroll:true})};
   row.append(b)
  }
  el.querySelector('.photo').after(summary,row);
  return el
 }
 function draw(){
  if(!synced)return;
  const f=$('family').value,surface=$('model').value,q=fold($('q').value);
  const all=data.filter(x=>(!f||x.family===f)&&(!surface||x.surface===surface)&&
   (!q||x.search.includes(q)||revisions.get(x).marks.some(m=>fold(m.note).includes(q))));
  const current=all.filter(x=>!excluded70.has(x.code));
  const archive=all.filter(x=>excluded70.has(x.code));
  const lists={all:current,archive,pending:[],error:[],ok:[],covers:current.filter(coverPicker.selected),banners:bannerPicker.list(current)};
  for(const x of all){const key=state(x);if(key==='error'||!excluded70.has(x.code))lists[key].push(x)}
  for(const [k,b] of buttons){
   const ready=k==='banners'?bannerPicker.ready():k==='covers'?coverPicker.ready():k==='all'||k==='archive'||revisions.ready;
   const count=node('span','modeCount',ready?String(lists[k].length):'…');
   b.replaceChildren(statuses[k]+' ',count);
   b.disabled=!ready;
   b.setAttribute('aria-pressed',String(filter===k))
  }
  const groups=productGroups(lists[filter]);
  view=groups.flatMap(g=>g.items);
  $('summary').textContent=groups.length+' ürün kartı · '+view.length+' görsel';
  $('status').textContent=revisions.ready?(data.filter(x=>state(x)!=='pending').length+' / '+data.length+' denetlendi'):'İşaretler yükleniyor…';
  $('grid').replaceChildren(...groups.slice(0,shown).map(productCard));
  $('more').hidden=groups.length<=shown;
  $('empty').textContent=filter==='error'&&!q&&!surface&&!f?'Henüz hatalı olarak işaretlenen görsel yok.':'Bu filtreye uygun görsel bulunamadı.';
  $('empty').hidden=!!view.length
 }
 return {load,draw,detail,refreshCover}
})();
