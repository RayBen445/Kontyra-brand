# Kontyra Ecosystem Unified Pricing & Billing Architecture
**Document Version:** 2.0.0 (Master Edition)  
**Status:** Approved Reference  
**Payment Gateway:** Paystack (`NGN`)  
**Currency:** Nigerian Naira (₦ / NGN)  
**Credential Vault:** `c:\Users\DELL\Documents\GitHub\Kontyra-brand\.env`

---

## 1. Executive Summary
This document serves as the authoritative commercial and billing master reference for the entire Kontyra ecosystem across all 8 commercial products.
All payments, subscriptions, and escrow milestones are settled through **Paystack (`NGN`)** via the centralized merchant credentials vaulted in `Kontyra-brand/.env`.

### Core Capabilities:
- **Unified IDP Billing Gateway (`accounts.kontyra.name.ng`):** Single checkout and receipt generation point for all client applications.
- **MicroVM & AI Compute Metering:** Safeguarded quota limits for DevOS and Kora to guarantee high profit margins.
- **Two-Sided Escrow & Milestone Funding:** VyntaJobs marketplace milestone security with automated platform fee splits.
- **Event Ticketing & Split Payments:** VUX Events commission collection on paid tickets and Pro Organizer subscriptions.
- **Serverless Form Ingestion Quotas:** Foryra spam defense and tiered submission limits.

---

## 2. Master Pricing Matrix Across All 8 Products

| # | Product / Service | Domain | Plan / Tier | Model | Monthly (NGN) | Annual (NGN) *(~20% Off)* | Core Quotas & Features |
| :- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | **Kontyra Accounts** | `accounts.kontyra.name.ng` | **Community Free** | Recurring | ₦0 | ₦0 | 1,000 MAU, 2 apps, Magic Links, Passkeys |
| | | | **Developer** | Recurring | **₦15,000** | **₦150,000** | 10k MAU, 5 apps, 100k API req/mo, custom registration fields |
| | | | **Growth** | Recurring | **₦45,000** | **₦450,000** | 25k MAU, 15 apps, 500k API req/mo, custom branding, audit logs |
| | | | **Business** | Recurring | **₦125,000** | **₦1,250,000** | 100k MAU, 50 apps, 2M req/mo, SAML & Google Workspace SSO |
| **2** | **DevOS Platform** | `devos.kontyra.name.ng` | **Community Free** | Recurring | ₦0 | ₦0 | 30 daily credits, 10 AI prompts/day, public sandboxes (10m idle sleep) |
| | | | **DevOS Starter** | Recurring | **₦5,000** | **₦50,000** | 250 daily credits, 150 AI runs/mo, 2GB RAM container (15m auto-suspend safeguard) |
| | | | **DevOS Pro (AI Builder)**| Recurring | **₦15,000** | **₦150,000** | 1,000 daily credits, 800 AI runs/mo, 4GB RAM, custom domains (30m auto-suspend) |
| | | | **Agency / Team Pass** | Recurring | **₦45,000** | **₦450,000** | 5 seats, 3k AI runs/mo, 8GB RAM cluster, private daemons, persistent standby |
| | | | *Founder Pass (Early Bird)*| Annual Drop | — | **₦50,000** *(One-off yr)*| First 100 devs, DevOS Pro for 1 year (₦5M capital target) |
| **3** | **Kora AI** | `kora.kontyra.name.ng` | **Community Free** | Recurring | ₦0 | ₦0 | 15 chats/day, 2 Vision scans/mo, 3 images/mo |
| | | | **Kora Pro** | Recurring | **₦6,500** | **₦65,000** | High-volume fair use (2,500 chats/mo), 50 Vision scans/mo, 100 images/mo, DevOS push |
| | | | **Kora Team / Dev** | Recurring | **₦22,000** | **₦220,000** | Priority GPU, 10,000 chats/mo, 200 Vision scans/mo, 400 images/mo, API access |
| **4** | **VyntaJobs** | `vyntajobs.kontyra.name.ng` | **Talent Free** | Recurring | ₦0 | ₦0 | Browse jobs, apply up to 10 jobs/month |
| | | | **Talent Pro** | Recurring | **₦3,500** | **₦35,000** | Unlimited proposals, verified badge, top placement |
| | | | **Featured Job Post** | One-Time | **₦5,000** | — | Top placement, highlighted badge, candidate email alert |
| | | | **Recruiter Pro** | Recurring | **₦25,000** | **₦250,000** | 5 active featured jobs/month, candidate filtering |
| | | | **Company Unlimited** | Recurring | **₦70,000** | **₦700,000** | Unlimited job postings, featured company spotlight |
| | | | **Escrow Service** | Transaction | **10% + 2.5%** | — | 2.5% client funding fee + 10% freelancer payout fee |
| **5** | **VUX Events** | `vux.kontyra.name.ng` | **Free Community** | Per Event | ₦0 | ₦0 | Up to 100 attendees, standard digital pass/RSVP |
| | | | **Ticket Fee** | Per Ticket | **2.5% + ₦100** | — | Paystack fee split on every paid ticket sold |
| | | | **Pro Organizer** | Recurring | **₦10,000** | **₦100,000** | Unlimited attendees, QR scanner app, custom badges |
| | | | **Enterprise Event**| Per Event | **₦35,000** | — | Custom event subdomain, 3D stage, VIP tiers |
| **6** | **Foryra** | `foryra.kontyra.name.ng` | **Starter (Free)** | Recurring | ₦0 | ₦0 | 250 submissions/mo, 2 projects, honeypot guard |
| | | | **Foryra Pro** | Recurring | **₦6,000** | **₦60,000** | 2,500 submissions/mo, 10 projects, auto-replies, webhooks |
| | | | **Foryra Scale** | Recurring | **₦20,000** | **₦200,000** | 15,000 submissions/mo, unlimited projects, priority SMTP |
| **7** | **Kontyra API Gateway** | `api.kontyra.name.ng` | **Hobby Free** | Recurring | ₦0 | ₦0 | 10k req/mo, 60 req/min rate limit |
| | | | **API Pro** | Recurring | **₦10,000** | **₦100,000** | 500k req/mo, high concurrency limits, SLA |
| | | | **API Scale** | Recurring | **₦35,000** | **₦350,000** | 2.5M req/mo, webhook routing, edge caching |
| **8** | **Kontyra Console** | `console.kontyra.name.ng` | **Starter / Solo** | Recurring | ₦0 | ₦0 | 1 developer workspace, 1 administrator |
| | | | **Team Workspace** | Recurring | **₦12,000** | **₦120,000** | 5 team members, shared billing, RBAC |
| | | | **Organization** | Recurring | **₦40,000** | **₦400,000** | Unlimited seats, centralized billing, audit logs |

