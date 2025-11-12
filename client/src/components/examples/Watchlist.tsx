import Watchlist from '../Watchlist';

const mockStocks = [
  { symbol: 'AAPL', name: 'Apple Inc.', price: 269.43, change: 0.96, changePercent: 0.36, volume: '41.31M' },
  { symbol: 'MSFT', name: 'Microsoft Corp.', price: 506.00, change: 9.18, changePercent: 1.85, volume: '26.1M' },
  { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 178.35, change: -2.45, changePercent: -1.35, volume: '18.2M' },
  { symbol: 'TSLA', name: 'Tesla Inc.', price: 242.84, change: 5.12, changePercent: 2.15, volume: '95.3M' },
  { symbol: 'NVDA', name: 'NVIDIA Corp.', price: 487.23, change: -3.21, changePercent: -0.65, volume: '45.7M' },
];

const mockForex = [
  { symbol: 'EURUSD', name: 'Euro / US Dollar', price: 1.1565, change: 0.0009, changePercent: 0.07, volume: '53.56K' },
  { symbol: 'GBPUSD', name: 'British Pound / US Dollar', price: 1.3129, change: -0.0044, changePercent: -0.33, volume: '123.28K' },
  { symbol: 'USDJPY', name: 'US Dollar / Japanese Yen', price: 149.52, change: 0.32, changePercent: 0.21, volume: '87.4K' },
];

const mockCrypto = [
  { symbol: 'BTCUSD', name: 'Bitcoin', price: 105015.10, change: -987.65, changePercent: -0.93, volume: '24.5B' },
  { symbol: 'ETHUSD', name: 'Ethereum', price: 3557.22, change: -10.41, changePercent: -0.29, volume: '12.3B' },
  { symbol: 'SOLUSD', name: 'Solana', price: 245.67, change: 12.34, changePercent: 5.29, volume: '3.2B' },
];

export default function WatchlistExample() {
  return (
    <Watchlist
      stocks={mockStocks}
      forex={mockForex}
      crypto={mockCrypto}
      onSymbolClick={(symbol) => console.log('Symbol clicked:', symbol)}
    />
  );
}
