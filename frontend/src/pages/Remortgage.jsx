import { Link } from "react-router-dom";
import { ArrowRight, RefreshCw } from "lucide-react";
import ComplianceStrip from "../components/ComplianceStrip";
import GuideMeta from "../components/GuideMeta";
import Seo from "../components/Seo";

const sections = [
  { id: "what", h: "What is remortgaging?", body: "Remortgaging means switching your existing mortgage to a new product — either with your current lender (a 'product transfer') or with a new lender (a full remortgage)." },
  { id: "when", h: "When should I start looking?", body: "Most homeowners begin reviewing options 4–6 months before their current deal ends. This avoids slipping onto the lender's Standard Variable Rate (SVR), which is usually more expensive." },
  { id: "transfer", h: "Product transfer vs remortgage", body: "A product transfer stays with your current lender — quicker, lighter paperwork, no legal fees, but a smaller pool of products. A remortgage to a new lender can unlock better rates but typically involves affordability checks, valuation and legal work." },
  { id: "ltv", h: "Loan-to-value and equity", body: "Lower LTV (more equity) typically opens more competitive products. Many lenders price in bands such as 60%, 75%, 85% and 90%." },
  { id: "afford", h: "Affordability checks", body: "Even with the same lender, a remortgage may include an affordability assessment based on income, commitments and stress-tested rates." },
  { id: "erc", h: "Early Repayment Charges (ERCs)", body: "Most fixed-rate deals carry ERCs if you redeem early. Always check your current product's ERC schedule before timing a switch." },
  { id: "legal", h: "Valuation and legal work", body: "A new-lender remortgage usually requires a valuation and conveyancing. Some lenders bundle these as 'free legal' products." },
  { id: "broker", h: "When speaking to a broker may help", body: "A regulated broker can compare product-transfer offers with the wider market, sense-check ERC timing, and help with paperwork." },
];

const Remortgage = () => (
  <div className="mp-container py-14">
    <Seo
      title="UK Remortgage Guide — when to start & what to expect"
      description="Plain-English UK remortgage guide. Product transfer vs full remortgage, LTV and equity, affordability checks, early repayment charges, valuation and legal work. Educational only."
      path="/remortgage-guide"
      type="article"
    />
    <div className="max-w-3xl">
      <div className="text-xs uppercase tracking-widest text-[#0F766E] flex items-center gap-2"><RefreshCw className="w-3.5 h-3.5" /> Educational guide</div>
      <h1 className="font-sora mt-3 text-4xl sm:text-5xl font-bold tracking-tight text-[#0B1220]">Remortgage Guide</h1>
      <p className="mt-4 text-[#475569] leading-relaxed">When to start, how product transfers compare to full remortgages, and how to time things around your current deal.</p>
      <GuideMeta lastReviewed="Feb 2026" readTime="8 min read" />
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
          </article>
        ))}
        <div className="grid sm:grid-cols-2 gap-4">
          <Link to="/snapshot" className="mp-card p-6 mp-card-hover" data-testid="remo-cta-snapshot">
            <div className="text-xs uppercase tracking-widest text-[#0F766E]">Next step</div>
            <div className="font-sora text-xl font-semibold mt-1">Start your remortgage snapshot</div>
            <div className="text-sm text-[#475569] mt-1 inline-flex items-center gap-1">See your equity and LTV <ArrowRight className="w-4 h-4" /></div>
          </Link>
          <Link to="/calculator" className="mp-card p-6 mp-card-hover" data-testid="remo-cta-calc">
            <div className="text-xs uppercase tracking-widest text-[#0F766E]">Or estimate</div>
            <div className="font-sora text-xl font-semibold mt-1">Estimate your repayments</div>
            <div className="text-sm text-[#475569] mt-1 inline-flex items-center gap-1">Try overpayments and term changes <ArrowRight className="w-4 h-4" /></div>
          </Link>
        </div>
        <ComplianceStrip />
      </div>
    </div>
  </div>
);

export default Remortgage;
