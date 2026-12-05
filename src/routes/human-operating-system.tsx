import { createFileRoute } from "@tanstack/react-router";
import { pageMetadata } from "@/lib/page-metadata";
import { Head, PageHero, GoldButton } from "@/components/nate";
import { hosPage } from "@/content/site";

export const Route = createFileRoute("/human-operating-system")({
  head: () =>
    pageMetadata(
      "The Human Operating System™ | Dr. Nate Schott",
      "The Human OS is the framework Dr. Nate Schott built to help leaders see what's really driving their decisions and change the patterns that keep costing them.",
      "",
    ),
  component: HosPage,
});

function HosPage() {
  const { why, pattern, method, monday, programs } = hosPage;
  return (
    <main>
      <PageHero eyebrow={hosPage.eyebrow} a={hosPage.titleA} b={hosPage.titleB} lead={hosPage.lead} />

      <section className="hos-section hos-light">
        <div className="hos-container">
          <Head eyebrow={why.eyebrow} a={why.titleA} b={why.titleB} copy={why.copy} />
          <blockquote className="hos-quote mt-12">“{why.quote}”</blockquote>
        </div>
      </section>

      <section className="hos-section nate-soft">
        <div className="hos-container">
          <Head eyebrow={pattern.eyebrow} a={pattern.titleA} b={pattern.titleB} copy={pattern.copy} />
          <div className="brand-matrix nate-matrix mt-10" role="table" aria-label="How a hard moment becomes a cage">
            <div className="brand-matrix-row brand-matrix-head" role="row">{pattern.head.map(h => <span key={h} role="columnheader">{h}</span>)}</div>
            {pattern.rows.map(r => <div key={r[0]} className="brand-matrix-row" role="row"><span role="cell">{r[0]}</span><span role="cell" className="nate-matrix-quote">{r[1]}</span><span role="cell">{r[2]}</span></div>)}
          </div>
          <p className="hos-body mt-8 text-center">{pattern.note}</p>
        </div>
      </section>

      <section className="hos-section surface-aqua">
        <div className="hos-container">
          <Head eyebrow={method.eyebrow} a={method.titleA} b={method.titleB} copy={method.copy} />
          <div className="grid lg:grid-cols-3 gap-5 mt-10">
            {method.maps.map(m => (
              <article key={m.title} className="hos-card nate-map">
                <p className="hos-card-label">{m.n}</p>
                <h3 className="hos-card-title mt-2">{m.title}</h3>
                <p className="hos-question">{m.question}</p>
                <p className="mt-3">{m.copy}</p>
                <ul className="nate-chips mt-4">{m.chips.map(c => <li key={c} className="brand-chip">{c}</li>)}</ul>
                <p className="hos-output"><span>You leave with</span>{m.out}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="hos-section nate-soft">
        <div className="hos-container">
          <Head eyebrow={monday.eyebrow} a={monday.titleA} b={monday.titleB} copy={monday.copy} />
          <div className="brand-matrix nate-matrix mt-10" role="table" aria-label="Your 90-day plan">
            <div className="brand-matrix-row brand-matrix-head" role="row">{monday.head.map(h => <span key={h} role="columnheader">{h}</span>)}</div>
            {monday.rows.map(r => <div key={r[0]} className="brand-matrix-row" role="row"><span role="cell" className="nate-matrix-lane">{r[0]}</span><span role="cell">{r[1]}</span><span role="cell">{r[2]}</span></div>)}
          </div>
        </div>
      </section>

      <section className="hos-section hos-light">
        <div className="hos-container">
          <Head eyebrow={programs.eyebrow} a={programs.title} />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">
            {programs.steps.map(s => (
              <div key={s.title} className="hos-card">
                <p className="hos-card-label">{s.n}</p>
                <h3 className="hos-card-title mt-2">{s.title}</h3>
                <p className="mt-3">{s.copy}</p>
              </div>
            ))}
          </div>
          <p className="hos-body mt-10 max-w-3xl">{programs.note}</p>
          <div className="mt-8"><GoldButton to="/contact">{programs.cta}</GoldButton></div>
        </div>
      </section>
    </main>
  );
}
