import { useState, useRef, useCallback, useMemo } from 'react';
import dayjs from 'dayjs';
import isBetween from 'dayjs/plugin/isBetween';
import Calendar from './Calendar/Calendar';
import InputBox from './InputBox';
import Popup from './Popup';
import type { DateRangePickerProps, DateRange } from '../../types/datepicker.types';
import { getLocale } from '../../locales';
import { formatDate as formatDateUtil, isPast, isFuture, isWeekend } from '../../utils/dateFormatter';

// Enable isBetween plugin
dayjs.extend(isBetween);

/**
 * DateRangePicker Component
 *
 * A complete date range picker component with calendar popup
 * Supports range selection, min/max dates, and custom formatting
 */
const DateRangePicker: React.FC<DateRangePickerProps> = ({
  value = null,
  onChange,
  placeholder = 'Select date range',
  format,
  separator = ' ~ ',
  disabled = false,
  minDate,
  maxDate,
  disabledDate,
  disableWeekends = false,
  disablePast = false,
  disableFuture = false,
  className = '',
  clearable = true,
  onOpen,
  onClose,
  locale = 'en-US',
  firstDayOfWeek,
}) => {
  // Get locale configuration
  const localeConfig = useMemo(() => getLocale(locale), [locale]);

  // Use locale default format if not provided
  const dateFormat = format || localeConfig.formats.date;

  // Use locale default firstDayOfWeek if not provided
  const firstDay = firstDayOfWeek ?? localeConfig.firstDayOfWeek;

  // State management
  const [isOpen, setIsOpen] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(() =>
    value?.startDate || dayjs().toDate()
  );
  const [selectingRange, setSelectingRange] = useState<{
    startDate: Date | null;
    hoverDate: Date | null;
  }>({ startDate: null, hoverDate: null });
  const containerRef = useRef<HTMLDivElement>(null);

  /**
   * Format date range to string
   */
  const formatDateRange = useCallback((range: DateRange | null): string => {
    if (!range || !range.startDate) return '';

    const startStr = formatDateUtil(range.startDate, dateFormat, localeConfig);
    if (!range.endDate) return startStr;

    const endStr = formatDateUtil(range.endDate, dateFormat, localeConfig);
    return `${startStr}${separator}${endStr}`;
  }, [dateFormat, localeConfig, separator]);

  /**
   * Handle input box click
   */
  const handleInputClick = useCallback(() => {
    if (disabled) return;

    setIsOpen(true);
    // Reset selecting range when opening popup
    setSelectingRange({ startDate: null, hoverDate: null });
    onOpen?.();
  }, [disabled, onOpen]);

  /**
   * Handle date selection for range
   */
  const handleDateSelect = useCallback((date: Date) => {
    // If range is already complete, reset and start fresh
    if (value?.startDate && value?.endDate) {
      setSelectingRange({ startDate: date, hoverDate: null });
      onChange?.({ startDate: date, endDate: null });
      return;
    }

    if (!selectingRange.startDate) {
      // First click - set start date
      setSelectingRange({ startDate: date, hoverDate: null });
    } else {
      // Second click - set end date and close
      const start = selectingRange.startDate;
      const end = date;

      // Ensure start is before end
      const range: DateRange = dayjs(start).isAfter(dayjs(end))
        ? { startDate: end, endDate: start }
        : { startDate: start, endDate: end };

      onChange?.(range);
      setIsOpen(false);
      setSelectingRange({ startDate: null, hoverDate: null });
      onClose?.();
    }
  }, [selectingRange, value, onChange, onClose]);

  /**
   * Handle date hover for range preview
   */
  const handleDateHover = useCallback((date: Date | null) => {
    if (selectingRange.startDate && date) {
      setSelectingRange(prev => ({ ...prev, hoverDate: date }));
    }
  }, [selectingRange.startDate]);

  /**
   * Handle clear button click
   */
  const handleClear = useCallback(() => {
    onChange?.(null);
    setSelectingRange({ startDate: null, hoverDate: null });
  }, [onChange]);

  /**
   * Handle popup close
   */
  const handleClose = useCallback(() => {
    setIsOpen(false);
    setSelectingRange({ startDate: null, hoverDate: null });
    onClose?.();
  }, [onClose]);

  /**
   * Handle previous month
   */
  const handlePrevMonth = useCallback(() => {
    setCurrentMonth(prev => dayjs(prev).subtract(1, 'month').toDate());
  }, []);

  /**
   * Handle next month
   */
  const handleNextMonth = useCallback(() => {
    setCurrentMonth(prev => dayjs(prev).add(1, 'month').toDate());
  }, []);

  /**
   * Handle month change from quick select
   */
  const handleMonthChange = useCallback((month: number) => {
    setCurrentMonth(prev => dayjs(prev).month(month).toDate());
  }, []);

  /**
   * Handle year change from quick select
   */
  const handleYearChange = useCallback((year: number) => {
    setCurrentMonth(prev => dayjs(prev).year(year).toDate());
  }, []);

  /**
   * Check if date is disabled
   */
  const isDateDisabled = useCallback((date: Date): boolean => {
    // Check min/max date
    if (minDate && dayjs(date).isBefore(dayjs(minDate), 'day')) return true;
    if (maxDate && dayjs(date).isAfter(dayjs(maxDate), 'day')) return true;

    // Check disabled past
    if (disablePast && isPast(date)) return true;

    // Check disabled future
    if (disableFuture && isFuture(date)) return true;

    // Check disabled weekends
    if (disableWeekends && isWeekend(date)) return true;

    // Check custom disabled function
    if (disabledDate && disabledDate(date)) return true;

    return false;
  }, [minDate, maxDate, disablePast, disableFuture, disableWeekends, disabledDate]);

  /**
   * Check if date is in selected range
   */
  const isInRange = useCallback((date: Date): boolean => {
    if (!value || !value.startDate || !value.endDate) {
      // Check hover range during selection
      if (selectingRange.startDate && selectingRange.hoverDate) {
        const start = dayjs(selectingRange.startDate);
        const end = dayjs(selectingRange.hoverDate);
        const current = dayjs(date);

        if (start.isAfter(end)) {
          return current.isBetween(end, start, 'day', '[]');
        } else {
          return current.isBetween(start, end, 'day', '[]');
        }
      }
      return false;
    }

    const start = dayjs(value.startDate);
    const end = dayjs(value.endDate);
    const current = dayjs(date);

    return current.isBetween(start, end, 'day', '[]');
  }, [value, selectingRange]);

  /**
   * Check if date is range start
   */
  const isRangeStart = useCallback((date: Date): boolean => {
    if (!value?.startDate && !selectingRange.startDate) return false;

    const compareDate = value?.startDate || selectingRange.startDate;
    return compareDate ? dayjs(date).isSame(dayjs(compareDate), 'day') : false;
  }, [value, selectingRange]);

  /**
   * Check if date is range end
   */
  const isRangeEnd = useCallback((date: Date): boolean => {
    if (!value?.endDate && !selectingRange.hoverDate) return false;

    const compareDate = value?.endDate || selectingRange.hoverDate;
    return compareDate ? dayjs(date).isSame(dayjs(compareDate), 'day') : false;
  }, [value, selectingRange]);

  return (
    <div
      className={`datepicker datepicker--range ${className}`}
      ref={containerRef}
    >
      {/* Input Box */}
      <InputBox
        value={formatDateRange(value)}
        placeholder={placeholder}
        disabled={disabled}
        readOnly
        onClick={handleInputClick}
        onClear={handleClear}
        clearable={clearable}
        icon={<span>📅</span>}
        aria-label="Select date range"
      />

      {/* Calendar Popup */}
      <Popup
        isOpen={isOpen && !disabled}
        onClose={handleClose}
      >
        <Calendar
          currentMonth={currentMonth}
          selectedDate={null}
          onDateSelect={handleDateSelect}
          onDateHover={handleDateHover}
          onPrevMonth={handlePrevMonth}
          onNextMonth={handleNextMonth}
          onMonthChange={handleMonthChange}
          onYearChange={handleYearChange}
          minDate={minDate}
          maxDate={maxDate}
          disabledDate={isDateDisabled}
          isRangeMode
          isInRange={isInRange}
          isRangeStart={isRangeStart}
          isRangeEnd={isRangeEnd}
          locale={locale}
          firstDayOfWeek={firstDay}
        />
      </Popup>
    </div>
  );
};

export default DateRangePicker;