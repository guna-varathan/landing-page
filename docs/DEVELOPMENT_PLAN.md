# Development Plan

**Project:** Masters’ Union University Landing Page Replica (HKBK Visual/Structural Reference × Masters’ Union Brand & Content)  
**Target Workspace:** `D:\programming\JavaScript\New folder`  
**Status:** Research Complete — Awaiting Approval Before Implementation  

---

## 1. Recommended Technical Architecture

- **Stack Recommendation:** **Vite + Vanilla HTML/CSS/ES Modules** (or **Vite + React** if component reuse / interactive modals & programme tabs are preferred; zero external CSS framework bloat so exact HKBK pixel proportions, custom `skew()` cards, angled hover gradients, and responsive grid rules stay 100% deterministic).
  - *Alternative Zero-Build Option:* Pure static `index.html` + modular `styles/` + `scripts/` ES modules served via any local dev server (`npx serve` / `vite`).
- **Fonts & Icons:**
  - Google Fonts / CSS imports for geometric sans (`Plus Jakarta Sans` / `Rubik` / `Aeonik` fallback stack) + editorial serif (`Fraunces` italic + regular for MU’s signature *Doing* / *Startups* / *Cohort* emphasis).
  - Crisp inline SVGs or Font Awesome / Remixicon CDN for UI glyphs (matching HKBK’s social icons, arrows, and dropdown carets without loading bloated icon packs).
- **Interactive Modules (Lightweight Native JS, No jQuery/Owl Dependency Required):**
  - Smooth horizontal carousels using CSS Scroll Snap + custom JS prev/next/autoplay controls (for Hero Slider, Highlights Carousel, Student Startups Carousel, and Alumni Testimonials).
  - `IntersectionObserver` for scroll-triggered KPI counter animations and sticky header state.
  - Tabbed / modal drawer interactions for Programme Explorer details, Full Story modals, Enquiry Form validation, Search overlay, and Mobile Sidenav.

---

## 2. Proposed File & Directory Structure

```text
New folder/
├── docs/
│   ├── WEBSITE_ANALYSIS.md
│   ├── DESIGN_MAPPING.md
│   └── DEVELOPMENT_PLAN.md
├── index.html
├── package.json                 (if Vite is approved)
├── src/
│   ├── styles/
│   │   ├── tokens.css           (MU color tokens, typography scale, spacing, radii, shadows)
│   │   ├── reset.css            (box-sizing, typography defaults, accessibility focus rings)
│   │   ├── header-footer.css    (2-tier sticky header, mega-menus, mobile drawer, 5-band footer)
│   │   └── sections.css         (12 main body bands + floating controls + responsive breakpoints)
│   ├── data/
│   │   └── mastersUnionData.js  (structured copy, metrics, programmes, startups, alumni, faculty, partners)
│   └── scripts/
│       ├── main.js              (app bootstrap & event delegation)
│       ├── header.js            (sticky transition, mega-menu hover/keyboard, mobile drawer, search)
│       ├── carousel.js          (reusable autoplay/drag/arrow carousel for Hero, Media, Stories, Voices)
│       ├── counters.js          (IntersectionObserver viewport counter animation)
│       └── forms.js             (footer enquiry form + newsletter validation & feedback states)
└── public/
    └── assets/                  (local fallbacks/icons if any remote MU CDN asset fails or is blocked)
```

---

## 3. Design Tokens (`src/styles/tokens.css`)

- **Color Tokens:**
  - `--mu-obsidian: #090909;`
  - `--mu-charcoal: #171717;`
  - `--mu-surface-dark: #1d1d1d;`
  - `--mu-pure-black: #010101;`
  - `--mu-white: #ffffff;`
  - `--mu-light-gray: #f4f4f4;`
  - `--mu-enquiry-bg: #f5f5f5;`
  - `--mu-gold: #f7d544;`
  - `--mu-amber: #e38330;`
  - `--mu-cyan: #39b6d8;`
  - `--mu-emerald: #1c7c54;`
  - `--mu-whatsapp: #03c241;`
  - `--mu-spectrum-gradient: linear-gradient(90deg, #39b6d8 0%, #1c7c54 35%, #f7d544 70%, #e38330 100%);`
- **Container & Spacing Tokens:**
  - `--container-main: 1270px;`
  - `--container-wide: 1395px;`
  - `--section-pad-y: 48px;`
  - `--z-tab: 8; --z-header: 9997; --z-fab: 9999;`

---

## 4. Section-by-Section Implementation Plan

