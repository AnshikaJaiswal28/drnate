import { useEffect } from 'react';
import { useLocation } from '@tanstack/react-router';

const REVEAL = 'main section, .supplied-page > * > section, .hos-section, .site-footer .footer-grid > div';
const STAGGER = '.hos-card, .ig-post, .vg-card, .hos-tab, .home-reel-list li, [class*="grid"] > article, [class*="grid"] > a, .footer-grid > div';
const HEAD = 'h1, h2, .hos-title, .hos-eyebrow, .hos-pill';
const NUM = /^(\$?)(\d{1,3}(?:,\d{3})*|\d+)(\.\d+)?([MKB%+]*\+?)$/;

function countUp(el: HTMLElement) {
  const raw = (el.textContent ?? '').trim();
  const m = raw.match(NUM);
  if (!m) return;
  const target = Number((m[2] ?? '0').replace(/,/g, '') + (m[3] ?? ''));
  if (!Number.isFinite(target) || target < 2) return;
  const dec = (m[3] ?? '').length ? (m[3] ?? '').length - 1 : 0;
  const start = performance.now();
  const dur = 1100;
  const tick = (t: number) => {
    const p = Math.min(1, (t - start) / dur);
    const v = target * (1 - Math.pow(1 - p, 3));
    el.textContent = `${m[1] ?? ''}${dec ? v.toFixed(dec) : Math.round(v).toLocaleString('en-US')}${m[4] ?? ''}`;
    if (p < 1) requestAnimationFrame(tick); else { el.textContent = raw; el.classList.add('count-done'); }
  };
  requestAnimationFrame(tick);
}

/** Adds kinetic scroll reveals, staggered grids, count-ups and header state. Content stays visible without JS. */
export function SiteMotion() {
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => document.documentElement.classList.toggle('is-scrolled', window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const root = document.documentElement;
    root.classList.add('motion-ready');
    const io = new IntersectionObserver(entries => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const el = e.target as HTMLElement;
        el.classList.add('is-in');
        if (el.dataset['count'] !== undefined) countUp(el);
        io.unobserve(el);
      }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    let frame = 0;
    const run = () => {
      const vh = window.innerHeight;
      const mark = (el: Element, cls: string, delay = 0) => {
        const h = el as HTMLElement;
        if (h.classList.contains('kin')) return;
        if (h.closest('[role="dialog"], .site-header, .announcement')) return;
        // Leave above-the-fold content alone so the hero paints instantly.
        if (h.getBoundingClientRect().top < vh * 0.85) return;
        h.classList.add('kin', cls);
        if (delay) h.style.setProperty('--kin-delay', `${delay}ms`);
        io.observe(h);
      };
      document.querySelectorAll(HEAD).forEach(el => mark(el, 'kin-head'));
      document.querySelectorAll(STAGGER).forEach(el => {
        const i = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
        mark(el, 'kin-pop', Math.min(i, 7) * 75);
      });
      document.querySelectorAll(REVEAL).forEach(el => mark(el, 'kin-rise'));
      document.querySelectorAll<HTMLElement>('main *, .supplied-page *').forEach(el => {
        if (el.children.length || el.closest('.site-header')) return;
        const t = (el.textContent ?? '').trim();
        if (t.length > 8 || !NUM.test(t) || !/[$MK+%]/.test(t)) return;
        el.dataset['count'] = '';
        if (el.getBoundingClientRect().top < vh) countUp(el); else io.observe(el);
      });
      document.querySelectorAll('img:not([fetchpriority="high"])').forEach(img => img.setAttribute('decoding', 'async'));
    };
    // Wait until the page has finished hydrating before touching its DOM.
    const schedule = () => { frame = window.setTimeout(() => requestAnimationFrame(run), 300); };
    if (document.readyState === 'complete') schedule(); else window.addEventListener('load', schedule, { once: true });
    return () => { window.clearTimeout(frame); window.removeEventListener('load', schedule); io.disconnect(); };
  }, [pathname]);

  return null;
}
