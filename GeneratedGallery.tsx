import React from 'react';
import { GenerationTask, AspectRatio } from '../types';
import { Download, Maximize2, SplitSquareHorizontal, RefreshCw, Wand2, ShieldCheck, Layers } from 'lucide-react';
import { Button } from './ui/Button';

interface GeneratedGalleryProps {
  tasks: GenerationTask[];
  onCompare: (imageUrl: string) => void;
  onGenerateSingle: (task: GenerationTask) => void;
  onGenerateVariations: (task: GenerationTask) => void;
}

const getAspectRatioClass = (ratio: AspectRatio | undefined) => {
  switch (ratio) {
    case '1:1': return 'aspect-square';
    case '3:4': return 'aspect-[3/4]';
    case '4:3': return 'aspect-[4/3]';
    case '9:16': return 'aspect-[9/16]';
    case '16:9': return 'aspect-[16/9]';
    default: return 'aspect-square';
  }
};

export const GeneratedGallery: React.FC<GeneratedGalleryProps> = ({ tasks, onCompare, onGenerateSingle, onGenerateVariations }) => {
  if (tasks.length === 0) return null;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-20">
      {tasks.map((task, index) => {
        const aspectRatioClass = getAspectRatioClass(task.aspectRatio);

        // IDLE STATE
        if (task.status === 'IDLE') {
          return (
            <div key={task.id} 
                 className={`${aspectRatioClass} group relative w-full bg-dark-900 border border-white/5 hover:border-gold-500/30 transition-all duration-500 flex flex-col items-center justify-center p-8 text-center animate-fade-in-up`}
                 style={{ animationDelay: `${index * 100}ms` }}
            >
               {/* Decorative corner */}
               <div className="absolute top-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity">
                 <div className="w-2 h-2 bg-gold-500/50 rounded-full shadow-[0_0_10px_rgba(198,156,80,0.5)]"></div>
               </div>

               <div className="mb-6 p-5 rounded-full border border-white/5 bg-white/[0.02] group-hover:scale-110 transition-transform duration-500 group-hover:border-gold-500/20 group-hover:bg-gold-500/5">
                  <Wand2 className="w-6 h-6 text-gray-500 group-hover:text-gold-400 transition-colors" />
               </div>
               
               <h3 className="text-white font-serif text-base tracking-widest uppercase mb-3">{task.label}</h3>
               <p className="text-xs text-gray-500 leading-relaxed line-clamp-2 mb-6 max-w-[80%] font-light italic">
                 {task.prompt}
               </p>
               
               <Button 
                 variant="outline" 
                 onClick={() => onGenerateSingle(task)}
                 className="text-[10px] !px-6 !py-2"
               >
                 Initialize
               </Button>
            </div>
          );
        }

        // LOADING STATE
        if (task.status === 'LOADING') {
           return (
             <div key={task.id} className={`${aspectRatioClass} w-full bg-dark-900 relative overflow-hidden flex flex-col items-center justify-center border border-white/5`}>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-gold-500/10 via-transparent to-transparent animate-pulse-gold" />
                
                {/* Thin scanning line */}
                <div className="absolute inset-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold-500/50 to-transparent animate-[shimmer_2s_infinite]" style={{ top: '50%' }}></div>

                <div className="relative z-10 flex flex-col items-center gap-4">
                   <div className="w-12 h-12 border border-gold-500/20 border-t-gold-500 rounded-full animate-spin" />
                   <span className="text-gold-500/80 text-[10px] font-bold tracking-[0.3em] uppercase animate-pulse">Rendering</span>
                </div>
             </div>
           );
        }

        // ERROR STATE
        if (task.status === 'ERROR') {
          return (
            <div key={task.id} className={`${aspectRatioClass} w-full bg-red-950/10 border border-red-500/10 flex flex-col items-center justify-center p-6 text-center`}>
               <p className="text-red-400/60 text-xs tracking-widest uppercase mb-4">Generation Failed</p>
               <button 
                 onClick={() => onGenerateSingle(task)}
                 className="flex items-center gap-2 px-5 py-2 bg-red-500/10 hover:bg-red-500/20 rounded-full text-[10px] font-bold uppercase tracking-widest text-red-400 transition-colors border border-red-500/20"
               >
                 <RefreshCw className="w-3 h-3" /> Retry
               </button>
            </div>
          );
        }

        // SUCCESS STATE
        return (
          <div key={task.id} className={`group relative bg-dark-900 overflow-hidden shadow-2xl transition-all duration-700 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5)] ${aspectRatioClass} animate-fade-in`}>
            
            <img 
              src={task.imageUrl} 
              alt={task.label} 
              className="w-full h-full object-cover transition-transform duration-[1.5s] ease-in-out group-hover:scale-110"
            />
            
            {/* Dark Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            {/* Content Overlay */}
            <div className="absolute inset-0 flex flex-col justify-end p-8 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
              
              <div className="flex items-end justify-between mb-4">
                 <div>
                    <h3 className="text-white font-serif text-lg tracking-wide mb-1">{task.label}</h3>
                    <div className="h-[1px] w-12 bg-gold-500"></div>
                 </div>
                 {task.similarityScore && (
                    <div className="flex items-center gap-1.5 text-gold-400">
                      <ShieldCheck className="w-4 h-4" />
                      <span className="text-xs font-mono font-bold">{task.similarityScore}% Match</span>
                    </div>
                 )}
              </div>

              <div className="flex gap-3 pt-4 border-t border-white/10">
                <Button 
                  onClick={() => task.imageUrl && onCompare(task.imageUrl)}
                  className="flex-1 !py-2 !text-[10px]"
                >
                   Compare
                </Button>
                
                <div className="flex gap-2">
                   <button 
                     className="p-2.5 bg-white/5 border border-white/10 rounded-full text-white hover:bg-gold-500 hover:text-dark-950 hover:border-gold-500 transition-all"
                     onClick={() => window.open(task.imageUrl, '_blank')}
                     title="View Full"
                   >
                     <Maximize2 className="w-4 h-4" />
                   </button>
                   <a 
                     href={task.imageUrl} 
                     download={`luxegem-${task.id}.jpg`}
                     className="p-2.5 bg-white/5 border border-white/10 rounded-full text-white hover:bg-gold-500 hover:text-dark-950 hover:border-gold-500 transition-all"
                     title="Download"
                   >
                     <Download className="w-4 h-4" />
                   </a>
                </div>
              </div>

            </div>
          </div>
        );
      })}
    </div>
  );
};