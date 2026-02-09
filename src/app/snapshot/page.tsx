"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

type BuyerType = "first_time_buyer" | "remortgage" | "home_mover";

type SnapshotSummary = {
  headline: string;
  disclaimer: string;
  inputs: Record<string, string | number>;
  keyFigures: Record<string, string>;
  howLendersTypicallyAssess: string[];
  nextSteps: string[];
};

const INPUT_LABELS: Record<string, string> = {
  firstName: "First name",
  mobile: "Mobile",
  buyerType: "Buyer type",
  propertyPrice: "Property price",
  deposit: "Deposit",
  termYears: "Term (years)",
  illustrativeRate: "Illustrative rate",
  annualIncome: "Annual income",
  monthlyCommitments: "Monthly commitments",
};

const FIGURE_LABELS: Record<string, string> = {
  loan: "Estimated loan",
  ltv: "LTV",
  monthlyPaymentEstimate: "Estimated monthly payment",
  totalInterestEstimate: "Estimated total interest",
  incomeMultipleIdea: "Illustrative income multiple (x4.5)",
};

function humaniseKey(key: string) {
  const spaced = key.replace(/([a-z])([A-Z])/g, "$1 $2");
  return spaced.charAt(0).toUpperCase() + spaced.slice(1);
}

function labelFor(key: string, map: Record<string, string>) {
  return map[key] || humaniseKey(key);
}

