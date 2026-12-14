const $=s=>document.getElementById(s), langs={5:'English',6:'اردو',7:'Қазақша',8:'Shqip',9:'Türkçe',10:'বাংলা',3:'العربية'}, codes={3:'ar',5:'en',6:'ur',7:'kk',8:'sq',9:'tr',10:'bn'},native=!!window.GuidanceAndroid;
const groups=['All prayers','Knowledge & waking','Purification','Mosque & Fajr','Call to prayer & after','Morning litany','In prayer','Evening, Friday & closing','Lecture additions','With video','To review','Memorised'], category=x=>({m:+x[0].slice(1)<7?1:2,f:+x[0].slice(1)<16?3:4,n:+x[0].slice(1)<=10?5:7,p:6,x:8})[x[0][0]];
const ui={
study:'Study|مطالعہ|Оқу|Studim|Çalış|পড়ুন|دراسة',
quiz:'Quiz|آزمائش|Тест|Kuiz|Test|কুইজ|اختبار',
progress:'My progress|پیش رفت|Нәтижем|Ecuria|İlerleme|অগ্রগতি|تقدّمي',
video:'Videos|ویڈیوز|Бейне|Video|Videolar|ভিডিও|المقاطع',
tap:'Tap an Arabic word for its meaning|معنی کے لیے عربی لفظ پر دبائیں|Мағынасын көру үшін араб сөзін басыңыз|Prek një fjalë arabe për kuptimin|Anlamı için Arapça kelimeye dokun|অর্থ জানতে আরবি শব্দে চাপুন|اضغط على كلمة لمعرفة معناها',
system:'Device|فون|Құрылғы|Pajisja|Cihaz|ডিভাইস|الجهاز',
hide:'Hide text|متن چھپائیں|Жасыру|Fshih|Gizle|লুকান|إخفاء',
show:'Show text|متن دکھائیں|Көрсету|Shfaq|Göster|দেখান|إظهار',
repeat:'Repeat|دہرائیں|Қайталау|Përsërit|Tekrar|পুনরাবৃত্তি|تكرار',
next:'Next|اگلا|Келесі|Tjetër|Sonraki|পরেরটি|التالي',
mark:'Mark memorised|یاد ہو گئی|Жаттадым|E mësova|Ezberledim|মুখস্থ হয়েছে|حفظت',
undo:'Undo|واپس لیں|Қайтару|Zhbëj|Geri al|ফিরিয়ে নিন|تراجع',
memorised:'memorised|یاد ہوئیں|жатталды|të mësuara|ezberlendi|মুখস্থ|محفوظ',
review:'to review|دہرائیں|қайталау|për rishikim|tekrar|আবার পড়ুন|للمراجعة',
search:'Find a prayer or word…|دعا یا لفظ ڈھونڈیں…|Дұға не сөз іздеу…|Kërko lutje ose fjalë…|Dua veya kelime ara…|দোয়া বা শব্দ খুঁজুন…|ابحث عن دعاء أو كلمة…',
download:'Download|ڈاؤن لوڈ|Жүктеу|Shkarko|İndir|ডাউনলোড|تنزيل',
all:'All prayers|سب دعائیں|Барлық дұғалар|Të gjitha|Tüm dualar|সকল দোয়া|جميع الأدعية',
more:'All meanings|تمام معانی|Барлық мағына|Të gjitha kuptimet|Tüm anlamlar|সব অর্থ|كل المعاني',
word:'Word|لفظ|Сөз|Fjalë|Kelime|শব্দ|كلمة',
watch:'Watch clip|کلپ دیکھیں|Көру|Shiko|İzle|ভিডিও দেখুন|شاهد المقطع',
choice:'Multiple choice|کثیر الانتخاب|Жауап таңдау|Alternativa|Çoktan seçmeli|বহুনির্বাচনী|اختيار متعدد',
meaning:'Choose the meaning|معنی چنیں|Мағынаны таңдаңыз|Zgjidh kuptimin|Anlamını seç|অর্থ বেছে নিন|اختر المعنى',
check:'Check answer|جواب جانچیں|Тексеру|Kontrollo|Kontrol et|উত্তর যাচাই|تحقق',
reminder:'Daily reminder|روزانہ یاد دہانی|Күнделікті еске салу|Kujtesë ditore|Günlük hatırlatma|দৈনিক অনুস্মারক|تذكير يومي',
remember:'Recite from memory|زبانی پڑھیں|Жатқа оқыңыз|Lexo përmendsh|Ezberden oku|মুখস্থ পড়ুন|اقرأ من الذاكرة'
};
const translationIds=[5,6,7,8,9,10],languageIds=[...translationIds,3];
function tr(k){return ui[k].split('|')[languageIds.indexOf(S.lang)]}
function detectLang(){
 const pref=(navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language]);
 for(const tag of pref){const match=languageIds.find(n=>codes[n]===String(tag).toLowerCase().split(/[-_]/)[0]);if(match)return match}
 return 5
}
function localise(){
 $('learn').textContent=tr('study');$('media').textContent=tr('video');$('saved').textContent=tr('progress');$('quiz').textContent=tr('quiz');$('find').placeholder=tr('search');$('bell').title=tr('reminder');$('bell').setAttribute('aria-label',tr('reminder'));$('install').textContent=native?'About':'↓ '+tr('download');
 $('lang').innerHTML=options();G.options[0].textContent=tr('all');
 for(const o of [9,10,11])G.options[o].textContent=tr(['video','review','memorised'][o-9]);
 document.querySelector('nav').lang=codes[S.lang]
}
function studyWords(x){
 return '<div class="ar tapline" dir="rtl" lang="ar">'+x[3].split(/\s+/u).map((w,i)=>'<button class="term" data-word="'+i+'" aria-haspopup="dialog">'+w+'</button>').join(' ')+'</div><div class="wordhint">'+tr('tap')+'</div>'
}
function wordPanel(x,i){
 const w=x[3].split(/\s+/u),v=WORDS[x[0]][i],j=S.lang===3?5:S.lang;
 const row=n=>'<div class="glossRow"><span>'+langs[n]+'</span><b lang="'+codes[n]+'" dir="auto">'+v[n-5]+'</b></div>';
 popup('<div class="wordpanel"><small>'+tr('word')+' '+(i+1)+' / '+w.length+'</small><div class=arabicWord dir=rtl lang=ar>'+w[i].replace(/[،.؛؟]/gu,'')+'</div>'+row(j)+'<details><summary>'+tr('more')+'</summary>'+translationIds.filter(n=>n!==j).map(row).join('')+'</details><div class="row actions"><button id=wordPrev '+(!i?'disabled':'')+' aria-label="Previous word">←</button><span class=grow></span><button class=primary id=wordNext '+(i===w.length-1?'disabled':'')+'>'+tr('next')+' →</button></div></div>');
 $('wordPrev').onclick=()=>wordPanel(x,i-1);$('wordNext').onclick=()=>wordPanel(x,i+1);
 M.scrollTop=0;$('close').focus()
}

