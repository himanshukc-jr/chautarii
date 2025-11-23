import React, { useState } from 'react';
import { Mountain, User as UserIcon, Lock, Mail, Loader2, Camera } from 'lucide-react';
import { User } from '../types';

interface SignupProps {
  onSignup: (user: User) => void;
  onSwitchToLogin: () => void;
}

const Signup: React.FC<SignupProps> = ({ onSignup, onSwitchToLogin }) => {
  const [name, setName] = useState('');
  const [handle, setHandle] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      const newUser: User = {
        id: `user_${Date.now()}`,
        name,
        handle: handle.toLowerCase().replace(/\s/g, '_'),
        avatarUrl: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=random`,
        isVerified: false,
        password: password, // In real app, never store plain text
        following: []
      };

      // Save to local storage "database"
      const storedUsers = localStorage.getItem('chautari_users');
      const users: User[] = storedUsers ? JSON.parse(storedUsers) : [];
      users.push(newUser);
      localStorage.setItem('chautari_users', JSON.stringify(users));
      
      // Set session
      localStorage.setItem('chautari_session', JSON.stringify(newUser));

      onSignup(newUser);
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col justify-center items-center p-4">
      <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl w-full max-w-md border border-gray-100 dark:border-gray-700">
        <div className="flex flex-col items-center mb-6">
          <div className="bg-red-600 p-3 rounded-xl mb-4">
            <Mountain className="text-white w-8 h-8" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">नयाँ खाता खोल्नुहोस्</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Join Chautari today</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">पूरा नाम (Full Name)</label>
            <div className="relative">
              <UserIcon className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="pl-10 w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-red-500 bg-white dark:bg-gray-900 text-gray-900 dark:text-white"
                placeholder="उदा. राम बहादुर"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">ह्यान्डल (Handle)</label>
            <div className="relative">
              <span className="absolute left-3 top-2.5 text-gray-400 font-bold">@</span>
              <input
                type="text"
                value={handle}
                onChange={(e) => setHandle(e.target.value)}
                className="pl-8 w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-red-500 bg-white dark:bg-gray-900 text-gray-900 dark:text-white"
                placeholder="ram_bahadur"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">पासवर्ड (Password)</label>
            <div className="relative">
              <Lock className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pl-10 w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-red-500 bg-white dark:bg-gray-900 text-gray-900 dark:text-white"
                placeholder="••••••••"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-lg transition-colors flex justify-center items-center"
          >
            {loading ? <Loader2 className="animate-spin w-5 h-5" /> : 'दर्ता गर्नुहोस् (Sign Up)'}
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-gray-600 dark:text-gray-400 text-sm">
            पहिले नै खाता छ?{' '}
            <button onClick={onSwitchToLogin} className="text-red-600 font-semibold hover:underline">
              लग इन गर्नुहोस्
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;