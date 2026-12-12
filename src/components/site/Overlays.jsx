import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../Icon';
import ChatPanel from '../ChatPanel';
import { useUI } from '../../state/UIContext';
import { useData } from '../../state/DataContext';
import { SERVICE_OPTIONS } from '../../data/content';
import { isPhone, telHref } from '../../lib/utils';

const ENQUIRY_REMINDER_KEY = 'yns-enquiry-reminder-at';
const ENQUIRY_DISMISSALS_KEY = 'yns-enquiry-dismissals';
const ENQUIRY_OPEN_KEY = 'yns-enquiry-open';
const ENQUIRY_SUBMITTED_KEY = 'yns-enquiry-submitted';
const ENQUIRY_INITIAL_DELAY = 2 * 1000;

function scheduleEnquiryReminder() {
  const dismissals = Number(sessionStorage.getItem(ENQUIRY_DISMISSALS_KEY) || 0) + 1;
  sessionStorage.setItem(ENQUIRY_DISMISSALS_KEY, String(dismissals));
  const delay = dismissals === 1 ? 2 * 60 * 1000 : 3 * 60 * 1000;
  sessionStorage.setItem(ENQUIRY_REMINDER_KEY, String(Date.now() + delay));
}

export function CookieBanner() {
  const { consent, saveConsent, setCookieModal, cookieModal } = useUI();
  if (consent || cookieModal) return null;
  return (
    <section className="cookie-banner" aria-label="Cookie consent">
      <span className="kpi-ic" style={{ width: 40, height: 40, flex: '0 0 40px' }}><Icon name="shield" size={20} /></span>
      <p style={{ flex: '1 1 380px', fontSize: 14, lineHeight: 1.55 }} className="muted">
        <b style={{ color: 'var(--ink)' }}>We value your privacy.</b> We use essential cookies to run this site and, only with your consent, analytics cookies to improve it. Read our <Link to="/legal/cookies">Cookie Policy</Link>.
      </p>
      <div className="row wrap gap-8">
        <button type="button" onClick={() => setCookieModal(true)} style={{ background: 'none', border: 0, color: 'var(--blue)', fontWeight: 700, fontSize: 14, padding: '8px 10px' }}>Manage preferences</button>
        <button type="button" className="btn btn-outline btn-sm" onClick={() => saveConsent({})}>Reject non-essential</button>
        <button type="button" className="btn btn-navy btn-sm" onClick={() => saveConsent({ preferences: true, analytics: true })}>Accept all</button>
      </div>
    </section>
  );
}

function Toggle({ title, text, checked, onChange, disabled }) {
  return (
    <div className="toggle-row">
      <span className="stack gap-6">
        <b className="display">{title}</b>
        <span className="muted" style={{ fontSize: 14, lineHeight: 1.5 }}>{text}</span>
      </span>
      <button type="button" role="switch" aria-checked={checked} aria-label={title} className="switch" disabled={disabled} onClick={() => onChange?.(!checked)} />
    </div>
  );
}

