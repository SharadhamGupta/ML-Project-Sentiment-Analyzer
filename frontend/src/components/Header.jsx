import { motion } from 'framer-motion';

const Header = () => {
  return (
    <motion.header 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="text-center mb-8 relative z-10" // Reduced margin to bring box closer
    >
      {/* Subtle glow behind heading for improved contrast */}
      <div className="absolute inset-0 bg-primary-600/30 blur-[80px] rounded-full -z-10 w-[120%] h-[150%] left-[-10%] top-[-25%] pointer-events-none"></div>

      <h1 className="text-6xl sm:text-7xl md:text-8xl font-extrabold mb-4 tracking-tight drop-shadow-[0_0_20px_rgba(139,92,246,0.8)] text-gray-200">
        Sentiment Analyzer
      </h1>
      <motion.p 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.8 }}
        className="text-white text-lg md:text-xl font-medium tracking-wide drop-shadow-lg bg-black/20 px-6 py-2 rounded-full inline-block backdrop-blur-sm border border-white/5"
      >
        Analyze the mood of any dataset through an AI lens.
      </motion.p>
    </motion.header>
  );
};

export default Header;
