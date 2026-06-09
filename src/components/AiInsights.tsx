import { useState } from 'react';
import { FunnelStep, FrictionPoint, SimulatorSettings } from '../types';
import Markdown from 'react-markdown';
import { Sparkles, Loader2, Brain, AlertCircle, Play, FileText, CheckCircle2 } from 'lucide-react';

interface AiInsightsProps {
  funnelSteps: FunnelStep[];
  frictionPoints: FrictionPoint[];
  settings: SimulatorSettings;
}

export default function AiInsights({ funnelSteps, frictionPoints, settings }: AiInsightsProps) {
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const triggerAudit = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          funnelSteps,
          frictionPoints,
          settings,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Não foi possível processar a auditoria no momento.');
      }

      setReport(data.insights);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Erro de conexão com a API do servidor.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6" id="ai-insights-container">
      {/* Introduction Banner with CTA Button */}
      <div className="glass-panel rounded-2xl p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 shadow-xl" id="ai-insights-header">
        <div className="space-y-1.5 flex-1">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-white/10 text-indigo-300 rounded-lg border border-white/10">
              <Brain className="w-5 h-5" />
            </div>
            <span className="text-[10px] uppercase font-bold text-white/50 tracking-wider font-mono">Motor de IA Preditivo</span>
          </div>
          <h3 className="text-lg font-bold text-white">Auditoria IA de Conversão & UX (Gemini)</h3>
          <p className="text-xs text-white/60 leading-relaxed">
            Envie sua simulação de tráfego, funis e mapa de atritos para o assistente de IA gerar um diagnóstico completo e estimativas de aumento de receita mensal.
          </p>
        </div>
        <button
          onClick={triggerAudit}
          disabled={loading}
          className="bg-indigo-500 hover:bg-indigo-400 disabled:bg-white/20 disabled:text-white/40 text-white font-bold text-sm py-3 px-6 rounded-xl flex items-center gap-2 transition-all shadow-[0_4px_20px_rgba(99,102,241,0.35)] hover:shadow-[0_4px_30px_rgba(99,102,241,0.5)] shrink-0 cursor-pointer"
          id="trigger-ai-audit-btn"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin text-white" />
              Analisando com IA...
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4 fill-current text-white" />
              Solicitar Auditoria de Fricção
            </>
          )}
        </button>
      </div>

      {/* Error state presentation */}
      {error && (
        <div className="bg-rose-500/10 border border-rose-500/20 rounded-xl p-5 text-rose-200/90 flex gap-3 text-xs" id="ai-error-box">
          <AlertCircle className="w-5 h-5 text-rose-450 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h4 className="font-bold text-rose-300">Erro na Conexão com o Gemini</h4>
            <p className="leading-relaxed">{error}</p>
            <p className="text-[10px] text-rose-400 mt-2 font-mono">
              Nota: Se você está rodando localmente de primeira, garanta que a chave <span className="font-bold underline text-rose-300">GEMINI_API_KEY</span> 
              esteja definida no seu painel de Secrets ou arquivo .env local.
            </p>
          </div>
        </div>
      )}

      {/* Loading state visual indicator */}
      {loading && (
        <div className="glass-panel rounded-2xl p-12 text-center space-y-4 shadow-xl" id="ai-loading-box">
          <div className="relative w-16 h-16 mx-auto flex items-center justify-center">
            {/* Pulsing visual circles */}
            <div className="absolute inset-0 bg-white/5 rounded-full animate-ping" />
            <Brain className="w-8 h-8 text-indigo-400 animate-pulse" />
          </div>
          <div className="space-y-1 max-w-md mx-auto">
            <h4 className="font-bold text-white text-sm">O modelo está sintetizando dados de descontinuidade...</h4>
            <p className="text-xs text-white/40 leading-relaxed">
              Isso leva de 2 a 5 segundos. Estamos aplicando análises psicológicas de funis do consumidor, calculando o ROI da otimização e gerando recomendações em tempo real.
            </p>
          </div>
        </div>
      )}

      {/* Initial state (no report and no loading) */}
      {!report && !loading && !error && (
        <div className="glass-panel border-dashed border-white/20 rounded-2xl p-12 text-center" id="ai-initial-box">
          <FileText className="w-10 h-10 text-white/25 mx-auto mb-2.5" />
          <h4 className="font-bold text-white text-sm">Pronto para gerar a auditoria inteligente</h4>
          <p className="text-xs text-white/40 max-w-sm mx-auto mt-1 leading-relaxed">
            Clique no botão acima para iniciar a chamada assíncrona ao Gemini. Ele analisará as taxas de desistência e gerará o relatório de CRO customizado.
          </p>
        </div>
      )}

      {/* Processed Report Display (Rich Markdown) */}
      {report && !loading && (
        <div className="glass-panel rounded-2xl shadow-xl overflow-hidden" id="ai-rendered-report">
          {/* Audit report meta-header bar */}
          <div className="bg-white/5 px-6 py-4 border-b border-white/10 flex items-center justify-between" id="report-meta">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-bold text-white uppercase tracking-wider">Auditoria Gerada com Sucesso</span>
            </div>
            <span className="text-[10px] text-white/50 font-mono bg-white/10 px-2 py-0.5 rounded border border-white/10 uppercase">
              Gemini 3.5 Flash
            </span>
          </div>

          <div className="p-6 md:p-8" id="report-body">
            {/* Custom high-contrast typographic rendering for user-friendly reading */}
            <div className="prose max-w-none text-xs md:text-sm text-white/90 leading-relaxed space-y-4 markdown-body">
              <Markdown>{report}</Markdown>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
