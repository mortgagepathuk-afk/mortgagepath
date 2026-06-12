"""MortgagePath backend — educational guidance only.

Endpoints:
  POST /api/snapshot         Submit Mortgage Snapshot (calc + store + email)
  GET  /api/snapshot/export  CSV export of all snapshots (admin)
  POST /api/contact          Contact form (store + email)
  POST /api/analytics/event  Lightweight event logging
  GET  /api/health
"""
from fastapi import FastAPI, APIRouter, HTTPException
from fastapi.responses import StreamingResponse
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import BaseModel, Field, EmailStr, ConfigDict
from typing import Optional, Literal
from datetime import datetime, timezone
from pathlib import Path
import os
import io
import csv
import uuid
import logging
import asyncio
import resend

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / ".env")

logging.basicConfig(level=logging.INFO,
                    format="%(asctime)s - %(name)s - %(levelname)s - %(message)s")
logger = logging.getLogger("mortgagepath")

# Mongo
client = AsyncIOMotorClient(os.environ["MONGO_URL"])
db = client[os.environ["DB_NAME"]]

# Resend
resend.api_key = os.environ.get("RESEND_API_KEY", "")
SENDER_EMAIL = os.environ.get("SENDER_EMAIL", "onboarding@resend.dev")
CONTACT_INBOX = os.environ.get("CONTACT_INBOX", "mortgagepathuk@gmail.com")
OPTIN_INBOX = os.environ.get("OPTIN_INBOX", CONTACT_INBOX)
PUBLIC_SITE_URL = os.environ.get("PUBLIC_SITE_URL", "https://mortgagepath.uk")

app = FastAPI(title="MortgagePath API")
api = APIRouter(prefix="/api")


# ---------- Models ----------
class SnapshotIn(BaseModel):
    model_config = ConfigDict(extra="ignore")
    journey: Literal["first_time_buyer", "moving_home", "remortgage", "buy_to_let_other"]
    property_value: float = Field(gt=0)
    deposit: float = Field(ge=0)                  # deposit or equity
    current_mortgage_balance: Optional[float] = Field(default=None, ge=0)
    term_years: int = Field(ge=5, le=40)
    interest_rate: float = Field(ge=0.1, le=20)   # annual %
    income_1: float = Field(ge=0)
    income_2: Optional[float] = Field(default=0, ge=0)
    monthly_commitments: float = Field(ge=0)
    dependants: int = Field(ge=0, le=20)
    notes: Optional[str] = ""
    email: EmailStr
    consent: bool
    broker_optin: bool = False


class ContactIn(BaseModel):
    name: str = Field(min_length=1, max_length=120)
    email: EmailStr
    message: str = Field(min_length=5, max_length=2000)


class EventIn(BaseModel):
    name: str
    properties: Optional[dict] = None


# ---------- Helpers ----------
def monthly_repayment(principal: float, annual_rate: float, term_years: int) -> float:
    if principal <= 0 or term_years <= 0:
        return 0.0
    r = (annual_rate / 100) / 12
    n = term_years * 12
    if r == 0:
        return principal / n
    return principal * r * (1 + r) ** n / ((1 + r) ** n - 1)


def _affordability_message(loan: float, typical_low: float, typical_high: float, total_income: float) -> str:
    if total_income == 0:
        return "Add an income figure to see how lenders typically assess affordability."
    if loan <= typical_low:
        return "Your requested loan sits within the lower end of typical income-multiple bands (around 4× combined income)."
    if loan <= typical_high:
        return "Your requested loan sits within the typical income-multiple range (around 4–4.75× combined income), though commitments and credit profile also matter."
    return "Your requested loan is above the band most lenders use for standard income multiples (4–4.75×). A broker can explain options."


def _ltv_message(ltv: float) -> str:
    if ltv <= 60:
        return "An LTV at or below 60% usually unlocks the broadest range of products and competitive rates."
    if ltv <= 75:
        return "An LTV around 60–75% is well within mainstream lender appetite."
    if ltv <= 85:
        return "An LTV around 75–85% is common for movers and many first-time buyers."
    if ltv <= 95:
        return "An LTV above 85% is achievable but products and rates tend to narrow as LTV rises."
    return "An LTV above 95% is uncommon and typically requires specialist schemes."


