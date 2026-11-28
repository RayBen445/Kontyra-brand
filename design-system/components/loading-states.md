# Kontyra Loading State & Product Logo Standard

This document establishes the official visual, kinetic, and architectural standard for all loading states across the entire Kontyra ecosystem.

---

## 1. Golden Law: Products Must Use Their Own Logo for In-App Loading

> [!IMPORTANT]
> **EACH PRODUCT MUST USE ITS OWN LOGO FOR ITS LOADING STATES.**
> Individual Kontyra products (DevOS, REASTUDIA, Novelora, VUX Events, Kora AI, VyntaJobs, and Kontyra Accounts) must **never use generic spinning circles (`animate-spin border-t-white`) or generic shapes**. 
> Furthermore, in-app loading states must feature the **product's own official logo mark** rather than defaulting to the parent Kontyra logo, preserving brand recognition and product identity.

### Scope Matrix: When to Use Product Logo vs. Kontyra Parent Logo

| Context / Event | Logo to Display | Kinetic Archetype | Notes |
| :--- | :--- | :--- | :--- |
| **Product In-App Boot / Splash** | **Individual Product Logo** | Neural Pulse or Laser Contour Trace | Uses the product's own vector mark with its dedicated brand accent glow |
| **Product Route Transitions** | **Individual Product Logo** | Laser Contour Trace or Kinetic Micro-loader | Crisp, brand-grounded transition |
| **Product In-Button Actions** | **Individual Product Logo** | Kinetic Micro-loader | 18–20px compact pulsing product emblem |
| **Product Content / Data Fetching** | **Individual Product Logo** | Chromatic Aura Sweep or Skeleton Shimmer | Product-themed shimmer pass |
| **Cross-Product SSO & Handshake** | **Kontyra Parent Dual-Loop Logo** | Chromatic Aura Sweep or Neural Pulse | Cross-ecosystem identity & token minting |
| **Central Kontyra OS Boot** | **Kontyra Parent Dual-Loop Logo** | Neural Pulse & Laser Contour Trace | Platform root initialization |

### Product Logo & Accent Mapping for Loading States:

| Product | Product Logo Vector / Icon | Signature Accent | Laser / Glow Beam Colors |
| :--- | :--- | :--- | :--- |
| **DevOS Platform** | DevOS Slash / Terminal Mark (`/icons/devos_icon.svg`) | Electric Cyan (`#13D9F2`) | Cyan (`#13D9F2`) &rarr; Electric Sky (`#079BFF`) |
| **Kontyra Accounts** | Kontyra Security Shield / ID Mark (`/logo.svg`) | Trust Emerald (`#10B981`) | Emerald (`#10B981`) &rarr; Cyan (`#13D9F2`) |
| **REASTUDIA** | REASTUDIA Open Book / Monogram (`/icons/reastudia_icon.png`) | Sovereign Gold (`#D4AF37`) | Warm Gold (`#D4AF37`) &rarr; Warm Ivory (`#F5E8D0`) |
| **Novelora Studio** | Novelora Quill / Lore Mark (`/icons/novelora_icon.webp`) | Literary Gold (`#D4AF37`) | Gold (`#D4AF37`) &rarr; Amber (`#F59E0B`) |
| **Kora AI** | Kora Neural Sparkle / Orb Mark | Deep Violet (`#4B00E8`) | Violet (`#4B00E8`) &rarr; Magenta (`#B000D5`) |
| **VUX Events** | VUX Bolt / Access Ticket Mark (`/icons/vux_icon.svg`) | Neon Pink / Magenta (`#E60082`) | Magenta (`#E60082`) &rarr; Ticket Coral (`#F43F5E`) |
| **VyntaJobs** | Vynta Escrow Hexagon Mark (`/icons/vyntajobs_icon.svg`) | Marketplace Indigo (`#1747F2`) | Indigo (`#1747F2`) &rarr; Cyan (`#13D9F2`) |

---

## 2. The Four Official Loading Archetypes

Every product adapts these 4 kinetic archetypes to its **own SVG geometry** and **dedicated accent colors**:

### Archetype 1: Neural Pulse (Product Core Boot)
- **Use Case:** Initial application boot, workspace launch, full-page screen redirects.
- **Visuals:**
  - **Center:** The product's official logo mark gently breathing (`scale(0.97)` to `scale(1.04)`) with volumetric dual-neon atmospheric glow using the product's primary and secondary accents.
  - **Orbit 1:** Concentric photon particle ring revolving clockwise at `2.8s linear infinite`.
  - **Orbit 2:** Concentric photon particle ring revolving counter-clockwise at `3.6s cubic-bezier(0.4, 0, 0.2, 1)`.

