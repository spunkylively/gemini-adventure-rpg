import React from 'react';
import { Language } from '../types';

interface LanguageSelectionModalProps {
  onSelectLanguage: (language: Language) => void;
}

const LanguageSelectionModal: React.FC<LanguageSelectionModalProps> = ({ onSelectLanguage }) => {
  return (
    <div className="fixed inset-0 bg-slate-900 bg-opacity-80 flex items-center justify-center z-50 animate-fade-in-slide-up">
      <div className="bg-slate-800 rounded-xl shadow-2xl p-8 text-center">
        <h2 className="text-3xl font-cinzel font-semibold text-white mb-6">Select Language</h2>
        <div className="flex flex-col sm:flex-row gap-4">
          <button
            onClick={() => onSelectLanguage('en')}
            className="w-full sm:w-40 bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 ease-in-out transform hover:scale-105 shadow-lg"
          >
            English
          </button>
          <button
            onClick={() => onSelectLanguage('ja')}
            className="w-full sm:w-40 bg-teal-600 hover:bg-teal-500 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 ease-in-out transform hover:scale-105 shadow-lg"
          >
            日本語
          </button>
        </div>
      </div>
    </div>
  );
};

export default LanguageSelectionModal;