def _deposit_message(s: "SnapshotIn", loan: float) -> str:
    if s.journey == "remortgage":
        equity = s.property_value - loan
        equity_pct = (equity / s.property_value * 100) if s.property_value else 0
        return f"You appear to hold roughly {equity_pct:.0f}% equity in the property. Higher equity usually means more product choice."
    dep_pct = (s.deposit / s.property_value * 100) if s.property_value else 0
    if dep_pct < 5:
        return "A deposit under 5% is below most mainstream lender thresholds."
    if dep_pct < 10:
        return f"A {dep_pct:.0f}% deposit is at the 95% LTV band — fewer products but workable."
    if dep_pct < 15:
        return f"A {dep_pct:.0f}% deposit puts you around 90% LTV — a common starting point."
    return f"A {dep_pct:.0f}% deposit gives strong access to mainstream lender products."


NEXT_STEPS_MAP = {
    "first_time_buyer": [
        "Read the First-Time Buyer Guide to understand the full journey.",
        "Use the calculator to explore repayment scenarios.",
        "Consider speaking to a qualified broker before making an offer.",
    ],
    "moving_home": [
        "Check whether porting your existing mortgage may suit you.",
        "Compare repayment scenarios in the calculator.",
        "A broker can map remortgage vs. product transfer options.",
    ],
    "remortgage": [
        "Look up your current deal end date and any early repayment charges.",
        "Review the Remortgage Guide for the typical timeline.",
        "Compare product transfer vs. open-market remortgage with a broker.",
    ],
    "buy_to_let_other": [
        "BTL and specialist lending have different rules — a broker is usually essential.",
        "Use the calculator for indicative repayment figures only.",
        "Review the educational guides for context.",
    ],
}


def compute_snapshot(s: SnapshotIn) -> dict:
    if s.journey == "remortgage":
        loan = float(s.current_mortgage_balance or max(s.property_value - s.deposit, 0))
    else:
        loan = max(s.property_value - s.deposit, 0)

    ltv = (loan / s.property_value) * 100 if s.property_value else 0
    monthly = monthly_repayment(loan, s.interest_rate, s.term_years)
    total_interest = monthly * s.term_years * 12 - loan if monthly else 0

    total_income = s.income_1 + (s.income_2 or 0)
    typical_low = total_income * 4.0
    typical_high = total_income * 4.75

    return {
        "loan_amount": round(loan, 2),
        "ltv_pct": round(ltv, 2),
        "monthly_repayment": round(monthly, 2),
        "total_interest": round(total_interest, 2),
        "total_repaid": round(monthly * s.term_years * 12, 2),
        "typical_borrow_low": round(typical_low, 2),
        "typical_borrow_high": round(typical_high, 2),
        "affordability_comment": _affordability_message(loan, typical_low, typical_high, total_income),
        "ltv_comment": _ltv_message(ltv),
        "deposit_comment": _deposit_message(s, loan),
        "next_steps": NEXT_STEPS_MAP[s.journey],
    }


def gbp(n: float) -> str:
    try:
        return f"£{n:,.0f}"
    except Exception:
        return f"£{n}"


