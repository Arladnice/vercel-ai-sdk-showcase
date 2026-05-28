import { tool } from 'ai';
import { z } from 'zod';

export const getWeather = tool({
  description: 'Get the current weather for a city. Use this when the user asks about weather.',
  parameters: z.object({
    city: z.string().describe('The city name to get weather for'),
    unit: z.enum(['celsius', 'fahrenheit']).default('celsius').describe('Temperature unit'),
  }),
  execute: async ({ city, unit }) => {
    // Mock data — in production this would call a real API
    const mockData: Record<string, { temp: number; condition: string; humidity: number; wind: number; icon: string }> = {
      'moscow': { temp: 12, condition: 'Partly Cloudy', humidity: 68, wind: 15, icon: '⛅' },
      'london': { temp: 8, condition: 'Rainy', humidity: 82, wind: 23, icon: '🌧️' },
      'tokyo': { temp: 22, condition: 'Sunny', humidity: 55, wind: 8, icon: '☀️' },
      'new york': { temp: 18, condition: 'Clear', humidity: 61, wind: 12, icon: '🌤️' },
      'paris': { temp: 15, condition: 'Cloudy', humidity: 72, wind: 18, icon: '🌥️' },
    };

    const key = city.toLowerCase();
    const data = mockData[key] || { temp: 20, condition: 'Sunny', humidity: 60, wind: 10, icon: '☀️' };
    const temp = unit === 'fahrenheit' ? Math.round(data.temp * 9 / 5 + 32) : data.temp;

    return {
      city,
      temperature: temp,
      unit,
      condition: data.condition,
      humidity: data.humidity,
      windSpeed: data.wind,
      icon: data.icon,
    };
  },
});

export const getStockPrice = tool({
  description: 'Get the current stock price for a company ticker symbol.',
  parameters: z.object({
    ticker: z.string().describe('Stock ticker symbol, e.g. AAPL, GOOGL, TSLA'),
  }),
  execute: async ({ ticker }) => {
    const mockStocks: Record<string, { price: number; change: number; changePercent: number; company: string }> = {
      'AAPL': { price: 189.42, change: 2.31, changePercent: 1.23, company: 'Apple Inc.' },
      'GOOGL': { price: 175.84, change: -1.12, changePercent: -0.63, company: 'Alphabet Inc.' },
      'TSLA': { price: 241.17, change: 8.45, changePercent: 3.63, company: 'Tesla Inc.' },
      'MSFT': { price: 415.26, change: 3.72, changePercent: 0.90, company: 'Microsoft Corp.' },
      'NVDA': { price: 875.39, change: 22.18, changePercent: 2.60, company: 'NVIDIA Corp.' },
      'AMZN': { price: 198.12, change: -0.87, changePercent: -0.44, company: 'Amazon.com Inc.' },
    };

    const symbol = ticker.toUpperCase();
    const data = mockStocks[symbol] || {
      price: Math.round(Math.random() * 500 + 50),
      change: parseFloat((Math.random() * 10 - 5).toFixed(2)),
      changePercent: parseFloat((Math.random() * 5 - 2.5).toFixed(2)),
      company: `${ticker} Corp.`,
    };

    return {
      ticker: symbol,
      company: data.company,
      price: data.price,
      change: data.change,
      changePercent: data.changePercent,
      currency: 'USD',
      timestamp: new Date().toISOString(),
    };
  },
});

export const createChart = tool({
  description: 'Create a bar chart or line chart with provided data points. Use when user asks to visualize data or show a comparison.',
  parameters: z.object({
    title: z.string().describe('Chart title'),
    type: z.enum(['bar', 'line']).describe('Chart type'),
    labels: z.array(z.string()).describe('Labels for each data point'),
    values: z.array(z.number()).describe('Numeric values for each data point'),
    unit: z.string().optional().describe('Unit suffix for values, e.g. "%" or "$"'),
  }),
  execute: async ({ title, type, labels, values, unit }) => {
    return { title, type, labels, values, unit: unit || '' };
  },
});

export const searchProducts = tool({
  description: 'Search for products in a catalog. Use when user asks about products, shopping, or recommendations.',
  parameters: z.object({
    query: z.string().describe('Search query'),
    category: z.enum(['electronics', 'books', 'clothing', 'food', 'any']).default('any'),
    maxResults: z.number().min(1).max(6).default(3),
  }),
  execute: async ({ query, category, maxResults }) => {
    const allProducts = [
      { id: '1', name: 'MacBook Pro 14"', price: 1999, category: 'electronics', rating: 4.8, emoji: '💻' },
      { id: '2', name: 'Sony WH-1000XM5', price: 349, category: 'electronics', rating: 4.7, emoji: '🎧' },
      { id: '3', name: 'iPad Pro 12.9"', price: 1099, category: 'electronics', rating: 4.6, emoji: '📱' },
      { id: '4', name: 'Clean Code by Robert Martin', price: 35, category: 'books', rating: 4.9, emoji: '📚' },
      { id: '5', name: 'The Pragmatic Programmer', price: 40, category: 'books', rating: 4.8, emoji: '📖' },
      { id: '6', name: 'Nike Air Max 270', price: 150, category: 'clothing', rating: 4.5, emoji: '👟' },
      { id: '7', name: 'Uniqlo Fleece Jacket', price: 60, category: 'clothing', rating: 4.6, emoji: '🧥' },
      { id: '8', name: 'Specialty Coffee Beans', price: 25, category: 'food', rating: 4.7, emoji: '☕' },
    ];

    const filtered = allProducts
      .filter(p => category === 'any' || p.category === category)
      .filter(p => p.name.toLowerCase().includes(query.toLowerCase()) || query.length < 3)
      .slice(0, maxResults);

    return { query, products: filtered, total: filtered.length };
  },
});
