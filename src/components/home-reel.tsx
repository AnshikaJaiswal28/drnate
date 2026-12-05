import { useState } from 'react';
import { Play } from 'lucide-react';
import { homeReel } from '@/content/home-reel';
import { hybridVision } from '@/content/hos';
import heroCutout from '@/assets/nate-hero-cutout.png';

export function HomeReel() {
  const [playing, setPlaying] = useState(false);
  const src = homeReel.src + (homeReel.src.includes('?') ? '&' : '?') + 'autoplay=1';
  return <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 pb-14">
    <div className="home-reel">
      <div className="home-reel-copy">
        <span className="hos-pill">● Watch Dr. Nate</span>
        <h2 className="hos-title mt-4">Human + AI + <span className="hos-gold">hardware</span></h2>
        <p className="hos-lead mt-3">AI that moves the work. Business that scales. Motivation that moves people. One hybrid vision for building companies that last.</p>
        <ul className="home-reel-list">
          {hybridVision.map(h => <li key={h.word}><strong>{h.word}</strong><span>{h.copy}</span></li>)}
        </ul>
      </div>
      <div className="home-reel-frame">
        {playing
          ? <iframe title={homeReel.title} src={src} referrerPolicy="strict-origin-when-cross-origin" allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share" allowFullScreen />
          : <button type="button" className="reel-facade" onClick={() => setPlaying(true)} aria-label={`Play ${homeReel.title}`}>
              <img src={heroCutout} alt="" loading="lazy" decoding="async" />
              <span className="reel-facade-play"><Play size={30} fill="currentColor" /></span>
              <span className="reel-facade-label">PLAY THE REEL</span>
            </button>}
      </div>
    </div>
  </div>;
}
