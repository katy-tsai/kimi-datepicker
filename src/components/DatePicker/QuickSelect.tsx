import { useState } from 'react';
import dayjs from 'dayjs';

/**
 * QuickSelect Props
 */
export interface QuickSelectProps {
  /** Current selected value */
  value: number;

  /** Callback when value changes */
  onChange: (value: number) => void;

  /** Type of selection: year or month */
  type: 'year' | 'month';

  /** Locale for month names */
  locale?: string;

  /** Custom class name */
  className?: string;

  /** Callback when panel opens */
  onOpen?: () => void;

  /** Callback when panel closes */
  onClose?: () => void;
}

/**
 * QuickSelect Component
 *
 * A grid panel component for quickly selecting year or month
 */
const QuickSelect: React.FC<QuickSelectProps> = ({
  value,
  onChange,
  type,
  locale = 'en',
  className = '',
  onOpen,
  onClose,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [decadeStart, setDecadeStart] = useState(() => {
    // Start decade from the value year
    return Math.floor(value / 10) * 10;
  });

  /**
   * Generate grid items based on type
   */
  const getGridItems = (): { value: number; label: string }[] => {
    if (type === 'year') {
      // Show 12 years: one year before decade, 10 years of decade, one year after
      const years: { value: number; label: string }[] = [];
      for (let i = decadeStart - 1; i <= decadeStart + 10; i++) {
        years.push({ value: i, label: String(i) });
      }
      return years;
    } else {
      // Show 12 months
      const months: { value: number; label: string }[] = [];
      for (let i = 0; i < 12; i++) {
        const date = dayjs().month(i);
        const label = date.toDate().toLocaleDateString(locale, { month: 'short' });
        months.push({ value: i, label });
      }
      return months;
    }
  };

  const gridItems = getGridItems();

  /**
   * Handle item click
   */
  const handleItemClick = (itemValue: number) => {
    onChange(itemValue);
    setIsOpen(false);
    onClose?.();
  };

  /**
   * Toggle panel
   */
  const togglePanel = () => {
    const newIsOpen = !isOpen;
    setIsOpen(newIsOpen);
    if (newIsOpen) {
      onOpen?.();
    } else {
      onClose?.();
    }
  };

  /**
   * Handle previous decade/year
   */
  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (type === 'year') {
      setDecadeStart(prev => prev - 10);
    }
  };

  /**
   * Handle next decade/year
   */
  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (type === 'year') {
      setDecadeStart(prev => prev + 10);
    }
  };

  /**
   * Get display label for current value
   */
  const getDisplayLabel = (): string => {
    if (type === 'year') {
      return String(value);
    } else {
      const date = dayjs().month(value);
      return date.toDate().toLocaleDateString(locale, { month: 'long' });
    }
  };

  /**
   * Get panel header title
   */
  const getPanelTitle = (): string => {
    if (type === 'year') {
      return `${decadeStart}-${decadeStart + 9}`;
    } else {
      return String(value); // Show current year for month panel
    }
  };

  /**
   * Check if item is outside current decade/range
   */
  const isOutsideRange = (itemValue: number): boolean => {
    if (type === 'year') {
      return itemValue < decadeStart || itemValue > decadeStart + 9;
    }
    return false;
  };

  return (
    <div className={`quick-select ${className}`}>
      <button
        type="button"
        className="quick-select__trigger"
        onClick={togglePanel}
        aria-label={`Select ${type}`}
        aria-expanded={isOpen}
      >
        <span className="quick-select__value">{getDisplayLabel()}</span>
      </button>

      {isOpen && (
        <div className="quick-select__panel">
          <div className="quick-select__panel-header">
            <button
              type="button"
              className="quick-select__nav-btn quick-select__nav-btn--prev"
              onClick={handlePrev}
              aria-label={`Previous ${type === 'year' ? 'decade' : 'year'}`}
            >
              ‹
            </button>
            <span className="quick-select__panel-title">{getPanelTitle()}</span>
            <button
              type="button"
              className="quick-select__nav-btn quick-select__nav-btn--next"
              onClick={handleNext}
              aria-label={`Next ${type === 'year' ? 'decade' : 'year'}`}
            >
              ›
            </button>
          </div>

          <div className={`quick-select__grid quick-select__grid--${type}`}>
            {gridItems.map(item => (
              <button
                key={item.value}
                type="button"
                className={`quick-select__grid-item ${
                  item.value === value ? 'quick-select__grid-item--selected' : ''
                } ${
                  isOutsideRange(item.value) ? 'quick-select__grid-item--outside' : ''
                }`}
                onClick={() => handleItemClick(item.value)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default QuickSelect;