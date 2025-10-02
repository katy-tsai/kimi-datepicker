import { useState, useRef, useCallback, useMemo } from 'react';
import dayjs from 'dayjs';
import Calendar from './Calendar/Calendar';
import InputBox from './InputBox';
import Popup from './Popup';
import type { DatePickerProps } from '../../types/datepicker.types';
import { getLocale } from '../../locales';
import { formatDate as formatDateUtil, isPast, isFuture, isWeekend } from '../../utils/dateFormatter';

/**
 * DatePicker Component
 *
 * A complete datepicker component with calendar popup
 * Supports date selection, min/max dates, and custom formatting
 */
const DatePicker: React.FC<DatePickerProps> = ({
  value = null,
  onChange,
  placeholder = 'Select date',
  format,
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
  const [currentMonth, setCurrentMonth] = useState(() => value || dayjs().toDate());
  const containerRef = useRef<HTMLDivElement>(null);

  /**
   * Format date to string
   */
  const formatDate = useCallback((date: Date | null): string => {
    return formatDateUtil(date, dateFormat, localeConfig);
  }, [dateFormat, localeConfig]);

  /**
   * Handle input box click
   */
  const handleInputClick = useCallback(() => {
    if (disabled) return;

    setIsOpen(true);
    onOpen?.();
  }, [disabled, onOpen]);

  /**
   * Handle date selection
   */
  const handleDateSelect = useCallback((date: Date) => {
    onChange?.(date);
    setIsOpen(false);
    onClose?.();
  }, [onChange, onClose]);

  /**
   * Handle clear button click
   */
  const handleClear = useCallback(() => {
    onChange?.(null);
  }, [onChange]);

  /**
   * Handle popup close
   */
  const handleClose = useCallback(() => {
    setIsOpen(false);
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
    if (minDate && date < minDate) return true;
    if (maxDate && date > maxDate) return true;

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

  return (
    <div
      className={`datepicker ${className}`}
      ref={containerRef}
    >
      {/* Input Box */}
      <InputBox
        value={formatDate(value)}
        placeholder={placeholder}
        disabled={disabled}
        readOnly
        onClick={handleInputClick}
        onClear={handleClear}
        clearable={clearable}
        icon={<span>📅</span>}
        aria-label="Select date"
      />

      {/* Calendar Popup */}
      <Popup
        isOpen={isOpen && !disabled}
        onClose={handleClose}
      >
        <Calendar
          currentMonth={currentMonth}
          selectedDate={value}
          onDateSelect={handleDateSelect}
          onPrevMonth={handlePrevMonth}
          onNextMonth={handleNextMonth}
          onMonthChange={handleMonthChange}
          onYearChange={handleYearChange}
          minDate={minDate}
          maxDate={maxDate}
          disabledDate={isDateDisabled}
          locale={locale}
          firstDayOfWeek={firstDay}
        />
      </Popup>
    </div>
  );
};

export default DatePicker;