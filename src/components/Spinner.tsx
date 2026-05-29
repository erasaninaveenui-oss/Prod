import React from 'react';

const Spinner: React.FC = () => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
    <div className="w-16 h-16 border-4 border-t-4 rounded-full border-slate-200 border-t-blue-500 animate-spin"></div>
  </div>
);

export default React.memo(Spinner);
