'use client';

import { useState } from 'react';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { deleteExcuse } from '@/app/actions/generator';
import { Copy, Trash2, CheckCircle2, AlertTriangle, X } from 'lucide-react';

interface Excuse {
  id: string;
  situation: string;
  generatedText: string;
  createdAt: Date;
}

export function HistoryTable({ initialHistory }: { initialHistory: Excuse[] }) {
  const [history, setHistory] = useState(initialHistory);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  
  // States for Modal and Toast
  const [itemToDelete, setItemToDelete] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleCopy = async (id: string, text: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
    showToast('Desculpa copiada para área de transferência!');
  };

  const confirmDeletion = async () => {
    if (!itemToDelete) return;
    const id = itemToDelete;
    
    setItemToDelete(null);
    setDeletingId(id);
    
    try {
      await deleteExcuse(id);
      setHistory(prev => prev.filter(item => item.id !== id));
      showToast('Desculpa excluída permanentemente.');
    } catch (error) {
      showToast('Erro ao excluir. Tente novamente.');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <>
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 animate-in slide-in-from-right-8 fade-in duration-300">
          <div className="bg-slate-800 text-white px-6 py-4 rounded-xl shadow-2xl border border-slate-700 flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 text-green-400" />
            <p className="font-medium text-sm">{toastMessage}</p>
          </div>
        </div>
      )}

      {/* Confirmation Modal */}
      {itemToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 w-full max-w-md shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3 text-red-400">
                <AlertTriangle className="w-6 h-6" />
                <h3 className="text-xl font-bold text-white">Excluir Desculpa?</h3>
              </div>
              <button 
                onClick={() => setItemToDelete(null)}
                className="text-slate-500 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <p className="text-slate-400 mb-8">
              Tem certeza de que deseja remover esta desculpa do seu arsenal? Esta ação é irreversível.
            </p>
            
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setItemToDelete(null)}
                className="px-5 py-2.5 rounded-lg bg-slate-800 text-white font-medium hover:bg-slate-700 transition-colors"
              >
                Cancelar
              </button>
              <button
                onClick={confirmDeletion}
                className="px-5 py-2.5 rounded-lg bg-red-600 text-white font-medium hover:bg-red-700 transition-colors shadow-[0_0_15px_rgba(220,38,38,0.4)]"
              >
                Sim, excluir
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Empty State */}
      {history.length === 0 ? (
        <div className="p-8 text-center bg-white/5 border border-white/10 rounded-2xl shadow-xl backdrop-blur-sm">
          <p className="text-slate-400">Nenhum registro encontrado. Gere mais desculpas!</p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-white/10 bg-white/5 shadow-xl backdrop-blur-sm">
          <table className="min-w-full text-left text-sm whitespace-nowrap">
            <thead className="uppercase tracking-wider border-b border-white/10 bg-slate-900/50 text-slate-400">
              <tr>
                <th scope="col" className="px-6 py-4 font-semibold">Data</th>
                <th scope="col" className="px-6 py-4 font-semibold w-1/3">Situação</th>
                <th scope="col" className="px-6 py-4 font-semibold w-full">Sua Desculpa</th>
                <th scope="col" className="px-6 py-4 font-semibold text-center">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {history.map((excuse) => (
                <tr key={excuse.id} className="hover:bg-white/5 transition-colors group">
                  <td className="px-6 py-4 text-slate-400">
                    {format(new Date(excuse.createdAt), "dd/MM/yyyy HH:mm", { locale: ptBR })}
                  </td>
                  <td className="px-6 py-4">
                    <span className="block max-w-xs truncate text-slate-300" title={excuse.situation}>
                      {excuse.situation}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <span className="inline-block max-w-md truncate text-white font-medium" title={excuse.generatedText}>
                        "{excuse.generatedText}"
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <div className="flex items-center justify-center gap-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => handleCopy(excuse.id, excuse.generatedText)}
                        className="p-2 rounded-lg bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors"
                        title="Copiar Desculpa"
                      >
                        {copiedId === excuse.id ? <CheckCircle2 className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                      </button>
                      <button
                        onClick={() => setItemToDelete(excuse.id)}
                        disabled={deletingId === excuse.id}
                        className="p-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors disabled:opacity-50"
                        title="Excluir"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
