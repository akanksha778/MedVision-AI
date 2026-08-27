import React from 'react';
import { Pill, AlertTriangle, Search, CheckCircle2 } from 'lucide-react';
import { PatientProfile } from '../../types';

interface Props {
  patient: PatientProfile;
}

export const PharmacyDashboard: React.FC<Props> = ({ patient }) => {
  return (
    <div className="space-y-6">
      <div className="glass-card rounded-2xl p-6 border border-cyan-500/20 space-y-1">
        <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
          <Pill className="w-7 h-7 text-cyan-400" /> Pharmacy Node & Inventory Portal
        </h1>
        <p className="text-xs text-slate-400">Digital Prescription Sharing & Drug Interaction / Allergy Screening</p>
      </div>

      <div className="glass-card rounded-2xl p-5 border border-white/10 space-y-4">
        <h3 className="font-bold text-white text-base">Active Patient Prescriptions for Dispensing</h3>
        <div className="p-4 rounded-xl bg-navy-800 border border-white/5 space-y-3 text-xs">
          <div className="flex justify-between items-center font-bold text-white">
            <span>Patient: {patient.name} ({patient.id})</span>
            <span className="text-amber-300 font-mono">Allergies: {patient.allergies.join(', ')}</span>
          </div>
          <div className="space-y-1">
            {patient.activeMedications.map((med, idx) => (
              <div key={idx} className="p-2 bg-navy-950 rounded border border-white/5 flex justify-between items-center text-slate-200">
                <span>{med}</span>
                <span className="text-emerald-400 font-bold">In Stock (Dispensed)</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
