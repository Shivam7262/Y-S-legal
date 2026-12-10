import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Icon from '../../components/Icon';
import PageHero from '../../components/site/PageHero';
import { ConsentChecks } from '../../components/site/PublicLayout';
import { useData } from '../../state/DataContext';
import { SERVICE_OPTIONS } from '../../data/content';
import { isEmail, isPhone, telHref } from '../../lib/utils';

function matchService(raw) {
  if (!raw) return '';
  const r = raw.toLowerCase();
  const direct = SERVICE_OPTIONS.find((o) => o.toLowerCase() === r);
  if (direct) return direct;
  if (/trademark|brand/.test(r)) return 'Trademark';
  if (/trade secret/.test(r)) return 'Trade secret protection';
  if (/patent|plant|pct/.test(r)) return 'Patent';
  if (/copyright|design/.test(r)) return 'Copyright / Design';
  if (/iso|hallmark|fssai|isi|msme|certification/.test(r)) return 'Certification (ISO / FSSAI / MSME)';
  if (/e-commerce/.test(r)) return 'E-commerce';
  if (/family/.test(r)) return 'Family / property dispute';
  if (/company|llp|proprietorship|partnership|section 8|competition/.test(r)) return 'Company / Corporate';
  if (/contract|licensing/.test(r)) return 'Contracts';
  if (/rera|real estate|property/.test(r)) return 'Property / RERA';
  if (/litigation|criminal|consumer|dispute|civil/.test(r)) return 'Litigation / dispute';
  return 'Something else';
}

function ContactForm({ preset }) {
  const { addLead } = useData();
  const empty = { name: '', email: '', phone: '', message: preset ? `I would like information about ${preset}.` : '', consent: false };
  const [f, setF] = useState(empty);
  const [err, setErr] = useState('');
  const [sent, setSent] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    if (!f.name.trim()) return setErr('Please enter your full name.');
    if (!isEmail(f.email)) return setErr('Please enter a valid email address.');
    if (!isPhone(f.phone)) return setErr('Please enter a valid phone number.');
    if (!f.message.trim()) return setErr('Please tell us briefly what you need.');
    if (!f.consent) return setErr('Please give consent so we can respond to your query.');
    addLead({ n: f.name.trim(), e: f.email.trim(), p: f.phone.trim(), s: matchService(preset) || 'Something else', src: 'Website form', m: f.message.trim() });
    setSent(true); setErr(''); setF({ ...empty, message: '' });
  };

  if (sent) {
    return (
      <div className="stack gap-16">
        <div className="success-box" role="status">
          Demo enquiry saved in this browser only. It has not been sent to the firm.
        </div>
        <button type="button" className="btn btn-outline" style={{ alignSelf: 'flex-start' }} onClick={() => setSent(false)}>Send another</button>
      </div>
    );
  }

  return (
    <form className="stack gap-16" onSubmit={submit} noValidate>
      <div className="grid-form-2">
        <label className="field"><span>Full name</span><input className="input" placeholder="Your name" autoComplete="name" value={f.name} onChange={set('name')} /></label>
        <label className="field"><span>Email</span><input className="input" type="email" placeholder="you@example.com" autoComplete="email" value={f.email} onChange={set('email')} /></label>
        <label className="field"><span>Phone number</span><input className="input" inputMode="tel" placeholder="+91" autoComplete="tel" value={f.phone} onChange={set('phone')} /></label>
      </div>
      <label className="field"><span>Your message</span><textarea className="input" rows={5} placeholder="Tell us briefly. Please don’t share confidential details here." value={f.message} onChange={set('message')} /></label>
      <ConsentChecks value={f} onChange={setF} />
      {err && <p className="error-text" role="alert">{err}</p>}
      <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>Save demo enquiry</button>
    </form>
  );
}

export default function Contact() {
  const { settings } = useData();
  const [params] = useSearchParams();
  const preset = params.get('service') || '';

  const cards = [
    { href: telHref(settings.phone), icon: 'phone', title: 'Phone', text: settings.phone },
    { href: `mailto:${settings.email}`, icon: 'mail', title: 'Email', text: settings.email },
    { icon: 'pin', title: 'Office', text: settings.address },
  ];

  return (
    <>
      <PageHero photo title="Contact the firm" crumbs={[[ 'Contact' ]]} lead="Use the details below for general enquiries. This prototype stores demo submissions in your browser and does not send them to the firm." pad={24} />
      <section className="overlap" style={{ marginTop: -30 }}>
        <div className="container g3" style={{ gap: 16 }}>
          {cards.map((c) => {
            const inner = (
              <>
                <span className="kpi-ic" style={{ width: 44, height: 44 }}><Icon name={c.icon} size={22} /></span>
                <b className="display" style={{ fontSize: 17 }}>{c.title}</b>
                <span className="muted" style={{ fontSize: 14, overflowWrap: 'anywhere' }}>{c.text}</span>
              </>
            );
            const style = { padding: 22, textDecoration: 'none', color: 'var(--ink)', display: 'flex', flexDirection: 'column', gap: 10 };
            return c.href
              ? <a key={c.title} href={c.href} className="float-panel" style={style}>{inner}</a>
              : <div key={c.title} className="float-panel" style={style}>{inner}</div>;
          })}
        </div>
      </section>

      <section className="container" style={{ paddingTop: 56, paddingBottom: 96 }}>
        <div className="two-col">
          <div className="main card stack gap-20" style={{ padding: 'clamp(20px, 4vw, 32px)' }}>
            <ContactForm key={preset} preset={preset} />
          </div>
          <div className="aside stack gap-16">
            <div className="stack gap-10" style={{ background: 'var(--soft)', borderRadius: 24, padding: 22 }}>
              <b className="display" style={{ fontSize: 17 }}>Prototype notice</b>
              <ol className="muted stack gap-6" style={{ margin: 0, paddingLeft: 20, fontSize: 14, lineHeight: 1.5 }}>
                <li>This demo stores sample entries in your browser only.</li>
                <li>No enquiry is sent to the firm.</li>
                <li>Use fictitious information; do not enter sensitive details.</li>
              </ol>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
