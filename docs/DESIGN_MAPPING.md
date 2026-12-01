# Design Mapping Specification

**Rule of Synthesis:**
- **Structural & Visual Architecture:** `https://www.hkbk.edu.in/` (accessed via `/justice`) — dictates page hierarchy, section count, grid proportions, spacing, card shapes, button geometry, interactive patterns, and footer composition.
- **Client Brand & Content:** `https://mastersunion.org/` — supplies brand identity, logo, color tokens, typography pairing, verified statistics, programmes, faculty/mentors, venture stories, placements, and media assets.

---

## 1. Brand, Colour & Typography Mapping

### 1.1 Colour Role Mapping (HKBK Structural Slots → Masters’ Union Palette)

| Structural Slot (HKBK Reference) | HKBK Hex | Mapped Masters’ Union Token | Rationale |
|---|---|---|---|
| Top Utility Bar (`header .top-header`) | `#a51c30` | `#090909` with bottom `1px` 4-stop gradient hairline (`#39B6D8 → #1C7C54 → #F7D544 → #E38330`) | Preserves HKBK’s high-contrast thin top bar while matching MU’s obsidian dark header |
| Main Nav Bar (`header .main-menu`) | `rgba(0,0,0,0.788)` gradient + blur | `linear-gradient(180deg, rgba(9,9,9,0.86) 75%, transparent)` + `backdrop-filter: blur(6px)` | Maintains transparent-over-hero feel and fixes HKBK’s sticky center-box flicker cleanly |
| Sticky Scrolled Nav (`sticky.fixed`) | `#ffffff` | `#090909` (or clean `#ffffff` with dark `#090909` logo/links) | Recommended: `#090909` sticky dark bar so MU’s white animated logo stays crisp at all scroll depths |
| Primary CTA Fill (`APPLY NOW`) | `#ffc804` | `#F7D544` (Gold) or `#FFFFFF` pill with 4-stop gradient border | Keeps HKBK’s high-visibility pill button in the top-right slot using MU’s signature gold/spectrum |
| Section Heading Underlines | `#ffc804` / `#ffcb03` | `#F7D544` or `linear-gradient(90deg, #39B6D8, #F7D544, #E38330)` (`60×3px`) | Translates HKBK’s signature short yellow bar beneath headings into MU’s spectrum accent |
| Primary KPI Numerals (Top Strip & Counters) | `#a51c30` | `#090909` numerals or `#E38330` / `#1C7C54` accent numerals | High editorial contrast on `#F4F4F4` and `#FFFFFF` surfaces |
| Dark Full-Bleed Band (`.bg-black`) | `#000000` | `#090909` (with `#171717` card/category surfaces) | Direct structural match to MU’s primary dark canvas |
| Accent CTA / Highlights (Unique `VIEW MORE`, Counter border, Footer Social Band) | `#f78320` / `#f08330` | `#E38330` (MU Burnt Orange/Amber) | Almost identical hue family—preserves HKBK’s warm energy while staying 100% on-brand for MU |
| Secondary Badge / Link Accent (`NEWS` badge, `View More`) | `#0292ce` / `#3c78e8` | `#39B6D8` (MU Cyan/Teal) | Replaces HKBK generic blue with MU’s exact cyan brand stop |
| Alternating Utility Cards (`.home-hkbkinfo`) | `#747474` / `#ffc526` | `#171717` (Dark Charcoal) / `#F7D544` (MU Gold) | Preserves the dark–gold–dark rhythm with crisp MU contrast |
| Placement Highlight Band (`.alumini-placements`) | `~#9b6743` copper | `#171717` obsidian charcoal with `#F7D544` cross-grid borders (or subtle `#1C7C54` / `#090909` architectural backdrop) | Replaces HKBK’s dated copper tone with MU’s sleek dark corporate aesthetic while keeping HKBK’s exact 2×2 gold grid |
| Footer Band 1 (Quick Enquiry) | `#ddddddd9` | `#F5F5F5` / `#EFEFEF` | Preserves HKBK’s light-grey contrast band above the vibrant orange bar |
| Footer Band 3 & 4 (`about-column`, `bg-dim-gray`, `contact-col`) | `#303030` / `#606060` / `#404040` | `#090909` / `#171717` / `#1D1D1D` | Keeps HKBK’s three-tone stepped dark footer hierarchy in MU’s neutral black/charcoal scale |
| Footer Copyright Bar | `#4d4d4d` | `#010101` | Anchors the bottom edge cleanly |

### 1.2 Typography Mapping

