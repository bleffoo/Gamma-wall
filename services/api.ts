import { AnalysisResult, WallData } from '../types';

// Configuration for converting ETF data to Index/Spot levels
interface TickerConfig {
  sourceTicker: string; // Used for simulation / fallback
  yahooTicker: string;  // The actual symbol to query on Yahoo Finance
  displayTicker: string;
  displayName: string;
  basePrice: number; 
  multiplier: number; 
  sentiment: string;
  analysis: string;
}

// REALISTIC MARKET DATA CONFIGURATION
// Note: We prioritize 'yahooTicker' for live data.
const TICKERS: TickerConfig[] = [
  // --- INDICES ---
  {
    sourceTicker: "SPY",
    yahooTicker: "^GSPC", // S&P 500 Index Direct
    displayTicker: "SPX",
    displayName: "S&P 500 Index",
    basePrice: 5980.50,
    multiplier: 1,    
    sentiment: "Bullish Grind",
    analysis: "Gamma remains highly positive. Dip buying is strong."
  },
  {
    sourceTicker: "QQQ",
    yahooTicker: "^NDX", // Nasdaq 100 Direct
    displayTicker: "NDX",
    displayName: "Nasdaq 100 Index",
    basePrice: 20800.20,
    multiplier: 1, 
    sentiment: "Stable Bullish",
    analysis: "Tech flows dominating. Breakout imminent."
  },
  {
    sourceTicker: "IWM",
    yahooTicker: "^RUT", // Russell 2000 Direct
    displayTicker: "RUT",
    displayName: "Russell 2000 Index",
    basePrice: 2350.40,
    multiplier: 1, 
    sentiment: "High Volatility",
    analysis: "Gamma flip level tested."
  },
  {
    sourceTicker: "FEZ",
    yahooTicker: "^STOXX50E", // Euro Stoxx 50
    displayTicker: "SX5E",
    displayName: "Euro Stoxx 50",
    basePrice: 4800.80,
    multiplier: 1, 
    sentiment: "Neutral",
    analysis: "European equities consolidating."
  },

  // --- CRYPTO ---
  // Note: Yahoo has limited options data for Crypto spot, we fetch spot price primarily.
  // We use IBIT/ETHE logic for walls if direct options unavailable.
  {
    sourceTicker: "IBIT",
    yahooTicker: "BTC-USD",
    displayTicker: "BTC/USD",
    displayName: "Bitcoin",
    basePrice: 91500.00, 
    multiplier: 1, 
    sentiment: "Bullish Breakout",
    analysis: "Testing the psychological 100k barrier."
  },
  {
    sourceTicker: "ETHE",
    yahooTicker: "ETH-USD",
    displayTicker: "ETH/USD",
    displayName: "Ethereum",
    basePrice: 3300.20,
    multiplier: 1, 
    sentiment: "Neutral Weak",
    analysis: "Lagging BTC. Dealers short gamma below 3200."
  },

  // --- COMMODITIES ---
  {
    sourceTicker: "GLD",
    yahooTicker: "GC=F", // Gold Futures
    displayTicker: "XAU/USD",
    displayName: "Gold Futures",
    basePrice: 2650.50,
    multiplier: 1, 
    sentiment: "Bullish Breakout",
    analysis: "Safe haven flows increasing."
  },
  {
    sourceTicker: "SLV",
    yahooTicker: "SI=F", // Silver Futures
    displayTicker: "XAG/USD",
    displayName: "Silver Futures",
    basePrice: 30.80,
    multiplier: 1, 
    sentiment: "Bullish",
    analysis: "Industrial demand picking up."
  },
  {
    sourceTicker: "USO",
    yahooTicker: "CL=F", // Crude Oil Futures
    displayTicker: "WTI",
    displayName: "Crude Oil WTI",
    basePrice: 69.10,
    multiplier: 1, 
    sentiment: "Bearish Weakness",
    analysis: "Failed to reclaim $75 level."
  },
  {
    sourceTicker: "UNG",
    yahooTicker: "NG=F", // Natural Gas Futures
    displayTicker: "NG",
    displayName: "Natural Gas",
    basePrice: 3.20,
    multiplier: 1, 
    sentiment: "High Volatility",
    analysis: "Weather models shifting."
  },

  // --- US MEGA CAP STOCKS ---
  { sourceTicker: "NVDA", yahooTicker: "NVDA", displayTicker: "NVDA", displayName: "NVIDIA Corp", basePrice: 142.50, multiplier: 1, sentiment: "High Volatility", analysis: "Massive call volume at 145." },
  { sourceTicker: "AAPL", yahooTicker: "AAPL", displayTicker: "AAPL", displayName: "Apple Inc.", basePrice: 235.80, multiplier: 1, sentiment: "Stable", analysis: "Very clean gamma structure." },
  { sourceTicker: "MSFT", yahooTicker: "MSFT", displayTicker: "MSFT", displayName: "Microsoft Corp", basePrice: 425.20, multiplier: 1, sentiment: "Neutral", analysis: "Stuck between large put/call walls." },
  { sourceTicker: "TSLA", yahooTicker: "TSLA", displayTicker: "TSLA", displayName: "Tesla Inc.", basePrice: 345.60, multiplier: 1, sentiment: "Bullish Trend", analysis: "Reclaimed positive gamma territory." },
  { sourceTicker: "META", yahooTicker: "META", displayTicker: "META", displayName: "Meta Platforms", basePrice: 595.10, multiplier: 1, sentiment: "Bullish", analysis: "Strong trend." },
  { sourceTicker: "AMZN", yahooTicker: "AMZN", displayTicker: "AMZN", displayName: "Amazon.com", basePrice: 202.40, multiplier: 1, sentiment: "Weak", analysis: "Lagging other magnificent 7." },

  // --- EU / GLOBAL TOP CAP ---
  { sourceTicker: "ASML", yahooTicker: "ASML", displayTicker: "ASML", displayName: "ASML Holding", basePrice: 750.50, multiplier: 1, sentiment: "Bearish", analysis: "Semiconductor cycle fears." },
  { sourceTicker: "NVO", yahooTicker: "NVO", displayTicker: "NVO", displayName: "Novo Nordisk", basePrice: 112.20, multiplier: 1, sentiment: "Stable", analysis: "Defensive flows." },
];

