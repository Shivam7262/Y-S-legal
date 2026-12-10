import { Link, useParams } from 'react-router-dom';
import Icon from '../../components/Icon';
import PageHero from '../../components/site/PageHero';
import { CtaBand } from '../../components/site/Footer';
import { ServiceLeadForm } from './ServiceTrademark';
import { SERVICE_DETAILS } from '../../data/content';
import NotFound from './NotFound';

const STEPS = [['Enquiry', 'Describe the general subject without sharing confidential details.'], ['Scope', 'Confirm the requested work and any potential conflicts.'], ['Terms', 'Agree on scope, fees and engagement terms.'], ['Next steps', 'Work begins after the engagement is confirmed.']];

/* One template for every service in the practice-areas list. Content lives in SERVICE_DETAILS. */
export default function ServicePage() {
  const { slug } = useParams();
  const d = SERVICE_DETAILS[slug];
  if (!d) return <NotFound />;
  const [title, intro, points, term] = d;
  return (
    <>
      <PageHero title={title} crumbs={[[ 'Services', '/practice-areas' ], [title]]} lead={intro} />
      <section className="container" style={{ paddingTop: 56, paddingBottom: 80 }}>
        <div className="two-col" style={{ gap: 48 }}>
          <div className="main stack" style={{ gap: 40 }}>
            <div className="stack gap-16">
              <p className="eyebrow">What we do</p>
              <ul className="check-list" style={{ gap: '12px 24px' }}>
                {points.map((p) => <li key={p} style={{ fontSize: 16, alignItems: 'flex-start' }}><span style={{ color: 'var(--blue)' }}><Icon name="check" stroke={2.2} /></span>{p}</li>)}
              </ul>
              <p className="muted" style={{ fontSize: 15 }}><b style={{ color: 'var(--ink)' }}>Duration / term:</b> {term}</p>
            </div>
            <div className="stack gap-16">
              <p className="eyebrow">How it works</p>
              <ol className="timeline">
                {STEPS.map(([h, t], i) => (
                  <li key={h}>
                    <span className="dot-col"><span className="dot">{i + 1}</span>{i < STEPS.length - 1 && <span className="bar" />}</span>
                    <span className="txt"><b className="display" style={{ fontSize: 18 }}>{h}</b><span className="muted" style={{ fontSize: 15 }}>{t}</span></span>
                  </li>
                ))}
              </ol>
            </div>
            <p className="note">General information only, not legal advice. <Link to="/legal/disclaimer">Read the disclaimer</Link>.</p>
          </div>
          <ServiceLeadForm service={title} title={`Demo enquiry: ${title}`} />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
