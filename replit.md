# Evoluções de Enfermagem com IA

## Overview
A nursing clinical evolution generator powered by AI. The app helps nurses create clinical evolutions using NANDA-I, NIC, and NOC taxonomies. Users can select patient types (adult, pediatric, geriatric, obstetric, etc.) and fill in clinical data to generate AI-powered nursing evolutions.

## Tech Stack
- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS + PostCSS
- **Icons**: Lucide React
- **AI Integration**: Configurable AI provider (API key entered by user in the app)
- **Dependencies**: @supabase/supabase-js (included but AI service is provider-agnostic)

## Project Structure
- `src/` - Source code
  - `components/` - React components (PatientForm, ResultsTabs, ApiKeyModal, PatientTypeSelector)
  - `services/` - AI service layer
  - `types/` - TypeScript type definitions
  - `utils/` - Utility functions and prompts
- `index.html` - Entry HTML file
- `vite.config.ts` - Vite configuration (port 5000, all hosts allowed)
- `tailwind.config.js` - Tailwind CSS configuration
- `postcss.config.js` - PostCSS configuration

## Running the App
- **Dev server**: `npm run dev` (runs on port 5000)
- **Build**: `npm run build`

## User Preferences
- Language: Portuguese (Brazilian)
