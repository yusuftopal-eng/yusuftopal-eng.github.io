import type { Text } from './data';

export const T = {
  role: { tr: 'Bilgisayar mühendisliği öğrencisi · Yazılım geliştirici', en: 'Computer engineering student · Software developer' },
  intro: {
    tr: 'Uygulamaları baştan sona geliştiriyorum: veri modeli, testler, CI ve çalışan bir demo. Ağırlıklı olarak Python ve TypeScript; yer yer Go ve Rust. Her projede neyin işe yaradığını ölçüyor, neyin yaramadığını da açıkça yazıyorum.',
    en: 'I build software end to end: data model, tests, CI and a working demo. Mostly Python and TypeScript, some Go and Rust. In every project I measure what works and write down plainly what does not.',
  },
  open: { tr: 'Uzaktan çalışma ve freelance işlere açığım', en: 'Open to remote roles and freelance work' },
  projects: { tr: 'Projeler', en: 'Projects' },
  search: { tr: 'Projelerde ara (ör. python, mobil, yapay zekâ)', en: 'Search projects (e.g. python, mobile, AI)' },
  none: { tr: 'Eşleşen proje yok.', en: 'No matching projects.' },
  code: { tr: 'Kod', en: 'Code' },
  demo: { tr: 'Canlı demo', en: 'Live demo' },
  featured: { tr: 'Öne çıkan', en: 'Featured' },
  experience: { tr: 'Deneyim', en: 'Experience' },
  skills: { tr: 'Araçlar', en: 'Tools' },
  contact: { tr: 'İletişim', en: 'Contact' },
  contactText: {
    tr: 'Bir iş ya da proje için yazabilirsiniz.',
    en: 'Get in touch about a role or a project.',
  },
  footer: {
    tr: 'Bu site de açık kaynak: TypeScript + Vite, framework yok.',
    en: 'This site is open source too: TypeScript + Vite, no framework.',
  },
  count: { tr: (n: number) => `${n} proje`, en: (n: number) => `${n} projects` },
  theme: { tr: 'Tema', en: 'Theme' },
} satisfies Record<string, Text | Record<'tr' | 'en', (n: number) => string>>;

export const SKILLS = [
  'Python', 'TypeScript', 'Go', 'Rust', 'FastAPI', 'React', 'React Native / Expo', 'Vue', 'PostgreSQL', 'SQLite',
  'Docker', 'GitHub Actions', 'ONNX Runtime', 'OpenCV', 'scikit-learn', 'Prometheus / Grafana', 'Claude API',
];
