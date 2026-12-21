const P=[
{n:"Monday",t:"Upper Body",c:{k:"jog"},ex:[["Barbell Flat Bench Press",3,"8–12"],["Barbell Bent-Over Row",3,"8–12"],["Incline Dumbbell Press",2,"8–12"],["One-Arm Dumbbell Row",2,"10–15"],["Dumbbell Lateral Raise",2,"12–15"],["Dumbbell Preacher Curl",2,"10–15"]]},
{n:"Tuesday",t:"Lower Body A",c:{k:"walk",m:10},ex:[["Goblet Squat",3,"10–15"],["Barbell Romanian Deadlift",3,"8–12"],["Leg Extension",2,"12–15"],["Lying Leg Curl",2,"10–15"],["Side-Lying Hip Adduction",2,"12–15"],["Standing Calf Raise",3,"12–20"]]},
{n:"Wednesday",t:"Rest",c:{k:"opt"},ex:[]},
{n:"Thursday",t:"Push + Abs",c:{k:"jog"},ex:[["Barbell Incline Bench Press",3,"8–12"],["Dumbbell Flat Bench Press",2,"10–15"],["Seated Dumbbell Shoulder Press",2,"8–12"],["Dumbbell Lateral Raise",2,"12–15"],["Overhead Dumbbell Triceps Extension",2,"10–15"],["Dumbbell Triceps Kickback",2,"12–15"],["Weighted Crunch",2,"12–15"],["Side Plank",2,"30 seconds each side"]]},
{n:"Friday",t:"Pull + Forearms",c:{k:"jog"},ex:[["Landmine Row",3,"8–12"],["One-Arm Dumbbell Row",2,"10–15"],["Bent-Over Rear Delt Raise",2,"12–15"],["Incline Dumbbell Curl",2,"10–15"],["Dumbbell Hammer Curl",2,"10–15"],["Dumbbell Wrist Curl",2,"12–20"],["Dumbbell Reverse Wrist Curl",2,"12–20"]]},
{n:"Saturday",t:"Lower Body B + Abs",c:{k:"walk",m:10},ex:[["Bulgarian Split Squat",3,"8–12 each leg"],["Barbell Hip Thrust",3,"10–15"],["Leg Extension",2,"12–15"],["Lying Leg Curl",2,"10–15"],["Side-Lying Hip Abduction",2,"12–20"],["Seated Dumbbell Calf Raise",3,"12–20"],["Reverse Crunch",2,"12–15"],["Dead Bug",2,"10 each side"]]},
{n:"Sunday",t:"Rest",c:{k:"opt"},ex:[]}];
const $=s=>document.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const dk=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const pd=k=>{const a=k.split('-');return new Date(+a[0],+a[1]-1,+a[2])};
const di=d=>(d.getDay()+6)%7;
const addD=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const mon=d=>addD(d,-di(d));
const fm=d=>d.toLocaleDateString('en-GB',{day:'numeric',month:'short'});
const today=new Date();let sel=dk(today),tab='home',wo=0,open=null,sx='',msg='',arm=false;
const DEF=()=>({logs:{},edits:{},rest:{set:60,ex:120}});
let S=DEF(),ok=true,db=null,sq=Promise.resolve();
function idb(){return new Promise((res,rej)=>{const r=indexedDB.open('niranjan-fit',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)})}
function kvGet(k){return new Promise((res,rej)=>{const q=db.transaction('kv').objectStore('kv').get(k);q.onsuccess=()=>res(q.result);q.onerror=()=>rej(q.error)})}
function save(){if(!db)return;const snap=JSON.stringify(S);sq=sq.then(()=>new Promise(res=>{const t=db.transaction('kv','readwrite');t.objectStore('kv').put(snap,'state');t.oncomplete=res;t.onerror=()=>{ok=false;res()}})).catch(()=>{ok=false})}
async function init(){try{db=await idb();const v=await kvGet('state');if(v)S=Object.assign(DEF(),JSON.parse(v));else{try{const r=localStorage.getItem('mtt');if(r){S=Object.assign(DEF(),JSON.parse(r));save()}}catch(e){}}
 try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}}catch(e){ok=false}render()}
