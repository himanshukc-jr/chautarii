import React from 'react';
import { Home, Compass, Bell, User, MessageSquare, Mountain, MessageCircle, Moon, Sun, LogOut } from 'lucide-react';
import { ViewState } from '../types';

interface SidebarProps {
  currentView: ViewState;
  setView: (view: ViewState) => void;
  isMobile: boolean;
  darkMode: boolean;
  toggleDarkMode: () => void;
  onLogout?: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setView, isMobile, darkMode, toggleDarkMode, onLogout }) => {
  const navItems = [
    { id: ViewState.FEED, label: 'गृहपृष्ठ', icon: Home }, // Home
    { id: ViewState.EXPLORE, label: 'अन्वेषण', icon: Compass }, // Explore
    { id: ViewState.MESSAGES, label: 'सन्देशहरू', icon: MessageCircle }, // Messages
    { id: ViewState.SHERPA_CHAT, label: 'AI साथी', icon: MessageSquare }, // Sherpa Chat
    { id: ViewState.NOTIFICATIONS, label: 'सूचनाहरू', icon: Bell }, // Notifications
    { id: ViewState.PROFILE, label: 'प्रोफाइल', icon: User }, // Profile
  ];

  return (
    <div className={`
      ${isMobile ? 'fixed bottom-0 left-0 w-full h-16 flex-row justify-around items-center border-t' : 'fixed left-0 top-0 h-full w-64 flex-col border-r'} 
      dark:bg-gray-900 dark:border-gray-800 bg-white border-gray-200 z-50 flex shadow-sm transition-colors duration-300
    `}>
      {!isMobile && (
        <div className="p-6 flex items-center space-x-3">
            <div className="bg-red-600 p-2 rounded-lg">
                <Mountain className="text-white w-6 h-6" />
            </div>
            <div>
                 <h1 className="text-xl font-bold text-red-700 dark:text-red-500 tracking-tight">Chautari</h1>
                 <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">चौतारी</span>
            </div>
        </div>
      )}

      <nav className={`flex ${isMobile ? 'w-full justify-around' : 'flex-col px-4 space-y-2'}`}>
        {navItems.map((item) => {
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setView(item.id)}
              className={`
                flex items-center 
                ${isMobile ? 'flex-col p-2 text-xs' : 'flex-row p-3 text-base space-x-3 rounded-xl'}
                transition-all duration-200
                ${isActive 
                  ? 'text-red-600 bg-red-50 dark:bg-red-900/20 dark:text-red-400 font-semibold' 
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-gray-200'}
              `}
            >
              <item.icon className={`${isMobile ? 'w-6 h-6 mb-1' : 'w-5 h-5'}`} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {!isMobile && (
        <div className="mt-auto p-6 space-y-4">
           {/* Dark Mode Toggle */}
           <button 
             onClick={toggleDarkMode}
             className="w-full flex items-center space-x-3 p-3 rounded-xl text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
           >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              <span>{darkMode ? 'लाइट मोड' : 'डार्क मोड'}</span>
           </button>
           
           {/* Logout */}
           <button 
             onClick={onLogout}
             className="w-full flex items-center space-x-3 p-3 rounded-xl text-gray-600 dark:text-gray-400 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-600 transition-colors"
           >
              <LogOut className="w-5 h-5" />
              <span>लग आउट (Logout)</span>
           </button>
        </div>
      )}
    </div>
  );
};

export default Sidebar;