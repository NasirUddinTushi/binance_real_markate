import { Button } from '@/components/ui/button';
import { useState } from 'react';

interface TimeRangeSelectorProps {
  onRangeChange: (range: string) => void;
  selectedRange: string;
}

export default function TimeRangeSelector({ onRangeChange, selectedRange }: TimeRangeSelectorProps) {
  const ranges = ['1D', '5D', '1M', '3M', '6M', '1Y', '5Y', 'All'];

  const handleRangeClick = (range: string) => {
    onRangeChange(range);
    console.log(`Time range changed to ${range}`);
  };

  return (
    <div className="flex items-center gap-1 p-2 border-t border-border bg-card">
      <span className="text-xs text-muted-foreground mr-2">Range:</span>
      {ranges.map((range) => (
        <Button
          key={range}
          size="sm"
          variant={selectedRange === range ? 'default' : 'ghost'}
          onClick={() => handleRangeClick(range)}
          className="h-7 px-3 text-xs"
          data-testid={`button-range-${range}`}
        >
          {range}
        </Button>
      ))}
    </div>
  );
}
