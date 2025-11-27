import React from 'react';
import { 
  Activity, ArrowDown, ArrowUp, Target, Layers, Calculator, Zap, AlertTriangle
} from 'lucide-react';
import { AnalysisResult } from '../types';
import { SentimentBadge } from './SentimentBadge';
import { VisualChart } from './VisualChart';

interface TickerCardProps {
  item: AnalysisResult;
}

const fmtPrice = (val: number | null) => val ? `$${val.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : 'N/A';
const fmtNum = (val: number) => val.toLocaleString(undefined, { maximumFractionDigits: 0 });
const fmtGex = (val: number) => {
  const abs = Math.abs(val);
  const s = val >= 0 ? '+' : '-';
  return `${s}${abs >= 1e9 ? (abs/1e9).toFixed(2)+'B' : abs >= 1e6 ? (abs/1e6).toFixed(2)+'M' : fmtNum(abs)}`;
};

export const TickerCard: React.FC<TickerCardProps> = ({ item }) => {
  const isSignalLong = item.signal === 'LONG';
  const isSignalShort = item.signal === 'SHORT';

  return (
    <div className={`bg-[#0f111a] border rounded-xl p-5 shadow-2xl transition duration-500 relative overflow-hidden group flex flex-col ${isSignalLong ? 'border-emerald-500/50 shadow-[0_0_20px_rgba(16,185,129,0.2)]' : isSignalShort ? 'border-red-500/50 shadow-[0_0_20px_rgba(239,68,68,0.2)]' : 'border-gray-800 hover:border-cyan-700/50 hover:shadow-[0_0_30px_rgba(6,182,212,0.15)]'}`}>
      
      {/* Background Gradient Effect */}
      <div className={`absolute top-0 right-0 -mt-10 -mr-10 w-32 h-32 rounded-full blur-3xl transition duration-700 ${isSignalLong ? 'bg-emerald-500/10' : isSignalShort ? 'bg-red-500/10' : 'bg-cyan-500/5 group-hover:bg-cyan-500/10'}`}></div>

      {/* FLASHING SIGNAL BADGE */}
      {isSignalLong && (
        <div className="absolute top-0 right-0 left-0 h-1 bg-gradient-to-r from-transparent via-emerald-500 to-transparent animate-pulse z-20"></div>
      )}
      {isSignalShort && (
        <div className="absolute top-0 right-0 left-0 h-1 bg-gradient-to-r from-transparent via-red-500 to-transparent animate-pulse z-20"></div>
      )}

      {/* Header */}
      <div className="flex justify-between items-start mb-6 relative z-10">
        <div>
          <h2 className="text-xl font-bold text-white tracking-wide group-hover:text-cyan-200 transition flex items-center gap-2">
            {item.name}
            {isSignalLong && <span className="flex h-3 w-3 relative"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span><span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span></span>}
            {isSignalShort && <span className="flex h-3 w-3 relative"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span><span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span></span>}
          </h2>
          <div className="flex items-center gap-2 mt-1">
             <span className="text-xs font-mono text-cyan-500 bg-cyan-950/30 px-2 py-0.5 rounded border border-cyan-900/50">{item.ticker}</span>
             {item.original_ticker && (
                 <span className="text-[10px] text-gray-500 flex items-center gap-1 border border-gray-800 px-1.5 py-0.5 rounded">
                    <Calculator className="w-3 h-3" /> via {item.original_ticker}
                 </span>
             )}
          </div>
        </div>
        <div className="text-right">
          <div className="text-3xl font-bold text-white tracking-tighter tabular-nums">{fmtPrice(item.spot_price)}</div>
          <div className="text-[10px] text-gray-500 uppercase tracking-widest font-mono mt-1">Spot Price</div>
        </div>
      </div>

      {/* Signal Banner */}
      {isSignalLong && (
         <div className="mb-4 bg-emerald-900/30 border border-emerald-500/30 p-2 rounded flex items-center justify-center gap-2 animate-pulse">
            <Zap className="w-4 h-4 text-emerald-400 fill-emerald-400" />
            <span className="text-emerald-200 font-bold text-xs uppercase tracking-widest">Strong Long Signal</span>
         </div>
      )}
      {isSignalShort && (
         <div className="mb-4 bg-red-900/30 border border-red-500/30 p-2 rounded flex items-center justify-center gap-2 animate-pulse">
            <AlertTriangle className="w-4 h-4 text-red-400 fill-red-400" />
            <span className="text-red-200 font-bold text-xs uppercase tracking-widest">Strong Short Signal</span>
         </div>
      )}


      {/* AI Insight Box */}
      <SentimentBadge label={item.sentiment_label} text={item.analysis_text} />

      {/* Walls Grid */}
      <div className="grid grid-cols-2 gap-4 mb-2 relative z-10">
        <div className="bg-red-950/20 border border-red-500/10 p-4 rounded-lg hover:bg-red-950/30 transition">
          <div className="flex items-center gap-2 mb-2 text-red-400 text-[10px] font-bold uppercase tracking-wider">
            <ArrowUp className="w-3 h-3" /> Call Wall
          </div>
          <div className="text-lg font-bold text-red-100 tabular-nums">{item.call_wall ? fmtPrice(item.call_wall.strike) : "N/A"}</div>
          <div className="text-[10px] text-gray-500 mt-1 font-mono">OI: {item.call_wall ? fmtNum(item.call_wall.value) : "-"}</div>
        </div>
        <div className="bg-emerald-950/20 border border-emerald-500/10 p-4 rounded-lg hover:bg-emerald-950/30 transition">
          <div className="flex items-center gap-2 mb-2 text-emerald-400 text-[10px] font-bold uppercase tracking-wider">
            <ArrowDown className="w-3 h-3" /> Put Wall
          </div>
          <div className="text-lg font-bold text-emerald-100 tabular-nums">{item.put_wall ? fmtPrice(item.put_wall.strike) : "N/A"}</div>
          <div className="text-[10px] text-gray-500 mt-1 font-mono">OI: {item.put_wall ? fmtNum(item.put_wall.value) : "-"}</div>
        </div>
      </div>

      {/* Mini Visual Chart */}
      <div className="mb-6 relative z-10">
         <VisualChart callWall={item.call_wall} putWall={item.put_wall} />
      </div>

      {/* Metrics */}
      <div className="mt-auto space-y-3 bg-gray-900/30 rounded-lg p-4 border border-gray-800/50 relative z-10 backdrop-blur-md">
        <div className="flex justify-between items-center text-sm">
          <div className="flex items-center gap-2 text-gray-400 font-medium text-xs uppercase tracking-wide"><Activity className="w-3 h-3 text-purple-400" /> Total GEX</div>
          <span className={`font-mono font-bold text-sm ${item.total_gex >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>{fmtGex(item.total_gex)}</span>
        </div>
        <div className="w-full h-px bg-gray-800/50"></div>
        <div className="flex justify-between items-center text-sm">
          <div className="flex items-center gap-2 text-gray-400 font-medium text-xs uppercase tracking-wide"><Target className="w-3 h-3 text-orange-400" /> Max Pain</div>
          <span className="font-mono text-white text-sm">{fmtPrice(item.max_pain)}</span>
        </div>
        <div className="w-full h-px bg-gray-800/50"></div>
        <div className="flex justify-between items-center text-sm">
          <div className="flex items-center gap-2 text-gray-400 font-medium text-xs uppercase tracking-wide"><Layers className="w-3 h-3 text-blue-400" /> Zero Gamma</div>
          <span className="font-mono text-white text-sm">{fmtPrice(item.zero_gamma)}</span>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-4 pt-3 border-t border-gray-800/50 flex justify-between text-[10px] text-gray-600 font-mono relative z-10">
        <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 bg-gray-700 rounded-full"></span> {item.expirations_analyzed.length} EXPY ANALYZED</span>
        <span>{item.last_updated}</span>
      </div>
    </div>
  );
};