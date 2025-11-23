import React, { useState } from 'react';
import { Copy, Check, Lightbulb, Sparkles, BarChart3 } from 'lucide-react';
import { OptimizedResult } from '../types';
import { Button } from './ui/Button';

interface ResultPanelProps {
  result: OptimizedResult | null;
}

export const ResultPanel: React.FC<ResultPanelProps> = ({ result }) => {
  const [copied, setCopied] = useState(false);

  if (!result) {
    return (
      <div className="h-full min-h-[400px] flex flex-col items-center justify-center text-center p-8 border-2 border-dashed border-slate-800 rounded-xl bg-slate-900/30">
        <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mb-4">
          <Sparkles className="w-8 h-8 text-slate-600" />
        </div>
        <h3 className="text-lg font-medium text-slate-400">Ready to Optimize</h3>
        <p className="text-slate-500 max-w-xs mt-2">
          Fill out the form and let our AI engine refine your prompt for maximum impact.
        </p>
      </div>
    );
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(result.optimizedPrompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-400 border-green-400/30 bg-green-400/10';
    if (score >= 70) return 'text-brand-400 border-brand-400/30 bg-brand-400/10';
    if (score >= 50) return 'text-amber-400 border-amber-400/30 bg-amber-400/10';
    return 'text-red-400 border-red-400/30 bg-red-400/10';
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Score Card */}
      <div className="flex items-center justify-between bg-slate-800/80 p-4 rounded-xl border border-slate-700 shadow-lg">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-slate-700 rounded-lg">
            <BarChart3 className="w-5 h-5 text-slate-300" />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-semibold uppercase">Prompt Quality Score</p>
            <p className="text-2xl font-bold text-white">{result.score}<span className="text-slate-500 text-sm font-normal">/100</span></p>
          </div>
        </div>
        <div className={`px-3 py-1 rounded-full border text-sm font-medium ${getScoreColor(result.score)}`}>
          {result.score >= 85 ? 'Excellent' : result.score >= 70 ? 'Good' : 'Needs Work'}
        </div>
      </div>

      {/* Main Result */}
      <div className="bg-slate-800 border border-brand-500/30 rounded-xl overflow-hidden shadow-xl shadow-brand-900/10">
        <div className="bg-slate-900/50 border-b border-slate-700/50 px-4 py-3 flex justify-between items-center">
          <span className="text-sm font-medium text-brand-300 flex items-center">
            <Sparkles className="w-4 h-4 mr-2" /> Optimized Prompt
          </span>
          <Button 
            variant="secondary" 
            onClick={handleCopy} 
            className="text-xs py-1.5 px-3 h-8"
            icon={copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
          >
            {copied ? 'Copied!' : 'Copy'}
          </Button>
        </div>
        <div className="p-0">
          <textarea 
            readOnly 
            className="w-full h-64 bg-slate-900 p-4 text-slate-300 font-mono text-sm focus:outline-none resize-none"
            value={result.optimizedPrompt}
          />
        </div>
      </div>

      {/* Tips Section */}
      <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-5">
        <h4 className="flex items-center text-sm font-semibold text-amber-400 mb-4">
          <Lightbulb className="w-4 h-4 mr-2" />
          Expert Tips for Next Time
        </h4>
        <ul className="space-y-3">
          {result.tips.map((tip, index) => (
            <li key={index} className="flex items-start text-sm text-slate-300">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-slate-500 mt-1.5 mr-3 flex-shrink-0"></span>
              {tip}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};