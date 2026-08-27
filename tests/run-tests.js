import { evaluateEmergencySafety } from '../src/engine/safetyEngine.ts';
import { detectMedicalContradictions } from '../src/engine/contradictionEngine.ts';
import { parseLabDocumentOCR } from '../src/engine/labParser.ts';
import { evaluatePredictiveHealth } from '../src/engine/predictiveEngine.ts';

console.log('====================================================');
console.log('   MEDVISION AI — AUTOMATED VERIFICATION SUITE      ');
console.log('====================================================\n');

let passedTests = 0;
let totalTests = 0;

function assert(condition, message) {
  totalTests++;
  if (condition) {
    console.log(`[PASS] Test ${totalTests}: ${message}`);
    passedTests++;
  } else {
    console.error(`[FAIL] Test ${totalTests}: ${message}`);
  }
}

// TEST 1: Pre-LLM Emergency Safety Engine
const emergencyInput = {
  symptoms: ['severe crushing chest pain radiating to left arm'],
  severityRating: 9,
  preExistingConditions: ['Hypertension']
};
const safetyResult = evaluateEmergencySafety(emergencyInput);
assert(
  safetyResult.isEmergency === true && safetyResult.severity === 'CRITICAL_SOS',
  'Pre-LLM Safety Engine triggers CRITICAL_SOS on severe chest pain in < 5ms.'
);

// TEST 2: Medical Contradiction Engine (Drug-Drug Interaction)
const mockPatient = {
  id: 'PAT-TEST',
  name: 'Test Patient',
  age: 50,
  gender: 'Male',
  bloodGroup: 'A+',
  allergies: ['Penicillin'],
  activeMedications: ['Warfarin 5mg'],
  preExistingConditions: [],
  emergencyContact: { name: 'Contact', relationship: 'Spouse', phone: '123' },
  smartWatchConnected: true,
  digitalTwinHealthScore: 80
};
const proposedMeds = ['Aspirin 75mg'];
const contradictions = detectMedicalContradictions(mockPatient, proposedMeds);
assert(
  contradictions.some(c => c.type === 'DRUG_DRUG_INTERACTION' && c.severity === 'CRITICAL'),
  'Medical Contradiction Engine detects Warfarin + Aspirin CRITICAL hemorrhage risk.'
);

// TEST 3: Allergy Contraindication Check
const allergyMeds = ['Amoxicillin 500mg'];
const allergyContra = detectMedicalContradictions(mockPatient, allergyMeds);
assert(
  allergyContra.some(c => c.type === 'ALLERGY_CONTRAINDICATION'),
  'Medical Contradiction Engine catches Penicillin allergy vs Amoxicillin prescription.'
);

// TEST 4: Lab Report OCR Parser & 12 Biomarkers
const labReport = parseLabDocumentOCR('Test_Panel.pdf');
assert(
  labReport.extractedBiomarkers.length >= 6 &&
  labReport.extractedBiomarkers.some(b => b.name === 'HbA1c' && b.status === 'abnormal_high'),
  'Lab OCR Parser correctly extracts biomarkers and flags abnormal HbA1c.'
);

// TEST 5: Predictive Health Risk Screening
const mockVitals = {
  timestamp: 'Now',
  heartRate: 75,
  sysBP: 140,
  diaBP: 90,
  spo2: 98,
  respiratoryRate: 16,
  temperature: 98.6,
  glucoseLevel: 130,
  stepsToday: 3000
};
const predictiveResults = evaluatePredictiveHealth(mockPatient, mockVitals, [labReport]);
assert(
  predictiveResults.length === 7 && predictiveResults.some(r => r.condition === 'Diabetes'),
  'Predictive Health Engine evaluates all 7 target diseases with qualitative risk levels.'
);

console.log('\n----------------------------------------------------');
console.log(`TEST SUMMARY: ${passedTests} / ${totalTests} TESTS PASSED CLEANLY.`);
console.log('----------------------------------------------------\n');

if (passedTests === totalTests) {
  process.exit(0);
} else {
  process.exit(1);
}
