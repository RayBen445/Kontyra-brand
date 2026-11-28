var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  KONTYRA_ECOSYSTEM_APPS: () => KONTYRA_ECOSYSTEM_APPS,
  KontyraLoader: () => KontyraLoader,
  KontyraLogo: () => KontyraLogo,
  MobileNavbar: () => MobileNavbar
});
module.exports = __toCommonJS(index_exports);

// src/components/KontyraLogo.tsx
var import_jsx_runtime = require("react/jsx-runtime");
var KontyraLogo = ({
  className = "w-6 h-6",
  size
}) => {
  const sizeStyle = size ? { width: typeof size === "number" ? `${size}px` : size, height: "auto" } : void 0;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    "svg",
    {
      viewBox: "0 0 866 491",
      className,
      style: sizeStyle,
      fill: "currentColor",
      xmlns: "http://www.w3.org/2000/svg",
      role: "img",
      "aria-label": "Kontyra",
      children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "path",
        {
          d: "M 311 241 L 330 260 L 534 447 L 558 463 L 576 472 L 604 482 L 627 487 L 664 490 L 705 486 L 730 480 L 747 474 L 783 456 L 813 433 L 833 410 L 849 383 L 858 360 L 863 340 L 865 324 L 865 301 L 861 273 L 850 239 L 835 212 L 815 188 L 789 167 L 763 153 L 730 143 L 701 139 L 665 140 L 636 146 L 606 157 L 582 170 L 550 193 L 509 230 L 468 271 L 474 277 L 582 206 L 611 191 L 638 182 L 667 178 L 699 180 L 717 184 L 734 190 L 752 199 L 764 207 L 776 217 L 790 232 L 801 248 L 807 260 L 812 273 L 817 293 L 818 324 L 816 336 L 808 360 L 801 373 L 792 386 L 775 404 L 750 422 L 729 432 L 711 438 L 685 443 L 671 443 L 670 444 L 653 443 L 623 437 L 604 430 L 587 421 L 563 403 L 387 240 L 619 27 L 537 27 L 461 101 Z M 269 0 L 226 1 L 196 6 L 178 11 L 153 20 L 134 29 L 115 40 L 91 57 L 76 70 L 58 89 L 46 104 L 30 129 L 15 161 L 8 182 L 1 215 L 1 225 L 0 226 L 1 266 L 5 289 L 11 311 L 22 339 L 32 358 L 47 381 L 59 396 L 87 424 L 108 440 L 131 454 L 152 464 L 177 473 L 202 479 L 224 482 L 252 483 L 253 482 L 275 481 L 303 475 L 334 464 L 359 451 L 384 434 L 407 414 L 426 394 L 428 390 L 424 388 L 394 406 L 366 420 L 339 431 L 317 438 L 277 445 L 231 444 L 205 439 L 173 428 L 153 418 L 137 408 L 117 392 L 96 371 L 77 345 L 62 316 L 54 294 L 50 278 L 47 258 L 47 223 L 54 189 L 64 162 L 78 136 L 93 116 L 119 90 L 136 77 L 154 66 L 185 52 L 209 45 L 233 41 L 262 40 L 263 41 L 285 42 L 313 48 L 328 53 L 360 68 L 390 88 L 411 107 L 433 87 L 423 74 L 396 49 L 375 34 L 356 23 L 333 13 L 300 4 Z",
          fill: "currentColor",
          fillRule: "evenodd",
          clipRule: "evenodd"
        }
      )
    }
  );
};

// src/components/KontyraLoader.tsx
var import_jsx_runtime2 = require("react/jsx-runtime");
var KontyraLoader = ({
  variant = "neural-pulse",
  size = "md",
  label,
  className = "",
  customLogoNode
}) => {
  const sizeMap = {
    sm: "w-5 h-5",
    md: "w-8 h-8",
    lg: "w-12 h-12",
    xl: "w-16 h-16"
  };
  if (variant === "micro") {
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: `inline-flex items-center gap-2 ${className}`, children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "w-3.5 h-3.5 border-2 border-white/20 border-t-white rounded-full animate-spin shrink-0" }),
      label && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: label })
    ] });
  }
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: `flex flex-col items-center justify-center gap-3 ${className}`, children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "relative flex items-center justify-center", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: `${sizeMap[size]} border-2 border-white/20 border-t-white rounded-full animate-spin` }) }),
    label && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "text-xs font-mono text-zinc-400 animate-pulse", children: label })
  ] });
};

