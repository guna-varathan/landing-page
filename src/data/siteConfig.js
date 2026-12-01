/**
 * Verified Masters' Union University brand, navigation, and hero content.
 * Every internal hash link resolves to an active DOM element ID; external links
 * point to verified https://mastersunion.org/ endpoints.
 */

import { MEDIA } from '@assets/media';

export const BRAND = {
  name: 'Masters’ Union University',
  shortName: 'MASTERS’ UNION UNIVERSITY',
  campusTag: 'DLF CYBERPARK, GURUGRAM',
  tagline: 'Learn by Doing',
  email: 'info@mastersunion.org',
  copyright: 'Copyright © 2026 Masters’ Union School of Business',
};

export const UTILITY_LINKS = [
  { label: 'Enterprise L&D', href: '#directory-executive' },
  { label: 'For Companies', href: 'https://mastersunion.org/for-companies', external: true },
  { label: 'Jobs', href: 'https://mastersunion.org/jobs', external: true },
  { label: 'Events', href: 'https://mastersunion.org/events', external: true },
  { label: 'Become a Master', href: 'https://mastersunion.org/become-a-master', external: true },
  { label: 'Blog', href: 'https://mastersunion.org/blog', external: true },
];

export const PRIMARY_NAV = [
  {
    id: 'about',
    label: 'About Us',
    href: '#about',
    groups: [
      {
        title: 'Institution',
        links: [
          {
            label: 'Learn by Doing Philosophy',
            desc: 'Data-backed approach to experiential education',
            href: '#about',
          },
          {
            label: 'DLF CyberPark Campus',
            desc: 'Situated alongside BCG, EY & Gartner in Gurugram',
            href: '#about',
          },
        ],
      },
      {
        title: 'Governance & Publications',
        links: [
          {
            label: 'EFMD, AACSB & NSDC',
            desc: 'Global memberships & NSDC Training Partner',
            href: '#footer',
          },
          {
            label: 'Scratch Magazine & Publications',
            desc: 'Official student & industry publication',
            href: '#upcoming-sections',
          },
        ],
      },
    ],
  },
  {
    id: 'academics',
    label: 'Academics',
    href: '#programmes',
    groups: [
      {
        title: 'Undergraduate (4 Years)',
        links: [
          {
            label: 'BBA (Tech & Business Management)',
            desc: '4 years including 1 year of industry training',
            href: '#directory-undergraduate',
          },
          {
            label: 'BBA (Marketing) & BBA (Finance)',
            desc: 'Consumer insight, CA & CFA pathways',
            href: '#directory-undergraduate',
          },
          {
            label: 'B.Tech. (Data Science & AI)',
            desc: 'Co-designed with PwC and Ola Krutrim',
            href: '#directory-undergraduate',
          },
          {
            label: 'B.Tech. (CS & AI / Robotics / Bio)',
            desc: 'Ship software Term 1 & build real robots',
            href: '#directory-undergraduate',
          },
        ],
      },
      {
        title: 'Postgraduate & Executive',
        links: [
          {
            label: 'PGD in Tech & Business Management',
            desc: '16 Months • 33.39 LPA Average PGP CTC',
            href: '#directory-postgraduate',
          },
          {
            label: 'MBA Finance (CFA Pathway)',
            desc: '24 Months • Run the ₹5Cr Investment Fund',
            href: '#directory-postgraduate',
          },
          {
            label: 'PGD in HROS & Sports Management',
            desc: '16 Months • Industry-aligned cohorts',
            href: '#directory-postgraduate',
          },
          {
            label: 'Executive & Family Business',
            desc: 'PGD Rise, OPM & 1:1 Executive Coaching',
            href: '#directory-executive',
          },
        ],
      },
    ],
  },
  {
    id: 'admissions',
    label: 'Admissions',
    href: '#enquiry',
    groups: [
      {
        title: '2026–27 Admissions Rounds',
        links: [
          {
            label: 'UG Round 1 Applications',
            desc: 'Deadline: 15th Dec ’26 (BBA & B.Tech)',
            href: '#directory-undergraduate',
          },
          {
            label: 'PGD HROS Round 3',
            desc: 'Deadline: 10th Jan ’27 (16 Months)',
            href: '#directory-postgraduate',
          },
        ],
      },
      {
        title: 'Prospectus & Campus Visit',
        links: [
          {
            label: 'Download 2026 Yearbook',
            desc: 'Official Masters’ Union prospectus PDF',
            href: MEDIA.hero.yearbookPdf,
            external: true,
          },
          {
            label: 'Submit Admissions Enquiry',
            desc: 'Tower C, DLF CyberPark, Gurugram',
            href: '#enquiry',
          },
        ],
      },
    ],
  },
  {
    id: 'innovation',
    label: 'Innovation',
    href: '#upcoming-sections',
    groups: [
      {
        title: 'Experiential Challenges',
        links: [
          {
            label: 'Dropshipping Challenge',
            desc: 'Generate ₹1Cr+ revenue in 90 days',
            href: '#about',
          },
          {
            label: 'Venture Initiation Programme',
            desc: '200+ real student startups launched',
            href: '#upcoming-sections',
          },
        ],
      },
      {
        title: 'Capital & Consulting',
        links: [
          {
            label: 'Demo Day & VC Pitches',
            desc: '150+ investors • Up to ₹35Cr+ valuation',
            href: '#upcoming-sections',
          },
          {
            label: '₹5Cr Student Investment Fund',
            desc: '65%+ returns generated in 2024–25',
            href: '#about',
          },
        ],
      },
    ],
  },
  { id: 'careers', label: 'Careers', href: '#kpi-outcomes' },
  { id: 'faculty', label: 'Faculty', href: '#about' },
  {
    id: 'student-life',
    label: 'Student Life',
    href: '#upcoming-sections',
    groups: [
      {
        title: 'On Campus & Beyond',
        links: [
          {
            label: 'Student Projects & Clubs',
            desc: '50+ domestic & international immersions',
            href: '#upcoming-sections',
          },
          {
            label: '500+ On-Demand Mentors',
            desc: 'Consulting, Product, Marketing & Finance',
            href: '#kpi-outcomes',
          },
        ],
      },
      {
        title: 'Media & Voices',
        links: [
          {
            label: 'Shark Tank Campus Special',
            desc: 'HookD, Meta Fashion, Bullspree, HiveSchool, MemoTag',
            href: '#upcoming-sections',
          },
          {
            label: 'Union Press Newsletters',
            desc: 'Unfiltered perspectives on business & education',
            href: 'https://unionpress.beehiiv.com/',
            external: true,
          },
        ],
      },
    ],
  },
  { id: 'ventures', label: 'MU Ventures', href: 'https://ventures.mastersunion.org/', external: true },
];

