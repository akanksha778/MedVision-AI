import { PatientProfile, VitalSign, LabReport, ConsentRecord, AuditLog } from '../types';

export const INITIAL_PATIENT: PatientProfile = {
  id: 'PAT-9021',
  name: 'Rajesh Kumar',
  age: 48,
  gender: 'Male',
  bloodGroup: 'O+',
  allergies: ['Penicillin', 'Sulfa Drugs'],
  activeMedications: ['Metformin 500mg', 'Aspirin 75mg', 'Atorvastatin 10mg'],
  preExistingConditions: ['Type 2 Diabetes Mellitus', 'Essential Hypertension'],
  emergencyContact: {
    name: 'Sunita Kumar',
    relationship: 'Spouse',
    phone: '+91 98765 43210'
  },
  smartWatchConnected: true,
  wearableDeviceId: 'MEDWATCH-PRO-X9',
  digitalTwinHealthScore: 84
};

export const INITIAL_VITALS: VitalSign = {
  timestamp: 'Just now',
  heartRate: 74,
  sysBP: 126,
  diaBP: 82,
  spo2: 98,
  respiratoryRate: 16,
  temperature: 98.6,
  glucoseLevel: 128,
  stepsToday: 6420
};

export const MOCK_LAB_REPORTS: LabReport[] = [
  {
    id: 'LAB-2026-0881',
    patientId: 'PAT-9021',
    reportName: 'Comprehensive_Metabolic_Lipid_Panel.pdf',
    dateUploaded: '2026-08-20',
    fileType: 'PDF',
    doctorReviewStatus: 'VERIFIED',
    doctorNotes: 'Glycemic control stable. Continue Metformin dosage.',
    extractedBiomarkers: [
      { name: 'Fasting Glucose', value: 128, unit: 'mg/dL', referenceRange: '70-99', status: 'abnormal_high', clinicalContext: 'Mild fasting hyperglycemia.' },
      { name: 'HbA1c', value: 7.1, unit: '%', referenceRange: '4.0-5.6', status: 'abnormal_high', clinicalContext: 'Diabetic target < 7.0%.' },
      { name: 'Hemoglobin', value: 14.5, unit: 'g/dL', referenceRange: '13.5-17.5', status: 'normal', clinicalContext: 'Healthy oxygen capacity.' },
      { name: 'eGFR', value: 92, unit: 'mL/min/1.73m²', referenceRange: '> 90', status: 'normal', clinicalContext: 'Normal renal filtration.' },
      { name: 'Serum Creatinine', value: 1.0, unit: 'mg/dL', referenceRange: '0.7-1.3', status: 'normal', clinicalContext: 'Normal renal excretion.' },
      { name: 'LDL Cholesterol', value: 112, unit: 'mg/dL', referenceRange: '< 100', status: 'abnormal_high', clinicalContext: 'Mild elevation.' }
    ],
    plainLanguageSummary: 'Fasting Blood Sugar and HbA1c are slightly above normal diabetic target. Renal and liver markers remain healthy.'
  }
];

export const MOCK_CONSENT_RECORDS: ConsentRecord[] = [
  {
    id: 'CON-001',
    entityName: 'Dr. Anita Sharma (Cardiologist)',
    entityRole: 'Attending Physician',
    grantedScopes: ['EHR_READ', 'LAB_READ', 'WEARABLE_STREAM', 'PRESCRIPTION_WRITE'],
    expiresAt: '2026-12-31',
    isActive: true
  },
  {
    id: 'CON-002',
    entityName: 'Max Super Speciality Hospital Lab',
    entityRole: 'Diagnostic Laboratory',
    grantedScopes: ['LAB_READ'],
    expiresAt: '2026-09-15',
    isActive: true
  },
  {
    id: 'CON-003',
    entityName: 'Apollo Pharmacy Central Node',
    entityRole: 'Pharmacy',
    grantedScopes: ['PRESCRIPTION_WRITE'],
    expiresAt: '2026-10-01',
    isActive: true
  }
];

export const MOCK_AUDIT_LOGS: AuditLog[] = [
  { id: 'LOG-991', timestamp: '2026-08-27 10:45:12', actorName: 'Dr. Anita Sharma', actorRole: 'doctor', action: 'VIEWED_AI_CLINICAL_BRIEF', ipAddress: '192.168.1.45', resourceAccessed: 'Patient/PAT-9021' },
  { id: 'LOG-992', timestamp: '2026-08-27 09:30:00', actorName: 'SmartWatch Telemetry Sync', actorRole: 'patient', action: 'INGESTED_WEARABLE_STREAM', ipAddress: '10.0.4.12', resourceAccessed: 'Vitals/Wearable' },
  { id: 'LOG-993', timestamp: '2026-08-26 18:20:11', actorName: 'Rajesh Kumar', actorRole: 'patient', action: 'MODIFIED_FINE_GRAINED_CONSENT', ipAddress: '192.168.1.102', resourceAccessed: 'Consent/CON-003' }
];

export const HOSPITAL_METRICS = {
  totalICUBeds: 40,
  occupiedICUBeds: 34,
  totalGeneralBeds: 250,
  occupiedGeneralBeds: 198,
  activeVentilators: 18,
  availableVentilators: 6,
  emergencyQueueLength: 4,
  onDutyDoctors: 12,
  onDutyNurses: 38
};
