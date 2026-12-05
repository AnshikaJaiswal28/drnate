import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowUpRight, ArrowRight, ArrowLeft, Play, Quote, User, Brain, Heart, Compass, Flag, Eye, Scale } from 'lucide-react';
import { Button } from '@/components/ui/button';
import heroPoster from '@/assets/nate/hero-poster.jpg';
import heroVideo from '@/assets/nate/hero.mp4';
import { contact, hosDiagram, reels, stats } from '@/content/site';

/** Section heading in the site's editorial style: eyebrow with an Aqua Splash rule, navy serif title with an italic accent. */
export function Head({ eyebrow, a, b, copy, center, gold, as = 'h2' }: { eyebrow?: string; a: ReactNode; b?: ReactNode; copy?: ReactNode; center?: boolean; gold?: boolean; as?: 'h1' | 'h2' }) {
  const T = as;
  return <div className={center ? 'nate-head is-center' : 'nate-head'}>
    {eyebrow && <p className="hos-eyebrow">{eyebrow}</p>}
    <T className={`hos-title ${as === 'h1' ? 'hos-title-xl' : ''} mt-3`}>{a}{b && <span className={gold ? 'hos-gold' : 'hos-blue'}>{b}</span>}</T>
    {copy && <p className="hos-lead nate-lead mt-5">{copy}</p>}
  </div>;
}

/** Page hero: copy on the left, photo on the right (or copy only). */
export function PageHero({ eyebrow, a, b, lead, photo, photoAlt, caption, children }: { eyebrow: string; a: ReactNode; b?: ReactNode; lead: ReactNode; photo?: string; photoAlt?: string; caption?: string; children?: ReactNode }) {
  const copy = <>
    <span className="hos-pill">● {eyebrow}</span>
    <h1 className="hos-title hos-title-xl mt-6">{a}{b && <span className="hos-gold">{b}</span>}</h1>
    <p className="hos-lead mt-6 max-w-3xl">{lead}</p>
    {children}
  </>;
  return <section className="hos-section hos-dark hos-hero">
    <div className="hos-container">
      {photo
        ? <div className="hero-split"><div className="min-w-0">{copy}</div><figure className="hero-photo"><img src={photo} alt={photoAlt || ''} width={1040} height={650} fetchPriority="high" />{caption && <figcaption>{caption}</figcaption>}</figure></div>
        : <div className="max-w-4xl">{copy}</div>}
    </div>
  </section>;
}

export function GoldButton({ to, hash, children }: { to: string; hash?: string; children: ReactNode }) {
  return <Button asChild className="hos-cta"><Link to={to as '/'} hash={hash}>{children} <ArrowUpRight size={16} /></Link></Button>;
}

export function MoreLink({ to, hash, children }: { to: string; hash?: string; children: ReactNode }) {
  return <Link to={to as '/'} hash={hash} className="brand-more">{children} <ArrowUpRight size={14} /></Link>;
}

/** Home hero: the same layout as before, with the studio video in the picture frame. */
export function HomeHero({ eyebrow, line1, line2, lead }: { eyebrow: string[]; line1: string; line2: string; lead: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  // The banner video plays on its own, muted and on a loop. If a browser holds it back, it starts on the first tap, key press or scroll.
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    const play = () => { if (v.paused) v.play().catch(() => {}); };
    const wake = ['pointerdown', 'touchstart', 'keydown', 'scroll'] as const;
    const onFirst = () => { play(); wake.forEach(e => window.removeEventListener(e, onFirst)); };
    play();
    v.addEventListener('canplay', play);
    wake.forEach(e => window.addEventListener(e, onFirst, { passive: true }));
    return () => { v.removeEventListener('canplay', play); wake.forEach(e => window.removeEventListener(e, onFirst)); };
  }, []);
  return <section className="hero-stage nate-hero relative w-full overflow-hidden">
    <div aria-hidden="true" className="hero-glow" />
    <div aria-hidden="true" className="hero-word">Human + AI</div>
    <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 hero-grid nate-hero-grid">
      <div className="hero-copy">
        <div className="hero-eyebrow"><span className="nate-dot" />{eyebrow.map((e, i) => <span key={e}>{i > 0 && <span className="nate-sep">|</span>}{e}</span>)}</div>
        <h1 className="font-display hero-title">
          <span className="block hero-line-1">{line1}</span>
          <span className="block hero-line-2"><em>{line2}</em></span>
        </h1>
        <p className="nate-hero-lead">{lead}</p>
        <div className="flex flex-wrap items-center gap-4">
          <Button asChild className="hos-cta"><Link to="/contact">TALK TO DR. NATE <ArrowUpRight size={16} /></Link></Button>
          <Button asChild variant="outline" className="nate-ghost"><Link to="/about">READ DR. NATE'S STORY</Link></Button>
        </div>
      </div>
      <div className="nate-hero-figure">
        <div aria-hidden="true" className="hero-ring" />
        <div className="nate-hero-video">
          <video ref={ref} autoPlay muted loop playsInline preload="auto" poster={heroPoster} aria-label="Dr. Nate Schott speaking in the studio">
            <source src={heroVideo} type="video/mp4" />
          </video>
        </div>
      </div>
    </div>
  </section>;
}

