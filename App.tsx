import React, { useState, useEffect, useRef } from 'react';
import Sidebar from './components/Sidebar';
import CreatePost from './components/CreatePost';
import PostCard from './components/PostCard';
import TrendingSidebar from './components/TrendingSidebar';
import AIChat from './components/AIChat';
import Profile from './components/Profile';
import DirectMessages from './components/DirectMessages';
import Stories from './components/Stories';
import Notifications from './components/Notifications';
import Login from './components/Login';
import Signup from './components/Signup';
import { Post, User, ViewState, Story } from './types';
import { Mountain, Loader2, RefreshCw, XCircle } from 'lucide-react';

// Mock Users (Specific names requested)
const MOCK_USERS: Record<string, User> = {
    u_subin: { id: 'u_subin', name: 'सुबिन श्रेष्ठ', handle: 'subin_tech', avatarUrl: 'https://ui-avatars.com/api/?name=Subin+Shrestha&background=0D8ABC&color=fff', isVerified: false, bio: 'Tech enthusiast from Lalitpur', following: [] },
    u_shishir: { id: 'u_shishir', name: 'शिशिर भण्डारी', handle: 'shishir_clicks', avatarUrl: 'https://ui-avatars.com/api/?name=Shishir+B&background=random', isVerified: true, bio: 'Photographer 📸', following: [] },
    u_gita: { id: 'u_gita', name: 'गीता पौडेल', handle: 'gita_student', avatarUrl: 'https://ui-avatars.com/api/?name=Gita+Poudel&background=random', isVerified: false, bio: 'Student at TU', following: [] },
    u_sita: { id: 'u_sita', name: 'सीता शर्मा', handle: 'sita_teacher', avatarUrl: 'https://ui-avatars.com/api/?name=Sita+Sharma&background=random', isVerified: false, bio: 'Teaching is my passion', following: [] },
    u_sugam: { id: 'u_sugam', name: 'सुगम पोखरेल', handle: 'sugam_music', avatarUrl: 'https://ui-avatars.com/api/?name=Sugam+Pokhrel&background=random', isVerified: true, bio: 'Music Lover 🎵', following: [] },
    u_sudeep: { id: 'u_sudeep', name: 'सुदीप खड्का', handle: 'sudeep_gamer', avatarUrl: 'https://ui-avatars.com/api/?name=Sudeep+K&background=random', isVerified: false, bio: 'Gamer 🎮', following: [] },
    u_hari: { id: 'u_hari', name: 'हरि किसान', handle: 'hari_agro', avatarUrl: 'https://ui-avatars.com/api/?name=Hari+Kisan&background=random', isVerified: false, bio: 'Proud Farmer 🌾', following: [] },
    u_shyam: { id: 'u_shyam', name: 'श्याम किराना', handle: 'shyam_shop', avatarUrl: 'https://ui-avatars.com/api/?name=Shyam+K&background=random', isVerified: false, bio: 'Shopkeeper', following: [] },
    u_ramesh: { id: 'u_ramesh', name: 'रमेश गुरुङ', handle: 'ramesh_trek', avatarUrl: 'https://ui-avatars.com/api/?name=Ramesh+G&background=random', isVerified: true, bio: 'Trekking Guide 🏔️', following: [] },
    u_sarita: { id: 'u_sarita', name: 'सरिता मगर', handle: 'sarita_dance', avatarUrl: 'https://ui-avatars.com/api/?name=Sarita+M&background=random', isVerified: false, bio: 'Traditional Dancer 💃', following: [] },
};

