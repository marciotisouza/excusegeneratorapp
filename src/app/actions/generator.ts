'use server';

import { generateText } from 'ai';
import { openai } from '@ai-sdk/openai';
import { prisma } from '@/lib/prisma';
import { verifySession } from '@/lib/session';
import { revalidatePath } from 'next/cache';

export async function generateExcuse(situation: string) {
  const session = await verifySession();
  if (!session?.isAuth) {
    throw new Error('Não autorizado');
  }

  if (!process.env.OPENAI_API_KEY) {
    // Fallback if API key is not configured, just for testing
    const text = `Simulação de desculpa ativada por falta de chave de API. Situacão da desculpa para: ${situation}`;
    const excuse = await prisma.excuse.create({
      data: {
        userId: session.userId,
        situation,
        generatedText: text,
      },
    });
    revalidatePath('/dashboard/history');
    return excuse;
  }

  try {
    const { text } = await generateText({
      model: openai('gpt-4o-mini'),
      system: 'Você é um assistente criativo e humorado. Seu objetivo é criar desculpas incrivelmente boas, convincentes e ligeiramente inusitadas quando pedidas.',
      prompt: `Crie uma boa desculpa para a seguinte situação: ${situation}`,
    });

    const excuse = await prisma.excuse.create({
      data: {
        userId: session.userId,
        situation,
        generatedText: text,
      },
    });

    revalidatePath('/dashboard/history');
    return excuse;
  } catch (error) {
    console.error('API Error:', error);
    throw new Error('Falha ao gerar desculpa.');
  }
}

export async function getHistory() {
  const session = await verifySession();
  if (!session?.isAuth) {
    return [];
  }

  return prisma.excuse.findMany({
    where: { userId: session.userId },
    orderBy: { createdAt: 'desc' },
  });
}

export async function deleteExcuse(id: string) {
  const session = await verifySession();
  if (!session?.isAuth) {
    throw new Error('Não autorizado');
  }

  await prisma.excuse.deleteMany({
    where: { 
      id: id,
      userId: session.userId 
    }
  });

  revalidatePath('/dashboard/history');
}
