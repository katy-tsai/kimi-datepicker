import QuickSelect from '../QuickSelect';

interface CalendarHeaderProps {
  currentMonth: Date;
  onPrevMonth: () => void;
  onNextMonth: () => void;
  onMonthChange?: (month: number) => void;
  onYearChange?: (year: number) => void;
  locale?: string;
}

/**
 * CalendarHeader Component
 *
 * Displays current month/year with quick selection dropdowns and navigation buttons
 * Allows switching between months and quick selection of month/year
 */
const CalendarHeader: React.FC<CalendarHeaderProps> = ({
  currentMonth,
  onPrevMonth,
  onNextMonth,
  onMonthChange,
  onYearChange,
  locale = 'en',
}) => {
  const currentYear = currentMonth.getFullYear();
  const currentMonthIndex = currentMonth.getMonth();

  return (
    <div className="calendar-header">
      <button
        type="button"
        className="calendar-header__nav-btn calendar-header__nav-btn--prev"
        onClick={onPrevMonth}
        aria-label="Previous month"
      >
        <span className="calendar-header__nav-icon">‹</span>
      </button>

      <div className="calendar-header__title">
        {onYearChange && (
          <QuickSelect
            value={currentYear}
            onChange={onYearChange}
            type="year"
            locale={locale}
          />
        )}
        {onMonthChange && (
          <QuickSelect
            value={currentMonthIndex}
            onChange={onMonthChange}
            type="month"
            locale={locale}
          />
        )}
      </div>

      <button
        type="button"
        className="calendar-header__nav-btn calendar-header__nav-btn--next"
        onClick={onNextMonth}
        aria-label="Next month"
      >
        <span className="calendar-header__nav-icon">›</span>
      </button>
    </div>
  );
};

export default CalendarHeader;