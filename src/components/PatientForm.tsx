import { useState } from 'react';
import { ArrowLeft, Loader2, ChevronDown, ChevronUp } from 'lucide-react';
import { PatientType, PatientData } from '../types/patient';

interface PatientFormProps {
  patientType: PatientType;
  onBack: () => void;
  onSubmit: (data: PatientData) => void;
  isGenerating: boolean;
}

interface CollapsibleSectionProps {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

function CollapsibleSection({ title, children, defaultOpen = true }: CollapsibleSectionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="bg-slate-800/50 rounded-xl border border-slate-700 overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-4 flex items-center justify-between hover:bg-slate-700/30 transition-colors"
      >
        <h3 className="text-lg font-semibold text-slate-100">{title}</h3>
        {isOpen ? (
          <ChevronUp className="w-5 h-5 text-slate-400" />
        ) : (
          <ChevronDown className="w-5 h-5 text-slate-400" />
        )}
      </button>
      {isOpen && <div className="px-6 pb-6 space-y-4">{children}</div>}
    </div>
  );
}

interface InputFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
  required?: boolean;
}

function InputField({
  label,
  value,
  onChange,
  placeholder,
  type = 'text',
  required = false,
}: InputFieldProps) {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-slate-300">
        {label} {required && <span className="text-red-400">*</span>}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        className="w-full px-4 py-2.5 bg-slate-900/50 border border-slate-600 rounded-lg text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
      />
    </div>
  );
}

interface TextAreaFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  rows?: number;
  required?: boolean;
}

function TextAreaField({
  label,
  value,
  onChange,
  placeholder,
  rows = 3,
  required = false,
}: TextAreaFieldProps) {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-slate-300">
        {label} {required && <span className="text-red-400">*</span>}
      </label>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={rows}
        required={required}
        className="w-full px-4 py-2.5 bg-slate-900/50 border border-slate-600 rounded-lg text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all resize-none"
      />
    </div>
  );
}