const blank=()=>({ex:{},rounds:0,walk:0,done:false});
const getL=k=>S.logs[k]||blank();
const mut=k=>S.logs[k]||(S.logs[k]=blank());
function cfg(I,i){const b=P[I].ex[i],e=(S.edits[I]||{})[i]||{};return{name:e.name||b[0],sets:e.sets||b[1],reps:e.reps||b[2],rest:e.rest||0,ed:!!S.edits[I]&&!!S.edits[I][i]}}
function mr(k,i){const l=mut(k),c=cfg(di(pd(k)),i);const r=l.ex[i]||(l.ex[i]={n:c.name,s:[],skip:false,note:''});r.n=c.name;return r}
const dn=(r,n)=>{let c=0;for(let j=0;j<n;j++)if(r&&r.s&&r.s[j]&&r.s[j].d)c++;return c};
function exStat(k,i){const c=cfg(di(pd(k)),i),r=getL(k).ex[i];return r&&r.skip?'skip':dn(r,c.sets)>=c.sets?'done':'todo'}
function sd(k,i,j){const r=mr(k,i),c=cfg(di(pd(k)),i);r.s[j]=r.s[j]||{};r.s[j].d=!r.s[j].d;
 if(r.s[j].d){const all=dn(r,c.sets)>=c.sets;tStart(all?S.rest.ex:(c.rest||S.rest.set),all?'Rest before next exercise':'Rest between sets')}save();render()}
function sv(k,i,j,f,v){const r=mr(k,i);r.s[j]=r.s[j]||{};r.s[j][f]=v;save()}
function skp(k,i){const r=mr(k,i);r.skip=!r.skip;open=null;save();render()}
function nt(k,i,v){mr(k,i).note=v;save()}
function opn(key){open=open===key?null:key;render()}
function saveEd(I,i){const n=$('#e-n').value.trim(),s=parseInt($('#e-s').value),r=$('#e-r').value.trim(),t=parseInt($('#e-t').value)||0;
 if(!n||!s||s<1||!r){return}(S.edits[I]=S.edits[I]||{})[i]={name:n,sets:Math.min(s,10),reps:r,rest:t};open=null;save();render()}
function rstEd(I,i){if(S.edits[I]){delete S.edits[I][i];if(!Object.keys(S.edits[I]).length)delete S.edits[I]}open=null;save();render()}
function fin(k){const l=mut(k);l.done=!l.done;save();render()}
function setRounds(k,n){const l=mut(k);l.rounds=l.rounds===n?n-1:n;save();render()}
function setWalk(k,v){mut(k).walk=Math.max(0,parseInt(v)||0);save()}
function walkTarget(k,m){const l=mut(k);l.walk=l.walk>=m?0:m;save();render()}
function go(k){sel=k;tab='home';open=null;render();scrollTo(0,0)}
function tb(t){tab=t;msg='';arm=false;render();scrollTo(0,0)}
/* timer */
let T={end:0},ti=null;
function tStart(sec,l){T.end=Date.now()+sec*1000;$('#tl').textContent=l;$('#timer').style.display='flex';clearInterval(ti);ti=setInterval(tick,250);tick()}
function tick(){const r=Math.ceil((T.end-Date.now())/1000);if(r<=0){tStop();try{navigator.vibrate&&navigator.vibrate([200,100,200])}catch(e){}return}$('#tm').textContent=Math.floor(r/60)+':'+String(r%60).padStart(2,'0')}
function tAdd(){T.end+=15000;tick()}
function tStop(){clearInterval(ti);$('#timer').style.display='none'}
/* stats */
function wkStats(m){let d=0,r=0,w=0;for(let n=0;n<7;n++){const l=S.logs[dk(addD(m,n))];if(l){if(l.done&&P[n].ex.length)d++;r+=l.rounds||0;w+=l.walk||0}}return{d,r,w}}
function sessions(name){const o=[];Object.keys(S.logs).sort().forEach(k=>{const l=S.logs[k];Object.values(l.ex).forEach(r=>{if(r.n===name&&!r.skip){const s=(r.s||[]).filter(x=>x&&(x.w||x.r));if(s.length)o.push({k,s})}})});return o}
function prev(name,k){const a=sessions(name).filter(x=>x.k<k);if(!a.length)return'';const x=a[a.length-1];return'Last ('+fm(pd(x.k))+'): '+x.s.map(s=>(s.w||'–')+' kg × '+(s.r||'–')).join(', ')}
function names(){const s={};Object.values(S.logs).forEach(l=>Object.values(l.ex).forEach(r=>{if(r.n)s[r.n]=1}));return Object.keys(s).sort()}
function pr(name){let w=0,wr=0,r=0;sessions(name).forEach(x=>x.s.forEach(s=>{const a=parseFloat(s.w)||0,b=parseFloat(s.r)||0;if(a>w||(a===w&&b>wr)){w=a;wr=b}if(b>r)r=b}));return{w,wr,r}}
/* views */
function cardio(k,I){const l=getL(k),c=P[I].c;let h='<div class="card"><h3>Cardio</h3>';
 if(c.k==='jog'){h+='<div class="mu">4 rounds of 400 m, continuous easy jogging (1.6 km). No sprinting.</div><div class="cr">';for(let n=1;n<=4;n++)h+='<button class="'+(l.rounds>=n?'on':'')+'" onclick="setRounds(\''+k+'\','+n+')">'+n+'</button>';h+='</div><div class="mu" style="margin-top:6px">'+l.rounds+'/4 rounds · '+(l.rounds*.4).toFixed(1)+' km</div>'}
 else{const m=c.k==='walk'?10:0;h+='<div class="mu">'+(m?'10-minute easy walk.':'Optional: 25–30-minute brisk walk.')+'</div><div class="row" style="margin-top:8px"><input type="number" inputmode="numeric" min="0" placeholder="Minutes walked" value="'+(l.walk||'')+'" oninput="setWalk(\''+k+'\',this.value)">'+(m?'<button onclick="walkTarget(\''+k+'\','+m+')">'+(l.walk>=m?'Clear':'Log 10')+'</button>':'')+'</div>'}
 return h+'</div>'}
