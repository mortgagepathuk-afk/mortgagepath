import { NextResponse } from "next/server";

type SnapshotPayload = {
  buyerType: "first_time_buyer" | "remortgage" | "home_mover";
  email: string;

  propertyPrice: number;
  deposit: number;

  annualIncome: number;
  monthlyCommitments: number;

  termYears: number;
  illustrativeRate: number;

  sendEmailCopy: boolean;
  brokerIntroOptIn: boolean;
};

function safeNumber(n: unknown, fallback = 0) {
  const x = typeof n === "number" ? n : Number(n);
  return Number.isFinite(x) ? x : fallback;
}

function monthlyPayment(loan: number, annualRatePct: number, years: number) {
  const r = annualRatePct > 0 ? annualRatePct / 100 / 12 : 0;
  const n = years > 0 ? years * 12 : 0;
  if (loan <= 0 || n <= 0) return 0;
  if (r === 0) return loan / n;
  return (loan * r) / (1 - Math.pow(1 + r, -n));
}

function formatGBP(n: number) {
  return n.toLocaleString("en-GB", { style: "currency", currency: "GBP" });
}

async function logToSheets(payload: Record<string, unknown>) {
  const url = process.env.SHEETS_WEBHOOK_URL;
  const secret = process.env.SHEETS_WEBHOOK_SECRET;

  if (!url || !secret) {
    return { ok: false, error: "Missing SHEETS_WEBHOOK_URL or SHEETS_WEBHOOK_SECRET" };
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);

  try {
    const res = await fetch(`${url}?key=${encodeURIComponent(secret)}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.ok) {
      return { ok: false, error: data.error || `Sheets logging failed (${res.status})` };
    }

    return { ok: true };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Sheets logging error" };
  } finally {
    clearTimeout(timeout);
  }
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as Partial<SnapshotPayload>;

    const buyerType = body.buyerType;
    const email = (body.email || "").trim();

    if (!buyerType || !email) {
      return NextResponse.json(
        { ok: false, error: "Missing buyer type or email." },
        { status: 400 }
      );
    }

    const propertyPrice = safeNumber(body.propertyPrice);
    const deposit = safeNumber(body.deposit);
    const annualIncome = safeNumber(body.annualIncome);
    const monthlyCommitments = safeNumber(body.monthlyCommitments);
    const termYears = safeNumber(body.termYears, 25);
    const illustrativeRate = safeNumber(body.illustrativeRate, 5);

    const loan = Math.max(propertyPrice - deposit, 0);
    const ltv = propertyPrice > 0 ? (loan / propertyPrice) * 100 : 0;
    const monthly = monthlyPayment(loan, illustrativeRate, termYears);
    const totalPaid = monthly * termYears * 12;
    const totalInterest = totalPaid - loan;

    const incomeMultipleLoan = annualIncome > 0 ? annualIncome * 4.5 : 0;

    const buyerTypeLabel =
      buyerType === "first_time_buyer"
        ? "First-time buyer"
        : buyerType === "remortgage"
        ? "Remortgage"
        : "Home mover";

    // Log to Sheets (v1 datastore)
    const logResult = await logToSheets({
      timestampISO: new Date().toISOString(),
      email,
      buyerType: buyerTypeLabel,
      propertyPrice,
      deposit,
      annualIncome,
      monthlyCommitments,
      termYears,
      illustrativeRate,
      loan,
      ltv: Number(ltv.toFixed(2)),
      monthlyPaymentEstimate: Number(monthly.toFixed(2)),
      totalInterestEstimate: Number(totalInterest.toFixed(2)),
      sendEmailCopy: !!body.sendEmailCopy,
      brokerIntroOptIn: !!body.brokerIntroOptIn,
      userAgent: req.headers.get("user-agent") || "",
    });

    const summary = {
      headline: "Your educational mortgage snapshot",
      disclaimer:
        "Educational guidance only - not mortgage advice, not a quote, and not an eligibility decision. We do not recommend lenders or products.",
      inputs: {
        buyerType: buyerTypeLabel,
        propertyPrice: formatGBP(propertyPrice),
        deposit: formatGBP(deposit),
        termYears,
        illustrativeRate: `${illustrativeRate}%`,
        annualIncome: formatGBP(annualIncome),
        monthlyCommitments: formatGBP(monthlyCommitments),
      },
      keyFigures: {
        loan: formatGBP(loan),
        ltv: `${ltv.toFixed(0)}%`,
        monthlyPaymentEstimate: formatGBP(monthly),
        totalInterestEstimate: formatGBP(totalInterest),
        incomeMultipleIdea: annualIncome > 0 ? formatGBP(incomeMultipleLoan) : "—",
      },
      howLendersTypicallyAssess: [
        "Income and committed outgoings (affordability models differ by lender).",
        "Credit history and overall profile (not just a single score).",
        "Deposit size and Loan-to-Value (LTV).",
        "Employment type and stability (e.g., employed, self-employed, contract).",
        "Property type and valuation.",
      ],
      nextSteps: [
        "Use the calculator to explore payment changes with different rates and terms.",
        "Gather documents: payslips, bank statements, ID, and proof of deposit.",
        "If remortgaging: check your current rate end date and any early repayment charges.",
        "If you want, opt in for a broker introduction (manual handoff).",
      ],
    };

    return NextResponse.json({
      ok: true,
      summary,
      loggedToSheets: logResult.ok,
      sheetsError: logResult.ok ? null : logResult.error,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request." },
      { status: 400 }
    );
  }
}
