import React from 'react';
import { Sparkles, Zap } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="bg-brand-600 p-2 rounded-lg shadow-lg shadow-brand-500/20">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white tracking-tight">PromptBoost<span className="text-brand-400">AI</span></h1>
          </div>
        </div>
        <div className="hidden md:flex items-center space-x-4 text-sm text-slate-400">
          <span className="flex items-center"><Sparkles className="w-4 h-4 mr-1 text-amber-400" /> AI-Powered Optimization</span>
        </div>
      </div>
    </header>
  );
};