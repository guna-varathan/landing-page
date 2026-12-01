import { Container } from '@components/layout/Container';
import { KPI_STRIP_ITEMS } from '@data/batch1Data';

/**
 * Section 3: Full-width 3-Column KPI Strip (HKBK .top-placement-acre).
 */
export function KpiStripSection() {
  return (
    <section id="kpi-outcomes" className="kpi-strip" aria-label="Key institutional outcomes">
      <Container width="wide">
        <ul className="kpi-strip__grid">
          {KPI_STRIP_ITEMS.map((item) => (
            <li key={item.id} className="kpi-strip__item">
              <span className="kpi-strip__value">{item.value}</span>
              <span className="kpi-strip__label">{item.label}</span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
