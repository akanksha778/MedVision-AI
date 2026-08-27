import React from 'react';
import { Flower2, Heart, Sparkles, CheckCircle2, AlertCircle } from 'lucide-react';
import { AYUSH_PREVENTIVE_CATALOG } from '../../engine/ayushEngine';

export const AYUSHModule: React.FC = () => {
  return (
    <div className="glass-card rounded-2xl p-6 border border-emerald-500/20 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
            <Flower2 className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              AYUSH Preventive Wellness Layer
              <span className="px-2.5 py-0.5 text-xs font-semibold bg-emerald-500/20 text-emerald-300 rounded-full border border-emerald-500/30">
                Preventive Routine
              </span>
            </h2>
            <p className="text-xs text-slate-400">
              Ministry of AYUSH Recommended Yoga, Pranayama & Lifestyle Practices for Metabolic & Cardiovascular Harmony
            </p>
          </div>
        </div>
      </div>

      {/* Catalog Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {AYUSH_PREVENTIVE_CATALOG.map((routine, idx) => (
          <div key={idx} className="p-4 rounded-xl bg-navy-800/90 border border-white/10 space-y-3 flex flex-col justify-between hover:border-emerald-500/40 transition">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 text-[10px] font-bold bg-emerald-500/20 text-emerald-300 rounded border border-emerald-500/30">
                  {routine.category}
                </span>
                <span className="text-xs text-slate-400 font-mono">{routine.durationMinutes} mins</span>
              </div>
              <h3 className="font-bold text-white text-base leading-snug">{routine.title}</h3>
              <p className="text-xs text-cyan-400 font-medium">Target: {routine.targetSystem}</p>
              
              <div className="space-y-1 pt-2">
                <span className="text-xs font-semibold text-slate-300 block">Instructions:</span>
                <ul className="space-y-1">
                  {routine.instructions.slice(0, 2).map((inst, i) => (
                    <li key={i} className="text-[11px] text-slate-400 flex items-start gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{inst}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-3 border-t border-white/5 space-y-2">
              <p className="text-[11px] text-emerald-300 bg-emerald-950/40 p-2 rounded-lg border border-emerald-500/20">
                <strong>Benefits:</strong> {routine.benefits}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Distinction Disclaimer */}
      <div className="p-3.5 rounded-xl bg-amber-950/30 border border-amber-500/30 text-amber-200 text-xs flex items-start gap-2.5">
        <AlertCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
        <div>
          <strong className="block text-amber-300">AYUSH Clinical Disclaimer:</strong>
          AYUSH wellness recommendations provide evidence-informed preventive lifestyle and stress-reduction support. They are strictly distinguished from medical diagnoses or acute pharmaceutical prescriptions and do not replace attending physician care.
        </div>
      </div>
    </div>
  );
};
