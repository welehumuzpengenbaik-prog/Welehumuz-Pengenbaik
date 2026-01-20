
import React, { useState } from 'react';
import { QURAN_CHALLENGES } from '../data/gameData';
import { UserState } from '../types';

interface QuranModuleProps {
  user: UserState;
  onBack: () => void;
  onWin: (level: number, juz: 29 | 30) => void;
}

const QuranModule: React.FC<QuranModuleProps> = ({ user, onBack, onWin }) => {
  const [selectedJuz, setSelectedJuz] = useState<29 | 30 | null>(null);
  const [selectedLevel, setSelectedLevel] = useState<number | null>(null);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [showFeedback, setShowFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [isFinished, setIsFinished] = useState(false);

  const challenges = selectedLevel && selectedJuz
    ? QURAN_CHALLENGES.filter(q => q.juz === selectedJuz && q.level === selectedLevel)
    : [];

  const handleLevelSelect = (level: number) => {
    setSelectedLevel(level);
    setCurrentIdx(0);
    setIsFinished(false);
  };

  const handleChoice = (idx: number) => {
    if (idx === challenges[currentIdx].correctIndex) {
      setShowFeedback('correct');
      setTimeout(() => {
        if (currentIdx < challenges.length - 1) {
          setCurrentIdx(currentIdx + 1);
          setShowFeedback(null);
        } else {
          setIsFinished(true);
          onWin(selectedLevel!, selectedJuz!);
        }
      }, 1000);
    } else {
      setShowFeedback('wrong');
      setTimeout(() => setShowFeedback(null), 1000);
    }
  };

  if (!selectedJuz) {
    return (
      <div className="p-6 flex flex-col items-center justify-center h-full">
        <h2 className="text-3xl font-game text-emerald-700 mb-12">Pilih Juz Al-Qur'an</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 w-full max-w-xl">
          <button 
            onClick={() => setSelectedJuz(30)}
            className="bg-white p-10 rounded-3xl shadow-xl border-b-8 border-emerald-400 hover:scale-105 transition-all text-center"
          >
            <div className="text-5xl font-game text-emerald-600 mb-4">30</div>
            <h3 className="text-xl font-bold text-gray-700 uppercase">Juz Amma</h3>
            <p className="text-gray-400 text-sm mt-2">Surah An-Naba s/d An-Nas</p>
          </button>
          <button 
            onClick={() => setSelectedJuz(29)}
            className="bg-white p-10 rounded-3xl shadow-xl border-b-8 border-sky-400 hover:scale-105 transition-all text-center"
          >
            <div className="text-5xl font-game text-sky-600 mb-4">29</div>
            <h3 className="text-xl font-bold text-gray-700 uppercase">Juz Tabarak</h3>
            <p className="text-gray-400 text-sm mt-2">Surah Al-Mulk s/d Al-Mursalat</p>
          </button>
        </div>
        <button onClick={onBack} className="mt-12 text-gray-500 font-game hover:text-gray-700">Kembali ke Beranda</button>
      </div>
    );
  }

  if (!selectedLevel) {
    const userProgress = selectedJuz === 30 ? user.progress.quran30 : user.progress.quran29;
    return (
      <div className="p-6 max-w-4xl mx-auto w-full">
        <button onClick={() => setSelectedJuz(null)} className="mb-6 text-emerald-600 font-game flex items-center gap-2">
            <i className="fa-solid fa-arrow-left"></i> Pilih Juz Lain
        </button>
        <h2 className="text-3xl font-game text-emerald-700 mb-8 text-center">Juz {selectedJuz}: Pilih Level</h2>
        <div className="grid grid-cols-4 sm:grid-cols-5 gap-4">
          {Array.from({ length: 20 }, (_, i) => i + 1).map((lvl) => {
            const isLocked = lvl > userProgress;
            return (
              <button
                key={lvl}
                disabled={isLocked}
                onClick={() => handleLevelSelect(lvl)}
                className={`aspect-square rounded-2xl flex flex-col items-center justify-center font-game transition-all border-b-4 ${
                  isLocked 
                  ? 'bg-gray-100 text-gray-300 border-gray-200' 
                  : 'bg-emerald-500 text-white border-emerald-700 hover:scale-105 active:translate-y-1'
                }`}
              >
                {isLocked ? <i className="fa-solid fa-lock text-xl"></i> : <span className="text-2xl">{lvl}</span>}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  if (isFinished) {
    return (
      <div className="p-8 flex flex-col items-center justify-center h-full text-center">
        <div className="bg-white rounded-3xl p-10 shadow-2xl border-b-8 border-emerald-200 max-w-md">
          <div className="text-6xl mb-6">🌟</div>
          <h2 className="text-3xl font-game text-emerald-600 mb-4">Maa Syaa Allah!</h2>
          <p className="text-gray-600 font-bold mb-8 text-xl">Hafalan Juz {selectedJuz} Level {selectedLevel} Selesai!</p>
          <button onClick={() => setSelectedLevel(null)} className="w-full bg-emerald-500 text-white font-game text-2xl py-4 rounded-2xl shadow-lg">
            Pilih Level Lain
          </button>
        </div>
      </div>
    );
  }

  const challenge = challenges[currentIdx];

  return (
    <div className="p-6 flex flex-col items-center max-w-2xl mx-auto w-full">
        <div className="w-full flex justify-between items-center mb-8">
            <button onClick={() => setSelectedLevel(null)} className="bg-white p-3 rounded-full shadow-md text-emerald-500">
                <i className="fa-solid fa-arrow-left text-2xl"></i>
            </button>
            <div className="bg-emerald-100 px-6 py-2 rounded-full font-bold text-emerald-600 border-2 border-emerald-300">
                Juz {selectedJuz} | Level {selectedLevel}
            </div>
        </div>

        <div className="bg-white rounded-3xl shadow-xl p-8 w-full border-b-8 border-emerald-100 relative">
            {showFeedback === 'correct' && (
                <div className="absolute inset-0 bg-emerald-500/90 rounded-3xl flex items-center justify-center z-10 text-white">
                    <i className="fa-solid fa-star text-7xl animate-bounce"></i>
                </div>
            )}
            
            <p className="text-gray-400 font-bold text-center mb-4">Surah {challenge?.surah || '...'}</p>
            <div className="bg-emerald-50 p-6 rounded-2xl mb-8 text-center" dir="rtl">
                <h3 className="text-3xl font-game text-emerald-700 leading-loose">
                    {challenge?.verse || 'Memuat ayat...'}
                </h3>
            </div>

            <div className="space-y-4" dir="rtl">
                {challenge?.continuation.map((text, i) => (
                    <button
                        key={i}
                        onClick={() => handleChoice(i)}
                        className="w-full p-4 rounded-xl border-2 border-gray-100 hover:border-emerald-400 hover:bg-emerald-50 text-right font-bold text-xl text-gray-700"
                    >
                        {text}
                    </button>
                ))}
            </div>
        </div>
    </div>
  );
};

export default QuranModule;
