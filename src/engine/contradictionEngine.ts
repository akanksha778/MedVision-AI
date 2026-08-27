import { ContradictionAlert, PatientProfile, LabReport } from '../types/index';

interface InteractionRule {
  drugA: string;
  drugB: string;
  severity: 'CRITICAL' | 'WARNING';
  description: string;
  recommendation: string;
}

const KNOWN_INTERACTION_RULES: InteractionRule[] = [
  {
    drugA: 'aspirin',
    drugB: 'warfarin',
    severity: 'CRITICAL',
    description: 'Synergistic anticoagulant effect dramatically increases risk of severe internal gastrointestinal hemorrhage.',
    recommendation: 'Avoid concomitant administration without specialist hematology monitoring and frequent INR testing.'
  },
  {
    drugA: 'metformin',
    drugB: 'lisinopril',
    severity: 'WARNING',
    description: 'Concomitant ACE inhibitor therapy may enhance hypoglycemic effects of Metformin.',
    recommendation: 'Monitor blood glucose levels frequently during initiation or dosage adjustments.'
  },
  {
    drugA: 'atorvastatin',
    drugB: 'amlodipine',
    severity: 'WARNING',
    description: 'Amlodipine increases systemic exposure of Atorvastatin, heightening myopathy/rhabdomyolysis risk.',
    recommendation: 'Do not exceed Atorvastatin 20mg daily when co-administered with Amlodipine.'
  }
];

export function detectMedicalContradictions(
  patient: PatientProfile,
  proposedMeds: string[],
  recentLabs?: LabReport[]
): ContradictionAlert[] {
  const alerts: ContradictionAlert[] = [];
  const currentMeds = [...patient.activeMedications, ...proposedMeds].map(m => m.toLowerCase());
  const allergies = patient.allergies.map(a => a.toLowerCase());

  for (const med of currentMeds) {
    for (const allergy of allergies) {
      if (med.includes(allergy) || allergy.includes(med)) {
        alerts.push({
          id: `contra-allergy-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
          type: 'ALLERGY_CONTRAINDICATION',
          severity: 'CRITICAL',
          medicationA: med.toUpperCase(),
          allergyName: allergy.toUpperCase(),
          description: `Patient has a documented severe clinical allergy to ${allergy.toUpperCase()}. Prescribing ${med.toUpperCase()} poses an immediate risk of anaphylaxis.`,
          clinicalRecommendation: `IMMEDIATE CONTRAINDICATION: Halt administration of ${med.toUpperCase()}. Select an alternative therapeutic class.`
        });
      }
    }
  }

  for (let i = 0; i < currentMeds.length; i++) {
    for (let j = i + 1; j < currentMeds.length; j++) {
      const mA = currentMeds[i];
      const mB = currentMeds[j];

      for (const rule of KNOWN_INTERACTION_RULES) {
        if (
          (mA.includes(rule.drugA) && mB.includes(rule.drugB)) ||
          (mA.includes(rule.drugB) && mB.includes(rule.drugA))
        ) {
          alerts.push({
            id: `contra-ddi-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
            type: 'DRUG_DRUG_INTERACTION',
            severity: rule.severity,
            medicationA: mA.toUpperCase(),
            medicationB: mB.toUpperCase(),
            description: rule.description,
            clinicalRecommendation: rule.recommendation
          });
        }
      }
    }
  }

  if (recentLabs) {
    const latestHbA1c = recentLabs
      .flatMap(r => r.extractedBiomarkers)
      .find(b => b.name.toLowerCase().includes('hba1c'));

    if (latestHbA1c && typeof latestHbA1c.value === 'number' && latestHbA1c.value > 8.5) {
      alerts.push({
        id: `contra-biomarker-${Date.now()}`,
        type: 'BIOMARKER_MEDICATION_MISMATCH',
        severity: 'WARNING',
        medicationA: 'CURRENT GLUCOSE REGIMEN',
        description: `Uncontrolled HbA1c level of ${latestHbA1c.value}% detected (Target < 7.0%). Current diabetic regimen is clinically insufficient.`,
        clinicalRecommendation: 'Evaluate intensification of glycemic therapy or endocrinology consultation.'
      });
    }
  }

  return alerts;
}
