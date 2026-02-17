import React, { useState, useEffect, useRef } from 'react';
import { X, GripVertical } from 'lucide-react';

interface ComparisonModalProps {
  originalImage: string;
  generatedImage: string;
  onClose: () => void;
}

export const ComparisonModal: React.FC<ComparisonModalProps> = ({ originalImage, generatedImage, onClose }) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isResizing, setIsResizing] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseDown = () => setIsResizing(true);
  const handleMouseUp = () => setIsResizing(false);

  const handleMouseMove = (e: MouseEvent | React.MouseEvent) => {
    if (!isResizing || !containerRef.current) return;
    const { left, width } = containerRef.current.getBoundingClientRect();
    const x = e.clientX - left;
    const pos = Math.max(0, Math.min(100, (x / width) * 100));
    setSliderPosition(pos);
  };

  useEffect(() => {
    const handleGlobalMouseUp = () => setIsResizing(false);
    const handleGlobalMouseMove = (e: MouseEvent) => {
      if (isResizing) handleMouseMove(e);
    };

    window.addEventListener('mouseup', handleGlobalMouseUp);
    window.addEventListener('mousemove', handleGlobalMouseMove);

    return () => {
      window.removeEventListener('mouseup', handleGlobalMouseUp);
      window.removeEventListener('mousemove', handleGlobalMouseMove);
    };
  }, [isResizing]);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 animate-fade-in">
      <div className="relative w-full max-w-5xl bg-dark-900 rounded-2xl overflow-hidden border border-dark-700 shadow-2xl flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-dark-700 bg-dark-800">
          <h3 className="text-gold-400 font-serif text-lg">Concept Comparison</h3>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-dark-700 rounded-full text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Comparison Area */}
        <div 
          className="relative flex-1 bg-black min-h-[400px] select-none overflow-hidden"
          ref={containerRef}
          onMouseMove={handleMouseMove}
        >
          {/* Generated Image (Background/Right) */}
          <img 
            src={generatedImage} 
            alt="Generated Concept" 
            className="absolute inset-0 w-full h-full object-contain pointer-events-none"
          />

          {/* Original Image (Foreground/Left - Clipped) */}
          <div 
            className="absolute inset-0 overflow-hidden"
            style={{ width: `${sliderPosition}%` }}
          >
             <img 
              src={originalImage} 
              alt="Original Product" 
              className="absolute inset-0 w-full h-full object-contain max-w-none"
              // The max-w-none and explicit sizing here is crucial to keep images perfectly aligned
              // In a real app with aspect ratio differences, we'd force a specific aspect ratio container.
              style={{ width: containerRef.current ? `${containerRef.current.clientWidth}px` : '100%' }}
            />
          </div>

          {/* Slider Handle */}
          <div 
            className="absolute top-0 bottom-0 w-1 bg-gold-500 cursor-ew-resize z-10 flex items-center justify-center hover:shadow-[0_0_15px_rgba(201,150,26,0.8)] transition-shadow"
            style={{ left: `${sliderPosition}%` }}
            onMouseDown={handleMouseDown}
          >
            <div className="w-8 h-8 bg-gold-500 rounded-full flex items-center justify-center shadow-lg -ml-[1px]">
              <GripVertical className="w-4 h-4 text-dark-900" />
            </div>
          </div>

          {/* Labels */}
          <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur px-3 py-1 rounded text-white text-xs font-bold pointer-events-none">
            ORIGINAL
          </div>
          <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur px-3 py-1 rounded text-gold-400 text-xs font-bold pointer-events-none">
            CONCEPT
          </div>
        </div>

        <div className="p-4 text-center text-sm text-gray-500 bg-dark-800">
          Drag the slider to compare the transformation.
        </div>
      </div>
    </div>
  );
};