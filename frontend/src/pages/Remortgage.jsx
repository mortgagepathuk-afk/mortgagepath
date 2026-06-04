import { Link } from "react-router-dom";
import { ArrowRight, RefreshCw } from "lucide-react";
import ComplianceStrip from "../components/ComplianceStrip";
import GuideMeta from "../components/GuideMeta";
import Seo from "../components/Seo";
import { REMO_SECTIONS as sections } from "../content/site";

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
