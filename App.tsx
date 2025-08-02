
import React, { useState, useEffect, useCallback } from 'react';
import { WeightEntry } from './types';
import { getWeightGainTip } from './services/geminiService';
import Header from './components/Header';
import StatCard from './components/StatCard';
import WeightInput from './components/WeightInput';
import WeightChart from './components/WeightChart';
import TipCard from './components/TipCard';

const App: React.FC = () => {
  const [weightEntries, setWeightEntries] = useState<WeightEntry[]>([]);
  const [aiTip, setAiTip] = useState<string>('');
  const [isLoadingTip, setIsLoadingTip] = useState<boolean>(false);
  
  useEffect(() => {
    try {
      const storedEntries = localStorage.getItem('weightEntries');
      if (storedEntries) {
        setWeightEntries(JSON.parse(storedEntries));
      }
    } catch (error) {
      console.error("Failed to parse weight entries from localStorage", error);
      localStorage.removeItem('weightEntries');
    }
  }, []);

  const handleAddWeight = (weight: number) => {
    const newEntry: WeightEntry = {
      weight,
      date: new Date().toISOString(),
    };
    const updatedEntries = [...weightEntries, newEntry].sort((a,b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    setWeightEntries(updatedEntries);
    localStorage.setItem('weightEntries', JSON.stringify(updatedEntries));
  };

  const handleGetTip = useCallback(async () => {
    setIsLoadingTip(true);
    const tip = await getWeightGainTip(weightEntries);
    setAiTip(tip);
    setIsLoadingTip(false);
  }, [weightEntries]);

  const latestEntry = weightEntries.length > 0 ? weightEntries[weightEntries.length - 1] : null;
  const startingWeight = weightEntries.length > 0 ? weightEntries[0].weight : 0;
  const totalGain = latestEntry ? (latestEntry.weight - startingWeight).toFixed(1) : '0.0';

  return (
    <div className="min-h-screen bg-gray-900 text-white bg-gradient-to-br from-gray-900 via-gray-900 to-green-900/50">
      <Header />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <StatCard
                label="Current Weight"
                value={latestEntry ? latestEntry.weight.toFixed(1) : '0.0'}
                unit="kg"
                icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>}
              />
              <StatCard
                label="Total Gain"
                value={totalGain}
                unit="kg"
                icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>}
              />
            </div>
            <WeightChart data={weightEntries} />
          </div>

          {/* Right Column */}
          <div className="lg:col-span-1 space-y-8">
            <WeightInput onAddWeight={handleAddWeight} latestWeight={latestEntry?.weight || 0} />
            <TipCard tip={aiTip} isLoading={isLoadingTip} onGetTip={handleGetTip} />
          </div>

        </div>
      </main>
    </div>
  );
};

export default App;
