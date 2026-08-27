import { AYUSHRoutine } from '../types/index';

export const AYUSH_PREVENTIVE_CATALOG: AYUSHRoutine[] = [
  {
    title: 'Anulom Vilom Pranayama (Alternate Nostril Breathing)',
    category: 'Pranayama',
    targetSystem: 'Autonomic Nervous System & Cardiovascular Health',
    durationMinutes: 10,
    instructions: [
      'Sit comfortably in Padmasana or Sukhasana with a straight spine.',
      'Close your right nostril with your right thumb and inhale slowly through the left nostril.',
      'Close the left nostril with your ring finger, release the thumb, and exhale through the right nostril.',
      'Inhale through the right, then close and exhale through the left. Repeat rhythmically.'
    ],
    benefits: 'Reduces cortisol, regulates blood pressure volatility, improves arterial elasticity, and calms mental fatigue.',
    disclaimer: 'Preventive wellness practice. Not a substitute for anti-hypertensive emergency medication.'
  },
  {
    title: 'Bhujangasana (Cobra Pose)',
    category: 'Yoga Asana',
    targetSystem: 'Respiratory Capacity & Spinal Flexibility',
    durationMinutes: 5,
    instructions: [
      'Lie prone on the mat with forehead resting on the floor and feet together.',
      'Place palms flat beside shoulders with elbows close to the body.',
      'Inhale deeply and gently elevate head, chest, and abdomen while keeping pelvic bone anchored.',
      'Hold position for 15-30 seconds with calm breath. Exhale slowly as you descend.'
    ],
    benefits: 'Expands pulmonary lung volume, alleviates mild lumbar stiffness, and stimulates abdominal organ digestive tone.',
    disclaimer: 'Avoid during acute spinal injuries or severe abdominal hernia.'
  },
  {
    title: 'Triphala & Warm Water Morning Routine',
    category: 'Herb Guidance',
    targetSystem: 'Gastrointestinal & Metabolic Cleansing',
    durationMinutes: 2,
    instructions: [
      'Mix 1/2 teaspoon of pure organic Triphala powder in 200ml of lukewarm water.',
      'Consume on an empty stomach approximately 30 minutes prior to morning breakfast.'
    ],
    benefits: 'Rich in natural Vitamin C and antioxidants (Amalaki, Bibhitaki, Haritaki); promotes bowel regularity and metabolic detoxification.',
    disclaimer: 'Consult attending physician if pregnant or undergoing active pharmaceutical therapy.'
  }
];

export function getAYUSHRecommendationsForSymptoms(symptoms: string[]): AYUSHRoutine[] {
  const norm = symptoms.map(s => s.toLowerCase());
  if (norm.some(s => s.includes('stress') || s.includes('bp') || s.includes('anxiety'))) {
    return [AYUSH_PREVENTIVE_CATALOG[0]];
  }
  if (norm.some(s => s.includes('back') || s.includes('breathing') || s.includes('posture'))) {
    return [AYUSH_PREVENTIVE_CATALOG[1]];
  }
  return AYUSH_PREVENTIVE_CATALOG;
}
