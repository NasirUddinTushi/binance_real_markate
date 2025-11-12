import TradingChart from '../TradingChart';

const mockData = Array.from({ length: 50 }, (_, i) => {
  const basePrice = 150 + Math.sin(i / 5) * 10;
  const open = basePrice + (Math.random() - 0.5) * 5;
  const close = basePrice + (Math.random() - 0.5) * 5;
  const high = Math.max(open, close) + Math.random() * 3;
  const low = Math.min(open, close) - Math.random() * 3;
  
  return {
    time: new Date(Date.now() - (50 - i) * 3600000).toISOString(),
    open,
    high,
    low,
    close,
    volume: Math.floor(Math.random() * 1000000) + 500000,
  };
});

export default function TradingChartExample() {
  return <TradingChart symbol="AAPL" data={mockData} chartType="candlestick" />;
}
