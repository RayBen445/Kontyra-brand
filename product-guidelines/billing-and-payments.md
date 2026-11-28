# Kontyra Payment Gateway Architecture & Guidelines

Authoritative standard for payment gateway integration across the Kontyra ecosystem.

## 1. Overview & Providers

Kontyra supports unified billing, developer monetization, and customer subscription workflows via:

1. **Paystack (Live / Active)**
   - **Primary Region**: Nigeria / Africa / International Card Processing
   - **Status**: Live in production (`pk_live_*`, `sk_live_*`)
   - **Target Deployment**: Vercel `kontyra-accounts` (Accounts Hub / Billing Portal)
   - **Capabilities**: Checkout popup, recurring debit cards, bank transfers, USSD, transaction verification, webhooks.

2. **Flutterwave (Standby / Ecosystem Gateway)**
   - **Target Capabilities**: Multi-currency payouts, tokenized subscriptions, global card processing, wallet transfers.
   - **Status**: Pending credential population in environment vaults.

---

## 2. Environment Variables & Secret Vaulting

All live and test API keys are vaulted securely in `Kontyra-brand/.env` (strictly gitignored per platform security rules).

### Paystack Keys
| Variable Name | Client / Server | Description |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY` | Client (Public) | Loaded in frontend payment flows & Paystack inline modal |
| `PAYSTACK_SECRET_KEY` | Server (Private) | Used exclusively in API routes to initialize or verify transactions |

### Flutterwave Keys (When provisioned)
| Variable Name | Client / Server | Description |
| :--- | :--- | :--- |
| `FLUTTERWAVE_PUBLIC_KEY` | Client (Public) | Flutterwave standard inline payment modal |
| `FLUTTERWAVE_SECRET_KEY` | Server (Private) | Server-side transaction verification & charge endpoints |
| `FLUTTERWAVE_ENCRYPTION_KEY`| Server (Private) | Card encryption & tokenization |
| `FLUTTERWAVE_WEBHOOK_HASH` | Server (Private) | Webhook signature verification |

---

## 3. Architecture & Integration Pattern

```
[Client / DevOS / Console]
         │
         ▼
[https://accounts.kontyra.name.ng/billing]
         │ (Next.js API Route)
         ├──────────────────────────────┐
         ▼                              ▼
[Paystack API Engine]        [Database / Firestore]
  - Initialize Transaction     - Record Pending Transaction
  - Webhook Verification        - Update Account Subscription Tier
```

### Verification Rule (Mandatory)
Never trust transaction completion on the client alone. Always verify server-side:
```typescript
const verifyResponse = await fetch(`https://api.paystack.co/transaction/verify/${reference}`, {
  headers: {
    Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
  },
});
const result = await verifyResponse.json();
if (result.data.status === 'success') {
  // Fulfill subscription or credit account
}
```

---

## 4. Webhook Security
- Always validate the `x-paystack-signature` header against HMAC SHA512 hash using `PAYSTACK_SECRET_KEY`.
- Respond immediately with HTTP 200 before executing background reconciliation workflows.
