import { User, Baby, Users, Heart, Brain, Activity, Stethoscope, Settings } from 'lucide-react';
import { PatientType } from '../types/patient';

interface PatientTypeCardProps {
  type: PatientType;
  icon: React.ReactNode;
  title: string;
  description: string;
  onClick: () => void;
}

function PatientTypeCard({ icon, title, description, onClick }: PatientTypeCardProps) {
  return (
    <button
      onClick={onClick}
      className="group relative bg-gradient-to-br from-slate-800 to-slate-900 hover:from-teal-900 hover:to-slate-900 rounded-2xl p-6 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-teal-500/20 border border-slate-700 hover:border-teal-500"
    >
      <div className="flex flex-col items-center text-center space-y-4">
        <div className="p-4 bg-slate-700/50 group-hover:bg-teal-500/20 rounded-xl transition-colors duration-300">
          {icon}
        </div>
        <div>
          <h3 className="text-lg font-semibold text-slate-100 mb-2">{title}</h3>
          <p className="text-sm text-slate-400 group-hover:text-slate-300 transition-colors">
            {description}
          </p>
        </div>
      </div>
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-teal-500/0 to-cyan-500/0 group-hover:from-teal-500/10 group-hover:to-cyan-500/10 transition-all duration-300" />
    </button>
  );
}

interface PatientTypeSelectorProps {
  onSelect: (type: PatientType) => void;
  onOpenApiSettings: () => void;
}

export default function PatientTypeSelector({ onSelect, onOpenApiSettings }: PatientTypeSelectorProps) {
  const patientTypes = [
    {
      type: 'adult' as PatientType,
      icon: <User className="w-10 h-10 text-teal-400" />,
      title: 'Adulto Geral',
      description: 'Pacientes adultos em enfermarias gerais',
    },
    {
      type: 'pediatric' as PatientType,
      icon: <Baby className="w-10 h-10 text-teal-400" />,
      title: 'Criança / Pediátrico',
      description: 'Pacientes pediátricos e desenvolvimento infantil',
    },
    {
      type: 'geriatric' as PatientType,
      icon: <Users className="w-10 h-10 text-teal-400" />,
      title: 'Idoso / Geriátrico',
      description: 'Pacientes idosos com avaliação geriátrica',
    },
    {
      type: 'obstetric' as PatientType,
      icon: <Heart className="w-10 h-10 text-teal-400" />,
      title: 'Mulher / Obstetrícia',
      description: 'Gestantes e puérperas',
    },
    {
      type: 'mental' as PatientType,
      icon: <Brain className="w-10 h-10 text-teal-400" />,
      title: 'Saúde Mental',
      description: 'Pacientes em tratamento psiquiátrico',
    },
    {
      type: 'icu' as PatientType,
      icon: <Activity className="w-10 h-10 text-teal-400" />,
      title: 'UTI / Crítico',
      description: 'Pacientes críticos em terapia intensiva',
    },
    {
      type: 'neonatal' as PatientType,
      icon: <Stethoscope className="w-10 h-10 text-teal-400" />,
      title: 'Neonatal',
      description: 'Recém-nascidos e prematuros',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-start mb-8">
          <div />
          <button
            onClick={onOpenApiSettings}
            className="flex items-center gap-2 px-4 py-2.5 bg-teal-500/10 hover:bg-teal-500/20 border border-teal-500/30 hover:border-teal-500/50 text-teal-300 rounded-lg transition-all"
          >
            <Settings className="w-5 h-5" />
            Configurar API
          </button>
        </div>

        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-100 mb-4">
            Evoluções de Enfermagem com IA
          </h1>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Sistema inteligente para geração de evoluções clínicas e aplicação de taxonomias
            NANDA-I, NIC e NOC com fins didáticos e assistenciais
          </p>
        </div>

        <div className="mb-8 text-center">
          <h2 className="text-2xl font-semibold text-slate-200 mb-2">
            Selecione o Tipo de Paciente
          </h2>
          <p className="text-slate-400">
            Escolha o perfil clínico para iniciar a evolução
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {patientTypes.map((pt) => (
            <PatientTypeCard
              key={pt.type}
              type={pt.type}
              icon={pt.icon}
              title={pt.title}
              description={pt.description}
              onClick={() => onSelect(pt.type)}
            />
          ))}
        </div>

        <div className="mt-12 text-center text-sm text-slate-500">
          <p>
            Ferramenta didática para estudantes e profissionais de enfermagem
          </p>
          <p className="mt-1">
            Nenhum dado é armazenado - tudo funciona localmente na sua sessão
          </p>
        </div>
      </div>
    </div>
  );
}
