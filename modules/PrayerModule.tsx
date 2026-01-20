
import React, { useState } from 'react';
import { PRAYER_STEPS } from '../data/gameData';
import { speakText } from '../services/geminiService';

interface PrayerModuleProps {
  onBack: () => void;
  onWin: () => void;
}

const PrayerModule: React.FC<PrayerModuleProps> = ({ onBack, onWin }) => {
  const [currentStep, setCurrentStep] = useState(0);

  const handleNext = () => {
    if (currentStep < PRAYER_STEPS.length - 1) {
      const next = currentStep + 1;
      setCurrentStep(next);
      speakText(PRAYER_STEPS[next].name);
    } else {
      onWin();
      onBack();
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) setCurrentStep(currentStep - 1);
  };

  const step = PRAYER_STEPS[currentStep];

  return (
    <div className="p-6 flex flex-col items-center max-w-2xl mx-auto w-full h-full justify-center">
      <div className="w-full flex justify-between items-center mb-8 absolute top-20 max-w-2xl px-6">
        <button onClick={onBack} className="bg-white p-3 rounded-full shadow-md text-purple-500">
          <i className="fa-solid fa-arrow-left text-2xl"></i>
        </button>
        <h2 className="font-game text-2xl text-purple-700">Praktek Sholat</h2>
        <div className="w-10"></div>
      </div>

      <div className="bg-white rounded-3xl shadow-2xl p-8 w-full border-b-8 border-purple-100 flex flex-col items-center">
        <div className="text-9xl mb-8 bg-purple-50 w-48 h-48 rounded-full flex items-center justify-center border-4 border-purple-100 shadow-inner">
          {step.icon}
        </div>
        
        <div className="text-center mb-10">
          <h3 className="text-3xl font-game text-purple-700 mb-4">{step.name}</h3>
          <p className="text-gray-600 font-bold text-lg leading-relaxed">{step.description}</p>
        </div>

        {/* Progress Dots */}
        <div className="flex gap-2 mb-10">
          {PRAYER_STEPS.map((_, i) => (
            <div key={i} className={`h-3 rounded-full transition-all ${i === currentStep ? 'w-8 bg-purple-500' : 'w-3 bg-gray-200'}`}></div>
          ))}
        </div>

        <div className="flex gap-4 w-full">
          <button 
            onClick={handlePrev}
            disabled={currentStep === 0}
            className={`flex-1 font-game text-xl py-4 rounded-2xl border-2 border-purple-200 ${currentStep === 0 ? 'opacity-30 cursor-not-allowed' : 'bg-white text-purple-500 hover:bg-purple-50'}`}
          >
            Kembali
          </button>
          <button 
            onClick={handleNext}
            className="flex-2 w-full bg-purple-500 text-white font-game text-2xl py-4 rounded-2xl shadow-lg hover:bg-purple-600 transform transition-transform active:scale-95"
          >
            {currentStep === PRAYER_STEPS.length - 1 ? 'Selesai ✨' : 'Lanjut →'}
          </button>
        </div>
      </div>
      
      <p className="mt-8 text-purple-400 font-bold text-center">Ikuti gerakannya perlahan ya!</p>
    </div>
  );
};

export default PrayerModule;
