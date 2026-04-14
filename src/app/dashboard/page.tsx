'use client';

import { useState } from 'react';
import { generateExcuse } from '@/app/actions/generator';

export default function Dashboard() {
  const [situation, setSituation] = useState('');
  const [excuse, setExcuse] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!situation.trim()) return;
    
    setIsGenerating(true);
    setExcuse(null);
    try {
      const result = await generateExcuse(situation);
      setExcuse(result.generatedText);
    } catch (error) {
      alert('Erro ao gerar desculpa. Tente novamente.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="p-8 max-w-4xl mx-auto flex flex-col items-center justify-center min-h-[calc(100vh-4rem)]">
      <div className="w-full text-center mb-10">
        <h1 className="text-4xl font-extrabold text-white mb-4">Gerar Desculpa</h1>
        <p className="text-slate-400">Qual foi a situação? Conta pra gente que a IA cuida do resto.</p>
      </div>

      <div className="w-full bg-white/5 border border-white/10 p-8 rounded-3xl shadow-2xl backdrop-blur-md">
        <form onSubmit={handleGenerate} className="flex flex-col gap-6">
          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-2">A Situação</label>
            <textarea
              value={situation}
              onChange={(e) => setSituation(e.target.value)}
              placeholder="Ex: Cheguei 2 horas atrasado no trabalho porque parei pra tomar café e esqueci da vida..."
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-4 text-white focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all resize-none h-32"
              required
            />
          </div>
          
          <button
            type="submit"
            disabled={isGenerating || !situation.trim()}
            className="self-end px-8 py-4 bg-gradient-to-r from-purple-500 to-blue-600 text-white font-bold rounded-xl hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_15px_rgba(168,85,247,0.4)]"
          >
            {isGenerating ? 'Criando mágica...' : 'Gerar Desculpa 🪄'}
          </button>
        </form>

        {excuse && (
          <div className="mt-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h3 className="text-sm font-semibold text-purple-400 mb-2 uppercase tracking-wider">A Desculpa Perfeita:</h3>
            <div className="p-6 bg-slate-900/50 border border-slate-700/50 rounded-2xl">
              <p className="text-xl text-white leading-relaxed font-medium">"{excuse}"</p>
            </div>
            <button 
              onClick={() => navigator.clipboard.writeText(excuse)}
              className="mt-4 text-sm text-slate-400 hover:text-white transition-colors flex items-center gap-2"
            >
              Copiar para área de transferência
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
