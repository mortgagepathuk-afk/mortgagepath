/* ==========================================================================
   MortgagePath — single source of truth for marketing & educational copy.
   --------------------------------------------------------------------------
   Edit copy HERE. Both the React components AND the build-time prerender
   script (scripts/prerender.js) import from this file. Do not duplicate
   copy in component JSX — render from this module.

   Sections:
     - SHARED      : brand, nav, footer, compliance statement, banner
     - PAGES       : per-route meta (title/description/h1/intro)
     - FAQS        : FAQ items
     - LEGAL       : privacy / cookies / terms content
     - FTB_SECTIONS: First-Time Buyer Guide body (15 sections)
     - REMO_SECTIONS: Remortgage Guide body (8 sections)
   ========================================================================== */

const BASE_URL = "https://mortgagepath.uk";

const SHARED = {
  brand: "MortgagePath",
  baseUrl: BASE_URL,
  educationalBanner:
    "Educational information only — MortgagePath is not a broker, lender or regulated mortgage adviser.",
  complianceStatement:
    "MortgagePath provides general educational information only. It is not mortgage advice, financial advice, a mortgage broker, lender or comparison service. We do not recommend specific lenders, products or rates. If you choose to be introduced to a broker, we may receive a commission.",
  commission:
    "MortgagePath may receive a commission or referral fee if you choose to be introduced to a broker or partner. This does not affect the information provided.",
  nav: [
    { to: "/", label: "Home" },
    { to: "/calculator", label: "Calculator" },
    { to: "/snapshot", label: "Snapshot" },
    { to: "/first-time-buyer-guide", label: "First-Time Buyer" },
    { to: "/remortgage-guide", label: "Remortgage" },
    { to: "/faqs", label: "FAQs" },
    { to: "/contact", label: "Contact" },
  ],
  footerLegal: [
    { to: "/privacy", label: "Privacy Policy" },
    { to: "/cookies", label: "Cookie Policy" },
    { to: "/terms", label: "Terms of Use" },
    { to: "/contact", label: "Contact" },
  ],
};

