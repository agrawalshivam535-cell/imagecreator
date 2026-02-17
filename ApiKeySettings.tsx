import React, { useState } from 'react';
import { X, Key, ShieldAlert, Check } from 'lucide-react';
import { Button } from './ui/Button';

interface ApiKeySettingsProps {
  currentKey: string | null;
  onSave: (key: string) => void;
  onRemove: () => void;
  onClose: () => void;
}

export const ApiKeySettings: React.FC<ApiKeySettingsProps> = ({ currentKey, onSave, onRemove, onClose }) => {
  const [inputValue, setInputValue] = useState(currentKey || '');
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = () => {
    if (inputValue.trim()) {
      onSave(inputValue.trim());
      setIsSaved(true);
      setTimeout(() => {
        setIsSaved(false);
        onClose();
      }, 1000);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 animate-fade-in">
      <div className="relative w-full max-w-md bg-dark-900 rounded-2xl border border-gold-500/20 shadow-2xl overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/5 bg-dark-800">
          <div className="flex items-center gap-3">
             <div className="p-2 bg-gold-500/10 rounded-lg">
                <Key className="w-5 h-5 text-gold-500" />
             </div>
             <h3 className="text-white font-serif text-lg tracking-wide">API Settings</h3>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-white/5 rounded-full text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
           <div className="bg-blue-900/10 border border-blue-500/20 rounded-lg p-4 flex gap-3">
              <ShieldAlert className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
              <p className="text-xs text-blue-200/80 leading-relaxed">
                Your API key is stored locally in your browser and is never sent to our servers. Providing your own key ensures higher rate limits and privacy control.
              </p>
           </div>

           <div className="space-y-2">
             <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Google Gemini API Key</label>
             <input 
               type="password" 
               value={inputValue}
               onChange={(e) => setInputValue(e.target.value)}
               placeholder="AIzaSy..."
               className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-gold-500 transition-colors font-mono text-sm"
             />
           </div>

           <div className="flex items-center gap-3 pt-2">
              <Button onClick={handleSave} className="flex-1" disabled={!inputValue.trim()}>
                 {isSaved ? <span className="flex items-center gap-2"><Check className="w-4 h-4" /> Saved</span> : 'Save Key'}
              </Button>
              {currentKey && (
                 <Button variant="outline" onClick={onRemove} className="!border-red-500/30 !text-red-400 hover:!bg-red-500/10">
                   Remove
                 </Button>
              )}
           </div>
        </div>
        
        <div className="px-6 py-4 bg-dark-800 border-t border-white/5 text-center">
            <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noreferrer" className="text-xs text-gold-500 hover:text-gold-400 underline underline-offset-4">
               Get a Gemini API Key
            </a>
        </div>

      </div>
    </div>
  );
};