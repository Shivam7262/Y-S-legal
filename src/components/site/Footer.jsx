import { Link } from 'react-router-dom';
import Icon from '../Icon';
import { Brand } from './Header';
import { useData } from '../../state/DataContext';
import { useUI } from '../../state/UIContext';
import { telHref } from '../../lib/utils';
import { FIRM, PRACTICE_AREAS } from '../../data/content';

export function CtaBand() {
  const { t, noTr, setContactOptionsOpen } = useUI();
  const { settings } = useData();
  return (
    <section translate={noTr.translate} className={`container ${noTr.className || ''}`} style={{ paddingBottom: 96 }}>
      <div className="cta-band dots">
        <div className="stack gap-12">
          <h2>{t.ctaTitle}</h2>
          <p style={{ fontSize: 17, lineHeight: 1.6, color: 'rgba(var(--fg-rgb),.82)' }}>{t.ctaText}</p>
        </div>
        <div className="stack gap-10">
          <button type="button" className="btn btn-white" onClick={() => setContactOptionsOpen(true)}>{t.talkToLawyer}</button>
          <a href={telHref(settings.phone)} style={{ color: 'var(--ink)', textDecoration: 'none', textAlign: 'center', fontWeight: 600, padding: 8 }}>{t.orCall} {settings.phone}</a>
        </div>
      </div>
    </section>
  );
}

export default function Footer() {
  const { settings } = useData();
  const { setCookieModal } = useUI();
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-cols">
          <div className="stack gap-16">
            <Brand />
            <p style={{ fontSize: 14, lineHeight: 1.7 }}>Advocates, patent and trademark attorneys in Delhi NCR, helping start-ups, companies and individuals.</p>
            <div className="row gap-8 social">
              {FIRM.social.map(([l, s, href]) => <a key={l} href={href} target="_blank" rel="noopener noreferrer" aria-label={`Y&S Legal on ${l}`}>{s}</a>)}
            </div>
          </div>
          <div className="stack gap-10" style={{ fontSize: 14 }}>
            <h3>Services</h3>
            {PRACTICE_AREAS.map((a) => <Link key={a.id} to={`/practice-areas#${a.id}`}>{a.title}</Link>)}
          </div>
          <div className="stack gap-10" style={{ fontSize: 14 }}>
            <h3>Firm</h3>
            <Link to="/about">About us</Link>
            <Link to="/about#team">Our team</Link>
            <Link to="/publications">Blog &amp; News</Link>
          </div>
          <div className="stack gap-12" style={{ fontSize: 14, lineHeight: 1.6 }}>
            <h3>Get in touch</h3>
            <p className="row gap-10" style={{ alignItems: 'flex-start' }}><span style={{ color: 'var(--sky)' }}><Icon name="pin" /></span>{settings.address}</p>
            <a href={telHref(settings.phone)} className="row gap-10" style={{ color: 'var(--ink)' }}><span style={{ color: 'var(--sky)' }}><Icon name="phone" /></span>{settings.phone}</a>
            <a href={`mailto:${settings.email}`} className="row gap-10" style={{ color: 'var(--ink)' }}><span style={{ color: 'var(--sky)' }}><Icon name="mail" /></span>{settings.email}</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          <span>© {new Date().getFullYear()} Y&amp;S Legal. All rights reserved.</span>
          <span>Not legal advice or solicitation (Bar Council of India rules).</span>
          <span className="links">
            <Link to="/legal/privacy">Privacy policy</Link>
            <Link to="/legal/cookies">Cookie policy</Link>
            <Link to="/legal/terms">Terms</Link>
            <Link to="/legal/rights">DPDP rights</Link>
            <button type="button" onClick={() => setCookieModal(true)}>Cookie settings</button>
          </span>
        </div>
      </div>
    </footer>
  );
}
