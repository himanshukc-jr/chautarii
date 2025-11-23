import React, { useState, useRef } from 'react';
import { Plus, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { User, Story } from '../types';

interface StoriesProps {
  currentUser: User;
  stories: Story[];
  onAddStory: (file: File) => void;
}

const Stories: React.FC<StoriesProps> = ({ currentUser, stories, onAddStory }) => {
  const [viewingStoryIndex, setViewingStoryIndex] = useState<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Group stories by user (simplified for this demo: just showing individual story items)
  // In a real app, you'd group multiple stories per user.
  
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onAddStory(e.target.files[0]);
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (viewingStoryIndex !== null && viewingStoryIndex < stories.length - 1) {
        setViewingStoryIndex(viewingStoryIndex + 1);
    } else {
        setViewingStoryIndex(null);
    }
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (viewingStoryIndex !== null && viewingStoryIndex > 0) {
        setViewingStoryIndex(viewingStoryIndex - 1);
    }
  };

  return (
    <div className="mb-6">
      <div className="flex space-x-4 overflow-x-auto pb-4 no-scrollbar">
        {/* Add Story Button */}
        <div className="flex flex-col items-center flex-shrink-0 cursor-pointer" onClick={() => fileInputRef.current?.click()}>
          <div className="relative w-16 h-16 mb-2">
            <div className="w-16 h-16 rounded-full p-[2px] border-2 border-gray-200 dark:border-gray-700">
                <img 
                    src={currentUser.avatarUrl} 
                    alt="Add Story" 
                    className="w-full h-full rounded-full object-cover opacity-80"
                />
            </div>
            <div className="absolute bottom-0 right-0 bg-blue-600 text-white rounded-full p-1 border-2 border-white dark:border-gray-900">
              <Plus className="w-3 h-3" />
            </div>
          </div>
          <span className="text-xs text-gray-600 dark:text-gray-300 font-medium">तपाईंको स्टोरी</span>
          <input 
            type="file" 
            ref={fileInputRef} 
            className="hidden" 
            accept="image/*,video/*"
            onChange={handleFileChange}
          />
        </div>

        {/* Stories List */}
        {stories.map((story, index) => (
          <div 
            key={story.id} 
            className="flex flex-col items-center flex-shrink-0 cursor-pointer"
            onClick={() => setViewingStoryIndex(index)}
          >
            <div className="w-16 h-16 rounded-full p-[2px] bg-gradient-to-tr from-yellow-400 to-red-600 mb-2">
              <div className="bg-white dark:bg-gray-900 rounded-full p-[2px] w-full h-full">
                <img 
                    src={story.user.avatarUrl} 
                    alt={story.user.name} 
                    className="w-full h-full rounded-full object-cover"
                />
              </div>
            </div>
            <span className="text-xs text-gray-600 dark:text-gray-300 font-medium w-16 truncate text-center">
                {story.user.name.split(' ')[0]}
            </span>
          </div>
        ))}
      </div>

      {/* Full Screen Story Viewer */}
      {viewingStoryIndex !== null && (
        <div className="fixed inset-0 z-50 bg-black flex items-center justify-center">
            <div className="absolute top-4 right-4 z-50">
                <button onClick={() => setViewingStoryIndex(null)}>
                    <X className="w-8 h-8 text-white" />
                </button>
            </div>
            
            {/* Progress Bar */}
            <div className="absolute top-2 left-2 right-2 flex space-x-1 z-50">
                {stories.map((_, idx) => (
                    <div key={idx} className="h-1 flex-1 bg-gray-600 rounded-full overflow-hidden">
                        <div 
                            className={`h-full bg-white transition-all duration-300 ${
                                idx === viewingStoryIndex ? 'w-full' : idx < viewingStoryIndex ? 'w-full' : 'w-0'
                            }`} 
                        />
                    </div>
                ))}
            </div>

            {/* Content */}
            <div className="relative w-full h-full md:max-w-md md:h-[90vh] bg-gray-900 md:rounded-xl overflow-hidden" onClick={handleNext}>
                <div className="absolute top-6 left-4 flex items-center z-40">
                    <img src={stories[viewingStoryIndex].user.avatarUrl} className="w-8 h-8 rounded-full border border-white" />
                    <span className="text-white ml-2 font-semibold text-sm shadow-black drop-shadow-md">
                        {stories[viewingStoryIndex].user.name}
                    </span>
                    <span className="text-gray-300 text-xs ml-2">
                        {stories[viewingStoryIndex].timestamp}
                    </span>
                </div>

                {stories[viewingStoryIndex].mediaType === 'video' ? (
                    <video 
                        src={stories[viewingStoryIndex].mediaUrl} 
                        className="w-full h-full object-cover"
                        autoPlay 
                        playsInline
                        loop
                    />
                ) : (
                    <img 
                        src={stories[viewingStoryIndex].mediaUrl} 
                        className="w-full h-full object-cover"
                    />
                )}
                
                {/* Controls */}
                <button 
                    onClick={handlePrev} 
                    className="absolute left-0 top-0 bottom-0 w-1/4 z-30 opacity-0 hover:opacity-100 flex items-center justify-start pl-2"
                >
                    <div className="bg-black/20 p-2 rounded-full"><ChevronLeft className="text-white" /></div>
                </button>
            </div>
        </div>
      )}
    </div>
  );
};

export default Stories;