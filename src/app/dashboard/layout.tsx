import { logoutAction } from '@/app/actions/auth';
import Link from 'next/link';
import { verifySession } from '@/lib/session';
import { prisma } from '@/lib/prisma';

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await verifySession();
  const user = session?.userId ? await prisma.user.findUnique({ where: { id: session.userId } }) : null;

  return (
    <div className="flex h-screen bg-slate-950 text-white overflow-hidden">
      <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col">
        <div className="p-6">
          <h2 className="text-xl font-black bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-blue-500">
            Gerador.AI
          </h2>
        </div>
        <nav className="flex-1 px-4 space-y-2">
          <Link href="/dashboard" className="block px-4 py-3 rounded-lg hover:bg-slate-800 transition-colors font-medium text-slate-300 hover:text-white">
            Gerador
          </Link>
          <Link href="/dashboard/history" className="block px-4 py-3 rounded-lg hover:bg-slate-800 transition-colors font-medium text-slate-300 hover:text-white">
            Gerenciar Desculpas
          </Link>
        </nav>
        <div className="p-4 border-t border-slate-800">
          {user && (
            <div className="px-4 mb-4">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Logado como</p>
              <p className="text-sm font-medium text-slate-300 truncate" title={user.email}>{user.email}</p>
            </div>
          )}
          <form action={logoutAction}>
            <button type="submit" className="w-full text-left px-4 py-3 rounded-lg hover:bg-red-500/10 hover:text-red-400 transition-colors font-medium text-slate-400">
              Sair
            </button>
          </form>
        </div>
      </aside>
      <main className="flex-1 overflow-y-auto bg-slate-950">
        {children}
      </main>
    </div>
  );
}
