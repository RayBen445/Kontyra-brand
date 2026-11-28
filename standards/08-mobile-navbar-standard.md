# Standard 08: Universal Mobile Navigation & Loading State Standard

This document establishes the mandatory visual, dimensional, and behavioral specification for mobile navigation and brand loading states across all Kontyra products (DevOS, REASTUDIA, Novelora, Accounts, Kora AI, VUX Events).

---

## 1. Mobile Navigation Dimensions & Surfaces

| Property | Value | Tailwind Class | Architectural Rule |
| :--- | :--- | :--- | :--- |
| **Mobile Bar Height** | `56px` | `h-14` / `min-h-[56px]` | Flush edge-to-edge compact header on phones |
| **Desktop Bar Height** | `64px` | `h-16` | Standard top application bar |
| **Drawer Model** | **Bottom Sheet (Opens from Below)** | `fixed inset-x-0 bottom-0` | Vercel-style upward slide-in (`translate-y-full` &rarr; `translate-y-0`) |
| **Background Color** | Pure Black (`#000000` / `#07070a`) | `bg-black/85 backdrop-blur-xl` | High contrast, deep OLED blacks |
| **Menu Trigger Rule** | **Zero Triple Hamburgers (STRICTLY NO ☰)** | Custom Kontyra Trigger | Asymmetric Pulse Dash / Bento Matrix / Action Capsule |
| **Border Boundary** | Hairline 1px | `border-b border-white/[0.08]` | Subdued boundaries without heavy card wrappers |
| **Ecosystem Launcher** | 9-Dot Bento (`LayoutGrid`) | `w-4 h-4 text-zinc-300` | Mandatory in top bar across all Kontyra apps |
| **Tactile Feedback** | Top Centered Drag Handle Pill | `w-10 h-1 rounded-full bg-white/20` | Tactile thumb gesture affordance |

---

## 2. Menu Trigger Governance: No Triple Hamburgers

Generic 3-line horizontal hamburger icons (`☰`) are **strictly prohibited** in the Kontyra design language across all repositories and web properties.

Instead, mobile headers deploy **Kontyra Proprietary Triggers**:
1. **Asymmetric Pulse Dash (Primary Brand Standard)**: 
   - A sleek 20px top bar + an asymmetric 10px lower line anchored by a live product optic dot (`w-1.5 h-1.5 rounded-full bg-accent animate-pulse`).
   - Smoothly transforms into a crisp `✕` dismissal icon on drawer open.
2. **Bento Matrix (Secondary)**: 4-square or 9-square micro matrix with ecosystem brand accents.
3. **Action Capsule**: A low-profile pill trigger `[ ● Menu ]` with live status indicator.

---

## 3. Mobile Bottom Sheet Drawer (Vercel-Style: Opens from Below)

When the Asymmetric Pulse Dash is tapped:
- **Upward Slide Transition**: Slides smoothly upward from the bottom viewport boundary (`translate-y-full` &rarr; `translate-y-0`).
- **Tactile Drag Handle**: Centered tactile pill (`w-10 h-1 rounded-full bg-white/20 hover:bg-white/40`) at the top edge of the sheet for thumb gesture feedback.
- **Header**: Authentic Kontyra dual-loop logo mark + App Name + Dismiss pill button.
- **Categorized Link Groups**: Grouped with monospace uppercase headers (`text-[10px] font-mono text-zinc-500 uppercase tracking-wider`).
- **Active State Indicator**: Left border pill (`w-1 h-5 rounded-r-full`) matching the application's signature accent color with a subtle glow, accompanied by active white typography.
- **Bottom User Card**:
  - User Avatar (or typographic monogram) with colored hairline ring.
  - User Display Name and Tier/Role badge (e.g. `Kontyra Pro`, `Super Admin`, `Platform Reader`).
  - Quick Action (Sign In CTA or Sign Out icon button).

---

## 4. Product Signature Accent Palette

Every product maintains its distinct signature accent while adhering to pure black surfaces:

| Product | Accent Hex | Purpose |
| :--- | :--- | :--- |
| **DevOS Platform** | `#13D9F2` | Cloud IDE, Terminal & Containers |
| **Kontyra Accounts** | `#10B981` | Single Sign-On, SAML & Passkeys |
| **REASTUDIA** | `#D4AF37` | Canonical Reading, Literary Salon & Catalog |
| **Novelora** | `#D4AF37` | Author Writing Studio & Editorial |
| **Kora AI** | `#A855F7` | Neural Agent & Multimodal Intelligence |
| **VUX Events** | `#F97316` | Developer Summits & Ticketing |

