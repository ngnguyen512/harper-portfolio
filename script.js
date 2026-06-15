// year
document.getElementById('year').textContent = new Date().getFullYear();

const nav = document.getElementById('nav');
const navLinks = document.getElementById('navLinks');
const navToggle = document.getElementById('navToggle');
const progress = document.getElementById('progress');
const links = [...document.querySelectorAll('.nav-links a')];
const sections = links.map(l => document.querySelector(l.getAttribute('href')));

// scroll: nav bg + progress bar
function onScroll(){
  const y = window.scrollY;
  nav.classList.toggle('scrolled', y > 20);
  const h = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
}
window.addEventListener('scroll', onScroll, {passive:true});
onScroll();

// mobile menu
navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  navToggle.classList.toggle('open');
});
navLinks.addEventListener('click', e => {
  if (e.target.tagName === 'A'){
    navLinks.classList.remove('open');
    navToggle.classList.remove('open');
  }
});

// active link via scroll spy
const spy = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (en.isIntersecting){
      const id = '#' + en.target.id;
      links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === id));
    }
  });
}, {rootMargin:'-45% 0px -50% 0px'});
sections.forEach(s => s && spy.observe(s));

// reveal on scroll
const revealer = new IntersectionObserver(entries => {
  entries.forEach((en, i) => {
    if (en.isIntersecting){
      en.target.style.transitionDelay = (i % 3) * 80 + 'ms';
      en.target.classList.add('in');
      revealer.unobserve(en.target);
    }
  });
}, {threshold:0.12});
document.querySelectorAll('.reveal').forEach(el => revealer.observe(el));

// animated stat counters
const statObs = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (!en.isIntersecting) return;
    const el = en.target;
    const target = +el.dataset.target;
    const suffix = el.dataset.suffix || '';
    const dur = 1500;
    let start = null;
    function step(t){
      if (!start) start = t;
      const p = Math.min((t - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.floor(eased * target).toLocaleString() + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
    statObs.unobserve(el);
  });
}, {threshold:0.6});
document.querySelectorAll('.stat-num').forEach(el => statObs.observe(el));

// cursor glow on project cards
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('pointermove', e => {
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    card.style.setProperty('--my', (e.clientY - r.top) + 'px');
  });
});
