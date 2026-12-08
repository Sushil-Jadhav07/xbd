/* Page script from the redesign's learning-hub/hyper-convergence.html, kept verbatim.
   Runs once after the page has rendered (see HubScripts). */
/* eslint-disable */
export default function init() {

(function(){
/* Prices, links, offer and preview lessons live in assets/rewire-config.js */
const R=window.REWIRE;
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
REWIREArt.mount();
REWIRELinks();
REWIREPreview.mount(document.getElementById('previewMount'));
REWIRETrust.mount('m2');
REWIREHero.trailer('m2');
REWIREWires.hero();
REWIREPreview.bindCover();
REWIRERewires.mount('rewires','m2');
document.getElementById('pvLead').innerHTML=REWIRELead.form('m2-preview','m2','Out of time? Get the free lessons and the curriculum by email.','preview-pack');
document.querySelectorAll('[data-guarantee-long]').forEach(el=>{if(REWIRE.guarantee)el.textContent=REWIRE.guarantee.long});

/* ================= CONVERGENCE INSTRUMENT ================= */
(function(){
  const svg=$('#spheres'), r=$('#conv'), cx=260, cy=196, R=96;
  const S=[
    {name:"Consumer",c:"var(--steel)",a:-90},
    {name:"Product",c:"var(--copper)",a:30},
    {name:"Experience",c:"var(--sage)",a:150}
  ];
  const STAGES=[
    {max:33,name:"Connected",text:"Consumer, product and experience are linked by data, but each is still designed and managed on its own. Information moves between them; value does not compound."},
    {max:66,name:"Converging",text:"The three begin to share intelligence. The product learns from the consumer, and the experience adapts to both. Industry boundaries start to blur."},
    {max:100,name:"Wired for intelligence",text:"Consumer, product and experience act as one system. Every interaction makes the whole more valuable. This is where the X-Factor appears."}
  ];
  function draw(){
    const t=r.value/100, d=128-t*96;
    let g='<defs><filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="8"/></filter></defs>';
    S.forEach(s=>{
      const rad=s.a*Math.PI/180, x=cx+Math.cos(rad)*d, y=cy+Math.sin(rad)*d;
      g+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${R}" fill="${s.c}" fill-opacity=".13" stroke="${s.c}" stroke-width="1.5"/>`;
    });
    S.forEach(s=>{
      const rad=s.a*Math.PI/180, lx=cx+Math.cos(rad)*(d+R*.55), ly=cy+Math.sin(rad)*(d+R*.55)+4;
      g+=`<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" fill="${s.c}" font-family="IBM Plex Mono, monospace" font-size="12" letter-spacing="1.5">${s.name.toUpperCase()}</text>`;
    });
    const xo=Math.max(0,(t-.55)/.45);
    g+=`<circle cx="${cx}" cy="${cy}" r="${10+xo*26}" fill="var(--copper)" fill-opacity="${(xo*.55).toFixed(2)}" filter="url(#glow)"/>`;
    g+=`<text x="${cx}" y="${cy+18}" text-anchor="middle" fill="var(--paper)" fill-opacity="${xo.toFixed(2)}" font-family="Instrument Serif, Georgia, serif" font-size="${40+xo*18}">X</text>`;
    svg.innerHTML=g;
    const st=STAGES.find(s=>r.value<=s.max);
    $('#stageName').textContent=st.name;
    $('#stageText').innerHTML=`<b>${st.name}</b>${st.text}`;
  }
  r.addEventListener('input',draw);
  draw();
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
    let v=20; const target=60;
    const step=()=>{ if(r.dataset.touched) return; v+=0.6; r.value=Math.min(v,target); draw(); if(v<target) requestAnimationFrame(step); };
    r.addEventListener('pointerdown',()=>r.dataset.touched=1,{once:true});
    r.addEventListener('keydown',()=>r.dataset.touched=1,{once:true});
    setTimeout(()=>requestAnimationFrame(step),700);
  }
})();

/* ================= DIAGNOSTIC: the convergence gap ================= */
(function(){
  const QS=[
   {part:"you",dim:"Connect sphere",q:"How many of your devices, apps and services share what they know about you to anticipate what you need?",o:["Very few","Some of them","Most of them"]},
   {part:"you",dim:"Emotional sphere",q:"How many brands feel like they know you, rather than simply sell to you?",o:["None","One or two","Several"]},
   {part:"you",dim:"Economic sphere",q:"How often do you buy, subscribe or pay without a separate checkout step, in one tap or automatically?",o:["Rarely","Sometimes","Most of the time"]},
   {part:"org",dim:"Consumer",q:"Your organisation understands its customers mainly through…",o:["Periodic research and segments","Campaign and transaction data","Live signals from every interaction"]},
   {part:"org",dim:"Product",q:"After a customer buys, your product or service…",o:["Stays as it was sold","Gets occasional updates","Learns and adds new value over time"]},
   {part:"org",dim:"Experience",q:"Your customer experience is designed…",o:["Channel by channel","Across channels","Around the customer's moments, physical and digital"]}
  ];
  const FOCUS={
    Consumer:["Section 3","the hyper-converged consumer and its three spheres"],
    Product:["Section 4","the IVR Product Design Framework, with Google and Amazon"],
    Experience:["Section 5","immersive, moment-based and value-based experiences, with Amazon Go"]
  };
  let idx=0, ans=[];
  const card=$('#diagCard');
  function renderQ(){
    const q=QS[idx];
    card.innerHTML=`<div class="part"><span>Part ${q.part==='you'?'1':'2'} of 2:</span><b>${q.part==='you'?'You, as a consumer':'Your organisation'}</b><span>· ${esc(q.dim)}</span></div>
     <div class="qprog"><span>Question ${idx+1} of ${QS.length}</span><span>${Math.round(idx/QS.length*100)}%</span></div>
     <div class="qbar"><b style="width:${idx/QS.length*100}%"></b></div>
     <p class="qtext">${esc(q.q)}</p>
     <div class="opts">${q.o.map((t,k)=>`<button type="button" class="opt" data-s="${k}"><span>${String.fromCharCode(65+k)}</span>${esc(t)}</button>`).join('')}</div>
     <div class="qnav">${idx?'<button type="button" class="link-btn" id="back">Back</button>':'<span></span>'}<span class="note">Choose the closest fit.</span></div>`;
  }
  function renderR(){
    const you=ans.slice(0,3).reduce((a,b)=>a+b,0), org=ans.slice(3).reduce((a,b)=>a+b,0), gap=you-org;
    const weakest=["Consumer","Product","Experience"][[ans[3],ans[4],ans[5]].indexOf(Math.min(ans[3],ans[4],ans[5]))];
    let head,text;
    if(gap>=2){head="Your customers are ahead of you";text="Your life as a consumer is markedly more converged than the organisation you work in. Your customers are almost certainly living the same way. That gap is the opportunity, and the risk, this module is built around.";}
    else if(gap>=0){head="A gap worth closing";text="Your organisation keeps up with parts of the converged consumer's world, but not all of it. The module will show you which reframe matters most and how to design for it.";}
    else{head="Designed ahead of the curve";text="Your organisation is more converged than your own consumer habits. The module will help you make that advantage deliberate and connect it into the four networks that make growth compound.";}
    const f=FOCUS[weakest];
    card.innerHTML=`<div class="result" style="display:grid;gap:18px">
      <p class="eyebrow">Your convergence gap</p>
      <h3>${head}</h3>
      <div class="gap-bars">
        <div class="gb"><div class="gb-l"><span>You, as a consumer</span><b>${you}/6</b></div><div class="gb-t"><i style="width:${you/6*100}%;background:var(--steel)"></i></div></div>
        <div class="gb"><div class="gb-l"><span>Your organisation's design</span><b>${org}/6</b></div><div class="gb-t"><i style="width:${org/6*100}%;background:var(--copper)"></i></div></div>
      </div>
      <p style="color:var(--mute)">${text}</p>
      <div class="focus"><p class="eyebrow" style="color:var(--mute)">Where to focus in the module</p><ul>
        <li><b>${f[0]}:</b> ${f[1]}. Your organisation scored lowest on ${weakest.toLowerCase()}.</li>
        <li><b>Section 6:</b> the four networks that connect all three into one compounding system.</li></ul></div>
      ${REWIRELead.form('m2-diagnostic','m2','Email me this result and the three free lessons',head)}
      <div class="cta-row" style="margin-top:4px"><a class="btn btn-primary" href="#enrol">See plans <span class="arrow">→</span></a><button type="button" class="link-btn" id="again">Retake</button></div>
    </div>`;
  }
  function render(){idx<QS.length?renderQ():renderR()}
  card.addEventListener('click',e=>{
    if(e.target.closest('form.lead'))return;
    const o=e.target.closest('.opt'); if(o){ans[idx]=+o.dataset.s;idx++;render();return}
    if(e.target.id==='back'){idx--;render();return}
    if(e.target.id==='again'){idx=0;ans=[];render();}
  });
  render();
})();

/* ================= REFRAMES ================= */
(function(){
  const RF=[
   {k:"consumer",label:"Rewire 1",name:"The consumer",tone:"var(--steel)",
    old:"A segment you target with campaigns.",
    nw:"A person living across connected, emotional and economic spheres at once.",
    dh:"The hyper-converged consumer: three dimensions",
    dims:[["Dimension 1","The Connect Sphere","How the consumer lives across devices, platforms and networks."],
          ["Dimension 2","The Emotional Sphere","Where trust, identity and belonging shape choices."],
          ["Dimension 3","The Economic Sphere","How value, payment and exchange now flow."]],
    cases:["Samsung"], sec:"Sections 2 and 3"},
   {k:"product",label:"Rewire 2",name:"The product",tone:"var(--copper)",
    old:"A finished thing, complete at the point of sale.",
    nw:"An ever-evolving product that keeps adding value and crosses industry boundaries.",
    dh:"The IVR Product Design Framework", stack:true,
    dims:[["Layer 1","Core Identifier","What makes the product recognisably itself."],
          ["Layer 2","Value Activity Creators","The activities that keep creating value for the user after purchase."],
          ["Layer 3","Revenue Generators","Where the converged product earns, often in new ways."]],
    cases:["Rabbit R1","Google","Amazon"], sec:"Sections 2 and 4"},
   {k:"experience",label:"Rewire 3",name:"The experience",tone:"var(--sage)",
    old:"A journey designed channel by channel.",
    nw:"A fusion of physical and digital, designed around the customer's moments.",
    dh:"Three dimensions of experience",
    dims:[["Dimension 1","Immersive","When digital enters physical reality."],
          ["Dimension 2","Moment-based","The instant economy, where relevance is measured in seconds."],
          ["Dimension 3","Value-based","The deepest level of loyalty."]],
    cases:["Amazon Go"], sec:"Sections 2 and 5"}
  ];
  const tabs=$('#rfTabs'), panel=$('#rfPanel');
  tabs.innerHTML=RF.map((r,i)=>`<button type="button" class="rf-tab" role="tab" id="rft${i}" aria-selected="${i===0}" aria-controls="rfPanel" style="--tone:${r.tone}"><small>${r.label}</small><b>${r.name}</b></button>`).join('');
  function show(i){
    const r=RF[i];
    tabs.querySelectorAll('.rf-tab').forEach((b,j)=>b.setAttribute('aria-selected',j===i));
    panel.setAttribute('aria-labelledby','rft'+i);
    panel.style.setProperty('--tone',r.tone);
    panel.innerHTML=`<div class="shift">
        <div class="old"><span class="lab">Old wiring</span><p>${esc(r.old)}</p></div>
        <span class="to" aria-hidden="true">→</span>
        <div class="new"><span class="lab">New wiring</span><p>${esc(r.nw)}</p></div>
      </div>
      <div class="dims-head"><h3>${esc(r.dh)}</h3><span class="note">${r.sec}</span></div>
      <div class="dims${r.stack?' stack':''}">${r.dims.map(d=>`<div class="dim"><span class="n">${d[0]}</span><b>${esc(d[1])}</b><p>${esc(d[2])}</p></div>`).join('')}</div>
      <div class="rf-cases"><em>Cases</em>${r.cases.map(c=>`<span>${esc(c)}</span>`).join('')}</div>`;
  }
  tabs.addEventListener('click',e=>{const b=e.target.closest('.rf-tab');if(b)show([...tabs.children].indexOf(b))});
  tabs.addEventListener('keydown',e=>{
    const cur=[...tabs.children].findIndex(b=>b.getAttribute('aria-selected')==='true');
    if(e.key==='ArrowRight'||e.key==='ArrowDown'){e.preventDefault();const n=(cur+1)%3;show(n);tabs.children[n].focus()}
    if(e.key==='ArrowLeft'||e.key==='ArrowUp'){e.preventDefault();const n=(cur+2)%3;show(n);tabs.children[n].focus()}
  });
  show(0);
})();

/* ================= FOUR NETWORKS CANVAS ================= */
(function(){
  const c=$('#net'), x=c.getContext('2d'), S=800, cx=S/2, cy=S/2;
  const css=getComputedStyle(document.documentElement);
  const COP=css.getPropertyValue('--copper').trim(), LN=css.getPropertyValue('--line').trim();
  const TONES=[css.getPropertyValue('--steel').trim(),COP,css.getPropertyValue('--sage').trim(),css.getPropertyValue('--paper').trim()];
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clusters=[0,1,2,3].map(k=>({a:k*Math.PI/2-Math.PI/4,tone:TONES[k],n:7}));
  let t=0;
  function frame(){
    x.clearRect(0,0,S,S);
    const orbit=230, cr=95;
    const pts=clusters.map((cl,ci)=>{
      const a=cl.a+t*0.0012, ccx=cx+Math.cos(a)*orbit, ccy=cy+Math.sin(a)*orbit;
      return {ccx,ccy,tone:cl.tone,nodes:Array.from({length:cl.n},(_,k)=>{const b=k/cl.n*Math.PI*2+t*(ci%2?-0.004:0.004);return [ccx+Math.cos(b)*cr,ccy+Math.sin(b)*cr]})};
    });
    x.lineWidth=1.2;
    // links between neighbouring clusters
    for(let i=0;i<4;i++){
      const A=pts[i],B=pts[(i+1)%4];
      A.nodes.forEach(p=>B.nodes.forEach(q=>{const d=Math.hypot(p[0]-q[0],p[1]-q[1]);if(d<170){x.strokeStyle=COP;x.globalAlpha=(1-d/170)*.5;x.beginPath();x.moveTo(p[0],p[1]);x.lineTo(q[0],q[1]);x.stroke()}}));
    }
    pts.forEach(P=>{
      x.globalAlpha=.5;x.strokeStyle=LN;x.beginPath();x.arc(P.ccx,P.ccy,95,0,Math.PI*2);x.stroke();
      P.nodes.forEach((p,i)=>P.nodes.forEach((q,j)=>{if(j>i){x.strokeStyle=P.tone;x.globalAlpha=.18;x.beginPath();x.moveTo(p[0],p[1]);x.lineTo(q[0],q[1]);x.stroke()}}));
      x.globalAlpha=.35;x.strokeStyle=COP;x.beginPath();x.moveTo(cx,cy);x.lineTo(P.ccx,P.ccy);x.stroke();
      x.globalAlpha=1;
      P.nodes.forEach(p=>{x.fillStyle=P.tone;x.beginPath();x.arc(p[0],p[1],6,0,Math.PI*2);x.fill()});
      x.fillStyle=P.tone;x.beginPath();x.arc(P.ccx,P.ccy,11,0,Math.PI*2);x.fill();
    });
    x.globalAlpha=1;x.fillStyle=COP;x.beginPath();x.arc(cx,cy,18,0,Math.PI*2);x.fill();
    t++; if(!reduce) requestAnimationFrame(frame);
  }
  frame();
})();

/* ================= CURRICULUM ================= */
(function(){
  const SEC=[
   {n:"1",t:"Understanding the hyper-converged economy",q:"What is hyper-convergence, and why is being connected no longer enough?",l:[["A1","The rise of hyper-convergence"],["A2","From connected to wired for intelligence"],["A3","Reframing \"connected\""]]},
   {n:"2",t:"The reframe: consumer, product, experience",q:"Three assumptions most organisations are built on, and what replaces each of them.",l:[["A4","Reframing the consumer"],["A5","Samsung: intelligent ecosystem architecture","c"],["A6","Reframing the product"],["A7","Rabbit R1: when AI becomes the agent","c"],["A8","Reframing the experience"],["A9","Pause and reflect","r"],["A10","The pre-frame: what you are about to see"],["A11","The distance between here and there"]]},
   {n:"3",t:"The hyper-converged consumer",q:"Inside the converged consumer's world, and the three spheres they live across.",l:[["A12","Strategic lens: inside the converged consumer's world"],["A13","Three dimensions of the hyper-converged consumer"],["A14","The fabric of convergence"],["A15","Dimension 1: the Connect Sphere"],["A16","Dimension 2: the Emotional Sphere"],["A17","Dimension 3: the Economic Sphere"],["A18","Reflection: how converged are you?","r"]]},
   {n:"4",t:"The hyper-converged product",q:"How products keep evolving after the sale, and the IVR Product Design Framework to design them.",l:[["A19","The ever-evolving product"],["A20","When products blur industry boundaries"],["A21","The IVR Product Design Framework"],["A22","Layer 1: the Core Identifier"],["A23","Layer 2: Value Activity Creators"],["A24","Layer 3: Revenue Generators"],["A25","Google: the framework in action","c"],["A26","Amazon: a different starting point, the same architecture","c"]]},
   {n:"5",t:"The hyper-converged experience",q:"Why the experience you designed for has already lost relevance, and the three dimensions that replace it.",l:[["A27","Section opener: the hyper-converged experience"],["A28","The experience you designed for has already lost relevance"],["A29","The form of experience design has already changed"],["A30","The fusion of the physical with the digital"],["A31","Three dimensions of experience"],["A32","Immersive experiences: when digital enters physical reality"],["A33","Moment-based experiences: the instant economy"],["A34","Value-based experiences: the deepest level of loyalty"],["A35","Amazon Go: value-based experiences in a physical store","c"]]},
   {n:"6",t:"The X-Factor: convergence and the four networks",q:"What happens when everything converges, and the architecture that makes growth compound.",l:[["A36","Section opener: the X-Factor"],["A37","What happens when everything converges"],["A38","The compounding consumer relationship"],["A39","The world the X-Factor creates"],["A40","Networks within networks: the X-Factor architecture"],["A41","The four networks: the architecture for exponential growth"]]}
  ];
  const tabs=$('#tabs'), panel=$('#panel');
  tabs.innerHTML=SEC.map((s,k)=>`<button type="button" class="tab" role="tab" id="tab${k}" aria-selected="${k===0}" aria-controls="panel"><small>Section ${s.n} · ${s.l.length} lessons</small><b>${esc(s.t)}</b></button>`).join('');
  function show(k){
    const s=SEC[k];
    tabs.querySelectorAll('.tab').forEach((b,j)=>b.setAttribute('aria-selected',j===k));
    panel.setAttribute('aria-labelledby','tab'+k);
    panel.innerHTML=`<p class="eyebrow">Section ${s.n}</p><h3 style="margin-top:10px">${esc(s.t)}</h3><p class="q">${esc(s.q)}</p>
     <ol class="lessons">${s.l.map(x=>`<li><code>${x[0]}</code><span>${esc(x[1])}</span><span class="tags">${REWIREPreview.has(x[0])?`<button type="button" class="tag-pv" data-pv="${x[0]}">▶ Preview</button>`:''}${x[2]==='c'?'<span class="tag">Case</span>':x[2]==='r'?'<span class="tag r">Reflect</span>':''}</span></li>`).join('')}</ol>`;
  }
  tabs.addEventListener('click',e=>{const b=e.target.closest('.tab');if(b)show([...tabs.children].indexOf(b))});
  panel.addEventListener('click',e=>{const b=e.target.closest('[data-pv]');if(b)REWIREPreview.open(b.dataset.pv)});
  tabs.addEventListener('keydown',e=>{
    const cur=[...tabs.children].findIndex(b=>b.getAttribute('aria-selected')==='true');
    if(['ArrowDown','ArrowRight'].includes(e.key)){e.preventDefault();const n=(cur+1)%SEC.length;show(n);tabs.children[n].focus()}
    if(['ArrowUp','ArrowLeft'].includes(e.key)){e.preventDefault();const n=(cur-1+SEC.length)%SEC.length;show(n);tabs.children[n].focus()}
  });
  show(0);
})();

/* ================= CASES ================= */
$('#caseGrid').innerHTML=[
 ["Samsung","Consumer","A5","Intelligent ecosystem architecture: how a device maker designs around the converged consumer rather than the single product."],
 ["Rabbit R1","Product","A7","An early, much-debated bet on AI as the agent. Read for what it reveals about where products are heading, and where the first attempts fell short."],
 ["Google","Product","A25","The IVR Product Design Framework in action."],
 ["Amazon","Product","A26","A different starting point from Google, the same underlying architecture."],
 ["Amazon Go","Experience","A35","Value-based experience in a physical store, where digital and physical fuse."]
].map(c=>`<article class="case"><header><h3>${esc(c[0])}</h3><span class="sec">${c[1]} reframe</span></header><p>${esc(c[3])}</p><footer>Lesson ${c[2]}</footer></article>`).join('');

/* ================= PLANS (module-specific wording; prices come from the config) ================= */
REWIREPlans.mount('m2',[
 {tier:"explore",for:"For leaders who want the full module, at their own pace.",items:["41 video lessons","5 company case studies","The IVR Product Design Framework","Guided reflection points","Certificate of completion"]},
 {tier:"engage",rec:true,for:"For leaders who want to test the frameworks against their own business.",lead:"Everything in Explore, plus",items:["Interactive exercises at every reflection point","Workbook and canvases for each framework","Learner community and discussion"]}
]);

/* ================= JOURNEY RAIL + STICKY ================= */
const railLinks=[...document.querySelectorAll('.rail a')];
const io=new IntersectionObserver(es=>{es.forEach(en=>{if(en.isIntersecting){const st=en.target.dataset.stage;railLinks.forEach(a=>a.classList.toggle('on',a.dataset.for===st))}})},{rootMargin:'-45% 0px -50% 0px'});
document.querySelectorAll('section[data-stage]').forEach(s=>io.observe(s));
const sticky=$('#sticky'), hero=$('#top'), enrol=$('#enrol');
let atEnrol=false;
function upd(){const past=window.scrollY>hero.offsetTop+hero.offsetHeight*0.85;const on=past&&!atEnrol;sticky.classList.toggle('show',on);sticky.setAttribute('aria-hidden',!on);sticky.querySelectorAll('a').forEach(a=>a.tabIndex=on?0:-1)}
window.addEventListener('scroll',upd,{passive:true});
new IntersectionObserver(([e])=>{atEnrol=e.isIntersecting;upd()}).observe(enrol);
upd();
})();

}
