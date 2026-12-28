import PhotoSwipeLightbox from 'photoswipe/lightbox';
import {createElement, ArrowDown, ArrowUpRight, Mail, MessageCircle, Send, ZoomIn, Menu, X, Pause, Play, Github, Link, ShoppingBag} from 'lucide';

const icon = node => {
  const svg = createElement(node);
  svg.setAttribute('aria-hidden','true');
  svg.classList.add('icon');
  return svg;
};
const menu = document.querySelector('#menuBtn');
const updateMenu = () => menu.prepend(icon(menu.getAttribute('aria-expanded') === 'true' ? X : Menu));
updateMenu();
new MutationObserver(updateMenu).observe(menu, {attributes:true, attributeFilter:['aria-expanded']});
document.querySelector('.hero .btn').append(icon(ArrowUpRight));
document.querySelector('#lihatKarya').append(icon(ArrowDown));
document.querySelector('#send').prepend(icon(Send));
for (const a of document.querySelectorAll('.work .link')) a.append(icon(ArrowUpRight));
for (const a of document.querySelectorAll('#contactLinks a')) {
  a.prepend(icon(a.protocol === 'mailto:' ? Mail : a.hostname === 'github.com' ? Github : a.hostname === 'wa.me' ? MessageCircle : Link));
}
const products = () => document.querySelectorAll('.buy a:not(:has(svg))').forEach(a => a.prepend(icon(a.hasAttribute('data-pesan') ? ShoppingBag : ArrowUpRight)));
new MutationObserver(products).observe(document.querySelector('#shop'), {childList:true});
products();

function load(name) {
  return new Promise((resolve,reject) => {
    const s = document.createElement('script');
    s.src = 'assets/vendor/' + name + '.js';
    s.onload = resolve;
    s.onerror = reject;
    document.head.append(s);
  });
}

const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const gallery = document.querySelector('#galeri');
for (const a of gallery.querySelectorAll('a')) {
  a.append(icon(ZoomIn));
  a.setAttribute('aria-label',a.getAttribute('aria-label').replace(' di tab baru',''));
  const img = a.querySelector('img');
  const setDimensions = () => {
    a.dataset.pswpWidth = img.naturalWidth;
    a.dataset.pswpHeight = img.naturalHeight;
  };
  if (!a.dataset.pswpWidth) {
    if (img.naturalWidth) setDimensions();
    else img.addEventListener('load',setDimensions,{once:true});
  }
}
let core;
const lightbox = new PhotoSwipeLightbox({
  gallery, children:'a', pswpModule: () => {
    core ||= load('photoswipe');
    return core.then(() => window.PhotoSwipe);
  },
  showHideAnimationType:'fade', preload:[0,1], bgOpacity:0.94,
  padding:{top:56,bottom:64,left:0,right:0},
  closeTitle:'Tutup', zoomTitle:'Perbesar atau perkecil', arrowPrevTitle:'Sebelumnya', arrowNextTitle:'Berikutnya',
  errorMsg:'Gambar tidak dapat dimuat.'
});
lightbox.on('uiRegister', () => {
  const pswp = lightbox.pswp;
  pswp.ui.registerElement({ name:'caption', appendTo:'root', order:9, onInit(el) {
    pswp.on('change', () => {
      el.textContent = pswp.currSlide.data.element.closest('figure').querySelector('h3').textContent;
    });
  }});
});
lightbox.init();

if (!reduced.matches && 'IntersectionObserver' in window) {
  const animate = async () => {
    const targets = [...document.querySelectorAll('.block h2,.work,#galeri figure,.skills > div,.shop,.contact-row')]
      .filter(el => el.getBoundingClientRect().top >= innerHeight);
    await load('gsap');
    const reveal = new IntersectionObserver(entries => {
      for (const {target,isIntersecting} of entries) {
        if (!isIntersecting) continue;
        reveal.unobserve(target);
        if (!reduced.matches) window.gsap.from(target, {
          y:24, opacity:0.35, duration:0.55, ease:'power2.out', clearProps:'opacity,transform'
        });
      }
    });
    targets.forEach(el => reveal.observe(el));
  };
  window.addEventListener('scroll', () => animate().catch(() => {}), {once:true, passive:true});
}


const mouse = matchMedia('(hover: hover) and (pointer: fine)');
for (const card of document.querySelectorAll('#galeri a, .work img')) {
  card.addEventListener('pointermove', e => {
    if (reduced.matches || !mouse.matches || e.pointerType === 'touch') return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--rx', (0.5 - (e.clientY - rect.top) / rect.height) * 8 + 'deg');
    card.style.setProperty('--ry', ((e.clientX - rect.left) / rect.width - 0.5) * 10 + 'deg');
  });
  card.addEventListener('pointerleave', () => {
    card.style.removeProperty('--rx');
    card.style.removeProperty('--ry');
  });
}

const canvas = document.querySelector('#studio');
const control = document.querySelector('#motion');
let paused = false;
function updateMotion() {
  const stop = paused || reduced.matches;
  canvas.toggleAttribute('data-paused', stop);
  control.hidden = reduced.matches || !canvas.hasAttribute('data-ready');
  control.replaceChildren(icon(stop ? Play : Pause));
  control.title = stop ? 'Putar animasi' : 'Jeda animasi';
  control.setAttribute('aria-label', control.title);
  canvas.dispatchEvent(new Event('motionchange'));
}
canvas.addEventListener('ready', updateMotion);
control.addEventListener('click', () => { paused = !paused; updateMotion(); });
reduced.addEventListener('change', updateMotion);
updateMotion();
if (!reduced.matches && !navigator.connection?.saveData) {
  const start = () => {
    if (reduced.matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      load('studio').catch(() => { canvas.hidden = true; });
    });
    observer.observe(canvas);
  };
  window.addEventListener('load', () => {
    if (window.requestIdleCallback) window.requestIdleCallback(start, {timeout:1500});
    else start();
  }, {once:true});
}
