import React from 'react';
import { Building2, Bed, AlertCircle, Users, Activity, ShieldAlert, Cpu } from 'lucide-react';
import { HOSPITAL_METRICS } from '../../mock/mockData';

export const HospitalDashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="glass-card rounded-2xl p-6 border border-cyan-500/20 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
            <Building2 className="w-7 h-7 text-cyan-400" /> Apex Super Speciality Hospital Node
          </h1>
          <p className="text-xs text-slate-400">
            Real-time Bed Occupancy | Emergency Ward Dispatch | Staff Roster & Diagnostic Resource Telemetry
          </p>
        </div>
        <span className="px-3 py-1.5 text-xs font-extrabold bg-emerald-500/20 text-emerald-300 rounded-xl border border-emerald-500/40">
          Node Status: Operational (100% Uptime)
        </span>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="glass-card rounded-2xl p-4 border border-white/10 space-y-1">
          <span className="text-xs text-slate-400 flex items-center gap-1.5">
            <Bed className="w-4 h-4 text-cyan-400" /> ICU Bed Occupancy
          </span>
          <div className="text-2xl font-extrabold text-white font-mono">{HOSPITAL_METRICS.occupiedICUBeds} / {HOSPITAL_METRICS.totalICUBeds}</div>
          <p className="text-[10px] text-amber-400 font-semibold">85% Occupied (6 Available)</p>
        </div>

        <div className="glass-card rounded-2xl p-4 border border-white/10 space-y-1">
          <span className="text-xs text-slate-400 flex items-center gap-1.5">
            <Activity className="w-4 h-4 text-emerald-400" /> General Ward Beds
          </span>
          <div className="text-2xl font-extrabold text-white font-mono">{HOSPITAL_METRICS.occupiedGeneralBeds} / {HOSPITAL_METRICS.totalGeneralBeds}</div>
          <p className="text-[10px] text-emerald-400 font-semibold">52 Beds Ready</p>
        </div>

        <div className="glass-card rounded-2xl p-4 border border-white/10 space-y-1">
          <span className="text-xs text-slate-400 flex items-center gap-1.5">
            <Cpu className="w-4 h-4 text-purple-400" /> Ventilator Units
          </span>
          <div className="text-2xl font-extrabold text-white font-mono">{HOSPITAL_METRICS.occupiedICUBeds - 16} / {HOSPITAL_METRICS.activeVentilators}</div>
          <p className="text-[10px] text-purple-300 font-semibold">6 Units Standby</p>
        </div>

        <div className="glass-card rounded-2xl p-4 border border-white/10 space-y-1">
          <span className="text-xs text-slate-400 flex items-center gap-1.5">
            <Users className="w-4 h-4 text-amber-400" /> Staff Roster On-Duty
          </span>
          <div className="text-2xl font-extrabold text-white font-mono">{HOSPITAL_METRICS.onDutyDoctors} MD / {HOSPITAL_METRICS.onDutyNurses} RN</div>
          <p className="text-[10px] text-cyan-300 font-semibold">Shift Shift-A Active</p>
        </div>
      </div>

      {/* Emergency Dispatch & Queue */}
      <div className="glass-card rounded-2xl p-6 border border-white/10 space-y-4">
        <h3 className="font-bold text-white text-base flex items-center gap-2">
          <ShieldAlert className="w-5 h-5 text-red-500" /> Pre-LLM Emergency Dispatch Stream
        </h3>
        <div className="p-4 rounded-xl bg-red-950/30 border border-red-500/40 space-y-3">
          <div className="flex justify-between items-center text-xs">
            <span className="font-bold text-red-300">DISPATCH #SOS-8812 - AMBULANCE UNIT 04</span>
            <span className="px-2 py-0.5 bg-red-500/20 text-red-200 font-bold rounded">EN ROUTE (ETA 6 MINS)</span>
          </div>
          <p className="text-xs text-slate-200">Patient: Rajesh Kumar (48y M) | Trigger: Deterministic Red-Flag Chest Pain Rule</p>
          <div className="text-[11px] font-mono text-cyan-300 bg-navy-950 p-2 rounded border border-white/5">
            GPS Target: 28.6139 N, 77.2090 E | Cardiac Cath Lab 2 Prepped
          </div>
        </div>
      </div>
    </div>
  );
};
