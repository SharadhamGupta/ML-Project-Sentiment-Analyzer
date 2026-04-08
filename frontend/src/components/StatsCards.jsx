import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, SmilePlus, Meh, ServerCrash } from 'lucide-react';

const AnimatedCounter = ({ value, isPercentage }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = parseInt(value, 10) || 0;
    if (start === end) {
      setCount(end);
      return;
    }
    let totalDuration = 800;
    let incrementTime = (totalDuration / end);
    
    let timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start === end) clearInterval(timer);
    }, incrementTime);
    
    return () => clearInterval(timer);
  }, [value]);

  return <span>{count}{isPercentage ? '%' : ''}</span>;
};

const StatsCards = ({ results }) => {
  if (!results || results.length === 0) return null;

  const total = results.length;
  let posCount = 0, neuCount = 0, negCount = 0;

  results.forEach(r => {
    const s = String(r.sentiment);
    if (s === '1') posCount++;
    else if (s === '-1') negCount++;
    else neuCount++;
  });

  const posPct = total > 0 ? Math.round((posCount / total) * 100) : 0;
  const neuPct = total > 0 ? Math.round((neuCount / total) * 100) : 0;
  const negPct = total > 0 ? Math.round((negCount / total) * 100) : 0;

  const cards = [
    { label: "Total Comments", value: total, icon: MessageSquare, color: "text-white" },
    { label: "Positive", value: posPct, isPct: true, icon: SmilePlus, color: "text-sentiment-pos" },
    { label: "Neutral", value: neuPct, isPct: true, icon: Meh, color: "text-sentiment-neu" },
    { label: "Negative", value: negPct, isPct: true, icon: ServerCrash, color: "text-sentiment-neg" },
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, scale: 0.9 },
    show: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  return (
    <motion.div 
      variants={container}
      initial="hidden"
      animate="show"
      className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-10 w-full max-w-5xl mx-auto"
    >
      {cards.map((card, idx) => (
        <motion.div key={idx} variants={item} className="glass-panel p-6 flex flex-col items-center justify-center text-center group hover:-translate-y-1 transition-transform xl">
          <card.icon size={28} className={`${card.color} mb-3 opacity-80 group-hover:opacity-100 transition-opacity`} />
          <h2 className={`text-4xl md:text-5xl font-bold mb-1 tracking-tight ${card.color} drop-shadow-md`}>
            <AnimatedCounter value={card.value} isPercentage={card.isPct} />
          </h2>
          <p className="text-gray-400 text-xs md:text-sm uppercase tracking-widest font-semibold">{card.label}</p>
        </motion.div>
      ))}
    </motion.div>
  );
};

export default StatsCards;
