import { CheckCircle2, X } from 'lucide-react';

interface ToastProps {
  message: string | null;
  onDismiss: () => void;
}

export function Toast({ message, onDismiss }: ToastProps) {
  if (!message) {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      data-print-hide="true"
      className="fixed right-4 bottom-5 z-50 flex max-w-sm items-center gap-3 rounded-[10px] border border-[var(--toast-border)] bg-[var(--bg-toast)] px-4 py-3 text-xs font-medium text-[var(--text-primary)] shadow-[var(--toast-shadow)] backdrop-blur-md sm:right-6 sm:bottom-6"
    >
      <CheckCircle2
        className="h-4 w-4 text-[var(--accent)] shrink-0"
        aria-hidden="true"
      />
      <span className="leading-snug">{message}</span>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss notification"
        className="ml-1 inline-flex h-6 w-6 items-center justify-center rounded-full text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] shrink-0 cursor-pointer"
      >
        <X className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}