// src/components/MobileNavbar.tsx
var import_react = require("react");
var import_lucide_react = require("lucide-react");
var import_jsx_runtime3 = require("react/jsx-runtime");
var KONTYRA_ECOSYSTEM_APPS = [
  {
    id: "accounts",
    name: "Kontyra Accounts",
    tagline: "Single Sign-On, Passkeys & Cloud ID",
    url: "https://accounts.kontyra.name.ng",
    badge: "Identity",
    color: "from-emerald-500 to-teal-700",
    icon: import_lucide_react.ShieldCheck
  },
  {
    id: "devos",
    name: "DevOS Platform",
    tagline: "Cloud Code Sandboxes & DevOS Execution",
    url: "https://devos.kontyra.name.ng",
    badge: "Cloud IDE",
    color: "from-blue-600 to-indigo-700",
    icon: import_lucide_react.Terminal
  },
  {
    id: "reastudia",
    name: "REASTUDIA",
    tagline: "Serialized Web Novels & Reading Sanctuary",
    url: "https://reastudia.kontyra.name.ng",
    badge: "Reading",
    color: "from-amber-500 to-yellow-600",
    icon: import_lucide_react.BookOpen
  },
  {
    id: "novelora",
    name: "Novelora",
    tagline: "Literary Publishing & Author Studio",
    url: "https://novelora.kontyra.name.ng",
    badge: "Studio",
    color: "from-amber-600 to-yellow-700",
    icon: import_lucide_react.Feather
  },
  {
    id: "kora",
    name: "Kora AI",
    tagline: "Neural Agent & Model Intelligence",
    url: "https://kora.kontyra.name.ng",
    badge: "AI Agent",
    color: "from-purple-600 to-pink-600",
    icon: import_lucide_react.Sparkles
  },
  {
    id: "vux",
    name: "VUX Events",
    tagline: "Developer Summits, Community & Tickets",
    url: "https://vux.kontyra.name.ng",
    badge: "Events",
    color: "from-orange-500 to-red-600",
    icon: import_lucide_react.Zap
  },
  {
    id: "api",
    name: "Platform Gateway",
    tagline: "High-Throughput REST Engine & OAuth",
    url: "https://api.kontyra.name.ng",
    badge: "API v1",
    color: "from-cyan-500 to-blue-600",
    icon: import_lucide_react.Activity
  },
  {
    id: "docs",
    name: "Documentation",
    tagline: "API Reference, SDK Guides & Manuals",
    url: "https://docs.kontyra.name.ng",
    badge: "Docs",
    color: "from-zinc-700 to-zinc-900",
    icon: import_lucide_react.BookOpen
  },
  {
    id: "blog",
    name: "Engineering Blog",
    tagline: "Architecture, Releases & Systems",
    url: "https://blog.kontyra.name.ng",
    badge: "Blog",
    color: "from-amber-500 to-yellow-600",
    icon: import_lucide_react.Building2
  }
];
var MobileNavbar = ({
  appName,
  appBadge,
  logoUrl,
  customLogoNode,
  accentColor = "#10B981",
  navGroups,
  actionsSlot,
  user,
  onSignIn,
  onSignOut,
  onNavigate
}) => {
  const [isOpen, setIsOpen] = (0, import_react.useState)(false);
  const [appSwitcherOpen, setAppSwitcherOpen] = (0, import_react.useState)(false);
  const switcherRef = (0, import_react.useRef)(null);
  (0, import_react.useEffect)(() => {
    function handleClickOutside(e) {
      if (switcherRef.current && !switcherRef.current.contains(e.target)) {
        setAppSwitcherOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  (0, import_react.useEffect)(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);
  const handleItemClick = (item) => {
    if (item.onClick) {
      item.onClick();
    } else if (item.href && onNavigate) {
      onNavigate(item.href);
    }
    setIsOpen(false);
  };
  const renderLogo = (idPrefix) => {
    if (customLogoNode) return customLogoNode;
    if (logoUrl) return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("img", { src: logoUrl, alt: appName, className: "w-5 h-5 object-contain" });
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(KontyraLogo, { className: "w-6 h-6", idPrefix });
  };
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("header", { className: "md:hidden sticky top-0 z-40 h-14 w-full bg-black/85 backdrop-blur-xl border-b border-white/[0.08] px-4 flex items-center justify-between", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "flex items-center gap-2.5", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "w-8 h-8 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center overflow-hidden shrink-0", children: renderLogo("nav-hdr-pkg") }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "flex items-center gap-1.5", children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "font-extrabold text-sm tracking-tight text-white", children: appName }),
          appBadge && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
            "span",
            {
              className: "text-[9px] font-mono uppercase px-1.5 py-0.5 rounded-full border",
              style: {
                color: accentColor,
                borderColor: `${accentColor}40`,
                backgroundColor: `${accentColor}10`
              },
              children: appBadge
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "flex items-center gap-2", children: [
        actionsSlot,
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "relative", ref: switcherRef, children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
            "button",
            {
              type: "button",
              onClick: () => setAppSwitcherOpen(!appSwitcherOpen),
              className: "p-2 text-zinc-300 hover:text-white bg-white/5 rounded-xl border border-white/10 active:scale-95 transition-all",
              title: "Kontyra Ecosystem Apps",
              "aria-label": "Kontyra Ecosystem Apps",
              children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react.LayoutGrid, { className: "w-4 h-4 text-zinc-300" })
            }
          ),
          appSwitcherOpen && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "absolute right-0 top-full mt-2 w-[300px] rounded-2xl bg-zinc-950/98 border border-white/15 shadow-2xl backdrop-blur-2xl p-3 z-50 animate-in fade-in zoom-in-95 duration-150", children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "flex items-center justify-between px-1 pb-2 mb-2 border-b border-white/5", children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "flex items-center gap-1.5", children: [
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "w-2 h-2 rounded-full animate-pulse", style: { backgroundColor: accentColor } }),
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "text-[10px] font-mono uppercase font-bold text-zinc-300 tracking-wider", children: "Ecosystem Apps" })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                "a",
                {
                  href: "https://accounts.kontyra.name.ng/dashboard#ecosystem",
                  target: "_blank",
                  rel: "noreferrer",
                  className: "text-[10px] font-semibold text-zinc-400 hover:text-white",
                  children: "Hub \u2192"
                }
              )
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "grid grid-cols-2 gap-1.5 max-h-[280px] overflow-y-auto", children: KONTYRA_ECOSYSTEM_APPS.map((app) => {
              const Icon = app.icon;
              return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
                "a",
                {
                  href: app.url,
                  target: "_blank",
                  rel: "noopener noreferrer",
                  onClick: () => setAppSwitcherOpen(false),
                  className: "flex flex-col justify-between p-2 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/5 transition-all",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "flex items-center justify-between mb-1", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                        "div",
                        {
                          className: `w-6 h-6 rounded-lg bg-gradient-to-br ${app.color} flex items-center justify-center text-white shrink-0`,
                          children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Icon, { className: "w-3 h-3" })
                        }
                      ),
                      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "text-[7px] font-mono uppercase px-1 py-0.5 rounded bg-white/5 text-zinc-400", children: app.badge })
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "text-[11px] font-bold text-white truncate", children: app.name })
                  ]
                },
                app.id
              );
            }) })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
          "button",
          {
            type: "button",
            onClick: () => setIsOpen(!isOpen),
            className: "w-9 h-9 flex flex-col items-center justify-center gap-1.5 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 active:scale-95 transition-all focus:outline-none",
            "aria-label": "Toggle Navigation Drawer",
            children: isOpen ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react.X, { className: "w-4 h-4 text-white" }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "flex flex-col items-start gap-1 w-5", children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "w-5 h-[2px] bg-white rounded-full transition-all" }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "flex items-center gap-1", children: [
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                  "span",
                  {
                    className: "w-1.5 h-1.5 rounded-full animate-pulse shrink-0",
                    style: {
                      backgroundColor: accentColor,
                      boxShadow: `0 0 6px ${accentColor}`
                    }
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "w-2.5 h-[2px] bg-white/70 rounded-full" })
              ] })
            ] })
          }
        )
      ] })
    ] }),
    isOpen && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "md:hidden fixed inset-0 z-50 flex flex-col justify-end", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
        "div",
        {
          className: "fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity animate-in fade-in duration-200",
          onClick: () => setIsOpen(false)
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "relative w-full max-h-[85vh] flex flex-col justify-between bg-zinc-950/98 border-t border-white/15 rounded-t-3xl p-5 shadow-2xl z-10 overflow-y-auto animate-in slide-in-from-bottom duration-300", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "w-10 h-1 rounded-full bg-white/20 hover:bg-white/40 mx-auto mb-4 shrink-0 transition-colors cursor-grab" }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "space-y-6", children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "flex items-center justify-between pb-4 border-b border-white/10", children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "flex items-center gap-2.5", children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "w-8 h-8 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center overflow-hidden", children: renderLogo("sheet-hdr-pkg") }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "font-extrabold text-sm tracking-tight text-white block", children: appName }),
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "text-[10px] font-mono text-zinc-400", children: "Kontyra Unified Navigation" })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              "button",
              {
                type: "button",
                onClick: () => setIsOpen(false),
                className: "p-1.5 rounded-xl bg-white/5 text-zinc-400 hover:text-white border border-white/10",
                children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react.X, { className: "w-4 h-4" })
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("nav", { className: "space-y-5", children: navGroups.map((group, gIdx) => /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "text-[10px] font-mono font-bold uppercase tracking-wider text-zinc-500 px-2", children: group.title }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "space-y-1", children: group.items.map((item) => {
              const Icon = item.icon;
              const isCurrent = item.isActive;
              return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
                "button",
                {
                  type: "button",
                  onClick: () => handleItemClick(item),
                  className: `group relative flex items-center justify-between w-full px-3 py-2.5 rounded-xl text-xs font-medium transition-all text-left overflow-hidden ${isCurrent ? "bg-white/10 text-white border border-white/10" : "text-zinc-400 hover:text-white hover:bg-white/[0.04]"}`,
                  children: [
                    isCurrent && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                      "div",
                      {
                        className: "absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 rounded-r-full",
                        style: {
                          backgroundColor: accentColor,
                          boxShadow: `0 0 8px ${accentColor}`
                        }
                      }
                    ),
                    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "flex items-center gap-3", children: [
                      Icon && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                        Icon,
                        {
                          className: `w-4 h-4 ${isCurrent ? "text-white" : "text-zinc-500 group-hover:text-zinc-300"}`
                        }
                      ),
                      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: item.label })
                    ] }),
                    item.badge && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "text-[9px] font-mono px-1.5 py-0.5 rounded bg-white/10 text-zinc-300", children: item.badge }),
                    item.external && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react.ExternalLink, { className: "w-3 h-3 text-zinc-500 group-hover:text-zinc-300" })
                  ]
                },
                item.id
              );
            }) })
          ] }, gIdx)) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "pt-4 mt-6 border-t border-white/10", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "p-3 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-between", children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "flex items-center gap-2.5 min-w-0", children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              "div",
              {
                className: "w-8 h-8 rounded-full border flex items-center justify-center shrink-0 overflow-hidden",
                style: {
                  borderColor: `${accentColor}40`,
                  backgroundColor: `${accentColor}10`
                },
                children: user?.avatarUrl ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("img", { src: user.avatarUrl, alt: "Avatar", className: "w-full h-full object-cover" }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react.User, { className: "w-4 h-4", style: { color: accentColor } })
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "min-w-0", children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "text-xs font-bold text-white truncate", children: user?.name || (user ? "Authenticated User" : "Guest") }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "text-[10px] font-mono text-zinc-400 truncate", children: user?.tier || "Kontyra Member" })
            ] })
          ] }),
          user ? onSignOut && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
            "button",
            {
              type: "button",
              onClick: () => {
                setIsOpen(false);
                onSignOut();
              },
              className: "p-2 text-zinc-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-xl transition-colors",
              title: "Sign Out",
              children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react.LogOut, { className: "w-4 h-4" })
            }
          ) : onSignIn && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
            "button",
            {
              type: "button",
              onClick: () => {
                setIsOpen(false);
                onSignIn();
              },
              className: "px-2.5 py-1 text-[11px] font-bold text-black bg-white hover:bg-zinc-200 rounded-lg transition-colors",
              children: "Sign In"
            }
          )
        ] }) })
      ] })
    ] })
  ] });
};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  KONTYRA_ECOSYSTEM_APPS,
  KontyraLoader,
  KontyraLogo,
  MobileNavbar
});
