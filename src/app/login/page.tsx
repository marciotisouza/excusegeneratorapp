'use client';

import { useActionState } from 'react';
import { loginAction } from '@/app/actions/auth';
import Link from 'next/link';

export default function LoginPage() {
  const [state, formAction, isPending] = useActionState(loginAction, null);

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md bg-white/5 border border-white/10 p-8 rounded-2xl shadow-xl backdrop-blur-sm">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white">Bem-vindo de volta</h1>
          <p className="text-slate-400 mt-2">Entre na sua conta para gerar desculpas</p>
        </div>

        <form action={formAction} className="space-y-6">
          {state?.error && (
            <div className="p-3 bg-red-500/20 border border-red-500/50 rounded-lg text-red-200 text-sm text-center">
              {state.error}
            </div>
          )}
          
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1" htmlFor="email">E-mail</label>
            <input 
              id="email" 
              name="email" 
              type="email" 
              required
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
              placeholder="seu@email.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1" htmlFor="password">Senha</label>
            <input 
              id="password" 
              name="password" 
              type="password" 
              required
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
              placeholder="••••••••"
            />
          </div>

          <button 
            type="submit" 
            disabled={isPending}
            className="w-full bg-gradient-to-r from-purple-500 to-blue-600 text-white font-bold py-3 rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50"
          >
            {isPending ? 'Entrando...' : 'Entrar na Conta'}
          </button>
        </form>

        <p className="mt-6 text-center text-slate-400 text-sm">
          Ainda não tem conta? <Link href="/register" className="text-purple-400 hover:text-purple-300 transition-colors">Cadastre-se</Link>
        </p>
      </div>
    </div>
  );
}
