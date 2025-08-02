
import React from 'react';

interface TipCardProps {
  tip: string;
  isLoading: boolean;
  onGetTip: () => void;
}

const LoadingSpinner: React.FC = () => (
    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
);

const TipCard: React.FC<TipCardProps> = ({ tip, isLoading, onGetTip }) => {
  return (
    <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 flex flex-col justify-between min-h-[180px]">
      <div>
        <h3 className="font-semibold text-lg text-white mb-2">AI-Powered Tip</h3>
        <p className="text-gray-300 italic">
            {isLoading ? "Generating a fresh tip for you..." : tip || "Click the button to get your first tip!"}
        </p>
      </div>
      <button
        onClick={onGetTip}
        disabled={isLoading}
        className="mt-4 w-full bg-gray-700 hover:bg-gray-600 disabled:bg-gray-800 disabled:cursor-not-allowed text-white font-bold py-3 px-6 rounded-lg transition duration-300 ease-in-out flex items-center justify-center space-x-2"
      >
        {isLoading ? <LoadingSpinner /> : (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
          </svg>
        )}
        <span>{isLoading ? 'Thinking...' : 'Get New Tip'}</span>
      </button>
    </div>
  );
};

export default TipCard;