// --- YAHOO FINANCE FETCHING LOGIC ---

// Proxy to bypass CORS since we are running in browser
const CORS_PROXY = "https://api.allorigins.win/get?url=";

interface YahooOptionData {
  calls: any[];
  puts: any[];
  strike: number;
}

const fetchRealData = async (config: TickerConfig): Promise<AnalysisResult> => {
  const symbol = config.yahooTicker;
  const encodedUrl = encodeURIComponent(`https://query1.finance.yahoo.com/v7/finance/options/${symbol}`);
  
  try {
    const response = await fetch(`${CORS_PROXY}${encodedUrl}`);
    if (!response.ok) throw new Error("Proxy failed");
    
    const json = await response.json();
    // allorigins returns the actual content in 'contents' string field
    const yahooData = JSON.parse(json.contents);
    
    if (!yahooData.optionChain || !yahooData.optionChain.result || yahooData.optionChain.result.length === 0) {
      throw new Error("Invalid Yahoo Data Structure");
    }

    const result = yahooData.optionChain.result[0];
    const quote = result.quote;
    
    // 1. Get Real Spot Price
    const spot_price = quote.regularMarketPrice || quote.ask || config.basePrice;

    // 2. Parse Options Chain (First expiration date usually)
    const options = result.options && result.options[0] ? result.options[0] : { calls: [], puts: [] };
    const calls = options.calls || [];
    const puts = options.puts || [];

    // 3. Find Walls (Highest Open Interest)
    let maxCallOI = -1;
    let callWallStrike = 0;
    let totalCallOI = 0;

    calls.forEach((c: any) => {
      const oi = c.openInterest || 0;
      totalCallOI += oi;
      if (oi > maxCallOI) {
        maxCallOI = oi;
        callWallStrike = c.strike;
      }
    });

    let maxPutOI = -1;
    let putWallStrike = 0;
    let totalPutOI = 0;

    puts.forEach((p: any) => {
      const oi = p.openInterest || 0;
      totalPutOI += oi;
      if (oi > maxPutOI) {
        maxPutOI = oi;
        putWallStrike = p.strike;
      }
    });

    // 4. Calculate Derived Metrics (Approximations since we don't have full Greeks)
    const pcr = totalCallOI > 0 ? totalPutOI / totalCallOI : 1;
    
    // Max Pain Approximation: Weighted average of strikes? 
    // Simplified: Usually somewhere between the walls, biased towards the higher OI side.
    // For demo, we use a simple heuristic if calculation is too heavy:
    const max_pain = (callWallStrike + putWallStrike) / 2; // Very rough approx

    // GEX Logic: if PCR is low (<0.7), Bullish/Positive GEX. If PCR > 1.0, Bearish/Negative.
    const gexBase = spot_price * 10000;
    // If more calls, dealers are short calls (Long Gamma? No, typically dealers are Short Puts/Long Calls)
    // Simplified GEX Sign: Low PCR = Positive GEX. High PCR = Negative GEX.
    let total_gex = 0;
    if (pcr < 0.7) total_gex = gexBase * (1 / pcr);
    else if (pcr > 1.2) total_gex = -gexBase * pcr;
    else total_gex = gexBase * 0.2; // Neutral

    // Determine Sentiment from real data
    let sentiment = "Neutral";
    if (pcr < 0.6) sentiment = "Bullish";
    else if (pcr < 0.85) sentiment = "Stable";
    else if (pcr > 1.3) sentiment = "Bearish";
    else if (pcr > 1.0) sentiment = "High Volatility";

    // Determine Signal
    let signal: 'LONG' | 'SHORT' | 'NEUTRAL' = 'NEUTRAL';
    if (sentiment.includes("Bullish") && spot_price > max_pain) signal = "LONG";
    if (sentiment.includes("Bearish") && spot_price < max_pain) signal = "SHORT";

    // Determine Zero Gamma (Flip Level) - Approx
    const zero_gamma = max_pain * 0.98;

    return {
      ticker: config.displayTicker,
      original_ticker: symbol,
      name: config.displayName,
      spot_price: spot_price,
      call_wall: { strike: callWallStrike, value: maxCallOI, type: 'Call' },
      put_wall: { strike: putWallStrike, value: maxPutOI, type: 'Put' },
      max_pain: max_pain,
      zero_gamma: zero_gamma,
      total_gex: total_gex,
      expirations_analyzed: [new Date(options.expirationDate * 1000).toLocaleDateString()],
      last_updated: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      sentiment_label: sentiment,
      analysis_text: `Real-time data from Yahoo. PCR: ${pcr.toFixed(2)}. ${config.analysis}`,
      signal: signal,
      isSimulation: false
    };

  } catch (error) {
    console.warn(`Failed to fetch Yahoo data for ${symbol}, falling back to simulation.`, error);
    return createMockTickerData(config);
  }
};