### Archetype 2: Laser Contour Trace (Execution & Terminal Compilation)
- **Use Case:** Code compilation in DevOS, sandbox container build, manuscript export in Novelora, neural reasoning in Kora AI.
- **Visuals:**
  - A high-intensity laser beam travels directly along the vector contours (`stroke-dasharray` and `stroke-dashoffset`) of the product's own SVG mark!
  - Underneath: Faint ghost vector paths (`stroke="rgba(255, 255, 255, 0.08)" stroke-width="6"`).
  - Synchronized laser stroke highlighted by an SVG Gaussian blur glow filter (`stdDeviation="3.5"`).

### Archetype 3: Chromatic Aura Sweep (Security, Handshakes & Cards)
- **Use Case:** Passkey authentication, token exchange, credential validation cards.
- **Visuals:**
  - A 360-degree high-frequency rotating chromatic conic gradient halo (`conic-gradient`) tuned to the product's accent spectrum.
  - Encircles an inner frosted glass tile containing the product emblem with a specular light glint sweeping across its surface.

### Archetype 4: Kinetic Micro-Loader (In-Button & Inline Badges)
- **Use Case:** Form submission buttons ("Building Container...", "Minting Key...", "Publishing Chapter..."), list skeleton shimmers.
- **Visuals:**
  - **In-Button:** 18–20px compact product emblem with subtle kinetic breathing pulse and status label.
  - **Skeleton Shimmer:** Smooth 90-degree gradient wave passing over cards at `1.8s infinite` using product-accented tinted highlights rather than lifeless flat grey.

---

## 3. Parent Kontyra Logo Reference (Cross-App SSO & OS Boots)

For platform-level handshakes and cross-ecosystem routing:

```html
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 866 491" role="img" aria-label="Kontyra icon">
  <path d="M 311 241 L 330 260 L 534 447 L 558 463 L 576 472 L 604 482 L 627 487 L 664 490 L 705 486 L 730 480 L 747 474 L 783 456 L 813 433 L 833 410 L 849 383 L 858 360 L 863 340 L 865 324 L 865 301 L 861 273 L 850 239 L 835 212 L 815 188 L 789 167 L 763 153 L 730 143 L 701 139 L 665 140 L 636 146 L 606 157 L 582 170 L 550 193 L 509 230 L 468 271 L 474 277 L 582 206 L 611 191 L 638 182 L 667 178 L 699 180 L 717 184 L 734 190 L 752 199 L 764 207 L 776 217 L 790 232 L 801 248 L 807 260 L 812 273 L 817 293 L 818 324 L 816 336 L 808 360 L 801 373 L 792 386 L 775 404 L 750 422 L 729 432 L 711 438 L 685 443 L 671 443 L 670 444 L 653 443 L 623 437 L 604 430 L 587 421 L 563 403 L 387 240 L 619 27 L 537 27 L 461 101 Z M 269 0 L 226 1 L 196 6 L 178 11 L 153 20 L 134 29 L 115 40 L 91 57 L 76 70 L 58 89 L 46 104 L 30 129 L 15 161 L 8 182 L 1 215 L 1 225 L 0 226 L 1 266 L 5 289 L 11 311 L 22 339 L 32 358 L 47 381 L 59 396 L 87 424 L 108 440 L 131 454 L 152 464 L 177 473 L 202 479 L 224 482 L 252 483 L 253 482 L 275 481 L 303 475 L 334 464 L 359 451 L 384 434 L 407 414 L 426 394 L 428 390 L 424 388 L 394 406 L 366 420 L 339 431 L 317 438 L 277 445 L 231 444 L 205 439 L 173 428 L 153 418 L 137 408 L 117 392 L 96 371 L 77 345 L 62 316 L 54 294 L 50 278 L 47 258 L 47 223 L 54 189 L 64 162 L 78 136 L 93 116 L 119 90 L 136 77 L 154 66 L 185 52 L 209 45 L 233 41 L 262 40 L 263 41 L 285 42 L 313 48 L 328 53 L 360 68 L 390 88 L 411 107 L 433 87 L 423 74 L 396 49 L 375 34 L 356 23 L 333 13 L 300 4 Z" fill="#FFFFFF" fill-rule="evenodd" clip-rule="evenodd"/>
</svg>
```

---

## 4. Implementation Guidelines for Developers

When implementing a loading state in any Kontyra repository:
1. **Never import `Loader2` from lucide-react** as a standalone raw spinner.
2. Check the product you are building:
   - If in **DevOS**, import/render the DevOS logo contour or pulse.
   - If in **REASTUDIA**, import/render the REASTUDIA book mark.
   - If in **Novelora**, import/render the Novelora quill mark.
   - If in **Kontyra Accounts** (in-app dashboard), use the Kontyra Accounts shield/mark.
   - If in **SSO handoff (`/auth`)**, use the dual Kontyra & Target-App bridge visualization.
3. Apply the appropriate kinetic archetype (Neural Pulse, Laser Trace, Chromatic Sweep, or Micro-loader).

---

## 5. Interactive Reference & Preview

Test all 4 loaders live and simulate full product and platform loading sequences in:
- `Kontyra-brand`: `preview/navbar-showcase.html`
- `Kontyra Accounts`: `index.html`
