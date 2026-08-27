import React from 'react';
import { Stethoscope, Calendar, Clock, UserCheck, Sparkles } from 'lucide-react';

export const ClinicDashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="glass-card rounded-2xl p-6 border border-cyan-500/20 space-y-1">
        <h1 className="text-2xl font-extrabold text-white">Outpatient Clinic Node</h1>
        <p className="text-xs text-slate-400">Diagnostic Resource Management & Smart Appointment Scheduling Queue</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-card rounded-2xl p-5 border border-white/10 space-y-4">
          <h3 className="font-bold text-white text-base flex items-center gap-2">
            <Calendar className="w-5 h-5 text-cyan-400" /> Today's Appointment Queue (4 Patients)
          </h3>
          <div className="space-y-2">
            {[
              { time: '10:00 AM', name: 'Rajesh Kumar', status: 'IN CONSULTATION', type: 'Cardiology Follow-up' },
              { time: '10:30 AM', name: 'Priya Sharma', status: 'WAITING', type: 'Diabetes Screening' },
              { time: '11:15 AM', name: 'Amit Verma', status: 'SCHEDULED', type: 'Routine Vitals' }
            ].map((p, i) => (
              <div key={i} className="p-3 bg-navy-800 rounded-xl border border-white/5 flex justify-between items-center text-xs">
                <div>
                  <span className="font-bold text-white block">{p.name} ({p.time})</span>
                  <span className="text-slate-400">{p.type}</span>
                </div>
                <span className="px-2 py-0.5 font-bold bg-cyan-500/20 text-cyan-300 rounded border border-cyan-500/30">
                  {p.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card rounded-2xl p-5 border border-white/10 space-y-4">
          <h3 className="font-bold text-white text-base flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-purple-400" /> Clinic Diagnostic Equipment
          </h3>
          <div className="space-y-2 text-xs">
            <div className="p-3 bg-navy-800 rounded-xl border border-white/5 flex justify-between">
              <span className="text-slate-300 font-semibold">ECG Telemetry Bay 1:</span>
              <span className="text-emerald-400 font-bold">OPERATIONAL</span>
            </div>
            <div className="p-3 bg-navy-800 rounded-xl border border-white/5 flex justify-between">
              <span className="text-slate-300 font-semibold">POC Blood Glucose Analyzer:</span>
              <span className="text-emerald-400 font-bold">CALIBRATED</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
