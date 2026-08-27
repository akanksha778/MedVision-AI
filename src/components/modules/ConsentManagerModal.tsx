import React, { useState } from 'react';
import { Lock, Key, ShieldCheck, Eye, Trash2, Clock, X } from 'lucide-react';
import { ConsentRecord, AuditLog } from '../../types';

interface Props {
  consents: ConsentRecord[];
  auditLogs: AuditLog[];
  onClose: () => void;
  onRevoke: (id: string) => void;
}

export const ConsentManagerModal: React.FC<Props> = ({ consents, auditLogs, onClose, onRevoke }) => {
  const [activeTab, setActiveTab] = useState<'consents' | 'audit'>('consents');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
      <div className="relative w-full max-w-2xl bg-navy-900 border border-cyan-500/30 rounded-2xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 bg-navy-800 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
              <Lock className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-bold text-white text-lg">Fine-Grained Consent & Audit Governance</h2>
              <p className="text-xs text-slate-400">Zero-Trust Patient-Controlled Data Access & Immutable Logs</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-slate-800 text-slate-400">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Selection */}
        <div className="flex border-b border-white/10 bg-navy-950 px-6 pt-2">
          <button
            onClick={() => setActiveTab('consents')}
            className={`pb-3 text-xs font-bold px-4 border-b-2 transition ${
              activeTab === 'consents'
                ? 'border-cyan-400 text-cyan-400'
                : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            Active Access Permissions ({consents.length})
          </button>
          <button
            onClick={() => setActiveTab('audit')}
            className={`pb-3 text-xs font-bold px-4 border-b-2 transition ${
              activeTab === 'audit'
                ? 'border-cyan-400 text-cyan-400'
                : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            Immutable Access Logs ({auditLogs.length})
          </button>
        </div>

        <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
          {activeTab === 'consents' ? (
            <div className="space-y-3">
              {consents.map((item) => (
                <div key={item.id} className="p-4 rounded-xl bg-navy-800 border border-white/10 flex items-center justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-white text-sm">{item.entityName}</h4>
                      <span className="px-2 py-0.5 text-[10px] bg-cyan-500/20 text-cyan-300 rounded border border-cyan-500/30">
                        {item.entityRole}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1 pt-1">
                      {item.grantedScopes.map((scope, idx) => (
                        <span key={idx} className="px-2 py-0.5 text-[10px] bg-navy-950 text-slate-300 font-mono rounded">
                          {scope}
                        </span>
                      ))}
                    </div>
                    <p className="text-[11px] text-slate-400 pt-1">Expires: {item.expiresAt}</p>
                  </div>

                  <button
                    onClick={() => onRevoke(item.id)}
                    className="p-2 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-400 border border-red-500/30 text-xs font-semibold flex items-center gap-1 transition"
                  >
                    <Trash2 className="w-4 h-4" /> Revoke Access
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-2">
              {auditLogs.map((log) => (
                <div key={log.id} className="p-3 rounded-xl bg-navy-800 border border-white/5 flex items-center justify-between text-xs">
                  <div className="space-y-0.5">
                    <span className="font-bold text-white">{log.actorName} ({log.actorRole})</span>
                    <p className="text-slate-400 font-mono text-[11px]">Action: {log.action} | Resource: {log.resourceAccessed}</p>
                  </div>
                  <div className="text-right space-y-0.5">
                    <span className="text-slate-400 font-mono">{log.timestamp}</span>
                    <p className="text-[10px] text-cyan-400 font-mono">{log.ipAddress}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
