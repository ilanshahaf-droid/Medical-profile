/* ================= CONFIG ================= */
const SB_URL='https://pznpibrlcbjpcoxagxns.supabase.co';
const SB_KEY='sb_publishable_PdsDUQ0Sy5if_s3p5EKbJA_E_HDfTwN';
const TABLE='med_profile';
const APP_VER='1.6.4';
const sb=supabase.createClient(SB_URL,SB_KEY);

/* Brand names common in Israel (Hebrew + English) -> active ingredient as written in US labels */
const DRUG_GROUPS=[
 ['acetaminophen','אקמול','acamol','דקסמול','dexamol','פרצטמול','paracetamol','פנדול','panadol','טיילנול','tylenol'],
 ['ibuprofen','נורופן','nurofen','אדוויל','אדויל','advil','אדקס','adex','איבופרופן'],
 ['naproxen','נקסין','naxyn','נפרוקסן','נפרוסין','naprosyn'],
 ['diclofenac','וולטרן','voltaren','אביטרן','abitren','דיקלופנק'],
 ['etoricoxib','ארקוקסיה','arcoxia'],['celecoxib','סלברקס','celebrex'],
 ['dipyrone','אופטלגין','optalgin','דיפירון','metamizole'],
 ['aspirin','אספירין','מיקרופירין','micropirin','קרטיה','cartia'],
 ['warfarin','קומדין','coumadin'],['apixaban','אליקוויס','eliquis'],['rivaroxaban','קסרלטו','xarelto'],['dabigatran','פרדקסה','pradaxa'],['edoxaban','ליקסיאנה','lixiana'],
 ['clopidogrel','פלביקס','plavix'],['ticagrelor','בריליקה','brilinta','brilique'],
 ['omeprazole','אומפרדקס','omepradex','לוסק','losec','אומפרזול'],['esomeprazole','נקסיום','nexium'],['lansoprazole','לנטון','lanton'],['pantoprazole','קונטרולוק','controloc'],['famotidine','פמוטידין','famo'],
 ['atorvastatin','ליפיטור','lipitor','אטורבסטטין'],['simvastatin','סימוביל','simovil','סימבסטטין','zocor'],['rosuvastatin','קרסטור','crestor','רוסובסטטין'],['ezetimibe','אזטרול','ezetrol'],
 ['metformin','גלוקופאז','glucophage','גלוקומין','glucomin','מטפורמין'],['sitagliptin','ג׳נוביה',"ג'נוביה",'januvia'],['sitagliptin and metformin','ג׳נומט',"ג'נומט",'janumet'],
 ['empagliflozin','ג׳רדיאנס',"ג'רדיאנס",'jardiance'],['dapagliflozin','פורסיגה','forxiga','farxiga'],['semaglutide','אוזמפיק','ozempic','וויגובי','wegovy','ריבלסוס','rybelsus'],
 ['levothyroxine','אלטרוקסין','eltroxin','יוטירוקס','euthyrox','אוטירוקס'],
 ['amlodipine','נורבסק','norvasc','אמלודיפין'],['ramipril','טריטייס','tritace','רמיפריל'],['enalapril','אנלפריל','enaladex','אנלדקס'],
 ['losartan','קוזאר','cozaar','אוקסאר','ocsaar','לוסרטן'],['valsartan','דיובן','diovan'],['candesartan','אטקנד','atacand'],
 ['atenolol','נורמיטן','normiten'],['metoprolol','לופרסור','lopresor'],['bisoprolol','קונקור','concor','ביסופרולול'],['propranolol','דרלין','deralin','פרופרנולול'],['carvedilol','קרבדילול','carvedilol'],
 ['furosemide','פוסיד','fusid','לסיקס','lasix'],['hydrochlorothiazide','דיסותיאזיד','disothiazide'],['spironolactone','אלדקטון','aldactone'],
 ['sertraline','סרנדה','serenada','לוסטרל','lustral','זולופט','zoloft','סרטרלין'],
 ['escitalopram','ציפרלקס','cipralex','אסציטלופרם','lexapro'],['citalopram','ציפרמיל','cipramil','ריסיטל','recital','ציטלופרם'],
 ['fluoxetine','פרוזק','prozac','פריזמה','prizma','פלוטין','flutine','פלואוקסטין'],['paroxetine','סרוקסט','seroxat','פקסט','paxxet','paxil'],['fluvoxamine','פבוקסיל','favoxil','luvox'],
 ['venlafaxine','ויפקס','viepax','איפקסור','efexor','ונלפקסין'],['duloxetine','סימבלטה','cymbalta','דולוקסטין'],['mirtazapine','רמרון','remeron','מירטזפין'],
 ['bupropion','וולבוטרין','wellbutrin'],['trazodone','טרזודון','desyrel'],['vortioxetine','ברינטליקס','brintellix','trintellix'],['agomelatine','ולדוקסן','valdoxan'],
 ['quetiapine','סרוקוול','סרוקוואל','seroquel','קוטיאפין','quetiapine'],['olanzapine','זיפרקסה','zyprexa','אולנזפין'],['risperidone','ריספרדל','risperdal','ריספרידון'],
 ['aripiprazole','אביליפיי','abilify','אריפיפרזול'],['clozapine','לפונקס','leponex','clozaril','קלוזפין'],['haloperidol','הלידול','haldol'],['lurasidone','לטודה','latuda'],
 ['lithium carbonate','ליתיום','lithium'],['lamotrigine','למיקטל','lamictal','למוטריג׳ין','למוטריגין'],['valproic acid','דפלפט','depalept','דפקין','depakine','depakote','ולפרואט'],
 ['carbamazepine','טגרטול','tegretol'],['oxcarbazepine','טריליפטל','trileptal'],['pregabalin','ליריקה','lyrica','פרגבלין'],['gabapentin','נוירונטין','neurontin','גבפנטין'],
 ['levetiracetam','קפרה','keppra'],['topiramate','טופמקס','topamax'],
 ['clonazepam','קלונקס','clonex','ריבוטריל','rivotril'],['diazepam','וליום','valium','אסיוול','assival'],['lorazepam','לוריוואן','lorivan','ativan'],['alprazolam','קסנקס','xanax'],
 ['brotizolam','בונדורמין','bondormin'],['zolpidem','סטילנוקס','stilnox','ambien','זולפידם'],['zopiclone','נוקטורנו','nocturno','imovane'],['melatonin','סירקדין','circadin','מלטונין'],
 ['methylphenidate','ריטלין','ritalin','קונצרטה','concerta','מדיקינט','medikinet','מתילפנידאט'],['lisdexamfetamine','ליסדקס','lisdex','ליסין','lysin','ויואנס','וויואנס','vyvanse','elvanse'],['atomoxetine','אטנט','attent','סטרטרה','strattera'],
 ['amoxicillin and clavulanate potassium','אוגמנטין','augmentin','אמוקלאן'],['amoxicillin','מוקסיפן','moxypen','מוקסיווית','moxyvit','אמוקסיצילין'],
 ['azithromycin','אזניל','azenil','זיטרומקס','zithromax'],['ciprofloxacin','ציפרו','cipro'],['cephalexin','צפורל','ceforal','keflex'],['doxycycline','דוקסילין','doxylin'],
 ['montelukast','סינגולייר','singulair','מונטלוקאסט'],['albuterol','ונטולין','ventolin','salbutamol'],['budesonide and formoterol','סימביקורט','symbicort'],
 ['fexofenadine','טלפסט','telfast'],['desloratadine','אריוס','aerius'],['loratadine','לורטדין','claritine','claritin'],['cetirizine','זירטק','zyrtec'],
 ['prednisone','פרדניזון','prednisone'],['dexamethasone','דקסמתזון','dexamethasone'],['methylprednisolone','מדרול','medrol'],
 ['allopurinol','אלופורינול','זילופרים','zyloric','zyloprim'],['colchicine','קולכיצין','colchicine'],['methotrexate','מטוטרקסט','methotrexate'],
 ['tramadol','טרמדקס','tramadex','טרמדול','tramal'],['oxycodone and acetaminophen','פרקוסט','percocet'],['oxycodone','אוקסיקונטין','oxycontin','אוקסיקוד','oxycod'],
 ['sildenafil','ויאגרה','viagra'],['tadalafil','סיאליס','cialis'],['tamsulosin','אומניק','omnic','flomax'],['finasteride','פרוסקאר','proscar'],
 ['cholecalciferol','ויטמין D','ויטמין די','vitamin d'],['folic acid','חומצה פולית'],['ferrous sulfate','ברזל']
];
const DRUG_MAP={};DRUG_GROUPS.forEach(([ing,...names])=>names.forEach(n=>{DRUG_MAP[n.toLowerCase()]=ing}));
const CLASS_SYN={
 'nonsteroidal anti-inflammatory drug':['nsaid','nsaids','nonsteroidal anti-inflammatory','non-steroidal anti-inflammatory'],
 'selective serotonin reuptake inhibitor':['ssri','ssris','selective serotonin reuptake inhibitor','serotonergic'],
 'serotonin and norepinephrine reuptake inhibitor':['snri','snris','serotonergic'],
 'platelet aggregation inhibitor':['antiplatelet','platelet inhibitor','platelet aggregation inhibitor'],
 'p2y12 platelet inhibitor':['antiplatelet','p2y12'],
 'vitamin k antagonist':['anticoagulant','anticoagulants','anticoagulation','blood thinner','thinning the blood','vitamin k antagonist'],
 'factor xa inhibitor':['anticoagulant','anticoagulants','anticoagulation','blood thinner','thinning the blood','factor xa inhibitor'],
 'direct thrombin inhibitor':['anticoagulant','anticoagulants','anticoagulation','blood thinner','thinning the blood',],
 'benzodiazepine':['benzodiazepine','benzodiazepines','cns depressant','cns depressants'],
 'opioid agonist':['opioid','opioids','cns depressant','cns depressants'],
 'hmg-coa reductase inhibitor':['statin','statins','hmg-coa reductase inhibitor'],
 'proton pump inhibitor':['proton pump inhibitor','proton pump inhibitors','ppi','ppis'],
 'angiotensin converting enzyme inhibitor':['ace inhibitor','ace inhibitors'],
 'angiotensin 2 receptor blocker':['angiotensin receptor blocker','angiotensin receptor blockers','arb','arbs'],
 'beta adrenergic blocker':['beta-blocker','beta-blockers','beta blocker','beta blockers','beta-adrenergic blocking'],
 'calcium channel blocker':['calcium channel blocker','calcium channel blockers'],
 'loop diuretic':['diuretic','diuretics','loop diuretic'],
 'thiazide diuretic':['diuretic','diuretics','thiazide'],
 'aldosterone antagonist':['potassium-sparing','aldosterone antagonist','potassium supplements'],
 'corticosteroid':['corticosteroid','corticosteroids'],
 'central nervous system stimulant':['cns stimulant','stimulants','sympathomimetic'],
 'atypical antipsychotic':['antipsychotic','antipsychotics'],
 'biguanide':['biguanide'],
 'sulfonylurea':['sulfonylurea','sulfonylureas','insulin secretagogue'],
 'sodium-glucose cotransporter 2 inhibitor':['sglt2 inhibitor','sglt2 inhibitors'],
 'macrolide antimicrobial':['macrolide','macrolides'],
 'fluoroquinolone antibacterial':['fluoroquinolone','fluoroquinolones','quinolone'],
 'l-thyroxine':['thyroid hormone','thyroid hormones','levothyroxine'],
 'anti-epileptic agent':['antiepileptic','anticonvulsant','anticonvulsants'],
 'phosphodiesterase 5 inhibitor':['pde5 inhibitor','pde5 inhibitors','phosphodiesterase']
};
const DAYS_HE=['א׳','ב׳','ג׳','ד׳','ה׳','ו׳','ש׳'];
const FORMS=['כדורים','קפסולות','מ"ל','טיפות','שאיפות','יחידות','זריקות','מדבקות'];
const ONE={'כדורים':'כדור','קפסולות':'קפסולה','מ"ל':'מ"ל','טיפות':'טיפה','שאיפות':'שאיפה','יחידות':'יחידה','זריקות':'זריקה','מדבקות':'מדבקה'};
const STR_UNITS=['מ"ג','מק"ג','גרם','מ"ל','יחב"ל','%'];
/* legacy (v1.0–1.1) strength parsing, used only for migration */
function strParts(m){
  if(m.strengthVal!==undefined&&m.strengthVal!=='')return{v:m.strengthVal,u:m.strengthUnit||'מ"ג'};
  const s=String(m.strength||'').trim();const mm=s.match(/^([\d.,]+)\s*(.*)$/);
  if(!mm)return{v:'',u:'מ"ג'};
  let u=mm[2].replace(/״/g,'"').replace(/mg/i,'מ"ג').replace(/mcg|µg/i,'מק"ג').replace(/ml/i,'מ"ל').trim();
  if(!STR_UNITS.includes(u))u='מ"ג';
  return{v:parseFloat(mm[1].replace(',','.')),u};
}
/* v1.2 model: pillTypes [{id,val,stock,stockAt}], schedule [{time,items:[{p,n}]}], prnItems [{p,n}] */
function normMed(m){
  if(m.pillTypes&&m.schedule)return m;
  const sp=strParts(m);
  m.strengthUnit=sp.u;
  m.pillTypes=[{id:'p1',val:sp.v===''?'':num(sp.v),stock:m.stock??'',stockAt:m.stockAt||null}];
  const n=num(m.dose)||1;
  m.schedule=(m.times||[]).map(t=>({time:t,items:[{p:'p1',n}]}));
  m.prnItems=[{p:'p1',n}];
  return m;
}
function qty(n,unit){n=Math.round(n*100)/100;return n===1?'1 '+(ONE[unit]||unit):fmtN(n)+' '+unit}
const r2=n=>Math.round(n*100)/100;
function ptLabel(m,pt){return pt&&pt.val!==''&&pt.val!=null?fmtN(r2(num(pt.val)))+' '+(m.strengthUnit||'מ"ג'):(ONE[m.unit]||'כדור')}
function ptById(m,id){return(m.pillTypes||[]).find(p=>p.id===id)}
/* total of a list of items: count of units + total strength (if every pill has a strength) */
function itemsTotal(m,items){
  let n=0,mg=0,allMg=true;
  (items||[]).forEach(it=>{const pt=ptById(m,it.p);const k=num(it.n);if(!pt||!k)return;n+=k;
    if(pt.val===''||pt.val==null)allMg=false;else mg+=k*num(pt.val)});
  return{n:r2(n),mg:allMg&&n?r2(mg):null};
}
/* "600 מ"ג (1×400 + 1×200)" or "2 כדורים" */
function itemsText(m,items){
  const t=itemsTotal(m,items);if(!t.n)return'—';
  const parts=(items||[]).filter(it=>num(it.n)&&ptById(m,it.p));
  const unitTxt=qty(t.n,m.unit||'כדורים');
  if(t.mg==null)return unitTxt;
  const su=m.strengthUnit||'מ"ג';
  if(parts.length===1)return`${fmtN(t.mg)} ${su} · ${unitTxt}`;
  return`${fmtN(t.mg)} ${su} (\u2066${parts.map(it=>(num(it.n)===1?'':fmtN(r2(num(it.n)))+'×')+fmtN(r2(num(ptById(m,it.p).val)))).join(' + ')}\u2069)`;
}
function sortedSched(m){return[...(m.schedule||[])].sort((a,b)=>a.time.localeCompare(b.time))}
function dailySummary(m,long){
  if(m.freq==='prn'){const t=itemsTotal(m,m.prnItems);return t.n?'לפי הצורך: '+itemsText(m,m.prnItems)+' בכל פעם':''}
  const all=[];sortedSched(m).forEach(e=>all.push(...e.items));
  const t=itemsTotal(m,all);
  if(!t.n)return long?'הוסף נטילה עם כדורים כדי לראות סה״כ ליום':'';
  const lbl=m.freq==='weekly'?'סה״כ בכל יום נטילה':'סה״כ ליום';
  let s=`<b>${lbl}: ${t.mg!=null?fmtN(t.mg)+' '+(m.strengthUnit||'מ"ג')+' · ':''}${qty(t.n,m.unit||'כדורים')}</b>`;
  if(long){
    const per={};all.forEach(it=>{if(ptById(m,it.p))per[it.p]=(per[it.p]||0)+num(it.n)});
    const ids=Object.keys(per);
    if(ids.length>1)s+=`<br><span class="muted">${ids.map(id=>ptLabel(m,ptById(m,id))+' × '+fmtN(r2(per[id]))).join(' · ')}</span>`;
  }
  return s;
}
const BLOOD=['','A+','A-','B+','B-','AB+','AB-','O+','O-'];

