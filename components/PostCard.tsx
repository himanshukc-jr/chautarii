import React, { useState } from 'react';
import { Heart, MessageCircle, Share2, MoreHorizontal, MapPin, BadgeCheck, Lightbulb, Send, Bookmark, Flag, UserPlus, UserCheck } from 'lucide-react';
import { Post, User, Comment } from '../types';
import { generateContext } from '../services/geminiService';

interface PostCardProps {
  post: Post;
  currentUser: User;
  onTagClick?: (tag: string) => void;
}

const PostCard: React.FC<PostCardProps> = ({ post, currentUser, onTagClick }) => {
  const [liked, setLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(post.likes);
  const [bookmarked, setBookmarked] = useState(post.isBookmarked || false);
  const [aiContext, setAiContext] = useState<string | null>(null);
  const [loadingContext, setLoadingContext] = useState(false);
  const [isFollowing, setIsFollowing] = useState(currentUser.following.includes(post.user.id));
  const [showMenu, setShowMenu] = useState(false);
  
  // Comment State
  const [showComments, setShowComments] = useState(false);
  const [comments, setComments] = useState<Comment[]>(post.comments || []);
  const [commentText, setCommentText] = useState('');

  const handleLike = () => {
    setLiked(!liked);
    setLikesCount(liked ? likesCount - 1 : likesCount + 1);
  };

  const handleBookmark = () => {
    setBookmarked(!bookmarked);
  };

  const handleFollow = () => {
    setIsFollowing(!isFollowing);
    // In real app, emit API call
  };

  const handleReport = () => {
      alert("पोस्ट रिपोर्ट गरियो! (Post Reported for review)");
      setShowMenu(false);
  };

  const fetchContext = async () => {
    if (aiContext) return;
    setLoadingContext(true);
    const context = await generateContext(post.content);
    setAiContext(context);
    setLoadingContext(false);
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    const newComment: Comment = {
      id: Date.now().toString(),
      user: currentUser,
      content: commentText,
      timestamp: 'भर्खरै' // Just now in Nepali
    };

    setComments([...comments, newComment]);
    setCommentText('');
  };

  // Helper to highlight hashtags
  const renderContentWithTags = (text: string) => {
    const parts = text.split(/(#\w+)/g);
    return parts.map((part, index) => {
        if (part.startsWith('#')) {
            const tag = part.substring(1); // remove #
            return (
                <span 
                    key={index} 
                    onClick={() => onTagClick?.(tag)}
                    className="text-blue-600 dark:text-blue-400 cursor-pointer hover:underline"
                >
                    {part}
                </span>
            );
        }
        return part;
    });
  };

  return (
    <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 p-4 mb-4 transition-all hover:shadow-md dark:shadow-none relative">
      {/* Header */}
      <div className="flex justify-between items-start mb-3">
        <div className="flex space-x-3">
          <img 
            src={post.user.avatarUrl} 
            alt={post.user.name} 
            className="w-10 h-10 rounded-full object-cover ring-2 ring-gray-50 dark:ring-gray-800"
          />
          <div>
            <div className="flex items-center">
              <h3 className="font-bold text-gray-900 dark:text-gray-100">{post.user.name}</h3>
              {post.user.isVerified && <BadgeCheck className="w-4 h-4 text-blue-500 ml-1" />}
              
              {/* Follow Button (if not current user) */}
              {post.user.id !== currentUser.id && (
                  <button 
                    onClick={handleFollow}
                    className={`ml-2 text-xs font-semibold flex items-center px-2 py-0.5 rounded-full transition-colors ${
                        isFollowing 
                        ? 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300' 
                        : 'bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400'
                    }`}
                  >
                      {isFollowing ? (
                          <>
                            <UserCheck className="w-3 h-3 mr-1" /> फलोइङ
                          </>
                      ) : (
                          <>
                            <UserPlus className="w-3 h-3 mr-1" /> फलो
                          </>
                      )}
                  </button>
              )}
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400">@{post.user.handle} • {post.timestamp}</p>
          </div>
        </div>
        <div className="relative">
            <button 
                onClick={() => setShowMenu(!showMenu)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
            >
                <MoreHorizontal className="w-5 h-5" />
            </button>
            {/* Dropdown Menu */}
            {showMenu && (
                <div className="absolute right-0 top-6 bg-white dark:bg-gray-800 shadow-lg rounded-lg py-1 w-40 border border-gray-100 dark:border-gray-700 z-10">
                    <button 
                        onClick={handleReport}
                        className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 flex items-center"
                    >
                        <Flag className="w-4 h-4 mr-2" />
                        रिपोर्ट गर्नुहोस्
                    </button>
                </div>
            )}
        </div>
      </div>

      {/* Content */}
      <p className="text-gray-800 dark:text-gray-200 mb-3 whitespace-pre-wrap leading-relaxed">
        {renderContentWithTags(post.content)}
      </p>

      {/* Media (Image or Video) */}
      {post.mediaUrl && (
        <div className="rounded-xl overflow-hidden mb-3 border border-gray-100 dark:border-gray-800 bg-gray-100 dark:bg-gray-900">
            {post.mediaType === 'video' ? (
                <video 
                    src={post.mediaUrl} 
                    controls 
                    playsInline
                    className="w-full h-auto max-h-[500px] object-contain bg-black" 
                />
            ) : (
                <img src={post.mediaUrl} alt="Post content" className="w-full h-auto object-cover max-h-96" />
            )}
        </div>
      )}

      {/* Location */}
      {post.location && (
        <div className="flex items-center text-gray-500 dark:text-gray-400 text-sm mb-3">
          <MapPin className="w-4 h-4 mr-1 text-red-500" />
          {post.location}
        </div>
      )}

      {/* AI Context Box */}
      {aiContext && (
          <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-100 dark:border-amber-900/30 rounded-lg p-3 mb-3 flex items-start space-x-2 animate-in fade-in duration-300">
              <Lightbulb className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
              <div>
                  <h4 className="text-xs font-bold text-amber-700 dark:text-amber-500 uppercase tracking-wide">रोचक जानकारी (AI)</h4>
                  <p className="text-sm text-amber-900 dark:text-amber-200">{aiContext}</p>
              </div>
          </div>
      )}

      {/* Actions */}
      <div className="flex items-center justify-between pt-3 border-t border-gray-50 dark:border-gray-800">
        <div className="flex space-x-6">
          <button 
            onClick={handleLike}
            className={`flex items-center space-x-2 transition-all active:scale-95 ${liked ? 'text-red-600' : 'text-gray-500 dark:text-gray-400 hover:text-red-500 dark:hover:text-red-400'}`}
          >
            <Heart className={`w-5 h-5 ${liked ? 'fill-current' : ''}`} />
            <span className="text-sm font-medium">{likesCount}</span>
          </button>
          
          <button 
            onClick={() => setShowComments(!showComments)}
            className={`flex items-center space-x-2 transition-colors ${showComments ? 'text-blue-600' : 'text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400'}`}
          >
            <MessageCircle className="w-5 h-5" />
            <span className="text-sm font-medium">{comments.length}</span>
          </button>
        </div>

        <div className="flex space-x-2">
            {!aiContext && (
                <button 
                    onClick={fetchContext}
                    disabled={loadingContext}
                    className="flex items-center space-x-1 text-amber-600 dark:text-amber-500 hover:bg-amber-50 dark:hover:bg-amber-900/30 px-3 py-1 rounded-full transition-colors text-sm"
                >
                    <Lightbulb className="w-4 h-4" />
                    <span>{loadingContext ? 'खोज्दै...' : 'जानकारी'}</span>
                </button>
            )}
            <button 
              onClick={handleBookmark}
              className={`transition-colors ${bookmarked ? 'text-blue-600' : 'text-gray-400 hover:text-blue-600 dark:hover:text-blue-400'}`}
            >
                <Bookmark className={`w-5 h-5 ${bookmarked ? 'fill-current' : ''}`} />
            </button>
            <button className="text-gray-400 hover:text-green-600 dark:hover:text-green-400">
                <Share2 className="w-5 h-5" />
            </button>
        </div>
      </div>

      {/* Comment Section */}
      {showComments && (
        <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-800 animate-in slide-in-from-top-2 duration-200">
           {/* Comment List */}
           {comments.length > 0 && (
             <div className="space-y-3 mb-4 max-h-60 overflow-y-auto pr-1 custom-scrollbar">
               {comments.map((comment) => (
                 <div key={comment.id} className="flex space-x-2">
                    <img src={comment.user.avatarUrl} className="w-8 h-8 rounded-full flex-shrink-0" alt={comment.user.name} />
                    <div className="bg-gray-50 dark:bg-gray-800 p-2.5 rounded-2xl rounded-tl-none text-sm w-full">
                       <div className="flex justify-between items-baseline">
                         <span className="font-bold text-gray-800 dark:text-gray-200 text-xs">{comment.user.name}</span>
                         <span className="text-gray-400 text-[10px]">{comment.timestamp}</span>
                       </div>
                       <p className="text-gray-700 dark:text-gray-300 mt-1">{comment.content}</p>
                    </div>
                 </div>
               ))}
             </div>
           )}

           {/* Add Comment */}
           <form onSubmit={handleCommentSubmit} className="flex items-center space-x-2">
              <img src={currentUser.avatarUrl} className="w-8 h-8 rounded-full" alt="Me" />
              <div className="flex-1 relative">
                 <input 
                   type="text"
                   value={commentText}
                   onChange={(e) => setCommentText(e.target.value)}
                   placeholder="प्रतिक्रिया दिनुहोस्..." 
                   className="w-full bg-gray-100 dark:bg-gray-800 dark:text-white rounded-full pl-4 pr-10 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 border-none placeholder-gray-500"
                 />
                 <button 
                   type="submit" 
                   disabled={!commentText.trim()}
                   className="absolute right-2 top-1.5 text-blue-600 disabled:opacity-50 hover:text-blue-700"
                 >
                   <Send className="w-4 h-4" />
                 </button>
              </div>
           </form>
        </div>
      )}
    </div>
  );
};

export default PostCard;