export default function SnapshotPage() {
  const [step, setStep] = useState<number>(1);

  const [buyerType, setBuyerType] = useState<BuyerType>("first_time_buyer");
  const [firstName, setFirstName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [mobile, setMobile] = useState<string>("");

  const [propertyPrice, setPropertyPrice] = useState<string>("");
  const [deposit, setDeposit] = useState<string>("");

  const [annualIncome, setAnnualIncome] = useState<string>("");
  const [monthlyCommitments, setMonthlyCommitments] = useState<string>("");

  const [termYears, setTermYears] = useState<string>("25");
  const [illustrativeRate, setIllustrativeRate] = useState<string>("5");

  const [sendEmailCopy, setSendEmailCopy] = useState<boolean>(true);
  const [brokerIntroOptIn, setBrokerIntroOptIn] = useState<boolean>(false);

  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const [summary, setSummary] = useState<SnapshotSummary | null>(null);

  const progress = useMemo(() => (step / 3) * 100, [step]);

  const cleanFirstName = useMemo(() => firstName.trim(), [firstName]);
  const cleanEmail = useMemo(() => email.trim(), [email]);
  const cleanMobile = useMemo(() => mobile.trim(), [mobile]);

  async function submit() {
    setLoading(true);
    setError("");
    setSummary(null);

    try {
      const res = await fetch("/api/snapshot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          buyerType,
          firstName: cleanFirstName || undefined, // optional
          email: cleanEmail,
          mobile: mobile.trim() || undefined,


          propertyPrice: Number(propertyPrice.replace(/,/g, "")),
          deposit: Number(deposit.replace(/,/g, "")),
          annualIncome: Number(annualIncome.replace(/,/g, "")),
          monthlyCommitments: Number(monthlyCommitments.replace(/,/g, "")),
          termYears: Number(termYears),
          illustrativeRate: Number(illustrativeRate),

          sendEmailCopy,
          brokerIntroOptIn,
        }),
      });

      const data = await res.json();
      if (!data.ok) {
        setError(data.error || "Something went wrong.");
        return;
      }
      setSummary(data.summary as SnapshotSummary);
    } catch {
      setError("Could not submit. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-emerald-900">
          Free mortgage snapshot
        </h1>
        <p className="mt-2 text-slate-700">
          Educational guidance only - not advice. No credit checks. No obligation.
        </p>
      </div>

      {/* Progress */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4">
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium text-slate-800">Step {step} of 3</span>
          <span className="text-slate-600">Buyer type is question 1</span>
        </div>
        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100">
          <div className="h-2 bg-emerald-600" style={{ width: `${progress}%` }} />
        </div>
      </div>

      {/* Form */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        {step === 1 && (
          <div className="space-y-5">
            <div>
              <div className="text-sm font-semibold text-emerald-800">
                Question 1
              </div>
              <h2 className="mt-1 text-lg font-semibold text-slate-900">
                What are you doing?
              </h2>
              <p className="mt-1 text-sm text-slate-700">
                This helps tailor the educational summary. No lender or product recommendations.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {[
                { v: "first_time_buyer", label: "First-time buyer" },
                { v: "home_mover", label: "Moving home" },
                { v: "remortgage", label: "Remortgage" },
              ].map((o) => (
                <button
                  key={o.v}
                  type="button"
                  onClick={() => setBuyerType(o.v as BuyerType)}
                  className={
                    buyerType === (o.v as BuyerType)
                      ? "rounded-xl border border-emerald-300 bg-emerald-50 p-4 text-left"
                      : "rounded-xl border border-slate-200 bg-white p-4 text-left hover:bg-slate-50"
                  }
                >
                  <div className="text-sm font-semibold text-slate-900">
                    {o.label}
                  </div>
                </button>
              ))}
            </div>

            <label className="block">
              <span className="text-sm font-medium text-slate-800">
                First name (optional)
              </span>
              <input
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-900 outline-none placeholder:text-slate-400 focus:border-emerald-400"
                placeholder="e.g. Martin"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                autoComplete="given-name"
              />
            </label>

            <label className="block">
              <span className="text-sm font-medium text-slate-800">
                Email (to send your snapshot)
              </span>
              <input
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-900 outline-none placeholder:text-slate-400 focus:border-emerald-400"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
              />
            </label>

            <label className="block">
              <span className="text-sm font-medium text-slate-800">
                Mobile (optional)
              </span>
              <input
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-900 outline-none placeholder:text-slate-400 focus:border-emerald-400"
                placeholder="e.g. 07..."
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                inputMode="tel"
                autoComplete="tel"
              />
              <span className="mt-1 block text-xs text-slate-600">
                Optional — only used if you request a broker introduction.
              </span>
            </label>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setStep(2)}
                disabled={!cleanEmail}
                className="rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-emerald-700 disabled:opacity-60"
                title={!cleanEmail ? "Please enter your email to continue" : undefined}
              >
                Next
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-5">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                Property and deposit
              </h2>
              <p className="mt-1 text-sm text-slate-700">
                Use numbers only (e.g., 300000). Educational estimate only.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="text-sm font-medium text-slate-800">
                  Property price
                </span>
                <input
                  inputMode="numeric"
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-900 outline-none placeholder:text-slate-400 focus:border-emerald-400"
                  placeholder="e.g. 300000"
                  value={propertyPrice}
                  onChange={(e) => setPropertyPrice(e.target.value)}
                />
              </label>

              <label className="block">
                <span className="text-sm font-medium text-slate-800">Deposit</span>
                <input
                  inputMode="numeric"
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-900 outline-none placeholder:text-slate-400 focus:border-emerald-400"
                  placeholder="e.g. 30000"
                  value={deposit}
                  onChange={(e) => setDeposit(e.target.value)}
                />
              </label>
            </div>

            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-900 hover:bg-slate-50"
              >
                Back
              </button>

              <button
                type="button"
                onClick={() => setStep(3)}
                className="rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-emerald-700"
              >
                Next
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-5">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                Income and estimates
              </h2>
              <p className="mt-1 text-sm text-slate-700">
                These inputs create an educational summary only. No eligibility decision.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="text-sm font-medium text-slate-800">
                  Annual gross income
                </span>
                <input
                  inputMode="numeric"
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-900 outline-none placeholder:text-slate-400 focus:border-emerald-400"
                  placeholder="e.g. 60000"
                  value={annualIncome}
                  onChange={(e) => setAnnualIncome(e.target.value)}
                />
              </label>

              <label className="block">
                <span className="text-sm font-medium text-slate-800">
                  Monthly committed outgoings
                </span>
                <input
                  inputMode="numeric"
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-900 outline-none placeholder:text-slate-400 focus:border-emerald-400"
                  placeholder="e.g. 500"
                  value={monthlyCommitments}
                  onChange={(e) => setMonthlyCommitments(e.target.value)}
                />
              </label>

              <label className="block">
                <span className="text-sm font-medium text-slate-800">Term (years)</span>
                <input
                  inputMode="numeric"
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-900 outline-none placeholder:text-slate-400 focus:border-emerald-400"
                  placeholder="e.g. 25"
                  value={termYears}
                  onChange={(e) => setTermYears(e.target.value)}
                />
              </label>

              <label className="block">
                <span className="text-sm font-medium text-slate-800">
                  Illustrative rate (%)
                </span>
                <input
                  inputMode="decimal"
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-900 outline-none placeholder:text-slate-400 focus:border-emerald-400"
                  placeholder="e.g. 5"
                  value={illustrativeRate}
                  onChange={(e) => setIllustrativeRate(e.target.value)}
                />
              </label>
            </div>

            <div className="rounded-xl border border-slate-200 bg-emerald-50 p-4">
              <div className="text-sm font-semibold text-emerald-900">
                Consent and optional broker introduction
              </div>

              <label className="mt-3 flex items-start gap-3 text-sm text-slate-800">
                <input
                  type="checkbox"
                  className="mt-1"
                  checked={sendEmailCopy}
                  onChange={(e) => setSendEmailCopy(e.target.checked)}
                />
                <span>Email me a copy of my snapshot.</span>
              </label>

              <label className="mt-3 flex items-start gap-3 text-sm text-slate-800">
                <input
                  type="checkbox"
                  className="mt-1"
                  checked={brokerIntroOptIn}
                  onChange={(e) => setBrokerIntroOptIn(e.target.checked)}
                />
                <span>
                  I would like a broker introduction (manual handoff). MortgagePath may receive a commission if I proceed.
                </span>
              </label>

              <p className="mt-3 text-xs text-slate-700">
                Educational guidance only. No lender or product recommendations. No eligibility decisions.
              </p>
            </div>

            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-900 hover:bg-slate-50"
              >
                Back
              </button>

              <button
                type="button"
                onClick={submit}
                disabled={loading}
                className="rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-emerald-700 disabled:opacity-60"
              >
                {loading ? "Creating snapshot..." : "Get snapshot"}
              </button>
            </div>

            {error ? <p className="text-sm font-medium text-red-600">{error}</p> : null}
          </div>
        )}
      </section>

      {/* Output */}
      {summary ? (
        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          {cleanFirstName ? (
            <p className="text-sm font-semibold text-emerald-800">
              Hi {cleanFirstName},
            </p>
          ) : null}

          <h2 className="mt-1 text-lg font-semibold text-emerald-900">
            {summary.headline}
          </h2>
          <p className="mt-2 text-sm text-slate-700">{summary.disclaimer}</p>

          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            <div className="rounded-xl border border-slate-200 p-4">
              <div className="text-sm font-semibold text-emerald-900">Your inputs</div>
              <ul className="mt-3 space-y-2 text-sm">
                {cleanFirstName ? (
                  <li className="text-slate-900">
                    <span className="font-semibold text-emerald-800">
                      {labelFor("firstName", INPUT_LABELS)}:
                    </span>{" "}
                    <span className="text-slate-900">{cleanFirstName}</span>
                  </li>
                ) : null}

                {cleanMobile ? (
                  <li className="text-slate-900">
                    <span className="font-semibold text-emerald-800">
                      {labelFor("mobile", INPUT_LABELS)}:
                    </span>{" "}
                    <span className="text-slate-900">{cleanMobile}</span>
                  </li>
                ) : null}

                {Object.entries(summary.inputs).map(([k, v]) => (
                  <li key={k} className="text-slate-900">
                    <span className="font-semibold text-emerald-800">
                      {labelFor(k, INPUT_LABELS)}:
                    </span>{" "}
                    <span className="text-slate-900">{String(v)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-slate-200 p-4">
              <div className="text-sm font-semibold text-emerald-900">Key figures</div>
              <ul className="mt-3 space-y-2 text-sm">
                {Object.entries(summary.keyFigures).map(([k, v]) => (
                  <li key={k} className="text-slate-900">
                    <span className="font-semibold text-emerald-800">
                      {labelFor(k, FIGURE_LABELS)}:
                    </span>{" "}
                    <span className="text-slate-900">{v}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            <div className="rounded-xl border border-slate-200 p-4">
              <div className="text-sm font-semibold text-emerald-900">
                How lenders typically assess (educational)
              </div>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-slate-800">
                {summary.howLendersTypicallyAssess.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-slate-200 p-4">
              <div className="text-sm font-semibold text-emerald-900">Next steps</div>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-slate-800">
                {summary.nextSteps.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/calculator"
              className="rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-900 hover:bg-slate-50"
            >
              Explore the calculator
            </Link>
            <button
              type="button"
              onClick={() => {
                setSummary(null);
                setStep(1);
              }}
              className="rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-emerald-700"
            >
              Start again
            </button>
          </div>
        </section>
      ) : null}
    </div>
  );
}
