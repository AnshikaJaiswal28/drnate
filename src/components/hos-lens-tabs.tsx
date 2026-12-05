import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { lenses, type Lens } from '@/content/hos';

export function HosLensTabs({ compact = false }: { compact?: boolean }) {
  return (
    <Tabs defaultValue="business" className="hos-tabs">
      <TabsList className="hos-tablist" aria-label="Choose a perspective">
        {(Object.keys(lenses) as Lens[]).map(k => <TabsTrigger key={k} value={k} className="hos-tab">{lenses[k].tab}</TabsTrigger>)}
      </TabsList>
      {(Object.keys(lenses) as Lens[]).map(k => {
        const l = lenses[k];
        return (
          <TabsContent key={k} value={k} className="mt-8">
            <p className="hos-eyebrow">{l.audience}</p>
            <h3 className="hos-lens-headline">{l.headline}</h3>
            <p className="hos-body mt-4 max-w-3xl">{l.intro}</p>
            {l.anchors && <div className="grid md:grid-cols-2 gap-4 mt-8">{l.anchors.map(a => <div key={a.title} className="hos-card"><span className="hos-card-label">{a.title}</span><p className="mt-2">{a.copy}</p></div>)}</div>}
            {!compact && <>
              <div className="grid md:grid-cols-2 gap-4 mt-10">
                {l.movements.map(m => (
                  <article key={m.name} className="hos-card">
                    <div className="flex items-baseline gap-3"><span className="hos-num">{m.n}</span><h4 className="hos-card-title">{m.name}</h4></div>
                    <p className="hos-question">{m.question}</p>
                    <p className="hos-chain">{m.chain}</p>
                    <p className="mt-3">{m.purpose}</p>
                    <p className="hos-output"><span>Output</span>{m.output}</p>
                  </article>
                ))}
              </div>
              <h4 className="hos-sub mt-12">{l.patternsTitle}</h4>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-5">{l.patterns.map(p => <div key={p.name} className="hos-card"><span className="hos-card-label">{p.name}</span><p className="mt-2">{p.copy}</p></div>)}</div>
            </>}
          </TabsContent>
        );
      })}
    </Tabs>
  );
}
