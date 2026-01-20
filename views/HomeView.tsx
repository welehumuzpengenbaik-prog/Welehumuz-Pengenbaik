
import React from 'react';
import { GameModule, UserState } from '../types';

interface HomeViewProps {
  user: UserState;
  onSelectModule: (module: GameModule) => void;
}

const HomeView: React.FC<HomeViewProps> = ({ user, onSelectModule }) => {
  const modules = [
    { id: GameModule.QURAN, name: 'Sambung Ayat', icon: 'fa-book-quran', color: 'bg-emerald-500', desc: 'Melatih hafalan Al-Qur\'an' },
    { id: GameModule.KNOWLEDGE, name: 'Kuis Pintar', icon: 'fa-lightbulb', color: 'bg-amber-500', desc: 'Wawasan dasar Islam' },
    { id: GameModule.ARABIC, name: 'Bahasa Arab', icon: 'fa-language', color: 'bg-sky-500', desc: 'Belajar huruf Hijaiyah' },
    { id: GameModule.PRAYER, name: 'Praktek Sholat', icon: 'fa-mosque', color: 'bg-purple-500', desc: 'Panduan tata cara sholat' },
    { id: GameModule.ADVICE, name: 'Nasihat Harian', icon: 'fa-heart', color: 'bg-pink-500', desc: 'Hadits & motivasi islami' },
  ];

  return (
    <div className="p-6 pb-20 max-w-4xl mx-auto w-full">
      <div className="mb-8">
        <h2 className="text-3xl font-game text-sky-700">Assalamu'alaikum, {user.name}! 👋</h2>
        <p className="text-gray-600 mt-2 font-semibold">Mau petualangan apa kita hari ini?</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {modules.map((m) => (
          <button 
            key={m.id}
            onClick={() => onSelectModule(m.id)}
            className="group relative bg-white rounded-3xl p-6 shadow-xl border-b-8 border-black/10 hover:translate-y-1 transition-all text-left overflow-hidden flex items-center gap-6"
          >
            <div className={`${m.color} w-20 h-20 rounded-2xl flex items-center justify-center text-white text-3xl shadow-lg`}>
              <i className={`fa-solid ${m.icon}`}></i>
            </div>
            <div>
              <h3 className="font-game text-2xl text-gray-800">{m.name}</h3>
              <p className="text-gray-500 font-medium">{m.desc}</p>
            </div>
            <div className="absolute top-0 right-0 p-2 opacity-5">
              <i className={`fa-solid ${m.icon} text-6xl`}></i>
            </div>
          </button>
        ))}
      </div>

      <div className="mt-12 bg-white/50 border-2 border-dashed border-sky-300 rounded-3xl p-8 text-center">
        <h4 className="font-game text-sky-600 text-xl mb-4">Misi Hari Ini:</h4>
        <div className="flex items-center justify-center gap-4 bg-white p-4 rounded-2xl shadow-sm">
          <div className="w-10 h-10 rounded-full bg-sky-100 flex items-center justify-center">
            <i className="fa-solid fa-check text-sky-500"></i>
          </div>
          <p className="font-bold text-gray-700">Selesaikan 1 kuis untuk dapat 10 bintang extra!</p>
        </div>
      </div>
    </div>
  );
};

export default HomeView;
