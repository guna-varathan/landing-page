# Website Analysis Report

**Prepared For:** Masters’ Union University Landing Page Replica  
**Design & Structural Reference:** `https://www.hkbk.edu.in/justice` (resolves client-side to `https://www.hkbk.edu.in/`)  
**Client & Content Reference:** `https://mastersunion.org/`  
**Research Date:** December 1, 2026  

---

## 1. Access & Inspection Notes

Both target websites were opened and inspected in a live browser from header to footer at desktop (`1440×900`) and, for HKBK, responsive mobile (`720px`) viewports.

### Observed Limitations & Environment Notes
1. **HKBK `/justice` Client-Side Redirect:** Navigating to `https://www.hkbk.edu.in/justice` returns HTTP `200` with initial `<title>` `"Best Engineering College in Bangalore | B.Tech College in Bangalore"`, then immediately redirects client-side (upon Angular SPA bootstrap) to `https://www.hkbk.edu.in/` (`Best Engineering College in Bangalore | HKBK`). No 404 or error screen appears; the structural analysis below covers the full live landing page rendered at that destination.
2. **HKBK Broken/Lazy Assets:** Two image assets (`WhatsApp Image 2025-07-04 ... (2).webp` and `(3).webp`) returned `404`, `naac-logo.webp` failed (`status: 0`), and the footer NoPaperForms iframe (`widgets.in5.nopaperforms.com`) loads lazily and initially displays a dark navy placeholder before rendering.
3. **Masters’ Union Load & Asset Notes:** Initial `load` / `domcontentloaded` navigation waits timed out, though the full DOM committed and rendered (`21,958 px` desktop height). Five `.mp4` startup showcase videos aborted during scrolling (`net::ERR_ABORTED`), and a third-party chatbot widget rendered a blank dark navy panel on the right edge.
4. **Masters’ Union Computed-Style Limitation:** Direct JS `evaluate()` execution for computed styles was unavailable in the browser inspection environment, and the primary stylesheet was not exposed as a standalone `<link>` in `page.content()`. Font families (`Aeonik Regular`, `Rubik Regular`) and hex colors were verified from inline/embed CSS declarations, utility classes, and direct visual inspection.

---

## 2. Design Reference Analysis: HKBK (`https://www.hkbk.edu.in/justice` → `/`)

### 2.1 Viewport & Page Dimensions
- **Desktop (`1440×900`):** Inner document width `1425px` (excluding scrollbar); total page height `~7,448.8px` (`7,329–7,449px` depending on iframe height).
- **Mobile (`720px` width):** Single-column stacked layout; total height expands to `13,246px` (footer alone expands from `2,014.5px` on desktop to `3,847px` on mobile).

### 2.2 Header & Navigation
- **Positioning:** Dual-tier sticky header (`.sticky`, `z-index: 9997`) overlaid on top of the hero banner.
- **Top Utility Bar (`header .top-header`):**
  - Height: `50.8px` (`min-height: 38px`), full width (`1425px`).
  - Surface: Crimson `#a51c30` with `backdrop-filter: blur(6px)`.
  - Left: `"HKBK GROUP OF INSTITUTIONS"` (`19px`, weight `800`, `#ffffff`).
  - Right: `"CET CODE - E083 | Campus Login | NIRF/NBA/NAAC | Careers | Blog | Search"` separated by `1px` vertical dividers in white.
- **Main Navigation Bar (`header .main-menu`):**
  - Height: `113px`, positioned `top: 38px`, `backdrop-filter: blur(6px)`.
  - Background: `linear-gradient(180deg, rgba(0, 0, 0, 0.788) 75%, transparent) bottom`.
  - Left: Brand logo (`.brand-logo img`, `241×62px`, `padding: 20px 0`).
  - Center: 8 top-level links (`14px`, weight `700`, `#f4f4f4`, `padding-right: 30px`) — `ABOUT US ▾`, `INSTITUTIONS ▾`, `PROGRAMS ▾`, `ADMISSIONS ▾`, `PLACEMENTS ▾`, `LIFE@HKBK ▾`, `SDC & RND ▾`, `IQAC`.
  - Mega-Menus: Expand to `1000px` width on `>=1200px` viewports with `#f4f4f4` surface, `#cccccc` section borders, and `#a51c30` hover row highlights.
  - Right CTA: `"APPLY NOW"` pill (`#ffc804` fill/border, `border-radius: 16px`, `padding: 5px 10px`, `margin-right: 60px`, bold `#000000` text, `#ffffff` hover).
  - **Scroll State Quirk:** `.sticky.fixed .main-menu` switches background to `#ffffff` (`border-bottom: 1px solid #eeeeee`) with dark text; during scroll transitions, the center link container can display a white block before the full bar settles.
