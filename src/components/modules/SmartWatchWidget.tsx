import React, { useState, useEffect } from 'react';
import { Watch, Heart, Activity, Flame, Footprints, ShieldCheck, Zap } from 'lucide-react';
import { VitalSign } from '../../types';
import { generateLiveWearableStream } from '../../engine/digitalTwinEngine';

interface Props {
  vitals: VitalSign;
  onStreamUpdate?: (v: VitalSign) => void;
}

export const SmartWatchWidget: React.FC<Props> = ({ vitals: initialVitals, onStreamUpdate }) => {
  const [currentVitals, setCurrentVitals] = useState<VitalSign>(initialVitals);
  const [isLiveSync, setIsLiveSync] = useState(true);

  useEffect(() => {
    if (!isLiveSync) return;
    const interval = setInterval(() => {
      const updated = generateLiveWearableStream();
      setCurrentVitals(updated);
      if (onStreamUpdate) onStreamUpdate(updated);
    }, 4000);
    return () => clearInterval(interval);
  }, [isLiveSync, onStreamUpdate]);

  return (
    <div className="glass-card rounded-2xl p-5 border border-white/10 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
            <Watch className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-white text-base">Smart Health Watch Telemetry</h3>
              <span className="px-2 py-0.5 text-[10px] font-bold bg-cyan-500/20 text-cyan-300 rounded-full border border-cyan-500/40">
                MEDWATCH-PRO-X9
              </span>
            </div>
            <p className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              Live Sync: {currentVitals.timestamp}
            </p>
          </div>
        </div>

        <button
          onClick={() => setIsLiveSync(!isLiveSync)}
          className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition ${
            isLiveSync
              ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
              : 'bg-slate-800 text-slate-400 border-white/10'
          }`}
        >
          {isLiveSync ? 'Live Telemetry Active' : 'Paused'}
        </button>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {/* Heart Rate */}
        <div className="p-3.5 rounded-xl bg-navy-800/80 border border-white/5 space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Heart Rate</span>
            <Heart className="w-4 h-4 text-red-500 animate-pulse" />
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-extrabold text-white font-mono">{currentVitals.heartRate}</span>
            <span className="text-xs text-slate-400 font-medium">BPM</span>
          </div>
          <p className="text-[10px] text-emerald-400 font-medium">Resting Normal</p>
        </div>

        {/* Blood Pressure */}
        <div className="p-3.5 rounded-xl bg-navy-800/80 border border-white/5 space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Blood Pressure</span>
            <Activity className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-xl font-extrabold text-white font-mono">{currentVitals.sysBP}/{currentVitals.diaBP}</span>
            <span className="text-xs text-slate-400 font-medium">mmHg</span>
          </div>
          <p className="text-[10px] text-cyan-400 font-medium">Optimal Range</p>
        </div>

        {/* SpO2 Blood Oxygen */}
        <div className="p-3.5 rounded-xl bg-navy-800/80 border border-white/5 space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>SpO2 Oxygen</span>
            <Zap className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-extrabold text-white font-mono">{currentVitals.spo2}%</span>
          </div>
          <p className="text-[10px] text-emerald-400 font-medium">Normal Saturation</p>
        </div>

        {/* Steps & Activity */}
        <div className="p-3.5 rounded-xl bg-navy-800/80 border border-white/5 space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Steps Today</span>
            <Footprints className="w-4 h-4 text-amber-400" />
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-extrabold text-white font-mono">{currentVitals.stepsToday.toLocaleString()}</span>
          </div>
          <p className="text-[10px] text-amber-400 font-medium">Goal: 10,000</p>
        </div>
      </div>

      {/* Continuity Banner */}
      <div className="p-2.5 rounded-xl bg-cyan-950/30 border border-cyan-500/20 text-xs text-cyan-300 flex items-center justify-between">
        <span className="flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-cyan-400" /> Continuous IoT Telemetry directly feeds AI Longitudinal Timeline & Digital Twin.
        </span>
        <span className="font-mono text-[11px] text-cyan-400">256-bit AES</span>
      </div>
    </div>
  );
};
