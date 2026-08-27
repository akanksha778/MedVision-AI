import React from 'react';
import { AlertTriangle, ShieldAlert, PhoneCall, MapPin, Heart, Activity, X } from 'lucide-react';
import { EmergencyTrigger, PatientProfile } from '../../types';

interface Props {
  trigger: EmergencyTrigger;
  patient: PatientProfile;
  onClose: () => void;
}

export const EmergencySOSModal: React.FC<Props> = ({ trigger, patient, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="relative w-full max-w-2xl bg-navy-900 border-2 border-crimson-500 rounded-2xl shadow-2xl overflow-hidden pulse-glow-red">
        {/* Header */}
        <div className="bg-crimson-600 px-6 py-4 flex items-center justify-between text-white">
          <div className="flex items-center gap-3">
            <ShieldAlert className="w-8 h-8 animate-bounce" />
            <div>
              <h2 className="text-xl font-extrabold tracking-wide uppercase">PRE-LLM EMERGENCY ENGINE ACTIVATED</h2>
              <p className="text-xs text-red-100 font-medium">Bypassed Probabilistic LLM — Deterministic Rule Triggered</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-crimson-700 text-white">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
          {/* Emergency Reason */}
          <div className="p-4 bg-red-950/40 border border-red-500/40 rounded-xl space-y-2">
            <div className="flex items-center gap-2 text-red-400 font-semibold">
              <AlertTriangle className="w-5 h-5" />
              <span>Triggered Deterministic Safety Rules:</span>
            </div>
            <ul className="list-disc list-inside space-y-1 text-sm text-red-200 font-mono">
              {trigger.triggeredRules.map((rule, idx) => (
                <li key={idx}>{rule}</li>
              ))}
            </ul>
          </div>

          {/* Emergency Card Overview */}
          <div className="p-4 bg-navy-800 border border-white/10 rounded-xl space-y-3">
            <h3 className="text-sm font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-2">
              <Heart className="w-4 h-4 text-red-500" /> Emergency Medical Card (Verified Patient Data)
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div>
                <span className="text-slate-400 block">Patient Name</span>
                <span className="font-bold text-white text-sm">{patient.name}</span>
              </div>
              <div>
                <span className="text-slate-400 block">Age / Gender</span>
                <span className="font-semibold text-white">{patient.age}y / {patient.gender}</span>
              </div>
              <div>
                <span className="text-slate-400 block">Blood Group</span>
                <span className="font-extrabold text-red-400 text-sm">{patient.bloodGroup}</span>
              </div>
              <div>
                <span className="text-slate-400 block">Known Allergies</span>
                <span className="font-semibold text-amber-300">{patient.allergies.join(', ')}</span>
              </div>
            </div>
            <div className="pt-2 border-t border-white/5 text-xs text-slate-300">
              <span className="text-slate-400">Active Medications: </span>
              {patient.activeMedications.join(', ')}
            </div>
          </div>

          {/* Dispatch & Coordinates */}
          <div className="p-4 bg-emerald-950/30 border border-emerald-500/40 rounded-xl space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-emerald-400 font-semibold">
                <MapPin className="w-5 h-5" />
                <span>Hospital Emergency Ward Coordinated</span>
              </div>
              <span className="px-2.5 py-1 text-xs font-bold bg-emerald-500/20 text-emerald-300 rounded-full border border-emerald-500/30">
                ETA: {trigger.dispatchCoordinates.etaMinutes} mins
              </span>
            </div>
            <p className="text-sm font-bold text-white">{trigger.dispatchCoordinates.nearestHospital}</p>
            <p className="text-xs text-slate-300">
              Distance: <span className="text-white font-medium">{trigger.dispatchCoordinates.distanceKm} km</span> | GPS: {trigger.dispatchCoordinates.lat}, {trigger.dispatchCoordinates.lng}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <button
              onClick={() => alert(`Dialing Emergency Response Service (108 / 112)... SOS dispatched to ${patient.emergencyContact.phone}`)}
              className="w-full py-3 px-4 bg-crimson-600 hover:bg-crimson-500 text-white font-bold rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-crimson-600/40 transition"
            >
              <PhoneCall className="w-5 h-5 animate-bounce" /> CALL EMERGENCY SOS (108)
            </button>
            <button
              onClick={() => alert(`Notifying Emergency Contact: ${patient.emergencyContact.name} (${patient.emergencyContact.phone}) with live GPS coordinates.`)}
              className="w-full py-3 px-4 bg-navy-700 hover:bg-navy-600 text-cyan-300 border border-cyan-500/40 font-semibold rounded-xl flex items-center justify-center gap-2 transition"
            >
              <Activity className="w-5 h-5" /> Notify Caregiver & Family
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
