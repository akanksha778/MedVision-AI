import React from 'react';
import { ShieldCheck, Lock, Activity, Users, Database, FileText } from 'lucide-react';
import { MOCK_AUDIT_LOGS } from '../../mock/mockData';

export const AdminDashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="glass-card rounded-2xl p-6 border border-cyan-500/20 space-y-1">
        <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
          <ShieldCheck className="w-7 h-7 text-cyan-400" /> Platform Governance & Audit Portal
        </h1>
        <p className="text-xs text-slate-400">System Audit Logs | RBAC Policy Enforcement | HIPAA/DISHA Compliance Tracking</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="glass-card rounded-2xl p-4 border border-white/10 space-y-1">
          <span className="text-xs text-slate-400">Registered Platform Users</span>
          <div className="text-2xl font-extrabold text-white font-mono">14,280</div>
          <p className="text-[10px] text-emerald-400 font-semibold">+12% this month</p>
        </div>
        <div className="glass-card rounded-2xl p-4 border border-white/10 space-y-1">
          <span className="text-xs text-slate-400">Active Node Connections</span>
          <div className="text-2xl font-extrabold text-white font-mono">128 Clinics / Hospitals</div>
          <p className="text-[10px] text-cyan-300 font-semibold">Live Socket Sync</p>
        </div>
        <div className="glass-card rounded-2xl p-4 border border-white/10 space-y-1">
          <span className="text-xs text-slate-400">Audit Compliance Score</span>
          <div className="text-2xl font-extrabold text-emerald-400 font-mono">100% compliant</div>
          <p className="text-[10px] text-emerald-300 font-semibold">Zero Unverified Data Access</p>
        </div>
      </div>

      {/* System Audit Logs */}
      <div className="glass-card rounded-2xl p-6 border border-white/10 space-y-4">
        <h3 className="font-bold text-white text-base flex items-center gap-2">
          <Lock className="w-5 h-5 text-cyan-400" /> System Immutable Audit Trail
        </h3>
        <div className="space-y-2">
          {MOCK_AUDIT_LOGS.map((log) => (
            <div key={log.id} className="p-3 bg-navy-800 rounded-xl border border-white/5 flex justify-between items-center text-xs">
              <div>
                <span className="font-bold text-white">{log.actorName} ({log.actorRole})</span>
                <p className="text-slate-400 text-[11px]">Action: {log.action} | Resource: {log.resourceAccessed}</p>
              </div>
              <div className="text-right">
                <span className="text-cyan-300 font-mono text-[11px] block">{log.timestamp}</span>
                <span className="text-[10px] text-slate-400 font-mono">IP: {log.ipAddress}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
