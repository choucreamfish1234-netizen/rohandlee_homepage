(()=>{const buttons=[...document.querySelectorAll('[data-case-filter]')],entries=[...document.querySelectorAll('[data-case-category]')],count=document.querySelector('.case-count');if(!buttons.length)return;const filter=(value)=>{let n=0;entries.forEach(el=>{el.hidden=value!=='all'&&el.dataset.caseCategory!==value;if(!el.hidden)n++});buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.caseFilter===value)));if(count)count.textContent=`${n}개의 사건 기록`};buttons.forEach(b=>b.addEventListener('click',()=>filter(b.dataset.caseFilter)));filter('all')})();

// Native horizontal scrolling keeps touch, keyboard and trackpad navigation responsive.
(()=>{
 function initBelts(){ document.querySelectorAll('.case-section:not(.case-archive) .case-grid').forEach((belt,index)=>{
  if(belt.dataset.beltInitialized)return;
  if(belt.querySelectorAll('.case-card').length<2)return;
  belt.dataset.beltInitialized='true';
  const guide=belt.closest('[data-case-collection="guides"]')!==null;
  belt.id ||= 'case-belt-'+index;
  belt.tabIndex=0;belt.setAttribute('role','region');belt.setAttribute('aria-label',guide?'판례·대응 가이드 가로 목록':'사건 기록 가로 목록');
  const controls=document.createElement('div');controls.className='case-belt-controls';
  const hint=document.createElement('span');hint.textContent=guide?'옆으로 넘겨 더 많은 가이드 보기':'옆으로 넘겨 더 많은 사례 보기';controls.append(hint);
  const prev=document.createElement('button'),next=document.createElement('button');
  for(const [button,label,text] of [[prev,guide?'이전 가이드':'이전 사건 기록','←'],[next,guide?'다음 가이드':'다음 사건 기록','→']]){
   button.type='button';button.setAttribute('aria-label',label);button.setAttribute('aria-controls',belt.id);button.textContent=text;controls.append(button);
  }
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const move=direction=>{const card=belt.querySelector('.case-card');const gap=parseFloat(getComputedStyle(belt).columnGap)||20;belt.scrollBy({left:direction*(card.getBoundingClientRect().width+gap),behavior:reduced.matches?'instant':'smooth'})};
  prev.addEventListener('click',()=>move(-1));next.addEventListener('click',()=>move(1));
  function update(){prev.disabled=belt.scrollLeft<=2;next.disabled=belt.scrollLeft+belt.clientWidth>=belt.scrollWidth-2}
  belt.addEventListener('scroll',update,{passive:true});
  if('ResizeObserver'in window)new ResizeObserver(update).observe(belt);else addEventListener('resize',update);
  belt.insertAdjacentElement('afterend',controls);update();
 }); }
 initBelts();
 const sections=[...document.querySelectorAll('[data-live-case-center]')];
 if(!sections.length)return;
 fetch('/api/cases',{credentials:'same-origin'}).then(r=>r.ok?r.json():Promise.reject()).then(data=>{
  const records=Array.isArray(data.cases)?data.cases:[];
  for(const section of sections){
   const path=section.dataset.liveCaseCenter;
   const cases=records.filter(c=>c.published===true&&typeof c.slug==='string'&&Array.isArray(c.center_categories)&&c.center_categories.includes(path));
   if(!cases.length)continue;
   const grid=section.querySelector('.case-grid');if(!grid)continue;
   for(const c of cases){
    const a=document.createElement('a');a.className='case-card';a.href='/cases/'+encodeURIComponent(c.slug);
    for(const [tag,cls,value] of [['span','eyebrow','실제 수행 사례 · '+(c.tag||'피해자 대리')],['h3','',c.title],['p','',c.summary],['strong','',c.badge],['span','case-read','사례 자세히 보기 ↗']]){
      const el=document.createElement(tag);if(cls)el.className=cls;el.textContent=String(value||'');a.append(el);
    }
    grid.append(a);
   }
   section.hidden=false;section.style.removeProperty('display');
   document.querySelectorAll('[data-live-case-nav]').forEach(n=>{n.hidden=false;n.style.removeProperty('display')});
  }
  initBelts();
 }).catch(()=>{});
})();
