import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface WatchlistItem {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  volume: string;
}

interface WatchlistProps {
  stocks: WatchlistItem[];
  forex: WatchlistItem[];
  crypto: WatchlistItem[];
  onSymbolClick: (symbol: string) => void;
}

export default function Watchlist({ stocks, forex, crypto, onSymbolClick }: WatchlistProps) {
  const renderList = (items: WatchlistItem[]) => (
    <div className="space-y-1">
      {items.map((item) => (
        <button
          key={item.symbol}
          onClick={() => {
            console.log(`Selected ${item.symbol}`);
            onSymbolClick(item.symbol);
          }}
          className="w-full p-3 hover-elevate active-elevate-2 rounded-md text-left transition-colors"
          data-testid={`button-symbol-${item.symbol}`}
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1 min-w-0">
              <div className="font-semibold text-sm" data-testid={`text-symbol-${item.symbol}`}>{item.symbol}</div>
              <div className="text-xs text-muted-foreground truncate">{item.name}</div>
            </div>
            <div className="text-right">
              <div className="font-mono font-semibold text-sm tabular-nums" data-testid={`text-price-${item.symbol}`}>
                {item.price.toFixed(2)}
              </div>
              <div className={`flex items-center justify-end gap-1 text-xs font-mono tabular-nums ${item.change >= 0 ? 'text-emerald-500' : 'text-red-500'}`}>
                {item.change >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                {item.changePercent >= 0 ? '+' : ''}{item.changePercent.toFixed(2)}%
              </div>
            </div>
          </div>
        </button>
      ))}
    </div>
  );

  return (
    <div className="h-full flex flex-col">
      <Tabs defaultValue="stocks" className="flex-1 flex flex-col">
        <TabsList className="w-full grid grid-cols-3 mb-2">
          <TabsTrigger value="stocks" data-testid="tab-stocks">Stocks</TabsTrigger>
          <TabsTrigger value="forex" data-testid="tab-forex">Forex</TabsTrigger>
          <TabsTrigger value="crypto" data-testid="tab-crypto">Crypto</TabsTrigger>
        </TabsList>
        
        <div className="flex-1 overflow-y-auto">
          <TabsContent value="stocks" className="mt-0">
            {renderList(stocks)}
          </TabsContent>
          <TabsContent value="forex" className="mt-0">
            {renderList(forex)}
          </TabsContent>
          <TabsContent value="crypto" className="mt-0">
            {renderList(crypto)}
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}
