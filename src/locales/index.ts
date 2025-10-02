import { enUS } from './en-US';
import { zhTW } from './zh-TW';
import { zhCN } from './zh-CN';
import { jaJP } from './ja-JP';
import type { LocaleConfig, SupportedLocale } from './locale.types';

/**
 * Available locales
 */
export const locales: Record<SupportedLocale, LocaleConfig> = {
  'en-US': enUS,
  'zh-TW': zhTW,
  'zh-CN': zhCN,
  'ja-JP': jaJP,
};

/**
 * Get locale configuration
 */
export function getLocale(locale: SupportedLocale = 'en-US'): LocaleConfig {
  return locales[locale] || locales['en-US'];
}

export type { LocaleConfig, SupportedLocale };
export { enUS, zhTW, zhCN, jaJP };