function exCard(k,i){const I=di(pd(k)),c=cfg(I,i),r=getL(k).ex[i]||{s:[]},d=dn(r,c.sets),st=r.skip?'skip':d>=c.sets?'done':'todo',p=prev(c.name,k);
 let h='<div class="card"><div class="row sp"><h3>'+(i+1)+'. '+esc(c.name)+'</h3><span class="badge '+(st==='done'?'ok':st==='skip'?'sk':'')+'">'+(st==='skip'?'Skipped':st==='done'?'Done':d+'/'+c.sets)+'</span></div>';
 h+='<div class="mu">'+c.sets+' × '+esc(c.reps)+(c.ed?' · edited':'')+(c.rest?' · rest '+c.rest+'s':'')+'</div>';
 if(p)h+='<div class="mu">'+esc(p)+'</div>';
 if(r.note)h+='<div class="warn">'+esc(r.note)+'</div>';
 if(!r.skip)for(let j=0;j<c.sets;j++){const s=(r.s||[])[j]||{};h+='<div class="set"><button class="chk '+(s.d?'on':'')+'" aria-label="Set '+(j+1)+' done" onclick="sd(\''+k+'\','+i+','+j+')">✓</button><span class="mu">Set '+(j+1)+'</span><input type="number" inputmode="decimal" placeholder="kg" aria-label="Weight kg" value="'+esc(s.w)+'" oninput="sv(\''+k+'\','+i+','+j+',\'w\',this.value)"><input type="number" inputmode="numeric" placeholder="reps" aria-label="Reps" value="'+esc(s.r)+'" oninput="sv(\''+k+'\','+i+','+j+',\'r\',this.value)"></div>'}
 h+='<div class="acts"><button class="sm" onclick="opn(\''+k+'|'+i+'|e\')">Edit</button><button class="sm" onclick="opn(\''+k+'|'+i+'|n\')">Note</button><button class="sm" onclick="skp(\''+k+'\','+i+')">'+(r.skip?'Unskip':'Skip')+'</button></div>';
 if(open===k+'|'+i+'|e')h+='<div class="warn">Changes apply to this exercise every week.<label class="lbl">Exercise name (substitute)</label><input id="e-n" value="'+esc(c.name)+'"><label class="lbl">Sets</label><input id="e-s" type="number" inputmode="numeric" value="'+c.sets+'"><label class="lbl">Reps</label><input id="e-r" value="'+esc(c.reps)+'"><label class="lbl">Rest between sets (seconds, 0 = default)</label><input id="e-t" type="number" inputmode="numeric" value="'+c.rest+'"><div class="acts"><button class="p sm" onclick="saveEd('+I+','+i+')">Save</button>'+(c.ed?'<button class="sm" onclick="rstEd('+I+','+i+')">Restore original</button>':'')+'</div></div>';
 if(open===k+'|'+i+'|n')h+='<textarea placeholder="Notes for this exercise" oninput="nt(\''+k+'\','+i+',this.value)">'+esc(r.note||'')+'</textarea>';
 return h+'</div>'}