/* ================= STATE ================= */
let user=null, state=null, tab='today', saveTimer=null, fdaCache={};
const LS=()=> 'medprof_'+(user?user.id:'anon');
function blank(){return{profile:{allergies:[],conditions:[]},meds:[],log:{},updatedAt:0}}
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>Math.random().toString(36).slice(2,10)+Date.now().toString(36);
const pad=n=>String(n).padStart(2,'0');
const dkey=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const fmtDate=d=>pad(d.getDate())+'/'+pad(d.getMonth()+1)+'/'+d.getFullYear();
const num=v=>{const n=parseFloat(v);return isFinite(n)?n:0};
function toast(m){const t=document.createElement('div');t.className='toast';t.textContent=m;document.body.appendChild(t);setTimeout(()=>t.remove(),2600)}
try{fdaCache=JSON.parse(localStorage.getItem('medprof_fda2')||'{}')}catch(e){fdaCache={}}

/* ================= AUTH ================= */
async function init(){
  if('serviceWorker' in navigator){navigator.serviceWorker.register('sw.js').catch(()=>{})}
  const {data:{session}}=await sb.auth.getSession();
  sb.auth.onAuthStateChange((ev,s)=>{ if(ev==='SIGNED_IN'&&s&&(!user||user.id!==s.user.id)){user=s.user;startApp()} if(ev==='SIGNED_OUT'){user=null;showLogin()} });
  if(session){user=session.user;startApp()}else showLogin();
}
function showLogin(){$('#appView').classList.add('hidden');$('#loginView').classList.remove('hidden')}
$('#gBtn').onclick=()=>sb.auth.signInWithOAuth({provider:'google',options:{redirectTo:location.origin+location.pathname}});
$('#inBtn').onclick=async()=>{const {error}=await sb.auth.signInWithPassword({email:$('#email').value.trim(),password:$('#pass').value});if(error)$('#loginMsg').textContent='שגיאה: '+error.message};
$('#upBtn').onclick=async()=>{const {error}=await sb.auth.signUp({email:$('#email').value.trim(),password:$('#pass').value,options:{emailRedirectTo:location.origin+location.pathname}});$('#loginMsg').textContent=error?'שגיאה: '+error.message:'נשלח אליך מייל לאישור ההרשמה'};


/* ================= REMINDERS (push) ================= */
let remPref=null,remPid=null;
const pushOK=()=>'serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window;
function b64u8(s){s=s.replace(/-/g,'+').replace(/_/g,'/');s+='='.repeat((4-s.length%4)%4);const b=atob(s);return Uint8Array.from(b,c=>c.charCodeAt(0))}
async function loadRemPref(force){
  if(!curPid)return;
  if(force||remPid!==curPid||!remPref){remPid=curPid;const {data}=await sb.from('med_reminder_prefs').select('enabled,nudge').eq('profile_id',curPid).maybeSingle();remPref=data||{enabled:false,nudge:true}}
  if(remPref&&remPref.enabled&&pushOK()&&Notification.permission==='granted'&&pushSynced!==user.id)ensurePushSub().catch(()=>{});
  const el=$('#remBox');if(el)el.innerHTML=remHtml();
}
function remHtml(){
  const p=profiles.find(x=>x.id===curPid);const nm=p?p.name:'';
  if(!pushOK())return`<h2>🔔 תזכורות לנטילה</h2><p class="muted small">הדפדפן הזה לא תומך בהתראות. באייפון צריך קודם להוסיף את האפליקציה למסך הבית (שיתוף ← "הוסף למסך הבית") ולפתוח אותה משם.</p>`;
  if(!remPref)return`<h2>🔔 תזכורות לנטילה</h2><p class="muted small">טוען…</p>`;
  if(!remPref.enabled||Notification.permission!=='granted')return`<h2>🔔 תזכורות לנטילה</h2>
    <p class="muted small">קבל התראה בטלפון בכל שעת נטילה של ${esc(nm)}, עם כפתור "✓ לקחתי". ההתראות מגיעות גם כשהאפליקציה סגורה.</p>
    <button class="btn block" data-csp-onclick="0">הפעלת תזכורות</button>`;
  return`<div class="row between"><h2 style="margin:0">🔔 תזכורות לנטילה</h2><span class="tag ok">פעיל</span></div>
    <p class="muted small">תקבל התראה בכל שעת נטילה של ${esc(nm)}, בכל מכשיר שבו הפעלת תזכורות. תרופות שכבר סומנו כ"נלקח" לא יופיעו בהתראה.</p>
    <label class="row" style="gap:8px;margin:6px 0"><input type="checkbox" style="width:auto" ${remPref.nudge?'checked':''} data-csp-onchange="1"><span>תזכורת נוספת אחרי 30 דקות אם עוד לא סומן</span></label>
    <div class="row wrap" style="gap:8px;margin-top:6px"><button class="btn sm sec" data-csp-onclick="2">שליחת התראת בדיקה</button><button class="btn sm ghost" data-csp-onclick="3">כיבוי</button></div>`;
}
let pushSynced=null;
async function ensurePushSub(){
  const reg=await navigator.serviceWorker.ready;
  let sub=await reg.pushManager.getSubscription();
  if(!sub){const {data,error}=await sb.functions.invoke('med-reminders',{body:{action:'key'}});if(error||!data||!data.publicKey)throw new Error('key');
    sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64u8(data.publicKey)})}
  const j=sub.toJSON();
  const {error}=await sb.rpc('register_med_push',{p_endpoint:j.endpoint,p_p256dh:j.keys.p256dh,p_auth:j.keys.auth,p_ua:navigator.userAgent});
  if(error)throw error;pushSynced=user.id;return true;
}
async function enableRem(){
  try{
    const perm=await Notification.requestPermission();if(perm!=='granted')return toast('צריך לאשר התראות בהגדרות הדפדפן');
    await ensurePushSub();
    const r2=await sb.from('med_reminder_prefs').upsert({profile_id:curPid,user_id:user.id,enabled:true,nudge:remPref?remPref.nudge:true,updated_at:new Date().toISOString()});
    if(r2.error)return toast('שגיאה: '+r2.error.message);
    await loadRemPref(true);toast('התזכורות הופעלו ✓');
  }catch(e){toast('לא הצלחתי להפעיל: '+(e.message||e))}
}
async function setNudge(v){await sb.from('med_reminder_prefs').update({nudge:v,updated_at:new Date().toISOString()}).eq('profile_id',curPid).eq('user_id',user.id);remPref.nudge=v}
async function disableRem(){await sb.from('med_reminder_prefs').update({enabled:false,updated_at:new Date().toISOString()}).eq('profile_id',curPid).eq('user_id',user.id);await loadRemPref(true);toast('התזכורות כובו')}
async function testRem(){
  if(Notification.permission!=='granted')return toast('ההתראות חסומות בטלפון הזה – צריך לאשר אותן בהגדרות');
  try{await ensurePushSub()}catch(e){return toast('לא הצלחתי לרשום את המכשיר: '+(e.message||e))}
  const {data,error}=await sb.functions.invoke('med-reminders',{body:{action:'test'}});
  if(error)return toast('שגיאה בשליחה');
  toast(data&&data.sent?'נשלחה התראת בדיקה ✓ (אם לא הגיעה – בדוק את הגדרות ההתראות והסוללה)':'המכשיר לא קיבל את ההתראה – כבה והפעל מחדש את התזכורות')}
/* opened from a notification: ?take=<pid>~<keys> marks doses as taken, ?p=<pid> opens that profile */
let pendingNav=null;
(function(){const sp=new URLSearchParams(location.search);if(sp.get('take')||sp.get('p')){pendingNav={take:sp.get('take'),p:sp.get('p')};history.replaceState(null,'',location.pathname)}})();
if('serviceWorker' in navigator)navigator.serviceWorker.addEventListener('message',e=>{if(e.data&&e.data.type==='nav'){const u=new URL(e.data.url,location.href);pendingNav={take:u.searchParams.get('take'),p:u.searchParams.get('p')};runPendingNav()}});
async function runPendingNav(){
  if(!pendingNav||!user||!profiles.length)return;const N=pendingNav;pendingNav=null;
  let pid=N.p,keys=[];if(N.take){const [a,b]=N.take.split('~');pid=a;keys=(b||'').split(',').filter(Boolean)}
  if(pid&&pid!==curPid&&profiles.find(x=>x.id===pid))await openProfile(pid);
  tab='today';
  if(keys.length&&pid===curPid&&state){keys.forEach(k=>{if(!state.log[k])state.log[k]=Date.now()});save();toast('סומן כנלקח ✓')}
  render();
}

/* ================= PROFILES & SYNC (v1.4: shared profiles) ================= */
let profiles=[], curPid=null, rev=0, dirty=false, chan=null, pushing=false;
const LSP=pid=>'medprof_p_'+pid;
const curKey=()=>'medprof_cur_'+user.id;
const listKey=()=>'medprof_plist_'+user.id;
(function(){const j=new URLSearchParams(location.search).get('join');if(j){localStorage.setItem('medprof_join',j.toUpperCase());history.replaceState(null,'',location.pathname)}})();

async function startApp(){
  $('#loginView').classList.add('hidden');$('#appView').classList.remove('hidden');
  setSync('טוען…');
  const ok=await loadProfiles();
  const jc=localStorage.getItem('medprof_join');
  if(jc&&ok){localStorage.removeItem('medprof_join');if(await joinCode(jc))return}
  if(ok&&!profiles.length)await migrateLegacy();
  if(!profiles.length){state=null;curPid=null;updHeader();render();setSync(ok?'':'לא מחובר לענן');return}
  let pid=localStorage.getItem(curKey());
  if(pendingNav){const np=pendingNav.take?pendingNav.take.split('~')[0]:pendingNav.p;if(np)pid=np}
  if(!profiles.find(p=>p.id===pid))pid=profiles[0].id;
  await openProfile(pid);
  runPendingNav();
}
async function loadProfiles(){
  const {data,error}=await sb.from('med_profiles').select('id,name,owner,created_at').order('created_at');
  if(error){try{profiles=JSON.parse(localStorage.getItem(listKey())||'[]')}catch(e){profiles=[]}return false}
  profiles=data||[];localStorage.setItem(listKey(),JSON.stringify(profiles));return true;
}
/* v1.0–1.3 kept one profile per user in med_profile: move it into the first shared-capable profile */
async function migrateLegacy(){
  let legacy=null;
  const {data:old}=await sb.from(TABLE).select('data').eq('user_id',user.id).maybeSingle();
  if(old&&old.data)legacy=old.data;
  let local=null;try{local=JSON.parse(localStorage.getItem(LS()))}catch(e){}
  if(local&&(!legacy||(local.updatedAt||0)>(legacy.updatedAt||0)))legacy=local;
  if(!legacy||!((legacy.meds||[]).length||(legacy.profile&&legacy.profile.fullName)))return;
  const nm=(legacy.profile&&legacy.profile.fullName)||'הפרופיל שלי';
  const {error}=await sb.rpc('create_med_profile',{p_name:nm,p_data:legacy});
  if(!error)await loadProfiles();
}
async function openProfile(pid){
  if(chan){sb.removeChannel(chan);chan=null}
  curPid=pid;localStorage.setItem(curKey(),pid);remPref=null;
  let local=null;try{local=JSON.parse(localStorage.getItem(LSP(pid)))}catch(e){}
  state=Object.assign(blank(),local?local.data:{});rev=local?local.rev||0:0;dirty=local?!!local.dirty:false;
  ixResult=null;updHeader();render();
  const {data,error}=await sb.from('med_profiles').select('data,rev,name').eq('id',pid).maybeSingle();
  if(error){setSync('לא מחובר לענן');return}
  if(!data){toast('אין לך גישה לפרופיל הזה');await loadProfiles();if(profiles.length)return openProfile(profiles[0].id);state=null;render();return}
  applyRemote(data);
  chan=sb.channel('medp_'+pid).on('postgres_changes',{event:'UPDATE',schema:'public',table:'med_profiles',filter:'id=eq.'+pid},p=>{
    if(p.new&&p.new.rev>rev&&!pushing){applyRemote(p.new);toast('התעדכן מהטלפון השני')}
  }).subscribe();
  checkNotify();
}
function applyRemote(row){
  const p=profiles.find(x=>x.id===curPid);if(p&&row.name){p.name=row.name;updHeader()}
  if(dirty){state=mergeData(state,row.data||{});rev=row.rev;cacheLocal();render();pushCloud()}
  else{state=Object.assign(blank(),row.data||{});rev=row.rev;cacheLocal();render();setSync('✓ מסונכרן')}
}
function cacheLocal(){if(curPid)localStorage.setItem(LSP(curPid),JSON.stringify({data:state,rev,dirty}))}
function setSync(t){$('#syncState').textContent=t}
function save(){
  state.updatedAt=Date.now();dirty=true;cacheLocal();
  setSync('שומר…');
  clearTimeout(saveTimer);saveTimer=setTimeout(pushCloud,900);
}
async function pushCloud(tries=0){
  if(!curPid||!state)return;const pid=curPid;pushing=true;
  const {data,error}=await sb.from('med_profiles').update({data:state,rev:rev+1,updated_at:new Date().toISOString()}).eq('id',pid).eq('rev',rev).select('rev');
  if(pid!==curPid){pushing=false;return}
  if(error){pushing=false;setSync('⚠ לא נשמר בענן');return}
  if(!data||!data.length){ /* someone else saved first: merge and try again */
    const {data:row}=await sb.from('med_profiles').select('data,rev').eq('id',pid).maybeSingle();
    pushing=false;
    if(!row){setSync('⚠ אין גישה לפרופיל');return}
    state=mergeData(state,row.data||{});rev=row.rev;cacheLocal();render();
    if(tries<4)return pushCloud(tries+1);setSync('⚠ לא נשמר בענן');return;
  }
  rev=data[0].rev;dirty=false;pushing=false;cacheLocal();setSync('✓ מסונכרן');
}
/* merge two versions of the same profile: newest change of each medicine wins, taken-marks are combined */
function mergeData(a,b){
  a=Object.assign(blank(),a);b=Object.assign(blank(),b);
  const del=new Set([...(a.deleted||[]),...(b.deleted||[])]);
  const map={};[...(b.meds||[]),...(a.meds||[])].forEach(m=>{if(del.has(m.id))return;const o=map[m.id];if(!o||(m.mt||0)>=(o.mt||0))map[m.id]=m});
  const meds=[],seen=new Set();[...(a.meds||[]),...(b.meds||[])].forEach(m=>{if(map[m.id]&&!seen.has(m.id)){seen.add(m.id);meds.push(map[m.id])}});
  const unlog={...(b.unlog||{})};for(const k in (a.unlog||{}))unlog[k]=Math.max(unlog[k]||0,a.unlog[k]);
  const log={...(b.log||{})};for(const k in (a.log||{}))log[k]=Math.max(log[k]||0,a.log[k]);
  for(const k in unlog)if(log[k]&&unlog[k]>log[k])delete log[k];
  const profile=((a.profile||{})._t||0)>=((b.profile||{})._t||0)?a.profile:b.profile;
  return{profile,meds,log,unlog,deleted:[...del].slice(-300),updatedAt:Math.max(a.updatedAt||0,b.updatedAt||0)};
}

