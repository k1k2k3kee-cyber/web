const progress = document.querySelector('.scroll-progress span');
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
const lightbox = document.querySelector('.lightbox');
const lightboxImage = lightbox.querySelector('img');
const lightboxCaption = lightbox.querySelector('p');

function updateProgress(){
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
}
window.addEventListener('scroll', updateProgress, {passive:true});
updateProgress();

menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open'); menuButton.setAttribute('aria-expanded','false');
}));

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){ entry.target.classList.add('visible'); observer.unobserve(entry.target); }
  });
},{threshold:0.12,rootMargin:'0px 0px -35px 0px'});
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// A restrained pointer parallax on the hero artwork; disabled for touch/reduced motion.
const hero = document.querySelector('.hero');
const heroArt = document.querySelector('.hero-art');
if(window.matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches){
  hero.addEventListener('pointermove', e => {
    const r = hero.getBoundingClientRect();
    const x = (e.clientX-r.left)/r.width-.5;
    const y = (e.clientY-r.top)/r.height-.5;
    heroArt.style.transform = `translate3d(${x*12}px,${y*10}px,0)`;
  });
  hero.addEventListener('pointerleave',()=>heroArt.style.transform='');
}

document.querySelectorAll('.gallery-item').forEach(item => item.addEventListener('click',()=>{
  lightboxImage.src = item.dataset.full;
  lightboxImage.alt = item.querySelector('img').alt;
  lightboxCaption.textContent = item.querySelector('.gallery-caption b').textContent;
  lightbox.classList.add('open'); lightbox.setAttribute('aria-hidden','false');
  document.body.style.overflow='hidden';
}));
function closeLightbox(){lightbox.classList.remove('open');lightbox.setAttribute('aria-hidden','true');document.body.style.overflow='';}
lightbox.querySelector('.lightbox-close').addEventListener('click',closeLightbox);
lightbox.addEventListener('click',e=>{if(e.target===lightbox)closeLightbox();});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeLightbox();});

// Interactive exploded package model: controlled rotation and layer inspection.
const model3d = document.getElementById('model3d');
const rotateControl = document.getElementById('modelRotate');
const resetModel = document.getElementById('resetModel');
const modelStage = document.getElementById('modelStage');
if (model3d && rotateControl) {
  const setRotation = value => { model3d.style.transform = `rotateX(58deg) rotateZ(${-28 + Number(value)}deg)`; };
  rotateControl.addEventListener('input', e => setRotation(e.target.value));
  resetModel?.addEventListener('click', () => { modelStage?.classList.remove('manual-control'); rotateControl.value = 0; setRotation(0); });
  let dragging = false, startX = 0, startValue = 0;
  modelStage?.addEventListener('pointerdown', e => { modelStage.classList.add('manual-control'); dragging = true; startX = e.clientX; startValue = Number(rotateControl.value); modelStage.setPointerCapture(e.pointerId); });
  modelStage?.addEventListener('pointermove', e => { if (!dragging) return; rotateControl.value = Math.max(-35, Math.min(35, startValue + (e.clientX - startX) * .22)); setRotation(rotateControl.value); });
  modelStage?.addEventListener('pointerup', () => dragging = false);
  modelStage?.addEventListener('pointercancel', () => dragging = false);
}
const layerInfo = {
  cover: ['Solid PP cover', 'The solid polypropylene cover acts as a moisture barrier, helping reduce water loss from the grape package.'],
  perforated: ['Micro-perforated PP sheet', 'The perforations provide pathways for oxygen and carbon dioxide exchange as the grapes respire. The report describes this as part of the passive modified-atmosphere approach.'],
  grapes: ['Grape chamber', 'The table grapes sit inside the protected package environment. The five-day comparison measured mass loss, firmness and rachis colour change.'],
  liner: ['PP inner liner', 'The polypropylene liner forms the inner enclosure. The build leaves a gap of less than 1 cm between the liner and outer walls for air circulation.'],
  frame: ['Bamboo frame + base', 'Bamboo strips form the outer frame and reinforcing ribs. The base and frame support the package structure.'],
  indicator: ['Anthocyanin indicator strip', 'Red-cabbage anthocyanin was applied to filter paper and fixed to a clear PP wall to provide a visible indicator of surrounding conditions. Its exact pH calibration was not established.']
};
document.querySelectorAll('[data-layer]').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('[data-layer]').forEach(b => b.classList.toggle('active', b === button));
  document.querySelectorAll('.model-part').forEach(part => part.classList.remove('active'));
  const key = button.dataset.layer;
  const part = document.querySelector(`.part-${key === 'perforated' ? 'perf' : key}`);
  part?.classList.add('active');
  const info = layerInfo[key];
  document.getElementById('layerTitle').textContent = info[0];
  document.getElementById('layerDescription').textContent = info[1];
}));

