window.__DOCS__ = {
  cert:{title:'Certificate of Incorporation',file:'assets/documents/cert.pdf'},
  tax:{title:'ZIMRA Tax Clearance',file:'assets/documents/tax.pdf'},
  ruwa:{title:'Ruwa Local Board Reference',file:'assets/documents/ruwa.pdf'},
  pfura:{title:'Pfura RDC Reference',file:'assets/documents/pfura.pdf'}
};

/* ---- Gallery data: edit captions / add photos here ---- */
const CATS = {building:'Building',renovation:'Renovation',paving:'Paving',walls:'Walls & roofing',commercial:'Commercial & infrastructure'};
const PROJECTS = [
  {f:'hall3',c:'building',t:'Community hall — completed',w:960,h:540},
  {f:'pave1',c:'paving',t:'Interlocking driveway paving',w:1536,h:2048},
  {f:'12a',c:'renovation',t:'Residence — refurbished exterior & garden',w:2048,h:1536},
  {f:'sites1',c:'commercial',t:'Multi-bay brick building — shell going up',w:2048,h:1536},
  {f:'5',c:'walls',t:'Precast boundary wall — complete',w:1020,h:765},
  {f:'kitchen1',c:'renovation',t:'Kitchen fit-out',w:2048,h:1536},
  {f:'stash2',c:'commercial',t:'Industrial plant steel structure',w:2048,h:1536},
  {f:'roofp1',c:'walls',t:'Re-roofed residence',w:1536,h:2048},
  {f:'13a',c:'renovation',t:'Repainted residence with green trim',w:2048,h:1536},
  {f:'9',c:'building',t:'Reinforced strip foundation',w:810,h:1080},
  {f:'sstation1',c:'commercial',t:'Service station buildings & forecourt',w:2048,h:1536},
  {f:'pavework1',c:'paving',t:'Paving in progress',w:765,h:1020},
  {f:'3',c:'renovation',t:'Office block — repainted with new paving',w:1536,h:2048},
  {f:'commercial1',c:'commercial',t:'Commercial lobby — polished tile floor',w:2048,h:1536},
  {f:'hallbefore2',c:'building',t:'Community hall — roof structure going on',w:1040,h:780},
  {f:'2a',c:'renovation',t:'Renovated home & courtyard',w:590,h:443},
  {f:'sitework1',c:'commercial',t:'Warehouse brickwork & steel roof frame',w:590,h:443},
  {f:'bath1',c:'renovation',t:'Bathroom finishing',w:2048,h:1536},
  {f:'before5',c:'walls',t:'Installing precast wall panels',w:1020,h:765},
  {f:'7',c:'building',t:'Concrete pour into formwork',w:810,h:1080},
  {f:'14',c:'renovation',t:'Staircase & atrium refurbishment',w:1536,h:2048},
  {f:'stash1',c:'commercial',t:'Civil works on a mining site',w:590,h:443},
  {f:'hallbefore3',c:'building',t:'Hall interior — plastered, ready for finishes',w:1080,h:607},
  {f:'8',c:'building',t:'Excavation & blinding concrete',w:1280,h:960},
  {f:'15a',c:'commercial',t:'Trench excavation beside conveyor',w:1536,h:2048},
  {f:'before3a',c:'renovation',t:'Scaffolding up for exterior repainting',w:443,h:590},
  {f:'6',c:'renovation',t:'Steel spiral staircase installation',w:960,h:1280},
  {f:'before5b',c:'walls',t:'Boundary wall — panels going up',w:1020,h:765},
  {f:'10a',c:'commercial',t:'Site preparation & levelling',w:1536,h:2048},
  {f:'11a',c:'commercial',t:'Drainage chamber works',w:1536,h:2048},
  {f:'1a',c:'renovation',t:'Window refurbishment works',w:765,h:1020},
  {f:'hall1',c:'building',t:'Completed hall building — exterior',w:540,h:960},
  {f:'before5c',c:'walls',t:'Site cleared for boundary wall',w:1020,h:765},
  {f:'hallbefore1',c:'building',t:'Hall building — brickwork complete',w:590,h:443}
];

