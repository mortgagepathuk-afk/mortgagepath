import Link from "next/link";

export default function Page() {
  const conveyancerUrl = process.env.NEXT_PUBLIC_CONVEYANCER_URL;

  const canContinue = Boolean(conveyancerUrl);

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <section className="rounded-2xl border border-emerald-200/60 bg-emerald-50/80 p-8">
        <p className="text-sm font-semibold text-emerald-900">MortgagePath</p>

        <h1 className="mt-2 text-2xl font-semibold text-emerald-950 sm:text-3xl">
          Conveyancing quotes
        </h1>

        <p className="mt-3 text-slate-800">
          You’re about to leave MortgagePath and visit a third-party site to request conveyancing
          quotes. This is optional.
        </p>

        <div className="mt-4 rounded-xl border border-emerald-200 bg-white/70 p-4 text-sm text-slate-800">
          <p className="font-semibold text-emerald-950">Commission disclosure</p>
          <p className="mt-1">
            If you request a quote via this link and later proceed, MortgagePath may receive a
            commission. This helps keep MortgagePath free to use.
          </p>
          <p className="mt-2">
            Educational guidance only — we don’t provide legal advice and we don’t recommend a
            specific firm.
          </p>
          <p className="mt-2 text-xs text-slate-700">
            The third-party provider’s website, pricing, and privacy policy will apply once you
            continue.
          </p>
        </div>

        <div className="mt-5 rounded-xl border border-emerald-200 bg-white/70 p-4">
          <p className="text-sm font-semibold text-emerald-950">What happens next</p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-800">
            <li>You’ll be redirected to a quote provider.</li>
            <li>You can compare options and choose who (if anyone) to instruct.</li>
            <li>You’re not committing to anything by clicking through.</li>
          </ul>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href={canContinue ? "/go/conveyancer" : undefined}
            target="_blank"
            rel="noopener noreferrer nofollow"
            aria-disabled={!canContinue}
            className={
              canContinue
                ? "inline-flex items-center justify-center rounded-full bg-emerald-600 px-6 py-3 text-base font-medium text-white hover:bg-emerald-700"
                : "inline-flex items-center justify-center rounded-full bg-emerald-600/50 px-6 py-3 text-base font-medium text-white/80 cursor-not-allowed"
            }
          >
            Continue to conveyancing quotes
          </a>

          <Link
            href="/buying-a-home-guide"
            className="inline-flex items-center justify-center rounded-full border border-emerald-200 bg-white/70 px-6 py-3 text-base font-medium text-emerald-950 hover:bg-white"
          >
            Back to guide
          </Link>
        </div>

        {!canContinue ? (
          <p className="mt-4 text-xs text-slate-700">
            To enable the button, set{" "}
            <span className="font-semibold">NEXT_PUBLIC_CONVEYANCER_URL</span> in{" "}
            <span className="font-semibold">.env.local</span>, then restart{" "}
            <span className="font-semibold">npm run dev</span>.
          </p>
        ) : null}
      </section>
    </div>
  );
}
