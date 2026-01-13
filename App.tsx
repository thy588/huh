import React, { useState, useEffect } from 'react';
import { Hero } from './components/Hero';
import { UploadCard } from './components/UploadCard';
import { ThemeToggle } from './components/ThemeToggle';

const App: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Initialize theme based on system preference or default
  useEffect(() => {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setIsDarkMode(true);
    }
  }, []);

  // Update HTML class for Tailwind dark mode
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <main className="min-h-screen flex items-center justify-center p-6 md:p-12 transition-colors duration-300 relative overflow-hidden">
      
      {/* Background decoration (optional subtle gradient) */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-50/50 via-white to-blue-50/20 dark:from-slate-900 dark:via-slate-900 dark:to-slate-800 -z-10 pointer-events-none" />

      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
        {/* Left Column: Hero Text & Illustration */}
        <Hero />

        {/* Right Column: Upload Form */}
        <UploadCard />
      </div>

      <ThemeToggle isDark={isDarkMode} toggle={toggleTheme} />
    </main>
  );
};

export default App;