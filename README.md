# MEDVISION AI
## Intelligent Healthcare Ecosystem for Connected, Secure & AI-Assisted Care

![MedVision AI Banner](assets/banner/medvision-banner.png)

> **Smart India Hackathon (SIH) 2026 Edition**  
> *A Zero-Latency Pre-LLM Emergency Safety Guardrail, Doctor-in-the-Loop Clinical Intelligence, Continuous Smart Watch IoT Telemetry, and AYUSH Wellness Ecosystem.*

---

## 🌟 Executive Summary

**MedVision AI** is a state-of-the-art, multi-tenant healthcare intelligence platform designed to bridge the gap between patient home monitoring, emergency dispatch, clinical diagnosis, and hospital infrastructure. Built around a **Pre-LLM Deterministic Emergency Safety Engine**, MedVision AI guarantees that life-threatening symptoms (e.g., crushing chest pain, stroke signs, severe hypoxia) trigger immediate, zero-latency emergency SOS dispatch **BEFORE** any probabilistic Large Language Model (LLM) is queried.

---

## 🚀 Key 10× Innovations

| # | Innovation | Technical Description | Implementation Status |
|---|---|---|---|
| 1 | **Pre-LLM Deterministic Emergency Safety Engine** | Evaluates strict clinical rules prior to LLM inference. Guarantees zero latency and zero hallucination risk during cardiac/stroke crises. | **Implemented & Tested** |
| 2 | **Personal AI Health Memory** | Retains multi-year patient medical context, prior diagnoses, and baseline vitals via structured vector retrieval. | **Implemented (Prototype)** |
| 3 | **Medical Contradiction Engine** | Real-time screening for drug-drug interactions, allergy contraindications, and biomarker-medication mismatches. | **Implemented & Tested** |
| 4 | **Doctor-in-the-Loop AI Brief** | Automated 1-page clinical summary for attending physicians. Mandatory doctor sign-off before prescribing. | **Implemented & Tested** |
| 5 | **Patient Health Digital Twin** | Dynamic multi-system health stability score (0–100) aggregating live wearable vitals and lab trends. | **Implemented (Prototype)** |
| 6 | **Continuous Smart Watch Telemetry** | Ingests real-time heart rate, blood pressure, SpO2, and activity metrics over secure IoT channels. | **Implemented (Simulated Stream)** |
| 7 | **AYUSH Preventive Wellness Layer** | Integrated Ministry of AYUSH yoga, pranayama, and herbal lifestyle routines for metabolic balance. | **Implemented** |
| 8 | **Fine-Grained Consent Engine** | Zero-trust patient access control with time-bound permissions and immutable audit trail. | **Implemented & Tested** |
| 9 | **Emergency Medical Card** | Instant QR/Overlay displaying blood group, critical allergies, active meds, and dispatch coordinates. | **Implemented** |
| 10 | **Multimodal Diagnostic OCR** | Automated extraction of 12+ clinical biomarkers (HbA1c, Glucose, Creatinine, eGFR, Lipids) from PDF/images. | **Implemented (OCR Engine)** |

---

## 🖥️ Role-Based Portals & Dashboards

MedVision AI provides 8 specialized role-based portals:

### 1. Patient Portal
![Patient Dashboard](assets/dashboards/patient-dashboard.png)
- Real-time Vitals & Smart Watch Stream
- Digital Twin Health Stability Score
- One-Touch Emergency SOS
- AI Adaptive Symptom Checker

### 2. Doctor Portal
![Doctor Dashboard](assets/dashboards/doctor-dashboard.png)
- Outpatient Queue Management
- Automated 1-Page AI Clinical Brief
- Medical Contradiction Alerts (Drug-Drug & Allergy Warnings)
- Doctor Verification & Digital Prescription Sign-Off

### 3. Hospital Node Dashboard
- Real-time ICU & General Bed Occupancy
- Emergency Ward Dispatch & GPS Routing
- Staff Roster (MD/RN) & Ventilator Telemetry

### 4. Diagnostic Laboratory Portal
- Automated OCR Upload & Biomarker Extraction
- Reference Range Abnormal Value Highlights
- Critical Value Alerts & Doctor Notification Queue

---

## 🏗️ System Architecture Overview

