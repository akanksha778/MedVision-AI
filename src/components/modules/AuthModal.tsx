import React, { useState } from 'react';
import { UserRole } from '../../types';
import { Lock, ShieldCheck, User, CheckCircle2, X } from 'lucide-react';

interface Props {
  currentRole: UserRole;
  onRoleSelect: (role: UserRole) => void;
  onClose: () => void;
}

export const AuthModal: React.FC<Props> = ({ currentRole, onRoleSelect, onClose }) => {
  const [email, setEmail] = useState('rajesh.kumar@medvision.health');
  const [password, setPassword] = useState('••••••••••••');
  const [selectedRole, setSelectedRole] = useState<UserRole>(currentRole);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const rolesList: { role: UserRole; title: string; desc: string }[] = [
    { role: 'patient', title: 'Patient Portal', desc: 'Vitals, Wearables, SOS & Labs' },
    { role: 'doctor', title: 'Doctor Portal', desc: 'Clinical Queue, AI Brief & Sign-off' },
    { role: 'hospital', title: 'Hospital Node', desc: 'Bed Occupancy & Emergency Dispatch' },
    { role: 'clinic', title: 'Outpatient Clinic', desc: 'Appointments & Equipment' },
    { role: 'admin', title: 'Admin Portal', desc: 'Audit Logs & Platform Security' },
    { role: 'caregiver', title: 'Caregiver Portal', desc: 'Shared Family Access & Alerts' },
    { role: 'laboratory', title: 'Diagnostic Lab', desc: 'Report OCR & Biomarker Parsing' },
    { role: 'pharmacy', title: 'Pharmacy Node', desc: 'Prescriptions & Inventory' }
  ];

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsAuthenticated(true);
    setTimeout(() => {
      onRoleSelect(selectedRole);
      onClose();
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="relative w-full max-w-xl bg-navy-900 border border-cyan-500/30 rounded-2xl shadow-2xl overflow-hidden">
        <div className="px-6 py-4 bg-navy-800 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
              <Lock className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-bold text-white text-lg">MedVision Secure RBAC Authentication</h2>
              <p className="text-xs text-slate-400">Select Role & Access Authenticated Portal</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-slate-800 text-slate-400">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleLoginSubmit} className="p-6 space-y-5">
          <div className="space-y-3">
            <label className="text-xs font-bold text-slate-300">Select Role to Access:</label>
            <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto pr-1">
              {rolesList.map((r) => (
                <button
                  type="button"
                  key={r.role}
                  onClick={() => setSelectedRole(r.role)}
                  className={`p-3 text-left rounded-xl border transition ${
                    selectedRole === r.role
                      ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300'
                      : 'bg-navy-800 border-white/5 text-slate-400 hover:text-white'
                  }`}
                >
                  <span className="font-bold text-xs block text-white">{r.title}</span>
                  <span className="text-[10px] text-slate-400">{r.desc}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3 pt-2">
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">Email Identifier</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-2.5 bg-navy-950 border border-white/10 rounded-xl text-xs text-white"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">Passkey / Token</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-2.5 bg-navy-950 border border-white/10 rounded-xl text-xs text-white"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-cyan-500 hover:bg-cyan-400 text-navy-950 font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition"
          >
            {isAuthenticated ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-emerald-950" /> Authenticated! Launching Portal...
              </>
            ) : (
              <>
                <ShieldCheck className="w-4 h-4" /> Authenticate & Switch Role
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};
