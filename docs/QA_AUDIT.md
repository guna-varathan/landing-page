# Interactive Elements & Accessibility QA Audit

**Application Under Test:** `http://localhost:5173/` (Masters’ Union University Landing Page — Sections 0–5 + Footer Enquiry Form)  
**Viewports Tested:** Desktop (`1440×900`) & Mobile (`390×844`)  
**Audit Date:** December 1, 2026  
**Overall Result:** PASS (All discovered issues fixed and re-verified)

---

## 1. Issues Discovered & Fixed During Audit

| # | Area | Issue Found | Fix Implemented |
|---|---|---|---|
| 1 | **Navigation & Anchor Links** | Several links in `UTILITY_LINKS`, `PRIMARY_NAV`, `HERO_SLIDES`, `FOOTER_COLUMNS`, and `SEARCH_SUGGESTIONS` pointed to unbuilt `#hash` IDs (`#enterprise`, `#for-companies`, `#admissions`, `#enquiry`, `#faculty`, `#startups`, etc.). | Mapped utility links to verified external `https://mastersunion.org/...` pages, created `#enquiry` and `#kpi-outcomes` landmarks, and routed all internal hash links strictly to existing DOM IDs (`#top`, `#about`, `#kpi-outcomes`, `#programmes`, `#directory-*`, `#upcoming-sections`, `#enquiry`, `#footer`). |
| 2 | **Scroll Offset Under Fixed Header** | Clicking anchor links scrolled target headings behind the `145px`–`165px` fixed sticky header. | Added `[id] { scroll-margin-top: 156px; }` (`176px` on `<768px`) in `src/styles/layout.css` so target headings land cleanly below the header. |
| 3 | **Dropdown Keyboard Exit & Entry** | Tabbing out of a click-opened mega-menu left it open; pressing `ArrowDown` on a trigger didn't move focus into the submenu. | Added `onBlur` container focus-exit dismissal and `ArrowDown` trigger-to-first-link focus transfer in `NavMenu.jsx`. |
| 4 | **Mobile Drawer Accordions** | Mobile submenu groups were flat lists rather than collapsible accordions. | Converted category groups (`About Us`, `Academics`, `Admissions`, `Innovation`, `Student Life`) into accessible accordion buttons (`aria-expanded`, `aria-controls`) in `MobileDrawer.jsx`. |
| 5 | **Hero Carousel Tablist Keyboarding** | Slide indicator tabs lacked `ArrowLeft`/`ArrowRight`/`Home`/`End` keyboard navigation and `aria-controls` panel binding. | Added `id="hero-slide-panel"`, `role="tabpanel"`, `aria-controls`, roving `tabIndex`, and `ArrowLeft`/`ArrowRight`/`Home`/`End` support in `HeroSection.jsx`, plus `44×44px` control sizing in `hero.css`. |
| 6 | **Admissions Form & Validation** | `#enquiry` target and interactive form validation did not yet exist in `SiteFooter.jsx`. | Implemented Band 1 accessible Quick Admissions Enquiry Form (`#enquiry`) with explicit `<label>`s, `aria-invalid`, `aria-describedby`, `role="alert"` inline validation errors, focus-on-first-error, and `role="status"` confirmation + reset. |
| 7 | **External Link Screen-Reader Announcements** | External `target="_blank"` links lacked explicit `(opens in a new tab)` `aria-label` attributes (and `SearchModal.jsx` lacked `.sr-only` text). | Added `rel="noopener noreferrer"` plus both `aria-label` `(opens in a new tab)` and `.sr-only` indicators across `Button.jsx`, `SiteHeader.jsx`, `NavMenu.jsx`, `MobileDrawer.jsx`, `SearchModal.jsx`, and `SiteFooter.jsx`. |

---

## 2. Final Verification Matrix (Post-Final Edit)

| Checklist Category | Desktop (`1440×900`) | Mobile (`390×844`) | Observed Evidence |
|---|---|---|---|
| **Console & Network** | PASS | PASS | `0` console errors, `0` uncaught page errors, `50/50` requests HTTP `200`. |
| **Navigation & In-Page Links** | PASS | PASS | All visible `#hash` links resolve to active DOM IDs; `Back to Top ↑` returns to `y = 0`. |
| **Dropdown Mega-Menus** | PASS | N/A | Hover, click-pin, `ArrowDown` into first link, `Tab` exit auto-close, `Escape` focus return verified. |
| **Mobile Navigation & Accordions** | N/A | PASS | Action strip, Search trigger, `44×44px` hamburger, focus-trapped drawer, accordion `aria-expanded`, `Escape` focus return verified. |
| **Search Modal** | PASS | PASS | Filters live (`"MBA"` / `"B.Tech"` / `"Yearbook"`), `Escape` closes and returns focus. |
| **Buttons & Programme Quick-View Modal** | PASS | PASS | Dotted-underline programme buttons open `role="dialog"`; `Apply / Enquire` closes & scrolls to `#enquiry`; `Escape` restores focus. |
| **Forms & Validation (`#enquiry`)** | PASS | PASS | Empty submit focuses `#enquiry-fullName` and renders 5 `role="alert"` errors; invalid email/5-digit mobile flagged; valid submit shows `role="status"` confirmation + reset works. |
| **Carousels & Sliders** | PASS | PASS | Prev/Next buttons, `ArrowRight`/`ArrowLeft`/`End`/`Home` tablist keys, and `Pause`/`Play` toggle verified. |
| **Accordions / Disclosures** | PASS | PASS | About `40/30/30` disclosure toggles `aria-expanded` cleanly; MobileDrawer accordions toggle cleanly. |
| **Scroll Interactions** | PASS | PASS | `.site-header--scrolled` activates cleanly on scroll; `#programmes`, `#about`, `#enquiry` land at `y ≈ 156–159px` below header. |
| **Hover & Focus States** | PASS | PASS | Visible cyan `:focus-visible` outlines observed across links, buttons, tabs, and inputs. |
| **External Links** | PASS | PASS | Verified `rel="noopener noreferrer"` and `(opens in a new tab)` `aria-label` across utility bar (`5`), primary nav (`1`), mega-menus (`2`), search modal (`1`), mobile drawer (`3`), hero CTA (`1`), and footer (`2`). |
| **Mobile Overflow** | PASS | PASS | `0px` horizontal overflow (`1425px` document width on `1440×900`; `375px` width on `390×844`). |

---

## 3. Automated Checks (Post-Final Edit)
- `npm run lint` (`eslint .` with `eslint-plugin-jsx-a11y`): **0 errors, 0 warnings**
- `npm run build` (`vite build`): **Passed** (`58` modules transformed, `dist/` built in `5.31s`)
