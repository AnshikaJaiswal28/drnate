import { Link } from '@tanstack/react-router';
import { ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { hosPhases } from '@/content/hos';
import { HosLensTabs } from '@/components/hos-lens-tabs';

/** Two home sections (dark then light) so the site's dark/light rhythm stays intact. */
export function HosHomeSpotlight() {
  return <>
    <section id="human-operating-system" className="hos-section hos-dark">
      <div className="hos-container">
        <span className="hos-pill">● New signature framework</span>
        <h2 className="hos-title mt-6">The Human <span className="hos-gold">Operating System™</span></h2>
        <p className="hos-lead mt-6 max-w-3xl">People are not short of advice or AI tools. They are short of alignment, accompaniment, and an operating system that survives contact with real life, the human layer that makes AI work.</p>
        <div className="grid md:grid-cols-3 gap-5 mt-12">
          {hosPhases.map((p, i) => <div key={p.word} className="hos-card"><span className="hos-num">0{i + 1}</span><h3 className="hos-card-title mt-2">{p.word}</h3><p className="hos-gold-text">{p.line}</p><p className="mt-3">{p.copy}</p></div>)}
        </div>
        <blockquote className="hos-quote mt-12">“I do not talk at people from the finish line. I walk beside them while the next chapter is built.”<cite>— Dr. Nate Schott</cite></blockquote>
      </div>
    </section>
    <section className="hos-section hos-light">
      <div className="hos-container">
        <p className="hos-eyebrow">One architecture • two doorways</p>
        <h2 className="hos-title mt-3">The maps don’t change. <span className="hos-blue">The doorway does.</span></h2>
        <div className="mt-8"><HosLensTabs compact /></div>
        <Button asChild className="hos-cta mt-10"><Link to="/human-operating-system">EXPLORE THE HUMAN OPERATING SYSTEM <ArrowUpRight size={16} /></Link></Button>
      </div>
    </section>
  </>;
}
