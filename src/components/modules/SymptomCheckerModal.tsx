import React, { useState } from 'react';
import { Stethoscope, Mic, MicOff, AlertCircle, ShieldAlert, Sparkles, X, Check } from 'lucide-react';
import { evaluateEmergencySafety } from '../../engine/safetyEngine';
import { EmergencyTrigger, PatientProfile } from '../../types';

interface Props {
  patient: PatientProfile;
  onClose: () => void;
  onEmergencyTriggered: (trigger: EmergencyTrigger) => void;
}

export const SymptomCheckerModal: React.FC<Props> = ({ patient, onClose, onEmergencyTriggered }) => {
  const [symptomsInput, setSymptomsInput] = useState('');
  const [severityRating, setSeverityRating] = useState(5);
  const [duration, setDuration] = useState('2 days');
  const [isRecording, setIsRecording] = useState(false);
  const [language, setLanguage] = useState<'EN' | 'HI'>('EN');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleVoiceToggle = () => {
    setIsRecording(!isRecording);
    if (!isRecording) {
      setTimeout(() => {
        setSymptomsInput('I have severe crushing chest pain radiating to left arm and sudden shortness of breath.');
        setIsRecording(false);
      }, 3000);
    }
  };

  const handleRunAssessment = () => {
    if (!symptomsInput.trim()) return;

    setIsAnalyzing(true);
    const symptomsList = symptomsInput.split(',').map(s => s.trim());

    // 1. STEP 1: PRE-LLM DETERMINISTIC EMERGENCY SAFETY CHECK
    const emergencyResult = evaluateEmergencySafety({
      symptoms: symptomsList,
      severityRating,
      preExistingConditions: patient.preExistingConditions
    });

    if (emergencyResult.isEmergency) {
      setIsAnalyzing(false);
      onEmergencyTriggered(emergencyResult);
      onClose();
      return;
    }

    // 2. STEP 2: AI CLINICAL SCREENING (Qualitative Risk Assessment)
    setTimeout(() => {
      setIsAnalyzing(false);
      setResult({
        qualitativeRisk: 'Moderate',
        possibleConditions: [
          { name: 'Gastric Reflux Esophagitis', likelihood: 'Considered' },
          { name: 'Musculoskeletal Chest Wall Strain', likelihood: 'Possible' }
        ],
        clinicalReasoning: 'Symptom pattern lacks classic cardiac radiation or severe hypoxia. History of hypertension requires cautious observation.',
        supportingFactors: ['Normal wearable resting HR (74 bpm)', 'No hypoxia detected'],
        recommendedNextSteps: 'Schedule routine outpatient doctor consultation. Avoid heavy meals prior to sleep.',
        suggestedDoctorQuestions: [
          'Does the discomfort increase upon deep inspiration or posture change?',
          'Have antacids relieved the burning sensation?'
        ]
      });
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
      <div className="relative w-full max-w-2xl bg-navy-900 border border-cyan-500/30 rounded-2xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 bg-navy-800 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
              <Stethoscope className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-bold text-white text-lg">AI Adaptive Symptom Checker</h2>
              <p className="text-xs text-slate-400">Pre-LLM Emergency Safety Guardrail Protected</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Lang Toggle */}
            <button
              onClick={() => setLanguage(language === 'EN' ? 'HI' : 'EN')}
              className="px-2.5 py-1 text-xs font-bold bg-slate-800 text-cyan-300 rounded-lg border border-cyan-500/30"
            >
              {language === 'EN' ? 'English' : 'हिंदी'}
            </button>
            <button onClick={onClose} className="p-1 rounded-lg hover:bg-slate-800 text-slate-400">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-5 max-h-[80vh] overflow-y-auto">
          {!result ? (
            <>
              {/* Voice Speech Input */}
              <div className="p-4 rounded-xl bg-navy-800/80 border border-white/5 space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-slate-300">
                    {language === 'EN' ? 'Describe your symptoms or use Speech-to-Text:' : 'अपने लक्षणों का वर्णन करें या वॉइस इनपुट का उपयोग करें:'}
                  </label>
                  <button
                    onClick={handleVoiceToggle}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                      isRecording
                        ? 'bg-red-500 text-white animate-pulse'
                        : 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                    }`}
                  >
                    {isRecording ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                    {isRecording ? 'Listening (Voice Auto-Parse)...' : 'Voice Input'}
                  </button>
                </div>

                <textarea
                  rows={3}
                  value={symptomsInput}
                  onChange={e => setSymptomsInput(e.target.value)}
                  placeholder="e.g. Mild headache, tightness in chest, feeling fatigued for 2 days..."
                  className="w-full p-3 bg-navy-950 border border-white/10 rounded-xl text-sm text-white focus:border-cyan-400 focus:outline-none"
                />
              </div>

              {/* Severity Slider */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-300">Symptom Severity (1 to 10):</span>
                  <span className="text-cyan-400 font-mono text-sm">{severityRating}/10</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={severityRating}
                  onChange={e => setSeverityRating(Number(e.target.value))}
                  className="w-full accent-cyan-400 bg-navy-950"
                />
              </div>

              {/* Pre-LLM Safety Disclaimer */}
              <div className="p-3 rounded-xl bg-cyan-950/30 border border-cyan-500/20 text-xs text-cyan-300 flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>
                  <strong>Pre-LLM Safety active:</strong> Inputs are checked for severe cardiac or stroke symptoms before LLM inference.
                </span>
              </div>

              {/* Submit */}
              <button
                onClick={handleRunAssessment}
                disabled={isAnalyzing}
                className="w-full py-3 bg-cyan-500 hover:bg-cyan-400 text-navy-950 font-bold rounded-xl flex items-center justify-center gap-2 transition"
              >
                {isAnalyzing ? (
                  <Sparkles className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" /> Run AI Adaptive Assessment
                  </>
                )}
              </button>
            </>
          ) : (
            /* Results Screen */
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-cyan-950/40 border border-cyan-500/30 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-300">Qualitative Risk Stratification:</span>
                  <span className="px-3 py-1 text-xs font-extrabold bg-amber-500/20 text-amber-300 rounded-full border border-amber-500/40">
                    {result.qualitativeRisk} Risk
                  </span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">{result.clinicalReasoning}</p>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-wider">Suggested Questions for Doctor:</h4>
                <ul className="space-y-1">
                  {result.suggestedDoctorQuestions.map((q: string, idx: number) => (
                    <li key={idx} className="text-xs text-slate-300 p-2 rounded bg-navy-800 border border-white/5">
                      • {q}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-3 bg-red-950/20 border border-red-500/20 rounded-xl text-[11px] text-red-200">
                <strong>Medical Disclaimer:</strong> AI-assisted screening only. Does not replace professional clinical diagnosis.
              </div>

              <button
                onClick={() => setResult(null)}
                className="w-full py-2.5 bg-navy-800 hover:bg-navy-700 text-cyan-300 font-semibold rounded-xl border border-white/10"
              >
                Start New Assessment
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