/* ---- header switcher & profiles sheet ---- */
function updHeader(){const p=profiles.find(x=>x.id===curPid);const b=$('#profBtn');
  if(!p){b.classList.add('hidden');return}b.classList.remove('hidden');b.textContent='👤 '+p.name+' ▾'}
function openProfiles(){
  sheet(`<h2>הפרופילים שלי</h2>
  ${profiles.map(p=>`<div class="dose" style="cursor:pointer" data-p0="${p.id}" data-csp-onclick="4">
    <span style="font-size:22px">${p.id===curPid?'🟢':'⚪'}</span><div class="n"><div style="font-weight:600">${esc(p.name)}</div>
    <div class="muted small">${p.owner===user.id?'הפרופיל נוצר על ידך':'משותף איתך'}</div></div></div>`).join('')}
  <h3>פרופיל חדש</h3>
  <div class="row"><input id="newPName" placeholder="שם, למשל: איילה"><button class="btn sm" data-csp-onclick="5">יצירה</button></div>
  <h3>הצטרפות לפרופיל של מישהו אחר</h3>
  <div class="row"><input id="joinCodeIn" placeholder="קוד בן 6 תווים" dir="ltr" style="text-transform:uppercase;letter-spacing:3px"><button class="btn sm" data-csp-onclick="6">הצטרפות</button></div>`)}
async function newProfile(nameEl){
  const name=($(nameEl||'#newPName').value||'').trim();if(!name)return toast('צריך שם לפרופיל');
  const {data:pid,error}=await sb.rpc('create_med_profile',{p_name:name,p_data:{profile:{fullName:name,allergies:[],conditions:[]},meds:[],log:{}}});
  if(error)return toast('שגיאה: '+error.message);
  closeSheet();await loadProfiles();await openProfile(pid);tab='profile';render();toast('נוצר פרופיל חדש ✓');
}
async function joinCode(code,silent){
  code=(code||'').trim().toUpperCase();if(!code)return false;
  const {data:pid,error}=await sb.rpc('join_med_profile',{p_code:code});
  if(error){toast(/expired|invalid/.test(error.message)?'הקוד לא תקין או שפג תוקפו':'שגיאה: '+error.message);return false}
  closeSheet();await loadProfiles();await openProfile(pid);
  const p=profiles.find(x=>x.id===pid);toast('הצטרפת לפרופיל '+(p?p.name:'')+' ✓');return true;
}
function renderOnboarding(){
  $('#hdrTitle').textContent='ברוכים הבאים';$('#fab').classList.add('hidden');
  $('#main').innerHTML=`<div class="card"><h2>יצירת פרופיל רפואי</h2><p class="muted small">פרופיל משלך, או של מי שאתה עוזר לו (למשל ילד או הורה).</p>
   <div class="row"><input id="obName" placeholder="שם בעל הפרופיל"><button class="btn" data-csp-onclick="7">יצירה</button></div></div>
   <div class="card"><h2>קיבלת קוד הזמנה?</h2><p class="muted small">מישהו שיתף איתך פרופיל – הזן את הקוד שקיבלת.</p>
   <div class="row"><input id="obCode" placeholder="קוד בן 6 תווים" dir="ltr" style="text-transform:uppercase;letter-spacing:3px"><button class="btn" data-csp-onclick="8">הצטרפות</button></div></div>
   <div class="card"><div class="row between"><span class="muted small">מחובר: <span dir="ltr">${esc(user.email||'')}</span></span><button class="btn sm bad" data-csp-onclick="9">התנתקות</button></div></div>`;
}

/* ---- sharing card (profile tab) ---- */
async function loadMembers(){
  const box=$('#membersBox');if(!box)return;
  const {data,error}=await sb.from('med_profile_members').select('user_id,role,email,joined_at').eq('profile_id',curPid).order('joined_at');
  if(error){box.innerHTML='<p class="muted small">אין חיבור לענן</p>';return}
  const p=profiles.find(x=>x.id===curPid);const iOwn=p&&p.owner===user.id;
  box.innerHTML=data.map(m=>`<div class="dose"><span style="font-size:20px">${m.role==='owner'?'👑':'👥'}</span><div class="n">
    <div dir="ltr" style="text-align:right">${esc(m.email||'משתמש')}${m.user_id===user.id?' <span class="muted small">(את/ה)</span>':''}</div>
    <div class="muted small">${m.role==='owner'?'יצר/ה את הפרופיל':'משותף – רואה ועורך'}</div></div>
    ${iOwn&&m.role!=='owner'?`<button class="btn sm bad" data-p1="${m.user_id}" data-p2="${esc(m.email||'')}" data-csp-onclick="10">הסרה</button>`:''}</div>`).join('');
}
async function removeMember(uid,email){
  if(!confirm(`להסיר את ${email||'המשתמש'} מהפרופיל? הוא לא יוכל לראות אותו יותר.`))return;
  const {error}=await sb.from('med_profile_members').delete().eq('profile_id',curPid).eq('user_id',uid);
  if(error)return toast('שגיאה: '+error.message);toast('הוסר ✓');loadMembers();
}
async function makeInvite(){
  const {data:code,error}=await sb.rpc('create_med_invite',{p_profile:curPid});
  if(error)return toast('שגיאה: '+error.message);
  const p=profiles.find(x=>x.id===curPid);
  const link=location.origin+location.pathname+'?join='+code;
  const text=`הוזמנת לפרופיל הרפואי "${p?p.name:''}" באפליקציה "הפרופיל הרפואי שלי".\nלהצטרפות: ${link}\nאו הזן את הקוד ${code} (בתוקף 7 ימים).`;
  sheet(`<h2>הזמנה לפרופיל ${esc(p?p.name:'')}</h2>
  <p class="muted">שלח את הקישור או את הקוד. מי שיצטרף יוכל לראות ולערוך את כל הפרופיל.</p>
  <div style="text-align:center;font-size:38px;font-weight:700;letter-spacing:8px;direction:ltr;margin:14px 0;color:var(--pri)">${code}</div>
  <p class="muted small" style="text-align:center">הקוד בתוקף 7 ימים</p>
  <div class="row" style="gap:8px"><button class="btn" style="flex:1" data-csp-onclick="11">📤 שליחה</button><button class="btn sec" data-csp-onclick="12">העתקה</button></div>`);
  window.INV=text;
}
async function shareInvite(){try{if(navigator.share)await navigator.share({text:INV});else{await navigator.clipboard.writeText(INV);toast('הועתק – הדבק בוואטסאפ')}}catch(e){}}
async function renameProfile(v){v=(v||'').trim();if(!v)return;
  const {error}=await sb.from('med_profiles').update({name:v}).eq('id',curPid);
  if(error)return toast('שגיאה: '+error.message);const p=profiles.find(x=>x.id===curPid);if(p)p.name=v;localStorage.setItem(listKey(),JSON.stringify(profiles));updHeader();toast('השם עודכן ✓')}
async function leaveProfile(){
  const p=profiles.find(x=>x.id===curPid);
  if(!confirm(`לעזוב את הפרופיל "${p.name}"? הוא יישאר אצל שאר המשתתפים.`))return;
  const {error}=await sb.from('med_profile_members').delete().eq('profile_id',curPid).eq('user_id',user.id);
  if(error)return toast('שגיאה: '+error.message);
  localStorage.removeItem(LSP(curPid));await loadProfiles();if(profiles.length)openProfile(profiles[0].id);else{state=null;curPid=null;updHeader();render()}
}
async function deleteProfile(){
  const p=profiles.find(x=>x.id===curPid);
  if(!confirm(`למחוק את הפרופיל "${p.name}" לצמיתות? כל המידע והתרופות יימחקו אצל כל המשתתפים, ואי אפשר לשחזר.`))return;
  if(prompt('כדי לאשר, הקלד את שם הפרופיל:')!==p.name)return toast('המחיקה בוטלה');
  const {error}=await sb.from('med_profiles').delete().eq('id',curPid);
  if(error)return toast('שגיאה: '+error.message);
  localStorage.removeItem(LSP(curPid));await loadProfiles();if(profiles.length)openProfile(profiles[0].id);else{state=null;curPid=null;updHeader();render()}
}
function sharingCard(){
  const p=profiles.find(x=>x.id===curPid);if(!p)return'';const iOwn=p.owner===user.id;
  return `<div class="card"><h2>👥 שיתוף הפרופיל</h2>
  <label class="f"><span>שם הפרופיל</span><input value="${esc(p.name)}" data-csp-onchange="13"></label>
  <h3>מי מחובר לפרופיל</h3><div id="membersBox"><p class="muted small">טוען…</p></div>
  <button class="btn block" style="margin-top:10px" data-csp-onclick="14">➕ הזמנת אדם לפרופיל</button>
  <div class="row wrap" style="gap:8px;margin-top:10px">
   <button class="btn sm sec" data-csp-onclick="15">🔄 מעבר לפרופיל אחר / פרופיל חדש</button>
   ${iOwn?`<button class="btn sm bad" data-csp-onclick="16">מחיקת הפרופיל</button>`:`<button class="btn sm bad" data-csp-onclick="17">עזיבת הפרופיל</button>`}
  </div></div>`;
}

/* ================= STOCK LOGIC ================= */
function medDoseDays(m){return m.freq==='weekly'?(m.days||[]):[0,1,2,3,4,5,6]}
const hasStock=pt=>pt&&pt.stock!==''&&pt.stock!=null;
/* daily use of one pill type */
function dailyUsePt(m,pid){
  if(m.freq==='prn')return 0;
  let n=0;(m.schedule||[]).forEach(e=>e.items.forEach(it=>{if(it.p===pid)n+=num(it.n)}));
  return n*medDoseDays(m).length/7;
}
function estStockPt(m,pt){
  const base=num(pt.stock);
  if(m.freq==='prn'||!pt.stockAt)return base;
  const from=new Date(pt.stockAt),now=new Date();
  let used=0,d=new Date(from.getFullYear(),from.getMonth(),from.getDate());
  const days=medDoseDays(m);
  for(let i=0;i<800&&d<=now;i++){
    if(days.includes(d.getDay())){
      for(const e of (m.schedule||[])){
        const k=e.items.filter(it=>it.p===pt.id).reduce((a,it)=>a+num(it.n),0);if(!k)continue;
        const [h,mi]=e.time.split(':').map(Number);
        const dt=new Date(d.getFullYear(),d.getMonth(),d.getDate(),h,mi);
        if(dt>from&&dt<=now)used+=k;
      }
    }
    d.setDate(d.getDate()+1);
  }
  return Math.max(0,r2(base-used));
}
function ptInfo(m,pt){
  const s=estStockPt(m,pt);
  if(!hasStock(pt))return{s,days:null,low:false,out:false,runout:null,has:false};
  if(m.freq==='prn'){const th=num(m.alertPills??5);return{s,days:null,low:s<=th,out:s<=0,runout:null,has:true}}
  const du=dailyUsePt(m,pt.id);
  if(!du)return{s,days:null,low:false,out:s<=0,runout:null,has:true};
  const days=s/du;const run=new Date();run.setDate(run.getDate()+Math.floor(days));
  return{s,days,low:days<=num(m.alertDays??7),out:s<=0,runout:run,has:true};
}
/* aggregate over the pill types of a medicine: the worst one decides */
function stockInfo(m){
  const per=(m.pillTypes||[]).map(pt=>({pt,i:ptInfo(m,pt)})).filter(x=>x.i.has);
  if(!per.length)return{has:false,low:false,out:false,days:null,runout:null,per:[]};
  const withDays=per.filter(x=>x.i.days!=null);
  const minD=withDays.length?withDays.reduce((a,b)=>a.i.days<b.i.days?a:b):null;
  return{has:true,low:per.some(x=>x.i.low),out:per.some(x=>x.i.out),days:minD?minD.i.days:null,runout:minD?minD.i.runout:null,per};
}
function lowMeds(){return state.meds.filter(m=>m.active!==false&&stockInfo(m).low)}
function ptLine(m,pt,i){
  if(i.out)return'נגמר המלאי';
  if(i.days!=null)return`נשארו ${fmtN(i.s)} (≈${Math.floor(i.days)} ימים)`;
  return`נשארו ${fmtN(i.s)}`;
}
function stockLine(m){
  const si=stockInfo(m);if(!si.has)return'מלאי לא הוזן';
  if((m.pillTypes||[]).length===1)return ptLine(m,si.per[0].pt,si.per[0].i);
  return si.per.map(x=>ptLabel(m,x.pt)+': '+ptLine(m,x.pt,x.i)).join(' · ');
}
/* ================= NOTIFICATIONS ================= */
async function checkNotify(){
  const low=lowMeds(); if(!low.length)return;
  if(!('Notification' in window)||Notification.permission!=='granted')return;
  const k='medprof_notified_'+dkey(new Date()); if(localStorage.getItem(k))return;
  localStorage.setItem(k,'1');
  const body=low.map(m=>m.name+' – '+stockLine(m)).join('\n');
  try{const reg=await navigator.serviceWorker.getRegistration();if(reg)reg.showNotification('צריך לחדש מלאי תרופות'+(profiles.length>1&&profiles.find(x=>x.id===curPid)?' – '+profiles.find(x=>x.id===curPid).name:''),{body,icon:'icon2-192.png',dir:'rtl',lang:'he'});else new Notification('צריך לחדש מלאי תרופות',{body})}catch(e){}
}
const fmtN=n=>Number.isInteger(n)?n:n.toFixed(1);
function icsFor(m){
  const i=stockInfo(m); if(!i.runout)return toast('אין תאריך צפוי לסיום המלאי');
  const d=new Date(i.runout);d.setDate(d.getDate()-num(m.alertDays||7)); if(d<new Date())d.setTime(Date.now()+864e5);
  const ds=d.getFullYear()+pad(d.getMonth()+1)+pad(d.getDate());
  const ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//MedProfile//HE','BEGIN:VEVENT','UID:'+uid()+'@medprofile','DTSTAMP:'+new Date().toISOString().replace(/[-:]/g,'').split('.')[0]+'Z',
   'DTSTART:'+ds+'T090000','DTEND:'+ds+'T091500','SUMMARY:לחדש מרשם/מלאי: '+m.name,'DESCRIPTION:המלאי צפוי להיגמר בתאריך '+fmtDate(i.runout),'BEGIN:VALARM','TRIGGER:PT0M','ACTION:DISPLAY','DESCRIPTION:לחדש מלאי','END:VALARM','END:VEVENT','END:VCALENDAR'].join('\r\n');
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([ics],{type:'text/calendar'}));a.download='refill-'+m.id+'.ics';a.click();
}

