import React from 'react';
import { Activity, ShieldAlert, Sparkles, AlertCircle, CheckCircle2, X } from 'lucide-react';
import { evaluatePredictiveHealth, DiseaseRiskAssessment } from '../../engine/predictiveEngine';
import { PatientProfile, VitalSign, LabReport } from '../../types';

interface Props {
  patient: PatientProfile;
  vitals: VitalSign;
  labReports: LabReport[];
  onClose: () => void;
}

export const PredictiveHealthModal: React.FC<Props> = ({ patient, vitals, labReports, onClose }) => {
  const assessments: DiseaseRiskAssessment[] = evaluatePredictiveHealth(patient, vitals, labReports);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="relative w-full max-w-3xl bg-navy-900 border border-cyan-500/30 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="px-6 py-4 bg-navy-800 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-400">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-bold text-white text-lg">Predictive Health & Disease Risk Screening</h2>
              <p className="text-xs text-slate-400">Qualitative Risk Stratification based on Vitals & Lab Biomarkers</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-slate-800 text-slate-400">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4 overflow-y-auto">
          {/* Disclaimer */}
          <div className="p-3 bg-navy-950 border border-purple-500/30 rounded-xl text-xs text-purple-300 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-purple-400 shrink-0" />
            <span>
              <strong>Qualitative Decision Support:</strong> Assessments are qualitative risk stratifications for preventive awareness. No arbitrary accuracy percentages or unverified clinical diagnostics are claimed.
            </span>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {assessments.map((item, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-navy-800 border border-white/10 space-y-2 flex flex-col justify-between">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white text-sm">{item.condition} Risk Screening</span>
                    <span
                      className={`px-2.5 py-0.5 text-[10px] font-bold rounded border ${
                        item.qualitativeRisk === 'Low Risk'
                          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                          : item.qualitativeRisk === 'Moderate Risk'
                          ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                          : 'bg-red-500/20 text-red-300 border-red-500/40'
                      }`}
                    >
                      {item.qualitativeRisk}
                    </span>
                  </div>

                  <div className="space-y-1 pt-1">
                    <span className="text-[11px] font-semibold text-slate-400 block">Contributing Factors:</span>
                    <ul className="space-y-0.5">
                      {item.contributingFactors.map((f, i) => (
                        <li key={i} className="text-[11px] text-slate-300 flex items-start gap-1">
                          • {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-2 border-t border-white/5">
                  <p className="text-[11px] text-cyan-300 bg-navy-950 p-2 rounded-lg border border-white/5">
                    <strong>Preventive Recommendation:</strong> {item.preventiveGuidance}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
