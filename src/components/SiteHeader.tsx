import Link from "next/link";

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex flex-col leading-tight">
            <span className="text-lg font-semibold tracking-tight">
              <span className="text-emerald-800">Mortgage</span>
              <span className="text-emerald-600">Path</span>
            </span>
            <span className="hidden text-sm text-slate-500 sm:inline">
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