---

## 5. Official Loading State Standard (Authentic Logo Geometry)

All loading states must strictly use the **authentic twin-loop Kontyra vector geometry** from `kontyra-gradient.svg`. Zero generic chevrons, circles, or spinners are allowed.

### Four Loading Archetypes:
1. **Neural Pulse (Core Boot)**:
   - Authentic dual-loop logo breathing (`scale(0.97)` &rarr; `scale(1.04)`) with volumetric dual-neon cyan/magenta atmospheric glows.
   - Dual concentric orbiting photon particle rings revolving clockwise and counter-clockwise.
2. **Laser Contour Trace (Execution & Build)**:
   - High-intensity laser beam traveling directly along the genuine SVG paths of the Kontyra twin loops using synchronized `stroke-dasharray` and `stroke-dashoffset`.
   - Cyan/Blue beam (`#13D9F2` &rarr; `#079BFF`) on the left loop; Violet/Neon Pink beam (`#1747F2` &rarr; `#E60082`) on the main loop, backed by a subtle ghost trace.
3. **Chromatic Aura Sweep (Security & Authentication)**:
   - 360-degree rotating conic gradient halo (`#13D9F2` &rarr; `#4B00E8` &rarr; `#E60082`) surrounding a frosted glass tile with specular logo glint.
4. **Kinetic Micro-Loader (In-Button & Inline Badges)**:
   - Compact 20px authentic logo with pulsing glow inside action buttons ("Authenticating...", "Minting Token...").

### Vector Snippet Reference:
```html
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 866 491" role="img" aria-label="Kontyra icon">
  <path d="M 311 241 L 330 260 L 534 447 L 558 463 L 576 472 L 604 482 L 627 487 L 664 490 L 705 486 L 730 480 L 747 474 L 783 456 L 813 433 L 833 410 L 849 383 L 858 360 L 863 340 L 865 324 L 865 301 L 861 273 L 850 239 L 835 212 L 815 188 L 789 167 L 763 153 L 730 143 L 701 139 L 665 140 L 636 146 L 606 157 L 582 170 L 550 193 L 509 230 L 468 271 L 474 277 L 582 206 L 611 191 L 638 182 L 667 178 L 699 180 L 717 184 L 734 190 L 752 199 L 764 207 L 776 217 L 790 232 L 801 248 L 807 260 L 812 273 L 817 293 L 818 324 L 816 336 L 808 360 L 801 373 L 792 386 L 775 404 L 750 422 L 729 432 L 711 438 L 685 443 L 671 443 L 670 444 L 653 443 L 623 437 L 604 430 L 587 421 L 563 403 L 387 240 L 619 27 L 537 27 L 461 101 Z M 269 0 L 226 1 L 196 6 L 178 11 L 153 20 L 134 29 L 115 40 L 91 57 L 76 70 L 58 89 L 46 104 L 30 129 L 15 161 L 8 182 L 1 215 L 1 225 L 0 226 L 1 266 L 5 289 L 11 311 L 22 339 L 32 358 L 47 381 L 59 396 L 87 424 L 108 440 L 131 454 L 152 464 L 177 473 L 202 479 L 224 482 L 252 483 L 253 482 L 275 481 L 303 475 L 334 464 L 359 451 L 384 434 L 407 414 L 426 394 L 428 390 L 424 388 L 394 406 L 366 420 L 339 431 L 317 438 L 277 445 L 231 444 L 205 439 L 173 428 L 153 418 L 137 408 L 117 392 L 96 371 L 77 345 L 62 316 L 54 294 L 50 278 L 47 258 L 47 223 L 54 189 L 64 162 L 78 136 L 93 116 L 119 90 L 136 77 L 154 66 L 185 52 L 209 45 L 233 41 L 262 40 L 263 41 L 285 42 L 313 48 L 328 53 L 360 68 L 390 88 L 411 107 L 433 87 L 423 74 L 396 49 L 375 34 L 356 23 L 333 13 L 300 4 Z" fill="#FFFFFF" fill-rule="evenodd" clip-rule="evenodd"/>
</svg>
```
```

---

## 6. Reusable Component Reference

The canonical component is maintained in:
- `design-system/navigation/MobileNavbar.tsx`
- `implementation/components/nav/MobileNavbar.tsx`

Interactive test and live verification page:
- `preview/navbar-showcase.html`
