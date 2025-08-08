import React, { useState, useCallback } from 'react';
import { GameState, Scene, Language, AdventureSettings } from './types';
import { generateAdventureScene } from './services/geminiService';
import Header from './components/Header';
import StartScreen from './components/StartScreen';
import GameScreen from './components/GameScreen';
import LoadingIndicator from './components/LoadingIndicator';
import GameOverScreen from './components/GameOverScreen';
import LanguageSelectionModal from './components/LanguageSelectionModal';
import { translations } from './lib/i18n';


const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.START_SCREEN);
  const [currentScene, setCurrentScene] = useState<Scene | null>(null);
  const [storyHistory, setStoryHistory] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [language, setLanguage] = useState<Language | null>(null);
  const [settings, setSettings] = useState<AdventureSettings>({
    textLength: 'standard',
    creativity: 'balanced',
    imageStyle: 'digital_painting',
  });

  const handleStartGame = useCallback(async (prompt: string) => {
    if (!language) return;
    setGameState(GameState.LOADING);
    setError(null);
    setStoryHistory([]);
    setCurrentScene(null);

    try {
      const scene = await generateAdventureScene(prompt, [], language, settings);
      setCurrentScene(scene);
      setStoryHistory([scene.description]);
      setGameState(GameState.PLAYING);
    } catch (err) {
      console.error(err);
      setError(translations[language].errorStart);
      setGameState(GameState.ERROR);
    }
  }, [language, settings]);

  const handleSelectChoice = useCallback(async (choice: string) => {
    if (!language) return;
    const t = translations[language];

    if (choice === t.endGameChoice) {
      setGameState(GameState.GAME_OVER);
      return;
    }

    setGameState(GameState.LOADING);
    setError(null);
    const newHistory = [...storyHistory, `${t.playerChoicePrefix}${choice}`];

    try {
      const scene = await generateAdventureScene(choice, newHistory, language, settings);
      setCurrentScene(scene);
      setStoryHistory([...newHistory, scene.description]);
      
      if (scene.isGameOver || scene.choices.length === 0) {
        setGameState(GameState.GAME_OVER);
      } else {
        setGameState(GameState.PLAYING);
      }
    } catch (err) {
      console.error(err);
      setError(t.errorContinue);
      setGameState(GameState.PLAYING); // Return to previous state to allow retry
    }
  }, [storyHistory, language, settings]);
  
  const handleRestart = () => {
    setGameState(GameState.START_SCREEN);
    setCurrentScene(null);
    setStoryHistory([]);
    setError(null);
  };
  
  const handleExitGame = () => {
    setGameState(GameState.GAME_OVER);
  };


  if (!language) {
    return <LanguageSelectionModal onSelectLanguage={setLanguage} />;
  }

  const t = translations[language];

  const renderContent = () => {
    if (error && gameState === GameState.ERROR) {
       return (
         <div className="text-center">
            <p className="text-red-400 bg-red-900/50 p-4 rounded-lg">{error}</p>
            <button
                onClick={handleRestart}
                className="mt-6 bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 ease-in-out transform hover:scale-105 shadow-lg"
            >
                {t.startNewAdventure}
            </button>
         </div>
       );
    }
       
    // Show error on game screen if it's a non-blocking error
    if (error && gameState === GameState.PLAYING) {
        // We render the error on top of the GameScreen component below
    }

    switch (gameState) {
      case GameState.START_SCREEN:
        return <StartScreen onStart={handleStartGame} settings={settings} onSettingsChange={setSettings} t={t} />;
      case GameState.LOADING:
        return <LoadingIndicator t={t} language={language} />;
      case GameState.PLAYING:
        return currentScene && <GameScreen scene={currentScene} onChoiceSelected={handleSelectChoice} onExit={handleExitGame} t={t} error={error}/>;
      case GameState.GAME_OVER:
        return <GameOverScreen onRestart={handleRestart} storyHistory={storyHistory} t={t} />;
      case GameState.ERROR: // For blocking errors
        return <p className="text-red-500">{t.errorUnknown}</p>
      default:
        return <StartScreen onStart={handleStartGame} settings={settings} onSettingsChange={setSettings} t={t} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <Header t={t} />
      <main className="w-full max-w-4xl mx-auto mt-8">
        {renderContent()}
      </main>
       <footer className="w-full max-w-4xl mx-auto mt-12 text-center text-slate-500 text-sm">
        <p>{t.footer}</p>
      </footer>
    </div>
  );
};

export default App;