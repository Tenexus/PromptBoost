import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="mt-12 border-t border-slate-800 py-8 text-center">
      <p className="text-slate-500 text-sm">
        Built with <span className="text-red-500">❤️</span> for AI Creators. 
      </p>
      <div className="mt-2 space-x-4 text-xs text-slate-600">
        <span className="cursor-pointer hover:text-slate-400 transition-colors">Privacy Policy</span>
        <span className="cursor-pointer hover:text-slate-400 transition-colors">Terms of Service</span>
      </div>
    </footer>
  );
};