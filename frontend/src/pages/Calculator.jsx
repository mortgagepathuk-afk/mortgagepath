import { useEffect, useMemo, useState } from "react";
import { amortise, fmtGBP } from "../lib/calc";
import { Calculator as CalcIcon } from "lucide-react";
import ComplianceStrip from "../components/ComplianceStrip";
import { track } from "../lib/api";

const Field = ({ label, value, onChange, type = "number", step, testid, hint }) => (
  <label className="block">
    <span className="mp-label">{label}</span>
    <input type={type} step={step} className="mp-input" value={value} onChange={(e) => onChange(type === "number" ? +e.target.value : e.target.value)} data-testid={testid} />
    {hint && <span className="mp-help">{hint}</span>}
  </label>
);

const Calculator = () => {
  const [price, setPrice] = useState(300000);
  const [deposit, setDeposit] = useState(45000);
  const [rate, setRate] = useState(4.75);
  const [term, setTerm] = useState(25);
  const [overpayment, setOverpayment] = useState(0);
  const [useDirectLoan, setUseDirectLoan] = useState(false);
  const [loanDirect, setLoanDirect] = useState(255000);

  useEffect(() => { track("calculator_view"); }, []);

  const loan = useDirectLoan ? loanDirect : Math.max(price - deposit, 0);
  const ltv = useDirectLoan ? 0 : price > 0 ? (loan / price) * 100 : 0;
  const base = useMemo(() => amortise(loan, rate, term, 0), [loan, rate, term]);
  const withOver = useMemo(() => amortise(loan, rate, term, overpayment), [loan, rate, term, overpayment]);
  const monthsSaved = Math.max(base.monthsToClear - withOver.monthsToClear, 0);
  const interestSaved = Math.max(base.totalInterest - withOver.totalInterest, 0);

  return (
    <div className="mp-container py-14">
      <div className="max-w-3xl">
        <div className="text-xs uppercase tracking-widest text-[#0F766E] flex items-center gap-2"><CalcIcon className="w-3.5 h-3.5" /> Mortgage calculator</div>
        <h1 className="font-sora mt-3 text-4xl sm:text-5xl font-bold tracking-tight text-[#0B1220]">Estimate your monthly mortgage payments</h1>
        <p className="mt-4 text-[#475569] leading-relaxed">
          Enter your property price, deposit and rate to see indicative monthly repayments, total interest over the term and how a regular monthly overpayment could help you clear the mortgage sooner.
        </p>
      </div>

      <div className="mt-10 grid lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3 mp-card p-6 md:p-8">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-sora text-xl font-semibold">Your figures</h2>
            <label className="text-xs inline-flex items-center gap-2 text-[#475569]">
              <input type="checkbox" checked={useDirectLoan} onChange={(e) => setUseDirectLoan(e.target.checked)} data-testid="calc-direct-loan-toggle" />
              I know my mortgage amount
            </label>
          </div>
          {useDirectLoan ? (
            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="Mortgage amount" value={loanDirect} onChange={setLoanDirect} testid="calc-loan-direct" />
              <Field label="Interest rate (%)" value={rate} onChange={setRate} step="0.05" testid="calc-rate-a" />
              <Field label="Mortgage term (years)" value={term} onChange={setTerm} testid="calc-term-a" />
              <Field label="Monthly overpayment (£)" value={overpayment} onChange={setOverpayment} testid="calc-overpayment-a" hint="Optional. See how it changes your term." />
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="Property price (£)" value={price} onChange={setPrice} testid="calc-price" />
              <Field label="Deposit (£)" value={deposit} onChange={setDeposit} testid="calc-deposit" />
              <Field label="Mortgage amount (calculated)" value={loan} onChange={() => {}} testid="calc-loan-calc" hint="Property price minus deposit." />
              <Field label="Interest rate (%)" value={rate} onChange={setRate} step="0.05" testid="calc-rate-b" />
              <Field label="Mortgage term (years)" value={term} onChange={setTerm} testid="calc-term-b" />
              <Field label="Monthly overpayment (£)" value={overpayment} onChange={setOverpayment} testid="calc-overpayment-b" hint="Optional." />
            </div>
          )}
        </div>

        <aside className="lg:col-span-2 lg:sticky lg:top-24 self-start mp-card p-6 md:p-8" data-testid="calc-results">
          <div className="text-xs uppercase tracking-widest text-[#0F766E]">Results — estimates only</div>
          <div className="mt-3">
            <div className="text-sm text-[#475569]">Estimated monthly repayment</div>
            <div className="font-sora text-4xl font-bold text-[#0B5F58]" data-testid="calc-result-monthly">{fmtGBP(withOver.monthlyPayment)}</div>
            {overpayment > 0 && <div className="text-xs text-[#475569] mt-1">includes £{overpayment} monthly overpayment</div>}
          </div>
          <hr className="my-5 border-[#DCE7E3]" />
          <ul className="space-y-3 text-sm">
            <li className="flex items-center justify-between"><span className="text-[#475569]">Total interest over term</span><span className="font-semibold text-[#0B1220]" data-testid="calc-result-interest">{fmtGBP(withOver.totalInterest)}</span></li>
            <li className="flex items-center justify-between"><span className="text-[#475569]">Total amount repaid</span><span className="font-semibold text-[#0B1220]" data-testid="calc-result-total">{fmtGBP(withOver.totalRepaid)}</span></li>
            {!useDirectLoan && (
              <li className="flex items-center justify-between"><span className="text-[#475569]">Loan-to-value</span><span className="font-semibold text-[#0B1220]" data-testid="calc-result-ltv">{ltv.toFixed(1)}%</span></li>
            )}
          </ul>
          {overpayment > 0 && (
            <div className="mt-5 rounded-xl bg-[#F7FAF9] border border-[#DCE7E3] p-4">
              <div className="text-xs uppercase tracking-widest text-[#10B981]">With overpayment</div>
              <p className="text-sm text-[#0B1220] mt-1">You'd clear the mortgage in about <strong>{withOver.yearsToClear.toFixed(1)} years</strong> ({Math.round(monthsSaved)} months sooner), saving roughly <strong>{fmtGBP(interestSaved)}</strong> in interest.</p>
            </div>
          )}
          <p className="mt-5 text-xs text-[#475569]">Figures are estimates only and do not represent a mortgage offer.</p>
        </aside>
      </div>

      <div className="mt-10"><ComplianceStrip /></div>
    </div>
  );
};

export default Calculator;
