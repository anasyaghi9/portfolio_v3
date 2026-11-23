import { visibility } from '../data/remote';
import { useI18n } from '../i18n/I18nContext';
import { ui } from '../i18n/ui';
import { profile, links } from '../data/content';
import { Logo, NAV_IDS } from './Navbar';
import { LuArrowUp, LuGithub, LuLinkedin, LuMail, CodeforcesIcon } from './icons';

const FOOT_IDS = ['home', 'about', 'skills', 'projects', 'experience', 'contact'];

export default function Footer() {
  const { t } = useI18n();
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <Logo />
          <span>© {new Date().getFullYear()} {t(profile.fullName)}. {t(ui.footer.rights)}</span>
        </div>
        <nav className="footer__nav" aria-label="Footer">
          {FOOT_IDS.filter((id) => NAV_IDS.includes(id) && visibility[id] !== false).map((id) => (
            <a key={id} href={`#${id}`}>{t(ui.nav[id])}</a>
          ))}
        </nav>
        <div className="footer__end">
          <a className="soc" href={links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><LuGithub /></a>
          <a className="soc" href={links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><LuLinkedin /></a>
          <a className="soc" href={`mailto:${links.email}`} aria-label="Email"><LuMail /></a>
          <a className="soc" href={links.codeforces} target="_blank" rel="noopener noreferrer" aria-label="Codeforces"><CodeforcesIcon width="19" height="19" /></a>
          <a className="to-top" href="#home" aria-label={t(ui.footer.top)}><LuArrowUp /></a>
        </div>
      </div>
    </footer>
  );
}