let stored={};try{stored=JSON.parse(localStorage.guidance1||'{}')||{}}catch(e){}
let S={lang:5,id:'m01',done:{},wrong:{},seen:{},hits:0,tries:0,time:'08:00',...stored};S.autoLang=stored.autoLang??(!stored.lang||stored.lang==5);if(S.autoLang||!languageIds.includes(S.lang))S.lang=detectLang();
let view='learn',q=null,mode='meaning',hidden=false;
const A=$('card'), L=$('list'), G=$('group'), F=$('find'), M=$('modal'),cur=()=>D.find(x=>x[0]===S.id)||D[0],clean=s=>s.toLowerCase().normalize('NFC').replace(/[\u0640\u064b-\u0652\u0670ʿʾ]/gu,'').normalize('NFD').replace(/[\u0300-\u036f]/gu,'').normalize('NFC').replace(/[^\p{L}\p{M}\p{N}]/gu,''),fmt=t=>(t>=3600?Math.floor(t/3600)+':'+String(Math.floor(t/60)%60).padStart(2,'0'):Math.floor(t/60))+':'+('0'+Math.floor(t%60)).slice(-2),src=x=>typeof x[2]=='number'?'Book · PDF '+x[2]:x[2],today=()=>new Date().toDateString();
function save(){try{localStorage.guidance1=JSON.stringify(S)}catch(e){$('stats').textContent='Storage is unavailable. Progress lasts for this session.';return}let n=D.filter(x=>S.done[x[0]]).length;$('stats').textContent=n+' / '+D.length+' '+tr('memorised')+'  ·  '+Object.keys(S.wrong).length+' '+tr('review');$('prog').max=D.length;$('prog').value=n}
function options(){return '<option value=0 '+(S.autoLang?'selected':'')+'>'+tr('system')+' · '+langs[detectLang()]+'</option>'+Object.entries(langs).map(([v,n])=>'<option value="'+v+'" '+(!S.autoLang&&v==S.lang?'selected':'')+'>'+n+'</option>').join('')}
$('lang').innerHTML=options();$('lang').onchange=e=>{S.autoLang=e.target.value==='0';S.lang=S.autoLang?detectLang():+e.target.value;localise();save();render()};
G.innerHTML=groups.map((t,i)=>'<option value="'+i+'">'+t+'</option>').join('');
function filtered(){let g=+G.value,t=clean(F.value);return D.filter(x=>(!g||category(x)==g||g==9&&x[12].length||g==10&&S.wrong[x[0]]||g==11&&S.done[x[0]])&&(view!='media'||x[12].length)&&(!t||clean(x.slice(0,11).join(' ')).includes(t)||clean(WORDS[x[0]].flat().join(' ')).includes(t)))}
function go(id){S.id=id;hidden=false;save();render();if(innerWidth<741&&$('card').getBoundingClientRect().top<0)$('card').scrollIntoView({block:'start'})}
function list(){let r=filtered();L.innerHTML=r.map(x=>'<button class="'+(x[0]==S.id?'on':'')+'" data-id="'+x[0]+'"><b>'+(S.done[x[0]]?'✓':String(D.indexOf(x)+1).padStart(2,'0'))+'</b>'+x[1]+(x[12].length?' <span class="dim">▷</span>':'')+'</button>').join('')||'No matches';L.querySelectorAll('button').forEach(b=>b.onclick=()=>go(b.dataset.id));let b=L.querySelector('.on');if(b){if(innerWidth<=740)L.scrollLeft=b.offsetLeft-L.offsetLeft-5;else L.scrollTop=b.offsetTop-L.offsetTop-85}return r}
function switchView(v){view=v;F.value='';G.value='0';hidden=false;render()}
for(let v of ['learn','media','saved','quiz'])$(v).onclick=()=>switchView(v);
G.onchange=F.oninput=()=>{hidden=false;render()};
function player(x){
 let v=x[12][0];if(!v)return '';
 const note=v[5]||'Lesson excerpt',long=v[6],other=x[0]==='x04'||x[0]==='n21',extra=long?'<button id="whole" aria-pressed="false">'+(long==='isa.mp4'?'Both parts':'Full passage')+'</button>':'';
 return '<section class="player"><video id="film" controls playsinline preload="metadata" aria-label="'+x[1]+'" src="clips/'+v[0]+'"></video><div class="row playback"><button id="play" class="primary">▶ '+tr('watch')+'</button><button id="again" aria-label="Replay from the start">↺ Replay</button><button id="cycle" aria-pressed="false">Loop</button><select aria-label="Playback speed" id="rate">'+[.65,.75,.85,1,1.15].map(speed=>'<option value="'+speed+'" '+(speed==(S.speed||1)?'selected':'')+'>'+speed+'×</option>').join('')+'</select>'+extra+'</div><div class="dim" id="sourceLine">'+note+' · Lesson '+v[1]+' · '+fmt(v[2])+'</div><div class="dim" aria-live="polite" id=playNote></div></section>'
}
function linkPlayer(x){
 const f=$('film');if(!f)return;
 const v=x[12][0],p=$('play'),status=$('playNote'),whole=$('whole');
 const slow=()=>{f.defaultPlaybackRate=f.playbackRate=Number($('rate').value)};
 $('rate').onchange=()=>{slow();S.speed=f.playbackRate;save()};
 f.onloadedmetadata=slow;
 f.onerror=()=>{status.textContent='Could not load video. Check your connection and tap Replay.'};
 function play(){status.textContent='';if(f.error)f.load();slow();f.play().catch(e=>{if(e.name!=='AbortError')status.textContent='Tap the video controls to play.'})}
 p.onclick=()=>f.paused?play():f.pause();f.onplay=()=>p.textContent='Ⅱ Pause';f.onpause=()=>p.textContent='▶ '+tr('watch');
 $('again').onclick=()=>{f.currentTime=0;play()};
 $('cycle').onclick=e=>{f.loop=!f.loop;e.currentTarget.setAttribute('aria-pressed',String(f.loop));e.currentTarget.textContent=f.loop?'✓ Loop':'Loop'};
 if(whole)whole.onclick=()=>{let all=whole.getAttribute('aria-pressed')!=='true';whole.setAttribute('aria-pressed',String(all));whole.textContent=all?'This section':v[6]==='isa.mp4'?'Both parts':'Full passage';f.src='clips/'+(all?v[6]:v[0]);$('sourceLine').textContent=all?'Full passage · Lesson '+v[1]+' · Includes adjacent sections':v[5]+' · Lesson '+v[1]+' · '+fmt(v[2]);play()};
 f.ontimeupdate=()=>{if(f.currentTime>0.2&&!S.seen[today()]){S.seen[today()]=1;save()}}
}

