import { useMemo } from 'react';
import dayjs from 'dayjs';
import type { CalendarDate } from '../types/datepicker.types';

interface UseCalendarProps {
  currentMonth: Date;
  selectedDate: Date | null;
  minDate?: Date;
  maxDate?: Date;
  disabledDate?: (date: Date) => boolean;
  firstDayOfWeek?: 0 | 1; // 0 = Sunday, 1 = Monday
}

/**
 * useCalendar Hook
 *
 * Calculates calendar grid matrix for a given month
 * Returns a 6x7 grid of dates including adjacent months
 */
export const useCalendar = ({
  currentMonth,
  selectedDate,
  minDate,
  maxDate,
  disabledDate,
  firstDayOfWeek = 1,
}: UseCalendarProps) => {
  const calendarDates = useMemo(() => {
    const currentMonthDayjs = dayjs(currentMonth);
    const year = currentMonthDayjs.year();
    const month = currentMonthDayjs.month();

    // Get first day of the month
    const firstDayOfMonth = currentMonthDayjs.startOf('month');

    // Get day of week for first day (0 = Sunday, 6 = Saturday)
    let firstDayWeekday = firstDayOfMonth.day();

    // Adjust for firstDayOfWeek preference
    if (firstDayOfWeek === 1) {
      // Monday as first day
      firstDayWeekday = firstDayWeekday === 0 ? 6 : firstDayWeekday - 1;
    }

    // Calculate dates to show from previous month
    const daysFromPrevMonth = firstDayWeekday;

    // Build calendar grid
    const dates: CalendarDate[][] = [];
    let currentDate = firstDayOfMonth.subtract(daysFromPrevMonth, 'day');

    // Create 6 weeks (6 rows x 7 days)
    for (let week = 0; week < 6; week++) {
      const weekDates: CalendarDate[] = [];

      for (let day = 0; day < 7; day++) {
        const date = currentDate.toDate();
        const isCurrentMonth = currentDate.month() === month;
        const isToday = currentDate.isSame(dayjs(), 'day');
        const isSelected = selectedDate ? currentDate.isSame(dayjs(selectedDate), 'day') : false;
        const isDisabled = isDateDisabled(date, minDate, maxDate, disabledDate);

        weekDates.push({
          date,
          day: currentDate.date(),
          isCurrentMonth,
          isToday,
          isSelected,
          isDisabled,
        });

        // Move to next day
        currentDate = currentDate.add(1, 'day');
      }

      dates.push(weekDates);
    }

    return dates;
  }, [currentMonth, selectedDate, minDate, maxDate, disabledDate, firstDayOfWeek]);

  return { calendarDates };
};

/**
 * Check if date is disabled
 */
const isDateDisabled = (
  date: Date,
  minDate?: Date,
  maxDate?: Date,
  disabledDate?: (date: Date) => boolean
): boolean => {
  const dateDayjs = dayjs(date).startOf('day');

  if (minDate) {
    const minDateDayjs = dayjs(minDate).startOf('day');
    if (dateDayjs.isBefore(minDateDayjs)) return true;
  }

  if (maxDate) {
    const maxDateDayjs = dayjs(maxDate).startOf('day');
    if (dateDayjs.isAfter(maxDateDayjs)) return true;
  }

  // Check custom disabled function
  if (disabledDate && disabledDate(date)) {
    return true;
  }

  return false;
};