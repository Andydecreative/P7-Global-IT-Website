(() => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  if (toggle && nav) toggle.addEventListener('click', () => { const open = nav.classList.toggle('open'); toggle.setAttribute('aria-expanded', String(open)); toggle.textContent = open ? '×' : '☰'; });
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
      const duration = 1500;
      const start = performance.now();
      const tick = now => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(target * eased) + (progress === 1 ? suffix : '');
        if (progress < 1) requestAnimationFrame(tick);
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
  const resize=()=>{const r=canvas.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,1.5);w=r.width;h=r.height;canvas.width=w*d;canvas.height=h*d;ctx.setTransform(d,0,0,d,0,0);const count=Math.min(95,Math.floor(w*h/9500));points=Array.from({length:count},()=>(()=>{const ox=Math.random()*w,oy=Math.random()*h;return {x:ox,y:oy,ox,oy,vx:0,vy:0,r:Math.random()*1.4+.6,phase:Math.random()*Math.PI*2,drift:2.5+Math.random()*4.5};})());};
  const pointer=e=>{const r=canvas.getBoundingClientRect();mouse.x=e.clientX-r.left;mouse.y=e.clientY-r.top;};
  canvas.addEventListener('pointermove',pointer,{passive:true});canvas.addEventListener('pointerleave',()=>{mouse.x=-1000;mouse.y=-1000;});
  const draw=()=>{frame++;ctx.clearRect(0,0,w,h);for(let i=0;i<points.length;i++){const p=points[i],dx=p.x-mouse.x,dy=p.y-mouse.y,dist=Math.hypot(dx,dy),sway=frame*.0015+p.phase,targetX=p.ox+Math.sin(sway)*p.drift,targetY=p.oy+Math.cos(sway*.83)*p.drift;if(dist<115&&dist>0){const force=(115-dist)/115*.8;p.vx+=dx/dist*force;p.vy+=dy/dist*force;}p.vx+=(targetX-p.x)*.0015;p.vy+=(targetY-p.y)*.0015;p.vx*=.91;p.vy*=.91;p.x+=p.vx;p.y+=p.vy;for(let j=i+1;j<points.length;j++){const q=points[j],d=Math.hypot(p.x-q.x,p.y-q.y);if(d<115){ctx.strokeStyle=`rgba(62,212,228,${(1-d/115)*.16})`;ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.stroke();}}ctx.fillStyle=i%9===0?'rgba(132,179,36,.8)':'rgba(91,190,219,.65)';ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill();}raf=requestAnimationFrame(draw);};
  resize();draw();addEventListener('resize',resize,{passive:true});document.addEventListener('visibilitychange',()=>{if(document.hidden)cancelAnimationFrame(raf);else draw();});
})();
