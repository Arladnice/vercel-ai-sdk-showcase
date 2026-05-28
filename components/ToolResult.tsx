'use client';

import dynamic from 'next/dynamic';

const WeatherCard = dynamic(() => import('./WeatherCard'));
const StockCard = dynamic(() => import('./StockCard'));
const ChartCard = dynamic(() => import('./ChartCard'));
const ProductGrid = dynamic(() => import('./ProductGrid'));

interface ToolResultProps {
  toolName: string;
  result: unknown;
  state: 'partial-call' | 'call' | 'result';
}

export default function ToolResult({ toolName, result, state }: ToolResultProps) {
  if (state !== 'result') {
    return (
      <div className="tool-loading">
        <span className="tool-loading-dot" />
        <span className="tool-loading-dot" />
        <span className="tool-loading-dot" />
        <span className="tool-loading-name">Running {toolName}...</span>
      </div>
    );
  }

  if (toolName === 'getWeather') {
    return <WeatherCard data={result as Parameters<typeof WeatherCard>[0]['data']} />;
  }
  if (toolName === 'getStockPrice') {
    return <StockCard data={result as Parameters<typeof StockCard>[0]['data']} />;
  }
  if (toolName === 'createChart') {
    return <ChartCard data={result as Parameters<typeof ChartCard>[0]['data']} />;
  }
  if (toolName === 'searchProducts') {
    return <ProductGrid data={result as Parameters<typeof ProductGrid>[0]['data']} />;
  }

  return (
    <pre className="tool-raw">
      {JSON.stringify(result, null, 2)}
    </pre>
  );
}
