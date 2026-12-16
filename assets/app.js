'use strict';
const data={
 motor:{title:'Luxury motor yachts',description:'Discover powered cruising concepts with diverse deck and living configurations.',items:['Cabin and saloon layouts','Indoor and outdoor living areas','Individual propulsion and cruising specifications']},
 sailing:{title:'Sailing yachts',description:'Explore vessels designed around the sailing experience, with varied rigging and accommodation.',items:['Sail configuration','Cockpit and deck layout','Cabin arrangements']},
 sport:{title:'Sport yachts',description:'Performance-inspired yacht concepts can combine dynamic profiles with comfortable cruising arrangements.',items:['Cockpit and deck layouts','Onboard leisure areas','Individual vessel handling and specifications']},
 catamaran:{title:'Catamarans',description:'Twin-hull vessels provide distinctive deck and accommodation arrangements, with both wind and motor-powered designs available in the category.',items:['Sailing or motor configurations','Deck and hull accommodation','Berthing considerations']},
 super:{title:'Superyachts',description:'Explore larger yacht concepts, often tailored to individual design and onboard living requirements.',items:['Multi-deck arrangements','Guest accommodation and amenities','Professional crew and operating needs']},
 recreation:{title:'Recreational boats',description:'Explore boats designed for day trips, leisure and coastal exploration.',items:['Open deck and seating arrangements','Intended activities','Individual capacity and operating requirements']}
};
const vessels=[...document.querySelectorAll('.vessel')],filters=[...document.querySelectorAll('.filter')],search=document.getElementById('search');
let current='all',dialogKey=null,lastTrigger=null;
function refresh(){
 const query=search.value.trim().toLowerCase();let count=0;
 for(const v of vessels){const visible=(current==='all'||current===v.dataset.key)&&v.dataset.search.includes(query);v.hidden=!visible;if(visible)count++;}
 for(const f of filters){const active=f.dataset.filter===current;f.classList.toggle('active',active);f.setAttribute('aria-pressed',String(active));}
 document.getElementById('results').textContent=count+' vessel '+(count===1?'category':'categories');
 document.getElementById('empty').hidden=count!==0;
}
filters.forEach(b=>b.addEventListener('click',()=>{current=b.dataset.filter;refresh();}));
search.addEventListener('input',refresh);
document.getElementById('reset').addEventListener('click',()=>{current='all';search.value='';refresh();filters[0].focus();});
const dialog=document.getElementById('dialog'),type=document.getElementById('vessel-select'),use=document.getElementById('use-select'),form=document.getElementById('brief-form'),result=document.getElementById('brief-result'),briefText=document.getElementById('brief-text'),status=document.getElementById('brief-status');
let jumpToPlanner=false;
document.querySelectorAll('.detail').forEach(b=>b.addEventListener('click',()=>{
 dialogKey=b.dataset.detail;lastTrigger=b;jumpToPlanner=false;
 const d=data[dialogKey];
 document.getElementById('dialog-title').textContent=d.title;
 document.getElementById('dialog-description').textContent=d.description;
 const img=document.getElementById('dialog-image');img.src='assets/'+dialogKey+'.webp';img.alt=b.closest('.vessel').querySelector('img').alt;
 document.getElementById('dialog-list').replaceChildren(...d.items.map(text=>{const li=document.createElement('li');li.textContent=text;return li;}));
 dialog.showModal();dialog.querySelector('.close').focus();
}));
dialog.querySelector('.close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
dialog.addEventListener('close',()=>{if(jumpToPlanner){document.getElementById('planner').scrollIntoView({block:'start'});type.focus({preventScroll:true});jumpToPlanner=false;}else lastTrigger?.focus();dialogKey=null;});
document.getElementById('plan-this').addEventListener('click',()=>{if(dialogKey){type.value=dialogKey;result.hidden=true;jumpToPlanner=true;dialog.close();}});
form.addEventListener('change',()=>{result.hidden=true;status.textContent='';});
form.addEventListener('submit',e=>{
 e.preventDefault();
 if(!data[type.value]||!use.value)return;
 const priorities=[...form.querySelectorAll('input[name="priority"]:checked')].map(i=>i.value);
 briefText.textContent='Vessel: '+data[type.value].title+'\nIntended use: '+use.value+'\nPriorities: '+(priorities.length?priorities.join(', '):'Not specified')+'\nPlanning considerations: '+data[type.value].items.join('; ')+'.';
 status.textContent='';result.hidden=false;
});
document.getElementById('copy-brief').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(briefText.textContent);status.textContent='Brief copied.';}catch{status.textContent='Clipboard unavailable. You can select and copy the brief above.';}});
const menu=document.getElementById('menu'),nav=document.getElementById('nav');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.querySelector('span').textContent='+';}
menu.addEventListener('click',()=>{if(nav.classList.toggle('open')){menu.setAttribute('aria-expanded','true');menu.querySelector('span').textContent='−';}else closeMenu();});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();menu.focus();}});
document.getElementById('year').textContent=new Date().getFullYear();
refresh();