### Section 0: Dual-Tier Sticky Header & Mobile Drawer (`header`)
- **Structure:** Fixed/sticky wrapper (`z-index: 9997`) containing `.top-header` (`~44–50px`, `#090909`, bottom `1px` spectrum hairline) and `.main-menu` (`~100–113px`, dark translucent gradient + `backdrop-filter: blur(6px)`).
- **Desktop Behavior:**
  - Top bar shows `MASTERS’ UNION UNIVERSITY` + `DLF CYBERPARK, GURUGRAM` on left and pipe-separated links (`Enterprise L&D | For Companies | Jobs | Events | Become a Master | Blog | Search`) on right.
  - Main nav shows animated MU GIF logo (`220px`), 8 nav items (`ABOUT US ▾`, `ACADEMICS ▾`, `ADMISSIONS ▾`, `INNOVATION ▾`, `CAREERS`, `FACULTY`, `STUDENT LIFE ▾`, `MU VENTURES`), and `#F7D544` `APPLY NOW` pill (`border-radius: 16px`).
  - Hover/click mega-menu (`max-width: 1000px`, `#F4F4F4` surface, `#CCCCCC` dividers, `#E38330` / `#090909` hover states) avoids HKBK’s sticky white flicker by cleanly transitioning `.sticky.fixed .main-menu` to solid `#090909` with subtle shadow.
- **Mobile (`<768px`):** Top `50px` `#F7D544` action bar (`Call Us` | WhatsApp | `Apply Now`), compact utility bar, search trigger, and hamburger button opening a slide-in `#090909` accordion drawer.

### Section 1: Hero Carousel & Floating Admission/Partner Card (`.home1`, `774px` desktop)
- **Structure:** Full-bleed horizontal slide track (`height: 774px` desktop, `540px` tablet/mobile) with 3 slides:
  1. `"Learn by Doing"` (italic serif *Doing* with spectrum underline) + DLF CyberPark dusk photo + `Download Yearbook ↗` sharp white CTA (`border-radius: 0`).
  2. `"40% CXOs. 30% Global Visiting Faculty."` + `View Faculty` CTA.
  3. `"Admissions 2026"` + pipe-separated programme track links (`BBA | B.TECH AI | PGD TBM | MBA FINANCE | EXECUTIVE`).
- **Floating Right Card (`.home-banner-links-fixed`):** `215px` wide translucent card (`rgba(9,9,9,0.72)`), `#171717` / `#090909` header `"▾ Admissions 2026"` with `2px solid #FFFFFF` bottom border, 3 hoverable deadline rows, and `"In association with"` `#E38330` vertical marquee (`@keyframes slide`, `8s linear infinite`) cycling corporate partner logos. Hidden or stacked cleanly below hero on `<992px`.

### Section 2: 5-Column Quick-Nav Bar (`.homebannermenu`, `44px`)
- **Structure:** Full-width `#090909` 5-column flex bar (`flex: 1 1 20%`, `1px solid rgba(255,255,255,0.25)` dividers): `UNDERGRADUATE`, `POSTGRADUATE`, `EXECUTIVE`, `INNOVATION LABS` (`#F7D544` text, `#FFFFFF` hover) + `APPLY NOW ▸` with angled `linear-gradient(30deg, #F7D544 52%, transparent 50%)` background. Wraps to 2-column / stacked grid on `<768px`.

### Section 3: Top KPI Stats Strip (`.top-placement-acre`, `108px`)
- **Structure:** Full-width `#F4F4F4` 3-column symmetric flex grid (`30px 40px` padding):
  - `33.39 LPA` — Average CTC in PGP Cohort
  - `₹60Cr+` — Funding Secured by Student Ventures
  - `500+` — CXOs & Mentors on Campus
- **Styling:** `48px` bold numerals (`#090909` or `#E38330`) + crisp `15px` captions; stacks vertically on `<768px`.

### Section 4: About Section (`.homeabout`, `351px`)
- **Structure:** `#FFFFFF` 2-column split (`45%` image / `55%` copy) inside `1270px` container.
- **Content:** Left DLF CyberPark campus visual; right `"LEARN BY DOING AT INDIA'S CORPORATE HUB"` (`20px` uppercase bold + `60×3px` `#F7D544` bar), two concise paragraphs on 40/30/30 faculty & Gurugram corporate hub, and `#39B6D8` `"Explore Our Story"` interactive drawer/link.