---

## 3. Product Deep-Dive & Quota Architectures

### 3.1 DevOS Platform (`devos.kontyra.name.ng`)
- **Compute Credits:** 30 daily credits on Free, 250 on Starter, 1,000 on Pro, 3,000 on Team.
- **MicroVM Sandboxes:** 2GB RAM container for Starter, 4GB RAM container for Pro, 8GB RAM cluster for Agency.
- **Auto-Suspend Safeguards (Cost Protection):** Free sandboxes sleep after 10m idle; Starter auto-suspends after 15m idle; Pro after 30m idle; Team/Agency retains persistent standby daemons.
- **Kora AI Autopilot Mode:** Autonomous in-IDE agent executing multi-file refactoring and fixing terminal/build errors.
- **Live Deployments:** Auto-issuance of SSL and wildcard routing to `*.apps.kontyra.name.ng` and custom CNAME domains.

### 3.2 Kora AI (`Kora-by-Kontyra`)
- **Dual Inference Engine:** NanoKora-25M for edge zero-latency chat + Qwen2.5-Coder for heavy multi-file coding.
- **Fair-Use Safeguard:** 2,500 chats/mo on Kora Pro (soft ceiling) and 10,000 chats/mo on Team to prevent automated API loop drains.
- **Kora Vision (UI-to-Code):** Upload wireframes/mockups $\to$ clean Tailwind CSS & React code (`api/vision`).
- **Image Generation Studio:** Diffusion text-to-image generator for logos, brand graphics, and UI mockups.
- **Live Internet Scraping & Search:** Live DuckDuckGo search and clean text extraction (`trafilatura`).
- **Push-to-DevOS Bridge:** 1-click export of AI-generated applications directly into live DevOS containers.

### 3.3 VyntaJobs (`vyntajobs.kontyra.name.ng`)
- **Vynta Secure Escrow:** Client deposits funds into milestone escrow $\to$ freelancer submits work $\to$ client reviews and releases funds.
- **Ledger & Wallet:** Real-time balances, deposit logs, and automated payout records.
- **Revenue Split:** 2.5% client deposit fee + 10% platform fee on milestone completion.
- **Subscriptions & Listings:** ₦3,500/mo Talent Pro, ₦5,000 Featured Job Post, ₦25,000/mo Recruiter Pro.

