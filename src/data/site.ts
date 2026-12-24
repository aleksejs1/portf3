import type { CaseId, Locale, MoreId } from './content/types';

/** First permanent job in IT: DNB Bank, April 2011 */
const TECH_START_YEAR = 2011;

export const yearsInTech = `${new Date().getFullYear() - TECH_START_YEAR}+`;

export const person = {
  name: 'Aleksejs Kovaļovs',
  email: 'aleksejs0@gmail.com',
  linkedin: 'https://www.linkedin.com/in/kovalovs-lv',
  telegram: 'https://t.me/kovalovs_lv',
  github: 'https://github.com/aleksejs1',
  articles: 'https://habr.com/ru/users/aleksejs1/publications/articles/'
} as const;

export interface LocaleInfo {
  code: Locale;
  path: string;
  label: string;
  name: string;
  ogLocale: string;
}

export const locales: LocaleInfo[] = [
  { code: 'lv', path: '/lv/', label: 'LV', name: 'Latviešu', ogLocale: 'lv_LV' },
  { code: 'en', path: '/', label: 'EN', name: 'English', ogLocale: 'en_US' },
  { code: 'ru', path: '/ru/', label: 'RU', name: 'Русский', ogLocale: 'ru_RU' }
];

export interface CaseMeta {
  id: CaseId;
  period: string;
  tech: string[];
  liveUrl?: string;
  codeUrl?: string;
}

export const cases: Record<CaseId, CaseMeta> = {
  '4m': { id: '4m', period: '2026', tech: ['PHP', 'Symfony', 'SQLite', 'Python', 'Docker'], liveUrl: 'https://4m.lv' },
  aml: { id: 'aml', period: '2020–2022', tech: ['PHP', 'Symfony', 'REST API', 'PDF'] },
  encrypted1on1: {
    id: 'encrypted1on1',
    period: '2026',
    tech: ['PHP', 'Svelte', 'TypeScript', 'WebCrypto'],
    liveUrl: 'https://private1on1.eu/',
    codeUrl: 'https://github.com/aleksejs1/encrypted1on1'
  },
  makers: {
    id: 'makers',
    period: '2026',
    tech: ['Go', 'SQLite', 'htmx', 'Docker'],
    liveUrl: 'https://makers.lv',
    codeUrl: 'https://github.com/aleksejs1/makers'
  },
  zardi: { id: 'zardi', period: '2020–2026', tech: ['PHP', 'Symfony', 'MySQL', 'SEPA XML'] },
  ari: {
    id: 'ari',
    period: '2025–2026',
    tech: ['PHP', 'Symfony', 'React', 'MCP'],
    liveUrl: 'https://personal-ari.com/',
    codeUrl: 'https://github.com/aleksejs1/ari'
  },
  receipts: {
    id: 'receipts',
    period: '2026',
    tech: ['Python', 'NumPy'],
    codeUrl: 'https://github.com/aleksejs1/rimi-receipt-parsing'
  },
  automation: { id: 'automation', period: '2026', tech: ['Python', 'SQLite', 'Telegram', 'YOLO', 'CLIP'] }
};

export interface MoreLink {
  id: MoreId;
  title: string;
  url: string;
}

export const moreLinks: MoreLink[] = [
  { id: 'yolo', title: 'yolo.lv', url: 'https://yolo.lv' },
  { id: 'obsidian', title: 'Obsidian Contact Sync', url: 'https://community.obsidian.md/plugins/google-contacts' },
  { id: 'minimalist', title: 'minimalist.lv', url: 'https://minimalist.lv' }
];

/** Public evidence that other developers can pick the code up */
export const proofLinks = {
  contributing: 'https://github.com/aleksejs1/obsidian-contact-sync-plugin/blob/HEAD/CONTRIBUTING.md',
  decisions: 'https://github.com/aleksejs1/encrypted1on1/tree/HEAD/docs/decisions'
} as const;
