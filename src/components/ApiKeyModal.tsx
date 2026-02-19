import { useState } from 'react';
import { X, Key, AlertCircle } from 'lucide-react';
import { AIProvider } from '../services/ai.service';

interface ApiKeyModalProps {
  isOpen: boolean;
  onSave: (provider: AIProvider, apiKey: string) => void;
  onClose: () => void;
}

export default function ApiKeyModal({ isOpen, onSave, onClose }: ApiKeyModalProps) {
  const [provider, setProvider] = useState<AIProvider>('claude');
  const [apiKey, setApiKey] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!apiKey.trim()) {
      setError('Por favor, insira uma chave de API válida');
      return;
    }

    if (provider === 'claude' && !apiKey.startsWith('sk-ant-')) {
      setError('Chave do Claude inválida. Deve começar com "sk-ant-"');
      return;
    }

    if (provider === 'openai' && !apiKey.startsWith('sk-')) {
      setError('Chave do OpenAI inválida. Deve começar com "sk-"');
      return;
    }

    onSave(provider, apiKey);
    setApiKey('');
    setError('');
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-slate-800 rounded-2xl border border-slate-700 max-w-md w-full shadow-2xl">
        <div className="flex items-center justify-between p-6 border-b border-slate-700">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-teal-500/20 rounded-lg">
              <Key className="w-6 h-6 text-teal-400" />
            </div>
            <h2 className="text-xl font-semibold text-slate-100">
              Configurar API de IA
            </h2>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-3">
              Provedor de IA
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setProvider('claude')}
                className={`px-4 py-3 rounded-lg border transition-all ${
                  provider === 'claude'
                    ? 'bg-teal-500/20 border-teal-500 text-teal-300'
                    : 'bg-slate-900/50 border-slate-600 text-slate-400 hover:border-slate-500'
                }`}
              >
                <div className="font-semibold">Claude</div>
                <div className="text-xs mt-1">Anthropic</div>
              </button>
              <button
                type="button"
                onClick={() => setProvider('openai')}
                className={`px-4 py-3 rounded-lg border transition-all ${
                  provider === 'openai'
                    ? 'bg-teal-500/20 border-teal-500 text-teal-300'
                    : 'bg-slate-900/50 border-slate-600 text-slate-400 hover:border-slate-500'
                }`}
              >
                <div className="font-semibold">OpenAI</div>
                <div className="text-xs mt-1">GPT-4</div>
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Chave de API
            </label>
            <input
              type="password"
              value={apiKey}
              onChange={(e) => {
                setApiKey(e.target.value);
                setError('');
              }}
              placeholder={
                provider === 'claude'
                  ? 'sk-ant-...'
                  : 'sk-...'
              }
              className="w-full px-4 py-2.5 bg-slate-900/50 border border-slate-600 rounded-lg text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
            />
            {error && (
              <div className="mt-2 flex items-start gap-2 text-red-400 text-sm">
                <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                {error}
              </div>
            )}
          </div>

          <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700">
            <p className="text-sm text-slate-400 leading-relaxed">
              Sua chave de API é armazenada apenas na sessão do navegador e nunca é
              enviada para nossos servidores. Ela é usada exclusivamente para
              comunicação direta com o provedor de IA selecionado.
            </p>
            <div className="mt-3 space-y-1">
              <a
                href="https://console.anthropic.com/settings/keys"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-teal-400 hover:text-teal-300 underline block"
              >
                Obter chave do Claude (Anthropic)
              </a>
              <a
                href="https://platform.openai.com/api-keys"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-teal-400 hover:text-teal-300 underline block"
              >
                Obter chave do OpenAI
              </a>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2.5 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-lg transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2.5 bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white font-semibold rounded-lg transition-all"
            >
              Salvar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
