import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import Icon from '../Icon';
import { useUI } from '../../state/UIContext';
import { useData } from '../../state/DataContext';
import { useAuth } from '../../state/AuthContext';
import { LANGUAGES, PRACTICE_AREAS, SERVICE_PAGES } from '../../data/content';
import { initials, telHref } from '../../lib/utils';

export function Brand({ sub = true }) {
  const { t } = useUI();
  return (
    <Link to="/" className="brand">
      <span className="brand-mark">Y&amp;S</span>
      <span className="brand-text">
        <span className="brand-name">Y&amp;S Legal</span>
        {sub && <span className="brand-sub">{t.brandSub}</span>}
      </span>
    </Link>
  );
}

export function LanguageSelect({ variant = 'pill', className = '' }) {
  const { lang, setLang, t } = useUI();
  const dark = variant === 'dark';
  return (
    <label translate="no" className={`${dark ? 'lang-select lang-dark' : 'lang-select'} notranslate ${className}`.trim()}>
      <Icon name="globe" size={17} />
      <span className="sr">{t.selectLanguage}</span>
      <select value={lang} onChange={(e) => setLang(e.target.value)}>
        <optgroup label="Core interface translated">
          {LANGUAGES.filter((l) => l.full).map((l) => <option key={l.code} value={l.code}>{l.label}</option>)}
        </optgroup>
        <optgroup label="Other languages (machine translated)">
          {LANGUAGES.filter((l) => !l.full).map((l) => <option key={l.code} value={l.code}>{l.label}</option>)}
        </optgroup>
      </select>
    </label>
  );
}

export function TopBar() {
  const { t, noTr } = useUI();
  const { settings } = useData();
  const { pathname } = useLocation();
  if (pathname === '/practice-areas') return null;
  return (
    <div translate={noTr.translate} className={`topbar ${noTr.className || ''}`}>
      <div className="container">
        <span>{t.disclaimerBar}</span>
        <span className="row gap-20 wrap">
          <a href={telHref(settings.phone)}>{settings.phone}</a>
          <a href={`mailto:${settings.email}`}>{settings.email}</a>
        </span>
      </div>
    </div>
  );
}

