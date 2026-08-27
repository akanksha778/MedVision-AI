import React from 'react';
import { FileText, UploadCloud, CheckCircle2, AlertTriangle } from 'lucide-react';
import { LabReport } from '../../types';

interface Props {
  labReports: LabReport[];
  onOpenLabUpload: () => void;
}

export const LabDashboard: React.FC<Props> = ({ labReports, onOpenLabUpload }) => {
  return (
    <div className="space-y-6">
      <div className="glass-card rounded-2xl p-6 border border-cyan-500/20 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
            <FileText className="w-7 h-7 text-cyan-400" /> Diagnostic Laboratory Portal
          </h1>
          <p className="text-xs text-slate-400">Automated OCR Biomarker Extraction & Critical Value Verification Queue</p>
        </div>
        <button
          onClick={onOpenLabUpload}
          className="px-4 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-navy-950 font-bold text-xs rounded-xl flex items-center gap-2"
        >
          <UploadCloud className="w-4 h-4" /> Upload & Parse Diagnostic Report
        </button>
      </div>

      <div className="glass-card rounded-2xl p-5 border border-white/10 space-y-4">
        <h3 className="font-bold text-white text-base">Processed Lab Diagnostic Reports ({labReports.length})</h3>
        <div className="space-y-3">
          {labReports.map((report) => (
            <div key={report.id} className="p-4 rounded-xl bg-navy-800 border border-white/5 space-y-2">
              <div className="flex justify-between items-center text-xs font-bold">
                <span className="text-white">{report.reportName}</span>
                <span className="px-2.5 py-0.5 bg-emerald-500/20 text-emerald-300 rounded border border-emerald-500/30">
                  {report.doctorReviewStatus}
                </span>
              </div>
              <p className="text-xs text-slate-300">{report.plainLanguageSummary}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
