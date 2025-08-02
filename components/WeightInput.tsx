
import React, { useState } from 'react';

interface WeightInputProps {
  onAddWeight: (weight: number) => void;
  latestWeight: number;
}

const WeightInput: React.FC<WeightInputProps> = ({ onAddWeight, latestWeight }) => {
  const [weight, setWeight] = useState<string>(latestWeight > 0 ? latestWeight.toString() : '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const weightValue = parseFloat(weight);
    if (weightValue > 0) {
      onAddWeight(weightValue);
    }
  };

  return (
    <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6">
      <h3 className="font-semibold text-lg text-white mb-4">Log Your Current Weight</h3>
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-center gap-4">
        <div className="relative w-full">
          <input
            type="number"
            step="0.1"
            min="0"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            placeholder="e.g., 75.5"
            className="w-full bg-gray-900/50 border border-gray-600 rounded-lg py-3 pl-4 pr-12 text-white placeholder-gray-400 focus:ring-2 focus:ring-green-500 focus:border-green-500 transition duration-200"
            required
          />
          <span className="absolute inset-y-0 right-4 flex items-center text-gray-400">kg</span>
        </div>
        <button
          type="submit"
          className="w-full sm:w-auto flex-shrink-0 bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-lg transition duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-green-500"
        >
          Add Log
        </button>
      </form>
    </div>
  );
};

export default WeightInput;
