import type { ReactNode } from 'react'
import { ToastContext, useToastState } from '../hooks/useToast'
import { ToastContainer } from './ui/toast'

interface ToastProviderProps {
  children: ReactNode
}

export function ToastProvider({ children }: ToastProviderProps) {
  const { toasts, toast, dismissToast } = useToastState()

  return (
    <ToastContext.Provider value={{ toasts, toast, dismissToast }}>
      {children}
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </ToastContext.Provider>
  )
}