- **Mobile Header (`<768px`):**
  - Adds a `50px` `#ffc804` action strip (`Call us` | WhatsApp icon | `Apply now` separated by `2px solid #222222` dividers).
  - Retains a compact crimson utility bar (`CET CODE - E083 | Careers | Blog`).
  - Collapses main nav into a `#fd2800` search trigger and 3-bar hamburger button opening a `#a51c30` slide-in `.sidenav`.

### 2.3 Hero Section
- **Dimensions & Container:** Full-bleed Owl Carousel (`.home1`), `1425×774px` (`y: 0–774`).
- **Slide Structure:**
  - Full-bleed background photography or dark illustrated artwork.
  - Left-aligned dark translucent content box (`rgba(0, 0, 0, ~0.55)`) holding bold white `<h1>`, short horizontal yellow accent bar, supporting subtitle/program list, and a sharp-cornered white `"Read More"` button (`border-radius: 0`, black bold text).
  - Observed Slide 3 links (`ENGINEERING | DEGREE | MBA | HEALTH SCIENCE | PUC`): `1.4rem` (`~22.4px`), bold `#ffffff`, `#fecc01` hover.
- **Floating Right Quick-Widget (`.home-banner-links-fixed`):**
  - `215px` wide, `position: absolute`, `top: 163px`, `margin-left: 79.5%`, `background: #00000073`, `box-shadow: 2px 2px 10px #00000080`, `12px` Segoe UI.
  - Top block: `#a51c30` `"▾ Admission"` header (`2px solid #ffffff` bottom border) + 3 stacked programme admission links (`#444444` dividers, `#222222` hover).
  - Bottom block: `#a51c30` `"In association with"` subheader + `#f7931e` tangerine box (`80px` tall) running an infinite vertical CSS marquee (`@keyframes slide`, `8s linear infinite`) of partner logos.

### 2.4 Complete Section-by-Section Arrangement (`1440×900`)

| # | Section Selector / Name | Y-Range & Height | Layout Structure | Background |
|---|---|---|---|---|
| 1 | Hero Slider (`.home1`) | `0–774px` (`774px`) | Full-bleed carousel + floating right admission card | Full-bleed photo / dark overlay |
| 2 | Institution Quick-Nav (`.homebannermenu`) | `774–818px` (`44px`) | 5-column equal flex bar (`20%` each, `1px solid #fff` dividers) | `#000000` + `#ffc904` CTA slot |
| 3 | Top Stats Strip (`.top-placement-acre`) | `818–926px` (`108px`) | 3-column symmetric flex grid (`33.33%`, `30px 40px` padding) | `#f4f4f4` |
| 4 | About Section (`.homeabout`) | `926–1277px` (`351px`) | 2-column split (left photo / right editorial copy + `"Read More"`) | `#ffffff` |
| 5 | Course Directory (`.bg-black.home-coursesection`) | `1277–1883px` (`606px`) | 2-column split (left intro + 6 arrow links / right 3 stacked course groups) | `#000000` |
| 6 | Unique Highlights & Campus News (`.placementsnewsSection`) | `1883–2652px` (`769px`) | Asymmetric ~60/40 split: left 2×2 tile grid / right 5-row news feed | `#ffffff` / `#a51c30` / photo scrims |
| 7 | What’s Happening Carousel (`.newsSection`) | `2652–3295px` (`643px`) | Centered heading + 3-column Owl Carousel of skewed-edge news cards | `#ffffff` |
| 8 | Student Stories (`.studentstoriesSection`) | `3295–3890px` (`595px`) | Horizontal Owl Carousel (`2.5` visible) with portrait + offset white card | `#ffffff` |
| 9 | 3-Card Utility Strip (`.container.home-hkbkinfo`) | `3890–4142px` (`252px`) | Centered `1270px` container, 3 equal cards (`max-width: 31.33%`) | `#747474` / `#ffc526` / `#747474` |
| 10 | Placement Counter Cards (`.service.small-section.mt-3`) | `4158–4419px` (`261px`) | 5-column symmetric grid of `.or-card` metric tiles | `#ffffff` |
| 11 | Recruiters & Placement Highlight Band (`.alumini-placements`) | `4419–4890px` (`471px`) | Full-bleed 2-column split: left 2×2 gold cross-grid / right 3×4 pill logos | Copper/brown (`~#9b6743`) |
| 12 | Testimonials (`.testimonials`) | `4890–5436px` (`546px`) | 2-column carousel with circular grayscale portraits + framed quotes | `#ffffff` |
| 13 | 5-Band Footer (`footer.footer-dark`) | `5436–7449px` (`2014.5px`) | 5 stacked bands: Enquiry+Counseling, Social+CTAs, About+Sitemap, Contact Cards, Copyright | `#ddddddd9`, `#f78320`, `#303030`/`#606060`, `#404040`, `#4d4d4d` |

