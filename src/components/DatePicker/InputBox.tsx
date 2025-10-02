import { forwardRef } from 'react';

/**
 * InputBox Props
 */
export interface InputBoxProps {
  /** Input value */
  value?: string;

  /** Placeholder text */
  placeholder?: string;

  /** Disabled state */
  disabled?: boolean;

  /** Read-only state */
  readOnly?: boolean;

  /** Custom class name */
  className?: string;

  /** Click handler */
  onClick?: () => void;

  /** Clear button handler */
  onClear?: () => void;

  /** Show clear button */
  clearable?: boolean;

  /** Icon to display on the right */
  icon?: React.ReactNode;

  /** ARIA label */
  'aria-label'?: string;
}

/**
 * InputBox Component
 *
 * A reusable input component with clear button and icon support
 */
const InputBox = forwardRef<HTMLInputElement, InputBoxProps>(({
  value = '',
  placeholder = '',
  disabled = false,
  readOnly = false,
  className = '',
  onClick,
  onClear,
  clearable = false,
  icon,
  'aria-label': ariaLabel,
}, ref) => {
  /**
   * Handle clear button click
   */
  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    onClear?.();
  };

  const showClearButton = clearable && value && !disabled;

  return (
    <div
      className={`input-box ${className} ${disabled ? 'input-box--disabled' : ''}`}
      onClick={onClick}
    >
      <input
        ref={ref}
        type="text"
        className="input-box__field"
        value={value}
        placeholder={placeholder}
        readOnly={readOnly}
        disabled={disabled}
        aria-label={ariaLabel}
      />
      <div className="input-box__icons">
        {showClearButton && (
          <button
            type="button"
            className="input-box__clear-btn"
            onClick={handleClear}
            aria-label="Clear input"
          >
            ✕
          </button>
        )}
        {icon && (
          <span className="input-box__icon">
            {icon}
          </span>
        )}
      </div>
    </div>
  );
});

InputBox.displayName = 'InputBox';

export default InputBox;