import { createContext, useContext, useState, useCallback } from 'react';

const ToastContext = createContext();
export const useToast = () => useContext(ToastContext);

let toastId = 0;

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((message, type = 'info', duration = 3000) => {
    const id = ++toastId;
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, duration);
  }, []);

  const success = (msg) => addToast(msg, 'success');
  const error = (msg) => addToast(msg, 'error');
  const info = (msg) => addToast(msg, 'info');
  const warning = (msg) => addToast(msg, 'warning');

  return (
    <ToastContext.Provider value={{ addToast, success, error, info, warning }}>
      {children}
      <div className="fixed top-4 right-4 z-[9999] flex flex-col gap-3 max-w-sm">
        {toasts.map(toast => (
          <div
            key={toast.id}
            className={`animate-slide-down glass px-5 py-4 rounded-xl shadow-2xl flex items-center gap-3 min-w-[300px] ${
              toast.type === 'success' ? 'border-emerald-500/50' :
              toast.type === 'error' ? 'border-red-500/50' :
              toast.type === 'warning' ? 'border-amber-500/50' :
              'border-blue-500/50'
            }`}
          >
            <span className={`text-xl ${
              toast.type === 'success' ? 'text-emerald-400' :
              toast.type === 'error' ? 'text-red-400' :
              toast.type === 'warning' ? 'text-amber-400' :
              'text-blue-400'
            }`}>
              {toast.type === 'success' ? '✓' : toast.type === 'error' ? '✕' : toast.type === 'warning' ? '⚠' : 'ℹ'}
            </span>
            <p className="text-sm text-white/90">{toast.message}</p>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};
