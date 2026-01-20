
import React, { useState, useEffect } from 'react';
import { GameModule, Character, UserState } from './types';
import HomeView from './views/HomeView';
import QuranModule from './modules/QuranModule';
import KnowledgeModule from './modules/KnowledgeModule';
import ArabicModule from './modules/ArabicModule';
import PrayerModule from './modules/PrayerModule';
import AdviceModule from './modules/AdviceModule';
import LandingView from './views/LandingView';

const App: React.FC = () => {
  const [user, setUser] = useState<UserState | null>(null);
  const [activeModule, setActiveModule] = useState<GameModule>(GameModule.HOME);

  useEffect(() => {
    const savedUser = localStorage.getItem('sahabat_sholeh_user_v2');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleStartGame = (name: string, character: Character) => {
    const newUser: UserState = { 
      name, 
      character, 
      stars: 10, 
      unlockedBadges: [],
      progress: {
        quran30: 1,
        quran29: 1,
        knowledge: 1,
        arabic: 1
      }
    };
    setUser(newUser);
    localStorage.setItem('sahabat_sholeh_user_v2', JSON.stringify(newUser));
  };

  const addStars = (amount: number) => {
    if (!user) return;
    const updated = { ...user, stars: user.stars + amount };
    setUser(updated);
    localStorage.setItem('sahabat_sholeh_user_v2', JSON.stringify(updated));
  };

  const updateProgress = (type: 'quran30' | 'quran29' | 'knowledge' | 'arabic', level: number) => {
    if (!user) return;
    const currentProgress = user.progress[type];
    if (level >= currentProgress) {
        const updated = { 
            ...user, 
            progress: { ...user.progress, [type]: level + 1 } 
        };
        setUser(updated);
        localStorage.setItem('sahabat_sholeh_user_v2', JSON.stringify(updated));
    }
  };

  if (!user) {
    return <LandingView onStart={handleStartGame} />;
  }

  const renderModule = () => {
    switch (activeModule) {
      case GameModule.HOME:
        return <HomeView user={user} onSelectModule={setActiveModule} />;
      case GameModule.QURAN:
        return <QuranModule 
                  user={user}
                  onBack={() => setActiveModule(GameModule.HOME)} 
                  onWin={(level, juz) => {
                      addStars(10);
                      updateProgress(juz === 30 ? 'quran30' : 'quran29', level);
                  }} 
               />;
      case GameModule.KNOWLEDGE:
        return <KnowledgeModule 
                  user={user}
                  onBack={() => setActiveModule(GameModule.HOME)} 
                  onWin={(level) => {
                      addStars(5);
                      updateProgress('knowledge', level);
                  }} 
               />;
      case GameModule.ARABIC:
        return <ArabicModule 
                  user={user}
                  onBack={() => setActiveModule(GameModule.HOME)} 
                  onWin={(level) => {
                      addStars(5);
                      updateProgress('arabic', level);
                  }} 
               />;
      case GameModule.PRAYER:
        return <PrayerModule onBack={() => setActiveModule(GameModule.HOME)} onWin={() => addStars(15)} />;
      case GameModule.ADVICE:
        return <AdviceModule user={user} onBack={() => setActiveModule(GameModule.HOME)} />;
      default:
        return <HomeView user={user} onSelectModule={setActiveModule} />;
    }
  };

  return (
    <div className="min-h-screen relative flex flex-col">
      <div className="bg-white/90 backdrop-blur-md border-b-4 border-amber-400 p-4 sticky top-0 z-50 flex justify-between items-center shadow-md">
        <div className="flex items-center gap-3">
          <div className={`w-12 h-12 rounded-full border-2 border-amber-400 overflow-hidden bg-white shadow-inner`}>
            <img 
              src={user.character === 'boy' ? 'https://picsum.photos/seed/muslimboy/200' : 'https://picsum.photos/seed/muslimgirl/200'} 
              alt="Avatar" 
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <h2 className="font-game text-sky-600 text-lg leading-none">{user.name}</h2>
            <span className="text-xs text-amber-600 font-bold uppercase tracking-wider">Pencari Ilmu</span>
          </div>
        </div>
        <div className="bg-amber-100 px-4 py-2 rounded-full border-2 border-amber-400 flex items-center gap-2">
          <i className="fa-solid fa-star text-amber-500 text-xl"></i>
          <span className="font-game text-amber-700 text-xl">{user.stars}</span>
        </div>
      </div>
      <main className="flex-1 flex flex-col relative">{renderModule()}</main>
      <div className="fixed bottom-0 left-0 w-full h-24 bg-gradient-to-t from-emerald-100 to-transparent -z-10 pointer-events-none"></div>
    </div>
  );
};

export default App;
