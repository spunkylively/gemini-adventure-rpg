import React, { useState, useEffect } from 'react';
import { Scene } from '../types';

interface GameScreenProps {
  scene: Scene;
  onChoiceSelected: (choice: string) => void;
  onExit: () => void;
  t: {
    sceneImageAlt: string;
    exitGame: string;
  };
  error: string | null;
}

const GameScreen: React.FC<GameScreenProps> = ({ scene, onChoiceSelected, onExit, t, error }) => {
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    setImageLoaded(false);
  }, [scene.imageUrl]);

  return (
    <div className="relative bg-slate-800/50 p-4 sm:p-6 rounded-xl shadow-2xl flex flex-col gap-6 animate-fade-in-slide-up">
      <button 
        onClick={onExit}
        aria-label={t.exitGame}
        className="absolute top-2 right-2 sm:top-4 sm:right-4 z-20 text-slate-400 hover:text-white bg-slate-900/50 hover:bg-slate-700/70 p-2 rounded-full transition-all duration-200"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M3 3a1 1 0 00-1 1v12a1 1 0 102 0V4a1 1 0 00-1-1zm10.293 9.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L14.586 9H7a1 1 0 100 2h7.586l-1.293 1.293z" clipRule="evenodd" />
        </svg>
      </button>

      {error && <p className="text-center text-red-400 bg-red-900/50 p-4 rounded-lg -mb-2">{error}</p>}
      <div className="aspect-video w-full bg-slate-900 rounded-lg overflow-hidden relative">
        {!imageLoaded && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/30">
             <div className="w-8 h-8 border-4 border-slate-500 border-t-indigo-400 rounded-full animate-spin"></div>
          </div>
        )}
        <img
          key={scene.imageUrl} // force re-render on new image
          src={scene.imageUrl}
          alt={t.sceneImageAlt}
          className={`w-full h-full object-cover transition-all duration-1000 ease-in-out ${imageLoaded ? 'opacity-100 scale-100 blur-0' : 'opacity-0 scale-105 blur-md'}`}
          onLoad={() => setImageLoaded(true)}
        />
      </div>
      
      <div className="bg-slate-900/70 p-6 rounded-lg">
        <p className="text-lg text-slate-200 leading-relaxed">{scene.description}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {scene.choices.map((choice, index) => (
          <button
            key={index}
            onClick={() => onChoiceSelected(choice)}
            className="w-full text-left bg-indigo-700/80 hover:bg-indigo-600 text-white font-semibold py-3 px-5 rounded-lg transition-all duration-200 ease-in-out transform hover:-translate-y-1 shadow-md hover:shadow-xl border-b-4 border-indigo-900 hover:border-indigo-700"
          >
            {choice}
          </button>
        ))}
      </div>
    </div>
  );
};

export default GameScreen;