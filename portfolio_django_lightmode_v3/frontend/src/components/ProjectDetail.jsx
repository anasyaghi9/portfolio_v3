import Section from './Section';
import ProjectThumb from './ProjectThumb';
import { StatusChip } from './ProjectCard';
import { LuArrowLeft, LuArrowRight, LuGithub, LuExternalLink } from './icons';
import { useI18n } from '../i18n/I18nContext';
import { ui } from '../i18n/ui';
import { projects } from '../data/content';

export default function ProjectDetail({ slug }) {
  const { t } = useI18n();
  const idx = projects.findIndex((p) => p.slug === slug);
  const p = projects[idx];
  if (!p) {
    return (
      <main className="page" id="main">
        <div className="container">
          <a href="#all-projects" className="crumb"><LuArrowLeft className="flip-rtl" aria-hidden="true" />{t(ui.projects.back)}</a>
          <p className="empty" role="status" style={{ marginTop: 28 }}>{t(ui.projects.notFound)}</p>
        </div>
      </main>
    );
  }
  const next = projects[(idx + 1) % projects.length];
  return (
    <main className="page" id="main">
      <Section label={p.title} rootMargin="0px">
        <a href="#all-projects" className="crumb">
          <LuArrowLeft className="flip-rtl" aria-hidden="true" />
          {t(ui.projects.back)}
        </a>
        <div style={{ display: 'flex', gap: 14, alignItems: 'center', flexWrap: 'wrap' }} data-a="up">
          <h1 className="page__title">{t(p.title)}</h1>
          <StatusChip status={p.status} />
        </div>
        <p className="page__sub" data-a="up" style={{ '--i': 1 }}>{t(p.short)}</p>

        <div className="case">
          <div>
            <div className="case__hero" data-a="scan">{p.image ? <img className="project-cms-image" src={p.image} alt={t(p.title)} /> : <ProjectThumb kind={p.thumb} />}</div>
            {!p.image && <p className="case__caption" data-a="fade" style={{ '--d': '800ms' }}>{t(ui.projects.illustration)}</p>}

            {p.gallery?.length > 0 && (
              <div className="project-gallery" aria-label={t(p.title)}>
                {p.gallery.map((photo, i) => (
                  <figure className="project-gallery__item" key={`${photo.url}-${i}`}>
                    <a href={photo.url} target="_blank" rel="noopener noreferrer" aria-label={`${t(p.title)} — ${i + 1}`}>
                      <img src={photo.url} alt={t(photo.caption) || `${t(p.title)} — ${i + 1}`} loading="lazy" />
                    </a>
                    {t(photo.caption) && <figcaption>{t(photo.caption)}</figcaption>}
                  </figure>
                ))}
              </div>
            )}

            <div data-a="up" style={{ '--i': 2 }}>
              <h2>{t(ui.projects.overview)}</h2>
              <p>{t(p.overview)}</p>
            </div>
            <div data-a="up" style={{ '--i': 3 }}>
              <h2>{t(ui.projects.features)}</h2>
              <ul className="case__list">
                {t(p.features).map((f, i) => <li key={i}>{f}</li>)}
              </ul>
            </div>
            {p.challenge && (
              <div data-a="up" style={{ '--i': 4 }}>
                <h2>{t(ui.projects.challenge)}</h2>
                <p>{t(p.challenge)}</p>
              </div>
            )}
          </div>

          <aside className="case__side" data-a="slide" style={{ '--d': '300ms' }}>
            <div>
              <h3>{t(ui.projects.stack)}</h3>
              <ul className="chips chips--sm">{p.stack.map((s) => <li className="chip" key={s}>{s}</li>)}</ul>
            </div>
            <div>
              <h3>{t(ui.projects.role)}</h3>
              <p>{t(ui.projects.roleText)}</p>
            </div>
            {p.note && <div className="note-box">{t(p.note)}</div>}
            <div className="case__links">
              {p.github && (
                <a className="btn btn--primary" href={p.github} target="_blank" rel="noopener noreferrer">
                  <LuGithub aria-hidden="true" />{t(ui.projects.repo)}
                </a>
              )}
              {p.demo ? (
                <a className="btn btn--ghost" href={p.demo} target="_blank" rel="noopener noreferrer">
                  <LuExternalLink aria-hidden="true" />{t(ui.projects.demo)}
                </a>
              ) : (
                <p style={{ fontSize: 12.5, color: 'var(--faint)' }}>{t(ui.projects.noDemo)}</p>
              )}
            </div>
          </aside>
        </div>

        <div className="next" data-a="fade" style={{ '--d': '600ms' }}>
          <a href={`#project-${next.slug}`}>
            <span>
              <small>{t(ui.projects.next)}</small>
              {t(next.title)}
            </span>
            <LuArrowRight className="flip-rtl" aria-hidden="true" />
          </a>
        </div>
      </Section>
    </main>
  );
}
