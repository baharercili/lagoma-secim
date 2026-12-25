'use strict';
const $=id=>document.getElementById(id);
const qp=new URLSearchParams(location.search);
const el=(tag,cls='',text='')=>{const x=document.createElement(tag);x.className=cls;x.textContent=text;return x};
const link=(url,text,cls='')=>{
 const a=el('a',cls,text);a.href=url;
 if(url.startsWith('https://')){a.target='_blank';a.rel='noopener noreferrer'}
 return a
};
const button=(name,cls,fn)=>{const b=el('button',cls,name);b.type='button';b.onclick=fn;return b};
const label=g=>g.user?'@'+g.user:g.creator;
const fold=s=>s.toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('ı','i').trim();
const unique=arr=>[...new Set(arr)];
const date=p=>p.date?new Date(p.date+'T12:00:00').toLocaleDateString('tr',{day:'numeric',month:'short',year:'numeric'}):p.label||'Gönderi';
const ig='https://www.instagram.com/';
const permalink=(g,p)=>ig+g.user+'/p/'+p.id+'/';
const preview=(p,small=false)=>p.fromHome?(small?p.src:p.full):'./cekimler/'+(small?'mini/':'')+p.code+'.webp';
const drive=p=>p.igPost?ig+'p/'+p.igPost+'/':p.fromHome?p.full:'https://drive.google.com/file/d/'+p.drive+'/view';
const count=(list,key)=>list.reduce((s,g)=>s+g[key].length,0);
const modes={
 tumu:['Tümü','Çekim grupları ve etiketli hesaplar.'],
 ev:['Gerçek ev','İşaretlediğin kareler ve influencer fotoğrafları.'],
 kareler:['Tüm kareler','Her fotoğraf için karar ver. Seçimi geri almak için aynı düğmeye tekrar dokun.'],
 drive:['Drive','Önizlemeler herkese açık. Asıllar mevcut Drive izinleriyle açılır.'],
 instagram:['Instagram','Yalnızca seçilen Instagram kareleri. Her fotoğrafı ayrı değerlendirebilirsin.'],
 kontrol:['Kontrol','Hesabı, ürünü veya yayın kararı kontrol bekleyen çekimler.']
};
let mode=Object.hasOwn(modes,qp.get('filtre'))?qp.get('filtre'):'tumu';
let active=null,position=0,frames=[];
const viewer=$('viewer'),decision=$('decision');
let redrawAfterClose=false;

