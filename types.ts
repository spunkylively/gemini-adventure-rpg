export interface Scene {
  description: string;
  choices: string[];
  imageUrl: string;
  isGameOver: boolean;
}

export enum GameState {
  START_SCREEN,
  LOADING,
  PLAYING,
  GAME_OVER,
  ERROR,
}

export type Language = 'en' | 'ja';

export interface AdventureSettings {
  textLength: 'short' | 'standard' | 'long';
  creativity: 'grounded' | 'balanced' | 'imaginative';
  imageStyle: 'digital_painting' | 'anime' | 'photorealistic';
}