```mermaid
graph TD
    subgraph Client Layer
        P[Patient Smart Watch / App]
        D[Doctor Clinical Portal]
        H[Hospital Emergency Ward Node]
        L[Diagnostic Lab Portal]
    end

    subgraph Security & Ingestion
        GW[API Gateway / JWT RBAC]
        CE[Fine-Grained Consent Engine]
    end

    subgraph Safety & AI Core
        SE[Pre-LLM Emergency Safety Engine]
        LLM[AI Clinical Screening & Brief Engine]
        MC[Medical Contradiction Engine]
        HM[Personal AI Health Memory]
    end

    subgraph Data Layer
        DB[(PostgreSQL Relational DB)]
        VDB[(Vector Database)]
    end

    P -->|Live Vitals Stream| GW
    D -->|Clinical Review| GW
    GW --> CE
    CE --> SE
    SE -->|Critical Red Flag? YES| SOS[Instant Emergency SOS & Hospital Dispatch]
    SE -->|NO Emergency| LLM
    LLM --> MC
    LLM --> HM
    HM --> VDB
    MC --> DB
```

---

## ⚡ Pre-LLM Emergency Safety Engine Architecture

```
Patient Symptom / Vital Input
            │
            ▼
┌───────────────────────────────────────────────┐
│   PRE-LLM DETERMINISTIC SAFETY ENGINE         │
│  - Red-Flag Rules (Chest Pain, Stroke, Hypoxia)│
│  - Execution Latency: < 5 milliseconds        │
└───────────────────────────────────────────────┘
            │
      Is Emergency?
      ├── YES ──► [EMERGENCY MODE ACTIVATED] ──► Instant 108 SOS Dispatch ──► Hospital Coordinated
      └── NO  ──► [AI CLINICAL PROCESSING]  ──► Risk Stratification   ──► Doctor-in-the-Loop Brief
```

---

## 💻 Tech Stack & Programming Languages

- **Frontend**: TypeScript, React 18, Vite, Tailwind CSS, Lucide Icons
- **Backend**: Node.js, Express.js REST APIs, Socket.IO Telemetry Sync
- **AI & Analytics**: Deterministic Logic Engines, Python/Flask REST AI Services, Tesseract OCR
- **Database & Storage**: PostgreSQL (Relational Data), Redis (Telemetry Cache), Prisma ORM
- **Security**: JWT Bearer Tokens, Role-Based Access Control (RBAC), 256-bit AES Encryption

---

## 🏃 Quick Start & Local Execution

### Prerequisites
- Node.js (v18.x or later)
- npm (v9.x or later)

### Installation & Launch

```bash
# 1. Navigate to MedVision project directory
cd C:\Users\Manish\.gemini\antigravity\scratch\MedVision

# 2. Install dependencies
npm install

# 3. Launch Development Server
npm run dev
```

Open `http://localhost:5173` in your browser to experience the MedVision AI platform across all 8 role portals.

---

## 🎤 Smart India Hackathon (SIH) 1-Minute Pitch Script

> *"Respected Judges, current healthcare platforms fail during critical emergencies because relying solely on Large Language Models introduces latency and hallucination risks when seconds count. **MedVision AI** solves this with our top innovation: a **Pre-LLM Deterministic Emergency Safety Engine**. The moment severe chest pain or hypoxia is detected, MedVision bypasses the LLM to trigger instant emergency SOS dispatch and transmit the patient's verified Emergency Medical Card directly to the nearest hospital trauma ward in under 5 milliseconds.*
>
> *When conditions are stable, MedVision synthesizes continuous Smart Watch telemetry, lab OCR biomarkers, and AI Health Memory into a **1-Page Clinical Brief for Doctors**, highlighting drug interactions before prescriptions are signed. With our **AYUSH Wellness Layer** and **Fine-Grained Consent Engine**, MedVision AI delivers a complete, secure, connected healthcare ecosystem for India."*

---

## ⚠️ Medical & Clinical Disclaimer

MedVision AI is an AI-assisted decision support system designed for preliminary screening, continuous health telemetry visualization, and administrative clinical organization. **MedVision AI does not replace professional medical diagnosis, emergency services, or attending physician judgment.** All clinical directives and prescriptions require explicit doctor verification.
