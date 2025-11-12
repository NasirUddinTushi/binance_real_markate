# Stock Trading Terminal Design Guidelines

## Design Approach
**Reference-Based: TradingView Terminal** - Professional financial trading interface prioritizing data density, real-time visualization, and rapid interaction. This is a utility-focused application where efficiency and information clarity are paramount.

## Layout Architecture

**Primary Structure: Dashboard Layout**
- Fixed top navigation bar (h-14) with symbol search, timeframe selectors, chart type controls
- Left sidebar watchlist panel (w-64 lg:w-80) - collapsible on mobile
- Main chart area (flex-1) with full-height canvas
- Bottom data panel (h-48) for OHLC, volume, and change metrics
- Optional right sidebar (w-72) for news feed - toggle on/off

**Spacing System**
Use Tailwind units: 1, 2, 3, 4, 6, 8, 12, 16 for consistent rhythm
- Component padding: p-3 to p-4
- Section gaps: gap-2 to gap-4
- Panel margins: m-0 (panels are edge-to-edge)
- Grid spacing: gap-2 for tight data tables

## Typography

**Font Stack**
- Primary: Inter (via Google Fonts) - excellent for data readability
- Monospace: JetBrains Mono - for price/numeric displays

**Type Scale**
- Price/Numbers (large): text-2xl font-semibold (tabular-nums)
- Headers: text-sm font-medium uppercase tracking-wide
- Data labels: text-xs font-medium
- Body/News: text-sm
- Small metadata: text-xs opacity-70

## Component Library

**Navigation Bar**
- Symbol search with autocomplete dropdown
- Timeframe pills (1m, 5m, 15m, 1h, 4h, 1d, 1w)
- Chart type selector (Candlestick, Line, Area, Bar icons)
- Indicators button with dropdown menu
- Theme toggle (Dark/Light)
- Horizontal layout with items-center justify-between

**Watchlist Sidebar**
- Tabbed sections: Stocks, Forex, Crypto
- List items with: Symbol (bold), Name (truncated), Price, Change% (with arrow)
- Compact rows (h-12) with hover highlight
- Add symbol button at top
- Scrollable list with max-height

**Chart Canvas**
- Full-bleed chart area with minimal chrome
- Overlay: Price crosshair, tooltips on hover
- Y-axis labels (right-aligned, fixed width)
- X-axis time labels (bottom, auto-scaled)
- Grid lines (subtle, low opacity)
- Technical indicator overlays (RSI below chart, MA on chart)

**Price Data Panel**
- Horizontal layout with equal-width segments
- Segments: Open, High, Low, Close, Volume, Change
- Label above, value below (large monospace)
- Visual separators between segments
- Green/red coloring for positive/negative changes

**News Feed (Right Sidebar)**
- Compact card layout (p-3)
- Timestamp (text-xs)
- Headline (text-sm font-medium, line-clamp-2)
- Source badge
- Scroll container with max 10 items visible

**Chart Controls**
- Time range selector: Button group (1d, 5d, 1m, 3m, 6m, 1y, 5y, All)
- Drawing tools: Trendline, Horizontal line, Rectangle icons
- Zoom controls: +/- buttons
- Fullscreen toggle
- Reset view button

**Modal/Dropdown Patterns**
- Indicators menu: Checklist of available indicators with search
- Symbol search: Autocomplete with categorized results
- Settings panel: Sliding drawer from right

## Data Visualization

**Chart Styling**
- Candlestick: Green (up), Red (down), 1px wick lines
- Line chart: Smooth curves with gradient fill below
- Volume bars: Bottom of chart, opacity-based on relative volume
- Grid: Subtle horizontal/vertical lines (opacity-10)

**Color Coding**
- Positive/Gain: Green (#10b981 or similar)
- Negative/Loss: Red (#ef4444 or similar)
- Neutral/Unchanged: Gray
- Use consistently across price changes, charts, and indicators

## Interactions

**Minimal Animations**
- Chart transitions: 200ms ease for timeframe changes
- Hover states: Immediate (0ms) background changes
- Dropdown/modal: 150ms slide/fade
- Live data updates: Smooth value transitions (300ms)
- No scroll-based animations

**Responsive Behavior**
- Desktop (lg+): Full three-panel layout
- Tablet (md): Collapsible sidebars, main chart priority
- Mobile: Stack layout, bottom sheet for watchlist, chart controls as overlay

## Professional Polish

**Trust Elements**
- Real-time badge indicator (pulsing dot) when market open
- Data timestamp display
- Volume bars with every price point
- Precise decimal formatting (2-4 decimals based on asset)

**Accessibility**
- Keyboard navigation for all controls (Tab, Arrow keys)
- Screen reader labels for chart data points
- High contrast mode support
- Focus indicators on interactive elements

**Performance Considerations**
- Virtualized watchlist for 100+ symbols
- Chart canvas rendering (avoid heavy DOM)
- Debounced search inputs
- Lazy load news feed items

## Images
No hero images needed - this is a functional dashboard. All visuals are data-driven (charts, graphs, indicators).