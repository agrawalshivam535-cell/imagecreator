import React from 'react';
import { Gem, Sparkles } from 'lucide-react';

interface AnalysisLoadingProps {
  imageSrc: string;
}

export const AnalysisLoading: React.FC<AnalysisLoadingProps> = ({ imageSrc }) => {
  return (
    <div className="relative w-full h-full min-h-[500px] rounded-xl overflow-hidden border border-white/5 bg-dark-900 shadow-2xl">
      {/* Background Image with elegant vignette and blur */}
      <div className="absolute inset-0">
        <img src={imageSrc} alt="Analyzing" className="w-full h-full object-cover opacity-10 blur-sm scale-110" />
        <div className="absolute inset-0 bg-dark-950/80" />
      </div>
      
      {/* Decorative Rotating Rings */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="absolute w-[300px] h-[300px] border border-gold-500/10 rounded-full animate-spin-slow" />
        <div className="absolute w-[400px] h-[400px] border border-dashed border-white/5 rounded-full animate-[spin_20s_linear_infinite_reverse]" />
        <div className="absolute w-[200px] h-[200px] bg-gold-500/5 rounded-full blur-[60px] animate-pulse-gold" />
      </div>

      {/* Center Loader Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center z-10 p-6 text-center">
        <div className="relative mb-10 group">
          <div className="absolute inset-0 bg-gold-500/20 rounded-full blur-xl animate-pulse"></div>
          
          <div className="relative w-24 h-24 bg-dark-900 border border-gold-500/30 rounded-full flex items-center justify-center shadow-[0_0_40px_rgba(198,156,80,0.2)] animate-float">
            <Gem className="w-10 h-10 text-gold-500" />
            <div className="absolute top-0 right-0 p-1">
               <Sparkles className="w-4 h-4 text-white animate-pulse" />
            </div>
          </div>
        </div>

        <h3 className="text-3xl font-serif text-white tracking-widest mb-6">
          DECODING <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-300 to-gold-500">AESTHETICS</span>
        </h3>

        <div className="flex flex-col gap-4 items-center w-full max-w-md">
          <div className="w-full h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent"></div>
          
          <div className="flex flex-col gap-3 text-[10px] text-gray-500 font-mono uppercase tracking-[0.2em]">
            <span className="animate-fade-in [animation-delay:200ms] flex items-center gap-2">
              <span className="w-1 h-1 bg-gold-500 rounded-full"></span> Extracting Geometric Signatures
            </span>
            <span className="animate-fade-in [animation-delay:800ms] flex items-center gap-2">
              <span className="w-1 h-1 bg-gold-500 rounded-full"></span> Mapping Stylistic Lineage
            </span>
            <span className="animate-fade-in [animation-delay:1400ms] flex items-center gap-2">
              <span className="w-1 h-1 bg-gold-500 rounded-full"></span> Synthesizing Creative Matrix
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};