| Role | HKBK Reference Spec | Mapped Masters’ Union Spec |
|---|---|---|
| Body & UI Sans | `Lato` / `Open Sans` / `Segoe UI` | `Aeonik` / `Rubik` / `Plus Jakarta Sans` or `Inter` fallback (`16px` base, `line-height: 1.5`) |
| Editorial Accent Serif | Decorative script/serif (`Fraunces` / `Cormorant`) | Editorial display serif (`Fraunces` / `Instrument Serif`, italic for keyword highlights like *Doing*, *Practically*, *Startups*, *Cohort*) |
| Top Brand / Nav Links | `14px` bold uppercase (`padding-right: 30px`) | `14px` weight `700` tracked uppercase (`About Us`, `Academics`, `Careers`, `Student Life`, `Innovation`, `Faculty`, `MU Ventures`) |
| Hero `<h1>` | Bold white display + `1.4rem` links | `clamp(2.5rem, 4.5vw, 3.75rem)` sans + italic serif *Doing* with multi-color underline |
| KPI Strip Numerals | `3em` (`~48px`) bold | `48px` bold (`33.39LPA`, `₹60Cr+`, `94.3%` / `500+`) |
| Section Headings (`h2` / `h3`) | `20px–40px` bold uppercase + yellow bar | `28px–36px` bold sans + italic serif accent word + `60px` spectrum/gold underline |
| Counter Numerals | `40px` bold | `40px` bold (`₹1.5Cr+`, `₹60Cr+`, `35+`, `250+`, `500+`) |
| Footer `h4` Column Titles | `12px` weight `900` uppercase | `12px` weight `800–900` uppercase, `#FFFFFF` |

---

## 2. Header & Footer Structural Mapping

### 2.1 Dual-Tier Sticky Header (`163.8px` desktop height)
- **Top Utility Bar (`~44–50px`):**
  - Left: `"MASTERS’ UNION UNIVERSITY"` (`16–19px`, weight `800`, `#FFFFFF`) + subtle campus badge `"DLF CYBERPARK, GURUGRAM"`.
  - Right (pipe-separated utility links mirroring HKBK’s 6-item strip): `Enterprise L&D | For Companies | Jobs | Events | Become a Master | Blog | Search`.
- **Main Navigation Bar (`~100–113px`):**
  - Left: MU animated logo (`MU University website lottie.gif`, `~200–240px` width).
  - Center: 7–8 top-level links matching HKBK’s mega-menu structure: `ABOUT US ▾`, `ACADEMICS ▾`, `ADMISSIONS ▾`, `INNOVATION ▾`, `CAREERS`, `FACULTY`, `STUDENT LIFE ▾`, `MU VENTURES`. Mega-menus (`1000px` wide on `>=1200px`) display MU programmes, Dropshipping/VIP/Demo Day links, and Faculty categories.
  - Right CTA: `"APPLY NOW"` pill (`#F7D544` fill, `#090909` bold text, `border-radius: 16px`, crisp hover lift).
- **Mobile Header (`<768px`):**
  - Top `#F7D544` action strip (`Call Us` | WhatsApp icon | `Apply Now`, separated by `2px solid #090909` dividers), compact dark utility strip (`Gurugram | Events | Blog`), and hamburger drawer triggering a `#090909` slide-in `.sidenav` with spectrum accents.

### 2.2 Five-Band Footer (`~1,900–2,015px` desktop layout)
1. **Band 1 — Quick Enquiry & Counseling (`#F5F5F5`):**
   - Left (`col-md-4`): `"ADMISSIONS ENQUIRY"` (`25px`) + structured 8–10 field interactive enquiry form (Name, Email, Mobile + OTP toggle, Programme Category, Specific Programme, City, Consent checkbox, `#39B6D8` / `#090909` Submit button) replacing HKBK’s external iframe cleanly without third-party blank-box delays.
   - Right (`col-md-7`): `"MASTERS’ UNION FLAGSHIP PROGRAMMES"` + 2-column 8-item arrow grid (`BBA Tech & Business Management`, `BBA Finance & Economics`, `B.Tech. Data Science & AI`, `B.Tech. Computer Science & AI`, `PGD TBM*`, `PGD Human Resources`, `MBA Finance* (CFA)`, `PGD Applied AI & Agentic Systems`) with `#E38330` right arrows.
