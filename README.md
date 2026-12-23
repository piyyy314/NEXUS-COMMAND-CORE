<div align="center">

# ⛨ NEXUS COMMAND // CORE

**SECURITY WORKFLOWS · OPERATOR INTERFACE · DEFENSIVE ENGINEERING**

[![CI](https://github.com/piyyy314/NEXUS-COMMAND-CORE/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/piyyy314/NEXUS-COMMAND-CORE/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-16a34a.svg?style=for-the-badge)](LICENSE)
[![React 19](https://img.shields.io/badge/React-19-61dafb.svg?style=for-the-badge&logo=react)](https://react.dev/)
[![Vite 8](https://img.shields.io/badge/Vite-8-646cff.svg?style=for-the-badge&logo=vite)](https://vite.dev/)
[![TypeScript 5.8](https://img.shields.io/badge/TypeScript-5.8-3178c6.svg?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)

*A browser-based command-center prototype for defensive security workflows, operator visualization, and controlled lab exercises.*

**Scope:** simulated C2, SIGINT, phishing, malware, and EW modules are laboratory demonstrations—not production command infrastructure or authorization to test third-party systems.

</div>

---

## Table of Contents

- [Overview](#overview)
- [Tactical Modules](#tactical-modules)
  - [1. Operations Dashboard](#1-operations-dashboard)
  - [2. Command Palette & Field Manuals (⌘K)](#2-command-palette--field-manuals-k)
  - [3. Ghost Link C2 Terminal](#3-ghost-link-c2-terminal)
  - [4. SIGINT & Electronic Warfare (EW) Suite](#4-sigint--electronic-warfare-ew-suite)
  - [5. Network Recon & Port Scanner](#5-network-recon--port-scanner)
  - [6. Static Source Code Auditor](#6-static-source-code-auditor)
  - [7. Phishing Simulation Lab](#7-phishing-simulation-lab)
  - [8. AI Malware Sandbox](#8-ai-malware-sandbox)
  - [9. Forensic Metadata X-Ray](#9-forensic-metadata-x-ray)
  - [10. Global Intel Recon (OSINT)](#10-global-intel-recon-osint)
  - [11. Covert Identity Synthesis](#11-covert-identity-synthesis)
  - [12. Encrypted Tactical Storage Vault](#12-encrypted-tactical-storage-vault)
- [Architecture & Tech Stack](#architecture--tech-stack)
- [Installation & Local Setup](#installation--local-setup)
- [Environment Configuration](#environment-configuration)
- [Security & Ethical Use Policy](#security--ethical-use-policy)
- [Contributing](#contributing)
- [License](#license)

---

## Overview

This browser application is a command-center prototype for defensive workflows and controlled lab exercises. Several panels generate AI-assisted summaries or synthetic telemetry; they are not connected to physical RF/GNSS equipment, endpoint agents, or a live packet-scanning engine by default. 

**NEXUS Command Core** consolidates these demonstrations into an operator interface. AI responses require server-side Gemini configuration; fallback responses and sample telemetry are illustrative, not observed operational evidence.

```
                     +---------------------------------------+
                     |        NEXUS COMMAND // CORE          |
                     +-------------------+-------------------+
                                         |
         +-------------------------------+-------------------------------+
         |                               |                               |
+--------v--------+             +--------v--------+             +--------v--------+
|   Tactical UI   |             |   Gemini AI     |             |  Storage Vault  |
| - Bento Grid    |             | - Flash 3.8     |             | - Firestore     |
| - Command ⌘K    |             | - Lite Fallback |             | - AES-256 GCM   |
| - Realtime SDR  |             | - Live Grounding|             | - Offline Sync  |
+-----------------+             +-----------------+             +-----------------+
```

---

## Tactical Modules

### 1. Operations Dashboard
- High-level telemetry HUD visualizing system encryption, operational statuses, and operative session state.
- Interactive modular bento grid enabling instant pivoting into any security domain.

### 2. Command Palette & Field Manuals (⌘K)
- Accessible anywhere via <kbd>⌘K</kbd> (Mac) or <kbd>Ctrl+K</kbd> (Windows/Linux).
- Searchable tactical field manuals covering GPS spoofing indicators, electronic warfare protocols, counter-surveillance sweeps, SAST checklists, and phishing defense.
- Direct copy-to-clipboard actions for tactical CLI commands (`netstat`, `lsof`, `rtl_power`, `exiftool`, `yara`, `semgrep`).

### 3. Ghost Link AI Operator Console (simulated)
- AI chat and command-planning interface powered by Gemini when configured, with text-to-speech feedback.
- This is not a command-and-control server: it does not enroll agents, deploy payloads, or execute remote commands. Quota fallback text is illustrative.

### 4. SIGINT & Electronic Warfare (EW) Simulation Lab
- GPS/NMEA, SNR, RF noise-floor, jamming-pattern and connection-list panels use generated sample values or user-supplied text. They do not read a GNSS receiver, SDR, host socket table, or physical RF environment.
- The canvas is an animation of selected scenarios, not a live spectrum analyzer. No RF transmission or jamming is performed.

### 5. AI Network Assessment (simulated)
- Produces model-generated or fallback example reports for a supplied IP address. It does not open sockets, send probes, enumerate ports, or verify host reachability. Treat every port, service, and CVE in the output as unverified until independently measured.

### 6. AI-Assisted Source Review
- Sends supplied source text to the configured AI model for review. This is not a deterministic SAST engine and does not execute code or guarantee detection of SQLi, RCE, SSRF, or secrets.

### 7. Phishing Simulation Lab
- Generates training pretext and email drafts only. It does not send email, host credential-harvesting pages, collect credentials, or run campaigns.

### 8. AI Static Malware Review
- Sends pasted text or code snippets to the AI model for a heuristic explanation. No sample is executed, detonated, instrumented, or isolated; this is not a malware sandbox or EDR engine.

### 9. Forensic Metadata X-Ray
- Forensic artifact extraction across raw file headers, logs, email headers, and system telemetry blocks.
- Identifies geolocation coordinates, software build footprints, and OpSec exposure risks.

### 10. Global Intel Recon (OSINT)
- AI-assisted research and map-oriented summaries. Live search depends on the configured provider; fallback reports and coordinates are synthetic and must not be treated as verified intelligence.

### 11. Synthetic Persona Art
- Generates fictional visual persona assets and avatars; it does not create or verify real identities.

### 12. Report Storage
- Stores generated reports in the configured Firebase/Firestore collection. Review Firestore rules and the actual client-side encryption implementation before treating this as a secure vault for sensitive evidence or secrets.
- In-app markdown viewer modal with full clipboard copy and `.md` file export.

---

## Architecture & Tech Stack

- **Frontend Core**: React 19, TypeScript 5.8, Vite 8
- **Styling & UI**: Tailwind CSS v4, Base UI, Lucide Icons, Motion
- **AI Intelligence**: `@google/genai` TypeScript SDK
  - Primary General: `gemini-3.8-flash`
  - High-Efficiency Fallback: `gemini-3.1-flash-lite`
  - Complex Reasoning: `gemini-3.1-pro-preview`
  - Image Synthesis: `gemini-3.1-flash-image`
  - Text-to-Speech: `gemini-3.8-flash-lite-tts`
- **Persistence & Auth**: Firebase Auth (Google Sign-In) & Cloud Firestore (`firebase@12.12.0`)
- **Cryptography & Utilities**: `crypto-js`, `clsx`, `tailwind-merge`

---

## Installation & Local Setup

### Prerequisites
- [Node.js](https://nodejs.org/) (v20+ recommended)
- `npm`, `yarn`, or `pnpm`

### Steps

1. **Clone the repository**:
   ```bash
   git clone https://github.com/piyyy314/NEXUS-COMMAND-CORE.git
   cd NEXUS-COMMAND-CORE
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Copy the sample environment file:
   ```bash
   cp .env.example .env
   ```
   Populate your Gemini API key in `.env`:
   ```bash
   GEMINI_API_KEY="your-google-gemini-api-key"
   ```

4. **Launch Development Server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

5. **Build for Production**:
   ```bash
   npm run build
   ```

---

## Environment Configuration

| Variable | Description | Required |
| :--- | :--- | :--- |
| `GEMINI_API_KEY` | Google Gemini API Key for neural synthesis and recon operations | Yes |
| `APP_URL` | Public origin URL for self-referential links and callbacks | Optional |

---

## Simulation and Evidence Boundaries

The following distinctions apply across the application:

- AI-generated text is an analysis or illustrative response, not an independently verified observation.
- Sample RF, GPS, connection, scan, malware, and C2 data are synthetic unless a named, tested hardware or data-source integration is explicitly connected.
- The network scan panel does not perform active network probing. The malware panel does not execute samples. The phishing panel does not deliver messages.
- Do not use generated fallback reports as evidence in an incident, compliance audit, or threat-intelligence submission.
- Use only systems and data you are authorized to assess.

---

## Security & Ethical Use Policy

This toolkit is designed exclusively for authorized cybersecurity auditing, defensive research, educational simulation, and authorized red-team engagements.

- **Strictly Prohibited**: Unauthorized reconnaissance, attacking networks without explicit written consent, or malicious electronic warfare interference.
- See our comprehensive [SECURITY.md](SECURITY.md) for vulnerability disclosure and compliance guidelines.

---

## Contributing

We welcome community contributions, security improvements, and documentation enhancements. Please review [CONTRIBUTING.md](CONTRIBUTING.md) and our [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) before opening a pull request.

---

## License

Distributed under the MIT License. See [LICENSE](LICENSE) for full details.
