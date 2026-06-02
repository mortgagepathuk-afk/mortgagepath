import { Link } from "react-router-dom";
import { ShieldCheck } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-[#DCE7E3] bg-white mt-24">
    <div className="mp-container py-14 grid gap-10 md:grid-cols-4">
      <div className="md:col-span-2">
        <div className="font-sora font-bold tracking-tight text-[#0F766E] text-2xl">
          Mortgage<span className="text-[#10B981]">Path</span>
        </div>
        <p className="mt-4 text-sm text-[#475569] max-w-md leading-relaxed">
          MortgagePath provides educational information only and does not provide regulated mortgage advice.
          We do not recommend specific lenders, products or rates.
        </p>
        <div className="mt-5 inline-flex items-center gap-2 text-xs text-[#0B5F58] bg-[#F7FAF9] border border-[#DCE7E3] rounded-full px-3 py-1.5">
          <ShieldCheck className="w-3.5 h-3.5" /> Educational guidance · No credit checks · No obligation
        </div>
      </div>
      <div>
        <div className="text-sm font-semibold text-[#0B1220] mb-3">Explore</div>
        <ul className="space-y-2 text-sm text-[#475569]">
          <li><Link to="/calculator" className="hover:text-[#0F766E]">Mortgage Calculator</Link></li>
          <li><Link to="/snapshot" className="hover:text-[#0F766E]">Mortgage Snapshot</Link></li>
          <li><Link to="/first-time-buyer-guide" className="hover:text-[#0F766E]">First-Time Buyer Guide</Link></li>
          <li><Link to="/remortgage-guide" className="hover:text-[#0F766E]">Remortgage Guide</Link></li>
          <li><Link to="/faqs" className="hover:text-[#0F766E]">FAQs</Link></li>
        </ul>
      </div>
      <div>
        <div className="text-sm font-semibold text-[#0B1220] mb-3">Legal</div>
        <ul className="space-y-2 text-sm text-[#475569]">
          <li><Link to="/privacy" className="hover:text-[#0F766E]">Privacy Policy</Link></li>
          <li><Link to="/cookies" className="hover:text-[#0F766E]">Cookie Policy</Link></li>
          <li><Link to="/terms" className="hover:text-[#0F766E]">Terms of Use</Link></li>
          <li><Link to="/contact" className="hover:text-[#0F766E]">Contact</Link></li>
        </ul>
      </div>
    </div>
    <div className="border-t border-[#DCE7E3]">
      <div className="mp-container py-5 text-xs text-[#475569] leading-relaxed">
        <strong className="text-[#0B1220]">Commission disclosure.</strong> MortgagePath may receive a commission
        or referral fee if you choose to be introduced to a broker or partner. This does not affect the
        information provided. © {new Date().getFullYear()} MortgagePath. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
