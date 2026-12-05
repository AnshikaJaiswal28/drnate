import { vimeoEmbed } from '@/content/videos';
import { useEffect, useState } from 'react';
import { createFileRoute } from '@tanstack/react-router';
import { z } from 'zod';
import { Lock, Play, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { supabase } from '@/integrations/supabase/client';
import { masterclassTracks, type Lesson } from '@/content/masterclass';
import { pageMetadata } from '@/lib/page-metadata';
import { HeroSplit } from '@/components/page-photos';

export const Route = createFileRoute('/masterclass')({
  head: () => pageMetadata('Free Masterclass | Dr. Nate Schott', 'Free on-demand training from Dr. Nate Schott: intro series, core modules and the full presentation. Register with your name and email to watch.', ''),
  component: MasterclassPage,
});

const UNLOCK_KEY = 'nate-masterclass-access';
const schema = z.object({
  full_name: z.string().trim().min(1, 'Please enter your name').max(120),
  email: z.string().trim().email('Please enter a valid email').max(255),
  phone: z.string().trim().max(40).regex(/^[+\d\s().-]*$/, 'Use digits only').optional(),
});

function MasterclassPage() {
  const [unlocked, setUnlocked] = useState(false);
  useEffect(() => { setUnlocked(localStorage.getItem(UNLOCK_KEY) === '1'); }, []);
  return <main>
    <section className="hos-section hos-dark hos-hero"><div className="hos-container"><HeroSplit photo="studioRecording">
      <span className="hos-pill">Free · On-Demand</span>
      <h1 className="hos-title">The Human + AI Business <span className="hos-gold">Masterclass</span></h1>
      <p className="hos-lead">Dr. Nate's intro series, eight core training modules and the full master presentation — free to watch. Tell us who you are and the whole library opens instantly.</p>
    </HeroSplit></div></section>
    <section className="hos-section hos-light"><div className="hos-container">
      {unlocked ? <Library /> : <Gate onDone={() => { localStorage.setItem(UNLOCK_KEY, '1'); setUnlocked(true); }} />}
    </div></section>
  </main>;
}

function Gate({ onDone }: { onDone: () => void }) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState('');
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const parsed = schema.safeParse({ full_name: f.get('full_name'), email: f.get('email'), phone: (f.get('phone') as string) || undefined });
    if (!parsed.success) { setErrors(Object.fromEntries(parsed.error.issues.map(i => [String(i.path[0]), i.message]))); return; }
    setErrors({}); setBusy(true); setFailed('');
    const { error } = await supabase.from('masterclass_leads').insert({ ...parsed.data, phone: parsed.data.phone || null });
    setBusy(false);
    if (error) { setFailed('We could not save your details. Please try again.'); return; }
    onDone();
  }
  return <div className="mc-gate">
    <div>
      <p className="hos-eyebrow">Get instant access</p>
      <h2 className="hos-title">Watch the full library free</h2>
      <p className="hos-body">16 lessons. No payment, no card. We'll occasionally invite you to Dr. Nate's live events and new trainings.</p>
      <ul className="mc-list">{masterclassTracks.map(t => <li key={t.id}><Lock size={14}/> {t.label} · {t.lessons.length} {t.lessons.length === 1 ? 'video' : 'videos'}</li>)}</ul>
    </div>
    <form className="hos-card mc-form" onSubmit={submit} noValidate>
      <Field name="full_name" label="Full name" error={errors['full_name']} autoComplete="name" />
      <Field name="email" label="Email" type="email" error={errors['email']} autoComplete="email" />
      <Field name="phone" label="Phone (optional)" type="tel" error={errors['phone']} autoComplete="tel" />
      {failed && <p className="mc-error" role="alert">{failed}</p>}
      <Button type="submit" className="hos-cta" disabled={busy}>{busy ? 'UNLOCKING…' : 'UNLOCK FREE MASTERCLASS'}</Button>
      <p className="mc-fine">By registering you agree to receive occasional emails about events and trainings. Unsubscribe anytime.</p>
    </form>
  </div>;
}

function Field({ name, label, error, type = 'text', autoComplete }: { name: string; label: string; error?: string | undefined; type?: string; autoComplete?: string }) {
  return <div className="mc-field"><Label htmlFor={name}>{label}</Label><Input id={name} name={name} type={type} autoComplete={autoComplete} maxLength={name === 'phone' ? 40 : 255} aria-invalid={!!error} />{error && <span className="mc-error">{error}</span>}</div>;
}

function playable(l: Lesson) {
  if (l.vimeo) return vimeoEmbed(l.vimeo);
  return l.youtubeId ? `https://www.youtube-nocookie.com/embed/${l.youtubeId}?rel=0&modestbranding=1` : null;
}

function Library() {
  const first = masterclassTracks.flatMap(t => t.lessons).find(l => l.youtubeId || l.vimeo)!;
  const [current, setCurrent] = useState<Lesson>(first);
  return <div className="mc-library">
    <div className={`mc-player ${current.vertical ? 'mc-vertical' : ''}`}>
      {playable(current)
        ? <iframe src={playable(current)!} title={current.title} allow="accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
        : <div className="mc-soon"><Clock /> <strong>{current.title}</strong><span>This lesson is being uploaded and will be available here soon.</span></div>}
      <h2 className="hos-card-title">{current.title}</h2><p className="hos-body">{current.summary}</p>
    </div>
    <aside className="mc-tracks">{masterclassTracks.map(t => <div key={t.id}>
      <p className="hos-eyebrow">{t.label}</p>
      {t.lessons.map(l => <button key={l.id} type="button" className={`mc-lesson ${l.id === current.id ? 'active' : ''}`} onClick={() => setCurrent(l)}>
        {playable(l) ? <Play size={14}/> : <Clock size={14}/>}<span>{l.title}</span>{!playable(l) && <em>Soon</em>}
      </button>)}
    </div>)}</aside>
  </div>;
}