### Section 5: Programme Directory (`.home-coursesection`, `606px`)
- **Structure:** Full-width `#090909` 2-column split (`40%` left / `60%` right):
  - Left: `#F7D544` `"FIND THE PROGRAMME BUILT FOR DOERS."`, white summary, `"OR BROWSE BY:"` + 6 interactive pill-arrow links jumping/filtering to experiential pillars.
  - Right: 3 stacked white rectangular category badges (`UNDERGRADUATE`, `POSTGRADUATE`, `EXECUTIVE & SPECIALISED`) + `#F7D544` subheadings + pipe-separated programme links with `1px dotted #F7D544` underlines (`#E38330` hover) and click-to-preview programme details modal.

### Section 6: 2×2 Experiential Highlights & Campus News Split (`.placementsnewsSection`, `769px`)
- **Structure:** Full-bleed asymmetric `60% / 40%` split:
  - Left 2×2 grid: 1 solid `#E38330` headline tile (`"BUILD REAL STARTUPS, NOT PROJECTS"`) + 3 photo-scrim tiles (`VENTURE INITIATION`, `DEMO DAY & VC PITCHES`, `₹5CR INVESTMENT FUND`) with sharp `#E38330` `VIEW MORE` buttons.
  - Right feed (`"ADMISSIONS & CAMPUS UPDATES"`): 5 stacked rows with `#404040` date/tag box + `2px solid #F7D544` left border, bold `13px` title, 1-line truncated summary, `#39B6D8` right-border hover highlight, and bottom `#39B6D8` `"VIEW MORE..."` pill.

### Section 7: Thought Leadership & Venture Highlights Carousel (`.newsSection`, `643px`)
- **Structure:** `#FFFFFF` band, centered heading + yellow bar, 3-column responsive card carousel:
  - Card anatomy matches HKBK: top `16:10` media thumbnail, angled white edge (`transform: skew(0, 6deg)`), overlapping `60×60px` `#39B6D8` circle badge (`PODCAST` / `SHARK TANK` / `VC PITCH` / `MAGAZINE`), date/tag, bold title, 3-line clamped summary, and `#39B6D8` action arrow.
  - Content: Dr. Nandini Seth (TRS), Rajiv Gupta (Figuring It Out), Shark Tank Campus Special, Seeds AI VC Pitch, *Scratch* Magazine.

### Section 8: Student Startups & Founder Stories (`.studentstoriesSection`, `595px`)
- **Structure:** `#FFFFFF` band, `2.5`-card horizontal carousel (`1` full card on mobile):
  - `80%`-width square/portrait startup/founder image overlapped by an offset white card (`margin: -16% 5px 5px 24%`, `border-radius: 5px`, `box-shadow: 0 0 8px #0003`, `padding: 20px`).
  - Content: HookD (Dia Goel), Meta Fashion (Arjun Goel), Bullspree (Dharmil Bavishi), HiveSchool (Nikhil Gaur), MemoTag (Reyansh Juneja) with `#E38330` name, cohort/Shark Tank badge, clamped story, and `#39B6D8` `"FULL STORY"` modal trigger.

### Section 9: 3-Card Utility Strip (`.home-hkbkinfo`, `252px`)
- **Structure:** Centered `1270px` container with 3 equal rounded cards (`border-radius: 5px`, `gap: 20px`):
  - Card 1 (`#171717`, `#FFFFFF` text, `#F7D544` links): `"Find Your Programme:"` + 4 category links.
  - Card 2 (`#F7D544`, `#090909` text): `"40% CXO Practitioners, 30% Full-Time, 30% Visiting Faculty from Harvard, Stanford, Wharton & MIT Sloan."` + `"View Faculty ↗"`.
  - Card 3 (`#171717`, `#FFFFFF` text, `#F7D544` links): `"Experience DLF CyberPark Campus"` + Visit CTA & `info@mastersunion.org`.
- **Interaction:** Smooth color inversion on hover matching HKBK’s card swap effect.

### Section 10: Outcomes Counter Row (`.service.small-section`, `261px`)
- **Structure:** `#FFFFFF` band, 5-column symmetric `.or-card` grid (`1fr` × 5 on desktop, 2-col/1-col on smaller viewports):
  - `₹1.5Cr+` (Student Grants) | `₹60Cr+` (Startup Funding) | `35+` (Global PGP Offers) | `250+` (CXOs on Campus) | `500+` (On-Demand Mentors).
- **Styling & JS:** Sharp corners, `2px solid #E38330` bottom border, `0 0 8px #0003` shadow (`0 8px 16px #0003` hover), `IntersectionObserver` count-up from `0` on first viewport entry.

