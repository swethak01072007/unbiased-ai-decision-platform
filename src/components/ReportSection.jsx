import React, { useState, useRef } from 'react';
import { FileText, Download, CheckCircle, RefreshCw, Wand2, Loader2 } from 'lucide-react';
import jsPDF from 'jspdf';

const ReportSection = ({ onReset }) => {
  const [isSimulating, setIsSimulating] = useState(false);
  const [isFixed, setIsFixed] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const reportRef = useRef(null);

  const simulateFix = () => {
    setIsSimulating(true);
    setTimeout(() => {
      setIsSimulating(false);
      setIsFixed(true);
    }, 2000);
  };

  const exportPDF = () => {
    setIsExporting(true);
    try {
      const doc = new jsPDF('p', 'mm', 'a4');
      const pageWidth = doc.internal.pageSize.getWidth();
      const pageHeight = doc.internal.pageSize.getHeight();
      const margin = 20;
      let yPos = 30;

      // --- Header Region ---
      doc.setFillColor(15, 23, 42); // Slate 900
      doc.rect(0, 0, pageWidth, 40, 'F');
      
      doc.setTextColor(255, 255, 255);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(22);
      doc.text('Unbiased AI Audit Report', margin, 22);
      
      doc.setFontSize(10);
      doc.setFont('helvetica', 'normal');
      doc.text(`Report ID: AUD-${Math.floor(Math.random() * 1000000)}`, margin, 30);
      doc.text(`Generated on: ${new Date().toLocaleString()}`, margin, 35);

      // --- Content Region ---
      yPos = 55;
      doc.setTextColor(30, 41, 59); // Slate 800
      
      // Section 1: Executive Summary
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(16);
      doc.text('1. Executive Summary', margin, yPos);
      yPos += 10;
      
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(11);
      const summaryText = "This automated audit report evaluates the algorithmic fairness and bias risk of the submitted AI model. Our analysis identified specific feature correlations that may lead to disparate treatment of demographic groups.";
      const splitSummary = doc.splitTextToSize(summaryText, pageWidth - margin * 2);
      doc.text(splitSummary, margin, yPos);
      yPos += splitSummary.length * 7 + 5;

      // Section 2: Explainability (XAI) Data
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(14);
      doc.text('2. Top Decision Drivers & Bias Risk', margin, yPos);
      yPos += 10;

      const items = [
        { label: 'Income Level', weight: '34%', status: 'Standard' },
        { label: 'Credit Score', weight: '28%', status: 'Standard' },
        { label: 'Gender', weight: '18%', status: 'HIGH RISK (Sensitive Attribute)' },
      ];

      items.forEach(item => {
        doc.setFont('helvetica', 'bold');
        doc.text(`• ${item.label}:`, margin + 5, yPos);
        doc.setFont('helvetica', 'normal');
        doc.text(`${item.weight} influence`, margin + 45, yPos);
        if (item.status.includes('HIGH')) {
          doc.setTextColor(225, 29, 72); // Rose 600
          doc.text(`— [${item.status}]`, margin + 75, yPos);
          doc.setTextColor(30, 41, 59);
        } else {
          doc.text(`— [${item.status}]`, margin + 75, yPos);
        }
        yPos += 7;
      });
      yPos += 10;

      // Section 3: Recommended Corrections
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(14);
      doc.text('3. Strategic Mitigation Plan', margin, yPos);
      yPos += 10;

      doc.setFont('helvetica', 'normal');
      const fixes = [
        "Feature Suppression: Drop 'Gender' column prior to training to ensure algorithmic blindness.",
        "Reweighting Strategy: Assign higher instance weights to unprivileged groups to balance historical dataset inequities.",
        "Threshold Adjustment: Calibrate decision boundaries per-group to achieve demographic parity."
      ];

      fixes.forEach((fix, index) => {
        const splitFix = doc.splitTextToSize(`${index + 1}. ${fix}`, pageWidth - margin * 2);
        doc.text(splitFix, margin + 5, yPos);
        yPos += splitFix.length * 6 + 4;
      });

      // --- Footer ---
      doc.setDrawColor(226, 232, 240); // Slate 200
      doc.line(margin, pageHeight - 20, pageWidth - margin, pageHeight - 20);
      doc.setTextColor(148, 163, 184); // Slate 400
      doc.setFontSize(8);
      doc.text('Confidential - Intellectual Property of Unbiased AI Platform', pageWidth / 2, pageHeight - 12, { align: 'center' });
      doc.text(`Page 1 of 1`, pageWidth / 2, pageHeight - 8, { align: 'center' });

      doc.save(`audit-report-${new Date().toISOString().split('T')[0]}.pdf`);
    } catch (err) {
      console.error('PDF export failed:', err);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="animate-in slide-in-from-right-8 fade-in duration-700 max-w-5xl mx-auto w-full">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 mb-2">Correction & Reporting</h2>
          <p className="text-slate-600 font-medium">Review AI suggestions and download formal audit reports.</p>
        </div>
        
        <div className="flex gap-3">
          <button 
            onClick={exportPDF} 
            disabled={isExporting}
            className="glass-button flex items-center bg-slate-100 hover:bg-slate-200 !text-slate-700 !border-slate-300 shadow-sm disabled:opacity-60"
          >
            {isExporting ? (
              <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Exporting...</>
            ) : (
              <><Download className="w-4 h-4 mr-2" /> PDF Report</>
            )}
          </button>
          <button onClick={onReset} className="glass-button flex items-center bg-brand-600 hover:bg-brand-500 shadow-lg shadow-brand-500/20">
            <RefreshCw className="w-4 h-4 mr-2" /> New Audit
          </button>
        </div>
      </div>

      <div ref={reportRef} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Explanation Module */}
        <div className="glass-card p-8 flex flex-col">
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-200">
            <div className="p-2 bg-brand-100 rounded-lg">
              <FileText className="w-6 h-6 text-brand-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">Explainable AI (XAI)</h3>
          </div>
          
          <div className="space-y-6 flex-grow">
            <div>
              <h4 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-2">Top Decision Factors</h4>
              <div className="space-y-3">
                
                <div className="relative">
                  <div className="flex justify-between text-sm text-slate-600 mb-1 font-medium">
                    <span>Income Level</span>
                    <span>34% Weight</span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden border border-slate-200/50">
                    <div className="h-full bg-brand-500 w-[34%] rounded-full"></div>
                  </div>
                </div>

                <div className="relative">
                  <div className="flex justify-between text-sm text-slate-600 mb-1 font-medium">
                    <span>Credit Score</span>
                    <span>28% Weight</span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden border border-slate-200/50">
                    <div className="h-full bg-violet-500 w-[28%] rounded-full"></div>
                  </div>
                </div>

                <div className="relative">
                  <div className="flex justify-between text-sm text-rose-600 mb-1 font-bold">
                    <span className="flex items-center gap-2">
                       Gender
                    </span>
                    <span>18% Weight (Risk)</span>
                  </div>
                  <div className="w-full h-2 bg-rose-50 rounded-full overflow-hidden border border-rose-200">
                    <div className="h-full bg-rose-500 w-[18%] rounded-full"></div>
                  </div>
                </div>

              </div>
            </div>

            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
              <p className="text-sm text-slate-600 leading-relaxed font-medium">
                <strong className="text-slate-900">Explanation:</strong> The model places significant unintended weight (18%) on the <span className="text-rose-600 border-b border-rose-400/30 border-dashed font-bold">Gender</span> feature when deciding outcomes, directly causing the lower selection rate for female candidates detected in the analysis phase.
              </p>
            </div>
          </div>
        </div>

        {/* Suggestions & Fixes Module */}
        <div className="glass-card p-8 flex flex-col relative overflow-hidden">
          {/* Subtle gradient overlay when fixed */}
          {isFixed && (
             <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-transparent pointer-events-none transition-opacity duration-1000"></div>
          )}

          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-200 relative z-10">
            <div className={`p-2 rounded-lg transition-colors duration-500 ${isFixed ? 'bg-emerald-100' : 'bg-violet-100'}`}>
              <Wand2 className={`w-6 h-6 transition-colors duration-500 ${isFixed ? 'text-emerald-600' : 'text-violet-600'}`} />
            </div>
            <h3 className="text-xl font-bold text-slate-900">Correction Suggestions</h3>
          </div>

          <div className="space-y-4 flex-grow relative z-10">
            
            <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex gap-4 transition-all hover:bg-white hover:shadow-sm">
              <div className="mt-1">
                <input type="checkbox" defaultChecked className="w-4 h-4 rounded appearance-none border border-brand-500 checked:bg-brand-500 checked:border-transparent relative after:content-[''] after:absolute after:hidden checked:after:block after:left-1.5 after:top-0.5 after:w-1 after:h-2 after:border-r-2 after:border-b-2 after:border-white after:rotate-45" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 mb-1">Remove Sensitive Features</h4>
                <p className="text-sm text-slate-600 font-medium">
                  Drop `Gender` column prior to model training to enforce algorithmic blindness to the attribute.
                </p>
              </div>
            </div>

            <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex gap-4 transition-all hover:bg-white hover:shadow-sm">
              <div className="mt-1">
                <input type="checkbox" defaultChecked className="w-4 h-4 rounded appearance-none border border-brand-500 checked:bg-brand-500 checked:border-transparent relative after:content-[''] after:absolute after:hidden checked:after:block after:left-1.5 after:top-0.5 after:w-1 after:h-2 after:border-r-2 after:border-b-2 after:border-white after:rotate-45" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 mb-1">Apply Reweighting Strategy</h4>
                <p className="text-sm text-slate-600 font-medium">
                  Assign higher instance weights to unprivileged groups (e.g. Female candidates) in the training data to offset historical bias.
                </p>
              </div>
            </div>

          </div>

          <div className="mt-8 pt-6 border-t border-slate-200 relative z-10">
            {isFixed ? (
               <div className="flex items-center justify-center p-4 bg-emerald-50 border border-emerald-200 rounded-xl animate-in zoom-in duration-500 shadow-sm">
                 <CheckCircle className="w-6 h-6 text-emerald-600 mr-3" />
                 <div>
                   <div className="font-bold text-emerald-900">Simulation Complete</div>
                   <div className="text-xs text-emerald-700 font-bold uppercase tracking-tight">Projected Fairness Score: 94/100</div>
                 </div>
               </div>
            ) : (
              <button 
                onClick={simulateFix}
                disabled={isSimulating}
                className="w-full glass-button relative overflow-hidden group flex justify-center items-center h-12"
              >
                {isSimulating ? (
                  <div className="flex items-center">
                    <RefreshCw className="w-5 h-5 mr-2 animate-spin text-white/90" />
                    <span className="text-white font-bold">Running Simulation pipeline...</span>
                  </div>
                ) : (
                  <>
                    <span className="relative z-10 font-bold tracking-wide">Simulate Corrections</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-brand-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </>
                )}
              </button>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default ReportSection;
