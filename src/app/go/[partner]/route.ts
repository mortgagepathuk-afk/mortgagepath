import { NextResponse } from "next/server";
import crypto from "crypto";

function londonYYMMDD() {
  // Returns YYMMDD using Europe/London time
  const d = new Date();
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/London",
    day: "2-digit",
    month: "2-digit",
    year: "2-digit",
  })
    .format(d)
    .split("/"); // ["dd","mm","yy"]

  const [dd, mm, yy] = parts;
  return `${yy}${mm}${dd}`; // YYMMDD
}

function baseRefFromLeadId(leadId: string | null) {
  // If leadId looks like 260208.01, use MP-260208
  if (!leadId) return `MP-${londonYYMMDD()}`;
  const base = leadId.split(".")[0].trim(); // "260208"
  if (/^\d{6}$/.test(base)) return `MP-${base}`;
  return `MP-${londonYYMMDD()}`;
}

function destinationFor(partner: string) {
  if (partner === "survey") return process.env.NEXT_PUBLIC_SURVEY_URL || "";
  if (partner === "conveyancer") return process.env.NEXT_PUBLIC_CONVEYANCER_URL || "";
  return "";
}

async function logToSheets(payload: Record<string, unknown>) {
  const url = process.env.SHEETS_WEBHOOK_URL;
  const secret = process.env.SHEETS_WEBHOOK_SECRET;

  if (!url || !secret) return;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);

  try {
    await fetch(`${url}?key=${encodeURIComponent(secret)}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
  } catch {
    // don’t block redirect if logging fails
  } finally {
    clearTimeout(timeout);
  }
}

export async function GET(req: Request, { params }: { params: { partner: string } }) {
  const url = new URL(req.url);

  const partner = (params.partner || "").toLowerCase();
  const destination = destinationFor(partner);

  // Optional leadId so we can tie a click to a snapshot later:
  // Example: /go/survey?leadId=260208.01
  const leadId = url.searchParams.get("leadId");

  // This is the exact base ref you asked for (e.g. MP-260208)
  const subId = baseRefFromLeadId(leadId);

  // Unique per click (still starts with MP-260208)
  const clickSuffix = crypto.randomUUID().slice(0, 4).toUpperCase();
  const clickId = `${subId}-${clickSuffix}`;

  // Build destination URL + partner tracking parameters
  let redirectTo = destination;

  if (destination) {
    const dest = new URL(destination);

    // Tracking params (safe, no personal info)
    dest.searchParams.set("utm_source", "mortgagepath");
    dest.searchParams.set("utm_medium", "referral");
    dest.searchParams.set("utm_campaign", partner);

    // Partner attribution IDs:
    dest.searchParams.set("sub_id", subId);     // MP-260208
    dest.searchParams.set("click_id", clickId); // MP-260208-AB12

    // Optional: include leadId too (still pseudonymous)
    if (leadId) dest.searchParams.set("lead_id", leadId);

    redirectTo = dest.toString();
  }

  // Log click event to PartnerClicks via Apps Script router
  await logToSheets({
    type: "partner_click",
    timestampISO: new Date().toISOString(),
    partner,
    destination: redirectTo || "(missing)",
    subId,
    clickId,
    leadId: leadId || "",
    path: url.pathname + url.search,
    referrer: req.headers.get("referer") || "",
    userAgent: req.headers.get("user-agent") || "",
  });

  // If link not set, bounce back to guide
  if (!redirectTo) {
    return NextResponse.redirect(new URL("/buying-a-home-guide", req.url), 302);
  }

  const res = NextResponse.redirect(redirectTo, 302);
  res.headers.set("Cache-Control", "no-store");
  return res;
}
