import React from 'react';
import { Check } from 'lucide-react';

interface ProgressBarProps {
  currentStep: number;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ currentStep }) => {
  return (
    <div className="mt-12 flex items-center justify-center">
      <div className="flex items-center w-full max-w-[240px]">
        
        {/* Step 1 */}
        <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center shadow-sm">
          <Check className="w-4 h-4 text-white" strokeWidth={3} />
        </div>
        
        {/* Connector */}
        <div className="flex-1 h-[2px] bg-primary mx-1 opacity-50"></div>
        
        {/* Step 2 */}
        <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center shadow-sm">
          <Check className="w-4 h-4 text-white" strokeWidth={3} />
        </div>
        
        {/* Connector */}
        <div className="flex-1 h-[2px] bg-primary mx-1 opacity-50"></div>
        
        {/* Step 3 (Active) */}
        <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center shadow-md ring-4 ring-blue-50 dark:ring-blue-900/20">
          <span className="text-white text-xs font-bold">{currentStep}</span>
        </div>
        
      </div>
    </div>
  );
};