/* ================= RENDER ================= */
const TITLES={today:'היום',meds:'הטיפול התרופתי שלי',ix:'בדיקת התנגשויות',profile:'הפרופיל הרפואי'};
document.querySelectorAll('nav.tabs button').forEach(b=>b.onclick=()=>{if(b.dataset.tab==='today'&&tab==='today')viewDate=null;tab=b.dataset.tab;render();window.scrollTo(0,0)});
$('#fab').onclick=()=>openMedForm();
function render(){
  if(!user)return;
  if(!state){document.querySelectorAll('nav.tabs button').forEach(b=>b.classList.remove('on'));renderOnboarding();return}
  state.meds.forEach(normMed);
  document.querySelectorAll('nav.tabs button').forEach(b=>b.classList.toggle('on',b.dataset.tab===tab));
  $('#hdrTitle').textContent=TITLES[tab];
  $('#fab').classList.toggle('hidden',tab!=='meds');
  ({today:renderToday,meds:renderMeds,ix:renderIx,profile:renderProfile})[tab]();
}
function alertsHtml(){
  const low=lowMeds();
  let h='';
  if(low.length){
    h+=`<div class="alert warn"><span class="ic">📦</span><div><b>צריך לחדש מלאי</b><div class="small">${low.map(m=>`${esc(m.name)} – ${stockLine(m)}`).join('<br>')}</div>
    <button class="btn sm sec" style="margin-top:8px" data-csp-onclick="18">למעבר לתרופות</button></div></div>`;
    if('Notification' in window&&Notification.permission==='default')
      h+=`<div class="alert info"><span class="ic">🔔</span><div class="small">אפשר לקבל התראה בטלפון כשהמלאי נמוך. <button class="btn sm" data-csp-onclick="19">הפעלת התראות</button></div></div>`;
  }
  const allergyHits=allergyConflicts();
  if(allergyHits.length)h+=`<div class="alert bad"><span class="ic">🚫</span><div><b>אזהרת אלרגיה</b><div class="small">${allergyHits.map(esc).join('<br>')}</div></div></div>`;
  return h;
}
async function askNotif(){const p=await Notification.requestPermission();if(p==='granted'){localStorage.removeItem('medprof_notified_'+dkey(new Date()));checkNotify();toast('ההתראות הופעלו')}render()}

/* ---- "היום" tab: day view with back/forward + week view ---- */
let viewDate=null,todayMode='day';
const DAYNAMES=['יום ראשון','יום שני','יום שלישי','יום רביעי','יום חמישי','יום שישי','שבת'];
const midnight=d=>new Date(d.getFullYear(),d.getMonth(),d.getDate());
const addDays=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
function medStart(m){if(m.startDate)return m.startDate;if(m.created)return dkey(new Date(m.created));return null}
/* scheduled doses of one day (active medicines that had already started by that day) */
function dosesFor(d){
  const wd=d.getDay(),dk=dkey(d),out=[];
  state.meds.filter(m=>m.active!==false&&m.freq!=='prn').forEach(m=>{
    const s=medStart(m);if(s&&dk<s)return;
    if(!medDoseDays(m).includes(wd))return;
    sortedSched(m).forEach(e=>out.push({m,t:e.time,items:e.items,k:dk+'|'+m.id+'|'+e.time}));
  });
  return out.sort((a,b)=>a.t.localeCompare(b.t));
}
const relDay=d=>{const n=Math.round((midnight(d)-midnight(new Date()))/864e5);return n===0?'היום':n===-1?'אתמול':n===1?'מחר':''};
function goDay(n){viewDate=addDays(viewDate,n);render()}
function goWeek(n){viewDate=addDays(viewDate,7*n);render()}
function goToday(){viewDate=midnight(new Date());render()}
function setMode(m){todayMode=m;render()}
function openDay(dk){const [y,mo,d]=dk.split('-').map(Number);viewDate=new Date(y,mo-1,d);todayMode='day';render();window.scrollTo(0,0)}
function modeBar(){
  return `<div class="row" style="background:#e3ecea;border-radius:12px;padding:3px;margin-bottom:10px;gap:3px">
    <button class="btn sm" style="flex:1;${todayMode==='day'?'':'background:none;color:var(--muted)'}" data-csp-onclick="20">📅 יום</button>
    <button class="btn sm" style="flex:1;${todayMode==='week'?'':'background:none;color:var(--muted)'}" data-csp-onclick="21">🗓️ שבוע</button></div>`;
}
function renderToday(){
  if(!viewDate)viewDate=midnight(new Date());
  if(todayMode==='week')return renderWeek();
  const now=new Date(),todayK=dkey(now),d=viewDate,dk=dkey(d),wd=d.getDay();
  const isToday=dk===todayK,isFuture=dk>todayK;
  const active=state.meds.filter(m=>m.active!==false);
  const doses=dosesFor(d);
  const prn=active.filter(m=>m.freq==='prn');
  const taken=doses.filter(x=>state.log[x.k]).length;
  let h=(isToday?alertsHtml():'')+modeBar();
  const rel=relDay(d);
  h+=`<div class="card" style="padding:10px 12px"><div class="row between">
    <button class="btn sm sec" style="padding:9px 16px" data-csp-onclick="22" aria-label="יום קודם"><svg width="20" height="20" viewBox="0 0 24 24" style="display:block"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
    <div style="text-align:center;flex:1"><div style="font-weight:700;font-size:17px">${DAYNAMES[wd]}${rel?` · <span style="color:var(--pri)">${rel}</span>`:''}</div>
      <div class="muted small">${fmtDate(d)}${doses.length?` · ${isFuture?doses.length+' נטילות מתוכננות':taken+'/'+doses.length+' נלקחו'}`:''}</div></div>
    <button class="btn sm sec" style="padding:9px 16px" data-csp-onclick="23" aria-label="יום הבא"><svg width="20" height="20" viewBox="0 0 24 24" style="display:block"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div>
    ${!isToday?`<button class="btn sm ghost block" style="margin-top:4px" data-csp-onclick="24">חזרה להיום</button>`:''}</div>`;
  if(!doses.length)h+=`<div class="card"><p class="muted" style="margin:0">${active.length?'אין תרופות קבועות ביום הזה.':'עוד לא הוספת תרופות. עבור ללשונית "תרופות" ולחץ +'}</p></div>`;
  const cur=pad(now.getHours())+':'+pad(now.getMinutes());
  PERIODS.forEach(P=>{
    const ds=doses.filter(x=>periodOf(x.t)===P.id);if(!ds.length)return;
    const keys=ds.map(x=>x.k);const tk=keys.filter(k=>state.log[k]).length;const all=tk===ds.length;
    const isNow=isToday&&periodOf(cur)===P.id;
    h+=`<div class="card" style="${isNow?'outline:2px solid var(--pri2);':''}"><div class="row between"><h2 style="margin:0">${P.ic} ${P.name}${isNow?' <span class="tag ok" style="vertical-align:middle">עכשיו</span>':''}</h2>
      ${isFuture?'<span class="tag gray">מתוכנן</span>':`<span class="tag ${all?'ok':'gray'}">${tk}/${ds.length}</span>`}</div>`;
    ds.forEach(x=>{const on=!!state.log[x.k];
      h+=`<div class="dose"><span class="t">${x.t}</span><div class="n"><div style="font-weight:500">${esc(x.m.name)}</div>
      <div class="muted small">${esc(itemsText(x.m,x.items))}${x.m.howTo?' · '+esc(x.m.howTo):''}</div></div>
      ${isFuture?'<span class="muted small" style="width:38px;text-align:center">—</span>':`<button class="check ${on?'on':''}" data-p3="${x.k}" data-csp-onclick="25">${on?'✓':''}</button>`}</div>`});
    if(!isFuture&&ds.length>1)h+=`<button class="btn sm ${all?'ghost':'sec'}" style="margin-top:8px" data-p4="${keys.join(',')}" data-p5="${all}" data-csp-onclick="26">${all?'ביטול הסימון':'✓ לקחתי את כל תרופות ה'+P.name}</button>`;
    h+='</div>';
  });
  if(prn.length){
    if(isToday){h+=`<div class="card"><h2>לפי הצורך</h2>`;
      prn.forEach(m=>{const cnt=Object.keys(state.log).filter(k=>k.startsWith(dk+'|'+m.id+'|prn')).length;
        h+=`<div class="dose"><div class="n"><div style="font-weight:500">${esc(m.name)}</div><div class="muted small">${esc(itemsText(m,m.prnItems))} · ${cnt?`נלקח היום ${cnt} פעמים · `:''}${stockLine(m)}</div></div>
        <button class="btn sm sec" data-p6="${m.id}" data-csp-onclick="27">לקחתי עכשיו</button></div>`});
      h+='</div>'}
    else if(!isFuture){const used=prn.map(m=>({m,c:Object.keys(state.log).filter(k=>k.startsWith(dk+'|'+m.id+'|prn')).length})).filter(x=>x.c);
      if(used.length)h+=`<div class="card"><h2>לפי הצורך</h2>${used.map(x=>`<div class="small">${esc(x.m.name)} – נלקח ${x.c} פעמים</div>`).join('')}</div>`}
  }
  if(isToday)h+=`<div class="card" id="remBox">${remHtml()}</div>`;
  h+=`<p class="disc">החלק ימינה/שמאלה כדי לעבור בין ימים. המלאי מתעדכן אוטומטית לפי לוח הנטילה; סימון "נלקח" הוא למעקב.</p>`;
  $('#main').innerHTML=h;if(isToday)loadRemPref();
}
function renderWeek(){
  const now=new Date(),todayK=dkey(now);
  const start=addDays(viewDate,-viewDate.getDay()); // Sunday
  const days=[...Array(7)].map((_,i)=>addDays(start,i));
  const per=days.map(d=>({d,dk:dkey(d),doses:dosesFor(d)}));
  /* rows: one per medicine+time that appears this week */
  const rowMap={};
  per.forEach(p=>p.doses.forEach(x=>{const id=x.m.id+'|'+x.t;if(!rowMap[id])rowMap[id]={m:x.m,t:x.t,items:x.items}}));
  const rows=Object.values(rowMap).sort((a,b)=>a.t.localeCompare(b.t)||a.m.name.localeCompare(b.m.name));
  let due=0,tk=0;const medStat={};
  per.forEach(p=>{if(p.dk>todayK)return;p.doses.forEach(x=>{const nowT=pad(now.getHours())+':'+pad(now.getMinutes());
    if(p.dk===todayK&&x.t>nowT&&!state.log[x.k])return;
    due++;const on=!!state.log[x.k];if(on)tk++;
    const s=medStat[x.m.id]=medStat[x.m.id]||{m:x.m,due:0,tk:0};s.due++;if(on)s.tk++})});
  const pct=due?Math.round(tk/due*100):null;
  let h=modeBar();
  h+=`<div class="card" style="padding:10px 12px"><div class="row between">
    <button class="btn sm sec" style="padding:9px 16px" data-csp-onclick="28" aria-label="שבוע קודם"><svg width="20" height="20" viewBox="0 0 24 24" style="display:block"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
    <div style="text-align:center;flex:1"><div style="font-weight:700;font-size:17px">${pad(days[0].getDate())}/${pad(days[0].getMonth()+1)} – ${fmtDate(days[6])}</div>
      <div class="muted small">${dkey(days[0])<=todayK&&todayK<=dkey(days[6])?'השבוע':dkey(days[6])<todayK?'שבוע שעבר':'שבוע הבא'}</div></div>
    <button class="btn sm sec" style="padding:9px 16px" data-csp-onclick="29" aria-label="שבוע הבא"><svg width="20" height="20" viewBox="0 0 24 24" style="display:block"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div>
    ${!(dkey(days[0])<=todayK&&todayK<=dkey(days[6]))?`<button class="btn sm ghost block" style="margin-top:4px" data-csp-onclick="24">חזרה לשבוע הנוכחי</button>`:''}</div>`;
  if(due){const col=pct>=90?'var(--ok)':pct>=70?'#f59e0b':'var(--bad)';
    h+=`<div class="card"><div class="row between"><h2 style="margin:0">נלקחו ${tk} מתוך ${due}</h2><span style="font-size:22px;font-weight:700;color:${col}">${pct}%</span></div>
    <div class="stockbar" style="height:10px"><i style="width:${Math.max(3,pct)}%;background:${col}"></i></div>
    <div class="muted small" style="margin-top:6px">נספרות רק נטילות שזמנן כבר עבר.</div></div>`}
  if(!rows.length){h+=`<div class="card"><p class="muted" style="margin:0">אין תרופות קבועות בשבוע הזה.</p></div>`;$('#main').innerHTML=h;return}
  /* grid */
  const nowT=pad(now.getHours())+':'+pad(now.getMinutes());
  const cell=(p,r)=>{const x=p.doses.find(q=>q.m.id===r.m.id&&q.t===r.t);
    if(!x)return`<td class="wk-x"></td>`;
    const on=!!state.log[x.k];const future=p.dk>todayK||(p.dk===todayK&&x.t>nowT&&!on);
    if(future)return`<td><span class="wk-c wk-f">·</span></td>`;
    return`<td><button class="wk-c ${on?'wk-on':'wk-miss'}" data-p7="${x.k}" data-csp-onclick="30" aria-label="${on?'נלקח':'לא סומן'}">${on?'✓':''}</button></td>`};
  h+=`<div class="card" style="padding:10px 6px"><table class="wk"><thead><tr><th></th>${per.map(p=>`<th class="${p.dk===todayK?'wk-today':''}" data-p8="${p.dk}" data-csp-onclick="31"><div>${DAYS_HE[p.d.getDay()]}</div><div class="wk-dn">${p.d.getDate()}</div></th>`).join('')}</tr></thead><tbody>`;
  PERIODS.forEach(P=>{const rs=rows.filter(r=>periodOf(r.t)===P.id);if(!rs.length)return;
    h+=`<tr><td colspan="8" class="wk-per">${P.ic} ${P.name}</td></tr>`;
    rs.forEach(r=>{h+=`<tr><td class="wk-name"><div>${esc(r.m.name)}</div><div class="muted">${r.t}</div></td>${per.map(p=>cell(p,r)).join('')}</tr>`})});
  h+=`</tbody></table>
  <div class="row wrap small muted" style="gap:12px;justify-content:center;margin-top:10px">
   <span><span class="wk-c wk-on" style="display:inline-grid;width:18px;height:18px;font-size:11px">✓</span> נלקח</span>
   <span><span class="wk-c wk-miss" style="display:inline-grid;width:18px;height:18px"></span> לא סומן</span>
   <span><span class="wk-c wk-f" style="display:inline-grid;width:18px;height:18px">·</span> מתוכנן</span></div>
  <div class="muted small" style="text-align:center;margin-top:6px">לחיצה על משבצת מסמנת או מבטלת · לחיצה על יום פותחת אותו</div></div>`;
  const st=Object.values(medStat);
  if(st.length)h+=`<div class="card"><h2>לפי תרופה</h2>${st.map(s=>{const p=Math.round(s.tk/s.due*100);const c=p>=90?'var(--ok)':p>=70?'#f59e0b':'var(--bad)';
    return`<div style="margin:8px 0"><div class="row between small"><b>${esc(s.m.name)}</b><span>${s.tk}/${s.due} · ${p}%</span></div><div class="stockbar"><i style="width:${Math.max(3,p)}%;background:${c}"></i></div></div>`}).join('')}</div>`;
  $('#main').innerHTML=h;
}
/* swipe between days / weeks on the "היום" tab (RTL: swipe right = forward) */
(function(){let x0=null,y0=null;
  document.addEventListener('touchstart',e=>{if(tab!=='today'||$('#sheetRoot').innerHTML||e.target.closest('.wk'))return;x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});
  document.addEventListener('touchend',e=>{if(x0==null)return;const dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;x0=null;
    if(Math.abs(dx)>70&&Math.abs(dx)>Math.abs(dy)*1.5){const n=dx>0?1:-1;if(todayMode==='week')goWeek(n);else goDay(n)}},{passive:true});
})();
const PERIODS=[{id:'m',name:'בוקר',ic:'☀️',from:'04:00',to:'11:59'},{id:'n',name:'צהריים',ic:'🌤️',from:'12:00',to:'16:59'},{id:'e',name:'ערב',ic:'🌙',from:'17:00',to:'21:59'},{id:'l',name:'לילה',ic:'🌌',from:'22:00',to:'03:59'}];
function periodOf(t){if(t>='04:00'&&t<'12:00')return'm';if(t>='12:00'&&t<'17:00')return'n';if(t>='17:00'&&t<'22:00')return'e';return'l'}
function markPeriod(keys,unmark){keys.split(',').forEach(k=>{if(unmark)unmarkKey(k);else if(!state.log[k])state.log[k]=Date.now()});pruneLog();save();render()}
function unmarkKey(k){delete state.log[k];(state.unlog=state.unlog||{})[k]=Date.now()}
function toggleTaken(k){if(state.log[k])unmarkKey(k);else state.log[k]=Date.now();pruneLog();save();render()}
function takePrn(id){const m=state.meds.find(x=>x.id===id);const dk=dkey(new Date());state.log[dk+'|'+id+'|prn'+Date.now()]=Date.now();
  (m.prnItems||[]).forEach(it=>{const pt=ptById(m,it.p);if(hasStock(pt))pt.stock=Math.max(0,r2(num(pt.stock)-num(it.n)))});m.mt=Date.now();
  save();render();toast('נרשם ✓')}
