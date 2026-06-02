import { Info } from "lucide-react";

const ComplianceStrip = ({ className = "" }) => (
  <div className={`rounded-2xl border border-[#DCE7E3] bg-white p-5 sm:p-6 flex gap-4 ${className}`}>
    <Info className="w-5 h-5 shrink-0 text-[#0F766E] mt-0.5" />
    <p className="text-sm leading-relaxed text-[#475569]">
      <strong className="text-[#0B1220]">Educational only.</strong> MortgagePath provides educational guidance only.
      We do not give regulated mortgage advice, recommend mortgage products, or make lending decisions.
      If you choose to be introduced to a broker or partner, MortgagePath may receive a commission or referral fee.
    </p>
  </div>
);

export default ComplianceStrip;
