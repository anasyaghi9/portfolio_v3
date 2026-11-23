/**
 * Keep the uploaded React visual design, but hydrate its existing module exports
 * from the public Django API before rendering a page.  No stale local content
 * is displayed if the server is unavailable.
 */
import * as local from './content.js';
import { ui } from '../i18n/ui.js';

const OBJECTS = ['profile', 'links', 'heroCode', 'about', 'testimonials'];
const ARRAYS = ['services', 'skillGroups', 'projects', 'experience', 'education', 'certifications', 'tools'];
const COLOR = /^#[0-9a-fA-F]{6}$/;

export const visibility = {
  services: true, skills: true, projects: true, experience: true,
  education: true, testimonials: true, contact: true,
};

function replaceObject(target, incoming) {
  Object.keys(target).forEach((key) => delete target[key]);
  Object.assign(target, incoming);
}

function mergeLabels(target, incoming) {
  // An older, already-seeded database may not yet contain the two new theme
  // button labels. Preserve the frontend's translations for missing keys.
  for (const [key, value] of Object.entries(incoming)) {
    if (value && typeof value === 'object' && !Array.isArray(value)) {
      if (!target[key] || typeof target[key] !== 'object') target[key] = {};
      mergeLabels(target[key], value);
    } else {
      target[key] = value;
    }
  }
}

function rgb(hex) {
  const value = hex.slice(1);
  return [0, 2, 4].map((i) => parseInt(value.slice(i, i + 2), 16));
}

function themeRule(theme, accent, bright) {
  const [r, g, b] = rgb(accent);
  return `:root[data-theme="${theme}"] {
    --lime: ${accent};
    --lime-bright: ${bright};
    --lime-rgb: ${r}, ${g}, ${b};
    --lime-dim: rgba(${r},${g},${b},0.12);
    --lime-line: rgba(${r},${g},${b},0.35);
    --lime-glow: rgba(${r},${g},${b},0.38);
    ${theme === 'light' ? `--lime-pale: ${accent}; --globe-rim: ${r},${g},${b}; --globe-dot: ${r},${g},${b}; --globe-pulse: ${accent};` : ''}
  }`;
}

function setAppearance(appearance = {}) {
  const dark = COLOR.test(appearance.accent || '') ? appearance.accent : '#afe715';
  const darkBright = COLOR.test(appearance.accentBright || '') ? appearance.accentBright : '#c4f23c';
  const light = COLOR.test(appearance.lightAccent || '') ? appearance.lightAccent : '#28539a';
  const lightBright = COLOR.test(appearance.lightAccentBright || '') ? appearance.lightAccentBright : '#4777c5';
  let style = document.getElementById('cms-theme-colors');
  if (!style) {
    style = document.createElement('style');
    style.id = 'cms-theme-colors';
    document.head.appendChild(style);
  }
  // Theme-specific rules deliberately avoid inline root styles, so switching
  // between light and dark never leaks the other theme's accent colour.
  style.textContent = `${themeRule('dark', dark, darkBright)}\n${themeRule('light', light, lightBright)}`;
}

export function applyServerContent(data) {
  if (!data || !data.profile || !Array.isArray(data.projects) || !data.ui || !data.appearance) {
    throw new Error('Invalid CMS response');
  }
  for (const key of OBJECTS) if (data[key] && local[key]) replaceObject(local[key], data[key]);
  for (const key of ARRAYS) if (Array.isArray(data[key])) local[key].splice(0, local[key].length, ...data[key]);
  mergeLabels(ui, data.ui);
  Object.assign(visibility, data.visibility || {});
  setAppearance(data.appearance);
}

export const apiUrl = (path) => `${(import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '')}${path}`;
