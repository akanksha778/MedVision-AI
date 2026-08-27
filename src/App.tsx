import React, { useState } from 'react';
import { UserRole, PatientProfile, VitalSign, LabReport, EmergencyTrigger, ConsentRecord, AuditLog } from './types';
import { INITIAL_PATIENT, INITIAL_VITALS, MOCK_LAB_REPORTS, MOCK_CONSENT_RECORDS, MOCK_AUDIT_LOGS } from './mock/mockData';
import { PatientDashboard } from './components/dashboards/PatientDashboard';
import { DoctorDashboard } from './components/dashboards/DoctorDashboard';
import { HospitalDashboard } from './components/dashboards/HospitalDashboard';
import { ClinicDashboard } from './components/dashboards/ClinicDashboard';
import { AdminDashboard } from './components/dashboards/AdminDashboard';
import { CaregiverDashboard } from './components/dashboards/CaregiverDashboard';
import { LabDashboard } from './components/dashboards/LabDashboard';
import { PharmacyDashboard } from './components/dashboards/PharmacyDashboard';
import { EmergencySOSModal } from './components/modules/EmergencySOSModal';
import { SymptomCheckerModal } from './components/modules/SymptomCheckerModal';
import { LabReportUploadModal } from './components/modules/LabReportUploadModal';
import { ConsentManagerModal } from './components/modules/ConsentManagerModal';
import { ShieldAlert, HeartPulse, User, Lock, Activity, Watch } from 'lucide-react';

