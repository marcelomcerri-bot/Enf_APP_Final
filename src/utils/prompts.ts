import { PatientData, PatientType } from '../types/patient';

export function buildPrompt(
  patientType: PatientType,
  patientData: PatientData
): string {
  const patientTypeLabels: Record<PatientType, string> = {
    adult: 'Adulto Geral',
    pediatric: 'Criança / Pediátrico',
    geriatric: 'Idoso / Geriátrico',
    obstetric: 'Mulher / Obstetrícia',
    mental: 'Saúde Mental',
    icu: 'UTI / Crítico',
    neonatal: 'Neonatal',
  };

  return `Você é um enfermeiro especialista em taxonomias de enfermagem e redação de evoluções clínicas.

TIPO DE PACIENTE: ${patientTypeLabels[patientType]}

DADOS CLÍNICOS DO PACIENTE:
${formatPatientData(patientData)}

TAREFA:
Gere uma resposta completa em formato JSON com a seguinte estrutura EXATA:

{
  "evolution": "Texto completo da evolução de enfermagem no padrão SOAP ou narrativo, conforme apropriado. Linguagem técnica, clara e objetiva.",
  "evolutionExplanation": "Bloco didático detalhado explicando PASSO A PASSO como esta evolução foi construída: quais dados foram priorizados, qual estrutura foi adotada (SOAP, narrativo), o raciocínio clínico por trás de cada parágrafo, e por que determinadas informações foram destacadas. Este bloco deve ser pedagógico, ideal para estudo, explicando o PORQUÊ de cada decisão na redação.",
  "nandaDiagnoses": [
    {
      "code": "00XXX",
      "title": "Nome do diagnóstico NANDA-I",
      "definition": "Definição oficial do diagnóstico",
      "definingCharacteristics": ["Característica 1 identificada no caso", "Característica 2", "..."],
      "relatedFactors": ["Fator relacionado 1 identificado no caso", "Fator relacionado 2", "..."]
    }
  ],
  "nandaExplanation": "Bloco didático explicando como os dados clínicos apresentados levaram à seleção destes diagnósticos NANDA-I específicos, quais foram priorizados e por quê, como se aplica o julgamento clínico na taxonomia NANDA, e qual o processo de raciocínio diagnóstico utilizado.",
  "nicInterventions": [
    {
      "code": "XXXX",
      "title": "Nome da intervenção NIC",
      "definition": "Definição da intervenção",
      "activities": ["Atividade 1 aplicável ao caso", "Atividade 2", "..."],
      "relatedDiagnosis": "Código do diagnóstico NANDA relacionado"
    }
  ],
  "nicExplanation": "Bloco didático explicando o raciocínio de escolha das intervenções NIC, a relação direta com os diagnósticos NANDA identificados, os critérios de prioridade utilizados, e como estas intervenções se aplicam especificamente a este caso clínico.",
  "nocOutcomes": [
    {
      "code": "XXXX",
      "title": "Nome do resultado NOC",
      "indicators": ["Indicador 1 relevante", "Indicador 2", "..."],
      "measurementScale": "Descrição da escala de mensuração sugerida (ex: 1-5, gravemente comprometido até não comprometido)",
      "relatedDiagnosis": "Código do diagnóstico NANDA relacionado"
    }
  ],
  "nocExplanation": "Bloco didático explicando como mensurar os resultados NOC na prática clínica, a relação com as intervenções NIC escolhidas, quais metas são realistas para o contexto apresentado, e como avaliar a efetividade das intervenções através dos indicadores NOC."
}

INSTRUÇÕES IMPORTANTES:
1. Use códigos reais e atualizados das taxonomias NANDA-I, NIC e NOC
2. Os blocos explicativos (explanation) devem ser extensos, detalhados e DIDÁTICOS - são tão importantes quanto o conteúdo gerado
3. Relacione sempre os diagnósticos NANDA com as intervenções NIC e resultados NOC correspondentes
4. Priorize os diagnósticos mais relevantes para o caso (3-5 diagnósticos principais)
5. A evolução deve seguir o padrão apropriado para o tipo de paciente
6. Seja específico e evite generalidades - use os dados fornecidos
7. RETORNE APENAS O JSON, sem texto adicional antes ou depois

Gere a resposta agora:`;
}

