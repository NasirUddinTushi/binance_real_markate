import { Card } from '@/components/ui/card';

interface PricePanelProps {
  open: number;
  high: number;
  low: number;
  close: number;
  volume: string;
  change: number;
  changePercent: number;
}

export default function PricePanel({ open, high, low, close, volume, change, changePercent }: PricePanelProps) {
  return (
    <Card className="p-4 bg-card">
      <div className="grid grid-cols-6 gap-4">
        <div>
          <div className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Open</div>
          <div className="text-lg font-semibold font-mono tabular-nums" data-testid="text-open">{open.toFixed(2)}</div>
        </div>
        <div>
          <div className="text-xs text-muted-foreground uppercase tracking-wide mb-1">High</div>
          <div className="text-lg font-semibold font-mono tabular-nums text-emerald-500" data-testid="text-high">{high.toFixed(2)}</div>
        </div>
        <div>
          <div className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Low</div>
          <div className="text-lg font-semibold font-mono tabular-nums text-red-500" data-testid="text-low">{low.toFixed(2)}</div>
        </div>
        <div>
          <div className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Close</div>
          <div className="text-lg font-semibold font-mono tabular-nums" data-testid="text-close">{close.toFixed(2)}</div>
        </div>
        <div>
          <div className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Volume</div>
          <div className="text-lg font-semibold font-mono tabular-nums" data-testid="text-volume">{volume}</div>
        </div>
        <div>
          <div className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Change</div>
          <div className={`text-lg font-semibold font-mono tabular-nums ${change >= 0 ? 'text-emerald-500' : 'text-red-500'}`} data-testid="text-change-panel">
            {change >= 0 ? '+' : ''}{change.toFixed(2)} ({change >= 0 ? '+' : ''}{changePercent.toFixed(2)}%)
          </div>
        </div>
      </div>
    </Card>
  );
}
