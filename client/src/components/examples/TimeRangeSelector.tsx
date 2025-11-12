import { useState } from 'react';
import TimeRangeSelector from '../TimeRangeSelector';

export default function TimeRangeSelectorExample() {
  const [range, setRange] = useState('1M');
  return <TimeRangeSelector onRangeChange={setRange} selectedRange={range} />;
}
