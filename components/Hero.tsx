import React from 'react';

export const Hero: React.FC = () => {
  return (
    <div className="flex flex-col space-y-12 relative h-full justify-center">
      <div className="space-y-4 text-center lg:text-left">
        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white leading-tight">
          Finish!<br />Upload Your Resume
        </h1>
        <p className="text-slate-500 dark:text-slate-400 max-w-sm text-lg mx-auto lg:mx-0">
          Upload your resume, the platform will help you parse and optimize, you can also skip this step.
        </p>
      </div>

      <div className="relative w-full aspect-square max-w-[500px] flex items-center justify-center mx-auto lg:mx-0">
        
        {/* Background Decorative SVG */}
        <div className="absolute inset-0 z-0 flex items-center justify-center opacity-40">
          <svg className="w-full h-full leaf-outline stroke-slate-200 dark:stroke-slate-700" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <path d="M100,180 C100,180 160,140 160,80 C160,40 130,20 100,20 C70,20 40,40 40,80 C40,140 100,180 100,180 Z M100,20 L100,180 M100,60 L140,45 M100,100 L155,85 M100,140 L135,125 M100,60 L60,45 M100,100 L45,85 M100,140 L65,125"></path>
          </svg>
        </div>

        {/* Phone Illustration */}
        <div className="relative z-10 w-48 h-80 bg-white dark:bg-slate-800 border-4 border-primary rounded-[3rem] shadow-2xl flex flex-col items-center overflow-hidden transition-colors duration-300">
          <div className="w-16 h-1.5 bg-primary/20 rounded-full mt-4"></div>
          <div className="mt-8 space-y-3 w-full px-6">
            <div className="h-2 w-3/4 bg-blue-50 dark:bg-blue-900/20 rounded"></div>
            <div className="h-2 w-full bg-blue-50 dark:bg-blue-900/20 rounded"></div>
            <div className="h-2 w-1/2 bg-blue-50 dark:bg-blue-900/20 rounded"></div>
          </div>
        </div>

        {/* Mascot / Avatar */}
        <div className="absolute z-20 bottom-12 left-1/2 -translate-x-1/4">
          <div className="relative w-32 h-32">
            <div className="absolute bottom-0 w-24 h-24 bg-primary rounded-full shadow-lg">
              <div className="absolute top-4 left-4 w-3 h-3 bg-white rounded-full opacity-60"></div>
              <div className="absolute top-10 right-6 w-2 h-2 bg-white rounded-full opacity-40"></div>
              <div className="absolute top-6 left-1/2 -translate-x-1/2 flex space-x-4">
                <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
              </div>
            </div>
            {/* Ears */}
            <div className="absolute top-4 left-2 w-6 h-8 bg-primary -rotate-12 rounded-t-full"></div>
            <div className="absolute top-4 left-16 w-6 h-8 bg-primary rotate-12 rounded-t-full"></div>
          </div>
        </div>

        {/* Chat Bubble 1 */}
        <div className="absolute z-30 top-10 right-4 bg-white dark:bg-slate-700 shadow-lg rounded-2xl p-4 flex space-x-1 border border-slate-100 dark:border-slate-600 transition-colors duration-300 animate-bounce" style={{ animationDuration: '3s' }}>
          <div className="w-1.5 h-1.5 bg-slate-300 dark:bg-slate-500 rounded-full"></div>
          <div className="w-1.5 h-1.5 bg-slate-300 dark:bg-slate-500 rounded-full"></div>
          <div className="w-1.5 h-1.5 bg-slate-300 dark:bg-slate-500 rounded-full"></div>
          <div className="w-1.5 h-1.5 bg-slate-300 dark:bg-slate-500 rounded-full"></div>
          <div className="absolute -bottom-2 left-4 w-4 h-4 bg-white dark:bg-slate-700 rotate-45 border-r border-b border-slate-100 dark:border-slate-600"></div>
        </div>

        {/* Chat Bubble 2 */}
        <div className="absolute z-30 top-1/2 left-4 -translate-y-full bg-slate-700 dark:bg-slate-600 shadow-lg rounded-xl p-3 flex space-x-1 transition-colors duration-300 animate-bounce" style={{ animationDelay: '1.5s', animationDuration: '4s' }}>
          <div className="w-1 h-1 bg-white/50 rounded-full"></div>
          <div className="w-1 h-1 bg-white/50 rounded-full"></div>
          <div className="w-1 h-1 bg-white/50 rounded-full"></div>
          <div className="w-1 h-1 bg-white/50 rounded-full"></div>
          <div className="absolute -bottom-1.5 right-3 w-3 h-3 bg-slate-700 dark:bg-slate-600 rotate-45"></div>
        </div>

      </div>
    </div>
  );
};