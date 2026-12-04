const rows=[
{time:'9:30–10:00 AM',name:'Registration',detail:'Check-in and exhibition · Both Halls'},
{group:'MORNING',tracks:['1F · AI & Digital Tech','2F · Bio & Healthcare']},
{time:'10:00–10:20 AM',name:'Keynote',detail:'Technology track keynote'},
{time:'10:20–10:40 AM',name:'Panel Talk',detail:'Technology track panel discussion'},
{time:'10:40 AM–12:00 PM',name:'Startup Pitches',detail:'15 startups × 5 min'},
{time:'12:00–12:50 PM',name:'Reverse Pitches',detail:'VCs, agencies, state governments & service providers · 10 × 5 min'},
{time:'12:50–1:10 PM',name:'Break',detail:''},
{group:'AFTERNOON',tracks:['1F · Advanced Tech & Robotics','2F · Greentech & Social Impact']},
{time:'1:10–1:30 PM',name:'Panel Talk',detail:'Technology track panel discussion'},
{time:'1:30–2:50 PM',name:'Startup Pitches',detail:'15 startups × 5 min'},
{time:'2:50–3:40 PM',name:'Reverse Pitches',detail:'VCs, agencies, state governments & service providers · 10 × 5 min'},
{time:'3:40–4:00 PM',name:'Sponsor Insights',detail:'Reverse pitches by sponsors & service providers'},
{time:'4:00–6:00 PM',name:'Networking',detail:'US–APAC networking'}];
const schedule=document.querySelector('#schedule');
function render(hall='all'){
 schedule.replaceChildren(...rows.map(row=>{const el=document.createElement('div');if(row.group){el.className='schedule-group';const label=document.createElement('strong');label.textContent=row.group;const tracks=document.createElement('span');tracks.textContent=(hall==='all'?row.tracks:[row.tracks[Number(hall)-1]]).join('  /  ');el.append(label,tracks);}else{el.className='schedule-row';const time=document.createElement('time');time.textContent=row.time;const name=document.createElement('strong');name.textContent=row.name;const detail=document.createElement('p');detail.textContent=row.detail;el.append(time,name,detail);}return el;}));
}
document.querySelectorAll('[data-hall]').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('[data-hall]').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button));});render(button.dataset.hall);}));
render();

// Progressive enhancement: content remains readable without JavaScript or motion.
const motionPreference=window.matchMedia('(prefers-reduced-motion: reduce)');
if(!motionPreference.matches && 'IntersectionObserver' in window){
 document.querySelectorAll('.section h2, .track-grid h3').forEach(heading=>{
  let index=0;
  const walker=document.createTreeWalker(heading,NodeFilter.SHOW_TEXT);
  const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
  nodes.forEach(node=>{
   const fragment=document.createDocumentFragment();
   node.textContent.split(/(\s+)/).forEach(word=>{
    if(!word.trim()){fragment.append(document.createTextNode(word));return;}
    const span=document.createElement('span');span.className='motion-word';
    span.textContent=word;span.style.setProperty('--word-delay',`${Math.min(index++,9)*55}ms`);
    fragment.append(span);
   });node.replaceWith(fragment);
  });
  heading.classList.add('motion-heading');
 });
 const targets=document.querySelectorAll('.motion-heading,.eyebrow,.track-grid article,.numbers>div,.edition,.venue-photo-banner,.event-organizer');
 const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);}});
 },{threshold:0.12});
 targets.forEach((target,index)=>{target.classList.add('motion-reveal');target.style.setProperty('--reveal-delay',`${target.matches('.track-grid article,.numbers>div')?index%4*80:0}ms`);observer.observe(target);});
 document.documentElement.classList.add('motion-ready');
 motionPreference.addEventListener('change',event=>{if(event.matches){observer.disconnect();targets.forEach(target=>target.classList.add('is-visible'));document.documentElement.classList.remove('motion-ready');}},{once:true});
}
