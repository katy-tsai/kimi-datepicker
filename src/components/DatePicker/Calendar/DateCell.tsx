import type { CalendarDate } from '../../../types/datepicker.types';

interface DateCellProps {
  dateInfo: CalendarDate;
  onClick: (date: Date) => void;
  onHover?: (date: Date | null) => void;
  isRangeMode?: boolean;
  isInRange?: boolean;
  isRangeStart?: boolean;
  isRangeEnd?: boolean;
}

/**
 * DateCell Component
 *
 * Renders a single date cell in the calendar grid
 * Handles different states: selected, today, disabled, other month
 */
const DateCell: React.FC<DateCellProps> = ({
  dateInfo,
  onClick,
  onHover,
  isRangeMode = false,
  isInRange = false,
  isRangeStart = false,
  isRangeEnd = false,
}) => {
  const {
    date,
    day,
    isCurrentMonth,
    isToday,
    isSelected,
    isDisabled,
  } = dateInfo;

  const handleClick = () => {
    if (!isDisabled) {
      onClick(date);
    }
  };

  const handleMouseEnter = () => {
    if (isRangeMode && onHover && !isDisabled) {
      onHover(date);
    }
  };

  const handleMouseLeave = () => {
    if (isRangeMode && onHover && !isDisabled) {
      onHover(null);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleClick();
    }
  };

  const classNames = [
    'date-cell',
    !isCurrentMonth && 'date-cell--other-month',
    isToday && 'date-cell--today',
    isSelected && 'date-cell--selected',
    isDisabled && 'date-cell--disabled',
    isRangeMode && isInRange && 'date-cell--in-range',
    isRangeMode && isRangeStart && 'date-cell--range-start',
    isRangeMode && isRangeEnd && 'date-cell--range-end',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type="button"
      className={classNames}
      onClick={handleClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onKeyDown={handleKeyDown}
      disabled={isDisabled}
      aria-label={date.toLocaleDateString()}
      aria-selected={isSelected || isRangeStart || isRangeEnd}
      aria-disabled={isDisabled}
      tabIndex={isDisabled ? -1 : 0}
    >
      <span className="date-cell__day">{day}</span>
    </button>
  );
};

export default DateCell;