function pruneLog(){const lim=new Date();lim.setDate(lim.getDate()-90);const lk=dkey(lim);for(const k in state.log)if(k.slice(0,10)<lk)delete state.log[k];for(const k in (state.unlog||{}))if(k.slice(0,10)<lk)delete state.unlog[k]}

function scheduleText(m){
  if(m.freq==='prn')return'לפי הצורך: '+itemsText(m,m.prnItems);
  const d=m.freq==='weekly'?'ימים '+(m.days||[]).map(x=>DAYS_HE[x]).join(' '):'כל יום';
  return d+' · '+(sortedSched(m).map(e=>e.time+' – '+itemsText(m,e.items)).join(' | ')||'—');
}
function pillsLabel(m){return(m.pillTypes||[]).filter(p=>p.val!==''&&p.val!=null).map(p=>ptLabel(m,p)).join(' / ')}
function renderMeds(){
  let h=alertsHtml();
  const act=state.meds.filter(m=>m.active!==false), old=state.meds.filter(m=>m.active===false);
  if(!state.meds.length)h+=`<div class="card" style="text-align:center"><div style="font-size:40px">💊</div><p>עוד אין תרופות ברשימה.</p><button class="btn" data-csp-onclick="32">הוספת תרופה ראשונה</button></div>`;
  const col={ok:'var(--ok)',warn:'#f59e0b',bad:'var(--bad)'};
  const bar=(m,pt,i,multi)=>{let cls=i.out?'bad':i.low?'warn':'ok',pct=i.days!=null?Math.min(100,i.days/30*100):Math.min(100,i.s/20*100);
    return `<div class="stockbar"><i style="width:${Math.max(4,pct)}%;background:${col[cls]}"></i></div>
    <div class="sub">${multi?`<b>${esc(ptLabel(m,pt))}:</b> `:''}${ptLine(m,pt,i)}${i.runout?` · צפוי להיגמר ב-${fmtDate(i.runout)}`:''}</div>`};
  const card=m=>{const si=stockInfo(m);const cls=si.out?'bad':si.low?'warn':'ok';const pl=pillsLabel(m);
    const sched=m.freq==='prn'?`<div class="sub">${esc(scheduleText(m))}</div>`:
      `<div class="sub">${m.freq==='weekly'?'ימים '+(m.days||[]).map(x=>DAYS_HE[x]).join(' '):'כל יום'}</div>`+
      sortedSched(m).map(e=>`<div class="sub">🕒 <b>${e.time}</b> – ${esc(itemsText(m,e.items))}</div>`).join('');
    return `<div class="card"><div class="med"><div class="pill">💊</div><div class="body">
      <div class="row between"><div class="name">${esc(m.name)} ${pl?`<span class="muted small">${esc(pl)}</span>`:''}</div>
      ${si.has?`<span class="tag ${cls}">${si.out?'נגמר':si.low?'מלאי נמוך':'מלאי תקין'}</span>`:'<span class="tag gray">אין מלאי</span>'}</div>
      ${sched}
      ${m.freq!=='prn'&&dailySummary(m)?`<div class="sub" style="color:var(--pri)">${dailySummary(m)}</div>`:''}
      ${m.purpose?`<div class="sub">🎯 ${esc(m.purpose)}</div>`:''}
      ${m.ingredient?`<div class="sub" dir="ltr" style="text-align:right">${esc(m.ingredient)}</div>`:''}
      ${si.per.map(x=>bar(m,x.pt,x.i,(m.pillTypes||[]).length>1)).join('')}
      <div class="row wrap" style="margin-top:10px;gap:6px">
        <button class="btn sm sec" data-p9="${m.id}" data-csp-onclick="33">📦 מילוי מלאי</button>
        <button class="btn sm sec" data-p10="${m.id}" data-csp-onclick="34">ℹ️ מידע</button>
        <button class="btn sm ghost" data-p11="${m.id}" data-csp-onclick="35">✏️ עריכה</button>
      </div></div></div></div>`};
  h+=act.map(card).join('');
  if(old.length)h+=`<details class="sec" style="background:#fff"><summary>תרופות שהופסקו (${old.length})</summary><div style="padding:0 10px">${old.map(card).join('')}</div></details>`;
  $('#main').innerHTML=h;
}

/* ================= SHEETS ================= */
function sheet(html){
  $('#sheetRoot').innerHTML=`<div class="sheetbg" data-csp-onclick="36"><div class="sheet"><div class="grab"></div>${html}</div></div>`;
  document.body.style.overflow='hidden';
}
function closeSheet(){$('#sheetRoot').innerHTML='';document.body.style.overflow=''}

/* ---- medicine form (v1.2: pill types + intakes) ---- */
let F=null; // form working copy: {pills:[{id,val,stock}], sched:[{time,items}], prn:[{p,n}]}
function openMedForm(id){
  const m=id?normMed(state.meds.find(x=>x.id===id)):{id:'',name:'',ingredient:'',unit:'כדורים',strengthUnit:'מ"ג',freq:'daily',days:[0,1,2,3,4,5,6],howTo:'',purpose:'',doctor:'',startDate:dkey(new Date()),wanted:'',sideFx:'',alertDays:7,alertPills:5,active:true,
    pillTypes:[{id:'p1',val:'',stock:'',stockAt:null}],schedule:[{time:'08:00',items:[{p:'p1',n:1}]}],prnItems:[{p:'p1',n:1}]};
  F={pills:m.pillTypes.map(p=>({id:p.id,val:p.val,stock:hasStock(p)?estStockPt(m,p):''})),
     sched:sortedSched(m).map(e=>({time:e.time,items:e.items.map(i=>({...i}))})),
     prn:(m.prnItems||[]).map(i=>({...i}))};
  if(!F.prn.length)F.prn=[{p:F.pills[0].id,n:1}];
  sheet(`<h2>${id?'עריכת תרופה':'תרופה חדשה'}</h2>
  <label class="f"><span>שם התרופה *</span><input id="fName" value="${esc(m.name)}" placeholder="למשל: סרוקוול"></label>
  <label class="f"><span>חומר פעיל באנגלית (למידע ולבדיקת התנגשויות)</span>
   <div class="row"><input id="fIng" dir="ltr" value="${esc(m.ingredient)}" placeholder="e.g. quetiapine"><button class="btn sm sec" style="flex:none" data-csp-onclick="37">חיפוש</button></div></label>
  <div id="ingMsg" class="muted small"></div>
  <div class="grid2">
   <label class="f"><span>צורת התרופה</span><select id="fUnit">${FORMS.map(u=>`<option ${u===m.unit?'selected':''}>${u}</option>`).join('')}</select></label>
   <label class="f"><span>יחידת המינון</span><select id="fStrU">${STR_UNITS.map(u=>`<option ${u===m.strengthUnit?'selected':''}>${u}</option>`).join('')}</select></label>
  </div>
  <h3 id="pillsTitle">הכדורים שלי</h3>
  <div class="muted small">כל מינון שיש לך בבית (למשל כדור של 400 וכדור של 200), עם הכמות שיש ממנו במלאי.</div>
  <div id="pillsBox"></div>
  <button class="btn sm sec" style="margin-top:6px" data-csp-onclick="38">+ מינון נוסף</button>
  <label class="f"><span>תדירות</span><select id="fFreq">
   <option value="daily" ${m.freq==='daily'?'selected':''}>כל יום</option><option value="weekly" ${m.freq==='weekly'?'selected':''}>בימים מסוימים בשבוע</option><option value="prn" ${m.freq==='prn'?'selected':''}>לפי הצורך</option></select></label>
  <div id="daysBox"><label class="f"><span>ימים</span></label><div class="days">${DAYS_HE.map((d,i)=>`<label><input type="checkbox" value="${i}" ${(m.days||[]).includes(i)?'checked':''}><span>${d}</span></label>`).join('')}</div></div>
  <div id="schedWrap"><h3>מתי לוקחים ומה</h3><div id="schedBox"></div>
   <button class="btn sm sec" style="margin-top:6px" data-csp-onclick="39">+ הוספת נטילה</button></div>
  <div id="prnWrap"><h3>בכל נטילה</h3><div id="prnBox"></div></div>
  <div id="fSum" class="alert info small" style="margin:12px 0 0;padding:9px 12px"></div>
  <label class="f"><span>הוראות נטילה</span><input id="fHow" value="${esc(m.howTo)}" placeholder="למשל: אחרי האוכל, עם כוס מים"></label>
  <label class="f"><span>למה אני לוקח את התרופה</span><input id="fPur" value="${esc(m.purpose)}" placeholder="למשל: שינה"></label>
  <div class="grid2">
   <label class="f"><span>רופא מטפל</span><input id="fDoc" value="${esc(m.doctor)}"></label>
   <label class="f"><span>תאריך התחלה</span><input id="fStart" type="date" value="${esc(m.startDate)}"></label>
  </div>
  <label class="f"><span>ההשפעה הרצויה שאני מרגיש</span><textarea id="fWant">${esc(m.wanted)}</textarea></label>
  <label class="f"><span>תופעות לוואי שאני חווה</span><textarea id="fSide">${esc(m.sideFx)}</textarea></label>
  <h3>התראת מלאי</h3>
  <label class="f" id="alDaysBox"><span>להתריע כשנשארים (ימים)</span><input id="fAlD" type="number" min="0" value="${esc(m.alertDays??7)}"></label>
  <label class="f hidden" id="alPillsBox"><span>להתריע כשנשארים פחות מ- (יחידות)</span><input id="fAlP" type="number" min="0" value="${esc(m.alertPills??5)}"></label>
  <label class="row" style="margin-top:12px;gap:8px"><input type="checkbox" id="fAct" style="width:auto" ${m.active!==false?'checked':''}> <span>אני לוקח את התרופה כרגע</span></label>
  <div class="row" style="margin-top:16px"><button class="btn" style="flex:1" data-p12="${m.id}" data-csp-onclick="40">שמירה</button>
  ${id?`<button class="btn bad" data-p13="${m.id}" data-csp-onclick="41">מחיקה</button>`:''}<button class="btn sec" data-csp-onclick="42">ביטול</button></div>`);
  $('#fFreq').addEventListener('change',freqUi);
  ['fUnit','fStrU'].forEach(i=>$('#'+i).addEventListener('change',()=>{renderPills();renderSched()}));
  document.querySelectorAll('.days input').forEach(i=>i.addEventListener('change',formSum));
  renderPills();renderSched();freqUi();
  $('#fName').addEventListener('input',()=>{const g=guessIng($('#fName').value);if(g&&!$('#fIng').value){$('#fIng').value=g;$('#ingMsg').textContent='החומר הפעיל מולא אוטומטית – אפשר לתקן'}});
}
function fMed(){return{unit:$('#fUnit').value,strengthUnit:$('#fStrU').value,freq:$('#fFreq').value,pillTypes:F.pills,schedule:F.sched,prnItems:F.prn,
  days:[...document.querySelectorAll('.days input:checked')].map(i=>+i.value)}}
function renderPills(){
  const su=$('#fStrU').value,unit=$('#fUnit').value;
  $('#pillsTitle').textContent=unit==='כדורים'?'הכדורים שלי':'המינונים שלי';
  $('#pillsBox').innerHTML=F.pills.map((p,i)=>`<div class="row" style="margin-top:8px;gap:6px">
    <div style="flex:1.1"><div class="muted small">מינון ב${esc(ONE[unit]||'יחידה')} אחד</div><div class="row" style="gap:4px"><input type="number" step="any" min="0" value="${esc(p.val)}" placeholder="400" data-i="${i}" data-csp-oninput="43" data-csp-onchange="44"><span class="muted small" style="flex:none">${esc(su)}</span></div></div>
    <div style="flex:1"><div class="muted small">כמה יש במלאי</div><input type="number" step="0.5" min="0" value="${esc(p.stock)}" placeholder="לא חובה" data-i="${i}" data-csp-oninput="45"></div>
    ${F.pills.length>1?`<button class="btn sm ghost" style="align-self:flex-end" data-i="${i}" data-csp-onclick="46">✕</button>`:''}</div>`).join('');
  formSum();
}
function addPill(){const id='p'+uid().slice(0,6);F.pills.push({id,val:'',stock:''});renderPills();renderSched()}
function rmPill(i){const id=F.pills[i].id;
  if(F.sched.some(e=>e.items.some(it=>it.p===id))&&!confirm('המינון הזה מופיע בנטילות. להסיר אותו מכולן?'))return;
  F.pills.splice(i,1);F.sched.forEach(e=>{e.items=e.items.filter(it=>it.p!==id);if(!e.items.length)e.items=[{p:F.pills[0].id,n:1}]});
  F.prn=F.prn.filter(it=>it.p!==id);if(!F.prn.length)F.prn=[{p:F.pills[0].id,n:1}];renderPills();renderSched()}
