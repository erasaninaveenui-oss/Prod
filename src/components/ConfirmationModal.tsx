import React from 'react';

interface ConfirmationModalProps {
  isOpen: boolean;
  onConfirm: () => void;
  onCancel: () => void;
  title: string;
  message: React.ReactNode;
  confirmButtonText?: string;
  cancelButtonText?: string;
  confirmButtonVariant?: 'primary' | 'danger';
}

const ConfirmationModal: React.FC<ConfirmationModalProps> = ({
  isOpen,
  onConfirm,
  onCancel,
  title,
  message,
  confirmButtonText = 'Confirm',
  cancelButtonText = 'Cancel',
  confirmButtonVariant = 'primary',
}) => {
  if (!isOpen) {
    return null;
  }

  const confirmButtonClasses = {
    primary: 'bg-blue-600 hover:bg-blue-700 focus:ring-blue-500',
    danger: 'bg-red-600 hover:bg-red-700 focus:ring-red-500',
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60 animate-fadeIn">
      <div className="w-full max-w-sm p-6 mx-4 space-y-4 bg-white rounded-lg shadow-2xl animate-slideInDown">
        <h2 className="text-lg font-bold text-center text-slate-800">{title}</h2>
        <div className="text-sm text-center text-slate-600">
          {message}
        </div>
        <div className="flex justify-end pt-2 space-x-4">
          <button onClick={onCancel} className="px-4 py-2 font-medium transition-colors rounded-md text-slate-700 bg-slate-200 hover:bg-slate-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-400">
            {cancelButtonText}
          </button>
          <button onClick={onConfirm} className={`px-4 py-2 font-medium text-white transition-colors rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 ${confirmButtonClasses[confirmButtonVariant]}`}>
            {confirmButtonText}
          </button>
        </div>
      </div>
    </div>
  );
};

export default React.memo(ConfirmationModal);
