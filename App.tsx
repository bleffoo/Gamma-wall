import React, { useEffect, useState } from 'react';
import { RefreshCw, TrendingUp, BookOpen, Home, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { AnalysisResult } from './types';
import { fetchWallData } from './services/api';
import { TickerCard } from './components/TickerCard';
import { GuideModal } from './components/GuideModal';

function App() {
  const [data, setData] = useState<AnalysisResult[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [showGuide, setShowGuide] = useState<boolean>(false);

  const loadData = async () => {
    setLoading(true);
    setError(null);
    try {
      const results = await fetchWallData();
      setData(results);
    } catch (err) {
      console.error(err);
      setError("Impossibile caricare i dati di mercato.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Check if ANY ticker is in simulation mode
  const isSimulationMode = data.some(item => item.isSimulation);

  return (
    <div className="min-h-screen bg-[#030712] text-gray-100 font-sans selection:bg-cyan-900 selection:text-white pb-20">
        
      {/* Decorative Background Elements */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] bg-purple-900/10 rounded-full blur-[120px]"></div>
          <div className="absolute top-[20%] right-[0%] w-[40%] h-[40%] bg-cyan-900/10 rounded-full blur-[100px]"></div>
      </div>

      <header className="sticky top-0 z-50 backdrop-blur-md bg-[#030712]/80 border-b border-gray-800/60 shadow-lg shadow-black/20">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-br from-cyan-600 to-purple-600 rounded-lg shadow-lg shadow-cyan-900/20">
                <TrendingUp className="w-5 h-5 md:w-6 md:h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-100 via-white to-purple-200 tracking-tight">
                WallAnalyst AI
              </h1>
              <p className="text-gray-400 text-[10px] font-mono tracking-widest uppercase hidden md:block">Gamma Exposure & Options Flow</p>
            </div>
          </div>
          
          <div className="flex gap-2 md:gap-3">
             <a 
                href="https://algotrend.it" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-gray-800/50 hover:bg-blue-900/20 hover:text-blue-200 border border-gray-700 hover:border-blue-700/50 px-3 py-2 rounded-lg transition-all duration-300 group text-sm font-medium"
            >
                <Home className="w-4 h-4 text-blue-400 group-hover:scale-110 transition-transform" />
                <span className="hidden md:inline">Home</span>
            </a>

            <button 
                onClick={() => setShowGuide(true)}
                className="flex items-center gap-2 bg-gray-800/50 hover:bg-purple-900/20 hover:text-purple-200 border border-gray-700 hover:border-purple-700/50 px-3 py-2 rounded-lg transition-all duration-300 group text-sm font-medium"
            >
                <BookOpen className="w-4 h-4 text-purple-400 group-hover:scale-110 transition-transform" />
                <span className="hidden md:inline">Guida</span>
            </button>

            <button 
                onClick={loadData} 
                disabled={loading} 
                className="flex items-center gap-2 bg-gray-800/50 hover:bg-cyan-900/20 hover:text-cyan-200 border border-gray-700 hover:border-cyan-700/50 px-3 py-2 rounded-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed group text-sm font-medium active:scale-95"
            >
                <RefreshCw className={`w-4 h-4 text-cyan-500 group-hover:text-cyan-400 transition-transform ${loading ? 'animate-spin' : 'group-hover:rotate-180'}`} />
                <span className="hidden md:inline">{loading ? 'Scanning...' : 'Aggiorna'}</span>
            </button>
          </div>
        </div>
      </header>
      
      {/* SIMULATION / INCOMPLETE WARNING BANNER */}
      {!loading && isSimulationMode && (
          <div className="w-full bg-amber-500/10 border-b border-amber-500/20 text-amber-200 py-3 px-4 flex items-center justify-center gap-3 backdrop-blur-sm relative z-40 animate-in slide-in-from-top-2 duration-300">
              <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0" />
              <span className="font-medium text-sm text-center">
                  <strong>Attenzione: Aggiornamento non completato.</strong> Alcuni dati potrebbero essere simulati o in cache a causa di limitazioni API.
              </span>
          </div>
      )}

      {!loading && !isSimulationMode && data.length > 0 && (
         <div className="w-full bg-emerald-500/5 border-b border-emerald-500/10 text-emerald-300 py-1.5 px-4 flex items-center justify-center gap-2 backdrop-blur-sm relative z-40">
            <CheckCircle2 className="w-3 h-3" />
            <span className="text-xs font-mono uppercase tracking-widest">Live Market Data Active</span>
         </div>
      )}

      <main className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 py-8">
        {error && (
            <div className="mb-8 p-4 bg-red-950/30 border border-red-900/50 text-red-200 rounded-xl flex items-center justify-center">
                {error}
            </div>
        )}

        {/* Loading Skeletons */}
        {loading && data.length === 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                {[1, 2, 3, 4, 5, 6].map(i => (
                    <div key={i} className="h-96 bg-gray-900/30 rounded-xl border border-gray-800 animate-pulse"></div>
                ))}
            </div>
        )}

        {/* Data Grid */}
        {!loading && data.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-8">
            {data.map((item) => (
                <TickerCard key={item.ticker} item={item} />
            ))}
            </div>
        )}
        
        {/* Empty State */}
        {!loading && !error && data.length === 0 && (
            <div className="text-center mt-20 p-10 border border-dashed border-gray-800 rounded-2xl bg-gray-900/20">
                <p className="text-gray-500 mb-4">Nessun dato disponibile.</p>
                <button onClick={loadData} className="text-cyan-500 hover:text-cyan-400 underline">Riprova</button>
            </div>
        )}
      </main>

      <GuideModal isOpen={showGuide} onClose={() => setShowGuide(false)} />
    </div>
  );
}

export default App;