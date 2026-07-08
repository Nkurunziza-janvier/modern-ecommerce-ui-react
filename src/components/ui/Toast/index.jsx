import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiCheckCircle, HiXCircle, HiExclamationTriangle, HiInformationCircle, HiXMark } from 'react-icons/hi2'
import { useDispatch, useSelector } from 'react-redux'
import { removeToast } from '@/redux/slices/uiSlice'

const icons = {
 success: HiCheckCircle,
 error: HiXCircle,
 warning: HiExclamationTriangle,
 info: HiInformationCircle,
}

const colors = {
 success: 'bg-success-50 text-success-800 border-success-200',
 error: 'bg-danger-50 text-danger-800 border-danger-200',
 warning: 'bg-warning-50 text-warning-800 border-warning-200',
 info: 'bg-info-50 text-info-800 border-info-200',
}

export function useToast() {
 const dispatch = useDispatch()
 return {
  success: (message) => dispatch({ type: 'ui/addToast', payload: { type: 'success', message } }),
  error: (message) => dispatch({ type: 'ui/addToast', payload: { type: 'error', message } }),
  warning: (message) => dispatch({ type: 'ui/addToast', payload: { type: 'warning', message } }),
  info: (message) => dispatch({ type: 'ui/addToast', payload: { type: 'info', message } }),
 }
}

export default function ToastContainer() {
 const toasts = useSelector(state => state.ui.toasts)
 const dispatch = useDispatch()

 return (
  <div className="fixed bottom-4 right-4 z-[100] flex flex-col gap-3 max-w-sm w-full pointer-events-none">
   <AnimatePresence>
    {toasts.map((toast) => {
     const Icon = icons[toast.type]
     return (
      <motion.div
       key={toast.id}
       initial={{ opacity: 0, y: 20, scale: 0.95 }}
       animate={{ opacity: 1, y: 0, scale: 1 }}
       exit={{ opacity: 0, y: -20, scale: 0.95 }}
       className={`pointer-events-auto flex items-start gap-3 p-4 rounded-xl border shadow-lg ${colors[toast.type]}`}
      >
       <Icon className="w-5 h-5 mt-0.5 shrink-0" />
       <p className="text-sm font-medium flex-1">{toast.message}</p>
       <button onClick={() => dispatch(removeToast(toast.id))} className="shrink-0 p-0.5 rounded-md hover:bg-black/5:bg-white/10 transition-colors">
        <HiXMark className="w-4 h-4" />
       </button>
      </motion.div>
     )
    })}
   </AnimatePresence>
  </div>
 )
}
