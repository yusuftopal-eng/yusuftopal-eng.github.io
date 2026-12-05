export type Lang = 'tr' | 'en';
export type Text = Record<Lang, string>;
export type Category = 'ai' | 'backend' | 'apps' | 'tools';

export interface Project {
  slug: string; // GitHub repository name
  title: string;
  category: Category;
  summary: Text;
  highlight: Text; // one measurable fact
  stack: string[];
  demo?: string;
  featured?: boolean;
}

export const GITHUB = 'yusuftopal-eng';
export const repoUrl = (slug: string) => `https://github.com/${GITHUB}/${slug}`;
const pages = (slug: string) => `https://${GITHUB}.github.io/${slug}/`;

/** Contact details shown on the site. Left empty on purpose: fill in what you want public. */
export const CONTACT = { email: '', linkedin: '' };

export const CATEGORIES: { id: Category | 'all'; label: Text }[] = [
  { id: 'all', label: { tr: 'Tümü', en: 'All' } },
  { id: 'ai', label: { tr: 'Yapay zekâ', en: 'AI & data' } },
  { id: 'backend', label: { tr: 'Backend', en: 'Backend' } },
  { id: 'apps', label: { tr: 'Uygulamalar', en: 'Apps' } },
  { id: 'tools', label: { tr: 'Araçlar', en: 'Tools' } },
];

