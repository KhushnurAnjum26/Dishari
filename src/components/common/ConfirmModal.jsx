import Modal from './Modal'

// Asks "Are you sure?" before something that can't be undone, like deleting.
// It reuses Modal and only adds a message and two buttons.
function ConfirmModal({ title, message, confirmLabel = 'Delete', onConfirm, onCancel }) {
  return (
    <Modal title={title} onClose={onCancel}>
      <p className="muted text-sm">{message}</p>

      <div className="mt-6 flex justify-end gap-3">
        <button type="button" onClick={onCancel} className="btn-secondary">
          Cancel
        </button>
        <button type="button" onClick={onConfirm} className="btn-danger">
          {confirmLabel}
        </button>
      </div>
    </Modal>
  )
}

export default ConfirmModal