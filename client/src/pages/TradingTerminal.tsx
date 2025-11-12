import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import TopBar from '@/components/TopBar';
import ToolSidebar from '@/components/ToolSidebar';
import TradingChart from '@/components/TradingChart';
import PricePanel from '@/components/PricePanel';
import RightPanel from '@/components/RightPanel';
import TimeRangeSelector from '@/components/TimeRangeSelector';
import { fetchQuote, fetchCandles, fetchNews, fetchBatchQuotes } from '@/lib/api';
import type { CandleData } from '@shared/schema';

export default function TradingTerminal() {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [chartType, setChartType] = useState<'candlestick' | 'line' | 'area'>('candlestick');
  const [selectedSymbol, setSelectedSymbol] = useState('AAPL');
  const [selectedTimeframe, setSelectedTimeframe] = useState('1h');
  const [selectedRange, setSelectedRange] = useState('1M');

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Fetch current symbol quote
  const { data: quote, isLoading: quoteLoading } = useQuery({
    queryKey: ['/api/quote', selectedSymbol],
    queryFn: () => fetchQuote(selectedSymbol),
    refetchInterval: 15000, // Refresh every 15 seconds
  });

  // Fetch chart data
  const { data: chartData, isLoading: chartLoading } = useQuery({
    queryKey: ['/api/candles', selectedSymbol, selectedTimeframe, selectedRange],
    queryFn: () => fetchCandles(selectedSymbol, selectedTimeframe, selectedRange),
    refetchInterval: 60000, // Refresh every minute
  });

  // Fetch watchlist data (stocks only - forex and crypto not supported by free tier)
  const { data: stockQuotes } = useQuery({
    queryKey: ['/api/quotes/stocks'],
    queryFn: () => fetchBatchQuotes(['AAPL', 'MSFT', 'GOOGL', 'TSLA', 'NVDA']),
    refetchInterval: 15000,
  });

  const { data: forexQuotes } = useQuery({
    queryKey: ['/api/quotes/forex'],
    queryFn: () => fetchBatchQuotes(['OANDA:EUR_USD', 'OANDA:GBP_USD', 'OANDA:USD_JPY']),
    refetchInterval: 15000,
  });

  const { data: cryptoQuotes } = useQuery({
    queryKey: ['/api/quotes/crypto'],
    queryFn: () => fetchBatchQuotes(['BINANCE:BTCUSDT', 'BINANCE:ETHUSDT', 'BINANCE:SOLUSDT']),
    refetchInterval: 15000,
  });

  // Fetch news
  const { data: news } = useQuery({
    queryKey: ['/api/news'],
    queryFn: fetchNews,
    refetchInterval: 300000, // Refresh every 5 minutes
  });

  // Process watchlist data
  const stocks = stockQuotes?.map(q => ({
    symbol: q.symbol,
    name: q.name,
    price: q.price,
    change: q.change,
    changePercent: q.changePercent,
    volume: q.volume.toString(),
  })) || [];

  const forex = forexQuotes?.map(q => ({
    symbol: q.symbol.replace('OANDA:', '').replace('_', ''),
    name: q.name,
    price: q.price,
    change: q.change,
    changePercent: q.changePercent,
    volume: '0',
  })) || [];

  const crypto = cryptoQuotes?.map(q => ({
    symbol: q.symbol.replace('BINANCE:', '').replace('USDT', 'USD'),
    name: q.name,
    price: q.price,
    change: q.change,
    changePercent: q.changePercent,
    volume: '0',
  })) || [];

  const displayChartData: CandleData[] = chartData || [];
  const latestData = displayChartData[displayChartData.length - 1];
  const previousData = displayChartData[displayChartData.length - 2];

  // Use quote data if available, otherwise use chart data
  const currentPrice = quote?.price || latestData?.close || 0;
  const priceChange = quote?.change || (latestData && previousData ? latestData.close - previousData.close : 0);
  const priceChangePercent = quote?.changePercent || (latestData && previousData ? ((latestData.close - previousData.close) / previousData.close) * 100 : 0);

  if (quoteLoading || chartLoading || !displayChartData.length) {
    return (
      <div className="h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="text-lg font-semibold mb-2">Loading market data...</div>
          <div className="text-sm text-muted-foreground">Connecting to Finnhub API</div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col bg-background">
      <TopBar
        onTimeframeChange={setSelectedTimeframe}
        onChartTypeChange={setChartType}
        onThemeToggle={() => setIsDarkMode(!isDarkMode)}
        onSymbolChange={setSelectedSymbol}
        isDarkMode={isDarkMode}
        currentSymbol={selectedSymbol}
        selectedTimeframe={selectedTimeframe}
      />

      <div className="flex-1 flex overflow-hidden relative">
        <ToolSidebar />

        <div className="flex-1 flex flex-col p-3 gap-3 overflow-hidden">
          <PricePanel
            open={quote?.open || latestData?.open || 0}
            high={quote?.high || latestData?.high || 0}
            low={quote?.low || latestData?.low || 0}
            close={currentPrice}
            volume={quote?.volume?.toString() || '0'}
            change={priceChange}
            changePercent={priceChangePercent}
          />

          <div className="flex-1 flex flex-col min-h-0">
            <TradingChart
              symbol={selectedSymbol}
              data={displayChartData}
              chartType={chartType}
            />
            <TimeRangeSelector onRangeChange={setSelectedRange} selectedRange={selectedRange} />
          </div>
        </div>

        <RightPanel
          stocks={stocks}
          forex={forex}
          crypto={crypto}
          news={news || []}
          onSymbolClick={setSelectedSymbol}
        />
      </div>
    </div>
  );
}
