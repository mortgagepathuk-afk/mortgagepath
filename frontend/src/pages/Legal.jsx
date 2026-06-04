import { useLocation } from "react-router-dom";
import ComplianceStrip from "../components/ComplianceStrip";
import Seo from "../components/Seo";

const content = {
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

const Legal = () => {
  const { pathname } = useLocation();
  const slug = pathname.replace(/^\/(legal\/)?/, "").replace(/\/$/, "") || "privacy";
  const c = content[slug] || content.privacy;
  const seoMap = {
    privacy: { title: "Privacy Policy", desc: "How MortgagePath collects, stores and uses your data. Educational guidance only — not regulated advice.", path: "/privacy" },
    cookies: { title: "Cookie Policy", desc: "How MortgagePath uses cookies. Strictly-necessary cookies and optional analytics with consent.", path: "/cookies" },
    terms: { title: "Terms of Use", desc: "Terms of use for MortgagePath. Educational information only — not regulated mortgage advice, not a recommendation, no guarantees.", path: "/terms" },
  };
  const seo = seoMap[slug] || seoMap.privacy;
  return (
    <div className="mp-container py-14 max-w-3xl">
      <Seo title={seo.title} description={seo.desc} path={seo.path} />
      <div className="text-xs uppercase tracking-widest text-[#0F766E]">Legal</div>
      <h1 className="font-sora mt-3 text-4xl sm:text-5xl font-bold tracking-tight text-[#0B1220]">{c.h}</h1>
      <p className="mt-4 text-[#475569] leading-relaxed">{c.intro}</p>
      <div className="mt-8 space-y-6">
        {c.sections.map((s) => (
          <div key={s.h} className="mp-card p-6">
            <h2 className="font-sora text-xl font-semibold text-[#0B1220]">{s.h}</h2>
            <p className="mt-2 text-[#475569] leading-relaxed">{s.b}</p>
          </div>
        ))}
      </div>
      <div className="mt-8"><ComplianceStrip /></div>
    </div>
  );
};

export default Legal;
