const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const plan=[{"day": "Monday", "title": "Pilates \u2014 glutes, legs & core", "kind": "Pilates", "duration": "30\u201335 min", "items": "Reformer Footwork \u00b7 Reformer Glute Bridge \u00b7 Reformer Knee Folds \u00b7 Mermaid Stretch"}, {"day": "Tuesday", "title": "Strength \u2014 lower body", "kind": "Strength", "duration": "35\u201345 min", "items": "Goblet Squat \u00b7 Dumbbell Romanian Deadlift \u00b7 Standing Hip Abduction"}, {"day": "Wednesday", "title": "Rest & recovery", "kind": "Rest", "duration": "Rest day", "items": "Recovery; optional gentle mobility"}, {"day": "Thursday", "title": "Pilates \u2014 upper body & posture", "kind": "Pilates", "duration": "30\u201335 min", "items": "Reformer Supine Arms \u00b7 Mermaid Stretch \u00b7 Cat-Cow Mobility"}, {"day": "Friday", "title": "Strength \u2014 upper body", "kind": "Strength", "duration": "35\u201345 min", "items": "Dumbbell Floor Press \u00b7 Chest-Supported Dumbbell Row \u00b7 Cable Lat Pulldown \u00b7 Cable Triceps Pressdown \u00b7 Cable Face Pull"}, {"day": "Saturday", "title": "Rest & recovery", "kind": "Rest", "duration": "Rest day", "items": "Recovery"}, {"day": "Sunday", "title": "Pilates \u2014 full body & mobility", "kind": "Pilates", "duration": "25\u201335 min", "items": "Reformer Footwork \u00b7 Reformer Supine Arms \u00b7 Reformer Glute Bridge \u00b7 Cat-Cow Mobility"}];
function readStore(key,fallback=[]){try{const value=JSON.parse(localStorage.getItem(key)||'null');return Array.isArray(value)?value:fallback}catch{return fallback}}
const data={logs:readStore('ss2logs'),measurements:readStore('ss2measure')};
const save=()=>{localStorage.setItem('ss2logs',JSON.stringify(data.logs));localStorage.setItem('ss2measure',JSON.stringify(data.measurements))};
const dateISO=()=>{let d=new Date();return new Date(d-d.getTimezoneOffset()*60000).toISOString().slice(0,10)};
$('#today').textContent=new Date().toLocaleDateString(undefined,{weekday:'short',month:'short',day:'numeric'});
$('#logDate').value=$('#mDate').value=dateISO();
function go(id){$$('.view').forEach(x=>x.classList.toggle('active',x.id===id));$$('nav button').forEach(x=>x.classList.toggle('active',x.dataset.view===id));$('#title').textContent=({dashboard:'Welcome back.',calendar:'Your weekly plan',program:'Your eight-week program',pilates:'Pilates studio',strength:'Strength studio',library:'Exercise library',levels:'Training levels',pregnancy:'Pregnancy & postpartum',progress:'Progress center',settings:'Settings & backup'})[id];$('#sidebar').classList.remove('open');if(id==='progress')renderProgress()}
$$('nav button').forEach(b=>b.onclick=()=>go(b.dataset.view));$$('[data-go]').forEach(b=>b.onclick=()=>go(b.dataset.go));$('#menu').onclick=()=>$('#sidebar').classList.toggle('open');
$('#week').innerHTML=plan.map(p=>`<div><small>${p.day.slice(0,3).toUpperCase()}</small><b>${p.kind}</b><small>${p.title.split('—')[1]?.trim()||'Recharge'}</small></div>`).join('');
$('#schedule').innerHTML=plan.map(p=>`<div class="schedule-row"><b>${p.day}</b><div><strong>${p.title}</strong><p>${p.items}</p></div><small>${p.duration}</small></div>`).join('');
let dow=(new Date().getDay()+6)%7;$('#focus').textContent=plan[dow].title;$('#desc').textContent=plan[dow].kind==='Rest'?'A recovery day. Gentle mobility is optional.':'Today: '+plan[dow].items;
function sessionCards(kind){return plan.filter(p=>p.kind===kind).map(p=>{const names=p.items.split(' · ').filter(x=>x && !['Recovery','optional gentle mobility'].includes(x));return `<article class="studio-session"><small>${p.day.toUpperCase()} · ${p.duration}</small><h3>${p.title}</h3><div class="session-moves">${names.map(n=>`<button type="button" class="session-move" data-exercise="${safe(n)}">${safe(n)} <span>↗</span></button>`).join('')}</div></article>`}).join('')}
$('#pilatesSessions').innerHTML=sessionCards('Pilates');$('#strengthSessions').innerHTML=sessionCards('Strength');
function safe(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function exerciseSlug(name){return name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g)}
function renderLibrary(){
 let q=$('#search').value.toLowerCase(),cat=$('#cat').value;
 let arr=SS_EXERCISES.filter(e=>(e.name+' '+e.focus+' '+e.equipment).toLowerCase().includes(q)&&(cat==='All'||e.category===cat));
 $('#exercises').innerHTML=arr.map(e=>`<article class="exercise-card"><button class="exercise-open" type="button" data-exercise="${safe(e.name)}" aria-label="View ${safe(e.name)} exercise guide"><div class="exercise-image-wrap"><img class="exercise-thumb" src="${safe(e.image)}" alt="Illustration for ${safe(e.name)}" loading="lazy" onerror="this.src='assets/icon.svg'"><span class="image-label">EXERCISE GUIDE</span></div><span class="exercise-card-copy"><small>${safe(e.category.toUpperCase())} · BEGINNER</small><strong>${safe(e.name)}</strong><span>${safe(e.focus)}</span><span class="exercise-cta">OPEN EXERCISE GUIDE <b>↗</b></span></span></button></article>`).join('')||'<p class="muted">No exercises match that search. Try another name or category.</p>';
 $('#exerciseNames').innerHTML=SS_EXERCISES.map(e=>`<option value="${safe(e.name)}">`).join('');
}
function openExercise(name){
 let e=SS_EXERCISES.find(x=>x.name===name);if(!e)return;
 $('#dialogBody').innerHTML=`<img class="exercise-detail-image" src="${safe(e.image)}" alt="Illustration for ${safe(e.name)}"><small>${safe(e.category.toUpperCase())} · BEGINNER</small><h2>${safe(e.name)}</h2><p>${safe(e.focus)} · ${safe(e.sets)}</p><p><b>Equipment:</b> ${safe(e.equipment)}</p><h3>Setup</h3><p>${safe(e.setup)}</p><h3>How to do it</h3><p>${safe(e.steps)}</p><h3>Form cues</h3><p>${safe(e.cues)}</p><h3>Common mistakes</h3><p>${safe(e.mistakes)}</p><h3>Modification</h3><p>${safe(e.modify)}</p><div class="media-actions"><a class="video" target="_blank" rel="noopener" href="${safe(e.photoGuideUrl)}">Open photo & form reference ↗</a><a class="video" target="_blank" rel="noopener" href="${safe(e.videoUrl)}">Watch/find video demonstration ↗</a></div><p class="muted">The illustration is a visual learning aid, not a photo of your exact equipment. Video links open an exercise-specific search; review instructor credentials and confirm equipment setup before trying unfamiliar movements.</p>`;
 $('#dialog').showModal();
}
$('#exercises').addEventListener('click',e=>{const b=e.target.closest('[data-exercise]');if(b)openExercise(b.dataset.exercise)});
$('#close').onclick=()=>$('#dialog').close();$('#search').oninput=renderLibrary;$('#cat').onchange=renderLibrary;renderLibrary();
$('#logForm').onsubmit=e=>{e.preventDefault();data.logs.unshift({id:Date.now(),date:$('#logDate').value,exercise:$('#logExercise').value,set:$('#logSet').value,reps:$('#logReps').value,weight:$('#logWeight').value,duration:$('#logDuration').value,resistance:$('#logResistance').value,notes:$('#logNotes').value});save();e.target.reset();$('#logDate').value=dateISO();$('#logSet').value=1;renderProgress()};
$('#measureForm').onsubmit=e=>{e.preventDefault();data.measurements.unshift({date:$('#mDate').value,weight:$('#mWeight').value,waist:$('#mWaist').value,hips:$('#mHips').value,chest:$('#mChest').value,thigh:$('#mThigh').value});save();e.target.reset();$('#mDate').value=dateISO();renderProgress()};
function renderProgress(){let start=new Date();start.setDate(start.getDate()-(start.getDay()+6)%7);let days=new Set(data.logs.filter(x=>new Date(x.date+'T12:00:00')>=start).map(x=>x.date)).size;$('#count').textContent=Math.min(days,5)+'/5';$('#bar').style.width=Math.min(days/5*100,100)+'%';$('#progressStats').innerHTML=`<article><h2>${data.logs.length}</h2><p>logged entries</p></article><article><h2>${new Set(data.logs.map(x=>x.date)).size}</h2><p>training days</p></article><article><h2>${data.measurements.length}</h2><p>check-ins saved</p></article>`;$('#history').innerHTML=data.logs.length?data.logs.slice(0,50).map(x=>`<div class="history-item"><b>${safe(x.exercise)}</b><small>${safe(x.date)} · Set ${safe(x.set||'—')} · ${safe(x.reps||'—')} reps · ${x.weight?safe(x.weight)+' lb':''} ${safe(x.resistance||'')}</small><small>${safe(x.notes)}</small><button class="link" data-del="${safe(x.id)}">Delete</button></div>`).join(''):'<p class="muted">No entries yet. Your first session will appear here.</p>';$$('[data-del]').forEach(b=>b.onclick=()=>{data.logs=data.logs.filter(x=>String(x.id)!==b.dataset.del);save();renderProgress()});$('#measureHistory').textContent=data.measurements.slice(0,5).map(m=>`${m.date}${m.weight?' · '+m.weight+' lb':''}${m.waist?' · waist '+m.waist+' in':''}`).join(' | ')||'No check-ins saved yet.'}
$('#clear').onclick=()=>{if(confirm('Delete all workout entries?')){data.logs=[];save();renderProgress()}};
$('#export').onclick=()=>{let blob=new Blob([JSON.stringify({app:'SKY STUDIO',version:2,logs:data.logs,measurements:data.measurements},null,2)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='sky-studio-backup.json';a.click();URL.revokeObjectURL(a.href)};
$('#import').onchange=async e=>{try{let d=JSON.parse(await e.target.files[0].text());if(d.app!=='SKY STUDIO'||!Array.isArray(d.logs)||!Array.isArray(d.measurements))throw 0;if(confirm('Import and replace saved entries?')){data.logs=d.logs;data.measurements=d.measurements;save();renderProgress()}}catch{alert('Invalid SKY STUDIO backup file.')}e.target.value=''};
renderProgress();
function renderEightWeekProgram(){
 const sel=document.querySelector('#programWeek');
 if(!sel || !window.SS_PROGRAM) return;
 sel.innerHTML=window.SS_PROGRAM.weeks.map(w=>`<option value="${w.week}">Week ${w.week}</option>`).join('');
 const principles=window.SS_PROGRAM.principles||[];
 document.querySelector('#programPrinciples').innerHTML='<b>Training guidelines</b><ul>'+principles.map(x=>`<li>${x}</li>`).join('')+'</ul>';
 function show(){
  const w=window.SS_PROGRAM.weeks.find(x=>x.week===Number(sel.value))||window.SS_PROGRAM.weeks[0];
  document.querySelector('#programPhase').textContent='Phase: '+w.phase;
  document.querySelector('#programSessions').innerHTML=w.sessions.map(s=>`<article class="program-session"><span class="session-day">${s.day.toUpperCase()} · ${s.duration}</span><h3>${s.title}</h3><p class="warm"><b>Warm-up:</b> ${s.warmup}</p><ol>${s.moves.map(m=>`<li><button type="button" class="program-exercise-link" data-exercise="${safe(m.name)}">${safe(m.name)} ↗</button> — ${safe(m.dose)}<span>${safe(m.cues)}</span></li>`).join('')}</ol><p class="warm"><b>Cool-down:</b> ${s.cooldown}</p></article>`).join('');
  document.querySelector('#programProgression').innerHTML='<b>Progression for this week:</b> '+w.progression;
 }
 sel.addEventListener('change',show);show();
}
renderEightWeekProgram();
document.querySelector('#programSessions').addEventListener('click',e=>{const b=e.target.closest('[data-exercise]');if(b){const match=SS_EXERCISES.find(x=>x.name.toLowerCase()===b.dataset.exercise.toLowerCase());if(match)openExercise(match.name);else {go('library');$('#search').value=b.dataset.exercise;renderLibrary();}}});

// Progressive Web App: cache the complete app shell, including the eight-week program data.
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  window.addEventListener('load', () => navigator.serviceWorker.register('./service-worker.js').catch(() => {}));
}

// Dashboard shortcuts and clickable exercise links in the Pilates and Strength studios.
$$('[data-quick-category]').forEach(b=>b.addEventListener('click',()=>{go('library');$('#cat').value=b.dataset.quickCategory;$('#search').value='';renderLibrary();}));
$$('[data-quick-search]').forEach(b=>b.addEventListener('click',()=>{go('library');$('#cat').value='All';$('#search').value=b.dataset.quickSearch;renderLibrary();}));
['pilatesSessions','strengthSessions'].forEach(id=>{const host=document.getElementById(id);host.addEventListener('click',e=>{const b=e.target.closest('[data-exercise]');if(!b)return;const match=SS_EXERCISES.find(x=>x.name.toLowerCase()===b.dataset.exercise.toLowerCase());if(match)openExercise(match.name);else{go('library');$('#search').value=b.dataset.exercise;renderLibrary();}})});
