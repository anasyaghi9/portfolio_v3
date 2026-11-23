import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { profile, projects, services, tools } from '../src/data/content.js';
import { ui } from '../src/i18n/ui.js';
import { applyServerContent, visibility } from '../src/data/remote.js';

const fixture = JSON.parse(readFileSync(new URL('../../backend/content/fixtures/portfolio_seed.json', import.meta.url)));

const appearance = {
  accent: '#afe715', accentBright: '#c4f23c',
  lightAccent: '#28539a', lightAccentBright: '#4777c5',
};

let styleElement;
globalThis.document = {
  getElementById: (id) => id === 'cms-theme-colors' ? styleElement : undefined,
  createElement: (tag) => {
    assert.equal(tag, 'style');
    return { id: '', textContent: '' };
  },
  head: { appendChild: (node) => { styleElement = node; } },
};

test('CMS hydration updates React content and restores hidden sections', () => {
  const data = {
    ...fixture,
    profile: { ...fixture.profile, fullName: { en: 'CMS Name', ar: 'اسم ديناميكي' } },
    projects: [{ ...fixture.projects[0], title: { en: 'Dynamic project', ar: 'مشروع ديناميكي' } }],
    services: [],
    visibility: { projects: false, services: false },
    appearance,
  };
  applyServerContent(data);
  assert.equal(profile.fullName.en, 'CMS Name');
  assert.equal(profile.fullName.ar, 'اسم ديناميكي');
  assert.equal(projects.length, 1);
  assert.equal(projects[0].title.en, 'Dynamic project');
  assert.equal(services.length, 0);
  assert.equal(visibility.projects, false);
  assert.equal(visibility.services, false);
});

test('Switch translations survive payloads from old databases', () => {
  const oldUi = structuredClone(fixture.ui);
  delete oldUi.nav.themeToLight;
  delete oldUi.nav.themeToDark;
  applyServerContent({ ...fixture, ui: oldUi, appearance });
  assert.equal(ui.nav.themeToLight.ar, 'التبديل إلى الوضع الفاتح');
  assert.equal(ui.nav.themeToDark.en, 'Switch to dark mode');
});

test('Separate accent colour rules apply per theme without leaking to the other theme', () => {
  applyServerContent({ ...fixture, appearance: {
    accent: '#abcdef', accentBright: '#fedcba',
    lightAccent: '#123456', lightAccentBright: '#789abc',
  } });
  assert.match(styleElement.textContent, /:root\[data-theme="dark"\]\s*\{[^}]*--lime: #abcdef/);
  assert.match(styleElement.textContent, /:root\[data-theme="light"\]\s*\{[^}]*--lime: #123456/);
  assert.match(styleElement.textContent, /--lime-rgb: 18, 52, 86/);
  assert.equal((styleElement.textContent.match(/:root\[data-theme=/g) || []).length, 2);
});

test('Untrusted accent values cannot be injected into the page stylesheet', () => {
  applyServerContent({ ...fixture, appearance: {
    accent: 'red; body{display:none}', accentBright: '#c4f23c',
    lightAccent: 'transparent', lightAccentBright: '#4777c5',
  } });
  assert.doesNotMatch(styleElement.textContent, /display:none|transparent/);
  assert.match(styleElement.textContent, /--lime: #afe715/);
  assert.match(styleElement.textContent, /--lime: #28539a/);
});

test('Backend seed retains the new responsive icon colour and theme buttons', () => {
  assert.equal(tools.find((tool) => tool.name === 'GitHub')?.color, 'var(--text-strong)');
  assert.equal(fixture.ui.nav.themeToLight.en, 'Switch to light mode');
  assert.equal(fixture.ui.nav.themeToDark.ar, 'التبديل إلى الوضع الداكن');
});
