import { motion } from 'framer-motion';

const ChartCard = ({ title, imgUrl, colSpanData }) => {
  return (
    <div className={`glass-panel p-6 flex flex-col items-center min-h-[300px] ${colSpanData}`}>
      <h3 className="text-gray-300 font-semibold uppercase tracking-wider text-sm w-full text-left mb-6">{title}</h3>
      <div className="flex-grow flex items-center justify-center w-full relative">
        {!imgUrl ? (
          <div className="absolute inset-0 shimmer-bg rounded-xl"></div>
        ) : (
          <motion.img 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            src={imgUrl} 
            alt={title} 
            className="max-w-full max-h-[400px] object-contain rounded-xl drop-shadow-2xl mix-blend-screen"
          />
        )}
      </div>
    </div>
  );
};

const Charts = ({ chartsLoading, pieUrl, wordUrl, trendUrl, hasTimestamps }) => {
  if (!chartsLoading && !pieUrl && !wordUrl && !trendUrl) return null;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.5 }}
      className="w-full max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 mb-20"
    >
      <ChartCard 
        title="Sentiment Distribution" 
        imgUrl={pieUrl} 
        colSpanData="lg:col-span-4" 
      />
      <ChartCard 
        title="Key Phrase Intelligence" 
        imgUrl={wordUrl} 
        colSpanData="lg:col-span-8" 
      />
      {hasTimestamps && (
        <ChartCard 
          title="Temporal Sentiment Trend" 
          imgUrl={trendUrl} 
          colSpanData="lg:col-span-12" 
        />
      )}
    </motion.div>
  );
};

export default Charts;