export const HERO_SLIDES = [
  {
    id: 'learn-by-doing',
    desktopImage: MEDIA.hero.slides.cyberparkDesktop,
    mobileImage: MEDIA.hero.slides.cyberparkMobile,
    imageAlt: 'Masters’ Union University building at DLF CyberPark, Gurugram at dusk',
    headingPrefix: 'Learn by',
    headingEmphasis: 'Doing',
    subtitle: 'An Industry-Focused Educational Institution',
    highlights: '33.39 LPA Avg PGP CTC  •  ₹60Cr+ Student Venture Funding  •  500+ Mentors',
    ctaLabel: 'Download Yearbook ↗',
    ctaHref: MEDIA.hero.yearbookPdf,
    ctaExternal: true,
    secondaryLabel: 'Explore Programmes',
    secondaryHref: '#programmes',
  },
  {
    id: 'practitioner-faculty',
    desktopImage: MEDIA.hero.slides.experientialCampus,
    mobileImage: MEDIA.hero.slides.experientialCampus,
    imageAlt: 'Masters’ Union experiential learning and corporate campus collaboration',
    headingPrefix: '40% CXOs. 30% Global',
    headingEmphasis: 'Visiting Faculty',
    subtitle: 'Our Masters don’t just teach the playbook. They wrote it.',
    highlights: 'Harvard, Stanford, Wharton & MIT Sloan  •  Morgan Stanley, Swiggy & SoftBank',
    ctaLabel: 'Explore Faculty Model',
    ctaHref: '#about',
    ctaExternal: false,
    secondaryLabel: 'View Outcomes',
    secondaryHref: '#kpi-outcomes',
  },
  {
    id: 'admissions-2026',
    desktopImage: MEDIA.hero.slides.demoDayStage,
    mobileImage: MEDIA.hero.slides.demoDayStage,
    imageAlt: 'Masters’ Union Demo Day and student startup pitch showcase',
    headingPrefix: 'Admissions',
    headingEmphasis: '2026',
    subtitle: 'Industry-co-created undergraduate, postgraduate & executive cohorts',
    trackLinks: [
      { label: 'BBA', href: '#directory-undergraduate' },
      { label: 'B.TECH AI', href: '#directory-undergraduate' },
      { label: 'PGD TBM', href: '#directory-postgraduate' },
      { label: 'MBA FINANCE', href: '#directory-postgraduate' },
      { label: 'EXECUTIVE', href: '#directory-executive' },
    ],
    ctaLabel: 'Apply Now',
    ctaHref: '#enquiry',
    ctaExternal: false,
    secondaryLabel: 'Explore Campus',
    secondaryHref: '#about',
  },
];