def snapshot_email_html(s: SnapshotIn, r: dict) -> str:
    site = PUBLIC_SITE_URL
    return f"""<!doctype html><html><body style="margin:0;padding:0;background:#F7FAF9;font-family:Inter,Arial,sans-serif;color:#0B1220;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F7FAF9;padding:24px 12px;">
      <tr><td align="center">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;background:#FFFFFF;border-radius:16px;border:1px solid #DCE7E3;overflow:hidden;">
          <tr><td style="background:linear-gradient(135deg,#0B5F58,#10B981);padding:28px 32px;color:#FFFFFF;">
            <div style="font-size:22px;font-weight:700;letter-spacing:-0.3px;">MortgagePath</div>
            <div style="font-size:13px;opacity:.9;margin-top:4px;">Your Mortgage Snapshot — educational guidance</div>
          </td></tr>
          <tr><td style="padding:28px 32px;">
            <h1 style="font-size:20px;margin:0 0 8px 0;color:#0B1220;">Your key figures</h1>
            <p style="margin:0 0 18px 0;color:#475569;font-size:14px;line-height:1.6;">Based on what you entered, here are the key figures lenders would typically look at. This is educational only and is not a mortgage offer or regulated advice.</p>
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
              <tr><td style="padding:10px 0;border-bottom:1px solid #DCE7E3;color:#475569;font-size:13px;">Estimated mortgage amount</td><td align="right" style="padding:10px 0;border-bottom:1px solid #DCE7E3;color:#0B1220;font-weight:600;">{gbp(r['loan_amount'])}</td></tr>
              <tr><td style="padding:10px 0;border-bottom:1px solid #DCE7E3;color:#475569;font-size:13px;">Estimated monthly repayment</td><td align="right" style="padding:10px 0;border-bottom:1px solid #DCE7E3;color:#0B1220;font-weight:600;">{gbp(r['monthly_repayment'])}</td></tr>
              <tr><td style="padding:10px 0;border-bottom:1px solid #DCE7E3;color:#475569;font-size:13px;">Loan-to-value (LTV)</td><td align="right" style="padding:10px 0;border-bottom:1px solid #DCE7E3;color:#0B1220;font-weight:600;">{r['ltv_pct']:.1f}%</td></tr>
              <tr><td style="padding:10px 0;color:#475569;font-size:13px;">Typical borrowing band (4–4.75× income)</td><td align="right" style="padding:10px 0;color:#0B1220;font-weight:600;">{gbp(r['typical_borrow_low'])} – {gbp(r['typical_borrow_high'])}</td></tr>
            </table>
            <h2 style="font-size:16px;margin:24px 0 6px 0;color:#0B1220;">Affordability</h2>
            <p style="margin:0 0 12px 0;color:#475569;font-size:14px;line-height:1.6;">{r['affordability_comment']}</p>
            <h2 style="font-size:16px;margin:18px 0 6px 0;color:#0B1220;">Deposit / equity</h2>
            <p style="margin:0 0 12px 0;color:#475569;font-size:14px;line-height:1.6;">{r['deposit_comment']}</p>
            <h2 style="font-size:16px;margin:18px 0 6px 0;color:#0B1220;">Loan-to-value</h2>
            <p style="margin:0 0 12px 0;color:#475569;font-size:14px;line-height:1.6;">{r['ltv_comment']}</p>
            <h2 style="font-size:16px;margin:18px 0 6px 0;color:#0B1220;">Suggested next steps</h2>
            <ul style="margin:0 0 18px 18px;padding:0;color:#475569;font-size:14px;line-height:1.7;">
              {''.join(f'<li>{step}</li>' for step in r['next_steps'])}
            </ul>
            <div style="margin:22px 0;text-align:center;">
              <a href="{site}" style="display:inline-block;background:#0F766E;color:#FFFFFF;text-decoration:none;padding:12px 22px;border-radius:9999px;font-weight:600;font-size:14px;">Visit MortgagePath</a>
            </div>
            <hr style="border:none;border-top:1px solid #DCE7E3;margin:20px 0;" />
            <h3 style="font-size:14px;margin:0 0 8px 0;color:#0B1220;">Helpful next steps from our partners</h3>
            <p style="margin:0 0 6px 0;font-size:13px;color:#475569;">• <a href="{site}#conveyancer" style="color:#0F766E;">Find a regulated conveyancer</a> for the legal side of buying or remortgaging.</p>
            <p style="margin:0 0 6px 0;font-size:13px;color:#475569;">• <a href="{site}#surveyor" style="color:#0F766E;">Book a RICS surveyor</a> to understand the property's condition.</p>
            <p style="margin:0 0 6px 0;font-size:13px;color:#475569;">• <a href="{site}/first-time-buyer-guide#schemes" style="color:#0F766E;">Open a Lifetime ISA</a> to claim the government's 25% bonus on qualifying first-home savings (partner coming soon).</p>
            <p style="margin:0 0 6px 0;font-size:13px;color:#475569;">• <a href="{site}/first-time-buyer-guide#energy" style="color:#0F766E;">Switch energy supplier</a> for a joining bonus when moving in (partner coming soon).</p>
            <p style="margin:14px 0 0 0;font-size:11px;color:#94A3B8;line-height:1.6;">MortgagePath provides educational information only and does not provide regulated mortgage advice. MortgagePath may receive a commission or referral fee if you choose to be introduced to a broker or partner. This does not affect the information provided. Affiliate links may earn us a small commission at no extra cost to you.</p>
          </td></tr>
        </table>
        <div style="font-size:11px;color:#94A3B8;margin-top:14px;">You received this email because you requested a Mortgage Snapshot at MortgagePath.</div>
      </td></tr>
    </table></body></html>"""


async def send_email(to: str, subject: str, html: str) -> Optional[str]:
    if not resend.api_key:
        logger.warning("RESEND_API_KEY missing — email to %s skipped (logged only)", to)
        return None
    try:
        params = {"from": SENDER_EMAIL, "to": [to], "subject": subject, "html": html}
        result = await asyncio.to_thread(resend.Emails.send, params)
        return (result or {}).get("id")
    except Exception as exc:  # noqa: BLE001
        logger.error("Resend send failed: %s", exc)
        return None


