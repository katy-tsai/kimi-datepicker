import type { LocaleConfig } from './locale.types';

/**
 * English (US) Locale Configuration
 */
export const enUS: LocaleConfig = {
  code: 'en-US',
  weekdays: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  weekdaysShort: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
  months: [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ],
  monthsShort: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  formats: {
    date: 'MM/DD/YYYY',
    dateWithWeekday: 'ddd, MMM DD, YYYY',
    monthYear: 'MMMM YYYY',
    year: 'YYYY',
  },
  firstDayOfWeek: 0,
};