function itemsEditor(items,path){
  const m=fMed();
  return items.map((it,j)=>`<div class="row" style="gap:6px;margin-top:6px">
    <input type="number" step="0.25" min="0" value="${esc(it.n)}" style="width:72px;flex:none" data-path="${path}" data-j="${j}" data-csp-oninput="47">
    <span class="muted" style="flex:none">×</span>
    <select style="flex:1" data-path="${path}" data-j="${j}" data-csp-onchange="48">${F.pills.map((p,k)=>`<option value="${p.id}" ${p.id===it.p?'selected':''}>${esc(optLabel(m,p,k))}</option>`).join('')}</select>
    ${items.length>1?`<button class="btn sm ghost" style="flex:none" data-path="${path}" data-j="${j}" data-csp-onclick="49">✕</button>`:''}
  </div>`).join('')+`<div class="row between" style="margin-top:6px"><button class="btn sm ghost" data-path="${path}" data-csp-onclick="50">+ עוד ${esc(ONE[m.unit]||'יחידה')}</button>
  <span class="small" style="color:var(--pri);font-weight:600" id="tot_${path}">= ${esc(itemsText(m,items))}</span></div>`;
}
function optLabel(m,p,k){return (ONE[m.unit]||'יחידה')+' '+(p.val!==''&&p.val!=null?'של '+ptLabel(m,p):'מס׳ '+(k+1)+' (הזן מינון למעלה)')}
/* update dropdown labels and totals while typing, without rebuilding the form (keeps keyboard focus) */
function refreshPillOpts(){const m=fMed();
  document.querySelectorAll('#schedBox select, #prnBox select').forEach(sel=>[...sel.options].forEach(o=>{const k=F.pills.findIndex(p=>p.id===o.value);if(k>=0)o.textContent=optLabel(m,F.pills[k],k)}));
  F.sched.forEach((e,i)=>{const el=$('#tot_s'+i);if(el)el.textContent='= '+itemsText(m,e.items)});
  const ep=$('#tot_prn');if(ep)ep.textContent='= '+itemsText(m,F.prn);formSum()}
function getItems(path){return path==='prn'?F.prn:F.sched[+path.slice(1)].items}
function updTot(path){const el=$('#tot_'+path);if(el)el.textContent='= '+itemsText(fMed(),getItems(path));formSum()}
function addItem(path){const items=getItems(path);const used=new Set(items.map(i=>i.p));const p=(F.pills.find(x=>!used.has(x.id))||F.pills[0]).id;items.push({p,n:1});renderSched()}
function renderSched(){
  $('#schedBox').innerHTML=F.sched.map((e,i)=>`<div style="border:1px solid var(--line);border-radius:14px;padding:10px 12px;margin-top:8px;background:#fbfdfd">
    <div class="row" style="gap:8px"><span class="muted small" style="flex:none">שעה</span><input type="time" value="${e.time}" style="flex:1" data-i="${i}" data-csp-onchange="51">
    ${F.sched.length>1?`<button class="btn sm bad" style="flex:none" data-i="${i}" data-csp-onclick="52">הסרה</button>`:''}</div>
    ${itemsEditor(e.items,'s'+i)}</div>`).join('');
  $('#prnBox').innerHTML=itemsEditor(F.prn,'prn');
  formSum();
}
function addIntake(){const last=F.sched[F.sched.length-1];let t='20:00';
  if(last){const h=Math.min(23,+last.time.slice(0,2)+12);t=pad(h)+':00';if(F.sched.some(e=>e.time===t))t='12:00'}
  F.sched.push({time:t,items:[{p:F.pills[0].id,n:1}]});renderSched()}
function formSum(){if(!F||!$('#fSum'))return;$('#fSum').innerHTML='📊 '+dailySummary(fMed(),true)}
function freqUi(){const f=$('#fFreq').value;$('#daysBox').classList.toggle('hidden',f!=='weekly');
  $('#schedWrap').classList.toggle('hidden',f==='prn');$('#prnWrap').classList.toggle('hidden',f!=='prn');
  $('#alDaysBox').classList.toggle('hidden',f==='prn');$('#alPillsBox').classList.toggle('hidden',f!=='prn');formSum()}
function saveMed(id){
  const name=$('#fName').value.trim();if(!name)return toast('צריך שם תרופה');
  const freq=$('#fFreq').value;
  const days=[...document.querySelectorAll('.days input:checked')].map(i=>+i.value);
  if(freq==='weekly'&&!days.length)return toast('צריך לבחור ימים');
  const clean=items=>items.filter(it=>num(it.n)>0&&F.pills.some(p=>p.id===it.p)).map(it=>({p:it.p,n:num(it.n)}));
  const sched=F.sched.map(e=>({time:e.time,items:clean(e.items)})).filter(e=>e.time&&e.items.length).sort((a,b)=>a.time.localeCompare(b.time));
  if(freq!=='prn'&&!sched.length)return toast('צריך לפחות נטילה אחת עם שעה וכמות');
  if(new Set(sched.map(e=>e.time)).size!==sched.length)return toast('יש שתי נטילות באותה שעה – אחד אותן לנטילה אחת');
  const prnItems=clean(F.prn);if(freq==='prn'&&!prnItems.length)return toast('צריך כמות בכל נטילה');
  const now=new Date().toISOString();
  const pillTypes=F.pills.map(p=>({id:p.id,val:p.val===''?'':num(p.val),stock:p.stock===''||p.stock==null?'':num(p.stock),stockAt:p.stock===''||p.stock==null?null:now}));
  const su=$('#fStrU').value,unit=$('#fUnit').value;
  const o={mt:Date.now(),name,ingredient:$('#fIng').value.trim().toLowerCase(),unit,strengthUnit:su,freq,days:freq==='weekly'?days:[0,1,2,3,4,5,6],
    pillTypes,schedule:sched,prnItems,times:sched.map(e=>e.time),
    strength:pillTypes.filter(p=>p.val!=='').map(p=>fmtN(p.val)+' '+su).join(' / '),
    howTo:$('#fHow').value.trim(),purpose:$('#fPur').value.trim(),doctor:$('#fDoc').value.trim(),startDate:$('#fStart').value,
    wanted:$('#fWant').value.trim(),sideFx:$('#fSide').value.trim(),alertDays:num($('#fAlD').value),alertPills:num($('#fAlP').value),active:$('#fAct').checked};
  let m=id?state.meds.find(x=>x.id===id):null;
  if(m){['dose','stock','stockAt','strengthVal'].forEach(k=>delete m[k]);Object.assign(m,o)}
  else state.meds.push(Object.assign({id:uid(),created:Date.now()},o));
  save();closeSheet();render();toast('נשמר ✓');
}
function delMed(id){const m=state.meds.find(x=>x.id===id);if(!confirm(`למחוק את "${m.name}" לגמרי? (אפשר במקום זה לסמן שהתרופה הופסקה)`))return;
  state.meds=state.meds.filter(x=>x.id!==id);(state.deleted=state.deleted||[]).push(id);save();closeSheet();render()}
function openRefill(id){const m=normMed(state.meds.find(x=>x.id===id));const multi=m.pillTypes.length>1;
  sheet(`<h2>מילוי מלאי – ${esc(m.name)}</h2>
  ${multi?`<label class="f"><span>איזה מינון?</span><select id="rPt" data-p14="${id}" data-csp-onchange="53">${m.pillTypes.map(p=>`<option value="${p.id}">${esc(ptLabel(m,p))}</option>`).join('')}</select></label>`:`<input type="hidden" id="rPt" value="${m.pillTypes[0].id}">`}
  <p class="muted" id="rCur"></p>
  <label class="f"><span>כמה ${esc(m.unit||'כדורים')} הוספת?</span><input id="rAdd" type="number" min="0" step="0.5" placeholder="למשל 30"></label>
  <div class="row wrap" style="gap:6px;margin-top:8px">${[10,14,28,30,60,90].map(n=>`<button class="btn sm sec" data-p15="${n}" data-csp-onclick="54">+${n}</button>`).join('')}</div>
  <label class="f"><span>או: תיקון הכמות הנוכחית בפועל</span><input id="rSet" type="number" min="0" step="0.5" placeholder="ספירה ידנית"></label>
  <div class="row" style="margin-top:16px"><button class="btn" style="flex:1" data-p16="${id}" data-csp-onclick="55">עדכון</button>
  ${stockInfo(m).runout?`<button class="btn sec" data-p17="${id}" data-csp-onclick="56">📅 תזכורת ליומן</button>`:''}</div>`);
  refUi(id)}
function refUi(id){const m=state.meds.find(x=>x.id===id);const pt=ptById(m,$('#rPt').value);
  $('#rCur').innerHTML='כרגע במלאי (משוער): <b>'+(hasStock(pt)?fmtN(estStockPt(m,pt)):'לא הוזן')+'</b>'}
function doRefill(id){const m=state.meds.find(x=>x.id===id);const pt=ptById(m,$('#rPt').value);const add=$('#rAdd').value,set=$('#rSet').value;
  if(set!==''){pt.stock=num(set)}else if(add!==''){pt.stock=(hasStock(pt)?estStockPt(m,pt):0)+num(add)}else return toast('לא הוזנה כמות');
  pt.stockAt=new Date().toISOString();m.mt=Date.now();save();closeSheet();render();toast('המלאי עודכן ✓')}
