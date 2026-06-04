import { useEffect, useMemo, useState } from "react";
import { Check, ArrowRight, ArrowLeft, Mail, Sparkles, Loader2 } from "lucide-react";
import ComplianceStrip from "../components/ComplianceStrip";
import Seo from "../components/Seo";
import { toast } from "sonner";
import { api, track } from "../lib/api";
import { fmtGBP } from "../lib/calc";

const journeys = [
  { id: "first_time_buyer", label: "First-time buyer", desc: "Buying your first home in the UK." },
  { id: "moving_home", label: "Moving home", desc: "Selling and buying another property." },
  { id: "remortgage", label: "Remortgaging", desc: "Switching deals on a property you own." },
  { id: "buy_to_let_other", label: "Buy-to-let / other", desc: "Investment or specialist lending." },
];

const STEPS = ["Journey", "Property", "Income", "Email", "Snapshot"];

const getStepBubbleClass = (done, active) => {
  if (done) return "bg-[#0F766E] text-white";
  if (active) return "bg-[#0B5F58] text-white";
  return "bg-white border border-[#DCE7E3] text-[#475569]";
};

const Stepper = ({ step }) => (
  <ol className="flex items-center gap-2 text-xs">
    {STEPS.map((s, i) => {
      const active = i + 1 === step;
      const done = i + 1 < step;
      return (
        <li key={s} className="flex items-center gap-2">
          <span className={`w-7 h-7 rounded-full grid place-items-center font-semibold transition-colors ${getStepBubbleClass(done, active)}`}>
            {done ? <Check className="w-3.5 h-3.5" /> : i + 1}
          </span>
          <span className={`hidden sm:inline ${active ? "text-[#0B1220] font-medium" : "text-[#475569]"}`}>{s}</span>
          {i < STEPS.length - 1 && <span className="hidden sm:block w-6 h-px bg-[#DCE7E3]" />}
        </li>
      );
    })}
  </ol>
);

const parseFieldValue = (rawValue, type) => {
  if (type !== "number") return rawValue;
  if (rawValue === "") return "";
  return +rawValue;
};

const Field = ({ label, value, onChange, type = "number", step, testid, hint, placeholder }) => (
  <label className="block">
    <span className="mp-label">{label}</span>
    <input
      type={type}
      step={step}
      placeholder={placeholder}
      className="mp-input"
      value={value ?? ""}
      onChange={(e) => onChange(parseFieldValue(e.target.value, type))}
      data-testid={testid}
    />
    {hint && <span className="mp-help">{hint}</span>}
  </label>
);

const initialForm = {
  journey: "first_time_buyer",
  property_value: "",
  deposit: "",
  current_mortgage_balance: "",
  term_years: 25,
  interest_rate: 4.75,
  income_1: "",
  income_2: "",
  monthly_commitments: "",
  dependants: "",
  notes: "",
  email: "",
  consent: false,
  broker_optin: false,
};

