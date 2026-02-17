import React from 'react';
import { AspectRatio } from '../types';
import { Smartphone, Monitor, Square, Columns, Rows } from 'lucide-react';

interface AspectRatioSelectorProps {
  currentRatio: AspectRatio;
  onChange: (ratio: AspectRatio) => void;
  disabled?: boolean;
}

export const AspectRatioSelector: React.FC<AspectRatioSelectorProps> = ({ currentRatio, onChange, disabled }) => {
  const ratios: { value: AspectRatio; label: string; icon: React.ReactNode }[] = [
    { value: '1:1', label: 'Square', icon: <Square className="w-4 h-4" /> },
    { value: '3:4', label: 'Portrait', icon: <Columns className="w-4 h-4 rotate-90" /> },
    { value: '4:3', label: 'Landscape', icon: <Columns className="w-4 h-4" /> },
    { value: '9:16', label: 'Story', icon: <Smartphone className="w-4 h-4" /> },
    { value: '16:9', label: 'Cinema', icon: <Monitor className="w-4 h-4" /> },
  ];

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-xs font-bold uppercase tracking-widest text-gray-500 mr-2">Ratio</span>
      <div className="flex bg-dark-800 p-1 rounded-lg border border-dark-700">
        {ratios.map((ratio) => (
          <button
            key={ratio.value}
            onClick={() => onChange(ratio.value)}
            disabled={disabled}
            className={`flex items-center gap-2 px-3 py-2 rounded-md text-xs font-medium transition-all
              ${currentRatio === ratio.value 
                ? 'bg-gold-500/10 text-gold-400 border border-gold-500/20 shadow-sm' 
                : 'text-gray-400 hover:text-white hover:bg-dark-700 border border-transparent'
              } disabled:opacity-50 disabled:cursor-not-allowed`}
            title={ratio.label}
          >
            {ratio.icon}
            <span className="hidden md:inline">{ratio.value}</span>
          </button>
        ))}
      </div>
    </div>
  );
};