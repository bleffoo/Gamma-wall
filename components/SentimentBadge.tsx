import React from 'react';
import { BrainCircuit } from 'lucide-react';

interface SentimentBadgeProps {
  label: string;
  text: string;
}

const getSentimentStyles = (label: string) => {
  const l = label.toLowerCase();
  if (l.includes("bullish") || l.includes("stable")) {
    return "bg-emerald-950/40 border-emerald-800/50 text-emerald-200 shadow-[0_0_15px_rgba(16,185,129,0.1)]";
  }
  if (l.includes("bearish") || l.includes("weak")) {
    return "bg-red-950/40 border-red-800/50 text-red-200 shadow-[0_0_15px_rgba(239,68,68,0.1)]";
  }
  if (l.includes("volatility") || l.includes("chop")) {
    return "bg-orange-950/40 border-orange-800/50 text-orange-200 shadow-[0_0_15px_rgba(249,115,22,0.1)]";
  }
  return "bg-gray-800/50 border-gray-700 text-gray-300";
};

export const SentimentBadge: React.FC<SentimentBadgeProps> = ({ label, text }) => {
  const styles = getSentimentStyles(label);

  return (
    <div className={`mb-5 p-4 rounded-xl border backdrop-blur-sm ${styles} relative z-10 transition-all duration-300 hover:shadow-lg`}>
      <div className="flex items-center gap-2 font-bold mb-2">
        <BrainCircuit className="w-4 h-4" /> 
        <span className="uppercase text-xs tracking-wider font-mono">{label}</span>
      </div>
      <p className="text-sm opacity-90 leading-relaxed font-light">{text}</p>
    </div>
  );
};