import React from 'react';
import { useApp } from '../context/AppContext';
import { CheckCircle2, AlertTriangle, XCircle, Info } from 'lucide-react';

export const Toast: React.FC = () => {
  const { toast } = useApp();

  if (!toast) return null;

  const icons = {
    success: <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />,
    info: <Info className="w-5 h-5 text-blue-500 shrink-0" />,
    warning: <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0" />,
    error: <XCircle className="w-5 h-5 text-red-500 shrink-0" />,
  };

  const bgBorder = {
    success: 'bg-emerald-950/90 border-emerald-700 text-emerald-100',
    info: 'bg-blue-950/90 border-blue-700 text-blue-100',
    warning: 'bg-amber-950/90 border-amber-700 text-amber-100',
    error: 'bg-red-950/90 border-red-700 text-red-100',
  }[toast.type || 'success'];

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-bounce-short">
      <div className={`flex items-start gap-3 p-4 rounded-xl border shadow-2xl backdrop-blur-md max-w-sm ${bgBorder}`}>
        {icons[toast.type || 'success']}
        <div>
          <h4 className="font-semibold text-sm leading-tight">{toast.title}</h4>
          <p className="text-xs opacity-90 mt-0.5">{toast.message}</p>
        </div>
      </div>
    </div>
  );
};