function MobileMenu({ onClose }) {
  const { t, setContactOptionsOpen } = useUI();
  const { settings } = useData();
  const [servicesOpen, setServicesOpen] = useState(false);
  const [openArea, setOpenArea] = useState('');
  const serviceLink = (s) => SERVICE_PAGES[s] || `/contact?service=${encodeURIComponent(s)}`;

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <>
      <div className="drawer-backdrop" onClick={onClose} />
      <div className="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu">
        <header>
          <Brand sub={false} />
          <button type="button" className="icon-btn on-dark" onClick={onClose} aria-label="Close menu"><Icon name="close" size={20} /></button>
        </header>
        <nav aria-label="Main">
          <div className="mm-item"><Link to="/" onClick={onClose}>{t.navHome}</Link></div>
          <div className="mm-item"><Link to="/about" onClick={onClose}>{t.navAbout}</Link></div>
          <div className="mm-item">
            <div className="mm-services-heading">
              <Link to="/practice-areas" onClick={onClose}>{t.navPractice}</Link>
              <button
                type="button"
                className="mm-services-toggle"
                aria-label={servicesOpen ? 'Collapse service categories' : 'Expand service categories'}
                aria-expanded={servicesOpen}
                aria-controls="mobile-service-categories"
                onClick={() => setServicesOpen((isOpen) => !isOpen)}
              >
                <Icon name={servicesOpen ? 'minus' : 'plus'} />
              </button>
            </div>
            {servicesOpen && (
              <div className="mm-service-categories" id="mobile-service-categories">
                {PRACTICE_AREAS.map((area) => (
                  <div className="mm-service-category" key={area.id}>
                    <button
                      type="button"
                      className="mm-service-category-toggle"
                      aria-expanded={openArea === area.id}
                      aria-controls={`mobile-services-${area.id}`}
                      onClick={() => setOpenArea(openArea === area.id ? '' : area.id)}
                    >
                      {area.title}<Icon name={openArea === area.id ? 'minus' : 'plus'} size={16} />
                    </button>
                    {openArea === area.id && (
                      <div className="mm-area-services" id={`mobile-services-${area.id}`}>
                        {area.services.slice(0, 6).map((service) => <Link key={service} to={serviceLink(service)} onClick={onClose}>{service}</Link>)}
                        <Link to={`/practice-areas#${area.id}`} onClick={onClose}>All {area.title} →</Link>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
          <div className="mm-item"><Link to="/publications" onClick={onClose}>{t.navPublications}</Link></div>
          <div className="mm-item"><Link to="/contact" onClick={onClose}>{t.navContact}</Link></div>
        </nav>
        <div className="stack gap-10" style={{ padding: '12px 16px 22px' }}>
          <button type="button" className="btn btn-white" onClick={() => { onClose(); setContactOptionsOpen(true); }}>{t.talkToLawyer}</button>
          <div className="g2" style={{ gap: 10 }}>
            <a href={telHref(settings.phone)} className="btn btn-ghost-light">{t.call}</a>
            <Link to="/contact" className="btn btn-ghost-light" onClick={onClose}>Contact</Link>
          </div>
        </div>
      </div>
    </>
  );
}

function MobileServiceSearch({ onClose }) {
  const [q, setQ] = useState('');
  const inputRef = useRef(null);
  const query = q.trim().toLowerCase();
  const matches = query
    ? PRACTICE_AREAS.flatMap((area) => area.services).filter((service) => service.toLowerCase().includes(query))
    : [];
  const serviceLink = (service) => SERVICE_PAGES[service] || `/contact?service=${encodeURIComponent(service)}`;

  useEffect(() => {
    inputRef.current?.focus();
    const onKey = (event) => event.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="mobile-service-search" id="mobile-service-search">
      <label className="search-pill">
        <Icon name="search" />
        <span className="sr">Search services</span>
        <input ref={inputRef} placeholder="Search services" value={q} onChange={(event) => setQ(event.target.value)} />
        {q && <button type="button" className="search-clear" onClick={() => setQ('')} aria-label="Clear search"><Icon name="close" size={16} /></button>}
      </label>
      {query && (
        <div className="mobile-service-results" role="list">
          {matches.length
            ? matches.slice(0, 8).map((service) => <Link key={service} to={serviceLink(service)} onClick={onClose}>{service}</Link>)
            : <p>No services match “{q}”.</p>}
        </div>
      )}
    </div>
  );
}

export function Header() {
  const { t, noTr, setContactOptionsOpen } = useUI();
  const { user, logout } = useAuth();
  const [menu, setMenu] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef(null);
  const { pathname } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setMenu(false);
    setSearchOpen(false);
    setProfileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const closeOnOutsideClick = (event) => {
      if (!profileRef.current?.contains(event.target)) setProfileOpen(false);
    };
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setProfileOpen(false);
    };
    document.addEventListener('pointerdown', closeOnOutsideClick);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('pointerdown', closeOnOutsideClick);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, []);

  const links = [['/', t.navHome], ['/about', t.navAbout], ['/practice-areas', t.navPractice], ['/publications', t.navPublications], ['/contact', t.navContact]];
  return (
    <header className={`site-header${pathname === '/practice-areas' ? ' services-header' : ''}`}>
      <div className="container">
        <div translate={noTr.translate} className={`nav-pill ${noTr.className || ''}`}>
          <Brand />
          <nav className="nav-links" aria-label="Main">
            {links.map(([to, label]) => <NavLink key={to} to={to} end={to === '/'}>{label}</NavLink>)}
          </nav>
          <div className="header-actions">
            <LanguageSelect className="header-language" />
            {user ? (
              <div className="profile-menu" ref={profileRef}>
                <button
                  type="button"
                  className="profile-trigger"
                  aria-label={`Account menu for ${user.name}`}
                  aria-expanded={profileOpen}
                  aria-controls="header-profile-menu"
                  onClick={() => {
                    setMenu(false);
                    setSearchOpen(false);
                    setProfileOpen((open) => !open);
                  }}
                >
                  <span className="profile-avatar">{initials(user.name)}</span>
                  <Icon name="chevron" size={14} />
                </button>
                {profileOpen && (
                  <div className="profile-popover" id="header-profile-menu">
                    <div className="profile-summary">
                      <span className="profile-avatar profile-avatar-large">{initials(user.name)}</span>
                      <span className="profile-user-text">
                        <b>{user.name}</b>
                        <span>{user.email}</span>
                        <small>{user.role === 'admin' ? 'Administrator' : 'Visitor'}</small>
                      </span>
                    </div>
                    {user.role === 'admin' && (
                      <div className="profile-links">
                        <Link to="/admin" onClick={() => setProfileOpen(false)}><Icon name="dashboard" size={17} />Admin dashboard</Link>
                        <Link to="/admin/settings" onClick={() => setProfileOpen(false)}><Icon name="settings" size={17} />Settings</Link>
                      </div>
                    )}
                    <button
                      type="button"
                      className="profile-action profile-logout"
                      onClick={() => {
                        logout();
                        setProfileOpen(false);
                        navigate('/');
                      }}
                    ><Icon name="logout" size={17} />Sign out</button>
                  </div>
                )}
              </div>
            ) : (
              <Link className="header-login" to="/admin/login">Login</Link>
            )}
            <button
              type="button"
              className="icon-btn on-dark mobile-search-btn"
              aria-label={searchOpen ? 'Close service search' : 'Search services'}
              aria-expanded={searchOpen}
              aria-controls="mobile-service-search"
              onClick={() => { setMenu(false); setProfileOpen(false); setSearchOpen(!searchOpen); }}
            ><Icon name={searchOpen ? 'close' : 'search'} /></button>
            <button type="button" className="btn btn-sky btn-sm" onClick={() => setContactOptionsOpen(true)}>{t.talkToLawyer}</button>
            <button type="button" className="icon-btn on-dark menu-btn" aria-label="Open menu" aria-expanded={menu} onClick={() => { setProfileOpen(false); setMenu(true); }}><Icon name="menu" size={20} /></button>
          </div>
        </div>
      </div>
      {searchOpen && <MobileServiceSearch onClose={() => setSearchOpen(false)} />}
      {menu && <MobileMenu onClose={() => setMenu(false)} />}
    </header>
  );
}
