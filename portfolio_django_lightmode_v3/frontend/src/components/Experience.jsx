import Section, { SectionLabel } from './Section';
import { Icon } from './icons';
import { useI18n } from '../i18n/I18nContext';
import { ui } from '../i18n/ui';
import { experience } from '../data/content';

export default function Experience() {
  const { t } = useI18n();
  return (
    <Section id="experience" label={ui.sections.experience}>
      <SectionLabel>{t(ui.sections.experience)}</SectionLabel>
      <div className="timeline">
        {experience.map((e, i) => (
          <div className="tl-row" key={i} style={{ '--i': i, '--step': '700ms' }}>
            <div className="tl-date" data-a="slide" style={{ '--d': '100ms' }}>{t(e.period)}</div>
            <div className="tl-rail" aria-hidden="true"><span className="tl-dot" /></div>
            <div className="tl-who" data-a="slide" style={{ '--d': '250ms' }}>
              <span className="tl-icon"><Icon name={e.icon} /></span>
              <div>
                <h3 className="tl-role">{t(e.role)}</h3>
                <p className="tl-org">{t(e.org)}</p>
              </div>
            </div>
            <p className="tl-text" data-a="up" style={{ '--d': '400ms' }}>{t(e.text)}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
