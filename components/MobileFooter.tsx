import React from 'react';

export const MobileFooter: React.FC<{ count: number }> = ({ count }) => {
  return (
    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-[1000] pointer-events-none hidden md:block">
      <div className="bg-slate-950/80 backdrop-blur border border-slate-800 px-4 py-1.5 rounded-full text-[10px] text-slate-500 flex items-center gap-3 shadow-xl">
        <span className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
          ONLINE
        </span>
        <span className="text-slate-700">|</span>
        <span>RECORDS: {count}</span>
        <span className="text-slate-700">|</span>
        <span>SOURCE: qqquuu7.web.fc2.com</span>
      </div>
    </div>
  );
};