import React, { useState } from 'react';
import { Image, Send, Sparkles, Loader2, Video, X } from 'lucide-react';
import { polishPostContent, analyzeImageForCaption } from '../services/geminiService';

interface CreatePostProps {
  onPostCreate: (content: string, file?: File, type?: 'image' | 'video') => void;
}

const CreatePost: React.FC<CreatePostProps> = ({ onPostCreate }) => {
  const [content, setContent] = useState('');
  const [isPolishing, setIsPolishing] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [fileType, setFileType] = useState<'image' | 'video'>('image');
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const handlePolish = async () => {
    if (!content.trim()) return;
    setIsPolishing(true);
    const polished = await polishPostContent(content, 'nepali_english');
    setContent(polished);
    setIsPolishing(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (content.trim() || selectedFile) {
      onPostCreate(content, selectedFile || undefined, selectedFile ? fileType : undefined);
      setContent('');
      setSelectedFile(null);
      setPreviewUrl(null);
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);
      const isVideo = file.type.startsWith('video');
      setFileType(isVideo ? 'video' : 'image');
      setPreviewUrl(URL.createObjectURL(file));

      // Auto caption for images
      if (!isVideo) {
        setIsPolishing(true);
        const caption = await analyzeImageForCaption(file);
        if (caption) {
            // Only add if textarea is empty or user wants it
            if(!content) setContent(caption);
        }
        setIsPolishing(false);
      }
    }
  };

  const removeFile = () => {
      setSelectedFile(null);
      setPreviewUrl(null);
  }

  return (
    <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 p-4 mb-6">
      <form onSubmit={handleSubmit}>
        <div className="flex space-x-3">
          <img 
            src="https://picsum.photos/id/64/100/100" 
            alt="User" 
            className="w-10 h-10 rounded-full object-cover ring-2 ring-red-100 dark:ring-red-900"
          />
          <div className="flex-1">
            <textarea
              className="w-full border-none focus:ring-0 resize-none text-gray-800 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 bg-transparent text-lg"
              placeholder="के छ खबर? (तपाईंको मनमा के छ?)"
              rows={3}
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
            
            {/* Preview Area */}
            {previewUrl && (
                <div className="relative mt-3 rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700">
                    <button 
                        type="button"
                        onClick={removeFile}
                        className="absolute top-2 right-2 bg-black/60 text-white rounded-full p-1 hover:bg-black/80 z-10"
                    >
                        <X className="w-4 h-4" />
                    </button>
                    {fileType === 'video' ? (
                        <video 
                            src={previewUrl} 
                            className="w-full h-auto max-h-64 bg-black" 
                            controls 
                        />
                    ) : (
                        <img 
                            src={previewUrl} 
                            alt="Preview" 
                            className="w-full h-auto max-h-64 object-cover" 
                        />
                    )}
                </div>
            )}
          </div>
        </div>
        
        <div className="flex justify-between items-center mt-3 pt-3 border-t border-gray-100 dark:border-gray-800">
          <div className="flex space-x-2">
             <label className="cursor-pointer p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-blue-600 dark:text-blue-400 transition-colors" title="मिडिया जोड्नुहोस्">
                <input type="file" className="hidden" accept="image/*,video/*" onChange={handleFileChange} />
                <div className="flex items-center space-x-1">
                    <Image className="w-5 h-5" />
                    <span className="text-gray-300">/</span>
                    <Video className="w-5 h-5" />
                </div>
             </label>
             <button
                type="button"
                onClick={handlePolish}
                disabled={isPolishing}
                className="flex items-center space-x-1 p-2 rounded-full hover:bg-purple-50 dark:hover:bg-purple-900/20 text-purple-600 dark:text-purple-400 transition-colors"
                title="नेपालीपन थप्नुहोस्"
             >
                {isPolishing ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
                <span className="text-sm font-medium hidden sm:inline">नेपालीपन</span>
             </button>
          </div>
          
          <button
            type="submit"
            disabled={!content.trim() && !selectedFile}
            className="px-6 py-2 bg-red-600 hover:bg-red-700 text-white rounded-full font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
          >
            <span>पोस्ट</span>
            <Send className="w-4 h-4 ml-2" />
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreatePost;