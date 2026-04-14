'use client';

import { useActionState, useState, useEffect } from 'react';
import { registerAction } from '@/app/actions/auth';
import Link from 'next/link';

function calculateStrength(password: string) {
  let score = 0;
  if (!password) return 0;
  if (password.length >= 8) score += 25;
  if (/[A-Z]/.test(password)) score += 25;
  if (/[a-z]/.test(password)) score += 25;
  if (/[0-9!@#\$%\^\&*\)\(+=._-]/.test(password)) score += 25;
  return score;
}

export default function RegisterPage() {
  const [state, formAction, isPending] = useActionState(registerAction, null);
  
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [strength, setStrength] = useState(0);
  const [clientError, setClientError] = useState('');

  useEffect(() => {
    setStrength(calculateStrength(password));
  }, [password]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    // Client-side validation to prevent unnecessary rounds to the server
    if (password !== confirmPassword) {
      e.preventDefault();
      setClientError('As senhas não coincidem.');
      return;
    }
    if (strength < 75) {
      e.preventDefault();
      setClientError('Sua senha é muito fraca. Use ao menos 8 letras maíusculas, minúsculas e números.');
      return;
    }
    setClientError('');
  };

  const errorMessage = clientError || state?.error;

  const getStrengthColor = () => {
    if (strength === 0) return 'bg-slate-700';
    if (strength <= 25) return 'bg-red-500';
    if (strength <= 50) return 'bg-orange-400';
    if (strength <= 75) return 'bg-yellow-400';
    return 'bg-green-500';
  };

  const getStrengthText = () => {
    if (strength === 0) return '';
    if (strength <= 25) return 'Muito Fraca';
    if (strength <= 50) return 'Fraca';
    if (strength <= 75) return 'Razoável';
    return 'Forte';
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md bg-white/5 border border-white/10 p-8 rounded-2xl shadow-xl backdrop-blur-sm mt-8 mb-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white">Criar Conta</h1>
          <p className="text-slate-400 mt-2">Comece a gerar desculpas perfeitas</p>
        </div>

        <form action={formAction} onSubmit={handleSubmit} className="space-y-6">
          {errorMessage && (
            <div className="p-3 bg-red-500/20 border border-red-500/50 rounded-lg text-red-200 text-sm text-center">
              {errorMessage}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1" htmlFor="name">Como podemos te chamar?</label>
            <input 
              id="name" 
              name="name" 
              type="text" 
              required
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
              placeholder="Seu Nome"
            />
          </div>
          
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
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
              placeholder="••••••••"
            />
            {/* Visual Feedback de Força de Senha */}
            {password.length > 0 && (
              <div className="mt-2">
                <div className="flex gap-1 h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                  <div className={`h-full transition-all duration-300 ${getStrengthColor()}`} style={{ width: `${(strength / 100) * 100}%` }}></div>
                </div>
                <p className={`text-xs mt-1 font-medium ${strength >= 100 ? 'text-green-400' : 'text-slate-400'}`}>
                  Força da senha: {getStrengthText()}
                </p>
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1" htmlFor="confirmPassword">Confirmar Senha</label>
            <input 
              id="confirmPassword" 
              name="confirmPassword" 
              type="password" 
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
              placeholder="Repita sua senha"
            />
          </div>

          <button 
            type="submit" 
            disabled={isPending}
            className="w-full bg-gradient-to-r from-purple-500 to-blue-600 text-white font-bold py-3 rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50"
          >
            {isPending ? 'Criando conta...' : 'Criar Conta Grátis'}
          </button>
        </form>

        <p className="mt-6 text-center text-slate-400 text-sm">
          Já possui conta? <Link href="/login" className="text-purple-400 hover:text-purple-300 transition-colors">Entrar</Link>
        </p>
      </div>
    </div>
  );
}
