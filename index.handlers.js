// Event handlers that used to be written inside the HTML (on...="..."), moved here so the page can forbid inline code.
// Static ones are bound by data-csp-h; ones in HTML that scripts build later are bound by their exact code text (table T).
(function(){
var H = [
  function(event){ openProfiles() },
];
var T = [
  function(event){ enableRem() },
  function(event){ setNudge(this.checked) },
  function(event){ testRem() },
  function(event){ disableRem() },
  function(event){ closeSheet();openProfile(this.dataset.p0) },
  function(event){ newProfile() },
  function(event){ joinCode($('#joinCodeIn').value) },
  function(event){ newProfile('#obName') },
  function(event){ joinCode($('#obCode').value) },
  function(event){ sb.auth.signOut({scope:'local'}) },
  function(event){ removeMember(this.dataset.p1,this.dataset.p2) },
  function(event){ shareInvite() },
  function(event){ navigator.clipboard.writeText(INV);toast('הועתק ✓') },
  function(event){ renameProfile(this.value) },
  function(event){ makeInvite() },
  function(event){ openProfiles() },
  function(event){ deleteProfile() },
  function(event){ leaveProfile() },
  function(event){ tab='meds';render() },
  function(event){ askNotif() },
  function(event){ setMode('day') },
  function(event){ setMode('week') },
  function(event){ goDay(-1) },
  function(event){ goDay(1) },
  function(event){ goToday() },
  function(event){ toggleTaken(this.dataset.p3) },
  function(event){ markPeriod(this.dataset.p4,JSON.parse(this.dataset.p5)) },
  function(event){ takePrn(this.dataset.p6) },
  function(event){ goWeek(-1) },
  function(event){ goWeek(1) },
  function(event){ toggleTaken(this.dataset.p7) },
  function(event){ openDay(this.dataset.p8) },
  function(event){ openMedForm() },
  function(event){ openRefill(this.dataset.p9) },
  function(event){ openInfo(this.dataset.p10) },
  function(event){ openMedForm(this.dataset.p11) },
  function(event){ if(event.target===this)closeSheet() },
  function(event){ lookupIng() },
  function(event){ addPill() },
  function(event){ addIntake() },
  function(event){ saveMed(this.dataset.p12) },
  function(event){ delMed(this.dataset.p13) },
  function(event){ closeSheet() },
  function(event){ F.pills[+this.dataset.i].val=this.value===''?'':num(this.value);renderSched() },
  function(event){ renderSched() },
  function(event){ F.pills[+this.dataset.i].stock=this.value===''?'':num(this.value) },
  function(event){ rmPill(+this.dataset.i) },
  function(event){ getItems(this.dataset.path)[+this.dataset.j].n=num(this.value);updTot(this.dataset.path) },
  function(event){ getItems(this.dataset.path)[+this.dataset.j].p=this.value;updTot(this.dataset.path) },
  function(event){ getItems(this.dataset.path).splice(+this.dataset.j,1);renderSched() },
  function(event){ addItem(this.dataset.path) },
  function(event){ F.sched[+this.dataset.i].time=this.value;formSum() },
  function(event){ F.sched.splice(+this.dataset.i,1);renderSched() },
  function(event){ refUi(this.dataset.p14) },
  function(event){ $('#rAdd').value=JSON.parse(this.dataset.p15) },
  function(event){ doRefill(this.dataset.p16) },
  function(event){ icsFor(state.meds.find(x=>x.id===this.dataset.p17)) },
  function(event){ doTr(this,+this.dataset.i) },
  function(event){ runIx() },
  function(event){ rmList(this.dataset.p18,JSON.parse(this.dataset.p19)) },
  function(event){ addList(this.dataset.p20) },
  function(event){ printCard() },
  function(event){ exportJson() },
  function(event){ importJson(this) },
];
function wrap(el, f){ return function(e){ if(f.call(el, e) === false) e.preventDefault(); }; }
function bind(el){ (el.getAttribute("data-csp-h")||"").split(" ").forEach(function(p){ if(!p) return; var i=p.indexOf(":");
  el.addEventListener(p.slice(0,i), wrap(el, H[+p.slice(i+1)])); }); el.removeAttribute("data-csp-h"); }
function fix(el){ if(el.hasAttribute && el.hasAttribute("data-csp-h")) bind(el);
  for(var i = el.attributes ? el.attributes.length - 1 : -1; i >= 0; i--){ var a = el.attributes[i];
    if(a.name.slice(0,11) === "data-csp-on"){ var f = T[+a.value]; el.removeAttribute(a.name); if(f) el.addEventListener(a.name.slice(11), wrap(el, f)); } } }
function sweep(root){ fix(root); if(root.querySelectorAll) root.querySelectorAll("*").forEach(fix); }
new MutationObserver(function(ms){ ms.forEach(function(m){ m.addedNodes.forEach(function(n){ if(n.nodeType === 1) sweep(n); });
  if(m.type === "attributes" && m.target.nodeType === 1) fix(m.target); }); }).observe(document.documentElement, { childList: true, subtree: true });
if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", function(){ sweep(document.documentElement); }); else sweep(document.documentElement);
})();