### 2.5 Colour Palette
- **Primary Brand Crimson:** `#a51c30` (top header, hero admission header, top KPI numerals, placement counter numerals, mobile sidenav).
- **Accent Gold / Yellow:** `#ffc804`, `#ffc904`, `#ffcb03`, `#ffc526`, `#fbc45f`, `#fecc01` (Apply Now pill, section underlines, quick-nav links, dotted course underlines, center info card, placement divider cross-grid, right-edge rotated tab).
- **Accent Orange / Tangerine:** `#f78320`, `#f7931e`, `#f08330`, `#f06d05` (`VIEW MORE` buttons, footer social/CTA band, newsletter `GO` button, counter card bottom border, student name accent, scroll-to-top FAB).
- **Secondary Utility Accents:** `#0292ce` (News circle badge), `#3c78e8` / `#4285f4` / `#007bff` (Campus News hover border, `View More...` pill, footer contact links), `#d14524` (testimonial quote glyphs), `#03c241` (WhatsApp FAB), `#fc0000` / `#fd2800` (urgent links / mobile triggers).
- **Surfaces & Neutrals:** `#ffffff`, `#f4f4f4`, `#000000`, `#747474`, `~#9b6743` (copper-brown placement band), `#ddddddd9` (enquiry band), `#606060`, `#4d4d4d`, `#404040`, `#303030`, `#292929` / `#212121`.
- **Text:** `#000000`, `#222222`, `#323232`, `#ffffff`, `#f4f4f4`, `#ffffffb8`, `#9a9a9a`.

### 2.6 Typography
- **Declared Families:** `Lato` (300, 400, 700, 900), `Montserrat` (italic 100–900), `Open Sans`, `Segoe UI` (+ decorative script/serif `@font-face` rules `Yellowtail`, `Cormorant`, `Recursive`, `Dancing Script`, `Courgette`, `Fraunces`, `Philosopher`).
- **Scale & Hierarchy:**
  - Top stats numerals (`#7`, `94.3%`, `14`): `3em` (`~48px`), `Open Sans`, `bolder`.
  - Unique `h2` & Placement counter numerals (`250+`, `32.4L`, etc.): `40px`, `bolder`.
  - Placement highlight first-line (`375+`, `94.3%`, `32.4 LPA`): `32px`, `bolder`.
  - Footer Quick Enquiry `h1`: `25px`.
  - Info strip headings: `23px` (cards 1 & 3) / `21px` (card 2), `bolder`.
  - Hero Admissions links: `1.4rem` (`~22.4px`), `bolder`.
  - About `h3`: `20px`, uppercase, `bolder`.
  - Top bar brand: `19px`, weight `800`.
  - Testimonials copy: `16px`, `line-height: 1.5` (framed by `45px` italic quote marks).
  - Main nav links: `14px`, weight `700`.
  - Campus News titles, floating hero widget, footer `h4` headings: `12px` (`bolder` / `900`).

