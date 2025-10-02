import CalendarHeader from './CalendarHeader';
import CalendarGrid from './CalendarGrid';
import { useCalendar } from '../../../hooks/useCalendar';
import type { SupportedLocale } from '../../../locales/locale.types';

interface CalendarProps {
  currentMonth: Date;
  selectedDate: Date | null;
  onDateSelect: (date: Date) => void;
  onDateHover?: (date: Date | null) => void;
  onPrevMonth: () => void;
  onNextMonth: () => void;
  onMonthChange?: (month: number) => void;
  onYearChange?: (year: number) => void;
  minDate?: Date;
  maxDate?: Date;
  disabledDate?: (date: Date) => boolean;
  isRangeMode?: boolean;
  isInRange?: (date: Date) => boolean;
  isRangeStart?: (date: Date) => boolean;
  isRangeEnd?: (date: Date) => boolean;
  locale?: SupportedLocale;
  firstDayOfWeek?: 0 | 1;
}

/**
 * Calendar Component
 *
 * Main calendar component that assembles Header and Grid
 * Manages calendar state and date calculations
 */
const Calendar: React.FC<CalendarProps> = ({
  currentMonth,
  selectedDate,
  onDateSelect,
  onDateHover,
  onPrevMonth,
  onNextMonth,
  onMonthChange,
  onYearChange,
  minDate,
  maxDate,
  disabledDate,
  isRangeMode = false,
  isInRange,
  isRangeStart,
  isRangeEnd,
  locale = 'en-US',
  firstDayOfWeek = 1,
}) => {
  // Calculate calendar dates using custom hook
  const { calendarDates } = useCalendar({
    currentMonth,
    selectedDate,
    minDate,
    maxDate,
    disabledDate,
    firstDayOfWeek,
  });

  return (
    <div className={`calendar ${isRangeMode ? 'calendar--range' : ''}`}>
      <CalendarHeader
        currentMonth={currentMonth}
        onPrevMonth={onPrevMonth}
        onNextMonth={onNextMonth}
        onMonthChange={onMonthChange}
        onYearChange={onYearChange}
        locale={locale}
      />

      <CalendarGrid
        calendarDates={calendarDates}
        onDateSelect={onDateSelect}
        onDateHover={onDateHover}
        isRangeMode={isRangeMode}
        isInRange={isInRange}
        isRangeStart={isRangeStart}
        isRangeEnd={isRangeEnd}
        firstDayOfWeek={firstDayOfWeek}
        locale={locale}
      />
    </div>
  );
};

export default Calendar;