import { NextResponse } from "next/server";

export async function GET() {
  const url = process.env.SHEETS_WEBHOOK_URL;
  const secret = process.env.SHEETS_WEBHOOK_SECRET;

  if (!url || !secret) {
    return NextResponse.json({
      ok: false,
      error: "Missing SHEETS_WEBHOOK_URL or SHEETS_WEBHOOK_SECRET",
      env: { hasUrl: Boolean(url), hasSecret: Boolean(secret) },
    });
  }

  const payload = {
    type: "partner_click",
    timestampISO: new Date().toISOString(),
    partner: "survey",
    destination: "https://example.com",
    path: "/api/test-sheets",
    referrer: "manual-test",
    userAgent: "server-test",
  };

  const res = await fetch(`${url}?key=${encodeURIComponent(secret)}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const webhookJson = await res.json().catch(() => ({}));

  return NextResponse.json({
    ok: res.ok,
    status: res.status,
    webhookJson,
    env: { hasUrl: true, hasSecret: true },
  });
}
