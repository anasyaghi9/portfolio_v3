import { useI18n } from '../i18n/I18nContext';
import { ui } from '../i18n/ui';
import { useTilt } from '../hooks';
import ProjectThumb from './ProjectThumb';
import { LuArrowUpRight } from './icons';

export function StatusChip({ status }) {
  const { t } = useI18n();
  return (
    <span className={`status-chip ${status === 'in-progress' ? 'status-chip--wip' : ''}`}>
      {t(status === 'completed' ? ui.projects.completed : ui.projects.inProgress)}
    </span>
  );
}

export default function ProjectCard({ project, showFeatured = false, showStatus = false, index = 0, animate = true }) {
  const { t } = useI18n();
  const tilt = useTilt(4);
  const animProps = animate ? { 'data-a': 'flip', style: { '--i': index, '--step': '140ms' } } : {};
  return (
    <article className="p-card spot" {...tilt} {...animProps}>
      <a className="p-card__link" href={`#project-${project.slug}`} aria-label={`${t(ui.projects.open)}: ${t(project.title)}`} />
      <div className="p-card__thumb">
        {project.image ? <img className="project-cms-image" src={project.image} alt={t(project.title)} loading="lazy" /> : <ProjectThumb kind={project.thumb} />}
        {showFeatured && project.featured && <span className="p-card__badge">{t(ui.projects.featured)}</span>}
        {showStatus && <span className="p-card__status"><StatusChip status={project.status} /></span>}
      </div>
      <div className="p-card__body">
        <h3 className="p-card__title">{t(project.title)}</h3>
        <p className="p-card__desc">{t(project.short)}</p>
        <div className="p-card__foot">
          <ul className="chips chips--sm">
            {project.tags.map((tag, k) => (
              <li key={tag} className="chip" data-a={animate ? '' : undefined} style={{ '--i': k, '--d': `${index * 140 + 600}ms`, '--step': '60ms' }}>
                {tag}
              </li>
            ))}
          </ul>
          <span className="p-card__arrow" aria-hidden="true"><LuArrowUpRight /></span>
        </div>
      </div>
    </article>
  );
}
