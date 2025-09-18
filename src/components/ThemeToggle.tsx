import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';

const ThemeToggle: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className={`relative w-12 h-12 rounded-full border-2 transition-all duration-300 hover:scale-110 ${
        theme === 'dark'
          ? 'bg-slate-800 border-slate-600 text-yellow-400'
          : 'bg-white border-blue-200 text-slate-700'
      }`}
      title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
    >
      <div className="absolute inset-0 flex items-center justify-center">
        {theme === 'dark' ? (
          <Sun className="w-6 h-6 animate-spin-slow" />
        ) : (
          <Moon className="w-6 h-6" />
        )}
      </div>
      <div className={`absolute inset-0 rounded-full transition-all duration-300 ${
        theme === 'dark' 
          ? 'bg-yellow-400/20 shadow-lg shadow-yellow-400/30' 
          : 'bg-slate-700/10'
      }`}></div>
    </button>
  );
};

export default ThemeToggle;