'use strict';
const mobile=(()=>{
 // Existing per-device notes are versioned and synced with choice and WOW.
 const mark='[Açı eklet]',max=600-mark.length-1;
 const encode=(s,on)=>on?mark+(s?'\n'+s:''):s;
 function decode(r){
  const note=r.note||'',angle=note===mark||note.startsWith(mark+'\n');
  return {...r,note:angle?note.slice(mark.length+1):note,angle}
 }
 let timer;
 function tell(s){
  const b=$('quickNotice');(dlg.open?dlg:$('localGallery')?.open?$('localGallery'):document.body).append(b);
  b.textContent=s;b.hidden=false;clearTimeout(timer);timer=setTimeout(()=>{b.hidden=true},3600)
 }
 function make(cls,label){
  const el=document.createElement('button');el.type='button';el.className=cls;el.textContent=label;return el
 }
 function angle(x){
  const me=mine(x.code),other=others(x.code).some(r=>r.angle),on=me.angle;
  const b=make('requestAngle',on?'✓ İstendi':other?'Açı istendi':'Açı eklet');
  b.title=on?'Açı isteğimi geri al':other?'Ortak açı isteğine katıl':'Yeni açı iste';
  b.setAttribute('aria-label',x.code+' · '+b.title);b.setAttribute('aria-pressed',String(on));
  if(other)b.classList.add('shared');
  b.onclick=()=>{
   const r=mine(x.code);
   const n=dlg.open&&current?.code===x.code?$('note').value.trim():r.note;
   if(save(x.code,r.choice,n,true,!!r.wow,!r.angle)===false)return;
   draw();$('localGallery')?.refreshSelection?.();
   if(dlg.open&&current?.code===x.code){modal(x);noteStatus()}
  };return b
 }
 function valid(x){return x&&x.code&&!x.ref69&&!x.empty69&&coverPicker.eligible(x)&&library&&!inspiration}
 function modal(x){
  const bar=$('revisionBox').querySelector('.revTools');
  bar.querySelector('.requestAngle')?.remove();
  if(!valid(x))return;
  $('note').maxLength=mine(x.code).angle?max:600;
  const b=angle(x);b.disabled=revisions.editing();bar.querySelector('.revFlag').after(b)
 }
 const open=new Set();
 function bar(el,x,flag,write){
  const line=document.createElement('div');line.className='actionLine';
  const place=el.querySelector('.placement,.localState'),banner=el.querySelector('button.makeBanner');
  const more=make('moreTools','•••');more.setAttribute('aria-label','Diğer işlemler');
  function expand(value){el.classList.toggle('toolsOpen',value);more.setAttribute('aria-expanded',String(value))}
  expand(open.has(x.code));
  more.onclick=()=>{if(open.has(x.code))open.delete(x.code);else open.add(x.code);expand(open.has(x.code))};
  const pick=el.querySelector('.pick');
  if(!pick)return;
  pick.after(line);
  line.append(flag,angle(x));
  if(banner)line.append(banner);
  if(write)line.append(write);
  if(place||el.querySelector('.revTools'))line.append(more);
  el.classList.add('hasLine')
 }
 function product(el,extra,x){
  if(!valid(x))return;
  const b=make('revFlag','Revize');revisions.compact(b,x);
  bar(extra,x,b,null)
 }
 function card(el,x){
  if(!valid(x)||!el.classList.contains('compactCard'))return;
  const flag=el.querySelector('.revFlag'),write=el.querySelector('.write');
  if(flag&&write)bar(el,x,flag,write)
 }
 function refresh(){
  if(dlg.open&&current)modal(current);
  const nav=$('showFilters');
  nav.textContent=nav.getAttribute('aria-expanded')==='true'?'Kapat':mode==='all'?'Filtreler':'Filtreler •'
 }
 function init(){
  const b=$('showFilters');if(!b)return;
  b.onclick=()=>{const v=$('app').classList.toggle('filtersOpen');b.setAttribute('aria-expanded',String(v));refresh()};
  $('shareNotice').textContent='Kalsın ve Gitsin ortak görünür. Her tarayıcı ayrı kaydolur. Farklı kararları “Oylar farklı” etiketiyle görebilirsin.';
 }
 return {init,decode,encode,max,tell,product,card,modal,refresh}
})();