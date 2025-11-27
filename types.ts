export interface WallData {
  strike: number;
  value: number; // Open Interest or Volume
  type: 'Call' | 'Put';
}

export interface AnalysisResult {
  ticker: string; // The displayed ticker (e.g., SPX)
  original_ticker?: string; // The source ETF (e.g., SPY)
  name: string;
  spot_price: number;
  call_wall: WallData | null;
  put_wall: WallData | null;
  max_pain: number;
  zero_gamma: number | null;
  total_gex: number;
  expirations_analyzed: string[];
  last_updated: string;
  sentiment_label: string;
  analysis_text: string;
  signal: 'LONG' | 'SHORT' | 'NEUTRAL'; // New field for actionable signals
  isSimulation?: boolean; // Indicates if data is mocked
}

export enum SentimentType {
  BULLISH = 'Bullish',
  BEARISH = 'Bearish',
  NEUTRAL = 'Neutral',
  HIGH_VOLATILITY = 'High Volatility',
  STABLE = 'Stable',
  WEAK = 'Weak',
}