function vHome(){const d=pd(sel),I=di(d),p=P[I],l=getL(sel),m=mon(today),w=wkStats(m);
 let h='<div class="brand">'+logo(44)+'<div><div class="bn">NIRANJAN FIT</div><div class="bs">PERSONAL TRAINING TRACKER</div></div></div><div class="mu" style="margin-top:10px">Week of '+fm(m)+' – '+fm(addD(m,6))+' '+addD(m,6).getFullYear()+'</div>';
 if(!ok)h+='<div class="warn">Storage is unavailable here, so your data lasts only while this page stays open. Use Export in More to back up.</div>';
 h+='<div class="grid" style="margin-top:10px"><div class="card"><div class="mu">Workouts this week</div><div class="big">'+w.d+'/5</div><div class="bar"><i style="width:'+w.d/5*100+'%"></i></div><div class="mu">'+Math.round(w.d/5*100)+'% complete</div></div><div class="card"><div class="mu">Jogging this week</div><div class="big">'+w.r+'/12</div><div class="bar"><i style="width:'+Math.min(100,w.r/12*100)+'%"></i></div><div class="mu">'+(w.r*.4).toFixed(1)+' of 4.8 km</div></div></div>';
 const isT=sel===dk(today);
 h+='<div class="row sp" style="margin-top:16px"><div><h2 style="margin:0">'+p.n+(isT?' · Today':'')+'</h2><div class="mu">'+fm(d)+' · '+p.t+'</div></div>'+(isT?'':'<button class="sm" onclick="go(\''+dk(today)+'\')">Go to today</button>')+'</div>';
 if(!p.ex.length)return h+'<div class="card"><h3>Rest day</h3><div class="mu">No lifting today.</div></div>'+cardio(sel,I);
 let a=0,b=0,c2=0;p.ex.forEach((x,i)=>{const s=exStat(sel,i);s==='done'?a++:s==='skip'?c2++:b++});
 h+='<div class="card"><div class="row sp"><span><b>'+a+'</b> done · <b>'+b+'</b> remaining'+(c2?' · '+c2+' skipped':'')+'</span>'+(l.done?'<span class="badge ok">Workout complete</span>':'')+'</div><div class="bar"><i style="width:'+a/p.ex.length*100+'%"></i></div></div>';
 p.ex.forEach((x,i)=>h+=exCard(sel,i));
 h+=cardio(sel,I)+'<button class="p" style="width:100%;margin-top:6px" onclick="fin(\''+sel+'\')">'+(l.done?'Mark workout as not complete':'Finish workout')+'</button>';return h}
