(() => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      toggle.textContent = open ? '×' : '☰';
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && nav.classList.contains('open')) {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open menu');
        toggle.textContent = '☰';
        toggle.focus();
      }
    });
  }
  const enquiryForm = document.querySelector('[data-web3forms-form]');
  if (enquiryForm) {
    const submitButton = enquiryForm.querySelector('[data-submit-button]');
    const status = enquiryForm.querySelector('[data-form-status]');
    const buttonMarkup = submitButton ? submitButton.innerHTML : '';
    enquiryForm.addEventListener('submit', async event => {
      event.preventDefault();
      if (!enquiryForm.reportValidity()) return;
      if (submitButton) { submitButton.disabled = true; submitButton.textContent = 'Sending…'; }
      if (status) { status.textContent = 'Sending your enquiry securely. Please wait…'; status.setAttribute('aria-live','polite'); }
      try {
        const formData = new FormData(enquiryForm);
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Accept': 'application/json' },
          body: formData
        });
        let result = {};
        try { result = await response.json(); } catch (_) { /* handled below */ }
        const apiMessage = result.message || (result.body && result.body.message) || result.error || 'Web3Forms did not return an explanation.';
        if (!response.ok || result.success !== true) throw new Error('HTTP ' + response.status + ': ' + apiMessage);
        if (status) { status.classList.add('form-status-success'); status.textContent = 'Thank you. Web3Forms has accepted your enquiry. The P7 Global IT team will review it and get in touch.'; }
      } catch (error) {
        if (status) { status.classList.remove('form-status-success'); status.classList.add('form-status-error'); status.textContent = (error && error.message) ? 'Your enquiry was not confirmed: ' + error.message + ' Please try again or email infop7globalit@gmail.com.' : 'Your enquiry could not be confirmed. Please try again or email infop7globalit@gmail.com.'; }
      } finally {
        if (submitButton) { submitButton.disabled = false; submitButton.innerHTML = buttonMarkup; }
      }
    });
  }
  const year = document.getElementById('year'); if (year) year.textContent = new Date().getFullYear();
  const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } }), {threshold:.12});
  document.querySelectorAll('.content-grid article,.cap-list a,.industry-grid>div,.duo-card').forEach(el => { el.classList.add('reveal'); observer.observe(el); });
  const counters = document.querySelectorAll('.stat-number[data-count]');
  if (counters.length) {
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const runCounter = el => {
      if (el.dataset.counted) return;
      el.dataset.counted = 'true';
      const target = Number(el.dataset.count);
      const suffix = el.dataset.suffix || '';
      if (reducedMotion) { el.textContent = target + suffix; return; }
      const duration = 2400;
      const start = performance.now();
      const tick = now => {
        const progress = Math.min((now - start) / duration, 1);
        // Keep the count-up smooth while displaying whole numbers only.
        const eased = 1 - Math.pow(1 - progress, 4);
        if (progress < 1) {
          el.textContent = Math.round(target * eased) + suffix;
          requestAnimationFrame(tick);
        } else {
          el.textContent = target + suffix;
        }
      };
      requestAnimationFrame(tick);
    };
    const counterObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { runCounter(entry.target); counterObserver.unobserve(entry.target); }
    }), {threshold:.45});
    counters.forEach(el => counterObserver.observe(el));
  }
  const canvas = document.getElementById('particles');
  if (!canvas || matchMedia('(prefers-reduced-motion: reduce)').matches || innerWidth < 700) return;
  const ctx = canvas.getContext('2d'); let w=0,h=0,points=[],raf=0,frame=0,mouse={x:-1000,y:-1000};
  const resize=()=>{const r=canvas.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,1.5);w=r.width;h=r.height;canvas.width=w*d;canvas.height=h*d;ctx.setTransform(d,0,0,d,0,0);const count=Math.min(95,Math.floor(w*h/9500));points=Array.from({length:count},()=>{const ox=Math.random()*w,oy=Math.random()*h;return {x:ox,y:oy,ox,oy,r:Math.random()*1.4+.6,phase:Math.random()*Math.PI*2,drift:5+Math.random()*7,cycles:1+Math.floor(Math.random()*3)};});};
  const pointer=e=>{const r=canvas.getBoundingClientRect();const inside=e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom;if(inside){mouse.x=e.clientX-r.left;mouse.y=e.clientY-r.top;}else{mouse.x=-1000;mouse.y=-1000;}};
  // The canvas is intentionally click-through, so listen at window level instead.
  window.addEventListener('pointermove',pointer,{passive:true});window.addEventListener('pointerleave',()=>{mouse.x=-1000;mouse.y=-1000;});
  const loopDuration=24000;let loopStart=0;const draw=now=>{if(!loopStart)loopStart=now;const cycle=((now-loopStart)%loopDuration)/loopDuration;ctx.clearRect(0,0,w,h);for(let i=0;i<points.length;i++){const p=points[i],angle=cycle*Math.PI*2*p.cycles+p.phase,baseX=p.ox+Math.sin(angle)*p.drift,baseY=p.oy+Math.cos(angle*.92)*p.drift*.72,dx=baseX-mouse.x,dy=baseY-mouse.y,dist=Math.hypot(dx,dy);let push=0;if(dist<115&&dist>0)push=(115-dist)/115*24;p.x=baseX+(dist>0?dx/dist*push:0);p.y=baseY+(dist>0?dy/dist*push:0);for(let j=i+1;j<points.length;j++){const q=points[j],d=Math.hypot(p.x-q.x,p.y-q.y);if(d<115){ctx.strokeStyle=`rgba(62,212,228,${(1-d/115)*.16})`;ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.stroke();}}ctx.fillStyle=i%9===0?'rgba(132,179,36,.8)':'rgba(91,190,219,.65)';ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill();}raf=requestAnimationFrame(draw);};
  resize();raf=requestAnimationFrame(draw);addEventListener('resize',resize,{passive:true});document.addEventListener('visibilitychange',()=>{if(document.hidden)cancelAnimationFrame(raf);else raf=requestAnimationFrame(draw);});
})();
