/**
 * Kimi DatePicker - A React DatePicker component with range selection support
 * @packageDocumentation
 */

export { default as DatePicker } from './components/DatePicker/DatePicker';
export { default as DateRangePicker } from './components/DatePicker/DateRangePicker';

// Export types
export type {
  DatePickerProps,
  DateRangePickerProps,
  DateRange,
  CalendarDate,
  CalendarMonth
} from './types/datepicker.types';

export type { Locale } from './locales/locale.types';

// Export locales
export {
  enUS,
  zhCN,
  zhTW,
  jaJP
} from './locales';

// Export styles
import './components/DatePicker/DatePicker.scss';
