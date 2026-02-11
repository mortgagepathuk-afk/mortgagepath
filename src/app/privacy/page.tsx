import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy policy | MortgagePath",
  description: "How MortgagePath collects and uses data (educational site).",
};

export default function PrivacyPage() {
  return (
    <div className="space-y-6">
      <header className="rounded-2xl border border-emerald-200/60 bg-emerald-50/80 p-8">
        <p className="text-sm font-semibold text-emerald-900">MortgagePath</p>
        <h1 className="mt-2 text-3xl font-semibold text-emerald-950">Privacy policy</h1>
        <p className="mt-3 text-slate-800">
          Educational guidance only. This page explains how we handle personal data.
        </p>
      </header>

      <section className="rounded-2xl border border-emerald-200/60 bg-white/70 p-6 text-slate-800">
        <h2 className="text-lg font-semibold text-emerald-950">Summary</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>We collect only what we need to provide the snapshot and basic site functionality.</li>
          <li>We do not provide regulated mortgage advice or make eligibility decisions.</li>
          <li>We do not recommend lenders or specific mortgage products.</li>
          <li>
            If you opt in to a broker introduction, we may share your details with a broker to contact you.
          </li>
        </ul>
      </section>

      <section className="rounded-2xl border border-emerald-200/60 bg-white/70 p-6 text-slate-800 space-y-4">
        <h2 className="text-lg font-semibold text-emerald-950">What we collect</h2>
        <p>
          When you use the Mortgage Snapshot, we may collect information such as your email address and the inputs you
          provide (e.g. property price, deposit, income and commitments). If you choose to provide a name or phone
          number, we may collect those too.
        </p>

        <h2 className="text-lg font-semibold text-emerald-950">Why we collect it</h2>
        <p>
          We use your information to generate your educational snapshot, email you a copy (if selected), and to log the
          submission so we can operate and improve the service.
        </p>

        <h2 className="text-lg font-semibold text-emerald-950">Broker introductions</h2>
        <p>
          Broker introductions only happen if you explicitly opt in. If you opt in, we may share your contact details and
          snapshot context with a broker for a manual handoff.
        </p>

        <h2 className="text-lg font-semibold text-emerald-950">Commission disclosure</h2>
        <p>
          If you choose to be introduced to a broker (or use optional partner links) and later proceed, MortgagePath may
          receive a commission. This helps keep MortgagePath free to use.
        </p>

        <h2 className="text-lg font-semibold text-emerald-950">Retention</h2>
        <p>
          We keep data for as long as needed to operate the service and comply with legal obligations. We aim to keep
          retention reasonable and proportionate.
        </p>

        <h2 className="text-lg font-semibold text-emerald-950">Contact</h2>
        <p>
          If you have questions about privacy or want to request deletion, please use the Contact page.
        </p>

        <p className="text-xs text-slate-600">
          
        </p>
      </section>
    </div>
  );
}
