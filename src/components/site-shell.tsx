import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { contact, contactPage, footerNote, footerTagline } from '@/content/site';

const navigation = [
  { to: '/', label: 'Home' }, { to: '/about', label: 'About' }, { to: '/human-operating-system', label: 'Human OS' }, { to: '/human-ai', label: 'Human + AI' }, { to: '/industries', label: 'Industries' }, { to: '/keynotes', label: 'Keynotes & Programs' }, { to: '/media', label: 'Media' },
] as const;
const footerNav = [...navigation, { to: '/contact', label: 'Contact' }] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return <>
    <aside className="announcement"><div className="site-container"><span>● IN THE UAE 4–20 DECEMBER 2026 · KEYNOTES, LEADERSHIP WORKSHOPS & PRIVATE EXECUTIVE BRIEFINGS</span><Link to="/contact">REQUEST A BRIEFING <ArrowUpRight size={12} /></Link></div></aside>
    <header className="site-header"><div className="site-container header-inner">
      <Link to="/" className="brand"><div><strong>Dr. Nate Schott</strong><span>SERIAL ENTREPRENEUR · HUMAN + AI ADVISOR · KEYNOTE SPEAKER</span></div></Link>
      <nav className="desktop-nav" aria-label="Main navigation">{navigation.map(item => <Link key={item.to} to={item.to} activeOptions={{ exact: true }} activeProps={{ className: 'active' }}>{item.label}</Link>)}</nav>
      <Button asChild className="work-button"><Link to="/contact" activeProps={{ className: 'active' }}>BOOK DR. NATE <ArrowUpRight size={14} /></Link></Button>
      <Button variant="ghost" size="icon" className="menu-button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</Button>
    </div>{open && <nav className="mobile-nav" aria-label="Mobile navigation">{navigation.map(item => <Link key={item.to} to={item.to} onClick={() => setOpen(false)}>{item.label}<ArrowUpRight size={14} /></Link>)}<Link to="/contact" className="mobile-contact" onClick={() => setOpen(false)}>Book Dr. Nate<ArrowUpRight size={14} /></Link></nav>}</header>
  </>;
}

export function SiteFooter() {
  return <footer className="site-footer"><div className="site-container"><div className="footer-grid">
    <div><p className="footer-wordmark">Dr. Nate Schott</p><p>{footerTagline}</p></div>
    <div><h3>Explore</h3>{footerNav.map(item => <Link key={item.to} to={item.to}>{item.label}</Link>)}</div>
    <div><h3>Connect</h3><a href={contact.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a><a href={contact.instagram} target="_blank" rel="noopener noreferrer">Instagram</a><a href={`mailto:${contact.email}`}>Email</a></div>
    <div><h3>{contactPage.title}</h3><p>{contactPage.lead}</p><Button asChild variant="secondary"><Link to="/contact">BOOK DR. NATE <ArrowUpRight size={14} /></Link></Button></div>
  </div><div className="footer-bottom"><p>© 2026 Dr. Nate Schott. All rights reserved.</p><p>{footerNote}</p></div></div></footer>;
}
