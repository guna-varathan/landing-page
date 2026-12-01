/**
 * Verified Masters' Union content for Batch 1 (Sections 3, 4, and 5).
 * Strictly sourced from https://mastersunion.org/ (no invented metrics or claims).
 */

export const KPI_STRIP_ITEMS = [
  {
    id: 'pgp-ctc',
    value: '33.39 LPA',
    label: 'Average CTC in PGP Cohort',
  },
  {
    id: 'venture-funding',
    value: '₹60Cr+',
    label: 'Funding Secured by Student Ventures',
  },
  {
    id: 'cxo-mentors',
    value: '500+',
    label: 'CXOs & Mentors on Campus',
  },
];

export const ABOUT_CONTENT = {
  eyebrow: 'About Masters’ Union University',
  title: 'Learn by Doing at India’s',
  emphasis: 'Corporate Hub',
  imageUrl: 'https://images.mastersunion.link/uploads/24122025/v1/Frame1321317322.webp',
  imageAlt: 'Masters’ Union University campus at DLF CyberPark, Gurugram',
  paragraphs: [
    'Situated inside DLF CyberPark, Gurugram alongside Fortune 500 neighbours including BCG, EY, and Gartner, Masters’ Union University delivers a data-backed approach to experiential education. Its faculty model combines 40% industry practitioners (CXOs and founders) with 30% full-time faculty and 30% visiting professors from Harvard, Stanford, Wharton, MIT Sloan, Cornell, Columbia, and NYU.',
    'Instead of limiting students to classroom theory, cohorts build profitable e-commerce businesses in the Dropshipping Challenge, launch real companies via the Venture Initiation Programme, manage a ₹5Cr Student Investment Fund, consult over 300 clients annually, and pitch to 150+ investors on Demo Day.',
  ],
  readMoreLabel: 'Explore the 40 / 30 / 30 Model',
  expandedPoints: [
    {
      label: '40% Industry Practitioners',
      detail: 'CXOs, MDs, and founders from Morgan Stanley, Hero Electric, Swiggy, SoftBank, and Reliance.',
    },
    {
      label: '30% Visiting Global Faculty',
      detail: 'Scholars teaching from Harvard, Stanford, Wharton, MIT Sloan, Cornell, Columbia, and NYU.',
    },
    {
      label: '30% Full-Time Faculty',
      detail: 'Dedicated research faculty from leading institutions including IIM Ahmedabad, IIM Calcutta, and IIM Tiruchirappalli.',
    },
  ],
};

