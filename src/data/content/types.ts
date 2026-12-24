export type Locale = 'en' | 'lv' | 'ru';

export type CaseId = '4m' | 'aml' | 'zardi' | 'encrypted1on1' | 'makers' | 'ari' | 'automation' | 'receipts';

export interface TextItem {
  title: string;
  text: string;
}

export interface Fact {
  value: string;
  label: string;
}

export interface SectionHead {
  title: string;
  lead: string;
}

export interface CaseText {
  title: string;
  kind: string;
  problem: string;
  built: string;
  result: string;
}

export interface Phase {
  name: string;
  tempo: string;
  text: string;
  points: string[];
}

export interface CareerItem {
  period: string;
  role: string;
  company: string;
  text: string;
}

export interface SiteContent {
  meta: { title: string; description: string };
  nav: { cases: string; process: string; ownership: string; background: string; contact: string; menu: string; language: string; theme: string; main: string; skip: string };
  hero: {
    titleStart: string;
    titleAccent: string;
    lead: string;
    support: string;
    primaryCta: string;
    secondaryCta: string;
    photoAlt: string;
    location: string;
    facts: Fact[];
  };
  signals: SectionHead & { items: TextItem[] };
  cases: SectionHead & {
    shotAlts: Record<ShotId, string>;
    codeLabel: string;
    items: Record<CaseId, CaseText>;
    moreTitle: string;
    more: Record<MoreId, string>;
    since: string;
  };
  process: SectionHead & { steps: TextItem[]; phases: [Phase, Phase] };
  ownership: SectionHead & { items: TextItem[]; proof: string; contributingLabel: string; decisionsLabel: string; notTitle: string; notLead: string; notItems: string[] };
  background: SectionHead & { items: CareerItem[]; cvLabel: string; writing: string; writingLabel: string };
  contact: SectionHead & { promptsLabel: string; prompts: string[]; emailLabel: string; emailSubject: string; copyLabel: string; copiedLabel: string };
  footer: { tagline: string; top: string };
  notFound: { text: string; link: string };
}

export type MoreId = 'yolo' | 'obsidian' | 'minimalist';

export type ShotId = 'catalog' | 'invoice' | 'aml' | 'encrypted1on1' | 'makers';