function vWeek(){const m=addD(mon(today),wo*7);let h='<h1>Week</h1><div class="row sp"><button onclick="wo--;render()">‹</button><b>'+fm(m)+' – '+fm(addD(m,6))+'</b><button onclick="wo++;render()">›</button></div>';
 for(let n=0;n<7;n++){const dt=addD(m,n),k=dk(dt),p=P[n],l=getL(k),rest=!p.ex.length;let a=0;p.ex.forEach((x,i)=>{if(exStat(k,i)==='done')a++});
  const bd=rest?'<span class="badge sk">Rest</span>':l.done?'<span class="badge ok">Done</span>':'<span class="badge">'+a+'/'+p.ex.length+'</span>';
  const cd=p.c.k==='jog'?l.rounds+'/4 rounds':l.walk?l.walk+' min walk':'';
  h+='<button class="day '+(rest?'rest ':'')+(k===sel?'sel':'')+'" onclick="go(\''+k+'\')"><div><b>'+p.n+'</b> <span class="mu">'+fm(dt)+(k===dk(today)?' · today':'')+'</span><div class="mu">'+p.t+(cd?' · '+cd:'')+'</div></div>'+bd+'</button>'}
 const hist=Object.keys(S.logs).filter(k=>S.logs[k].done).sort().reverse().slice(0,10);
 h+='<h2>Completed workouts</h2>';if(!hist.length)h+='<div class="mu">Nothing yet. Finish a workout and it shows up here.</div>';
 hist.forEach(k=>{const dt=pd(k);h+='<button class="day" onclick="go(\''+k+'\')"><div><b>'+P[di(dt)].t+'</b><div class="mu">'+P[di(dt)].n+' '+fm(dt)+'</div></div><span class="badge ok">Done</span></button>'});return h}
function vProg(){const ns=names();let h='<h1>Progress</h1>';
 h+='<h2>Weekly consistency</h2><div class="card">';const m=mon(today);let bars='',W=300;
 for(let n=7;n>=0;n--){const w=wkStats(addD(m,-n*7)).d,x=(7-n)*37+4;bars+='<rect x="'+x+'" y="'+(70-w*12)+'" width="26" height="'+Math.max(2,w*12)+'" rx="4" fill="var(--ac)" opacity="'+(w?1:.25)+'"/><text x="'+(x+13)+'" y="84" text-anchor="middle">'+fm(addD(m,-n*7)).replace(/ .*/,'')+'/'+(addD(m,-n*7).getMonth()+1)+'</text><text x="'+(x+13)+'" y="'+(66-w*12)+'" text-anchor="middle">'+w+'</text>'}
 h+='<svg viewBox="0 0 300 90" width="100%" role="img" aria-label="Workouts per week, last 8 weeks">'+bars+'</svg><div class="mu">Workouts completed per week, out of 5</div></div>';
 if(!ns.length)return h+'<div class="card mu">Log weights and reps in a workout to see history, personal records and charts here.</div>';
 if(!sx||!ns.includes(sx))sx=ns[0];
 h+='<h2>Exercise</h2><select onchange="sx=this.value;render()">'+ns.map(n=>'<option '+(n===sx?'selected':'')+' value="'+esc(n)+'">'+esc(n)+'</option>').join('')+'</select>';
 const ss=sessions(sx),p=pr(sx);
 h+='<div class="grid" style="margin-top:10px"><div class="card"><div class="mu">Heaviest set</div><div class="big">'+(p.w?p.w+' kg':'–')+'</div><div class="mu">'+(p.wr?'× '+p.wr+' reps':'')+'</div></div><div class="card"><div class="mu">Most reps in a set</div><div class="big">'+(p.r||'–')+'</div></div></div>';
 const pts=ss.map(x=>({k:x.k,w:Math.max(0,...x.s.map(s=>parseFloat(s.w)||0))}));
 if(pts.length>1){const mx=Math.max(...pts.map(q=>q.w))||1,mn=Math.min(...pts.map(q=>q.w)),rg=(mx-mn)||1;
  const xy=pts.map((q,i)=>[20+i*(270/(pts.length-1)),70-(q.w-mn)/rg*55]);
  h+='<div class="card"><svg viewBox="0 0 300 100" width="100%" role="img" aria-label="Top set weight over time"><polyline fill="none" stroke="var(--ac)" stroke-width="2" points="'+xy.map(a=>a.join(',')).join(' ')+'"/>'+xy.map((a,i)=>'<circle cx="'+a[0]+'" cy="'+a[1]+'" r="3.5" fill="var(--ac)"/><text x="'+a[0]+'" y="'+(a[1]-7)+'" text-anchor="middle">'+pts[i].w+'</text>').join('')+'<text x="20" y="95">'+fm(pd(pts[0].k))+'</text><text x="290" y="95" text-anchor="end">'+fm(pd(pts[pts.length-1].k))+'</text></svg><div class="mu">Heaviest set per session (kg)</div></div>'}
 else h+='<div class="card mu">The chart appears after two sessions with weights.</div>';
 h+='<h2>Recent sessions</h2>';ss.slice(-6).reverse().forEach(x=>h+='<div class="card"><b>'+fm(pd(x.k))+'</b><div class="mu">'+x.s.map(s=>(s.w||'–')+' kg × '+(s.r||'–')).join(' · ')+'</div></div>');
 h+='<h2>All personal records</h2><div class="card">';ns.forEach(n=>{const q=pr(n);h+='<div class="row sp" style="padding:5px 0"><span>'+esc(n)+'</span><b>'+(q.w?q.w+' kg × '+q.wr:q.r?q.r+' reps':'–')+'</b></div>'});return h+'</div>'}
