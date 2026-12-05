import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import parse, { Element, domToReact, type DOMNode, type HTMLReactParserOptions, attributesToProps } from 'html-react-parser';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import pages from '@/content/pages.json';
import brand from '@/content/brand.json';
import { editorialImages, pageImageSlots } from '@/content/editorial-images';
import { InstagramShowcase } from '@/components/instagram-showcase';
import { HosHomeSpotlight } from '@/components/hos-home';
import { VideoGallery } from '@/components/video-gallery';
import { HomeReel } from '@/components/home-reel';
import { HomeHumanAi, SignatureKeynotes, AboutChaptersFaq } from '@/components/brand-sections';
import heroCutout from '@/assets/nate-hero-cutout.png';
import { PhotoStrip } from '@/components/page-photos';

export type PageName = keyof typeof pages;
const paths: Record<string, '/' | '/about' | '/keynotes' | '/frameworks' | '/media' | '/contact'> = {
  'home': '/', 'about-the-origin': '/about', 'keynotes-speaking': '/keynotes', 'the-6-frameworks': '/frameworks', 'podcast-media': '/media', 'contact-hire-nate': '/contact', 'work-with-nate': '/contact',
};
const collectText = (items: DOMNode[]): string => items.map(item => item.type === 'text' ? item.data : item instanceof Element ? collectText(item.children as DOMNode[]) : '').join(' ');

