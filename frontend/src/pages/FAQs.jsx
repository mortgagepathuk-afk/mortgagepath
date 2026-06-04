import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../components/ui/accordion";
import ComplianceStrip from "../components/ComplianceStrip";
import Seo from "../components/Seo";
import { FAQS as faqs, PAGES } from "../content/site";

const meta = PAGES["/faqs"];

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
        {faqs.map((f) => (
          <AccordionItem key={f.q} value={f.q} data-testid={`faq-item-${f.q}`}>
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
