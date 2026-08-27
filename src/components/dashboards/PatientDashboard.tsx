import React, { useState } from 'react';
import { Heart, Activity, Stethoscope, FileText, Lock, ShieldAlert, Calendar, Clock, Sparkles, AlertCircle, Flower2, Plus, Video, LineChart } from 'lucide-react';
import { PatientProfile, VitalSign, LabReport } from '../../types';
import { SmartWatchWidget } from '../modules/SmartWatchWidget';
import { AYUSHModule } from '../modules/AYUSHModule';
import { PredictiveHealthModal } from '../modules/PredictiveHealthModal';
import { LongitudinalTimelineModal } from '../modules/LongitudinalTimelineModal';
import { TelemedicineModal } from '../modules/TelemedicineModal';

interface Props {
  patient: PatientProfile;
  vitals: VitalSign;
  labReports: LabReport[];
  onOpenSymptomChecker: () => void;
  onOpenLabUpload: () => void;
  onOpenConsentManager: () => void;
  onTriggerEmergency: () => void;
}

export const PatientDashboard: React.FC<Props> = ({
  patient,
  vitals,
  labReports,
  onOpenSymptomChecker,
  onOpenLabUpload,
  onOpenConsentManager,
  onTriggerEmergency
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'ayush'>('overview');
  const [showPredictiveModal, setShowPredictiveModal] = useState(false);
  const [showTimelineModal, setShowTimelineModal] = useState(false);
  const [showTelemedicineModal, setShowTelemedicineModal] = useState(false);

  return (
    <div className="space-y-6">
      {/* Top Banner & Quick Actions */}
      <div className="glass-card rounded-2xl p-6 border border-cyan-500/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-extrabold text-white">Welcome back, {patient.name}</h1>
            <span className="px-2.5 py-0.5 text-xs font-extrabold bg-emerald-500/20 text-emerald-300 rounded-full border border-emerald-500/40">
              O+ Verified Patient
            </span>
          </div>
          <p className="text-xs text-slate-400">
            Personal AI Health Memory Sync Active | Wearable Telemetry Connected | Zero-Trust Consent Protected
          </p>
        </div>

        {/* SOS One-Touch Button & Actions */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={onTriggerEmergency}
            className="px-4 py-2.5 bg-crimson-600 hover:bg-crimson-500 text-white font-extrabold text-xs tracking-wider rounded-xl shadow-lg shadow-crimson-600/40 pulse-glow-red flex items-center gap-2 transition uppercase"
          >
            <ShieldAlert className="w-5 h-5 animate-bounce" /> ONE-TOUCH SOS EMERGENCY
          </button>
          <button
            onClick={onOpenSymptomChecker}
            className="px-4 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-navy-950 font-bold text-xs rounded-xl flex items-center gap-2 transition"
          >
            <Stethoscope className="w-4 h-4" /> AI Symptom Checker
          </button>
          <button
            onClick={() => setShowTelemedicineModal(true)}
            className="px-4 py-2.5 bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs rounded-xl flex items-center gap-2 transition"
          >
            <Video className="w-4 h-4" /> Telemedicine Suite
          </button>
        </div>
      </div>

      {/* Tabs & Module Launchers */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-4 py-2 text-xs font-bold rounded-xl transition ${
              activeTab === 'overview'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                : 'text-slate-400 hover:bg-navy-800'
            }`}
          >
            Patient Overview & Telemetry
          </button>
          <button
            onClick={() => setActiveTab('ayush')}
            className={`px-4 py-2 text-xs font-bold rounded-xl transition flex items-center gap-1.5 ${
              activeTab === 'ayush'
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                : 'text-slate-400 hover:bg-navy-800'
            }`}
          >
            <Flower2 className="w-4 h-4 text-emerald-400" /> AYUSH Wellness Layer
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowPredictiveModal(true)}
            className="px-3 py-1.5 bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 border border-purple-500/40 text-xs font-bold rounded-lg flex items-center gap-1 transition"
          >
            <Sparkles className="w-3.5 h-3.5" /> Disease Risk Screening
          </button>
          <button
            onClick={() => setShowTimelineModal(true)}
            className="px-3 py-1.5 bg-navy-800 hover:bg-navy-700 text-cyan-300 border border-white/10 text-xs font-bold rounded-lg flex items-center gap-1 transition"
          >
            <LineChart className="w-3.5 h-3.5 text-cyan-400" /> Longitudinal Timeline
          </button>
        </div>
      </div>

      {activeTab === 'overview' ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Left Column (2 Cols) */}
          <div className="lg:col-span-2 space-y-6">
            {/* Smart Watch Telemetry */}
            <SmartWatchWidget vitals={vitals} />

            {/* AI Health Memory & Digital Twin Card */}
            <div className="glass-card rounded-2xl p-5 border border-white/10 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-400">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-base">Patient Health Digital Twin</h3>
                    <p className="text-xs text-slate-400">Simulated Health Trajectory based on Vitals & Lab Trends</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-extrabold text-cyan-400 font-mono">{patient.digitalTwinHealthScore}</span>
                  <span className="text-xs text-slate-400 font-bold block">/ 100 Stability</span>
                </div>
              </div>

              <div className="p-3.5 bg-navy-950/80 rounded-xl border border-white/5 space-y-2 text-xs">
                <div className="flex justify-between font-semibold text-slate-300">
                  <span>Cardiovascular Stability: Optimal</span>
                  <span className="text-emerald-400">92%</span>
                </div>
                <div className="w-full bg-navy-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-emerald-400 h-full w-[92%]"></div>
                </div>

                <div className="flex justify-between font-semibold text-slate-300 pt-1">
                  <span>Glycemic Trajectory: Moderate Risk</span>
                  <span className="text-amber-400">74%</span>
                </div>
                <div className="w-full bg-navy-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-amber-400 h-full w-[74%]"></div>
                </div>
              </div>
            </div>

            {/* Medical Diagnostic Reports */}
            <div className="glass-card rounded-2xl p-5 border border-white/10 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-white text-base flex items-center gap-2">
                  <FileText className="w-5 h-5 text-cyan-400" /> Recent Lab Reports & Biomarkers
                </h3>
                <button
                  onClick={onOpenLabUpload}
                  className="px-3 py-1.5 bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40 text-xs font-bold rounded-lg flex items-center gap-1 transition"
                >
                  <Plus className="w-4 h-4" /> Upload Lab PDF/OCR
                </button>
              </div>

              <div className="space-y-3">
                {labReports.map((report) => (
                  <div key={report.id} className="p-4 rounded-xl bg-navy-800/80 border border-white/5 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-white text-sm">{report.reportName}</span>
                      <span className="px-2 py-0.5 text-[10px] font-bold bg-emerald-500/20 text-emerald-300 rounded border border-emerald-500/30">
                        {report.doctorReviewStatus}
                      </span>
                    </div>
                    <p className="text-xs text-slate-300">{report.plainLanguageSummary}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column (1 Col) */}
          <div className="space-y-6">
            {/* Quick Profile Summary */}
            <div className="glass-card rounded-2xl p-5 border border-white/10 space-y-4">
              <h3 className="font-bold text-white text-sm uppercase tracking-wider text-slate-300">
                Personal EHR Summary
              </h3>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between py-1.5 border-b border-white/5">
                  <span className="text-slate-400">Pre-existing:</span>
                  <span className="font-semibold text-white">{patient.preExistingConditions.join(', ')}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-white/5">
                  <span className="text-slate-400">Allergies:</span>
                  <span className="font-semibold text-amber-300">{patient.allergies.join(', ')}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-white/5">
                  <span className="text-slate-400">Active Meds:</span>
                  <span className="font-semibold text-white">{patient.activeMedications.join(', ')}</span>
                </div>
              </div>

              <button
                onClick={onOpenConsentManager}
                className="w-full py-2.5 bg-navy-800 hover:bg-navy-700 text-cyan-300 font-bold text-xs rounded-xl border border-white/10 flex items-center justify-center gap-2 transition"
              >
                <Lock className="w-4 h-4 text-cyan-400" /> Manage Fine-Grained Consent
              </button>
            </div>
          </div>
        </div>
      ) : (
        <AYUSHModule />
      )}

      {/* Secondary Modals */}
      {showPredictiveModal && (
        <PredictiveHealthModal
          patient={patient}
          vitals={vitals}
          labReports={labReports}
          onClose={() => setShowPredictiveModal(false)}
        />
      )}
      {showTimelineModal && (
        <LongitudinalTimelineModal
          patient={patient}
          vitals={vitals}
          labReports={labReports}
          onClose={() => setShowTimelineModal(false)}
        />
      )}
      {showTelemedicineModal && (
        <TelemedicineModal
          patient={patient}
          onClose={() => setShowTelemedicineModal(false)}
        />
      )}
    </div>
  );
};
