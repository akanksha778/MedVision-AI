export type UserRole =
  | 'patient'
  | 'doctor'
  | 'hospital'
  | 'clinic'
  | 'admin'
  | 'caregiver'
  | 'laboratory'
  | 'pharmacy';

export type RiskLevel = 'low' | 'moderate' | 'high' | 'emergency';

export interface PatientProfile {
  id: string;
  name: string;
  age: number;
  gender: string;
  bloodGroup: string;
  allergies: string[];
  activeMedications: string[];
  preExistingConditions: string[];
  emergencyContact: {
    name: string;
    relationship: string;
    phone: string;
  };
  smartWatchConnected: boolean;
  wearableDeviceId?: string;
  digitalTwinHealthScore: number; // 0 - 100
}

export interface VitalSign {
  timestamp: string;
  heartRate: number; // bpm
  sysBP: number;     // mmHg
  diaBP: number;     // mmHg
  spo2: number;      // %
  respiratoryRate: number; // breaths/min
  temperature: number; // °F
  glucoseLevel: number; // mg/dL
  stepsToday: number;
}

export interface EmergencyTrigger {
  isEmergency: boolean;
  triggeredRules: string[];
  severity: 'CRITICAL_SOS' | 'HIGH_ALERT' | 'NORMAL';
  recommendedAction: string;
  dispatchCoordinates: {
    lat: number;
    lng: number;
    nearestHospital: string;
    distanceKm: number;
    etaMinutes: number;
  };
}

export interface BiomarkerResult {
  name: string;
  value: number | string;
  unit: string;
  referenceRange: string;
  status: 'normal' | 'abnormal_high' | 'abnormal_low' | 'critical';
  clinicalContext: string;
}

export interface LabReport {
  id: string;
  patientId: string;
  reportName: string;
  dateUploaded: string;
  fileType: 'PDF' | 'JPG' | 'PNG';
  extractedBiomarkers: BiomarkerResult[];
  plainLanguageSummary: string;
  doctorReviewStatus: 'PENDING' | 'VERIFIED' | 'FLAGGED';
  doctorNotes?: string;
}

export interface ClinicalBrief {
  patientId: string;
  patientName: string;
  age: number;
  chiefComplaint: string;
  symptomDuration: string;
  riskCategory: RiskLevel;
  keyBiomarkerAnomalies: string[];
  detectedContradictions: string[];
  synthesizedAISummary: string;
  suggestedDoctorQuestions: string[];
  doctorVerification: {
    isVerified: boolean;
    doctorName?: string;
    timestamp?: string;
    clinicalDirective?: string;
  };
}

export interface ContradictionAlert {
  id: string;
  type: 'DRUG_DRUG_INTERACTION' | 'ALLERGY_CONTRAINDICATION' | 'BIOMARKER_MEDICATION_MISMATCH';
  severity: 'CRITICAL' | 'WARNING';
  medicationA: string;
  medicationB?: string;
  allergyName?: string;
  description: string;
  clinicalRecommendation: string;
}

export interface AYUSHRoutine {
  title: string;
  category: 'Yoga Asana' | 'Pranayama' | 'Dietary Rhythm' | 'Herb Guidance';
  targetSystem: string;
  durationMinutes: number;
  instructions: string[];
  benefits: string;
  disclaimer: string;
}

export interface ConsentRecord {
  id: string;
  entityName: string;
  entityRole: string;
  grantedScopes: ('EHR_READ' | 'LAB_READ' | 'WEARABLE_STREAM' | 'PRESCRIPTION_WRITE')[];
  expiresAt: string;
  isActive: boolean;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  actorName: string;
  actorRole: UserRole;
  action: string;
  ipAddress: string;
  resourceAccessed: string;
}
