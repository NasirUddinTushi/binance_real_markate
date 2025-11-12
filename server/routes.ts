import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { finnhubService } from "./services/finnhub";

export async function registerRoutes(app: Express): Promise<Server> {
  // Stock quote endpoint
  app.get('/api/quote/:symbol', async (req, res) => {
    try {
      const { symbol } = req.params;
      const quote = await finnhubService.getQuote(symbol);
      res.json(quote);
    } catch (error) {
      console.error('Error fetching quote:', error);
      res.status(500).json({ error: 'Failed to fetch quote' });
    }
  });

  // Historical candles endpoint
  app.get('/api/candles/:symbol', async (req, res) => {
    try {
      const { symbol } = req.params;
      const { timeframe = '1h', range = '1M' } = req.query;
      
      const resolution = finnhubService.getResolutionFromTimeframe(timeframe as string);
      const { from, to } = finnhubService.getTimeRangeFromPeriod(range as string);
      
      const candles = await finnhubService.getCandles(symbol, resolution, from, to);
      res.json(candles);
    } catch (error) {
      console.error('Error fetching candles:', error);
      res.status(500).json({ error: 'Failed to fetch candles' });
    }
  });

  // Symbol search endpoint
  app.get('/api/search', async (req, res) => {
    try {
      const { q } = req.query;
      if (!q || typeof q !== 'string') {
        return res.status(400).json({ error: 'Query parameter required' });
      }
      
      const results = await finnhubService.searchSymbols(q);
      res.json(results);
    } catch (error) {
      console.error('Error searching symbols:', error);
      res.status(500).json({ error: 'Failed to search symbols' });
    }
  });

  // Market news endpoint
  app.get('/api/news', async (req, res) => {
    try {
      const { category = 'general' } = req.query;
      const news = await finnhubService.getMarketNews(category as string);
      res.json(news);
    } catch (error) {
      console.error('Error fetching news:', error);
      res.status(500).json({ error: 'Failed to fetch news' });
    }
  });

  // Watchlist symbols endpoint (batch quotes)
  app.post('/api/quotes', async (req, res) => {
    try {
      const { symbols } = req.body;
      if (!Array.isArray(symbols)) {
        return res.status(400).json({ error: 'Symbols array required' });
      }

      const quotes = await Promise.all(
        symbols.map(symbol => finnhubService.getQuote(symbol))
      );
      
      res.json(quotes);
    } catch (error) {
      console.error('Error fetching batch quotes:', error);
      res.status(500).json({ error: 'Failed to fetch quotes' });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