2. **Band 2 — Social & CTA Strip (`#E38330` / `#E38330`–`#F7D544` warm strip):**
   - Left: 4–5 circular `#171717` social icons (X/Twitter, Instagram, LinkedIn, YouTube).
   - Right: 3 HKBK-style angled-hover pill buttons (`BOOK A VISIT`, `DOWNLOAD YEARBOOK`, `APPLY NOW`).
3. **Band 3 — About, Newsletter & Sitemap (`#090909` sidebar + `#171717` right columns):**
   - Left `.about-column`: MU white logo, concise brand summary (experiential industry-led university inside DLF CyberPark, Gurugram), `#E38330` `"Read More About Us"` link, and `"SUBSCRIBE NEWSLETTER"` (*Union Press* input `#1D1D1D` + `#E38330` `GO` button).
   - Right 4-column directory: `ABOUT US`, `ACADEMICS`, `INNOVATION`, `OTHER LINKS`, plus the **EFMD Global / AACSB / NSDC** accreditation strip below (replacing HKBK’s Forbes badge in the exact same anchor position).
4. **Band 4 — 4 Contact Cards (`#171717` band with `#1D1D1D` cards):**
   - `CAMPUS` (Ground Floor, Tower C, DLF Cyber Park, Plot No. 405 B, Sector 20, Udyog Vihar Phase III, Gurgaon, Haryana 122022)
   - `CAREERS & PLACEMENTS` (300+ Consulting Clients, 33.39 LPA Avg PGP CTC, Placement Cell)
   - `GENERAL ENQUIRIES` (`info@mastersunion.org`, Visit Campus Desk)
   - `ADMISSIONS 2026` (UG Round 1: `15th Dec '26`, PGD HROS Round 3: `10th Jan '27`, `Apply Now`)
5. **Band 5 — Sub-Footer (`#010101`):**
   - `Copyright @ 2026 Masters’ Union School of Business | Privacy Policy | Terms & Conditions | Cookie Policy`

---

## 3. Section-by-Section Content & Layout Mapping (All 13 Bands)

Because Masters’ Union’s live site has 25 sections (`21,958px`), we consolidate its strongest content cleanly into HKBK’s disciplined **13-band (`~7,450px`) architecture** so every section has high density, zero bloat, and faithful visual fidelity to HKBK.

