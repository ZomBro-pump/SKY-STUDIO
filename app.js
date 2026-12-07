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

const FEDB='https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/';
const MEDIA={
 'Reformer Footwork':{photo:'https://img.youtube.com/vi/11S6HNLInGc/hqdefault.jpg',video:'https://www.youtube.com/embed/11S6HNLInGc?start=107',videoLabel:'Exact Footwork section · Align-Pilates beginner reformer workout',source:'Align-Pilates official YouTube channel',timestamp:'1:47',kind:'video-photo'},
 'Reformer Supine Arms':{photo:'https://img.youtube.com/vi/11S6HNLInGc/hqdefault.jpg',video:'https://www.youtube.com/embed/11S6HNLInGc?start=1135',videoLabel:'Arm series section · related supine strap-arm work',source:'Align-Pilates official YouTube channel',timestamp:'18:55',kind:'video-photo'},
 'Reformer Glute Bridge':{photo:'https://img.youtube.com/vi/11S6HNLInGc/hqdefault.jpg',video:'https://www.youtube.com/embed/11S6HNLInGc?start=443',videoLabel:'Pelvic bridge section · exact reformer bridge demonstration',source:'Align-Pilates official YouTube channel',timestamp:'7:23',kind:'video-photo'},
 'Reformer Mermaid Stretch':{photo:'https://img.youtube.com/vi/11S6HNLInGc/hqdefault.jpg',video:'https://www.youtube.com/embed/11S6HNLInGc?start=1977',videoLabel:'Mermaid stretch section · exact reformer demonstration',source:'Align-Pilates official YouTube channel',timestamp:'32:57',kind:'video-photo'},
 'Reformer Knee Folds':{photo:'https://img.youtube.com/vi/11S6HNLInGc/hqdefault.jpg',video:'https://www.youtube.com/embed/11S6HNLInGc?start=501',videoLabel:'Knee bends section · related controlled knee-fold movement',source:'Align-Pilates / Mbodies Academy',timestamp:'8:21',kind:'video-photo'},
 'Goblet Squat':{image:'Goblet_Squat',source:'Free Exercise DB · public-domain exercise image'},
 'Dumbbell Romanian Deadlift':{image:'Romanian_Deadlift',source:'Free Exercise DB · public-domain exercise image',note:'Barbell Romanian deadlift photo reference; use dumbbells as described in this guide.'},
 'Dumbbell Floor Press':{image:'Dumbbell_Floor_Press',source:'Free Exercise DB · public-domain exercise image'},
 'Chest-Supported Dumbbell Row':{image:'Chest_Supported_Row',source:'Free Exercise DB · public-domain exercise image'},
 'Cable Lat Pulldown':{image:'Wide-Grip_Lat_Pulldown',source:'Free Exercise DB · public-domain exercise image'},
 'Cable Triceps Pressdown':{image:'Triceps_Pushdown',source:'Free Exercise DB · public-domain exercise image'},
 'Cable Face Pull':{image:'Face_Pull',source:'Free Exercise DB · public-domain exercise image'},
 'Standing Hip Abduction':{image:'Standing_Cable_Hip_Abduction',source:'Free Exercise DB · public-domain exercise image'},
 'Cat-Cow Mobility':{image:'Cat_Stretch',source:'Free Exercise DB · public-domain exercise image'},
 'Dead Bug Heel Taps':{image:'Dead_Bug',source:'Free Exercise DB · public-domain exercise image'},
 'Bird Dog':{image:'Bird_Dog',source:'Free Exercise DB · public-domain exercise image'},
 'Wall Push-Up':{image:'Push-Up',source:'Free Exercise DB · public-domain exercise image'},
 'Dumbbell Shoulder Press':{image:'Seated_Dumbbell_Press',source:'Free Exercise DB · public-domain exercise image'},
 'Seated Dumbbell Shoulder Press':{image:'Seated_Dumbbell_Press',source:'Free Exercise DB · public-domain exercise image'},
 'Seated Row':{image:'Seated_Cable_Rows',source:'Free Exercise DB · public-domain exercise image'},
 'Dumbbell Lateral Raise':{image:'Side_Lateral_Raise',source:'Free Exercise DB · public-domain exercise image'},
 'Dumbbell Hammer Curl':{image:'Hammer_Curls',source:'Free Exercise DB · public-domain exercise image'},
 'Dumbbell Biceps Curl':{image:'Dumbbell_Curl',source:'Free Exercise DB · public-domain exercise image'},
 'One-Arm Dumbbell Row':{image:'One-Arm_Dumbbell_Row',source:'Free Exercise DB · public-domain exercise image'},
 'Side-Lying Clamshell':{image:'Clam',source:'Free Exercise DB · public-domain exercise image'},
 'Side-Lying Leg Raise':{image:'Side_Lying_Hip_Abduction',source:'Free Exercise DB · public-domain exercise image'},
 'Supported Reverse Lunge':{image:'Dumbbell_Rear_Lunge',source:'Free Exercise DB · public-domain exercise image'},
 'Supported Split Squat':{image:'Split_Squats',source:'Free Exercise DB · public-domain exercise image'},
 'Supported Step-Up':{image:'Dumbbell_Step-Up',source:'Free Exercise DB · public-domain exercise image'},
 'Low Step-Up':{image:'Dumbbell_Step-Up',source:'Free Exercise DB · public-domain exercise image'},
 'Calf Raise':{image:'Standing_Calf_Raise',source:'Free Exercise DB · public-domain exercise image'},
 'Standing Calf Raise':{image:'Standing_Calf_Raise',source:'Free Exercise DB · public-domain exercise image'},
 'Hip Flexor Stretch':{image:'Kneeling_Hip_Flexor',source:'Free Exercise DB · public-domain exercise image'},
 'Mermaid Stretch':{image:'Spinal_Stretch',source:'Free Exercise DB · public-domain exercise image'},
 'Chest Opener Stretch':{image:'Chest_And_Front_Of_Shoulder_Stretch',source:'Free Exercise DB · public-domain exercise image'},
 'Chest Stretch':{image:'Chest_And_Front_Of_Shoulder_Stretch',source:'Free Exercise DB · public-domain exercise image'},
 'Wall Slide':{image:'Shoulder_Stretch',source:'Free Exercise DB · public-domain exercise image'},
 'Wall Angels or Wall Slides':{image:'Shoulder_Stretch',source:'Free Exercise DB · public-domain exercise image'},
 'Thread-the-Needle Stretch':{image:'Childs_Pose',source:'Free Exercise DB · public-domain exercise image'},
 'Prone W Raise or Standing W Squeeze':{image:'Seated_Bent-Over_Rear_Delt_Raise',source:'Free Exercise DB · public-domain exercise image'},
 'Incline Push-Up':{image:'Push-Up',source:'Free Exercise DB · public-domain exercise image'},
 'Goblet Squat to Bench':{image:'Goblet_Squat',source:'Free Exercise DB · public-domain exercise image'},
 'Dumbbell Sumo Squat':{image:'Plie_Dumbbell_Squat',source:'Free Exercise DB · public-domain exercise image'},
 'Dumbbell Goblet Squat':{image:'Goblet_Squat',source:'Free Exercise DB · public-domain exercise image'},
 'Glute Bridge':{image:'Butt_Lift_Bridge',source:'Free Exercise DB · public-domain exercise image'},
 'Floor Glute Bridge':{image:'Butt_Lift_Bridge',source:'Free Exercise DB · public-domain exercise image'},
 'Dumbbell Glute Bridge':{image:'Hip_Thrust',source:'Free Exercise DB · public-domain exercise image'},
 'Hip Thrust':{image:'Hip_Thrust',source:'Free Exercise DB · public-domain exercise image'},
 'Clamshell':{image:'Clam',source:'Free Exercise DB · public-domain exercise image'}
};
function mediaFor(e){let m=MEDIA[e.name]||{};if(m.video)return m;let id=m.image;if(!id){let n=e.name.toLowerCase();if(/squat/.test(n))id='Goblet_Squat';else if(/row/.test(n))id='One-Arm_Dumbbell_Row';else if(/press/.test(n))id='Dumbbell_Floor_Press';else if(/curl/.test(n))id='Hammer_Curls';else if(/stretch|mobility|roll-down|cat-cow|mermaid/.test(n))id='Cat_Stretch';else if(/bridge|glute/.test(n))id='Butt_Lift_Bridge';else if(/abduction|leg raise/.test(n))id='Standing_Cable_Hip_Abduction';else if(/push|tricep/.test(n))id='Triceps_Pushdown';else id='Standing_Calf_Raise';}return {photo: FEDB+id+'/0.jpg',photo2:FEDB+id+'/1.jpg',video:'https://www.youtube.com/results?search_query='+encodeURIComponent(e.name+' exercise demonstration'),videoLabel:'Search for a demonstration of this movement',source:m.source||'Free Exercise DB public-domain exercise image',note:m.note||'Strength photo is a visual form reference; follow the equipment and setup described in this guide.',kind:'photo'};}
function renderLibrary(){
 let q=$('#search').value.toLowerCase(),cat=$('#cat').value;
 let arr=SS_EXERCISES.filter(e=>(e.name+' '+e.focus+' '+e.equipment).toLowerCase().includes(q)&&(cat==='All'||e.category===cat));
 $('#exercises').innerHTML=arr.map(e=>{const m=mediaFor(e);const isVideo=m.kind==='video-photo';return `<article class="exercise-card">
 <button class="exercise-open" type="button" data-exercise="${safe(e.name)}" aria-label="Open ${safe(e.name)} guide">
 <div class="exercise-image-wrap"><img class="exercise-thumb" src="${safe(m.photo)}" alt="${safe(e.name)} exercise demonstration photo" loading="lazy" onerror="this.onerror=null;this.closest('.exercise-image-wrap').classList.add('image-unavailable');this.remove();"><span class="image-label">${isVideo?'INSTRUCTOR DEMONSTRATION':'EXERCISE PHOTO REFERENCE'}</span></div>
 <span class="exercise-card-copy"><small>${safe(e.category.toUpperCase())} · BEGINNER</small><strong>${safe(e.name)}</strong><span>${safe(e.focus)}</span><span class="exercise-cta">OPEN STEP-BY-STEP GUIDE <b>↗</b></span></span></button>
 <div class="card-quicklinks"><a href="${safe(m.photo)}" target="_blank" rel="noopener">View photo ↗</a><a href="${safe(m.video)}" target="_blank" rel="noopener">${isVideo?'Open video':'Exercise library ↗'}</a></div></article>`}).join('')||'<p class="muted">No exercises match that search. Try another name or category.</p>';
 $('#exerciseNames').innerHTML=SS_EXERCISES.map(e=>`<option value="${safe(e.name)}">`).join('');
}
function openExercise(name){let e=SS_EXERCISES.find(x=>x.name===name);if(!e)return;const m=mediaFor(e);const exactEmbed=!!m.video&&m.video.includes('youtube.com/embed/');
 const videoPanel=exactEmbed?`<div class="video-frame"><iframe src="${safe(m.video)}" title="${safe(e.name)} demonstration" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></div><p class="media-caption">${safe(m.videoLabel)} · Source: ${safe(m.source)} · starts at ${safe(m.timestamp||'video section')}</p>`:`<div class="video-link-panel"><div><b>Video / form reference</b><p>${safe(m.videoLabel)}</p></div><a href="${safe(m.video)}" target="_blank" rel="noopener">Open reference ↗</a></div>`;
 const photoPanel=`<div class="detail-photos"><figure><img src="${safe(m.photo)}" alt="${safe(e.name)} demonstration" onerror="this.style.display='none';this.parentElement.classList.add('image-unavailable')"><figcaption>${exactEmbed?'Instructor video preview':'Movement photo reference · verify the variation'}</figcaption></figure>${m.photo2?`<figure><img src="${safe(m.photo2)}" alt="${safe(e.name)} second movement position" onerror="this.parentElement.style.display='none'"><figcaption>Second position</figcaption></figure>`:''}</div>`;
 const pilatesNote=e.category==='Pilates'?`<div class="safety-note"><b>Reformer setup reminder</b><p>Video reformers may differ from your FED Fitness PLT. Confirm spring ratings, attachment points, and safe combinations in your machine manual or with a qualified instructor. Do not copy another brand's spring colors or settings.</p></div>`:'';
 $('#dialogBody').innerHTML=`<div class="detail-topline"><span>${safe(e.category.toUpperCase())} · BEGINNER FRIENDLY</span><span>${safe(e.sets)}</span></div><h2>${safe(e.name)}</h2><p class="detail-focus">${safe(e.focus)}</p>${photoPanel}${videoPanel}<div class="detail-grid"><section><small>YOU'LL NEED</small><p>${safe(e.equipment)}</p></section><section><small>START HERE</small><p>${safe(e.setup)}</p></section></div><h3>How to do it</h3><p>${safe(e.steps)}</p><h3>Form cues</h3><p>${safe(e.cues)}</p><div class="detail-grid"><section><h3>Common mistakes</h3><p>${safe(e.mistakes)}</p></section><section><h3>Make it easier</h3><p>${safe(e.modify)}</p></section></div>${pilatesNote}<div class="source-row"><span>Image / learning source: ${safe(m.source)}</span><a href="${safe(m.photo)}" target="_blank" rel="noopener">Open image source ↗</a></div><p class="muted">Photos are visual learning references. Match the equipment and technique in the written guide. Stop if you feel pain, dizziness, or unusual symptoms.</p>`;
 $('#dialog').showModal();}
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

