import { Link } from '@tanstack/react-router';
import { ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { aiQuestions, boardQuestions, industries, fiveSteps, audiences, keynotes, chapters, faqs, regions } from '@/content/brand-story';
import { cages } from '@/content/hos';

const Num = ({ n }: { n: number }) => <span className="hos-num">{String(n + 1).padStart(2, '0')}</span>;

/** Home: dark Human + AI section, then light industries / method / audiences section. */
export function HomeHumanAi() {
  return <>
    <section id="human-ai" className="hos-section hos-dark">
      <div className="hos-container">
        <p className="hos-eyebrow">Human + AI</p>
        <h2 className="hos-title mt-3">AI speeds up whatever is <span className="hos-gold">already happening.</span></h2>
        <p className="hos-lead mt-6 max-w-3xl">If the work is messy, it gets messy faster. If nobody owns the outcome, the software won’t fix that. Dr. Nate helps leadership teams decide what AI should prepare or do, where human judgment has to stay, and who answers for the result.</p>
        <div className="grid lg:grid-cols-2 gap-6 mt-12">
          <div className="hos-card"><p className="hos-card-label">Three questions before anything gets automated</p>
            <ol className="mt-4 space-y-4">{aiQuestions.map((q, i) => <li key={q} className="flex gap-4"><Num n={i} /><span className="text-lg">{q}</span></li>)}</ol></div>
          <div className="hos-card"><p className="hos-card-label">For boards, investors & family offices</p>
            <p className="mt-3 opacity-80">Four questions a principal should be able to answer about any AI investment.</p>
            <ol className="grid sm:grid-cols-2 gap-4 mt-4">{boardQuestions.map((q, i) => <li key={q} className="flex gap-3"><Num n={i} /><span>{q}</span></li>)}</ol></div>
        </div>
        <RegionBanner />
        <Button asChild className="hos-cta mt-8"><Link to="/action-plan">BUILD YOUR HUMAN + AI ACTION PLAN <ArrowUpRight size={16} /></Link></Button>
      </div>
    </section>
    <section id="industries" className="hos-section hos-light">
      <div className="hos-container">
        <p className="hos-eyebrow">Focus industries · United States & UAE</p>
        <h2 className="hos-title mt-3">Where Dr. Nate does <span className="hos-blue">his best work</span></h2>
        <p className="hos-lead mt-6 max-w-3xl">Decades building companies, now focused on four industries where trust matters and AI is changing how the work gets done.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">{industries.map((x, i) => <div key={x.name} className="hos-card"><Num n={i} /><h3 className="hos-card-title mt-2">{x.name}</h3><p className="mt-3">{x.copy}</p></div>)}</div>
        <Link to="/industries" className="brand-more mt-6">Explore industries <ArrowUpRight size={14} /></Link>
        <p className="hos-eyebrow mt-16">The central lesson</p>
        <h3 className="hos-title mt-3" style={{ fontSize: 'clamp(26px,3vw,38px)' }}>Five steps that turn what you learn into what you do</h3>
        <ol className="brand-steps mt-8">{fiveSteps.map(s => <li key={s.n} className="hos-card"><span className="hos-num">{s.n}</span><h4 className="hos-card-title mt-1">{s.title}</h4><p className="mt-2">{s.copy}</p></li>)}</ol>
        <p className="hos-eyebrow mt-16">Who Dr. Nate works with</p>
        <h3 className="hos-title mt-3" style={{ fontSize: 'clamp(26px,3vw,38px)' }}>Leaders at an inflection point</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">{audiences.map(a => <div key={a.name} className="hos-card"><h4 className="hos-card-title">{a.name}</h4><p className="mt-3">{a.copy}</p></div>)}</div>
      </div>
    </section>
  </>;
}

/** Keynotes: replaces the old three-topic section (light). */
export function SignatureKeynotes() {
  return <section className="hos-section hos-light">
    <div className="hos-container">
      <p className="hos-eyebrow">Signature keynotes · US & UAE stages</p>
      <h2 className="hos-title mt-3">Four talks. <span className="hos-blue">One human question.</span></h2>
      <div className="grid md:grid-cols-2 gap-5 mt-10">{keynotes.map((k, i) => <div key={k.title} className="hos-card"><Num n={i} /><h3 className="hos-card-title mt-2">{k.title}</h3><p className="mt-3">{k.copy}</p></div>)}</div>
      <Button asChild className="hos-cta mt-10"><Link to="/contact">CHECK DR. NATE’S AVAILABILITY <ArrowUpRight size={16} /></Link></Button>
    </div>
  </section>;
}

/** About: dark four chapters, then light FAQ, before the closing CTA. */
export function AboutChaptersFaq() {
  return <>
    <section className="hos-section hos-dark">
      <div className="hos-container">
        <p className="hos-eyebrow">Four chapters</p>
        <h2 className="hos-title mt-3">His story in <span className="hos-gold">four chapters</span></h2>
        <ol className="brand-timeline mt-12">{chapters.map(c => <li key={c.tag}><span className="brand-timeline-dot" aria-hidden /><p className="hos-card-label">{c.tag}</p><h3 className="hos-card-title mt-2">{c.title}</h3><p className="mt-3 opacity-80">{c.copy}</p></li>)}</ol>
        <blockquote className="hos-quote mt-12">“I am not proof because I avoided collapse. I am proof that collapse does not have to write the ending.”<cite>— Dr. Nate Schott</cite></blockquote>
      </div>
    </section>
    <section className="hos-section hos-light">
      <div className="hos-container max-w-4xl">
        <p className="hos-eyebrow">FAQ</p>
        <h2 className="hos-title mt-3">Frequently asked <span className="hos-blue">questions</span></h2>
        <div className="mt-8 space-y-3">{faqs.map(f => <details key={f.q} className="hos-card brand-faq"><summary>{f.q}</summary><p className="mt-3">{f.a}</p></details>)}</div>
      </div>
    </section>
  </>;
}

/** US + UAE dual-presence banner (works in dark sections). */
export function RegionBanner() {
  return <div className="brand-regions mt-10">
    <div className="brand-regions-head"><p className="hos-card-label">Two regions · One mission</p><h3 className="hos-card-title mt-2">On stage in the <span className="hos-gold">US & UAE</span></h3></div>
    {regions.map(r => <div key={r.name} className="brand-region"><h4 className="hos-card-title">{r.name}</h4><p className="mt-2 opacity-80">{r.copy}</p><ul className="mt-3 flex flex-wrap gap-2">{r.items.map(i => <li key={i} className="brand-chip">{i}</li>)}</ul></div>)}
    <Button asChild className="hos-cta brand-regions-cta"><Link to="/contact">REQUEST A BRIEFING <ArrowUpRight size={16} /></Link></Button>
  </div>;
}

/** Cages matrix: what happened → conclusion → cost. */
export function CagesMatrix() {
  return <div className="brand-matrix mt-10" role="table" aria-label="Cages matrix">
    <div className="brand-matrix-row brand-matrix-head" role="row"><span role="columnheader">What happened</span><span role="columnheader">The conclusion it wrote</span><span role="columnheader">What it costs</span></div>
    {cages.map(c => <div key={c.happened} className="brand-matrix-row" role="row"><span role="cell">{c.happened}</span><span role="cell" className="hos-gold-text">{c.conclusion}</span><span role="cell">{c.cost}</span></div>)}
  </div>;
}
