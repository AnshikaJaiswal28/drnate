import { useEffect, useState } from 'react';
import { createFileRoute, Link } from '@tanstack/react-router';
import { useServerFn } from '@tanstack/react-start';
import { Sparkles, User, Cpu, HardDrive, PlayCircle, Printer, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { actionPlanInput, generateActionPlan, type ActionPlan } from '@/lib/action-plan.functions';
import { pageMetadata } from '@/lib/page-metadata';
import { HeroSplit } from '@/components/page-photos';

export const Route = createFileRoute('/action-plan')({
  head: () => pageMetadata('AI Action Plan Builder | Dr. Nate Schott', 'Describe your business challenge and get a free Human + AI + Hardware action plan grounded in Dr. Nate Schott’s masterclass.', ''),
  component: ActionPlanPage,
});

const PROFILE_KEY = 'nate-action-plan-profile';
const prompts = ['My team resists adopting AI tools', 'We are growing but operations feel chaotic', 'Margins are shrinking as we scale', 'I am the bottleneck for every decision'];

function ActionPlanPage() {
  const [step, setStep] = useState<'challenge' | 'register' | 'result'>('challenge');
  const [challenge, setChallenge] = useState('');
  const [profile, setProfile] = useState({ full_name: '', email: '', company_name: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState('');
  const [plan, setPlan] = useState<ActionPlan | null>(null);
  const run = useServerFn(generateActionPlan);

  useEffect(() => { try { const p = localStorage.getItem(PROFILE_KEY); if (p) setProfile(JSON.parse(p)); } catch { /* ignore */ } }, []);

  function next() {
    const r = actionPlanInput.shape.challenge.safeParse(challenge);
    if (!r.success) { setErrors({ challenge: r.error.issues[0]?.message ?? 'Required' }); return; }
    setErrors({}); setStep('register');
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const parsed = actionPlanInput.safeParse({ ...profile, challenge });
    if (!parsed.success) { setErrors(Object.fromEntries(parsed.error.issues.map(i => [String(i.path[0]), i.message]))); return; }
    setErrors({}); setBusy(true); setFailed('');
    try {
      const res = await run({ data: parsed.data });
      if ('error' in res) { setFailed(res.error); return; }
      localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
      setPlan(res.plan); setStep('result');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch { setFailed('Something went wrong. Please try again.'); } finally { setBusy(false); }
  }

  return <main>
    <section className="hos-section hos-dark hos-hero"><div className="hos-container"><HeroSplit photo="planReview">
      <span className="hos-pill">Free · AI-Powered</span>
      <h1 className="hos-title">Your Human + AI + Hardware <span className="hos-gold">Action Plan</span></h1>
      <p className="hos-lead">Describe the challenge holding your business back. Dr. Nate's strategy engine turns it into a practical plan across people, AI and physical systems — mapped to the masterclass lessons that will help most.</p>
    </HeroSplit></div></section>
    <section className="hos-section hos-light"><div className="hos-container">
      {step === 'challenge' && <div className="hos-card ap-step">
        <p className="hos-eyebrow">Step 1 of 2</p>
        <Label htmlFor="challenge" className="hos-card-title">What is your biggest business challenge right now?</Label>
        <div className="ap-chips">{prompts.map(p => <button type="button" key={p} className="ap-chip" onClick={() => setChallenge(p + '. ')}>{p}</button>)}</div>
        <Textarea id="challenge" rows={7} maxLength={3000} value={challenge} onChange={e => setChallenge(e.target.value)} placeholder="e.g. We have 40 staff across 3 locations. Leads are growing but follow-up is slow, and my managers don't trust the new tools…" aria-invalid={!!errors['challenge']} />
        {errors['challenge'] && <span className="mc-error">{errors['challenge']}</span>}
        <Button type="button" className="hos-cta" onClick={next}>CONTINUE</Button>
      </div>}

      {step === 'register' && <form className="hos-card ap-step" onSubmit={submit} noValidate>
        <p className="hos-eyebrow">Step 2 of 2</p>
        <h2 className="hos-card-title">Where should we send your plan?</h2>
        <p className="hos-body">Tell us who you are and your plan appears instantly — free.</p>
        {(['full_name', 'email', 'company_name'] as const).map(k => <div className="mc-field" key={k}>
          <Label htmlFor={k}>{{ full_name: 'Full name', email: 'Business email', company_name: 'Company name' }[k]}</Label>
          <Input id={k} type={k === 'email' ? 'email' : 'text'} maxLength={k === 'email' ? 255 : 160} value={profile[k]} onChange={e => setProfile({ ...profile, [k]: e.target.value })} aria-invalid={!!errors[k]} />
          {errors[k] && <span className="mc-error">{errors[k]}</span>}
        </div>)}
        {failed && <p className="mc-error" role="alert">{failed}</p>}
        <div className="ap-row">
          <Button type="button" variant="outline" className="ap-ghost" onClick={() => setStep('challenge')} disabled={busy}>Back</Button>
          <Button type="submit" className="hos-cta" disabled={busy}>{busy ? <><Sparkles className="animate-pulse" size={16}/> BUILDING YOUR PLAN…</> : 'GENERATE MY ACTION PLAN'}</Button>
        </div>
        <p className="mc-fine">By continuing you agree to receive occasional emails about events and trainings. Unsubscribe anytime.</p>
      </form>}

      {step === 'result' && plan && <div className="ap-result">
        <p className="hos-eyebrow">Action plan for {profile.company_name}</p>
        <h2 className="hos-title">{plan.headline}</h2>
        <p className="hos-body">{plan.diagnosis}</p>
        <div className="ap-pillars">
          <Pillar icon={<User/>} title="Human" items={plan.human}/>
          <Pillar icon={<Cpu/>} title="AI" items={plan.ai}/>
          <Pillar icon={<HardDrive/>} title="Hardware" items={plan.hardware}/>
        </div>
        <div className="ap-pillars ap-two">
          <Pillar title="Week 1 quick wins" items={plan.week1}/>
          <Pillar title="Next 30 days" items={plan.day30}/>
        </div>
        <div className="hos-card">
          <h3 className="hos-card-title">Recommended masterclass lessons</h3>
          <ul className="ap-list">{plan.lessons.map(l => <li key={l.title}><PlayCircle size={16}/> <span><strong>{l.title}</strong> — {l.why}</span></li>)}</ul>
          <Link to="/masterclass" className="hos-cta ap-link">Open the free masterclass</Link>
        </div>
        <p className="mc-fine">Generated by AI from your description. Use it as a starting point, not professional advice.</p>
        <div className="ap-row">
          <Button type="button" variant="outline" className="ap-ghost" onClick={() => window.print()}><Printer size={16}/> Print / save PDF</Button>
          <Button type="button" variant="outline" className="ap-ghost" onClick={() => { setChallenge(''); setPlan(null); setStep('challenge'); }}><RotateCcw size={16}/> New challenge</Button>
        </div>
      </div>}
    </div></section>
  </main>;
}

function Pillar({ icon, title, items }: { icon?: React.ReactNode; title: string; items: string[] }) {
  return <div className="hos-card"><h3 className="hos-card-title ap-pt">{icon}{title}</h3><ul className="ap-list">{items.map(i => <li key={i}>{i}</li>)}</ul></div>;
}