### 3.4 VUX Events (`vux.kontyra.name.ng`)
- **Multi-Tier Tickets:** Free RSVP, Regular, VIP, and VVIP ticket types with capacity controls.
- **Encrypted QR Codes:** Instant in-app passbook and offline PDF downloads with barcode validation.
- **Check-In Scanner:** Door staff scanning tool for rapid guest entry.
- **Revenue Model:** 2.5% + ₦100 fee split per paid ticket + ₦10,000/mo Pro Organizer subscription.

### 3.5 Foryra (`foryra.kontyra.name.ng`)
- **Serverless Form Ingestion:** Simple `POST /api/v1/foryra/submit` with public API keys (`fy_live_...`).
- **Spam Defense:** Honeypot traps and bot filtering with zero quota deduction on blocked spam.
- **Branded Auto-Replies:** Customizable visitor confirmation emails with accent palettes and light/dark styling.
- **Tier Quotas:** 250/mo Free, 2,500/mo Pro (₦6k), 15,000/mo Scale (₦20k).

---

## 4. Centralized Paystack Integration Architecture

### 4.1 Plan Code Registry (`PLAN_PRICES`)
The central backend in `Kontyra Accounts` (`apps/api/v1/billing/paystack/initialize/route.ts`) registers and maps all plan IDs to Paystack transaction amounts:

```typescript
export const PLAN_PRICES: Record<string, { monthly: number; annual: number; name: string }> = {
  // Kontyra Accounts
  developer: { monthly: 15000, annual: 150000, name: "Developer Tier" },
  growth: { monthly: 45000, annual: 450000, name: "Growth Tier" },
  business: { monthly: 125000, annual: 1250000, name: "Business Tier" },

  // DevOS Platform
  devos_starter: { monthly: 5000, annual: 50000, name: "DevOS Starter" },
  devos_pro: { monthly: 15000, annual: 150000, name: "DevOS Pro (AI Builder)" },
  devos_team: { monthly: 45000, annual: 450000, name: "DevOS Agency Pass" },
  devos_founder: { monthly: 50000, annual: 50000, name: "DevOS Founder Pass" },

  // Kora AI
  kora_pro: { monthly: 6500, annual: 65000, name: "Kora Pro" },
  kora_team: { monthly: 22000, annual: 220000, name: "Kora Team / Dev" },

  // VyntaJobs
  vynta_talent_pro: { monthly: 3500, annual: 35000, name: "VyntaJobs Talent Pro" },
  vynta_featured_job: { monthly: 5000, annual: 5000, name: "VyntaJobs Featured Job" },
  vynta_recruiter: { monthly: 25000, annual: 250000, name: "VyntaJobs Recruiter Pro" },
  vynta_company: { monthly: 70000, annual: 700000, name: "VyntaJobs Company Unlimited" },

  // VUX Events
  vux_pro_organizer: { monthly: 10000, annual: 100000, name: "VUX Pro Organizer" },
  vux_enterprise_event: { monthly: 35000, annual: 35000, name: "VUX Enterprise Event Pass" },

  // Foryra
  foryra_pro: { monthly: 6000, annual: 60000, name: "Foryra Pro" },
  foryra_scale: { monthly: 20000, annual: 200000, name: "Foryra Scale" },

  // Kontyra API Gateway
  api_pro: { monthly: 10000, annual: 100000, name: "Kontyra API Pro" },
  api_scale: { monthly: 35000, annual: 350000, name: "Kontyra API Scale" },

  // Kontyra Console
  console_team: { monthly: 12000, annual: 120000, name: "Console Team Workspace" },
  console_org: { monthly: 40000, annual: 400000, name: "Console Organization" },
};
```

### 4.2 Webhook & Entitlement Provisioning Lifecycle
1. **User triggers checkout:** Any app calls `POST https://accounts.kontyra.name.ng/api/v1/billing/paystack/initialize`.
2. **Paystack processes payment:** Debit card / Bank transfer / USSD.
3. **Paystack hits webhook:** `POST https://accounts.kontyra.name.ng/api/v1/billing/paystack/webhook`.
4. **Signature check:** Verifies HMAC SHA512 signature using `PAYSTACK_SECRET_KEY`.
5. **Entitlement update:**
   - Updates `Users/{uid}` tier and renewal date in Firestore.
   - Updates `user_credits/{uid}` (allocating DevOS compute credits).
   - Updates `Organizations/{orgId}/Settings/Billing` for team plans.
6. **Receipt generation:** Generates official `Receipts/{receiptId}` (`KNT-YYYY-XXXXXX`) and dispatches branded email with verifiable PDF tax receipt.