(function(){
  const NOOP=document.createElement('div');
  const $ = (s,r=document)=>r.querySelector(s)||NOOP, $$=(s,r=document)=>[...r.querySelectorAll(s)]; /* missing elements resolve to a harmless stub so one script serves every page */

  /* header, progress, back-to-top */
  const tbar=$('.topbar'), header=$('#header'), prog=$('#progress'), topBtn=$('#topBtn');
  function onScroll(){
    const y=window.scrollY, h=document.documentElement.scrollHeight-innerHeight;
    header.classList.toggle('scrolled',y>(tbar.offsetHeight||0)+4);
    prog.style.width=(h>0?y/h*100:0)+'%';
    topBtn.classList.toggle('show',y>700);
  }
  addEventListener('scroll',onScroll,{passive:true}); onScroll();
  topBtn.addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));
  $('#yr').textContent=new Date().getFullYear();

  /* mobile menu */
  const burger=$('#burger'), menu=$('#mobileMenu');
  function setMenu(o){menu.classList.toggle('open',o);menu.setAttribute('aria-hidden',!o);burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'Close menu':'Open menu');document.body.style.overflow=o?'hidden':''}
  matchMedia('(min-width:1061px)').addEventListener('change',e=>{if(e.matches)setMenu(false)});
  burger.addEventListener('click',()=>setMenu(!menu.classList.contains('open')));
  $('#mmClose').addEventListener('click',()=>{setMenu(false);burger.focus()});$('#mmBackdrop').addEventListener('click',()=>setMenu(false));
  $$('a',menu).forEach(a=>a.addEventListener('click',()=>setMenu(false)));

  /* reveal */
  if('IntersectionObserver' in window){
    const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1,rootMargin:'0px 0px -40px 0px'});
    $$('.reveal').forEach(el=>io.observe(el));
  } else $$('.reveal').forEach(el=>el.classList.add('in'));

  /* current page in nav */
  const here=location.pathname.split('/').pop()||'index.html';
  $$('nav.links a,.mobile-menu a:not(.btn)').forEach(a=>{if(a.getAttribute('href').split('#')[0]===here)a.setAttribute('aria-current','page')});

  /* compare slider */
  const range=$('#cmpRange'), top_=$('#cmpTop'), bar=$('#cmp .bar');
  function setCmp(v){top_.style.clipPath='inset(0 '+(100-v)+'% 0 0)';bar.style.left=v+'%'}
  range.addEventListener('input',e=>setCmp(e.target.value)); setCmp(50);

  /* gallery */
  const gal=$('#gallery'), fbox=$('#filters'), more=$('#gMore'), moreBtn=$('#gMoreBtn');
  let filter='all', shown=12, visible=[];
  const counts={all:PROJECTS.length};PROJECTS.forEach(p=>counts[p.c]=(counts[p.c]||0)+1);
  const fdefs=[['all','All'],...Object.entries(CATS)];
  fbox.innerHTML=fdefs.map(([k,l],i)=>`<button type="button" class="filter${i?'':' active'}" data-f="${k}" aria-pressed="${i?'false':'true'}">${l}<i>${counts[k]||0}</i></button>`).join('');
  function render(){
    visible=PROJECTS.filter(p=>filter==='all'||p.c===filter);
    gal.innerHTML=visible.slice(0,shown).map((p,i)=>`<button class="g-item" data-i="${i}" style="animation-delay:${(i%6)*60}ms" aria-label="Enlarge: ${p.t}"><img src="assets/${p.f}.jpg" alt="${p.t}" width="${p.w}" height="${p.h}" loading="lazy" decoding="async"><span class="cap"><small>${CATS[p.c]}</small>${p.t}</span></button>`).join('');
    more.hidden=shown>=visible.length;
  }
  fbox.addEventListener('click',e=>{const b=e.target.closest('.filter');if(!b)return;$$('.filter',fbox).forEach(x=>{x.classList.remove('active');x.setAttribute('aria-pressed','false')});b.classList.add('active');b.setAttribute('aria-pressed','true');filter=b.dataset.f;shown=12;render()});
  moreBtn.addEventListener('click',()=>{shown+=12;render()});
  render();

  /* lightbox */
  const lb=$('#lightbox'), lbImg=$('#lbImg'), lbCap=$('#lbCap');
  let cur=0, list=[];
  function show(i){cur=(i+list.length)%list.length;const p=list[cur];lbImg.src='assets/'+p.f+'.jpg';lbImg.alt=p.t;lbCap.innerHTML='<small>'+(p.c?CATS[p.c]:'')+'</small>'+p.t}
  let lastFocus=null;
  function openLb(l,i){lastFocus=document.activeElement;list=l;show(i);lb.classList.add('open');document.body.style.overflow='hidden';$('#lbClose').focus()}
  function closeLb(){lb.classList.remove('open');document.body.style.overflow='';if(lastFocus&&lastFocus.focus)lastFocus.focus()}
  gal.addEventListener('click',e=>{const b=e.target.closest('.g-item');if(b)openLb(visible,+b.dataset.i)});
  $('#lbClose').onclick=closeLb;$('#lbPrev').onclick=()=>show(cur-1);$('#lbNext').onclick=()=>show(cur+1);
  lb.addEventListener('click',e=>{if(e.target===lb)closeLb()});
  let sx=0;lb.addEventListener('touchstart',e=>sx=e.touches[0].clientX,{passive:true});
  lb.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>50)show(cur+(d<0?1:-1))});
  $('#flyerBtn').addEventListener('click',()=>openLb([{f:'4',c:'',t:'Mbewe Construction — company flyer'}],0));
  function trap(e,box){
    if(e.key!=='Tab')return;
    const f=$$('button,a[href],iframe,input',box).filter(x=>x.offsetParent!==null);
    if(!f.length)return;
    const a=f[0],z=f[f.length-1];
    if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}
    else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}
  }
  addEventListener('keydown',e=>{
    if(lb.classList.contains('open')){if(e.key==='Escape')closeLb();if(e.key==='ArrowRight')show(cur+1);if(e.key==='ArrowLeft')show(cur-1);trap(e,lb)}
    else if(dv.classList.contains('open')){if(e.key==='Escape')closeDv();trap(e,dv)}
    else if(menu.classList.contains('open')&&e.key==='Escape'){setMenu(false);burger.focus()}
  });
  lbImg.addEventListener('error',()=>{lbCap.innerHTML='<small>Image unavailable</small>Sorry, this photo could not be loaded.'});

  /* documents */
  const dv=$('#docViewer'), dvFrame=$('#dvFrame');
  let dvFocus=null;
  function closeDv(){dv.classList.remove('open');dvFrame.src='about:blank';document.body.style.overflow='';if(dvFocus&&dvFocus.focus)dvFocus.focus()}
  $$('[data-doc]').forEach(b=>b.addEventListener('click',()=>{
    const d=window.__DOCS__[b.dataset.doc];if(!d)return;
    dvFocus=b;$('#dvTitle').textContent=d.title;$('#dvOpen').href=d.file;dvFrame.src=d.file;dv.classList.add('open');document.body.style.overflow='hidden';$('#dvClose').focus();
  }));
  $('#dvClose').onclick=closeDv;dv.addEventListener('click',e=>{if(e.target===dv)closeDv()});

  /* testimonials */
  if($('#track')){
  const track=$('#track'), cards=$$('.t-card',track), dots=$('#dots');
  dots.innerHTML=cards.map((_,i)=>`<button aria-label="Testimonial ${i+1}" data-i="${i}"></button>`).join('');
  const dotEls=$$('button',dots);
  function activeIdx(){if(track.scrollLeft+track.clientWidth>=track.scrollWidth-4)return cards.length-1;const c=track.scrollLeft+parseFloat(getComputedStyle(track).paddingLeft);let b=0,bd=1e9;cards.forEach((el,i)=>{const d=Math.abs(el.offsetLeft-c);if(d<bd){bd=d;b=i}});return b}
  function upd(){const a=activeIdx();dotEls.forEach((d,i)=>d.classList.toggle('active',i===a))}
  function go(i){i=Math.max(0,Math.min(cards.length-1,i));track.scrollTo({left:cards[i].offsetLeft-parseFloat(getComputedStyle(track).paddingLeft),behavior:'smooth'})}
  track.addEventListener('scroll',()=>requestAnimationFrame(upd),{passive:true});upd();
  track.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();go(activeIdx()+1)}else if(e.key==='ArrowLeft'){e.preventDefault();go(activeIdx()-1)}});
  $('#tPrev').onclick=()=>go(activeIdx()-1);$('#tNext').onclick=()=>go(activeIdx()+1);
  dots.addEventListener('click',e=>{const b=e.target.closest('button');if(b)go(+b.dataset.i)});
  }

  /* FAQ */
  $$('.faq-item').forEach(it=>{
    const q=$('.faq-q',it),a=$('.faq-a',it);
    if(it.classList.contains('open'))a.style.maxHeight=a.scrollHeight+'px';
    q.addEventListener('click',()=>{
      const o=it.classList.toggle('open');q.setAttribute('aria-expanded',o);a.style.maxHeight=o?a.scrollHeight+'px':0;
    });
  });

  addEventListener('resize',()=>$$('.faq-item.open .faq-a').forEach(a=>a.style.maxHeight=a.scrollHeight+'px'),{passive:true});

  /* quote form → WhatsApp / email (no server needed) */
  const form=$('#quoteForm');
  const PHONE=/^[+()\d][\d\s().+\-]{6,24}$/, MAIL=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  function flag(n,bad){const el=form.elements[n],w=el.closest('.field');w.classList.toggle('err',bad);el.setAttribute('aria-invalid',bad);return bad}
  form.addEventListener('submit',e=>{
    e.preventDefault();
    const via=(e.submitter&&e.submitter.dataset.via)||'wa';
    const f=n=>form.elements[n].value.trim();
    const bad=[flag('name',!f('name')),flag('phone',!PHONE.test(f('phone'))),flag('email',!!f('email')&&!MAIL.test(f('email'))),flag('msg',f('msg').length<5)];
    if(bad.some(Boolean)){form.querySelector('.err input,.err textarea').focus();return}
    const body=`Hello Mbewe Construction,\n\nI'd like a quote.\n\nName: ${f('name')}\nPhone: ${f('phone')}\nEmail: ${f('email')||'-'}\nLocation: ${f('loc')||'-'}\nService: ${form.elements.service.value}\n\nProject details:\n${f('msg')}`;
    if(via==='wa'){const w=window.open('https://wa.me/263785832022?text='+encodeURIComponent(body),'_blank','noopener');if(!w)location.href='https://wa.me/263785832022?text='+encodeURIComponent(body)}
    else location.href='mailto:mbeweconstructionhre@gmail.com?subject='+encodeURIComponent('Quote request — '+form.elements.service.value)+'&body='+encodeURIComponent(body);
    $('#formWrap').style.display='none';const ok=$('#formOk');ok.classList.add('show');ok.focus();
  });
  $('#formReset').onclick=()=>{form.reset();$('#formWrap').style.display='';$('#formOk').classList.remove('show');form.elements.name.focus()};
  $$('.field input,.field textarea',form).forEach(i=>i.addEventListener('input',()=>{i.closest('.field').classList.remove('err');i.removeAttribute('aria-invalid')}));

  /* pause video when off-screen */
  const vid=$('.video-card video');
  if(vid&&'IntersectionObserver' in window){new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting&&!vid.paused)vid.pause()}),{threshold:.2}).observe(vid)}
})();
