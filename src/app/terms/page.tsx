import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms | MortgagePath",
  description: "Terms of use for MortgagePath (educational guidance only).",
};

export default function TermsPage() {
  return (
    <div className="space-y-6">
      <header className="rounded-2xl border border-emerald-200/60 bg-emerald-50/80 p-8">
        <p className="text-sm font-semibold text-emerald-900">MortgagePath</p>
        <h1 className="mt-2 text-3xl font-semibold text-emerald-950">Terms of use</h1>
        <p className="mt-3 text-slate-800">
          MortgagePath provides educational guidance only — not regulated mortgage advice.
        </p>
      </header>

      <section className="rounded-2xl border border-emerald-200/60 bg-white/70 p-6 text-slate-800 space-y-4">
        <h2 className="text-lg font-semibold text-emerald-950">Educational guidance only</h2>
        <p>
          MortgagePath is an educational tool. It does not provide regulated mortgage advice, does not recommend lenders
          or products, does not quote rates, and does not make eligibility decisions.
        </p>

        <h2 className="text-lg font-semibold text-emerald-950">Accuracy and assumptions</h2>
        <p>
          Any figures shown (snapshot/calculator) are illustrative and depend on many factors. You should verify details
          with a regulated mortgage adviser, lender, solicitor, or surveyor as appropriate.
        </p>

        <h2 className="text-lg font-semibold text-emerald-950">Third-party links and commission</h2>
        <p>
          MortgagePath may include optional links to third-party providers (e.g., conveyancing or survey quotes). If you
          use these links and later proceed, MortgagePath may receive a commission. This helps keep MortgagePath free.
        </p>

        <h2 className="text-lg font-semibold text-emerald-950">Limitation of liability</h2>
        <p>
          To the extent permitted by law, MortgagePath is not liable for losses arising from reliance on illustrative
          outputs or from third-party services. Use at your own discretion.
        </p>

        <p className="text-xs text-slate-600">
          
        </p>
      </section>
    </div>
  );
}
