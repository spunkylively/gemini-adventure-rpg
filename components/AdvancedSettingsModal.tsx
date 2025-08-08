import React from 'react';
import { AdventureSettings } from '../types';

interface AdvancedSettingsModalProps {
  settings: AdventureSettings;
  onSettingsChange: (newSettings: AdventureSettings) => void;
  onClose: () => void;
  t: {
    title: string;
    close: string;
    textLength: string;
    short: string;
    standard: string;
    long: string;
    creativity: string;
    grounded: string;
    balanced: string;
    imaginative: string;
    imageStyle: string;
    digitalPainting: string;
    anime: string;
    photorealistic: string;
  }
}

const AdvancedSettingsModal: React.FC<AdvancedSettingsModalProps> = ({ settings, onSettingsChange, onClose, t }) => {
    
    const SettingButton = ({ value, settingKey, label }: { value: string, settingKey: keyof AdventureSettings, label: string }) => {
        const isActive = settings[settingKey] === value;
        const baseClasses = "w-full px-4 py-2 text-sm font-medium transition-colors duration-200 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800";
        const activeClasses = "bg-indigo-600 text-white shadow";
        const inactiveClasses = "bg-slate-700 hover:bg-slate-600 text-slate-300";

        return (
            <button
                onClick={() => onSettingsChange({ ...settings, [settingKey]: value })}
                className={`${baseClasses} ${isActive ? activeClasses : inactiveClasses}`}
            >
                {label}
            </button>
        );
    };

    return (
        <div 
            className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in-slide-up"
            onClick={onClose}
        >
            <div 
                className="bg-slate-800 rounded-xl shadow-2xl p-6 m-4 w-full max-w-md text-white border border-slate-700"
                onClick={(e) => e.stopPropagation()} // Prevent closing modal when clicking inside
            >
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-2xl font-cinzel font-semibold">{t.title}</h3>
                    <button onClick={onClose} aria-label={t.close} className="text-slate-400 hover:text-white">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>
                
                <div className="space-y-6">
                    {/* Text Length */}
                    <div>
                        <h4 className="text-lg font-semibold text-slate-200 mb-2">{t.textLength}</h4>
                        <div className="grid grid-cols-3 gap-2">
                            <SettingButton value="short" settingKey="textLength" label={t.short} />
                            <SettingButton value="standard" settingKey="textLength" label={t.standard} />
                            <SettingButton value="long" settingKey="textLength" label={t.long} />
                        </div>
                    </div>

                    {/* Creativity */}
                    <div>
                        <h4 className="text-lg font-semibold text-slate-200 mb-2">{t.creativity}</h4>
                        <div className="grid grid-cols-3 gap-2">
                            <SettingButton value="grounded" settingKey="creativity" label={t.grounded} />
                            <SettingButton value="balanced" settingKey="creativity" label={t.balanced} />
                            <SettingButton value="imaginative" settingKey="creativity" label={t.imaginative} />
                        </div>
                    </div>

                    {/* Image Style */}
                    <div>
                        <h4 className="text-lg font-semibold text-slate-200 mb-2">{t.imageStyle}</h4>
                        <div className="grid grid-cols-3 gap-2">
                           <SettingButton value="digital_painting" settingKey="imageStyle" label={t.digitalPainting} />
                           <SettingButton value="anime" settingKey="imageStyle" label={t.anime} />
                           <SettingButton value="photorealistic" settingKey="imageStyle" label={t.photorealistic} />
                        </div>
                    </div>
                </div>

                <div className="mt-8 text-right">
                     <button
                        onClick={onClose}
                        className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-2 px-6 rounded-lg transition-all duration-300 ease-in-out transform hover:scale-105 shadow-lg"
                    >
                        {t.close}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AdvancedSettingsModal;
