"use client";

import { useMemo, useState } from "react";

function formatGBP(n: number) {
  return n.toLocaleString("en-GB", { style: "currency", currency: "GBP" });
}

function clamp(n: number, min: number, max: number) {
  return Math.min(Math.max(n, min), max);
}

export default function FullCalculator() {
  const [price, setPrice] = useState<string>("");
  const [deposit, setDeposit] = useState<string>("");
  const [termYears, setTermYears] = useState<string>("25");
  const [rate, setRate] = useState<string>("5");

  // Optional affordability-style field (educational only)
  const [grossIncome, setGrossIncome] = useState<string>("");

  const calc = useMemo(() => {
    const p = Number(price.replace(/,/g, ""));
    const d = Number(deposit.replace(/,/g, ""));
    const t = Number(termYears);
    const r = Number(rate);
    const income = Number(grossIncome.replace(/,/g, ""));

    if (!p || p <= 0) return null;

    const dep = d && d > 0 ? d : 0;
    const loan = Math.max(p - dep, 0);
    const ltv = p > 0 ? (loan / p) * 100 : 0;

    const monthlyRate = r > 0 ? r / 100 / 12 : 0;
    const nPayments = t > 0 ? t * 12 : 0;

    let monthly = 0;
    if (nPayments > 0 && loan > 0) {
      if (monthlyRate === 0) monthly = loan / nPayments;
      else monthly = (loan * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -nPayments));
    }

    const totalPaid = monthly * nPayments;
    const totalInterest = totalPaid - loan;

    // VERY simple illustrative "income multiple" idea (not advice)
    const illustrativeMaxLoan = income && income > 0 ? income * 4.5 : null;

    return {
      loan,
      ltv,
      monthly,
      totalPaid,
      totalInterest,
      illustrativeMaxLoan,
    };
  }, [price, deposit, termYears, rate, grossIncome]);

  const chart = useMemo(() => {
    if (!calc) return null;
    const principal = calc.loan;
    const interest = Math.max(calc.totalInterest, 0);
    const total = principal + interest || 1;

    const principalPct = clamp((principal / total) * 100, 0, 100);
    const interestPct = clamp((interest / total) * 100, 0, 100);

    return { principalPct, interestPct };
  }, [calc]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-emerald-500">
          UK mortgage calculator
        </h1>
        <p className="mt-2 text-slate-400">
          Educational estimates only - not advice, not a quote and not a decision on eligibility.
        </p>
      </div>

      {/* Inputs */}
      <section className="rounded-2xl border border-slate-200 bg-emerald-50 p-6">
        <h2 className="text-lg font-semibold text-emerald-900">
          Loan and payment inputs
        </h2>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <label className="block">
            <span className="text-sm font-medium text-slate-800">Property price</span>
            <input
              inputMode="numeric"
              placeholder="e.g. 300000"
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-900 outline-none placeholder:text-slate-400 focus:border-emerald-400"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
            />
          </label>

          <label className="block">
            <span className="text-sm font-medium text-slate-800">Deposit</span>
            <input
              inputMode="numeric"
              placeholder="e.g. 30000"
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-900 outline-none placeholder:text-slate-400 focus:border-emerald-400"
              value={deposit}
              onChange={(e) => setDeposit(e.target.value)}
            />
          </label>

          <label className="block">
            <span className="text-sm font-medium text-slate-800">Term (years)</span>
            <input
              inputMode="numeric"
              placeholder="e.g. 25"
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-900 outline-none placeholder:text-slate-400 focus:border-emerald-400"
              value={termYears}
              onChange={(e) => setTermYears(e.target.value)}
            />
          </label>

          <label className="block">
            <span className="text-sm font-medium text-slate-800">Rate (illustrative %)</span>
            <input
              inputMode="decimal"
              placeholder="e.g. 5"
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-900 outline-none placeholder:text-slate-400 focus:border-emerald-400"
              value={rate}
              onChange={(e) => setRate(e.target.value)}
            />
          </label>
        </div>

        <div className="mt-6 rounded-xl bg-emerald-50 p-4">
          <p className="text-sm text-slate-800">
            Tip: This tool does not fetch live rates. Enter a rate to explore "what if" scenarios.
          </p>
        </div>
      </section>

      {/* Optional affordability input */}
      <section className="rounded-2xl border border-slate-200 bg-emerald-50 p-6">
        <h2 className="text-lg font-semibold text-emerald-900">
          Optional affordability context (educational)
        </h2>
        <p className="mt-1 text-sm text-slate-700">
          This does not determine eligibility. It shows a simple illustrative idea only.
        </p>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="text-sm font-medium text-slate-800">Annual gross income</span>
            <input
              inputMode="numeric"
              placeholder="e.g. 60000"
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-900 outline-none placeholder:text-slate-400 focus:border-emerald-400"
              value={grossIncome}
              onChange={(e) => setGrossIncome(e.target.value)}
            />
          </label>
        </div>
      </section>

      {/* Results */}
      <section className="rounded-2xl border border-slate-200 bg-emerald-50 p-6">
        <h2 className="text-lg font-semibold text-emerald-900">Results</h2>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-slate-200 p-4">
            <div className="text-sm font-medium text-slate-800">Loan</div>
            <div className="mt-1 text-lg font-semibold text-emerald-900">
              {calc ? formatGBP(calc.loan) : "—"}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 p-4">
            <div className="text-sm font-medium text-slate-800">LTV</div>
            <div className="mt-1 text-lg font-semibold text-emerald-900">
              {calc ? `${calc.ltv.toFixed(0)}%` : "—"}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 p-4">
            <div className="text-sm font-medium text-slate-800">Monthly payment (est.)</div>
            <div className="mt-1 text-lg font-semibold text-emerald-900">
              {calc ? formatGBP(calc.monthly) : "—"}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 p-4">
            <div className="text-sm font-medium text-slate-800">Total paid over term</div>
            <div className="mt-1 text-lg font-semibold text-emerald-900">
              {calc ? formatGBP(calc.totalPaid) : "—"}
            </div>
          </div>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 p-4">
            <div className="text-sm font-medium text-slate-800">Total interest (est.)</div>
            <div className="mt-1 text-lg font-semibold text-emerald-900">
              {calc ? formatGBP(calc.totalInterest) : "—"}
            </div>
            <p className="mt-1 text-xs text-slate-700">
              Interest depends on the real rate, fees, product type and changes over time.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 p-4">
            <div className="text-sm font-medium text-slate-800">
              Illustrative max loan (income x 4.5)
            </div>
            <div className="mt-1 text-lg font-semibold text-emerald-900">
              {calc && calc.illustrativeMaxLoan !== null ? formatGBP(calc.illustrativeMaxLoan) : "—"}
            </div>
            <p className="mt-1 text-xs text-slate-700">
              A rule-of-thumb only. Real affordability varies by lender and circumstances.
            </p>
          </div>
        </div>

        {/* Simple chart */}
        <div className="mt-6 rounded-xl border border-slate-200 p-4">
          <div className="text-sm font-semibold text-emerald-900">
            Illustrative breakdown
          </div>
          <p className="mt-1 text-sm text-slate-700">
            Principal vs estimated interest over the full term (based on your inputs).
          </p>

          <div className="mt-4 h-4 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-4 bg-emerald-600"
              style={{ width: chart ? `${chart.principalPct}%` : "0%" }}
            />
          </div>

          <div className="mt-2 flex justify-between text-xs text-slate-700">
            <span>Principal</span>
            <span>Interest</span>
          </div>

          <div className="mt-2 grid gap-2 text-xs text-slate-700 sm:grid-cols-2">
            <div className="flex items-center gap-2">
              <span className="inline-block h-2 w-2 rounded-full bg-emerald-600" />
              Principal: {calc ? formatGBP(calc.loan) : "—"}
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-block h-2 w-2 rounded-full bg-teal-600" />
              Interest: {calc ? formatGBP(calc.totalInterest) : "—"}
            </div>
          </div>

          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-2 bg-teal-600"
              style={{ width: chart ? `${chart.interestPct}%` : "0%" }}
            />
          </div>
        </div>
      </section>

      <p className="text-xs text-slate-400">
        Educational guidance only. This calculator does not provide advice, quotes, or eligibility decisions.
        Always verify details with a qualified mortgage adviser.
      </p>
    </div>
  );
}
