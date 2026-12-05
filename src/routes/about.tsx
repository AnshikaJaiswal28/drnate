import { createFileRoute } from '@tanstack/react-router';
import { pageMetadata } from '@/lib/page-metadata';
import { Head, PageHero, Faq, GoldButton } from '@/components/nate';
import { aboutHero, builder, milestones, inHisWords, fallLessons, chapters, faqs } from '@/content/site';
import builderPhoto from '@/assets/nate/about-builder-photo.jpg';
import logoTnpti from '@/assets/nate/logo-tnpti.png';
import logoPlg from '@/assets/nate/logo-plg.png';
import logoAretex from '@/assets/nate/logo-aretex.png';

export const Route = createFileRoute('/about')({
  head: () => pageMetadata('About Dr. Nate Schott | Serial Entrepreneur & Advisor', 'Serial entrepreneur, advisor and creator of the Human Operating System™. More than 30 years of building companies in healthcare, education and beyond.', ''),
  component: AboutPage,
});

const logos = [
  { src: logoTnpti, name: 'Tennessee Professional Training Institute', alt: 'TN Professional Training Institute logo' },
  { src: logoPlg, name: 'Practice Leadership and Growth', alt: 'Practice Leadership and Growth logo' },
  { src: logoAretex, name: 'AreteX Ventures', alt: 'AreteX logo' },
];

function AboutPage() {
  return <main>
    <PageHero eyebrow={aboutHero.eyebrow} a={aboutHero.title} lead={aboutHero.copy} />

    {/* A builder first */}
    <section className="hos-section hos-light">
      <div className="hos-container">
        <div className="photo-story nate-photo-story">
          <figure className="photo-frame"><img src={builderPhoto} alt="Dr. Nate Schott speaking in front of the Practice Leadership and Growth screen" width={1152} height={720} loading="lazy" decoding="async" /></figure>
          <div className="min-w-0">
            <Head eyebrow={builder.eyebrow} a="A builder " b="first" />
            <div className="mt-5">{builder.body.map(p => <p key={p.slice(0, 20)} className="hos-body mb-4">{p}</p>)}</div>
          </div>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-12">{builder.ventures.map(v => <div key={v.title} className="hos-card"><p className="hos-card-label">{v.tag}</p><h3 className="hos-card-title mt-2">{v.title}</h3><p className="mt-3">{v.copy}</p></div>)}</div>
        <p className="hos-eyebrow mt-16 text-center">Companies He Founded and Built</p>
        <div className="nate-logos mt-6">{logos.map(l => <figure key={l.name}><div><img src={l.src} alt={l.alt} loading="lazy" decoding="async" /></div><figcaption>{l.name}</figcaption></figure>)}</div>
      </div>
    </section>

    {/* The Architect's Milestones */}
    <section className="hos-section nate-soft">
      <div className="hos-container">
        <Head eyebrow={milestones.eyebrow} a={milestones.titleA} b={milestones.titleB} copy={milestones.copy} />
        <ol className="nate-milestones mt-10">{milestones.items.map(m => <li key={m.year} className="hos-card">
          <div className="nate-ms-year"><strong>{m.year}</strong><span>{m.stage}</span></div>
          <div><h3 className="nate-ms-title">{m.title}</h3><p className="mt-2">{m.copy}</p></div>
        </li>)}</ol>
      </div>
    </section>

    {/* What shaped him */}
    <section className="hos-section hos-light">
      <div className="hos-container max-w-4xl">
        <Head eyebrow={inHisWords.eyebrow} a={inHisWords.title} />
        <figure className="hos-card nate-words mt-8">
          <blockquote>{inHisWords.paragraphs.map((p, i) => <p key={i}>{i === 0 ? '“' : ''}{p}{i === inHisWords.paragraphs.length - 1 ? '”' : ''}</p>)}</blockquote>
          <figcaption>— Dr. Nate Schott</figcaption>
        </figure>
      </div>
    </section>

    {/* What the Fall taught him */}
    <section className="hos-section surface-aqua">
      <div className="hos-container">
        <Head eyebrow={fallLessons.eyebrow} a={<>What <span className="hos-blue">the Fall</span> Taught Him</>} copy={fallLessons.copy} />
        <div className="grid md:grid-cols-3 gap-5 mt-10">{fallLessons.items.map((l, i) => <div key={l.title} className="hos-card"><span className="hos-num">{String(i + 1).padStart(2, '0')}</span><h3 className="hos-card-title mt-2">{l.title}</h3><p className="mt-3">{l.copy}</p></div>)}</div>
        <p className="hos-body mt-10 max-w-3xl">{fallLessons.closing}</p>
        <div className="mt-8"><GoldButton to="/contact">Work with Dr. Nate</GoldButton></div>
      </div>
    </section>

    {/* Four chapters */}
    <section className="hos-section hos-light">
      <div className="hos-container">
        <Head eyebrow="Four Chapters" a="His story in " b="four chapters" />
        <ol className="brand-timeline mt-12">{chapters.map(c => <li key={c.tag}><span className="brand-timeline-dot" aria-hidden /><p className="hos-card-label">{c.tag}</p><h3 className="hos-card-title mt-2">{c.title}</h3><p className="mt-3 hos-body">{c.copy}</p></li>)}</ol>
      </div>
    </section>

    {/* FAQ */}
    <section className="hos-section nate-soft">
      <div className="hos-container max-w-4xl">
        <Head eyebrow="FAQ" a="Frequently asked " b="questions" />
        <Faq items={faqs} />
      </div>
    </section>
  </main>;
}
