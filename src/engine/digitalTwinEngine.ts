import { VitalSign } from '../types/index';

export function calculateDigitalTwinScore(vitals: VitalSign): number {
  let score = 100;
  if (vitals.heartRate > 100 || vitals.heartRate < 50) score -= 15;
  if (vitals.sysBP > 140 || vitals.diaBP > 90) score -= 20;
  if (vitals.spo2 < 95) score -= 25;
  if (vitals.stepsToday < 3000) score -= 10;
  if (vitals.stepsToday > 8000) score += 5;
  return Math.max(10, Math.min(100, score));
}

export function generateLiveWearableStream(): VitalSign {
  const now = new Date();
  const timeString = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`;
  
  return {
    timestamp: timeString,
    heartRate: 72 + Math.floor(Math.random() * 8) - 4,
    sysBP: 122 + Math.floor(Math.random() * 6) - 3,
    diaBP: 80 + Math.floor(Math.random() * 4) - 2,
    spo2: 98 + (Math.random() > 0.8 ? -1 : 0),
    respiratoryRate: 16 + Math.floor(Math.random() * 2),
    temperature: 98.6,
    glucoseLevel: 110,
    stepsToday: 6420
  };
}
