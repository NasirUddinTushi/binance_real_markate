import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface CandleData {
  time: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

interface TradingChartProps {
  symbol: string;
  data: CandleData[];
  chartType: 'candlestick' | 'line' | 'area';
}

export default function TradingChart({ symbol, data, chartType }: TradingChartProps) {
  const [hoveredCandle, setHoveredCandle] = useState<CandleData | null>(null);

  const maxPrice = Math.max(...data.map(d => d.high));
  const minPrice = Math.min(...data.map(d => d.low));
  const priceRange = maxPrice - minPrice;
  const maxVolume = Math.max(...data.map(d => d.volume));

  const getY = (price: number) => {
    return ((maxPrice - price) / priceRange) * 70;
  };

  const currentPrice = data[data.length - 1]?.close || 0;
  const previousPrice = data[data.length - 2]?.close || 0;
  const priceChange = currentPrice - previousPrice;
  const priceChangePercent = (priceChange / previousPrice) * 100;

  return (
    <Card className="flex-1 p-4 bg-card">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-2xl font-semibold font-mono" data-testid="text-symbol">{symbol}</h2>
          <div className="flex items-center gap-2 mt-1">
            <span className={`text-2xl font-semibold font-mono tabular-nums ${priceChange >= 0 ? 'text-emerald-500' : 'text-red-500'}`} data-testid="text-price">
              {currentPrice.toFixed(2)}
            </span>
            <span className={`flex items-center gap-1 text-sm ${priceChange >= 0 ? 'text-emerald-500' : 'text-red-500'}`} data-testid="text-change">
              {priceChange >= 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
              {priceChange >= 0 ? '+' : ''}{priceChange.toFixed(2)} ({priceChange >= 0 ? '+' : ''}{priceChangePercent.toFixed(2)}%)
            </span>
          </div>
        </div>
      </div>

      <div className="relative h-[500px] border border-border rounded-md bg-background/50">
        <svg width="100%" height="100%" className="overflow-visible">
          <g transform="translate(0, 40)">
            {data.map((candle, i) => {
              const x = (i / (data.length - 1)) * 95 + 2.5;
              const isGreen = candle.close >= candle.open;
              const bodyTop = getY(Math.max(candle.open, candle.close));
              const bodyBottom = getY(Math.min(candle.open, candle.close));
              const bodyHeight = Math.max(1, bodyBottom - bodyTop);

              if (chartType === 'candlestick') {
                return (
                  <g
                    key={i}
                    onMouseEnter={() => setHoveredCandle(candle)}
                    onMouseLeave={() => setHoveredCandle(null)}
                    className="cursor-crosshair"
                  >
                    <line
                      x1={`${x}%`}
                      x2={`${x}%`}
                      y1={`${getY(candle.high)}%`}
                      y2={`${getY(candle.low)}%`}
                      stroke={isGreen ? '#10b981' : '#ef4444'}
                      strokeWidth="1"
                    />
                    <rect
                      x={`${x - 0.3}%`}
                      y={`${bodyTop}%`}
                      width="0.6%"
                      height={`${bodyHeight}%`}
                      fill={isGreen ? '#10b981' : '#ef4444'}
                      opacity={hoveredCandle === candle ? 0.8 : 1}
                    />
                  </g>
                );
              } else if (chartType === 'line') {
                const nextCandle = data[i + 1];
                if (!nextCandle) return null;
                const nextX = ((i + 1) / (data.length - 1)) * 95 + 2.5;
                return (
                  <line
                    key={i}
                    x1={`${x}%`}
                    y1={`${getY(candle.close)}%`}
                    x2={`${nextX}%`}
                    y2={`${getY(nextCandle.close)}%`}
                    stroke="#3b82f6"
                    strokeWidth="2"
                    onMouseEnter={() => setHoveredCandle(candle)}
                  />
                );
              }
              return null;
            })}
          </g>

          <g transform="translate(0, 430)">
            {data.map((candle, i) => {
              const x = (i / (data.length - 1)) * 95 + 2.5;
              const volumeHeight = (candle.volume / maxVolume) * 15;
              const isGreen = candle.close >= candle.open;

              return (
                <rect
                  key={i}
                  x={`${x - 0.3}%`}
                  y={`${15 - volumeHeight}%`}
                  width="0.6%"
                  height={`${volumeHeight}%`}
                  fill={isGreen ? '#10b981' : '#ef4444'}
                  opacity="0.3"
                />
              );
            })}
          </g>
        </svg>

        {hoveredCandle && (
          <div className="absolute top-4 left-4 bg-popover border border-popover-border rounded-md p-3 text-xs font-mono shadow-lg">
            <div className="grid grid-cols-2 gap-x-4 gap-y-1">
              <span className="text-muted-foreground">O:</span>
              <span className="font-semibold">{hoveredCandle.open.toFixed(2)}</span>
              <span className="text-muted-foreground">H:</span>
              <span className="font-semibold">{hoveredCandle.high.toFixed(2)}</span>
              <span className="text-muted-foreground">L:</span>
              <span className="font-semibold">{hoveredCandle.low.toFixed(2)}</span>
              <span className="text-muted-foreground">C:</span>
              <span className="font-semibold">{hoveredCandle.close.toFixed(2)}</span>
              <span className="text-muted-foreground">Vol:</span>
              <span className="font-semibold">{(hoveredCandle.volume / 1000).toFixed(1)}K</span>
            </div>
          </div>
        )}
      </div>
    </Card>
  );
}
