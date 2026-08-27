import React, { useState } from 'react';
import { UserCheck, AlertTriangle, FileText, CheckCircle2, ShieldCheck, Stethoscope, Sparkles, Pill, Activity } from 'lucide-react';
import { PatientProfile, ClinicalBrief, ContradictionAlert, LabReport } from '../../types';
import { generateDoctorClinicalBrief } from '../../engine/aiClinicalBrief';
import { detectMedicalContradictions } from '../../engine/contradictionEngine';

interface Props {
  patient: PatientProfile;
  labReports: LabReport[];
}

export const DoctorDashboard: React.FC<Props> = ({ patient, labReports }) => {
  const [proposedMed, setProposedMed] = useState('');
  const [prescriptions, setPrescriptions] = useState<string[]>(patient.activeMedications);
  const [isVerified, setIsVerified] = useState(false);

  // Generate Contradictions & Clinical Brief
  const contradictions = detectMedicalContradictions(patient, prescriptions, labReports);
  const clinicalBrief = generateDoctorClinicalBrief(
    patient,
    'Mild chest tightness on exertion & fatigue',
    '3 days',
    labReports,
    contradictions
  );

  const handleAddPrescription = () => {
    if (!proposedMed.trim()) return;
    setPrescriptions([...prescriptions, proposedMed.trim()]);
    setProposedMed('');
  };

  return (
    <div className="space-y-6">
      {/* Top Bar */}
      <div className="glass-card rounded-2xl p-6 border border-cyan-500/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-extrabold text-white">Doctor Clinical Portal</h1>
            <span className="px-2.5 py-0.5 text-xs font-extrabold bg-cyan-500/20 text-cyan-300 rounded-full border border-cyan-500/40">
              Doctor-in-the-Loop Mode
            </span>
          </div>
          <p className="text-xs text-slate-400">
            AI Assists with Synthesis & Contradiction Alerts | Attending Physician Validates All Decisions
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span className="px-3 py-1.5 text-xs font-bold bg-navy-800 text-slate-300 rounded-xl border border-white/10">
            Attending: Dr. Anita Sharma (Cardiology)
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Clinical Queue & Patient Chart (1 Col) */}
        <div className="space-y-6">
          {/* Clinical Queue */}
          <div className="glass-card rounded-2xl p-5 border border-white/10 space-y-4">
            <h3 className="font-bold text-white text-base flex items-center gap-2">
              <Stethoscope className="w-5 h-5 text-cyan-400" /> Outpatient Queue (1 Patient Waiting)
            </h3>
            <div className="p-4 rounded-xl bg-navy-800 border-2 border-cyan-400 space-y-2">
              <div className="flex justify-between items-center">
                <span className="font-bold text-white text-sm">{patient.name} ({patient.id})</span>
                <span className="px-2 py-0.5 text-[10px] font-bold bg-amber-500/20 text-amber-300 rounded">
                  Moderate Risk
                </span>
              </div>
              <p className="text-xs text-slate-300">Complaint: Chest tightness on exertion (3 days)</p>
              <p className="text-[11px] text-slate-400">Age: {patient.age}y | Blood: {patient.bloodGroup} | Wearable Score: {patient.digitalTwinHealthScore}/100</p>
            </div>
          </div>

          {/* Contradiction Engine Warnings */}
          <div className="glass-card rounded-2xl p-5 border border-amber-500/30 space-y-3">
            <h3 className="font-bold text-amber-300 text-sm flex items-center gap-2 uppercase tracking-wider">
              <AlertTriangle className="w-4 h-4 text-amber-400" /> Medical Contradiction Alerts ({contradictions.length})
            </h3>
            <div className="space-y-2">
              {contradictions.map((c) => (
                <div
                  key={c.id}
                  className={`p-3 rounded-xl border text-xs space-y-1 ${
                    c.severity === 'CRITICAL'
                      ? 'bg-red-950/40 border-red-500/40 text-red-200'
                      : 'bg-amber-950/40 border-amber-500/40 text-amber-200'
                  }`}
                >
                  <div className="flex justify-between font-bold">
                    <span>{c.type}</span>
                    <span>{c.severity}</span>
                  </div>
                  <p>{c.description}</p>
                  <p className="font-semibold text-cyan-300 pt-1">Rec: {c.clinicalRecommendation}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: AI 1-Page Clinical Brief & Doctor Verification (2 Cols) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-card rounded-2xl p-6 border border-cyan-500/30 space-y-5">
            {/* Header */}
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white">Automated 1-Page AI Clinical Brief</h2>
                  <p className="text-xs text-slate-400">Synthesized EHR, Telemetry, OCR Biomarkers & Contradictions</p>
                </div>
              </div>

              <button
                onClick={() => setIsVerified(!isVerified)}
                className={`px-4 py-2 text-xs font-bold rounded-xl flex items-center gap-2 border transition ${
                  isVerified
                    ? 'bg-emerald-500 text-navy-950 border-emerald-400 shadow-lg shadow-emerald-500/30'
                    : 'bg-navy-800 text-cyan-300 border-cyan-500/40 hover:bg-navy-700'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                {isVerified ? 'VERIFIED & SIGNED OFF' : 'DOCTOR SIGN-OFF'}
              </button>
            </div>

            {/* Synthesized Brief Content */}
            <div className="space-y-4 text-xs">
              <div className="p-4 rounded-xl bg-navy-950 border border-white/5 space-y-2">
                <span className="font-bold text-cyan-400 uppercase text-[11px]">AI Case Synthesis:</span>
                <p className="text-slate-200 leading-relaxed font-sans">{clinicalBrief.synthesizedAISummary}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-navy-800/80 border border-white/5 space-y-2">
                  <span className="font-bold text-amber-300 uppercase text-[11px]">Biomarker Anomalies:</span>
                  <ul className="space-y-1 list-disc list-inside text-slate-300 font-mono">
                    {clinicalBrief.keyBiomarkerAnomalies.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-navy-800/80 border border-white/5 space-y-2">
                  <span className="font-bold text-cyan-300 uppercase text-[11px]">Suggested Clinical Probe Questions:</span>
                  <ul className="space-y-1">
                    {clinicalBrief.suggestedDoctorQuestions.map((q, i) => (
                      <li key={i} className="text-slate-300">• {q}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Prescription Management */}
              <div className="p-4 rounded-xl bg-navy-950 border border-white/10 space-y-3">
                <h4 className="font-bold text-white text-sm flex items-center gap-2">
                  <Pill className="w-4 h-4 text-cyan-400" /> Digital Prescription Management
                </h4>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={proposedMed}
                    onChange={(e) => setProposedMed(e.target.value)}
                    placeholder="e.g. Warfarin 5mg or Clopidogrel 75mg..."
                    className="flex-1 p-2 bg-navy-900 border border-white/10 rounded-lg text-xs text-white"
                  />
                  <button
                    onClick={handleAddPrescription}
                    className="px-4 py-2 bg-cyan-500 hover:bg-cyan-400 text-navy-950 font-bold text-xs rounded-lg"
                  >
                    Add Med
                  </button>
                </div>

                <div className="flex flex-wrap gap-2 pt-1">
                  {prescriptions.map((med, idx) => (
                    <span key={idx} className="px-2.5 py-1 bg-navy-800 text-cyan-300 text-xs font-semibold rounded-md border border-cyan-500/30">
                      {med}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