const PAGES = {
  "/": {
    title: "MortgagePath | Free UK Mortgage Snapshot & Educational Guidance",
    description:
      "Understand how UK mortgages are typically assessed with MortgagePath's free educational snapshot and calculator. No credit check, no obligation and no regulated advice.",
    h1: "Understand UK mortgages — before you speak to an adviser",
    intro:
      "Clear, educational guidance to help you understand how mortgages are typically assessed — with no pressure and no obligation.",
    sections: [
      { h2: "Free Mortgage Snapshot", body: "Answer a few simple questions and get a clear educational summary of how your mortgage position may be viewed. No credit checks. Email a copy to yourself." },
      { h2: "UK Mortgage Calculator", body: "Estimate your monthly repayments, total interest, loan-to-value and the impact of overpayments. Figures are educational estimates only — not a mortgage offer." },
      { h2: "How MortgagePath works", body: "Three simple steps: tell us your situation, get a clear snapshot of your key figures, then choose your next step — guide, calculator or optional broker introduction." },
      {
        h2: "Built around real UK mortgage questions",
        body: "Plain-English answers to the questions buyers actually ask.",
        bullets: [
          "How much could I borrow? Most UK lenders use income multiples between roughly 4× and 4.75×, adjusted for commitments.",
          "How much deposit do I need? 5% is the typical entry point; 10–15% usually opens more competitive products.",
          "How do lenders assess income? Salary, regular bonuses, self-employed profits, and benefits all factor in — with documentation.",
          "What affects affordability? Credit commitments, dependants, monthly outgoings and stress-tested rates all play a part.",
          "Should I remortgage now? It depends on your current product end date, equity, and any early repayment charges.",
          "What happens after an AIP? Agreement in Principle is an indication, not a final offer. The full underwriting comes later.",
        ],
      },
    ],
  },
  "/calculator": {
    title: "UK Mortgage Calculator with Overpayment | MortgagePath",
    description:
      "Free UK mortgage repayment calculator. Estimate monthly repayments, total interest, loan-to-value and the impact of regular overpayments. Figures are educational estimates only — not a mortgage offer.",
    h1: "Estimate your monthly mortgage payments",
    intro:
      "Enter your property price, deposit and rate to see indicative monthly repayments, total interest over the term and how a regular monthly overpayment could help you clear the mortgage sooner. Use the sliders or type values directly. Figures are estimates only and do not represent a mortgage offer.",
  },
  "/snapshot": {
    title: "Free Mortgage Snapshot — your key UK mortgage figures | MortgagePath",
    description:
      "Get a free, educational Mortgage Snapshot in under 2 minutes. See your estimated loan, monthly repayment and loan-to-value with plain-English commentary. No credit check, no obligation.",
    h1: "Your educational Mortgage Snapshot — in under 2 minutes",
    intro:
      "Answer a few simple questions about your property, deposit, income and commitments. We'll show you the key figures lenders would typically look at — estimated loan amount, monthly repayment, loan-to-value — plus plain-English commentary on affordability. No credit checks. No obligation. A copy is emailed to you, and you can optionally opt in to a broker introduction.",
  },
  "/first-time-buyer-guide": {
    title: "First-Time Buyer Guide — the UK home buying process explained | MortgagePath",
    description:
      "The complete UK home buying journey for first-time buyers. Deposits, AIP, affordability, conveyancing, RICS surveys (Level 1, 2, 3), Stamp Duty, exchange and completion — in plain English.",
    h1: "The UK home buying process — a first-time buyer's complete guide",
    intro:
      "A plain-English walkthrough of how buying a home in the UK actually works — from getting your finances ready through to picking up the keys. Use it to feel informed before any conversation with a broker, lender or solicitor.",
  },
  "/remortgage-guide": {
    title: "UK Remortgage Guide — when to start & what to expect | MortgagePath",
    description:
      "Plain-English UK remortgage guide. Product transfer vs full remortgage, LTV and equity, affordability checks, early repayment charges, valuation and legal work. Educational only.",
    h1: "Remortgage Guide",
    intro:
      "When to start, how product transfers compare to full remortgages, and how to time things around your current deal.",
  },
  "/faqs": {
    title: "Mortgage FAQs — plain-English answers | MortgagePath",
    description:
      "Clear, calm answers to common UK mortgage questions. Is MortgagePath a broker? Does it affect my credit score? Is the Snapshot free? Educational only — not regulated advice.",
    h1: "Frequently asked questions",
    intro: "Clear, calm answers — written in plain English.",
  },
  "/contact": {
    title: "Contact MortgagePath",
    description:
      "Get in touch with MortgagePath. For questions about your mortgage options, use the free Mortgage Snapshot or speak to a qualified adviser. We cannot provide regulated mortgage advice.",
    h1: "Get in touch",
    intro:
      "For questions about your mortgage options, please use the Mortgage Snapshot or speak to a qualified mortgage adviser. MortgagePath cannot provide regulated mortgage advice.",
  },
  "/privacy": { title: "Privacy Policy | MortgagePath", description: "How MortgagePath collects, stores and uses your data. Educational guidance only — not regulated advice.", h1: "Privacy Policy", intro: "This Privacy Policy explains what data MortgagePath collects, how we use it, and your rights." },
  "/cookies": { title: "Cookie Policy | MortgagePath", description: "How MortgagePath uses cookies. Strictly-necessary cookies and optional analytics with consent.", h1: "Cookie Policy", intro: "MortgagePath uses a small number of strictly-necessary cookies to keep the site working. Optional analytics cookies (Google Analytics 4) only load after you accept them." },
  "/terms": { title: "Terms of Use | MortgagePath", description: "Terms of use for MortgagePath. Educational information only — not regulated mortgage advice, not a recommendation, no guarantees.", h1: "Terms of Use", intro: "By using MortgagePath you agree to these terms. MortgagePath provides educational information only." },
};

