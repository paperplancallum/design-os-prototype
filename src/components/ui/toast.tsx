import { X, CheckCircle, AlertCircle, Info } from 'lucide-react'
import type { Toast, ToastVariant } from '../../hooks/useToast'

interface ToastItemProps {
  toast: Toast
  onDismiss: () => void
}

const variantStyles: Record<ToastVariant, string> = {
  success: 'bg-emerald-50 border-emerald-200 dark:bg-emerald-900/20 dark:border-emerald-800',
  error: 'bg-red-50 border-red-200 dark:bg-red-900/20 dark:border-red-800',
  info: 'bg-blue-50 border-blue-200 dark:bg-blue-900/20 dark:border-blue-800',
}

const variantIconColors: Record<ToastVariant, string> = {
  success: 'text-emerald-600 dark:text-emerald-400',
  error: 'text-red-600 dark:text-red-400',
  info: 'text-blue-600 dark:text-blue-400',
}

const variantIcons: Record<ToastVariant, typeof CheckCircle> = {
  success: CheckCircle,
  error: AlertCircle,
  info: Info,
}

function ToastItem({ toast, onDismiss }: ToastItemProps) {
  const Icon = variantIcons[toast.variant]

  return (
    <div
      className={`
        flex items-start gap-3 p-4 rounded-lg border shadow-lg
        animate-in slide-in-from-right-full duration-300
        ${variantStyles[toast.variant]}
      `}
    >
      <Icon className={`w-5 h-5 flex-shrink-0 mt-0.5 ${variantIconColors[toast.variant]}`} />
      <div className="flex-1 min-w-0">
        <p className="font-medium text-stone-900 dark:text-stone-100">{toast.title}</p>
        {toast.description && (
          <p className="text-sm text-stone-600 dark:text-stone-400 mt-0.5">{toast.description}</p>
        )}
      </div>
      <button
        onClick={onDismiss}
        className="flex-shrink-0 p-1 rounded hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
      >
        <X className="w-4 h-4 text-stone-500 dark:text-stone-400" />
      </button>
    </div>
  )
}

interface ToastContainerProps {
  toasts: Toast[]
  onDismiss: (id: string) => void
}

export function ToastContainer({ toasts, onDismiss }: ToastContainerProps) {
  if (toasts.length === 0) return null

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      {toasts.map((toast) => (
        <div key={toast.id} className="pointer-events-auto">
          <ToastItem toast={toast} onDismiss={() => onDismiss(toast.id)} />
        </div>
      ))}
    </div>
  )
}
