(() => {
  'use strict';
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  document.querySelectorAll('[data-contact-subject]').forEach(link=>{
    link.addEventListener('click',()=>{
      const subject=document.getElementById('contact-subject');
      if(!subject)return;
      subject.value=link.dataset.contactSubject;
      document.getElementById('contact-email')?.focus({preventScroll:true});
    });
  });
  if(new URLSearchParams(location.search).get('subject')==='catering'){
    const subject=document.getElementById('contact-subject');
    if(subject&&!subject.value)subject.value='Catering & events';
  }
  // 2026-12-10: contact form → Fyno contact hub (emails jaye.mao). Same-site proxy first, hub direct second, email button last.
  const contactForm=document.getElementById('contact-form');
  if(contactForm&&window.fetch&&window.FormData){
    const status=document.getElementById('contact-form-status');
    const send=contactForm.querySelector('.contact-send');
    const say=(html,state)=>{status.innerHTML=html;status.dataset.state=state||'';};
    const post=async url=>{const r=await fetch(url,{method:'POST',body:new FormData(contactForm),headers:{Accept:'application/json'}});const d=await r.json();if(!r.ok||!d.success)throw new Error(d.error||r.status);};
    // Phones: the button sits a full screen below the status line, so bring the result into view.
    const showStatus=()=>{const {top,bottom}=status.getBoundingClientRect();if(top<header.getBoundingClientRect().bottom||bottom>innerHeight)goTo(contactForm);};
    contactForm.addEventListener('submit',async event=>{
      if(!contactForm.checkValidity())return;
      event.preventDefault();
      const subject=contactForm.querySelector('[name="_subject"]');
      let userSubject=subject.value;
      subject.value='Bao Noodle House website'+(userSubject?' — '+userSubject:'');
      send.disabled=true;say('Sending…','sending');
      try{
        try{await post('/api/contact/');}catch{await post('https://feast-contact.fynosolutions.xyz/submit/baonoodle');}
        contactForm.reset();userSubject='';say('Thank you! Your message is on its way. We’ll reply by email.','sent');
        showStatus();
      }catch{
        const f=new FormData(contactForm);
        const body=[...f].filter(([k])=>!k.startsWith('_')).map(([k,v])=>`${k}: ${v}`).join('\n');
        const mail=`mailto:jaye.mao@fynosolutions.com?subject=${encodeURIComponent(subject.value)}&body=${encodeURIComponent(body)}`;
        say(`Sorry, we couldn’t send that. <a href="${mail}">Send it by email</a> or call <a href="tel:+16468562496">646-856-2496</a>.`,'error');
        showStatus();
      }finally{subject.value=userSubject;send.disabled=false;}
    });
  }
  const contactArt=document.querySelector('.contact-art');
  if(contactArt){
    const toggle=contactArt.querySelector('.contact-animation-toggle');
    let paused=false,visible=true;
    const update=()=>contactArt.classList.toggle('is-paused',paused||!visible||document.hidden);
    toggle.addEventListener('click',()=>{
      paused=!paused;
      toggle.setAttribute('aria-pressed',String(paused));
      toggle.setAttribute('aria-label',paused?'Resume logo animation':'Pause logo animation');
      toggle.textContent=paused?'Resume animation':'Pause animation';
      update();
    });
    new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;update();}).observe(contactArt);
    document.addEventListener('visibilitychange',update);
  }
  const heroWords=[...document.querySelectorAll('.hero-word')];
  let glyphRun=0, glyphTimer;
  async function animateGlyphs(){
    const run=++glyphRun;clearInterval(glyphTimer);
    const strokes=[...document.querySelectorAll('.write-stroke')];
    strokes.forEach(p=>{p.getAnimations().forEach(a=>a.cancel());p.style.strokeDasharray='1';p.style.strokeDashoffset=reduce.matches?'0':'1';});
    heroWords.forEach(w=>w.classList.remove('is-lit','is-dim'));
    if(reduce.matches||!strokes.length)return;
    for(const word of heroWords){
      for(const stroke of word.querySelectorAll('.write-stroke')){
        if(run!==glyphRun)return;
        const anim=stroke.animate([{strokeDashoffset:1},{strokeDashoffset:0}],{duration:180,easing:'linear',fill:'forwards'});
        try{await anim.finished;}catch{return;}
        stroke.style.strokeDashoffset='0';anim.cancel();
      }
    }
    if(run!==glyphRun)return;
    let active=0;
    const light=()=>heroWords.forEach((word,i)=>{word.classList.toggle('is-lit',i===active);word.classList.toggle('is-dim',i!==active);});
    light();glyphTimer=setInterval(()=>{active=(active+1)%heroWords.length;light();},3000);
  }
  reduce.addEventListener('change',animateGlyphs);animateGlyphs();
  const desktop=matchMedia('(min-width:1000px) and (pointer:fine)');
  const hasGsap=!!(window.gsap&&window.ScrollTrigger);
  const header=document.querySelector('.site-header'),navButton=document.querySelector('.menu-toggle'),mobileNav=document.querySelector('.mobile-nav');
  const behindNav=[document.querySelector('main'),document.querySelector('.site-footer'),document.querySelector('.mobile-order')];
  let smooth=null,smoothTick=null;
  const initialHash=location.hash;
  let userNavigated=false;
  // Late font/media loading must not override a scroll the visitor has started.
  for(const event of ['wheel','touchstart','pointerdown','keydown'])addEventListener(event,()=>{userNavigated=true;},{once:true,passive:true});
  if(hasGsap)gsap.registerPlugin(ScrollTrigger);
  function setupSmooth(){
    if(smooth){gsap.ticker.remove(smoothTick);smooth.destroy();smooth=null;}
    if(!hasGsap||!window.Lenis||reduce.matches||!desktop.matches)return;
    smooth=new Lenis({duration:1.1,lerp:0,smoothWheel:true,syncTouch:false,autoRaf:false,prevent:el=>el.matches?.('.category-sidebar,.mobile-nav')});
    smooth.on('scroll',ScrollTrigger.update);smoothTick=time=>smooth?.raf(time*1000);
    gsap.ticker.add(smoothTick);gsap.ticker.lagSmoothing(0);
    if(document.body.matches('.nav-open,.delivery-open'))smooth.stop();
  }
  setupSmooth();desktop.addEventListener('change',setupSmooth);reduce.addEventListener('change',setupSmooth);
  function goTo(target,instant=false){
    const top=typeof target==='number'?target:target.getBoundingClientRect().top+scrollY-(parseFloat(getComputedStyle(target).scrollMarginTop)||0);
    if(smooth)smooth.scrollTo(top,{immediate:instant,force:true,
      duration:Math.min(2.2,Math.max(.8,Math.abs(top-scrollY)/4500)),
      easing:t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2});else window.scrollTo({top,behavior:instant||reduce.matches?'instant':'smooth'});
  }
  const updateHeader=()=>header.classList.toggle('scrolled',scrollY>40);
  addEventListener('scroll',updateHeader,{passive:true});updateHeader();
  function closeNav(restore=false){
    mobileNav.hidden=true;navButton.setAttribute('aria-expanded','false');navButton.setAttribute('aria-label','Open navigation');
    header.classList.remove('nav-active');document.body.classList.remove('nav-open');behindNav.forEach(el=>el.inert=false);smooth?.start();if(restore)navButton.focus();
  }
  navButton.addEventListener('click',()=>{
    if(navButton.getAttribute('aria-expanded')==='true'){closeNav(true);return;}
    mobileNav.hidden=false;navButton.setAttribute('aria-expanded','true');navButton.setAttribute('aria-label','Close navigation');
    header.classList.add('nav-active');document.body.classList.add('nav-open');behindNav.forEach(el=>el.inert=true);smooth?.stop();mobileNav.querySelector('a').focus();
  });
  document.addEventListener('keydown',e=>{
    if(mobileNav.hidden)return;if(e.key==='Escape'){closeNav(true);return;}
    if(e.key==='Tab'){const links=[navButton,...mobileNav.querySelectorAll('a')],index=links.indexOf(document.activeElement);
      if(e.shiftKey&&index<=0){e.preventDefault();links.at(-1).focus();}else if(!e.shiftKey&&(index===links.length-1||index<0)){e.preventDefault();links[0].focus();}}
  });
  mobileNav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>closeNav()));
  matchMedia('(min-width:768px)').addEventListener('change',e=>{if(e.matches)closeNav();});
  const deliveryDialog=document.querySelector('#delivery-dialog');
  let deliveryTrigger=null;
  document.addEventListener('click',e=>{
    const link=e.target.closest('[data-delivery]');
    if(!link||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
    if(!deliveryDialog?.showModal)return;
    e.preventDefault();deliveryTrigger=link;
    if(!mobileNav.hidden)closeNav();
    document.body.classList.add('delivery-open');smooth?.stop();deliveryDialog.showModal();
  });
  deliveryDialog.querySelector('.dialog-close').addEventListener('click',()=>deliveryDialog.close());
  deliveryDialog.addEventListener('click',e=>{
    if(e.target!==deliveryDialog)return;
    const rect=deliveryDialog.getBoundingClientRect();
    if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)deliveryDialog.close();
  });
  deliveryDialog.addEventListener('close',()=>{
    document.body.classList.remove('delivery-open');smooth?.start();
    (deliveryTrigger?.getClientRects().length?deliveryTrigger:navButton).focus({preventScroll:true});
  });
  // Only ordinary same-site page changes use the brief brand transition.
  const root=document.documentElement;
  let routePending=false,routeTimer=null;
  function resetTransition(){root.classList.remove('route-entering','route-leaving');routePending=false;clearTimeout(routeTimer);}
  requestAnimationFrame(()=>requestAnimationFrame(()=>root.classList.remove('route-entering')));
  addEventListener('pageshow',resetTransition);
  reduce.addEventListener('change',()=>{if(reduce.matches)root.classList.remove('route-entering','route-leaving');});
  document.addEventListener('click',e=>{
    const link=e.target.closest('a[href]');
    if(!link||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||link.target||link.hasAttribute('download'))return;
    const selection=window.getSelection();
    if(link.matches('.food-tile')&&selection&&!selection.isCollapsed&&link.contains(selection.anchorNode)&&link.contains(selection.focusNode)){
      e.preventDefault();return;
    }
    const url=new URL(link.href,location.href);
    if(url.origin!==location.origin)return;
    const samePage=url.pathname===location.pathname&&url.search===location.search;
    const homeTop=samePage&&url.pathname==='/'&&!url.hash;
    const target=samePage&&url.hash?document.getElementById(decodeURIComponent(url.hash.slice(1))):null;
    if(homeTop||target){
      e.preventDefault();userNavigated=true;resetTransition();
      const destination=url.pathname+url.search+url.hash;
      if(destination!==location.pathname+location.search+location.hash)history.pushState(null,'',destination);
      goTo(homeTop?0:target);
      if(link.classList.contains('skip-link')){target.setAttribute('tabindex','-1');target.focus({preventScroll:true});}
      return;
    }
    // Gallery is a homepage anchor, never a branded page transition.
    if(samePage||url.hash==='#gallery'||!['/','/menu/','/gallery/','/contact-us/'].includes(url.pathname)||reduce.matches)return;
    e.preventDefault();if(routePending)return;routePending=true;
    try{sessionStorage.setItem('bao-route-transition','1');}catch{}
    root.classList.add('route-leaving');
    routeTimer=setTimeout(()=>location.assign(url.href),240);
  });

  // The HTML poster stays visible until playback succeeds; reduced motion does not fetch video.
  const video=document.querySelector('#hero-video');
  if(video){
    const toggle=document.querySelector('#video-toggle'),status=document.querySelector('#video-status'),media=video.closest('.hero-media'),small=matchMedia('(max-width:767px)');
    let desiredPlay=!reduce.matches,visible=true,failed=false,request=0;video.muted=true;
    function setControl(playing){toggle.textContent=playing?'Pause video':'Play video';toggle.setAttribute('aria-label',`${playing?'Pause':'Play'} background video`);}
    function loadSource(){const src=small.matches?video.dataset.mobileSrc:video.dataset.desktopSrc;if(video.getAttribute('src')===src&&!failed)return;media.classList.remove('has-frame');video.src=src;failed=false;video.load();}
    async function sync(){
      const current=++request;
      if(!desiredPlay||!visible||document.hidden||document.body.matches('.nav-open,.delivery-open')){video.pause();setControl(false);return;}
      loadSource();
      try{await video.play();if(current!==request){if(!desiredPlay||!visible||document.hidden)video.pause();return;}setControl(true);}
      catch(error){if(current===request){setControl(false);if(error.name!=='AbortError'&&!failed)status.textContent='Video paused. Select Play video to start.';}}
    }
    video.addEventListener('playing',()=>{media.classList.add('has-frame');status.textContent='';setControl(true);});
    video.addEventListener('error',()=>{failed=true;media.classList.remove('has-frame');setControl(false);status.textContent='Video unavailable. Showing the video cover.';});
    toggle.hidden=false;setControl(false);toggle.addEventListener('click',()=>{desiredPlay=failed||video.paused;sync();});
    new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync();},{threshold:.05}).observe(document.querySelector('.hero'));
    document.addEventListener('visibilitychange',sync);new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:['class']});
    reduce.addEventListener('change',()=>{desiredPlay=!reduce.matches;if(reduce.matches)media.classList.remove('has-frame');sync();});
    small.addEventListener('change',()=>{if(video.hasAttribute('src')){loadSource();sync();}});sync();
  }

  const manualMedia=matchMedia('(max-width:999px), (pointer:coarse)');
  function addMediaControl(state,host,sync){
    const button=document.createElement('button');button.className='inline-video-toggle';button.type='button';
    button.textContent='Play video';button.setAttribute('aria-controls',state.video.id);
    host.append(button);state.control=button;
    const update=()=>{button.hidden=!(manualMedia.matches||reduce.matches);button.textContent=state.video.paused?'Play video':'Pause video';};
    button.addEventListener('click',()=>{state.userPlay=state.video.paused;sync(state);});
    state.video.addEventListener('playing',update);state.video.addEventListener('pause',update);
    state.video.addEventListener('error',()=>{state.userPlay=false;button.textContent='Retry video';});
    manualMedia.addEventListener('change',()=>{state.userPlay=false;update();sync(state);});
    reduce.addEventListener('change',update);update();
  }
  const cards=[...document.querySelectorAll('.feature-card')];
  function setCard(card,expanded){
    const name=card.querySelector('.card-back strong').textContent;card.setAttribute('aria-expanded',String(expanded));card.setAttribute('aria-label',`${name}: ${expanded?'hide':'show'} details`);
    card.querySelector('.card-front').setAttribute('aria-hidden',String(expanded));card.querySelector('.card-back').setAttribute('aria-hidden',String(!expanded));
    const description=card.querySelector('.card-description');description.id=`feature-description-${cards.indexOf(card)}`;
    if(expanded)card.setAttribute('aria-describedby',description.id);else card.removeAttribute('aria-describedby');
  }
  cards.forEach(card=>card.addEventListener('click',()=>{const open=card.getAttribute('aria-expanded')!=='true';cards.forEach(c=>setCard(c,c===card&&open));}));

  // Load each portrait clip only when its card is visible; hidden fronts stop decoding.
  if(cards.length){
    const states=cards.map(card=>({card,video:card.querySelector('video'),visible:false,request:0}));
    const allowed=state=>(!(manualMedia.matches||reduce.matches)||state.userPlay)&&state.visible&&!document.hidden&&!document.body.matches('.nav-open,.delivery-open')&&state.card.getAttribute('aria-expanded')!=='true';
    async function syncOne(state){
      const request=++state.request,{video}=state;
      if(!allowed(state)){video.pause();return;}
      if(!video.hasAttribute('src'))video.src=video.dataset.src;
      try{await video.play();if(request!==state.request&&!allowed(state))video.pause();}
      catch{ /* Autoplay may be blocked; the poster remains visible. */ }

    }
    const sync=()=>states.forEach(syncOne);
    const observer=new IntersectionObserver(entries=>{
      for(const entry of entries){const state=states.find(item=>item.card===entry.target);state.visible=entry.isIntersecting;syncOne(state);}
    },{threshold:.1});
    states.forEach(state=>{
      const {video,card}=state;video.muted=true;
      const wrap=document.createElement('div');wrap.className='feature-video-wrap';card.before(wrap);wrap.append(card);addMediaControl(state,wrap,syncOne);
      video.addEventListener('playing',()=>{video.parentElement.classList.add('has-frame');});
      video.addEventListener('error',()=>{video.parentElement.classList.remove('has-frame');});
      observer.observe(card);
      new MutationObserver(()=>syncOne(state)).observe(card,{attributes:true,attributeFilter:['aria-expanded']});
    });
    document.addEventListener('visibilitychange',sync);
    new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:['class']});
    reduce.addEventListener('change',sync);

  }

  // A single continuous speed controls hover, focus, scroll boosts and recovery.
  const strip=document.querySelector('.food-strip');
  if(strip){
    const track=strip.querySelector('.marquee-track'),viewport=strip.querySelector('.marquee-window');
    let loop=null,visible=false,speed=0,boost=0,lastY=scrollY,lastTime=performance.now();
    function rebuild(){
      const progress=loop?.progress()||0;loop?.kill();loop=null;
      if(!hasGsap){track.classList.remove('marquee-enhanced');track.style.transform='';return;}
      track.classList.add('marquee-enhanced');
      const distance=track.firstElementChild.getBoundingClientRect().width;
      loop=gsap.fromTo(track,{x:0},{x:-distance,duration:distance/54,ease:'none',repeat:-1}).progress(progress).timeScale(speed);
    }
    function tick(_time,delta){
      if(!loop)return;const dt=Math.min(delta/1000,.064),stopped=!visible||document.hidden;
      boost*=Math.exp(-dt/.55);const target=stopped?0:1+boost;
      speed+=(target-speed)*(1-Math.exp(-dt/(target<speed?.115:.15)));if(speed<.002&&stopped)speed=0;loop.timeScale(speed);
    }
    track.addEventListener('dragstart',e=>e.preventDefault());
    new IntersectionObserver(([entry])=>visible=entry.isIntersecting).observe(strip);
    const preload=new IntersectionObserver(([entry],observer)=>{if(entry.isIntersecting){track.querySelectorAll('img').forEach(img=>img.loading='eager');observer.disconnect();}},{rootMargin:'500px'});preload.observe(strip);
    addEventListener('scroll',()=>{const now=performance.now(),velocity=Math.abs(scrollY-lastY)/Math.max(now-lastTime,16);lastY=scrollY;lastTime=now;if(visible)boost=Math.min(1.35,Math.max(boost,velocity*.16));},{passive:true});
    if(hasGsap)gsap.ticker.add(tick);new ResizeObserver(rebuild).observe(track.firstElementChild);reduce.addEventListener('change',rebuild);rebuild();
  }

  const reviews=[...document.querySelectorAll('.review')];
  if(reviews.length){
    let index=0,timer=null,paused=reduce.matches,visible=false;
    const region=document.querySelector('.reviews'),pause=document.querySelector('#review-pause'),slides=document.querySelector('.review-slides');slides.classList.add('review-enhanced');
    reviews.forEach((review,i)=>{review.hidden=false;review.style.opacity=i===0?'1':'0';review.style.visibility=i===0?'visible':'hidden';review.setAttribute('aria-hidden',String(i!==0));});
    function show(next){
      const old=reviews[index];index=(next+reviews.length)%reviews.length;const incoming=reviews[index];
      reviews.forEach(review=>{
        const opacity=getComputedStyle(review).opacity;review.getAnimations().forEach(animation=>animation.cancel());review.setAttribute('aria-hidden',String(review!==incoming));
        if(review!==old&&review!==incoming){review.style.opacity='0';review.style.visibility='hidden';return;}
        const active=review===incoming;review.style.visibility='visible';review.style.opacity=active?'1':'0';
        if(reduce.matches){if(!active)review.style.visibility='hidden';return;}
        const animation=review.animate([{opacity},{opacity:active?1:0}],{duration:650,easing:'cubic-bezier(.22,.61,.36,1)'});
        animation.onfinish=()=>{if(review!==reviews[index])review.style.visibility='hidden';};
      });document.querySelector('#review-count').textContent=`${index+1} / ${reviews.length}`;
    }
    function schedule(){clearInterval(timer);timer=null;if(!paused&&!reduce.matches&&visible&&!document.hidden&&!region.matches(':hover')&&!region.contains(document.activeElement))timer=setInterval(()=>show(index+1),8000);}
    function userChange(delta){show(index+delta);paused=true;pause.textContent='Play';pause.setAttribute('aria-pressed','true');slides.setAttribute('aria-live','polite');schedule();}
    document.querySelector('#review-prev').addEventListener('click',()=>userChange(-1));document.querySelector('#review-next').addEventListener('click',()=>userChange(1));
    pause.addEventListener('click',()=>{paused=!paused;pause.textContent=paused?'Play':'Pause';pause.setAttribute('aria-pressed',String(paused));slides.setAttribute('aria-live',paused?'polite':'off');schedule();});
    for(const event of ['mouseenter','mouseleave','focusin'])region.addEventListener(event,schedule);
    region.addEventListener('focusout',()=>setTimeout(schedule,0));document.addEventListener('visibilitychange',schedule);
    new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule();}).observe(region);
    reduce.addEventListener('change',()=>{paused=reduce.matches;pause.textContent=paused?'Play':'Pause';pause.setAttribute('aria-pressed',String(paused));show(index);schedule();});
    if(paused){pause.textContent='Play';pause.setAttribute('aria-pressed','true');}
  }

  const galleryVideos=[...document.querySelectorAll('.home-gallery video')];
  if(galleryVideos.length){
    const states=galleryVideos.map(video=>({video,status:video.closest('figure').querySelector('.gallery-status'),visible:false,request:0}));
    const allowed=state=>state.visible&&(!(manualMedia.matches||reduce.matches)||state.userPlay)&&!document.hidden&&!document.body.matches('.nav-open,.delivery-open');
    async function sync(state){
      const request=++state.request,{video}=state;
      if(!allowed(state)){video.pause();return;}
      if(!video.hasAttribute('src'))video.src=video.dataset.src;
      try{await video.play();if(request!==state.request&&!allowed(state))video.pause();}
      catch{ /* Autoplay may be blocked; the original poster remains visible. */ }
    }
    const syncAll=()=>states.forEach(sync);
    const observer=new IntersectionObserver(entries=>{
      for(const entry of entries){const state=states.find(s=>s.video===entry.target);state.visible=entry.isIntersecting;sync(state);}
    },{threshold:.2});
    states.forEach(state=>{
      state.video.muted=true;
      addMediaControl(state,state.video.closest('figure'),sync);
      state.video.addEventListener('error',()=>{state.status.textContent='Video unavailable. Showing the video cover.';});
      observer.observe(state.video);
    });
    document.addEventListener('visibilitychange',syncAll);
    new MutationObserver(syncAll).observe(document.body,{attributes:true,attributeFilter:['class']});
    reduce.addEventListener('change',syncAll);
  }

  const categoryLinks=[...document.querySelectorAll('.category-sidebar a')];
  if(categoryLinks.length){
    const sections=categoryLinks.map(link=>document.getElementById(link.hash.slice(1)));let ticking=false;
    function highlight(){
      let current=sections[0];for(const section of sections)if(section.getBoundingClientRect().top<=(innerWidth<768?190:140))current=section;
      categoryLinks.forEach(link=>{if(link.hash===`#${current.id}`)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');});
      const active=categoryLinks.find(l=>l.hasAttribute('aria-current')),sidebar=document.querySelector('.category-sidebar');
      if(innerWidth<768&&active)sidebar.scrollTo({left:active.offsetLeft-sidebar.clientWidth/2+active.clientWidth/2,behavior:reduce.matches?'instant':'smooth'});ticking=false;
    }
    addEventListener('scroll',()=>{if(!ticking){requestAnimationFrame(highlight);ticking=true;}},{passive:true});highlight();
  }
  const followHash=()=>{if(location.hash){const target=document.getElementById(decodeURIComponent(location.hash.slice(1)));if(target)goTo(target,true);}else if(location.pathname==='/')goTo(0,true);};
  addEventListener('popstate',()=>{userNavigated=true;followHash();});
  const followInitialHash=()=>{if(initialHash&&!userNavigated&&location.hash===initialHash)followHash();};

  if(hasGsap){
    const mm=gsap.matchMedia();
    let heroEntrancePlayed=false;
    mm.add('(prefers-reduced-motion: no-preference)',()=>{
      const heroLines=[...document.querySelectorAll('#hero-heading > .hero-line')];
      const heroLetters=heroLines.flatMap(line=>[...line.children]);
      if(heroLines.length&&!heroEntrancePlayed){
        heroEntrancePlayed=true;
        const entrance=gsap.timeline({id:'hero-entrance'});
        entrance.set(heroLetters,{transformOrigin:'50% 75%',willChange:'transform'},0);
        // Each crest travels left to right, with a small phase offset between rows.
        heroLines.forEach((line,row)=>{
          const amplitude=parseFloat(getComputedStyle(line).fontSize)*.22;
          [...line.children].forEach((letter,index)=>{
            let at=index*.055+row*.1;
            for(const [height,rotation,duration] of [[-1,-8,.36],[.85,8,.46],[-.58,-5,.49],[.35,3,.52],[-.15,-1.5,.54],[0,0,.545]]){
              entrance.to(letter,{y:height*amplitude,rotation,skewX:rotation*.3,duration,ease:'sine.inOut'},at);
              at+=duration;
            }
          });
        });
        entrance.set(heroLetters,{clearProps:'transform,transformOrigin,willChange'},3.5);
      }
      for(const [selector,direction] of [['.story h2',-1],['.story-copy',1]]){
        const el=document.querySelector(selector);
        if(el)gsap.from(el,{id:direction<0?'story-title-entrance':'story-copy-entrance',x:()=>direction*Math.min(110,innerWidth*.055),opacity:0,duration:1.6,ease:'power2.out',clearProps:'transform,opacity',scrollTrigger:{trigger:el,start:'top 88%',once:true,invalidateOnRefresh:true}});
      }
      const reviewSlides=document.querySelector('.review-slides');
      // Move the container so the carousel keeps control of each quote's opacity.
      if(reviewSlides)gsap.from(reviewSlides,{id:'reviews-entrance',y:48,opacity:0,duration:1.4,ease:'power2.out',clearProps:'transform,opacity',scrollTrigger:{trigger:reviewSlides,start:'top 90%',once:true}});
      for(const el of document.querySelectorAll('.strip-control,.section-heading,.reviews>.eyebrow,.picks-heading,.contact-intro h2'))gsap.from(el,{y:32,opacity:0,duration:.85,ease:'power3.out',clearProps:'all',scrollTrigger:{trigger:el,start:'top 92%',once:true}});
      return ()=>gsap.set(heroLetters,{clearProps:'transform,transformOrigin,willChange'});
    });
    mm.add('(min-width:1000px) and (prefers-reduced-motion: no-preference)',()=>{
      if(document.querySelector('.hero-media'))gsap.fromTo('.hero-media',{yPercent:-5},{yPercent:5,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:.6}});
    });
    mm.add('(min-width:1000px) and (min-height:850px) and (prefers-reduced-motion: no-preference)',()=>{
      const cleanups=[];
      if(cards.length){
        const timeline=gsap.timeline({scrollTrigger:{trigger:'.feature-section',pin:'.feature-inner',start:'top top',end:()=>`+=${innerHeight*2.2}`,scrub:.65,anticipatePin:1,invalidateOnRefresh:true}});
        cards.forEach((card,i)=>timeline.from(card,{x:()=>innerWidth*[-.14,0,.14][i],y:()=>innerHeight*[.95,1.04,.95][i],rotation:[-18,3,18][i],opacity:0,scale:.83,duration:1.35,ease:'power2.out'},.12+i*.48));
        timeline.to({hold:0},{hold:1,duration:.28});
        const reveal=()=>{const trigger=timeline.scrollTrigger;if(trigger.progress<.99){goTo(trigger.end-1,true);timeline.progress(1);}};
        cards.forEach(card=>card.addEventListener('focus',reveal));cleanups.push(()=>cards.forEach(card=>card.removeEventListener('focus',reveal)));
      }
      return ()=>cleanups.forEach(cleanup=>cleanup());
    });
    // 2026-12-10: picks row no longer pinned/scroll-jacked on desktop (felt stuck); cards sit in one row via CSS.
    const refresh=()=>{ScrollTrigger.refresh();smooth?.resize();};
    document.fonts.ready.then(()=>{refresh();followInitialHash();});addEventListener('load',()=>{refresh();followInitialHash();},{once:true});
  }else document.fonts.ready.then(followInitialHash);
  window.baoReady=true;
})();