const FAQS = [
  { q: "Is MortgagePath a broker?", a: "No. MortgagePath is an educational website. We are not a broker, lender, comparison site, or regulated advice service. If you'd like advice, you can opt in to be introduced to a qualified broker." },
  { q: "Does using MortgagePath affect my credit score?", a: "No. We don't perform credit checks. Our Snapshot and calculator use only what you tell us — there is no impact on your credit file." },
  { q: "Is the Snapshot regulated mortgage advice?", a: "No. The Snapshot is an educational summary of the kinds of figures lenders typically look at. It is not a recommendation, an offer, or regulated advice." },
  { q: "Do you receive commission?", a: "We may receive a commission or referral fee if you choose to be introduced to a broker or partner. This is clearly disclosed throughout the site and does not affect the educational information we provide." },
  { q: "Can you guarantee mortgage approval?", a: "No. Nobody can. Lending decisions sit with the lender after full underwriting. We help you understand the landscape — not promise outcomes." },
  { q: "Is the Snapshot free?", a: "Yes. The Snapshot, calculator and guides are all free to use." },
  { q: "What data do you store?", a: "We store the figures you enter, your email, your consent choices and your broker opt-in. See our Privacy Policy for details." },
  { q: "How do you use my email?", a: "We email your Snapshot results to you. If you opt in to broker introduction, your details may also be passed to a partner so they can contact you." },
];

const LEGAL = {
  privacy: {
    h: "Privacy Policy",
    intro: "This Privacy Policy explains what data MortgagePath collects, how we use it, and your rights. MortgagePath provides educational information only and is not a regulated mortgage adviser.",
    sections: [
      { h: "What we collect", b: "Snapshot inputs (property value, deposit, income figures, commitments, dependants, notes), your email address, your consent choices, and optional broker-introduction preference. We also log basic, non-identifying analytics events to improve the site." },
      { h: "How we use it", b: "To generate and email your Snapshot, to remember your preferences, to improve content and accuracy, and (only if you opt in) to introduce you to a regulated mortgage broker or partner." },
      { h: "Where we store it", b: "Snapshot submissions are stored securely in our database. We may export summary records to internal spreadsheets or partner systems where you have opted in." },
      { h: "Email", b: "We send Snapshot results by email via a transactional email provider. We do not sell or rent your email address." },
      { h: "Affiliate links", b: "Some links to partners (e.g. conveyancers, surveyors, Lifetime ISA providers, energy suppliers) are affiliate links. We may earn a small commission at no extra cost to you." },
      { h: "Your rights", b: "You can request access, correction or deletion of your data at any time by contacting us via the Contact page." },
    ],
  },
  cookies: {
    h: "Cookie Policy",
    intro: "MortgagePath uses a small number of strictly-necessary cookies to keep the site working. Optional analytics cookies (Google Analytics 4) only load after you accept them.",
    sections: [
      { h: "Strictly necessary", b: "These keep the site functioning — for example, remembering your form progress and your cookie preferences. They cannot be turned off." },
      { h: "Analytics (Google Analytics 4)", b: "If you accept, we load Google Analytics 4 (measurement ID G-WGWT44HQSP) to understand aggregated, anonymised usage of MortgagePath. IP anonymisation is enabled. No data is sent to Google before you accept. Google may set its own cookies (_ga, _ga_*) once analytics is enabled." },
      { h: "Changing your choice", b: "Your preference is stored locally in your browser. To change it, clear MortgagePath cookies/local storage in your browser settings — the consent banner will reappear on your next visit so you can choose again." },
      { h: "Opting out of Google Analytics", b: "You can also install Google's official Analytics Opt-out browser add-on at https://tools.google.com/dlpage/gaoptout to block Google Analytics on every site you visit." },
    ],
  },
  terms: {
    h: "Terms of Use",
    intro: "By using MortgagePath you agree to these terms. MortgagePath provides educational information only.",
    sections: [
      { h: "Educational only", b: "Nothing on MortgagePath constitutes regulated mortgage advice, a recommendation, an offer to lend, or an indication that any lender will lend." },
      { h: "No guarantees", b: "We do not guarantee approval, eligibility or specific outcomes. Always confirm figures and eligibility with a qualified adviser and the lender." },
      { h: "Commission disclosure", b: "MortgagePath may receive a commission or referral fee if you choose to be introduced to a broker or partner. This does not affect the educational information we provide." },
      { h: "Liability", b: "MortgagePath is not liable for decisions made on the basis of educational content provided on the site." },
      { h: "Changes", b: "We may update these terms from time to time. The latest version will always be posted on this page." },
    ],
  },
};

// Re-exported by FirstTimeBuyer.jsx — full source of truth.
const FTB_SECTIONS = require("./ftb-guide");
const REMO_SECTIONS = require("./remortgage-guide");

module.exports = { SHARED, PAGES, FAQS, LEGAL, FTB_SECTIONS, REMO_SECTIONS, BASE_URL };
