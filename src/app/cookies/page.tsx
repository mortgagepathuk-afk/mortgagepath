import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cookies | MortgagePath",
  description: "Cookies and analytics information for MortgagePath.",
};

export default function CookiesPage() {
  return (
    <div className="space-y-6">
      <header className="rounded-2xl border border-emerald-200/60 bg-emerald-50/80 p-8">
        <p className="text-sm font-semibold text-emerald-900">MortgagePath</p>
        <h1 className="mt-2 text-3xl font-semibold text-emerald-950">Cookies</h1>
        <p className="mt-3 text-slate-800">
          Educational site. This page explains cookies and basic analytics.
        </p>
      </header>

      <section className="rounded-2xl border border-emerald-200/60 bg-white/70 p-6 text-slate-800 space-y-4">
        <h2 className="text-lg font-semibold text-emerald-950">What are cookies?</h2>
        <p>
          Cookies are small files stored on your device. They help sites remember preferences and measure basic usage.
        </p>

        <h2 className="text-lg font-semibold text-emerald-950">What we use</h2>
        <ul className="mt-2 list-disc space-y-2 pl-5">
          <li>Essential cookies (for basic site function).</li>
          <li>Analytics cookies (only if enabled) to understand traffic and improve the service.</li>
        </ul>

        <h2 className="text-lg font-semibold text-emerald-950">Managing cookies</h2>
        <p>
          You can control cookies via your browser settings. If we add a consent banner for analytics, you’ll be able to
          choose whether analytics is enabled.
        </p>

        <p className="text-xs text-slate-600">
         
        </p>
      </section>
    </div>
  );
}
