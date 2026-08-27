import { BiomarkerResult, LabReport } from '../types/index';

export function parseLabDocumentOCR(fileName: string, simulatedRawText?: string): LabReport {
  const extractedBiomarkers: BiomarkerResult[] = [
    {
      name: 'Fasting Glucose',
      value: 128,
      unit: 'mg/dL',
      referenceRange: '70 - 99 mg/dL',
      status: 'abnormal_high',
      clinicalContext: 'Elevated fasting blood sugar indicating impaired fasting glucose / pre-diabetic risk.'
    },
    {
      name: 'HbA1c',
      value: 7.2,
      unit: '%',
      referenceRange: '4.0 - 5.6 %',
      status: 'abnormal_high',
      clinicalContext: 'Glycated hemoglobin indicates diabetic range glycemic control requiring medical management.'
    },
    {
      name: 'Hemoglobin',
      value: 14.2,
      unit: 'g/dL',
      referenceRange: '13.5 - 17.5 g/dL',
      status: 'normal',
      clinicalContext: 'Oxygen-carrying protein capacity within healthy standard range.'
    },
    {
      name: 'eGFR',
      value: 88,
      unit: 'mL/min/1.73m²',
      referenceRange: '90 - 120 mL/min/1.73m²',
      status: 'abnormal_low',
      clinicalContext: 'Mild decrease in estimated glomerular filtration rate. Renal function requires routine monitoring.'
    },
    {
      name: 'Creatinine',
      value: 1.1,
      unit: 'mg/dL',
      referenceRange: '0.74 - 1.35 mg/dL',
      status: 'normal',
      clinicalContext: 'Renal metabolic byproduct clearance within normal limits.'
    },
    {
      name: 'ALT',
      value: 28,
      unit: 'U/L',
      referenceRange: '7 - 56 U/L',
      status: 'normal',
      clinicalContext: 'Alanine aminotransferase liver enzyme normal.'
    },
    {
      name: 'AST',
      value: 24,
      unit: 'U/L',
      referenceRange: '10 - 40 U/L',
      status: 'normal',
      clinicalContext: 'Aspartate aminotransferase liver enzyme normal.'
    },
    {
      name: 'Bilirubin',
      value: 0.8,
      unit: 'mg/dL',
      referenceRange: '0.1 - 1.2 mg/dL',
      status: 'normal',
      clinicalContext: 'Total bilirubin clearance normal.'
    },
    {
      name: 'Total Cholesterol',
      value: 195,
      unit: 'mg/dL',
      referenceRange: '125 - 200 mg/dL',
      status: 'normal',
      clinicalContext: 'Total serum cholesterol within reference range.'
    },
    {
      name: 'LDL',
      value: 135,
      unit: 'mg/dL',
      referenceRange: '< 100 mg/dL',
      status: 'abnormal_high',
      clinicalContext: 'Elevated low-density lipoprotein associated with moderate cardiovascular risk.'
    },
    {
      name: 'HDL',
      value: 48,
      unit: 'mg/dL',
      referenceRange: '> 40 mg/dL',
      status: 'normal',
      clinicalContext: 'High-density lipoprotein protective range.'
    },
    {
      name: 'TSH',
      value: 2.4,
      unit: 'mIU/L',
      referenceRange: '0.4 - 4.0 mIU/L',
      status: 'normal',
      clinicalContext: 'Thyroid stimulating hormone optimal.'
    }
  ];

  return {
    id: `lab-${Date.now()}`,
    patientId: 'PAT-9021',
    reportName: fileName,
    dateUploaded: new Date().toISOString().split('T')[0],
    fileType: fileName.endsWith('.pdf') ? 'PDF' : 'PNG',
    extractedBiomarkers,
    plainLanguageSummary: 'The lab report shows elevated Fasting Blood Glucose (128 mg/dL) and HbA1c (7.2%), indicating diabetes management attention is needed. LDL Cholesterol is slightly high (135 mg/dL). Kidney, Liver, and Thyroid markers (Creatinine, eGFR, ALT, AST, TSH) are normal.',
    doctorReviewStatus: 'PENDING'
  };
}
