import React, { useState } from 'react';
import { UploadCloud, FileText, CheckCircle2, AlertTriangle, Sparkles, X } from 'lucide-react';
import { parseLabDocumentOCR } from '../../engine/labParser';
import { LabReport } from '../../types';

interface Props {
  onClose: () => void;
  onReportParsed: (report: LabReport) => void;
}

export const LabReportUploadModal: React.FC<Props> = ({ onClose, onReportParsed }) => {
  const [selectedFile, setSelectedFile] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [parsedData, setParsedData] = useState<LabReport | null>(null);

  const handleFileSelect = (name: string) => {
    setSelectedFile(name);
    setIsProcessing(true);
    setTimeout(() => {
      const report = parseLabDocumentOCR(name);
      setParsedData(report);
      setIsProcessing(false);
      onReportParsed(report);
    }, 1800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
      <div className="relative w-full max-w-2xl bg-navy-900 border border-cyan-500/30 rounded-2xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 bg-navy-800 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-bold text-white text-lg">Medical Diagnostic Report OCR Analyzer</h2>
              <p className="text-xs text-slate-400">PDF / JPG / PNG Biomarker & Reference Range Extraction</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-slate-800 text-slate-400">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5 max-h-[80vh] overflow-y-auto">
          {!parsedData ? (
            <div className="space-y-4">
              <div className="p-8 border-2 border-dashed border-cyan-500/30 hover:border-cyan-400 rounded-2xl bg-navy-950/60 text-center space-y-3 transition cursor-pointer">
                <UploadCloud className="w-12 h-12 text-cyan-400 mx-auto animate-bounce" />
                <div>
                  <p className="text-sm font-bold text-white">Drag & drop lab report (PDF, JPG, PNG)</p>
                  <p className="text-xs text-slate-400 mt-1">Simulate upload by choosing sample files below:</p>
                </div>
                <div className="flex flex-wrap justify-center gap-2 pt-2">
                  <button
                    onClick={() => handleFileSelect('Metabolic_Lipid_Panel_2026.pdf')}
                    className="px-3 py-1.5 bg-navy-800 hover:bg-navy-700 text-cyan-300 text-xs font-semibold rounded-lg border border-white/10"
                  >
                    📄 Metabolic_Lipid_Panel.pdf
                  </button>
                  <button
                    onClick={() => handleFileSelect('CBC_Thyroid_Screen.png')}
                    className="px-3 py-1.5 bg-navy-800 hover:bg-navy-700 text-cyan-300 text-xs font-semibold rounded-lg border border-white/10"
                  >
                    🖼️ CBC_Thyroid_Screen.png
                  </button>
                </div>
              </div>

              {isProcessing && (
                <div className="p-4 rounded-xl bg-navy-800 text-center space-y-2">
                  <Sparkles className="w-6 h-6 text-cyan-400 animate-spin mx-auto" />
                  <p className="text-xs font-bold text-cyan-300">Extracting biomarkers & checking clinical ranges via OCR pipeline...</p>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              <div className="p-3 bg-emerald-950/40 border border-emerald-500/30 rounded-xl flex items-center gap-2 text-xs text-emerald-300">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>Successfully processed <strong>{parsedData.reportName}</strong>. Extracted {parsedData.extractedBiomarkers.length} biomarkers.</span>
              </div>

              {/* Biomarkers Table */}
              <div className="overflow-x-auto border border-white/10 rounded-xl bg-navy-950">
                <table className="w-full text-left text-xs">
                  <thead className="bg-navy-800 text-slate-300">
                    <tr>
                      <th className="p-3">Biomarker</th>
                      <th className="p-3">Value</th>
                      <th className="p-3">Reference Range</th>
                      <th className="p-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 text-slate-200">
                    {parsedData.extractedBiomarkers.map((b, idx) => (
                      <tr key={idx} className="hover:bg-navy-800/40">
                        <td className="p-3 font-semibold text-white">{b.name}</td>
                        <td className="p-3 font-mono">{b.value} {b.unit}</td>
                        <td className="p-3 text-slate-400 font-mono">{b.referenceRange}</td>
                        <td className="p-3">
                          <span
                            className={`px-2 py-0.5 text-[10px] font-bold rounded ${
                              b.status === 'normal'
                                ? 'bg-emerald-500/20 text-emerald-300'
                                : 'bg-amber-500/20 text-amber-300'
                            }`}
                          >
                            {b.status.toUpperCase()}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Plain Language Summary */}
              <div className="p-4 bg-navy-800 rounded-xl border border-white/10 space-y-1">
                <h4 className="text-xs font-bold text-cyan-400 uppercase">AI Plain-Language Patient Summary:</h4>
                <p className="text-xs text-slate-300 leading-relaxed">{parsedData.plainLanguageSummary}</p>
              </div>

              <button
                onClick={onClose}
                className="w-full py-2.5 bg-cyan-500 hover:bg-cyan-400 text-navy-950 font-bold rounded-xl"
              >
                Close & Save to EHR Record
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