### Section 11: Placement & Corporate Partners Band (`.alumini-placements`, `471px`)
- **Structure:** Full-bleed `#171717` obsidian 2-column split:
  - Left (`"Placement & Venture Statistics"`): `#F7D544` heading + gold `<hr>` + white subheading + 2×2 gold-bordered (`#F7D544`) cross-grid (`33.39 LPA` Avg PGP CTC | `300+` Consulting Clients/Yr | `₹5Cr` Student Fund `65%+` Returns | `50+` Global Immersions).
  - Right (`"Co-Created & Hiring Partners"`): 3×4 grid of 12 white-outlined pill badges (`border-radius: 35px`) displaying crisp partner wordmarks/logos (McKinsey, Microsoft, Meta, Apple, PwC, Morgan Stanley, BCG, EY, Flipkart, Zomato, Accel, Peak XV).

### Section 12: Career Outcomes & Alumni Voices Carousel (`.testimonials`, `546px`)
- **Structure:** `#FFFFFF` band, 2-column carousel (`1`-column on `<768px`):
  - Centered circular portrait (`border-radius: 50%`, subtle grayscale-to-color hover), `#E38330` quote icon, alumni name, current company & `"Previously at ..."` chip (Shruti Kumari, Manya Parmar, Apurv Rathore, Gautam Marwah, Radika Agarwal, Tilottama Ghosh), and centered quote framed by `45px` `#E38330` italic quotation marks.

### Section 13: 5-Band Footer & Persistent Controls (`footer.footer-dark`)
1. **Quick Enquiry & Flagship Programmes (`#F5F5F5`):** Native accessible HTML5 form (`col-md-4`) + 2-column 8-item programme arrow grid (`col-md-7`).
2. **Social & CTA Strip (`#E38330`):** Circular `#171717` social icons + 3 angled-gradient pill CTAs (`BOOK A VISIT`, `DOWNLOAD YEARBOOK`, `APPLY NOW`).
3. **About, Newsletter & Sitemap (`#090909` + `#171717`):** Dark left `.about-column` with MU logo + *Union Press* newsletter subscription input + 4 sitemap columns (`ABOUT US`, `ACADEMICS`, `INNOVATION`, `OTHER LINKS`) + EFMD/AACSB/NSDC accreditation strip.
4. **4 Contact Cards (`#171717` / `#1D1D1D`):** `CAMPUS`, `CAREERS & PLACEMENTS`, `GENERAL ENQUIRIES`, `ADMISSIONS 2026`.
5. **Sub-Footer (`#010101`):** Copyright & legal links.
- **Persistent Controls:** Rotated right-edge `"Book a Visit / Apply"` `#F7D544` tab (`z-index: 8`), bottom-right `#E38330` scroll-to-top button (`z-index: 9999`), and `#03c241` WhatsApp/Connect FAB.

---

## 5. Phased Implementation Roadmap & QA Plan

1. **Phase 1 — Project Scaffold & Design Tokens:** Initialize project files (`index.html`, `tokens.css`, `reset.css`, `mastersUnionData.js`), configure typography imports, and lock down responsive container/spacing variables.
2. **Phase 2 — Header, Hero & Above-the-Fold:** Build 2-tier sticky header, mega-menus, mobile drawer, 3-slide hero carousel, floating right admission/partner marquee card, 5-column quick-nav bar, and 3-column KPI strip.
3. **Phase 3 — Core Editorial & Experiential Bands:** Build About section, dark Programme Directory (with interactive programme preview modal), 2×2 Experiential Highlights + Updates list, and skewed-edge Thought Leadership carousel.
4. **Phase 4 — Venture Proof, Counters & Placements:** Build offset Student Startups carousel (with Full Story modal), 3-card color-inverting strip, animated 5-card counter row, `#171717` 2×2/3×4 Placements & Partners band, and Alumni Voices carousel.
5. **Phase 5 — 5-Band Footer & Floating Controls:** Build native Enquiry form + Flagship Programmes list, Orange Social/CTA bar, About/Newsletter/Sitemap + EFMD/AACSB/NSDC strip, 4 Contact cards, Sub-footer, and rotated side tab + FABs.
6. **Phase 6 — Browser Verification & Responsive Audit:**
   - Verify rendered page in live browser across desktop (`1440×900`), tablet (`1024×768`), and mobile (`390×844` / `720px`).
   - Confirm zero horizontal overflow, zero broken images (`naturalWidth > 0` or clean fallback), working carousels/counters/modals/forms, keyboard navigation, and accessible contrast.
