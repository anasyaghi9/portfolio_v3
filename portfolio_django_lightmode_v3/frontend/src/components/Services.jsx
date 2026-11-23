import Section, { SectionLabel } from './Section';
import { Icon } from './icons';
import { useI18n } from '../i18n/I18nContext';
import { ui } from '../i18n/ui';
import { services } from '../data/content';
import { useSpotlight } from '../hooks';

export default function Services() {
  const { t } = useI18n();
  const spot = useSpotlight();
  return (
    <Section id="services" label={ui.sections.services}>
      <SectionLabel>{t(ui.sections.services)}</SectionLabel>
      <div className="cards-6">
        {services.map((s, i) => (
          <article key={i} className="svc spot" onPointerMove={spot} data-a="flip" style={{ '--i': i, '--step': '110ms' }}>
            <span className="svc__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
            <div className="svc__icon draw" style={{ '--i': i, '--step': '110ms' }}>
              <Icon name={s.icon} strokeWidth={1.5} />
            </div>
            <div>
              <h3 className="svc__title">{t(s.title)}</h3>
              <p className="svc__text">{t(s.text)}</p>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
