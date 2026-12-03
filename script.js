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
