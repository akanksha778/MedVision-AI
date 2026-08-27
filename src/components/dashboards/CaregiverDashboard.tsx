import React from 'react';
import { HeartHandshake, Bell, ShieldAlert, Watch, CheckCircle2 } from 'lucide-react';
import { PatientProfile, VitalSign } from '../../types';

interface Props {
  patient: PatientProfile;
  vitals: VitalSign;
}

export const CaregiverDashboard: React.FC<Props> = ({ patient, vitals }) => {
  return (
    <div className="space-y-6">
      <div className="glass-card rounded-2xl p-6 border border-cyan-500/20 space-y-1">
        <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
          <HeartHandshake className="w-7 h-7 text-cyan-400" /> Caregiver Portal
        </h1>
        <p className="text-xs text-slate-400">
          Shared Permission-based Access for Patient: <strong>{patient.name}</strong>
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-card rounded-2xl p-5 border border-white/10 space-y-4">
          <h3 className="font-bold text-white text-base flex items-center gap-2">
            <Watch className="w-5 h-5 text-cyan-400" /> Monitored Patient Vitals
          </h3>
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-3 bg-navy-800 rounded-xl border border-white/5 space-y-1">
              <span className="text-slate-400">Heart Rate</span>
              <p className="text-xl font-bold text-white font-mono">{vitals.heartRate} BPM</p>
              <span className="text-[10px] text-emerald-400">Normal</span>
            </div>
            <div className="p-3 bg-navy-800 rounded-xl border border-white/5 space-y-1">
              <span className="text-slate-400">Blood Pressure</span>
              <p className="text-xl font-bold text-white font-mono">{vitals.sysBP}/{vitals.diaBP}</p>
              <span className="text-[10px] text-cyan-400">Optimal</span>
            </div>
          </div>
        </div>

        <div className="glass-card rounded-2xl p-5 border border-white/10 space-y-4">
          <h3 className="font-bold text-white text-base flex items-center gap-2">
            <Bell className="w-5 h-5 text-amber-400" /> Medication Reminders & Alerts
          </h3>
          <div className="space-y-2 text-xs">
            <div className="p-3 bg-navy-800 rounded-xl border border-white/5 flex items-center justify-between">
              <div>
                <span className="font-bold text-white block">Metformin 500mg (Morning Dose)</span>
                <span className="text-slate-400">Scheduled: 08:30 AM</span>
              </div>
              <span className="px-2 py-0.5 font-bold bg-emerald-500/20 text-emerald-300 rounded">TAKEN</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
