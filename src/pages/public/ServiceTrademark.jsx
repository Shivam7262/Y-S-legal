import { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/Icon';
import PageHero from '../../components/site/PageHero';
import { CtaBand } from '../../components/site/Footer';
import { ConsentChecks } from '../../components/site/PublicLayout';
import { useData } from '../../state/DataContext';
import { isEmail, isPhone } from '../../lib/utils';

const STEPS = [
  ['Search', 'A search may identify similar registered or pending marks.'],
  ['Application', 'The application identifies the mark, owner and goods or services.'],
  ['Examination', 'The Registry examines the application; objections may require a response.'],
  ['Publication', 'Accepted applications are published for potential opposition.'],
  ['Registration', 'Registration follows if statutory requirements are met and no successful opposition prevents it.'],
];
const FAQ = [['Can I use ™ before registration?', 'The ™ symbol can identify a claimed mark; use ® only after the mark is registered.'], ['What if my application gets an objection?', 'The examination report may require a written response and, in some cases, a hearing.'], ['How long is a registration valid?', 'A registration is generally valid for 10 years and may be renewed.'], ['Can I register a logo and a name together?', 'A combined application may cover a logo with wording. Separate applications can provide separate coverage; the suitable approach depends on the mark.']];

export function ServiceLeadForm({ service, title }) {
  const { addLead } = useData();
  const empty = { name: '', phone: '', email: '', brand: '', message: '', consent: false };
  const [f, setF] = useState(empty);
  const [err, setErr] = useState('');
  const [sent, setSent] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (!f.name.trim()) return setErr('Please enter your name.');
    if (!isPhone(f.phone)) return setErr('Please enter a valid mobile number.');
    if (f.email && !isEmail(f.email)) return setErr('Please check your email address.');
    if (!f.consent) return setErr('Please give consent so we can reply to your query.');
    addLead({ n: f.name.trim(), p: f.phone.trim(), e: f.email.trim(), s: service, src: 'Website form', m: [f.brand && `Brand: ${f.brand}`, f.message].filter(Boolean).join(' — ') || 'Requested a call about trademark registration.' });
    setSent(true); setErr(''); setF(empty);
  };

  return (
    <aside className="aside float-panel" style={{ overflow: 'hidden', position: 'sticky', top: 24, boxShadow: '0 24px 60px rgba(10,30,80,.14)' }}>
      <div className="dots stack gap-6" style={{ padding: '24px 26px' }}>
        <h2 style={{ fontSize: 23, fontWeight: 700 }}>{title || 'Trademark registration enquiry'}</h2>
        <p style={{ fontSize: 14, color: 'rgba(var(--fg-rgb),.82)' }}>Use this prototype form to preview an enquiry. It is not sent to the firm.</p>
      </div>
      <form className="stack gap-12" style={{ padding: '24px 26px' }} onSubmit={submit} noValidate>
        {sent && <div className="success-box" role="status">Demo enquiry saved in this browser only. No one has been contacted.</div>}
        <label className="field"><span>Full name</span><input className="input" placeholder="Your name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} /></label>
        <label className="field"><span>Mobile number</span><input className="input" inputMode="tel" placeholder="+91" value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} /></label>
        <label className="field"><span>Email</span><input className="input" type="email" placeholder="you@example.com" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} /></label>
        <label className="field"><span>Brand name (optional)</span><input className="input" placeholder="e.g. GreenLeaf" value={f.brand} onChange={(e) => setF({ ...f, brand: e.target.value })} /></label>
        <label className="field"><span>Your message</span><textarea className="input" rows={3} placeholder="Tell us briefly what you need" value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} /></label>
        <ConsentChecks value={f} onChange={setF} />
        {err && <p className="error-text" role="alert">{err}</p>}
        <button type="submit" className="btn btn-primary">Save demo enquiry</button>
        <p className="muted row gap-6" style={{ fontSize: 12, justifyContent: 'center' }}><Icon name="shield" size={14} />Demo only · do not enter sensitive information</p>
      </form>
    </aside>
  );
}

