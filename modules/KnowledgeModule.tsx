
import React, { useState } from 'react';
import { KNOWLEDGE_QUESTIONS } from '../data/gameData';
import { UserState } from '../types';

interface KnowledgeModuleProps {
  user: UserState;
  onBack: () => void;
  onWin: (level: number) => void;
}

const KnowledgeModule: React.FC<KnowledgeModuleProps> = ({ user, onBack, onWin }) => {
  const [selectedLevel, setSelectedLevel] = useState<number | null>(null);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [showFeedback, setShowFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [isFinished, setIsFinished] = useState(false);

  const questions = selectedLevel 
    ? KNOWLEDGE_QUESTIONS.filter(q => q.level === selectedLevel)
    : [];

  const handleLevelSelect = (level: number) => {
    setSelectedLevel(level);
    setCurrentIdx(0);
    setIsFinished(false);
  };

  const handleAnswer = (idx: number) => {
    if (idx === questions[currentIdx].correctIndex) {
      setShowFeedback('correct');
      setTimeout(() => {
        if (currentIdx < questions.length - 1) {
          setCurrentIdx(currentIdx + 1);
          setShowFeedback(null);
        } else {
          setIsFinished(true);
          onWin(selectedLevel!);
        }
      }, 1000);
    } else {
      setShowFeedback('wrong');
      setTimeout(() => setShowFeedback(null), 1000);
    }
  };

  if (!selectedLevel) {
    return (
      <div className="p-6 max-w-4xl mx-auto w-full">
        <button onClick={onBack} className="mb-6 text-sky-600 font-game flex items-center gap-2">
            <i className="fa-solid fa-arrow-left"></i> Kembali
        </button>
        <h2 className="text-3xl font-game text-sky-700 mb-8 text-center">Pilih Level Kuis</h2>
        <div className="grid grid-cols-4 sm:grid-cols-5 gap-4">
          {Array.from({ length: 20 }, (_, i) => i + 1).map((lvl) => {
            const isLocked = lvl > user.progress.knowledge;
            return (
              <button
                key={lvl}
                disabled={isLocked}
                onClick={() => handleLevelSelect(lvl)}
                className={`aspect-square rounded-2xl flex flex-col items-center justify-center font-game transition-all border-b-4 ${
                  isLocked 
                  ? 'bg-gray-200 text-gray-400 border-gray-300' 
                  : 'bg-amber-400 text-white border-amber-600 hover:scale-105 active:translate-y-1'
                }`}
              >
                {isLocked ? <i className="fa-solid fa-lock text-xl"></i> : <span className="text-2xl">{lvl}</span>}
                <span className="text-[10px] mt-1 uppercase">{isLocked ? 'Kunci' : 'Main'}</span>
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
        <div className="bg-white rounded-3xl p-10 shadow-2xl border-b-8 border-amber-200 max-w-md">
          <div className="text-6xl mb-6">🎉</div>
          <h2 className="text-3xl font-game text-amber-600 mb-4">Level {selectedLevel} Selesai!</h2>
          <p className="text-gray-600 font-bold mb-8 text-xl">Masya Allah, kamu pintar sekali!</p>
          <button onClick={() => setSelectedLevel(null)} className="w-full bg-sky-500 text-white font-game text-2xl py-4 rounded-2xl shadow-lg">
            Pilih Level Lain
          </button>
        </div>
      </div>
    );
  }

  const question = questions[currentIdx];

  return (
    <div className="p-6 flex flex-col items-center max-w-2xl mx-auto w-full">
      <div className="w-full flex justify-between items-center mb-8">
        <button onClick={() => setSelectedLevel(null)} className="bg-white p-3 rounded-full shadow-md text-sky-500">
          <i className="fa-solid fa-arrow-left text-2xl"></i>
        </button>
        <div className="bg-amber-100 px-6 py-2 rounded-full font-bold text-amber-600 border-2 border-amber-300">
          Level {selectedLevel} | {currentIdx + 1} / {questions.length}
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-xl p-8 w-full border-b-8 border-amber-100 relative overflow-hidden">
        {showFeedback === 'correct' && (
          <div className="absolute inset-0 bg-emerald-500/90 flex items-center justify-center z-10 text-white">
            <i className="fa-solid fa-check-circle text-7xl"></i>
          </div>
        )}
        {showFeedback === 'wrong' && (
          <div className="absolute inset-0 bg-red-500/90 flex items-center justify-center z-10 text-white">
            <i className="fa-solid fa-times-circle text-7xl"></i>
          </div>
        )}

        <h3 className="text-2xl font-game text-gray-800 text-center mb-8 leading-relaxed">
          {question?.question || "Memuat soal..."}
        </h3>

        <div className="space-y-4">
          {question?.options.map((opt, i) => (
            <button
              key={i}
              onClick={() => handleAnswer(i)}
              className="w-full text-left p-5 rounded-2xl border-4 border-gray-100 hover:border-sky-400 hover:bg-sky-50 transition-all font-bold text-lg text-gray-700"
            >
              {opt}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default KnowledgeModule;
