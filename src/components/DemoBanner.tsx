import React from 'react';
import { Sparkles, RotateCcw } from 'lucide-react';
import { IS_DEMO_MODE, BRAND } from '../config/demo';

export const DemoBanner: React.FC = () => {
  if (!IS_DEMO_MODE) return null;

  const handleResetDemo = () => {
    try {
      localStorage.removeItem('uss_demo_db_v1');
    } catch {
      // ignore storage errors
    }
    window.location.reload();
  };

  return (
    <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-600 text-white px-4 py-2 text-xs sm:text-sm flex flex-wrap items-center justify-between gap-2 shadow-sm">
      <div className="flex items-center gap-2 font-medium">
        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-white/15 text-[11px] font-semibold uppercase tracking-wider">
          <span className="w-2 h-2 rounded-full bg-emerald-200 animate-pulse" />
          Live Demo
        </span>
        <Sparkles className="w-4 h-4 text-emerald-200 hidden sm:inline" />
        <span>{BRAND}</span>
        <span className="hidden md:inline text-emerald-100 font-normal">
          — Interactive browser sandbox (no backend required)
        </span>
      </div>
      <button
        type="button"
        onClick={handleResetDemo}
        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/15 hover:bg-white/25 transition-colors text-xs font-medium"
      >
        <RotateCcw className="w-3.5 h-3.5" />
        Reset Demo
      </button>
    </div>
  );
};