function render(){document.querySelector('.layout').classList.toggle('solo',['saved','quiz'].includes(view));document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('on',b.id==view));if(view=='saved')return progressPage();if(view=='quiz')return question(cur());let r=filtered();if(!r.length){L.innerHTML='';A.innerHTML='<h2>No matching prayers</h2><button id="clear">Show all</button>';$('clear').onclick=()=>switchView(view);return}
if(!r.includes(cur()))S.id=r[0][0];list();save();let x=cur(),i=r.indexOf(x),k=x[0],c=x[12],j=S.lang;
let vids=player(x);
A.innerHTML='<div class="row"><small>'+groups[category(x)].toUpperCase()+'</small><span class="grow"></span><span class=tag>'+src(x)+'</span></div><h2>'+x[1]+'</h2>'+vids+(hidden?'<div class="cover">'+tr('remember')+'<br><button id="reveal">'+tr('show')+'</button></div>':studyWords(x)+(j==3?'':'<p class=latin>'+x[4]+'</p><p class=meaning dir=auto lang="'+codes[j]+'">'+x[j]+'</p>')+(x[11]?'<p class=dim>'+x[11]+'</p>':''))+'<div class="row tools"><button id="hide">'+(hidden?tr('show'):tr('hide'))+'</button><button id="rep">'+tr('repeat')+' · 0</button><button id="check">'+tr('quiz')+'</button></div>'+'<hr><div class="row actions"><button id="prev" '+(!i?'disabled':'')+'>←</button><button id="done" class="'+(S.done[k]?'soft':'primary')+'">'+(S.done[k]?'✓ '+tr('memorised')+' · '+tr('undo'):tr('mark'))+'</button><span class=grow></span><button id="next">'+tr('next')+' →</button></div>';
linkPlayer(x);A.querySelectorAll('.term').forEach(el=>el.onclick=()=>wordPanel(x,+el.dataset.word));$('hide').onclick=()=>{hidden=!hidden;render()};if($('reveal'))$('reveal').onclick=$('hide').onclick;
let count=0;$('rep').onclick=e=>{e.target.textContent=tr('repeat')+' · '+(++count);S.seen[today()]=1;save()};
$('done').onclick=()=>{S.done[k]=!S.done[k];S.seen[today()]=1;save();render()};$('prev').onclick=()=>go(r[i-1][0]);$('next').onclick=()=>go(r[(i+1)%r.length][0]);$('check').onclick=()=>switchView('quiz');
A.querySelectorAll('video').forEach(v=>v.onplay=()=>A.querySelectorAll('video').forEach(o=>{if(o!==v)o.pause()}))}
function progressPage(){A.innerHTML='<small>ON THIS DEVICE</small><h2>'+tr('progress')+'</h2><p>'+Object.keys(S.seen).length+' study days · '+S.hits+' / '+S.tries+' quiz answers correct</p><div class=row><button id="retry">Review mistakes</button><button id="known">Memorised</button></div><hr>'+groups.slice(1,9).map((g,i)=>{let a=D.filter(x=>category(x)==i+1);return '<p>'+g+' · '+a.filter(x=>S.done[x[0]]).length+' / '+a.length+'<br><progress max="'+a.length+'" value="'+a.filter(x=>S.done[x[0]]).length+'"></progress></p>'}).join('')+'<p class=dim>Mark a section memorised after you can recite it unaided. Correct quiz answers clear missed items. Progress is stored separately in each browser or app.</p>';for(let [b,g] of [['retry',10],['known',11]])$(b).onclick=()=>{view='learn';G.value=g;render()}}
function shuffle(a){for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function question(x){S.id=x[0];save();let j=S.lang,k=x[0],a=mode=='meaning'?j:mode=='latin'?4:j,p=mode=='meaning'?(j==3?x[1]:x[3]):x[1],r=shuffle([x,...shuffle([...new Map(D.filter(y=>y!==x&&clean(y[a])!==clean(x[a])).map(y=>[clean(y[a]),y])).values()]).slice(0,3)]);
A.innerHTML='<small>RECALL PRACTICE · '+S.hits+' / '+S.tries+' CORRECT</small><div class="row actions"><select id="mode" aria-label="Quiz type"><option value="meaning">'+tr('choice')+'</option><option value="latin">Type transliteration</option><option value="text">Type selected language</option></select><button id="skip">Shuffle</button></div><h2>'+ (mode=='meaning'?(j==3?'Choose the Arabic':tr('meaning')):'Type from memory')+'</h2><div class="'+(p==x[3]?'ar':'meaning')+'">'+p+'</div>'+(mode=='meaning'?r.map((y,i)=>'<button dir="auto" class="choice" data-i="'+i+'">'+y[a]+'</button>').join(''):'<p class=dim>Match the study text. Spacing, punctuation, capitalisation and Latin accents and Arabic vowel marks are ignored. A different valid translation may not match.</p><form><textarea rows="4" dir="auto" class=wide required aria-label="Your answer"></textarea><button class=primary>'+tr('check')+'</button></form>')+'<div id="feedback" aria-live="polite"></div>';
$('mode').value=mode;$('mode').onchange=e=>{mode=e.target.value;question(x)};let next=()=>question(shuffle(D.filter(y=>y!==x))[0]);$('skip').onclick=next;
function grade(ok){S.tries++;if(ok){S.hits++;delete S.wrong[k]}else S.wrong[k]=1;S.seen[today()]=1;save();A.querySelectorAll('.choice').forEach(b=>{b.disabled=true;if(r[b.dataset.i]===x)b.classList.add('good')});if(A.querySelector('form'))A.querySelector('form button').disabled=true;$('feedback').innerHTML='<p>'+(ok?'Correct.':'Saved for review. Study answer below.')+'</p><p dir=auto>'+x[a]+'</p><div class=row><button id="back">Study this</button><button class=primary id="another">Next question →</button></div>';$('back').onclick=()=>switchView('learn');$('another').onclick=next}
A.querySelectorAll('.choice').forEach(b=>b.onclick=()=>{let ok=r[b.dataset.i]===x;if(!ok)b.classList.add('bad');grade(ok)});if(A.querySelector('form'))A.querySelector('form').onsubmit=e=>{e.preventDefault();if(!A.querySelector('form button').disabled)grade(!!clean(A.querySelector('textarea').value)&&clean(A.querySelector('textarea').value)===clean(x[a]))}}
function popup(s){M.innerHTML='<button style="float:right" id="close" aria-label="Close">✕</button>'+s;$('close').onclick=()=>M.close();if(!M.open)M.showModal()}
$('bell').innerHTML='<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M5 16V9a7 7 0 0114 0v7l2 2H3zM10 20q2 4 4 0"/></svg>';
$('bell').onclick=()=>{popup('<h2>'+tr('reminder')+'</h2><p>Choose a local time, then save the repeating event in your calendar. Allow calendar alerts and check that the event has an alert at the start time. Edit or delete the event there to change it.</p><input id="time" type="time" aria-label="Reminder time" value="'+S.time+'"><button class="primary" id="add">Add daily reminder</button><p class=dim id=help></p>');$('add').onclick=()=>{let t=$('time').value;if(!t)return;S.time=t;save();if(native){GuidanceAndroid.calendar(t);return}let d=new Date(),z=n=>('0'+n).slice(-2);d.setHours(...t.split(':').map(Number),0,0);if(d<Date.now())d.setDate(d.getDate()+1);let date=d.getFullYear()+z(d.getMonth()+1)+z(d.getDate())+'T'+t.replace(':','')+'00';let cal=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Guidance Daily//EN','BEGIN:VEVENT','UID:daily-guidance-'+date+'@guidance.local','DTSTAMP:'+new Date().toISOString().replace(/[-:]/g,'').split('.')[0]+'Z','DTSTART:'+date,'DURATION:PT10M','RRULE:FREQ=DAILY','SUMMARY:Guidance Daily • Review a duʿāʾ','URL:'+location.origin+location.pathname,'DESCRIPTION:Recite from memory and review one prayer.','BEGIN:VALARM','TRIGGER:PT0M','ACTION:DISPLAY','DESCRIPTION:Time to review your duʿāʾ','END:VALARM','END:VEVENT','END:VCALENDAR',''].join('\r\n');let link=document.createElement('a');link.href=URL.createObjectURL(new Blob([cal],{type:'text/calendar;charset=utf-8'}));link.download='Guidance-Daily.ics';link.click();$('help').textContent='Open Guidance-Daily.ics and confirm Add in Calendar. If the file only previews, create a daily repeating event in Calendar at '+t+' with an alert.'}}
$('about').onclick=()=>popup('<h2>Sources & notes</h2><p>Imam al-Ghazālī, <i>The Beginning of Guidance</i>, White Thread Press, translated by Mashhad Al-Allaf. Numbers refer to PDF scan pages. Longer prayers are divided into study sections.</p><p>Lecture additions come from the Blessed Tree lessons with Shaykh Dawood Trevelyan. Notes flag paraphrases or reconstructed Arabic. The videos retain spoken variations and sometimes cover several cards. Tap an Arabic word in Study for a short meaning. Tap All meanings to compare translations. Joined particles and idioms work together. Read the whole translation for context. Arabic mode shows English glosses first.</p><p>Translations and vocalisation are study aids awaiting independent review. This is a selection of explicit prayers and remembrances. It does not reproduce every Qurʾānic reading, narrative or incidental blessing, or certify hadith grades.</p>');
$('install').onclick=()=>{popup('<h2>Guidance Daily</h2>'+(native?'<p>For Muneeb, with brotherly affection. The study cards and videos are included offline.</p>':'<p><b>On iPhone</b> open this page in Safari. Tap Share, then Add to Home Screen. Enable Open as Web App if shown and tap Add. Open the new icon before starting your progress.</p><p>Cards can be cached after your first online visit. Videos need a connection on iPhone.</p><a href="Guidance-Muse.pdf" download>↓ Muse study PDF</a><a class=apk href="Guidance-Muneeb.apk" download>↓ Android APK · Muneeb</a><a href="Guidance-Muse.txt" download>↓ Muse plain text</a>')+'<button id="rem">Set daily reminder</button>');$('rem').onclick=$('bell').onclick};
localise();window.addEventListener('languagechange',()=>{if(S.autoLang){S.lang=detectLang();localise();render()}});
if('serviceWorker' in navigator&&!native&&location.protocol!='file:')navigator.serviceWorker.register('./sw.js').catch(()=>{});
render()
