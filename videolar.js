'use strict';
const $=id=>document.getElementById(id);
const qp=new URLSearchParams(location.search);
const node=(tag,cls='',text='')=>{
 const el=document.createElement(tag);
 el.className=cls;el.textContent=text;
 return el
};
const link=(url,text,cls='')=>{
 const a=node('a',cls,text);a.href=url;
 if(url.startsWith('https://')){a.target='_blank';a.rel='noopener noreferrer'}
 return a
};
const fold=s=>s.toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('ı','i').trim();
const unique=values=>Array.from(new Set(values));
const sortText=(a,b)=>a.localeCompare(b,'tr');
const player=$('player'),video=player.querySelector('video');
$('close').onclick=()=>player.close();
player.onclose=()=>{video.pause();video.removeAttribute('src');video.load();video.removeAttribute('poster')};
video.onerror=()=>{$('problem').hidden=!video.hasAttribute('src')};
function watch(row){
 $('problem').hidden=true;
 $('playing').textContent=row.creator+' · '+row.label;
 $('links').replaceChildren(link(row.source,'Videoyu aç ↗'),link(row.reel,'Instagram ↗'));
 video.poster=row.poster;
 video.src=row.source;
 player.showModal();
 video.play().catch(()=>{if(video.error)$('problem').hidden=false})
}
const videoItem=r=>({code:r.url?'VD-'+r.url.split('/d/')[1].split('/')[0]:'V-'+r.id});
const publishedReels=new Set(["DhPf5BVIRT5","DguzeGutAQi","DgQBAtWM-FV","Df7pTI_MPbz","Df7LIirIvv-","Df2NgS_sgmt","DfpJefKoBaD","DVuzub2jAXR","DTf1KXkDGnh","DQhRxsDChhB","DDXfWNWo_7e","C_AiLZ5Os2l","C-qNS18gwo-","C9rVYUiisYv","C1m7FgOtjvu","DeM2GuMO3sm","DQyay4WjKw0","CyvSzesMjam"]);
const published=r=>r.kind==='live'||r.kind==='instagram'&&publishedReels.has(r.id);
const toAdd=x=>!published(x)&&infVotes.matches(videoItem(x),'k');
const requested=r=>r.kind==='instagram'?toAdd(r):r.kind==='drive'&&r.files.some(toAdd);
const modes={
 tumu:['Tümü',r=>r.kind!=='raw','Ham çekimler üst menüde. Drive dosyaları aynı çekimin altında gruplanır.'],
 yok:['Sitede yok',r=>r.kind==='instagram'&&!r.check&&!published(r),'Henüz yayımlanmamış ve ürünü belirlenmiş Reels çekimleri.'],
 eklensin:['Eklenecekler',requested,'Siteye eklenmesini istediğin videolar. Yayınlanana kadar isteğini geri alabilirsin.'],
 var:['Sitede var',published,'Ana sayfada ve ilgili ürünlerde gösterilen videolar. Reels çekimlerini Instagram bağlantısından açabilirsin.'],
 instagram:['Instagram',r=>!!r.reel,'Ortak gönderiler ve ürünle ilişkilendirilen etiketli çekimler. Reels bağlantıları Instagram’da açılır.'],
 drive:['Drive',r=>r.kind==='drive','Klasörlere göre gruplandı. Mağazadaki kurguyla aynı olabilecek dosyaların yayın durumu açık bırakıldı.'],
 kontrol:['Kontrol',r=>!!r.check,'Ürün, kurgu veya kampanya bilgisi kontrol bekliyor. Bu kayıtlar otomatik olarak Sitede yok listesine girmez.'],
 ham:['Ham çekimler',r=>r.kind==='raw','Ham görüntüler yalnızca bu listede. Dosyalar mevcut Drive izinleriyle açılır.']
};
const buttons=new Map();
let mode=Object.hasOwn(modes,qp.get('filtre'))?qp.get('filtre'):'tumu';
const rawTab=mode==='ham';
if(rawTab){
 $('videoList').removeAttribute('aria-current');$('rawList').setAttribute('aria-current','page');
 document.title='Lagoma · Ham çekimler';document.querySelector('h1').textContent='Ham çekimler';
 document.querySelector('.title p').textContent='Orijinal çekimler, ürün ve çekim grubuna göre listelenir.';
 $('views').hidden=true;
}
const shop='https://lagoma.com';
function filesPanel(row){
 const d=node('details','fileList'),files=mode==='eklensin'?row.files.filter(toAdd):row.files,n=files.length;
 const mark=node('summary','',n+' dosya · Drive');
 d.append(mark);
 for(const f of files){
  const a=link(f.url,'');
  const size=(f.bytes/1000000).toLocaleString('tr',{maximumFractionDigits:1});
  a.append(node('span','',f.title),node('small','',f.folder+' · '+size+' MB ↗'));d.append(a);
  if(row.kind==='drive')d.append(infVotes.siteControl(videoItem(f)))
 }
 d.open=mode==='eklensin'||row.kind==='raw'||n===1;
 return d
}
function media(row){
 if(row.kind==='instagram'){
  const a=link(row.reel,'','tile reelPoster');
  a.setAttribute('aria-label',row.creator+' · '+row.label+' · Reels’i izle');
  const img=node('img');img.loading='lazy';img.decoding='async';
  img.alt=row.creator+' · '+row.label;
  const cdn='https://cdn.shopify.com/s/files/1/0565/2978/0790/files/lg-reel-'+row.id.replace(/-$/,'')+(row.id==='Df2NgS_sgmt'?'.jpg':'.webp')+'?width=480';
  const local='./reels/'+row.id+'.webp';
  const missing=()=>{img.remove();a.append(node('span','noPhoto','Instagram’da izle ↗'))};
  img.onerror=()=>{if(!publishedReels.has(row.id)||row.id==='Df2NgS_sgmt'){missing();return}img.onerror=missing;img.src=cdn};
  img.src=row.id==='Df2NgS_sgmt'?cdn:local;
  a.append(img,node('span','play','▶'));return a
 }
 const a=row.source?node('button','tile stream'):row.reel?link(row.reel,'','tile model'):node('div','tile model');
 const photo=row.poster||row.matches[0].photo;
 if(photo){
  const img=node('img');img.loading='lazy';img.alt='';img.src=photo;
  img.onerror=()=>{img.remove();a.prepend(node('span','noPhoto',row.matches[0].name))};
  a.append(img)
 }else a.append(node('span','noPhoto',row.matches[0].name));
 if(row.source){
  a.onclick=()=>watch(row);
  a.setAttribute('aria-label',row.creator+' videosunu oynat');
  a.append(node('span','play','▶'),node('span','duration',Math.floor(row.duration/60)+':'+String(row.duration%60).padStart(2,'0')))
 }else{
  if(row.reel)a.setAttribute('aria-label',row.creator+' · '+row.label+' · Instagram’da izle');
  if(photo)a.append(node('span','ref',row.check?.includes('aday')?'Ürün adayı':'Ürün görseli'))
 }
 return a
}
const photoGroups=new Map(),photoFamilies=new Set();
function card(row,cat){
 const el=node('article','clip '+row.kind);el.dataset.id=row.id;
 const isStore=published(row);
 const caption=node('div','identity');
 const badge=row.files?(row.kind==='raw'?'Ham çekim':'Drive'):isStore?'Sitede var':row.check?'Kontrol':'Sitede yok';
 caption.append(node('span','state'+(row.check?' review':''),badge),node('span','meta',row.date||row.sku||(row.tag?'Etiketli':row.kind==='live'?row.duration+' sn':'Ortak gönderi')));
 const content=node('div','info'),middle=node('div','clipBody');
 const title=node('h2','',row.creator);
 content.append(title,node('p','theme',row.label));
 const products=node('div','targets');
 for(const p of row.matches){
  const a=link(shop+p.url,p.name+' ↗','productLink');
  if(p.kind==='family')a.textContent=p.name+' · Koleksiyon ↗';
  a.title=p.kind==='product'?'Ürün sayfası':p.kind==='family'?'Koleksiyon sayfası':'Kategori sayfası';
  products.append(a)
 }
 content.append(products);
 if(row.reel){
  const actions=node('div','actions');
  if(row.kind==='live'){
   const b=node('button','watch','▶ İzle');b.onclick=()=>watch(row);actions.append(b)
  }
  actions.append(link(row.reel,row.kind==='live'?'Instagram ↗':'Reels’i aç ↗','ig'));
  if(row.repost)actions.append(link(row.repost,'Tekrar paylaşım ↗','repost'));
  content.append(actions);
  if(!isStore)content.append(infVotes.siteControl(videoItem(row)))
 }
 middle.append(media(row),content);el.append(caption,middle);
 if(row.check)el.append(node('p','checkNote','Kontrol · '+row.check));
 if(row.files)el.append(filesPanel(row));
 const foot=node('div','path');
 for(const key of unique(row.matches.map(p=>p.category))){
  foot.append(link(shop+'/collections/'+cat[key][1],cat[key][0]+' ↗'))
 }
 for(const f of unique(row.matches.map(p=>p.family).filter(Boolean))){
  foot.append(link('./?v=33&koleksiyon='+encodeURIComponent(f),f+' fotoğrafları →','back'))
 }
 const shoot=photoGroups.get(row.id)||photoGroups.get(row.creator);
 if(shoot)foot.append(link('./influencer.html?v=inf45&grup='+encodeURIComponent(shoot.id),'Influencer fotoğrafları →','back'));
 el.append(foot);
 return el
}
async function init(){
 const res=await fetch('./videolar.json?v=32',{cache:'no-cache'});
 if(!res.ok)throw new Error('Liste alınamadı');
 const {products,categories,rows}=await res.json();
 const all=Object.values(products),fam=$('family'),cat=$('category'),search=$('search');
 for(const f of unique(all.map(p=>p.family).filter(Boolean)).sort(sortText))fam.add(new Option(f,f));
 for(const [k,[name]] of Object.entries(categories).sort((a,b)=>sortText(a[1][0],b[1][0])))cat.add(new Option(name,k));
 for(const r of rows){
  r.matches=r.products.map(k=>products[k]);
  r.words=fold([r.creator,r.label,r.id,r.date,r.storeName,r.sku,r.reel,r.check,...r.matches.flatMap(p=>[p.name,categories[p.category][0]]),...r.files?.flatMap(f=>[f.title,f.folder])||[]].join(' '))
 }
 await fetch('./influencer.json?v=33').then(r=>r.json()).then(data=>{
  for(const p of Object.values(data.products))photoFamilies.add(p.family);
  for(const group of data.groups){
   photoGroups.set(group.id,group);
   if(group.user)photoGroups.set('@'+group.user,group)
  }
  for(const row of rows){
   const shoot=photoGroups.get(row.id);
   if(shoot?.user)row.words+=' '+fold('@'+shoot.user)
  }
 }).catch(()=>{});
 const order=r=>r.kind==='raw'?5:r.kind==='drive'?4:published(r)?2:r.check?3:r.tag?1:0;
 rows.sort((a,b)=>order(a)-order(b));
 const sum=(list)=>list.reduce((total,r)=>total+(r.files?.length||1),0);
 $('status').textContent=rows.filter(r=>r.reel).length+' Reels · '+sum(rows.filter(r=>r.files))+' Drive dosyası';
 if(rawTab)$('status').textContent=sum(rows.filter(r=>r.kind==='raw'))+' ham video';
 else $('status').textContent=rows.filter(r=>r.reel).length+' Reels · '+sum(rows.filter(r=>r.kind==='drive'))+' Drive dosyası';
 for(const [k,[name]] of Object.entries(modes)){
  if(rawTab||k==='ham')continue;
  const b=node('button','',name+' ');b.append(node('span'));buttons.set(k,b);
  b.onclick=()=>{mode=k;refresh()};$('views').append(b)
 }
 function restore(select,key){
  const value=qp.get(key);
  if(value&&[...select.options].some(x=>x.value===value))select.value=value
 }
 restore(fam,'koleksiyon');restore(cat,'kategori');search.value=qp.get('ara')||'';
 function refresh(event){
  const f=fam.value,c=cat.value,q=fold(search.value).split(/\s+/);
  const base=rows.filter(r=>rawTab===(r.kind==='raw')&&r.matches.some(p=>(!f||f===p.family)&&(!c||c===p.category))&&q.every(t=>r.words.includes(t)));
  for(const [k,b] of buttons){
   const list=base.filter(modes[k][1]);
   b.setAttribute('aria-pressed',String(k===mode));
   b.lastElementChild.textContent=['drive','ham'].includes(k)?sum(list):list.length
  }
  const visible=base.filter(modes[mode][1]);
  const requestedCount=base.reduce((n,r)=>n+(r.kind==='drive'?r.files.filter(toAdd).length:requested(r)?1:0),0);
  if(!rawTab)buttons.get('eklensin').lastElementChild.textContent=requestedCount;
  const clips=visible.filter(r=>r.reel).length,files=mode==='eklensin'?requestedCount-clips:sum(visible.filter(r=>r.files));
  $('count').textContent=[f,c&&categories[c][0],clips&&clips+' video',files&&(visible.length-clips)+' çekim grubu · '+files+' dosya'].filter(Boolean).join(' · ')||'Sonuç yok';
  $('hint').textContent=modes[mode][2];
  $('photoList').href='./influencer.html?v=inf45'+(f&&photoFamilies.has(f)?'&koleksiyon='+encodeURIComponent(f):'');
  $('related').hidden=!f;
  $('related').textContent=f+' fotoğrafları →';
  $('related').href='./?v=33&koleksiyon='+encodeURIComponent(f);
  $('blank').hidden=visible.length>0;
  $('films').replaceChildren(...visible.map(row=>card(row,categories)));
  const url=new URL(location.href);
  for(const [key,val] of [['filtre',mode==='tumu'?'':mode],['koleksiyon',f],['kategori',c],['ara',search.value.trim()]])
   if(val)url.searchParams.set(key,val);else url.searchParams.delete(key);
  history.replaceState(null,'',url);
  if(event!==false&&window.scrollY>0)window.scrollTo(0,0)
 }
 fam.onchange=cat.onchange=search.oninput=refresh;
 $('clear').onclick=()=>{fam.value=cat.value=search.value='';mode=rawTab?'ham':'tumu';refresh()};
 if(!rawTab){
  const photos=rows.flatMap(r=>r.kind==='instagram'?[videoItem(r)]:r.kind==='drive'?r.files.map(videoItem):[]);
  await infVotes.init([{photos,posts:[]}],()=>{
   if(mode==='eklensin'){refresh(false);return}
   const f=fam.value,c=cat.value,words=fold(search.value).split(/\s+/);
   const filtered=rows.filter(r=>r.matches.some(p=>(!f||f===p.family)&&(!c||c===p.category))&&words.every(w=>r.words.includes(w)));
   buttons.get('eklensin').lastElementChild.textContent=filtered.reduce((n,r)=>n+(r.kind==='drive'?r.files.filter(toAdd).length:requested(r)?1:0),0)
  })
 }
 refresh(false)
}
init().catch(()=>{$('status').textContent='Video listesi yüklenemedi';$('blank').hidden=false;$('blank').replaceChildren(link(location.href,'Yeniden dene'))});