# ---------- Routes ----------
@api.get("/health")
async def health():
    return {"status": "ok", "service": "mortgagepath", "time": datetime.now(timezone.utc).isoformat()}


@api.post("/snapshot")
async def create_snapshot(payload: SnapshotIn):
    if not payload.consent:
        raise HTTPException(status_code=400, detail="Consent is required to receive the snapshot.")

    results = compute_snapshot(payload)
    doc = {
        "id": str(uuid.uuid4()),
        "created_at": datetime.now(timezone.utc).isoformat(),
        **payload.model_dump(),
        "results": results,
    }
    await db.snapshots.insert_one(doc)

    # Send user email
    html = snapshot_email_html(payload, results)
    email_id = await send_email(payload.email, "Your MortgagePath Mortgage Snapshot", html)

    # Notify ops if broker opt-in
    if payload.broker_optin:
        await send_email(
            OPTIN_INBOX,
            f"[Broker opt-in] New snapshot lead — {payload.email}",
            f"<p>New broker-introduction request.</p><pre style='font-family:Inter;font-size:13px;'>"
            f"Email: {payload.email}\nJourney: {payload.journey}\nProperty: £{payload.property_value:,.0f}\n"
            f"Loan: £{results['loan_amount']:,.0f}\nLTV: {results['ltv_pct']:.1f}%\n</pre>",
        )

    return {"id": doc["id"], "results": results, "email_sent": bool(email_id), "email_id": email_id}


@api.get("/snapshot/export")
async def export_snapshots():
    cursor = db.snapshots.find({}, {"_id": 0}).sort("created_at", -1)
    rows = await cursor.to_list(length=10000)
    buf = io.StringIO()
    headers = [
        "created_at", "id", "journey", "property_value", "deposit",
        "current_mortgage_balance", "term_years", "interest_rate",
        "income_1", "income_2", "monthly_commitments", "dependants",
        "email", "broker_optin", "loan_amount", "ltv_pct", "monthly_repayment",
    ]
    writer = csv.writer(buf)
    writer.writerow(headers)
    for d in rows:
        r = d.get("results", {})
        writer.writerow([
            d.get("created_at", ""), d.get("id", ""), d.get("journey", ""),
            d.get("property_value", ""), d.get("deposit", ""),
            d.get("current_mortgage_balance", ""), d.get("term_years", ""),
            d.get("interest_rate", ""), d.get("income_1", ""), d.get("income_2", ""),
            d.get("monthly_commitments", ""), d.get("dependants", ""),
            d.get("email", ""), d.get("broker_optin", ""),
            r.get("loan_amount", ""), r.get("ltv_pct", ""), r.get("monthly_repayment", ""),
        ])
    buf.seek(0)
    return StreamingResponse(
        iter([buf.getvalue()]),
        media_type="text/csv",
        headers={"Content-Disposition": "attachment; filename=mortgagepath_snapshots.csv"},
    )


@api.post("/contact")
async def submit_contact(payload: ContactIn):
    doc = {
        "id": str(uuid.uuid4()),
        "created_at": datetime.now(timezone.utc).isoformat(),
        **payload.model_dump(),
    }
    await db.contacts.insert_one(doc)

    html = f"""<div style="font-family:Inter,Arial,sans-serif;color:#0B1220;">
      <h2 style="color:#0F766E;">New contact form submission</h2>
      <p><b>Name:</b> {payload.name}</p>
      <p><b>Email:</b> {payload.email}</p>
      <p><b>Message:</b></p>
      <p style="background:#F7FAF9;border:1px solid #DCE7E3;border-radius:8px;padding:12px;white-space:pre-wrap;">{payload.message}</p>
    </div>"""
    await send_email(CONTACT_INBOX, f"MortgagePath contact — {payload.name}", html)
    return {"ok": True, "id": doc["id"]}


@api.post("/analytics/event")
async def log_event(payload: EventIn):
    await db.events.insert_one({
        "id": str(uuid.uuid4()),
        "created_at": datetime.now(timezone.utc).isoformat(),
        "name": payload.name,
        "properties": payload.properties or {},
    })
    return {"ok": True}


app.include_router(api)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get("CORS_ORIGINS", "*").split(","),
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
