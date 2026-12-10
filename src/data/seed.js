// Demo data loaded on first run (and by "Reset demo data" in Admin → Settings).
const now = Date.now();
const day = 86400000;
const iso = (offsetDays) => new Date(now - offsetDays * day).toISOString();

export const SEED = {
  settings: {
    firmName: 'Y&S Legal',
    phone: '+91 11 4513 2135',
    whatsappPhone: '+91 9582789928',
    email: 'info@yandslegal.com',
    address: '603, Tower C6, Prateek Grand City, Siddharth Vihar, Ghaziabad, Uttar Pradesh 201009, Delhi NCR',
    leadAlertTo: '[admin]',
    alertEmail: true,
    chatGreeting: 'Welcome to the demo assistant. Ask about a legal topic; responses are examples, not legal advice.',
    chatGreetingHi: 'डेमो सहायक में आपका स्वागत है। किसी कानूनी विषय के बारे में पूछें; जवाब केवल उदाहरण हैं, कानूनी सलाह नहीं।',
    chatEnabled: true,
    lawyers: ['Adv. Mohammad Yunus', 'Ms. Shabnam Perween'],
  },
  leads: [
    { n: 'Sample lead 1', p: '+91 98XXX XXX01', e: '', s: 'Trademark', src: 'Chatbot', at: iso(0.1), st: 'New', m: 'Someone is using my brand name online. My mark is registered.' },
    { n: 'Sample lead 2', p: '+91 98XXX XXX02', e: '', s: 'Patent', src: 'Website form', at: iso(0.2), st: 'New', m: 'I have a new device design and want to know if I can patent it.' },
    { n: 'Sample lead 3', p: '+91 98XXX XXX03', e: '', s: 'Company / Corporate', src: 'Website form', at: iso(1), st: 'Contacted', m: 'Want to register a private limited company.' },
    { n: 'Sample lead 4', p: '+91 98XXX XXX04', e: '', s: 'Copyright / Design', src: 'Website form', at: iso(1.2), st: 'Contacted', m: 'Need copyright registration for software.' },
    { n: 'Sample lead 5', p: '+91 98XXX XXX05', e: '', s: 'Trademark', src: 'Chatbot', at: iso(4), st: 'Converted', m: 'Register the name of my bakery.' },
    { n: 'Sample lead 6', p: '+91 98XXX XXX06', e: '', s: 'Property / RERA', src: 'Website form', at: iso(9), st: 'Closed', m: 'Builder has delayed possession of my flat.' },
    { n: 'Sample lead 7', p: '+91 98XXX XXX07', e: '', s: 'Contracts', src: 'Website form', at: iso(12), st: 'Contacted', m: 'Need a vendor agreement reviewed.' },
  ].map((l, i) => ({ id: `lead-${i + 1}`, assignee: i % 2 ? 'Ms. Shabnam Perween' : 'Adv. Mohammad Yunus', note: '', ...l })),
  publications: [
    { type: 'Article', title: 'Patents in India: what can and cannot be patented', author: 'Adv. Mohammad Yunus', status: 'Published', date: iso(3), topics: ['Patents'], summary: 'Novelty, inventive step and industrial application — and the exclusions under Sections 3 and 4 of the Patents Act.', body: '<p>A patent gives the inventor an exclusive right for up to 20 years from filing. To qualify, an invention must be <b>new</b>, involve an <b>inventive step</b> and be <b>capable of industrial application</b>.</p><h2>What is excluded</h2><ul><li>Discoveries of scientific principles and abstract theories</li><li>Computer programs per se and business methods</li><li>Methods of medical treatment and agriculture</li></ul><p>A patentability assessment before filing avoids objections later.</p>' },
    { type: 'Article', title: 'Trademark registration in five steps', author: 'Adv. Mohammad Yunus', status: 'Published', date: iso(8), topics: ['Trademarks'], summary: 'From search to certificate: how a trademark moves through the Registry.', body: '<p>Registration follows five stages: <b>search, filing, examination, publication and registration</b>. Registration is valid for 10 years and can be renewed.</p><p>Search first — it is the cheapest way to avoid a refusal.</p>' },
    { type: 'News', title: 'Private Limited or LLP: which one fits your start-up?', author: 'Ms. Shabnam Perween', status: 'Published', date: iso(26), topics: ['Corporate'], summary: 'A plain comparison of liability, compliance and fundraising.', body: '<p>A private limited company suits businesses planning to raise equity funding. An LLP offers lighter compliance for professional and family businesses.</p>' },
    { type: 'Article', title: 'From Legal Chaos to Brand Clarity: The Importance of Early Trademark Action', author: 'Murshid Ahammed.P, Third Year Law Student, Campus Law Centre', status: 'Published', date: iso(40), topics: ['Trademarks'], summary: 'An overview of early trademark registration and the potential value of clear rights.', body: '<p>Early registration may provide clearer rights and can support action against confusingly similar uses, depending on the facts and applicable law.</p>' },
  ].map((p, i) => ({
    id: `pub-${i + 1}`,
    email: false,
    body: '<p>Demo text.</p>',
    bodyHi: '', titleHi: '', cover: '', seoTitle: '', seoDescription: '',
    ...p,
  })),
};