export const PROJECTS: Project[] = [
  {
    slug: 'salon-booking-assistant',
    title: 'Salon Booking Assistant',
    category: 'ai',
    featured: true,
    summary: {
      tr: 'Güzellik salonları için yapay zekâ destekli randevu sistemi: müşteri linkten randevu alır, asistan fiyat ve boş saat sorularını yanıtlar, salon her şeyi tek panelden yönetir.',
      en: 'AI-assisted appointment system for beauty salons: clients book from a link, an assistant answers price and availability questions, the salon runs everything from one panel.',
    },
    highlight: {
      tr: 'Aynı saate eşzamanlı rezervasyonda tek kayıt — entegrasyon testiyle',
      en: 'Concurrent bookings for one slot: exactly one wins, proven by a test',
    },
    stack: ['Next.js', 'PostgreSQL', 'Claude tool use', 'Drizzle'],
  },
  {
    slug: 'turkish-doc-assistant',
    title: 'Turkish Doc Assistant',
    category: 'ai',
    featured: true,
    summary: {
      tr: 'Türkçe PDF, Word ve Markdown belgelere soru sorup kaynak gösteren cevaplar alma (RAG). Türkçeye uygun arama, isteğe bağlı embedding, Claude veya çevrimdışı mod.',
      en: 'Ask questions about Turkish PDF, Word and Markdown documents and get cited answers (RAG). Turkish-aware search, optional embeddings, Claude or offline mode.',
    },
    highlight: { tr: 'Erişim testi: Hit@5 %100, Hit@1 %96', en: 'Retrieval benchmark: Hit@5 100%, Hit@1 96%' },
    stack: ['Python', 'FastAPI', 'BM25', 'Claude'],
  },
  {
    slug: 'tr-sentiment',
    title: 'tr-sentiment',
    category: 'ai',
    demo: pages('tr-sentiment'),
    summary: {
      tr: '200 bin yorumla eğitilmiş, kararını hangi kelimelerin verdiğini gösteren Türkçe duygu analizi. Tarayıcıda çalışan demo.',
      en: 'Explainable Turkish sentiment analysis trained on 200k reviews; shows which words decided. Runs in the browser.',
    },
    highlight: { tr: 'Görülmemiş ürünlerde macro-F1 0,86', en: 'Macro-F1 0.86 on products never seen in training' },
    stack: ['scikit-learn', 'Python', 'JavaScript'],
  },
  {
    slug: 'voice-notes-summarizer',
    title: 'sesnot — voice notes',
    category: 'ai',
    featured: true,
    summary: {
      tr: 'Türkçe sesli notu yazıya döker, özetler ve sahibi ile tarihi belli yapılacaklar listesi çıkarır. Konuşma tanıma tamamen bilgisayarda.',
      en: 'Turns Turkish voice notes into a transcript, summary and to-dos with owners and due dates. Speech recognition runs locally.',
    },
    highlight: { tr: 'Whisper small: %13–18 kelime hata oranı', en: 'Whisper small: 13–18% word error rate' },
    stack: ['Whisper (ONNX)', 'FastAPI', 'Claude', 'SQLite FTS5'],
  },
  {
    slug: 'people-counter-yolo',
    title: 'People Counter',
    category: 'ai',
    summary: {
      tr: 'Videoda çizgiden geçen ve bölgede bekleyen insanları sayar. YOLOX tespit, ByteTrack tarzı takip, işlemcide çalışır.',
      en: 'Counts people crossing lines and standing in zones. YOLOX detection, ByteTrack-style tracking, runs on CPU.',
    },
    highlight: { tr: 'nano modelle işlemcide 58 fps', en: '58 fps on CPU with the nano model' },
    stack: ['YOLOX', 'ONNX Runtime', 'OpenCV', 'Kalman filter'],
  },
  {
    slug: 'taskflow-api',
    title: 'TaskFlow API',
    category: 'backend',
    featured: true,
    summary: {
      tr: 'Üretim tarzı görev yönetimi REST API: JWT kimlik doğrulama, rol bazlı yetki, denetim kaydı, veritabanı göçleri.',
      en: 'Production-style task management REST API: JWT auth, role-based access, audit log, database migrations.',
    },
    highlight: { tr: '29 test, Docker ve CI ile', en: '29 tests, Docker and CI' },
    stack: ['FastAPI', 'SQLAlchemy 2', 'PostgreSQL', 'Alembic'],
  },
  {
    slug: 'realtime-chat',
    title: 'Realtime Chat',
    category: 'backend',
    summary: {
      tr: 'Odalar, çevrimiçi durumu, yazıyor göstergesi ve geçmiş ile gerçek zamanlı sohbet; bağlantı koparsa kaçırılan mesajları getirir.',
      en: 'Real-time chat with rooms, presence, typing indicators and history; catches up on missed messages after reconnecting.',
    },
    highlight: { tr: 'Ortak Zod protokolü, Playwright uçtan uca test', en: 'Shared Zod protocol, Playwright end-to-end tests' },
    stack: ['Fastify', 'WebSocket', 'React', 'SQLite'],
  },
  {
    slug: 'tcmb-fx-dashboard',
    title: 'TCMB FX Dashboard',
    category: 'backend',
    summary: {
      tr: 'Merkez Bankası döviz kurlarını senkronlayan Go servisi, JSON API, grafikler ve çevirici.',
      en: 'Go service that syncs Central Bank exchange rates, with a JSON API, charts and a converter.',
    },
    highlight: { tr: 'Sıfır bağımlılık, tek dosya', en: 'Zero dependencies, single binary' },
    stack: ['Go', 'net/http', 'SVG'],
  },
  {
    slug: 'observability-stack',
    title: 'Observability Stack',
    category: 'backend',
    summary: {
      tr: 'SLO ve hata bütçesine dayalı uyarılarla Prometheus, Alertmanager ve Grafana izleme ortamı; tek komutla kurulur.',
      en: 'Prometheus, Alertmanager and Grafana with SLO error-budget alerts, started with one command.',
    },
    highlight: { tr: 'Uyarı kuralları promtool ile birim testli', en: 'Alert rules unit-tested with promtool' },
    stack: ['Prometheus', 'Grafana', 'Docker Compose'],
  },
  {
    slug: 'habit-tracker',
    title: 'Alışkanlık — habit tracker',
    category: 'apps',
    demo: pages('habit-tracker'),
    featured: true,
    summary: {
      tr: 'iOS, Android ve webde çalışan alışkanlık takibi: programlar, günlük hedefler, programı dikkate alan seriler, takvim ısı haritası.',
      en: 'Habit tracker for iOS, Android and web: schedules, daily targets, schedule-aware streaks, calendar heatmaps.',
    },
    highlight: { tr: '40 test, alan mantığı saf fonksiyonlarda', en: '40 tests, domain logic as pure functions' },
    stack: ['Expo', 'React Native', 'TypeScript', 'Zustand'],
  },
  {
    slug: 'budget-tracker-mobile',
    title: 'Bütçe Takip',
    category: 'apps',
    summary: {
      tr: 'Çevrimdışı bütçe uygulaması: kategori limitleri, tekrarlayan işlemler, Türkçe Excel ile açılan CSV.',
      en: 'Offline-first budget app: category limits, recurring transactions, CSV that opens correctly in Turkish Excel.',
    },
    highlight: { tr: 'Para kuruş cinsinden tam sayı; 39 test', en: 'Money as integer kuruş; 39 tests' },
    stack: ['Expo', 'React Native', 'TypeScript'],
  },
  {
    slug: 'earthquake-tracker-mobile',
    title: 'Deprem Takip',
    category: 'apps',
    summary: {
      tr: 'AFAD verisiyle Türkiye’deki son depremler: liste, harita, konuma yakınlık.',
      en: 'Recent earthquakes in Türkiye from AFAD: list, map, distance from you.',
    },
    highlight: { tr: 'Türkiye saatiyle doğru gösterim, 17 test', en: 'Correct Türkiye-time display, 17 tests' },
    stack: ['React Native', 'TanStack Query', 'SVG'],
  },
  {
    slug: 'sudoku-visualizer',
    title: 'Sudoku Visualizer',
    category: 'apps',
    demo: pages('sudoku-visualizer'),
    summary: {
      tr: 'Üç Sudoku algoritmasını (geri izleme, kısıt yayılımı, Dancing Links) adım adım gösterir ve karşılaştırır.',
      en: 'Visualises and compares three Sudoku algorithms step by step: backtracking, constraint propagation, Dancing Links.',
    },
    highlight: { tr: 'Zor bulmaca: 158 bin adıma karşı ~130 adım', en: 'Hard puzzle: 158k steps vs ~130' },
    stack: ['Vue 3', 'TypeScript', 'Web Worker'],
  },
  {
    slug: 'brick-breaker',
    title: 'Tuğla Kıran',
    category: 'apps',
    demo: pages('brick-breaker'),
    summary: {
      tr: 'Motor kullanmadan yazılmış tarayıcı oyunu: sabit zaman adımı, çarpışma, güçlendirmeler, ses.',
      en: 'Browser arcade game without an engine: fixed timestep, swept collisions, power-ups, sound.',
    },
    highlight: { tr: 'Bölümler botla test ediliyor', en: 'Levels are tested by a bot' },
    stack: ['TypeScript', 'Canvas', 'Web Audio'],
  },
  {
    slug: 'tab-tidy',
    title: 'Tab Tidy',
    category: 'tools',
    summary: {
      tr: 'Açık sekmelerde arama, tekrar eden sekmeleri kapatma, oturum kaydetme. Chrome eklentisi.',
      en: 'Search open tabs, close duplicates, save sessions. A Chrome extension.',
    },
    highlight: { tr: 'Gerçek Chromium’da uçtan uca test', en: 'End-to-end tested in real Chromium' },
    stack: ['Manifest V3', 'TypeScript', 'Playwright'],
  },
  {
    slug: 'csvclean',
    title: 'csvclean',
    category: 'tools',
    summary: {
      tr: 'Türkçe Excel’den gelen dağınık CSV dosyalarını temizleyen ve özetleyen komut satırı aracı.',
      en: 'Command-line tool that cleans and profiles messy CSV files from Turkish Excel.',
    },
    highlight: { tr: '300 bin satır 1 saniyenin altında', en: '300k rows in under a second' },
    stack: ['Rust', 'clap'],
  },
  {
    slug: 'price-tracker',
    title: 'pricewatch',
    category: 'tools',
    summary: {
      tr: 'Ürün sayfalarındaki yapılandırılmış veriden fiyat geçmişi tutan ve düşüşte haber veren komut satırı aracı.',
      en: 'CLI that records price history from structured product data and alerts on drops.',
    },
    highlight: { tr: 'robots.txt’ye uyar, 29 test', en: 'Respects robots.txt, 29 tests' },
    stack: ['Python', 'httpx', 'SQLite'],
  },
];

export const EXPERIENCE = [
  {
    when: { tr: 'Ağu – Eyl 2026', en: 'Aug – Sep 2026' },
    title: { tr: 'Yapay Zekâ ve Görüntü İşleme Stajyeri', en: 'AI & Image Processing Intern' },
    where: 'Ayvos Bilgi Teknolojileri · YTÜ Teknopark',
    detail: {
      tr: 'YOLO tabanlı masa doluluğu, masa temizliği ve kasa kuyruğu analizi; sigara/telefon kullanımı tespiti; OCR ile fiş analizi.',
      en: 'YOLO-based table occupancy, table cleanliness and checkout-queue analysis; smoking/phone-use detection; receipt OCR.',
    },
  },
];
