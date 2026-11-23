import { useState } from 'react';
import Section, { SectionLabel } from './Section';
import ProjectCard from './ProjectCard';
import { LuArrowLeft } from './icons';
import { useI18n } from '../i18n/I18nContext';
import { ui } from '../i18n/ui';
import { projects } from '../data/content';

export default function ProjectsPage() {
  const { t } = useI18n();
  const [filter, setFilter] = useState('all');
  const count = (k) => (k === 'all' ? projects.length : projects.filter((p) => p.status === k).length);
  const shown = filter === 'all' ? projects : projects.filter((p) => p.status === filter);
  const filters = [
    { k: 'all', label: ui.projects.all },
    { k: 'completed', label: ui.projects.completed },
    { k: 'in-progress', label: ui.projects.inProgress },
  ];
  return (
    <main className="page" id="main">
      <Section className="page__sec" label={ui.sections.allProjects} rootMargin="0px">
        <a href="#projects" className="crumb">
          <LuArrowLeft className="flip-rtl" aria-hidden="true" />
          {t({ en: 'Home', ar: 'الرئيسية' })}
        </a>
        <h1 className="page__title" data-a="up">{t(ui.sections.allProjects)}</h1>
        <div role="group" aria-label={t(ui.projects.filter)} className="filters" data-a="up" style={{ '--i': 1 }}>
          {filters.map((f) => (
            <button key={f.k} type="button" className="filter" aria-pressed={filter === f.k} onClick={() => setFilter(f.k)}>
              {t(f.label)} <small>{count(f.k)}</small>
            </button>
          ))}
        </div>
        {shown.length ? (
          <div className="proj-grid" key={filter}>
            {shown.map((p, i) => (
              <ProjectCard key={p.slug} project={p} index={i} showFeatured showStatus />
            ))}
          </div>
        ) : (
          <p className="empty" role="status">{t(ui.projects.empty)}</p>
        )}
      </Section>
    </main>
  );
}
