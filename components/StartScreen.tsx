import React, { useState, useEffect } from 'react';
import { AdventureSettings } from '../types';
import AdvancedSettingsModal from './AdvancedSettingsModal';

interface StartScreenProps {
  onStart: (prompt: string) => void;
  settings: AdventureSettings;
  onSettingsChange: (settings: AdventureSettings) => void;
  t: {
    startScreenTitle: string;
    startScreenDescription: string;
    startScreenPlaceholders: string[];
    beginAdventure: string;
    advancedSettings: any; // Using 'any' for nested t-props for simplicity
  }
}

const StartScreen: React.FC<StartScreenProps> = ({ onStart, settings, onSettingsChange, t }) => {
  const [prompt, setPrompt] = useState('');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const { startScreenPlaceholders } = t;

  // State for animated placeholder
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [displayedPlaceholder, setDisplayedPlaceholder] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const typingSpeed = 120;
    const deletingSpeed = 60;
    const pauseDuration = 2000;

    const handleTyping = () => {
      const currentFullPlaceholder = startScreenPlaceholders[placeholderIndex];
      
      if (isDeleting) {
        // Handle deleting
        setDisplayedPlaceholder(currentFullPlaceholder.substring(0, displayedPlaceholder.length - 1));
      } else {
        // Handle typing
        setDisplayedPlaceholder(currentFullPlaceholder.substring(0, displayedPlaceholder.length + 1));
      }

      // Check for state transitions
      if (!isDeleting && displayedPlaceholder === currentFullPlaceholder) {
        // Finished typing, pause and then start deleting
        const timer = setTimeout(() => setIsDeleting(true), pauseDuration);
        return () => clearTimeout(timer);
      } else if (isDeleting && displayedPlaceholder === '') {
        // Finished deleting, move to next placeholder
        setIsDeleting(false);
        setPlaceholderIndex((prevIndex) => (prevIndex + 1) % startScreenPlaceholders.length);
      }
    };

    const timerId = setTimeout(handleTyping, isDeleting ? deletingSpeed : typingSpeed);
    
    return () => clearTimeout(timerId);
  }, [displayedPlaceholder, isDeleting, placeholderIndex, startScreenPlaceholders]);


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim()) {
      onStart(prompt.trim());
    }
  };

  return (
    <>
    <div className="relative flex flex-col items-center justify-center text-center bg-slate-800/50 p-8 rounded-xl shadow-2xl animate-fade-in-slide-up">
      <button
        onClick={() => setIsSettingsOpen(true)}
        aria-label={t.advancedSettings.title}
        className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      </button>

      <h2 className="text-3xl font-cinzel font-semibold text-white mb-4">{t.startScreenTitle}</h2>
      <p className="text-slate-300 mb-8 max-w-xl">
        {t.startScreenDescription}
      </p>
      <form onSubmit={handleSubmit} className="w-full max-w-lg">
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder={displayedPlaceholder}
          className="w-full px-4 py-3 bg-slate-900 border-2 border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
        />
        <button
          type="submit"
          disabled={!prompt.trim()}
          className="mt-6 w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 ease-in-out transform hover:scale-105 disabled:bg-slate-700 disabled:text-slate-400 disabled:cursor-not-allowed disabled:transform-none shadow-lg"
        >
          {t.beginAdventure}
        </button>
      </form>
    </div>
    {isSettingsOpen && (
        <AdvancedSettingsModal
            settings={settings}
            onSettingsChange={onSettingsChange}
            onClose={() => setIsSettingsOpen(false)}
            t={t.advancedSettings}
        />
    )}
    </>
  );
};

export default StartScreen;