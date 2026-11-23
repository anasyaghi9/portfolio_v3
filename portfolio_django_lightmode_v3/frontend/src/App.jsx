import { useEffect, useMemo, useState } from 'react';
import { apiUrl, applyServerContent, visibility } from './data/remote';
import { I18nProvider, useI18n } from './i18n/I18nContext';
import { ThemeProvider } from './theme/ThemeContext';
import { useHashRoute, useScrollSpy, useScrollProgress } from './hooks';
import { profile, projects } from './data/content';
import Navbar, { NAV_IDS } from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Skills from './components/Skills';
import Projects from './components/Projects';
import ProjectsPage from './components/ProjectsPage';
import ProjectDetail from './components/ProjectDetail';
import Experience from './components/Experience';
import Education from './components/Education';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

function Shell({ revision }) {
  const { t } = useI18n();
  const route = useHashRoute();
  const onHome = route.name === 'home';
  const visibleNav = useMemo(() => NAV_IDS.filter((id) => visibility[id] !== false), [revision]);
  const spy = useScrollSpy(visibleNav, onHome);
  const progress = useScrollProgress();
  const active = onHome ? spy : 'projects';

  useEffect(() => {
    if (route.name === 'home' && route.anchor) {
      const id = requestAnimationFrame(() => document.getElementById(route.anchor)?.scrollIntoView());
      return () => cancelAnimationFrame(id);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
    return undefined;
  }, [route.name, route.anchor, route.slug]);

  useEffect(() => {
    const base = `${t(profile.fullName)} — ${t(profile.title)}`;
    if (route.name === 'projects') document.title = `${t({ en: 'Projects', ar: 'المشاريع' })} | ${base}`;
    else if (route.name === 'project') {
      const p = projects.find((x) => x.slug === route.slug);
      document.title = `${p ? t(p.title) : t({ en: 'Project', ar: 'مشروع' })} | ${base}`;
    } else document.title = base;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.content = t(profile.heroIntro);
    const author = document.querySelector('meta[name="author"]');
    if (author) author.content = t(profile.fullName);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.content = base;
    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) ogDescription.content = t(profile.heroIntro);
    const favicon = document.querySelector('link[rel="icon"]');
    if (favicon && profile.faviconUrl) favicon.href = profile.faviconUrl;
  }, [route, t, revision]);

  return (
    <>
      <div className="scroll-progress" aria-hidden="true"><i style={{ '--p': progress }} /></div>
      <Navbar active={active} />
      {route.name === 'home' && (
        <main id="main">
          <Hero />
          <About />
          {visibility.services && <Services />}
          {visibility.skills && <Skills />}
          {visibility.projects && <Projects />}
          {visibility.experience && <Experience />}
          {visibility.education && <Education />}
          {visibility.testimonials && <Testimonials />}
          {visibility.contact && <Contact />}
        </main>
      )}
      {route.name === 'projects' && <ProjectsPage />}
      {route.name === 'project' && <ProjectDetail slug={route.slug} />}
      <Footer />
    </>
  );
}

export default function App() {
  const [revision, setRevision] = useState(0);
  const [cmsState, setCmsState] = useState('loading');
  useEffect(() => {
    const controller = new AbortController();
    fetch(apiUrl('/api/v1/content/'), { signal: controller.signal, cache: 'no-store' })
      .then((response) => {
        if (!response.ok) throw new Error(`CMS returned HTTP ${response.status}`);
        return response.json();
      })
      .then((content) => {
        if (controller.signal.aborted) return;
        applyServerContent(content);
        setRevision((n) => n + 1);
        setCmsState('ready');
      })
      .catch((error) => {
        if (error.name !== 'AbortError') {
          console.error('CMS request failed:', error);
          setCmsState('error');
        }
      });
    return () => controller.abort();
  }, []);

  if (cmsState !== 'ready') {
    const ar = document.documentElement.lang === 'ar';
    return (
      <main className="cms-status" role="status" aria-live="polite" dir={ar ? 'rtl' : 'ltr'}>
        <div className="cms-status__mark" aria-hidden="true">{'{ }'}</div>
        <h1>{cmsState === 'loading' ? (ar ? 'جاري تحميل البورتفوليو' : 'Loading portfolio') : (ar ? 'الموقع غير متاح مؤقتًا' : 'Portfolio temporarily unavailable')}</h1>
        <p>{cmsState === 'loading' ? (ar ? 'يتم جلب المحتوى من الخادم.' : 'Fetching the latest content from the server.') : (ar ? 'تعذّر الاتصال بالخادم. حاول مرة أخرى لاحقًا.' : 'Could not connect to the content server. Please try again.')}</p>
        {cmsState === 'error' && <button type="button" onClick={() => window.location.reload()}>{ar ? 'إعادة المحاولة' : 'Try again'}</button>}
      </main>
    );
  }
  return (
    <ThemeProvider>
      <I18nProvider>
        <Shell revision={revision} />
      </I18nProvider>
    </ThemeProvider>
  );
}
