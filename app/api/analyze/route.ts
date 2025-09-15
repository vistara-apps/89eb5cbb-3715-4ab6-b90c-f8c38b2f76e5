import { NextRequest, NextResponse } from 'next/server';
import { analyzeSpendingPatterns } from '@/lib/ai-service';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { entries, timeframe } = body;

    if (!entries || !Array.isArray(entries)) {
      return NextResponse.json(
        { error: 'Invalid spending entries provided' },
        { status: 400 }
      );
    }

    // Convert string dates back to Date objects
    const processedEntries = entries.map(entry => ({
      ...entry,
      timestamp: new Date(entry.timestamp),
    }));

    const analysis = await analyzeSpendingPatterns({
      entries: processedEntries,
      timeframe: timeframe || 'week',
    });

    return NextResponse.json(analysis);
  } catch (error) {
    console.error('Analysis API error:', error);
    return NextResponse.json(
      { error: 'Failed to analyze spending patterns' },
      { status: 500 }
    );
  }
}
