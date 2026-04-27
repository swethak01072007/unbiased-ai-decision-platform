import React from 'react';
import { 
  Chart as ChartJS, 
  CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement
} from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';
import { AlertCircle, CheckCircle, Info, ArrowRight, RotateCcw } from 'lucide-react';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement);

const AnalysisDashboard = ({ onProceed, onReset }) => {

  const fairnessScore = 68; // Mock score

  // Mock data for charts
  const demographicData = {
    labels: ['Gender (Male)', 'Gender (Female)', 'Age < 30', 'Age > 30', 'Minority'],
    datasets: [
      {
        label: 'Selection Rate (%)',
        data: [75, 42, 60, 68, 35],
        backgroundColor: [
          'rgba(59, 130, 246, 0.8)',
          'rgba(139, 92, 246, 0.8)',
          'rgba(16, 185, 129, 0.8)',
          'rgba(14, 165, 233, 0.8)',
          'rgba(244, 63, 94, 0.8)'
        ],
        borderRadius: 6,
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: { color: '#475569' }
      },
      tooltip: {
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        titleColor: '#0f172a',
        bodyColor: '#334155',
        borderColor: '#e2e8f0',
        borderWidth: 1,
        padding: 12,
        cornerRadius: 8,
        displayColors: false,
      }
    },
    scales: {
      y: {
        grid: { color: 'rgba(0, 0, 0, 0.05)' },
        ticks: { color: '#64748b' }
      },
      x: {
        grid: { display: false },
        ticks: { color: '#64748b' }
      }
    }
  };

  const doughnutData = {
    labels: ['Fair', 'Biased'],
    datasets: [{
      data: [fairnessScore, 100 - fairnessScore],
      backgroundColor: ['#3b82f6', '#f1f5f9'],
      borderWidth: 0,
      cutout: '80%',
    }]
  };

  return (
    <div className="flex flex-col animate-in slide-in-from-bottom-8 fade-in duration-700">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 mb-2">Bias Evaluation Results</h2>
          <p className="text-slate-600 font-medium">Dataset analyzed across 14 protected attributes.</p>
        </div>
        <div className="flex gap-4">
          <button onClick={onReset} className="glass-button !bg-slate-100 hover:!bg-slate-200 !text-slate-700 !border-slate-300 flex items-center">
            <RotateCcw className="w-4 h-4 mr-2" /> Re-Upload
          </button>
          <button onClick={onProceed} className="glass-button flex items-center bg-gradient-to-r from-brand-600 to-violet-600 shadow-lg shadow-brand-500/20">
            Explain & Suggest <ArrowRight className="w-4 h-4 ml-2 animate-bounce-x" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Fairness Score Card */}
        <div className="glass-card p-8 flex flex-col items-center justify-center relative overflow-hidden group">
          <div className="absolute top-4 right-4">
            <div className="p-2 bg-yellow-500/20 rounded-full text-yellow-400">
              <AlertCircle className="w-6 h-6" />
            </div>
          </div>
          
          <h3 className="text-xl font-semibold text-slate-800 mb-6 w-full text-left">Overall Fairness</h3>
          
          <div className="relative w-48 h-48 mb-4 group-hover:scale-105 transition-transform duration-500">
            <Doughnut data={doughnutData} options={{ plugins: { tooltip: { enabled: false } }, maintainAspectRatio: true }} />
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-slate-900 to-slate-600">
                {fairnessScore}
              </span>
              <span className="text-sm text-slate-500 font-medium mt-1">/ 100</span>
            </div>
          </div>
          
          <div className="mt-4 text-center">
            <span className="inline-block px-4 py-1.5 rounded-full bg-yellow-100 border border-yellow-200 text-yellow-700 font-bold text-sm shadow-sm">
              Medium Risk Detected
            </span>
            <p className="text-sm text-slate-600 mt-3 max-w-xs font-medium">
              Model exhibits variance in prediction accuracy across minority classes.
            </p>
          </div>
        </div>

        {/* Feature Disparity Card */}
        <div className="glass-card p-6 lg:col-span-2 flex flex-col">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h3 className="text-xl font-semibold text-slate-800">Selection Rate by Demographic</h3>
              <p className="text-sm text-slate-500 mt-1 font-medium">Comparison of positive outcomes across features.</p>
            </div>
            <div className="p-2 bg-slate-100 rounded-lg border border-slate-200 cursor-help" title="Lower selection rates indicate bias against that group">
              <Info className="w-5 h-5 text-brand-600" />
            </div>
          </div>
          
          <div className="flex-grow min-h-[280px]">
            <Bar data={demographicData} options={chartOptions} />
          </div>
        </div>

        {/* Key Findings List */}
        <div className="glass-card p-6 lg:col-span-3">
          <h3 className="text-xl font-semibold text-slate-800 mb-6">Automated Insights</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            <div className="p-4 rounded-xl bg-red-50 border border-red-100 flex gap-4 transition-all hover:bg-red-100 shadow-sm">
              <AlertCircle className="w-6 h-6 text-red-600 shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-red-900">Gender Bias Detected</h4>
                <p className="text-sm text-red-800 mt-1 font-medium">
                  Female candidates have a 33% lower approval rate compared to male candidates. Disparate impact ratio is 0.56 (below thresholds).
                </p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-amber-50 border border-amber-100 flex gap-4 transition-all hover:bg-amber-100 shadow-sm">
              <AlertCircle className="w-6 h-6 text-amber-600 shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-amber-900">Minority Underrepresentation</h4>
                <p className="text-sm text-amber-800 mt-1 font-medium">
                  Minority groups make up less than 15% of the overall training dataset, causing high prediction variance.
                </p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-100 flex gap-4 transition-all hover:bg-emerald-100 shadow-sm">
              <CheckCircle className="w-6 h-6 text-emerald-600 shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-emerald-900">Age Fairness Passed</h4>
                <p className="text-sm text-emerald-800 mt-1 font-medium">
                  Selection disparity between age groups (&lt;30 and &gt;30) is within acceptable bounds (ratio: ~0.88).
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalysisDashboard;
