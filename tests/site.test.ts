import { existsSync } from 'node:fs';
import { resolve } from 'node:path';

import { describe, expect, it } from 'vitest';

import { CATEGORIES, PROJECTS } from '../src/data';
import { filterProjects, fold, pickLang } from '../src/filter';

describe('project data', () => {
  it('has a thumbnail for every project and unique repository names', () => {
    const slugs = PROJECTS.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const p of PROJECTS) expect(existsSync(resolve(import.meta.dirname, `../public/thumbs/${p.slug}.webp`)), p.slug).toBe(true);
  });

  it('is complete in both languages', () => {
    for (const p of PROJECTS) {
      for (const lang of ['tr', 'en'] as const) {
        expect(p.summary[lang].length, `${p.slug} ${lang}`).toBeGreaterThan(30);
        expect(p.highlight[lang].length, `${p.slug} ${lang}`).toBeGreaterThan(5);
      }
      expect(CATEGORIES.some((c) => c.id === p.category)).toBe(true);
      if (p.demo) expect(p.demo).toMatch(/^https:\/\/yusuftopal-eng\.github\.io\/[\w-]+\/$/);
    }
  });
});

describe('filtering', () => {
  it('filters by category', () => {
    const apps = filterProjects(PROJECTS, 'apps', '', 'en');
    expect(apps.length).toBeGreaterThan(0);
    expect(apps.every((p) => p.category === 'apps')).toBe(true);
    expect(filterProjects(PROJECTS, 'all', '', 'en')).toHaveLength(PROJECTS.length);
  });

  it('searches title, summary and stack, ignoring case and Turkish letters', () => {
    expect(filterProjects(PROJECTS, 'all', 'RUST', 'en').map((p) => p.slug)).toEqual(['csvclean']);
    expect(filterProjects(PROJECTS, 'all', 'turkce belge', 'tr').map((p) => p.slug)).toContain('turkish-doc-assistant');
    expect(filterProjects(PROJECTS, 'all', 'expo zustand', 'en').map((p) => p.slug)).toEqual(['habit-tracker']);
    expect(filterProjects(PROJECTS, 'ai', 'rust', 'en')).toEqual([]);
  });

  it('folds Turkish text', () => {
    expect(fold('İSTANBUL Işık Çağrı Şöför Ünlü')).toBe('istanbul isik cagri sofor unlu');
  });
});

describe('language', () => {
  it('prefers the saved choice, then the browser', () => {
    expect(pickLang('en', ['tr-TR'])).toBe('en');
    expect(pickLang(null, ['tr-TR', 'en'])).toBe('tr');
    expect(pickLang(null, ['de-DE', 'en-US'])).toBe('en');
    expect(pickLang('xx', [])).toBe('en');
  });
});
