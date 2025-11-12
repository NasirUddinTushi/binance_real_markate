import RightPanel from '../RightPanel';

const mockStocks = [
  { symbol: 'AAPL', name: 'Apple Inc.', price: 269.43, change: 0.96, changePercent: 0.36, volume: '41.31M' },
  { symbol: 'MSFT', name: 'Microsoft Corp.', price: 506.00, change: 9.18, changePercent: 1.85, volume: '26.1M' },
];

const mockNews = [
  { id: '1', headline: 'Market Update', source: 'TradingView', time: '2h ago' },
];

export default function RightPanelExample() {
  return (
    <div className="h-screen relative">
      <RightPanel
        stocks={mockStocks}
        forex={[]}
        crypto={[]}
        news={mockNews}
        onSymbolClick={(symbol) => console.log(symbol)}
      />
    </div>
  );
}
