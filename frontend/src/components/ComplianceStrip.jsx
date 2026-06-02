import { ShieldCheck, BookOpenCheck, Scale } from "lucide-react";

const Row = ({ icon: Icon, h, b }) => (
  <div className="flex items-start gap-3">
    <span className="w-8 h-8 rounded-lg bg-[#0F766E]/10 text-[#0F766E] grid place-items-center shrink-0">
      <Icon className="w-4 h-4" />
    </span>
    <div>
      <div className="text-sm font-semibold text-[#0B1220] font-sora tracking-tight">{h}</div>
      <div className="text-[13px] text-[#475569] leading-relaxed">{b}</div>
    </div>
  </div>
);

const ComplianceStrip = ({ className = "" }) => (
  <div className={`rounded-2xl border border-[#DCE7E3] bg-white p-6 sm:p-7 ${className}`}>
    <div className="grid sm:grid-cols-3 gap-5">
      <Row
        icon={BookOpenCheck}
        h="Educational only"
        b="Plain-English explanations. We do not provide regulated mortgage advice or product recommendations."
      />
      <Row
        icon={Scale}
        h="No credit checks"
        b="Snapshots and calculators use only what you tell us. Nothing here affects your credit file."
      />
      <Row
        icon={ShieldCheck}
        h="Clear commission disclosure"
        b="If you choose a broker introduction, we may receive a referral fee. This is always disclosed."
      />
    </div>
  </div>
);

export default ComplianceStrip;
