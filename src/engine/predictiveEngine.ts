import { PatientProfile, VitalSign, LabReport, BiomarkerResult } from '../types/index';

export interface DiseaseRiskAssessment {
  condition: 'Diabetes' | 'Cardiovascular' | 'Kidney' | 'Liver' | 'Respiratory' | 'Thyroid' | 'Obesity';
  qualitativeRisk: 'Low Risk' | 'Moderate Risk' | 'High Risk' | 'Action Recommended';
  contributingFactors: string[];
  preventiveGuidance: string;
}

export function evaluatePredictiveHealth(
  patient: PatientProfile,
  vitals: VitalSign,
  labReports: LabReport[]
): DiseaseRiskAssessment[] {
  const assessments: DiseaseRiskAssessment[] = [];
  const biomarkers: BiomarkerResult[] = labReports.flatMap(r => r.extractedBiomarkers);

  // 1. Diabetes Screening
  const glucose = biomarkers.find(b => b.name.toLowerCase().includes('glucose'));
  const hba1c = biomarkers.find(b => b.name.toLowerCase().includes('hba1c'));
  const diabetesFactors: string[] = [];
  if (glucose && typeof glucose.value === 'number' && glucose.value >= 126) diabetesFactors.push(`Fasting Glucose ${glucose.value} mg/dL (≥ 126)`);
  if (hba1c && typeof hba1c.value === 'number' && hba1c.value >= 6.5) diabetesFactors.push(`HbA1c ${hba1c.value}% (≥ 6.5%)`);
  if (patient.preExistingConditions.some(c => c.toLowerCase().includes('diabet'))) diabetesFactors.push('Diagnosed Type 2 Diabetes history');

  assessments.push({
    condition: 'Diabetes',
    qualitativeRisk: diabetesFactors.length >= 2 ? 'High Risk' : diabetesFactors.length === 1 ? 'Moderate Risk' : 'Low Risk',
    contributingFactors: diabetesFactors.length > 0 ? diabetesFactors : ['Glycemic markers within healthy standard ranges'],
    preventiveGuidance: diabetesFactors.length > 0
      ? 'Schedule HbA1c re-test in 3 months. Maintain low-glycemic dietary balance and daily aerobic exercise.'
      : 'Maintain healthy active lifestyle and annual fasting blood glucose screening.'
  });

  // 2. Cardiovascular Risk
  const ldl = biomarkers.find(b => b.name.toLowerCase().includes('ldl'));
  const cardioFactors: string[] = [];
  if (vitals.sysBP >= 135 || vitals.diaBP >= 88) cardioFactors.push(`Elevated BP (${vitals.sysBP}/${vitals.diaBP} mmHg)`);
  if (ldl && typeof ldl.value === 'number' && ldl.value > 130) cardioFactors.push(`Elevated LDL (${ldl.value} mg/dL)`);
  if (patient.age > 45) cardioFactors.push(`Age factor (${patient.age} years)`);

  assessments.push({
    condition: 'Cardiovascular',
    qualitativeRisk: cardioFactors.length >= 2 ? 'Moderate Risk' : 'Low Risk',
    contributingFactors: cardioFactors.length > 0 ? cardioFactors : ['Blood pressure and lipid profiles within optimal bounds'],
    preventiveGuidance: 'Monitor resting blood pressure weekly via Smart Watch. Reduce dietary sodium intake.'
  });

  // 3. Kidney Function Screening
  const egfr = biomarkers.find(b => b.name.toLowerCase().includes('egfr'));
  const creatinine = biomarkers.find(b => b.name.toLowerCase().includes('creatinine'));
  const kidneyFactors: string[] = [];
  if (egfr && typeof egfr.value === 'number' && egfr.value < 90) kidneyFactors.push(`Reduced eGFR (${egfr.value} mL/min/1.73m²)`);
  if (creatinine && typeof creatinine.value === 'number' && creatinine.value > 1.2) kidneyFactors.push(`Elevated Serum Creatinine (${creatinine.value} mg/dL)`);

  assessments.push({
    condition: 'Kidney',
    qualitativeRisk: kidneyFactors.length > 0 ? 'Moderate Risk' : 'Low Risk',
    contributingFactors: kidneyFactors.length > 0 ? kidneyFactors : ['Renal clearance markers in normal range'],
    preventiveGuidance: 'Ensure adequate hydration (2.5-3L water daily). Avoid unmonitored NSAID overuse.'
  });

  // 4. Liver Function Screening
  const alt = biomarkers.find(b => b.name.toLowerCase().includes('alt'));
  const ast = biomarkers.find(b => b.name.toLowerCase().includes('ast'));
  const liverFactors: string[] = [];
  if (alt && typeof alt.value === 'number' && alt.value > 45) liverFactors.push(`Elevated ALT (${alt.value} U/L)`);
  if (ast && typeof ast.value === 'number' && ast.value > 40) liverFactors.push(`Elevated AST (${ast.value} U/L)`);

  assessments.push({
    condition: 'Liver',
    qualitativeRisk: liverFactors.length > 0 ? 'Moderate Risk' : 'Low Risk',
    contributingFactors: liverFactors.length > 0 ? liverFactors : ['Hepatic enzyme biomarkers within reference boundaries'],
    preventiveGuidance: 'Limit alcohol consumption and avoid hepatotoxic self-medication.'
  });

  // 5. Respiratory Risk Screening
  const respFactors: string[] = [];
  if (vitals.spo2 < 95) respFactors.push(`SpO2 Oxygen Saturation (${vitals.spo2}%) below 95%`);
  if (vitals.respiratoryRate > 20) respFactors.push(`Elevated Respiratory Rate (${vitals.respiratoryRate} bpm)`);

  assessments.push({
    condition: 'Respiratory',
    qualitativeRisk: respFactors.length > 0 ? 'Action Recommended' : 'Low Risk',
    contributingFactors: respFactors.length > 0 ? respFactors : ['Sustained normal oxygenation and pulmonary ventilation'],
    preventiveGuidance: respFactors.length > 0 ? 'Consult pulmonologist if shortness of breath persists.' : 'Practice regular Pranayama breathing.'
  });

  // 6. Thyroid Function Screening
  const tsh = biomarkers.find(b => b.name.toLowerCase().includes('tsh'));
  const thyroidFactors: string[] = [];
  if (tsh && typeof tsh.value === 'number' && (tsh.value > 4.5 || tsh.value < 0.4)) thyroidFactors.push(`TSH Level out of range (${tsh.value} mIU/L)`);

  assessments.push({
    condition: 'Thyroid',
    qualitativeRisk: thyroidFactors.length > 0 ? 'Moderate Risk' : 'Low Risk',
    contributingFactors: thyroidFactors.length > 0 ? thyroidFactors : ['TSH hormone level optimal'],
    preventiveGuidance: 'Repeat TSH and Free T4 panel if fatigue or unexplained weight changes occur.'
  });

  // 7. Obesity & Metabolic Risk Screening
  const obesityFactors: string[] = [];
  if (vitals.stepsToday < 4000) obesityFactors.push(`Sedentary daily activity level (${vitals.stepsToday} steps)`);

  assessments.push({
    condition: 'Obesity',
    qualitativeRisk: obesityFactors.length > 0 ? 'Moderate Risk' : 'Low Risk',
    contributingFactors: obesityFactors.length > 0 ? obesityFactors : ['Active movement pattern'],
    preventiveGuidance: 'Target 8,000+ daily steps and balanced caloric intake.'
  });

  return assessments;
}