### 2.7 Content Width, Spacing & Alignment
- **Full-Bleed Bands:** Header, Hero, Quick-Nav Bar, Top Stats Strip, Course Directory, Unique/News Split, Alumni Placements (`margin: 0 -.31in`), and all 5 Footer bands span `100%` (`1425px`).
- **Contained Grids:** Bootstrap containers (`.home-hkbkinfo` at `1270px` centered at `x: 78px`; footer `.subscribe-form-section` at `1395px` with `px-md-5`).
- **Spacing Rhythm:** Vertical section padding uses Bootstrap `py-4` / `py-5` (`~24–48px`), `.top-placement-acre` uses `30px 40px`, alumni left column uses `75px 150px` (`75px 100px` `<=1024px`), and footer contact band uses `4% 5% 1%`.
- **Alignment:** Editorial headings feature left-aligned `~60px` horizontal yellow/gold underlines; prose and lists are left-aligned; KPIs, banner menu items, social icons, and testimonials are center-aligned.

### 2.8 Cards, Buttons, Imagery & Interactions
- **Buttons:**
  - Rounded pill (`border-radius: 16px` in header; `.btn-solid.rounded-pill` in footer with `2px solid #606060` and `linear-gradient(30deg, #606060 50%, transparent 50%)` angled fill hover).
  - Sharp rectangular (`border-radius: 0`) white `"Read More"` in hero, orange `#f78320` `"VIEW MORE"` in Unique grid, and angled `#ffc904` `APPLY NOW ▸` (`linear-gradient(30deg, #ffc904 52%, transparent 50%)`).
  - Standard blue pill (`#007bff`/`#0d6efd`) `"VIEW MORE..."` in Campus News.
- **Cards:**
  - What’s Happening: White elevated (`box-shadow: 0 8px 16px #0003`), skewed white edge (`skew(0, 6deg)`), `60×60px` `#0292ce` circular `"NEWS"` badge.
  - Student Stories: `80%`-width square portrait overlapped by offset white card (`margin: -16% 5px 5px 24%`, `border-radius: 5px`, `box-shadow: 0 0 8px #0003`, `padding: 20px`).
  - 3-Card Utility Strip: `border-radius: 5px`, alternating `#747474` / `#ffc526` with full color inversion on hover.
  - Placement Counters (`.or-card`): Sharp corners, `2px solid #f08330` bottom border, `0 0 8px #0003` shadow (`0 8px 16px #0003` hover).
  - Recruiter Logos: White-outlined pill badges (`border-radius: 35px`).
- **Animations & Persistent UI:**
  - Owl Carousel across Hero, News, Student Stories, and Testimonials.
  - Viewport-triggered counter animation (`0+` → `250+`, etc.).
  - Vertical logo marquee (`@keyframes slide`, `8s linear infinite`).
  - Rotated fixed `"Admission Enquiry"` side tab (`top: 50%`, `right: -3.8rem`, `rotate(90deg)`, `z-index: 8`).
  - Fixed bottom-right orange scroll-to-top FAB and `#03c241` WhatsApp FAB (`z-index: 9999`).

### 2.9 Footer Architecture (`2014.5px` height)
1. **Quick Enquiry & Counseling (`.dark-layout`, `618px`, `#ddddddd9`):** Left `col-md-4` `"QUICK ENQUIRY"` + 10-field enquiry form (`500px`); right `col-md-7` `"HKBK PROGRAMS ADMISSION THROUGH COUNSELING"` + 2-column 8-item arrow link grid.
2. **Social & CTA Strip (`.admission-form-footer`, `92px`, `#f78320`):** Left 5 circular `#606060` social buttons (Facebook, Twitter, LinkedIn, Instagram, YouTube); right 3 angled-hover pill buttons (`VISIT OUR CAMPUS`, `ENQUIRY NOW`, `APPLY NOW`).
3. **About, Newsletter & Sitemap (`.footer-theme`, `~896px`):** Left `#303030` `.about-column` (logo, institution summary, orange link, `#212121`/`#292929` newsletter input + `#f78320` `GO` button); right `#606060` 4-column link directory (`ASPIRING STUDENTS`, `HKBK STUDENTS & EMPLOYEES`, `HKBK`, `ADMISSIONS 2026`) + recognition badge below.
4. **Contact Cards (`.hkbk-contact-information`, `#606060`):** 4 equal `#404040` flat dark cards (`flex: 0 0 23%`) for Campus Address, Placement/HR, Reception, and Admissions (`#4285f4` links).
5. **Sub-Footer (`.sub-footer`, `#4d4d4d`):** Centered copyright line (`© 2026 ...`).

