const rows=[
{time:'9:30–10:00 AM',name:'Registration',detail:'Check-in and exhibition · Both Halls'},
{group:'MORNING',tracks:['1F · AI & Digital Tech','2F · Bio & Healthcare']},
{time:'10:00–10:20 AM',name:'Keynote',detail:'Technology track keynote'},
{time:'10:20–10:40 AM',name:'Panel Talk',detail:'Technology track panel discussion'},
{time:'10:40 AM–12:00 PM',name:'Startup Pitches',detail:'Technology track startup presentations'},
{time:'12:00–12:50 PM',name:'Reverse Pitches',detail:'VCs, agencies, state governments & service providers'},
{time:'12:50–1:00 PM',name:'Break',detail:''},
{group:'AFTERNOON · 1F',hall:'1',tracks:['Advanced Tech & Robotics · 1:00–6:00 PM']},
{hall:'1',time:'1:00–1:10 PM',name:'Keynote',detail:'Advanced Tech & Robotics'},
{hall:'1',time:'1:10–1:30 PM',name:'Panel Talk',detail:'Advanced Tech & Robotics'},
{hall:'1',time:'1:30–2:40 PM',name:'Startup Pitches',detail:'Startup presentations'},
{hall:'1',time:'2:40–3:40 PM',name:'Reverse Pitches',detail:'VCs, agencies, state governments & service providers'},
{hall:'1',time:'3:40–6:00 PM',name:'Networking',detail:'US–APAC networking · 1F only'},
{group:'AFTERNOON · 2F',hall:'2',tracks:['Greentech & Social Impact · 1:00–4:00 PM']},
{hall:'2',time:'1:00–1:10 PM',name:'Keynote',detail:'Greentech & Social Impact'},
{hall:'2',time:'1:10–1:30 PM',name:'Panel Talk',detail:'Greentech & Social Impact'},
{hall:'2',time:'1:30–2:45 PM',name:'Startup & Partner Pitches',detail:'Startup and partner presentations'},
{hall:'2',time:'2:45–2:50 PM',name:'Transition',detail:''},
{hall:'2',time:'2:50–3:40 PM',name:'Reverse Pitches',detail:'VCs, agencies, state governments & service providers'},
{hall:'2',time:'3:40–4:00 PM',name:'2F Closing & Transition',detail:'The 1F networking session continues until 6:00 PM.'},
{hall:'2',time:'4:00 PM',name:'2F Program Ends',detail:'The 1F program continues until 6:00 PM.'}];
const schedule=document.querySelector('#schedule');
function render(hall='all'){
 schedule.replaceChildren(...rows.filter(row=>!row.hall||hall==='all'||row.hall===hall).map(row=>{const el=document.createElement('div');if(row.group){el.className='schedule-group';const label=document.createElement('strong');label.textContent=row.group;const tracks=document.createElement('span');tracks.textContent=(row.hall||hall==='all'?row.tracks:[row.tracks[Number(hall)-1]]).join('  /  ');el.append(label,tracks);}else{el.className='schedule-row';const time=document.createElement('time');time.textContent=row.time;const name=document.createElement('strong');name.textContent=row.name;const detail=document.createElement('p');detail.textContent=row.detail;el.append(time,name,detail);}return el;}));
}
document.querySelectorAll('[data-hall]').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('[data-hall]').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button));});render(button.dataset.hall);}));
render();

// Year selection progressively enhances the full, crawlable logo archive.
const participantTabs=[...document.querySelectorAll('[data-participant-year]')];
const participantPanels=[...document.querySelectorAll('[data-participant-panel]')];
function showParticipantYear(year,focus=false){
 if(!participantTabs.some(tab=>tab.dataset.participantYear===year))return;
 participantTabs.forEach(tab=>{
  const active=tab.dataset.participantYear===year;
  tab.setAttribute('aria-selected',String(active));tab.tabIndex=active?0:-1;
  if(active&&focus)tab.focus();
 });
 participantPanels.forEach(panel=>{panel.hidden=panel.dataset.participantPanel!==year;});
}
if(participantTabs.length){
 document.querySelector('.participant-tabs').setAttribute('role','tablist');
 participantPanels.forEach(panel=>{panel.setAttribute('role','tabpanel');panel.setAttribute('aria-labelledby','participants-tab-'+panel.dataset.participantPanel);});
 participantTabs.forEach((tab,index)=>{
  const year=tab.dataset.participantYear;
  tab.setAttribute('role','tab');tab.setAttribute('aria-controls','participants-'+year);
  tab.addEventListener('click',()=>{showParticipantYear(year);history.replaceState(null,'','#participants-'+year);});
  tab.addEventListener('keydown',event=>{
   let next;if(event.key==='ArrowRight')next=(index+1)%participantTabs.length;
   else if(event.key==='ArrowLeft')next=(index+participantTabs.length-1)%participantTabs.length;
   else if(event.key==='Home')next=0;else if(event.key==='End')next=participantTabs.length-1;else return;
   event.preventDefault();participantTabs[next].click();participantTabs[next].focus();
  });
 });
 const hashYear=()=>location.hash.replace('#participants-','');
 showParticipantYear(participantTabs.some(tab=>tab.dataset.participantYear===hashYear())?hashYear():'all');
 window.addEventListener('hashchange',()=>showParticipantYear(hashYear()));
 document.querySelectorAll('a[href^="#participants-"]').forEach(link=>link.addEventListener('click',event=>{
  const year=link.getAttribute('href').replace('#participants-','');
  if(!participantTabs.some(tab=>tab.dataset.participantYear===year))return;
  event.preventDefault();showParticipantYear(year);history.pushState(null,'','#participants-'+year);
  document.querySelector('.participant-archive').scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});
 }));
}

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
 const targets=document.querySelectorAll('.motion-heading,.eyebrow,.track-grid article,.numbers>div,.edition,.venue-photo-banner');
 const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);}});
 },{threshold:0.12});
 targets.forEach((target,index)=>{target.classList.add('motion-reveal');target.style.setProperty('--reveal-delay',`${target.matches('.track-grid article,.numbers>div')?index%4*80:0}ms`);observer.observe(target);});
 document.documentElement.classList.add('motion-ready');
 motionPreference.addEventListener('change',event=>{if(event.matches){observer.disconnect();targets.forEach(target=>target.classList.add('is-visible'));document.documentElement.classList.remove('motion-ready');}},{once:true});
}
