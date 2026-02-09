import Link from "next/link";

export default function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-emerald-50">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <div className="text-base font-semibold text-emerald-800">
              MortgagePath
            </div>

            <p className="mt-3 text-sm text-slate-600">
              Educational guidance only — not mortgage advice. We don’t perform
              credit checks. We don’t recommend specific lenders, products, or
              rates. Always confirm decisions with a qualified mortgage adviser.
            </p>

            <p className="mt-3 text-sm text-slate-600">
              Commission disclosure: If you choose to be introduced to a broker,
              we may receive a commission from that broker/lender. This helps
              keep MortgagePath free to use.
            </p>

            <p className="mt-4 text-xs text-slate-500">© {year} MortgagePath</p>
          </div>

          <div className="md:justify-self-end">
            <div className="text-sm font-semibold text-slate-900">Legal</div>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link className="text-slate-700 hover:text-slate-900" href="/privacy">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link className="text-slate-700 hover:text-slate-900" href="/cookies">
                  Cookie Policy
                </Link>
              </li>
              <li>
                <Link className="text-slate-700 hover:text-slate-900" href="/terms">
                  Terms
                </Link>
              </li>
              <li>
                <Link className="text-slate-700 hover:text-slate-900" href="/contact">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
