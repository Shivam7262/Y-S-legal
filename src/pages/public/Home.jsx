import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Icon from '../../components/Icon';
import { CtaBand } from '../../components/site/Footer';
import { useUI } from '../../state/UIContext';
import { useData } from '../../state/DataContext';
import { FIRM, PRACTICE_AREAS, PUB_TYPES, SERVICE_PAGES, TEAM } from '../../data/content';
import { formatDate, readingTime } from '../../lib/utils';

function getServiceRoute(search) {
  const normalize = (value) => value.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const query = normalize(search);
  if (!query) return '/practice-areas';

  const services = PRACTICE_AREAS.flatMap((area) => area.services.map((service) => ({
    area,
    service,
    normalized: normalize(service),
  })));
  const exactMatch = services.find(({ normalized }) => normalized === query);
  const fullPhraseMatch = services
    .filter(({ normalized }) => query.includes(normalized))
    .sort((a, b) => b.normalized.length - a.normalized.length)[0];
  const partialMatch = services
    .filter(({ normalized }) => query.length >= 3 && normalized.includes(query))
    .sort((a, b) => a.normalized.length - b.normalized.length)[0];
  const match = exactMatch || fullPhraseMatch || partialMatch;

  if (match) return SERVICE_PAGES[match.service] || `/practice-areas#${match.area.id}`;

  const areaKeywords = {
    ip: ['ip', 'intellectual property', 'brand', 'invention'],
    corp: ['corporate', 'company', 'registration', 'certification', 'incorporation', 'startup'],
    biz: ['business', 'commercial', 'contract', 'licensing', 'e commerce'],
    lit: ['dispute', 'litigation', 'civil', 'criminal', 'consumer', 'family', 'property', 'rera'],
  };
  const area = PRACTICE_AREAS.find((item) => {
    const terms = [item.id, item.title, ...areaKeywords[item.id]];
    return terms.some((term) => {
      const normalized = normalize(term);
      return query === normalized || query.includes(normalized);
    });
  });
  return area ? `/practice-areas#${area.id}` : '/practice-areas';
}

export function TrustRow() {
  const { t, noTr } = useUI();
  return (
    <div translate={noTr.translate} className={`trust ${noTr.className || ''}`}>
      <span><Icon name="shield" />{t.trustConfidential}</span>
      <span><Icon name="clock" />{t.trustReply}</span>
      <span><Icon name="user" />{t.trustLawyer}</span>
    </div>
  );
}

