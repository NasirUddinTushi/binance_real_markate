import { useState } from 'react';
import TopBar from '../TopBar';

export default function TopBarExample() {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [symbol, setSymbol] = useState('AAPL');
  const [timeframe, setTimeframe] = useState('1h');

  return (
    <TopBar
      onTimeframeChange={setTimeframe}
      onChartTypeChange={(type) => console.log('Chart type:', type)}
      onThemeToggle={() => setIsDarkMode(!isDarkMode)}
      onSymbolChange={setSymbol}
      isDarkMode={isDarkMode}
      currentSymbol={symbol}
      selectedTimeframe={timeframe}
    />
  );
}