const leftIcons = [User, Brain, Heart];
const rightIcons = [Compass, Flag, Eye];

/** The Human OS diagram: Identity, Beliefs, Feelings | Human OS + Decision Rules | Purpose, Mission, Vision. */
export function HosDiagram() {
  return <div className="nate-hos" aria-label="The Human OS: identity, beliefs and feelings, decision rules, purpose, mission and vision">
    <ul className="nate-hos-col is-left">{hosDiagram.left.map((w, i) => { const I = leftIcons[i]; return <li key={w}><span>{w}</span><i><I size={20} strokeWidth={1.5} /></i></li>; })}</ul>
    <div className="nate-hos-core">
      <div className="nate-hos-circle">Human<br />OS</div>
      <div className="nate-hos-rules"><Scale size={18} strokeWidth={1.5} /><span>{hosDiagram.core}</span></div>
    </div>
    <ul className="nate-hos-col is-right">{hosDiagram.right.map((w, i) => { const I = rightIcons[i]; return <li key={w}><i><I size={20} strokeWidth={1.5} /></i><span>{w}</span></li>; })}</ul>
  </div>;
}

export function StatCards() {
  return <div className="nate-stats">{stats.map(s => <div key={s.label} className="nate-stat">
    <strong className="font-display">{s.value}</strong>
    <span>{s.label}</span>
  </div>)}</div>;
}

/** Instagram reels: a scrolling row; each reel plays in place when clicked. */
export function ReelsRail() {
  const rail = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState<string | null>(null);
  const scroll = (dir: number) => { const el = rail.current; if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' }); };
  return <div className="nate-reels">
    <div className="nate-reels-track" ref={rail} tabIndex={0} aria-label="Instagram reels from Dr. Nate">
      {reels.map((r, i) => <article key={r.id} className="ig-post nate-reel">
        <div className="nate-reel-frame">
          {playing === r.id
            ? <video src={r.src} poster={r.poster} controls autoPlay playsInline aria-label={`Dr. Nate Schott video ${i + 1} of ${reels.length}`} />
            : <button type="button" className="nate-reel-cover" onClick={() => setPlaying(r.id)} aria-label={`Play Dr. Nate Schott video ${i + 1} of ${reels.length}`}>
                <img src={r.poster} alt="" loading="lazy" decoding="async" />
                <span className="ig-post-play nate-reel-play"><Play size={22} fill="currentColor" /></span>
              </button>}
        </div>
        <a className="ig-post-foot" href={contact.instagram} target="_blank" rel="noopener noreferrer">Open on Instagram <ArrowUpRight size={14} /></a>
      </article>)}
    </div>
    <div className="nate-reels-nav">
      <button type="button" onClick={() => scroll(-1)} aria-label="Previous videos"><ArrowLeft size={18} /></button>
      <button type="button" onClick={() => scroll(1)} aria-label="Next videos"><ArrowRight size={18} /></button>
    </div>
  </div>;
}

export function YouTubeGrid({ ids }: { ids: string[] }) {
  return <div className="nate-yt-grid">{ids.map((id, i) => <div key={id} className="nate-yt">
    <iframe src={`https://www.youtube-nocookie.com/embed/${id}?rel=0`} title={`Dr. Nate Schott video ${i + 1}`} loading="lazy" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
  </div>)}</div>;
}

export function Testimonials({ items }: { items: { quote: string; who: string }[] }) {
  return <div className="nate-quotes">{items.map(t => <figure key={t.who} className="hos-card nate-quote-card">
    <Quote size={26} className="nate-quote-mark" />
    <blockquote>{t.quote}</blockquote>
    <figcaption>— {t.who}</figcaption>
  </figure>)}</div>;
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return <div className="mt-8 space-y-3">{items.map(f => <details key={f.q} className="hos-card brand-faq"><summary>{f.q}</summary><p className="mt-3">{f.a}</p></details>)}</div>;
}

/** Light Aqua closing band used at the end of a page. */
export function ClosingCta({ eyebrow, title, copy, children }: { eyebrow: string; title: ReactNode; copy?: ReactNode; children?: ReactNode }) {
  return <section className="hos-section surface-aqua nate-closing">
    <div className="hos-container text-center">
      <span className="hos-pill">● {eyebrow}</span>
      <h2 className="hos-title mt-5">{title}</h2>
      {copy && <p className="hos-lead nate-closing-copy mt-5">{copy}</p>}
      {children && <div className="nate-closing-actions mt-9">{children}</div>}
    </div>
  </section>;
}
