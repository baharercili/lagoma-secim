'use strict';
async function openMissing(){
 $('app').classList.add('missing');
 $('missingList').setAttribute('aria-current','page');
 $('pageTitle').textContent='Styling eşleşmesi eksik';
 document.title='Lagoma · Styling eksikleri';
 $('wowIntro').textContent='Ürün seçeneğini mağazada açmak için karta dokun.';
 $('wowIntro').nextElementSibling.hidden=true;
 const planLink=document.createElement('a');
 planLink.href='./?v=plan27c&gorunum=kart&grup=tekil&styling=plan';
 planLink.textContent='Güncel çekim planı';
 $('wowIntro').replaceChildren(planLink,' · Seçimlere göre güncellenen tekil çekim ihtiyaçlarını gör. Aşağıdaki eşleşme listesi ayrı tutulur.');
 const items=await readGallery('eksik');
 const counts=k=>items.filter(x=>x[5]===k).length;
 $('summary').textContent=counts('Ürünler')+' ürün seçeneği · '+counts('Takımlar')+' takım · '+counts('Yedek parçalar')+' yedek parça';
 const family=$('family'),model=$('model'),q=$('q');
 const collection=x=>x[5]==='Yedek parçalar'?'Harmonia':x[0].split(' ')[0];
 for(const f of [...new Set(items.map(collection))].sort((a,b)=>a.localeCompare(b,'tr')))family.add(new Option(f,f));
 model.replaceChildren(new Option('Ürünler ve takımlar',''));
 for(const m of ['Ürünler','Takımlar','Yedek parçalar'])model.add(new Option(m+' · '+counts(m),m));
 model.add(new Option('Tümü · '+items.length,'all'));
 model.setAttribute('aria-label','Ürün grubu');
 model.hidden=false;
 q.placeholder='Ürün, renk veya varyant';q.setAttribute('aria-label',q.placeholder);
 const el=(tag,cls,text)=>{const node=document.createElement(tag);node.className=cls;if(text)node.textContent=text;return node};
 function renderMissing(){
  const rows=items.filter(x=>(model.value?model.value==='all'||x[5]===model.value:x[5]!=='Yedek parçalar')&&(!family.value||collection(x)===family.value)&&fold([x[0],x[1],x[2],x[4]].join(' ')).includes(fold(q.value)));
  const cards=rows.map(([name,label,path,file,reason,group,note])=>{
   const card=el('article','gap-card'),link=el('a','gap-link');
   link.href='https://lagoma.com'+path;link.target='_blank';link.rel='noopener';
   link.append(el('small','gap-note',group+' · '+reason),el('strong','name',name),el('span','gap-variant',label));
   if(note&&reason==='Diğer varyant')link.append(el('small','gap-note','İlk görselde '+note));
   link.append(el('span','gap-open','Mağazada aç ↗'));card.append(link);return card;
  });
  $('grid').replaceChildren(...cards);$('empty').textContent='Bu filtrelerle eşleşen seçenek yok.';$('empty').hidden=cards.length>0;
  $('status').textContent=new Set(rows.map(x=>x[2].split('?')[0])).size+' ürün · '+rows.length+' seçenek';
 }
 family.onchange=model.onchange=q.oninput=()=>{renderMissing();window.scrollTo(0,0)};
 $('tools').hidden=false;renderMissing();
}