export function App() {
  const [currentRole, setCurrentRole] = useState<UserRole>('patient');
  const [patient, setPatient] = useState<PatientProfile>(INITIAL_PATIENT);
  const [vitals, setVitals] = useState<VitalSign>(INITIAL_VITALS);
  const [labReports, setLabReports] = useState<LabReport[]>(MOCK_LAB_REPORTS);
  const [consents, setConsents] = useState<ConsentRecord[]>(MOCK_CONSENT_RECORDS);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(MOCK_AUDIT_LOGS);

  // Modals state
  const [showEmergencyModal, setShowEmergencyModal] = useState(false);
  const [emergencyTrigger, setEmergencyTrigger] = useState<EmergencyTrigger | null>(null);
  const [showSymptomChecker, setShowSymptomChecker] = useState(false);
  const [showLabUpload, setShowLabUpload] = useState(false);
  const [showConsentManager, setShowConsentManager] = useState(false);

  const handleTriggerEmergencyManually = () => {
    setEmergencyTrigger({
      isEmergency: true,
      triggeredRules: ['MANUAL SOS BUTTON ACTIVATED BY PATIENT'],
      severity: 'CRITICAL_SOS',
      recommendedAction: 'Direct SOS dispatch triggered.',
      dispatchCoordinates: {
        lat: 28.6139,
        lng: 77.2090,
        nearestHospital: 'AIIMS Apex Trauma Center & Emergency Department',
        distanceKm: 2.4,
        etaMinutes: 6
      }
    });
    setShowEmergencyModal(true);
  };

  const handleRevokeConsent = (id: string) => {
    setConsents(consents.filter(c => c.id !== id));
  };

  const roles: { role: UserRole; label: string }[] = [
    { role: 'patient', label: 'Patient Portal' },
    { role: 'doctor', label: 'Doctor Portal' },
    { role: 'hospital', label: 'Hospital Node' },
    { role: 'clinic', label: 'Outpatient Clinic' },
    { role: 'admin', label: 'Admin Portal' },
    { role: 'caregiver', label: 'Caregiver Portal' },
    { role: 'laboratory', label: 'Diagnostic Lab' },
    { role: 'pharmacy', label: 'Pharmacy Node' }
  ];

  return (
    <div className="min-h-screen bg-[#070C1E] text-slate-100 flex flex-col selection:bg-cyan-500 selection:text-navy-900">
      {/* Top Header */}
      <header className="sticky top-0 z-40 bg-navy-900/90 backdrop-blur-md border-b border-white/10 px-4 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-4">
        {/* Brand Logo */}
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-cyan-500 to-cyan-700 text-navy-950 font-black shadow-lg shadow-cyan-500/20">
            <HeartPulse className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-black tracking-wider text-white">MEDVISION AI</h1>
              <span className="px-2 py-0.5 text-[10px] font-extrabold bg-cyan-500/20 text-cyan-300 rounded border border-cyan-500/40 uppercase">
                SIH 2026 Edition
              </span>
            </div>
            <p className="text-[11px] text-slate-400">Intelligent Healthcare Ecosystem for Connected, Secure & AI-Assisted Care</p>
          </div>
        </div>

        {/* Role Portal Switcher */}
        <div className="flex items-center gap-1.5 overflow-x-auto py-1 max-w-full">
          {roles.map((r) => (
            <button
              key={r.role}
              onClick={() => setCurrentRole(r.role)}
              className={`px-3 py-1.5 text-xs font-bold rounded-xl whitespace-nowrap transition ${
                currentRole === r.role
                  ? 'bg-cyan-500 text-navy-950 shadow-md shadow-cyan-500/30'
                  : 'bg-navy-800 text-slate-300 hover:bg-navy-700 hover:text-white border border-white/5'
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>

        {/* Quick Emergency Mode Banner */}
        <button
          onClick={handleTriggerEmergencyManually}
          className="px-3.5 py-2 bg-crimson-600 hover:bg-crimson-500 text-white font-extrabold text-xs tracking-wider rounded-xl pulse-glow-red flex items-center gap-1.5 uppercase transition"
        >
          <ShieldAlert className="w-4 h-4 animate-bounce" /> SOS EMERGENCY
        </button>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 lg:p-8 space-y-6">
        {currentRole === 'patient' && (
          <PatientDashboard
            patient={patient}
            vitals={vitals}
            labReports={labReports}
            onOpenSymptomChecker={() => setShowSymptomChecker(true)}
            onOpenLabUpload={() => setShowLabUpload(true)}
            onOpenConsentManager={() => setShowConsentManager(true)}
            onTriggerEmergency={handleTriggerEmergencyManually}
          />
        )}
        {currentRole === 'doctor' && (
          <DoctorDashboard patient={patient} labReports={labReports} />
        )}
        {currentRole === 'hospital' && <HospitalDashboard />}
        {currentRole === 'clinic' && <ClinicDashboard />}
        {currentRole === 'admin' && <AdminDashboard />}
        {currentRole === 'caregiver' && <CaregiverDashboard patient={patient} vitals={vitals} />}
        {currentRole === 'laboratory' && (
          <LabDashboard labReports={labReports} onOpenLabUpload={() => setShowLabUpload(true)} />
        )}
        {currentRole === 'pharmacy' && <PharmacyDashboard patient={patient} />}
      </main>

      {/* Modals */}
      {showEmergencyModal && emergencyTrigger && (
        <EmergencySOSModal
          trigger={emergencyTrigger}
          patient={patient}
          onClose={() => setShowEmergencyModal(false)}
        />
      )}
      {showSymptomChecker && (
        <SymptomCheckerModal
          patient={patient}
          onClose={() => setShowSymptomChecker(false)}
          onEmergencyTriggered={(trigger) => {
            setEmergencyTrigger(trigger);
            setShowEmergencyModal(true);
          }}
        />
      )}
      {showLabUpload && (
        <LabReportUploadModal
          onClose={() => setShowLabUpload(false)}
          onReportParsed={(newReport) => setLabReports([newReport, ...labReports])}
        />
      )}
      {showConsentManager && (
        <ConsentManagerModal
          consents={consents}
          auditLogs={auditLogs}
          onClose={() => setShowConsentManager(false)}
          onRevoke={handleRevokeConsent}
        />
      )}

      {/* Footer */}
      <footer className="bg-navy-900 border-t border-white/10 px-8 py-4 text-center text-xs text-slate-500">
        MEDVISION AI — Smart India Hackathon Architecture Package. Clinical Decision Support System. AI assists under verified human doctor oversight.
      </footer>
    </div>
  );
}