function formatPatientData(data: PatientData): string {
  let formatted = `
Identificação:
- Idade: ${data.age}
- Sexo: ${data.sex}
- Peso: ${data.weight}
- Altura: ${data.height}
- Diagnóstico Médico Principal: ${data.mainDiagnosis}

Sinais Vitais:
- PA: ${data.vitalSigns.bloodPressure}
- FC: ${data.vitalSigns.heartRate}
- FR: ${data.vitalSigns.respiratoryRate}
- SpO₂: ${data.vitalSigns.oxygenSaturation}
- Temperatura: ${data.vitalSigns.temperature}
- Glicemia Capilar: ${data.vitalSigns.capillaryGlycemia}

Queixas e Histórico:
${data.complaints}

Avaliação por Sistemas:
- Sistema Neurológico: ${data.neurologicalSystem}
- Sistema Respiratório: ${data.respiratorySystem}
- Sistema Cardiovascular: ${data.cardiovascularSystem}
- Sistema Gastrointestinal: ${data.gastrointestinalSystem}
- Sistema Genitourinário: ${data.genitourinarySystem}
- Pele e Tegumento: ${data.skinAssessment}
- Dor (Escala): ${data.painScale}

Medicamentos em Uso:
${data.medications}

Dispositivos:
${data.devices}

Observações Adicionais:
${data.additionalObservations}
`;

  if ('developmentalMilestones' in data) {
    formatted += `
Dados Pediátricos:
- Desenvolvimento Neuropsicomotor: ${data.developmentalMilestones}
- Vacinação: ${data.vaccination}
- Presença dos Pais: ${data.parentPresence}
`;
  }

  if ('fallRisk' in data) {
    formatted += `
Dados Geriátricos:
- Risco de Quedas: ${data.fallRisk}
- Escala de Braden: ${data.bradenScale}
- Escala de Katz: ${data.katzScale}
- Funcionamento Cognitivo: ${data.cognitiveFunctioning}
- Polifarmácia: ${data.polypharmacy}
`;
  }

  if ('gestationalAge' in data) {
    formatted += `
Dados Obstétricos:
- Idade Gestacional: ${data.gestationalAge}
- DUM: ${data.lastMenstrualPeriod}
- BCF: ${data.fetalHeartRate}
- Dinâmica Uterina: ${data.uterineDynamics}
- G: ${data.gravida} P: ${data.para}
- Complicações Pré-natais: ${data.prenatalComplications}
`;
  }

  if ('mentalStatus' in data) {
    formatted += `
Dados de Saúde Mental:
- Estado Mental: ${data.mentalStatus}
- Avaliação de Risco: ${data.riskAssessment}
- Observações Comportamentais: ${data.behaviorObservations}
- Sistema de Suporte: ${data.supportSystem}
- Adesão ao Tratamento: ${data.complianceWithTreatment}
`;
  }

  if ('consciousnessLevel' in data) {
    formatted += `
Dados de UTI/Crítico:
- Nível de Consciência: ${data.consciousnessLevel}
- Ventilação Mecânica: ${data.mechanicalVentilation}
- Vasopressores: ${data.vasopressors}
- Nível de Sedação: ${data.sedationLevel}
- Balanço Hídrico: ${data.fluidBalance}
- Dispositivos Invasivos: ${data.invasiveDevices}
`;
  }

  if ('gestationalAgeAtBirth' in data) {
    formatted += `
Dados Neonatais:
- IG ao Nascer: ${data.gestationalAgeAtBirth}
- Peso ao Nascer: ${data.birthWeight}
- Apgar: ${data.apgarScore}
- Tipo de Alimentação: ${data.feedingType}
- Icterícia: ${data.jaundice}
- Coto Umbilical: ${data.umbilicalStump}
`;
  }

  return formatted;
}
