import { useState } from 'react';
import Section, { SectionLabel } from './Section';
import { LuArrowRight, LuChevronDown, LuMail, LuMapPin, LuCheck, FaWhatsapp } from './icons';
import { useI18n } from '../i18n/I18nContext';
import { ui } from '../i18n/ui';
import { links, profile } from '../data/content';
import { apiUrl } from '../data/remote';

const ENDPOINT = apiUrl('/api/v1/contact/');
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const { t } = useI18n();
  const [state, setState] = useState({ status: 'idle', msg: '', kind: '' });
  const [errors, setErrors] = useState({});

  const onSubmit = async (e) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const v = Object.fromEntries(fd.entries());
    const errs = {};
    ['name', 'email', 'type', 'message'].forEach((k) => {
      if (!String(v[k] || '').trim()) errs[k] = true;
    });
    if (v.email && !EMAIL_RE.test(v.email)) errs.email = true;
    if (v.message && String(v.message).trim().length < 5) errs.message = true;
    setErrors(errs);
    if (Object.keys(errs).length) {
      setState({ status: 'idle', kind: 'error', msg: t(errs.email && v.email ? ui.contact.invalidEmail : ui.contact.required) });
      return;
    }
    if (v.website) return; // honeypot
    const form = e.currentTarget;

    setState({ status: 'sending', kind: '', msg: '' });
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name: v.name, email: v.email, type: v.type, message: v.message, website: v.website }),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setErrors({});
      setState({ status: 'sent', kind: 'ok', msg: t(ui.contact.sent) });
    } catch {
      setState({ status: 'idle', kind: 'error', msg: t(ui.contact.error) });
    }
  };

  const busy = state.status === 'sending';
  const sent = state.status === 'sent';

  return (
    <Section id="contact" label={ui.sections.contact}>
      <SectionLabel>{t(ui.sections.contact)}</SectionLabel>
      <div className="contact">
        <div>
          <h2 className="contact__title" data-a="up">{t(ui.contact.heading)}</h2>
          <p className="contact__sub" data-a="up" style={{ '--i': 1 }}>{t(ui.contact.sub)}</p>
        </div>

        <div className="info">
          <a href={`mailto:${links.email}`} data-a="slide" style={{ '--i': 0 }}>
            <span className="info__icon"><LuMail aria-hidden="true" /></span>
            <bdi>{links.email}</bdi>
          </a>
          <div data-a="slide" style={{ '--i': 1 }}>
            <span className="info__icon"><LuMapPin aria-hidden="true" /></span>
            <span>{t(profile.location)}</span>
          </div>
          <a href={`https://wa.me/${links.whatsappDigits}`} target="_blank" rel="noopener noreferrer" data-a="slide" style={{ '--i': 2 }}>
            <span className="info__icon"><FaWhatsapp aria-hidden="true" /></span>
            <span>{t(ui.contact.whatsapp)}<small className="info__sub"><bdi>{links.whatsappDisplay}</bdi></small></span>
          </a>
        </div>

        <form className="form" onSubmit={onSubmit} noValidate data-a="up" style={{ '--d': '250ms' }}>
          <div className="form__row">
            <label className="sr-only" htmlFor="f-name">{t(ui.contact.name)}</label>
            <input id="f-name" name="name" maxLength={160} className="field" placeholder={t(ui.contact.name)} autoComplete="name" aria-invalid={!!errors.name} />
            <label className="sr-only" htmlFor="f-email">{t(ui.contact.email)}</label>
            <input id="f-email" name="email" type="email" maxLength={254} className="field" placeholder={t(ui.contact.email)} autoComplete="email" dir="ltr" aria-invalid={!!errors.email} />
          </div>
          <div className="select-wrap">
            <label className="sr-only" htmlFor="f-type">{t(ui.contact.type)}</label>
            <select id="f-type" name="type" className="field" defaultValue="" aria-invalid={!!errors.type}>
              <option value="" disabled>{t(ui.contact.type)}</option>
              {Object.keys(ui.contact.types).map((k) => <option key={k} value={k}>{t(ui.contact.types[k])}</option>)}
            </select>
            <LuChevronDown aria-hidden="true" />
          </div>
          <label className="sr-only" htmlFor="f-msg">{t(ui.contact.message)}</label>
          <textarea id="f-msg" name="message" minLength={5} maxLength={5000} className="field" placeholder={t(ui.contact.message)} aria-invalid={!!errors.message} />
          <input name="website" className="sr-only" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <button className="form__btn" type="submit" disabled={busy}>
            {busy ? t(ui.contact.sending) : sent ? t(ui.contact.sent) : t(ui.contact.send)}
            {sent ? <LuCheck aria-hidden="true" /> : <LuArrowRight className="flip-rtl" aria-hidden="true" />}
          </button>
          <p className="form__msg" role="status" aria-live="polite" data-kind={state.kind}>{state.msg}</p>
        </form>
      </div>
    </Section>
  );
}
