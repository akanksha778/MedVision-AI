import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

// Auth & Session
app.post('/api/v1/auth/login', (req, res) => {
  res.json({
    status: 'success',
    token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.medvision.token',
    role: req.body.role || 'patient',
    user: { id: 'PAT-9021', name: 'Rajesh Kumar' }
  });
});

// Pre-LLM Emergency Safety Check Endpoint
app.post('/api/v1/safety/emergency-screen', (req, res) => {
  const { symptoms, severity } = req.body;
  const isEmergency = severity >= 9 || symptoms.some((s) => s.toLowerCase().includes('chest pain'));
  
  res.json({
    isEmergency,
    triggeredRules: isEmergency ? ['CRITICAL CHEST PAIN RED FLAG DETECTED'] : [],
    dispatchCoordinates: isEmergency ? { lat: 28.6139, lng: 77.2090, nearestHospital: 'AIIMS Apex Trauma Center' } : null
  });
});

// Health & Telemetry Endpoint
app.get('/api/v1/vitals/wearable-stream', (req, res) => {
  res.json({
    heartRate: 74,
    sysBP: 126,
    diaBP: 82,
    spo2: 98,
    stepsToday: 6420,
    timestamp: new Date().toISOString()
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`MedVision AI Express API Server running on port ${PORT}`);
});
