import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact | MortgagePath",
  description: "Contact MortgagePath.",
};

export default function ContactPage() {
  return (
    <div className="space-y-6">
      <header className="rounded-2xl border border-emerald-200/60 bg-emerald-50/80 p-8">
        <p className="text-sm font-semibold text-emerald-900">MortgagePath</p>
        <h1 className="mt-2 text-3xl font-semibold text-emerald-950">Contact</h1>
        <p className="mt-3 text-slate-800">
          Questions, feedback, or data requests — get in touch.
        </p>
      </header>

      <section className="rounded-2xl border border-emerald-200/60 bg-white/70 p-6 text-slate-800 space-y-3">
        <p>
          For now, the simplest v1 contact method is email.
        </p>
        <p className="font-medium text-emerald-950">
          Email: <span className="text-slate-800">your@email.com</span>
        </p>

        <p className="text-xs text-slate-600">
          Replace <span className="font-semibold">your@email.com</span> with the address you want to publish.
        </p>
      </section>
    </div>
  );
}
