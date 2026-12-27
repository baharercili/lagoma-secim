'use strict';
const api='https://lagoma-fotograf-notlari.createandgotr.chatgpt.site/api/';
const params=new URLSearchParams(location.search);
if(params.get('sekme')==='lucea'){const u=new URL(location.href);u.searchParams.delete('sekme');u.searchParams.delete('galeri');history.replaceState(null,'',u);params.delete('sekme');params.delete('galeri')}
const inspiration=params.get('sekme')==='ilham'||(params.get('sekme')==='prompt'&&params.get('galeri')==='ilham');
const auditPage=params.get('sekme')==='dekupe';
const library=!auditPage&&params.get('sekme')!=='eksik';
let synced=false;
const wowPage=params.get('sekme')==='wow';
const revisionPage=params.get('sekme')==='revize';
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
 if(ortak.dormant(code))return;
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
 ortak.show();
 const n=[...records.values()].filter(x=>x.dirty).length;
 const localPending=[...records.values()].some(x=>x.local&&x.version>0);
 $('status').textContent=n?(sending?'Kaydediliyor…':'Bekleyen kayıt · '+n):offline?'Bağlantı bekleniyor':localPending?'Aktarım bekliyor':(storage?'Ortak kayıt · ':'Geçici oturum · ')+person;
 $('alert').hidden=!offline&&!failed;
 $('failure').textContent=failed?n+' seçim ortak kayda ulaşmadı. Sayfayı kapatmadan tekrar dene.':'Ortak kayıt güncellenemedi. Bağlantını kontrol et.';
}
function storeRow(row){
 const local=mine(row.code);
 if(row.person===person&&(local.dirty||local.local)&&row.version>=local.version){
  if(row.choice===local.choice&&row.note===local.note&&(!Object.hasOwn(local,'wow')||row.wow===local.wow)){
   const saved={choice:row.choice,note:row.note,version:row.version,wow:row.wow,dirty:false,local:false};records.set(row.code,saved);persist(row.code,saved)
  }
 }
 if(row.person===person&&!local.dirty&&!local.local&&row.version>local.version){
  const {choice,note,version,wow}=row;
  const entry={choice,note,version,wow,dirty:false};
  records.set(row.code,entry);persist(row.code,entry)
 }
 if(!shared.has(row.code))shared.set(row.code,new Map());
 const m=shared.get(row.code);
 if(row.choice||row.note||row.wow)m.set(row.person,row);else m.delete(row.person)
}
async function refresh(){
 if(loading||!data.length)return;
 loading=true;
 try{
  let more=true,changed=false;
  while(more){
   const res=await fetch(api+'ortak?since='+cursor.updated+'&id='+cursor.id,{cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(14000)});
   if(!res.ok)throw Error();
   const page=await res.json();
   const wasLive=ortak.live;ortak.beforeRead(page);if(!wasLive&&ortak.live)changed=true;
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
  ortak.run();
 }catch{offline=true}
 finally{loading=false;syncStatus()}
}
async function send(){
 if(sending||!synced)return;
 sending=true;syncStatus();
 const rejected=new Map();
 try{
  for(;;){
   const batch=[...records].filter(([code,r])=>r.dirty&&rejected.get(code)!==r.version).slice(0,4);
   const versions=batch.map(([,r])=>r.version);
   if(!batch.length)break;
   const results=await Promise.allSettled(batch.map(async([code,row])=>{
    const {choice,note,version}=row;
    const res=await fetch(api+'secim',{method:'POST',credentials:'omit',headers:{'Content-Type':'text/plain;charset=UTF-8'},
     body:JSON.stringify({token,code,choice,note,version,wow:row.wow}),keepalive:true,signal:AbortSignal.timeout(16000)});
    if(res.status===400&&!ortak.live&&/^[LGF]\d+$/.test(code)){
     if(mine(code).version===version){row.local=true;row.dirty=false;persist(code,row)}
     return
    }
    if(!res.ok)throw Error();
    const out=await res.json();
    if(!out.saved||out.version!==version||out.code!==code||(row.wow!==undefined&&out.wow!==row.wow))throw Error();
    if(mine(code).version===version){
     row.dirty=false;ortak.saved(row);
     const latest=get(code);
     if(!latest||latest.version<=version)persist(code,row)
    }
   }));
   results.forEach((r,i)=>{if(r.status==='rejected')rejected.set(batch[i][0],versions[i])});
   if(!navigator.onLine)break
  }
  failed=[...records.values()].some(r=>r.dirty)
 }catch{failed=true}
 finally{sending=false;syncStatus();if(dlg.open&&current&&$('note').value.trim()===mine(current.code).note)noteStatus()}
}
function noteStatus(){
 const r=mine(current.code);
 $('hint').textContent=lgCollection.localCode(current.code)?'Ortak kayıt bağlantısı bekleniyor. Seçim ve notların bu cihazda korunuyor.':r.dirty?(failed?'Gönderilemedi. Yeniden dene.':'Kaydediliyor…'):r.note?'Ortak kayıtta görünüyor.':'Notunu herkes görebilir. Kişisel bilgi yazma.';
 $('hint').classList.toggle('error',r.dirty&&failed)
}
function save(code,choice,note,remember=true,wow=!!mine(code).wow){
 const before=mine(code);
 if(before.choice===choice&&before.note===note&&!!before.wow===wow)return;
 if(lgCollection.protectedPhoto(code)&&choice!==before.choice&&choice!=='k'&&!window.confirm('Bu Harmonia sehpa fotoğrafı webde korunuyor. Galerideki kararını değiştirmek istiyor musun? Fotoğraf mağazada yayında kalır.'))return false;
 if(remember)historyStack.push({code,choice:before.choice,note:before.note,wow:!!before.wow});
 const row={choice,note,wow,version:Math.max(Date.now(),before.version+1),dirty:!lgCollection.localCode(code),local:lgCollection.localCode(code)};
 records.set(code,row);persist(code,row);syncStatus();send()
}
function choose(x,choice){
 if(dlg.open&&!revisions.canLeave())return;
 if(dlg.open&&library&&!lib.allowLeave())return;
 if(dlg.open)revisions.close();
 const i=view.indexOf(x),me=mine(x.code);
 const note=dlg.open?$('note').value.trim():me.note;
 if(save(x.code,choice,note)===false)return;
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
 const selected=$('family').value;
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
const preview55={"L1251":[5348000,2,"Moro İkili Takım","L1251"],"L1040":[4898000,2,"Lirya İkili Takım","L1040"],"L1054":[4898000,2,"Lirya İkili Takım","L1054"],"L1067":[9377000,3,"Lucea Üçlü Takım","L1067"],"L1068":[6798000,2,"Lucea İkili Takım","L1068"],"L1072":[5978000,2,"Lucea İkili Takım","L1072"],"L1120":[9377000,3,"Lucea Üçlü Takım","L1120"],"L1123":[9377000,3,"Lucea Üçlü Takım","L1123"],"L1175":[4167000,3,"Madra Üçlü Takım","L1175"],"L1177":[4167000,3,"Madra Üçlü Takım","L1177"],"L1178":[2678000,2,"Madra İkili Takım","L1178"],"L1225":[6278000,2,"Mercan İkili Takım","L1225"],"L1433":[7078000,2,"Raven İkili Takım","L1433"],"L1457":[9898000,2,"Tigris İkili Takım","L1457"],"L1459":[9898000,2,"Tigris İkili Takım","L1459"],"L1501":[8088000,2,"Vista İkili Takım","L1501"],"L1510":[8088000,2,"Vista İkili Takım","L1510"],"L1515":[8088000,2,"Vista İkili Takım","L1515"],"L1847":[2678000,2,"Madra İkili Takım","L1847"],"L1851":[3488000,2,"Addis İkili Takım","L1851"],"L1853":[7047000,3,"Amora Üçlü Takım","L1853"],"L1860":[6468000,2,"Delta İkili Takım","L1860"],"L1861":[15947000,3,"Alaca Üçlü Takım","L1861"],"L1862":[6278000,2,"Mercan İkili Takım","L1862"],"L1863":[8437000,3,"Delta Üçlü Takım","L1863"],"L1864":[3488000,2,"Addis İkili Takım","L1864"],"L1872":[6198000,2,"Delta İkili Takım","L1872"],"L1874":[9185000,5,"Harmonia Beşli Takım","L1874"],"L1875":[9648000,2,"Alaca İkili Takım","L1875"],"L1903":[2678000,2,"Madra İkili Takım","L1903"],"L1917":[4168000,2,"Cosmos İkili Takım","L1917"],"L1918":[5708000,2,"Delta İkili Takım","L1918"],"L1921":[2978000,2,"Madra İkili Takım","L1921"],"L1922":[9567000,3,"Atlas Üçlü Takım","L1922"],"L1924":[4167000,3,"Madra Üçlü Takım","L1924"],"L1928":[12298000,2,"Alaca İkili Takım","L1928"],"L1935":[6798000,2,"Lucea İkili Takım","L1935"],"L1936":[6198000,2,"Delta İkili Takım","L1936"],"L1940":[5237000,3,"Harmonia Üçlü Takım","L1940"],"L1941":[9377000,3,"Lucea Üçlü Takım","L1941"],"L1943":[4898000,2,"Lirya İkili Takım","L1943"],"L1945":[8437000,3,"Delta Üçlü Takım","L1945"],"L1950":[9948000,2,"Alaca İkili Takım","L1950"],"L1951":[2978000,2,"Madra İkili Takım","L1951"],"L1955":[8437000,3,"Delta Üçlü Takım","L1955"],"L1956":[8707000,3,"Delta Üçlü Takım","L1956"],"L1957":[8437000,3,"Delta Üçlü Takım","L1957"],"L1959":[7178000,2,"Ganos İkili Takım","L1959"],"L1961":[3538000,2,"Harmonia İkili Takım","L1961"],"L1962":[6278000,2,"Mercan İkili Takım","L1962"],"L1966":[9567000,3,"Atlas Üçlü Takım","L1966"],"L1969":[11436000,4,"Delta Dörtlü Takım","L1969"],"L1971":[3538000,2,"Harmonia İkili Takım","L1971"],"L1978":[5708000,2,"Delta İkili Takım","L1978"],"L1979":[5978000,2,"Lucea İkili Takım","L1979"],"L1983":[6518000,2,"Nebula İkili Takım","L1983"],"L1985":[6518000,2,"Nebula İkili Takım","L1985"],"L1987":[6798000,2,"Lucea İkili Takım","L1987"],"L1989":[8437000,3,"Delta Üçlü Takım","L1989"],"L1995":[7178000,2,"Ganos İkili Takım","L1995"],"L1996":[3538000,2,"Harmonia İkili Takım","L1996"],"L2001":[8638000,2,"Pena İkili Takım","L2001"],"L2007":[9377000,3,"Lucea Üçlü Takım","L2007"],"L2010":[9737000,3,"Cosmos Üçlü Takım","L2010"],"L2018":[7047000,3,"Amora Üçlü Takım","L2017"],"L2026":[7607000,3,"Nebula ve Vista Üçlü Takım","L2026"],"L2029":[9567000,3,"Atlas Üçlü Takım","L2029"],"L2032":[8477000,3,"Bianca ve Spil Üçlü Takım","L2032"],"L2040":[9377000,3,"Lucea Üçlü Takım","L2040"],"L2043":[10927000,3,"Ganos ve Cosmos Üçlü Takım","L2043"],"L2052":[8387000,3,"Lirya ve Cosmos Üçlü Takım","L2052"],"L2060":[8437000,3,"Delta Üçlü Takım","L2060"],"L2063":[7567000,3,"Kuvars Üçlü Takım","L2063"],"L2066":[9567000,3,"Pena Üçlü Takım","L2067"],"L2070":[9767000,3,"Vista ve Menora Üçlü Takım","L2070"],"L2072":[8557000,3,"Raven ve Spil Üçlü Takım","L2072"],"L2075":[9977000,3,"Bianca ve Ganos Üçlü Takım","L2075"],"L2093":[9927000,3,"Atlas, Ganos ve Harmonia Üçlü Takım","L2093"],"L2096":[15017000,3,"Elvora, Rattan ve Cosmos Üçlü Takım","L2096"],"L2099":[4977000,3,"Madra ve Cosmos Üçlü Takım","L2099"],"L2102":[12887000,3,"Alaca ve Cosmos Üçlü Takım","L2102"],"L2105":[9737000,3,"Cosmos Üçlü Takım","L2105"],"L2108":[12087000,3,"Nebula ve Cosmos Üçlü Takım","L2108"],"L2111":[14367000,3,"Focus, Rattan ve Cosmos Üçlü Takım","L2111"],"L2114":[13577000,3,"Ganos ve Cosmos Üçlü Takım","L2114"],"L2135":[9267000,3,"Lirya ve Rattan Üçlü Takım","L2135"],"L2144":[9567000,3,"Atlas Üçlü Takım","L2144"],"L2156":[7047000,3,"Amora Üçlü Takım","L2156"],"L2159":[11527000,3,"Elvora, Vista ve Rattan Üçlü Takım","L2160"],"L2168":[12797000,3,"Focus, Rattan ve Cosmos Üçlü Takım","L2168"],"L2181":[6778000,2,"Atlas İkili Takım","L2181"],"L2183":[6568000,2,"Atlas İkili Takım","L2183"],"L2186":[9508000,2,"Velora ve Delta İkili Takım","L2186"],"L2187":[10268000,2,"Velora ve Delta İkili Takım","L2187"],"L2188":[9998000,2,"Velora ve Delta İkili Takım","L2188"],"L2193":[4898000,2,"Lirya İkili Takım","L2193"],"L2194":[4898000,2,"Lirya İkili Takım","L2194"],"L2195":[6278000,2,"Mercan İkili Takım","L2195"],"L2196":[6278000,2,"Mercan İkili Takım","L2196"],"L2200":[6568000,2,"Atlas İkili Takım","L2200"],"L2201":[5788000,2,"Atlas İkili Takım","L2201"],"L2202":[6778000,2,"Atlas İkili Takım","L2202"],"L2210":[4998000,2,"Avina İkili Takım","L2210"],"L0164":[9567000,3,"Atlas Üçlü Takım","L0164"],"L0244":[6998000,2,"Bianca İkili Takım","L0244"],"L0404":[6198000,2,"Delta İkili Takım","L0395"],"L0397":[9197000,3,"Delta Üçlü Takım","L0397"],"L0398":[5708000,2,"Delta İkili Takım","L0398"],"L0400":[6468000,2,"Delta İkili Takım","L0400"],"L0402":[8707000,3,"Delta Üçlü Takım","L0402"],"L0403":[11436000,4,"Delta Dörtlü Takım","L0403"],"L0405":[5708000,2,"Delta İkili Takım","L0405"],"L0407":[8437000,3,"Delta Üçlü Takım","L0407"],"L0428":[12298000,2,"Elvora İkili Takım","L0428"],"L0451":[7178000,2,"Ganos İkili Takım","L0451"],"L0019":[7567000,3,"Kuvars Üçlü Takım","L0019"],"G0597":[4898000,2,"Lirya İkili Takım","G0597"]},id55={"L2221":"47280874618934","L2220":"48243699974198","L0560":"48243699974198","L0563":"48243699974198","L2211":"44840566587446","L0221":"44840566587446","L0222":"44840566587446","G0841":"44840566587446","L2212":"44840566390838","L2213":"44840565309494","L2214":"44840565309494","L0072":"44840565309494","L0076":"44840565309494","L0077":"44840565309494","L0079":"44840565309494","L2215":"44840559378486","L1980":"44840559378486","L0457":"44840559378486","G0359":"44840559378486","L2216":"44840559247414","L2217":"44840560623670","L1998":"44840560623670","L0124":"44840560623670","L2218":"44840560525366","L1852":"44840560525366","G0017":"44840560525366","L2219":"46548583481398","L0507":"46548583481398","L0533":"46548583481398","L0535":"46548583481398","L0537":"46548583481398","L0539":"46548583481398","L0548":"46548583481398","L0550":"46548583481398","L1835":"46548583481398","G0061":"46548583481398","G0062":"46548583481398","G0063":"46548583481398","G0064":"46548583481398","G0065":"46548583481398","G0068":"46548583481398","G0069":"46548583481398","G0071":"46548583481398","G0072":"46548583481398","G0074":"46548583481398","G0083":"46548583481398","G0084":"46548583481398","G0085":"46548583481398","G0086":"46548583481398","G0087":"46548583481398","G0088":"46548583481398","G0089":"46548583481398","G0090":"46548583481398","G0091":"46548583481398","G0092":"46548583481398","G0094":"46548583481398","G0353":"46548583481398","G0363":"46548583481398","G0399":"46548583481398","G0431":"46548583481398","G0432":"46548583481398","G0452":"46548583481398","G0461":"46548583481398","G0462":"46548583481398","G0467":"46548583481398","G0471":"46548583481398","G0472":"46548583481398","G0473":"46548583481398","G0474":"46548583481398","G0479":"46548583481398","G0481":"46548583481398","G0486":"46548583481398","G0491":"46548583481398","G0492":"46548583481398","G0495":"46548583481398","G0496":"46548583481398","G0500":"46548583481398","G0502":"46548583481398","G0508":"46548583481398","G0511":"46548583481398","G0515":"46548583481398","G0526":"46548583481398","G0528":"46548583481398","G0529":"46548583481398","G0532":"46548583481398","G0533":"46548583481398","G0534":"46548583481398","G0538":"46548583481398","G0547":"46548583481398","G0550":"46548583481398","G0551":"46548583481398","G0559":"46548583481398","G0560":"46548583481398","G0563":"46548583481398","G0565":"46548583481398","G0573":"46548583481398","G0578":"46548583481398","G0716":"46548583481398","G1006":"46548583481398","G1008":"46548583481398","G1010":"46548583481398","G1023":"46548583481398","G1029":"46548583481398","G1034":"46548583481398","G1036":"46548583481398","G1037":"46548583481398","G1038":"46548583481398","G1039":"46548583481398","G1044":"46548583481398","G1046":"46548583481398","G1049":"46548583481398","G1052":"46548583481398","G1054":"46548583481398","G1055":"46548583481398","G1056":"46548583481398","G1057":"46548583481398","L2197":"46531918233654","L2198":"44840561049654","L0196":"44840561049654","L0199":"44840561049654","L0201":"44840561049654","L2199":"44840562491446","L1868":"44840562491446","L0166":"44840562491446","G0014":"44840562491446","L2191":"44840566915126","L2192":"44840566915126","L2172":"44840562458678","L2180":"44840562458678","G0018":"44840562458678","G0927":"44840562458678","L2174":"44840562360374","L0173":"44840562360374","L0179":"44840562360374","L2175":"44840562393142","G0013":"44840562393142","L2177":"44840561016886","L1866":"44840561016886","L1942":"44840561016886","G0020":"44840561016886","L2179":"46502186123318","L2189":"44840557183030","L2190":"44840557183030","L1482":"44840557183030","L1485":"44840557183030","L1487":"44840557183030","L1488":"44840557183030","L1490":"44840557183030","L1491":"44840557183030","L1494":"44840557183030","L1495":"44840557183030","L1496":"44840557183030","G0493":"44840557183030","G0572":"44840557183030","L1844":"44840563507254","L1846":"44840563507254","L1837":"44840563507254","L1838":"44840563507254","L1843":"44840563507254","L0051":"44840563507254","L0061":"44840563507254","L0067":"44840563507254","L0068":"44840563507254","L0069":"44840563507254","L1848":"44840562819126","L0292":"44840562819126","L1849":"44840559149110","L1925":"44840560951350","L1934":"44840559149110","L1250":"44840559149110","L1253":"44840559149110","G0048":"44840559149110","L1850":"44840559444022","L1991":"44840559444022","L0440":"44840559444022","L0441":"44840559444022","L1854":"42911917637686","L1888":"42911917637686","L1973":"42911917637686","L1324":"42911917637686","L1325":"42911917637686","L1326":"42911917637686","L1855":"44840559935542","L1982":"44840559935542","L1069":"44840559935542","L1092":"44840559935542","G0047":"44840559935542","L1857":"44840557805622","L1895":"44840557805622","L1455":"44840557805622","L1458":"44840557805622","L1462":"44840557805622","L1464":"44840557805622","L1465":"44840557805622","L1858":"44840560197686","L1859":"44840560197686","L0151":"44840560197686","L1865":"44840558952502","L2004":"44840558952502","L1004":"44840558952502","L1010":"44840558952502","L1011":"44840558952502","L1013":"44840558952502","L1867":"44840560099382","L1910":"44840560099382","L0021":"44840560099382","L0248":"44840560099382","L0249":"44840560099382","L0252":"44840560099382","G0050":"44840560099382","G0058":"44840560099382","G0354":"44840560099382","L1869":"44840557969462","L1907":"44840557969462","L1036":"44840557969462","G0022":"44840557969462","G0360":"44840557969462","L1870":"44840558493750","L1972":"44840558493750","L1056":"44840558493750","L1871":"44840563605558","L1912":"44840563605558","L1174":"44840563605558","L1181":"44840563605558","L1182":"44840563605558","L1183":"44840563605558","L1184":"44840563605558","L1188":"44840563605558","L1189":"44840563605558","L1190":"44840563605558","G0316":"44840563605558","L1873":"44840561508406","L0338":"44840561508406","L0339":"44840561508406","L1876":"44840558428214","L1964":"44840558428214","L1261":"44840558428214","L1265":"44840558428214","L1266":"44840558428214","L1877":"44840562655286","L0270":"44840562655286","L0271":"44840562655286","L0275":"44840562655286","L0276":"44840562655286","G0630":"44840562655286","L1878":"44840563277878","L0280":"44840563277878","L0281":"44840563277878","L0283":"44840563277878","L0285":"44840563277878","G0638":"44840563277878","L1879":"44840563408950","L1984":"44840563408950","L1988":"44840563408950","L0011":"44840563408950","L0012":"44840563408950","L0013":"44840563408950","L0014":"44840563408950","L0015":"44840563408950","L1424":"44840563408950","G0044":"44840563408950","G0994":"44840563408950","L1880":"44840557543478","L1442":"44840557543478","L1443":"44840557543478","L1444":"44840557543478","L1881":"44840562753590","L1952":"44840562753590","L0387":"44840562753590","L1882":"44840561737782","L0323":"44840561737782","L0324":"44840561737782","L0326":"44840561737782","L1883":"44840566554678","G0631":"44840566554678","G0637":"44840566554678","L1884":"44840556658742","L1914":"44840556658742","L1295":"44840556658742","L1298":"44840556658742","L1885":"44840558133302","L0016":"44840558133302","L0018":"44840558133302","L1023":"44840558133302","L1027":"44840558133302","L1886":"44840556888118","L1965":"44840556888118","L1526":"44840556888118","L1887":"44840556232758","L1926":"44840556232758","L1415":"44840556232758","L1416":"44840556232758","L1417":"44840556232758","L1418":"44840556232758","L1419":"44840556232758","L1889":"44840558723126","L1944":"44840558723126","L1042":"44840558723126","L1043":"44840558723126","L1044":"44840558723126","L1045":"44840558723126","L1047":"44840558723126","G0356":"44840558723126","L1890":"44840556757046","L1302":"44840556757046","L1303":"44840556757046","L1305":"44840556757046","L1891":"44840557477942","L1315":"44840557477942","L1892":"44840559738934","L1898":"44840559738934","L1147":"44840559738934","L1167":"44840559738934","L1169":"44840559738934","L1893":"44840561344566","L0362":"44840561344566","L0363":"44840561344566","L0364":"44840561344566","L1894":"44840559837238","L1994":"44840559837238","L1118":"44840559837238","L1126":"44840559837238","L1135":"44840559837238","G0372":"44840559837238","G0374":"44840559837238","G0376":"44840559837238","G0384":"44840559837238","L1896":"44840557346870","L1933":"44840557346870","L1897":"44840559673398","L2003":"44840559673398","L0040":"44840559673398","L1241":"44840559673398","L1242":"44840558919734","L1244":"44840558919734","L1245":"44840558919734","G0347":"44840559673398","L1899":"40803477258294","L1960":"40803477258294","L1992":"40803477258294","L1902":"44840560951350","L0394":"44840560951350","L0399":"44840560951350","L0401":"44840560951350","G0339":"44840560951350","G0765":"44840560951350","G0945":"44840560951350","L1904":"44840560885814","L0424":"44840560885814","L1905":"44840559607862","L1986":"44840559607862","L1906":"44840559509558","L0435":"44840559509558","L1909":"44840562884662","L1937":"44840562884662","L1911":"44840570093622","L0024":"44840570093622","L0634":"44840570093622","L0635":"44840570093622","L0637":"44840570093622","L1913":"40788926234678","L1939":"40788926234678","L1915":"44840562196534","L1999":"44840562196534","L1916":"44840561541174","L1967":"44840561541174","L1919":"44840569634870","L1938":"44840569634870","L0007":"44840569634870","L0475":"44840569634870","L1920":"44840566980662","L1226":"44840566980662","L1923":"44840559050806","L1258":"44840559050806","L1927":"44840566358070","L1929":"44840563343414","L1931":"44840563343414","L1993":"44840563343414","L1396":"44840563343414","L1397":"44840563343414","L1399":"44840563408950","L1400":"44840563343414","L1401":"44840563343414","L1402":"44840563343414","L1404":"44840563343414","L1405":"44840563343414","L1406":"44840563343414","L1407":"44840563343414","L1408":"44840563343414","L1409":"44840563343414","L1410":"44840563343414","L1411":"44840563343414","L1412":"44840563343414","L1932":"44840558067766","L1997":"44840558067766","L1946":"40803477520438","L1947":"40788954841142","L1948":"44840561147958","L1953":"44840561147958","L0376":"44840561147958","L0377":"44840561147958","L0378":"44840561147958","L1949":"44840556331062","L0117":"44840556331062","L0119":"44840556331062","L1954":"44840564162614","L1195":"44840564162614","L1197":"44840564162614","L1198":"44840564162614","L1199":"44840564162614","L1200":"44840564162614","L1201":"44840564162614","L1202":"44840564162614","L1203":"44840564162614","L1205":"44840564162614","L1206":"44840564162614","G0021":"44840564162614","G0045":"44840564162614","L1958":"44840556625974","L1217":"44840556625974","L1220":"44840556625974","L1968":"44840568979510","L1981":"44840568979510","L0493":"44840568979510","L1970":"41648734044214","L1974":"44840561377334","L1975":"44840569110582","L0483":"44840569110582","L0484":"44840569110582","L1976":"44840569831478","L0500":"44840569831478","L0504":"44840569831478","L0505":"44840569831478","G0054":"44840569831478","G0057":"44840569831478","L1977":"44840558297142","L1271":"44840558297142","G0322":"44840558297142","G0698":"44840558297142","L2002":"44840562098230","L0106":"44840562098230","L2005":"44840557609014","L1431":"44840557609014","L1435":"44840557609014","L1436":"44840557609014","L1437":"44840557609014","L1438":"44840557609014","L2006":"44840560721974","L0413":"44840560721974","L1842":"44840564457526","L1211":"44840564457526","L1212":"44840564457526","L1213":"44840564457526","L0146":"44840560361526","L0261":"44840560001078","L0263":"44840560001078","L0295":"44840563015734","L0300":"44840563015734","L0298":"44840562982966","L0301":"44840563048502","L0302":"44840562950198","L0365":"44840561442870","L0369":"44840561410102","L0327":"44840561803318","L0332":"44840561770550","L0379":"44840561180726","L0382":"44840561246262","L0340":"46560629522486","L0343":"44840561606710","L0344":"46560629489718","L0346":"44840561573942","L0348":"44840561573942","L0347":"46560629424182","L0416":"44840560754742","L0506":"44840569897014","L0510":"44840569897014","L0520":"44840569897014","L0521":"44840569897014","G0314":"44840569897014","G0368":"44840569897014","G0649":"44840569897014","G0650":"44840569897014","L0508":"44840569864246","L0514":"44840569864246","L1834":"44840569864246","L0003":"44840569602102","L0005":"44840569602102","L0006":"44840569602102","L0470":"44840569667638","L0473":"44840569667638","L0474":"44840569667638","L0476":"44840569667638","L0488":"44840569143350","L0496":"44840569012278","L0498":"44840569045046","L0672":"44840568356918","L0677":"44840568389686","L0682":"44840568422454","L0591":"41685206270006","L0597":"41685206270006","L0598":"41685206270006","L0607":"41685206270006","L0599":"41685206302774","L0600":"41685206302774","L0602":"41685206302774","L0611":"41685206302774","L0612":"41685206302774","L0613":"41685206302774","L0614":"41685206302774","L0601":"41685206335542","L0604":"41685206335542","L0605":"41685206335542","L0621":"41685206335542","L0622":"41685206335542","L0623":"41685206335542","L0626":"41685206335542","L0628":"41685206335542","L0629":"41685206335542","L0023":"44840570126390","L0645":"44840570126390","L0646":"44840570126390","L0648":"44840570126390","L0649":"44840570126390","L0025":"44840570159158","L0651":"44840570159158","L0656":"44840556396598","L0657":"44840556396598","L0658":"44840556396598","G0398":"44840556396598","G0422":"44840556396598","L0659":"44840556429366","G0312":"44840556429366","G0445":"44840556429366","G0613":"44840556429366","G0618":"44840556429366","G0621":"44840556429366","L0557":"41411554705462","L0561":"41411554705462","L0562":"41411554705462","L0570":"41411554705462","L1003":"44840558919734","L1005":"44840558919734","L1006":"44840558919734","L1007":"44840558919734","L1008":"44840558919734","L1009":"44840558919734","G0446":"44840558919734","G0469":"44840558919734","L1052":"46801656709174","L1061":"46801697538102","L1231":"44840567013430","L1234":"44840562556982","L1329":"42951975501878","L1338":"42951975501878","L1330":"42951975698486","L1333":"42951975698486","L1347":"42951975698486","L1354":"42951975698486","L1331":"42951975370806","L1334":"42951977074742","L1342":"42951977074742","L1339":"42951976976438","L1346":"42951976976438","L1355":"42951976976438","L1356":"42951976976438","L1359":"42951976976438","L1379":"42951976976438","L0010":"42951976976438","L1340":"42951975534646","L1350":"42951975534646","L1341":"42951976484918","L1343":"42951976452150","L1345":"42951975403574","L1348":"42951976288310","L1349":"42951978057782","L1351":"42951976943670","L1352":"42951975665718","L1353":"42951975567414","L1362":"42951975436342","L1363":"42951975829558","L1364":"42911917670454","L1366":"42951976157238","L1367":"42951976190006","L1368":"42951976222774","L1369":"42951976255542","L1370":"42951976321078","L1373":"42951976353846","L1374":"42951976386614","L1375":"42951976517686","L1376":"42951976615990","L1377":"42911944998966","L1380":"42951977009206","L1381":"42951977107510","L1382":"42951977140278","L1383":"42951977173046","L1385":"42951977402422","L1386":"42951977435190","L1387":"42911945031734","L1390":"42951977893942","L1391":"42951977926710","L1392":"42951978090550","L1393":"42951978188854","L1394":"42951978254390","L1395":"42951978352694","L1473":"44840557674550","L1475":"44840557674550","L1506":"44840557117494","L1508":"44840557117494","L1512":"44840557117494","L1513":"44840557117494","L1514":"44840557117494","L1516":"44840557117494","L1517":"44840557117494","L1519":"44840557117494","L1520":"44840557117494","G0367":"45316064116790","G0657":"45316064116790","G0673":"46502233407542","G0772":"42951977730102"},price55={"47280874618934":[4169000,"harmonia-tv-sehpasi-ahsap-cekmece-metal-ayak"],"48243699974198":[4279000,"harmonia-konsol-ahsap-cekmece-ve-raf-metal-ayak"],"44840566587446":[2999000,"avina-amorf-orta-sehpa"],"44840566390838":[1999000,"avina-yuvarlak-yan-sehpa"],"44840565309494":[1489000,"addis-yuvarlak-yan-sehpa"],"44840559378486":[4199000,"ganos-amorf-orta-sehpa"],"44840559247414":[2979000,"ganos-amorf-yan-sehpa"],"44840560623670":[2999000,"amora-ucgen-orta-sehpa-i"],"44840560525366":[2349000,"amora-ucgen-orta-sehpa-ii"],"46548583481398":[5699000,"harmonia-konsol-ahsap-cekmece-ve-kapak-metal-ayak"],"46531918233654":[2999000,"atlas-amorf-orta-sehpa-85-cm"],"44840561049654":[2789000,"atlas-amorf-yan-sehpa"],"44840562491446":[3779000,"atlas-amorf-orta-sehpa-125-cm"],"44840566915126":[1479000,"spil-yan-sehpa-masif-ahsap"],"44840562458678":[3779000,"atlas-amorf-orta-sehpa-125-cm"],"44840562360374":[2999000,"atlas-amorf-orta-sehpa-85-cm"],"44840562393142":[2999000,"atlas-amorf-orta-sehpa-85-cm"],"44840561016886":[2789000,"atlas-amorf-yan-sehpa"],"46502186123318":[2789000,"atlas-amorf-yan-sehpa"],"44840557183030":[7269000,"velora-yuvarlak-orta-sehpa"],"44840563507254":[1999000,"addis-yuvarlak-orta-sehpa"],"44840562819126":[6399000,"cosmos-ozellestirilebilir-moduler-kitaplik"],"44840559149110":[2979000,"moro-dikdortgen-orta-sehpa"],"44840559444022":[5279000,"focus-yuvarlak-yemek-masasi"],"42911917637686":[2939000,"rattan-kitaplik-ozellestirilebilir-moduler-ahsap-raf-masif-ayak"],"44840559935542":[3399000,"lucea-orta-sehpa-i"],"44840557805622":[6999000,"tigris-dikdortgen-rafli-orta-sehpa"],"44840560197686":[4679000,"andora-dikdortgen-yemek-masasi"],"44840558952502":[3499000,"helsinki-dikdortgen-yemek-masasi"],"44840560099382":[4199000,"bianca-trapezoid-orta-sehpa-i"],"44840557969462":[2199000,"kuvars-yan-sehpa"],"44840558493750":[2099000,"lirya-yuvarlak-rafli-yan-sehpa"],"44840563605558":[1489000,"madra-dikdortgen-orta-sehpa-ahsap-tabla-metal-ayak"],"44840561508406":[3769000,"cosmos-ozellestirilebilir-moduler-kitaplik-2-modul-yan"],"44840558428214":[4149000,"nebula-amorf-orta-sehpa"],"44840562655286":[1369000,"cosmos-moduler-yan-sehpa"],"44840563277878":[2799000,"cosmos-orta-sehpa-ozellestirilebilir-moduler-ahsap-tabla-masif-ayak"],"44840563408950":[4369000,"rattan-tv-sehpasi-ahsap-govde-masif-ayak"],"44840557543478":[2879000,"raven-amorf-orta-sehpa-ii"],"44840562753590":[3489000,"cosmos-ozellestirilebilir-moduler-tv-sehpasi"],"44840561737782":[4117000,"cosmos-ozellestirilebilir-moduler-kitaplik-2-modul-orta-yan"],"44840566554678":[2999000,"avina-amorf-orta-sehpa"],"44840556658742":[689000,"neva-yuvarlak-puf"],"44840558133302":[2869000,"kuvars-orta-sehpa-i"],"44840556888118":[1089000,"vista-yuvarlak-puf"],"44840556232758":[6999000,"rattan-moduler-kitaplik-set-s5-k2-r1"],"44840558723126":[2799000,"lirya-yuvarlak-rafli-orta-sehpa"],"44840556757046":[929000,"pena-yuvarlak-puf"],"44840557477942":[4639000,"pena-yuvarlatilmis-ucgen-orta-sehpa-i"],"44840559738934":[2579000,"lucea-yuvarlak-yan-sehpa"],"44840561344566":[2569000,"cosmos-ozellestirilebilir-moduler-kitaplik-tek-modul-orta"],"44840559837238":[3399000,"lucea-orta-sehpa-ii"],"44840557346870":[3999000,"pena-yuvarlatilmis-ucgen-orta-sehpa-ii"],"44840559673398":[3899000,"morienn-dikdortgen-yemek-masasi"],"40803477258294":[1399000,"harmonia-yuvarlak-yan-sehpa-ahsap-raf-metal-ayak-59cm"],"44840560951350":[3469000,"delta-dortgen-orta-sehpa"],"44840560885814":[2729000,"delta-dortgen-yan-sehpa-70-cm"],"44840559607862":[7499000,"elvora-yuvarlak-orta-sehpa"],"44840559509558":[4799000,"elvora-yuvarlak-yan-sehpa"],"44840562884662":[5569000,"cosmos-ozellestirilebilir-moduler-kitaplik"],"44840570093622":[4169000,"harmonia-tv-sehpasi-ahsap-cekmece-metal-ayak"],"40788926234678":[2139000,"harmonia-yuvarlak-orta-sehpa-ahsap-raf-metal-ayak-80-cm"],"44840562196534":[5999000,"alaca-dikdortgen-orta-sehpa-traverten-tabla-ahsap-ayak"],"44840561541174":[3239000,"cosmos-ozellestirilebilir-moduler-kitaplik-2-modul-yan"],"44840569634870":[5699000,"harmonia-kitaplik-ahsap-raf-metal-cerceve-170cm"],"44840566980662":[3829000,"mercan-amorf-orta-sehpa"],"44840559050806":[2369000,"moro-yuvarlak-yan-sehpa"],"44840566358070":[1999000,"avina-yuvarlak-yan-sehpa"],"44840563343414":[5849000,"rattan-konsol-ahsap-govde-masif-ayak"],"44840558067766":[2499000,"kuvars-orta-sehpa-ii"],"40803477520438":[1399000,"harmonia-yuvarlak-yan-sehpa-ahsap-raf-metal-ayak-59cm"],"40788954841142":[2139000,"harmonia-yuvarlak-orta-sehpa-ahsap-raf-metal-ayak-80-cm"],"44840561147958":[2339000,"cosmos-ozellestirilebilir-moduler-kitaplik-tek-modul-yan"],"44840556331062":[6299000,"alaca-yuvarlak-orta-sehpa-traverten-tabla-ahsap-ayak"],"44840564162614":[1489000,"madra-kare-orta-sehpa-ahsap-tabla-metal-ayak"],"44840556625974":[1679000,"menora-kare-yan-sehpa"],"44840568979510":[3599000,"harmonia-kitaplik-ahsap-raf-metal-cerceve-95-cm"],"41648734044214":[2549000,"harmonia-yuvarlak-orta-sehpa-ahsap-raf-metal-ayak-100-cm"],"44840561377334":[2299000,"cosmos-ozellestirilebilir-moduler-kitaplik-tek-modul-orta"],"44840569110582":[3169000,"harmonia-kitaplik-ahsap-raf-metal-cerceve-75-cm"],"44840569831478":[5699000,"harmonia-konsol-ahsap-cekmece-ve-kapak-metal-ayak"],"44840558297142":[2369000,"nebula-amorf-yan-sehpa"],"44840562098230":[3649000,"alaca-kare-yan-sehpa-traverten-tabla-ahsap-ayak"],"44840557609014":[4199000,"raven-amorf-orta-sehpa-i"],"44840560721974":[2239000,"delta-dortgen-yan-sehpa-50-cm"],"44840564457526":[1189000,"madra-kare-yan-sehpa-ahsap-tabla-metal-ayak"],"44840560361526":[1699000,"amora-ucgen-yan-sehpa"],"44840560001078":[2799000,"bianca-trapezoid-orta-sehpa-ii"],"44840563015734":[3749000,"cosmos-ozellestirilebilir-moduler-kitaplik"],"44840562982966":[4699000,"cosmos-ozellestirilebilir-moduler-kitaplik"],"44840563048502":[3749000,"cosmos-ozellestirilebilir-moduler-kitaplik"],"44840562950198":[4699000,"cosmos-ozellestirilebilir-moduler-kitaplik"],"44840561442870":[1439000,"cosmos-ozellestirilebilir-moduler-kitaplik-tek-modul-orta"],"44840561410102":[1769000,"cosmos-ozellestirilebilir-moduler-kitaplik-tek-modul-orta"],"44840561803318":[2989000,"cosmos-ozellestirilebilir-moduler-kitaplik-2-modul-orta-yan"],"44840561770550":[3539000,"cosmos-ozellestirilebilir-moduler-kitaplik-2-modul-orta-yan"],"44840561180726":[2099000,"cosmos-ozellestirilebilir-moduler-kitaplik-tek-modul-yan"],"44840561246262":[1199000,"cosmos-ozellestirilebilir-moduler-kitaplik-tek-modul-yan"],"46560629522486":[3769000,"cosmos-ozellestirilebilir-moduler-kitaplik-2-modul-yan"],"44840561606710":[2149000,"cosmos-ozellestirilebilir-moduler-kitaplik-2-modul-yan"],"46560629489718":[3769000,"cosmos-ozellestirilebilir-moduler-kitaplik-2-modul-yan"],"44840561573942":[2749000,"cosmos-ozellestirilebilir-moduler-kitaplik-2-modul-yan"],"46560629424182":[3769000,"cosmos-ozellestirilebilir-moduler-kitaplik-2-modul-yan"],"44840560754742":[2999000,"delta-dortgen-yan-sehpa-50-cm"],"44840569897014":[5699000,"harmonia-konsol-ahsap-cekmece-ve-kapak-metal-ayak"],"44840569864246":[5699000,"harmonia-konsol-ahsap-cekmece-ve-kapak-metal-ayak"],"44840569602102":[5699000,"harmonia-kitaplik-ahsap-raf-metal-cerceve-170cm"],"44840569667638":[5699000,"harmonia-kitaplik-ahsap-raf-metal-cerceve-170cm"],"44840569143350":[3169000,"harmonia-kitaplik-ahsap-raf-metal-cerceve-75-cm"],"44840569012278":[3599000,"harmonia-kitaplik-ahsap-raf-metal-cerceve-95-cm"],"44840569045046":[3599000,"harmonia-kitaplik-ahsap-raf-metal-cerceve-95-cm"],"44840568356918":[3229000,"harmonia-tv-sehpasi-ahsap-tabla-ve-raf-metal-ayak"],"44840568389686":[3229000,"harmonia-tv-sehpasi-ahsap-tabla-ve-raf-metal-ayak"],"44840568422454":[3229000,"harmonia-tv-sehpasi-ahsap-tabla-ve-raf-metal-ayak"],"41685206270006":[3229000,"harmonia-konsol-ahsap-tabla-ve-raf-metal-ayak"],"41685206302774":[3229000,"harmonia-konsol-ahsap-tabla-ve-raf-metal-ayak"],"41685206335542":[3229000,"harmonia-konsol-ahsap-tabla-ve-raf-metal-ayak"],"44840570126390":[4169000,"harmonia-tv-sehpasi-ahsap-cekmece-metal-ayak"],"44840570159158":[4169000,"harmonia-tv-sehpasi-ahsap-cekmece-metal-ayak"],"44840556396598":[5299000,"harmonia-tv-sehpasi-ahsap-cekmece-metal-ayak-180cm"],"44840556429366":[5299000,"harmonia-tv-sehpasi-ahsap-cekmece-metal-ayak-180cm"],"41411554705462":[4279000,"harmonia-konsol-ahsap-cekmece-ve-raf-metal-ayak"],"44840558919734":[3499000,"helsinki-dikdortgen-yemek-masasi"],"46801656709174":[2799000,"lirya-yuvarlak-rafli-orta-sehpa"],"46801697538102":[2099000,"lirya-yuvarlak-rafli-yan-sehpa"],"44840567013430":[3829000,"mercan-amorf-orta-sehpa"],"44840562556982":[2449000,"mercan-amorf-yan-sehpa"],"42951975501878":[3999000,"rattan-kitaplik-ozellestirilebilir-moduler-ahsap-raf-masif-ayak"],"42951975698486":[5659000,"rattan-kitaplik-ozellestirilebilir-moduler-ahsap-raf-masif-ayak"],"42951975370806":[3949000,"rattan-kitaplik-ozellestirilebilir-moduler-ahsap-raf-masif-ayak"],"42951977074742":[5899000,"rattan-kitaplik-ozellestirilebilir-moduler-ahsap-raf-masif-ayak"],"42951976976438":[6529000,"rattan-kitaplik-ozellestirilebilir-moduler-ahsap-raf-masif-ayak"],"42951975534646":[4679000,"rattan-kitaplik-ozellestirilebilir-moduler-ahsap-raf-masif-ayak"],"42951976484918":[6359000,"rattan-kitaplik-ozellestirilebilir-moduler-ahsap-raf-masif-ayak"],"42951976452150":[5779000,"rattan-kitaplik-ozellestirilebilir-moduler-ahsap-raf-masif-ayak"],"42951975403574":[4699000,"rattan-kitaplik-ozellestirilebilir-moduler-ahsap-raf-masif-ayak"],"42951976288310":[4799000,"rattan-kitaplik-ozellestirilebilir-moduler-ahsap-raf-masif-ayak"],"42951978057782":[7959000,"rattan-kitaplik-ozellestirilebilir-moduler-ahsap-raf-masif-ayak"],"42951976943670":[5929000,"rattan-kitaplik-ozellestirilebilir-moduler-ahsap-raf-masif-ayak"],"42951975665718":[4659000,"rattan-kitaplik-ozellestirilebilir-moduler-ahsap-raf-masif-ayak"],"42951975567414":[5639000,"rattan-kitaplik-ozellestirilebilir-moduler-ahsap-raf-masif-ayak"],"42951975436342":[5669000,"rattan-kitaplik-ozellestirilebilir-moduler-ahsap-raf-masif-ayak"],"42951975829558":[5599000,"rattan-kitaplik-ozellestirilebilir-moduler-ahsap-raf-masif-ayak"],"42911917670454":[3999000,"rattan-kitaplik-ozellestirilebilir-moduler-ahsap-raf-masif-ayak"],"42951976157238":[4799000,"rattan-kitaplik-ozellestirilebilir-moduler-ahsap-raf-masif-ayak"],"42951976190006":[5799000,"rattan-kitaplik-ozellestirilebilir-moduler-ahsap-raf-masif-ayak"],"42951976222774":[6399000,"rattan-kitaplik-ozellestirilebilir-moduler-ahsap-raf-masif-ayak"],"42951976255542":[7299000,"rattan-kitaplik-ozellestirilebilir-moduler-ahsap-raf-masif-ayak"],"42951976321078":[5779000,"rattan-kitaplik-ozellestirilebilir-moduler-ahsap-raf-masif-ayak"],"42951976353846":[6369000,"rattan-kitaplik-ozellestirilebilir-moduler-ahsap-raf-masif-ayak"],"42951976386614":[7289000,"rattan-kitaplik-ozellestirilebilir-moduler-ahsap-raf-masif-ayak"],"42951976517686":[7289000,"rattan-kitaplik-ozellestirilebilir-moduler-ahsap-raf-masif-ayak"],"42951976615990":[6359000,"rattan-kitaplik-ozellestirilebilir-moduler-ahsap-raf-masif-ayak"],"42911944998966":[4969000,"rattan-kitaplik-ozellestirilebilir-moduler-ahsap-raf-masif-ayak"],"42951977009206":[7439000,"rattan-kitaplik-ozellestirilebilir-moduler-ahsap-raf-masif-ayak"],"42951977107510":[6499000,"rattan-kitaplik-ozellestirilebilir-moduler-ahsap-raf-masif-ayak"],"42951977140278":[7439000,"rattan-kitaplik-ozellestirilebilir-moduler-ahsap-raf-masif-ayak"],"42951977173046":[7859000,"rattan-kitaplik-ozellestirilebilir-moduler-ahsap-raf-masif-ayak"],"42951977402422":[7369000,"rattan-kitaplik-ozellestirilebilir-moduler-ahsap-raf-masif-ayak"],"42951977435190":[7839000,"rattan-kitaplik-ozellestirilebilir-moduler-ahsap-raf-masif-ayak"],"42911945031734":[5749000,"rattan-kitaplik-ozellestirilebilir-moduler-ahsap-raf-masif-ayak"],"42951977893942":[7139000,"rattan-kitaplik-ozellestirilebilir-moduler-ahsap-raf-masif-ayak"],"42951977926710":[7989000,"rattan-kitaplik-ozellestirilebilir-moduler-ahsap-raf-masif-ayak"],"42951978090550":[8819000,"rattan-kitaplik-ozellestirilebilir-moduler-ahsap-raf-masif-ayak"],"42951978188854":[9149000,"rattan-kitaplik-ozellestirilebilir-moduler-ahsap-raf-masif-ayak"],"42951978254390":[8799000,"rattan-kitaplik-ozellestirilebilir-moduler-ahsap-raf-masif-ayak"],"42951978352694":[8799000,"rattan-kitaplik-ozellestirilebilir-moduler-ahsap-raf-masif-ayak"],"44840557674550":[2899000,"tigris-kare-rafli-yan-sehpa"],"44840557117494":[6999000,"vista-ucgen-orta-sehpa"],"45316064116790":[5299000,"harmonia-tv-sehpasi-ahsap-cekmece-metal-ayak-180cm"],"46502233407542":[5299000,"harmonia-tv-sehpasi-ahsap-cekmece-metal-ayak-180cm"],"42951977730102":[6649000,"rattan-kitaplik-ozellestirilebilir-moduler-ahsap-raf-masif-ayak"]};
const storage55='lagoma.cardOrder.1';
// Production sequence within the latest Flow shoots. Imports precede new shoots.
// A retouched image stays beside its source. Older catalog codes are an approximation.
const flowOrder76={"L2234":2222,"L2235":2223,"L2236":2224,"L2237":2225,"L2238":2226,"L2239":2227,"L2240":2228,"L2241":2229,"L2242":2230,"L2243":2231,"L2244":2232,"L2245":2233,"L2246":2234,"L2247":2235,"L2248":2236,"L2249":2237,"L2250":2238,"L2251":2239,"L2252":2240,"L2253":2241,"L2222":2242,"L2223":2243,"L2224":2244,"L2225":2245,"L2228":2246,"L2231":2247,"L2229":2248,"L2232":2249,"L2226":2250,"L2230":2251,"L2233":2252,"L2227":2253,"L2254":2254,"L2257":2255,"L2255":2256,"L2258":2257,"L2256":2258,"L2259":2259,"L2266":2260,"L2263":2261,"L2267":2262,"L2260":2263,"L2268":2264,"L2264":2265,"L2261":2266,"L2265":2267,"L2262":2268,"L2269":2245.5,"L2270":2250.5,"L2271":2253.5,"L2272":2242.5,"L2273":2244.5};
function rank76(x){
 if(x.ref69||!x.code)return -1;
 if(Number.isFinite(x.productionOrder))return x.productionOrder;
 // These 15 shoots used parallel archive IDs between three regular deliveries.
 const code=Number(x.code.slice(1));
 if(x.code.startsWith('L')&&code>=8141&&code<=8155){
  const after=code<=8143?2536:code<=8146?2539:2572;
  return after+(code-8140)/20
 }
 return flowOrder76[x.code]??(/^L\d+$/.test(x.code)?Number(x.code.slice(1)):0)
}
function byProduction76(groups,cards){
 const ranks=new Map();
 for(const group of groups){
  if(!cards)group.sort((a,b)=>rank76(b)-rank76(a));
  ranks.set(group,group.reduce((s,x)=>Math.max(s,rank76(x)),-1));
 }
 groups.sort((a,b)=>ranks.get(b)-ranks.get(a))
}
let newest76=params.get('sira')==='yeni';
function applyOrder76(groups,cards,enabled){
 const sel=$('sort76');if(!sel)return;
 sel.hidden=!enabled;
 if(!enabled)return;
 sel.value=newest76?'yeni':'mevcut';
 sel.onchange=()=>{
  newest76=sel.value==='yeni';
  const u=new URL(location.href);
  if(newest76)u.searchParams.set('sira','yeni');else u.searchParams.delete('sira');
  history.replaceState(null,'',u);reset()
 };
 if(newest76)byProduction76(groups,cards)
}
let flat58=params.get('gorunum')==='grupsuz';
let order55={},drag55,view55=params.get('gorunum')==='kart';
try{order55=JSON.parse(localStorage.getItem(storage55)||'{}')||{}}catch{}
function save55(){try{localStorage.setItem(storage55,JSON.stringify(order55))}catch{alert('Bu cihazda sıralama kaydedilemedi.')}}
function key55(list){if(list.shop)return productCards69.key(list.shop);const x=list[0];return x.setKey||x.soloGroup||x.room||x.code}
function sort55(list,ids,key){if(!Array.isArray(ids))return;const pos=new Map(ids.map((c,i)=>[c,i]));list.sort((a,b)=>(pos.get(key(a))??1e5)-(pos.get(key(b))??1e5))}
function card55(list,all){
 const web=list.shop,key=key55(list),t=preview55[key],ui=(tag,css,txt)=>{const e=document.createElement(tag);e.className=css;if(txt)e.textContent=txt;return e},act=(txt,label,fn)=>{let b=ui('button','',txt);b.title=label;b.type='button';b.setAttribute('aria-label',label);b.onclick=fn;return b};
 const extra=ui('div','extra69'),el=ui('article','product55'),big=act('','Görseli büyüt',()=>web?productCards69.open(cur,web,list):zoom(cur)),img=ui('img',''),row=ui('div','pname55'),cost=ui('div','pcost55'),strip=ui('div','strip55'),ctrl=ui('div','ctrl55'),link=ui('a','link55'),where=all.indexOf(list);
 let cur=web?(list.find(x=>x.code===productCards69.picked.get(key))||list.find(x=>x.code===fold($('q').value).toUpperCase())||list.find(coverPicker.selected)||list[0]):list.find(coverPicker.selected)||list.find(x=>x.code===order55[key]?.[0])||list.find(x=>x.code===t?.[3])||album.face(list);
 function paint(){
  const v=web?.v||id55[cur.code],p=price55[v],title=web?.name||t?.[2]||cur.title,price=web?.price||t?.[0]||p?.[0];
  if(cur.empty69){img.removeAttribute('src');img.hidden=true;big.textContent='Görsel eşleşmesi yok';big.disabled=true}else img.src=cur.src;img.alt=title;row.replaceChildren(ui('strong','',title),ui('span','',web?web.label:t?t[1]+' parça':cur.soloLabel||cur.color||''));cost.replaceChildren();
  if(price&&!web?.draft){const money=x=>new Intl.NumberFormat('tr-TR',{style:'currency',currency:'TRY',maximumFractionDigits:2,minimumFractionDigits:0}).format(x/100);cost.append(ui('b','',money(price*(price>=6000000 ? .6 : .7))),ui('s','',money(price)),ui('small','','Sepette %'+(price>=6000000?40:30)))}
  if(web){
   if(web.handle)link.href='https://lagoma.com'+(web.handle.startsWith('/')?'':'/products/')+web.handle+(web.v?'?variant='+web.v:'');
   link.textContent='Mağazada aç ↗';link.hidden=!web.handle;
   productCards69.details(extra,web,cur,list.indexOf(cur),list.length,list)
  }else{const h=cur.teamPath;link.hidden=!h&&!p;if(!link.hidden){link.href='https://lagoma.com'+(h?(h.startsWith('/')?h:'/products/'+h):'/products/'+p[1]+'?variant='+v);link.textContent=(h?'Takımı':'Ürünü')+' gör ↗'}}
  if(!web){extra.replaceChildren();const choice=ui('div','pick');pick(choice,cur);extra.append(choice,album.siteActions(cur))}
  for(const [j,b] of Array.from(strip.children).entries())b.setAttribute('aria-pressed',String(list[j]===cur))
 }
 function move(src,dst,photos=false){const a=photos?list:all;if(src===dst||src<0||dst<0||dst>=a.length)return;const focus=photos?el:all[src];const ids=a.map(photos?x=>x.code:key55);const [id]=ids.splice(src,1);ids.splice(dst,0,id);const k=photos?key:'cards';if(photos&&web)productCards69.picked.set(key,id);const visible=new Set(ids);let old=(order55[k]||[]).filter(v=>!visible.has(v));order55[k]=ids.concat(old);save55();draw();const dest=Array.from($('grid').children).find(x=>x.dataset.orderKey===key55(photos?list:focus));dest?.scrollIntoView({block:'nearest'})}
 function drag(e,i,photos){e.draggable=true;e.ondragstart=ev=>{ev.stopPropagation();drag55={i,k:photos?key:'cards'};ev.dataTransfer.setData('text/plain',String(i))};e.ondragover=ev=>{if(drag55?.k===(photos?key:'cards')){ev.preventDefault();ev.stopPropagation()}};e.ondrop=ev=>{if(!drag55||drag55.k!==(photos?key:'cards'))return;ev.preventDefault();ev.stopPropagation();move(drag55.i,i,photos);drag55=null};e.ondragend=()=>{drag55=null}}
 el.dataset.orderKey=key;big.className='big55';img.loading='lazy';img.draggable=false;big.append(img);if(!newest76)drag(el,where,false);
 if(list.length>1)for(const [j,x]of list.entries()){const b=act('',x.code,()=>{cur=x;if(web)productCards69.picked.set(key,x.code);paint()}),im=ui('img','');im.src=x.src;im.alt=x.code;im.draggable=false;im.loading='lazy';b.append(im);drag(b,j,true);strip.append(b)}
 if(!newest76)ctrl.append(act('←','Kartı öne taşı',()=>move(where,where-1)),ui('span','',(where+1)+' / '+all.length),act('→','Kartı geriye taşı',()=>move(where,where+1)));
 if(list.length>1)ctrl.append(act('‹ Fotoğraf','Fotoğrafı öne taşı',()=>move(list.indexOf(cur),list.indexOf(cur)-1,true)),act('Fotoğraf ›','Fotoğrafı geriye taşı',()=>move(list.indexOf(cur),list.indexOf(cur)+1,true)));
 link.target='_blank';link.rel='noopener';el.append(big,row,cost,strip,ctrl,link);el.append(extra);paint();return el
}
function previewMode55(grouped,enabled){
 const picker=$('cardView55'),on=view55&&enabled,help=$('cardHelp55');if(!picker)return false;picker.hidden=!enabled;picker.value=flat58?'grupsuz':view55?'kart':'secim';help.hidden=!on;$('grid').classList.toggle('preview55',on);
 picker.onchange=()=>{flat58=picker.value==='grupsuz';view55=picker.value==='kart';shown=48;const u=new URL(location.href);if(view55||flat58)u.searchParams.set('gorunum',picker.value);else u.searchParams.delete('gorunum');history.replaceState(history.state,'',u);draw()};
 $('clear55').onclick=()=>{order55={};if(typeof productCards69!=='undefined')productCards69.picked.clear();save55();draw()};
 if(on){sort55(grouped,order55.cards,key55);for(const list of grouped)sort55(list,order55[key55(list)],x=>x.code)}
 return on
}
function draw(){
 if(params.get('sekme')==='elenenler')return rejectedGallery.paint();
 setVideoLink();
 if(auditPage)return cutouts.draw();
 if(!synced||!revisions.ready)return;
 $('grid').removeAttribute('aria-busy');
 const q=fold($('q').value),f=$('family').value,model=$('model').value;
 const matches=x=>(!hasText||x.text)&&(!f||(x.family.includes(f)));
 const marked=new Set(data.filter(x=>revisions.get(x).realHome||homeAliases.has(x.code)).map(x=>x.copy||x.code));
 const visiblePhotos=data.filter(x=>(!library||wowPage||revisionPage||inspiration||lgCollection.matches(x))&&!marked.has(x.copy||x.code)&&(library?album.visible(x):!stats(x).blocked));
 const styleView=library&&!wowPage&&!revisionPage&&!inspiration;
 const base=styleView&&lib.grouping==='solo'&&typeof productCards69!=='undefined'&&productCards69.soloView
  ?visiblePhotos.map(productCards69.soloView):visiblePhotos;
 let shade='';
 if(styleView){
   const choices=$('styleShade'),prev=choices.value,opts=new Set();
   for(const x of base)if((!f||x.family.includes(f))&&(!lib.grouping||!['solo','teams'].includes(lib.grouping)||x.isTeam===(lib.grouping==='teams')))for(const c of x.colors||[])opts.add(c);
   if(view55&&typeof productCards69!=='undefined')productCards69.shades(opts,f);const labels=[...opts].sort((a,b)=>a.localeCompare(b,'tr'));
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
 const room=!(flat58&&styleView)&&library&&!inspiration&&!wowPage&&!revisionPage&&album.searchRoom(base,q);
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
 if(library&&!wowPage&&!revisionPage)album.summary(lists[mode],lib.grouping);
 const singleFrames58=styleView&&flat58;
 const grouped=library?album.group(lists[mode]):lists[mode].map(x=>[x]);
 if(styleView&&!['banners','covers'].includes(mode)){
  const cmp=new Intl.Collator('tr',{numeric:true,sensitivity:'base'});
  const rank=list=>Math.max(...list.map(x=>x.code.startsWith('L')?+x.code.slice(1):0));
  grouped.sort((a,b)=>{const x=a[0],y=b[0];
   if(!!x.isTeam!==!!y.isTeam)return x.isTeam?1:-1;
   if(x.isTeam)return rank(b)-rank(a);
   return cmp.compare(x.title,y.title)||cmp.compare(x.soloLabel||'',y.soloLabel||'')})
 }
 if(singleFrames58){
  const frames=grouped.flat().map(x=>[x]);
  grouped.splice(0,grouped.length,...frames);
  $('summary').textContent=frames.length+' fotoğraf · Grupsuz';
 }
 if($('coverage69'))$('coverage69').hidden=true;
 if(styleView&&typeof productCards69!=='undefined'){album.removedControl69?.();productCards69.groups(grouped,f,shade,q,marked)}
 const limit=styleView&&!singleFrames58?grouped.length:shown;
 const asCards55=previewMode55(grouped,styleView);
 if(styleView&&!asCards55)for(const list of grouped)list.sort((a,b)=>(Number(coverPicker.selected(b))-Number(coverPicker.selected(a)))||(coverPicker.selected(a)&&coverPicker.selected(b)?Number(b.code==='L2199')-Number(a.code==='L2199'):0));
 applyOrder76(grouped,asCards55,styleView);
 view=grouped.flat().filter(x=>!x.ref69);if(asCards55)view=[...new Set(view)];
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
  const x=library&&!singleFrames58&&!list.shop&&!(styleView&&newest76)?album.face(list):list[0];
  if(asCards55){cards.append(card55(list,grouped));continue}
  const el=$('card').content.firstElementChild.cloneNode(true),getPart=s=>el.querySelector(s),img=getPart('img');
  img.src=x.src;img.alt=x.title;
  const photo=getPart('.photo');photo.onclick=()=>zoom(x);photo.setAttribute('aria-label',img.alt+' · '+x.code+' · Büyüt');
  getPart('.name').textContent=x.title;getPart('.caption span').textContent=x.desc;getPart('.caption span:last-child').textContent=x.code;
  if(library){lib.card(el,x);album.decorate(el,x,list);if((lgCollection.localCode(x.code)))el.classList.add("localReview")}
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
 if(wowPage)$('empty').textContent=q||f||mode!=='all'?'Bu filtreye uygun WOW seçimi yok.':'Henüz öncelikli kare yok. Styling seçiminde fotoğrafın sol üstündeki ✦ WOW düğmesine dokun.';
 if(mode==='banners'&&!view.length)$('empty').textContent=bannerPicker.ready()?'Bu görünümde banner yok. Fotoğrafın altındaki “Banner” düğmesiyle ekleyebilirsin.':'Bannerlar yükleniyor…';
 else if(mode==='covers'&&!view.length)$('empty').textContent=coverPicker.ready()?'Bu görünümde seçilmiş kapak yok. Fotoğrafın altındaki “Kapak yap” düğmesini kullanabilirsin.':'Kapaklar yükleniyor…';
 $('empty').hidden=grouped.length>0;$('more').hidden=grouped.length<=limit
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
 if(library){lib.open(x);album.modal(x)}
 photos.open(x);$('big').alt=x.title;$('label').textContent=x.title;
 $('details').textContent=[x.desc,x.info?.description,x.scene,x.palette,x.ref,x.code].filter(Boolean).join(' · ');$('note').value=mine(x.code).note;
 if(auditPage)cutouts.detail(x);
 else{pick($('pick'),x);noteStatus();showOthers();wowCaption($('wowZoom'),x)}
 if(!dlg.open)dlg.showModal();
 $('zoom').classList.toggle('localReview',!!(lgCollection.localCode(x.code)));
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
$('note').oninput=()=>{$('hint').textContent=lgCollection.localCode(current.code)?'Kaydedilen not bağlantı kurulduğunda ortak kayda aktarılacak.':'Kaydettiğinde veya karar verdiğinde notun herkese görünür.'};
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
$('undo').onclick=()=>{const prev=historyStack.at(-1);if(!prev||save(prev.code,prev.choice,prev.note,false,prev.wow)===false)return;historyStack.pop();draw()};
const reset=()=>{shown=48;draw();window.scrollTo(0,0)};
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
if('IntersectionObserver' in window){const loadMore58=new IntersectionObserver(entries=>{
 if(flat58&&entries.some(e=>e.isIntersecting)&&!$('more').hidden&&view.length>shown){shown+=48;draw()}
},{rootMargin:'640px 0px'});loadMore58.observe($('more'))}
function retry(){if(params.get('sekme')==='elenenler')return refresh();bannerPicker.sync();if(auditPage){coverPicker.sync();return revisions.sync()}if(params.get('sekme')==='eksik')return;refresh();send();revisions.sync();if(library)album.sync();coverPicker.sync()}
$('retry').onclick=()=>{if(!data.length)location.reload();else retry()};
window.addEventListener('online',retry);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)retry()});
// Coalesce a burst of decisions from another tab into a single gallery repaint.
let storagePaint=false;
function repaintChoices(){
 if(storagePaint)return;
 storagePaint=true;
 requestAnimationFrame(()=>{
  storagePaint=false;
  draw();$('localGallery')?.refreshSelection?.();
  if(dlg.open&&current){wowCaption($('wowZoom'),current);pick($('pick'),current)}
 })
}
window.addEventListener('storage',e=>{
 if(e.key?.startsWith('lagoma.review3.')){ortak.refreshAsset();repaintChoices();return}
 if(!e.key?.startsWith(key))return;
 const code=e.key.slice(key.length);
 if(!/^(?:[LPGF]\d+|A:.+)$/.test(code))return;
 const prior=mine(code),next=get(code);
 if(!next||next.version<prior.version)return;
 if(next.version===prior.version&&next.choice===prior.choice&&next.note===prior.note&&!!next.wow===!!prior.wow){
  loadRecord(code);syncStatus();return
 }
 loadRecord(code);repaintChoices()
});
async function readGallery(file){
 const asset=document.querySelector('script[src*="gallery.js?v="]');
 const edition=asset&&new URL(asset.src).searchParams.get('v');
 const res=await fetch('./'+file+'.json?v='+(['fotograflar','boyutlar','elenenler'].includes(file)?encodeURIComponent(edition||'flowL2273'):'ev53'),{cache:'no-cache'});
 if(!res.ok)throw Error();
 return res.json()
}
function searchText(x){return fold([x.title,x.originalTitle,x.desc,x.colors?.join(' '),x.code,...x.family,x.ref,x.series,x.palette,x.scene,x.summary,x.layout,x.vibe,x.tags?.join(' '),x.room,x.info?.name,x.info?.description,x.info?.styles?.join(' '),x.text&&lib?.texts[x.text]].join(' '))}
// The shared review cursor only tracks decisions. The published photo list changes independently.
const liveShots=(()=>{
 let busy=false,checked=0,queued=[],known=new Set(),button,label,notice;
 const rowOK=x=>/^L\d{4,7}$/.test(x?.code)&&x.src==='foto/'+x.code+'.webp'&&
   x.tags?.includes('Flow yeni seri')&&x.tags.includes('Tekil')&&Array.isArray(x.family)&&
   typeof x.title==='string'&&typeof x.desc==='string'&&/^\d+$/.test(x.cover);
 const time=()=>new Date().toLocaleTimeString('tr-TR',{hour:'2-digit',minute:'2-digit'});
 function message(t){if(label)label.textContent=t}
 function pending(){
  return dlg.open||document.querySelector('dialog[open]')||document.activeElement?.matches('textarea,input,[contenteditable=true]');
 }
 function mount(){
  const p=document.createElement('p');p.id='liveShots';
  label=document.createElement('span');label.setAttribute('role','status');
  button=document.createElement('button');button.type='button';button.textContent='Yeni çekimleri kontrol et';
  button.onclick=()=>check(true);
  notice=document.createElement('button');notice.type='button';notice.hidden=true;
  notice.style.cssText='position:fixed;right:16px;bottom:18px;z-index:12;color:white;background:#1f5144;border:0;border-radius:24px;padding:12px 18px;box-shadow:0 3px 18px #0002';
  notice.onclick=()=>apply(true);
  p.append(button,' ',label);$('summary').after(p);document.body.append(notice);
 }
 function apply(explicit=false){
  if(!queued.length||pending()||document.hidden)return;
  if(!explicit&&window.scrollY>80)return;
  const fresh=queued.filter(x=>!data.some(item=>item.code===x.code));
  if(!fresh.length){queued=[];notice.hidden=true;return}
  const families=new Set([...$('family').options].map(o=>o.value));
  for(const x of fresh){
   for(const f of x.family)if(!families.has(f)){$('family').add(new Option(f,f));families.add(f)}
   if(!records.has(x.code))loadRecord(x.code);
  }
  data.unshift(...fresh);
  queued=[];notice.hidden=true;
  draw();
  message(fresh.length+' yeni fotoğraf eklendi · '+time());
  if(explicit)window.scrollTo(0,0);
 }
 async function read(name,stamp){
  const res=await fetch('./'+name+'.json?canli='+stamp,{cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(15000)});
  if(!res.ok)throw Error('liste');
  return res.json()
 }
 async function check(manual=false){
  if(busy||document.hidden||!button||(!manual&&Date.now()-checked<45000))return;
  if(queued.length){apply(manual);return}
  busy=true;button.disabled=true;checked=Date.now();
  if(manual)message('Yeni çekimler kontrol ediliyor…');
  try{
   const stamp=manual?checked:Math.floor(checked/60000);
   const photos=await read('fotograflar',stamp);
   if(!Array.isArray(photos)||!photos.length)throw Error('liste');
   const missing=photos.filter(x=>!known.has(x.code));
   if(!missing.length){message('Son kontrol · '+time());return}
   const sizes=await read('boyutlar',stamp),added=new Map();
   for(const raw of missing){
    if(!rowOK(raw)||lgCollection.excluded.has(raw.code))continue;
    const asset=sizes[raw.code];
    if(asset?.url!=='tam/'+raw.code+'.jpg'||!(asset.w>0&&asset.h>0))continue;
    const x={...raw,asset,kind:'photo',fromStyle:true,isTeam:false,originalTitle:raw.title};
    productCards69.attach(x);
    if(x.variant69!==raw.cover)continue;
    x.search=searchText(x);added.set(x.code,x);
   }
   queued=[...added.values()];
   if(queued.length){
    for(const x of queued)known.add(x.code);
    notice.textContent=queued.length+' yeni fotoğrafı göster';notice.hidden=false;
    message(queued.length+' yeni fotoğraf hazır');
    apply(manual);
   }else message('Yeni yayın algılandı · Listeyi yeniden açarak kontrol edebilirsin.');
  }catch{message('Fotoğraf listesi alınamadı. Tekrar denenecek.')}
  finally{busy=false;button.disabled=false}
 }
 function start(){
  if(!library||inspiration||wowPage||revisionPage||params.get('sekme')==='elenenler')return;
  known=new Set(data.filter(x=>x.fromStyle).map(x=>x.code));
  mount();check();
  setInterval(()=>check(),60000);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)check()});
  window.addEventListener('online',()=>check(true));
  dlg.addEventListener('close',()=>apply());
  window.addEventListener('scroll',()=>{if(queued.length&&window.scrollY<=80)apply()},{passive:true});
 }
 return {start,check}
})();