export function CookieModal() {
  const { cookieModal, setCookieModal, consent, saveConsent } = useUI();
  const [prefs, setPrefs] = useState({ preferences: false, analytics: false });
  useEffect(() => {
    if (cookieModal) setPrefs({ preferences: !!consent?.preferences, analytics: !!consent?.analytics });
  }, [cookieModal, consent]);
  useEffect(() => {
    if (!cookieModal) return undefined;
    const onKey = (e) => e.key === 'Escape' && setCookieModal(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [cookieModal, setCookieModal]);
  if (!cookieModal) return null;

  return (
    <div className="modal-backdrop" onClick={(e) => e.target === e.currentTarget && setCookieModal(false)}>
      <section className="modal" role="dialog" aria-modal="true" aria-labelledby="cookie-title">
        <div className="row" style={{ justifyContent: 'space-between' }}>
          <h1 id="cookie-title" style={{ fontSize: 28, fontWeight: 700 }}>Cookie preferences</h1>
          <button type="button" className="icon-btn" style={{ width: 40, height: 40, flexBasis: 40 }} onClick={() => setCookieModal(false)} aria-label="Close"><Icon name="close" size={16} /></button>
        </div>
        <p className="muted" style={{ fontSize: 15, lineHeight: 1.6 }}>
          Choose which cookies we may use. You can change this any time from “Cookie settings” in the footer. Read our <Link to="/legal/cookies" onClick={() => setCookieModal(false)}>Cookie Policy</Link>.
        </p>
        <Toggle title="Essential cookies · Always on" text="Needed for security and to remember your cookie choice. Cannot be switched off." checked disabled />
        <Toggle title="Preferences" text="Remember your language and display settings." checked={prefs.preferences} onChange={(v) => setPrefs({ ...prefs, preferences: v })} />
        <Toggle title="Analytics" text="Help us understand which pages are useful. No personal profiles." checked={prefs.analytics} onChange={(v) => setPrefs({ ...prefs, analytics: v })} />
        <Toggle title="Marketing" text="Not used on this website." checked={false} disabled />
        <div className="row wrap gap-10" style={{ justifyContent: 'flex-end', marginTop: 6 }}>
          <button type="button" className="btn btn-outline btn-sm" onClick={() => saveConsent({})}>Reject non-essential</button>
          <button type="button" className="btn btn-outline btn-sm" onClick={() => saveConsent(prefs)}>Save my choices</button>
          <button type="button" className="btn btn-navy btn-sm" onClick={() => saveConsent({ preferences: true, analytics: true })}>Accept all</button>
        </div>
      </section>
    </div>
  );
}

function ContactOptionsDialog() {
  const { contactOptionsOpen, setContactOptionsOpen } = useUI();
  const { settings } = useData();
  useEffect(() => {
    if (!contactOptionsOpen) return undefined;
    const onKey = (event) => event.key === 'Escape' && setContactOptionsOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [contactOptionsOpen, setContactOptionsOpen]);
  if (!contactOptionsOpen) return null;

  const whatsappNumber = String(settings.whatsappPhone || '').replace(/\D/g, '');
  const message = encodeURIComponent(`Hello, I would like to contact ${settings.firmName}.`);
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;

  return (
    <div className="contact-options-backdrop" onMouseDown={(event) => event.target === event.currentTarget && setContactOptionsOpen(false)}>
      <section className="contact-options-dialog" role="dialog" aria-modal="true" aria-labelledby="contact-options-title">
        <div className="contact-options-top">
          <div className="contact-options-brand">
            <span className="contact-options-brand-icon"><Icon name="scales" size={21} /></span>
            <span><b>{settings.firmName}</b><small>LEGAL COUNSEL</small></span>
          </div>
          <button type="button" className="contact-options-close" aria-label="Close contact options" onClick={() => setContactOptionsOpen(false)}>
            <Icon name="close" size={18} />
          </button>
        </div>
        <div className="contact-options-intro">
          <span className="contact-options-eyebrow">GET IN TOUCH</span>
          <h2 id="contact-options-title">How would you like to connect?</h2>
          <p>Choose the option that works best for you.</p>
        </div>
        <div className="contact-options-list">
          <a className="contact-option" href={telHref(settings.phone)}>
            <span className="contact-option-icon"><Icon name="phone" size={21} /></span>
            <span className="contact-option-copy"><b>Call our office</b><small>{settings.phone}</small></span>
            <span className="contact-option-action">CALL <Icon name="arrow" size={16} /></span>
          </a>
          <a className="contact-option contact-option-whatsapp" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
            <span className="contact-option-icon"><Icon name="chat" size={21} /></span>
            <span className="contact-option-copy"><b>Message on WhatsApp</b><small>{settings.whatsappPhone}</small></span>
            <span className="contact-option-action">MESSAGE <Icon name="external" size={15} /></span>
          </a>
        </div>
        <div className="contact-options-note"><Icon name="shield" size={16} /><span>Choose an option to contact our team directly.</span></div>
      </section>
    </div>
  );
}

/* Floating WhatsApp and chat controls. */
export function FloatingActions() {
  const { chat, openChat, closeChat, t, noTr } = useUI();
  const { settings } = useData();
  const { pathname } = useLocation();
  const chatPopoverRef = useRef(null);
  const whatsappNumber = String(settings.whatsappPhone || '').replace(/\D/g, '');
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(`Hello, I would like to contact ${settings.firmName}.`)}`;
  useEffect(() => { closeChat(); }, [pathname, closeChat]);
  useEffect(() => {
    if (!chat.open) return undefined;
    const onKey = (e) => e.key === 'Escape' && closeChat();
    const onOutsidePointerDown = (event) => {
      if (chatPopoverRef.current && !chatPopoverRef.current.contains(event.target)) closeChat();
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onOutsidePointerDown);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onOutsidePointerDown);
    };
  }, [chat.open, closeChat]);

  return (
    <>
      {whatsappNumber && (
        <a
          className="whatsapp-fab"
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Message ${settings.firmName} on WhatsApp`}
          title="Message us on WhatsApp"
        >
          <span className="whatsapp-fab-mark"><Icon name="chat" size={32} /><Icon name="phone" size={16} stroke={2.2} /></span>
        </a>
      )}
      {!chat.open && (
        settings.chatEnabled && (
          <button type="button" translate={noTr.translate} aria-label={t.askUs} title={t.askUs} className={`fab-chat ${noTr.className || ''}`} onClick={() => openChat()}>
            <Icon name="chat" size={22} />
            <span className="sr">{t.askUs}</span>
          </button>
        )
      )}
      {chat.open && settings.chatEnabled && (
        <div ref={chatPopoverRef} className="chat-popover" role="dialog" aria-modal="false" aria-label={t.chatTitle}>
          <ChatPanel key={chat.key} seed={chat.seed} onClose={closeChat} compact />
        </div>
      )}
      <ContactOptionsDialog />
    </>
  );
}

