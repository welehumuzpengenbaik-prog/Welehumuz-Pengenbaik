
import React, { useState } from 'react';
import { Character } from '../types';

interface LandingViewProps {
  onStart: (name: string, character: Character) => void;
}

const LandingView: React.FC<LandingViewProps> = ({ onStart }) => {
  const [name, setName] = useState('');
  const [character, setCharacter] = useState<Character>('boy');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onStart(name, character);
    }
  };

  return (
    <div className="min-h-screen bg-sky-400 flex flex-col items-center justify-center p-6 text-white overflow-hidden">
      <div className="animate-bounce mb-8">
        <h1 className="text-4xl md:text-6xl font-game text-center drop-shadow-lg leading-tight">
          Petualangan<br/>Sahabat Sholeh
        </h1>
      </div>

      <div className="bg-white rounded-3xl p-8 shadow-2xl w-full max-w-md text-gray-800">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sky-600 font-bold mb-2">Siapa namamu?</label>
            <input 
              type="text" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl border-2 border-sky-200 focus:border-sky-500 outline-none text-xl font-game"
              placeholder="Ketik disini..."
              required
            />
          </div>

          <div>
            <label className="block text-sky-600 font-bold mb-4">Pilih karaktermu:</label>
            <div className="flex justify-around gap-4">
              <button 
                type="button"
                onClick={() => setCharacter('boy')}
                className={`flex-1 flex flex-col items-center p-4 rounded-2xl border-4 transition-all ${character === 'boy' ? 'border-sky-500 bg-sky-50' : 'border-transparent bg-gray-50'}`}
              >
                <img src="https://picsum.photos/seed/muslimboy/200" alt="Boy" className="w-20 h-20 rounded-full mb-2" />
                <span className="font-bold">Laki-laki</span>
              </button>
              <button 
                type="button"
                onClick={() => setCharacter('girl')}
                className={`flex-1 flex flex-col items-center p-4 rounded-2xl border-4 transition-all ${character === 'girl' ? 'border-pink-500 bg-pink-50' : 'border-transparent bg-gray-50'}`}
              >
                <img src="https://picsum.photos/seed/muslimgirl/200" alt="Girl" className="w-20 h-20 rounded-full mb-2" />
                <span className="font-bold">Perempuan</span>
              </button>
            </div>
          </div>

          <button 
            type="submit"
            className="w-full bg-amber-400 hover:bg-amber-500 text-amber-900 font-game text-2xl py-4 rounded-2xl shadow-lg transform transition-transform hover:scale-105 active:scale-95 btn-bounce"
          >
            Ayo Mulai! <i className="fa-solid fa-play ml-2"></i>
          </button>
        </form>
      </div>

      <p className="mt-8 text-sky-100 text-sm font-bold">Aplikasi Belajar Islam yang Menyenangkan ✨</p>
    </div>
  );
};

export default LandingView;
