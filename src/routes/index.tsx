import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Instagram } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { pageMetadata } from '@/lib/page-metadata';
import { Head, HomeHero, HosDiagram, StatCards, ReelsRail, Testimonials, ClosingCta, MoreLink, GoldButton } from '@/components/nate';
import { homeHero, aiQuestions, industryTiles, homeKeynotes, story, collapseQuote, centralLesson, audiences, homeTestimonials, promise, contact } from '@/content/site';
import k1 from '@/assets/nate/keynote-01-studio.jpg';
import k2 from '@/assets/nate/keynote-02-stage.jpg';
import k3 from '@/assets/nate/keynote-03-audience.jpg';
import k4 from '@/assets/nate/keynote-04-portrait.jpg';
import storyPortrait from '@/assets/nate/home-story-portrait.jpg';

export const Route = createFileRoute("/")({
  head: () => pageMetadata('Dr. Nate Schott | Serial Entrepreneur, Human + AI Advisor & Keynote Speaker', 'Dr. Nate Schott advises CEOs, boards, investors and family offices on leadership, growth and AI. Keynotes and advisory in the Middle East and the United States.', ''),
  component: Index,
});

const keynotePhotos = [
  { src: k1, alt: 'Dr. Nate Schott speaking in a studio' },
  { src: k2, alt: 'Dr. Nate Schott speaking on stage' },
  { src: k3, alt: 'Dr. Nate Schott speaking to an audience on stage' },
  { src: k4, alt: 'Portrait of Dr. Nate Schott' },
];

