import React, { useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { PromptForm } from './components/PromptForm';
import { ResultPanel } from './components/ResultPanel';
import { optimizePromptService } from './services/apiService';
import { PromptRequestPayload, OptimizedResult } from './types';
import { AlertCircle } from 'lucide-react';

const App: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<OptimizedResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleOptimization = async (payload: PromptRequestPayload) => {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const data = await optimizePromptService(payload);
      setResult(data);
    } catch (err: any) {
      setError(err.message || "Something went wrong while contacting the optimization engine. Ensure the backend is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-100 font-sans selection:bg-brand-500/30 selection:text-brand-200">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4 tracking-tight">
            Turn Messy Ideas into <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-violet-400">Powerful AI Prompts</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            Stop fighting with LLMs. Get clear, structured, and highly effective prompts optimized for ChatGPT, Gemini, and Claude in seconds.
          </p>
        </div>

        {error && (
          <div className="max-w-4xl mx-auto mb-8 bg-red-500/10 border border-red-500/20 rounded-lg p-4 flex items-center text-red-400">
            <AlertCircle className="w-5 h-5 mr-3 flex-shrink-0" />
            <p>{error}</p>
          </div>
        )}

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7">
            <PromptForm onSubmit={handleOptimization} isOptimizing={loading} />
          </div>
          
          <div className="lg:col-span-5">
             <div className="lg:sticky lg:top-24">
               <ResultPanel result={result} />
             </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default App;