export default function PatientForm({
  patientType,
  onBack,
  onSubmit,
  isGenerating,
}: PatientFormProps) {
  const [formData, setFormData] = useState<any>({
    age: '',
    sex: '',
    weight: '',
    height: '',
    mainDiagnosis: '',
    vitalSigns: {
      bloodPressure: '',
      heartRate: '',
      respiratoryRate: '',
      oxygenSaturation: '',
      temperature: '',
      capillaryGlycemia: '',
    },
    complaints: '',
    neurologicalSystem: '',
    respiratorySystem: '',
    cardiovascularSystem: '',
    gastrointestinalSystem: '',
    genitourinarySystem: '',
    skinAssessment: '',
    painScale: '',
    medications: '',
    devices: '',
    additionalObservations: '',
  });

  const updateField = (field: string, value: string) => {
    setFormData((prev: any) => ({ ...prev, [field]: value }));
  };

  const updateVitalSign = (field: string, value: string) => {
    setFormData((prev: any) => ({
      ...prev,
      vitalSigns: { ...prev.vitalSigns, [field]: value },
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData as PatientData);
  };

  const patientTypeLabels: Record<PatientType, string> = {
    adult: 'Adulto Geral',
    pediatric: 'Criança / Pediátrico',
    geriatric: 'Idoso / Geriátrico',
    obstetric: 'Mulher / Obstetrícia',
    mental: 'Saúde Mental',
    icu: 'UTI / Crítico',
    neonatal: 'Neonatal',
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 py-8 px-4">
      <div className="max-w-5xl mx-auto">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-slate-400 hover:text-slate-200 transition-colors mb-6"
        >
          <ArrowLeft className="w-5 h-5" />
          Voltar para seleção
        </button>

        <div className="bg-slate-800/30 rounded-2xl border border-slate-700 p-6 mb-6">
          <h1 className="text-2xl font-bold text-slate-100 mb-2">
            Ficha Clínica - {patientTypeLabels[patientType]}
          </h1>
          <p className="text-slate-400">
            Preencha os dados clínicos para gerar a evolução e taxonomias
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <CollapsibleSection title="Identificação">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <InputField
                label="Idade"
                value={formData.age}
                onChange={(v) => updateField('age', v)}
                placeholder="Ex: 45 anos"
                required
              />
              <InputField
                label="Sexo"
                value={formData.sex}
                onChange={(v) => updateField('sex', v)}
                placeholder="Ex: Masculino/Feminino"
                required
              />
              <InputField
                label="Peso"
                value={formData.weight}
                onChange={(v) => updateField('weight', v)}
                placeholder="Ex: 70 kg"
              />
              <InputField
                label="Altura"
                value={formData.height}
                onChange={(v) => updateField('height', v)}
                placeholder="Ex: 1,75 m"
              />
            </div>
            <TextAreaField
              label="Diagnóstico Médico Principal"
              value={formData.mainDiagnosis}
              onChange={(v) => updateField('mainDiagnosis', v)}
              placeholder="Descreva o diagnóstico médico principal..."
              required
            />
          </CollapsibleSection>

          <CollapsibleSection title="Sinais Vitais">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <InputField
                label="Pressão Arterial (PA)"
                value={formData.vitalSigns.bloodPressure}
                onChange={(v) => updateVitalSign('bloodPressure', v)}
                placeholder="Ex: 120/80 mmHg"
              />
              <InputField
                label="Frequência Cardíaca (FC)"
                value={formData.vitalSigns.heartRate}
                onChange={(v) => updateVitalSign('heartRate', v)}
                placeholder="Ex: 75 bpm"
              />
              <InputField
                label="Frequência Respiratória (FR)"
                value={formData.vitalSigns.respiratoryRate}
                onChange={(v) => updateVitalSign('respiratoryRate', v)}
                placeholder="Ex: 16 irpm"
              />
              <InputField
                label="Saturação O₂ (SpO₂)"
                value={formData.vitalSigns.oxygenSaturation}
                onChange={(v) => updateVitalSign('oxygenSaturation', v)}
                placeholder="Ex: 98%"
              />
              <InputField
                label="Temperatura"
                value={formData.vitalSigns.temperature}
                onChange={(v) => updateVitalSign('temperature', v)}
                placeholder="Ex: 36,5°C"
              />
              <InputField
                label="Glicemia Capilar"
                value={formData.vitalSigns.capillaryGlycemia}
                onChange={(v) => updateVitalSign('capillaryGlycemia', v)}
                placeholder="Ex: 95 mg/dL"
              />
            </div>
          </CollapsibleSection>

          <CollapsibleSection title="Queixas e Avaliação">
            <TextAreaField
              label="Queixas Principais e Histórico"
              value={formData.complaints}
              onChange={(v) => updateField('complaints', v)}
              placeholder="Descreva as queixas do paciente e histórico relevante..."
              rows={4}
            />
            <TextAreaField
              label="Avaliação Dor"
              value={formData.painScale}
              onChange={(v) => updateField('painScale', v)}
              placeholder="Ex: Escala 0-10, localização, características..."
              rows={2}
            />
          </CollapsibleSection>

          <CollapsibleSection title="Avaliação por Sistemas">
            <TextAreaField
              label="Sistema Neurológico"
              value={formData.neurologicalSystem}
              onChange={(v) => updateField('neurologicalSystem', v)}
              placeholder="Consciência, orientação, Glasgow, pupilas..."
              rows={2}
            />
            <TextAreaField
              label="Sistema Respiratório"
              value={formData.respiratorySystem}
              onChange={(v) => updateField('respiratorySystem', v)}
              placeholder="Padrão respiratório, ausculta, secreções..."
              rows={2}
            />
            <TextAreaField
              label="Sistema Cardiovascular"
              value={formData.cardiovascularSystem}
              onChange={(v) => updateField('cardiovascularSystem', v)}
              placeholder="Ritmo cardíaco, perfusão, edema..."
              rows={2}
            />
            <TextAreaField
              label="Sistema Gastrointestinal"
              value={formData.gastrointestinalSystem}
              onChange={(v) => updateField('gastrointestinalSystem', v)}
              placeholder="Dieta, aceitação, abdome, eliminações..."
              rows={2}
            />
            <TextAreaField
              label="Sistema Genitourinário"
              value={formData.genitourinarySystem}
              onChange={(v) => updateField('genitourinarySystem', v)}
              placeholder="Diurese, características, dispositivos..."
              rows={2}
            />
            <TextAreaField
              label="Pele e Tegumento"
              value={formData.skinAssessment}
              onChange={(v) => updateField('skinAssessment', v)}
              placeholder="Integridade, coloração, lesões, hidratação..."
              rows={2}
            />
          </CollapsibleSection>

          {patientType === 'pediatric' && (
            <CollapsibleSection title="Dados Pediátricos">
              <TextAreaField
                label="Desenvolvimento Neuropsicomotor"
                value={formData.developmentalMilestones || ''}
                onChange={(v) => updateField('developmentalMilestones', v)}
                placeholder="Marcos do desenvolvimento, comportamento..."
                rows={2}
              />
              <TextAreaField
                label="Vacinação"
                value={formData.vaccination || ''}
                onChange={(v) => updateField('vaccination', v)}
                placeholder="Cartão de vacinação em dia, pendências..."
                rows={2}
              />
              <TextAreaField
                label="Presença dos Pais/Responsáveis"
                value={formData.parentPresence || ''}
                onChange={(v) => updateField('parentPresence', v)}
                placeholder="Acompanhante presente, vínculo..."
                rows={2}
              />
            </CollapsibleSection>
          )}

          {patientType === 'geriatric' && (
            <CollapsibleSection title="Avaliação Geriátrica">
              <TextAreaField
                label="Risco de Quedas"
                value={formData.fallRisk || ''}
                onChange={(v) => updateField('fallRisk', v)}
                placeholder="Avaliação de risco, histórico..."
                rows={2}
              />
              <TextAreaField
                label="Escala de Braden (Risco de Lesão por Pressão)"
                value={formData.bradenScale || ''}
                onChange={(v) => updateField('bradenScale', v)}
                placeholder="Pontuação e avaliação..."
                rows={2}
              />
              <TextAreaField
                label="Escala de Katz (Independência)"
                value={formData.katzScale || ''}
                onChange={(v) => updateField('katzScale', v)}
                placeholder="Avaliação de AVDs..."
                rows={2}
              />
              <TextAreaField
                label="Funcionamento Cognitivo"
                value={formData.cognitiveFunctioning || ''}
                onChange={(v) => updateField('cognitiveFunctioning', v)}
                placeholder="Orientação, memória, comunicação..."
                rows={2}
              />
              <TextAreaField
                label="Polifarmácia"
                value={formData.polypharmacy || ''}
                onChange={(v) => updateField('polypharmacy', v)}
                placeholder="Uso de múltiplos medicamentos, interações..."
                rows={2}
              />
            </CollapsibleSection>
          )}

          {patientType === 'obstetric' && (
            <CollapsibleSection title="Dados Obstétricos">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <InputField
                  label="Idade Gestacional (IG)"
                  value={formData.gestationalAge || ''}
                  onChange={(v) => updateField('gestationalAge', v)}
                  placeholder="Ex: 38 semanas"
                />
                <InputField
                  label="Data da Última Menstruação (DUM)"
                  value={formData.lastMenstrualPeriod || ''}
                  onChange={(v) => updateField('lastMenstrualPeriod', v)}
                  placeholder="Ex: 01/01/2024"
                />
                <InputField
                  label="BCF (Batimentos Cardíacos Fetais)"
                  value={formData.fetalHeartRate || ''}
                  onChange={(v) => updateField('fetalHeartRate', v)}
                  placeholder="Ex: 140 bpm"
                />
                <InputField
                  label="Dinâmica Uterina"
                  value={formData.uterineDynamics || ''}
                  onChange={(v) => updateField('uterineDynamics', v)}
                  placeholder="Contrações, frequência..."
                />
                <InputField
                  label="Gesta (G)"
                  value={formData.gravida || ''}
                  onChange={(v) => updateField('gravida', v)}
                  placeholder="Ex: G3"
                />
                <InputField
                  label="Para (P)"
                  value={formData.para || ''}
                  onChange={(v) => updateField('para', v)}
                  placeholder="Ex: P2"
                />
              </div>
              <TextAreaField
                label="Complicações Pré-natais"
                value={formData.prenatalComplications || ''}
                onChange={(v) => updateField('prenatalComplications', v)}
                placeholder="Descreva intercorrências durante a gestação..."
                rows={3}
              />
            </CollapsibleSection>
          )}

          {patientType === 'mental' && (
            <CollapsibleSection title="Avaliação de Saúde Mental">
              <TextAreaField
                label="Estado Mental"
                value={formData.mentalStatus || ''}
                onChange={(v) => updateField('mentalStatus', v)}
                placeholder="Humor, afeto, pensamento, percepção..."
                rows={3}
              />
              <TextAreaField
                label="Avaliação de Risco"
                value={formData.riskAssessment || ''}
                onChange={(v) => updateField('riskAssessment', v)}
                placeholder="Risco de auto/heteroagressão, fuga..."
                rows={2}
              />
              <TextAreaField
                label="Observações Comportamentais"
                value={formData.behaviorObservations || ''}
                onChange={(v) => updateField('behaviorObservations', v)}
                placeholder="Comportamento, interação, atividades..."
                rows={2}
              />
              <TextAreaField
                label="Sistema de Suporte"
                value={formData.supportSystem || ''}
                onChange={(v) => updateField('supportSystem', v)}
                placeholder="Família, rede de apoio..."
                rows={2}
              />
              <TextAreaField
                label="Adesão ao Tratamento"
                value={formData.complianceWithTreatment || ''}
                onChange={(v) => updateField('complianceWithTreatment', v)}
                placeholder="Aceitação da medicação, terapias..."
                rows={2}
              />
            </CollapsibleSection>
          )}

          {patientType === 'icu' && (
            <CollapsibleSection title="Dados de UTI/Crítico">
              <TextAreaField
                label="Nível de Consciência"
                value={formData.consciousnessLevel || ''}
                onChange={(v) => updateField('consciousnessLevel', v)}
                placeholder="Glasgow, sedação, resposta a estímulos..."
                rows={2}
              />
              <TextAreaField
                label="Ventilação Mecânica"
                value={formData.mechanicalVentilation || ''}
                onChange={(v) => updateField('mechanicalVentilation', v)}
                placeholder="Modo ventilatório, parâmetros, desmame..."
                rows={2}
              />
              <TextAreaField
                label="Vasopressores"
                value={formData.vasopressors || ''}
                onChange={(v) => updateField('vasopressors', v)}
                placeholder="Drogas vasoativas em uso, doses..."
                rows={2}
              />
              <TextAreaField
                label="Nível de Sedação"
                value={formData.sedationLevel || ''}
                onChange={(v) => updateField('sedationLevel', v)}
                placeholder="Escala RASS, medicações sedativas..."
                rows={2}
              />
              <TextAreaField
                label="Balanço Hídrico"
                value={formData.fluidBalance || ''}
                onChange={(v) => updateField('fluidBalance', v)}
                placeholder="Entrada/saída, balanço 24h..."
                rows={2}
              />
              <TextAreaField
                label="Dispositivos Invasivos"
                value={formData.invasiveDevices || ''}
                onChange={(v) => updateField('invasiveDevices', v)}
                placeholder="CVC, PAM, drenos, sondas..."
                rows={2}
              />
            </CollapsibleSection>
          )}

          {patientType === 'neonatal' && (
            <CollapsibleSection title="Dados Neonatais">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <InputField
                  label="IG ao Nascer"
                  value={formData.gestationalAgeAtBirth || ''}
                  onChange={(v) => updateField('gestationalAgeAtBirth', v)}
                  placeholder="Ex: 37 semanas"
                />
                <InputField
                  label="Peso ao Nascer"
                  value={formData.birthWeight || ''}
                  onChange={(v) => updateField('birthWeight', v)}
                  placeholder="Ex: 3200g"
                />
                <InputField
                  label="Apgar"
                  value={formData.apgarScore || ''}
                  onChange={(v) => updateField('apgarScore', v)}
                  placeholder="Ex: 8/9"
                />
                <InputField
                  label="Tipo de Alimentação"
                  value={formData.feedingType || ''}
                  onChange={(v) => updateField('feedingType', v)}
                  placeholder="AME, fórmula, mista..."
                />
              </div>
              <TextAreaField
                label="Icterícia"
                value={formData.jaundice || ''}
                onChange={(v) => updateField('jaundice', v)}
                placeholder="Presença, zona, bilirrubina, fototerapia..."
                rows={2}
              />
              <TextAreaField
                label="Coto Umbilical"
                value={formData.umbilicalStump || ''}
                onChange={(v) => updateField('umbilicalStump', v)}
                placeholder="Aspecto, sinais de infecção..."
                rows={2}
              />
            </CollapsibleSection>
          )}

          <CollapsibleSection title="Medicamentos e Dispositivos">
            <TextAreaField
              label="Medicamentos em Uso"
              value={formData.medications}
              onChange={(v) => updateField('medications', v)}
              placeholder="Liste os medicamentos prescritos e administrados..."
              rows={3}
            />
            <TextAreaField
              label="Dispositivos"
              value={formData.devices}
              onChange={(v) => updateField('devices', v)}
              placeholder="Acesso venoso, sondas, drenos, oxigenioterapia..."
              rows={3}
            />
          </CollapsibleSection>

          <CollapsibleSection title="Observações Adicionais">
            <TextAreaField
              label="Outras Observações"
              value={formData.additionalObservations}
              onChange={(v) => updateField('additionalObservations', v)}
              placeholder="Informações relevantes não contempladas acima..."
              rows={4}
            />
          </CollapsibleSection>

          <div className="flex justify-end pt-4">
            <button
              type="submit"
              disabled={isGenerating}
              className="px-8 py-3 bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-teal-500/50 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-3 text-lg"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Gerando Evolução...
                </>
              ) : (
                'Gerar Evolução'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
