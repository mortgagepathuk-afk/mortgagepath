# MortgagePath — Product Requirements

## Original problem statement
Polished UK mortgage education website "MortgagePath" — trust-first, calm, educational only. UK English, mobile-responsive. Mortgage Snapshot must work end-to-end: Form → Email capture → Optional broker opt-in → Results → Automatic email sent → Data stored. Mortgage Calculator with overpayment. First-Time Buyer + Remortgage guides, FAQs, Contact, Legal pages. Strict compliance language (no advice / no approval / no recommendation).

## Architecture
- Frontend: React 19, react-router-dom 7, Tailwind 3, Sonner toasts, shadcn UI components, lucide-react icons. Fonts: Sora (headings) + Inter (body).
- Backend: FastAPI + Motor (MongoDB) + Resend (transactional email).
- Storage: MongoDB collections `snapshots`, `contacts`, `events`. CSV export endpoint `/api/snapshot/export` (Google Sheets to be wired later).
- Analytics: Lightweight events to backend + optional GA4 (`window.gtag`) hook.

## Core requirements (static)
- Brand palette enforced (#0B5F58 / #0F766E / #10B981 / #F7FAF9 / #FFFFFF / #0B1220 / #475569 / #DCE7E3)
- UK spelling and educational tone throughout (no "advice", "approval", "guaranteed", "best lender")
- Compliance strip + footer commission disclosure on every page
- Mobile responsive

## Implemented (2026-02)
- Homepage: hero with gradient + noise, mini calculator, two feature cards, how-it-works, question grid, journey shortcuts
- Mortgage Calculator: full + overpayment + LTV; "I know my mortgage amount" toggle
- Mortgage Snapshot: 4-step wizard (journey → property → income → email+consent → results), backend `/api/snapshot` computes loan, LTV, monthly repayment, typical borrowing band, 3 commentary paragraphs, next steps, sends HTML email via Resend, stores submission in MongoDB; broker opt-in notifies ops inbox
- First-Time Buyer Guide: 11 sections with sticky TOC and affiliate placeholders (conveyancer, surveyor, Octopus Energy with £50 credit)
- Remortgage Guide: 8 sections with sticky TOC
- FAQs: 8 items in shadcn Accordion
- Contact page: form posts to `/api/contact`, stores in DB and emails CONTACT_INBOX
- Legal pages: Privacy / Cookie / Terms (shared component, dynamic slug)
- Backend endpoints: `/api/health`, `/api/snapshot`, `/api/snapshot/export`, `/api/contact`, `/api/analytics/event`

## Backlog (P1)
- Google Sheets live sync (currently CSV export only)
- GA4 measurement ID injection + cookie consent banner
- Logo asset/SVG (currently typographic wordmark)
- Affiliate partner links populated (currently placeholders, except Octopus link)
- Honeypot/rate-limiting on public POST endpoints

## Backlog (P2)
- Save & resume Snapshot via magic link
- Stamp Duty calculator (UK SDLT bands)
- "Speak to a broker" booking widget
- Server-side PDF copy of Snapshot

## Next actions
- Confirm Resend domain `mail.mortgagepath.uk` is verified so production sends succeed
- Provide GA4 ID for analytics
- Wire Google Sheets when service account JSON is available
EOF
