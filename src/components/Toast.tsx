import React, { useEffect } from 'react';

interface ToastProps {
  message: string;
  type: 'success' | 'error' | 'info';
  onClose: () => void;
}

const Toast: React.FC<ToastProps> = ({ message, type, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 5000); // Auto-close after 5 seconds

    return () => clearTimeout(timer);
  }, [onClose]);

  const baseClasses = "fixed top-5 right-5 z-50 px-4 py-3 rounded-md shadow-lg text-white text-sm font-semibold flex items-center animate-slideInDown";
  const typeClasses = {
    success: "bg-green-500",
    error: "bg-red-500",
    info: "bg-blue-500",
  };

  return (
    <div
      role="alert"
      aria-live="assertive"
      className={`${baseClasses} ${typeClasses[type]}`}
    >
      <span>{message}</span>
      <button
        onClick={onClose}
        aria-label="Close"
        className="ml-4 font-bold opacity-70 hover:opacity-100"
      >
        &times;
      </button>
    </div>
  );
};

export default React.memo(Toast);