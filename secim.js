'use strict';
const cardReview=(()=>{
 const prefix='lagoma.review3.';
 function get(type,id){try{return JSON.parse(localStorage.getItem(prefix+type+'.'+id)||'null')}catch{return null}}
 function set(type,id,v){
  try{localStorage.setItem(prefix+type+'.'+id,JSON.stringify(v));return true}
  catch{alert('Bu tarayıcıda kayıt yapılamadı.');return false}
 }
 const id=x=>x.src.split('?')[0];
 const vote=x=>get('asset',id(x))?.choice||'';
 const removed=x=>!!x.ref69&&!x.empty69&&vote(x)==='g';
 function add(box,x,next){
  for(const [k,t] of [['k','✓ Kalsın'],['g','✕ Gitsin']]){
   const b=document.createElement('button');b.type='button';b.className=k;b.textContent=t;
   b.title='Bu görsel için tarayıcıda saklanır. Mağaza değişmez.';
   b.setAttribute('aria-pressed',String(vote(x)===k));b.disabled=vote(x)===k;
   b.onclick=()=>{
    if(!set('asset',id(x),{...x,choice:k,time:Date.now()}))return;
    draw();next?.()
   };
   box.append(b)
  }
 }
 function gone(){
  const a=[];try{for(let i=0;i<localStorage.length;i++){
    const k=localStorage.key(i),head=prefix+'asset.';
    if(k?.startsWith(head)){const x=get('asset',k.slice(head.length));if(x?.choice==='g'&&/^https:\/\/lagoma\.com\/cdn\/shop\/files\//.test(x.src))a.push(x)}
  }}catch{}return a.sort((a,b)=>b.time-a.time)
 }
 return {get,set,vote,removed,add,gone}
})();