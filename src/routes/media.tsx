import { createFileRoute } from '@tanstack/react-router';
import { ArrowUpRight, Youtube } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { pageMetadata } from '@/lib/page-metadata';
import { Head, YouTubeGrid, Testimonials, GoldButton } from '@/components/nate';
import { mediaPage, contact } from '@/content/site';

export const Route = createFileRoute('/media')({
  head: () => pageMetadata('Media | Dr. Nate Schott', 'Watch Dr. Nate Schott: talks, conversations and stories of leaders rebuilding.', ''),
  component: MediaPage,
});

function MediaPage() {
  const { upcoming } = mediaPage;
  return <main>
    <section className="hos-section hos-dark hos-hero">
      <div className="hos-container text-center max-w-4xl">
        <span className="hos-pill">● {mediaPage.eyebrow}</span>
        <h1 className="hos-title hos-title-xl mt-6">{mediaPage.title}</h1>
        <p className="hos-lead nate-lead mt-6 mx-auto">{mediaPage.lead}</p>
      </div>
    </section>

    <section className="hos-section hos-light">
      <div className="hos-container">
        <div className="vg-head">
          <div><p className="hos-eyebrow"><Youtube size={14} className="inline -mt-0.5 mr-1" />Videos</p><h2 className="hos-title mt-3">Watch <span className="hos-blue">Dr. Nate</span></h2></div>
          <Button asChild variant="outline" className="nate-ghost"><a href={contact.instagram} target="_blank" rel="noopener noreferrer">{contact.instagramHandle} <ArrowUpRight size={16} /></a></Button>
        </div>
        <YouTubeGrid ids={mediaPage.videos} />
      </div>
    </section>

    <section className="hos-section surface-aqua">
      <div className="hos-container nate-split">
        <div>
          <p className="hos-eyebrow">{upcoming.eyebrow}</p>
          <h2 className="hos-title mt-3">{upcoming.title}</h2>
          <p className="nate-callout-meta mt-3">{upcoming.meta}</p>
        </div>
        <div>
          <p className="hos-body">{upcoming.copy}</p>
          <div className="mt-8"><GoldButton to="/contact">Book a Meeting</GoldButton></div>
        </div>
      </div>
    </section>

    <section className="hos-section nate-soft">
      <div className="hos-container">
        <Head eyebrow="Testimonials" a="In their " b="words" />
        <Testimonials items={mediaPage.testimonials} />
      </div>
    </section>
  </main>;
}