export default function ServiceTrademark() {
  return (
    <>
      <PageHero title="Trademark registration in India" crumbs={[[ 'Services', '/practice-areas' ], ['Trademark registration']]}
        lead="An overview of trademark registration in India, including searches, applications, examination and renewal." pad={0} />
      <section className="dots" style={{ marginTop: -1 }}>
        <div className="container row wrap" style={{ paddingTop: 40, paddingBottom: 40, gap: '12px 0' }}>
          {[['Processing time', 'Varies by application'], ['Applicants', 'Businesses and individuals'], ['Subject', 'Indian trademark law'], ['Validity', '10 years, renewable']].map(([k, v]) => (
            <div key={k} className="stack gap-6" style={{ padding: '4px 20px', borderLeft: '1px solid rgba(var(--fg-rgb),.2)' }}>
              <span style={{ fontSize: 13, color: 'rgba(var(--fg-rgb),.7)' }}>{k}</span><span style={{ fontWeight: 700, fontSize: 16 }}>{v}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="container" style={{ paddingTop: 64, paddingBottom: 96 }}>
        <div className="two-col" style={{ gap: 56 }}>
          <div className="main stack" style={{ gap: 56 }}>
            <div className="stack gap-16">
              <p className="eyebrow">Why it matters</p>
              <h2 style={{ fontSize: 34, fontWeight: 700 }}>What trademark registration may provide</h2>
              <p className="muted" style={{ fontSize: 17, lineHeight: 1.7 }}>Registration may provide legal rights for the listed goods or services, subject to applicable law and exceptions.</p>
              <div className="g3" style={{ gap: 14 }}>
                {[['Rights', 'Registration can provide exclusive rights for the listed goods or services.'], ['Enforcement', 'It may support action against confusingly similar use, depending on the facts.'], ['Commercial use', 'Trademark rights may be licensed or assigned.']].map(([h, d]) => (
                  <div key={h} className="feature-tile">
                    <span className="kpi-ic" style={{ width: 40, height: 40, borderRadius: 12 }}><Icon name="shield" size={20} /></span>
                    <b className="display" style={{ fontSize: 17 }}>{h}</b><span className="muted" style={{ fontSize: 14, lineHeight: 1.55 }}>{d}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="stack gap-20">
              <p className="eyebrow">The process</p>
              <h2 style={{ fontSize: 34, fontWeight: 700 }}>How an application proceeds</h2>
              <ol className="timeline">
                {STEPS.map(([h, d], i) => (
                  <li key={h}>
                    <span className="dot-col"><span className="dot">{i + 1}</span>{i < STEPS.length - 1 && <span className="bar" />}</span>
                    <span className="txt"><b className="display" style={{ fontSize: 18 }}>{h}</b><span className="muted" style={{ fontSize: 15, lineHeight: 1.6 }}>{d}</span></span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="stack gap-16" style={{ background: 'var(--soft)', borderRadius: 24, padding: 30 }}>
              <h2 style={{ fontSize: 26, fontWeight: 700 }}>Documents to keep ready</h2>
              <ul className="check-list" style={{ gap: '12px 24px' }}>
                {['Brand name, logo or tagline', 'Applicant name, address and identification', 'Date of first use, if applicable', 'Goods or services the brand covers', 'Power of attorney, if applicable'].map((d) => (
                  <li key={d} style={{ fontSize: 15, alignItems: 'flex-start' }}><span style={{ color: 'var(--blue)' }}><Icon name="check" stroke={2.2} /></span>{d}</li>
                ))}
              </ul>
            </div>

            <div className="stack gap-12">
              <h2 style={{ fontSize: 34, fontWeight: 700, marginBottom: 8 }}>Questions people ask</h2>
              {FAQ.map(([q, a], i) => (
                <details key={q} className="faq" open={i === 0}><summary>{q}</summary><p>{a}</p></details>
              ))}
              <p className="muted" style={{ fontSize: 14 }}>Have another question? <Link to="/contact">Send a general enquiry</Link>.</p>
            </div>
          </div>
          <ServiceLeadForm service="Trademark" />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
