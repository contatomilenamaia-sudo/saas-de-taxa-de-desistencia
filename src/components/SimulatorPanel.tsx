import { useState } from 'react';
import { SimulatorSettings } from '../types';
import { Play, Info, Settings, Sparkles } from 'lucide-react';

interface SimulatorPanelProps {
  settings: SimulatorSettings;
  onRunSimulation: (newSettings: SimulatorSettings) => void;
}

export default function SimulatorPanel({ settings, onRunSimulation }: SimulatorPanelProps) {
  const [trafficVolume, setTrafficVolume] = useState(settings.trafficVolume);
  const [behaviorType, setBehaviorType] = useState(settings.behaviorType);
  const [averageTicket, setAverageTicket] = useState(settings.averageTicket);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onRunSimulation({
      trafficVolume,
      behaviorType,
      averageTicket,
    });
  };

  const behaviors = [
    {
      value: 'balanced',
      label: '🚀 Comportamento Clássico (Equilibrado)',
      desc: 'Navegação de e-commerce saudável com taxas de conversão entre 2% e 3.5%. Pequenos atritos comuns no checkout.',
    },
    {
      value: 'high_shipping_cart',
      label: '💸 Hipersensibilidade a Frete e Prazo',
      desc: 'Simula comportamento onde clientes colocam itens no carrinho, mas abandonam em massa ao visualizarem custos ou prazos de entrega abusivos.',
    },
    {
      value: 'form_validation_issues',
      label: '⚠️ Atrito e Bugs de Validação Cadastral',
      desc: 'Simula formulários de login/cadastro desgastantes. Campanhas de pagamento com erros de processamento crípticos no cartão de crédito.',
    },
    {
      value: 'slow_performance',
      label: '🐢 Lentidão Crítica de Infraestrutura (LCP)',
      desc: 'Atrito de paciência do usuário. Servidor sob estresse, imagens pesadas na home e carregamentos acima de 5 segundos gerando rebote (bounce).',
    },
    {
      value: 'mobile_friction',
      label: '📱 Experiência Mobile Quebrada',
      desc: 'Ativa dificuldades de clique em dispositivos celulares (CTAs abaixo da dobra, formulários sem preenchimento inteligente ou teclados errados).',
    },
  ];

  const formatBRL = (val: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(val);
  };

  return (
    <div className="glass-panel rounded-2xl overflow-hidden" id="simulator-panel-outer">
      <div className="bg-white/5 px-6 py-4 flex items-center justify-between border-b border-white/5" id="simulator-header">
        <div className="flex items-center gap-2">
          <Settings className="w-5 h-5 text-indigo-400" />
          <h3 className="text-white font-bold text-sm">Simulador de Tráfego e Psicologia de Compra</h3>
        </div>
        <span className="text-[11px] bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 px-2 py-0.5 rounded-full font-mono uppercase">
          SaaS Frosted Glass
        </span>
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-6" id="simulator-form">
        {/* Metric Sliders */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="simulator-inputs-grid">
          {/* Traffic Volume Input */}
          <div className="space-y-2" id="traffic-input-group">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-white/60 uppercase tracking-wider">
                Volume de Tráfego Mensal (Visitas)
              </label>
              <span className="text-sm font-semibold text-white font-mono bg-white/5 px-2 py-1 rounded border border-white/10">
                {trafficVolume.toLocaleString('pt-BR')}
              </span>
            </div>
            <input
              type="range"
              min="50000"
              max="5000000"
              step="50000"
              value={trafficVolume}
              onChange={(e) => setTrafficVolume(Number(e.target.value))}
              className="w-full h-1.5 bg-white/15 rounded-lg appearance-none cursor-pointer accent-indigo-400"
            />
            <div className="flex justify-between text-[10px] text-white/40 font-mono">
              <span>50k (Médio)</span>
              <span>2.5M (Massa)</span>
              <span>5M (Grande Varejo)</span>
            </div>
          </div>

          {/* Average Ticket Size Input */}
          <div className="space-y-2" id="ticket-input-group">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-white/60 uppercase tracking-wider">
                Ticket Médio Geral (Valor do Carrinho)
              </label>
              <span className="text-sm font-semibold text-white font-mono bg-white/5 px-2 py-1 rounded border border-white/10">
                {formatBRL(averageTicket)}
              </span>
            </div>
            <input
              type="range"
              min="30"
              max="1500"
              step="10"
              value={averageTicket}
              onChange={(e) => setAverageTicket(Number(e.target.value))}
              className="w-full h-1.5 bg-white/15 rounded-lg appearance-none cursor-pointer accent-indigo-400"
            />
            <div className="flex justify-between text-[10px] text-white/40 font-mono">
              <span>R$ 30 (Acessórios)</span>
              <span>R$ 750 (Luxo)</span>
              <span>R$ 1.500 (Eletro)</span>
            </div>
          </div>
        </div>

        {/* Behavior Scenario Selection */}
        <div className="space-y-3" id="behavior-input-group">
          <label className="text-xs font-bold text-white/60 uppercase tracking-wider">
            Cenário e Padrão Comportamental do Usuário
          </label>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-3" id="behavior-cards-grid">
            {behaviors.map((scen) => (
              <button
                key={scen.value}
                type="button"
                onClick={() => setBehaviorType(scen.value as any)}
                className={`text-left p-4 rounded-xl border transition-all text-xs flex flex-col justify-between h-full cursor-pointer ${
                  behaviorType === scen.value
                    ? 'border-indigo-400 bg-white/15 text-white shadow-[0_0_15px_rgba(99,102,241,0.25)]'
                    : 'border-white/5 bg-white/5 text-white/60 hover:border-white/20 hover:bg-white/10 hover:text-white'
                }`}
                id={`behavior-selector-btn-${scen.value}`}
              >
                <div>
                  <h4 className="font-bold text-sm leading-tight mb-1">{scen.label}</h4>
                  <p className={`leading-relaxed ${behaviorType === scen.value ? 'text-white/85' : 'text-white/40'}`}>
                    {scen.desc}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Highlight Note */}
        <div className="bg-indigo-500/10 border border-indigo-500/20 rounded-xl p-4 flex gap-3 text-indigo-200 text-xs" id="simulation-info-strip">
          <Info className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            Ao clicar no botão de rodar simulação abaixo, a plataforma executará algoritmos matemáticos para dispersar o 
            tráfego configurado, simular pontos de atrito complexos e gerar novos relatórios analíticos, que podem ser analisados pela IA na aba **Auditoria Inteligente (Gemini)**.
          </p>
        </div>

        {/* Action Button */}
        <button
          type="submit"
          className="w-full bg-indigo-500 hover:bg-indigo-450 active:translate-y-px text-white font-bold text-sm py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-[0_4px_20px_rgba(99,102,241,0.35)] hover:shadow-[0_4px_30px_rgba(99,102,241,0.5)] cursor-pointer"
          id="simulation-submit-btn"
        >
          <Play className="w-4 h-4 fill-current text-white" />
          Processar Simulação de Conversão
        </button>
      </form>
    </div>
  );
}
