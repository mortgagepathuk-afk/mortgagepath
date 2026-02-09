// src/app/buying-a-home-guide/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Buying a home guide | MortgagePath",
  description:
    "A clear, step-by-step UK home buying guide (educational). Includes conveyancer and survey guidance, plus optional quote links.",
};

type CTA = {
  label: string;
  href: string;
  variant?: "primary" | "secondary";
  note?: string;
};

type GuideStep = {
  id: string;
  title: string;
  subtitle?: string;
  bullets?: string[];
  body?: ReactNode;
  ctas?: CTA[];
};

function CtaButton({ cta }: { cta: CTA }) {
  const base =
    "inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-medium transition";
  const primary =
    "bg-emerald-600 text-white hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-300";
  const secondary =
    "border border-emerald-200 bg-white/70 text-emerald-900 hover:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-200";

  return (
    <div className="space-y-2">
      <Link
        href={cta.href}
        className={`${base} ${cta.variant === "secondary" ? secondary : primary}`}
      >
        {cta.label}
      </Link>
      {cta.note ? (
        <p className="text-xs text-slate-700">{cta.note}</p>
      ) : null}
    </div>
  );
}

function StepCard({ step }: { step: GuideStep }) {
  return (
    <section
      id={step.id}
      className="rounded-2xl border border-emerald-200/60 bg-emerald-50/80 p-6 shadow-sm backdrop-blur"
    >
      <h2 className="text-xl font-semibold text-emerald-950 sm:text-2xl">
        {step.title}
      </h2>

      {step.subtitle ? (
        <p className="mt-2 text-sm text-slate-800 sm:text-base">
          {step.subtitle}
        </p>
      ) : null}

      {step.body ? (
        <div className="mt-4 space-y-4">{step.body}</div>
      ) : step.bullets ? (
        <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-800">
          {step.bullets.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
      ) : null}

      {step.ctas?.length ? (
        <div className="mt-5 grid gap-3 sm:flex sm:flex-wrap sm:items-start">
          {step.ctas.map((cta) => (
            <CtaButton key={cta.href + cta.label} cta={cta} />
          ))}
        </div>
      ) : null}
    </section>
  );
}

export default function BuyingAHomeGuidePage() {
  const steps: GuideStep[] = [
    {
      id: "step-1",
      title: "1) Budget + deposit plan",
      subtitle:
        "Get clear on what you can realistically afford and what your deposit needs to cover.",
      bullets: [
        "Deposit: many buyers aim for 10%+, but options vary and depend on lender criteria.",
        "Also budget for costs: solicitor/conveyancer fees, searches, survey, removals, and potentially Stamp Duty (where applicable).",
        "Keep a simple buffer (many buyers use 1–3 months of expenses) to avoid feeling stretched after completion.",
        "If gifted deposit: note you’ll usually need a gifted deposit letter and evidence of source of funds.",
      ],
      ctas: [
        {
          label: "Try the calculator",
          href: "/calculator",
          variant: "secondary",
        },
      ],
    },
    {
      id: "step-2",
      title: "2) Get your paperwork ready",
      subtitle:
        "This helps avoid delays once you’re ready to apply (or if a broker/lender asks quickly).",
      bullets: [
        "ID: passport/driving licence + proof of address.",
        "Income: payslips (often 3 months), P60, or accounts/tax returns if self-employed (requirements vary).",
        "Bank statements: commonly 3 months (sometimes more) to show income and spending patterns.",
        "Deposit evidence: savings statements, ISA statements, gifted deposit evidence, or sale proceeds evidence.",
      ],
    },
    {
      id: "step-3",
      title: "3) Agreement in Principle (AIP) and your MortgagePath snapshot",
      subtitle:
        "An AIP can strengthen your offer, and an educational snapshot helps you sense-check your numbers first.",
      bullets: [
        "An Agreement in Principle (AIP) is an indicative check some lenders provide. It’s not a final mortgage offer.",
        "MortgagePath gives educational guidance only: no lender/product recommendations and no eligibility decisions.",
        "Before you commit to anything, it helps to explore payments at different rates/terms (markets move).",
      ],
      ctas: [
        {
          label: "Start free mortgage snapshot",
          href: "/snapshot",
          variant: "primary",
        },
        {
          label: "Explore the calculator",
          href: "/calculator",
          variant: "secondary",
        },
      ],
    },
    {
      id: "step-4",
      title: "4) Viewing and making an offer",
      subtitle:
        "Be practical: focus on condition, running costs, and anything that could be expensive to fix later.",
      bullets: [
        "Ask about: boiler age, electrics, roof condition, damp history, insulation/energy rating, and any known issues.",
        "Check the lease details if leasehold: length remaining, service charge, ground rent, planned works.",
        "When offering, agree what’s included (fixtures/fittings) and target dates (especially if there’s a chain).",
      ],
    },
    {
      id: "step-5",
      title: "5) Instruct a conveyancer (legal work)",
      subtitle:
        "Once your offer is accepted, a conveyancer/solicitor handles the legal process: searches, enquiries, contracts, and exchange/completion.",
      bullets: [
        "Choose early: delays often happen when legal work starts late.",
        "They’ll run searches (local authority, drainage, environmental) and raise enquiries based on the contract pack.",
        "If you’re in a chain, speed and communication matter — not just price.",
        "You’ll be asked for source of funds evidence (anti-money laundering checks).",
      ],
      ctas: [
        {
          label: "Get conveyancing quotes",
          href: "/out/conveyancer",
          variant: "primary",
          note:
            "Optional: If you request a quote via this link, MortgagePath may earn a commission. This helps keep MortgagePath free to use.",
        },
      ],
    },
    {
      id: "step-6",
      title: "6) Book a survey",
      subtitle:
        "Surveys can highlight risks before you’re legally committed. A lender valuation is not the same thing.",
      body: (
        <>
          <ul className="list-disc space-y-2 pl-5 text-slate-800">
            <li>
              A lender valuation is mainly for the lender’s benefit (to confirm
              the property is suitable security). It may not identify defects.
            </li>
            <li>
              A survey is for you. It can highlight risks, repairs, and
              potential costs — useful for negotiation or deciding whether to
              proceed.
            </li>
            <li>
              Book early so the report doesn’t delay your timeline (especially
              if you’re trying to exchange quickly).
            </li>
            <li>
              Survey choice depends on the property’s age, construction type,
              and your risk appetite — use the guide below.
            </li>
          </ul>

          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-5">
            <h3 className="text-base font-semibold text-emerald-950">
              Survey types (typical UK options)
            </h3>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-white/80 p-4">
                <h4 className="text-lg font-semibold text-slate-950">
                  <span className="font-bold text-emerald-900">Level 1</span>{" "}
                  <span className="text-slate-950">— Condition Report</span>
                </h4>
                <p className="mt-2 text-sm text-slate-700">
                  A basic overview that flags obvious issues, without detailed
                  repair advice.
                </p>
                <div className="mt-3 space-y-2 text-sm text-slate-800">
                  <p>
                    <span className="font-semibold text-emerald-900">
                      Best for:
                    </span>{" "}
                    newer homes that appear in good order.
                  </p>
                  <p>
                    <span className="font-semibold text-emerald-900">
                      Good to know:
                    </span>{" "}
                    limited detail — you may want Level 2 for more practical
                    guidance.
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white/80 p-4">
                <h4 className="text-lg font-semibold text-slate-950">
                  <span className="font-bold text-emerald-900">Level 2</span>{" "}
                  <span className="text-slate-950">— HomeBuyer Report</span>
                </h4>
                <p className="mt-2 text-sm text-slate-700">
                  The most common choice for standard homes. Highlights visible
                  problems and gives practical guidance.
                </p>
                <div className="mt-3 space-y-2 text-sm text-slate-800">
                  <p>
                    <span className="font-semibold text-emerald-900">
                      Best for:
                    </span>{" "}
                    conventional properties (often post-1900, standard
                    construction).
                  </p>
                  <p>
                    <span className="font-semibold text-emerald-900">
                      May include:
                    </span>{" "}
                    valuation and rebuild cost with some providers (varies).
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white/80 p-4">
                <h4 className="text-lg font-semibold text-slate-950">
                  <span className="font-bold text-emerald-900">Level 3</span>{" "}
                  <span className="text-slate-950">
                    — Building Survey (Full Survey)
                  </span>
                </h4>
                <p className="mt-2 text-sm text-slate-700">
                  The most detailed option, with deeper investigation and more
                  thorough repair commentary.
                </p>
                <div className="mt-3 space-y-2 text-sm text-slate-800">
                  <p>
                    <span className="font-semibold text-emerald-900">
                      Best for:
                    </span>{" "}
                    older homes, extended/altered properties, or non-standard
                    construction (e.g., timber frame, thatch).
                  </p>
                  <p>
                    <span className="font-semibold text-emerald-900">
                      Why choose it:
                    </span>{" "}
                    you want maximum detail and fewer surprises.
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white/80 p-4">
                <h4 className="text-lg font-semibold text-slate-950">
                  <span className="font-bold text-emerald-900">Specialist</span>{" "}
                  <span className="text-slate-950">
                    — Targeted reports (if needed)
                  </span>
                </h4>
                <p className="mt-2 text-sm text-slate-700">
                  If something specific is flagged, a targeted specialist report
                  can confirm severity and likely costs.
                </p>
                <div className="mt-3 space-y-2 text-sm text-slate-800">
                  <p>
                    <span className="font-semibold text-emerald-900">
                      Examples:
                    </span>{" "}
                    damp & timber, roofing, drainage, electrics, subsidence,
                    structural engineer.
                  </p>
                  <p>
                    <span className="font-semibold text-emerald-900">
                      Common outcome:
                    </span>{" "}
                    survey → specialist follow-up → renegotiate or proceed with
                    confidence.
                  </p>
                </div>
              </div>
            </div>

            <p className="mt-4 text-sm text-slate-800">
              <span className="font-semibold text-emerald-900">Tip:</span> If
              you’re unsure, <span className="font-semibold">Level 2</span> is
              the usual starting point for a standard home. Step up to{" "}
              <span className="font-semibold">Level 3</span> if the property is
              older, unusual, or you want deeper detail.
            </p>
          </div>
        </>
      ),
      ctas: [
        {
          label: "Get survey quotes",
          href: "/out/survey",
          variant: "primary",
          note:
            "Optional: If you request a quote via this link, MortgagePath may earn a commission. This helps keep MortgagePath free to use.",
        },
      ],
    },
    {
      id: "step-7",
      title: "7) Mortgage application + lender checks",
      subtitle:
        "If you apply, lenders typically assess affordability, your overall profile, and the property.",
      bullets: [
        "Expect requests for documents (income, bank statements, ID, deposit evidence).",
        "The lender will usually instruct a valuation. This is not the same as your own survey.",
        "If anything changes (job, spending, new credit), it can affect outcomes — keep things steady where possible.",
      ],
    },
    {
      id: "step-8",
      title: "8) Searches, enquiries, and mortgage offer",
      subtitle:
        "While the mortgage and legal work run in parallel, this is where delays commonly happen — stay organised.",
      bullets: [
        "Your conveyancer will review the contract pack and raise enquiries (e.g., boundaries, access, building regs).",
        "Search results can flag issues that need clarification (planning, flood risk, contaminated land).",
        "Once lender requirements are satisfied, a mortgage offer may be issued (timelines vary).",
      ],
    },
    {
      id: "step-9",
      title: "9) Exchange contracts",
      subtitle:
        "Exchange is the legal commitment point. Before exchange, you can usually still walk away (with costs incurred).",
      bullets: [
        "You’ll agree a completion date, confirm deposit arrangements, and sign contracts.",
        "Make sure buildings insurance is ready (commonly needed from exchange for buyers).",
        "Confirm what’s included in the sale (fixtures and fittings) and finalise removals.",
      ],
    },
    {
      id: "step-10",
      title: "10) Completion and moving day",
      subtitle:
        "Completion is when ownership transfers and you receive keys (usually via the estate agent).",
      bullets: [
        "Funds are transferred and the transaction completes once received.",
        "Your conveyancer registers the purchase with the Land Registry and handles any Stamp Duty filing (where applicable).",
        "Set up utilities, council tax, and keep copies of key documents for future remortgage/sale.",
      ],
      ctas: [
        {
          label: "Run another snapshot",
          href: "/snapshot",
          variant: "secondary",
        },
      ],
    },
  ];

  return (
    <div className="space-y-8">
      {/* Hero */}
      <section className="rounded-2xl border border-emerald-200/60 bg-emerald-50/80 p-8 shadow-sm backdrop-blur sm:p-10">
        <p className="text-sm font-semibold text-emerald-900">MortgagePath</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-emerald-950 sm:text-4xl">
          Buying a home guide (UK)
        </h1>
        <p className="mt-3 max-w-3xl text-base text-slate-800 sm:text-lg">
          A step-by-step overview of the UK buying journey — written as{" "}
          <span className="font-semibold text-emerald-950">educational guidance only</span>.
          We don’t recommend specific lenders or mortgage products, and nothing here is an eligibility decision.
        </p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Link
            href="/snapshot"
            className="inline-flex items-center justify-center rounded-full bg-emerald-600 px-6 py-3 text-base font-medium text-white hover:bg-emerald-700"
          >
            Start free mortgage snapshot
          </Link>
          <Link
            href="/calculator"
            className="inline-flex items-center justify-center rounded-full border border-emerald-200 bg-white/70 px-6 py-3 text-base font-medium text-emerald-950 hover:bg-white"
          >
            Open calculator
          </Link>
        </div>

        <p className="mt-4 text-sm text-slate-700">
          Educational guidance only. No credit checks. No obligation.
        </p>
      </section>

      {/* Quick navigation */}
      <section className="rounded-2xl border border-emerald-200/60 bg-emerald-50/70 p-6 backdrop-blur">
        <h2 className="text-lg font-semibold text-emerald-950">Jump to a step</h2>
        <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="rounded-xl border border-emerald-200 bg-white/70 px-4 py-3 text-sm font-medium text-emerald-950 hover:bg-white"
            >
              {s.title}
            </a>
          ))}
        </div>
      </section>

      {/* Steps */}
      <div className="grid gap-6">
        {steps.map((step) => (
          <StepCard key={step.id} step={step} />
        ))}
      </div>

      {/* Footer disclaimer */}
      <section className="rounded-2xl border border-emerald-200/60 bg-emerald-50/70 p-6 text-sm text-slate-800">
        <p className="font-semibold text-emerald-950">Important notes</p>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>
            This page is educational guidance only — not regulated mortgage advice,
            not a quote, and not a decision on eligibility.
          </li>
          <li>
            Optional quote links (conveyancing/surveys): if you request a quote via those links,
            MortgagePath may receive a commission. This helps keep MortgagePath free.
          </li>
          <li>
            Timelines, documents and checks vary by lender, property, and your circumstances.
            If something feels unclear, a regulated adviser or conveyancer can confirm specifics.
          </li>
        </ul>
      </section>
    </div>
  );
}
