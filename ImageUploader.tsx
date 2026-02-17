import React, { useCallback, useState } from 'react';
import { Upload, Image as ImageIcon, AlertCircle, ArrowUpRight } from 'lucide-react';

interface ImageUploaderProps {
  onImageSelect: (base64: string) => void;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageSelect }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const processFile = (file: File) => {
    setError(null);
    if (!file.type.startsWith('image/')) {
      setError('Please upload a valid image file (JPG, PNG, WebP).');
      return;
    }
    if (file.size > 5 * 1024 * 1024) { // 5MB limit
      setError('File size is too large. Max 5MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      if (result) onImageSelect(result);
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files?.[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  }, [onImageSelect]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      processFile(e.target.files[0]);
    }
  };

  return (
    <div className="w-full max-w-xl mx-auto">
      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        className={`relative group cursor-pointer transition-all duration-500 rounded-none
          ${isDragging 
            ? 'scale-[1.02]' 
            : ''
          }
        `}
      >
        <input
          type="file"
          accept="image/*"
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
          onChange={handleInputChange}
        />
        
        {/* Main Frame */}
        <div className={`
          relative overflow-hidden p-16 flex flex-col items-center justify-center text-center
          border transition-colors duration-500 bg-dark-900/40 backdrop-blur-sm
          ${isDragging 
            ? 'border-gold-500/60 shadow-[0_0_50px_rgba(198,156,80,0.15)]' 
            : 'border-white/10 hover:border-gold-500/30'
          }
        `}>
            
          {/* Animated corner accents */}
          <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-gold-500/50 transition-all duration-500 group-hover:w-6 group-hover:h-6" />
          <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-gold-500/50 transition-all duration-500 group-hover:w-6 group-hover:h-6" />
          <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-gold-500/50 transition-all duration-500 group-hover:w-6 group-hover:h-6" />
          <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-gold-500/50 transition-all duration-500 group-hover:w-6 group-hover:h-6" />

          {/* Center Content */}
          <div className="relative z-10 space-y-6">
            <div className={`
              mx-auto w-16 h-16 flex items-center justify-center rounded-full
              border transition-all duration-500
              ${isDragging 
                ? 'border-gold-500 text-gold-500 bg-gold-500/10' 
                : 'border-white/10 text-gray-400 group-hover:border-gold-500/40 group-hover:text-gold-400'
              }
            `}>
              <Upload className="w-6 h-6" />
            </div>
            
            <div className="space-y-3">
              <h3 className="text-2xl font-serif font-medium text-white tracking-wide">
                Upload Asset
              </h3>
              <div className="flex flex-col gap-1 items-center">
                 <p className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500 group-hover:text-gold-500/80 transition-colors">
                  Drag & Drop or Browse
                </p>
                <p className="text-[10px] text-gray-600 font-mono mt-2">
                  High-Resolution • Max 5MB
                </p>
              </div>
            </div>
          </div>

          {/* Background Glow */}
          <div className={`
            absolute inset-0 bg-gradient-to-tr from-gold-500/0 via-gold-500/5 to-gold-500/0
            transition-opacity duration-700 pointer-events-none
            ${isDragging ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}
          `} />
        </div>
      </div>

      {error && (
        <div className="mt-6 flex items-center justify-center gap-2 text-red-400 text-xs tracking-wide animate-fade-in bg-red-900/10 py-2 border border-red-900/30">
          <AlertCircle className="w-3 h-3" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
};