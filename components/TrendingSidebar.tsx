import React, { useEffect, useState } from 'react';
import { TrendingUp, Search } from 'lucide-react';
import { getTrendingTopicsAI } from '../services/geminiService';
import { TrendingTopic } from '../types';

const TrendingSidebar: React.FC = () => {
  const [trending, setTrending] = useState<TrendingTopic[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTrending = async () => {
      // Simulate network request for effect
      const data = await getTrendingTopicsAI();
      setTrending(data);
      setLoading(false);
    };
    fetchTrending();
  }, []);

  return (
    <div className="hidden lg:block w-80 fixed right-0 top-0 h-full p-6 border-l border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 transition-colors duration-300">
      {/* Search */}
      <div className="relative mb-6">
        <input 
          type="text" 
          placeholder="चौतारीमा खोज्नुहोस्..." 
          className="w-full pl-10 pr-4 py-2 bg-gray-100 dark:bg-gray-800 dark:text-white border-none rounded-full focus:ring-2 focus:ring-red-200 dark:focus:ring-red-900 text-sm placeholder-gray-500"
        />
        <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
      </div>

      {/* Trending Box */}
      <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4">
        <div className="flex items-center space-x-2 mb-4 border-b border-gray-200 dark:border-gray-700 pb-2">
            <TrendingUp className="w-5 h-5 text-red-600 dark:text-red-500" />
            <h2 className="font-bold text-gray-800 dark:text-white text-lg">नेपालमा चर्चामा</h2>
        </div>

        {loading ? (
          <div className="space-y-4 animate-pulse">
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-2/3"></div>
          </div>
        ) : (
          <div className="space-y-4">
            {trending.map((topic, index) => (
              <div key={index} className="flex justify-between items-start cursor-pointer group">
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-0.5">{topic.category}</p>
                  <p className="font-semibold text-gray-800 dark:text-gray-200 group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors text-sm">#{topic.tag.replace('#', '')}</p>
                  <p className="text-xs text-gray-400 dark:text-gray-500">{topic.count} पोस्टहरू</p>
                </div>
              </div>
            ))}
          </div>
        )}
        
        <button className="w-full text-center text-blue-600 dark:text-blue-400 text-sm mt-4 hover:underline">
            थप हेर्नुहोस्
        </button>
      </div>

      <div className="mt-6 text-xs text-gray-400 dark:text-gray-600 leading-relaxed">
         © 2024 चौतारी इंक. <br/>
         काठमाडौँ, नेपालमा निर्मित ❤️
      </div>
    </div>
  );
};

export default TrendingSidebar;