import type { StockQuote, CandleData, NewsItem, SymbolSearchResult } from "@shared/schema";

const API_BASE = '/api';

export async function fetchQuote(symbol: string): Promise<StockQuote> {
  const response = await fetch(`${API_BASE}/quote/${symbol}`);
  if (!response.ok) {
    throw new Error('Failed to fetch quote');
  }
  return response.json();
}

export async function fetchCandles(
  symbol: string,
  timeframe: string,
  range: string
): Promise<CandleData[]> {
  const response = await fetch(
    `${API_BASE}/candles/${symbol}?timeframe=${timeframe}&range=${range}`
  );
  if (!response.ok) {
    throw new Error('Failed to fetch candles');
  }
  return response.json();
}

export async function searchSymbols(query: string): Promise<SymbolSearchResult[]> {
  const response = await fetch(`${API_BASE}/search?q=${encodeURIComponent(query)}`);
  if (!response.ok) {
    throw new Error('Failed to search symbols');
  }
  return response.json();
}

export async function fetchNews(): Promise<NewsItem[]> {
  const response = await fetch(`${API_BASE}/news`);
  if (!response.ok) {
    throw new Error('Failed to fetch news');
  }
  return response.json();
}

export async function fetchBatchQuotes(symbols: string[]): Promise<StockQuote[]> {
  const response = await fetch(`${API_BASE}/quotes`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ symbols }),
  });
  if (!response.ok) {
    throw new Error('Failed to fetch batch quotes');
  }
  return response.json();
}
