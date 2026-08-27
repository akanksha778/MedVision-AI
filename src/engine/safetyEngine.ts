import { EmergencyTrigger, VitalSign } from '../types/index';

export interface EmergencyCheckInput {
  symptoms: string[];
  severityRating: number; // 1 - 10
  vitals?: Partial<VitalSign>;
  preExistingConditions?: string[];
}

const RED_FLAG_SYMPTOMS = [
  'severe chest pain',
  'chest pain radiating to left arm',
  'crushing chest pressure',
  'sudden shortness of breath',
  'inability to breathe',
  'sudden facial drooping',
  'sudden arm weakness',
  'slurred speech',
  'uncontrolled arterial bleeding',
  'anaphylaxis',
  'loss of consciousness',
  'severe head trauma'
];

export function evaluateEmergencySafety(input: EmergencyCheckInput): EmergencyTrigger {
  const triggeredRules: string[] = [];
  const normalizedSymptoms = input.symptoms.map(s => s.toLowerCase().trim());

  for (const symptom of normalizedSymptoms) {
    for (const redFlag of RED_FLAG_SYMPTOMS) {
      if (symptom.includes(redFlag) || redFlag.includes(symptom)) {
        triggeredRules.push(`CRITICAL SYMPTOM DETECTED: "${redFlag.toUpperCase()}"`);
      }
    }
  }

  if (input.vitals) {
    if (input.vitals.spo2 && input.vitals.spo2 < 90) {
      triggeredRules.push(`CRITICAL SPO2 HYPOXIA: ${input.vitals.spo2}% (Threshold < 90%)`);
    }
    if (input.vitals.heartRate && (input.vitals.heartRate > 150 || input.vitals.heartRate < 40)) {
      triggeredRules.push(`EXTREME CARDIAC RATE: ${input.vitals.heartRate} bpm (Normal: 60-100 bpm)`);
    }
    if (input.vitals.sysBP && input.vitals.sysBP > 180) {
      triggeredRules.push(`HYPERTENSIVE CRISIS: Systolic BP ${input.vitals.sysBP} mmHg (Threshold > 180)`);
    }
  }

  if (input.severityRating >= 9) {
    triggeredRules.push(`EXTREME PATIENT-REPORTED SEVERITY: Rating ${input.severityRating}/10`);
  }

  const isEmergency = triggeredRules.length > 0;

  return {
    isEmergency,
    triggeredRules,
    severity: isEmergency ? 'CRITICAL_SOS' : 'NORMAL',
    recommendedAction: isEmergency
      ? 'IMMEDIATE EMERGENCY DISPATCH ACTIVATED. DO NOT WAIT FOR LLM SYMPTOM PARSING. NAVIGATING TO NEAREST CARDIAC/TRAUMA CENTER.'
      : 'Standard AI clinical screening allowed. Routing to AI Engine with Doctor-in-the-Loop oversight.',
    dispatchCoordinates: {
      lat: 28.6139,
      lng: 77.2090,
      nearestHospital: 'AIIMS Apex Trauma Center & Emergency Department',
      distanceKm: 2.4,
      etaMinutes: 6
    }
  };
}
