import { useEffect } from 'react';
import Icon from './Icon';

export default function Toast({ toast, onClose }) {
  useEffect(() => {
    if (!toast) return undefined;
    const timeout = setTimeout(onClose, 6000);
    return () => clearTimeout(timeout);
  }, [toast, onClose]);

  return (
    <div className="toast-region" role="status" aria-live="polite">
      {toast && (
        <div className="toast">
          <span className="toast-icon"><Icon name="check" /></span>
          <div>
            <strong>{toast.title}</strong>
            <p>{toast.message}</p>
          </div>
          <button type="button" className="icon-button" onClick={onClose} aria-label="Dismiss notification">
            <Icon name="close" size={18} />
          </button>
        </div>
      )}
    </div>
  );
}