function guessIng(name){
  const n=(name||'').trim().toLowerCase().replace(/[׳']/g,"'");if(!n)return'';
  if(DRUG_MAP[n])return DRUG_MAP[n];
  let best='',bl=0;
  for(const k in DRUG_MAP){if(k.length>bl&&(n.startsWith(k)||n.includes(k))){best=DRUG_MAP[k];bl=k.length}}
  if(best)return best;
  if(/^[a-z\s\-]+$/i.test(n))return n;return''}
/* (Hebrew names that are not in the dictionary are never sent to the online databases) */
const SALTS=/\s+(hydrochloride|hcl|fumarate|sodium|potassium|besylate|maleate|succinate|tartrate|mesylate|citrate|sulfate|calcium|magnesium|dihydrate|monohydrate|hydrobromide|bromide|acetate|phosphate|dimesylate)\b/g;
function saltless(g){g=(g||'').toLowerCase().trim();if(g.includes(' and '))return g;const b=g.replace(SALTS,'').trim();return b||g}
/* ingredient to search with: the saved one (brand names in it are translated too), else from the name */
function ingOf(m){const i=(m.ingredient||'').trim().toLowerCase();if(i)return DRUG_MAP[i]||i;return guessIng(m.name)}
/* NLM RxNav: brand / misspelled name -> ingredient (English) */
async function rxIngredient(term){
  try{
    const r=await fetch('https://rxnav.nlm.nih.gov/REST/approximateTerm.json?maxEntries=3&term='+encodeURIComponent(term));
    if(!r.ok)return'';const j=await r.json();
    const cands=(j.approximateGroup&&j.approximateGroup.candidate)||[];
    const t=term.toLowerCase().replace(/[^a-z]/g,'');
    for(const c of cands){
      const nm=(c.name||'').toLowerCase().replace(/[^a-z]/g,'');
      if(!nm||!(nm.startsWith(t.slice(0,5))||t.startsWith(nm.slice(0,5))))continue;
      const r2=await fetch('https://rxnav.nlm.nih.gov/REST/rxcui/'+c.rxcui+'/related.json?tty=IN+MIN');
      if(!r2.ok)continue;const j2=await r2.json();
      const g=((j2.relatedGroup&&j2.relatedGroup.conceptGroup)||[]).flatMap(x=>x.conceptProperties||[]);
      const min=g.find(x=>x.tty==='MIN'),inn=g.find(x=>x.tty==='IN');
      const name=(min||inn||{}).name;if(name)return name.toLowerCase();
    }
  }catch(e){}
  return'';
}
async function lookupIng(){
  const raw=($('#fIng').value||$('#fName').value).trim();
  const q=DRUG_MAP[raw.toLowerCase()]||guessIng(raw)||raw.toLowerCase();
  if(!q){$('#ingMsg').textContent='הקלד את שם התרופה או החומר הפעיל';return}
  if(/[\u0590-\u05FF]/.test(q)){$('#ingMsg').innerHTML='⚠️ השם הזה לא נמצא במילון. הקלד כאן את <b>שם החומר הפעיל באנגלית</b>, כפי שהוא מופיע על האריזה או באתר הקופה (למשל lisdexamfetamine), ולחץ חיפוש.';$('#fIng').value='';$('#fIng').focus();return}
  $('#ingMsg').textContent='מחפש במאגר…';
  const L=await fdaLabel(q);
  if(L){const g=saltless(L.resolved||(L.openfda.generic_name||[q])[0]);$('#fIng').value=g;
    $('#ingMsg').innerHTML=(L.resolved?`⚠️ נמצא לפי שם דומה: <b dir="ltr">${esc(g)}</b> – ודא שזה החומר הפעיל שכתוב על האריזה.`:`✓ נמצא: <span dir="ltr">${esc(g)}</span>`)+(L.openfda.brand_name?` (<span dir="ltr">${esc(L.openfda.brand_name[0])}</span>)`:'')}
  else $('#ingMsg').innerHTML='לא נמצא מידע. נסה לכתוב את <b>שם החומר הפעיל</b> באנגלית (מופיע על האריזה, למשל sertraline). ייתכן גם שהתרופה לא משווקת בארה״ב.';
}
async function fdaQuery(term){
  for(const f of ['openfda.generic_name','openfda.substance_name','openfda.brand_name']){
    const r=await fetch(`https://api.fda.gov/drug/label.json?search=${encodeURIComponent(f+':"'+term+'"')}&limit=5`);
    if(r.ok){const j=await r.json();const rs=j.results||[];const x=rs.find(x=>x.drug_interactions||x.adverse_reactions)||rs[0];if(x)return x}
  }
  return null;
}
async function fdaLabel(term){
  term=(term||'').trim().toLowerCase();if(!term)return null;
  term=DRUG_MAP[term]||term;
  const ck=term; if(fdaCache[ck]!==undefined&&fdaCache[ck].d&&(Date.now()-(fdaCache[ck].t||0))<30*864e5)return fdaCache[ck].d;
  if(fdaCache[ck]!==undefined&&!fdaCache[ck].d&&(Date.now()-(fdaCache[ck].t||0))<864e5)return null;
  let found=null,resolved='';
  try{
    found=await fdaQuery(term);
    if(!found&&/^[a-z0-9\s\-.,]+$/.test(term)){const ing=await rxIngredient(term);if(ing&&ing!==term){found=await fdaQuery(ing);if(found)resolved=ing}}
    if(!found&&term.includes(' ')){const first=term.split(' ')[0];if(first.length>3)found=await fdaQuery(first)}
  }catch(e){return null}
  if(found){const keep={openfda:found.openfda||{},resolved};
    ['indications_and_usage','purpose','adverse_reactions','drug_interactions','contraindications','warnings_and_cautions','warnings','boxed_warning','precautions','do_not_use','ask_doctor','stop_use','dosage_and_administration'].forEach(k=>{if(found[k])keep[k]=found[k].join('\n').slice(0,20000)});
    found=keep}
  fdaCache[ck]={t:Date.now(),d:found};
  try{localStorage.setItem('medprof_fda2',JSON.stringify(fdaCache))}catch(e){fdaCache={}}
  return found;
}

/* ================= openFDA ================= */
function trLink(txt){return 'https://translate.google.com/?sl=en&tl=iw&op=translate&text='+encodeURIComponent((txt||'').slice(0,4500))}
/* ---- in-app translation EN -> HE: straight from the phone (Google), else through the app's server (MyMemory), cached ---- */
const TRS=[];let trMem={};try{trMem=JSON.parse(localStorage.getItem('medprof_tr')||'{}')}catch(e){trMem={}}
function trChunks(t,max=1500){const parts=t.split(/(?<=[.;:!?])\s+|\n+/);const out=[];let cur='';
  for(const p of parts){if(!p)continue;if((cur+' '+p).length>max&&cur){out.push(cur);cur=''}if(p.length>max){for(let i=0;i<p.length;i+=max)out.push(p.slice(i,i+max))}else cur=cur?cur+' '+p:p}
  if(cur)out.push(cur);return out}
async function gtx(t){const r=await fetch('https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=iw&dt=t&q='+encodeURIComponent(t));if(!r.ok)throw new Error('g'+r.status);const j=await r.json();return(j[0]||[]).map(x=>x[0]).join('')}
async function translateHe(text){
  text=String(text||'').slice(0,8000);const key=text.length+':'+text.slice(0,80)+'|'+text.slice(-80);
  if(trMem[key])return trMem[key];
  let out;
  try{const parts=[];for(const c of trChunks(text))parts.push(await gtx(c));out=parts.join(' ')}
  catch(e){const {data,error}=await sb.functions.invoke('med-translate',{body:{texts:[text]}});if(error||!data||!data.he)throw new Error('translate failed');out=data.he[0]}
  trMem[key]=out;const ks=Object.keys(trMem);if(ks.length>80)ks.slice(0,ks.length-80).forEach(k=>delete trMem[k]);
  try{localStorage.setItem('medprof_tr',JSON.stringify(trMem))}catch(e){}
  return out;
}
function trBtn(text){const i=TRS.push(text)-1;return`<button class="btn sm sec" style="margin:2px 0 8px" data-i="${i}" data-csp-onclick="57">🌐 תרגום לעברית</button><div class="trOut hidden" style="direction:rtl;text-align:right;white-space:pre-wrap;line-height:1.6;font-size:15px;background:var(--priSoft);border-radius:10px;padding:10px 12px;margin-bottom:8px"></div>`}
async function doTr(btn,i){
  const out=btn.nextElementSibling,orig=btn.parentElement.querySelector('.txt,.origBox');
  if(btn.dataset.done){const showHe=out.classList.contains('hidden');out.classList.toggle('hidden',!showHe);if(orig)orig.classList.toggle('hidden',showHe);btn.textContent=showHe?'🔤 הצג את המקור באנגלית':'🌐 הצג תרגום';return}
  btn.disabled=true;btn.textContent='מתרגם…';
  try{const he=await translateHe(TRS[i]);out.textContent=he+(TRS[i].length>8000?'\n\n(תורגם החלק הראשון של הטקסט)':'');out.classList.remove('hidden');if(orig)orig.classList.add('hidden');btn.dataset.done=1;btn.textContent='🔤 הצג את המקור באנגלית'}
  catch(e){btn.textContent='🌐 תרגום לעברית';toast('התרגום לא הצליח – נסה שוב בעוד רגע')}
  btn.disabled=false}
function secHtml(title,txt,open){if(!txt)return'';
  return `<details class="sec" ${open?'open':''}><summary>${title}</summary><div style="padding:0 13px 4px">${trBtn(txt)}<div class="txt" style="padding:0">${esc(txt)}</div></div></details>`}
async function openInfo(id){
  const m=state.meds.find(x=>x.id===id);
  sheet(`<h2>${esc(m.name)}</h2><div id="infoBody"><p class="muted">טוען מידע…</p></div>`);
  let h=`<div class="card" style="box-shadow:none;border:1px solid var(--line)"><div class="kv">
   <b>מטרה</b><span>${esc(m.purpose||'—')}</span><b>נטילה</b><span>${esc(scheduleText(m))}${m.howTo?' · '+esc(m.howTo):''}</span>
   <b>השפעה רצויה</b><span>${esc(m.wanted||'—')}</span><b>תופעות שאני חווה</b><span>${esc(m.sideFx||'—')}</span>
   ${m.doctor?`<b>רופא</b><span>${esc(m.doctor)}</span>`:''}</div></div>`;
  const ing=ingOf(m);
  if(!ing){h+=`<div class="alert info"><span class="ic">ℹ️</span><div class="small">כדי להציג מידע מהמאגר, הוסף בעריכה את שם החומר הפעיל באנגלית.</div></div>`;$('#infoBody').innerHTML=h;return}
  const L=await fdaLabel(ing);
  if(!L){h+=`<div class="alert warn"><span class="ic">🔍</span><div class="small">לא נמצא עלון עבור <span dir="ltr">${esc(ing)}</span> במאגר openFDA. ייתכן שהתרופה לא משווקת בארה״ב – מומלץ לעיין בעלון לצרכן במאגר התרופות של משרד הבריאות.</div></div>
   <a class="btn sec block" href="https://israeldrugs.health.gov.il/" target="_blank" rel="noopener">מאגר התרופות של משרד הבריאות</a>`;$('#infoBody').innerHTML=h;return}
  const o=L.openfda;
  h+=`<p class="muted small">מקור: עלון התרופה מארה״ב (openFDA) – <span dir="ltr">${esc((o.generic_name||[ing])[0])}${o.brand_name?' · '+esc(o.brand_name[0]):''}</span>${o.pharm_class_epc?`<br>קבוצה: <span dir="ltr">${esc(o.pharm_class_epc.join(', '))}</span>`:''}</p>`;
  h+=secHtml('🎯 התפקיד של התרופה (התוויות)',L.indications_and_usage||L.purpose,true);
  h+=secHtml('⚠️ אזהרה מודגשת',L.boxed_warning,true);
  h+=secHtml('😣 תופעות לוואי',L.adverse_reactions||L.stop_use);
  h+=secHtml('💊 התנגשויות עם תרופות אחרות',L.drug_interactions||L.ask_doctor);
  h+=secHtml('🚫 מתי אסור לקחת',L.contraindications||L.do_not_use);
  h+=secHtml('📋 אזהרות',L.warnings_and_cautions||L.warnings||L.precautions);
  h+=`<a class="btn sec block" style="margin-top:8px" href="https://israeldrugs.health.gov.il/" target="_blank" rel="noopener">העלון בעברית – מאגר משרד הבריאות</a>
  <p class="disc">המידע מוצג כפי שהוא בעלון האמריקאי, לעיון בלבד, ואינו מחליף התייעצות עם רופא או רוקח.</p>`;
  $('#infoBody').innerHTML=h;
}

/* ================= INTERACTIONS ================= */
/* ---- interaction check v2: only interaction sections, only "interaction" sentences, Hebrew explanation ---- */
/* drug families by ingredient (labels often warn about a family, e.g. "serotonergic drugs", not a name) */
const FAMILY=[
 {ings:['sertraline','escitalopram','citalopram','fluoxetine','paroxetine','fluvoxamine','vortioxetine'],he:'נוגדי דיכאון מסוג SSRI',terms:['ssri','ssris','selective serotonin reuptake inhibitor','selective serotonin reuptake inhibitors','serotonergic drugs','serotonergic agents','serotonergic','antidepressants']},
 {ings:['venlafaxine','duloxetine','desvenlafaxine'],he:'נוגדי דיכאון מסוג SNRI',terms:['snri','snris','serotonin and norepinephrine reuptake inhibitor','serotonin norepinephrine reuptake inhibitors','serotonergic drugs','serotonergic agents','serotonergic','antidepressants']},
 {ings:['mirtazapine','trazodone','bupropion','agomelatine'],he:'נוגדי דיכאון',terms:['antidepressants']},
 {ings:['lithium carbonate','lithium'],he:'ליתיום',terms:['lithium','serotonergic drugs']},
 {ings:['tramadol','oxycodone','oxycodone and acetaminophen'],he:'אופיואידים',terms:['opioid','opioids','opioid analgesics','cns depressants','serotonergic drugs']},
 {ings:['lisdexamfetamine','methylphenidate','atomoxetine'],he:'תרופות ממריצות (ADHD)',terms:['cns stimulants','cns stimulant','stimulants','amphetamine','amphetamines','sympathomimetic','sympathomimetics']},
 {ings:['lamotrigine','valproic acid','carbamazepine','oxcarbazepine','levetiracetam','topiramate','pregabalin','gabapentin'],he:'תרופות נוגדות פרכוסים',terms:['antiepileptic drugs','antiepileptics','anticonvulsants','aeds']},
 {ings:['quetiapine','olanzapine','risperidone','aripiprazole','clozapine','haloperidol','lurasidone'],he:'תרופות אנטי-פסיכוטיות',terms:['antipsychotic','antipsychotics','antipsychotic drugs','cns depressants']},
 {ings:['clonazepam','diazepam','lorazepam','alprazolam','brotizolam','zolpidem','zopiclone'],he:'תרופות הרגעה ושינה',terms:['benzodiazepine','benzodiazepines','sedatives','hypnotics','sedative-hypnotics','cns depressants']},
 {ings:['ibuprofen','naproxen','diclofenac','etoricoxib','celecoxib','aspirin','dipyrone'],he:'נוגדי דלקת (NSAIDs)',terms:['nsaid','nsaids','nonsteroidal anti-inflammatory drugs','non-steroidal anti-inflammatory drugs']},
 {ings:['warfarin','apixaban','rivaroxaban','dabigatran','edoxaban'],he:'מדללי דם',terms:['anticoagulant','anticoagulants','oral anticoagulants']},
 {ings:['clopidogrel','ticagrelor','aspirin'],he:'נוגדי טסיות',terms:['antiplatelet','antiplatelet agents','antiplatelet drugs','platelet aggregation inhibitors']},
 {ings:['omeprazole','esomeprazole','lansoprazole','pantoprazole'],he:'מעכבי משאבת פרוטונים',terms:['proton pump inhibitor','proton pump inhibitors','ppi','ppis']},
 {ings:['amlodipine','ramipril','enalapril','losartan','valsartan','candesartan','atenolol','metoprolol','bisoprolol','propranolol','carvedilol','furosemide','hydrochlorothiazide','spironolactone'],he:'תרופות ללחץ דם',terms:['antihypertensive','antihypertensives','antihypertensive agents','antihypertensive drugs']},
 {ings:['atorvastatin','simvastatin','rosuvastatin'],he:'סטטינים',terms:['statin','statins','hmg-coa reductase inhibitors']},
 {ings:['metformin','sitagliptin','sitagliptin and metformin','empagliflozin','dapagliflozin','semaglutide'],he:'תרופות לסוכרת',terms:['antidiabetic','antidiabetic agents','insulin secretagogues','hypoglycemic agents']},
];
const famOf=ing=>FAMILY.filter(f=>f.ings.includes(saltless(ing)));
/* which phrases in a label stand for medicine m: its own names (direct) and its families */
function termsFor2(m,L){
  const names=new Set(),fams=[];
  const addN=s=>{s=(s||'').toLowerCase().trim();if(s.length>=4){names.add(s);const b=saltless(s);if(b.length>=4)names.add(b)}};
  const ing=ingOf(m);ing.split(/ and |, /).forEach(addN);
  if(L){const o=L.openfda||{};(o.generic_name||[]).forEach(g=>g.toLowerCase().split(/ and |, /).forEach(addN));(o.substance_name||[]).forEach(addN);(o.brand_name||[]).forEach(addN)}
  ing.split(/ and |, /).forEach(i=>famOf(i).forEach(f=>fams.push(f)));
  if(saltless(ing)==='lisdexamfetamine'){['amphetamine','dextroamphetamine'].forEach(addN)}
  return{names:[...names],fams};
}
/* only the parts of a label that talk about interactions */
function ixSections(L){
  const parts=[];
  ['boxed_warning','contraindications','drug_interactions','do_not_use','ask_doctor'].forEach(k=>{if(L[k])parts.push(L[k])});
  if(!L.drug_interactions){ /* older labels keep interactions inside "precautions" */
    const p=L.precautions||L.warnings_and_cautions||'';const i=p.search(/drug interactions/i);
    if(i>=0){let seg=p.slice(i,i+12000);const end=seg.slice(30).search(/\b(Pregnancy|Carcinogenesis|Nursing Mothers|Pediatric Use|Geriatric Use|Laboratory Tests|Information for Patients)\b/);if(end>0)seg=seg.slice(0,end+30);parts.push(seg)}
  }
  return parts.join('\n');
}
const CUE=/concomitant|coadminist|co-administ|combination|combined|together|interact|use with|used with|taking|inhibit|induc|increase|decrease|elevat|reduc|level|concentration|exposure|plasma|avoid|contraindicated|risk|caution|monitor|adjust|potentiat|enhance|additive/i;
function findHits2(text,terms){
  const sents=text.replace(/\s+/g,' ').split(/(?<=[.;:])\s+(?=[A-Z(•\-0-9])/);const out=[];const used=new Set();
  for(const t of terms){const re=new RegExp('\\b'+t.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\b','i');
    sents.forEach((s,i)=>{if(!used.has(i)&&s.length<900&&re.test(s)&&CUE.test(s)){used.add(i);out.push({t,s})}})}
  return out;
}
const EFFECTS=[
 [/serotonin syndrome|serotonergic/i,'סיכון לתסמונת סרוטונין: אי-שקט, בלבול, חום, הזעה, רעד ודופק מהיר'],
 [/bleed|hemorrhag|anticoagul|platelet/i,'סיכון מוגבר לדימום'],
 [/\bqt\b|qtc|torsade|arrhythm/i,'השפעה על קצב הלב (הארכת QT)'],
 [/respiratory depression/i,'סיכון לדיכוי נשימתי'],
 [/cns depress|sedat|drowsi|somnolence|psychomotor/i,'ישנוניות, האטה וירידה בערנות'],
 [/seizure|convuls/i,'סיכון לפרכוסים'],
 [/neuroleptic malignant/i,'סיכון לתסמונת נוירולפטית ממאירה'],
 [/hypertensi|blood pressure/i,'השפעה על לחץ הדם'],
 [/hypotension|orthostatic/i,'ירידה בלחץ הדם וסחרחורת'],
 [/hyponatremia|sodium/i,'ירידה ברמת הנתרן בדם'],
 [/hypoglyc/i,'ירידה ברמת הסוכר בדם'],
 [/hyperkal|potassium/i,'עלייה באשלגן בדם'],
 [/rash|stevens|toxic epidermal/i,'סיכון לפריחה עורית חמורה'],
 [/toxicity|toxic/i,'סיכון לרעילות'],
 [/(increas|elevat|higher|rais)\w*[^.]{0,60}(level|concentration|exposure|auc|plasma)|(level|concentration|exposure|auc)s?[^.]{0,40}(increas|elevat|higher)|inhibit\w* (the )?(metabolism|clearance)/i,'עלייה ברמה של אחת התרופות בדם – ייתכן צורך בהתאמת מינון'],
 [/(decreas|reduc|lower)\w*[^.]{0,60}(level|concentration|exposure|auc|plasma|efficacy|effectiveness)|induc\w* (the )?(metabolism|clearance)/i,'ירידה ברמה או ביעילות של אחת התרופות'],
];
function sevOf(s){
  if(/contraindicat|do not (use|take|administer|coadminister)|must not|should not be (used|taken|coadministered)/i.test(s))return 3;
  if(/avoid|not recommended|fatal|life[- ]threatening|serious|serotonin syndrome|torsade|respiratory depression|profound sedation|coma|death/i.test(s))return 2;
  return 1;
}
const SEV={3:{t:'אסור לשלב לפי העלון',c:'bad',do:'העלון אוסר את השילוב. אל תשנה טיפול לבד – פנה לרופא או לרוקח בהקדם, לפני הנטילה הבאה אם אפשר.'},
           2:{t:'שילוב שדורש זהירות',c:'warn',do:'השילוב אפשרי לפעמים, אבל דורש מעקב. ודא שהרופא שרשם יודע שאתה לוקח את שתי התרופות, ושאל את הרוקח על סימנים שצריך לשים לב אליהם.'},
           1:{t:'לשים לב',c:'gray',do:'בדרך כלל אפשר לשלב, לפעמים עם מעקב או התאמת מינון. כדאי להזכיר את זה לרופא או לרוקח.'}};
let ixRunning=false,ixResult=null;
async function runIx(){
  ixRunning=true;renderIx();
  const act=state.meds.filter(m=>m.active!==false);
  const labels={};const missing=[];
  for(const m of act){const ing=ingOf(m);labels[m.id]=ing?await fdaLabel(ing):null;if(!labels[m.id])missing.push(m.name)}
  const pairs=[];
  for(let i=0;i<act.length;i++)for(let j=i+1;j<act.length;j++){
    const A=act[i],B=act[j];const found=[];
    for(const [x,y] of [[A,B],[B,A]]){const Lx=labels[x.id];if(!Lx)continue;
      const txt=ixSections(Lx);const tx=termsFor2(x,Lx),ty=termsFor2(y,labels[y.id]);
      const own=new Set([...tx.names,...tx.fams.flatMap(f=>f.terms)]);
      const direct=findHits2(txt,ty.names.filter(t=>!own.has(t))).map(h=>({...h,src:x.name,other:y.name,via:null}));
      let fam=[];ty.fams.forEach(f=>{const ts=f.terms.filter(t=>!own.has(t));fam=fam.concat(findHits2(txt,ts).filter(h=>!direct.some(d=>d.s===h.s)).map(h=>({...h,src:x.name,other:y.name,via:f.he})))});
      found.push(...direct,...fam);
    }
    const checked=!!(labels[A.id]||labels[B.id]);
    if(!found.length){pairs.push({a:A.name,b:B.name,hits:[],sev:0,checked});continue}
    const all=found.map(h=>h.s).join(' ');
    const sev=Math.max(...found.map(h=>sevOf(h.s)));
    const eff=[];EFFECTS.forEach(([re,he])=>{if(re.test(all)&&!eff.includes(he))eff.push(he)});
    pairs.push({a:A.name,b:B.name,hits:found,sev,eff,checked});
  }
  pairs.sort((x,y)=>y.sev-x.sev);
  ixResult={pairs,missing,at:new Date().toLocaleString('he-IL')};ixRunning=false;renderIx();
}
function renderIx(){
  const act=state.meds.filter(m=>m.active!==false);
  let h=`<div class="card"><h2>בדיקת התנגשויות בין התרופות</h2><p class="muted small">לכל זוג תרופות נבדק אם העלון של אחת מהן מזהיר משילוב עם השנייה, בשמה או לפי הקבוצה שלה (למשל "נוגדי דיכאון").</p>
  <button class="btn block" data-csp-onclick="58" ${act.length<2||ixRunning?'disabled':''}>${ixRunning?'בודק…':'בדוק עכשיו ('+act.length+' תרופות פעילות)'}</button>
  ${act.length<2?'<p class="muted small">צריך לפחות שתי תרופות פעילות.</p>':''}</div>`;
  const al=allergyConflicts();
  if(al.length)h+=`<div class="alert bad"><span class="ic">🚫</span><div><b>התאמה לאלרגיה שרשמת</b><div class="small">${al.map(esc).join('<br>')}</div></div></div>`;
  if(ixResult){
    const R=ixResult,hit=R.pairs.filter(p=>p.sev),clean=R.pairs.filter(p=>!p.sev&&p.checked),unk=R.pairs.filter(p=>!p.checked);
    const n3=hit.filter(p=>p.sev===3).length,n2=hit.filter(p=>p.sev===2).length,n1=hit.filter(p=>p.sev===1).length;
    h+=`<div class="card"><h2>סיכום</h2><div class="kv">
      <b>זוגות שנבדקו</b><span>${R.pairs.length}</span>
      ${n3?`<b style="color:var(--bad)">אסור לשלב</b><span>${n3}</span>`:''}
      ${n2?`<b style="color:var(--warn)">דורש זהירות</b><span>${n2}</span>`:''}
      ${n1?`<b>לשים לב</b><span>${n1}</span>`:''}
      <b style="color:var(--ok)">ללא אזהרה בעלון</b><span>${clean.length}</span></div></div>`;
    hit.forEach(p=>{const S=SEV[p.sev];const srcs=[...new Set(p.hits.map(x=>x.src))];const vias=[...new Set(p.hits.filter(x=>x.via).map(x=>x.other+' שייכת ל'+x.via))];
      h+=`<div class="card" style="border-right:5px solid ${S.c==='bad'?'var(--bad)':S.c==='warn'?'#f59e0b':'#cbd5d3'}">
      <div class="row between"><h2 style="margin:0">${esc(p.a)} + ${esc(p.b)}</h2><span class="tag ${S.c}">${S.t}</span></div>
      ${p.eff.length?`<h3>מה עלול לקרות</h3><ul style="margin:0;padding-inline-start:20px">${p.eff.map(e=>`<li>${esc(e)}</li>`).join('')}</ul>`:''}
      <h3>מה לעשות</h3><div>${S.do}</div>
      <p class="muted small" style="margin-bottom:0">מקור: העלון של ${srcs.map(esc).join(' ושל ')}${vias.length?` (ההתאמה לפי קבוצה: ${vias.map(esc).join('; ')})`:''}</p>
      <details class="sec"><summary>מה כתוב בעלון (${p.hits.length})</summary><div style="padding:0 13px 8px">
        ${trBtn(p.hits.slice(0,4).map(x=>x.s.slice(0,500)).join('\n\n'))}
        <div class="origBox">${p.hits.slice(0,4).map(x=>`<div class="snip" style="margin-bottom:8px">${hl(x.s.slice(0,500),x.t)}</div>`).join('')}</div></div></details></div>`});
    if(clean.length)h+=`<details class="sec" style="background:#fff"><summary>✅ ללא אזהרה בעלונים (${clean.length})</summary><div style="padding:0 13px 10px">${clean.map(p=>`<div class="small">${esc(p.a)} + ${esc(p.b)}</div>`).join('')}</div></details>`;
    if(R.missing.length)h+=`<div class="alert info"><span class="ic">🔍</span><div class="small">לא נמצא עלון עבור: ${R.missing.map(esc).join(', ')}. תרופות אלה נבדקו רק לפי העלונים של התרופות האחרות – כדאי לבדוק אותן עם רוקח.</div></div>`;
    h+=`<p class="muted small">נבדק ב-${R.at}</p>`;
  }
  h+=`<p class="disc">⚠️ הבדיקה אוטומטית, לפי העלונים האמריקאיים (openFDA). היא מוצאת רק את מה שכתוב בעלונים, ולא מחליפה בדיקה של רוקח או רופא. "ללא אזהרה" לא מבטיח שאין התנגשות. אין להפסיק או לשנות טיפול בלי להתייעץ.</p>`;
  $('#main').innerHTML=h;
}
function hl(s,t){return esc(s).replace(new RegExp('\\b('+t.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')\\b','ig'),'<span class="hit">$1</span>')}
function allergyConflicts(){
  const al=(state.profile.allergies||[]).map(a=>a.toLowerCase().trim()).filter(a=>a.length>=3);const out=[];
  state.meds.filter(m=>m.active!==false).forEach(m=>{const hay=(m.name+' '+(m.ingredient||'')+' '+ingOf(m)).toLowerCase();
    al.forEach(a=>{const g=(DRUG_MAP[a]||'').toLowerCase();if(hay.includes(a)||(g&&hay.includes(g)))out.push(`"${m.name}" תואמת לאלרגיה שרשמת: ${a}`)})});
  return out;
}

/* ================= PROFILE ================= */
function renderProfile(){
  const p=state.profile;
  const f=(k,l,t='text',ph='',extra='')=>`<label class="f"><span>${l}</span><input data-p="${k}" type="${t}" value="${esc(p[k]||'')}" placeholder="${ph}" ${extra}></label>`;
  const list=(k,l,ph)=>`<label class="f"><span>${l}</span></label><div>${(p[k]||[]).map((x,i)=>`<span class="chip">${esc(x)}<button data-p18="${k}" data-p19="${i}" data-csp-onclick="59">✕</button></span>`).join('')||'<span class="muted small">אין</span>'}</div>
   <div class="row" style="margin-top:6px"><input id="add_${k}" placeholder="${ph}"><button class="btn sm sec" data-p20="${k}" data-csp-onclick="60">הוספה</button></div>`;
  let h=`<div class="card"><h2>פרטים אישיים</h2>
  ${f('fullName','שם מלא')}
  <div class="grid2">${f('dob','תאריך לידה','date')}
  <label class="f"><span>סוג דם</span><select data-p="blood">${BLOOD.map(b=>`<option ${b===(p.blood||'')?'selected':''}>${b}</option>`).join('')}</select></label>
  ${f('height','גובה (ס״מ)','number')}${f('weight','משקל (ק״ג)','number')}</div>
  </div>
  <div class="card"><h2>רגישויות ומצב רפואי</h2>
  ${list('allergies','אלרגיות (לתרופות, מזון ועוד)','למשל: פניצילין')}
  ${list('conditions','מחלות / מצבים כרוניים','למשל: יתר לחץ דם')}
  <label class="f"><span>ניתוחים ואשפוזים</span><textarea data-p="history">${esc(p.history||'')}</textarea></label>
  <label class="f"><span>חיסונים</span><textarea data-p="vaccines" placeholder="למשל: שפעת 11/2026">${esc(p.vaccines||'')}</textarea></label>
  </div>
  <div class="card"><h2>גורמים מטפלים</h2>
  <div class="grid2">${f('hmo','קופת חולים')}${f('familyDoc','רופא משפחה')}</div>
  ${f('docPhone','טלפון המרפאה','tel','','dir="ltr"')}
  ${f('pharmacy','בית מרקחת קבוע')}
  </div>
  <div class="card"><h2>איש קשר לחירום</h2>
  <div class="grid2">${f('emName','שם')}${f('emRel','קרבה')}</div>${f('emPhone','טלפון','tel','','dir="ltr"')}
  <label class="f"><span>הערות נוספות</span><textarea data-p="notes">${esc(p.notes||'')}</textarea></label>
  </div>
  ${sharingCard()}
  <div class="card"><h2>הדפסה וגיבוי</h2>
  <div class="row wrap" style="gap:8px">
   <button class="btn sec" data-csp-onclick="61">🖨️ סיכום רפואי להדפסה / PDF</button>
   <button class="btn sec" data-csp-onclick="62">⬇️ גיבוי לקובץ</button>
   <label class="btn sec" style="display:inline-block">⬆️ שחזור מגיבוי<input type="file" accept=".json" class="hidden" data-csp-onchange="63"></label>
  </div></div>
  <div class="card"><div class="row between"><span class="muted small">מחובר: <span dir="ltr">${esc(user.email||'')}</span> · גרסה ${APP_VER}</span><button class="btn sm bad" data-csp-onclick="9">התנתקות</button></div></div>`;
  $('#main').innerHTML=h;
  document.querySelectorAll('[data-p]').forEach(el=>el.addEventListener('change',()=>{state.profile[el.dataset.p]=el.value;state.profile._t=Date.now();save()}));
  loadMembers();
}
function addList(k){const i=$('#add_'+k);const v=i.value.trim();if(!v)return;(state.profile[k]=state.profile[k]||[]).push(v);state.profile._t=Date.now();save();renderProfile()}
function rmList(k,i){state.profile[k].splice(i,1);state.profile._t=Date.now();save();renderProfile()}
function exportJson(){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(state,null,1)],{type:'application/json'}));a.download='medical-profile-'+dkey(new Date())+'.json';a.click()}
function importJson(inp){const f=inp.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{const d=JSON.parse(r.result);if(!d.meds||!d.profile)throw 0;
  if(!confirm('לשחזר מהגיבוי? המידע הנוכחי יוחלף.'))return;localStorage.setItem(LS()+'_backup_'+Date.now(),JSON.stringify(state));state=Object.assign(blank(),d);const T=Date.now();state.meds.forEach(m=>m.mt=T);state.profile._t=T;save();render();toast('שוחזר ✓')}catch(e){toast('קובץ לא תקין')}};r.readAsText(f)}
