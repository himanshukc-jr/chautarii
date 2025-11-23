import React, { useState, useRef } from 'react';
import { MapPin, Calendar, Edit2, Save, X, Camera } from 'lucide-react';
import { User } from '../types';

interface ProfileProps {
  user: User;
  onUpdateUser: (updatedUser: User) => void;
}

const Profile: React.FC<ProfileProps> = ({ user, onUpdateUser }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState(user);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSave = () => {
    onUpdateUser(editForm);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditForm(user);
    setIsEditing(false);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files && e.target.files[0]) {
          const newUrl = URL.createObjectURL(e.target.files[0]);
          const updatedUser = { ...user, avatarUrl: newUrl };
          setEditForm(updatedUser);
          onUpdateUser(updatedUser); // Immediately update picture
      }
  };

  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-800 overflow-hidden mb-6">
      {/* Cover Image (Placeholder) */}
      <div className="h-40 bg-gradient-to-r from-red-600 to-blue-600 relative">
        <div className="absolute inset-0 bg-black/20"></div>
      </div>

      <div className="px-6 pb-6 relative">
        {/* Avatar */}
        <div className="absolute -top-16 left-6">
           <div className="relative group cursor-pointer" onClick={() => fileInputRef.current?.click()}>
             <img 
               src={user.avatarUrl} 
               alt={user.name} 
               className="w-32 h-32 rounded-full border-4 border-white dark:border-gray-900 object-cover"
             />
             <div className="absolute inset-0 bg-black/30 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                 <Camera className="w-8 h-8 text-white"/>
             </div>
             <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                accept="image/*" 
                onChange={handleImageChange}
             />
           </div>
        </div>

        {/* Action Button */}
        <div className="flex justify-end pt-4">
          {isEditing ? (
            <div className="flex space-x-2">
                <button 
                    onClick={handleCancel}
                    className="flex items-center space-x-2 px-4 py-2 rounded-full border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                >
                    <X className="w-4 h-4" />
                    <span>रद्द गर्नुहोस्</span>
                </button>
                <button 
                    onClick={handleSave}
                    className="flex items-center space-x-2 px-4 py-2 rounded-full bg-blue-600 text-white hover:bg-blue-700 transition-colors"
                >
                    <Save className="w-4 h-4" />
                    <span>सेभ गर्नुहोस्</span>
                </button>
            </div>
          ) : (
            <button 
                onClick={() => setIsEditing(true)}
                className="flex items-center space-x-2 px-4 py-2 rounded-full border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors font-medium"
            >
                <Edit2 className="w-4 h-4" />
                <span>प्रोफाइल सम्पादन</span>
            </button>
          )}
        </div>

        {/* Info */}
        <div className="mt-4">
           {isEditing ? (
             <div className="space-y-4 max-w-md mt-6 animate-in fade-in">
                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">नाम</label>
                    <input 
                        type="text" 
                        value={editForm.name}
                        onChange={(e) => setEditForm({...editForm, name: e.target.value})}
                        className="w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-2 text-gray-900 dark:text-white"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">बायो (Bio)</label>
                    <textarea 
                        value={editForm.bio || ''}
                        onChange={(e) => setEditForm({...editForm, bio: e.target.value})}
                        className="w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-2 text-gray-900 dark:text-white"
                        rows={3}
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">स्थान</label>
                    <input 
                        type="text" 
                        value={editForm.location || ''}
                        onChange={(e) => setEditForm({...editForm, location: e.target.value})}
                        className="w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-2 text-gray-900 dark:text-white"
                    />
                </div>
             </div>
           ) : (
             <div className="mt-4">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{user.name}</h1>
                <p className="text-gray-500 dark:text-gray-400">@{user.handle}</p>
                
                <p className="mt-4 text-gray-800 dark:text-gray-200 leading-relaxed">
                    {user.bio || "नमस्ते! म चौतारीमा नयाँ छु।"}
                </p>

                <div className="flex flex-wrap items-center gap-4 mt-4 text-sm text-gray-500 dark:text-gray-400">
                    {user.location && (
                        <div className="flex items-center">
                            <MapPin className="w-4 h-4 mr-1" />
                            {user.location}
                        </div>
                    )}
                    <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-1" />
                        २०२४ जनवरी देखि सदस्य
                    </div>
                </div>

                <div className="flex gap-6 mt-6 border-t border-gray-100 dark:border-gray-800 pt-6">
                    <div>
                        <span className="font-bold text-gray-900 dark:text-white">१४५</span>
                        <span className="text-gray-500 dark:text-gray-400 ml-1">फलोइङ</span>
                    </div>
                    <div>
                        <span className="font-bold text-gray-900 dark:text-white">४,०९६</span>
                        <span className="text-gray-500 dark:text-gray-400 ml-1">फलोअर्स</span>
                    </div>
                </div>
             </div>
           )}
        </div>
      </div>
    </div>
  );
};

export default Profile;