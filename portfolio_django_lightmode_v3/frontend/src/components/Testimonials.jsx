import { useEffect, useRef, useState } from 'react';
import Section, { SectionLabel } from './Section';
import { LuQuote } from './icons';
import { useI18n } from '../i18n/I18nContext';
import { ui } from '../i18n/ui';
import { testimonials } from '../data/content';

const initials = (name) =>
  name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();

export default function Testimonials() {
  const { t } = useI18n();
  const track = useRef(null);
  const [active, setActive] = useState(1);
  const items = testimonials.items;

  useEffect(() => {
    const el = track.current;
    if (!el) return undefined;
    const update = () => {
      if (el.scrollWidth <= el.clientWidth + 4) {
        setActive(Math.min(1, items.length - 1)); // desktop: all cards visible, middle dot like the reference
        return;
      }
      const card = el.children[0];
      const step = card.getBoundingClientRect().width + 16;
      setActive(Math.min(items.length - 1, Math.round(Math.abs(el.scrollLeft) / step)));
    };
    update();
    el.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      el.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [items.length]);

  const go = (i) => {
    const el = track.current;
    if (el && el.scrollWidth > el.clientWidth + 4) el.children[i]?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    setActive(i);
  };

  return (
    <Section id="testimonials" label={ui.sections.testimonials}>
      <SectionLabel
        sample={testimonials.isPlaceholder ? <span className="sample-badge mono-label">{t(ui.testimonials.sample)}</span> : null}
      >
        {t(ui.sections.testimonials)}
      </SectionLabel>
      <div className="testi" ref={track}>
        {items.map((it, i) => (
          <figure className="t-card" key={i} data-a="flip" style={{ '--i': i, '--step': '140ms' }}>
            <span className="t-card__q" data-a="pop" style={{ '--d': `${i * 140 + 400}ms` }}><LuQuote /></span>
            <blockquote className="t-card__text">{t(it.quote)}</blockquote>
            <figcaption className="t-card__who">
              <span className="avatar" aria-hidden="true">{initials(it.name.en)}</span>
              <span>
                <span className="t-card__name" style={{ display: 'block' }}>{t(it.name)}</span>
                <span className="t-card__role" style={{ display: 'block' }}>{t(it.role)}</span>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="dots" data-a="fade" style={{ '--d': '800ms' }}>
        {items.map((_, i) => (
          <button key={i} type="button" aria-label={`${t(ui.testimonials.dots)} ${i + 1}`} aria-current={active === i} onClick={() => go(i)} />
        ))}
      </div>
    </Section>
  );
}
