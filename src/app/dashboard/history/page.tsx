import { getHistory } from '@/app/actions/generator';
import { HistoryTable } from './HistoryTable';

export default async function HistoryPage() {
  const history = await getHistory();

  return (
    <div className="p-8 max-w-6xl mx-auto flex flex-col min-h-[calc(100vh-4rem)]">
      <div className="mb-10 text-center sm:text-left">
        <h1 className="text-3xl sm:text-4xl font-black text-white mb-2">Gerenciador de Desculpas</h1>
        <p className="text-slate-400 text-lg">Aqui fica seu arsenal. Copie rapidamente uma desculpa do passado ou elimine as que já perderam a validade.</p>
      </div>

      <div className="flex-1 w-full animate-in fade-in slide-in-from-bottom-4 duration-500">
        <HistoryTable initialHistory={history} />
      </div>
    </div>
  );
}
