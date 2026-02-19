import { useState, useEffect } from 'react';
import { Settings, AlertCircle } from 'lucide-react';
import PatientTypeSelector from './components/PatientTypeSelector';
import PatientForm from './components/PatientForm';
import ResultsTabs from './components/ResultsTabs';
import ApiKeyModal from './components/ApiKeyModal';
import { PatientType, PatientData, AIResponse } from './types/patient';
import { AIService, AIProvider } from './services/ai.service';

type AppState = 'select' | 'form' | 'results';

function App() {
  const [appState, setAppState] = useState<AppState>('select');
  const [selectedPatientType, setSelectedPatientType] = useState<PatientType | null>(null);
  const [results, setResults] = useState<AIResponse | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showApiModal, setShowApiModal] = useState(false);
  const [aiService, setAiService] = useState<AIService | null>(null);

  useEffect(() => {
    const savedProvider = sessionStorage.getItem('aiProvider') as AIProvider | null;
    const savedApiKey = sessionStorage.getItem('aiApiKey');

    if (savedProvider && savedApiKey) {
      setAiService(new AIService({ provider: savedProvider, apiKey: savedApiKey }));
    }
  }, []);

  const handlePatientTypeSelect = (type: PatientType) => {
    setSelectedPatientType(type);
    setAppState('form');
    setError(null);
  };

  const handleFormSubmit = async (data: PatientData) => {
    if (!aiService) {
      setShowApiModal(true);
      return;
    }

    setIsGenerating(true);
    setError(null);

    try {
      const response = await aiService.generateEvolution(selectedPatientType!, data);
      setResults(response);
      setAppState('results');
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Erro ao gerar evolução. Verifique sua chave de API e tente novamente.'
      );
    } finally {
      setIsGenerating(false);
    }
  };

  const handleApiKeySave = (provider: AIProvider, apiKey: string) => {
    sessionStorage.setItem('aiProvider', provider);
    sessionStorage.setItem('aiApiKey', apiKey);
    setAiService(new AIService({ provider, apiKey }));
    setShowApiModal(false);
  };

  const handleNewEvolution = () => {
    setAppState('select');
    setSelectedPatientType(null);
    setResults(null);
    setError(null);
  };

  const handleBackToSelect = () => {
    setAppState('select');
    setSelectedPatientType(null);
    setError(null);
  };

  return (
    <div className="relative">
      {(appState === 'form' || appState === 'results') && (
        <button
          onClick={() => setShowApiModal(true)}
          className="fixed top-4 right-4 z-40 p-3 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg transition-colors shadow-lg border border-slate-700"
          title="Configurar API"
        >
          <Settings className="w-5 h-5" />
        </button>
      )}

      {error && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 max-w-md w-full mx-4">
          <div className="bg-red-900/90 border border-red-700 rounded-xl p-4 shadow-2xl">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-300 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <h3 className="text-red-200 font-semibold mb-1">Erro</h3>
                <p className="text-red-100 text-sm">{error}</p>
              </div>
              <button
                onClick={() => setError(null)}
                className="text-red-300 hover:text-red-100 transition-colors"
              >
                <span className="text-xl">&times;</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {appState === 'select' && (
        <PatientTypeSelector onSelect={handlePatientTypeSelect} onOpenApiSettings={() => setShowApiModal(true)} />
      )}

      {appState === 'form' && selectedPatientType && (
        <PatientForm
          patientType={selectedPatientType}
          onBack={handleBackToSelect}
          onSubmit={handleFormSubmit}
          isGenerating={isGenerating}
        />
      )}

      {appState === 'results' && results && (
        <ResultsTabs results={results} onNewEvolution={handleNewEvolution} />
      )}

      <ApiKeyModal
        isOpen={showApiModal}
        onSave={handleApiKeySave}
        onClose={() => setShowApiModal(false)}
      />
    </div>
  );
}

export default App;
