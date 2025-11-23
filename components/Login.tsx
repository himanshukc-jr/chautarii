import React, { useState } from 'react';
import { Mountain, Lock, Mail, Loader2 } from 'lucide-react';
import { User } from '../types';

interface LoginProps {
  onLogin: (user: User) => void;
  onSwitchToSignup: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin, onSwitchToSignup }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Simulate network delay
    setTimeout(() => {
      try {
        const storedUsers = localStorage.getItem('chautari_users');
        const users: User[] = storedUsers ? JSON.parse(storedUsers) : [];

        // Simple auth check (mock)
        // In a real app, you'd verify hashed passwords on backend
        // We also check against our mock "hardcoded" users if they were added to local storage
        const user = users.find(u => u.handle === email || (u.id === email)); // simplified for demo: email field is acting as handle/id sometimes

        // For this demo, let's allow the 'aarav_nepal' (u1) default login if credentials match mock
        if (email === 'aarav_nepal' && password === 'password') {
             // Mock User
             const mockUser = {
                id: 'u1',
                name: 'आर्हब शर्मा',
                handle: 'aarav_nepal',
                avatarUrl: 'https://picsum.photos/id/64/200/200',
                isVerified: true,
                bio: 'काठमाडौँ',
                following: []
             };
             localStorage.setItem('chautari_session', JSON.stringify(mockUser));
             onLogin(mockUser);
             return;
        }
        
        // Check registered users
        const validUser = users.find(u => u.handle === email && u.password === password);

        if (validUser) {
          localStorage.setItem('chautari_session', JSON.stringify(validUser));
          onLogin(validUser);
        } else {
          setError('प्रयोगकर्ता नाम वा पासवर्ड मिलेन (Invalid credentials)');
          setLoading(false);
        }
      } catch (err) {
        setError('Login failed');
        setLoading(false);
      }
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col justify-center items-center p-4">
      <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl w-full max-w-md border border-gray-100 dark:border-gray-700">
        <div className="flex flex-col items-center mb-8">
          <div className="bg-red-600 p-3 rounded-xl mb-4 shadow-lg shadow-red-200 dark:shadow-none">
            <Mountain className="text-white w-8 h-8" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Chautari (चौतारी)</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-2">नेपालको आफ्नै सोसल मिडिया</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">प्रयोगकर्ता नाम (Username)</label>
            <div className="relative">
              <Mail className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
              <input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-10 w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-red-500 bg-white dark:bg-gray-900 text-gray-900 dark:text-white"
                placeholder="उदा. aarav_nepal"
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

          {error && <p className="text-red-500 text-sm text-center">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-lg transition-colors flex justify-center items-center"
          >
            {loading ? <Loader2 className="animate-spin w-5 h-5" /> : 'लग इन गर्नुहोस् (Login)'}
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-gray-600 dark:text-gray-400 text-sm">
            खाता छैन?{' '}
            <button onClick={onSwitchToSignup} className="text-red-600 font-semibold hover:underline">
              दर्ता गर्नुहोस् (Sign Up)
            </button>
          </p>
        </div>
        
        <div className="mt-8 pt-6 border-t border-gray-100 dark:border-gray-700 text-center">
             <p className="text-xs text-gray-400">Demo Login: aarav_nepal / password</p>
        </div>
      </div>
    </div>
  );
};

export default Login;