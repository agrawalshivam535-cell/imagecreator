import React from 'react';
import { AnalysisResult } from '../types';
import { Diamond, Layers, Tag, Scissors, History, Sparkles, Activity } from 'lucide-react';

interface AnalysisViewProps {
  analysis: AnalysisResult;
}

export const AnalysisView: React.FC<AnalysisViewProps> = ({ analysis }) => {
  return (
    <div className="relative overflow-hidden bg-dark-900 border border-white/5 p-8 lg:p-12 space-y-12 animate-fade-in">
      {/* Subtle top highlight line */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold-500/30 to-transparent"></div>

      {/* Header Section */}
      <div className="relative space-y-6 text-center lg:text-left">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-gold-500/20 bg-gold-500/5 text-gold-400 mb-2">
          <Activity className="w-3 h-3" />
          <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Asset Intelligence</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-serif text-white leading-tight tracking-wide">{analysis.title}</h2>
        <p className="text-gray-400 font-light text-base md:text-lg leading-relaxed max-w-3xl mx-auto lg:mx-0">
          {analysis.description}
        </p>
      </div>

      {/* Spec Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5 border border-white/5">
        
        {/* Composition Cell */}
        <div className="bg-dark-900 p-8 space-y-4 hover:bg-white/[0.02] transition-colors group">
          <div className="flex items-center gap-3 text-gold-500/60 group-hover:text-gold-400 transition-colors">
            <Layers className="w-4 h-4" />
            <h3 className="text-xs font-bold uppercase tracking-[0.2em]">Materiality</h3>
          </div>
          <div className="space-y-3">
             {analysis.materials.map((m, i) => (
                <div key={i} className="text-sm text-gray-300 font-light border-l border-white/10 pl-3">
                   {m}
                </div>
             ))}
             {analysis.metalPlating && (
                <div className="text-sm text-gold-200 font-light border-l border-gold-500/30 pl-3">
                   {analysis.metalPlating} finish
                </div>
             )}
          </div>
        </div>

        {/* Gemstones Cell */}
        <div className="bg-dark-900 p-8 space-y-4 hover:bg-white/[0.02] transition-colors group">
          <div className="flex items-center gap-3 text-gold-500/60 group-hover:text-gold-400 transition-colors">
            <Diamond className="w-4 h-4" />
            <h3 className="text-xs font-bold uppercase tracking-[0.2em]">Gemology</h3>
          </div>
          <div className="space-y-3">
             {analysis.gemstones && analysis.gemstones.length > 0 ? (
               analysis.gemstones.map((g, i) => (
                  <div key={i} className="text-sm text-gray-300 font-light border-l border-white/10 pl-3">
                    {g}
                  </div>
               ))
             ) : (
               <div className="text-sm text-gray-600 italic pl-3">None detected</div>
             )}
             {analysis.gemstoneCuts && analysis.gemstoneCuts.length > 0 && (
                <div className="pt-2 mt-2 border-t border-white/5">
                   <div className="flex items-center gap-2 text-xs text-gray-500 font-mono">
                     <Scissors className="w-3 h-3" />
                     {analysis.gemstoneCuts.join(' • ')}
                   </div>
                </div>
             )}
          </div>
        </div>

        {/* Aesthetics Cell */}
        <div className="bg-dark-900 p-8 space-y-4 hover:bg-white/[0.02] transition-colors group">
          <div className="flex items-center gap-3 text-gold-500/60 group-hover:text-gold-400 transition-colors">
            <Tag className="w-4 h-4" />
            <h3 className="text-xs font-bold uppercase tracking-[0.2em]">Aesthetics</h3>
          </div>
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {analysis.styleTags.map((t, i) => (
                <span key={i} className="text-xs text-gray-400 font-mono tracking-wide">
                  #{t}
                </span>
              ))}
            </div>
            {analysis.historicalInfluence && (
                <div className="flex items-center gap-3 pt-3 border-t border-white/5">
                   <History className="w-3 h-3 text-gold-500/50" />
                   <span className="text-xs text-gold-200 tracking-wider uppercase">
                     {analysis.historicalInfluence} Era
                   </span>
                </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};