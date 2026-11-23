import { useEffect, useState } from 'react';
import { useI18n } from '../i18n/I18nContext';
import { ui } from '../i18n/ui';
import { profile, links, heroCode } from '../data/content';
import { prefersReducedMotion } from '../hooks';
import Globe from './Globe';
import { LuArrowRight, LuDownload, LuGithub, LuLinkedin, LuMail, CodeforcesIcon } from './icons';

const GLYPHS = '01{}<>/\\_=+*#$%&;:';

/** Letters "decode" from random glyphs into the real name, left to right. */
function Scramble({ text, delay = 400, className = '' }) {
  const reduce = prefersReducedMotion();
  const [out, setOut] = useState(() => (reduce ? text : [...text].map((c) => (c === ' ' ? ' ' : ' '))));

  useEffect(() => {
    if (reduce) {
      setOut(text);
      return undefined;
    }
    let raf = 0;
    let last = 0;
    const start = performance.now() + delay;
    const chars = [...text];
    const total = chars.length * 85 + 650;
    const tick = (now) => {
      const t = now - start;
      if (t < 0) {
        raf = requestAnimationFrame(tick);
        return;
      }
      if (now - last > 45 || t >= total) {
        last = now;
        setOut(
          chars.map((c, i) => {
            if (c === ' ') return ' ';
            return t >= i * 85 + 650 ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          }),
        );
      }
      if (t < total) raf = requestAnimationFrame(tick);
      else setOut(chars);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [text, delay, reduce]);

  const chars = [...text];
  return (
    <span className={className} aria-hidden="true">
      {[...out].map((c, i) => (
        <span key={i} className={`ch ${c !== chars[i] ? 'is-scrambling' : ''}`}>
          {c}
        </span>
      ))}
    </span>
  );
}

function HeroName() {
  const { t, lang } = useI18n();
  const first = t(profile.firstName);
  const last = t(profile.lastName);
  if (lang === 'ar') {
    // Arabic letters must stay joined, so reveal whole words instead of scrambling letters.
    return (
      <h1 className="hero__name" aria-label={t(profile.fullName)}>
        <span className="word"><span style={{ '--i': 0 }}>{first}</span></span>{' '}
        <span className="word"><span className="last" style={{ '--i': 1 }}>{last}</span></span>
      </h1>
    );
  }
  return (
    <h1 className="hero__name" aria-label={t(profile.fullName)}>
      <Scramble text={first} delay={350} />{' '}
      <Scramble text={last} delay={750} className="last" />
    </h1>
  );
}

function CodeWindow() {
  const [play, setPlay] = useState(prefersReducedMotion() ? 1 : 0);
  useEffect(() => {
    const id = requestAnimationFrame(() => setPlay(1));
    return () => cancelAnimationFrame(id);
  }, []);
  const lastIdx = heroCode.lines.length - 1;
  return (
    <div className="code" data-h="win" data-play={play} role="img" aria-label={`Code snippet describing ${heroCode.filename}`}>
      <div className="code__bar" aria-hidden="true">
        <div className="code__dots"><i /><i /><i /></div>
        <div className="code__file">{heroCode.filename}<i /></div>
      </div>
      <div className="code__body" aria-hidden="true">
        {heroCode.lines.map((segs, i) => {
          const text = segs.map((s) => s[1]).join('') || ' ';
          return (
            <div className="code__line" key={i}>
              <span className="code__no" style={{ '--i': i }}>{String(i + 1).padStart(2, '0')}</span>
              <span className="code__txt" style={{ '--n': text.length, '--i': i }}>
                {segs.length ? segs.map(([c, s], k) => <span key={k} className={c}>{s}</span>) : ' '}
                {i === lastIdx && <span className="code__caret" />}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function Hero() {
  const { t } = useI18n();
  return (
    <section id="home" className="hero" aria-label={t(profile.fullName)}>
      <div className="rail" aria-label={t(ui.hero.rail)}>
        <span className="rail__line" aria-hidden="true" />
        <a href={links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><LuGithub /></a>
        <a href={links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><LuLinkedin /></a>
        <a href={`mailto:${links.email}`} aria-label="Email"><LuMail /></a>
        <a href={links.codeforces} target="_blank" rel="noopener noreferrer" aria-label="Codeforces"><CodeforcesIcon width="20" height="20" /></a>
      </div>

      <div className="container hero__grid">
        <div className="hero__copy">
          <span className="hero__hello" data-h style={{ '--i': 0 }}>
            <span dir="ltr">{`< ${t(ui.hero.hello)} />`}</span>
          </span>
          <HeroName />
          <p className="hero__sub" data-h style={{ '--i': 3 }}>{t(profile.heroSubtitle)}</p>
          <p className="hero__intro" data-h style={{ '--i': 4 }}>{t(profile.heroIntro)}</p>
          <div className="hero__cta" data-h style={{ '--i': 5 }}>
            <a href="#projects" className="btn btn--primary">
              {t(ui.hero.viewWork)}
              <LuArrowRight className="flip-rtl" aria-hidden="true" />
            </a>
            {profile.resumeUrl && (
              <a href={profile.resumeUrl} download className="btn btn--ghost">
                {t(ui.hero.resume)}
                <LuDownload aria-hidden="true" />
              </a>
            )}
          </div>
          <p className="hero__status" data-h style={{ '--i': 6 }}>{t(profile.heroStatus)}</p>
        </div>

        <div className="hero__visual">
          <Globe />
          <CodeWindow />
        </div>
      </div>

      <i className="bracket bracket--tr" aria-hidden="true" />
      <i className="bracket bracket--br" aria-hidden="true" />
    </section>
  );
}
