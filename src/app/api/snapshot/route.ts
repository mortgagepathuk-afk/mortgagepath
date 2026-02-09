import { NextResponse } from "next/server";

type SnapshotPayload = {
  buyerType: "first_time_buyer" | "remortgage" | "home_mover";

  // NEW (optional)
  firstName?: string;
  mobile?: string;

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

function escapeHtml(s: string) {
  return s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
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

    // If your Apps Script later returns leadId, we won’t break:
    return { ok: true, leadId: data.leadId as string | undefined };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Sheets logging error" };
  } finally {
    clearTimeout(timeout);
  }
}

async function sendResendEmail(opts: {
  to: string | string[];
  subject: string;
  html: string;
  text: string;
}) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;

  if (!apiKey || !from) {
    return { ok: false, error: "Missing RESEND_API_KEY or EMAIL_FROM" };
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 7000);

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: opts.to,
        subject: opts.subject,
        html: opts.html,
        text: opts.text,
      }),
      signal: controller.signal,
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      return { ok: false, error: data?.message || `Resend error (${res.status})` };
    }

    return { ok: true, id: data?.id as string | undefined };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Resend send error" };
  } finally {
    clearTimeout(timeout);
  }
}

function buildUserEmail(params: {
  siteUrl: string;
  buyerTypeLabel: string;
  firstName?: string;
  inputs: Record<string, string>;
  keyFigures: Record<string, string>;
}) {
  const { siteUrl, buyerTypeLabel, inputs, keyFigures, firstName } = params;

  const greeting = firstName ? `Hi ${firstName},` : "Hi,";

  const rows = (obj: Record<string, string>) =>
    Object.entries(obj)
      .map(
        ([k, v]) =>
          `<tr>
            <td style="padding:6px 0;color:#065f46;font-weight:700;vertical-align:top">${escapeHtml(
              k
            )}:</td>
            <td style="padding:6px 0;color:#0f172a">${escapeHtml(v)}</td>
          </tr>`
      )
      .join("");

  const html = `
  <div style="font-family:ui-sans-serif,system-ui,-apple-system,Segoe UI,Roboto,Arial;line-height:1.5;color:#0f172a">
    <p style="margin:0 0 10px;color:#064e3b;font-weight:700">${escapeHtml(greeting)}</p>

    <h2 style="margin:0 0 10px;color:#064e3b">Your MortgagePath educational snapshot</h2>

    <p style="margin:0 0 14px;color:#334155">
      Educational guidance only — not mortgage advice, not a quote, and not an eligibility decision.
      We do not recommend lenders or products.
    </p>

    <div style="border:1px solid #e2e8f0;border-radius:16px;padding:14px;margin:14px 0;background:#ffffff">
      <h3 style="margin:0 0 8px;color:#064e3b">Your inputs (${escapeHtml(buyerTypeLabel)})</h3>
      <table style="width:100%;border-collapse:collapse">${rows(inputs)}</table>
    </div>

    <div style="border:1px solid #e2e8f0;border-radius:16px;padding:14px;margin:14px 0;background:#ffffff">
      <h3 style="margin:0 0 8px;color:#064e3b">Key figures (illustrative)</h3>
      <table style="width:100%;border-collapse:collapse">${rows(keyFigures)}</table>
      <p style="margin:10px 0 0;color:#64748b;font-size:12px">
        These figures are illustrative and depend on many factors (lender criteria, your full profile, property details, and current market).
      </p>
    </div>

    <p style="margin:14px 0 0;color:#334155">
      Explore different terms and rates in the calculator:
      <a href="${escapeHtml(siteUrl)}/calculator" style="color:#047857;font-weight:600">Open calculator</a>
    </p>

    <p style="margin:14px 0 0;color:#64748b;font-size:12px">
      Commission disclosure: if you later choose to be introduced to a broker and proceed, MortgagePath may receive a commission.
    </p>
  </div>
  `.trim();

  const text = `
${greeting}

Your MortgagePath educational snapshot

Educational guidance only — not mortgage advice, not a quote, and not an eligibility decision.
We do not recommend lenders or products.

Buyer type: ${buyerTypeLabel}

Your inputs:
${Object.entries(inputs)
  .map(([k, v]) => `- ${k}: ${v}`)
  .join("\n")}

Key figures (illustrative):
${Object.entries(keyFigures)
  .map(([k, v]) => `- ${k}: ${v}`)
  .join("\n")}

Calculator: ${siteUrl}/calculator
  `.trim();

  return { html, text };
}

