
export type Character = 'boy' | 'girl';

export enum GameModule {
  HOME = 'home',
  QURAN = 'quran',
  KNOWLEDGE = 'knowledge',
  ARABIC = 'arabic',
  PRAYER = 'prayer',
  ADVICE = 'advice'
}

export interface LevelProgress {
  quran30: number;
  quran29: number;
  knowledge: number;
  arabic: number;
}

export interface UserState {
  name: string;
  character: Character;
  stars: number;
  unlockedBadges: string[];
  progress: LevelProgress;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  level: number;
  explanation?: string;
}

export interface AyatChallenge {
  id: string;
  surah: string;
  verse: string;
  continuation: string[];
  correctIndex: number;
  level: number;
  juz: 29 | 30;
}

export interface ArabicQuestion {
  id: string;
  image?: string;
  word: string; // The Arabic word
  translation: string;
  options: string[];
  correctIndex: number;
  level: number;
}
