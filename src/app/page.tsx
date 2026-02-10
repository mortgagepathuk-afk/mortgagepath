import Link from "next/link";
import MiniCalculator from "../components/MiniCalculator";
import { ShieldCheck, Lock, Sparkle } from "../components/Icons";

export default function HomePage() {
  return (
    <div className="space-y-10">
      {/* HERO (locked copy) */}
      <section className="rounded-2xl bg-emerald-50 p-8 sm:p-12">
        <p className="text-sm font-semibold text-emerald-800">MortgagePath</p>

        <div className="max-w-3xl">
          <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Understand UK mortgages - before you speak to an adviser
          </h1>

          <p className="mt-4 text-base text-slate-700 sm:text-lg">
            Clear, free, educational guidance to help you understand how mortgages are
            typically assessed - with no pressure and no obligation.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/snapshot"
              className="inline-flex items-center justify-center rounded-full bg-emerald-600 px-6 py-3 text-base font-medium text-white hover:bg-emerald-700"
            >
              Start free mortgage check
            </Link>

            <Link
              href="/calculator"
              className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-6 py-3 text-base font-medium text-slate-900 hover:bg-slate-50"
            >
              Open calculator
            </Link>
          </div>

          <p className="mt-4 text-sm text-slate-600">
            Educational guidance only. No credit checks. No obligation.
          </p>
        </div>
      </section>

      {/* Trust bar (with icons) */}
      <section className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-emerald-50 p-4">
          <div className="flex items-center gap-2 text-sm font-medium text-slate-900">
            <ShieldCheck className="h-5 w-5 text-emerald-700" />
            No credit score impact
          </div>
          <div className="mt-1 text-sm text-slate-600">
            Educational check only - no hard searches.
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-emerald-50 p-4">
          <div className="flex items-center gap-2 text-sm font-medium text-slate-900">
            <Lock className="h-5 w-5 text-emerald-700" />
            Free and confidential
          </div>
          <div className="mt-1 text-sm text-slate-600">
            You control if you want a broker introduction.
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-emerald-50 p-4">
          <div className="flex items-center gap-2 text-sm font-medium text-slate-900">
            <Sparkle className="h-5 w-5 text-emerald-700" />
            FCA-safe guidance style
          </div>
          <div className="mt-1 text-sm text-slate-600">
            No lender or product recommendations.
          </div>
        </div>
      </section>

      {/* Inline mini calculator */}
      <section className="rounded-2xl border border-slate-200 bg-emerald-50 p-6 sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">
              Quick mortgage estimate
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Simple educational estimate. For more detail, use the full calculator.
            </p>
          </div>

          <Link
            href="/calculator"
            className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-900 hover:bg-slate-50"
          >
            Go to full calculator
          </Link>
        </div>

        <MiniCalculator />

        <p className="mt-4 text-xs text-slate-500">
          Educational estimate only - not advice, not a quote, and not a decision on eligibility.
        </p>
      </section>

      {/* Next steps */}
      <section className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-emerald-50 p-6">
          <h3 className="text-lg font-semibold text-slate-900">
            Get your free mortgage snapshot
          </h3>
          <p className="mt-2 text-sm text-slate-600">
            Answer a few questions and get an on-screen educational summary. Email delivery is coming in v1.
          </p>
          <div className="mt-4">
            <Link
              href="/snapshot"
              className="inline-flex items-center justify-center rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-emerald-700"
            >
              Start free mortgage check
            </Link>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-emerald-50 p-6">
          <h3 className="text-lg font-semibold text-slate-900">
            Buying a home guide
          </h3>
          <p className="mt-2 text-sm text-slate-400">
            A simple step-by-step overview of the UK buying journey, from deposit to completion.
          </p>
          <div className="mt-4">
            <Link
              href="/buying-a-home-guide"
              className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-900 hover:bg-slate-50"
            >
              Read the guide
            </Link>
          </div>
        </div>
      </section>

      {/* Commission disclosure line */}
      <p className="text-xs text-slate-500">
        Commission disclosure: If you choose to be introduced to a broker, we may receive a commission
        from that broker/lender. This helps keep MortgagePath free to use.
      </p>
    </div>
  );
}
