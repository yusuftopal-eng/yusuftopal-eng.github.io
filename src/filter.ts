import type { Category, Lang, Project } from './data';

/** Lowercase and fold Turkish letters so "turkce", "Türkçe" and "TÜRKÇE" match. */
export function fold(text: string): string {
  return text
    .replaceAll('I', 'ı')
    .replaceAll('İ', 'i')
    .toLowerCase()
    .replace(/[çğıöşüâîû]/g, (c) => ({ ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u', â: 'a', î: 'i', û: 'u' })[c] ?? c);
}

export function filterProjects(projects: Project[], category: Category | 'all', query: string, lang: Lang): Project[] {
  const words = fold(query).split(/\s+/).filter(Boolean);
  return projects.filter((p) => {
    if (category !== 'all' && p.category !== category) return false;
    if (!words.length) return true;
    const haystack = fold([p.title, p.slug, p.summary[lang], p.highlight[lang], ...p.stack].join(' '));
    return words.every((w) => haystack.includes(w));
  });
}

export function pickLang(saved: string | null, browser: readonly string[]): Lang {
  if (saved === 'tr' || saved === 'en') return saved;
  return browser.some((l) => l.toLowerCase().startsWith('tr')) ? 'tr' : 'en';
}
