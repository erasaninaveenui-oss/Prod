import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldAlert, Lock, X } from 'lucide-react';

interface AdminPinModalProps {
  isOpen: boolean;
  onConfirm: (pin: string) => void;
  onCancel: () => void;
  actionName: string;
}

const AdminPinModal: React.FC<AdminPinModalProps> = ({ isOpen, onConfirm, onCancel, actionName }) => {
  const [pin, setPin] = useState('');

  useEffect(() => {
    if (isOpen) {
      setPin('');
    }
  }, [isOpen]);

  const handleConfirm = () => {
    if (pin) {
      onConfirm(pin);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleConfirm();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"
            onClick={onCancel}
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-sm bg-white rounded-[2rem] shadow-2xl p-8 overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-4">
              <button 
                onClick={onCancel}
                className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-all"
              >
                <X size={18} />
              </button>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 mb-6 border border-blue-100">
                <ShieldAlert size={32} />
              </div>
              
              <h2 className="text-xl font-bold text-slate-900 mb-2">Authority Required</h2>
              <p className="text-sm text-slate-500 mb-8 leading-relaxed">
                Confirming <span className="font-semibold text-slate-900 capitalize">{actionName}</span>. Please enter your administrator PIN.
              </p>

              <div className="w-full space-y-6">
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-blue-500 transition-colors">
                    <Lock size={18} />
                  </div>
                  <input
                    type="password"
                    value={pin}
                    onChange={(e) => setPin(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="••••"
                    autoFocus
                    className="w-full h-14 pl-12 pr-4 bg-slate-50 border border-slate-200 rounded-2xl text-center text-2xl tracking-[0.5em] font-bold focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                  />
                </div>

                <div className="flex flex-col gap-3">
                  <button
                    onClick={handleConfirm}
                    disabled={!pin}
                    className="w-full h-12 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-200 text-white font-bold rounded-2xl shadow-lg shadow-blue-500/20 transition-all disabled:shadow-none"
                  >
                    Confirm Action
                  </button>
                  <button
                    onClick={onCancel}
                    className="w-full h-12 text-slate-500 hover:text-slate-800 font-semibold transition-colors"
                  >
                    Go Back
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default React.memo(AdminPinModal);
