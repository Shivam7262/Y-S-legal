import { Link } from 'react-router-dom';
import Icon from '../../components/Icon';
import PageHero from '../../components/site/PageHero';
import { CtaBand } from '../../components/site/Footer';
import { TeamSection } from './Home';
import { FIRM } from '../../data/content';

export function About() {
  const serviceCards = [
    ['copyright', 'Intellectual Property', 'Patents, trademarks, designs, copyright and related rights.'],
    ['briefcase', 'Business Matters', 'Company structures, certifications, contracts and compliance.'],
    ['scales', 'Disputes', 'Civil, criminal, consumer, family and property matters.'],
    ['globe', 'Languages', 'Core interface in English, Hindi, French and Spanish.'],
  ];
  const valueIcons = ['handshake', 'certificate', 'users', 'scales'];

  return (
    <>
      <section className="about-hero">
        <div className="container">
          <div className="about-hero-content">
            <nav aria-label="Breadcrumb" className="crumbs">
              <Link to="/">Home</Link><span aria-hidden="true" className="sep">/</span><span aria-current="page">About</span>
            </nav>
            <h1>About <span>Y&amp;S Legal</span></h1>
            <p>Your trusted legal partner in Delhi NCR — delivering practical, reliable, and business-focused legal solutions across India.</p>
            <div className="about-trust">
              <span><Icon name="shield" />Client-Focused<br />Legal Expertise</span>
              <span><Icon name="scales" />PAN-India<br />Legal Support</span>
              <span><Icon name="certificate" />Reliable &amp;<br />Professional</span>
            </div>
          </div>
        </div>
      </section>

      <section className="about-overview">
        <div className="container about-overview-grid">
          <div className="about-copy">
            <p className="eyebrow">About the firm</p>
            <h2>Legal services, explained in plain language.</h2>
            <p>{FIRM.about}</p>
            <p>We combine legal depth with a practical, business-minded approach — so you get clear advice, timely support, and solutions that work in the real world.</p>
            <Link to="/about#team" className="btn btn-navy">Learn more about us <Icon name="arrow" size={16} /></Link>
          </div>
          <div className="about-service-grid">
            {serviceCards.map(([icon, title, description]) => (
              <article className="about-service-card" key={title}>
                <span className="about-service-icon"><Icon name={icon} size={25} /></span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-values">
        <div className="container">
          <header className="about-values-heading">
            <p className="eyebrow">Vision &amp; values</p>
            <h2>What guides our work</h2>
            <p>The principles that shape how we work, the advice we give, and the relationships we build with our clients.</p>
          </header>
          <div className="about-values-grid">
            {FIRM.values.map(([title, description], index) => (
              <article className="about-value-card" key={title}>
                <span className="about-value-icon"><Icon name={valueIcons[index]} size={28} /></span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
          <p className="about-standards">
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
