import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../../components/Icon';
import { PRACTICE_AREAS, SERVICE_PAGES } from '../../data/content';

const AREA_ICONS = {
  ip: 'shield',
  corp: 'certificate',
  biz: 'handshake',
  lit: 'scales',
};

export default function PracticeAreas() {
  const { hash } = useLocation();
  const [q, setQ] = useState('');
  const [openAreaId, setOpenAreaId] = useState(() => PRACTICE_AREAS.find((area) => `#${area.id}` === hash)?.id || null);
  const query = q.trim().toLowerCase();
  const areas = PRACTICE_AREAS
    .map((area) => ({
      ...area,
      services: area.services.filter((service) => !query || service.toLowerCase().includes(query)),
    }))
    .filter((area) => area.services.length);

  useEffect(() => {
    setOpenAreaId(PRACTICE_AREAS.find((area) => `#${area.id}` === hash)?.id || null);
  }, [hash]);

  return (
    <div className="services-page">
      <section className="services-hero">
        <div className="container services-hero-content">
          <p className="services-eyebrow"><span />Our services</p>
          <h1>Comprehensive <span>Legal Solutions</span></h1>
          <p className="services-lead">Expert advice, strategic solutions and dedicated support across a wide range of legal services.</p>
          <label className="search-pill services-search">
            <Icon name="search" size={20} />
            <span className="sr">Search services</span>
            <input placeholder="Search services..." value={q} onChange={(event) => { setOpenAreaId(null); setQ(event.target.value); }} />
            {q && <button type="button" className="search-clear" onClick={() => { setOpenAreaId(null); setQ(''); }} aria-label="Clear search"><Icon name="close" size={16} /></button>}
          </label>
        </div>
      </section>

      <section className="services-directory">
        <div className="container">
          <nav className="services-filters" aria-label="Service categories">
            <Link to="/practice-areas#services" onClick={() => setOpenAreaId(null)} className="service-filter service-filter-all"><Icon name="grid" size={19} />All Services</Link>
            {PRACTICE_AREAS.map((area) => (
              <Link key={area.id} to={`/practice-areas#${area.id}`} onClick={() => setOpenAreaId(area.id)} className="service-filter">
                <Icon name={AREA_ICONS[area.id]} size={19} />{area.title}
              </Link>
            ))}
            <span className="services-filter-rule" aria-hidden="true" />
          </nav>

          <div className="services-card-grid" id="services">
            {areas.map((area) => (
              <details key={area.id} id={area.id} className={`service-directory-card service-area-${area.id}`} open={openAreaId === area.id}>
                <summary
                  className="service-directory-summary"
                  onClick={(event) => {
                    event.preventDefault();
                    setOpenAreaId((current) => current === area.id ? null : area.id);
                  }}
                >
                  <span className="service-area-icon"><Icon name={AREA_ICONS[area.id]} size={42} stroke={1.7} /></span>
                  <span className="service-directory-copy">
                    <span className="service-area-number">{area.num} / {area.services.length} services</span>
                    <span className="display service-area-title">{area.title}</span>
                    <span className="muted service-area-intro">{area.intro}</span>
                  </span>
                  <span className="service-directory-toggle"><span>Learn More</span><span className="service-card-arrow"><Icon name="chevron" size={18} /></span></span>
                </summary>
                <div className="service-directory-expanded">
                  <div className="service-area-feature">
                    <div className={`service-area-art service-area-art-${area.id}`} aria-hidden="true">
                      <Icon name={AREA_ICONS[area.id]} size={34} stroke={1.6} />
                    </div>
                    <div className="service-area-about">
                      <h3>About {area.title}</h3>
                      <p>{area.about}</p>
                      <Link to={`/contact?service=${encodeURIComponent(area.title)}`} className="btn btn-primary">
                        Discuss your needs <Icon name="arrow" size={17} />
                      </Link>
                    </div>
                  </div>
                  <div className="service-area-services">
                    <h3><span />{area.serviceHeading}</h3>
                    <div className="service-directory-list">
                      {area.services.map((service) => (
                        <Link key={service} to={SERVICE_PAGES[service] || `/contact?service=${encodeURIComponent(service)}`} className="service-directory-link">
                          <span className="service-link-icon"><Icon name={AREA_ICONS[area.id]} size={17} /></span>
                          <span className="service-link-title">{service}</span>
                          <Icon name="arrow" size={16} />
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </details>
            ))}
            {areas.length === 0 && (
              <p className="services-empty">No services found for “{q}”. Try another search.</p>
            )}
          </div>

        </div>
      </section>
    </div>
  );
}
