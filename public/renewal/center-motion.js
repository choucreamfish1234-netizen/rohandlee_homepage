(()=>{
 const hero=document.querySelector('.subhero');if(!hero)return;
 document.body.classList.add('center-motion');
 // Text-only legal columns stay readable in normal document flow.
 if(hero.classList.contains('text-only-hero'))return;
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const h1=hero.querySelector('h1');
 if(h1){const clone=h1.cloneNode(true);clone.querySelectorAll('br').forEach(br=>br.replaceWith(' '));const text=clone.textContent.trim();h1.setAttribute('aria-label',text);h1.textContent='';let i=0;for(const part of text.split(/(\s+)/)){const word=document.createElement('span');word.setAttribute('aria-hidden','true');if(/^\s+$/.test(part)){word.className='hero-space';word.textContent=part}else{word.className='hero-word';for(const c of Array.from(part)){const letter=document.createElement('span');letter.className='hero-letter';letter.style.setProperty('--i',i++);letter.textContent=c;word.append(letter)}}h1.append(word)}}
 const back=document.createElement('div');back.className='hero-backtype';back.setAttribute('aria-hidden','true');const path=location.pathname;back.textContent=path.includes('voice-phishing')?'RESPONSE':path.includes('crypto')?'PERSPECTIVE':path.includes('collection')?'RECOVERY':path.includes('defense')?'DEFENSE':'RESOLUTION';hero.append(back);
 const side=document.createElement('span');side.className='hero-side-caption';side.setAttribute('aria-hidden','true');side.textContent='ROH & LEE — PERSONAL COMMITMENT';hero.append(side);
 document.body.classList.add('motion-ready');
 const observed=[...document.querySelectorAll('.rich-heading,.situation-list li,.rich-copy article,.material-highlight,.work-steps li,.rich-faq details,.hub-center,.center-directory>h2,.related-centers a,.contact h2')];
 observed.forEach((el,i)=>{el.classList.add('motion-item');el.style.setProperty('--stagger',Math.min(i%3*65,130)+'ms')});
 document.querySelectorAll('.rich-heading h2,.contact h2,.center-directory>h2').forEach(el=>{const lines=el.innerHTML.split(/<br\s*\/?\s*>/i);el.innerHTML=lines.map((line,i)=>`<span class="title-line" style="--line:${i}"><span>${line}</span></span>`).join('');if(!el.classList.contains('motion-item')&&!el.closest('.motion-item'))el.classList.add('in-view')});
 if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in-view');observer.unobserve(e.target)}})},{threshold:.08,rootMargin:'0px 0px -25px 0px'});observed.forEach(el=>observer.observe(el))}else observed.forEach(el=>el.classList.add('in-view'));
 const local=document.querySelector('.section-nav'),sections=[...document.querySelectorAll('.rich-section[id]')],steps=[...document.querySelectorAll('.work-steps li')],list=document.querySelector('.work-steps');let ticking=false;
 function frame(){ticking=false;const y=scrollY;if(!reduce.matches){hero.style.setProperty('--hero-drift',Math.min(y*.1,60)+'px');hero.style.setProperty('--back-drift',Math.min(y*.09,90)+'px')}else{hero.style.setProperty('--hero-drift','0px');hero.style.setProperty('--back-drift','0px')}
  if(local){const top=sections.length?sections[0].getBoundingClientRect().top+y:hero.offsetHeight,contact=document.querySelector('#contact'),end=contact?contact.getBoundingClientRect().top+y:document.body.scrollHeight;const p=Math.max(0,Math.min(1,(y-top)/Math.max(1,end-top-innerHeight*.35)));local.style.setProperty('--read-progress',p*100+'%');let id=sections[0]?.id;for(const s of sections)if(s.getBoundingClientRect().top<innerHeight*.38)id=s.id;local.querySelectorAll('a').forEach(a=>{if(a.hash==='#'+id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})}
  if(list){const r=list.getBoundingClientRect();list.style.setProperty('--steps-progress',Math.max(0,Math.min(1,(innerHeight*.55-r.top)/Math.max(1,r.height)))+'');steps.forEach(el=>el.classList.toggle('current',el.getBoundingClientRect().top<innerHeight*.6))}
 }
 function request(){if(!ticking){ticking=true;requestAnimationFrame(frame)}}addEventListener('scroll',request,{passive:true});addEventListener('resize',request);reduce.addEventListener('change',()=>{if(reduce.matches)observed.forEach(el=>el.classList.add('in-view'));request()});if(reduce.matches)observed.forEach(el=>el.classList.add('in-view'));frame();
})();