function vCardio(){const m=mon(today),w=wkStats(m);let h='<h1>Cardio</h1><div class="card"><div class="mu">Jogging this week</div><div class="big">'+w.r+'/12 rounds</div><div class="bar"><i style="width:'+Math.min(100,w.r/12*100)+'%"></i></div><div class="mu">'+(w.r*.4).toFixed(1)+' of 4.8 km · 400 m per round · easy pace, no sprinting</div></div><div class="card"><div class="mu">Easy walks this week (tracked separately)</div><div class="big">'+w.w+' min</div></div><h2>This week</h2>';
 for(let n=0;n<7;n++){const k=dk(addD(m,n)),l=getL(k),c=P[n].c;h+='<button class="day" onclick="go(\''+k+'\')"><div><b>'+P[n].n+'</b><div class="mu">'+(c.k==='jog'?'Jog: '+l.rounds+'/4 rounds · '+(l.rounds*.4).toFixed(1)+' km':c.k==='walk'?'Easy walk: '+l.walk+' of 10 min':'Optional walk: '+l.walk+' min')+'</div></div></button>'}
 let R=0,Wm=0;Object.values(S.logs).forEach(l=>{R+=l.rounds||0;Wm+=l.walk||0});
 return h+'<div class="card" style="margin-top:14px"><div class="mu">All time</div><b>'+R+' rounds · '+(R*.4).toFixed(1)+' km jogged · '+Wm+' min walked</b></div>'}
function vMore(){let h='<h1>More</h1><h2>Install on Android</h2><div class="card mu">In Chrome, open the menu (⋮) and choose Add to Home screen, or Install app if it is offered. This adds a NIRANJAN FIT icon to your home screen. Offline use and a standalone full-screen window need the app hosted with its own files, which this page cannot include.</div><h2>Rest timers</h2><div class="card"><label class="lbl">Between sets (seconds)</label><input type="number" inputmode="numeric" value="'+S.rest.set+'" oninput="S.rest.set=Math.max(5,parseInt(this.value)||60);save()"><label class="lbl">Between exercises (seconds)</label><input type="number" inputmode="numeric" value="'+S.rest.ex+'" oninput="S.rest.ex=Math.max(5,parseInt(this.value)||120);save()"><div class="mu" style="margin-top:6px">The timer starts when you tick a set. You can also set rest per exercise with Edit.</div></div>';
 h+='<h2>Backup</h2><div class="card"><div class="warn">'+(ok?'Your data is stored on this phone in the app’s local database (IndexedDB). Uninstalling the app or clearing its site data erases it, so download a backup now and then.':'Storage is unavailable, so nothing is saved after you close this page. Export a backup before leaving.')+'</div><div class="acts" style="margin-top:0"><button class="sm p" onclick="dl()">Download backup file</button><button class="sm" onclick="exp()">Show JSON</button></div><div id="exb"></div><label class="lbl">Restore from a backup file</label><input type="file" accept=".json,application/json" onchange="rf(this)"><label class="lbl">Or paste a backup here</label><textarea id="imp" placeholder="Paste JSON"></textarea><div class="acts"><button class="sm p" onclick="imp()">Import</button></div>'+(msg?'<div class="warn">'+esc(msg)+'</div>':'')+'</div>';
 h+='<h2>Reset</h2><div class="card"><button class="sm" onclick="if(arm){S={logs:{},edits:{},rest:{set:60,ex:120}};save();arm=false;msg=\'All data cleared.\'}else{arm=true}render()">'+(arm?'Tap again to erase all data':'Erase all data')+'</button></div>';return h}
