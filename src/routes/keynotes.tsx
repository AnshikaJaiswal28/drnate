import { createFileRoute } from '@tanstack/react-router';
import { pageMetadata } from '@/lib/page-metadata';
import { Head, ClosingCta, GoldButton, MoreLink } from '@/components/nate';
import { keynotesPage } from '@/content/site';

export const Route = createFileRoute('/keynotes')({
  head: () => pageMetadata('Keynotes & Programs | Dr. Nate Schott', 'Keynotes and workshops from Dr. Nate Schott on leadership, Human + AI, turning vision into action, and reinvention after loss.', ''),
  component: KeynotesPage,
});

function KeynotesPage() {
  const { talks, method } = keynotesPage;
  return <main>
    <section className="hos-section hos-dark hos-hero">
      <div className="hos-container text-center max-w-4xl">
        <span className="hos-pill">● {keynotesPage.eyebrow}</span>
        <h1 className="hos-title hos-title-xl mt-6">{keynotesPage.title}</h1>
        <p className="hos-lead nate-lead mt-6 mx-auto">{keynotesPage.lead}</p>
      </div>
    </section>

    <section className="hos-section hos-light">
      <div className="hos-container">
        <Head eyebrow="Keynotes" a="Signature " b="talks" />
        <div className="grid lg:grid-cols-2 gap-6 mt-10">
          {talks.map((t, i) => <article key={t.title} id={`talk-${String(i + 1).padStart(2, '0')}`} className={`hos-card nate-talk ${i === talks.length - 1 && talks.length % 2 ? 'is-wide' : ''}`}>
            <div className="nate-talk-body">
              <span className="hos-num">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="hos-card-title mt-2">{t.title}</h3>
              {t.sub && <p className="hos-question">{t.sub}</p>}
              {t.copy.map(c => <p key={c.slice(0, 20)} className="mt-3">{c}</p>)}
              <ul className="brand-list mt-4">{t.points.map(p => <li key={p}>{p}</li>)}</ul>
              {t.tags.length > 0 && <ul className="nate-chips mt-5">{t.tags.map(g => <li key={g} className="brand-chip">{g}</li>)}</ul>}
            </div>
          </article>)}
        </div>
      </div>
    </section>

    <ClosingCta eyebrow={method.eyebrow} title={<>{method.titleA}<span className="hos-gold">{method.titleB}</span></>} copy={method.copy}>
      <MoreLink to="/human-operating-system">Explore the Human OS</MoreLink>
      <GoldButton to="/contact">Book a Keynote or Program</GoldButton>
    </ClosingCta>
  </main>;
}