// Initial Posts with requested people
const INITIAL_POSTS: Post[] = [
  {
    id: 'p1',
    user: MOCK_USERS.u_shishir,
    content: 'आजको सूर्योदय नगरकोटबाट! कस्तो राम्रो दृश्य। ☀️📸 #Nagarkot #Sunrise #Nepal',
    mediaUrl: 'https://picsum.photos/id/29/800/600',
    mediaType: 'image',
    likes: 120,
    comments: [],
    timestamp: '२ घण्टा अघि',
    location: 'Nagarkot',
    tags: ['Nagarkot', 'Sunrise', 'Nepal']
  },
  {
    id: 'p2',
    user: MOCK_USERS.u_subin,
    content: 'नयाँ ग्याजेट बजारमा आएछ! कसैले चलाउनुभएको छ? #TechNepal #Gadgets',
    likes: 45,
    comments: [],
    timestamp: '३ घण्टा अघि',
    location: 'Lalitpur',
    tags: ['TechNepal', 'Gadgets']
  },
  {
    id: 'p3',
    user: MOCK_USERS.u_sugam,
    content: 'नयाँ गीतको रेकर्डिङ सकियो। चाडै आउँदैछ! 🎤🎸 #Music #NepalPop',
    likes: 540,
    comments: [],
    timestamp: '५ घण्टा अघि',
    location: 'Kathmandu',
    tags: ['Music', 'NepalPop']
  },
  {
    id: 'p4',
    user: MOCK_USERS.u_hari,
    content: 'यसपालि धान राम्रो फलेको छ। भगवानको कृपा! 🌾🙏 #Agriculture #Nepal',
    likes: 210,
    comments: [],
    timestamp: '६ घण्टा अघि',
    location: 'Chitwan',
    tags: ['Agriculture', 'Nepal']
  },
  {
    id: 'p5',
    user: MOCK_USERS.u_ramesh,
    content: 'अन्नपूर्ण बेस क्याम्पको यात्रा सुरु गरियो। कोही आउन चाहनुहुन्छ? 🏔️ #Trekking #ABC',
    mediaUrl: 'https://picsum.photos/id/1036/800/600',
    mediaType: 'image',
    likes: 300,
    comments: [],
    timestamp: '१ दिन अघि',
    location: 'Pokhara',
    tags: ['Trekking', 'ABC']
  }
];

// Mock Stories
const MOCK_STORIES: Story[] = [
    { id: 's1', userId: 'u_gita', user: MOCK_USERS.u_gita, mediaUrl: 'https://picsum.photos/id/10/400/800', mediaType: 'image', timestamp: '१ घण्टा' },
    { id: 's2', userId: 'u_sudeep', user: MOCK_USERS.u_sudeep, mediaUrl: 'https://picsum.photos/id/22/400/800', mediaType: 'image', timestamp: '३ घण्टा' },
    { id: 's3', userId: 'u_sarita', user: MOCK_USERS.u_sarita, mediaUrl: 'https://picsum.photos/id/129/400/800', mediaType: 'image', timestamp: '५ घण्टा' }
];