const Snapshot = () => {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);

  useEffect(() => { track("snapshot_view"); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const set = (patch) => setForm((f) => ({ ...f, ...patch }));
  const isRemortgage = form.journey === "remortgage";

  const next = () => {
    if (step === 1) track("snapshot_journey_selected", { journey: form.journey });
    if (step === 1) track("snapshot_started");
    setStep((s) => Math.min(s + 1, 4));
  };
  const back = () => setStep((s) => Math.max(s - 1, 1));

  // form.income_1 and form.income_2 are the only fields read — listing
  // the whole `form` would needlessly retrigger this memo on every keystroke.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const totalIncome = useMemo(() => (+form.income_1 || 0) + (+form.income_2 || 0), [form.income_1, form.income_2]);

  const submit = async () => {
    if (!form.email || !form.consent) {
      toast.error("Please enter your email and tick the required consent to continue.");
      return;
    }
    setSubmitting(true);
    track("snapshot_email_captured");
    if (form.broker_optin) track("snapshot_broker_optin");
    try {
      const payload = { ...form,
        property_value: +form.property_value || 0,
        deposit: +form.deposit || 0,
        current_mortgage_balance: +form.current_mortgage_balance || 0,
        term_years: +form.term_years || 25,
        interest_rate: +form.interest_rate || 4.75,
        income_1: +form.income_1 || 0,
        income_2: +form.income_2 || 0,
        monthly_commitments: +form.monthly_commitments || 0,
        dependants: +form.dependants || 0,
      };
      const { data } = await api.post("/snapshot", payload);
      setResult(data);
      setStep(5);
      track("snapshot_completed");
      if (data.email_sent) toast.success("Your snapshot has been emailed to you.");
      else toast.success("Your snapshot is ready below.");
    } catch (e) {
      const msg = e?.response?.data?.detail || "Something went wrong. Please try again.";
      toast.error(typeof msg === "string" ? msg : "Please check your entries and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mp-container py-14 max-w-4xl">
      <Seo
        title="Free Mortgage Snapshot — your key UK mortgage figures"
        description="Get a free, educational Mortgage Snapshot in under 2 minutes. See your estimated loan, monthly repayment and loan-to-value with plain-English commentary. No credit check, no obligation."
        path="/snapshot"
      />
      <div className="text-xs uppercase tracking-widest text-[#0F766E] flex items-center gap-2"><Sparkles className="w-3.5 h-3.5" /> Free Mortgage Snapshot</div>
      <h1 className="font-sora mt-3 text-4xl sm:text-5xl font-bold tracking-tight text-[#0B1220]">Your educational snapshot — in under 2 minutes</h1>
      <p className="mt-4 text-[#475569] leading-relaxed max-w-2xl">A clear explainer of the key figures lenders typically look at. No credit checks. No obligation.</p>

      <div className="mt-8 mp-card p-6 sm:p-8">
        <Stepper step={step} />

        {step === 1 && (
          <div className="mt-8">
            <h2 className="font-sora text-2xl font-semibold text-[#0B1220]">What best describes you?</h2>
            <div className="grid sm:grid-cols-2 gap-4 mt-5">
              {journeys.map((j) => {
                const active = form.journey === j.id;
                return (
                  <button
                    key={j.id}
                    onClick={() => set({ journey: j.id })}
                    data-testid={`journey-${j.id}`}
                    className={`text-left p-5 rounded-2xl border transition-all ${active ? "border-[#0F766E] bg-[#0F766E]/5 ring-2 ring-[#0F766E]/20" : "border-[#DCE7E3] bg-white hover:border-[#0F766E]/60"}`}
                  >
                    <div className="font-sora font-semibold text-[#0B1220]">{j.label}</div>
                    <div className="text-sm text-[#475569] mt-1">{j.desc}</div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="mt-8">
            <h2 className="font-sora text-2xl font-semibold text-[#0B1220]">Property and {isRemortgage ? "equity" : "deposit"}</h2>
            <div className="grid sm:grid-cols-2 gap-5 mt-5">
              <Field label="Estimated property price (£)" value={form.property_value} onChange={(v) => set({ property_value: v })} testid="snap-property-value" placeholder="e.g. 300,000" />
              <Field label={isRemortgage ? "Current equity (£)" : "Deposit (£)"} value={form.deposit} onChange={(v) => set({ deposit: v })} testid="snap-deposit" placeholder="e.g. 30,000" />
              {isRemortgage && (
                <Field label="Current mortgage balance (£)" value={form.current_mortgage_balance} onChange={(v) => set({ current_mortgage_balance: v })} testid="snap-current-balance" placeholder="e.g. 180,000" />
              )}
              <Field label="Desired mortgage term (years)" value={form.term_years} onChange={(v) => set({ term_years: v })} testid="snap-term" hint="Most UK mortgages run 25–35 years." />
              <Field label="Estimated interest rate (%)" value={form.interest_rate} onChange={(v) => set({ interest_rate: v })} step="0.05" testid="snap-rate" hint="A sensible default — edit if you have a known quote." />
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="mt-8">
            <h2 className="font-sora text-2xl font-semibold text-[#0B1220]">Income and commitments</h2>
            <div className="grid sm:grid-cols-2 gap-5 mt-5">
              <Field label="Applicant 1 — annual income (£)" value={form.income_1} onChange={(v) => set({ income_1: v })} testid="snap-income-1" placeholder="e.g. 45,000" />
              <Field label="Applicant 2 — annual income (£, optional)" value={form.income_2} onChange={(v) => set({ income_2: v })} testid="snap-income-2" placeholder="0" />
              <Field label="Monthly credit commitments (£)" value={form.monthly_commitments} onChange={(v) => set({ monthly_commitments: v })} testid="snap-commitments" hint="Loans, credit cards, car finance." placeholder="0" />
              <Field label="Dependants" value={form.dependants} onChange={(v) => set({ dependants: v })} testid="snap-dependants" placeholder="0" />
              <label className="block sm:col-span-2">
                <span className="mp-label">Any major known issues? (optional)</span>
                <textarea className="mp-input" rows={3} value={form.notes} onChange={(e) => set({ notes: e.target.value })} placeholder="e.g. recent IVA, planned career break" data-testid="snap-notes" />
              </label>
            </div>
            <p className="mt-4 text-xs text-[#475569]">Combined annual income entered: <strong>{fmtGBP(totalIncome)}</strong></p>
          </div>
        )}

        {step === 4 && (
          <div className="mt-8">
            <h2 className="font-sora text-2xl font-semibold text-[#0B1220] flex items-center gap-2"><Mail className="w-5 h-5 text-[#0F766E]" /> Enter your email to view your snapshot</h2>
            <p className="text-sm text-[#475569] mt-2">We'll email you a copy with the key figures and next steps.</p>
            <div className="mt-5">
              <Field label="Email address" type="email" value={form.email} onChange={(v) => set({ email: v })} testid="snap-email" placeholder="you@example.com" />
            </div>
            <div className="mt-5 space-y-3">
              <label className="flex gap-3 items-start text-sm text-[#0B1220]">
                <input type="checkbox" checked={form.consent} onChange={(e) => set({ consent: e.target.checked })} data-testid="snap-consent" className="mt-1 w-4 h-4 accent-[#0F766E]" />
                <span>I understand this is educational information only and not mortgage advice.</span>
              </label>
              <label className="flex gap-3 items-start text-sm text-[#0B1220]">
                <input type="checkbox" checked={form.broker_optin} onChange={(e) => set({ broker_optin: e.target.checked })} data-testid="snap-broker-optin" className="mt-1 w-4 h-4 accent-[#0F766E]" />
                <span>I would like MortgagePath to introduce me to a mortgage broker.</span>
              </label>
            </div>
            <p className="mt-5 text-xs text-[#475569] leading-relaxed">
              <strong className="text-[#0B1220]">Your details will only be shared with a broker if you opt in.</strong>{" "}
              If you do, MortgagePath may receive a commission or referral fee. This does not affect the educational
              information we provide.
            </p>
          </div>
        )}

        {step === 5 && result && (
          <ResultsView result={result.results} form={form} emailSent={result.email_sent} />
        )}

        {/* Controls */}
        {step < 5 && (
          <div className="mt-10 flex items-center justify-between">
            <button onClick={back} disabled={step === 1} className="mp-btn-secondary disabled:opacity-50" data-testid="snap-back">
              <ArrowLeft className="w-4 h-4" /> Back
            </button>
            {step < 4 ? (
              <button onClick={next} className="mp-btn-primary" data-testid="snap-next">
                Continue <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button onClick={submit} disabled={submitting || !form.email || !form.consent} className="mp-btn-primary disabled:opacity-60" data-testid="snap-submit">
                {submitting ? <><Loader2 className="w-4 h-4 animate-spin" /> Generating…</> : <>View my snapshot <ArrowRight className="w-4 h-4" /></>}
              </button>
            )}
          </div>
        )}
      </div>

      <div className="mt-8"><ComplianceStrip /></div>
    </div>
  );
};

const ResultsView = ({ result, form, emailSent }) => (
  <div className="mt-2" data-testid="snap-results">
    <div className="rounded-2xl bg-gradient-to-br from-[#0B5F58] to-[#10B981] text-white p-6 sm:p-8 relative overflow-hidden hero-noise">
      <div className="text-xs uppercase tracking-widest text-white/80">Your Mortgage Snapshot</div>
      <h2 className="font-sora mt-2 text-3xl sm:text-4xl font-bold tracking-tight">Here are the key figures</h2>
      <p className="mt-2 text-white/85 text-sm max-w-2xl leading-relaxed">Based on what you entered, here are the key figures lenders would typically look at. This is educational only.</p>
      <p className="mt-3 text-xs text-white/75 leading-relaxed max-w-2xl">Educational only — figures are estimates, not a mortgage offer, recommendation, or regulated advice.</p>
      <div className="grid sm:grid-cols-3 gap-4 mt-6">
        <div className="bg-white/10 border border-white/20 rounded-xl p-4">
          <div className="text-xs text-white/80">Estimated mortgage amount</div>
          <div className="font-sora text-2xl font-bold mt-1" data-testid="result-loan">{fmtGBP(result.loan_amount)}</div>
        </div>
        <div className="bg-white/10 border border-white/20 rounded-xl p-4">
          <div className="text-xs text-white/80">Estimated monthly repayment</div>
          <div className="font-sora text-2xl font-bold mt-1" data-testid="result-monthly">{fmtGBP(result.monthly_repayment)}</div>
        </div>
        <div className="bg-white/10 border border-white/20 rounded-xl p-4">
          <div className="text-xs text-white/80">Loan-to-value</div>
          <div className="font-sora text-2xl font-bold mt-1" data-testid="result-ltv">{result.ltv_pct.toFixed(1)}%</div>
        </div>
      </div>
    </div>

    <div className="grid md:grid-cols-3 gap-5 mt-6">
      <div className="mp-card p-6">
        <div className="text-xs uppercase tracking-widest text-[#0F766E]">Affordability</div>
        <p className="mt-2 text-sm text-[#475569] leading-relaxed">{result.affordability_comment}</p>
        <p className="mt-3 text-xs text-[#0B1220]">Typical band ≈ {fmtGBP(result.typical_borrow_low)} – {fmtGBP(result.typical_borrow_high)}</p>
      </div>
      <div className="mp-card p-6">
        <div className="text-xs uppercase tracking-widest text-[#0F766E]">{form.journey === "remortgage" ? "Equity" : "Deposit"}</div>
        <p className="mt-2 text-sm text-[#475569] leading-relaxed">{result.deposit_comment}</p>
      </div>
      <div className="mp-card p-6">
        <div className="text-xs uppercase tracking-widest text-[#0F766E]">LTV context</div>
        <p className="mt-2 text-sm text-[#475569] leading-relaxed">{result.ltv_comment}</p>
      </div>
    </div>

    <div className="mp-card p-6 mt-6">
      <div className="text-xs uppercase tracking-widest text-[#0F766E]">Suggested next steps</div>
      <ul className="mt-3 space-y-2">
        {result.next_steps.map((s) => (
          <li key={s} className="text-sm text-[#0B1220] flex gap-2"><Check className="w-4 h-4 text-[#10B981] mt-1 shrink-0" /> {s}</li>
        ))}
      </ul>
    </div>

    <div className="rounded-2xl border border-[#DCE7E3] bg-[#F7FAF9] p-5 mt-6 text-sm text-[#0B1220] flex items-start gap-3">
      <Mail className="w-4 h-4 text-[#0F766E] mt-0.5" />
      <div>
        {emailSent
          ? <>A copy of your snapshot has been sent to <strong>{form.email}</strong>. Please check your inbox (and spam folder).</>
          : <>Your snapshot has been generated. We tried to email a copy to <strong>{form.email}</strong> — if it doesn't arrive, please check the address and try again.</>}
      </div>
    </div>

    <p className="mt-6 text-xs text-[#475569] leading-relaxed">
      Reminder: this snapshot is educational guidance only. It is not a mortgage offer, a regulated recommendation, or an indication that any lender will lend. Always speak to a qualified adviser before making a decision.
    </p>
  </div>
);

export default Snapshot;
