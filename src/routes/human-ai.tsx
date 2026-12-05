import { createFileRoute } from '@tanstack/react-router';
import { pageMetadata } from '@/lib/page-metadata';
import { Head, PageHero, GoldButton } from '@/components/nate';
import { humanAiPage } from '@/content/site';
import heroPhoto from '@/assets/nate/human-ai-photo.jpg';

export const Route = createFileRoute('/human-ai')({
  head: () => pageMetadata('Human + AI | Dr. Nate Schott', 'Dr. Nate Schott helps leaders decide what AI should prepare or perform, where human judgment has to stay, and who answers for the outcome.', ''),
  component: HumanAiPage,
});

const Num = ({ n }: { n: number }) => <span className="hos-num">{String(n + 1).padStart(2, '0')}</span>;

function HumanAiPage() {
  const { view, hybrid, people, boards, ways, upcoming, book } = humanAiPage;
  return <main>
    <PageHero eyebrow={humanAiPage.eyebrow} a={humanAiPage.titleA} b={humanAiPage.titleB} lead={humanAiPage.lead} />

    <section className="hos-section hos-light">
      <div className="hos-container">
        <div className="photo-story nate-photo-story">
          <figure className="photo-frame"><img src={heroPhoto} alt="Dr. Nate Schott speaking in front of a digital screen" width={1152} height={720} loading="lazy" decoding="async" /></figure>
          <div className="min-w-0">
            <Head eyebrow={view.eyebrow} a={view.titleA} b={view.titleB} />
            <p className="hos-body mt-5">{view.copy}</p>
          </div>
        </div>
        <blockquote className="hos-quote mt-14">“{view.quote}”<cite>— Dr. Nate Schott</cite></blockquote>
      </div>
    </section>

    <section className="hos-section surface-aqua">
      <div className="hos-container">
        <Head eyebrow={hybrid.eyebrow} a={hybrid.titleA} b={hybrid.titleB} copy={hybrid.copy} />
        <div className="grid md:grid-cols-3 gap-5 mt-10">{hybrid.items.map(h => <div key={h.n} className="hos-card"><p className="hos-card-label">{h.n}</p><h3 className="hos-card-title mt-2">{h.title}</h3><p className="mt-3">{h.copy}</p></div>)}</div>
      </div>
    </section>

    <section className="hos-section hos-light">
      <div className="hos-container">
        <Head eyebrow={people.eyebrow} a={people.titleA} b={people.titleB} copy={people.copy} />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">{people.items.map(h => <div key={h.n} className="hos-card"><p className="hos-card-label">{h.n}</p><h3 className="hos-card-title mt-2">{h.title}</h3><p className="mt-3">{h.copy}</p></div>)}</div>
      </div>
    </section>

    <section className="hos-section nate-soft">
      <div className="hos-container nate-split">
        <div>
          <Head eyebrow={boards.eyebrow} a={boards.titleA} b={boards.titleB} gold />
          <p className="hos-body mt-5">{boards.copy}</p>
        </div>
        <div className="hos-card">
          <ol className="space-y-5">{boards.questions.map((q, i) => <li key={q} className="flex gap-4"><Num n={i} /><span className="text-lg">{q}</span></li>)}</ol>
        </div>
      </div>
    </section>

    <section className="hos-section hos-light">
      <div className="hos-container">
        <Head eyebrow={ways.eyebrow} a={ways.titleA} b={ways.titleB} />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">{ways.items.map(w => <div key={w.n} className="hos-card"><span className="hos-num">{w.n}</span><h3 className="hos-card-title mt-2">{w.title}</h3><p className="mt-3">{w.copy}</p></div>)}</div>
        <p className="hos-body mt-8">{ways.note}</p>
      </div>
    </section>

    <section className="hos-section nate-soft">
      <div className="hos-container grid lg:grid-cols-2 gap-6">
        <div className="brand-callout nate-callout">
          <div>
            <p className="hos-card-label">{upcoming.eyebrow}</p>
            <h2 className="hos-card-title nate-callout-title mt-2">{upcoming.title}</h2>
            <p className="nate-callout-meta mt-2">{upcoming.meta}</p>
            <p className="mt-4">{upcoming.copy}</p>
          </div>
          <GoldButton to="/contact">{upcoming.cta}</GoldButton>
        </div>
        <div className="hos-card nate-callout">
          <div>
            <p className="hos-card-label">{book.eyebrow}</p>
            <h2 className="hos-card-title nate-callout-title mt-2">{book.title}</h2>
            <p className="mt-4">{book.copy}</p>
          </div>
        </div>
      </div>
    </section>
  </main>;
}
