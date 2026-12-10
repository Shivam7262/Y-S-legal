// Site content, taken from the firm's current website (yandslegal.com) where it exists.
// Bracketed values are placeholders the firm still has to supply.

export const FIRM = {
  about: 'Y&S Legal is based in Delhi NCR and works across intellectual property, corporate, commercial and dispute-related matters for individuals and businesses.',
  values: [
    ['Integrity', 'Honest advice and transparent dealings on every matter.'],
    ['Expertise', 'Deep experience in IP, techno-legal and corporate work.'],
    ['Client-Centric Service', 'Solutions tailored to each client’s goals.'],
    ['Professionalism', 'We follow the professional standards that govern advocates in India.'],
  ],
  social: [
    ['Facebook', 'f', 'https://www.facebook.com/profile.php?id=61555399986590'],
    ['X', 'X', 'https://twitter.com/yandslegal'],
    ['LinkedIn', 'in', 'https://www.linkedin.com/company/y-s-legal/'],
  ],
};

export const PRACTICE_AREAS = [
  {
    id: 'ip', num: '01', icon: 'shield', title: 'Intellectual Property', intro: 'Protect brands, inventions, creative work and designs.', summary: 'Patents, trademarks, designs and copyright',
    about: 'We help you protect and enforce intellectual property rights, including trademarks, patents, copyrights and trade secrets, so your ideas and innovations are secure.',
    serviceHeading: 'Our IP Services',
    services: ['Trademark registration', 'Patent filing', 'International patent filing (PCT)', 'Design registration', 'Copyright registration', 'Plant variety protection', 'Trade secret protection'],
  },
  {
    id: 'corp', num: '02', icon: 'dashboard', title: 'Corporate Registration', intro: 'Company registration and business certification support.', summary: 'Company structures and certifications',
    about: 'We guide founders through choosing a business structure, incorporation and essential registrations, with practical help to get the business set up properly.',
    serviceHeading: 'Our Registration Services',
    services: ['Sole Proprietorship', 'One Person Company (OPC)', 'Partnership Firm', 'Limited Liability Partnership (LLP)', 'Private Limited Company', 'Public Limited Company',
      'Section 8 Company', 'ISO Certification', 'Hallmark Certification', 'FSSAI Certification', 'ISI Certification', 'MSME Registration'],
  },
  {
    id: 'biz', num: '03', icon: 'doc', title: 'Business & Contracts', intro: 'Practical support for agreements, licensing and compliance.', summary: 'Contracts, e-commerce and licensing',
    about: 'We help businesses put clear agreements and policies in place, support commercial transactions and licensing, and address common e-commerce and competition concerns.',
    serviceHeading: 'Our Business Services',
    services: ['Commercial contracts and business licensing', 'E-commerce solutions', 'Competition law & policy', 'Real estate'],
  },
  {
    id: 'lit', num: '04', icon: 'link', title: 'Disputes', intro: 'Information on civil, criminal, consumer and family matters.', summary: 'Civil, criminal, consumer and family matters',
    about: 'We provide practical support for civil, consumer, family and other disputes, helping clients understand their options and next steps at every stage.',
    serviceHeading: 'Our Dispute Resolution Services',
    services: ['Civil litigation', 'Criminal matters', 'Consumer matters', 'Family matters and property disputes', 'Alternative dispute resolution'],
  },
];

// Services that have their own detail page.
export const SERVICE_PAGES = { 'Trademark registration': '/practice-areas/trademark-registration' };

// Service options used in forms, chatbot and admin.
export const SERVICE_OPTIONS = ['Trademark', 'Patent', 'Copyright / Design', 'Trade secret protection', 'Company / Corporate', 'Certification (ISO / FSSAI / MSME)', 'Contracts', 'E-commerce',
  'Litigation / dispute', 'Family / property dispute', 'Property / RERA', 'Something else'];

export const TEAM = [
  {
    name: 'Advocate Mohammad Yunus', role: 'Advocate · Intellectual Property & Techno-Legal',
    bio: 'A seasoned lawyer specialising in intellectual property and techno-legal services.',
    photo: 'https://www.yandslegal.com/wp-content/uploads/2026/01/Jan-21-2026-05_19_14-PM.png',
  },
  {
    name: 'Ms. Shabnam Perween', role: 'Advocate · Commercial, Real Estate & Consumer',
    bio: 'An accomplished legal professional skilled in commercial law, real estate and consumer matters.',
  },
];

