import React, { useState, useRef } from 'react';
import { UploadCloud, FileText, Loader2, Sparkles } from 'lucide-react';

const UploadSection = ({ onUpload, isAnalyzing }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [fileName, setFileName] = useState('');
  const fileInputRef = useRef(null);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      processFile(files[0]);
    }
  };

  const handleFileChange = (e) => {
    const files = e.target.files;
    if (files.length > 0) {
      processFile(files[0]);
    }
  };

  const processFile = (file) => {
    if (file.type === 'text/csv' || file.name.endsWith('.csv') || file.name.endsWith('.json')) {
      setFileName(file.name);
      // Mock File Reading
      setTimeout(() => onUpload(file), 800);
    } else {
      alert('Please upload a valid CSV or JSON dataset.');
    }
  };

  if (isAnalyzing) {
    return (
      <div className="flex flex-col items-center justify-center p-16 glass-card mt-12 animate-in fade-in duration-500">
        <div className="relative">
          <div className="absolute inset-0 bg-brand-500 rounded-full blur-xl opacity-20 animate-pulse"></div>
          <Loader2 className="w-20 h-20 text-brand-600 animate-spin relative z-10" />
        </div>
        <h2 className="mt-8 text-2xl font-bold text-slate-900 tracking-tight">Analyzing Dataset</h2>
        <p className="mt-2 text-slate-600 font-medium">Detecting balance, feature importance, and potential AI biases...</p>
        
        <div className="w-full max-w-md mt-10 h-2 bg-slate-200 rounded-full overflow-hidden border border-slate-300">
          <div className="h-full bg-gradient-to-r from-brand-500 to-violet-500 rounded-full animate-[loading_2.5s_ease-in-out_infinite] w-full origin-left" 
               style={{ animationName: 'progress' }}></div>
        </div>
        <style dangerouslySetInnerHTML={{__html: `
          @keyframes progress {
            0% { transform: scaleX(0); opacity: 0.8; }
            50% { transform: scaleX(0.7); opacity: 1; }
            100% { transform: scaleX(1); opacity: 0.8; }
          }
        `}} />
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center animate-in fade-in duration-500 max-w-4xl mx-auto w-full">
      <div className="text-center mb-10 mt-6">
        <div className="inline-flex items-center justify-center p-2 bg-brand-100 rounded-2xl mb-4 border border-brand-200 text-brand-700">
          <Sparkles className="w-5 h-5 mr-2" />
          <span className="font-semibold text-sm">AI Fairness Auditing</span>
        </div>
        <h2 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-slate-900 via-slate-800 to-slate-700 mb-4 pb-1">
          Upload Dataset for Evaluation
        </h2>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          Drag and drop your AI model training data or inference results to automatically evaluate bias and generate fairness metrics.
        </p>
      </div>

      <div 
        className={`w-full max-w-2xl glass-card transition-all duration-300 ease-out border-2 ${isDragging ? 'border-brand-500 bg-brand-50/50 scale-105 shadow-2xl shadow-brand-500/10' : 'border-slate-200 hover:border-brand-300 hover:bg-white'} p-12 flex flex-col items-center justify-center cursor-pointer group`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
      >
        <input 
          type="file" 
          className="hidden" 
          ref={fileInputRef} 
          onChange={handleFileChange}
          accept=".csv,.json"
        />
        
        <div className="bg-gradient-to-br from-slate-50 to-slate-100 p-6 rounded-3xl mb-6 shadow-inner border border-slate-200 group-hover:scale-110 transition-transform duration-500">
          <UploadCloud className="w-16 h-16 text-brand-600" />
        </div>
        
        <h3 className="text-2xl font-bold text-slate-900 mb-2">Drag & drop your file here</h3>
        <p className="text-slate-500 mb-8 font-medium">or click to browse from your computer</p>
        
        <div className="flex gap-4">
          <div className="flex items-center gap-2 px-4 py-2 bg-slate-100 rounded-lg border border-slate-200 text-sm font-medium text-slate-700">
            <FileText className="w-4 h-4 text-violet-600" /> CSV
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-slate-100 rounded-lg border border-slate-200 text-sm font-medium text-slate-700">
            <FileText className="w-4 h-4 text-emerald-600" /> JSON
          </div>
        </div>
      </div>
    </div>
  );
};

export default UploadSection;