---

## 3. Client Reference Analysis: Masters’ Union (`https://mastersunion.org/`)

### 3.1 Brand Identity
- **Institution Name:** **Masters’ Union University** (legal/footer copyright: `Masters’ Union School of Business`).
- **Taglines & Positioning:** *"Learn by Doing"*; *"An Industry-Focused Educational Institution"*; *"A data-backed approach to experiential education."*
- **Tone of Voice:** Confident, anti-traditional, outcome-first, builder-oriented (e.g., strikethrough `~~Projects~~ Startups`, *"Our Masters don't just teach the playbook. They wrote it."*, *"Building Real Startups, Not Just Projects"*).
- **Core Value Propositions:**
  1. **Practitioner-Led Faculty (40/30/30):** 40% CXO/founder Industry Practitioners, 30% Full-Time Faculty, 30% Visiting Faculty from Harvard, Stanford, Wharton, MIT Sloan, Cornell, Columbia, and NYU.
  2. **Experiential Venture Building:** Dropshipping Challenge (`₹1Cr+` revenue in 90 days), Venture Initiation Programme (`200+` startups launched), Demo Day (`150+` investors, up to `₹35Cr+` valuation).
  3. **Capital, Consulting & Industry Immersion:** Consulting Challenge (`300+` clients/yr, `15%` PPOs), `₹5Cr` Student Investment Fund (`65%+` returns in 2024–25), `50+` factory/industrial visits/yr.
  4. **Verified Outcomes & Startup Stage:** `33.39 LPA` average PGP CTC, `35+` international PGP offers, `₹60Cr+` student venture funding, `₹1.5Cr+` student grants, exclusive *Shark Tank India* Campus Special partnership, `500+` on-demand mentors.
  5. **Corporate District Campus:** DLF CyberPark, Gurugram—surrounded by BCG, EY, and Gartner.

### 3.2 Logo & Brand Marks
- **Logo Asset:** `https://files.mastersunion.link/MU%20University%20website%20lottie.gif` (`alt="MU Logo"`, animated GIF).
- **Visual Form:** White dynamic brush-stroke / squiggle emblem paired with stacked lowercase geometric sans-serif wordmark (`masters’` / `union` / `university`).
- **Favicon:** `https://files.mastersunion.link//test//1%20(2).png`.
- **Observed Variant:** Light/white logo on dark `#090909` header and dark footer surfaces.

### 3.3 Colour Palette
- **Primary Dark Surfaces:** `#090909` (dominant canvas), `#171717`, `#1D1D1D` (bento & widget surfaces), `#010101` / `#000000` (pills).
- **Alternating Light Surfaces:** `#FFFFFF`, `#F8F8F8`, `#FBFBFB`, `#F5F5F5`, `#F0F0F0`, `#EFEFEF` (light cards & `"Previously at"` chips).
- **Signature 4-Stop Brand Spectrum:**
  - Cyan / Teal: `#39B5D7`, `#39B6D8`, `#64BCB6`
  - Emerald / Forest Green: `#1C7C54`, `#93C492`
  - Warm Yellow / Gold: `#F7D544`, `#F7D344`
  - Burnt Orange / Amber: `#E38330`
  - *Applied in:* multi-color squiggle underline beneath *Doing*, curved bento ribbons, `1px` gradient pill borders, gradient-filled editorial italic words (`linear-gradient(102deg, #39b6d8 0%, #f7d344 50%, #e38330 100%)`), and the Thought Leadership card backdrop.
- **Text & Border Neutrals:** `#FFFFFF` (on dark), `#090909` / `#010101` (on light), `#737373` / `#7E7E7E` / `#7F7F7F` / `#959595` / `#999999` (metadata & secondary copy), `#323232` / `#353535` / `#2D2D2D` (dark borders), `#E8E8E8` / `#EDEDED` (light borders).

