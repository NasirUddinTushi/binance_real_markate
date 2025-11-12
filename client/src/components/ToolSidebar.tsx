import { Button } from '@/components/ui/button';
import {
  MousePointer2,
  TrendingUp,
  Minus,
  Square,
  Circle,
  Type,
  Pencil,
  Ruler,
  Triangle,
  Move,
  ZoomIn,
  Settings2,
  BarChart3,
  LineChart,
} from 'lucide-react';

export default function ToolSidebar() {
  const tools = [
    { icon: MousePointer2, label: 'Cursor', id: 'cursor' },
    { icon: TrendingUp, label: 'Trend Line', id: 'trendline' },
    { icon: Minus, label: 'Horizontal Line', id: 'horizontal' },
    { icon: Square, label: 'Rectangle', id: 'rectangle' },
    { icon: Circle, label: 'Circle', id: 'circle' },
    { icon: Triangle, label: 'Triangle', id: 'triangle' },
    { icon: Pencil, label: 'Drawing', id: 'draw' },
    { icon: Type, label: 'Text', id: 'text' },
    { icon: Ruler, label: 'Measure', id: 'measure' },
    { icon: Move, label: 'Move', id: 'move' },
    { icon: ZoomIn, label: 'Zoom', id: 'zoom' },
    { icon: BarChart3, label: 'Indicators', id: 'indicators' },
    { icon: Settings2, label: 'Settings', id: 'settings' },
  ];

  return (
    <div className="w-12 h-full bg-card border-r border-border flex flex-col items-center py-3 gap-1">
      {tools.map((tool) => (
        <Button
          key={tool.id}
          size="icon"
          variant="ghost"
          className="w-9 h-9 hover-elevate active-elevate-2"
          onClick={() => console.log(`Tool selected: ${tool.label}`)}
          title={tool.label}
          data-testid={`button-tool-${tool.id}`}
        >
          <tool.icon className="w-4 h-4" />
        </Button>
      ))}
    </div>
  );
}
