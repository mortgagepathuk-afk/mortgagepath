import Link from "next/link";

const nav = [
  { href: "/calculator", label: "Calculator" },
  { href: "/snapshot", label: "Start free mortgage check" },
  { href: "/buying-a-home-guide", label: "Buying a home guide" },
];

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-baseline gap-2">
          <span className="text-lg font-semibold tracking-tight text-emerald-800">
            MortgagePath
          </span>
          <span className="hidden text-sm text-slate-500 sm:inline">
            UK mortgage education
          </span>
        </Link>

        <nav className="flex items-center gap-3 sm:gap-5">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={
                item.href === "/snapshot"
                  ? "rounded-full bg-emerald-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-emerald-700"
                  : "text-sm font-medium text-slate-700 hover:text-slate-900"
              }
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
