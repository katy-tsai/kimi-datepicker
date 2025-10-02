import type { SupportedLocale } from '../locales/locale.types';

/**
 * DatePicker Component Types
 */

export interface DatePickerProps {
  /** Selected date value */
  value?: Date | null;

  /** Callback when date is selected */
  onChange?: (date: Date | null) => void;

  /** Placeholder text for input box */
  placeholder?: string;

  /** Date format for display (e.g., 'YYYY-MM-DD', 'MM/DD/YYYY') */
  format?: string;

  /** Disable the datepicker */
  disabled?: boolean;

  /** Minimum selectable date */
  minDate?: Date;

  /** Maximum selectable date */
  maxDate?: Date;

  /** Function to disable specific dates */
  disabledDate?: (date: Date) => boolean;

  /** Disable weekends */
  disableWeekends?: boolean;

  /** Disable past dates */
  disablePast?: boolean;

  /** Disable future dates */
  disableFuture?: boolean;

  /** Custom class name */
  className?: string;

  /** Show clear button */
  clearable?: boolean;

  /** Callback when datepicker opens */
  onOpen?: () => void;

  /** Callback when datepicker closes */
  onClose?: () => void;

  /** Locale for internationalization */
  locale?: SupportedLocale;

  /** First day of week (0 = Sunday, 1 = Monday) */
  firstDayOfWeek?: 0 | 1;
}

export interface CalendarDate {
  /** Date object */
  date: Date;

  /** Day number */
  day: number;

  /** Is current month */
  isCurrentMonth: boolean;

  /** Is today */
  isToday: boolean;

  /** Is selected */
  isSelected: boolean;

  /** Is disabled */
  isDisabled: boolean;
}

export interface CalendarMonth {
  /** Year number */
  year: number;

  /** Month number (0-11) */
  month: number;

  /** Array of calendar dates (7x6 grid) */
  dates: CalendarDate[][];
}

/**
 * Date Range
 */
export interface DateRange {
  /** Start date of the range */
  startDate: Date | null;

  /** End date of the range */
  endDate: Date | null;
}

/**
 * DateRangePicker Component Types
 */
export interface DateRangePickerProps {
  /** Selected date range value */
  value?: DateRange | null;

  /** Callback when date range is selected */
  onChange?: (range: DateRange | null) => void;

  /** Placeholder text for input box */
  placeholder?: string;

  /** Date format for display (e.g., 'YYYY-MM-DD', 'MM/DD/YYYY') */
  format?: string;

  /** Separator between start and end date */
  separator?: string;

  /** Disable the datepicker */
  disabled?: boolean;

  /** Minimum selectable date */
  minDate?: Date;

  /** Maximum selectable date */
  maxDate?: Date;

  /** Function to disable specific dates */
  disabledDate?: (date: Date) => boolean;

  /** Disable weekends */
  disableWeekends?: boolean;

  /** Disable past dates */
  disablePast?: boolean;

  /** Disable future dates */
  disableFuture?: boolean;

  /** Custom class name */
  className?: string;

  /** Show clear button */
  clearable?: boolean;

  /** Callback when datepicker opens */
  onOpen?: () => void;

  /** Callback when datepicker closes */
  onClose?: () => void;

  /** Locale for internationalization */
  locale?: SupportedLocale;

  /** First day of week (0 = Sunday, 1 = Monday) */
  firstDayOfWeek?: 0 | 1;
}