const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
document.documentElement.classList.add('js-enabled');

const nameTarget = document.querySelector('#typed-name');
const name = 'Full-Stack Web Developer · AI-Assisted Problem Solver';
if (nameTarget) {
  if (reducedMotion) {
    nameTarget.textContent = name;
  } else {
    let index = 0;
    const typeName = () => {
      nameTarget.textContent = name.slice(0, index++);
      if (index <= name.length) window.setTimeout(typeName, 75);
    };
    typeName();
  }
}

const menuButton = document.querySelector('.menu-toggle');
const siteHeader = document.querySelector('.site-header');
const primaryNavigation = document.querySelector('#primary-navigation');

if (menuButton && siteHeader && primaryNavigation) {
  const closeMenu = (restoreFocus = false) => {
    siteHeader.classList.remove('menu-open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation menu');
    if (restoreFocus) menuButton.focus();
  };

  menuButton.addEventListener('click', () => {
    const open = !siteHeader.classList.contains('menu-open');
    siteHeader.classList.toggle('menu-open', open);
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    if (open) menuButton.focus();
  });

  primaryNavigation.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => closeMenu());
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && siteHeader.classList.contains('menu-open')) closeMenu(true);
  });
}

const revealItems = document.querySelectorAll('.reveal-on-scroll');
if (revealItems.length && !reducedMotion && 'IntersectionObserver' in window) {
  document.documentElement.classList.add('motion-ready');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {rootMargin: '0px 0px -10% 0px', threshold: 0.08});
  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

const focusHashTarget = () => {
  const id = decodeURIComponent(window.location.hash.slice(1));
  const target = id ? document.getElementById(id) : null;
  if (!target) return;
  window.requestAnimationFrame(() => {
    target.focus({preventScroll: true});
    target.scrollIntoView({block: 'start', behavior: 'auto'});
  });
};

focusHashTarget();
window.addEventListener('hashchange', focusHashTarget);
window.addEventListener('load', focusHashTarget);

const trackedSections = ['about', 'work', 'ai-engineering', 'approach', 'contact']
  .map((id) => document.getElementById(id))
  .filter(Boolean);
const trackerLinks = document.querySelectorAll('[data-track]');

const setActiveSection = (id) => {
  trackerLinks.forEach((link) => {
    const active = link.dataset.track === id;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  });
};

if (trackedSections.length && trackerLinks.length && 'IntersectionObserver' in window) {
  const trackerObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) setActiveSection(entry.target.id);
    });
  }, {rootMargin: '-35% 0px -55% 0px', threshold: 0});
  trackedSections.forEach((section) => trackerObserver.observe(section));
}