export function Toast() {
  const { toast } = useUI();
  return toast ? <div className="toast" role="status">{toast}</div> : null;
}

/* Bar Council of India (Rule 36) style disclaimer: visitors confirm before viewing the site. */
export function DisclaimerGate() {
  const { t } = useUI();
  const { addLead, settings } = useData();
  const [ok, setOk] = useState(() => localStorage.getItem('yns-disclaimer') === 'yes');
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquiry, setEnquiry] = useState({ name: '', phone: '', service: '', consent: false });
  const [enquiryError, setEnquiryError] = useState('');
  const [enquirySent, setEnquirySent] = useState(false);
  const nameInputRef = useRef(null);
  const enquiryScheduleInitializedRef = useRef(false);

  useEffect(() => {
    if (!ok || enquiryOpen || sessionStorage.getItem(ENQUIRY_SUBMITTED_KEY) === 'yes') return undefined;
    const navigation = performance.getEntriesByType('navigation')[0];
    const isInitialReload = !enquiryScheduleInitializedRef.current && navigation?.type === 'reload';
    enquiryScheduleInitializedRef.current = true;
    if (isInitialReload) {
      sessionStorage.removeItem(ENQUIRY_REMINDER_KEY);
      sessionStorage.removeItem(ENQUIRY_OPEN_KEY);
    }

    const reminderAt = Number(sessionStorage.getItem(ENQUIRY_REMINDER_KEY));
    const delay = reminderAt
      ? Math.max(ENQUIRY_INITIAL_DELAY, reminderAt - Date.now())
      : ENQUIRY_INITIAL_DELAY;
    const timer = setTimeout(() => {
      sessionStorage.removeItem(ENQUIRY_REMINDER_KEY);
      sessionStorage.setItem(ENQUIRY_OPEN_KEY, 'yes');
      setEnquiryOpen(true);
    }, delay);
    return () => clearTimeout(timer);
  }, [ok, enquiryOpen]);

  useEffect(() => {
    if (!enquiryOpen) return undefined;
    nameInputRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (event) => {
      if (event.key === 'Escape') dismissEnquiry();
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKey);
    };
  }, [enquiryOpen]);

  const dismissEnquiry = () => {
    setEnquiryOpen(false);
    sessionStorage.removeItem(ENQUIRY_OPEN_KEY);
    if (sessionStorage.getItem(ENQUIRY_SUBMITTED_KEY) === 'yes') return;
    scheduleEnquiryReminder();
  };

  const submitEnquiry = (event) => {
    event.preventDefault();
    if (!enquiry.name.trim()) return setEnquiryError('Please enter your name.');
    if (!isPhone(enquiry.phone)) return setEnquiryError('Please enter a valid phone number.');
    if (!enquiry.service) return setEnquiryError('Please choose a service area.');
    if (!enquiry.consent) return setEnquiryError('Please confirm you understand this is a local demo.');
    addLead({
      n: enquiry.name.trim(),
      p: enquiry.phone.trim(),
      s: enquiry.service,
      src: 'Website form',
      m: 'Enquiry submitted from the welcome prompt.',
    });
    sessionStorage.setItem(ENQUIRY_SUBMITTED_KEY, 'yes');
    sessionStorage.removeItem(ENQUIRY_OPEN_KEY);
    sessionStorage.removeItem(ENQUIRY_REMINDER_KEY);
    setEnquiryError('');
    setEnquirySent(true);
  };

  if (ok) {
    if (!enquiryOpen) return null;
    return (
      <div className="enquiry-backdrop" onMouseDown={(event) => event.target === event.currentTarget && dismissEnquiry()}>
        <section className="enquiry-dialog" role="dialog" aria-modal="true" aria-labelledby="enquiry-title">
          <div className="enquiry-header">
            <span className="enquiry-brand-mark">Y&amp;S</span>
            <span className="enquiry-brand-copy"><b>Y&amp;S Legal</b><small>ADVOCATES · IP ATTORNEYS</small></span>
            <button type="button" className="contact-options-close" aria-label="Close enquiry form" onClick={dismissEnquiry}>
              <Icon name="close" size={18} />
            </button>
          </div>
          <div className="enquiry-accent" />
          {enquirySent ? (
            <div className="enquiry-success" role="status">
              <span className="enquiry-success-icon"><Icon name="check" size={22} /></span>
              <h2 id="enquiry-title">Thank you, {enquiry.name.trim().split(/\s+/)[0]}.</h2>
              <p>Your demo enquiry has been saved in this browser. It has not been sent to the firm.</p>
              <button type="button" className="btn btn-navy btn-block" onClick={dismissEnquiry}>Done</button>
            </div>
          ) : (
            <>
              <div className="enquiry-intro">
                <span className="contact-options-eyebrow">HOW CAN WE HELP?</span>
                <h2 id="enquiry-title">Tell us what you <span>need</span></h2>
                <p>Share a few details and choose the area you’d like information about.</p>
              </div>
              <form className="enquiry-form" onSubmit={submitEnquiry} noValidate>
                <label className="field">
                  <span className="enquiry-field-label"><Icon name="user" size={16} />Your name</span>
                  <span className="enquiry-input-wrap"><Icon name="user" size={17} /><input ref={nameInputRef} className="input" autoComplete="name" placeholder="Enter your name" value={enquiry.name} onChange={(event) => setEnquiry({ ...enquiry, name: event.target.value })} /></span>
                </label>
                <label className="field">
                  <span className="enquiry-field-label"><Icon name="phone" size={16} />Phone number</span>
                  <span className="enquiry-input-wrap"><Icon name="phone" size={17} /><input className="input" type="tel" inputMode="tel" autoComplete="tel" placeholder="Enter your phone number" value={enquiry.phone} onChange={(event) => setEnquiry({ ...enquiry, phone: event.target.value })} /></span>
                </label>
                <label className="field">
                  <span className="enquiry-field-label"><Icon name="briefcase" size={16} />What kind of service do you need?</span>
                  <span className="enquiry-input-wrap"><Icon name="grid" size={17} /><select className="input" value={enquiry.service} onChange={(event) => setEnquiry({ ...enquiry, service: event.target.value })}>
                    <option value="">Choose a service area</option>
                    {SERVICE_OPTIONS.map((service) => <option key={service} value={service}>{service}</option>)}
                  </select></span>
                </label>
                <label className="check">
                  <input type="checkbox" checked={enquiry.consent} onChange={(event) => setEnquiry({ ...enquiry, consent: event.target.checked })} />
                  <span>I understand this demo saves my details in this browser only and does not send them to the firm.</span>
                </label>
                {enquiryError && <p className="error-text" role="alert">{enquiryError}</p>}
                <button type="submit" className="btn btn-navy btn-block">Submit enquiry <Icon name="arrow" size={17} /></button>
              </form>
              <div className="enquiry-or"><span>OR</span></div>
              <a className="enquiry-call" href={telHref(settings.phone)}><Icon name="phone" size={17} />Call us directly</a>
              <p className="enquiry-privacy"><Icon name="shield" size={15} /> Please don’t enter real personal or confidential information.</p>
            </>
          )}
        </section>
      </div>
    );
  }

  return (
    <div className="gate" role="dialog" aria-modal="true" aria-labelledby="gate-title">
      <div className="box">
        <h1 id="gate-title" style={{ fontSize: 24, fontWeight: 700 }}>{t.gateTitle}</h1>
        <p className="muted" style={{ fontSize: 15, lineHeight: 1.65 }}>{t.gateText}</p>
        <div className="row wrap gap-10">
          <button type="button" className="btn btn-navy" onClick={() => { localStorage.setItem('yns-disclaimer', 'yes'); setOk(true); }}>{t.gateAgree}</button>
          <a className="btn btn-outline" href="https://www.barcouncilofindia.org">{t.gateLeave}</a>
        </div>
      </div>
    </div>
  );
}
