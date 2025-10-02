/**
 * Locale Configuration Types
 */

export interface LocaleConfig {
  /** Locale code (e.g., 'en-US', 'zh-TW', 'ja-JP') */
  code: string;

  /** Weekday names (Sunday to Saturday) */
  weekdays: string[];

  /** Short weekday names */
  weekdaysShort: string[];

  /** Month names (January to December) */
  months: string[];

  /** Short month names */
  monthsShort: string[];

  /** Format tokens */
  formats: {
    /** Full date format */
    date: string;
    /** Full date with weekday */
    dateWithWeekday: string;
    /** Month and year */
    monthYear: string;
    /** Year only */
    year: string;
  };

  /** First day of week (0 = Sunday, 1 = Monday) */
  firstDayOfWeek: 0 | 1;
}

export type SupportedLocale = 'en-US' | 'zh-TW' | 'zh-CN' | 'ja-JP';