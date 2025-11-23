import React, { useState } from 'react';
import { Wand2, Settings2 } from 'lucide-react';
import { PromptRequestPayload, OptimizationOptions } from '../types';
import { TARGET_MODELS, TASK_TYPES, TONES, LANGUAGES, OUTPUT_FORMATS } from '../constants';
import { Button } from './ui/Button';

interface PromptFormProps {
  onSubmit: (payload: PromptRequestPayload) => void;
  isOptimizing: boolean;
}

export const PromptForm: React.FC<PromptFormProps> = ({ onSubmit, isOptimizing }) => {
  const [prompt, setPrompt] = useState('');
  const [targetModel, setTargetModel] = useState(TARGET_MODELS[0].value);
  const [taskType, setTaskType] = useState(TASK_TYPES[0].value);
  const [tone, setTone] = useState(TONES[0].value);
  const [language, setLanguage] = useState(LANGUAGES[0].value);
  const [outputFormat, setOutputFormat] = useState(OUTPUT_FORMATS[0].value);
  
  const [options, setOptions] = useState<OptimizationOptions>({
    addRole: true,
    forceStepByStep: false,
    forceStructuredOutput: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    onSubmit({
      originalPrompt: prompt,
      targetModel,
      taskType,
      tone,
      language,
      outputFormat,
      options,
    });
  };

  const toggleOption = (key: keyof OptimizationOptions) => {
    setOptions(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 bg-slate-800/50 p-6 rounded-xl border border-slate-700 shadow-xl">
      <div>
        <label htmlFor="prompt" className="block text-sm font-medium text-slate-300 mb-2">
          Your Raw Prompt <span className="text-red-400">*</span>
        </label>
        <textarea
          id="prompt"
          rows={6}
          className="w-full bg-slate-900 border border-slate-700 rounded-lg p-4 text-slate-200 placeholder-slate-500 focus:ring-2 focus:ring-brand-500 focus:border-transparent font-mono text-sm resize-none transition-all"
          placeholder="e.g., Write a blog post about gardening tips for beginners."
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          required
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Target Model</label>
          <select
            value={targetModel}
            onChange={(e) => setTargetModel(e.target.value)}
            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2.5 text-slate-200 text-sm focus:ring-2 focus:ring-brand-500 focus:border-transparent"
          >
            {TARGET_MODELS.map(m => <option key={m.value} value={m.value}>{m.label}</option>)}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Task Type</label>
          <select
            value={taskType}
            onChange={(e) => setTaskType(e.target.value)}
            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2.5 text-slate-200 text-sm focus:ring-2 focus:ring-brand-500 focus:border-transparent"
          >
            {TASK_TYPES.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Tone</label>
          <select
            value={tone}
            onChange={(e) => setTone(e.target.value)}
            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2.5 text-slate-200 text-sm focus:ring-2 focus:ring-brand-500 focus:border-transparent"
          >
            {TONES.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Output Language</label>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2.5 text-slate-200 text-sm focus:ring-2 focus:ring-brand-500 focus:border-transparent"
          >
            {LANGUAGES.map(l => <option key={l.value} value={l.value}>{l.label}</option>)}
          </select>
        </div>
        
        <div className="md:col-span-2">
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Desired Output Format</label>
            <select
                value={outputFormat}
                onChange={(e) => setOutputFormat(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2.5 text-slate-200 text-sm focus:ring-2 focus:ring-brand-500 focus:border-transparent"
            >
                {OUTPUT_FORMATS.map(f => <option key={f.value} value={f.value}>{f.label}</option>)}
            </select>
        </div>
      </div>

      <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700/50">
        <div className="flex items-center space-x-2 mb-3">
          <Settings2 className="w-4 h-4 text-brand-400" />
          <span className="text-sm font-medium text-slate-300">Advanced Strategy</span>
        </div>
        <div className="space-y-3">
          <label className="flex items-start space-x-3 cursor-pointer group">
            <input 
              type="checkbox" 
              checked={options.addRole} 
              onChange={() => toggleOption('addRole')}
              className="mt-1 rounded border-slate-600 bg-slate-800 text-brand-500 focus:ring-brand-500 focus:ring-offset-slate-900" 
            />
            <div className="text-sm">
              <span className="text-slate-300 group-hover:text-white transition-colors">Assign an expert persona</span>
              <p className="text-slate-500 text-xs">Adds "You are a senior..." context to the prompt.</p>
            </div>
          </label>

          <label className="flex items-start space-x-3 cursor-pointer group">
            <input 
              type="checkbox" 
              checked={options.forceStepByStep} 
              onChange={() => toggleOption('forceStepByStep')}
              className="mt-1 rounded border-slate-600 bg-slate-800 text-brand-500 focus:ring-brand-500 focus:ring-offset-slate-900" 
            />
            <div className="text-sm">
              <span className="text-slate-300 group-hover:text-white transition-colors">Force Chain-of-Thought</span>
              <p className="text-slate-500 text-xs">Ask the AI to think step-by-step before answering.</p>
            </div>
          </label>
        </div>
      </div>

      <div className="pt-2">
        <Button type="submit" className="w-full text-lg py-4 shadow-brand-500/25" icon={<Wand2 className="w-5 h-5" />} isLoading={isOptimizing}>
          {isOptimizing ? 'Optimizing...' : 'Optimize My Prompt'}
        </Button>
      </div>
    </form>
  );
};