/* Page script from the redesign's learning-hub/the-exponential-shift.html, kept verbatim.
   Runs once after the page has rendered (see HubScripts). */
/* eslint-disable */
export default function init() {

(function(){
/* Prices, links, offer and preview lessons live in assets/rewire-config.js */
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
REWIREArt.mount();
REWIRELinks();
REWIREPreview.mount(document.getElementById('previewMount'));
REWIRETrust.mount('m1');
REWIREHero.trailer('m1');
REWIREWires.hero();
REWIREPreview.bindCover();
REWIRERewires.mount('rewires','m1');
document.getElementById('pvLead').innerHTML=REWIRELead.form('m1-preview','m1','Out of time? Get the free lessons and the curriculum by email.','preview-pack');
document.querySelectorAll('[data-guarantee-long]').forEach(el=>{if(REWIRE.guarantee)el.textContent=REWIRE.guarantee.long});

/* ================= PLANS (module-specific wording; prices come from the config) ================= */
REWIREPlans.mount('m1',[
 {tier:"explore",for:"For leaders who want the full argument, at their own pace.",items:["All 42 video lessons","Case narratives and framework summaries","Certificate of completion","Lifetime access"]},
 {tier:"engage",rec:true,for:"For leaders who want to test the ideas against their own organisation.",lead:"Everything in Explore, plus",items:["Case dilemmas and reflection exercises","Downloadable frameworks and canvases","A short self-diagnostic for your organisation"]}
]);

/* ================= GAP INSTRUMENT ================= */
const svg=$('#gapChart'), yr=$('#years');
let rate=0.1;
const W=520,H=300,L=44,R=16,T=16,B=34;
function fmt(v){return v>=10?v.toFixed(0)+'×':v.toFixed(1)+'×'}
function draw(){
  const t=+yr.value, N=Math.max(t,4);
  const lin=k=>1+rate*k, cmp=k=>Math.pow(1+rate,k);
  const ymax=cmp(N)*1.08;
  const x=k=>L+(k/N)*(W-L-R), y=v=>H-B-((v-0)/(ymax))*(H-T-B);
  let g='';
  // grid + y ticks
  const step=niceStep(ymax/4);
  for(let v=0;v<=ymax+1e-9;v+=step){
    const yy=y(v);
    g+=`<line x1="${L}" x2="${W-R}" y1="${yy}" y2="${yy}" stroke="var(--line)" stroke-width="1"/>`;
    g+=`<text x="${L-8}" y="${yy+4}" text-anchor="end" fill="var(--mute)" font-family="IBM Plex Mono, monospace" font-size="10">${+v.toFixed(1)}×</text>`;
  }
  // x ticks
  const xs=N<=6?1:N<=12?2:5;
  for(let k=0;k<=N;k+=xs){
    g+=`<text x="${x(k)}" y="${H-12}" text-anchor="middle" fill="var(--mute)" font-family="IBM Plex Mono, monospace" font-size="10">Y${k}</text>`;
  }
  // paths
  let pl='',pc='',area=`M${x(0)},${y(0)} `;
  const steps=60;
  for(let i=0;i<=steps;i++){
    const k=t*i/steps;
    pl+=(i?'L':'M')+x(k).toFixed(1)+','+y(lin(k)).toFixed(1)+' ';
    pc+=(i?'L':'M')+x(k).toFixed(1)+','+y(cmp(k)).toFixed(1)+' ';
  }
  // gap fill between curves
  let gap='M'+x(0)+','+y(1)+' ';
  for(let i=0;i<=steps;i++){const k=t*i/steps;gap+='L'+x(k).toFixed(1)+','+y(cmp(k)).toFixed(1)+' ';}
  for(let i=steps;i>=0;i--){const k=t*i/steps;gap+='L'+x(k).toFixed(1)+','+y(lin(k)).toFixed(1)+' ';}
  g+=`<path d="${gap}Z" fill="var(--copper)" fill-opacity=".12" stroke="none"/>`;
  g+=`<path d="${pl}" fill="none" stroke="var(--steel)" stroke-width="2"/>`;
  g+=`<path d="${pc}" fill="none" stroke="var(--copper)" stroke-width="2.5"/>`;
  g+=`<line x1="${x(t)}" x2="${x(t)}" y1="${T}" y2="${H-B}" stroke="var(--paper)" stroke-opacity=".25" stroke-dasharray="3 4"/>`;
  g+=`<circle cx="${x(t)}" cy="${y(lin(t))}" r="4" fill="var(--steel)"/>`;
  g+=`<circle cx="${x(t)}" cy="${y(cmp(t))}" r="5" fill="var(--copper)"/>`;
  svg.innerHTML=g;
  const gp=Math.round((cmp(t)/lin(t)-1)*100);
  $('#ro-year').textContent=t;
  $('#ro-lin').textContent=fmt(lin(t));
  $('#ro-cmp').textContent=fmt(cmp(t));
  $('#ro-gap').textContent=`The gap at year ${t}: ${gp}%.`;
}
function niceStep(raw){const p=Math.pow(10,Math.floor(Math.log10(raw)));const n=raw/p;return (n<=1?1:n<=2?2:n<=5?5:10)*p}
yr.addEventListener('input',draw);
document.querySelectorAll('.seg button').forEach(b=>b.addEventListener('click',()=>{
  rate=+b.dataset.rate;
  document.querySelectorAll('.seg button').forEach(o=>o.setAttribute('aria-pressed',o===b));
  draw();
}));
draw();

/* ================= DIAGNOSTIC ================= */
const ROLES={cxo:"CXO / founder",exec:"Business executive",student:"Management student"};
const QS=[
 {q:"When AI arrives in your organisation, it usually comes as…",o:["A tool for one function","A programme run across functions","A redesign of how value is created"]},
 {q:"After your product or service is sold, it…",o:["Stays the same until the next release","Gets updated from time to time","Learns and improves from how it is used"]},
 {q:"Your strategy is set by…",o:["A multi-year plan reviewed annually","An annual plan with quarterly reviews","Continuous sensing and fast reallocation"]},
 {q:"Your partners and ecosystem are…",o:["Suppliers and channels","A handful of strategic partnerships","Part of the product and experience itself"]},
 {q:"Customer data in your organisation mainly…",o:["Sits in reports","Informs campaigns and decisions","Shapes the customer experience as it happens"]},
 {q:"Growing ten times bigger would mostly require…",o:["Roughly ten times the people and cost","Significantly more people and cost","More intelligence and a stronger network"]}
];
const RESULTS=[
 {max:4,name:"Wired for the last age",text:"Your organisation grows by adding resources. That model can be efficient, but it cannot compound. The good news is that the gap is visible once you know where to look.",focus:[["Section I","why the ground has already moved"],["Section II","the difference between linear and compounding growth"],["Section V","what an exponential enterprise looks like in numbers"]]},
 {max:8,name:"Partly rewired",text:"Parts of your organisation already learn and connect, but they are not yet designed to reinforce each other. This is where most enterprises sit, and where design decisions matter most.",focus:[["Section III","how hyperconvergence creates compounding business models"],["Section IV","the three pillars of the X-Framework"],["Section II","building structural advantages before they become obvious"]]},
 {max:12,name:"Wired for compounding",text:"Your organisation already behaves like a learning system in important ways. The opportunity is to make the compounding deliberate, so it scales across products, ecosystems and value.",focus:[["Section IV","X-tending Value and the evolving core"],["Section V","algorithmic operations and the X-Operating System"],["Modules 3–6","the capability programme, once you have the foundation"]]}
];
const CTA={cxo:"Bring this read to your next leadership offsite. Module 1 gives your team the shared language to discuss it.",exec:"Use this as the starting point for a sharper conversation with your leadership about where AI should change the business, not just the tools.",student:"This is exactly the lens interviewers and future employers will expect you to have. Module 1 gives you the vocabulary and the cases to back it up."};
let role='cxo', idx=0, ans=[];
const card=$('#diagCard');
function roleChips(){return `<div class="roles" role="group" aria-label="Your role">${Object.entries(ROLES).map(([k,v])=>`<button type="button" class="chip" data-role="${k}" aria-pressed="${k===role}">${v}</button>`).join('')}</div>`}
function renderQ(){
  const q=QS[idx];
  card.innerHTML=`${roleChips()}
   <div class="qprog"><span>Question ${idx+1} of ${QS.length}</span><span>${Math.round(idx/QS.length*100)}%</span></div>
   <div class="qbar"><b style="width:${idx/QS.length*100}%"></b></div>
   <p class="qtext">${esc(q.q)}</p>
   <div class="opts">${q.o.map((t,k)=>`<button type="button" class="opt" data-s="${k}"><span>${String.fromCharCode(65+k)}</span>${esc(t)}</button>`).join('')}</div>
   <div class="qnav">${idx?'<button type="button" class="link-btn" id="back">Back</button>':'<span></span>'}<span class="note">Choose the closest fit.</span></div>`;
}
function renderR(){
  const s=ans.reduce((a,b)=>a+b,0), r=RESULTS.find(x=>s<=x.max);
  card.innerHTML=`${roleChips()}
   <div class="result" style="display:grid;gap:16px">
    <p class="eyebrow">Your read</p>
    <div class="score"><b>${s}<span style="font-size:1.6rem;color:var(--mute)">/12</span></b><h3>${r.name}</h3></div>
    <div><div class="meter"><i style="left:calc(${s/12*100}% - 1px)"></i></div><div class="meter-l"><span>Old wiring</span><span>Rewiring</span><span>New wiring</span></div></div>
    <p style="color:var(--mute)">${r.text}</p>
    <div class="focus"><p class="eyebrow" style="color:var(--mute)">Where to focus in the module</p><ul>${r.focus.map(f=>`<li><b>${f[0]}:</b> ${f[1]}</li>`).join('')}</ul></div>
    <p>${CTA[role]}</p>
    ${REWIRELead.form('m1-diagnostic','m1','Email me this result and the three free lessons',r.name)}
    <div class="cta-row" style="margin-top:4px"><a class="btn btn-primary" href="#enrol">See plans <span class="arrow">→</span></a><button type="button" class="link-btn" id="again">Retake</button></div>
   </div>`;
}
function render(){idx<QS.length?renderQ():renderR()}
card.addEventListener('click',e=>{
  if(e.target.closest('form.lead'))return;
  const rb=e.target.closest('[data-role]'); if(rb){role=rb.dataset.role;render();return}
  const o=e.target.closest('.opt'); if(o){ans[idx]=+o.dataset.s;idx++;render();return}
  if(e.target.id==='back'){idx--;render();return}
  if(e.target.id==='again'){idx=0;ans=[];render();}
});
render();

/* ================= CURRICULUM ================= */
const SECTIONS=[
 {n:"I",t:"The ground has already moved",q:"What has actually changed, and how fast? The forces reshaping pace, scale and efficiency, and the exponential mindsets of the companies setting the pace.",l:[
  ["A1", "THE SIGNAL: Pace. Scale. Efficiency."],["A2", "THE INTELLIGENCE CURVE: The Strategic Inflection Point"],["A3", "THE AGENTS: Designing for the Intelligence That Has Arrived"],["A4", "THE DESIGN GAP: Why AI Isn't Reaching the P&L"],["A5", "DISRUPTOR, ENABLER, REINVENTOR: Three Species of Exponential Mindset"],["A6", "NVIDIA: Exponential by Design", 1]]},
 {n:"II",t:"Three Demands of the Exponential world that No Plan Was Built For",q:"If everyone has the same technology, what creates the advantage? The three demands the exponential world places on every organisation.",l:[
  ["A7", "THE THREE DEMANDS: What the Exponential World Asks of Leaders"],["A8", "DEMAND 1: Design for Compounding Growth from the Architecture Up"],["A9", "NUBANK: A Bank Built Without Branches", 1],["A10", "DEMAND 2: The Planning Horizon Has Collapsed"],["A11", "SHEIN VS ZARA: The Architecture of Speed", 1],["A12", "DEMAND 3: A Winner-Takes-Most Economy — Which Side Are You On?"],["A13", "STRUCTURAL ADVANTAGE: Build It Before It Becomes Obvious"]]},
 {n:"III",t:"The Mechanics of Compounding",q:"How do compounding business models actually work? The design logic behind autonomous platforms and networks within networks.",l:[
  ["A14", "CONVERGING FORCES: How Exponential Business Models Form"],["A15", "AUTONOMOUS PLATFORMS: A Fundamentally Different Architecture of Business"],["A16", "SAMSUNG: A Glimpse of Autonomous Experiences", 1],["A17", "AUTONOMOUS ECOSYSTEMS: The New Economics of Scale"],["A18", "MICROSOFT: The Vision, Then and Now", 1],["A19", "CONVERGING NETWORKS: A Preview of the Hyper-Converged Economy"],["A20", "MULTIPLIER EFFECTS: How Compounding Is Engineered"]]},
 {n:"IV",t:"A First Look at the X-Framework",q:"What capabilities define exponential growth? The three pillars, each tested against real companies.",l:[
  ["A21", "THE X-FRAMEWORK: Three Capabilities That Separate Compounders from Growers"],["A22", "CHATGPT: The X-Framework in Action", 1],{"h": "Pillar 1: X-TREME REACH at the Point of Need Origination"},["A23", "COGNITIVE PRODUCTS & CHANNELS: the engine of X-treme Reach"],["A24", "AMAZON KINDLE: Reach at the Point of Need Origination", 1],["A25", "TESLA: The Economics of X-treme Reach", 1],["A26", "CHINA'S AI PIG FARMS: Intelligence as the Product", 1],["A27", "OCADO: Intelligence as the Engine, Not the Add-On", 1],{"h": "Pillar 2: X-TRACTING EMOTIONAL INFLUENCE in the Moment of Truth"},["A28", "X-TRACTING EMOTIONAL INFLUENCE: Winning the Moment of Truth"],["A29", "THE EMOTIONAL MULTIPLIER: Why Emotion Creates Scale"],["A30", "AMUL: Maximum Emotional Reach at Zero Marginal Cost", 1],{"h": "Pillar 3: X-TENDING VALUE at the Tipping Point"},["A31", "X-TENDING VALUE: Reinvent Before the Tipping Point"],["A32", "THE EVOLVING CORE: AirAsia, Amazon, Google, Microsoft", 1],["A33", "AMAZON: Three Pivots at Three Tipping Points", 1],["A34", "CHANGI AIRPORT: A Destination, Not a Departure", 1],["A35", "REFLECTION: Your Industry Through the X-Framework"]]},
 {n:"V",t:"The Verdict: Is Your Organisation Designed to Compound?",q:"What does an exponential enterprise look like in practice, and in numbers? Where the divide is opening, and the choice it leaves you with.",l:[
  ["A36", "THE ALGORITHMIC ENTERPRISE: The Logic of the X-Operating System"],["A37", "THE EXPONENTIAL ENTERPRISE: A Definition You Can Test"],["A38", "THE GREAT DIVIDE: What the McKinsey Data Says"],["A39", "JOHN DEERE: An Exponential Enterprise in Heavy Industry", 1],["A40", "NVIDIA BY THE NUMBERS: What Leverage Looks Like", 1],["A41", "EMIRATES VS AIRASIA: Linear and Exponential Design, Side by Side", 1],["A42", "THE CHOICE: Exponential Growth Is a Design Decision"]]}
];
const tabs=$('#tabs'), panel=$('#panel');
tabs.innerHTML=SECTIONS.map((s,k)=>`<button type="button" class="tab" role="tab" id="tab${k}" aria-selected="${k===0}" aria-controls="panel"><small>Section ${s.n} · ${s.l.filter(x=>!x.h).length} lessons</small><b>${esc(s.t)}</b></button>`).join('');
function showSec(k){
  const s=SECTIONS[k];
  tabs.querySelectorAll('.tab').forEach((b,j)=>b.setAttribute('aria-selected',j===k));
  panel.setAttribute('aria-labelledby','tab'+k);
  panel.innerHTML=`<p class="eyebrow">Section ${s.n}</p><h3 style="margin-top:10px">${esc(s.t)}</h3><p class="q">${esc(s.q)}</p>
   <ol class="lessons">${s.l.map(x=>x.h?`<li class="lessons__head" style="display:block;padding-top:18px;font-family:'IBM Plex Mono',monospace;font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:var(--copper,#C9A45C)">${esc(x.h)}</li>`:`<li><code>${x[0]}</code><span>${esc(x[1])}</span><span class="tags">${REWIREPreview.has(x[0])?`<button type="button" class="tag-pv" data-pv="${x[0]}">▶ Preview</button>`:''}${x[2]?'<span class="tag">Case</span>':''}</span></li>`).join('')}</ol>`;
}
tabs.addEventListener('click',e=>{const b=e.target.closest('.tab');if(b)showSec([...tabs.children].indexOf(b))});
panel.addEventListener('click',e=>{const b=e.target.closest('[data-pv]');if(b)REWIREPreview.open(b.dataset.pv)});
tabs.addEventListener('keydown',e=>{
  const cur=[...tabs.children].findIndex(b=>b.getAttribute('aria-selected')==='true');
  if(['ArrowDown','ArrowRight'].includes(e.key)){e.preventDefault();const n=(cur+1)%SECTIONS.length;showSec(n);tabs.children[n].focus()}
  if(['ArrowUp','ArrowLeft'].includes(e.key)){e.preventDefault();const n=(cur-1+SECTIONS.length)%SECTIONS.length;showSec(n);tabs.children[n].focus()}
});
showSec(0);

/* ================= PILLARS ================= */
const PILLARS=[
 {n:"PILLAR 01",h:'X-treme <span>Reach</span>',p:"Scaling access, distribution and influence far beyond what headcount or spend would predict.",m:"Cognitive products become the engine: offers that meet customers at the moment a need originates.",c:["Amazon Kindle","Tesla","China's AI pig farms","Ocado"]},
 {n:"PILLAR 02",h:'X-tracting <span>Emotional Influence</span>',p:"Creating trust, belonging and engagement at the moment of truth, at near-zero marginal cost.",m:"Emotion is the multiplier. The module shows how organisations design themselves to act in emotional moments at scale.",c:["Amul"]},
 {n:"PILLAR 03",h:'X-tending <span>Value</span>',p:"Continuously expanding the value an organisation creates, by evolving its core at each tipping point.",m:"The evolving core: how companies pivot from strength to strength instead of defending a single business.",c:["AirAsia","Amazon","Google","Microsoft","Changi Airport"]}
];
const pw=$('#pillars');
pw.innerHTML=PILLARS.map((p,k)=>`<button type="button" class="pillar" aria-expanded="false" aria-controls="pm${k}"><span class="n">${p.n}</span><h3>${p.h}</h3><p>${esc(p.p)}</p><div class="more" id="pm${k}" hidden><b>${esc(p.m)}</b><div class="cases">${p.c.map(c=>`<span>${esc(c)}</span>`).join('')}</div></div><span class="hint">Show the cases +</span></button>`).join('');
pw.addEventListener('click',e=>{
  const b=e.target.closest('.pillar'); if(!b)return;
  const open=b.getAttribute('aria-expanded')!=='true';
  b.setAttribute('aria-expanded',open); b.querySelector('.more').hidden=!open;
  b.querySelector('.hint').textContent=open?'Hide the cases −':'Show the cases +';
});

/* ================= NETWORK CANVAS ================= */
(function(){
  const c=$('#net'), x=c.getContext('2d'), S=640, cx=S/2, cy=S/2;
  const css=getComputedStyle(document.documentElement);
  const COP=css.getPropertyValue('--copper').trim()||'#E4A65A', ST=css.getPropertyValue('--steel').trim()||'#6F8FB3', LN=css.getPropertyValue('--line').trim()||'#24324F';
  const rings=[{r:70,n:5,s:.004},{r:160,n:9,s:-.0025},{r:250,n:14,s:.0015}];
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let t=0;
  function frame(){
    x.clearRect(0,0,S,S);
    const pts=rings.map((g,gi)=>Array.from({length:g.n},(_,k)=>{const a=k/g.n*Math.PI*2+t*g.s*60;return [cx+Math.cos(a)*g.r,cy+Math.sin(a)*g.r,gi]}));
    x.lineWidth=1;
    rings.forEach(g=>{x.strokeStyle=LN;x.beginPath();x.arc(cx,cy,g.r,0,Math.PI*2);x.stroke()});
    const all=pts.flat();
    for(let i=0;i<all.length;i++)for(let j=i+1;j<all.length;j++){
      const a=all[i],b=all[j],d=Math.hypot(a[0]-b[0],a[1]-b[1]);
      if(d<130){x.strokeStyle=COP;x.globalAlpha=(1-d/130)*.45;x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(b[0],b[1]);x.stroke()}
    }
    x.globalAlpha=1;
    pts[0].forEach(p=>{x.strokeStyle=COP;x.globalAlpha=.25;x.beginPath();x.moveTo(cx,cy);x.lineTo(p[0],p[1]);x.stroke()});
    x.globalAlpha=1;
    all.forEach(p=>{x.fillStyle=p[2]===0?COP:ST;x.beginPath();x.arc(p[0],p[1],p[2]===0?7:5,0,Math.PI*2);x.fill()});
    x.fillStyle=COP;x.beginPath();x.arc(cx,cy,12,0,Math.PI*2);x.fill();
    t++; if(!reduce) requestAnimationFrame(frame);
  }
  frame();
})();

/* ================= CASES ================= */
const CASES=[
 ["NVIDIA", "B2B", "A6 · A40", "Two lessons follow one company from mindset to metrics: how a chip maker designed itself into the centre of the AI economy."],
 ["OpenAI / ChatGPT", "Platform", "A22", "The X-Framework in action: reach, influence and value compounding inside a single product."],
 ["Microsoft", "B2B", "A18 · A32", "What changed when one of the world's largest software companies redesigned around intelligence."],
 ["Nubank", "B2C", "A9", "A bank built without branches, and why its architecture became its advantage."],
 ["Shein vs Zara", "B2C", "A11", "The architecture of speed: how a challenger out-designed the company that defined fast fashion."],
 ["Samsung", "B2C", "A16", "A glimpse of autonomous experiences."],
 ["Amazon Kindle", "B2C", "A24", "Reach at the point where a customer's need first appears."],
 ["Tesla", "B2C", "A25", "The economics of X-treme Reach."],
 ["China's AI pig farms", "B2B", "A26", "Intelligence as the product."],
 ["Ocado", "B2B", "A27", "Intelligence as the engine of the business, not an add-on to it."],
 ["Amul", "B2C", "A30", "Maximum emotional reach at zero marginal cost."],
 ["AirAsia", "B2C", "A32 · A41", "The evolving core, and linear against exponential design side by side with Emirates."],
 ["Amazon", "Platform", "A32 · A33", "Three pivots at three tipping points."],
 ["Google", "Platform", "A32", "The evolving core: extending value at each tipping point."],
 ["Changi Airport", "B2C", "A34", "A destination, not a departure."],
 ["John Deere", "B2B", "A39", "An exponential enterprise in heavy industry."],
 ["Emirates vs AirAsia", "B2C", "A41", "Linear and exponential design, side by side."]
];
const grid=$('#caseGrid');
function showCases(f){
  grid.innerHTML=CASES.filter(c=>f==='All'||c[1]===f).map(c=>`<article class="case"><header><h3>${esc(c[0])}</h3><span class="sec">${c[1]==='B2B'?'B2B · Industrial':c[1]}</span></header><p>${esc(c[3])}</p><footer>Lessons ${c[2]}</footer></article>`).join('');
}
$('#filters').addEventListener('click',e=>{const b=e.target.closest('[data-f]');if(!b)return;
  $('#filters').querySelectorAll('[data-f]').forEach(o=>o.setAttribute('aria-pressed',o===b));showCases(b.dataset.f)});
showCases('All');

/* ================= JOURNEY RAIL + STICKY ================= */
const railLinks=[...document.querySelectorAll('.rail a')];
const io=new IntersectionObserver(es=>{es.forEach(en=>{if(en.isIntersecting){const st=en.target.dataset.stage;railLinks.forEach(a=>a.classList.toggle('on',a.dataset.for===st))}})},{rootMargin:'-45% 0px -50% 0px'});
document.querySelectorAll('section[data-stage]').forEach(s=>io.observe(s));
const sticky=$('#sticky'), hero=$('#top'), enrol=$('#enrol');
let atEnrol=false;
function upd(){const pastHero=window.scrollY>hero.offsetTop+hero.offsetHeight*0.85;const on=pastHero&&!atEnrol;sticky.classList.toggle('show',on);sticky.setAttribute('aria-hidden',!on);sticky.querySelectorAll('a').forEach(a=>a.tabIndex=on?0:-1)}
window.addEventListener('scroll',upd,{passive:true});
new IntersectionObserver(([e])=>{atEnrol=e.isIntersecting;upd()}).observe(enrol);
upd();
})();

}
