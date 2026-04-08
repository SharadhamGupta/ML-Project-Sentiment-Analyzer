import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Loader2, Clock } from 'lucide-react';

const InputCard = ({ onAnalyze, isLoading }) => {
  const [text, setText] = useState('');
  const [useTimestamps, setUseTimestamps] = useState(false);

  const handleAnalyze = () => {
    if (!text.trim()) return;
    onAnalyze(text, useTimestamps);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ 
        opacity: 1, 
        scale: 1,
        y: [0, -8, 0] // Floating effect
      }}
      transition={{ 
        y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
        opacity: { duration: 0.6 },
        scale: { duration: 0.6 }
      }}
      className="w-full max-w-3xl mx-auto mb-16"
    >
      <div className="glass-panel p-6 relative group overflow-hidden">
        {/* Subtle border glow effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary-500 via-accent-cyan to-accent-pink opacity-0 group-hover:opacity-20 transition-opacity duration-700 pointer-events-none rounded-2xl"></div>
        
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={
            useTimestamps 
              ? "Example Product is great! | 2024-10-01\nTerrible experience | 2024-10-02" 
              : "Paste your comments here, one per line..."
          }
          className="w-full h-48 glass-input resize-y mb-6 font-mono text-sm leading-relaxed"
          disabled={isLoading}
        />
        
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 relative z-10">
          <label className="flex items-center gap-3 cursor-pointer group/toggle">
            <div className="relative">
              <input 
                type="checkbox" 
                className="sr-only" 
                checked={useTimestamps}
                onChange={() => setUseTimestamps(!useTimestamps)}
                disabled={isLoading}
              />
              <div className={`block w-12 h-6 rounded-full transition-colors duration-300 ${useTimestamps ? 'bg-primary-500' : 'bg-white/10 border border-white/20'}`}></div>
              <div className={`dot absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform duration-300 ${useTimestamps ? 'transform translate-x-6' : ''}`}></div>
            </div>
            <span className="text-gray-300 font-medium tracking-wide flex items-center gap-2 group-hover/toggle:text-white transition-colors">
              <Clock size={16} className={useTimestamps ? "text-accent-cyan" : "text-gray-500"} />
              Include Timestamps
            </span>
          </label>
          
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleAnalyze}
            disabled={isLoading || !text.trim()}
            className="w-full sm:w-auto btn-primary flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Analyzing Details...
              </>
            ) : (
              <>
                <Sparkles size={18} />
                Run AI Analysis
              </>
            )}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default InputCard;
