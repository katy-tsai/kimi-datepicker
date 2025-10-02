import { memo } from 'react';
import dayjs from 'dayjs';
import DateCell from './DateCell';
import type { CalendarDate } from '../../../types/datepicker.types';

interface CalendarGridProps {
  calendarDates: CalendarDate[][];
  onDateSelect: (date: Date) => void;
  onDateHover?: (date: Date | null) => void;
  isRangeMode?: boolean;
  isInRange?: (date: Date) => boolean;
  isRangeStart?: (date: Date) => boolean;
  isRangeEnd?: (date: Date) => boolean;
  firstDayOfWeek?: 0 | 1;
  locale?: string;
}

/**
 * CalendarGrid Component
 *
 * Renders the calendar grid with weekday headers and date cells
 * Displays a 7x6 grid (7 days x 6 weeks)
 */
const CalendarGrid: React.FC<CalendarGridProps> = ({
  calendarDates,
  onDateSelect,
  onDateHover,
  isRangeMode = false,
  isInRange,
  isRangeStart,
  isRangeEnd,
  firstDayOfWeek = 1,
  locale = 'en',
}) => {
  // Get weekday names based on locale and firstDayOfWeek
  const weekdays = getWeekdayNames(locale, firstDayOfWeek);

  return (
    <div className="calendar-grid">
      {/* Weekday headers */}
      <div className="calendar-grid__weekdays">
        {weekdays.map((weekday, index) => (
          <div key={index} className="calendar-grid__weekday">
            {weekday}
          </div>
        ))}
      </div>

      {/* Date cells */}
      <div className="calendar-grid__dates">
        {calendarDates.map((week, weekIndex) => (
          <div key={weekIndex} className="calendar-grid__week">
            {week.map((dateInfo, dayIndex) => (
              <DateCell
                key={`${weekIndex}-${dayIndex}`}
                dateInfo={dateInfo}
                onClick={onDateSelect}
                onHover={onDateHover}
                isRangeMode={isRangeMode}
                isInRange={isInRange?.(dateInfo.date)}
                isRangeStart={isRangeStart?.(dateInfo.date)}
                isRangeEnd={isRangeEnd?.(dateInfo.date)}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

/**
 * Get weekday names based on locale and first day of week
 */
const getWeekdayNames = (locale: string, firstDayOfWeek: 0 | 1): string[] => {
  const weekdays: string[] = [];

  // Get day names starting from the specified first day
  const startDay = firstDayOfWeek === 1 ? 1 : 0; // 1 = Monday, 0 = Sunday

  for (let i = 0; i < 7; i++) {
    const date = dayjs().day(startDay + i);
    const dayName = date.toDate().toLocaleDateString(locale, { weekday: 'short' });
    weekdays.push(dayName);
  }

  return weekdays;
};

// Use memo to prevent unnecessary re-renders
export default memo(CalendarGrid);