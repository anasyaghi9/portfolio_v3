import { createContext, useContext, useRef } from 'react';
import { useInView } from '../hooks';
import { useI18n } from '../i18n/I18nContext';

const SectionCtx = createContext(false);
export const useSectionIn = () => useContext(SectionCtx);

/** Wrapper that flips data-in="1" when the section scrolls into view (drives all CSS animations). */
export default function Section({ id, className = '', label, children, rootMargin }) {
  const ref = useRef(null);
  const inView = useInView(ref, rootMargin ? { rootMargin } : undefined);
  const { t } = useI18n();
  return (
    <SectionCtx.Provider value={inView}>
      <section
        id={id}
        ref={ref}
        data-in={inView ? '1' : '0'}
        className={`section ${className}`}
        aria-label={label ? t(label) : undefined}
      >
        <div className="container">{children}</div>
      </section>
    </SectionCtx.Provider>
  );
}

export function SectionLabel({ children, sample }) {
  return (
    <div className="sec-label mono-label">
      <span className="sec-label__txt" data-a="wipe">
        {children}
      </span>
      <span className="sec-label__rule" data-a="grow-x" style={{ '--i': 3 }} aria-hidden="true" />
      {sample}
    </div>
  );
}
