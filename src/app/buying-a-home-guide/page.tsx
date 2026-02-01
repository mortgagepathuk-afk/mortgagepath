import Link from "next/link";

const steps = [
  {
    title: "Deposit",
    body:
      "Work out what you can put down as a deposit and what you want to keep back for fees and moving costs.",
  },
  {
    title: "Affordability idea",
    body:
      "Use a calculator to explore what loan size and monthly payment might look like. This is educational only - lenders assess affordability differently.",
  },
  {
    title: "Get an Agreement in Principle (MIP/AIP)",
    body:
      "A mortgage in principle is an early indication from a lender. It can help when viewing homes and making offers.",
  },
  {
    title: "Find a home and make an offer",
    body:
      "Once your offer is accepted, the purchase process begins (solicitors/conveyancers, mortgage application, checks, and surveys).",
  },
  {
    title: "Back to an adviser for the full application",
    body:
      "A full mortgage application involves deeper checks, documents, and lender underwriting. An adviser can help present your case clearly.",
  },
  {
    title: "Conveyancer",
    body:
      "A conveyancer (or solicitor) handles the legal work: searches, contracts, and coordinating completion.",
    cta: {
      label: "Request conveyancer intro",
      href: "/snapshot",
    },
  },
  {
    title: "Valuation vs survey",
    body:
      "A lender valuation checks the property value for lending purposes. A survey is for you - to understand condition and risks.",
  },
  {
    title: "HomeBuyer vs Structural survey",
    body:
      "A HomeBuyer Report is common for standard properties. A Structural/Building Survey is more detailed and suited to older, unusual, or altered homes.",
    cta: {
      label: "Request surveyor intro",
      href: "/snapshot",
    },
  },
  {
    title: "Complete and enjoy",
    body:
      "Exchange contracts, complete the purchase, collect keys, and move in. Keep paperwork safe and plan your first-year budget.",
  },
];

export default function BuyingGuidePage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-emerald-900">
          Buying a home guide
        </h1>
        <p className="mt-2 text-slate-700">
          A simple step-by-step overview of the UK home buying journey. Educational guidance only.
        </p>
      </div>

      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <ol className="space-y-5">
          {steps.map((s, idx) => (
            <li key={s.title} className="rounded-xl border border-slate-200 p-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-xs font-semibold text-emerald-700">
                    Step {idx + 1}
                  </div>
                  <h2 className="mt-1 text-lg font-semibold text-slate-900">
                    {s.title}
                  </h2>
                  <p className="mt-2 text-sm text-slate-700">{s.body}</p>
                </div>

                {s.cta ? (
                  <Link
                    href={s.cta.href}
                    className="shrink-0 rounded-full bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700"
                  >
                    {s.cta.label}
                  </Link>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-emerald-50 p-6">
        <h2 className="text-lg font-semibold text-emerald-900">
          Want a clearer view before you speak to an adviser?
        </h2>
        <p className="mt-2 text-sm text-slate-700">
          You can run a free mortgage snapshot to get an educational summary on screen. If you opt in, you can also request a broker introduction later.
        </p>
        <div className="mt-4">
          <Link
            href="/snapshot"
            className="inline-flex items-center justify-center rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-emerald-700"
          >
            Start free mortgage check
          </Link>
        </div>
        <p className="mt-3 text-xs text-slate-700">
          Educational guidance only. No credit checks. No obligation. No lender or product recommendations.
        </p>
      </section>
    </div>
  );
}
