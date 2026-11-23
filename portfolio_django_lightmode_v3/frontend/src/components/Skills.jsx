import Section, { SectionLabel } from './Section';
import { useI18n } from '../i18n/I18nContext';
import { ui } from '../i18n/ui';
import { skillGroups, tools } from '../data/content';
import { TOOL_ICONS, LuCode } from './icons';

export default function Skills() {
  const { t } = useI18n();
  return (
    <Section id="skills" label={ui.sections.skills}>
      <SectionLabel>{t(ui.sections.skills)}</SectionLabel>
      <div className="skills">
        {skillGroups.map((g, gi) => (
          <div key={gi} className="skill-card" data-a="up" style={{ '--i': gi, '--step': '120ms' }}>
            <h3 className="skill-card__title mono-label">{t(g.title)}</h3>
            <ul className="chips">
              {g.items.map((it, ci) => (
                <li key={it} className="chip" data-a style={{ '--i': ci, '--d': `${gi * 120 + 350}ms` }}>
                  {it}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <h3 className="sub-label tools-label mono-label" data-a="fade" style={{ '--d': '300ms' }}>{t(ui.sections.tools)}</h3>
      <ul className="tools">
        {tools.map((tool, i) => {
          const Ic = TOOL_ICONS[tool.icon] ?? LuCode;
          return (
            <li key={tool.name} className="tool" data-a="pop" style={{ '--i': i, '--step': '60ms', '--d': '450ms', '--brand': tool.color }}>
              <Ic className="tool__icon" aria-hidden="true" />
              <span className="tool__name">{tool.name}</span>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
