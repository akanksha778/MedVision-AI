import { ClinicalBrief, PatientProfile, LabReport, ContradictionAlert } from '../types/index';

export function generateDoctorClinicalBrief(
  patient: PatientProfile,
  chiefComplaint: string,
  symptomDuration: string,
  labReports: LabReport[],
  contradictions: ContradictionAlert[]
): ClinicalBrief {
  const abnormalBiomarkers = labReports
    .flatMap(r => r.extractedBiomarkers)
    .filter(b => b.status === 'abnormal_high' || b.status === 'abnormal_low' || b.status === 'critical')
    .map(b => `${b.name}: ${b.value} ${b.unit} (${b.status.toUpperCase()})`);

  const contradictionSummaries = contradictions.map(
    c => `[${c.severity}] ${c.type}: ${c.description}`
  );

  return {
    patientId: patient.id,
    patientName: patient.name,
    age: patient.age,
    chiefComplaint,
    symptomDuration,
    riskCategory: contradictions.some(c => c.severity === 'CRITICAL') ? 'high' : 'moderate',
    keyBiomarkerAnomalies: abnormalBiomarkers.length > 0 ? abnormalBiomarkers : ['All laboratory biomarkers within standard reference ranges.'],
    detectedContradictions: contradictionSummaries.length > 0 ? contradictionSummaries : ['No active drug-drug or allergy contraindications detected.'],
    synthesizedAISummary: `AI-generated draft — Doctor verification required. Patient ${patient.name} (${patient.age}y ${patient.gender}, Blood Group ${patient.bloodGroup}) presented with ${chiefComplaint} lasting ${symptomDuration}. Personal AI Health Memory indicates a history of ${patient.preExistingConditions.join(', ') || 'no prior chronic conditions'}. Current active medications include ${patient.activeMedications.join(', ') || 'none'}. Wearable Digital Twin telemetry indicates a stability score of ${patient.digitalTwinHealthScore}/100.`,
    suggestedDoctorQuestions: [
      `How frequently have you experienced ${chiefComplaint} during exertion vs rest?`,
      'Have you missed any scheduled doses of your active medications in the past 7 days?',
      'Are you experiencing secondary symptoms such as dizziness, nausea, or localized swelling?'
    ],
    doctorVerification: {
      isVerified: false
    }
  };
}