function printCard(){
  const p=state.profile,act=state.meds.filter(m=>m.active!==false);
  $('#printCard').innerHTML=`<h2>סיכום רפואי – ${esc(p.fullName||'')}</h2>
  <p>תאריך לידה: ${esc(p.dob||'—')} · סוג דם: ${esc(p.blood||'—')} · קופה: ${esc(p.hmo||'—')} · רופא משפחה: ${esc(p.familyDoc||'—')}</p>
  <p><b>אלרגיות:</b> ${esc((p.allergies||[]).join(', ')||'אין ידועות')}</p>
  <p><b>מחלות / מצבים:</b> ${esc((p.conditions||[]).join(', ')||'—')}</p>
  ${p.history?`<p><b>ניתוחים ואשפוזים:</b> ${esc(p.history)}</p>`:''}
  <h3>טיפול תרופתי נוכחי</h3><table><tr><th>תרופה</th><th>חוזק</th><th>נטילה</th><th>מטרה</th></tr>
  ${act.map(m=>`<tr><td>${esc(m.name)}${m.ingredient?` (${esc(m.ingredient)})`:''}</td><td>${esc(m.strength)}</td><td>${esc(scheduleText(m))}</td><td>${esc(m.purpose)}</td></tr>`).join('')}</table>
  <p><b>איש קשר לחירום:</b> ${esc(p.emName||'')} ${esc(p.emRel?'('+p.emRel+')':'')} ${esc(p.emPhone||'')}</p>
  <p style="font-size:9pt">הופק ב-${fmtDate(new Date())}</p>`;
  window.print();
}

init();
