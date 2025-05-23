import React, { useState, useCallback } from 'react';
import { ToastContext } from './ToastContext';

const ToastProvider = ({ children }) => {
  const [toast, setToast] = useState(null);

  const showToast = useCallback((title, message, type = 'info') => {
    setToast({ title, message, type });
    setTimeout(() => setToast(null), 3000);
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {toast && (
        <div className="position-fixed bottom-0 end-0 p-3" style={{ zIndex: 9999 }}>
          <div className={`toast show bg-${toast.type} text-white`}>
            <div className="toast-header bg-transparent border-0 text-white fw-bold">
              {toast.title}
            </div>
            <div className="toast-body">{toast.message}</div>
          </div>
        </div>
      )}
    </ToastContext.Provider>
  );
};

export default ToastProvider;
