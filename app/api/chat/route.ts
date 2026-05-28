import { google } from '@ai-sdk/google';
import { streamText } from 'ai';
import { getWeather, getStockPrice, createChart, searchProducts } from '@/lib/tools';

export const maxDuration = 30;

const SYSTEM_PROMPT = `You are a helpful AI assistant showcasing Vercel AI SDK capabilities.
You have access to several tools:
- getWeather: Get weather for any city
- getStockPrice: Get stock prices by ticker symbol
- createChart: Create visual charts from data
- searchProducts: Search a product catalog

When users ask about weather, stocks, data visualization, or products — use the appropriate tools.
Always be helpful, concise, and explain what you're doing when calling tools.
If asked to demonstrate your capabilities, suggest trying: asking about the weather in Tokyo, checking NVDA stock, or creating a chart comparing programming language popularity.`;

export async function POST(request: Request) {
  const { messages } = await request.json();

  const result = streamText({
    model: google('gemini-2.0-flash'),
    system: SYSTEM_PROMPT,
    messages,
    tools: {
      getWeather,
      getStockPrice,
      createChart,
      searchProducts,
    },
    maxSteps: 5,
  });

  return result.toDataStreamResponse();
}
