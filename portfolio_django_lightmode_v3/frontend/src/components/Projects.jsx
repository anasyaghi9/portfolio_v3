import Section, { SectionLabel } from './Section';
import ProjectCard from './ProjectCard';
import { LuArrowRight } from './icons';
import { useI18n } from '../i18n/I18nContext';
import { ui } from '../i18n/ui';
import { projects } from '../data/content';

export default function Projects() {
  const { t } = useI18n();
  // Featured = completed projects only
  const featured = projects.filter((p) => p.featured && p.status === 'completed');
  return (
    <Section id="projects" label={ui.sections.featured}>
      <div className="proj-head">
        <SectionLabel>{t(ui.sections.featured)}</SectionLabel>
        <a href="#all-projects" className="view-all" data-a="fade" style={{ '--d': '500ms' }}>
          {t(ui.projects.viewAll)}
          <LuArrowRight className="flip-rtl" aria-hidden="true" />
        </a>
      </div>
      <div className="proj-grid">
        {featured.map((p, i) => (
          <ProjectCard key={p.slug} project={p} index={i} showFeatured />
        ))}
      </div>
    </Section>
  );
}
