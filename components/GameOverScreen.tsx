import React from 'react';

interface GameOverScreenProps {
  onRestart: () => void;
  storyHistory: string[];
  t: {
    gameOverTitle: string;
    gameOverMessage: string;
    startNewAdventure: string;
    storyLogTitle: string;
    playerChoicePrefix: string;
  }
}

const GameOverScreen: React.FC<GameOverScreenProps> = ({ onRestart, storyHistory, t }) => {
  return (
    <div className="flex flex-col items-center justify-center text-center bg-slate-800/50 p-8 rounded-xl shadow-2xl animate-fade-in-slide-up w-full">
      <h2 className="text-4xl font-cinzel font-semibold text-white mb-4">{t.gameOverTitle}</h2>
      <p className="text-slate-300 mb-6 max-w-xl">
        {t.gameOverMessage}
      </p>

      {storyHistory && storyHistory.length > 0 && (
          <div className="w-full max-w-2xl bg-slate-900/70 rounded-lg p-4 my-4">
              <h3 className="text-xl font-cinzel text-indigo-300 mb-4">{t.storyLogTitle}</h3>
              <div className="max-h-64 overflow-y-auto text-left space-y-4 pr-3">
                  {storyHistory.map((entry, index) => {
                      const isPlayerChoice = entry.startsWith(t.playerChoicePrefix);
                      const text = isPlayerChoice ? entry.substring(t.playerChoicePrefix.length) : entry;

                      if (isPlayerChoice) {
                          return (
                              <div key={index} className="pl-4 border-l-4 border-indigo-500">
                                  <p className="text-indigo-200 italic">
                                      <span className="font-bold not-italic">{t.playerChoicePrefix}</span>
                                      {text}
                                  </p>
                              </div>
                          );
                      }
                      
                      return (
                          <p key={index} className="text-slate-300 leading-relaxed">
                              {entry}
                          </p>
                      );
                  })}
              </div>
          </div>
      )}

      <button
        onClick={onRestart}
        className="mt-6 bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 ease-in-out transform hover:scale-105 shadow-lg"
      >
        {t.startNewAdventure}
      </button>
    </div>
  );
};

export default GameOverScreen;