### 3.4 Typography
- **Declared Fonts:** `Aeonik Regular` (`https://fonts.chatbotbuilder.net/1779173676870-eV8aqxuCDGG4-Aeonik_Regular.css`) and `Rubik Regular` (`https://fonts.chatbotbuilder.net/1757314491688-tLksDV_RniC8-Rubik_Regular.css`), paired with an editorial display serif (regular + italic).
- **Typographic Signature:** Every major headline pairs a clean geometric sans-serif with an italicized serif emphasis word (e.g., *"Learn by **Doing**"*, *"Thought Leadership from **Our Faculty**"*, *"Scratch **Magazine**"*, *"Graduate with a **Diverse Cohort**"*), plus oversized serif percentages (`40`, `30`, `30`) in the Faculty Model section.

### 3.5 Header & CTAs
- **Top Utility Bar:** `Enterprise L&D` | `For Companies` | `Jobs` | `Events` | `Become a Master` | `Merch Store` | `Blog` | `Coach LMS`.
- **Main Navigation Bar:** `MU Logo` | `About Us ▾` | `Academics ▾` | `Careers` | `Student Life ▾` | `Innovation ▾` | `Faculty` | `MU Ventures`.
- **Primary CTAs:** `Download Yearbook ↗`, `Apply Now`, `Join Waitlist`, `Explore Programme ↗`, `View Faculty ↗`, `View Placements`, `Book a Visit ↗`, `Explore Events ↗`, plus report downloads (`Dropshipping`, `VIP Challenge`, `Demo Day`, `Entrepreneurship`).

### 3.6 Content & Section Inventory (25 Rendered Sections + Footer)
1. **Hero:** `"Learn by Doing"`, `Download Yearbook ↗` PDF CTA, dusk glass skyscraper visual (`DLF CyberPark`).
2. **Why Masters’ Union University (8 Bento KPIs + Corporate Logos):**
   - `1.5Cr+` Student Grants | `60Cr+` Student Venture Funding | `35+` PGP International Offers | `50+` Global Professors | `250+` CXOs on Campus | `33.39LPA` Avg PGP CTC | `30+` Corporate Co-creators | `50+` Domestic & International Immersions.
   - Partner logo strip: PlaySuper, Meta, Microsoft, Apple, McKinsey, Amex, Mastercard, Reliance, Tata, BMW, Porsche, Heineken, Philips, Mercedes-Benz.