| # | HKBK Structural Section | Masters’ Union Mapped Content & Copy | Visual / Interactive Treatment |
|---|---|---|---|
| **1** | **Hero Slider (`.home1`, `774px`)** | **Slide 1:** *"Learn by Doing"* — `"An Industry-Focused Educational Institution at DLF CyberPark, Gurugram"` + `Download Yearbook ↗` & `Explore Programmes`.<br>**Slide 2:** *"40% CXOs. 30% Global Visiting Faculty."* — `"From Harvard, Stanford, Wharton & MIT Sloan to Morgan Stanley, Swiggy & SoftBank"` + `View Faculty`.<br>**Slide 3:** *"Admissions 2026"* — `BBA \| B.TECH AI \| PGD TBM \| MBA FINANCE \| EXECUTIVE` quick links.<br>**Right Floating Card (`.home-banner-links-fixed`):** `"▾ Admissions 2026"` (`BBA Round 1: 15 Dec '26`, `B.Tech AI Round 1: 15 Dec '26`, `PGD HROS Round 3: 10 Jan '27`) + `"In association with"` marquee cycling **PwC, Ola Krutrim, Microsoft, McKinsey, Meta, Peak XV**. | Full-bleed dusk DLF CyberPark photo (`Group1171280098.webp`), left dark translucent card (`rgba(9,9,9,0.68)`), yellow/spectrum underline, sharp white CTA, and `215px` floating right card with `8s` infinite vertical logo marquee. |
| **2** | **Quick-Nav Bar (`.homebannermenu`, `44px`)** | 5 equal columns (`20%` each): `UNDERGRADUATE`, `POSTGRADUATE`, `EXECUTIVE`, `INNOVATION LABS`, `APPLY NOW ▸` | Full-width `#090909` bar with `1px solid rgba(255,255,255,0.25)` dividers; `#F7D544` bold links; angled gold `APPLY NOW ▸` block. |
| **3** | **Top Stats Strip (`.top-placement-acre`, `108px`)** | 3 equal columns:<br>1. `33.39 LPA` — Average CTC in PGP Cohort<br>2. `₹60Cr+` — Funding Secured by Student Ventures<br>3. `500+` — CXOs & Mentors on Campus | Full-width `#F4F4F4` band, `30px 40px` padding, `48px` bold numerals, concise 2-line captions. |
| **4** | **About Section (`.homeabout`, `351px`)** | Left: DLF CyberPark / Campus collaboration visual (`muu.webp` / `image.webp`).<br>Right: `"LEARN BY DOING AT INDIA'S CORPORATE HUB"` + yellow/spectrum bar + 2 concise paragraphs covering the 40/30/30 practitioner faculty model, experiential venture building, and DLF CyberPark Gurugram location alongside BCG, EY, and Gartner + `"Explore Our Story"` link. | Crisp `#FFFFFF` 2-column split matching HKBK’s editorial ratio (`~45%` image / `~55%` copy). |
| **5** | **Course Directory (`.bg-black.home-coursesection`, `606px`)** | Left: `"FIND THE PROGRAMME BUILT FOR DOERS."` (`#F7D544`) + short intro + `"OR BROWSE BY:"` (`Experiential Challenges`, `40/30/30 Faculty Model`, `500+ Mentor Access`, `Venture Initiation`, `Consulting & Fund`, `Campus Tours`) with circular `#F7D544` right-arrow badges.<br>Right: 3 stacked white rectangular category badges (**UNDERGRADUATE**, **POSTGRADUATE**, **EXECUTIVE & SPECIALISED**) with `#F7D544` subheadings and pipe-separated dotted-underlined programme links (all 7 UG BBA/B.Tech tracks, PGD TBM, PGD HROS, MBA Finance CFA, PGD Applied AI, PGD Sports & Gaming, PGD Rise, OPM). | Full-width `#090909` band preserving HKBK’s iconic dark directory layout, dotted gold underlines, and interactive programme hover states. |
| **6** | **Unique Highlights (2×2) & Live Ticker (`.placementsnewsSection`, `769px`)** | **Left 2×2 Grid:**<br>• Tile 1 (Solid `#E38330`/`#171717` featured tile): `"BUILD REAL STARTUPS, NOT PROJECTS"` (`Dropshipping ₹1Cr+ in 90 days`)<br>• Tile 2 (Photo + scrim + `VIEW MORE`): `"VENTURE INITIATION"` (`200+ Startups Launched` — `Thumbnail39.webp`)<br>• Tile 3 (Photo + scrim + `VIEW MORE`): `"DEMO DAY & VC PITCHES"` (`150+ Investors • ₹35Cr+ Valuation` — `Thumbnail43.webp`)<br>• Tile 4 (Photo + scrim + `VIEW MORE`): `"₹5CR INVESTMENT FUND"` (`65%+ Returns • 300+ Consulting Clients` — `image44251.webp`)<br>**Right Feed (`ADMISSIONS & CAMPUS UPDATES`):** 5 stacked rows with dark-grey date/round badge + `#F7D544` left border (e.g., `DEC 15` UG Round 1 Deadline; `JAN 10` PGD HROS Round 3; `SHARK TANK` Campus Special Season 5; `CONVOCATION` Nithin Kamath & Peyush Bansal; `SCRATCH MAG` Latest Edition) + bottom `#39B6D8` `"VIEW MORE..."` pill. | Exact HKBK 60/40 asymmetric split, photo scrims, sharp `#E38330` `VIEW MORE` buttons, and `#39B6D8` right-border row hover. |
| **7** | **What’s Happening / Faculty & Venture Highlights Carousel (`.newsSection`, `643px`)** | Section heading: `"EXPERIENTIAL LEARNING & THOUGHT LEADERSHIP"` + yellow bar. 3-column carousel cards featuring:<br>1. **Dr. Nandini Seth on TRS** (`Exploring the Future of AI` — `Frame1171280178.webp`)<br>2. **Rajiv Gupta on Figuring It Out** (`How to Build a Profitable Company in India` — `Frame1321317741.webp`)<br>3. **Shark Tank x Masters’ Union** (`Campus Special & 5 Featured Student Startups` — `Frame1618873492.webp`)<br>4. **Seeds AI Pitches to InfoEdge** (`Student Founders Live VC Pitch` — `webvideo.webp`)<br>5. **Scratch Magazine & Union Press** (`Student Research & Unfiltered Insights` — `image44003.webp`) | Elevated white cards (`box-shadow: 0 8px 16px #0003`), skewed white top edge (`skew(0, 6deg)`), overlapping `60×60px` `#39B6D8` circular `"FEATURE"` / `"MEDIA"` badge, clamped summary, and link icon. |
| **8** | **Student Startups & Mentor Stories (`.studentstoriesSection`, `595px`)** | Section heading: `"STUDENT STARTUPS & STORIES"` + yellow bar. Horizontal `2.5`-card carousel showing portrait/startup visual overlapped by offset floating white card (`border-radius: 5px`):<br>• **Dia Goel — HookD** (`PGP TBM Co '23 • Shark Tank India Season 5`)<br>• **Arjun Goel — Meta Fashion** (`UG TBM Co '28 • Shark Tank India Season 5`)<br>• **Dharmil Bavishi — Bullspree** (`PGP TBM Co '21 • Shark Tank India Season 2`)<br>• **Nikhil Gaur — HiveSchool** (`PGP TBM Co '24 • Shark Tank India Season 4`)<br>• **Reyansh Juneja — MemoTag** (`UG TBM Co '28 • Shark Tank India Season 4`) | Exact HKBK `80%` image + `margin: -16% 5px 5px 24%` offset white card, `#E38330` founder name, and `#39B6D8` `"FULL STORY"` modal/link trigger. |
| **9** | **3-Card Utility Strip (`.home-hkbkinfo`, `252px`)** | Centered `1270px` 3-card row:<br>• Card 1 (`#171717` dark): `"Find Your Programme:"` + 4 `#F7D544` links (`UG Tech & Business`, `UG AI & Engineering`, `PGD & MBA Pathways`, `Executive & Family Business`)<br>• Card 2 (`#F7D544` gold): `"40% CXO Practitioners, 30% Full-Time, 30% Visiting Faculty from Harvard, Stanford, Wharton & MIT Sloan."` + `#090909` `"View Faculty ↗"` link<br>• Card 3 (`#171717` dark): `"Experience DLF CyberPark Campus"` + `#F7D544` `"Book a Campus Visit"` & `info@mastersunion.org` | Preserves HKBK’s `31.33%` 3-card rounded strip and full color-inversion hover transition. |
| **10** | **Impact & Outcome Counter Cards (`.service.small-section`, `261px`)** | Heading: `"OUTCOMES BY THE NUMBERS"` + yellow bar. 5 symmetric `.or-card` tiles with animated viewport counters:<br>• `₹1.5Cr+` (Student Grants)<br>• `₹60Cr+` (Startup Funding)<br>• `35+` (Global PGP Offers)<br>• `250+` (CXOs on Campus)<br>• `500+` (On-Demand Mentors) | White `.or-card` tiles, sharp corners, `2px solid #E38330` bottom border, `0 0 8px #0003` shadow, and scroll-triggered counter animation. |
| **11** | **Placements & Corporate Partners Band (`.alumini-placements`, `471px`)** | Left (`"Placement & Venture Statistics"`): `#F7D544` heading + gold `<hr>` + 2×2 gold-bordered cross-grid:<br>• `33.39 LPA` Average PGP CTC \| `300+` Consulting Clients/Yr<br>• `₹5Cr` Student Fund (`65%+` returns) \| `50+` Global Immersions<br>Right (`"Co-Created & Hiring Partners"`): 3×4 grid of 12 white-outlined pill badges (`border-radius: 35px`) featuring **McKinsey, Microsoft, Meta, Apple, PwC, Morgan Stanley, BCG, EY, Flipkart, Zomato, Accel, Peak XV**. | Full-bleed `#171717` obsidian band preserving HKBK’s exact 2×2 gold cross-grid and 3×4 pill logo grid. |
| **12** | **Alumni Placements & Leadership Voices (`.testimonials`, `546px`)** | Heading: `"CAREER OUTCOMES & ALUMNI VOICES"` + yellow bar. 2-column carousel pairing grayscale/crisp circular alumni portraits (`border-radius: 50%`, `shruti.webp`, `manya.webp`, `apurv.webp`, `gautam.webp`, `radhika.webp`, `tilottama.webp`) + `#E38330` quote glyphs + current company & `"Previously at"` badge + framed editorial quotes (plus Rajat Mathur / Naveen Munjal / Nithin Kamath convocation highlight option). | Exact HKBK 2-column centered portrait + framed `45px` italic quote layout enriched with MU’s signature `"Previously at → Now at"` career proof. |
| **13** | **5-Band Footer (`footer.footer-dark`) & Floating Controls** | Detailed in Section 2.2 above, plus rotated right-edge `"Book a Visit / Apply"` `#F7D544` tab (`rotate(90deg)`) and bottom-right `#E38330` scroll-to-top + `#03c241` WhatsApp/Connect FABs. | 100% HKBK structural geometry and persistent utility controls populated with Masters’ Union endpoints. |
