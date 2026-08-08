import React from 'react';
import { useStore } from '../context/StoreContext';
import {
  CheckCircle,
  AlertTriangle,
  Info,
  XCircle,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useStore();

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none px-4 sm:px-0">
      <AnimatePresence>
        {toasts.map((toast) => {
          let icon = <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0" />;
          let border = 'border-emerald-200 bg-emerald-50/95';

          if (toast.type === 'warning') {
            icon = <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0" />;
            border = 'border-amber-200 bg-amber-50/95';
          } else if (toast.type === 'info') {
            icon = <Info className="w-5 h-5 text-blue-500 shrink-0" />;
            border = 'border-blue-200 bg-blue-50/95';
          } else if (toast.type === 'error') {
            icon = <XCircle className="w-5 h-5 text-rose-500 shrink-0" />;
            border = 'border-rose-200 bg-rose-50/95';
          }

          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.9 }}
              className={`p-3.5 rounded-2xl border shadow-lg backdrop-blur-md flex items-start gap-3 pointer-events-auto transition-all ${border}`}
            >
              {icon}
              <div className="flex-1 min-w-0">
                <h4 className="font-bold text-slate-900 text-xs">{toast.title}</h4>
                <p className="text-slate-600 text-xs mt-0.5 leading-snug">{toast.message}</p>
              </div>
              <button
                onClick={() => removeToast(toast.id)}
                className="text-slate-400 hover:text-slate-700 p-0.5"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
};
