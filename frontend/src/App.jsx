import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import BackgroundAnimation from './components/BackgroundAnimation';
import Header from './components/Header';
import InputCard from './components/InputCard';
import StatsCards from './components/StatsCards';
import ResultsList from './components/ResultsList';
import Charts from './components/Charts';

const API_BASE = 'http://127.0.0.1:5000';

function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [chartsLoading, setChartsLoading] = useState(false);
  const [results, setResults] = useState([]);
  const [hasTimestamps, setHasTimestamps] = useState(false);
  
  const [pieUrl, setPieUrl] = useState(null);
  const [wordUrl, setWordUrl] = useState(null);
  const [trendUrl, setTrendUrl] = useState(null);
  
  const [toast, setToast] = useState(null);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 5000);
  };

  const fetchChart = async (endpoint, payload) => {
    try {
      const res = await fetch(`${API_BASE}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error('Chart generation failed');
      const blob = await res.blob();
      return URL.createObjectURL(blob);
    } catch (e) {
      console.error(e);
      return null;
    }
  };

  const handleAnalyze = async (text, useTimestamps) => {
    setIsLoading(true);
    setResults([]);
    setPieUrl(null);
    setWordUrl(null);
    setTrendUrl(null);
    setChartsLoading(true);
    setHasTimestamps(useTimestamps);

    const lines = text.split('\n').filter(line => line.trim().length > 0);
    
    let endpoint = '';
    let payload = {};
    let commentsArray = [];

    if (useTimestamps) {
      endpoint = '/predict_with_timestamps';
      try {
        const commentsPayload = lines.map((line, i) => {
          const parts = line.split('|');
          if (parts.length < 2) throw new Error(`Line ${i+1} is missing a timestamp separated by |`);
          return { text: parts[0].trim(), timestamp: parts[1].trim() };
        });
        payload = { comments: commentsPayload };
        commentsArray = commentsPayload.map(c => c.text);
      } catch (e) {
        showToast(e.message);
        setIsLoading(false);
        setChartsLoading(false);
        return;
      }
    } else {
      endpoint = '/predict';
      commentsArray = lines.map(line => line.trim());
      payload = { comments: commentsArray };
    }

    try {
      const response = await fetch(`${API_BASE}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) throw new Error("API request failed");
      
      const data = await response.json();
      setResults(data);
      setIsLoading(false); // Enable main UI earlier

      // Calculate sentiment counts for pie chart
      let posCount = 0, neuCount = 0, negCount = 0;
      data.forEach(r => {
        const s = String(r.sentiment);
        if (s === '1') posCount++;
        else if (s === '-1') negCount++;
        else neuCount++;
      });

      // Fetch charts asynchronously
      const [pie, word, trend] = await Promise.all([
        fetchChart('/generate_chart', { sentiment_counts: { "1": posCount, "0": neuCount, "-1": negCount } }),
        fetchChart('/generate_wordcloud', { comments: commentsArray }),
        useTimestamps ? fetchChart('/generate_trend_graph', { sentiment_data: data.map(r => ({ sentiment: r.sentiment, timestamp: r.timestamp })) }) : null
      ]);

      setPieUrl(pie);
      setWordUrl(word);
      setTrendUrl(trend);
      setChartsLoading(false);

    } catch (e) {
      showToast(e.message || "An error occurred");
      setIsLoading(false);
      setChartsLoading(false);
    }
  };

  return (
    <>
      <BackgroundAnimation />
      
      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <div className="fixed top-4 right-4 z-50 p-4 rounded-xl bg-accent-pink/20 border border-accent-pink/50 text-white shadow-2xl backdrop-blur-md flex items-center justify-between">
            <span className="mr-4 tracking-wide font-medium">⚠️ {toast}</span>
          </div>
        )}
      </AnimatePresence>

      <main className="container min-h-screen px-4 pb-20 relative z-10 flex flex-col items-center">
        
        {/* Dynamic wrapper that centers content vertically when no results exist */}
        <div className={`w-full flex flex-col items-center transition-all duration-700 ease-out ${results.length > 0 ? 'mt-12' : 'mt-[15vh] md:mt-[20vh]'}`}>
          <Header />
          <InputCard onAnalyze={handleAnalyze} isLoading={isLoading} />
        </div>
        
        {results.length > 0 && (
          <div className="w-full flex flex-col items-center">
            <StatsCards results={results} />
            <ResultsList results={results} hasTimestamps={hasTimestamps} />
            <Charts 
              chartsLoading={chartsLoading} 
              pieUrl={pieUrl} 
              wordUrl={wordUrl} 
              trendUrl={trendUrl} 
              hasTimestamps={hasTimestamps} 
            />
          </div>
        )}
      </main>
    </>
  );
}

export default App;