3. **Admissions / Latest News / Events Live Ticker:** Tabbed horizontal strip covering UG (`BBA Tech & Business Management`, `BBA Marketing`, `BBA Finance & Economics`, `B.Tech. Data Science & AI`, `B.Tech. Robotics & AI`, `B.Tech. Bioscience & AI`, `B.Tech. Computer Science & AI`), PG (`PGD TBM*`, `PGD HROS`, `PGD Sports Management & Gaming`, `MBA Finance* with CFA`), and Executive/Fellowship programmes with live round deadlines (`Round 1 Applications Open`, `15th Dec '26`, `10th Jan '27`, `Waitlist Open`).
4. **Our Programmes Explorer:** 6 category tabs (`Undergraduate`, `Postgraduate`, `Executive`, `Family Business`, `Immersions`, `1:1 Executive Coaching`) with photo cards, eligibility, duration, deadlines, and `Explore Programme ↗`.
5. **Learn 'Practically' by Building Real Businesses:** Dropshipping Challenge (`₹1Cr+` in 90 days), Venture Initiation Programme (`200+` startups launched), Demo Day (`150+` investors, `₹35Cr+` highest valuation, `₹50L` card, Elevation Capital / Accel / InfoEdge / Peak XV).
6. **Hands-on Learning (Consult, Invest, Experience):** Consulting Challenge (`300+` clients/yr, `15%` PPOs, `1 in 6` global), `₹5Cr` Investment Fund (`10+` investments/yr, `65%+` returns 2024–25), Off-Campus Factory Visits (`50+`/yr, `30%` convert to consulting).
7. **Faculty Thought Leadership:** Podcast video cards featuring Dr. Nandini Seth (*TRS*) and Rajiv Gupta (*Figuring It Out with Raj Shamani*).
8. **Faculty Model (40% / 30% / 30%) & Practitioner Showcase:** Full-Time (IIM Calcutta, IIM Tiruchirappalli, IIMA), Visiting (Harvard, Cornell, Columbia, MIT Sloan, NYU), and CXO Practitioners (Morgan Stanley MD, Hero Electric MD, Dr. Vaidya's Founder, SoftBank ex-Country Head, Reliance ex-President, Swiggy CEO Food Marketplace).
9. **500+ Masters & "The Industry Is Your Faculty":** Editorial banner + master carousel (Avantika Tomar, Rajat Mathur, Manoj Kohli, Rajiv Gupta, Vaibhav Jain, Alok Shrivastav, Monica Jasuja, Nidhi Dinesh, Saurabh Sen Gupta, Nandini Seth).
10. **Real-Time Access to 500+ Mentors & Mentor Directory:** 3-step mentorship flow + dashboard preview + filterable directory (`Consulting`, `Product Management`, `Marketing`, `Finance`) with session counts (`1220`, `423`, `239`, `184`, `20`, `05`).
11. **Entrepreneurship Report, Shark Tank Partnership, Student Startups & VC Pitch:** *Shark Tank India* Campus Special video, 5 featured startups (**HookD**, **Meta Fashion**, **Bullspree**, **HiveSchool**, **MemoTag**), and **Seeds AI** pitch to InfoEdge Ventures.
12. **`~~Projects~~` Startups, Campus Life, Alumni Stories & Newsletters:** Incubated startup reels (e.g., Mellovia), social experiences (`post1–post5`), alumni video carousel, and *Union Press* newsletter (`https://unionpress.beehiiv.com/`).
13. **Career Placements Grid (`Unlock the Best Career Opportunities`):** 10 verified alumni cards showing current role + `"Previously at"` chip (Flipkart, Zomato, Sprinklr, Accenture, Tata iQ, Kae Capital VC, Good Capital VC, Kotak Investment Bank, V-Mart, mCaffeine).
14. **Scratch Magazine, Convocation & DLF CyberPark Corporate Hub:** *Scratch* magazine editions, 1st–3rd Convocation speakers (Nithin Kamath, Sanjeev Bikhchandani, Peyush Bansal), DLF CyberPark ecosystem (BCG, EY, Gartner), plus Pre-Footer `Explore Masters' Union University` CTA card.
15. **Footer:** 4 link columns (*About us*, *Academics*, *Innovation*, *Other Links*), EFMD Global / AACSB / NSDC accreditation badges, X/Instagram/LinkedIn/YouTube links, Gurugram DLF CyberPark address, `info@mastersunion.org`, and `Copyright @ 2026 Masters’ Union School of Business`.

### 3.7 Selected Media Assets (Verified Live URLs)
- **Logo & Favicon:** `https://files.mastersunion.link/MU%20University%20website%20lottie.gif`, `https://files.mastersunion.link//test//1%20(2).png`
- **Hero:** `https://images.mastersunion.link/uploads/24122025/v1/Group1171280098.webp` (desktop), `https://images.mastersunion.link/uploads/24122025/v1/Frame1321317322.webp` (mobile)
- **Prospectus PDF:** `https://cdn.unionstack.in/uploads/10102026/v1/Masters_Union_University_Prospectus.pdf`
- **Programme & Challenge Thumbnails:** `bannerImageUg.webp`, `Firefly2025061913142011.webp`, `image5.webp`, `finaceCard.webp`, `roboticImg.webp`, `robotAiImg.webp`, `P1075281.webp`, `pgpTbm.webp`, `pgpHros.webp`, `smgImg.webp`, `image44251.webp`, `Thumbnail39.webp`, `Thumbnail43.webp` (`images.mastersunion.link` / `cdn.unionstack.in`)
- **People, Campus & Placements:** `Photo1.webp`–`Photo6.webp`, `AvantikaTomar.webp`–`NandiniSeth.webp`, `getprepped.webp`, `mentorship-masters.webp`, `shruti.webp`, `manya.webp`, `tushar1.webp`, `apurv.webp`, `priyal.webp`, `srijan.webp`, `gautam.webp`, `radhika.webp`, `vanya.webp`, `tilottama.webp`, `muMasters.webp`, `studentProjects.webp`, `clubAndMore.webp`, `diveIntoEntrepreneurship.webp`, `image44003.webp`, `image44004.webp`
- **Footer Accreditation Badge:** `https://files.mastersunion.link//test//Frame%202055246196%20(5).png`
