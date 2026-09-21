import React from 'react';
import { useApp } from '../context/AppContext';
import { Home, Compass, MapPin, Car, User } from 'lucide-react';
import { ActiveTab } from '../types';

export const BottomNav: React.FC = () => {
  const { activeTab, setActiveTab, t } = useApp();

  const navItems: { id: ActiveTab; label: string; icon: React.FC<{ className?: string }> }[] = [
    { id: 'home', label: t.navHome, icon: Home },
    { id: 'explore', label: t.navExplore, icon: Compass },
    { id: 'map', label: t.navMap, icon: MapPin },
    { id: 'mv-go', label: t.navMvGo || 'MV GO', icon: Car },
    { id: 'profile', label: t.navProfile, icon: User },
  ];

  return (
    <nav 
      id="bottom-navigation-bar"
      className="fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-lg border-t border-slate-200/90 shadow-lg sm:max-w-md sm:mx-auto sm:rounded-t-2xl sm:border-x transition-all"
    >
      <div className="grid grid-cols-5 h-16 items-center px-1">
        {navItems.map(item => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          const isMvGo = item.id === 'mv-go';

          return (
            <button
              key={item.id}
              id={`nav-tab-${item.id}`}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center justify-center py-1 relative group transition-all ${
                isActive ? 'text-[#0284C7]' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <div className="relative">
                <Icon
                  className={`w-5 h-5 transition-transform group-active:scale-95 ${
                    isActive ? 'stroke-[2.5px]' : 'stroke-2'
                  }`}
                />
                {isMvGo && (
                  <span className="absolute -top-1 -right-2 bg-sky-500 text-white font-extrabold text-[8px] px-1 py-0.2 rounded-full leading-none">
                    GO
                  </span>
                )}
              </div>
              <span
                className={`text-[10px] font-semibold mt-1 tracking-tight truncate max-w-full px-1 ${
                  isActive ? 'font-bold text-[#0284C7]' : 'text-slate-500'
                }`}
              >
                {item.label}
              </span>
              {isActive && (
                <div className="absolute -bottom-1 w-6 h-0.5 bg-[#0284C7] rounded-full" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