export default function Home() {
  const { t, noTr } = useUI();
  const { publications } = useData();
  const navigate = useNavigate();
  const [q, setQ] = useState('');
  const latest = publications.filter((p) => p.status === 'Published' && PUB_TYPES.includes(p.type)).sort((a, b) => b.date.localeCompare(a.date));
  const [featured, ...rest] = latest;

  return (
    <>
      <section className="dots hero-section">
        <div className="container hero">
          <div className="stack gap-24">
            <span translate={noTr.translate} className={`kicker ${noTr.className || ''}`}>{t.heroKicker}</span>
            <h1 {...noTr}>{t.heroTitle}</h1>
            <p translate={noTr.translate} className={`hero-lead ${noTr.className || ''}`}>{t.heroLead}</p>
            <form translate={noTr.translate} className={`hero-search ${noTr.className || ''}`} onSubmit={(e) => { e.preventDefault(); navigate(getServiceRoute(q)); setQ(''); }}>
              <span className="ic"><Icon name="search" size={20} /></span>
              <label htmlFor="hq" className="sr">Describe your problem</label>
              <input id="hq" placeholder={t.heroPlaceholder} value={q} onChange={(e) => setQ(e.target.value)} />
              <button type="submit" className="btn btn-primary">{t.findHelp}</button>
            </form>
            <div className="row wrap gap-8 popular">
              <span style={{ fontSize: 13, color: 'rgba(var(--fg-rgb),.7)' }}>{t.popular}</span>
              <Link to="/practice-areas/trademark-registration">Trademark registration</Link>
              <Link to="/practice-areas/patent">Patents</Link>
              <Link to="/practice-areas#corp">Company structures</Link>
              <Link to="/practice-areas#biz">Commercial contracts</Link>
            </div>
            <TrustRow />
          </div>
        </div>
      </section>

      <section className="home-services-strip" aria-label="Practice areas">
        <div className="container">
          <div className="service-area-grid">
            {PRACTICE_AREAS.map((area) => (
              <Link key={area.id} to={`/practice-areas#${area.id}`} className="home-service-card">
                <span className="home-service-icon"><Icon name={area.icon} size={23} /></span>
                <span className="home-service-copy">
                  <span className="home-service-title">{area.title}</span>
                  <span className="home-service-description">{area.summary}</span>
                </span>
                <span className="home-service-arrow"><Icon name="arrow" size={17} /></span>
              </Link>
            ))}
          </div>
          <div className="home-service-footer">
            <Link to="/practice-areas" className="link-arrow">View all services <Icon name="arrow" size={16} /></Link>
          </div>
        </div>
      </section>

      <WhyUs />
      <TeamSection />

      <section className="section section-soft">
        <div className="container">
          <div className="section-head">
            <div className="stack gap-12"><p className="eyebrow">From the blog</p><h2>Legal articles and news</h2></div>
            <Link to="/publications" className="link-arrow">All blog posts <Icon name="arrow" size={16} /></Link>
          </div>
          {featured && (
            <div className="insights">
              <Link to={`/publications/${featured.id}`} className="pub-card">
                <div className="cover" style={{ height: 260, backgroundImage: featured.cover ? `url(${featured.cover})` : undefined }}>{!featured.cover && ''}</div>
                <div className="stack gap-10" style={{ padding: 26 }}>
                  <span className="badge" style={{ alignSelf: 'flex-start', background: 'var(--navy)', color: '#fff' }}>{featured.type}</span>
                  <span className="display" style={{ fontSize: 26, fontWeight: 700, lineHeight: 1.25 }}>{featured.title}</span>
                  <span className="muted" style={{ fontSize: 14 }}>{[featured.date && formatDate(featured.date), `${readingTime(featured.body)} min read`].filter(Boolean).join(' · ')}</span>
                </div>
              </Link>
              <div className="stack gap-12">
                {rest.slice(0, 3).map((p) => (
                  <Link key={p.id} to={`/publications/${p.id}`} className="pub-row">
                    <span className="pub-thumb" style={{ backgroundImage: p.cover ? `url(${p.cover})` : undefined }} />
                    <span className="stack gap-6">
                      <span className="eyebrow" style={{ fontSize: 12, letterSpacing: '.06em' }}>{p.type}</span>
                      <span className="display" style={{ fontWeight: 700, fontSize: 17, lineHeight: 1.3 }}>{p.title}</span>
                      {p.date && <span className="muted" style={{ fontSize: 13 }}>{formatDate(p.date)}</span>}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <div style={{ height: 96 }} />
      <CtaBand />
    </>
  );
}

export function WhyUs() {
  return (
    <section className="section">
      <div className="container split">
        <div className="stack gap-16">
          <p className="eyebrow">About the firm</p>
          <h2 className="h2">Legal services, explained in plain language.</h2>
          <p className="muted" style={{ fontSize: 17, lineHeight: 1.7 }}>{FIRM.about}</p>
          <Link to="/about" className="btn btn-navy" style={{ alignSelf: 'flex-start' }}>About the firm</Link>
        </div>
        <div className="g2">
          {[['Intellectual property', 'Patents, trademarks, designs, copyright and related rights.'], ['Business matters', 'Company structures, certifications, contracts and compliance.'],
            ['Disputes', 'Civil, criminal, consumer, family and property matters.'], ['Languages', 'Core interface in English, Hindi, French and Spanish.']].map(([h, d]) => (
            <div key={h} className="feature-tile"><span className="display" style={{ fontWeight: 700, fontSize: 17 }}>{h}</span><span className="muted" style={{ fontSize: 14, lineHeight: 1.55 }}>{d}</span></div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TeamSection() {
  const [unavailablePhotos, setUnavailablePhotos] = useState({});
  return (
    <section className="section" id="team" style={{ paddingTop: 0 }}>
      <div className="container">
        <div className="section-head">
          <div className="stack gap-12"><p className="eyebrow">Our people</p><h2>Meet our legal team</h2></div>
          <Link to="/about#team" className="link-arrow">About our team <Icon name="arrow" size={16} /></Link>
        </div>
        <div className="g4">
          {TEAM.map((m) => (
            <div key={m.name} className="stack gap-12">
              {m.photo && !unavailablePhotos[m.name]
                ? <img className="photo" src={m.photo} alt={m.name} loading="lazy" onError={() => setUnavailablePhotos((current) => ({ ...current, [m.name]: true }))} style={{ objectFit: 'cover', padding: 0, width: '100%' }} />
                : <div className="photo" aria-hidden="true" style={{ alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--display)', fontSize: 44, fontWeight: 700, color: 'var(--navy)' }}>{m.name.replace(/^(Advocate|Adv\.|Ms\.|Mr\.)\s+/, '').split(' ').map((w) => w[0]).join('').slice(0, 2)}</div>}
              <div className="stack gap-6">
                <b className="display" style={{ fontSize: 18 }}>{m.name}</b>
                <span style={{ fontSize: 13, color: 'var(--blue)', fontWeight: 600 }}>{m.role}</span>
                <span className="muted" style={{ fontSize: 14, lineHeight: 1.55 }}>{m.bio}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
