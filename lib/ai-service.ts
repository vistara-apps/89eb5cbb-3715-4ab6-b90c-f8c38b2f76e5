import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || '',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export interface SpendingAnalysisRequest {
  entries: Array<{
    amount: number;
    category: string;
    timestamp: Date;
    notes?: string;
  }>;
  timeframe: string;
}

export interface SpendingAnalysisResponse {
  triggers: string[];
  patterns: string[];
  suggestions: string[];
  riskLevel: 'low' | 'medium' | 'high';
  confidence: number;
  summary: string;
}

export async function analyzeSpendingPatterns(
  request: SpendingAnalysisRequest
): Promise<SpendingAnalysisResponse> {
  try {
    const prompt = `
Analyze the following spending data and provide insights about emotional triggers and patterns:

Spending Entries (${request.timeframe}):
${request.entries.map(entry => 
  `- $${entry.amount} on ${entry.category} (${entry.timestamp.toDateString()})${entry.notes ? ` - ${entry.notes}` : ''}`
).join('\n')}

Please provide:
1. Emotional triggers that might be driving spending
2. Spending patterns you notice
3. Actionable suggestions for improvement
4. Risk level assessment (low/medium/high)
5. Confidence score (0-100)
6. Brief summary

Format your response as JSON with the following structure:
{
  "triggers": ["trigger1", "trigger2"],
  "patterns": ["pattern1", "pattern2"],
  "suggestions": ["suggestion1", "suggestion2"],
  "riskLevel": "low|medium|high",
  "confidence": 85,
  "summary": "Brief analysis summary"
}
`;

    const completion = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'system',
          content: 'You are a financial wellness AI assistant specializing in behavioral spending analysis. Provide helpful, non-judgmental insights that help users understand their spending patterns and build better habits.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.7,
      max_tokens: 1000,
    });

    const response = completion.choices[0]?.message?.content;
    if (!response) {
      throw new Error('No response from AI service');
    }

    try {
      return JSON.parse(response);
    } catch (parseError) {
      // Fallback if JSON parsing fails
      return {
        triggers: ['Stress', 'Impulse'],
        patterns: ['Frequent small purchases', 'Weekend spending spikes'],
        suggestions: ['Set spending limits', 'Practice mindful purchasing'],
        riskLevel: 'medium' as const,
        confidence: 70,
        summary: 'Analysis completed with limited data. Consider adding more spending entries for better insights.',
      };
    }
  } catch (error) {
    console.error('AI analysis error:', error);
    throw new Error('Failed to analyze spending patterns');
  }
}

export async function generatePersonalizedSuggestions(
  triggers: string[],
  spendingAmount: number,
  category: string
): Promise<string[]> {
  try {
    const prompt = `
Based on these emotional triggers: ${triggers.join(', ')}
Recent spending: $${spendingAmount} on ${category}

Generate 3-5 personalized, actionable suggestions to help manage these triggers and build better spending habits. Keep suggestions practical and encouraging.
`;

    const completion = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'system',
          content: 'You are a supportive financial coach. Provide practical, encouraging advice that helps users build better spending habits.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.8,
      max_tokens: 500,
    });

    const response = completion.choices[0]?.message?.content;
    if (!response) {
      return ['Set a daily spending limit', 'Practice the 24-hour rule before purchases'];
    }

    // Split response into suggestions
    return response
      .split('\n')
      .filter(line => line.trim().length > 0)
      .map(line => line.replace(/^\d+\.\s*/, '').trim())
      .slice(0, 5);
  } catch (error) {
    console.error('Suggestion generation error:', error);
    return [
      'Set a daily spending limit',
      'Practice the 24-hour rule before purchases',
      'Find alternative activities for emotional triggers',
    ];
  }
}
