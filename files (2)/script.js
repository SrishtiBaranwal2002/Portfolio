// ============================================
// Hero ID card: generate a registration number,
// then flip status from PROCESSING -> VERIFIED
// ============================================
(function idCardSequence(){
  const regEl = document.getElementById('fieldReg');
  const statusEl = document.getElementById('idStatus');
  if(!regEl) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finalDigits = '408217';

  if(prefersReduced){
    regEl.textContent = 'APP-2026-' + finalDigits;
    statusEl.textContent = 'VERIFIED';
    statusEl.classList.add('done');
    return;
  }

  let frame = 0;
  const totalFrames = 26;
  const timer = setInterval(() => {
    frame++;
    if(frame >= totalFrames){
      regEl.textContent = 'APP-2026-' + finalDigits;
      clearInterval(timer);
      setTimeout(() => {
        statusEl.textContent = 'VERIFIED';
        statusEl.classList.add('done');
      }, 350);
      return;
    }
    let digits = '';
    for(let i=0;i<6;i++){
      digits += Math.floor(Math.random()*10);
    }
    regEl.textContent = 'APP-2026-' + digits;
  }, 55);
})();

// ============================================
// Scroll reveal for .reveal elements + checklist ticking
// ============================================
(function scrollReveal(){
  const revealEls = document.querySelectorAll('.reveal');
  const checkItems = document.querySelectorAll('.check-item');

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach(el => io.observe(el));

  const checkIo = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        const group = entry.target.parentElement;
        const items = group.querySelectorAll('.check-item');
        items.forEach((item, i) => {
          setTimeout(() => item.classList.add('ticked'), i * 110);
        });
        checkIo.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  document.querySelectorAll('.checklist-group').forEach(group => checkIo.observe(group));
})();

// ============================================
// Scrollspy nav highlighting
// ============================================
(function scrollspy(){
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('[data-nav]');

  const spyIo = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const id = entry.target.getAttribute('id');
      const link = document.querySelector(`[data-nav][href="#${id}"]`);
      if(!link) return;
      if(entry.isIntersecting){
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });

  sections.forEach(s => spyIo.observe(s));
})();

// ============================================
// Copy to clipboard
// ============================================
(function copyButtons(){
  const buttons = document.querySelectorAll('.copy-btn');
  const toast = document.getElementById('toast');
  let toastTimer;

  buttons.forEach(btn => {
    btn.addEventListener('click', async () => {
      const value = btn.getAttribute('data-copy');
      try{
        await navigator.clipboard.writeText(value);
        showToast('Copied to clipboard');
      }catch(e){
        showToast('Could not copy — long-press to select');
      }
    });
  });

  function showToast(msg){
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 1800);
  }
})();

// ============================================
// Mobile nav toggle
// ============================================
(function mobileNav(){
  const toggle = document.getElementById('navToggle');
  const links = document.querySelector('.nav-links');
  if(!toggle) return;

  toggle.addEventListener('click', () => {
    const isOpen = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  links.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      links.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
})();
