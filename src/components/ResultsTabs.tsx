import { useState } from 'react';
import { Copy, Printer, FileText, CheckCircle2, ArrowLeft } from 'lucide-react';
import { AIResponse } from '../types/patient';

interface ResultsTabsProps {
  results: AIResponse;
  onNewEvolution: () => void;
}

type TabType = 'evolution' | 'nanda' | 'nic' | 'noc';

export default function ResultsTabs({ results, onNewEvolution }: ResultsTabsProps) {
  const [activeTab, setActiveTab] = useState<TabType>('evolution');
  const [copiedSection, setCopiedSection] = useState<string | null>(null);

  const copyToClipboard = async (text: string, section: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedSection(section);
      setTimeout(() => setCopiedSection(null), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const printSection = () => {
    window.print();
  };

  const tabs = [
    { id: 'evolution' as TabType, label: 'Evolução de Enfermagem' },
    { id: 'nanda' as TabType, label: 'Diagnósticos NANDA-I' },
    { id: 'nic' as TabType, label: 'Intervenções NIC' },
    { id: 'noc' as TabType, label: 'Resultados NOC' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={onNewEvolution}
            className="flex items-center gap-2 text-slate-400 hover:text-slate-200 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Nova Evolução
          </button>
          <div className="flex gap-2">
            <button
              onClick={printSection}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg transition-colors flex items-center gap-2"
            >
              <Printer className="w-4 h-4" />
              Imprimir
            </button>
          </div>
        </div>

        <div className="bg-slate-800/30 rounded-2xl border border-slate-700 overflow-hidden">
          <div className="flex overflow-x-auto border-b border-slate-700">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 px-6 py-4 font-semibold transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-teal-500/10 text-teal-400 border-b-2 border-teal-500'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="p-8">
            {activeTab === 'evolution' && (
              <div className="space-y-6">
                <div>
                  <div className="flex items-start justify-between mb-4">
                    <h2 className="text-2xl font-bold text-slate-100">
                      Evolução de Enfermagem
                    </h2>
                    <button
                      onClick={() => copyToClipboard(results.evolution, 'evolution')}
                      className="flex items-center gap-2 px-3 py-2 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-lg transition-colors text-sm"
                    >
                      {copiedSection === 'evolution' ? (
                        <>
                          <CheckCircle2 className="w-4 h-4 text-green-400" />
                          Copiado!
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          Copiar
                        </>
                      )}
                    </button>
                  </div>
                  <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700">
                    <p className="text-slate-200 leading-relaxed whitespace-pre-wrap">
                      {results.evolution}
                    </p>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-amber-500/10 to-orange-500/10 border border-amber-500/30 rounded-xl p-6">
                  <div className="flex items-start gap-3 mb-3">
                    <FileText className="w-6 h-6 text-amber-400 flex-shrink-0 mt-1" />
                    <h3 className="text-xl font-semibold text-amber-300">
                      Como esta evolução foi construída
                    </h3>
                  </div>
                  <div className="text-slate-200 leading-relaxed whitespace-pre-wrap">
                    {results.evolutionExplanation}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'nanda' && (
              <div className="space-y-6">
                <div>
                  <div className="flex items-start justify-between mb-4">
                    <h2 className="text-2xl font-bold text-slate-100">
                      Diagnósticos de Enfermagem NANDA-I
                    </h2>
                    <button
                      onClick={() =>
                        copyToClipboard(
                          JSON.stringify(results.nandaDiagnoses, null, 2),
                          'nanda'
                        )
                      }
                      className="flex items-center gap-2 px-3 py-2 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-lg transition-colors text-sm"
                    >
                      {copiedSection === 'nanda' ? (
                        <>
                          <CheckCircle2 className="w-4 h-4 text-green-400" />
                          Copiado!
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          Copiar
                        </>
                      )}
                    </button>
                  </div>

                  <div className="space-y-4">
                    {results.nandaDiagnoses.map((diagnosis, index) => (
                      <div
                        key={index}
                        className="bg-slate-800/50 rounded-xl p-6 border border-slate-700"
                      >
                        <div className="flex items-start gap-3 mb-3">
                          <span className="px-3 py-1 bg-teal-500/20 text-teal-300 rounded-lg text-sm font-mono">
                            {diagnosis.code}
                          </span>
                          <h3 className="text-xl font-semibold text-slate-100 flex-1">
                            {diagnosis.title}
                          </h3>
                        </div>

                        <p className="text-slate-300 mb-4 leading-relaxed">
                          {diagnosis.definition}
                        </p>

                        <div className="grid md:grid-cols-2 gap-4">
                          <div>
                            <h4 className="text-sm font-semibold text-slate-400 mb-2">
                              Características Definidoras:
                            </h4>
                            <ul className="space-y-1">
                              {diagnosis.definingCharacteristics.map((char, i) => (
                                <li key={i} className="text-slate-300 text-sm flex items-start gap-2">
                                  <span className="text-teal-400 mt-1">•</span>
                                  {char}
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div>
                            <h4 className="text-sm font-semibold text-slate-400 mb-2">
                              Fatores Relacionados:
                            </h4>
                            <ul className="space-y-1">
                              {diagnosis.relatedFactors.map((factor, i) => (
                                <li key={i} className="text-slate-300 text-sm flex items-start gap-2">
                                  <span className="text-teal-400 mt-1">•</span>
                                  {factor}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-gradient-to-br from-amber-500/10 to-orange-500/10 border border-amber-500/30 rounded-xl p-6">
                  <div className="flex items-start gap-3 mb-3">
                    <FileText className="w-6 h-6 text-amber-400 flex-shrink-0 mt-1" />
                    <h3 className="text-xl font-semibold text-amber-300">
                      Raciocínio diagnóstico aplicado
                    </h3>
                  </div>
                  <div className="text-slate-200 leading-relaxed whitespace-pre-wrap">
                    {results.nandaExplanation}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'nic' && (
              <div className="space-y-6">
                <div>
                  <div className="flex items-start justify-between mb-4">
                    <h2 className="text-2xl font-bold text-slate-100">
                      Intervenções de Enfermagem NIC
                    </h2>
                    <button
                      onClick={() =>
                        copyToClipboard(
                          JSON.stringify(results.nicInterventions, null, 2),
                          'nic'
                        )
                      }
                      className="flex items-center gap-2 px-3 py-2 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-lg transition-colors text-sm"
                    >
                      {copiedSection === 'nic' ? (
                        <>
                          <CheckCircle2 className="w-4 h-4 text-green-400" />
                          Copiado!
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          Copiar
                        </>
                      )}
                    </button>
                  </div>

                  <div className="space-y-4">
                    {results.nicInterventions.map((intervention, index) => (
                      <div
                        key={index}
                        className="bg-slate-800/50 rounded-xl p-6 border border-slate-700"
                      >
                        <div className="flex items-start gap-3 mb-3">
                          <span className="px-3 py-1 bg-cyan-500/20 text-cyan-300 rounded-lg text-sm font-mono">
                            {intervention.code}
                          </span>
                          <div className="flex-1">
                            <h3 className="text-xl font-semibold text-slate-100 mb-1">
                              {intervention.title}
                            </h3>
                            <p className="text-xs text-slate-400">
                              Relacionado ao diagnóstico: {intervention.relatedDiagnosis}
                            </p>
                          </div>
                        </div>

                        <p className="text-slate-300 mb-4 leading-relaxed">
                          {intervention.definition}
                        </p>

                        <div>
                          <h4 className="text-sm font-semibold text-slate-400 mb-2">
                            Atividades:
                          </h4>
                          <ul className="space-y-2">
                            {intervention.activities.map((activity, i) => (
                              <li key={i} className="text-slate-300 text-sm flex items-start gap-2">
                                <span className="text-cyan-400 mt-1">▸</span>
                                {activity}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-gradient-to-br from-amber-500/10 to-orange-500/10 border border-amber-500/30 rounded-xl p-6">
                  <div className="flex items-start gap-3 mb-3">
                    <FileText className="w-6 h-6 text-amber-400 flex-shrink-0 mt-1" />
                    <h3 className="text-xl font-semibold text-amber-300">
                      Critérios de escolha das intervenções
                    </h3>
                  </div>
                  <div className="text-slate-200 leading-relaxed whitespace-pre-wrap">
                    {results.nicExplanation}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'noc' && (
              <div className="space-y-6">
                <div>
                  <div className="flex items-start justify-between mb-4">
                    <h2 className="text-2xl font-bold text-slate-100">
                      Resultados Esperados NOC
                    </h2>
                    <button
                      onClick={() =>
                        copyToClipboard(
                          JSON.stringify(results.nocOutcomes, null, 2),
                          'noc'
                        )
                      }
                      className="flex items-center gap-2 px-3 py-2 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-lg transition-colors text-sm"
                    >
                      {copiedSection === 'noc' ? (
                        <>
                          <CheckCircle2 className="w-4 h-4 text-green-400" />
                          Copiado!
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          Copiar
                        </>
                      )}
                    </button>
                  </div>

                  <div className="space-y-4">
                    {results.nocOutcomes.map((outcome, index) => (
                      <div
                        key={index}
                        className="bg-slate-800/50 rounded-xl p-6 border border-slate-700"
                      >
                        <div className="flex items-start gap-3 mb-3">
                          <span className="px-3 py-1 bg-emerald-500/20 text-emerald-300 rounded-lg text-sm font-mono">
                            {outcome.code}
                          </span>
                          <div className="flex-1">
                            <h3 className="text-xl font-semibold text-slate-100 mb-1">
                              {outcome.title}
                            </h3>
                            <p className="text-xs text-slate-400">
                              Relacionado ao diagnóstico: {outcome.relatedDiagnosis}
                            </p>
                          </div>
                        </div>

                        <div className="mb-4">
                          <h4 className="text-sm font-semibold text-slate-400 mb-2">
                            Escala de Mensuração:
                          </h4>
                          <p className="text-slate-300 text-sm bg-slate-900/50 rounded-lg p-3">
                            {outcome.measurementScale}
                          </p>
                        </div>

                        <div>
                          <h4 className="text-sm font-semibold text-slate-400 mb-2">
                            Indicadores:
                          </h4>
                          <ul className="space-y-2">
                            {outcome.indicators.map((indicator, i) => (
                              <li key={i} className="text-slate-300 text-sm flex items-start gap-2">
                                <span className="text-emerald-400 mt-1">✓</span>
                                {indicator}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-gradient-to-br from-amber-500/10 to-orange-500/10 border border-amber-500/30 rounded-xl p-6">
                  <div className="flex items-start gap-3 mb-3">
                    <FileText className="w-6 h-6 text-amber-400 flex-shrink-0 mt-1" />
                    <h3 className="text-xl font-semibold text-amber-300">
                      Avaliação e mensuração dos resultados
                    </h3>
                  </div>
                  <div className="text-slate-200 leading-relaxed whitespace-pre-wrap">
                    {results.nocExplanation}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
