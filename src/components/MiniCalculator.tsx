"use client";

import { useMemo, useState } from "react";

function formatGBP(n: number) {
  return n.toLocaleString("en-GB", { style: "currency", currency: "GBP" });
}

export default function MiniCalculator() {
  const [price, setPrice] = useState<string>("");
  const [deposit, setDeposit] = useState<string>("");
  const [rate, setRate] = useState<string>("5");
  const [termYears, setTermYears] = useState<string>("25");

  const result = useMemo(() => {
    const p = Number(price.replace(/,/g, ""));
    const d = Number(deposit.replace(/,/g, ""));
    const r = Number(rate);
    const t = Number(termYears);

    if (!p || p <= 0) return null;

    const dep = d && d > 0 ? d : 0;
    const loan = Math.max(p - dep, 0);
    const ltv = p > 0 ? (loan / p) * 100 : 0;

    const monthlyRate = r > 0 ? r / 100 / 12 : 0;
    const nPayments = t > 0 ? t * 12 : 0;

    let monthly = 0;
    if (nPayments > 0 && loan > 0) {
      if (monthlyRate === 0) {
        monthly = loan / nPayments;
      } else {
        monthly =
          (loan * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -nPayments));
      }
    }

    return { loan, ltv, monthly };
  }, [price, deposit, rate, termYears]);

  return (
    <div className="mt-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <label className="block">
          <span className="text-sm text-slate-600">Property price</span>
          <input
            inputMode="numeric"
            placeholder="e.g. 300000"
            className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-900 outline-none focus:border-emerald-400"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
        </label>

        <label className="block">
          <span className="text-sm text-slate-600">Deposit</span>
          <input
            inputMode="numeric"
            placeholder="e.g. 30000"
            className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-900 outline-none focus:border-emerald-400"
            value={deposit}
            onChange={(e) => setDeposit(e.target.value)}
          />
        </label>

        <label className="block">
          <span className="text-sm text-slate-600">Rate (illustrative %)</span>
          <input
            inputMode="decimal"
            placeholder="e.g. 5"
            className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-900 outline-none focus:border-emerald-400"
            value={rate}
            onChange={(e) => setRate(e.target.value)}
          />
        </label>

        <label className="block">
          <span className="text-sm text-slate-600">Term (years)</span>
          <input
            inputMode="numeric"
            placeholder="e.g. 25"
            className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-900 outline-none focus:border-emerald-400"
            value={termYears}
            onChange={(e) => setTermYears(e.target.value)}
          />
        </label>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="text-sm text-slate-600">Estimated loan</div>
          <div className="mt-2 text-lg font-semibold text-slate-900">
            {result ? formatGBP(result.loan) : "—"}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="text-sm text-slate-600">LTV</div>
          <div className="mt-2 text-lg font-semibold text-slate-900">
            {result ? `${result.ltv.toFixed(0)}%` : "—"}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="text-sm text-slate-600">Monthly payment (estimate)</div>
          <div className="mt-2 text-lg font-semibold text-slate-900">
            {result ? formatGBP(result.monthly) : "—"}
          </div>
          <div className="mt-1 text-xs text-slate-500">
            Educational estimate only - not a quote or offer.
          </div>
        </div>
      </div>
    </div>
  );
}
