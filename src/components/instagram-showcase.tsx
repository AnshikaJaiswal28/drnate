import { ArrowUpRight, Instagram } from 'lucide-react';
import { Button } from '@/components/ui/button';
import brand from '@/content/brand.json';
import { instagramProfile, instagramHandle, videos, watchUrl } from '@/content/videos';

const latest = videos
  .filter(v => v.source === 'instagram')
  .sort((a, b) => Date.parse(b.date) - Date.parse(a.date))
  .slice(0, 6);

export function InstagramShowcase() {
  return <section id="social" className="instagram-showcase" aria-labelledby="instagram-heading">
    <div className="site-container">
      <div className="instagram-heading">
        <div><p className="instagram-eyebrow"><Instagram size={16} /> THE CONVERSATION CONTINUES</p><h2 id="instagram-heading">Dr. Nate, beyond the stage.</h2><p>Leadership. Perspective. Unfiltered conversations.</p></div>
        <Button asChild><a href={instagramProfile} target="_blank" rel="noopener noreferrer">Explore Instagram <ArrowUpRight size={16} /></a></Button>
      </div>
      <div className="instagram-profile"><img src={brand.portrait} alt="Dr. Nate Schott" loading="lazy" /><div><strong>{instagramHandle}</strong><p>Dr. Nate Schott</p></div><Instagram size={24} /></div>
      <div className="ig-post-grid">{latest.map(v =>
        <a key={v.id} className="ig-post" href={watchUrl(v)} target="_blank" rel="noopener noreferrer" aria-label={`Watch "${v.title}" on Instagram`}>
          {v.cover && <div className="ig-post-cover"><img src={v.cover} alt={`Cover of the reel "${v.title}"`} loading="lazy" /></div>}
          <div className="ig-post-top"><span><Instagram size={14} /> REEL</span><time>{v.date}</time></div>
          <h3>{v.title}</h3>
          <p>“{v.hook}”</p>
          <div className="ig-post-foot">Watch on Instagram <ArrowUpRight size={14} /></div>
        </a>)}
      </div>
    </div>
  </section>;
}
