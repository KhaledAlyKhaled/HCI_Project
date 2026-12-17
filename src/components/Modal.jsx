import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

// Rendered into document.body (outside the normal component tree) with a portal.
export function Modal({ title, onClose, children }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return createPortal(
    <div className="backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h3>{title}</h3>
        {children}
      </div>
    </div>,
    document.body
  );
}

// Reusable confirmation for destructive actions.
export function ConfirmModal({ message, onConfirm, onCancel, busy }) {
  const cancelRef = useRef(null);
  useEffect(() => cancelRef.current.focus(), []);

  return (
    <Modal title="Are you sure?" onClose={onCancel}>
      <p>{message}</p>
      <div className="row end">
        <button ref={cancelRef} onClick={onCancel}>Cancel</button>
        <button className="danger" disabled={busy} onClick={onConfirm}>
          {busy ? 'Deleting…' : 'Delete'}
        </button>
      </div>
    </Modal>
  );
}
