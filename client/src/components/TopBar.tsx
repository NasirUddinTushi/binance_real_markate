import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Search, LineChart, CandlestickChart, AreaChart, Settings, Moon, Sun } from 'lucide-react';
import { searchSymbols } from '@/lib/api';

interface TopBarProps {
  onTimeframeChange: (timeframe: string) => void;
  onChartTypeChange: (type: 'candlestick' | 'line' | 'area') => void;
  onThemeToggle: () => void;
  onSymbolChange: (symbol: string) => void;
  isDarkMode: boolean;
  currentSymbol: string;
  selectedTimeframe: string;
}

export default function TopBar({ onTimeframeChange, onChartTypeChange, onThemeToggle, onSymbolChange, isDarkMode, currentSymbol, selectedTimeframe }: TopBarProps) {
  const [chartType, setChartType] = useState<'candlestick' | 'line' | 'area'>('candlestick');
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [indicators, setIndicators] = useState({
    ma: false,
    rsi: false,
    macd: false,
    bollinger: false,
  });

  const timeframes = ['1m', '5m', '15m', '1h', '4h', '1d', '1w', '1M'];

  // Debounced search
  const [debouncedQuery, setDebouncedQuery] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(searchQuery);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  const { data: searchResults } = useQuery({
    queryKey: ['/api/search', debouncedQuery],
    queryFn: () => searchSymbols(debouncedQuery),
    enabled: debouncedQuery.length >= 1,
  });

  const handleTimeframeClick = (tf: string) => {
    onTimeframeChange(tf);
    console.log(`Timeframe changed to ${tf}`);
  };

  const handleChartTypeClick = (type: 'candlestick' | 'line' | 'area') => {
    setChartType(type);
    onChartTypeChange(type);
    console.log(`Chart type changed to ${type}`);
  };

  return (
    <div className="h-14 border-b border-border bg-card px-4 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <Popover open={searchOpen} onOpenChange={setSearchOpen}>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              role="combobox"
              aria-expanded={searchOpen}
              className="w-64 justify-start"
              data-testid="button-symbol-search"
            >
              <Search className="mr-2 h-4 w-4 shrink-0" />
              {currentSymbol ? (
                <span className="font-semibold">{currentSymbol}</span>
              ) : (
                <span className="text-muted-foreground">Search symbols...</span>
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-64 p-0" align="start">
            <Command shouldFilter={false}>
              <CommandInput
                placeholder="Search symbols..."
                value={searchQuery}
                onValueChange={setSearchQuery}
              />
              <CommandList>
                <CommandEmpty>
                  {searchQuery.length < 1 ? 'Type to search...' : 'No symbols found.'}
                </CommandEmpty>
                <CommandGroup>
                  {searchResults?.map((result) => (
                    <CommandItem
                      key={result.symbol}
                      value={result.symbol}
                      onSelect={() => {
                        console.log('Selected symbol:', result.symbol);
                        onSymbolChange(result.symbol);
                        setSearchOpen(false);
                        setSearchQuery('');
                      }}
                    >
                      <div className="flex flex-col">
                        <div className="font-semibold">{result.symbol}</div>
                        <div className="text-xs text-muted-foreground truncate">
                          {result.name}
                        </div>
                      </div>
                    </CommandItem>
                  ))}
                </CommandGroup>
              </CommandList>
            </Command>
          </PopoverContent>
        </Popover>
      </div>

      <div className="flex items-center gap-2">
        <div className="flex items-center gap-1 border border-border rounded-md p-1">
          {timeframes.map((tf) => (
            <Button
              key={tf}
              size="sm"
              variant={selectedTimeframe === tf ? 'default' : 'ghost'}
              onClick={() => handleTimeframeClick(tf)}
              className="h-7 px-3 text-xs font-mono"
              data-testid={`button-timeframe-${tf}`}
            >
              {tf}
            </Button>
          ))}
        </div>

        <div className="flex items-center gap-1 border border-border rounded-md p-1">
          <Button
            size="icon"
            variant={chartType === 'candlestick' ? 'default' : 'ghost'}
            onClick={() => handleChartTypeClick('candlestick')}
            className="h-7 w-7"
            data-testid="button-chart-candlestick"
          >
            <CandlestickChart className="w-4 h-4" />
          </Button>
          <Button
            size="icon"
            variant={chartType === 'line' ? 'default' : 'ghost'}
            onClick={() => handleChartTypeClick('line')}
            className="h-7 w-7"
            data-testid="button-chart-line"
          >
            <LineChart className="w-4 h-4" />
          </Button>
          <Button
            size="icon"
            variant={chartType === 'area' ? 'default' : 'ghost'}
            onClick={() => handleChartTypeClick('area')}
            className="h-7 w-7"
            data-testid="button-chart-area"
          >
            <AreaChart className="w-4 h-4" />
          </Button>
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button size="sm" variant="ghost" data-testid="button-indicators">
              <Settings className="w-4 h-4 mr-2" />
              Indicators
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuCheckboxItem
              checked={indicators.ma}
              onCheckedChange={(checked) => {
                setIndicators({ ...indicators, ma: checked });
                console.log('MA indicator:', checked);
              }}
            >
              Moving Average
            </DropdownMenuCheckboxItem>
            <DropdownMenuCheckboxItem
              checked={indicators.rsi}
              onCheckedChange={(checked) => {
                setIndicators({ ...indicators, rsi: checked });
                console.log('RSI indicator:', checked);
              }}
            >
              RSI
            </DropdownMenuCheckboxItem>
            <DropdownMenuCheckboxItem
              checked={indicators.macd}
              onCheckedChange={(checked) => {
                setIndicators({ ...indicators, macd: checked });
                console.log('MACD indicator:', checked);
              }}
            >
              MACD
            </DropdownMenuCheckboxItem>
            <DropdownMenuCheckboxItem
              checked={indicators.bollinger}
              onCheckedChange={(checked) => {
                setIndicators({ ...indicators, bollinger: checked });
                console.log('Bollinger Bands:', checked);
              }}
            >
              Bollinger Bands
            </DropdownMenuCheckboxItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <Button
          size="icon"
          variant="ghost"
          onClick={() => {
            onThemeToggle();
            console.log('Theme toggled');
          }}
          data-testid="button-theme-toggle"
        >
          {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </Button>
      </div>
    </div>
  );
}
