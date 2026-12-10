import Section, { SectionLabel, useSectionIn } from './Section';
import Rich from './Rich';
import { Icon } from './icons';
import { useCountUp } from '../hooks';
import { useI18n } from '../i18n/I18nContext';
import { ui } from '../i18n/ui';
import { about, profile } from '../data/content';

function Stat({ stat, i }) {
  const { t } = useI18n();
  const inView = useSectionIn();
  const n = useCountUp(stat.value, inView, 1500, 900 + i * 180);
  return (
    <div className="stat">
      <span className="stat__icon" data-a="pop" style={{ '--i': i, '--d': '800ms', '--step': '160ms' }}>
        <Icon name={stat.icon} />
      </span>
      <div data-a="up" style={{ '--i': i, '--d': '900ms', '--step': '160ms' }}>
        <div className="stat__value" aria-label={`${stat.value}${stat.suffix}`}>
          <span aria-hidden="true" dir="ltr" style={{ unicodeBidi: 'isolate' }}>{n}{stat.suffix}</span>
        </div>
        <div className="stat__label mono-label">{t(stat.label)}</div>
      </div>
    </div>
  );
}

export default function About() {
  const { t } = useI18n();
  return (
    <Section id="about" label={ui.sections.about}>
      <div className="about">
        <figure className="about__photo">
          <div className="about__frame" data-a="scan" style={{ '--d': '350ms' }}>
            <img
              src={profile.photoUrl || "./images/anas.webp"}
              srcSet={!profile.photoUrl || profile.photoUrl === "/images/anas.webp" ? "./images/anas-sm.webp 600w, ./images/anas.webp 1200w" : undefined}
              sizes="(max-width: 900px) 90vw, 700px"
              width="1200"
              height="1310"
              alt={`${t(profile.fullName)}`}
              loading="lazy"
              decoding="async"
            />
          </div>
          <span className="about__bar" data-a="grow-y" style={{ '--d': '250ms' }} aria-hidden="true" />
          <i className="about__corner about__corner--tl" data-a="pop" style={{ '--d': '150ms' }} aria-hidden="true" />
          <i className="about__corner about__corner--tr" data-a="pop" style={{ '--d': '250ms' }} aria-hidden="true" />
          <i className="about__corner about__corner--bl" data-a="pop" style={{ '--d': '350ms' }} aria-hidden="true" />
          <i className="about__corner about__corner--br" data-a="pop" style={{ '--d': '450ms' }} aria-hidden="true" />
          <div className="about__tag">
            <SectionLabel>{t(ui.sections.about)}</SectionLabel>
          </div>
        </figure>

        <div>
          <h2 className="about__heading">
            <Rich text={t(about.heading)} startIndex={2} />
          </h2>
          <p className="about__text" data-a="up" style={{ '--d': '700ms' }}>{t(about.text)}</p>
          <div className="stats">
            {about.stats.map((s, i) => <Stat key={i} stat={s} i={i} />)}
          </div>
        </div>
      </div>
    </Section>
  );
}
