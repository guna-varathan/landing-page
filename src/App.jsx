import { Section, SiteFooter, SiteHeader, SkipLink } from '@components/layout';
import { HeroSection } from '@components/sections/HeroSection';
import { KpiStripSection } from '@components/sections/KpiStripSection';
import { AboutSection } from '@components/sections/AboutSection';
import { ProgrammeDirectorySection } from '@components/sections/ProgrammeDirectorySection';
import { Badge, Card } from '@components/ui';

/**
 * Main Application Shell assembling Sections 0–5 (Header, Hero, Quick-Nav,
 * KPI Strip, About Split, Programme Directory) in exact DESIGN_MAPPING.md order.
 */
export default function App() {
  return (
    <div id="top">
      <SkipLink />
      <SiteHeader />

      <main id="main-content" className="site-main" tabIndex={-1}>
        <HeroSection />
        <KpiStripSection />
        <AboutSection />
        <ProgrammeDirectorySection />

        <Section
          id="upcoming-sections"
          theme="muted"
          spacing="compact"
          eyebrow="Next Implementation Batches"
          title="Upcoming Page"
          emphasis="Sections"
          subtitle="Sections 01–05 are complete. Remaining bands below are queued in exact DESIGN_MAPPING.md order."
        >
          <div className="grid grid--3">
            <Card
              variant="elevated"
              eyebrow="Batch 2 (Sections 06–08)"
              title="Experiential Highlights, Media & Student Startups"
              footer={<Badge variant="spectrum">Next Batch</Badge>}
            >
              <p>
                2×2 Experiential grid + live updates, skewed-edge Thought Leadership carousel,
                and Shark Tank student startup stories.
              </p>
            </Card>

            <Card
              variant="elevated"
              eyebrow="Batch 3 (Sections 09–12)"
              title="Utility Strip, Counters, Partners & Alumni Voices"
              footer={<Badge variant="dark">Queued</Badge>}
            >
              <p>
                3-card color-inverting strip, scroll-animated 5-card counter row,
                2×2 &amp; 3×4 partner/placement grid, and alumni testimonials.
              </p>
            </Card>

            <Card
              variant="elevated"
              eyebrow="Batch 4 (Section 13)"
              title="5-Band HKBK Footer & Floating Controls"
              footer={<Badge variant="dark">Queued</Badge>}
            >
              <p>
                Enquiry form + flagship programme arrows, orange social/CTA strip,
                sitemap + EFMD/AACSB/NSDC accreditations, contact cards &amp; FABs.
              </p>
            </Card>
          </div>
        </Section>
      </main>

      <SiteFooter />
    </div>
  );
}
