import React, { useState } from 'react';
import Header from './components/Header';
import UploadSection from './components/UploadSection';
import AnalysisDashboard from './components/AnalysisDashboard';
import ReportSection from './components/ReportSection';

function App() {
  const [step, setStep] = useState(1);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [data, setData] = useState(null);

  const handleFileUpload = (fileData) => {
    setIsAnalyzing(true);
    // Simulate AI analysis delay
    setTimeout(() => {
      setData(fileData);
      setIsAnalyzing(false);
      setStep(2);
    }, 2500);
  };

  const proceedToReport = () => {
    setStep(3);
  };

  const resetFlow = () => {
    setStep(1);
    setData(null);
  };

  return (
    <div className="min-h-screen flex flex-col pt-8 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl w-full mx-auto relative z-10 flex-grow flex flex-col">
        <Header />
        
        <main className="flex-grow mt-8">
          {step === 1 && (
            <UploadSection 
              onUpload={handleFileUpload} 
              isAnalyzing={isAnalyzing} 
            />
          )}

          {step === 2 && (
            <AnalysisDashboard 
              onProceed={proceedToReport} 
              onReset={resetFlow} 
            />
          )}

          {step === 3 && (
            <ReportSection onReset={resetFlow} />
          )}
        </main>
      </div>
      
      {/* Decorative background elements */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-violet-200/40 blur-[120px] pointer-events-none -z-10 animate-pulse"></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-brand-200/40 blur-[120px] pointer-events-none -z-10 animate-pulse" style={{ animationDelay: '2s' }}></div>
    </div>
  );
}

export default App;
