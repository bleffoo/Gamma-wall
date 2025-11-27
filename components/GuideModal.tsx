import React from 'react';
import { X, TrendingUp, TrendingDown, Zap, Shield, ArrowUpFromLine, ArrowDownFromLine, Activity, AlertTriangle } from 'lucide-react';

interface GuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GuideModal: React.FC<GuideModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        {/* Backdrop */}
        <div 
            className="absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity" 
            onClick={onClose}
        />
        
        {/* Modal Content */}
        <div className="relative bg-[#0b101b] border border-gray-800 rounded-2xl w-full max-w-2xl max-h-[85vh] overflow-y-auto shadow-2xl shadow-black/80 animate-in fade-in zoom-in duration-200">
            <div className="sticky top-0 bg-[#0b101b]/95 backdrop-blur-md border-b border-gray-800 p-6 flex justify-between items-center z-10">
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                    <Activity className="text-cyan-400 w-5 h-5" />
                    Signal Guide
                </h2>
                <button onClick={onClose} className="p-2 hover:bg-gray-800 rounded-lg transition-colors text-gray-400 hover:text-white">
                    <X className="w-5 h-5" />
                </button>
            </div>
            
            <div className="p-6 space-y-8">

                {/* Signals Section - NEW */}
                <section>
                    <h3 className="text-sm uppercase tracking-widest font-bold text-cyan-200 mb-4 border-l-2 border-cyan-500 pl-3">Live Signals</h3>
                    <div className="grid gap-4 md:grid-cols-2">
                         <div className="bg-emerald-950/20 border border-emerald-500/40 p-4 rounded-xl relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-2 h-2 m-2 rounded-full bg-emerald-500 animate-pulse"></div>
                            <div className="flex items-center gap-2 text-emerald-400 font-bold mb-2 text-sm uppercase">
                                <Zap className="w-4 h-4 fill-emerald-400" /> Strong Long
                            </div>
                            <p className="text-xs text-gray-400 leading-relaxed">
                                <span className="text-emerald-200 block mb-1">Condition Met:</span>
                                Bullish Sentiment + Positive Total GEX + Price above Max Pain. Dealers are likely supporting the price higher.
                            </p>
                        </div>
                        <div className="bg-red-950/20 border border-red-500/40 p-4 rounded-xl relative overflow-hidden">
                             <div className="absolute top-0 right-0 w-2 h-2 m-2 rounded-full bg-red-500 animate-pulse"></div>
                            <div className="flex items-center gap-2 text-red-400 font-bold mb-2 text-sm uppercase">
                                <AlertTriangle className="w-4 h-4 fill-red-400" /> Strong Short
                            </div>
                            <p className="text-xs text-gray-400 leading-relaxed">
                                <span className="text-red-200 block mb-1">Condition Met:</span>
                                Bearish Sentiment + Negative Total GEX + Price below Max Pain. Volatility is accelerating downwards.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Sentiment Section */}
                <section>
                    <h3 className="text-sm uppercase tracking-widest font-bold text-cyan-200 mb-4 border-l-2 border-cyan-500 pl-3">Market Sentiment</h3>
                    <div className="grid gap-4 md:grid-cols-2">
                        <div className="bg-emerald-950/20 border border-emerald-900/30 p-4 rounded-xl">
                            <div className="flex items-center gap-2 text-emerald-400 font-bold mb-2 text-sm">
                                <TrendingUp className="w-4 h-4" /> Bullish
                            </div>
                            <p className="text-xs text-gray-400 leading-relaxed">
                                Positive gamma environment. Dealers are likely hedging by buying dips, creating stability and upward drift.
                            </p>
                        </div>
                        <div className="bg-red-950/20 border border-red-900/30 p-4 rounded-xl">
                            <div className="flex items-center gap-2 text-red-400 font-bold mb-2 text-sm">
                                <TrendingDown className="w-4 h-4" /> Bearish
                            </div>
                            <p className="text-xs text-gray-400 leading-relaxed">
                                Negative gamma or heavy resistance. Dealers may be hedging by selling into weakness, accelerating downward moves.
                            </p>
                        </div>
                        <div className="bg-orange-950/20 border border-orange-900/30 p-4 rounded-xl md:col-span-2">
                            <div className="flex items-center gap-2 text-orange-400 font-bold mb-2 text-sm">
                                <Zap className="w-4 h-4" /> High Volatility
                            </div>
                            <p className="text-xs text-gray-400 leading-relaxed">
                                Significant <strong>Negative GEX</strong>. Dealers are "Short Gamma", meaning they trade <em>with</em> the trend (selling drops, buying rallies), expanding the daily range violently.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Key Levels Section */}
                <section>
                    <h3 className="text-sm uppercase tracking-widest font-bold text-cyan-200 mb-4 border-l-2 border-cyan-500 pl-3">Structure Levels</h3>
                    <div className="space-y-4">
                        <div className="flex gap-4 p-3 rounded-lg hover:bg-gray-900/30 transition">
                            <div className="bg-gray-800/50 p-2.5 rounded-lg h-fit">
                                <Shield className="w-5 h-5 text-purple-400" />
                            </div>
                            <div>
                                <h4 className="font-bold text-gray-200 text-sm">Total GEX (Gamma Exposure)</h4>
                                <p className="text-xs text-gray-400 mt-1">
                                    <span className="text-emerald-400 font-medium">Positive (+)</span>: Dealers dampen volatility (mean reversion). <br/>
                                    <span className="text-red-400 font-medium">Negative (-)</span>: Dealers amplify volatility (acceleration).
                                </p>
                            </div>
                        </div>

                         <div className="flex gap-4 p-3 rounded-lg hover:bg-gray-900/30 transition">
                            <div className="bg-gray-800/50 p-2.5 rounded-lg h-fit">
                                <ArrowUpFromLine className="w-5 h-5 text-red-400" />
                            </div>
                            <div>
                                <h4 className="font-bold text-gray-200 text-sm">Call Wall (Resistance)</h4>
                                <p className="text-xs text-gray-400 mt-1">
                                    Strike with largest Call OI. Acts as a "magnet" or ceiling. Prices often struggle to break above this level until expiration.
                                </p>
                            </div>
                        </div>

                         <div className="flex gap-4 p-3 rounded-lg hover:bg-gray-900/30 transition">
                            <div className="bg-gray-800/50 p-2.5 rounded-lg h-fit">
                                <ArrowDownFromLine className="w-5 h-5 text-emerald-400" />
                            </div>
                            <div>
                                <h4 className="font-bold text-gray-200 text-sm">Put Wall (Support)</h4>
                                <p className="text-xs text-gray-400 mt-1">
                                    Strike with largest Put OI. Acts as a floor. Major support level where dealers are likely to buy to hedge.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
            
            <div className="p-6 border-t border-gray-800 bg-[#0b101b] rounded-b-2xl">
                <button onClick={onClose} className="w-full py-3 bg-gray-800 hover:bg-gray-700 text-white rounded-xl font-medium transition-colors text-sm">
                    Close Guide
                </button>
            </div>
        </div>
    </div>
  );
};