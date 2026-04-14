import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center relative overflow-hidden">
      
      {/* Decorative background blob */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-purple-600/30 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-blue-600/30 blur-[100px] rounded-full pointer-events-none" />

      <main className="z-10 flex flex-col items-center max-w-3xl text-center px-4">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6">
          Nunca mais fique <br /> sem uma <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-500">Boa Desculpa.</span>
        </h1>
        
        <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl">
          Use Inteligência Artificial para gerar as desculpas mais criativas, engraçadas ou profissionais para qualquer situação.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <Link href="/register" className="px-8 py-4 bg-white text-slate-900 font-bold rounded-full hover:bg-slate-200 transition-all shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)] transform hover:-translate-y-1">
            Começar Grátis
          </Link>
          <Link href="/login" className="px-8 py-4 bg-slate-800 text-white font-bold rounded-full hover:bg-slate-700 transition-all border border-slate-700">
            Acessar Conta
          </Link>
        </div>

        <div className="mt-20 p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md">
          <p className="italic text-slate-400">"Meu cachorro comeu meu relatório... de internet."</p>
          <p className="text-sm font-semibold text-purple-400 mt-2">- Exemplo Gerado pelo nosso motor.</p>
        </div>
      </main>
    </div>
  );
}
