import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ExternalLink } from 'lucide-react';

interface NewsItem {
  id: string;
  headline: string;
  source: string;
  time: string;
  url?: string;
}

interface NewsFeedProps {
  news: NewsItem[];
}

export default function NewsFeed({ news }: NewsFeedProps) {
  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 overflow-y-auto space-y-3">
        {news.map((item) => (
          <button
            key={item.id}
            onClick={() => {
              console.log(`Opening news: ${item.headline}`);
              if (item.url) window.open(item.url, '_blank');
            }}
            className="w-full p-3 rounded-md hover-elevate active-elevate-2 text-left block"
            data-testid={`button-news-${item.id}`}
          >
            <div className="flex items-start justify-between gap-2 mb-2">
              <span className="text-xs text-muted-foreground" data-testid={`text-time-${item.id}`}>{item.time}</span>
              <Badge variant="secondary" className="text-xs">
                {item.source}
              </Badge>
            </div>
            <p className="text-sm font-medium line-clamp-2 mb-1" data-testid={`text-headline-${item.id}`}>
              {item.headline}
            </p>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <ExternalLink className="w-3 h-3" />
              <span>Read more</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