const mark=(b,p)=>{b.dataset.inf=infVotes.code(p);infVotes.paint(b)};
function instagramFrame(g,p,small=false){
 const iframe=el('iframe','igFrame');
 iframe.title=label(g)+' · '+date(p);
 iframe.referrerPolicy='strict-origin';iframe.loading=small?'lazy':'eager';
 iframe.src=ig+'p/'+p.id+'/embed/';return iframe
}
function inlinePosts(g){
 const panel=el('div','igPreview');
 let at=0;
 const viewport=el('div','igWindow'),nav=el('div','igNav');
 const prev=button('‹','',()=>change(at-1)),next=button('›','',()=>change(at+1));
 prev.setAttribute('aria-label','Önceki gönderi');next.setAttribute('aria-label','Sonraki gönderi');
 const open=button('','igExpand',()=>openAlbum(g,g.posts,at));
 const source=el('div','igSource'),actions=el('div');
 nav.append(prev,open,next);panel.append(viewport,nav,actions,source);
 function change(index){
  at=(index+g.posts.length)%g.posts.length;
  const p=g.posts[at];
  prev.hidden=next.hidden=g.posts.length<2;
  open.textContent=(at+1)+' / '+g.posts.length+' · '+date(p)+' · Büyüt';
  viewport.replaceChildren(instagramFrame(g,p,true));
  actions.replaceChildren(infVotes.controls(p));
  source.replaceChildren(el('span','',p.album?'Albümün tamamı':'Gönderi'),link(permalink(g,p),'Instagram’da aç ↗'))
 }
 change(0);return panel
}
function frameGrid(g){
 const area=el('section','frameGroup');
 const h=el('h2','sectionName',label(g));
 h.append(el('small','',g.photos.length+' kare'));
 area.append(h,el('p','',g.matches.map(p=>p.name).join(' · ')||g.title));
 const grid=el('div','frameGrid');
 for(const [i,p] of g.photos.entries()){
  const tile=el('article','singleFrame'),b=button('','frame',()=>openAlbum(g,g.photos,i));
  b.setAttribute('aria-label',label(g)+' · '+p.code+' fotoğrafını büyüt');
  b.append(thumb(p,g.title),el('span','total',p.code));
  tile.append(b,infVotes.controls(p));grid.append(tile)
 }
 area.append(grid);return area
}
const thumb=(p,alt,small=true)=>{
 const img=el('img');img.alt=alt;img.loading='lazy';img.decoding='async';img.src=preview(p,small);
 return img
};
function navigate(index){
 position=(index+frames.length)%frames.length;
 const p=frames[position],slide=$('slide'),orig=$('original'),help=$('help');
 $('num').textContent=[position+1+' / '+frames.length,p.code||date(p)].join('  ·  ');
 slide.replaceChildren();
 const saveLabel=el('small','inDialogStatus');
 $('viewerVote').replaceChildren(infVotes.controls(p),saveLabel);infVotes.status();
 help.replaceChildren();
 if(p.code){
  const img=thumb(p,label(active)+' · '+active.title+' · '+p.code,false);
  img.loading='eager';img.onerror=()=>{if(img.parentElement===slide)slide.replaceChildren(el('p','','Önizleme açılamadı. Kaynak bağlantısını kullanabilirsin.'))};
  slide.append(img);orig.href=drive(p);orig.textContent=p.igPost?'Instagram’da aç ↗':'Aslını Drive’da aç ↗';
  if(p.fromHome){
   orig.textContent='Tam boy aç ↗';orig.target='_blank';
   const move=button('Styling’e geri al','textLink',async()=>{move.disabled=true;try{
    if(await infVotes.returnHome(p)){location.assign('./?v=ev47&kod='+p.code);return}
   }catch{}move.textContent='Kaydedilemedi · Yeniden dene';move.disabled=false});
   help.append(move)
  }else if(p.igPost)help.textContent='Instagram · '+label(active);
  else if(p.styling)help.textContent='Aynı kare · '+p.styling;
  else if(p.near&&frames.some(f=>f.code===p.near))help.append(button(p.near+' ile benzer · Diğer kareye git','textLink',()=>navigate(frames.findIndex(f=>f.code===p.near))));
  else help.textContent='Önizleme · Asıl dosya için Drive erişimi gerekir.'
 }else{
  const iframe=instagramFrame(active,p);
  slide.append(iframe);orig.href=permalink(active,p);orig.textContent='Instagram’da aç ↗';
  help.textContent=(p.album?'Karar tüm albüm için geçerli. ':'')+'Önizleme yüklenmezse Instagram’da açabilirsin.'
 }
 for(const [i,b] of [...$('strip').children].entries())b.setAttribute('aria-pressed',String(i===position));
 const cur=$('strip').children[position];
 if(cur)$('strip').scrollLeft=cur.offsetLeft-($('strip').clientWidth-cur.clientWidth)/2
}
function openAlbum(g,items,i){
 active=g;frames=items;
 $('who').textContent=label(g);
 $('what').textContent=items[0].code?g.title:'Instagram · Etiketli gönderiler';
 $('prev').disabled=$('next').disabled=items.length===1;
 $('strip').hidden=items.length<2;
 $('strip').replaceChildren(...items.map((p,j)=>{
  const b=button(p.code?'':date(p),p.code?'tiny':'date',()=>navigate(j));
  mark(b,p);if(p.code)b.append(thumb(p,p.code));return b
 }));
 viewer.showModal();navigate(i)
}
$('prev').onclick=()=>navigate(position-1);
$('next').onclick=()=>navigate(position+1);
$('close').onclick=()=>viewer.close();
viewer.onclose=()=>{if(viewer.open)return;$('slide').replaceChildren();$('strip').replaceChildren();active=null;frames=[]};
viewer.onkeydown=e=>{
 if(['ArrowLeft','ArrowRight'].includes(e.key)&&frames.length>1){
  e.preventDefault();navigate(position+(e.key==='ArrowLeft'?-1:1))
 }
};
let start;
$('slide').ontouchstart=e=>{start=e.touches.length===1?e.touches[0]:null};
$('slide').ontouchend=e=>{
 if(!start||frames.length<2)return;
 const end=e.changedTouches[0],dx=end.clientX-start.clientX;
 if(Math.abs(dx)>45&&Math.abs(dx)>1.5*Math.abs(end.clientY-start.clientY))navigate(position+(dx<0?1:-1));
 start=null
};
function mosaic(g,found){
 const wrap=el('div','mosaic');
 const order=g.photos.map((_,i)=>i);
 if(found>0)order.unshift(...order.splice(found,1));
 const slots=order.slice(0,4);
 wrap.classList.add('n'+slots.length);
 for(const [j,index] of slots.entries()){
  const p=g.photos[index],b=button('','frame',()=>openAlbum(g,g.photos,index));
  b.setAttribute('aria-label',label(g)+' · '+p.code+' fotoğrafını büyüt');
  mark(b,p);b.append(thumb(p,'',j>0));
  if(!j)b.append(el('span','total',g.photos.length+' fotoğraf'));
  if(j===3&&order.length>4)b.append(el('span','more','+'+(order.length-4)));
  wrap.append(b)
 }
 return wrap
}
function postList(g){
 const ul=el('div','postList');
 for(const [i,p] of g.posts.entries()){
  const row=el('div','postRow');
  const b=button('','post',()=>openAlbum(g,g.posts,i));
  const title=[date(p),!p.date?p.id:p.label||''].filter(Boolean).join(' · ');
  b.append(el('span','',title),el('small','',p.album?'Albüm':'Gönderi'));
  b.setAttribute('aria-label',label(g)+' · '+title+' önizle');
  const a=link(permalink(g,p),'↗','jump');
  a.setAttribute('aria-label',title+' Instagram’da aç');a.title='Instagram’da aç';
  mark(b,p);row.append(b,a);ul.append(row)
 }
 return ul
}
function card(g,query){
 const a=el('article','shoot');a.dataset.id=g.id;
 const displayPhotos=g.photos.length>0;
 const idx=g.photos.findIndex(x=>query.some(q=>q&&[x.code,x.styling].includes(q.toUpperCase())));
 if(displayPhotos){
  const cover=g.photos[idx<0?0:idx];
  a.append(mosaic(g,idx));
  const vote=el('div','coverVote');
  vote.append(el('span','',cover.code),infVotes.controls(cover));a.append(vote)
 }else if(g.posts.length)a.append(inlinePosts(g));
 const content=el('div','details'),id=el('div','credit');
 const h=el('h2');
 if(g.user)h.append(link(ig+g.user+'/',label(g)));else h.textContent=g.creator;
 id.append(h);
 if(g.user&&g.creator&&g.id!=='A011')id.append(el('span','meta',g.creator));
 else if(!g.photos.length)id.append(el('span','meta',g.feature?'Seçki':'Etiketli'));
 content.append(id);
 if(displayPhotos)content.append(el('p','desc',g.title));
 if(g.matches.length&&mode!=='secimler'){
  const products=el('div','models');
  if(!g.photos.length&&!g.driveGroup)products.append(el('span','candidate','Ürün adayı'));
  else if(!displayPhotos)products.append(el('span','meta','Drive çekimi'));
  for(const item of g.matches)products.append(link('https://lagoma.com'+item.url,item.name+' ↗','modelLink'));
  content.append(products)
 }else if(!g.feature&&!g.matches.length&&!g.fromHome)content.append(el('p','note','Ürün belirlenmedi.'));
 if(g.note)content.append(el('p','note',g.note));
 if(displayPhotos&&g.photos.some(p=>p.styling)){
  const p=g.photos.find(p=>p.styling);
  content.append(el('span','match',p.code+' · '+p.styling+' ile aynı kare'))
 }
 if(g.posts.length){
  if(displayPhotos){
   const foldout=el('details'),summary=el('summary','','Instagram · '+g.posts.length+' gönderi');
   foldout.append(summary,postList(g));content.append(foldout)
  }else{
   if(g.posts.length>1){
    const foldout=el('details');
    foldout.append(el('summary','','Tüm gönderiler · '+g.posts.length),postList(g));content.append(foldout)
   }
   if(g.photos.length&&mode!=='secimler')content.append(button('Drive · '+g.photos.length+' fotoğraf','textLink',()=>openAlbum(g,g.photos,0)))
  }
 }
 const foot=el('div','paths');
 if(displayPhotos)foot.append(button('Albümü aç','albumLink',()=>openAlbum(g,g.photos,idx<0?0:idx)));
 if(g.videoHandles||g.id.startsWith('A')){
  const term=g.videoHandles?'@'+g.user:g.id;
  foot.append(link('./videolar.html?v=ev42&ara='+encodeURIComponent(term),g.videoHandles?'Videoları →':'Drive videoları →'))
 }
 if(displayPhotos)foot.append(link(drive(g.photos[idx<0?0:idx]),g.igSelected?'Instagram ↗':g.fromHome?'Tam boy aç ↗':'Drive ↗'));
 if(foot.childElementCount)content.append(foot);
 a.append(content);return a
}
function subset(base,key){
 if(key==='drive')return base.filter(g=>g.photos.length&&!g.fromHome&&!g.igSelected);
 if(key==='ev'||key==='kareler')return base.filter(g=>g.photos.length);
 if(key==='instagram')return base.filter(g=>g.igSelected&&g.photos.length);
 if(key==='ortak')return base.filter(g=>g.common??(g.posts.length&&g.photos.length));
 if(key==='kontrol')return base.filter(g=>g.needsReview??(g.note||(!g.photos.length&&!g.feature)));
 if(key==='secimler')return base.map(g=>g.feature?g:{...g,posts:g.posts.filter(p=>p.editorial)}).filter(g=>g.posts.length);
 return base
}
async function loadHomes(groups){
 const known=new Set(groups.flatMap(g=>g.photos.map(x=>x.styling)).filter(Boolean));
 let after='',marked=[];
 do{
  const res=await fetch('https://lagoma-fotograf-notlari.createandgotr.chatgpt.site/api/revize?after='+after,{credentials:'omit',cache:'no-store',signal:AbortSignal.timeout(14000)});
  if(!res.ok)throw Error();
  const page=await res.json();
  marked.push(...page.rows.filter(x=>x.realHome&&!known.has(x.code)));
  if(page.next&&(!/^[LG]\d{4}$/.test(page.next)||page.next<=after))throw Error();
  after=page.next
 }while(after);
 if(!marked.length)return [];
 const [library,styles,sizes,colors,catalog,sets]=await Promise.all(['library','fotograflar','boyutlar','lucea','lucea-katalog','lucea-takimlar'].map(async file=>{
  const r=await fetch('./'+file+'.json?v=ev47',{cache:'no-cache'});if(!r.ok)throw Error();return r.json()
 }));
 const byId=new Map([...colors,...catalog,...sets,...library.images,...styles].map(x=>[x.code,x]));
 const out=[];
 for(const row of marked){
  const x=byId.get(row.code);if(!x?.src)continue;
  const photos=[{code:x.code,src:x.src,full:sizes[x.code]?.url||x.src,fromHome:true,version:row.version}];
  out.push({id:'ev-'+x.code,creator:x.title,title:[x.desc,x.scene,x.code].filter(Boolean).join(' · '),photos,posts:[],products:[],fromHome:true,families:x.family||[]})
 }
 return out
}
async function init(){
 const response=await fetch('./influencer.json?v=ev47',{cache:'no-cache'});
 if(!response.ok)throw new Error('Fotoğraf listesi alınamadı');
 const {products,categories,groups:sourceGroups}=await response.json();
 Object.assign(products,{"lside":{"family":"Lirya","category":"y","name":"Lirya Yan Sehpa","url":"/products/lirya-yuvarlak-rafli-yan-sehpa","kind":"product"},"cos2":{"family":"Cosmos","category":"b","name":"Cosmos Kitaplık · 2 yan modül · Meşe","url":"/products/cosmos-ozellestirilebilir-moduler-kitaplik-2-modul-yan","kind":"product"}});
 const selectedPosts=[{"id":"ig-DCMvNCzgMZU","user":"glamaison","title":"Ahşap raflar ve siyah çerçeve","products":["book"],"photos":[{"code":"F237","igPost":"DCMvNCzgMZU","realHome":true,"selectedIG":true}],"igSelected":true,"posts":[]},{"id":"ig-DfSPKosjPgr","user":"gilmoresshome","title":"Bordo konsol ve galeri duvarı","products":["red"],"photos":[{"code":"F238","igPost":"DfSPKosjPgr","realHome":true,"selectedIG":true}],"igSelected":true,"posts":[]},{"id":"ig-DgsKvAtiBdo","user":"cozywitheda","title":"Meşe sehpalarla sabah kahvesi","products":["lirya","lside"],"photos":[{"code":"F239","igPost":"DgsKvAtiBdo","realHome":true,"selectedIG":true}],"igSelected":true,"posts":[]},{"id":"ig-Dg4o7gzjSGn","user":"houseofwithcat","title":"Çerçeveler ve kahve köşesi","products":["cos2"],"photos":[{"code":"F240","igPost":"Dg4o7gzjSGn","realHome":true,"selectedIG":true},{"code":"F241","igPost":"Dg4o7gzjSGn","realHome":true,"selectedIG":true}],"igSelected":true,"posts":[]},{"id":"ig-DcMPc6xjAJ4","user":"sezenyasacinar","title":"Raflı konsol ve yuvarlak ayna","products":["shelf"],"photos":[{"code":"F242","igPost":"DcMPc6xjAJ4","realHome":true,"selectedIG":true}],"igSelected":true,"posts":[]},{"id":"ig-DSAJiXIjAXm","user":"icmimarsureyya","title":"Siyah sehpa ve gün ışığı","products":["delta"],"photos":[{"code":"F243","igPost":"DSAJiXIjAXm","realHome":true,"selectedIG":true}],"igSelected":true,"posts":[]},{"id":"ig-C_QKC9WCahE","user":"seymayadigar_","title":"Dergi ve kahve","products":["hside"],"photos":[{"code":"F244","igPost":"C_QKC9WCahE","realHome":true,"selectedIG":true}],"igSelected":true,"posts":[]},{"id":"ig-DBdqqanuisn","user":"dekorevimicin","title":"Siyah sehpa ve beyaz kanepe","products":["hmid"],"photos":[{"code":"F245","igPost":"DBdqqanuisn","realHome":true,"selectedIG":true},{"code":"F246","igPost":"DBdqqanuisn","realHome":true,"selectedIG":true},{"code":"F247","igPost":"DBdqqanuisn","realHome":true,"selectedIG":true},{"code":"F248","igPost":"DBdqqanuisn","realHome":true,"selectedIG":true}],"igSelected":true,"posts":[]},{"id":"ig-DIQrM2fo3bl","user":"damlannblogg","title":"Ahşap sehpa ve krem halı","products":["hmid"],"photos":[{"code":"F249","igPost":"DIQrM2fo3bl","realHome":true,"selectedIG":true}],"igSelected":true,"posts":[]},{"id":"ig-C71ivTOtSFV","user":"nacizanebiblog","title":"Işıklı salon ve ahşap sehpa","products":["hmid"],"photos":[{"code":"F250","igPost":"C71ivTOtSFV","realHome":true,"selectedIG":true},{"code":"F251","igPost":"C71ivTOtSFV","realHome":true,"selectedIG":true},{"code":"F252","igPost":"C71ivTOtSFV","realHome":true,"selectedIG":true}],"igSelected":true,"posts":[]}];
 const groups=[...selectedPosts,...sourceGroups.filter(g=>g.photos.length).map(g=>({...g,posts:[],feature:false,common:false}))];
 let failedHomes=false;
 const fromStyle=await loadHomes(groups).catch(()=>{failedHomes=true;return []});
 for(const g of groups)for(const p of g.posts)p.realHome=!g.feature&&!p.editorial;
 groups.unshift(...fromStyle);
 const fam=$('family'),cat=$('category'),search=$('search');
 const ordered=list=>list.sort((a,b)=>a.localeCompare(b,'tr'));
 for(const f of ordered(unique([...Object.values(products).map(p=>p.family),...fromStyle.flatMap(g=>g.families)].filter(Boolean))))fam.add(new Option(f,f));
 for(const k of Object.keys(categories).sort((a,b)=>categories[a].localeCompare(categories[b],'tr')))cat.add(new Option(categories[k],k));
 for(const g of groups){
  g.matches=g.products.map(key=>products[key]);
  g.words=fold([g.id,g.title,g.creator,g.sku,label(g),...(g.families||[]),...g.posts.flatMap(p=>[p.id,p.date,p.label]),...g.photos.flatMap(p=>[p.code,p.styling]),...g.matches.flatMap(p=>[p.name,categories[p.category]])].join(' '))
 }
 $('status').textContent=count(groups,'photos')+' fotoğraf · '+groups.filter(g=>g.igSelected).length+' Instagram gönderisi'+(failedHomes?' · Gerçek ev işaretleri yüklenemedi. Yeniden dene.':'');
 const tabs=new Map();

 decision.value=['pending','k','g','both'].includes(qp.get('karar'))?qp.get('karar'):'';
 function onVote(){
  if(!decision.value)return;
  if(viewer.open)redrawAfterClose=true;else refresh(false)
 }
 viewer.addEventListener('close',()=>{if(redrawAfterClose){redrawAfterClose=false;refresh(false)}});
 await infVotes.init(groups,onVote);
 for(const [k,[title]] of Object.entries(modes)){
  const b=button(title+' ','',()=>{mode=k;refresh()});
  b.append(el('span'));tabs.set(k,b);$('views').append(b)
 }
 const group=groups.find(g=>g.id===qp.get('grup'));
 if(group)search.value=group.id;else search.value=qp.get('ara')||'';
 for(const [element,param] of [[fam,'koleksiyon'],[cat,'kategori']]){
  if([...element.options].some(o=>o.value===qp.get(param)))element.value=qp.get(param)
 }
 function refresh(event){
  const f=fam.value,c=cat.value,q=fold(search.value).split(/\s+/);
  let base=groups.filter(g=>(!f&&!c||g.fromHome&&(!f||g.families.includes(f))&&(!c||fold(g.creator).includes(fold(categories[c])))||g.matches.some(p=>(!f||f===p.family)&&(!c||c===p.category)))&&q.every(term=>g.words.includes(term)));
  // Match individual frame codes without changing account and product searches.
  const wanted=q.filter(w=>/^(?:f\d{3}|[lg]\d{4})$/.test(w));
  if(wanted.length||decision.value)base=base.map(g=>({...g,
   photos:g.photos.filter(p=>(!wanted.length||wanted.includes(p.code.toLowerCase())||wanted.includes(p.styling?.toLowerCase()))&&infVotes.matches(p,decision.value)),
   posts:wanted.length?[]:g.posts.filter(p=>infVotes.matches(p,decision.value)),
   driveGroup:g.photos.length>0,needsReview:g.note||(!g.photos.length&&!g.feature),common:g.photos.length&&g.posts.length
  })).filter(g=>g.photos.length||g.posts.length);
  for(const [k,b] of tabs){
   const list=subset(base,k);
   b.setAttribute('aria-pressed',String(mode===k));
   b.lastElementChild.textContent=['drive','kareler','ev','instagram'].includes(k)?count(list,'photos'):['instagram','secimler'].includes(k)?count(list,'posts'):list.length
  }
  let visible=subset(base,mode);
  if(['drive','kareler','ev'].includes(mode))visible=visible.map(g=>({...g,posts:[]}));
  const isIG=['instagram','secimler'].includes(mode);
  const shots=count(visible,'photos'),posts=count(visible,'posts');
  $('count').textContent=visible.length?[f,visible.length+(isIG?' hesap':' grup'),shots&&shots+' fotoğraf',posts&&posts+' gönderi'].filter(Boolean).join(' · '):'Sonuç yok';
  $('hint').textContent=modes[mode][1];
  $('related').hidden=!f;$('related').textContent=f+' · Styling seçimi →';
  $('related').href='./?v=33&koleksiyon='+encodeURIComponent(f);
  $('videoList').href='./videolar.html?v=ev42'+(f?'&koleksiyon='+encodeURIComponent(f):'');
  $('blank').hidden=!!visible.length;
  const list=$('groups');list.replaceChildren();
  function render(items,title){
   if(!items.length)return;
   if(title)list.append(el('h2','sectionName',title));
   const grid=el('div','shootGrid');grid.append(...items.map(g=>card(g,q)));list.append(grid)
  }
  if(mode==='kareler'||mode==='ev'||mode==='instagram'){
   list.append(...visible.map(g=>frameGrid(g)))
  }else if(isIG){
   const newest=g=>Math.max(...g.posts.map(p=>Number(p.date.replaceAll('-',''))||0));
   render(visible.sort((a,b)=>newest(b)-newest(a)))
  }else{
   render(visible.filter(g=>g.photos.length));
   render(visible.filter(g=>!g.photos.length&&!g.feature),'Instagram’da etiketlenen diğer hesaplar');
   render(visible.filter(g=>g.feature),'Dergiler ve seçkiler')
  }
  const url=new URL(location.href);url.searchParams.delete('grup');
  for(const [key,v] of [['filtre',mode==='tumu'?'':mode],['koleksiyon',f],['kategori',c],['ara',search.value.trim()],['karar',decision.value]]){
   if(v)url.searchParams.set(key,v);else url.searchParams.delete(key)
  }
  history.replaceState(null,'',url);
  if(event!==false&&scrollY>0)scrollTo(0,0)
 }
 decision.onchange=fam.onchange=cat.onchange=search.oninput=refresh;
 $('clear').onclick=()=>{decision.value=fam.value=cat.value=search.value='';mode='tumu';refresh()};
 refresh(false)
}
init().catch(()=>{$('status').textContent='Fotoğraf listesi yüklenemedi';$('blank').hidden=false;$('blank').replaceChildren(link(location.href,'Yeniden dene'))});
