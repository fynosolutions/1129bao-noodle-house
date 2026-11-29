(() => {
  'use strict';
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const desktop=matchMedia('(min-width:1000px) and (pointer:fine)');
  const hasGsap=!!(window.gsap&&window.ScrollTrigger);
  const header=document.querySelector('.site-header'),navButton=document.querySelector('.menu-toggle'),mobileNav=document.querySelector('.mobile-nav');
  const behindNav=[document.querySelector('main'),document.querySelector('.site-footer'),document.querySelector('.mobile-order')];
  let smooth=null,smoothTick=null;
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
    if(smooth)smooth.scrollTo(top,{immediate:instant,force:true});else window.scrollTo({top,behavior:instant||reduce.matches?'instant':'smooth'});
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
    const url=new URL(link.href,location.href);
    if(url.origin!==location.origin||url.pathname===location.pathname||!['/','/menu/','/gallery/','/contact-us/'].includes(url.pathname)||reduce.matches)return;
    e.preventDefault();if(routePending)return;routePending=true;
    try{sessionStorage.setItem('bao-route-transition','1');}catch{}
    root.classList.add('route-leaving');
    routeTimer=setTimeout(()=>location.assign(url.href),240);
  });
  document.addEventListener('click',e=>{
    const link=e.target.closest('a[href^="#"]');if(!link||e.defaultPrevented||e.ctrlKey||e.metaKey||e.shiftKey)return;
    const target=document.getElementById(link.hash.slice(1));if(!target)return;
    e.preventDefault();history.pushState(null,'',link.hash);goTo(target);
    if(link.classList.contains('skip-link')){target.setAttribute('tabindex','-1');target.focus({preventScroll:true});}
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

  const cards=[...document.querySelectorAll('.feature-card')];
  function setCard(card,expanded){
    const name=card.querySelector('.card-back strong').textContent;card.setAttribute('aria-expanded',String(expanded));card.setAttribute('aria-label',`${name}: ${expanded?'hide':'show'} details`);
    card.querySelector('.card-front').setAttribute('aria-hidden',String(expanded));card.querySelector('.card-back').setAttribute('aria-hidden',String(!expanded));
    const description=card.querySelector('.card-description');description.id=`feature-description-${cards.indexOf(card)}`;
    if(expanded)card.setAttribute('aria-describedby',description.id);else card.removeAttribute('aria-describedby');
  }
  cards.forEach(card=>card.addEventListener('click',()=>{const open=card.getAttribute('aria-expanded')!=='true';cards.forEach(c=>setCard(c,c===card&&open));}));

  // Load each portrait clip only when its card is visible; hidden fronts stop decoding.
  const featureToggle=document.querySelector('#feature-video-toggle');
  if(featureToggle){
    let desiredPlay=!reduce.matches;
    const states=cards.map(card=>({card,video:card.querySelector('video'),visible:false,request:0}));
    const allowed=state=>desiredPlay&&state.visible&&!document.hidden&&!document.body.matches('.nav-open,.delivery-open')&&state.card.getAttribute('aria-expanded')!=='true';
    function control(){
      const playing=states.some(state=>!state.video.paused);
      featureToggle.textContent=playing?'Pause videos':'Play videos';
    }
    async function syncOne(state){
      const request=++state.request,{video}=state;
      if(!allowed(state)){video.pause();control();return;}
      if(!video.hasAttribute('src'))video.src=video.dataset.src;
      try{await video.play();if(request!==state.request&&!allowed(state))video.pause();}
      catch{ /* The poster and Play videos control remain available. */ }
      control();
    }
    const sync=()=>states.forEach(syncOne);
    const observer=new IntersectionObserver(entries=>{
      for(const entry of entries){const state=states.find(item=>item.card===entry.target);state.visible=entry.isIntersecting;syncOne(state);}
    },{threshold:.1});
    states.forEach(state=>{
      const {video,card}=state;video.muted=true;
      video.addEventListener('playing',()=>{video.parentElement.classList.add('has-frame');control();});
      video.addEventListener('error',()=>{video.parentElement.classList.remove('has-frame');control();});
      observer.observe(card);
      new MutationObserver(()=>syncOne(state)).observe(card,{attributes:true,attributeFilter:['aria-expanded']});
    });
    featureToggle.hidden=false;
    featureToggle.addEventListener('click',()=>{desiredPlay=!states.some(state=>!state.video.paused);sync();});
    document.addEventListener('visibilitychange',sync);
    new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:['class']});
    reduce.addEventListener('change',()=>{desiredPlay=!reduce.matches;sync();});
    control();
  }

  // A single continuous speed controls hover, user pause, scroll boosts and recovery.
  const strip=document.querySelector('.food-strip');
  if(strip){
    const track=strip.querySelector('.marquee-track'),viewport=strip.querySelector('.marquee-window'),button=document.querySelector('#marquee-toggle');
    let loop=null,paused=false,hovered=false,focused=false,visible=false,speed=0,boost=0,lastY=scrollY,lastTime=performance.now();
    function rebuild(){
      const progress=loop?.progress()||0;loop?.kill();loop=null;
      if(reduce.matches||!hasGsap){track.classList.remove('marquee-enhanced');track.style.transform='';button.hidden=true;return;}
      track.classList.add('marquee-enhanced');button.hidden=false;
      const distance=track.firstElementChild.getBoundingClientRect().width;
      loop=gsap.fromTo(track,{x:0},{x:-distance,duration:distance/54,ease:'none',repeat:-1}).progress(progress).timeScale(speed);
    }
    function tick(_time,delta){
      if(!loop)return;const dt=Math.min(delta/1000,.064),stopped=paused||hovered||focused||!visible||document.hidden;
      boost*=Math.exp(-dt/.55);const target=stopped?0:1+boost;
      speed+=(target-speed)*(1-Math.exp(-dt/(target<speed?.115:.15)));if(speed<.002&&stopped)speed=0;loop.timeScale(speed);
    }
    button.addEventListener('click',()=>{paused=!paused;button.setAttribute('aria-pressed',String(paused));button.textContent=paused?'Resume motion':'Pause motion';});
    strip.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')hovered=true;});strip.addEventListener('pointerleave',()=>hovered=false);
    strip.addEventListener('focusin',()=>focused=true);strip.addEventListener('focusout',()=>setTimeout(()=>focused=strip.contains(document.activeElement),0));
    track.addEventListener('focusin',e=>{const tile=e.target.closest('.food-tile');if(!tile||!loop)return;loop.progress(tile.offsetLeft/track.firstElementChild.offsetWidth).timeScale(0);speed=0;viewport.scrollLeft=0;});
    new IntersectionObserver(([entry])=>visible=entry.isIntersecting).observe(strip);
    const preload=new IntersectionObserver(([entry],observer)=>{if(entry.isIntersecting){track.querySelectorAll('img').forEach(img=>img.loading='eager');observer.disconnect();}},{rootMargin:'500px'});preload.observe(strip);
    addEventListener('scroll',()=>{const now=performance.now(),velocity=Math.abs(scrollY-lastY)/Math.max(now-lastTime,16);lastY=scrollY;lastTime=now;if(visible&&!paused)boost=Math.min(1.35,Math.max(boost,velocity*.16));},{passive:true});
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

  const galleryVideos=[...document.querySelectorAll('.gallery-note video')];
  if(galleryVideos.length){
    const states=galleryVideos.map(video=>({video,button:video.closest('figure').querySelector('.note-play'),status:video.closest('figure').querySelector('.note-status'),visible:false,wanted:!reduce.matches,request:0}));
    const available=state=>(state.visible||document.fullscreenElement===state.video)&&!document.hidden&&!document.body.matches('.nav-open,.delivery-open');
    function label(state){
      const action=state.video.paused?'Play':'Pause';
      state.button.textContent=`${action} video`;
      state.button.setAttribute('aria-label',`${action} ${state.video.getAttribute('aria-label').replace(/ video$/,'')}`);
    }
    function load(state){if(!state.video.hasAttribute('src'))state.video.src=state.video.dataset.src;}
    async function sync(state){
      const request=++state.request;
      if(!available(state)||!state.wanted){
        state.video.pause();
        if(!available(state))state.video.muted=true;
        label(state);return;
      }
      load(state);
      try{await state.video.play();if(request!==state.request&&(!available(state)||!state.wanted))state.video.pause();}
      catch{ /* Native controls and the explicit play button remain available. */ }
      label(state);
    }
    const syncAll=()=>states.forEach(sync);
    const observer=new IntersectionObserver(entries=>{
      for(const entry of entries){
        const state=states.find(s=>s.video===entry.target);state.visible=entry.isIntersecting;
        // Assigning a source with preload=none also enables native Play in reduced-motion mode.
        if(state.visible)load(state);
        sync(state);
      }
    },{threshold:.2});
    states.forEach(state=>{
      const {video,button,status}=state;video.muted=true;button.hidden=false;label(state);
      button.addEventListener('click',()=>{state.wanted=video.paused;load(state);sync(state);});
      video.addEventListener('play',()=>{state.wanted=true;status.textContent='';label(state);});
      video.addEventListener('pause',()=>{if(available(state))state.wanted=false;label(state);});
      video.addEventListener('volumechange',()=>{if(!video.muted)states.forEach(other=>{if(other!==state)other.video.muted=true;});});
      video.addEventListener('error',()=>{status.textContent='Video unavailable. Please try again.';label(state);});
      observer.observe(video);
    });
    document.addEventListener('visibilitychange',syncAll);
    document.addEventListener('fullscreenchange',syncAll);
    new MutationObserver(syncAll).observe(document.body,{attributes:true,attributeFilter:['class']});
    reduce.addEventListener('change',()=>{states.forEach(state=>state.wanted=!reduce.matches);syncAll();});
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
  const followHash=()=>{if(location.hash){const target=document.getElementById(decodeURIComponent(location.hash.slice(1)));if(target)goTo(target,true);}};addEventListener('popstate',followHash);

  if(hasGsap){
    const mm=gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)',()=>{
      if(document.querySelector('.hero'))gsap.from('.hero h1 span',{yPercent:30,opacity:0,filter:'blur(5px)',duration:1.15,stagger:.13,ease:'power3.out',clearProps:'all'});
      for(const el of document.querySelectorAll('.story h2,.story-copy,.strip-control,.section-heading,.reviews>.eyebrow,.picks-heading,.contact-intro h2'))gsap.from(el,{y:32,opacity:0,duration:.85,ease:'power3.out',clearProps:'all',scrollTrigger:{trigger:el,start:'top 92%',once:true}});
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
    mm.add('(min-width:1000px) and (min-height:700px) and (prefers-reduced-motion: no-preference)',()=>{
      const cleanups=[];
      const viewport=document.querySelector('.picks-viewport'),track=document.querySelector('.picks-track');
      if(track){
        viewport.style.overflowX='clip';
        const travel=()=>Math.max(0,track.scrollWidth-viewport.clientWidth+parseFloat(getComputedStyle(viewport).paddingLeft)+parseFloat(getComputedStyle(viewport).paddingRight));
        const timeline=gsap.timeline({scrollTrigger:{trigger:'.picks-section',pin:'.picks-inner',start:'top top',end:()=>`+=${travel()+innerHeight*.65}`,scrub:.65,anticipatePin:1,invalidateOnRefresh:true}});
        timeline.to({hold:0},{hold:1,duration:.15}).to(track,{x:()=>-travel(),duration:1,ease:'none'}).to({hold:0},{hold:1,duration:.15});
        gsap.from('.pick-card',{y:65,opacity:0,filter:'blur(4px)',duration:1,stagger:.07,ease:'power3.out',clearProps:'opacity,filter',scrollTrigger:{trigger:'.picks-section',start:'top 85%',once:true}});
        const onFocus=e=>{const card=e.target.closest('.pick-card');if(!card)return;const ratio=[...track.children].indexOf(card)/(track.children.length-1),progress=(.15+ratio)/1.3;goTo(timeline.scrollTrigger.start+(timeline.scrollTrigger.end-timeline.scrollTrigger.start)*progress,true);timeline.progress(progress);};
        track.addEventListener('focusin',onFocus);cleanups.push(()=>{viewport.style.overflowX='';viewport.scrollLeft=0;track.removeEventListener('focusin',onFocus);});
      }
      return ()=>cleanups.forEach(cleanup=>cleanup());
    });
    const refresh=()=>{ScrollTrigger.refresh();smooth?.resize();};
    document.fonts.ready.then(()=>{refresh();followHash();});addEventListener('load',()=>{refresh();if(location.hash)followHash();},{once:true});
  }else document.fonts.ready.then(followHash);
  window.baoReady=true;
})();
