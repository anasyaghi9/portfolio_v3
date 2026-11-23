import {
  LuArrowRight, LuArrowUpRight, LuArrowUp, LuArrowLeft, LuAward, LuBriefcase, LuChevronDown, LuCode, LuContainer, LuDatabase,
  LuDownload, LuExternalLink, LuGithub, LuGraduationCap, LuLayers, LuLinkedin, LuLock, LuMail, LuMapPin, LuMenu, LuQuote,
  LuRocket, LuServer, LuShieldCheck, LuTerminal, LuX, LuZap, LuCheck, LuSend, LuSun, LuMoon,
} from 'react-icons/lu';
import { FaWhatsapp } from 'react-icons/fa6';
import {
  SiPython, SiDjango, SiPostgresql, SiRedis, SiCelery, SiDocker, SiGit, SiGithub, SiPytest, SiSwagger,
  SiJsonwebtokens, SiSqlite, SiLocust,
} from 'react-icons/si';

/** Django REST Framework has no Simple Icons mark: a clean monogram tile icon instead. */
function DrfIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M8 6 3.5 12 8 18" />
      <path d="M16 6l4.5 6L16 18" />
      <path d="M10.5 15.5v-7h2.4a2 2 0 0 1 0 4H10.5M13 12.5l1.6 3" />
    </svg>
  );
}

export const TOOL_ICONS = {
  python: SiPython, django: SiDjango, drf: DrfIcon, postgresql: SiPostgresql, redis: SiRedis, celery: SiCelery,
  docker: SiDocker, git: SiGit, github: SiGithub, pytest: SiPytest, swagger: SiSwagger, jwt: SiJsonwebtokens,
  sqlite: SiSqlite, locust: SiLocust,
};

export {
  LuArrowRight, LuArrowUpRight, LuArrowUp, LuArrowLeft, LuAward, LuBriefcase, LuChevronDown, LuCode, LuContainer, LuDatabase,
  LuDownload, LuExternalLink, LuGithub, LuGraduationCap, LuLayers, LuLinkedin, LuLock, LuMail, LuMapPin, LuMenu, LuQuote,
  LuRocket, LuServer, LuShieldCheck, LuTerminal, LuX, LuZap, LuCheck, LuSend, LuSun, LuMoon, FaWhatsapp,
};

/** Codeforces mark (three bars), drawn with currentColor. */
export function CodeforcesIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <rect x="2" y="9" width="5" height="12" rx="1.2" />
      <rect x="9.5" y="3" width="5" height="18" rx="1.2" />
      <rect x="17" y="12" width="5" height="9" rx="1.2" />
    </svg>
  );
}

const MAP = {
  terminal: LuTerminal,
  code: LuCode,
  layers: LuLayers,
  server: LuServer,
  database: LuDatabase,
  shield: LuShieldCheck,
  lock: LuLock,
  zap: LuZap,
  container: LuContainer,
  rocket: LuRocket,
  briefcase: LuBriefcase,
  graduation: LuGraduationCap,
  award: LuAward,
};

export function Icon({ name, ...props }) {
  const C = MAP[name] ?? LuCode;
  return <C aria-hidden="true" {...props} />;
}
