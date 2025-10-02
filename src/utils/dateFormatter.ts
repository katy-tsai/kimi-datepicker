import dayjs from 'dayjs';
import type { LocaleConfig } from '../locales/locale.types';

/**
 * Date Formatter Utility
 *
 * Supports the following tokens:
 * - YYYY: 4-digit year
 * - YY: 2-digit year
 * - MMMM: Full month name
 * - MMM: Short month name
 * - MM: 2-digit month (01-12)
 * - M: Month (1-12)
 * - DD: 2-digit day (01-31)
 * - D: Day (1-31)
 * - dddd: Full weekday name
 * - ddd: Short weekday name
 */

/**
 * Format a date using the specified format string
 */
export function formatDate(date: Date | null, format: string, locale?: LocaleConfig): string {
  if (!date || !(date instanceof Date) || isNaN(date.getTime())) {
    return '';
  }

  const dateDayjs = dayjs(date);
  const year = dateDayjs.year();
  const month = dateDayjs.month();
  const day = dateDayjs.date();
  const dayOfWeek = dateDayjs.day();

  let formatted = format;

  // Year
  formatted = formatted.replace('YYYY', String(year));
  formatted = formatted.replace('YY', String(year).slice(-2));

  // Month
  if (locale) {
    formatted = formatted.replace('MMMM', locale.months[month]);
    formatted = formatted.replace('MMM', locale.monthsShort[month]);
  }
  formatted = formatted.replace('MM', String(month + 1).padStart(2, '0'));
  formatted = formatted.replace('M', String(month + 1));

  // Day
  formatted = formatted.replace('DD', String(day).padStart(2, '0'));
  formatted = formatted.replace('D', String(day));

  // Weekday
  if (locale) {
    formatted = formatted.replace('dddd', locale.weekdays[dayOfWeek]);
    formatted = formatted.replace('ddd', locale.weekdaysShort[dayOfWeek]);
  }

  return formatted;
}

/**
 * Parse a date string with the specified format
 */
export function parseDate(dateString: string, format: string): Date | null {
  if (!dateString || !format) return null;

  try {
    // Use dayjs to parse (note: this is a simplified version)
    const parsed = dayjs(dateString, format);
    return parsed.isValid() ? parsed.toDate() : null;
  } catch {
    return null;
  }
}

/**
 * Check if two dates are the same day
 */
export function isSameDay(date1: Date | null, date2: Date | null): boolean {
  if (!date1 || !date2) return false;
  return dayjs(date1).isSame(dayjs(date2), 'day');
}

/**
 * Check if a date is today
 */
export function isToday(date: Date): boolean {
  return dayjs(date).isSame(dayjs(), 'day');
}

/**
 * Check if a date is in the past
 */
export function isPast(date: Date): boolean {
  return dayjs(date).startOf('day').isBefore(dayjs().startOf('day'));
}

/**
 * Check if a date is in the future
 */
export function isFuture(date: Date): boolean {
  return dayjs(date).startOf('day').isAfter(dayjs().startOf('day'));
}

/**
 * Check if a date is a weekend
 */
export function isWeekend(date: Date): boolean {
  const day = dayjs(date).day();
  return day === 0 || day === 6;
}