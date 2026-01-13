import React, { useRef, useState, useCallback } from 'react';
import { CloudUpload, FileText, X } from 'lucide-react';
import { ProgressBar } from './ProgressBar';

export const UploadCard: React.FC = () => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [file, setFile] = useState<File | null>(null);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      setFile(e.dataTransfer.files[0]);
    }
  }, []);

  const handleClick = () => {
    if (!file) {
      fileInputRef.current?.click();
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };

  const handleRemove = (e: React.MouseEvent) => {
    e.stopPropagation();
    setFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="bg-white dark:bg-slate-800/50 backdrop-blur-sm p-8 md:p-12 rounded-[40px] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] border border-slate-100 dark:border-slate-700 w-full max-w-xl mx-auto transition-all duration-300">
      <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-8">Upload file</h2>
      
      <div 
        onClick={handleClick}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`
          relative border-2 border-dashed rounded-3xl p-10 min-h-[300px] flex flex-col items-center justify-center text-center cursor-pointer 
          transition-all duration-300 group overflow-hidden
          ${isDragging 
            ? 'border-primary bg-blue-50/80 dark:bg-blue-900/30 scale-[1.02]' 
            : 'border-slate-200 dark:border-slate-600 bg-slate-50/50 dark:bg-slate-900/50 hover:border-primary/50 dark:hover:border-primary/50 hover:bg-blue-50/30 dark:hover:bg-blue-900/10'
          }
          ${file ? 'border-primary/30 bg-blue-50/30 dark:border-primary/30 dark:bg-blue-900/10' : ''}
        `}
      >
        {file ? (
           <div className="flex flex-col items-center animate-in zoom-in-95 duration-300">
             <div className="w-20 h-20 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mb-4 text-primary shadow-sm">
                <FileText className="w-10 h-10" />
             </div>
             <div className="text-slate-800 dark:text-white font-semibold text-lg break-all max-w-[280px] line-clamp-2">
               {file.name}
             </div>
             <p className="text-slate-400 dark:text-slate-500 text-sm mt-1 font-medium uppercase tracking-wide">
               {(file.size / 1024 / 1024).toFixed(2)} MB
             </p>
             
             <button 
                onClick={handleRemove}
                className="mt-6 px-5 py-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-red-200 hover:bg-red-50 hover:text-red-500 dark:hover:bg-red-900/20 dark:hover:border-red-900/50 rounded-xl text-sm font-semibold text-slate-500 transition-all shadow-sm flex items-center gap-2 group/btn"
             >
                <X size={16} className="group-hover/btn:rotate-90 transition-transform" /> 
                Remove file
             </button>
           </div>
        ) : (
          <>
            <div className="mb-6 p-5 bg-white dark:bg-slate-800 rounded-full shadow-lg shadow-blue-100 dark:shadow-none group-hover:scale-110 transition-transform duration-300">
              <CloudUpload className="w-10 h-10 text-primary" strokeWidth={2} />
            </div>
            <p className="text-slate-700 dark:text-slate-200 font-semibold text-lg mb-2">
                Click or drag file
            </p>
            <p className="text-slate-400 dark:text-slate-500 text-sm max-w-[200px] leading-relaxed mx-auto">
              Supports PDF, DOCX, TXT (Max 5MB)
            </p>
          </>
        )}
        
        <input 
          ref={fileInputRef}
          type="file" 
          className="hidden" 
          onChange={handleFileChange}
          accept=".pdf,.docx,.txt"
        />
      </div>

      <div className="mt-10 flex flex-col sm:flex-row items-center gap-4">
        <button className="w-full sm:flex-1 py-4 px-6 rounded-2xl font-bold text-slate-500 hover:text-slate-700 bg-transparent hover:bg-slate-50 dark:text-slate-400 dark:hover:text-slate-200 dark:hover:bg-slate-800 border border-transparent hover:border-slate-200 dark:hover:border-slate-700 transition-all">
          Previous
        </button>
        <button className={`w-full sm:flex-1 py-4 px-6 rounded-2xl font-bold text-white transition-all shadow-xl shadow-blue-500/20 active:scale-95 flex items-center justify-center gap-2
          ${file 
            ? 'bg-primary hover:bg-primary-dark cursor-pointer' 
            : 'bg-slate-300 dark:bg-slate-700 cursor-not-allowed shadow-none'
          }
        `}
        disabled={!file}
        >
          Finish
        </button>
      </div>

      <ProgressBar currentStep={3} />
    </div>
  );
};