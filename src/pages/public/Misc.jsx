import { Link } from 'react-router-dom';
import Icon from '../../components/Icon';
import PageHero from '../../components/site/PageHero';
import { CtaBand } from '../../components/site/Footer';
import { TeamSection, WhyUs } from './Home';
import { FIRM } from '../../data/content';

export function About() {
  return (
    <>
      <PageHero title="About Y&S Legal" crumbs={[['About']]} lead="Your partner for expert legal solutions in Delhi NCR — for individuals, start-ups and businesses across India." />
      <WhyUs />
      <section className="section section-soft">
        <div className="container stack gap-24">
          <div className="stack gap-12"><p className="eyebrow">Vision &amp; values</p><h2 className="h2">What guides our work</h2></div>
          <div className="g4">
            {FIRM.values.map(([h, d]) => (
              <div key={h} className="feature-tile" style={{ background: '#fff' }}><b className="display" style={{ fontSize: 18 }}>{h}</b><span className="muted" style={{ fontSize: 14, lineHeight: 1.55 }}>{d}</span></div>
            ))}
          </div>
          <p className="muted" style={{ fontSize: 15, lineHeight: 1.6 }}>
            Y&amp;S Legal follows the professional standards that apply in India, including those of the{' '}
            <a href="https://www.barcouncilofindia.org/home" target="_blank" rel="noopener noreferrer">Bar Council of India</a> and the{' '}
            <a href="https://www.ipindia.gov.in/" target="_blank" rel="noopener noreferrer">Intellectual Property Office, Government of India</a>.
          </p>
        </div>
      </section>
      <TeamSection />
      <CtaBand />
    </>
  );
}

export function NotFoundPage() {
  return (
    <>
      <PageHero title="Page not found" crumbs={[['404']]} lead="The page you are looking for has moved or does not exist." />
      <section className="container row wrap gap-10" style={{ paddingTop: 48, paddingBottom: 96 }}>
        <Link to="/" className="btn btn-navy">Go to home</Link>
        <Link to="/practice-areas" className="btn btn-outline">Browse services</Link>
      </section>
    </>
  );
}
