/*
 * Rule-based assistant. It maps plain language to a service and hands the visitor to a lawyer.
 * It never gives legal advice. To use an LLM later, replace `detectIntent` with an API call
 * that returns the same shape: { service, lawyer, reply: {en, hi}, followUp? }.
 */
const INTENTS = [
  {
    service: 'Trademark', lawyer: { en: 'trademark lawyer', hi: 'ट्रेडमार्क वकील' },
    test: /(cop(y|ied)|fake|infring|counterfeit|selling.*(brand|name)|using my (brand|name|logo)|नकल)/i,
    reply: { en: 'That may be <b>trademark infringement</b>. Is your brand registered?', hi: 'यह <b>ट्रेडमार्क उल्लंघन</b> हो सकता है। क्या आपका ब्रांड पंजीकृत है?' },
    followUp: { en: ['Yes, registered', 'Not yet', 'Not sure'], hi: ['हाँ, पंजीकृत है', 'अभी नहीं', 'पता नहीं'] },
  },
  {
    service: 'Trademark', lawyer: { en: 'trademark attorney', hi: 'ट्रेडमार्क वकील' },
    test: /(trade ?mark|brand|logo|tagline|protect.*name|name of my|ट्रेडमार्क|ब्रांड)/i,
    reply: { en: 'That’s <b>trademark registration</b>.', hi: 'यह <b>ट्रेडमार्क पंजीकरण</b> है।' },
  },
  {
    service: 'Patent', lawyer: { en: 'patent attorney', hi: 'पेटेंट वकील' },
    test: /(patent|invent|device|technolog|पेटेंट|आविष्कार)/i,
    reply: { en: 'That sounds like a <b>patent</b> question — search, drafting and filing.', hi: 'यह <b>पेटेंट</b> से जुड़ा सवाल लगता है।' },
  },
  {
    service: 'Copyright / Design', lawyer: { en: 'copyright lawyer', hi: 'कॉपीराइट वकील' },
    test: /(copyright|software|song|music|book|film|artwork|design registration|कॉपीराइट)/i,
    reply: { en: 'That’s <b>copyright or design protection</b>.', hi: 'यह <b>कॉपीराइट या डिज़ाइन सुरक्षा</b> है।' },
  },
  {
    service: 'Certification (ISO / FSSAI / MSME)', lawyer: { en: 'registration specialist', hi: 'पंजीकरण विशेषज्ञ' },
    test: /(iso|fssai|msme|udyam|hallmark|\bisi\b|food licen|certificat)/i,
    reply: { en: 'That’s a <b>business certification</b> — we handle ISO, FSSAI, ISI, Hallmark and MSME registration.', hi: 'यह <b>व्यवसाय प्रमाणन</b> है — ISO, FSSAI, ISI, हॉलमार्क और MSME पंजीकरण।' },
  },
  {
    service: 'Family / property dispute', lawyer: { en: 'family law advocate', hi: 'पारिवारिक मामलों के वकील' },
    test: /(divorce|maintenance|custody|inheritance|will\b|family|ancestral|partition|तलाक|परिवार)/i,
    reply: { en: 'That sounds like a <b>family or property</b> matter.', hi: 'यह <b>पारिवारिक या संपत्ति</b> का मामला लगता है।' },
  },
  {
    service: 'E-commerce', lawyer: { en: 'e-commerce lawyer', hi: 'ई-कॉमर्स वकील' },
    test: /(e-?commerce|online store|marketplace|amazon|flipkart|website terms)/i,
    reply: { en: 'That’s <b>e-commerce compliance</b> — policies, seller agreements and consumer rules.', hi: 'यह <b>ई-कॉमर्स अनुपालन</b> है।' },
  },
  {
    service: 'Company / Corporate', lawyer: { en: 'corporate lawyer', hi: 'कॉर्पोरेट वकील' },
    test: /(company|start-?up|llp|incorporat|business setup|register.*business|compliance|कंपनी|व्यवसाय)/i,
    reply: { en: 'That’s <b>company registration</b> — we set up private limited companies, LLPs and start-ups.', hi: 'यह <b>कंपनी पंजीकरण</b> है।' },
  },
  {
    service: 'Contracts', lawyer: { en: 'contracts lawyer', hi: 'अनुबंध वकील' },
    test: /(contract|agreement|nda|vendor|lease|review my|अनुबंध|समझौता)/i,
    reply: { en: 'That’s <b>contract drafting or review</b>.', hi: 'यह <b>अनुबंध का मसौदा या समीक्षा</b> है।' },
  },
  {
    service: 'Property / RERA', lawyer: { en: 'property lawyer', hi: 'प्रॉपर्टी वकील' },
    test: /(builder|flat|possession|rera|property|apartment|real estate|बिल्डर|फ्लैट|प्रॉपर्टी)/i,
    reply: { en: 'That may be a <b>RERA / property</b> matter, such as delayed possession.', hi: 'यह <b>RERA / प्रॉपर्टी</b> का मामला हो सकता है।' },
  },
  {
    service: 'Litigation / dispute', lawyer: { en: 'litigation lawyer', hi: 'मुकदमेबाज़ी वकील' },
    test: /(court|case|dispute|legal notice|sue|summons|fir|arbitration|consumer|मुकदमा|कोर्ट|नोटिस)/i,
    reply: { en: 'That sounds like a <b>dispute</b>. A litigation lawyer should look at it.', hi: 'यह <b>विवाद</b> का मामला लगता है।' },
  },
];

export function detectIntent(text) {
  return INTENTS.find((i) => i.test.test(text)) || null;
}

export const wantsLawyer = (text) => /(lawyer|advocate|call me|talk to|speak to|वकील|कॉल)/i.test(text);

export const BOT_TEXT = {
  en: {
    offer: () => 'Would you like to preview the firm’s contact options?',
    handoff: 'This prototype can save a sample enquiry in this browser only. No one will be contacted. Please do not enter real personal or confidential details.',
    fallback: 'This prototype provides general topic information only. Please review the relevant service page; it does not provide legal advice.',
    form: () => 'Preview a demo enquiry',
    done: () => 'Demo enquiry saved in this browser only. It has not been sent to the firm.',
  },
  hi: {
    offer: () => 'क्या आप फर्म के संपर्क विकल्पों का पूर्वावलोकन करना चाहेंगे?',
    handoff: 'यह प्रोटोटाइप केवल इस ब्राउज़र में नमूना पूछताछ सहेज सकता है। किसी से संपर्क नहीं होगा। असली निजी या गोपनीय जानकारी न डालें।',
    fallback: 'यह प्रोटोटाइप केवल सामान्य विषय-संबंधी जानकारी देता है। संबंधित सेवा पृष्ठ देखें; यह कानूनी सलाह नहीं देता।',
    form: () => 'नमूना पूछताछ का पूर्वावलोकन',
    done: () => 'नमूना पूछताछ केवल इस ब्राउज़र में सहेजी गई है। इसे फर्म को नहीं भेजा गया।',
  },
};
