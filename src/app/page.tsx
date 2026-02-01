import Link from "next/link";

export default function HomePage() {
  return (
    <div className="space-y-12">
      <section className="rounded-2xl bg-emerald-50 p-8 sm:p-12">
        <div className="max-w-2xl">
          <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Understand UK mortgages � before you speak to an adviser
          </h1>

          <p className="mt-4 text-base text-slate-700 sm:text-lg">
            Clear, educational guidance to help you understand how mortgages are
            typically assessed � with no pressure and no obligation.
          </p>

          <div className="mt-6">
            <Link
              href="/snapshot"
              className="inline-flex items-center justify-center rounded-full bg-emerald-600 px-6 py-3 text-base font-medium text-white hover:bg-emerald-700"
            >
              Start free mortgage check
            </Link>
          </div>

          <p className="mt-4 text-sm text-slate-600">
            Educational guidance only. No credit checks. No obligation.
          </p>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-semibold">Quick estimate</h2>
            <p className="mt-1 text-sm text-slate-600">
              A simple estimate. For a fuller view, use the calculator.
            </p>
          </div>
          <Link
            href="/calculator"
            className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-900 hover:bg-slate-50"
          >
            Open full calculator
          </Link>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 p-4">
            <div className="text-sm text-slate-600">Property price</div>
            <div className="mt-2 text-base font-medium text-slate-900">��</div>
          </div>
          <div className="rounded-xl border border-slate-200 p-4">
            <div className="text-sm text-slate-600">Deposit</div>
            <div className="mt-2 text-base font-medium text-slate-900">��</div>
          </div>
          <div className="rounded-xl border border-slate-200 p-4">
            <div className="text-sm text-slate-600">Estimated loan</div>
            <div className="mt-2 text-base font-medium text-slate-900">��</div>
          </div>
        </div>
      </section>
    </div>
  );
}
