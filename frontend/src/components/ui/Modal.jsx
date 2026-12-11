import { X } from 'lucide-react';
import { useEffect } from 'react';

export function Modal({
  isOpen,
  onClose,
  title,
  children,
  maxWidth = 'max-w-lg',
}) {
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onClose();
      }
    }

    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <dialog
      open
      className="fixed inset-0 z-50 m-0 flex h-full max-h-none w-full max-w-none animate-fade-in items-center justify-center bg-espresso-900/45 p-4 backdrop-blur-sm"
      aria-label={title}
    >
      <div
        className={`w-full ${maxWidth} max-h-[90vh] animate-scale-in overflow-y-auto rounded-2xl border border-cream-200 bg-[#FFFDF9] shadow-elevated`}
      >
        <div className="flex items-center justify-between border-b border-cream-200 px-5 py-4">
          <h3 className="text-base font-semibold text-espresso-900">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-espresso-600 transition-colors hover:bg-cream-100 hover:text-espresso-900"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </dialog>
  );
}
