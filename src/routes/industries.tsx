import { createFileRoute } from '@tanstack/react-router';
import { pageMetadata } from '@/lib/page-metadata';
import { Head, PageHero, ClosingCta, GoldButton } from '@/components/nate';
import { industriesPage } from '@/content/site';
import photo from '@/assets/nate/industries-photo.jpg';

export const Route = createFileRoute('/industries')({
  head: () => pageMetadata('Industries | Dr. Nate Schott', 'Healthcare, wellness, education and fintech: where Dr. Nate Schott works with leaders across the Middle East and the United States.', ''),
  component: IndustriesPage,
});

function IndustriesPage() {
  const { experience, blocks, cta } = industriesPage;
  return <main>
    <PageHero eyebrow={industriesPage.eyebrow} a={industriesPage.titleA} b={industriesPage.titleB} lead={industriesPage.lead} />

    <section className="hos-section hos-light">
      <div className="hos-container">
        <div className="photo-story nate-photo-story">
          <figure className="photo-frame"><img src={photo} alt="Dr. Nate Schott presenting Practice Leadership and Growth" width={1040} height={650} loading="lazy" decoding="async" /></figure>
          <div className="min-w-0">
            <Head eyebrow={experience.eyebrow} a={experience.titleA} b={experience.titleB} />
            {experience.body.map(p => <p key={p.slice(0, 20)} className="hos-body mt-5">{p}</p>)}
          </div>
        </div>
      </div>
    </section>

    <section className="hos-section nate-soft">
      <div className="hos-container grid gap-6">
        {blocks.map((x, i) => <article key={x.id} id={x.id} className="hos-card nate-ind">
          <div>
            <span className="hos-num">{String(i + 1).padStart(2, '0')}</span>
            <h2 className="hos-title nate-ind-title mt-2">{x.name}{x.sub && <small className="nate-sub">{x.sub}</small>}</h2>
            <p className="hos-body mt-4">{x.intro}</p>
          </div>
          <div className="nate-ind-cols">
            <div><p className="hos-card-label">{x.leftTitle}</p><ul className="brand-list mt-3">{x.left.map(w => <li key={w}>{w}</li>)}</ul></div>
            <div><p className="hos-card-label">Where he helps</p><ul className="brand-list mt-3">{x.right.map(w => <li key={w}>{w}</li>)}</ul></div>
          </div>
        </article>)}
      </div>
    </section>

    <ClosingCta eyebrow={cta.eyebrow} title={cta.title} copy={cta.copy}>
      <GoldButton to="/contact">Start the Conversation</GoldButton>
    </ClosingCta>
  </main>;
}