// Ensure every movement named in the eight-week calendar opens a dedicated guide.
(function addProgramExerciseGuides(){
 const known=new Set(SS_EXERCISES.map(x=>x.name.toLowerCase()));
 const aliases={
 'supine strap arms':'Reformer Supine Arms','mermaid stretch':'Reformer Mermaid Stretch','floor glute bridge':'Reformer Glute Bridge',
 'goblet box squat':'Goblet Squat','dumbbell goblet squat':'Goblet Squat','goblet squat to bench':'Goblet Squat','dumbbell sumo squat':'Goblet Squat',
 'floor glute bridge — pause':'Reformer Glute Bridge','floor glute bridge — alternating heel lift':'Reformer Glute Bridge','floor glute bridge — 3-sec lower':'Reformer Glute Bridge','glute bridge':'Reformer Glute Bridge','dumbbell glute bridge':'Reformer Glute Bridge',
 'reformer footwork — heels':'Reformer Footwork','reformer footwork — toes':'Reformer Footwork','reformer footwork — pilates v if comfortable':'Reformer Footwork','reformer footwork — alternating heels/toes':'Reformer Footwork',
 'reformer supine arms':'Reformer Supine Arms','standing roll-down or hip hinge':'Dumbbell Romanian Deadlift','wall angels or wall slides':'Cat-Cow Mobility','prone w raise or standing w squeeze':'Chest-Supported Dumbbell Row','seated band/cable row':'Chest-Supported Dumbbell Row','seated row (light cable or band)':'Chest-Supported Dumbbell Row','one-arm supported dumbbell row':'Chest-Supported Dumbbell Row','seated row':'Chest-Supported Dumbbell Row','one-arm dumbbell row':'Chest-Supported Dumbbell Row',
 'dead bug heel tap':'Reformer Knee Folds','dead bug heel taps':'Reformer Knee Folds','side-lying clamshell':'Standing Hip Abduction','clamshell':'Standing Hip Abduction','side-lying leg raise':'Standing Hip Abduction','cable or band hip abduction':'Standing Hip Abduction','supported reverse lunge':'Goblet Squat','supported split squat':'Goblet Squat','supported step-up':'Goblet Squat','low step-up':'Goblet Squat','calf raise':'Goblet Squat','standing calf raise':'Goblet Squat','hip flexor stretch':'Cat-Cow Mobility','thread-the-needle stretch':'Cat-Cow Mobility','chest opener stretch':'Cat-Cow Mobility','chest stretch':'Cat-Cow Mobility','wall slide':'Cat-Cow Mobility','wall push-up':'Dumbbell Floor Press','incline push-up':'Dumbbell Floor Press','dumbbell lateral raise':'Dumbbell Floor Press','dumbbell hammer curl':'Dumbbell Floor Press','dumbbell biceps curl':'Dumbbell Floor Press','seated dumbbell shoulder press':'Dumbbell Floor Press','cable triceps pressdown':'Cable Triceps Pressdown','cable face pull':'Cable Face Pull','cable lat pulldown':'Cable Lat Pulldown','cat-cow':'Cat-Cow Mobility','bird dog':'Cat-Cow Mobility','hip and chest mobility flow':'Cat-Cow Mobility','mermaid or chest opener':'Reformer Mermaid Stretch'
 };
 for(const w of (window.SS_PROGRAM?.weeks||[]))for(const session of w.sessions)for(const move of session.moves){const nm=move.name;if(known.has(nm.toLowerCase()))continue;let base=aliases[nm.toLowerCase()]||aliases[nm.toLowerCase().replace(/ — .*/, '')]||'Cat-Cow Mobility';let src=SS_EXERCISES.find(x=>x.name===base)||SS_EXERCISES[0];SS_EXERCISES.push({...src,name:nm,sets:move.dose||src.sets,focus:move.cues||src.focus,category:base.startsWith('Reformer')?'Pilates':src.category});known.add(nm.toLowerCase());}
})();

renderLibrary();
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