export function SitePage({ page }: { page: PageName | 'contact' }) {
  const [notice, setNotice] = useState('');
  const [bookingMode, setBookingMode] = useState('keynote');
  const [filter, setFilter] = useState('All Episodes');
  const [speed, setSpeed] = useState('1.25x');
  const unavailable = (resource: string) => setNotice(`${resource} is not included in the supplied archive. Please contact Dr. Nate’s team for access.`);
  const options: HTMLReactParserOptions = {
    replace(node) {
      if (!(node instanceof Element)) return undefined;
      const props = attributesToProps(node.attribs);
      const linkProps = { ...props };
      delete linkProps['href'];
      const children = () => domToReact(node.children as DOMNode[], options);
      const text = node.children.map(c => c.type === 'text' ? c.data : c instanceof Element ? c.children.map(x => x.type === 'text' ? x.data : '').join(' ') : '').join(' ').trim();
      if (node.name === 'section' && page === 'media' && /VIRAL SOCIAL DISPATCHES/i.test(collectText(node.children as DOMNode[]))) return <VideoGallery />;
      if (node.name === 'section' && page === 'home' && node.attribs['id'] === 'social') return <InstagramShowcase />;
      if (node.name === 'section' && page === 'home' && node.attribs['id'] === 'programs') return <><HomeHumanAi />{domToReact([node] as DOMNode[], { replace: n => n === node ? undefined : options.replace!(n, 0) })}</>;
      if (node.name === 'section' && page === 'home' && node.attribs['id'] === 'podcast') return <><HosHomeSpotlight />{domToReact([node] as DOMNode[], { replace: n => n === node ? undefined : options.replace!(n, 0) })}</>;
      if (node.name === 'section' && page === 'keynotes' && /THE THREE SIGNATURE PLENARY TOPICS/i.test(collectText(node.children as DOMNode[]))) return <SignatureKeynotes />;
      if (node.name === 'section' && page === 'about' && /WANT DR\. NATE ON YOUR STAGE/i.test(collectText(node.children as DOMNode[]))) return <><AboutChaptersFaq />{domToReact([node] as DOMNode[], { replace: n => n === node ? undefined : options.replace!(n, 0) })}</>;
      if (node.name === 'section' && page === 'frameworks' && /REAL PRACTITIONER TRANSFORMATION PROOF/i.test(collectText(node.children as DOMNode[]))) return <section {...props}>{children()}<div className="max-w-7xl mx-auto"><PhotoStrip photos={['whiteboard', 'teamWorkshop', 'planReview']} /></div></section>;
      if (node.name === 'div' && node.attribs['data-home-reel']) return <HomeReel />;
      if (node.name === 'img' && node.attribs['data-hero-cutout']) return <img src={heroCutout} alt={node.attribs['alt']} className={node.attribs['class']} fetchPriority="high" />;
      if (node.name === 'img') {
        const slot = pageImageSlots[page]?.[Number(node.attribs['data-image-slot'])];
        if (slot) {
          const image = editorialImages[slot];
          return <img {...props} src={image.src} alt={`Editorial photo of Dr. Nate Schott: ${image.label.toLowerCase()}`} loading="lazy" className={`${node.attribs['class'] || ''} editorial-photo scene-${slot}`} />;
        }
        return <img {...props} loading="lazy" onError={e => { if (e.currentTarget.src !== brand.portrait) { e.currentTarget.src = brand.portrait; e.currentTarget.alt = 'Dr. Nate Schott official portrait'; } else { e.currentTarget.classList.add('image-unavailable'); e.currentTarget.removeAttribute('src'); } }} />;
      }
      if (node.name === 'a') {
        const href = node.attribs['href'] || '#';
        const route = paths[node.attribs['data-path'] || ''];
        if (route) return <Link {...linkProps} to={route}>{children()}</Link>;
        if (href === '#') {
          if (/Stream Dispatch/i.test(text)) return <Button variant="ghost" className={node.attribs['class']} onClick={() => unavailable('The episode recording')}>{children()}</Button>;
          if (/DOWNLOAD|download|Access Vault|Transcript/i.test(text)) return <Button variant="ghost" className={node.attribs['class']} onClick={() => unavailable(text || 'This resource')}>{children()}</Button>;
          return <Button variant="ghost" className={node.attribs['class']} onClick={() => setNotice('Please contact Dr. Nate’s team for the official terms, confidentiality policy, and representation information.')}>{children()}</Button>;
        }
        if (page === 'home') {
          const destination = /AI ACTION PLAN/i.test(text) ? '/action-plan' : /6 BLUEPRINTS/.test(text) ? '/frameworks' : /ORIGIN STORY/.test(text) ? '/about' : /CHECK DATE/.test(text) ? '/keynotes' : null;
          if (destination) return <Link {...linkProps} to={destination}>{children()}</Link>;
        }
      }
      if (node.name === 'form') return <form {...props} onSubmit={e => {
        e.preventDefault();
        setNotice(node.attribs['data-form-kind'] === 'dossier' ? 'The 44-page dossier was not supplied. No email has been sent. Please contact Dr. Nate’s team for the official resource.' : node.attribs['data-form-kind'] === 'newsletter' ? 'Newsletter delivery is not connected yet. Your email has not been subscribed.' : 'Your inquiry has been prepared, but delivery is not connected yet. No booking has been made or message sent.');
      }}>{children()}</form>;
      if (node.name === 'button') {
        const id = node.attribs['id'];
        if (id === 'tab-keynote' || id === 'tab-advisory') {
          const mode = id === 'tab-keynote' ? 'keynote' : 'advisory';
          return <Button type="button" variant="ghost" aria-pressed={bookingMode === mode} className={`booking-tab ${bookingMode === mode ? 'is-active' : ''}`} onClick={() => setBookingMode(mode)}>{children()}</Button>;
        }
        if (['All Episodes', 'M&A & Equity', 'AI & Ops', 'Mindset'].includes(text)) return <Button variant="ghost" aria-pressed={filter === text} className={`episode-filter ${filter === text ? 'is-active' : ''}`} onClick={() => setFilter(text)}>{children()}</Button>;
        if (/^1\.(0|25|5)x$/.test(text)) return <Button variant="ghost" aria-pressed={speed === text} className={`speed-control ${speed === text ? 'is-active' : ''}`} onClick={() => setSpeed(text)}>{children()}</Button>;
        const isSubmit = node.attribs['type'] === 'submit';
        return <Button {...props} variant="ghost" type={isSubmit ? 'submit' : 'button'} aria-label={id === 'playBtn' ? 'Play featured episode' : node.attribs['title'] || undefined} className={node.attribs['class']} onClick={isSubmit ? undefined : () => unavailable(/Transcript/.test(node.attribs['title'] || '') ? 'The episode transcript' : 'The audio or video recording')}>{children()}</Button>;
      }
      if (page === 'media' && node.name === 'div' && node.attribs['class']?.includes('hover:bg-navy-elevated') && node.attribs['class']?.includes('group')) {
        const raw = collectText(node.children as DOMNode[]);
        const category = raw.includes('092') || raw.includes('090') ? 'AI & Ops' : 'M&A & Equity';
        if (filter !== 'All Episodes' && filter !== category) return <></>;
      }
      if (page === 'media' && node.name === 'div' && node.attribs['class']?.includes('cursor-pointer') && node.attribs['class']?.includes('p-3')) return <div {...props} role="button" tabIndex={0} onClick={() => unavailable('The episode recording')} onKeyDown={e => { if (e.key === 'Enter') unavailable('The episode recording'); }}>{children()}</div>;
      if (node.name === 'input' && node.attribs['placeholder']?.includes('Q3 Annual Summit') && bookingMode === 'advisory') return <input {...props} aria-label="Organization size" placeholder="Annual production / number of locations" />;
      if (node.name === 'textarea' && bookingMode === 'advisory') return <textarea {...props} placeholder="Describe your organization, AI and operational challenges, and advisory objectives..." />;
      if (node.name === 'label' && bookingMode === 'advisory' && text === 'TARGET DATE / AUDIENCE SIZE') return <label {...props}>ANNUAL PRODUCTION / LOCATIONS</label>;
      return undefined;
    },
  };
  const html = page === 'contact' ? pages.home.slice(pages.home.indexOf('<section', pages.home.indexOf('id="booking"') - 300)) : pages[page];
  // Contact reuses the exact supplied booking section, without duplicating the other home sections.
  const contactStart = pages.home.lastIndexOf('<section', pages.home.indexOf('id="booking"'));
  const contactHtml = `<main class="contact-page">${pages.home.slice(contactStart, pages.home.indexOf('</section>', contactStart) + 10)}</main>`;
  let imageSlot = 0;
  const annotatedHtml = (page === 'contact' ? contactHtml : html).replace(/<img\b/g, () => `<img data-image-slot="${imageSlot++}"`);
  return <>
    <div className={`supplied-page ${page === 'home' ? 'home-page' : 'detail-page'}`}>{parse(annotatedHtml, options)}</div>
    {page === 'media' && filter === 'Mindset' && <p className="filter-empty" role="status">No mindset episodes are included in this archive.</p>}
    <Dialog open={!!notice} onOpenChange={open => { if (!open) setNotice(''); }}>
      <DialogContent><DialogHeader><DialogTitle>Dr. Nate Schott — Executive team</DialogTitle><DialogDescription>{notice}</DialogDescription></DialogHeader><Button onClick={() => setNotice('')}>Close</Button></DialogContent>
    </Dialog>
  </>;
}