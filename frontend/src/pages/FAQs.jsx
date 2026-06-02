import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../components/ui/accordion";
import ComplianceStrip from "../components/ComplianceStrip";
import Seo from "../components/Seo";

const faqs = [
  { q: "Is MortgagePath a broker?", a: "No. MortgagePath is an educational website. We are not a broker, lender, comparison site, or regulated advice service. If you'd like advice, you can opt in to be introduced to a qualified broker." },
  { q: "Does using MortgagePath affect my credit score?", a: "No. We don't perform credit checks. Our Snapshot and calculator use only what you tell us — there is no impact on your credit file." },
  { q: "Is the Snapshot regulated mortgage advice?", a: "No. The Snapshot is an educational summary of the kinds of figures lenders typically look at. It is not a recommendation, an offer, or regulated advice." },
  { q: "Do you receive commission?", a: "We may receive a commission or referral fee if you choose to be introduced to a broker or partner. This is clearly disclosed throughout the site and does not affect the educational information we provide." },
  { q: "Can you guarantee mortgage approval?", a: "No. Nobody can. Lending decisions sit with the lender after full underwriting. We help you understand the landscape — not promise outcomes." },
  { q: "Is the Snapshot free?", a: "Yes. The Snapshot, calculator and guides are all free to use." },
  { q: "What data do you store?", a: "We store the figures you enter, your email, your consent choices and your broker opt-in. See our Privacy Policy for details." },
  { q: "How do you use my email?", a: "We email your Snapshot results to you. If you opt in to broker introduction, your details may also be passed to a partner so they can contact you." },
];

const FAQs = () => (
  <div className="mp-container py-14 max-w-3xl">
    <Seo
      title="Mortgage FAQs — plain-English answers"
      description="Clear, calm answers to common UK mortgage questions. Is MortgagePath a broker? Does it affect my credit score? Is the Snapshot free? Educational only — not regulated advice."
      path="/faqs"
    />
    <div className="text-xs uppercase tracking-widest text-[#0F766E]">FAQs</div>
    <h1 className="font-sora mt-3 text-4xl sm:text-5xl font-bold tracking-tight text-[#0B1220]">Frequently asked questions</h1>
    <p className="mt-4 text-[#475569]">Clear, calm answers — written in plain English.</p>

    <div className="mp-card p-2 sm:p-4 mt-10">
      <Accordion type="single" collapsible className="w-full">
        {faqs.map((f, i) => (
          <AccordionItem key={i} value={`item-${i}`} data-testid={`faq-item-${i}`}>
            <AccordionTrigger className="text-left font-sora text-base sm:text-lg text-[#0B1220] px-4">{f.q}</AccordionTrigger>
            <AccordionContent className="text-[#475569] leading-relaxed px-4 pb-4">{f.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>

    <div className="mt-8"><ComplianceStrip /></div>
  </div>
);

export default FAQs;
