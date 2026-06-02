import { Link } from "react-router-dom";
import { ArrowRight, BookOpen } from "lucide-react";
import ComplianceStrip from "../components/ComplianceStrip";

const sections = [
  { id: "deposit", h: "How much deposit do I need?", body: "Most mainstream UK lenders accept deposits from 5% of the property price, though 10–15% typically opens up more competitive products. Help to Buy and Lifetime ISA schemes can support deposit-building." },
  { id: "aip", h: "Agreement in Principle (AIP) explained", body: "An AIP is a non-binding indication from a lender that they may be willing to lend a certain amount, subject to full underwriting. Estate agents and sellers often expect to see one before accepting an offer." },
  { id: "affordability", h: "How lenders assess affordability", body: "Lenders weigh income, credit commitments, dependants, household bills and stress-tested rates. Most use income multiples between 4× and 4.75× combined household income." },
  { id: "credit", h: "Credit checks and documents", body: "Expect to provide payslips (typically 3 months), bank statements (typically 3 months), proof of ID and address, and possibly tax records if self-employed (typically 2 years of SA302s)." },
  { id: "offer", h: "Making an offer", body: "Once you find a property, you make an offer through the estate agent. If accepted, you'll move toward a full mortgage application and instructing a conveyancer." },
  { id: "application", h: "The mortgage application", body: "Underwriters review your application against the lender's policy. They may request additional evidence — respond promptly to keep things moving." },
  { id: "valuation", h: "Valuation, survey and conveyancing", body: "The lender's valuation protects them; a homebuyer or building survey protects you. Your conveyancer handles searches, contracts and exchange.", affiliate: { id: "conveyancer", label: "Conveyancer partners coming soon" } },
  { id: "survey", h: "Choosing a survey level", body: "Level 1 (condition), Level 2 (homebuyer), Level 3 (building) — RICS-regulated surveyors offer all three, with Level 3 recommended for older or unusual homes.", affiliate: { id: "surveyor", label: "RICS surveyor partners coming soon" } },
  { id: "completion", h: "Completion day", body: "Funds transfer between solicitors, you collect keys, and the property is legally yours. Your first mortgage payment is usually due the following month." },
  { id: "energy", h: "Energy & running costs", body: "Don't forget the running costs — check the EPC, set up utilities and consider an energy supplier with strong service.", affiliate: { id: "energy", label: "Switch to Octopus Energy and you may get £50 credit", href: "https://share.octopus.energy/" } },
  { id: "how", h: "How MortgagePath can help", body: "We don't sell mortgages or give regulated advice. We help you arrive at a broker conversation already understanding the figures, the journey and the language." },
];

const FirstTimeBuyer = () => (
  <div className="mp-container py-14">
    <div className="max-w-3xl">
      <div className="text-xs uppercase tracking-widest text-[#0F766E] flex items-center gap-2"><BookOpen className="w-3.5 h-3.5" /> Educational guide</div>
      <h1 className="font-sora mt-3 text-4xl sm:text-5xl font-bold tracking-tight text-[#0B1220]">First-Time Buyer Mortgage Guide</h1>
      <p className="mt-4 text-[#475569] leading-relaxed">A clear, calm walkthrough of how UK first-time buyer mortgages typically work — from deposit to completion day.</p>
    </div>

    <div className="grid lg:grid-cols-4 gap-8 mt-10">
      <aside className="hidden lg:block lg:col-span-1">
        <div className="sticky top-24 mp-card p-5">
          <div className="text-xs uppercase tracking-widest text-[#0F766E] mb-3">On this page</div>
          <ul className="space-y-2 text-sm">
            {sections.map((s) => (
              <li key={s.id}><a href={`#${s.id}`} className="text-[#475569] hover:text-[#0F766E]">{s.h}</a></li>
            ))}
          </ul>
        </div>
      </aside>
      <div className="lg:col-span-3 space-y-7">
        {sections.map((s) => (
          <article key={s.id} id={s.id} className="mp-card p-6 sm:p-8 scroll-mt-24">
            <h2 className="font-sora text-2xl font-semibold text-[#0B1220]">{s.h}</h2>
            <p className="mt-3 text-[#475569] leading-relaxed">{s.body}</p>
            {s.affiliate && (
              <div className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#F7FAF9] border border-[#DCE7E3] px-4 py-2.5 text-sm">
                <span className="text-[#0B5F58]">Partner:</span>
                {s.affiliate.href ? (
                  <a href={s.affiliate.href} target="_blank" rel="noopener noreferrer" className="text-[#0F766E] font-medium hover:underline" data-testid={`affiliate-${s.affiliate.id}`}>{s.affiliate.label} →</a>
                ) : (
                  <span className="text-[#475569]" data-testid={`affiliate-${s.affiliate.id}`}>{s.affiliate.label}</span>
                )}
              </div>
            )}
          </article>
        ))}
        <div className="grid sm:grid-cols-2 gap-4">
          <Link to="/snapshot" className="mp-card p-6 mp-card-hover" data-testid="ftb-cta-snapshot">
            <div className="text-xs uppercase tracking-widest text-[#0F766E]">Next step</div>
            <div className="font-sora text-xl font-semibold mt-1">Start your free Mortgage Snapshot</div>
            <div className="text-sm text-[#475569] mt-1 inline-flex items-center gap-1">See the figures clearly <ArrowRight className="w-4 h-4" /></div>
          </Link>
          <Link to="/calculator" className="mp-card p-6 mp-card-hover" data-testid="ftb-cta-calc">
            <div className="text-xs uppercase tracking-widest text-[#0F766E]">Or estimate</div>
            <div className="font-sora text-xl font-semibold mt-1">Use the mortgage calculator</div>
            <div className="text-sm text-[#475569] mt-1 inline-flex items-center gap-1">Explore monthly repayments <ArrowRight className="w-4 h-4" /></div>
          </Link>
        </div>
        <ComplianceStrip />
      </div>
    </div>
  </div>
);

export default FirstTimeBuyer;