function App() {
  // Auth State
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isAuthChecking, setIsAuthChecking] = useState(true);
  const [authView, setAuthView] = useState<'login' | 'signup'>('login');

  // App State
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.FEED);
  const [posts, setPosts] = useState<Post[]>(INITIAL_POSTS);
  const [stories, setStories] = useState<Story[]>(MOCK_STORIES);
  const [isMobile, setIsMobile] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  // Feed Filter State
  const [feedTab, setFeedTab] = useState<'all' | 'following'>('all');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  // Refresh State
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [startY, setStartY] = useState(0);
  const [pullDistance, setPullDistance] = useState(0);
  const feedRef = useRef<HTMLDivElement>(null);

  // Check Auth on Mount
  useEffect(() => {
    const session = localStorage.getItem('chautari_session');
    if (session) {
        setCurrentUser(JSON.parse(session));
    }
    setIsAuthChecking(false);
  }, []);

  // Dark Mode Toggle Effect
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Responsive check
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Pull to refresh handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    if (window.scrollY === 0) setStartY(e.touches[0].clientY);
  };
  const handleTouchMove = (e: React.TouchEvent) => {
    if (startY > 0 && window.scrollY === 0) {
      const distance = e.touches[0].clientY - startY;
      if (distance > 0) setPullDistance(Math.min(distance, 150));
    }
  };
  const handleTouchEnd = () => {
    if (pullDistance > 80) handleRefresh();
    setStartY(0);
    setPullDistance(0);
  };
  const handleRefresh = async () => {
    setIsRefreshing(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    // Add dummy post
    const randomUser = Object.values(MOCK_USERS)[Math.floor(Math.random() * Object.values(MOCK_USERS).length)];
    const randomPost: Post = {
       id: `fresh_${Date.now()}`,
       user: randomUser,
       content: 'भर्खरै अपडेट गरिएको! चौतारीमा रमाउनुहोस्। 🔄',
       likes: 0,
       comments: [],
       timestamp: 'भर्खरै',
       tags: []
    };
    setPosts([randomPost, ...posts]);
    setIsRefreshing(false);
  };

  const handleCreatePost = (content: string, file?: File, type?: 'image' | 'video') => {
    if (!currentUser) return;
    
    // Extract tags
    const tags = content.match(/#\w+/g)?.map(t => t.substring(1)) || [];

    const newPost: Post = {
      id: Date.now().toString(),
      user: currentUser,
      content,
      mediaUrl: file ? URL.createObjectURL(file) : undefined,
      mediaType: type,
      likes: 0,
      comments: [],
      timestamp: 'भर्खरै',
      location: currentUser.location,
      tags: tags
    };
    setPosts([newPost, ...posts]);
  };

  const handleAddStory = (file: File) => {
      if (!currentUser) return;
      const newStory: Story = {
          id: `story_${Date.now()}`,
          userId: currentUser.id,
          user: currentUser,
          mediaUrl: URL.createObjectURL(file),
          mediaType: file.type.startsWith('video') ? 'video' : 'image',
          timestamp: 'भर्खरै'
      };
      setStories([newStory, ...stories]);
      setCurrentUser({...currentUser, hasStory: true});
  };

  const handleLogin = (user: User) => {
      setCurrentUser(user);
      localStorage.setItem('chautari_session', JSON.stringify(user));
  };

  const handleLogout = () => {
      localStorage.removeItem('chautari_session');
      setCurrentUser(null);
      setAuthView('login');
  };

  const getFilteredPosts = () => {
      if (selectedTag) {
          return posts.filter(p => p.tags.includes(selectedTag));
      }
      if (feedTab === 'following' && currentUser) {
          // Mock following logic: filter posts from users in following list + current user
          // For demo, since following list might be empty, we just simulate filtering
          if (currentUser.following.length === 0) return []; // Or show empty state
          return posts.filter(p => currentUser.following.includes(p.user.id) || p.user.id === currentUser.id);
      }
      return posts;
  };

  const renderContent = () => {
    switch (currentView) {
      case ViewState.SHERPA_CHAT:
        return <AIChat currentUser={currentUser} />;
      case ViewState.PROFILE:
        return currentUser ? <Profile user={currentUser} onUpdateUser={setCurrentUser} /> : null;
      case ViewState.MESSAGES:
        return currentUser ? <DirectMessages currentUser={currentUser} /> : null;
      case ViewState.NOTIFICATIONS:
        return <Notifications />;
      case ViewState.EXPLORE:
          return (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2 pb-20">
                  {[...Array(12)].map((_, i) => (
                      <div key={i} className="aspect-square bg-gray-200 dark:bg-gray-800 rounded-lg overflow-hidden relative group cursor-pointer">
                          <img 
                              src={`https://picsum.photos/seed/${i + 15}/400/400`} 
                              alt="Explore" 
                              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" 
                          />
                      </div>
                  ))}
              </div>
          );
      case ViewState.FEED:
      default:
        return (
          <>
             {/* Mobile Header */}
            <div className="lg:hidden flex items-center justify-between bg-white dark:bg-gray-900 p-4 sticky top-0 z-10 border-b border-gray-200 dark:border-gray-800 shadow-sm mb-4">
               <div className="flex items-center space-x-2">
                 <Mountain className="text-red-600 dark:text-red-500 w-6 h-6" />
                 <div>
                    <h1 className="font-bold text-lg text-gray-800 dark:text-white leading-none">Chautari</h1>
                    <span className="text-[10px] text-gray-500">चौतारी</span>
                 </div>
               </div>
               {currentUser && <img src={currentUser.avatarUrl} className="w-8 h-8 rounded-full" alt="Profile" />}
            </div>

            {/* Feed Tabs & Tag Filter */}
            <div className="flex items-center space-x-4 mb-4 px-2 border-b border-gray-200 dark:border-gray-800 pb-2">
                <button 
                    onClick={() => { setFeedTab('all'); setSelectedTag(null); }}
                    className={`pb-2 text-sm font-semibold transition-colors ${feedTab === 'all' && !selectedTag ? 'text-red-600 border-b-2 border-red-600' : 'text-gray-500 dark:text-gray-400'}`}
                >
                    तपाईंको लागि (For You)
                </button>
                <button 
                    onClick={() => { setFeedTab('following'); setSelectedTag(null); }}
                    className={`pb-2 text-sm font-semibold transition-colors ${feedTab === 'following' && !selectedTag ? 'text-red-600 border-b-2 border-red-600' : 'text-gray-500 dark:text-gray-400'}`}
                >
                    फलोइङ (Following)
                </button>
            </div>

            {/* Active Tag Banner */}
            {selectedTag && (
                <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg mb-4 flex justify-between items-center mx-2">
                    <span className="font-bold text-blue-700 dark:text-blue-300">#{selectedTag}</span>
                    <button onClick={() => setSelectedTag(null)} className="text-gray-500 hover:text-gray-700 dark:text-gray-400">
                        <XCircle className="w-5 h-5" />
                    </button>
                </div>
            )}

            {/* Refresh Indicator */}
            <div 
                className="flex items-center justify-center overflow-hidden transition-all duration-300"
                style={{ height: isRefreshing ? '40px' : `${pullDistance / 2}px`, opacity: pullDistance > 0 || isRefreshing ? 1 : 0 }}
            >
                {isRefreshing ? <Loader2 className="w-6 h-6 animate-spin text-red-600" /> : <RefreshCw className="w-6 h-6 text-gray-500 rotate-180" style={{ transform: `rotate(${pullDistance * 2}deg)`}} />}
            </div>

            <div 
                ref={feedRef}
                className="max-w-2xl mx-auto pb-20 lg:pb-0 touch-pan-y"
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
            >
               {currentUser && <Stories currentUser={currentUser} stories={stories} onAddStory={handleAddStory} />}
               <CreatePost onPostCreate={handleCreatePost} />
               
               {getFilteredPosts().length === 0 ? (
                   <div className="text-center py-10 text-gray-500">
                       <p>कुनै पोस्ट छैन (No posts found)</p>
                       {feedTab === 'following' && <p className="text-sm mt-2">अरुलाई फलो गर्न अन्वेषण गर्नुहोस्!</p>}
                   </div>
               ) : (
                   getFilteredPosts().map(post => (
                        <PostCard 
                            key={post.id} 
                            post={post} 
                            currentUser={currentUser!} 
                            onTagClick={setSelectedTag}
                        />
                   ))
               )}
            </div>
          </>
        );
    }
  };

  if (isAuthChecking) {
      return <div className="min-h-screen flex items-center justify-center dark:bg-gray-900"><Loader2 className="w-8 h-8 animate-spin text-red-600" /></div>;
  }

  if (!currentUser) {
      if (authView === 'login') return <Login onLogin={handleLogin} onSwitchToSignup={() => setAuthView('signup')} />;
      return <Signup onSignup={handleLogin} onSwitchToLogin={() => setAuthView('login')} />;
  }

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'dark bg-gray-900' : 'bg-[#f3f4f6]'}`}>
      <Sidebar 
        currentView={currentView} 
        setView={setCurrentView} 
        isMobile={isMobile}
        darkMode={darkMode}
        toggleDarkMode={() => setDarkMode(!darkMode)}
        onLogout={handleLogout}
      />
      
      <main className={`
        transition-all duration-300
        ${isMobile ? 'w-full px-0' : 'ml-64 mr-80 px-8 py-8'}
      `}>
        {renderContent()}
      </main>

      {!isMobile && <TrendingSidebar />}
    </div>
  );
}

export default App;