export const PROGRAMME_DIRECTORY = {
  heading: 'FIND THE PROGRAMME BUILT FOR DOERS.',
  intro:
    'Explore industry-focused undergraduate, postgraduate, and executive tracks co-created with global corporate partners.',
  browseHeading: 'OR BROWSE BY:',
  browseLinks: [
    { label: 'Experiential Challenges (Dropshipping & VIP)', href: '#upcoming-sections' },
    { label: '40 / 30 / 30 Practitioner Faculty Model', href: '#about' },
    { label: '500+ On-Demand Mentor Network', href: '#upcoming-sections' },
    { label: 'Consulting Challenge & ₹5Cr Fund', href: '#upcoming-sections' },
    { label: 'Shark Tank & Demo Day Pitches', href: '#upcoming-sections' },
    { label: 'DLF CyberPark Campus & Careers', href: '#upcoming-sections' },
  ],
  categories: [
    {
      id: 'undergraduate',
      badge: 'UNDERGRADUATE',
      subgroups: [
        {
          title: 'BBA & Business Management (4 Years • On Campus)',
          items: [
            {
              name: 'BBA (Technology & Business Management)',
              format: 'On Campus',
              duration: '4 Years (incl. 1 year industry training)',
              status: 'Round 1 Applications Open — Deadline: 15th Dec ’26',
              summary:
                'Flagship undergraduate business and technology degree blending product, venture building, and a full year of industry training.',
            },
            {
              name: 'BBA (Marketing)',
              format: 'On Campus',
              duration: '4 Years',
              status: 'Round 1 Applications Open — Deadline: 15th Dec ’26',
              summary:
                'Built around foundations in behavioural psychology, consumer insight, and modern brand growth.',
            },
            {
              name: 'BBA (Finance & Economics)',
              format: 'On Campus',
              duration: '4 Years',
              status: 'Round 1 Applications Open — Deadline: 15th Dec ’26',
              summary:
                'Rigorous finance and economics track featuring structured CA or CFA preparation pathways.',
            },
          ],
        },
        {
          title: 'B.Tech. AI & Engineering Tracks (4 Years • On Campus)',
          items: [
            {
              name: 'B.Tech. (Data Science & AI)',
              format: 'On Campus',
              duration: '4 Years',
              status: 'Round 1 Applications Open — Deadline: 15th Dec ’26',
              summary:
                'Industry-co-designed AI and data engineering curriculum built in partnership with PwC and Ola Krutrim.',
            },
            {
              name: 'B.Tech. (Computer Science & AI)',
              format: 'On Campus',
              duration: '4 Years',
              status: 'Round 1 Applications Open — Deadline: 15th Dec ’26',
              summary:
                'Hands-on software engineering track where students ship production code in Term 1 and deploy AI on live data by final term.',
            },
            {
              name: 'B.Tech. (Robotics & AI)',
              format: 'On Campus',
              duration: '4 Years',
              status: 'Round 1 Applications Open — Deadline: 15th Dec ’26',
              summary:
                'Hardware-and-AI engineering programme where students build, deploy, and maintain a real physical robot beyond simulations.',
            },
            {
              name: 'B.Tech. (Bioscience & AI)',
              format: 'On Campus',
              duration: '4 Years',
              status: 'Round 1 Applications Open — Deadline: 15th Dec ’26',
              summary:
                'Interdisciplinary biotech and AI track backed by 4 dedicated labs; open to both PCM and PCB students.',
            },
          ],
        },
      ],
    },
    {
      id: 'postgraduate',
      badge: 'POSTGRADUATE',
      subgroups: [
        {
          title: 'Flagship & Specialised Master’s Pathways',
          items: [
            {
              name: 'PGD in Technology & Business Management (PGD TBM*)',
              format: 'On Campus',
              duration: '16 Months',
              status: 'Round 2 Deadline: 30th Nov ’26',
              summary:
                'Flagship postgraduate management programme delivering 33.39 LPA average PGP cohort CTC and 35+ international placement offers.',
            },
            {
              name: 'PGD in Human Resources & Organisation Strategy',
              format: 'On Campus',
              duration: '16 Months',
              status: 'Round 3 Deadline: 10th Jan ’27',
              summary:
                'Designed for people strategy, talent architecture, and organisational transformation leaders.',
            },
            {
              name: 'PGD in Sports Management & Gaming',
              format: 'On Campus',
              duration: '16 Months',
              status: 'Waitlist Open',
              summary:
                'Specialised management cohort covering sports leagues, esports ecosystems, media rights, and gaming ventures.',
            },
            {
              name: 'MBA Finance* with CFA Pathway',
              format: 'On Campus',
              duration: '24 Months',
              status: 'Applications Open',
              summary:
                'Two-year finance master’s integrated with CFA preparation and hands-on capital allocation.',
            },
          ],
        },
        {
          title: 'Applied Tech, Sustainability & Global Cohorts',
          items: [
            {
              name: 'PGD in Applied AI & Agentic Systems',
              format: 'On Campus / Cohort',
              duration: '15 Months',
              status: 'Cohort Admissions',
              summary:
                'Deep applied engineering track focused on agentic AI architectures and enterprise deployment.',
            },
            {
              name: 'PGD in Sustainability & Business Management',
              format: 'On Campus',
              duration: '16 Months',
              status: 'Cohort Admissions',
              summary:
                'Integrates ESG strategy, climate ventures, and sustainable supply chains.',
            },
            {
              name: 'PGD Four Nations Global Business',
              format: 'On Campus (Global)',
              duration: '4 Years',
              status: 'Applications Open',
              summary:
                'Multi-country global business immersion across four international commercial ecosystems.',
            },
            {
              name: 'PGC Bharat',
              format: 'Hybrid',
              duration: '24 Weeks',
              status: 'Waitlist Open',
              summary:
                'Hybrid postgraduate certificate focused on building and scaling businesses across Bharat markets.',
            },
          ],
        },
      ],
    },
    {
      id: 'executive',
      badge: 'EXECUTIVE & SPECIALISED',
      subgroups: [
        {
          title: 'Leadership, Family Business & Entrepreneurship',
          items: [
            {
              name: 'PGD Rise: General Management',
              format: 'Blended',
              duration: '1 Year',
              status: 'Admissions Open',
              summary:
                'Blended general management programme tailored for working professionals stepping into leadership.',
            },
            {
              name: 'PG Diploma — Owners & Promoters Management',
              format: 'Blended',
              duration: '1 Year',
              status: 'Admissions Open',
              summary:
                'Built for family-business scions, owners, and promoters modernising operations and growth.',
            },
            {
              name: 'PG Programme — Entrepreneurship & Business Acceleration',
              format: 'Blended',
              duration: '9 Months',
              status: 'Admissions Open',
              summary:
                'Hands-on venture scaling programme for early-stage founders and operators.',
            },
            {
              name: 'Executive Leadership Programme in AI & GCC Transformation',
              format: 'Blended',
              duration: '6 Months',
              status: 'Admissions Open',
              summary:
                'Strategic leadership cohort on AI adoption and Global Capability Centre transformation.',
            },
          ],
        },
        {
          title: 'Capital Markets, Bootcamps & Fellowships',
          items: [
            {
              name: 'PGD in Capital Markets & Trading',
              format: 'Blended',
              duration: '1 Year',
              status: 'Admissions Open',
              summary:
                'Practical equities, derivatives, and portfolio management cohort.',
            },
            {
              name: 'PGP in US Capital Markets & Trading',
              format: 'Online',
              duration: '9 Months',
              status: 'Admissions Open',
              summary:
                'Online specialisation in US equity markets, options, and institutional trading.',
            },
            {
              name: 'Applied Markets & Bloomberg Equity Research',
              format: 'Blended',
              duration: '12 Months',
              status: 'Admissions Open',
              summary:
                'Equity valuation and live terminal-backed research programme.',
            },
            {
              name: 'D2C Brand Bootcamp',
              format: 'Blended',
              duration: '10 Weeks',
              status: 'Admissions Open',
              summary:
                'Intensive 10-week sprint on launching and scaling direct-to-consumer brands.',
            },
            {
              name: 'Executive Presence & Public Speaking',
              format: 'Online',
              duration: '6 Months',
              status: 'Admissions Open',
              summary:
                'Communication and boardroom presence programme led by industry leaders.',
            },
            {
              name: 'Bharat Summer Fellowship',
              format: 'Travel-based',
              duration: '6 Weeks',
              status: 'Admissions Open',
              summary:
                'Six-week field-based fellowship exploring real economic engines across India.',
            },
          ],
        },
      ],
    },
  ],
};
