// Starfield
  (function(){
    const field = document.getElementById('stars');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const count = window.innerWidth < 700 ? 70 : 140;
    for(let i=0;i<count;i++){
      const s = document.createElement('div');
      s.className = 'star' + (Math.random() < 0.15 ? ' big' : '') + (reduced ? '' : ' twinkle');
      s.style.left = Math.random()*100 + '%';
      s.style.top = Math.random()*100 + '%';
      s.style.setProperty('--dur', (3 + Math.random()*5).toFixed(1) + 's');
      s.style.setProperty('--delay', (Math.random()*5).toFixed(1) + 's');
      field.appendChild(s);
    }
  })();

  // Countdown to October 14, 2026, 09:00
  (function(){
    const target = new Date('2026-10-14T09:00:00');
    const els = {
      d: document.getElementById('cd-days'),
      h: document.getElementById('cd-hours'),
      m: document.getElementById('cd-mins'),
      s: document.getElementById('cd-secs')
    };
    function tick(){
      const diff = target - new Date();
      if(diff <= 0){ els.d.textContent='00'; els.h.textContent='00'; els.m.textContent='00'; els.s.textContent='00'; return; }
      const d = Math.floor(diff/86400000);
      const h = Math.floor((diff%86400000)/3600000);
      const m = Math.floor((diff%3600000)/60000);
      const s = Math.floor((diff%60000)/1000);
      els.d.textContent = String(d).padStart(2,'0');
      els.h.textContent = String(h).padStart(2,'0');
      els.m.textContent = String(m).padStart(2,'0');
      els.s.textContent = String(s).padStart(2,'0');
    }
    tick();
    setInterval(tick, 1000);
  })();

  // Scroll reveal
  (function(){
    const items = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver((entries)=>{
      entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
    }, {threshold:0.15});
    items.forEach(i=>io.observe(i));
  })();

  // Event filter
  (function(){
    const buttons = document.querySelectorAll('.filter-btn');
    const cards = document.querySelectorAll('.event-card');
    buttons.forEach(btn=>{
      btn.addEventListener('click', ()=>{
        buttons.forEach(b=>b.classList.remove('active'));
        btn.classList.add('active');
        const f = btn.dataset.filter;
        cards.forEach(c=>{
          c.classList.toggle('hide', f !== 'all' && c.dataset.track !== f);
        });
      });
    });
  })();

  // Day tabs
  (function(){
    const tabs = document.querySelectorAll('.day-tab');
    const panels = document.querySelectorAll('.timeline');
    tabs.forEach(tab=>{
      tab.addEventListener('click', ()=>{
        tabs.forEach(t=>t.classList.remove('active'));
        tab.classList.add('active');
        panels.forEach(p=>p.classList.toggle('active', p.dataset.day === tab.dataset.day));
      });
    });
  })();

  // FAQ accordion
  (function(){
    document.querySelectorAll('.faq-item').forEach(item=>{
      const q = item.querySelector('.faq-q');
      const a = item.querySelector('.faq-a');
      q.addEventListener('click', ()=>{
        const open = item.classList.contains('open');
        document.querySelectorAll('.faq-item.open').forEach(o=>{
          o.classList.remove('open');
          o.querySelector('.faq-a').style.maxHeight = null;
        });
        if(!open){
          item.classList.add('open');
          a.style.maxHeight = a.scrollHeight + 'px';
        }
      });
    });
  })();

  // Mobile burger -> simple scroll to nav links area (progressive enhancement)
  (function(){
    const burger = document.querySelector('.burger');
    const links = document.querySelector('nav.links');
    if(!burger) return;
    burger.addEventListener('click', ()=>{
      const open = links.style.display === 'flex';
      links.style.display = open ? 'none' : 'flex';
      links.style.cssText += 'position:fixed;top:64px;left:0;right:0;background:rgba(5,6,10,0.97);flex-direction:column;padding:24px 32px;gap:20px;border-bottom:1px solid var(--line);';
    });
  })();