function buildOwnerNotifyEmail(params: {
  siteUrl: string;
  email: string;
  firstName?: string;
  mobile?: string;
  buyerTypeLabel: string;
  propertyPrice: string;
  deposit: string;
  annualIncome: string;
  monthlyCommitments: string;
  termYears: string;
  illustrativeRate: string;
}) {
  const html = `
  <div style="font-family:ui-sans-serif,system-ui,-apple-system,Segoe UI,Roboto,Arial;line-height:1.5;color:#0f172a">
    <h2 style="margin:0 0 10px;color:#064e3b">Broker introduction requested (MortgagePath)</h2>
    <p style="margin:0 0 10px;color:#334155">
      The user explicitly opted in to a broker introduction (manual handoff).
    </p>

    <div style="border:1px solid #e2e8f0;border-radius:16px;padding:14px;background:#ffffff">
      <p style="margin:0"><strong style="color:#065f46">Name:</strong> ${escapeHtml(
        params.firstName || "—"
      )}</p>
      <p style="margin:6px 0 0"><strong style="color:#065f46">Email:</strong> ${escapeHtml(
        params.email
      )}</p>
      <p style="margin:6px 0 0"><strong style="color:#065f46">Mobile:</strong> ${escapeHtml(
        params.mobile || "—"
      )}</p>

      <p style="margin:10px 0 0"><strong style="color:#065f46">Buyer type:</strong> ${escapeHtml(
        params.buyerTypeLabel
      )}</p>
      <p style="margin:6px 0 0"><strong style="color:#065f46">Property price:</strong> ${escapeHtml(
        params.propertyPrice
      )}</p>
      <p style="margin:6px 0 0"><strong style="color:#065f46">Deposit:</strong> ${escapeHtml(
        params.deposit
      )}</p>
      <p style="margin:6px 0 0"><strong style="color:#065f46">Annual income:</strong> ${escapeHtml(
        params.annualIncome
      )}</p>
      <p style="margin:6px 0 0"><strong style="color:#065f46">Monthly commitments:</strong> ${escapeHtml(
        params.monthlyCommitments
      )}</p>
      <p style="margin:6px 0 0"><strong style="color:#065f46">Term:</strong> ${escapeHtml(
        params.termYears
      )}</p>
      <p style="margin:6px 0 0"><strong style="color:#065f46">Illustrative rate:</strong> ${escapeHtml(
        params.illustrativeRate
      )}</p>
    </div>

    <p style="margin:14px 0 0;color:#64748b;font-size:12px">
      Educational guidance only — no lender/product recommendations. Commission disclosure shown at opt-in.
      Link: ${escapeHtml(params.siteUrl)}/snapshot
    </p>
  </div>
  `.trim();

  const text = `
Broker introduction requested (MortgagePath)

User opted in to a broker introduction (manual handoff).

Name: ${params.firstName || "—"}
Email: ${params.email}
Mobile: ${params.mobile || "—"}

Buyer type: ${params.buyerTypeLabel}
Property price: ${params.propertyPrice}
Deposit: ${params.deposit}
Annual income: ${params.annualIncome}
Monthly commitments: ${params.monthlyCommitments}
Term: ${params.termYears}
Illustrative rate: ${params.illustrativeRate}
  `.trim();

  return { html, text };
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as Partial<SnapshotPayload>;

    const buyerType = body.buyerType;
    const email = (body.email || "").trim();

    // NEW
    const firstName = (body.firstName || "").trim();
    const mobile = (body.mobile || "").trim();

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

    // ✅ Sheets now receives firstName + mobile
    const logResult = await logToSheets({
      timestampISO: new Date().toISOString(),
      firstName: firstName || "",
      mobile: mobile || "",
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

    const siteUrl = process.env.SITE_URL || "http://localhost:3000";
    const ownerEmail = process.env.OWNER_NOTIFY_EMAIL;

    let userEmailSent = false;
    let ownerNotified = false;
    let emailError: string | null = null;

    if (body.sendEmailCopy) {
      const userInputs: Record<string, string> = {
        "Buyer type": summary.inputs.buyerType,
      };

      // Include name/mobile in the email if provided
      if (firstName) userInputs["First name"] = firstName;
      if (mobile) userInputs["Mobile"] = mobile;

      userInputs["Property price"] = summary.inputs.propertyPrice;
      userInputs["Deposit"] = summary.inputs.deposit;
      userInputs["Term (years)"] = String(summary.inputs.termYears);
      userInputs["Illustrative rate"] = summary.inputs.illustrativeRate;
      userInputs["Annual income"] = summary.inputs.annualIncome;
      userInputs["Monthly commitments"] = summary.inputs.monthlyCommitments;

      const { html, text } = buildUserEmail({
        siteUrl,
        buyerTypeLabel,
        firstName: firstName || undefined,
        inputs: userInputs,
        keyFigures: {
          "Estimated loan": summary.keyFigures.loan,
          "LTV": summary.keyFigures.ltv,
          "Estimated monthly payment": summary.keyFigures.monthlyPaymentEstimate,
          "Estimated total interest": summary.keyFigures.totalInterestEstimate,
          "Illustrative income multiple (x4.5)": summary.keyFigures.incomeMultipleIdea,
        },
      });

      const r = await sendResendEmail({
        to: email,
        subject: "Your MortgagePath educational snapshot",
        html,
        text,
      });

      userEmailSent = r.ok;
      if (!r.ok) emailError = r.error || "Failed to send user email";
    }

    if (body.brokerIntroOptIn && ownerEmail) {
      const { html, text } = buildOwnerNotifyEmail({
        siteUrl,
        email,
        firstName: firstName || undefined,
        mobile: mobile || undefined,
        buyerTypeLabel,
        propertyPrice: summary.inputs.propertyPrice,
        deposit: summary.inputs.deposit,
        annualIncome: summary.inputs.annualIncome,
        monthlyCommitments: summary.inputs.monthlyCommitments,
        termYears: String(summary.inputs.termYears),
        illustrativeRate: summary.inputs.illustrativeRate,
      });

      const r = await sendResendEmail({
        to: ownerEmail,
        subject: "Broker intro requested — MortgagePath",
        html,
        text,
      });

      ownerNotified = r.ok;
      if (!r.ok) emailError = emailError || r.error || "Failed to notify owner";
    }

    return NextResponse.json({
      ok: true,
      summary,
      loggedToSheets: logResult.ok,
      sheetsError: logResult.ok ? null : logResult.error,
      leadId: (logResult as any).leadId || null, // safe if Apps Script returns it
      userEmailSent,
      ownerNotified,
      emailError,
    });
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }
}
