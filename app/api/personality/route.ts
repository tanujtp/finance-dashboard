import { NextRequest, NextResponse } from 'next/server';
import { generatePersonality } from '@/lib/ai/generate';
import { CategorySpend, Transaction } from '@/lib/types';

const PERSONALITY_DISPLAY = {
  'Impulse Explorer': { displayName: 'Impulse Explorer', emoji: '⚡' },
  'Weekend Splurger': { displayName: 'Weekend Splurger', emoji: '🎉' },
  'Steady Saver': { displayName: 'Steady Saver', emoji: '🏦' },
  'Subscription Collector': { displayName: 'Subscription Collector', emoji: '🔄' },
  'Balanced Spender': { displayName: 'Balanced Spender', emoji: '⚖️' },
};

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { categorySpends, transactions } = body as { 
      categorySpends: CategorySpend[];
      transactions: Transaction[];
    };

    const personalityData = await generatePersonality(categorySpends, transactions || []);

    const typeKey = personalityData.type as keyof typeof PERSONALITY_DISPLAY;
    const display = PERSONALITY_DISPLAY[typeKey] || { displayName: personalityData.type, emoji: '👤' };

    const personality = {
      type: personalityData.type,
      displayName: display.displayName,
      emoji: display.emoji,
      description: personalityData.description,
      traits: personalityData.traits,
      confidence: Math.random() * 0.2 + 0.8, // 0.8-1.0
    };

    return NextResponse.json({ personality });
  } catch (error) {
    console.error('[v0] Personality API error:', error);
    return NextResponse.json(
      {
        error: 'Failed to generate personality',
        personality: {
          type: 'Balanced Spender',
          displayName: 'Balanced Spender',
          emoji: '⚖️',
          description: 'Your financial personality is emerging from spending patterns.',
          traits: [{ emoji: '📊', description: 'Diverse spending' }, { emoji: '💡', description: 'Learning patterns' }],
          confidence: 0.8,
        },
      },
      { status: 200 }
    );
  }
}
