import React, { useEffect, useState } from 'react';
import { Language } from '../types';

interface LoadingIndicatorProps {
    t: {
        loadingTitle: string;
        loadingMessages: string[];
    };
    language: Language;
}

const LoadingIndicator: React.FC<LoadingIndicatorProps> = ({ t, language }) => {
    const [message, setMessage] = useState(() => t.loadingMessages[Math.floor(Math.random() * t.loadingMessages.length)]);
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        let timeoutId: number;

        const calculateDuration = (text: string) => {
            const baseTime = 1500; // Base time on screen
            // Japanese characters are more information-dense, so they need more time per character.
            const timePerChar = language === 'ja' ? 100 : 60; // ms per character
            const minDuration = 2500; // Minimum total time
            const maxDuration = 10000; // Maximum total time to prevent very long waits

            const duration = baseTime + (text.length * timePerChar);
            
            return Math.max(minDuration, Math.min(duration, maxDuration));
        };

        const scheduleNextChange = (currentMessage: string) => {
            // The time the message stays visible before starting to fade out.
            const visibleDuration = calculateDuration(currentMessage);
            const fadeDuration = 400; // Must match the CSS transition duration

            timeoutId = window.setTimeout(() => {
                setIsVisible(false); // Start fade out

                // Wait for fade out to complete before changing text and fading back in.
                window.setTimeout(() => {
                    let newMessage;
                    // Ensure the new message is different from the old one if possible.
                    if (t.loadingMessages.length > 1) {
                        do {
                            newMessage = t.loadingMessages[Math.floor(Math.random() * t.loadingMessages.length)];
                        } while (newMessage === currentMessage);
                    } else {
                        newMessage = t.loadingMessages[0] || '';
                    }
                    
                    setMessage(newMessage);
                    setIsVisible(true); // Start fade in
                    scheduleNextChange(newMessage); // Schedule the next change
                }, fadeDuration);
            }, visibleDuration);
        };

        // Start the cycle with the initial message.
        scheduleNextChange(message);

        // Cleanup function to clear the timeout when the component unmounts.
        return () => {
            clearTimeout(timeoutId);
        };
    }, [t.loadingMessages, language]); // Rerun effect if messages or language change.


  return (
    <div className="flex flex-col items-center justify-center text-center p-8 animate-fade-in-slide-up">
      <div className="w-16 h-16 border-8 border-slate-600 border-t-indigo-500 rounded-full animate-spin mb-6"></div>
      <h2 className="text-2xl font-cinzel text-white mb-2">{t.loadingTitle}</h2>
      <p className={`text-slate-400 min-h-[2.5em] flex items-center justify-center transition-opacity duration-400 ease-in-out ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
        {message}
      </p>
    </div>
  );
};

export default LoadingIndicator;