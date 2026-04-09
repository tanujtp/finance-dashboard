import { NextRequest, NextResponse } from 'next/server';
import { generateInsights } from '@/lib/ai/generate';
import { Transaction, CategorySpend } from '@/lib/types';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { transactions, categorySpends } = body as {
      transactions: Transaction[];
      categorySpends: CategorySpend[];
    };

    const insights = await generateInsights(transactions, categorySpends);

    return NextResponse.json({ insights });
  } catch (error) {
    console.error('Insights API error:', error);
    return NextResponse.json(
      {
        error: 'Failed to generate insights',
        insights: [
          {
            id: 'fallback_1',
            emoji: '💰',
            title: 'Your spending',
            summary: 'Review your recent transactions',
          },
        ],
      },
      { status: 200 } // Return 200 with fallback insights
    );
  }
}
