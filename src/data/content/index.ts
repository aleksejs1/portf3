import type { Locale, SiteContent } from './types';
import { en } from './en';
import { lv } from './lv';
import { ru } from './ru';

export const content: Record<Locale, SiteContent> = { en, lv, ru };
