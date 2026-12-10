import { useEffect } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import Footer from './Footer';
import { Header, TopBar } from './Header';
import { DisclaimerGate, CookieBanner, CookieModal, FloatingActions, Toast } from './Overlays';
import { useUI } from '../../state/UIContext';

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) { el.scrollIntoView(); return; }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export default function PublicLayout() {
  const { native } = useUI();
  return (
    <div lang={native}>
      <ScrollManager />
      <TopBar />
      <Header />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
      <FloatingActions />
      <DisclaimerGate />
      <CookieBanner />
      <CookieModal />
      <Toast />
    </div>
  );
}

/* Demo consent for forms that store sample entries in local browser data. */
export function ConsentChecks({ value, onChange }) {
  return (
    <label className="check">
      <input type="checkbox" checked={value.consent} onChange={(e) => onChange({ ...value, consent: e.target.checked })} />
      <span>Prototype only: my details will be stored in this browser for the demo. No message is sent to Y&amp;S Legal. I will not enter real personal or confidential information.</span>
    </label>
  );
}
