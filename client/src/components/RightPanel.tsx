import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import Watchlist from './Watchlist';
import NewsFeed from './NewsFeed';

interface RightPanelProps {
  stocks: any[];
  forex: any[];
  crypto: any[];
  news: any[];
  onSymbolClick: (symbol: string) => void;
}

export default function RightPanel({ stocks, forex, crypto, news, onSymbolClick }: RightPanelProps) {
  const [isOpen, setIsOpen] = useState(true);
  const [activeTab, setActiveTab] = useState<'watchlist' | 'news'>('watchlist');

  return (
    <>
      {isOpen && (
        <div className="w-80 h-full border-l border-border bg-card flex flex-col">
          <div className="flex items-center justify-between p-3 border-b border-border">
            <div className="flex gap-2">
              <Button
                size="sm"
                variant={activeTab === 'watchlist' ? 'default' : 'ghost'}
                onClick={() => setActiveTab('watchlist')}
                data-testid="button-tab-watchlist"
              >
                Watchlist
              </Button>
              <Button
                size="sm"
                variant={activeTab === 'news' ? 'default' : 'ghost'}
                onClick={() => setActiveTab('news')}
                data-testid="button-tab-news"
              >
                News
              </Button>
            </div>
            <Button
              size="icon"
              variant="ghost"
              onClick={() => setIsOpen(false)}
              className="w-7 h-7"
              data-testid="button-close-panel"
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>

          <div className="flex-1 overflow-hidden">
            {activeTab === 'watchlist' ? (
              <div className="h-full p-3">
                <Watchlist
                  stocks={stocks}
                  forex={forex}
                  crypto={crypto}
                  onSymbolClick={onSymbolClick}
                />
              </div>
            ) : (
              <div className="h-full p-3">
                <NewsFeed news={news} />
              </div>
            )}
          </div>
        </div>
      )}

      {!isOpen && (
        <Button
          size="icon"
          variant="ghost"
          onClick={() => setIsOpen(true)}
          className="absolute right-4 top-20 w-8 h-8 z-10"
          data-testid="button-open-panel"
        >
          <ChevronLeft className="w-4 h-4" />
        </Button>
      )}
    </>
  );
}
