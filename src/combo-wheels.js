// Each card owns two independent turntables and one alternating autoplay clock.
(() => {
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  document.querySelectorAll('[data-combo]').forEach(card=>{
    const play=card.querySelector('.combo-play');
    let paused=false,visible=false,timer=null,turn=0;
    function sync(){
      clearInterval(timer);timer=null;
      play.hidden=reduced.matches;
      play.textContent=paused?'Resume rotation':'Pause rotation';
      play.setAttribute('aria-pressed',String(paused));
      play.setAttribute('aria-label',`${paused?'Resume':'Pause'} ${card.querySelector('h3').textContent} turntables`);
      if(!paused&&!reduced.matches&&visible&&!document.hidden)timer=setInterval(()=>{
        wheels[turn].move(1,false);turn=(turn+1)%wheels.length;
      },4000);
    }
    function manual(){paused=true;sync();}
    const wheels=[...card.querySelectorAll('.combo-wheel')].map(root=>{
      const stage=root.querySelector('.wheel-stage'),products=[...root.querySelectorAll('.wheel-product')];
      const name=root.querySelector('.wheel-current-name'),count=root.querySelector('.wheel-count');
      const caption=root.querySelector('.wheel-caption'),N=products.length;
      let pos=0,target=0,raf=0,width=stage.clientWidth,drag=null,suppressClick=false;
      const mod=n=>((n%N)+N)%N;
      function place(){
        products.forEach((el,i)=>{
          let rel=mod(i-pos+N/2)-N/2;
          // The back of the ellipse is hidden; three items share the foreground.
          const angle=Math.max(-2,Math.min(2,rel))*Math.PI/3;
          const depth=Math.max(0,Math.cos(angle));
          const scale=.38+.62*Math.pow(depth,2);
          const shown=Math.abs(rel)<1.65;
          el.style.transform=`translateX(${Math.sin(angle)*width*.44}px) translateY(${-22*(1-depth)}px) scale(${scale})`;
          el.style.opacity=shown?String(Math.min(1,(1.65-Math.abs(rel))*2)):0;
          el.style.zIndex=String(Math.round(depth*100)+2);
          el.style.visibility=shown?'visible':'hidden';
          el.style.pointerEvents=shown?'auto':'none';
          el.setAttribute('aria-hidden',String(!shown));
          el.tabIndex=shown?0:-1;
          el.classList.toggle('is-front',i===mod(target));
        });
      }
      function go(to,isManual=true){
        cancelAnimationFrame(raf);
        if(isManual)manual();
        target=to;
        caption.setAttribute('aria-live',isManual?'polite':'off');
        name.textContent=products[mod(target)].dataset.name;
        count.textContent=`${mod(target)+1} / ${N}`;
        if(reduced.matches){pos=target;place();return;}
        const from=pos,start=performance.now(),duration=isManual?580:950;
        function frame(now){
          const t=Math.min(1,(now-start)/duration);
          const ease=t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
          pos=from+(target-from)*ease;place();
          if(t<1)raf=requestAnimationFrame(frame);
        }
        raf=requestAnimationFrame(frame);
      }
      root.querySelectorAll('[data-step]').forEach(b=>b.addEventListener('click',()=>go(target+Number(b.dataset.step))));
      products.forEach((el,i)=>el.addEventListener('click',()=>{
        if(suppressClick)return;
        let delta=mod(i-mod(target)+N/2)-N/2;
        go(target+delta);
      }));
      root.addEventListener('keydown',e=>{
        if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();go(target+(e.key==='ArrowRight'?1:-1));}
      });
      root.addEventListener('focusin',manual);
      stage.addEventListener('dragstart',e=>e.preventDefault());
      stage.addEventListener('pointerdown',e=>{
        if(e.button!==0)return;
        drag={x:e.clientX,y:e.clientY,base:target,id:e.pointerId,moving:false};
      });
      stage.addEventListener('pointermove',e=>{
        if(!drag||drag.id!==e.pointerId)return;
        const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
        if(!drag.moving){
          if(Math.abs(dy)>Math.abs(dx)&&Math.abs(dy)>8){drag=null;return;}
          if(Math.abs(dx)<8)return;
          drag.moving=true;manual();cancelAnimationFrame(raf);stage.setPointerCapture(e.pointerId);
        }
        pos=drag.base-dx/Math.max(70,width*.25);place();
      });
      function release(e){
        if(!drag||e.pointerId!==drag.id)return;
        const moved=drag.moving,base=drag.base;drag=null;
        if(moved){
          suppressClick=true;setTimeout(()=>suppressClick=false,0);
          go(Math.max(base-2,Math.min(base+2,Math.round(pos))));
        }
      }
      stage.addEventListener('pointerup',release);stage.addEventListener('pointercancel',release);
      new ResizeObserver(()=>{width=stage.clientWidth;place();}).observe(stage);
      reduced.addEventListener('change',()=>{cancelAnimationFrame(raf);pos=target;place();});
      place();
      return {move:(step,manual)=>go(target+step,manual)};
    });
    play.addEventListener('click',()=>{paused=!paused;sync();});
    new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync();},{threshold:.15}).observe(card);
    document.addEventListener('visibilitychange',sync);
    reduced.addEventListener('change',sync);sync();
  });
})();
