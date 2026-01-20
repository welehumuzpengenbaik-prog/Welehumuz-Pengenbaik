
import React, { useState } from 'react';
import { ARABIC_QUESTIONS, HIJAIYAH } from '../data/gameData';
import { UserState } from '../types';
import { speakText } from '../services/geminiService';

interface ArabicModuleProps {
  user: UserState;
  onBack: () => void;
  onWin: (level: number) => void;
}

const ArabicModule: React.FC<ArabicModuleProps> = ({ user, onBack, onWin }) => {
  const [mode, setMode] = useState<'board' | 'quiz' | null>(null);
  const [selectedLevel, setSelectedLevel] = useState<number | null>(null);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [showFeedback, setShowFeedback] = useState<'correct' | 'wrong' | null>(null);

  const questions = selectedLevel 
    ? ARABIC_QUESTIONS.filter(q => q.level === selectedLevel)
    : [];

  const handleAnswer = (idx: number) => {
    if (idx === questions[currentIdx].correctIndex) {
      setShowFeedback('correct');
      speakText(questions[currentIdx].word);
      setTimeout(() => {
        if (currentIdx < questions.length - 1) {
          setCurrentIdx(currentIdx + 1);
          setShowFeedback(null);
        } else {
          onWin(selectedLevel!);
          setMode(null);
          setSelectedLevel(null);
          setShowFeedback(null);
        }
      }, 1500);
    } else {
      setShowFeedback('wrong');
      setTimeout(() => setShowFeedback(null), 1000);
    }
  };

  if (!mode) {
    return (
      <div className="p-6 flex flex-col items-center justify-center h-full">
        <h2 className="text-3xl font-game text-sky-700 mb-12">Belajar Bahasa Arab</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 w-full max-w-xl">
          <button 
            onClick={() => setMode('board')}
            className="bg-white p-10 rounded-3xl shadow-xl border-b-8 border-sky-400 hover:scale-105 transition-all text-center"
          >
            <div className="text-5xl mb-4">🔤</div>
            <h3 className="text-xl font-bold text-gray-700">Papan Hijaiyah</h3>
            <p className="text-gray-400 text-sm mt-2">Mengenal huruf dasar</p>
          </button>
          <button 
            onClick={() => setMode('quiz')}
            className="bg-white p-10 rounded-3xl shadow-xl border-b-8 border-amber-400 hover:scale-105 transition-all text-center"
          >
            <div className="text-5xl mb-4">❓</div>
            <h3 className="text-xl font-bold text-gray-700">Kuis Kosakata</h3>
            <p className="text-gray-400 text-sm mt-2">Tebak arti kata Arab</p>
          </button>
        </div>
        <button onClick={onBack} className="mt-12 text-gray-500 font-game hover:text-gray-700">Kembali</button>
      </div>
    );
  }

  if (mode === 'board') {
    return (
      <div className="p-6 max-w-4xl mx-auto w-full">
        <button onClick={() => setMode(null)} className="mb-6 text-sky-600 font-game flex items-center gap-2">
            <i className="fa-solid fa-arrow-left"></i> Kembali
        </button>
        <div className="bg-white rounded-3xl shadow-xl p-8 grid grid-cols-5 sm:grid-cols-7 gap-4">
          {HIJAIYAH.map((char, i) => (
            <button key={i} onClick={() => speakText(char)} className="aspect-square bg-sky-50 border-2 border-sky-100 rounded-xl text-2xl font-game text-sky-600 hover:bg-sky-500 hover:text-white transition-colors">
              {char}
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (!selectedLevel) {
    return (
      <div className="p-6 max-w-4xl mx-auto w-full">
        <button onClick={() => setMode(null)} className="mb-6 text-sky-600 font-game flex items-center gap-2">
            <i className="fa-solid fa-arrow-left"></i> Pilih Mode
        </button>
        <h2 className="text-3xl font-game text-amber-700 mb-8 text-center">Tebak Kosakata: Pilih Level</h2>
        <div className="grid grid-cols-4 sm:grid-cols-5 gap-4">
          {Array.from({ length: 20 }, (_, i) => i + 1).map((lvl) => {
            const isLocked = lvl > user.progress.arabic;
            return (
              <button
                key={lvl}
                disabled={isLocked}
                onClick={() => { setSelectedLevel(lvl); setCurrentIdx(0); }}
                className={`aspect-square rounded-2xl flex flex-col items-center justify-center font-game transition-all border-b-4 ${
                  isLocked 
                  ? 'bg-gray-200 text-gray-300 border-gray-200' 
                  : 'bg-amber-400 text-white border-amber-600 hover:scale-105'
                }`}
              >
                {isLocked ? <i className="fa-solid fa-lock"></i> : lvl}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  const question = questions[currentIdx];

  return (
    <div className="p-6 flex flex-col items-center max-w-2xl mx-auto w-full">
      <div className="w-full flex justify-between items-center mb-8">
        <button onClick={() => setSelectedLevel(null)} className="bg-white p-3 rounded-full shadow-md text-amber-500">
          <i className="fa-solid fa-arrow-left text-2xl"></i>
        </button>
        <div className="bg-amber-100 px-6 py-2 rounded-full font-bold text-amber-600">
          Level {selectedLevel} | {currentIdx + 1} / {questions.length}
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-xl p-8 w-full border-b-8 border-amber-100 text-center relative overflow-hidden">
        {showFeedback === 'correct' && (
            <div className="absolute inset-0 bg-emerald-500/90 flex items-center justify-center z-10 text-white">
                <i className="fa-solid fa-thumbs-up text-7xl animate-bounce"></i>
            </div>
        )}
        
        <p className="text-gray-400 font-bold mb-4 uppercase tracking-widest">Apa arti dari kata ini?</p>
        <h3 className="text-6xl font-game text-sky-600 mb-10" dir="rtl">{question?.word || '...'}</h3>

        <div className="grid grid-cols-1 gap-4">
          {question?.options.map((opt, i) => (
            <button
              key={i}
              onClick={() => handleAnswer(i)}
              className="w-full p-5 rounded-2xl border-2 border-gray-100 hover:border-amber-400 hover:bg-amber-50 font-bold text-xl text-gray-700"
            >
              {opt}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ArabicModule;
