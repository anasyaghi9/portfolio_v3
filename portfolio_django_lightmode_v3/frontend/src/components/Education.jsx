import Section, { SectionLabel } from './Section';
import { Icon, LuExternalLink } from './icons';
import { useI18n } from '../i18n/I18nContext';
import { ui } from '../i18n/ui';
import { education, certifications } from '../data/content';
import { useSpotlight } from '../hooks';

export default function Education() {
  const { t } = useI18n();
  const spot = useSpotlight();
  return (
    <Section id="education" label={ui.sections.education}>
      <SectionLabel>{t(ui.sections.education)}</SectionLabel>
      <div className="edu-grid">
        {education.map((e, i) => (
          <article key={i} className="edu-card spot" onPointerMove={spot} data-a="flip" style={{ '--i': i }}>
            <span className="edu-card__icon draw"><Icon name="graduation" strokeWidth={1.6} /></span>
            <div>
              <h3 className="edu-card__title">{t(e.degree)}</h3>
              <p className="edu-card__sub">{t(e.school)}</p>
              <p className="edu-card__meta">{t(e.period)}</p>
            </div>
          </article>
        ))}
      </div>

      <h3 className="sub-label" style={{ marginTop: 44 }} data-a="fade" >{t(ui.sections.certifications)}</h3>
      <div className="edu-grid">
        {certifications.map((c, i) => (
          <article key={i} className="edu-card spot" onPointerMove={spot} data-a="flip" style={{ '--i': i + 1 }}>
            <span className="edu-card__icon draw"><Icon name="award" strokeWidth={1.6} /></span>
            <div>
              <h3 className="edu-card__title">{t(c.title) || t(ui.certs.pending)}</h3>
              <p className="edu-card__sub">
                {c.issuer}
                {c.platform ? ` · ${t(ui.certs.via)} ${c.platform}` : ''}
              </p>
              {c.date && <p className="edu-card__meta">{c.date}</p>}
              {c.url && (
                <a className="edu-card__link" href={c.url} target="_blank" rel="noopener noreferrer">
                  {t(ui.certs.verify)} <LuExternalLink aria-hidden="true" size={12} />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
