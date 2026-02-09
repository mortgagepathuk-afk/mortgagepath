import Link from "next/link";

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-emerald-100 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-3">
          {/* Simple badge symbol (optional) */}
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50 text-sm font-semibold text-emerald-800">
            MP
          </span>

          <span className="flex flex-col leading-tight">
            <span className="text-lg font-semibold tracking-tight">
              <span className="text-emerald-800">Mortgage</span>
              <span className="text-emerald-600">Path</span>
            </span>
            <span className="hidden text-sm text-emerald-700/90 sm:inline">
              UK mortgage education
            </span>
          </span>
        </Link>

        <nav className="flex items-center gap-3">
          <Link
            href="/calculator"
            className="text-sm font-medium text-slate-700 hover:text-slate-900"
          >
            Calculator
          </Link>

          <Link
            href="/buying-a-home-guide"
            className="hidden text-sm font-medium text-slate-700 hover:text-slate-900 sm:inline"
          >
            Buying guide
          </Link>

          <Link
            href="/snapshot"
            className="rounded-full bg-emerald-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-emerald-700"
          >
            Start free mortgage check
          </Link>
        </nav>
      </div>
    </header>
  );
}