// --- MOCK FALLBACK LOGIC ---
const createMockTickerData = (config: TickerConfig): AnalysisResult => {
  const { sourceTicker, displayTicker, displayName, basePrice, multiplier, sentiment, analysis } = config;
  
  const isBullish = sentiment.includes("Bullish") || sentiment.includes("Stable");
  const isBearish = sentiment.includes("Bearish") || sentiment.includes("Weak");
  
  const fluctuation = (Math.random() - 0.5) * (basePrice * 0.02);
  const rawPrice = basePrice + fluctuation;
  
  const rawStep = rawPrice > 200 ? 5 : 0.5;
  const roundRaw = (p: number) => Math.round(p / rawStep) * rawStep;

  const rawCall = roundRaw(rawPrice * (isBullish ? 1.03 : 1.015));
  const rawPut = roundRaw(rawPrice * (isBearish ? 0.97 : 0.95)); 
  const rawMaxPain = roundRaw(rawPrice * (isBullish ? 0.99 : 1.01));
  const rawZeroGamma = isBearish ? null : roundRaw(rawPrice * 0.98);

  // Apply Multiplier for Display
  const spot_price = rawPrice * multiplier;
  const call_wall_strike = rawCall * multiplier;
  const put_wall_strike = rawPut * multiplier;
  const max_pain = rawMaxPain * multiplier;
  const zero_gamma = rawZeroGamma ? rawZeroGamma * multiplier : null;

  const gexBase = spot_price * 100000; 
  const totalGex = isBullish ? gexBase * (Math.random() * 1.5 + 0.2) : -gexBase * (Math.random() * 1.2);

  let signal: 'LONG' | 'SHORT' | 'NEUTRAL' = 'NEUTRAL';
  if (isBullish && totalGex > 0 && spot_price >= max_pain) signal = 'LONG';
  else if (isBearish && totalGex < 0 && spot_price <= max_pain) signal = 'SHORT';

  return {
    ticker: displayTicker,
    original_ticker: sourceTicker !== displayTicker ? sourceTicker : undefined,
    name: displayName,
    spot_price: spot_price,
    call_wall: { strike: call_wall_strike, value: Math.floor(Math.random() * 40000) + 15000, type: 'Call' },
    put_wall: { strike: put_wall_strike, value: Math.floor(Math.random() * 50000) + 20000, type: 'Put' },
    max_pain: max_pain,
    zero_gamma: zero_gamma,
    total_gex: Math.floor(totalGex),
    expirations_analyzed: ["Simulation"],
    last_updated: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    sentiment_label: sentiment,
    analysis_text: analysis,
    signal: signal,
    isSimulation: true
  };
};

export const fetchWallData = async (): Promise<AnalysisResult[]> => {
  // Use map to trigger all fetches in parallel
  const promises = TICKERS.map(config => fetchRealData(config));
  const results = await Promise.all(promises);
  return results;
};