const homeAliases=new Set(['L0247']);
async function start(){
 if(params.get('sekme')==='eksik')return openMissing();
 const hex=bytes=>Array.from(bytes,v=>v.toString(16).padStart(2,'0')).join('');
 token=get('visitor');
 if(typeof token!=='string'||!/^[a-f0-9]{64}$/.test(token)){token=hex(crypto.getRandomValues(new Uint8Array(32)));persist('visitor',token)}
 person=hex(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(token)))).slice(0,7).toUpperCase();
 ortak.init();
 if(params.get('sekme')==='elenenler')return rejectedGallery.start();
 if(auditPage){
  data=await cutouts.load();restoreFamily();
  revisions.init();synced=true;draw();retry();
  setInterval(()=>{if(!document.hidden)retry()},20000);
  return
 }
 const files=readGallery('boyutlar').catch(()=>({}));
 $(inspiration?'inspirationList':wowPage?'wowList':revisionPage?'revisionList':'normalList').setAttribute('aria-current','page');
 lib=await openLibrary();
 data=lib.items;mode='all';
 if(wowPage||revisionPage){
  $('app').classList.add(revisionPage?'revisionPage':'wowPage');
  $('pageTitle').textContent=revisionPage?'Revize edilecek':'WOW seçkisi';
  document.title='Lagoma · '+$('pageTitle').textContent;
  if(revisionPage)$('wowIntro').textContent='İşaretleri görmek için fotoğrafı aç. “Revizeyi bitir” kareyi bu listeden çıkarır ve notlarını korur.';
  mode='all'
 }
 const sizes=await files;
 for(const x of data)x.asset=sizes[x.code];
 for(const x of data){x.search=searchText(x);loadRecord(x.code)}
 for(const f of [...new Set(data.flatMap(x=>x.family))].sort((a,b)=>a.localeCompare(b,'tr')))$('family').add(new Option(f,f));
 if(library&&!inspiration)restoreFamily();
 if(coverPicker.active()&&params.get('secim')==='kapak')mode='covers';
 if(coverPicker.active()&&params.get('secim')==='banner')mode='banners';
 const query=params.get('ara')?.trim();
 if(query&&library&&!inspiration&&!wowPage&&!revisionPage)$('q').value=query;
 const code=(params.get('kod')||'').toUpperCase();
 if(/^[LPGF][0-9]{4}$/.test(code)&&data.some(x=>x.code===code)){$('q').value=code;mode='all'}
 $('summary').textContent='Ortak seçimler yükleniyor…';

 if(wowPage){
  $('summary').textContent='Instagram, ana sayfa ve blog için en çok WOW alan kareler önce gelir.';
  $('wowIntro').textContent='WOW işaretli styling fotoğrafları burada görünür. Yalnızca Gitsin oyu olanlar görünmez.';
 }
 if(library){lib.init();if(!inspiration&&!wowPage&&!revisionPage)lgCollection.start();if(!inspiration&&!wowPage&&!revisionPage&&typeof productCards69!=='undefined')productCards69.init()}
 for(const id of ['tools','modes','undo'])$(id).hidden=false;
 $('grid').setAttribute('aria-busy','true');
 revisions.init();
 draw();retry();setInterval(()=>{if(!document.hidden)retry()},20000);
 liveShots.start()
}
start().catch(()=>{$('status').textContent='Liste yüklenemedi';$('alert').hidden=false;$('failure').textContent='Fotoğraflar açılamadı.'});