function dl(){try{const b=new Blob([JSON.stringify(S,null,1)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='niranjan-fit-backup-'+dk(new Date())+'.json';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000);msg='Backup file created. Check your Downloads folder.'}catch(e){msg='Download failed. Use Show JSON and copy it instead.'}render()}
function rf(i){const f=i.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{$('#imp').value=r.result;imp()};r.readAsText(f)}
function exp(){$('#exb').innerHTML='<textarea id="ex" readonly style="margin-top:8px;min-height:120px">'+esc(JSON.stringify(S))+'</textarea><div class="acts"><button class="sm" onclick="cp()">Copy</button></div>'}
function cp(){const t=$('#ex');t.select();let o=false;try{navigator.clipboard.writeText(t.value);o=true}catch(e){try{o=document.execCommand('copy')}catch(x){}}msg=o?'Copied. Paste it into a note or file to keep it.':'Select the text and copy it manually.';const w=document.createElement('div');w.className='warn';w.textContent=msg;$('#exb').appendChild(w)}
function imp(){try{const j=JSON.parse($('#imp').value);if(!j||typeof j.logs!=='object')throw 0;S=Object.assign({logs:{},edits:{},rest:{set:60,ex:120}},j);save();msg='Imported '+Object.keys(S.logs).length+' days of data.'}catch(e){msg='That is not a valid backup. Paste the full JSON from Export.'}render()}
let wel=true;
const logo=z=>'<svg width="'+z+'" height="'+z+'" viewBox="0 0 100 100" role="img" aria-label="NIRANJAN FIT logo"><defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a78bfa"/><stop offset="1" stop-color="#6d28d9"/></linearGradient></defs><rect width="100" height="100" rx="24" fill="#0b0b10"/><rect x="2" y="2" width="96" height="96" rx="22" fill="none" stroke="url(#lg)" stroke-width="3"/><g fill="url(#lg)"><rect x="11" y="22" width="7" height="20" rx="3"/><rect x="19" y="14" width="10" height="36" rx="3"/><rect x="29" y="29" width="42" height="6" rx="2"/><rect x="71" y="14" width="10" height="36" rx="3"/><rect x="82" y="22" width="7" height="20" rx="3"/></g><text x="50" y="84" text-anchor="middle" font-family="system-ui,Arial,sans-serif" font-weight="800" font-size="34" fill="#fff" letter-spacing="1">NF</text></svg>';
function vWel(){const p=P[di(today)],l=getL(dk(today));$('#nav').innerHTML='';$('#app').innerHTML='<div class="wel">'+logo(112)+'<div class="bn" style="font-size:28px;margin-top:18px">NIRANJAN FIT</div><div class="bs">PERSONAL TRAINING TRACKER</div><h1 style="margin-top:36px;font-size:26px">Welcome back, Niranjan</h1><div class="mu">Today: '+p.n+' · '+p.t+(p.ex.length?' · '+p.ex.length+' exercises':'')+(l.done?' · complete':'')+'</div><button class="p" style="margin-top:28px;width:100%;max-width:320px" onclick="wel=false;render()">Start training</button></div>'}
(function(){try{const u='data:image/svg+xml,'+encodeURIComponent(logo(180));document.head.insertAdjacentHTML('beforeend','<link rel="icon" type="image/svg+xml" href="'+u+'">');const im=new Image();im.onload=()=>{try{const c=document.createElement('canvas');c.width=c.height=180;c.getContext('2d').drawImage(im,0,0,180,180);document.head.insertAdjacentHTML('beforeend','<link rel="apple-touch-icon" href="'+c.toDataURL('image/png')+'">')}catch(e){}};im.src=u}catch(e){}})();
function render(){if(wel){vWel();return}$('#app').innerHTML=tab==='home'?vHome():tab==='week'?vWeek():tab==='prog'?vProg():tab==='cardio'?vCardio():vMore();
 $('#nav').innerHTML=[['home','Today'],['week','Week'],['prog','Progress'],['cardio','Cardio'],['more','More']].map(a=>'<button class="'+(tab===a[0]?'a':'')+'" onclick="tb(\''+a[0]+'\')">'+a[1]+'</button>').join('')}
init();