function Index() {
  return <main className="home-page">
    <HomeHero {...homeHero} />

    {/* 01 Signature Framework */}
    <section className="hos-section nate-soft">
      <div className="hos-container nate-split">
        <div>
          <p className="hos-eyebrow">Signature Framework · The Human OS</p>
          <h2 className="hos-title mt-3">A Framework for <span className="hos-blue">Lasting Change</span></h2>
          <p className="hos-body mt-5">The way we think, what we believe, and how we react shape the decisions we make and the people we become. The Human OS helps us understand those patterns and change the ones that hold us back.</p>
          <div className="mt-8"><MoreLink to="/human-operating-system">Explore the Human OS</MoreLink></div>
        </div>
        <div className="hos-card nate-hos-card"><HosDiagram /></div>
      </div>
    </section>

    {/* Stats */}
    <section className="hos-section hos-light nate-stats-sec">
      <div className="hos-container"><StatCards /></div>
    </section>

    {/* 02 Human + AI */}
    <section className="hos-section surface-aqua">
      <div className="hos-container nate-split">
        <div>
          <p className="hos-eyebrow">Human + AI</p>
          <h2 className="hos-title mt-3">AI speeds up whatever is <span className="hos-gold">already happening.</span></h2>
          <p className="hos-body mt-5">If the work is messy, it gets messy faster. If nobody owns the outcome, the software won't fix that. Dr. Nate helps leadership teams decide what AI should prepare or do, where human judgment has to stay, and who answers for the result.</p>
          <div className="mt-8"><MoreLink to="/human-ai">How Dr. Nate approaches AI</MoreLink></div>
        </div>
        <div className="hos-card">
          <p className="hos-card-label">Three questions he asks before anything gets automated</p>
          <ol className="mt-5 space-y-5">{aiQuestions.map((q, i) => <li key={q} className="flex gap-4"><span className="hos-num">{String(i + 1).padStart(2, '0')}</span><span className="text-lg">{q}</span></li>)}</ol>
        </div>
      </div>
    </section>

    {/* 03 Focus Industries */}
    <section className="hos-section hos-light">
      <div className="hos-container">
        <Head eyebrow="Focus Industries" a="Where Dr. Nate does " b="his best work" copy="He spent decades building companies in healthcare and education. Today his advisory and speaking work centers on four industries where trust matters and AI is changing how the work gets done." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">{industryTiles.map((x, i) => <Link key={x.id} to="/industries" hash={x.id} className="hos-card nate-tile">
          <span className="hos-num">{String(i + 1).padStart(2, '0')}</span>
          <h3 className="hos-card-title mt-2">{x.name}{x.sub && <small className="nate-sub">{x.sub}</small>}</h3>
          <p className="mt-3">{x.copy}</p>
          <span className="brand-more mt-auto pt-4">Read more <ArrowUpRight size={14} /></span>
        </Link>)}</div>
        <div className="mt-8"><MoreLink to="/industries">Explore the industries</MoreLink></div>
      </div>
    </section>

    {/* 04 Signature Keynotes */}
    <section className="hos-section nate-soft">
      <div className="hos-container">
        <Head a="Signature " b="Keynotes" />
        <div className="grid md:grid-cols-2 gap-6 mt-10">{homeKeynotes.map((k, i) => <Link key={k.title} to="/keynotes" hash={`talk-${String(i + 1).padStart(2, '0')}`} className="hos-card nate-kcard">
          <figure><img src={keynotePhotos[i].src} alt={keynotePhotos[i].alt} loading="lazy" decoding="async" width={1152} height={720} /></figure>
          <div className="nate-kcard-body">
            <span className="hos-num">{String(i + 1).padStart(2, '0')}</span>
            <h3 className="hos-card-title mt-2">{k.title}</h3>
            <p className="mt-3">{k.copy}</p>
            <span className="brand-more mt-4">Read more <ArrowUpRight size={14} /></span>
          </div>
        </Link>)}</div>
        <div className="mt-10"><GoldButton to="/keynotes">Explore all keynotes &amp; programs</GoldButton></div>
      </div>
    </section>

    {/* 05 On Instagram */}
    <section className="instagram-showcase" aria-labelledby="instagram-heading">
      <div className="site-container">
        <div className="instagram-heading">
          <div><p className="instagram-eyebrow"><Instagram size={16} /> ON INSTAGRAM</p><h2 id="instagram-heading">Talks &amp; Moments</h2><p>Short clips from Dr. Nate's talks and conversations.</p></div>
          <Button asChild><a href={contact.instagram} target="_blank" rel="noopener noreferrer">{contact.instagramHandle} <ArrowUpRight size={16} /></a></Button>
        </div>
        <ReelsRail />
      </div>
    </section>

    {/* 06 The Story */}
    <section className="hos-section hos-light">
      <div className="hos-container nate-story">
        <figure className="nate-story-photo">
          <img src={storyPortrait} alt="Portrait of Dr. Nate Schott" loading="lazy" decoding="async" width={760} height={950} />
          <figcaption><strong>Dr. Nate Schott</strong><span>Serial Entrepreneur | Human + AI Advisor | Keynote Speaker</span></figcaption>
        </figure>
        <div>
          <span className="hos-pill">● {story.eyebrow}</span>
          <h2 className="hos-title mt-5">{story.titleA} <span className="hos-blue">{story.titleB}</span></h2>
          <p className="hos-body mt-5">{story.lead}</p>
          <blockquote className="hos-quote mt-8">“{story.quote}”</blockquote>
          {story.body.map(p => <p key={p.slice(0, 20)} className="hos-body mt-5">{p}</p>)}
          <div className="mt-8"><MoreLink to="/about">Learn more about Dr. Nate</MoreLink></div>
        </div>
      </div>
    </section>

    {/* Quote band */}
    <section className="hos-section vault nate-qband">
      <div className="hos-container text-center">
        <blockquote>“{collapseQuote.a}<em>{collapseQuote.b}</em>”</blockquote>
        <p className="nate-qband-cite">— Dr. Nate Schott</p>
      </div>
    </section>

    {/* 07 The Central Lesson */}
    <section className="hos-section hos-light">
      <div className="hos-container">
        <p className="hos-eyebrow">The Central Lesson</p>
        <div className="grid lg:grid-cols-2 gap-6 mt-6">
          <div className="hos-card nate-ps"><p className="hos-card-label">The Problem</p><h2 className="hos-title nate-ps-title mt-3">{centralLesson.problemTitle}</h2><p className="mt-4">{centralLesson.problemCopy}</p></div>
          <div className="hos-card nate-ps is-solution"><p className="hos-card-label">The Solution</p><h2 className="hos-title nate-ps-title mt-3">{centralLesson.solutionTitle}</h2><p className="mt-4">{centralLesson.solutionCopy}</p></div>
        </div>
        <ol className="brand-steps mt-8">{centralLesson.steps.map(s => <li key={s.n} className="hos-card"><span className="hos-num">{s.n}</span><h3 className="hos-card-title mt-1">{s.title}</h3><p className="mt-2">{s.copy}</p></li>)}</ol>
        <blockquote className="hos-quote mt-12">“{centralLesson.quote}”<cite>— Dr. Nate Schott</cite></blockquote>
      </div>
    </section>

    {/* 08 Who Dr. Nate Works With */}
    <section className="hos-section nate-soft">
      <div className="hos-container">
        <Head eyebrow="Who Dr. Nate Works With" a="Leaders at an " b="inflection point" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">{audiences.map(a => <div key={a.name} className="hos-card"><h3 className="hos-card-title">{a.name}</h3><p className="mt-3">{a.copy}</p></div>)}</div>
      </div>
    </section>

    {/* 09 Kind Words */}
    <section className="hos-section hos-light">
      <div className="hos-container">
        <Head eyebrow="Kind Words" a="What leaders " b="say" />
        <Testimonials items={homeTestimonials} />
      </div>
    </section>

    <ClosingCta eyebrow={promise.eyebrow} title={promise.title} copy={promise.copy}>
      <GoldButton to="/contact">Start the Conversation</GoldButton>
    </ClosingCta>
  </main>;
}
