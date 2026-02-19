export type PatientType =
  | 'adult'
  | 'pediatric'
  | 'geriatric'
  | 'obstetric'
  | 'mental'
  | 'icu'
  | 'neonatal';

export interface VitalSigns {
  bloodPressure: string;
  heartRate: string;
  respiratoryRate: string;
  oxygenSaturation: string;
  temperature: string;
  capillaryGlycemia: string;
}

export interface BasePatientData {
  age: string;
  sex: string;
  weight: string;
  height: string;
  mainDiagnosis: string;
  vitalSigns: VitalSigns;
  complaints: string;
  neurologicalSystem: string;
  respiratorySystem: string;
  cardiovascularSystem: string;
  gastrointestinalSystem: string;
  genitourinarySystem: string;
  skinAssessment: string;
  painScale: string;
  medications: string;
  devices: string;
  additionalObservations: string;
}

export interface PediatricData extends BasePatientData {
  developmentalMilestones: string;
  vaccination: string;
  parentPresence: string;
}

export interface GeriatricData extends BasePatientData {
  fallRisk: string;
  bradenScale: string;
  katzScale: string;
  cognitiveFunctioning: string;
  polypharmacy: string;
}

export interface ObstetricData extends BasePatientData {
  gestationalAge: string;
  lastMenstrualPeriod: string;
  fetalHeartRate: string;
  uterineDynamics: string;
  gravida: string;
  para: string;
  prenatalComplications: string;
}

export interface MentalHealthData extends BasePatientData {
  mentalStatus: string;
  riskAssessment: string;
  behaviorObservations: string;
  supportSystem: string;
  complianceWithTreatment: string;
}

export interface ICUData extends BasePatientData {
  consciousnessLevel: string;
  mechanicalVentilation: string;
  vasopressors: string;
  sedationLevel: string;
  fluidBalance: string;
  invasiveDevices: string;
}

export interface NeonatalData extends BasePatientData {
  gestationalAgeAtBirth: string;
  birthWeight: string;
  apgarScore: string;
  feedingType: string;
  jaundice: string;
  umbilicalStump: string;
}

export type PatientData =
  | BasePatientData
  | PediatricData
  | GeriatricData
  | ObstetricData
  | MentalHealthData
  | ICUData
  | NeonatalData;

export interface AIResponse {
  evolution: string;
  evolutionExplanation: string;
  nandaDiagnoses: DiagnosisNANDA[];
  nandaExplanation: string;
  nicInterventions: InterventionNIC[];
  nicExplanation: string;
  nocOutcomes: OutcomeNOC[];
  nocExplanation: string;
}

export interface DiagnosisNANDA {
  code: string;
  title: string;
  definition: string;
  definingCharacteristics: string[];
  relatedFactors: string[];
}

export interface InterventionNIC {
  code: string;
  title: string;
  definition: string;
  activities: string[];
  relatedDiagnosis: string;
}

export interface OutcomeNOC {
  code: string;
  title: string;
  indicators: string[];
  measurementScale: string;
  relatedDiagnosis: string;
}
