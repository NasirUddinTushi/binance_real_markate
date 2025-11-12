import NewsFeed from '../NewsFeed';

const mockNews = [
  {
    id: '1',
    headline: 'CoreWeave Posts Revenue Beat but Stock Drops 8% on Data Center Troubles',
    source: 'TradingView',
    time: '2h ago',
  },
  {
    id: '2',
    headline: 'Key facts: SoftBank posts record profit; sells T-Mobile shares for $9.17B',
    source: 'TradingView',
    time: '3h ago',
  },
  {
    id: '3',
    headline: 'Sony raises profit forecast; shares up 5.5%; announces buyback',
    source: 'TradingView',
    time: '4h ago',
  },
  {
    id: '4',
    headline: 'Dow Jones Jumps 380 Points as Shutdown Worries Fade. Tech Stocks Lead.',
    source: 'TradingView',
    time: '5h ago',
  },
  {
    id: '5',
    headline: 'TSMC October revenue up 16.9%; Nvidia seeks wafer boost',
    source: 'TradingView',
    time: '6h ago',
  },
];

export default function NewsFeedExample() {
  return <NewsFeed news={mockNews} />;
}
