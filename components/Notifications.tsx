import React from 'react';
import { Heart, MessageCircle, UserPlus, Bell } from 'lucide-react';
import { Notification } from '../types';

const MOCK_NOTIFICATIONS: Notification[] = [
    {
        id: '1',
        type: 'like',
        message: 'सुगम पोखरेलले तपाईंको तस्बिर मन पराउनुभयो।',
        timestamp: '२ मिनेट अघि',
        read: false,
        user: { id: 'u_sugam', name: 'सुगम पोखरेल', handle: 'sugam_music', avatarUrl: 'https://ui-avatars.com/api/?name=Sugam+Pokhrel&background=random', following: [] }
    },
    {
        id: '2',
        type: 'comment',
        message: 'सीता शर्माले टिप्पणी गर्नुभयो: "कति राम्रो ठाउँ!"',
        timestamp: '१० मिनेट अघि',
        read: false,
        user: { id: 'u_sita', name: 'सीता शर्मा', handle: 'sita_teacher', avatarUrl: 'https://ui-avatars.com/api/?name=Sita+Sharma&background=random', following: [] }
    },
    {
        id: '3',
        type: 'follow',
        message: 'हरि किसानले तपाईंलाई फलो गर्न थाल्नुभयो।',
        timestamp: '१ घण्टा अघि',
        read: true,
        user: { id: 'u_hari', name: 'हरि किसान', handle: 'hari_agro', avatarUrl: 'https://ui-avatars.com/api/?name=Hari+Kisan&background=random', following: [] }
    },
    {
        id: '4',
        type: 'system',
        message: 'चौतारीमा स्वागत छ! आफ्नो प्रोफाइल पूरा गर्नुहोस्।',
        timestamp: '१ दिन अघि',
        read: true
    }
];

const Notifications: React.FC = () => {
  return (
    <div className="max-w-2xl mx-auto pb-20">
      <div className="flex items-center space-x-2 mb-6 px-4 pt-4 lg:px-0">
        <Bell className="w-6 h-6 text-red-600" />
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">सूचनाहरू (Notifications)</h1>
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
        {MOCK_NOTIFICATIONS.map((notif) => (
          <div 
            key={notif.id} 
            className={`p-4 border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors flex items-start space-x-4 ${!notif.read ? 'bg-blue-50/50 dark:bg-blue-900/10' : ''}`}
          >
             {/* Icon based on type */}
             <div className="mt-1">
                {notif.type === 'like' && <div className="p-2 bg-red-100 text-red-600 rounded-full"><Heart className="w-4 h-4 fill-current"/></div>}
                {notif.type === 'comment' && <div className="p-2 bg-blue-100 text-blue-600 rounded-full"><MessageCircle className="w-4 h-4 fill-current"/></div>}
                {notif.type === 'follow' && <div className="p-2 bg-green-100 text-green-600 rounded-full"><UserPlus className="w-4 h-4"/></div>}
                {notif.type === 'system' && <div className="p-2 bg-gray-100 text-gray-600 rounded-full"><Bell className="w-4 h-4"/></div>}
             </div>

             <div className="flex-1">
                <div className="flex justify-between items-start">
                    <p className="text-sm text-gray-800 dark:text-gray-200 leading-relaxed">
                        {notif.user && <span className="font-bold">{notif.user.name} </span>}
                        {notif.message.replace(notif.user?.name || '', '')}
                    </p>
                    <span className="text-xs text-gray-400 whitespace-nowrap ml-2">{notif.timestamp}</span>
                </div>
                {notif.type === 'follow' && (
                    <button className="mt-2 text-xs bg-red-600 text-white px-3 py-1 rounded-full font-medium hover:bg-red-700">
                        फलो ब्याक
                    </button>
                )}
             </div>
             
             {!notif.read && (
                 <div className="w-2 h-2 bg-red-600 rounded-full mt-2"></div>
             )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Notifications;