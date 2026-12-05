import { useState, type FormEvent } from 'react';
import { createFileRoute } from '@tanstack/react-router';
import { ArrowUpRight, Mail, MapPin, CalendarDays, Instagram } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { pageMetadata } from '@/lib/page-metadata';
import { contact, contactPage } from '@/content/site';

export const Route = createFileRoute('/contact')({
  head: () => pageMetadata('Contact | Dr. Nate Schott', 'Start the conversation: keynotes, leadership workshops, executive briefings and HOS Scans with Dr. Nate Schott.', ''),
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) || '').trim();
    const lines = [
      `Name: ${get('name')}`, `Email: ${get('email')}`, `Organization: ${get('org')}`, `Role: ${get('role')}`,
      `Phone: ${get('phone')}`, `Preferred date: ${get('date')}`, `Interested in: ${get('type')}`, '', get('message'),
    ];
    const subject = `Enquiry from ${get('name') || 'the website'}${get('type') ? ` (${get('type')})` : ''}`;
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
    setSent(true);
  };
  return <main>
    <section className="hos-section hos-dark hos-hero">
      <div className="hos-container text-center max-w-4xl">
        <span className="hos-pill">● {contactPage.eyebrow}</span>
        <h1 className="hos-title hos-title-xl mt-6">{contactPage.title}</h1>
        <p className="hos-lead nate-lead mt-6 mx-auto">{contactPage.lead}</p>
      </div>
    </section>

    <section className="hos-section surface-aqua">
      <div className="hos-container nate-contact">
        <div>
          <p className="hos-eyebrow">{contactPage.panelEyebrow}</p>
          <h2 className="hos-title mt-3">{contactPage.panelTitle}</h2>
          <p className="hos-body mt-5">{contactPage.panelCopy}</p>
          <ul className="nate-contact-list mt-8">
            <li><Mail size={18} /><div><span>Email</span><a href={`mailto:${contact.email}`}>{contact.email}</a></div></li>
            <li><MapPin size={18} /><div><span>{contactPage.details[0].label}</span>{contactPage.details[0].value}</div></li>
            <li><CalendarDays size={18} /><div><span>{contactPage.details[1].label}</span>{contactPage.details[1].value}</div></li>
            <li><Instagram size={18} /><div><span>Follow</span><a href={contact.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a> · <a href={contact.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></div></li>
          </ul>
          <p className="nate-contact-small mt-6">{contactPage.scheduling}</p>
        </div>
        <form className="hos-card nate-form" onSubmit={onSubmit}>
          <h3 className="hos-card-title">Send an enquiry</h3>
          <p className="nate-contact-small mt-1">Fields marked * are required.</p>
          <div className="nate-form-grid mt-6">
            <label>Full name *<input name="name" required autoComplete="name" /></label>
            <label>Email *<input name="email" type="email" required autoComplete="email" /></label>
            <label>Organization<input name="org" autoComplete="organization" /></label>
            <label>Your role<input name="role" autoComplete="organization-title" /></label>
            <label>Phone<input name="phone" type="tel" autoComplete="tel" /></label>
            <label>Preferred date<input name="date" type="date" /></label>
            <label className="is-wide">I'm interested in<select name="type" defaultValue="">
              <option value="" disabled>Choose one</option>
              {contactPage.interests.map(o => <option key={o} value={o}>{o}</option>)}
            </select></label>
            <label className="is-wide">What's happening right now?<textarea name="message" rows={5} /></label>
          </div>
          <Button type="submit" className="hos-cta mt-6 w-full">SEND ENQUIRY <ArrowUpRight size={16} /></Button>
          <p className="nate-contact-small mt-4">{sent ? `Your email app should open with the enquiry ready to send. If it doesn't, email ${contact.email}.` : contactPage.privacy}</p>
        </form>
      </div>
    </section>
  </main>;
}
