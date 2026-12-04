import { useEffect } from 'react'
import { X } from 'lucide-react'

// A pop-up box over a dark background.
// The parent decides when to show it: {isOpen && <Modal ...>...</Modal>}
// Whatever is written between <Modal> and </Modal> arrives as `children`.
function Modal({ title, onClose, children }) {
  // Close the modal when the Escape key is pressed
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    // Cleanup: stop listening when the modal disappears
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Dark background. Clicking it closes the modal. */}
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />

      {/* The box itself */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        className="relative w-full max-w-md rounded-xl bg-white p-6 shadow-xl dark:bg-slate-800"
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 id="modal-title" className="text-lg font-semibold">
            {title}
          </h2>
          <button type="button" onClick={onClose} className="icon-btn" aria-label="Close">
            <X size={18} />
          </button>
        </div>

        {children}
      </div>
    </div>
  )
}

export default Modal