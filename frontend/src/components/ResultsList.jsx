import { motion } from 'framer-motion';

const ResultsList = ({ results, hasTimestamps }) => {
  if (!results || results.length === 0) return null;

  const getSentimentVariant = (v) => {
    if (v === '1') return { bg: 'bg-sentiment-pos/20', text: 'text-sentiment-pos', border: 'border-sentiment-pos/30', label: 'Positive' };
    if (v === '-1') return { bg: 'bg-sentiment-neg/20', text: 'text-sentiment-neg', border: 'border-sentiment-neg/30', label: 'Negative' };
    return { bg: 'bg-sentiment-neu/20', text: 'text-sentiment-neu', border: 'border-sentiment-neu/30', label: 'Neutral' };
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="w-full max-w-5xl mx-auto mb-16"
    >
      <div className="glass-panel overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 bg-white/5">
                <th className="p-4 text-xs tracking-wider text-gray-300 uppercase font-semibold">Comment</th>
                <th className="p-4 text-xs tracking-wider text-gray-300 uppercase font-semibold w-40">Sentiment</th>
                {hasTimestamps && <th className="p-4 text-xs tracking-wider text-gray-300 uppercase font-semibold w-48">Timestamp</th>}
              </tr>
            </thead>
            <tbody>
              {results.map((r, i) => {
                const badge = getSentimentVariant(String(r.sentiment));
                return (
                  <motion.tr 
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + (i * 0.05) }}
                    key={i} 
                    className="border-b border-white/5 hover:bg-white/5 transition-colors"
                  >
                    <td className="p-4 text-white/90 text-sm leading-relaxed">{r.comment}</td>
                    <td className="p-4">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${badge.bg} ${badge.text} ${badge.border}`}>
                        <span className={`w-1.5 h-1.5 rounded-full mr-2 bg-current animate-pulse`}></span>
                        {badge.label}
                      </span>
                    </td>
                    {hasTimestamps && (
                      <td className="p-4 text-sm text-gray-400 font-mono">{r.timestamp}</td>
                    )}
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
};

export default ResultsList;
