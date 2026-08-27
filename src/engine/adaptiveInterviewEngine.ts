export interface InterviewStep {
  stepId: number;
  questionText: string;
  options: { label: string; value: string; nextStepId?: number; triggerEmergencyAlert?: boolean }[];
}

export const INITIAL_INTERVIEW_STEPS: Record<number, InterviewStep> = {
  1: {
    stepId: 1,
    questionText: 'What is your primary chief complaint today?',
    options: [
      { label: 'Chest Discomfort / Tightness', value: 'chest_pain', nextStepId: 2 },
      { label: 'Shortness of Breath / Breathing Difficulty', value: 'breathlessness', nextStepId: 3 },
      { label: 'Headache or Dizziness', value: 'headache', nextStepId: 4 },
      { label: 'General Fatigue or Mild Symptoms', value: 'fatigue', nextStepId: 5 }
    ]
  },
  2: {
    stepId: 2,
    questionText: 'Is the chest tightness radiating to your left arm, jaw, or neck?',
    options: [
      { label: 'Yes, radiating to left arm/jaw', value: 'radiating_chest_pain', triggerEmergencyAlert: true },
      { label: 'No, localized to center of chest', value: 'localized_chest_pain', nextStepId: 5 },
      { label: 'Only occurs after heavy meal', value: 'post_meal_reflux', nextStepId: 5 }
    ]
  },
  3: {
    stepId: 3,
    questionText: 'Are you experiencing sudden blue discoloration of lips or inability to speak full sentences?',
    options: [
      { label: 'Yes, severe respiratory distress', value: 'severe_hypoxia', triggerEmergencyAlert: true },
      { label: 'No, mild breathlessness during stairs', value: 'exertional_dyspnea', nextStepId: 5 }
    ]
  },
  4: {
    stepId: 4,
    questionText: 'Is there any sudden facial drooping, arm numbness, or slurred speech?',
    options: [
      { label: 'Yes, stroke-like symptoms present', value: 'stroke_signs', triggerEmergencyAlert: true },
      { label: 'No, steady headache without numbness', value: 'tension_headache', nextStepId: 5 }
    ]
  },
  5: {
    stepId: 5,
    questionText: 'How long have you been experiencing these symptoms?',
    options: [
      { label: 'Less than 2 hours', value: 'acute_under_2h' },
      { label: '1 to 3 days', value: 'subacute_1_3d' },
      { label: 'More than a week', value: 'chronic_1w_plus' }
    ]
  }
};
