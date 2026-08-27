import React from 'react';
import { Calendar, Activity, FileText, Pill, ShieldAlert, Video, Heart, X } from 'lucide-react';
import { PatientProfile, VitalSign, LabReport } from '../../types';

interface Props {
  patient: PatientProfile;
  vitals: VitalSign;
  labReports: LabReport[];
  onClose: () => void;
}

export const LongitudinalTimelineModal: React.FC<Props> = ({ patient, vitals, labReports, onClose }) => {
  const timelineEvents = [
    {
      date: '2026-08-27 (Today)',
      category: 'Smart Watch Telemetry',
      icon: <Activity className="w-4 h-4 text-cyan-400" />,
      title: `Live Wearable Telemetry Ingested (Heart Rate: ${vitals.heartRate} bpm, BP: ${vitals.sysBP}/${vitals.diaBP} mmHg)`,
      badge: 'IoT Stream'
    },
    {
      date: '2026-08-20',
      category: 'Diagnostic Lab OCR',
      icon: <FileText className="w-4 h-4 text-emerald-400" />,
      title: 'Comprehensive Metabolic Panel Processed (Fasting Glucose 128 mg/dL, HbA1c 7.1%)',
      badge: 'Lab OCR'
    },
    {
      date: '2026-08-15',
      category: 'Telemedicine Consultation',
      icon: <Video className="w-4 h-4 text-purple-400" />,
      title: 'Outpatient Follow-up with Dr. Anita Sharma (Prescribed Metformin 500mg)',
      badge: 'Consultation'
    },
    {
      date: '2026-07-02',
      category: 'Emergency SOS',
      icon: <ShieldAlert className="w-4 h-4 text-red-500" />,
      title: 'Emergency Safety Pre-LLM Trigger Test (Elevated BP 185/100 mmHg - Dispatched Ambulance 04)',
      badge: 'Emergency SOS'
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="relative w-full max-w-3xl bg-navy-900 border border-cyan-500/30 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="px-6 py-4 bg-navy-800 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
              <Calendar className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-bold text-white text-lg">Longitudinal Health Timeline</h2>
              <p className="text-xs text-slate-400">Multi-Year Chronological History: Symptoms, Vitals, Labs & Emergency Events</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-slate-800 text-slate-400">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6 overflow-y-auto">
          {/* Vertical Timeline */}
          <div className="relative pl-6 border-l-2 border-cyan-500/30 space-y-6">
            {timelineEvents.map((evt, idx) => (
              <div key={idx} className="relative group">
                {/* Timeline Bullet Dot */}
                <div className="absolute -left-[31px] top-1 p-1.5 rounded-full bg-navy-900 border-2 border-cyan-400 shadow-md">
                  {evt.icon}
                </div>

                <div className="p-4 rounded-xl bg-navy-800 border border-white/10 space-y-1 hover:border-cyan-400 transition">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-cyan-300">{evt.date}</span>
                    <span className="px-2 py-0.5 text-[10px] font-bold bg-navy-950 text-slate-300 rounded border border-white/5">
                      {evt.badge}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-white pt-1">{evt.title}</p>
                  <span className="text-[11px] text-slate-400 font-mono">Category: {evt.category}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