export const HERO_FLOATING_BOX = {
  admissionsTitle: 'Admissions 2026',
  admissionsLinks: [
    { label: 'UG (BBA & B.Tech) — Round 1: 15 Dec ’26', href: '#directory-undergraduate' },
    { label: 'PGD HROS — Round 3: 10 Jan ’27', href: '#directory-postgraduate' },
    { label: 'MBA Finance & PGD TBM — Applications Open', href: '#directory-postgraduate' },
  ],
  associationTitle: 'Industry & Hiring Partners',
  marqueePartners: [
    'PwC',
    'Ola Krutrim',
    'Microsoft',
    'McKinsey',
    'Meta',
    'Morgan Stanley',
  ],
};

export const HERO_QUICK_NAV = [
  { label: 'UNDERGRADUATE', href: '#directory-undergraduate' },
  { label: 'POSTGRADUATE', href: '#directory-postgraduate' },
  { label: 'EXECUTIVE', href: '#directory-executive' },
  { label: 'INNOVATION LABS', href: '#upcoming-sections' },
  { label: 'APPLY NOW ▸', href: '#enquiry', isCta: true },
];

export const FOOTER_COLUMNS = [
  {
    title: 'Academics',
    links: [
      { label: 'Undergraduate Programmes', href: '#directory-undergraduate' },
      { label: 'Postgraduate Programmes', href: '#directory-postgraduate' },
      { label: 'Executive Education', href: '#directory-executive' },
      { label: '40/30/30 Faculty Model', href: '#about' },
    ],
  },
  {
    title: 'Innovation & Careers',
    links: [
      { label: 'Experiential Ventures', href: '#about' },
      { label: 'Upcoming Startup Showcase', href: '#upcoming-sections' },
      { label: 'Institutional Outcomes', href: '#kpi-outcomes' },
      { label: '2026 Yearbook PDF', href: MEDIA.hero.yearbookPdf, external: true },
    ],
  },
  {
    title: 'Connect',
    links: [
      { label: 'Admissions Enquiry Form', href: '#enquiry' },
      { label: 'Browse All Programmes', href: '#programmes' },
      { label: 'Union Press Newsletters', href: 'https://unionpress.beehiiv.com/', external: true },
      { label: 'info@mastersunion.org', href: 'mailto:info@mastersunion.org' },
    ],
  },
];

export const SEARCH_SUGGESTIONS = [
  { title: 'BBA (Tech & Business Management)', category: 'Undergraduate', href: '#directory-undergraduate' },
  { title: 'B.Tech. (Data Science & AI)', category: 'Undergraduate', href: '#directory-undergraduate' },
  { title: 'PGD in Tech & Business Management', category: 'Postgraduate', href: '#directory-postgraduate' },
  { title: 'MBA Finance (CFA Pathway)', category: 'Postgraduate', href: '#directory-postgraduate' },
  { title: 'PGD Rise & Executive Leadership', category: 'Executive', href: '#directory-executive' },
  { title: '40/30/30 Faculty Model & Experiential Learning', category: 'About', href: '#about' },
  { title: 'Admissions Quick Enquiry Form', category: 'Admissions', href: '#enquiry' },
  { title: '2026 Yearbook Prospectus PDF', category: 'Admissions', href: MEDIA.hero.yearbookPdf, external: true },
];
