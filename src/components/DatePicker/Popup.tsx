import type { ReactNode } from 'react';

/**
 * Popup Props
 */
export interface PopupProps {
  /** Whether the popup is open */
  isOpen: boolean;

  /** Content to render inside the popup */
  children: ReactNode;

  /** Callback when backdrop is clicked */
  onClose?: () => void;

  /** Custom class name */
  className?: string;

  /** Show backdrop */
  showBackdrop?: boolean;
}

/**
 * Popup Component
 *
 * A reusable popup component with backdrop
 * Used for displaying calendar, time picker, etc.
 */
const Popup: React.FC<PopupProps> = ({
  isOpen,
  children,
  onClose,
  className = '',
  showBackdrop = true,
}) => {
  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      {showBackdrop && (
        <div
          className="popup__backdrop"
          onClick={onClose}
        />
      )}

      {/* Popup Content */}
      <div className={`popup ${className}`}>
        {children}
      </div>
    </>
  );
};

export default Popup;