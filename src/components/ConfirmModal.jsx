import { X } from 'lucide-react';

export default function ConfirmModal({ title, message, confirmLabel, onConfirm, onClose }) {
  return (
    <div className="modal-backdrop" role="presentation">
      <section className="modal" role="dialog" aria-modal="true" aria-labelledby="confirm-title">
        <button className="icon-button modal__close" type="button" onClick={onClose} aria-label="Close">
          <X size={18} />
        </button>
        <h2 id="confirm-title">{title}</h2>
        <p>{message}</p>
        <div className="modal__actions">
          <button className="button button--ghost" type="button" onClick={onClose}>
            Keep it
          </button>
          <button className="button button--danger" type="button" onClick={onConfirm}>
            {confirmLabel}
          </button>
        </div>
      </section>
    </div>
  );
}
