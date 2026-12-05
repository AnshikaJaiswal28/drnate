import { useState } from 'react';
import { ArrowUpRight, Instagram, Play, Youtube, Film } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { videos, embedUrl, watchUrl, instagramProfile, instagramHandle, type Video } from '@/content/videos';

const icons = { instagram: Instagram, youtube: Youtube, vimeo: Film };

export function VideoGallery() {
  const categories = ['All', ...Array.from(new Set(videos.map(v => v.category))), ...(videos.some(v => v.source === 'vimeo') ? [] : ['Vimeo'])];
  const [filter, setFilter] = useState('All');
  const [open, setOpen] = useState<Video | null>(null);
  const list = filter === 'All' ? videos : videos.filter(v => v.category === filter);
  return <section className="hos-section hos-light" aria-labelledby="video-gallery-heading">
    <div className="hos-container">
      <div className="vg-head">
        <div>
          <p className="hos-eyebrow">Video dispatches</p>
          <h2 id="video-gallery-heading" className="hos-title">Watch Dr. Nate</h2>
          <p className="hos-body">Real reels from {instagramHandle}, plus keynotes and interviews.</p>
        </div>
        <Button asChild><a href={instagramProfile} target="_blank" rel="noopener noreferrer">Follow {instagramHandle} <ArrowUpRight size={16} /></a></Button>
      </div>
      <div className="vg-tabs" role="tablist">{categories.map(c => <button key={c} role="tab" aria-selected={filter === c} className="vg-tab" onClick={() => setFilter(c)}>{c}</button>)}</div>
      {list.length === 0
        ? <p className="vg-empty">Vimeo keynotes are coming soon.</p>
        : <div className="vg-grid">{list.map(v => {
          const Icon = icons[v.source];
          return <button key={v.source + v.id} className="vg-card" onClick={() => setOpen(v)} aria-label={`Play ${v.title}`}>
            <div className="vg-poster">{v.cover && <img className="vg-cover" src={v.cover} alt="" loading="lazy" />}<Icon size={22} className="vg-src" /><span className="vg-play"><Play size={26} fill="currentColor" /></span>{v.date && <span className="vg-date">{v.date}</span>}</div>
            <div className="vg-body"><strong>{v.title}</strong><p>{v.hook}</p></div>
          </button>;
        })}</div>}
    </div>
    <Dialog open={!!open} onOpenChange={o => !o && setOpen(null)}>
      <DialogContent className="vg-dialog">
        {open && <>
          <DialogHeader><DialogTitle>{open.title}</DialogTitle><DialogDescription>{open.hook}</DialogDescription></DialogHeader>
          <div className={open.vertical ? 'vg-frame vg-vertical' : 'vg-frame'}>
            <iframe src={embedUrl(open)} title={open.title} allow="autoplay; fullscreen; picture-in-picture; encrypted-media" allowFullScreen />
          </div>
          <a className="vg-out" href={watchUrl(open)} target="_blank" rel="noopener noreferrer">Open on {open.source === 'instagram' ? 'Instagram' : open.source === 'vimeo' ? 'Vimeo' : 'YouTube'} <ArrowUpRight size={14} /></a>
        </>}
      </DialogContent>
    </Dialog>
  </section>;
}
