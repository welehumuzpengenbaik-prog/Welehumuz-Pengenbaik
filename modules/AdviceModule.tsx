
import React, { useEffect, useState } from 'react';
import { speakText } from '../services/geminiService';
import { UserState } from '../types';
import { DAILY_ADVICES } from '../data/adviceData';

interface AdviceModuleProps {
  user: UserState;
  onBack: () => void;
}

const AdviceModule: React.FC<AdviceModuleProps> = ({ user, onBack }) => {
  const [advice, setAdvice] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [isDaily, setIsDaily] = useState(true);

  // Get a consistent index based on the current date
  const getDailyIndex = () => {
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 0);
    const diff = now.getTime() - start.getTime();
    const oneDay = 1000 * 60 * 60 * 24;
    const dayOfYear = Math.floor(diff / oneDay);
    return dayOfYear % DAILY_ADVICES.length;
  };

  useEffect(() => {
    // Initial daily advice
    const dailyIdx = getDailyIndex();
    setAdvice(DAILY_ADVICES[dailyIdx]);
    setLoading(false);
    
    // Auto-speak first time
    const timer = setTimeout(() => {
      speakText(DAILY_ADVICES[dailyIdx]);
    }, 1000);
    
    return () => clearTimeout(timer);
  }, []);

  const handleShuffle = () => {
    setLoading(true);
    setIsDaily(false);
    const randomIdx = Math.floor(Math.random() * DAILY_ADVICES.length);
    const newAdvice = DAILY_ADVICES[randomIdx];
    
    setTimeout(() => {
      setAdvice(newAdvice);
      setLoading(false);
      speakText(newAdvice);
    }, 500);
  };

  const handleBackToDaily = () => {
    setLoading(true);
    setIsDaily(true);
    const dailyIdx = getDailyIndex();
    setTimeout(() => {
      setAdvice(DAILY_ADVICES[dailyIdx]);
      setLoading(false);
      speakText(DAILY_ADVICES[dailyIdx]);
    }, 500);
  };

  return (
    <div className="p-6 flex flex-col items-center max-w-2xl mx-auto w-full h-full justify-center">
      <div className="w-full flex justify-between items-center mb-8 absolute top-20 max-w-2xl px-6">
        <button onClick={onBack} className="bg-white p-3 rounded-full shadow-md text-pink-500 hover:scale-110 transition-transform">
          <i className="fa-solid fa-arrow-left text-2xl"></i>
        </button>
        <h2 className="font-game text-2xl text-pink-700">
          {isDaily ? 'Nasihat Hari Ini' : 'Nasihat Sholeh'}
        </h2>
        <div className="w-10"></div>
      </div>

      <div className="bg-white rounded-3xl shadow-2xl p-8 w-full border-b-8 border-pink-100 flex flex-col items-center text-center relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-4 left-4 text-pink-100 text-4xl opacity-50">
          <i className="fa-solid fa-quote-left"></i>
        </div>
        <div className="absolute bottom-4 right-4 text-pink-100 text-4xl opacity-50">
          <i className="fa-solid fa-quote-right"></i>
        </div>

        <div className="w-32 h-32 rounded-full border-4 border-pink-200 overflow-hidden mb-8 shadow-lg bg-pink-50 flex items-center justify-center">
          <img 
             src={user.character === 'boy' ? 'https://picsum.photos/seed/muslimboy/200' : 'https://picsum.photos/seed/muslimgirl/200'} 
             alt="Character" 
             className="w-full h-full object-cover"
          />
        </div>

        {loading ? (
          <div className="animate-pulse space-y-4 w-full py-10">
            <div className="h-6 bg-pink-50 rounded-full w-3/4 mx-auto"></div>
            <div className="h-6 bg-pink-50 rounded-full w-1/2 mx-auto"></div>
          </div>
        ) : (
          <div className="w-full transition-all duration-500 transform scale-100">
            <div className="bg-pink-50/50 p-8 rounded-3xl relative mb-8 border-2 border-pink-100 min-h-[160px] flex items-center justify-center">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-white px-6 py-1 rounded-full border-2 border-pink-100 text-pink-500 font-bold text-sm tracking-widest uppercase">
                Sahabat Sholeh Berkata:
              </div>
              <p className="text-2xl font-game text-gray-800 leading-relaxed italic">
                "{advice}"
              </p>
            </div>
            
            <div className="flex gap-4 justify-center">
              <button 
                onClick={() => speakText(advice)}
                className="bg-pink-500 text-white rounded-2xl px-6 py-4 text-xl hover:bg-pink-600 transition-all shadow-lg active:scale-95 flex items-center gap-3"
                title="Dengarkan Suara"
              >
                <i className="fa-solid fa-volume-high"></i>
                <span className="font-game text-sm uppercase">Dengar</span>
              </button>

              <button 
                onClick={handleShuffle}
                className="bg-amber-400 text-amber-900 rounded-2xl px-6 py-4 text-xl hover:bg-amber-500 transition-all shadow-lg active:scale-95 flex items-center gap-3"
                title="Nasihat Lain"
              >
                <i className="fa-solid fa-shuffle"></i>
                <span className="font-game text-sm uppercase">Acak</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {!isDaily && (
        <button 
          onClick={handleBackToDaily}
          className="mt-6 text-pink-400 font-bold hover:text-pink-600 transition-colors flex items-center gap-2"
        >
          <i className="fa-solid fa-calendar-day"></i> Kembali ke Nasihat Utama
        </button>
      )}

      <button 
        onClick={onBack}
        className="mt-10 font-game text-xl text-pink-500 hover:text-pink-700 flex items-center gap-2 transition-transform hover:translate-x-2"
      >
        Lanjut Berpetualang <i className="fa-solid fa-chevron-right"></i>
      </button>
    </div>
  );
};

export default AdviceModule;