export const SERVICE_DETAILS = {
  patent: ['Patents', 'Protect a new invention that is novel, inventive and capable of industrial use, in India and abroad.', ['Patentability assessment and legal opinion', 'Drafting and filing of provisional and complete specifications', 'Reply to examination reports and hearings', 'PCT and national-phase filing', 'Renewals, licensing and assignment'], 'Up to 20 years from filing'],
  design: ['Design registration', 'Secure the shape, pattern or ornament that makes your product look the way it does.', ['Novelty search', 'Preparation of representations and filing', 'Objections and hearings', 'Renewal and restoration'], '10 years, extendable by 5'],
  copyright: ['Copyright registration', 'Register books, software, music, films and artwork to prove ownership.', ['Registration of literary, artistic and software works', 'Assignment and licence agreements', 'Notices against unauthorised use'], 'Author’s life plus 60 years'],
  'plant-variety': ['Plant variety protection', 'Rights for breeders and farmers over new, distinct, uniform and stable plant varieties.', ['Eligibility check', 'Application to the PPV&FR Authority', 'Documentation and hearings'], 'Varies by crop'],
  'corporate-registration': ['Corporate registration & certification', 'Choose the right structure and get the registrations your business needs.', ['Proprietorship, OPC, partnership, LLP', 'Private and public limited, Section 8', 'ISO, FSSAI, ISI, Hallmark, MSME', 'Post-incorporation compliance'], 'Typically days to weeks'],
  contracts: ['Commercial contracts & licensing', 'Clear, enforceable agreements and the licences your business runs on.', ['Drafting and review of contracts', 'NDAs, vendor and service agreements', 'Business licensing support'], 'Per matter'],
  'e-commerce': ['E-commerce solutions', 'Policies, seller agreements and consumer-law compliance for online businesses.', ['Terms, privacy and refund policies', 'Marketplace seller agreements', 'Consumer-protection compliance'], 'Per matter'],
  competition: ['Competition law & policy', 'Advice on agreements, dominance and combinations under the Competition Act.', ['Compliance reviews', 'Representation before authorities'], 'Per matter'],
  consumer: ['Consumer matters', 'Complaints for defective goods and deficient services before consumer commissions.', ['Legal notices', 'Filing and pursuing complaints', 'Mediation'], 'Per matter'],
  family: ['Family & property disputes', 'Sensitive, practical help with family and property matters.', ['Maintenance, custody and divorce', 'Partition and inheritance', 'Property title disputes'], 'Per matter'],
  'real-estate': ['Real estate', 'Due diligence, agreements and RERA complaints for buyers and owners.', ['Title and document review', 'Sale and lease agreements', 'Builder delay and RERA complaints'], 'Per matter'],
};
Object.assign(SERVICE_PAGES, { 'Patent filing': '/practice-areas/patent', 'International patent filing (PCT)': '/practice-areas/patent', 'Design registration': '/practice-areas/design', 'Copyright registration': '/practice-areas/copyright', 'Plant variety protection': '/practice-areas/plant-variety', 'Commercial contracts and business licensing': '/practice-areas/contracts', 'E-commerce solutions': '/practice-areas/e-commerce', 'Competition law & policy': '/practice-areas/competition', 'Consumer matters': '/practice-areas/consumer', 'Family matters and property disputes': '/practice-areas/family', 'Real estate': '/practice-areas/real-estate' });
PRACTICE_AREAS.find((a) => a.id === 'corp').services.forEach((s) => { SERVICE_PAGES[s] = '/practice-areas/corporate-registration'; });

export const PUB_TYPES = ['Article', 'News'];
export const PUB_TOPICS = ['Trademarks', 'Patents', 'Corporate', 'Litigation'];

export const LANGUAGES = [
  { code: 'en', label: 'English', full: true },
  { code: 'hi', label: 'हिन्दी (Hindi)', full: true },
  { code: 'zh-CN', label: '中文 (Chinese)' },
  { code: 'ko', label: '한국어 (Korean)' },
  { code: 'es', label: 'Español (Spanish)', full: true },
  { code: 'it', label: 'Italiano (Italian)' },
  { code: 'ja', label: '日本語 (Japanese)' },
  { code: 'fr', label: 'Français (French)', full: true },
  { code: 'de', label: 'Deutsch (German)' },
  { code: 'ru', label: 'Русский (Russian)' },
  { code: 'pt', label: 'Português (Portuguese)' },
  { code: 'ar', label: 'العربية (Arabic)' },
  { code: 'nl', label: 'Nederlands (Dutch)' },
  { code: 'bn', label: 'বাংলা (Bengali)' },
  { code: 'ta', label: 'தமிழ் (Tamil)' },
  { code: 'te', label: 'తెలుగు (Telugu)' },
  { code: 'mr', label: 'मराठी (Marathi)' },
  { code: 'gu', label: 'ગુજરાતી (Gujarati)' },
  { code: 'pa', label: 'ਪੰਜਾਬੀ (Punjabi)' },
  { code: 'ur', label: 'اردو (Urdu)' },
  { code: 'id', label: 'Bahasa Indonesia' },
  { code: 'vi', label: 'Tiếng Việt (Vietnamese)' },
  { code: 'tr', label: 'Türkçe (Turkish)' },
];
