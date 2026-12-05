import './style.css';

import { CATEGORIES, CONTACT, EXPERIENCE, GITHUB, PROJECTS, repoUrl, type Category, type Lang, type Project } from './data';
import { filterProjects, pickLang } from './filter';
import { SKILLS, T } from './i18n';

const store = {
  get: (k: string) => {
    try {
      return localStorage.getItem(k);
    } catch {
      return null;
    }
  },
  set: (k: string, v: string) => {
    try {
      localStorage.setItem(k, v);
    } catch {
      /* private mode: preferences are just not remembered */
    }
  },
};

const state = {
  lang: pickLang(store.get('lang'), navigator.languages ?? [navigator.language]),
  category: 'all' as Category | 'all',
  query: '',
};

const $ = <T extends HTMLElement>(sel: string) => document.querySelector<T>(sel)!;

/** Small element builder: text is always set with textContent, never parsed as HTML. */
function h<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  attrs: Record<string, string | boolean | ((e: Event) => void)> = {},
  ...children: (Node | string | null | false)[]
): HTMLElementTagNameMap[K] {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (typeof v === 'function') el.addEventListener(k.slice(2), v);
    else if (v === true) el.setAttribute(k, '');
    else if (v !== false) el.setAttribute(k, v);
  }
  for (const c of children) if (c !== null && c !== false) el.append(c);
  return el;
}

function card(p: Project, lang: Lang) {
  const thumb = `${import.meta.env.BASE_URL}thumbs/${p.slug}.webp`;
  return h(
    'article',
    { class: 'card' },
    h('a', { href: p.demo ?? repoUrl(p.slug), class: 'thumb', tabindex: '-1', 'aria-hidden': 'true' },
      h('img', { src: thumb, alt: '', loading: 'lazy', width: '800', height: '500' })),
    h('div', { class: 'body' },
      h('div', { class: 'title-row' },
        h('h3', {}, p.title),
        p.featured ? h('span', { class: 'badge' }, T.featured[lang]) : null),
      h('p', { class: 'summary' }, p.summary[lang]),
      h('p', { class: 'highlight' }, p.highlight[lang]),
      h('ul', { class: 'stack', 'aria-label': 'Stack' }, ...p.stack.map((s) => h('li', {}, s))),
      h('div', { class: 'links' },
        h('a', { href: repoUrl(p.slug), class: 'btn' }, T.code[lang]),
        p.demo ? h('a', { href: p.demo, class: 'btn primary' }, T.demo[lang]) : null)),
  ); // prettier-ignore
}

function renderProjects() {
  const { lang } = state;
  const list = filterProjects(PROJECTS, state.category, state.query, lang).sort(
    (a, b) => Number(!!b.featured) - Number(!!a.featured),
  );
  $('#grid').replaceChildren(...(list.length ? list.map((p) => card(p, lang)) : [h('p', { class: 'muted' }, T.none[lang])]));
  $('#count').textContent = T.count[lang](list.length);
}

function render() {
  const { lang } = state;
  document.documentElement.lang = lang;
  document.title = lang === 'tr' ? 'Yusuf — Projeler' : 'Yusuf — Projects';
  $('#role').textContent = T.role[lang];
  $('#intro').textContent = T.intro[lang];
  $('#open').textContent = T.open[lang];
  $('#projects-title').textContent = T.projects[lang];
  $<HTMLInputElement>('#search').placeholder = T.search[lang];
  $('#experience-title').textContent = T.experience[lang];
  $('#skills-title').textContent = T.skills[lang];
  $('#contact-title').textContent = T.contact[lang];
  $('#contact-text').textContent = T.contactText[lang];
  $('#footer-text').textContent = T.footer[lang];
  $('#lang').textContent = lang === 'tr' ? 'EN' : 'TR';
  $('#lang').setAttribute('aria-label', lang === 'tr' ? 'Switch to English' : 'Türkçeye geç');

  $('#filters').replaceChildren(
    ...CATEGORIES.map((c) =>
      h('button', {
        type: 'button',
        class: 'chip',
        'aria-pressed': String(state.category === c.id),
        onclick: () => {
          state.category = c.id;
          render();
        },
      }, c.label[lang]),
    ),
  ); // prettier-ignore

  $('#experience').replaceChildren(
    ...EXPERIENCE.map((e) =>
      h('li', {},
        h('div', { class: 'when' }, e.when[lang]),
        h('div', {}, h('strong', {}, e.title[lang]), h('div', { class: 'muted' }, e.where), h('p', {}, e.detail[lang]))),
    ),
  ); // prettier-ignore

  $('#skills').replaceChildren(...SKILLS.map((s) => h('li', {}, s)));

  const links = [h('a', { href: `https://github.com/${GITHUB}`, class: 'btn' }, 'GitHub')];
  if (CONTACT.linkedin) links.push(h('a', { href: CONTACT.linkedin, class: 'btn' }, 'LinkedIn'));
  if (CONTACT.email) links.push(h('a', { href: `mailto:${CONTACT.email}`, class: 'btn primary' }, CONTACT.email));
  $('#contact-links').replaceChildren(...links);
  renderProjects();
}

$('#lang').addEventListener('click', () => {
  state.lang = state.lang === 'tr' ? 'en' : 'tr';
  store.set('lang', state.lang);
  render();
});

let timer: number | undefined;
$<HTMLInputElement>('#search').addEventListener('input', (e) => {
  clearTimeout(timer);
  timer = window.setTimeout(() => {
    state.query = (e.target as HTMLInputElement).value;
    renderProjects();
  }, 120);
});

const savedTheme = store.get('theme');
if (savedTheme === 'light' || savedTheme === 'dark') document.documentElement.dataset.theme = savedTheme;
$('#theme').addEventListener('click', () => {
  const dark =
    document.documentElement.dataset.theme === 'dark' ||
    (!document.documentElement.dataset.theme && matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.dataset.theme = dark ? 'light' : 'dark';
  store.set('theme', document.documentElement.dataset.theme);
});

render();
