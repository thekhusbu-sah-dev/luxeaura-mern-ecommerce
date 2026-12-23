import { useEffect } from 'react';
import '../product/Product.css';

const Modal = ({ isOpen, onClose, title, children, maxWidth = 860 }) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="lux-popup" onClick={onClose} role="dialog" aria-modal="true">
      <div
        className="lux-popup-inner"
        style={{ width: maxWidth }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="lux-popup-close"
          onClick={onClose}
          aria-label="Close modal"
        >
          &times;
        </button>
        {title && (
          <h3 style={{ fontSize: 22, marginBottom: 18, paddingRight: 28 }}>{title}</h3>
        )}
        {children}
      </div>
    </div>
  );
};

export default Modal;