// Educational pH colour illustration: starts automatically when the visitor reaches the lab.
const phSlider = document.getElementById('phSlider');
const indicatorPanel = document.querySelector('.indicator-panel');
if (phSlider && indicatorPanel) {
  const palette = [
    ['#d83f58','Strongly acidic · red'],['#dc526e','Acidic · red'],['#c94b83','Acidic · red-violet'],
    ['#a653a0','Mildly acidic · violet'],['#8059b9','Near neutral · purple'],['#5b65bc','Near neutral · blue-violet'],
    ['#397db2','Slightly alkaline · blue'],['#368f9c','Alkaline · blue-green'],['#48a27a','Alkaline · green'],
    ['#85aa4d','More alkaline · yellow-green'],['#c0a83c','Strongly alkaline · yellow'],['#d3a82e','Strongly alkaline · yellow'],['#e0b82d','Very strongly alkaline · yellow']
  ];
  const mode = document.getElementById('phMode');
  let autoTimer = null, autoStarted = false, manual = false, direction = 1;
  const updatePH = value => {
    const [color, label] = palette[value - 1];
    const swatch = document.getElementById('phSwatch');
    swatch.style.background = `radial-gradient(circle at 30% 25%, #fff8 0 3%, ${color} 42%, #160b24 120%)`;
    swatch.style.color = color;
    document.getElementById('phValue').textContent = `pH ${value}`;
    document.getElementById('phLabel').textContent = label;
    phSlider.value = value;
  };
  const startAuto = () => {
    if (autoStarted || manual || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    autoStarted = true;
    mode.textContent = 'LIVE VISUAL DEMONSTRATION · AUTO';
    let value = 3;
    updatePH(value);
    autoTimer = window.setInterval(() => {
      if (value >= 13) direction = -1;
      if (value <= 1) direction = 1;
      value += direction;
      updatePH(value);
    }, 720);
  };
  phSlider.addEventListener('input', () => {
    manual = true;
    if (autoTimer) window.clearInterval(autoTimer);
    mode.textContent = 'MANUAL EXPLORATION';
    updatePH(Number(phSlider.value));
  });
  const labObserver = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.isIntersecting)) startAuto();
  }, {threshold:0.3});
  labObserver.observe(indicatorPanel);
  updatePH(Number(phSlider.value));
}

// Improve keyboard and screen-reader handling of the image viewer.
lightbox.setAttribute('role', 'dialog');
lightbox.setAttribute('aria-modal', 'true');
lightbox.setAttribute('aria-label', 'Project photograph viewer');

// Count-up figures when the evidence panel first enters the viewport.
const countTargets = [...document.querySelectorAll('.stat-numbers strong, .orb-inner strong')];
const countObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const node = entry.target;
    if (node.dataset.counted) { countObserver.unobserve(node); return; }
    node.dataset.counted = 'true';
    const raw = node.textContent.trim();
    const match = raw.match(/^([0-9]+(?:\.[0-9]+)?)(.*)$/);
    if (!match) { countObserver.unobserve(node); return; }
    const target = Number(match[1]), suffix = match[2];
    const decimals = (match[1].split('.')[1] || '').length;
    const start = performance.now(), duration = 1500;
    const tick = now => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      node.textContent = (target * eased).toFixed(decimals) + suffix;
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick); countObserver.unobserve(node);
  });
}, {threshold: .55});
countTargets.forEach(node => countObserver.observe(node));

// Gentle automatic chapter drift: ambient motion remains active without user input.
document.querySelectorAll('.section-index').forEach((label, index) => {
  label.style.setProperty('--label-delay', `${(index % 6) * -0.7}s`);
});
