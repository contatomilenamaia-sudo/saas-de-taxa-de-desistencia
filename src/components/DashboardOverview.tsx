import { FunnelStep } from '../types';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { TrendingDown, Users, Coins, Percent, Clock, AlertCircle } from 'lucide-react';

interface DashboardOverviewProps {
  funnelSteps: FunnelStep[];
  lostRevenue: number;
  conversionRate: number;
  trafficVolume: number;
}

export default function DashboardOverview({
  funnelSteps,
  lostRevenue,
  conversionRate,
  trafficVolume,
}: DashboardOverviewProps) {
  // Overall drop-off rate calculation (complement of conversion rate)
  const dropoffRate = 100 - conversionRate;

  // Chart data formatting
  const chartData = funnelSteps.map((step) => ({
    name: step.name.split(' (')[0], // strip long detail
    'Tráfego Ativo': step.visitorCount,
    'Desistiram': step.dropoffCount,
    'Fricção %': step.frictionScore * 10,
  }));

  // Find the step with highest dropoff rate
  const criticalStep = [...funnelSteps]
    .filter((s) => s.id !== '7_success')
    .reduce((prev, current) => (current.dropoffRate > prev.dropoffRate ? current : prev), funnelSteps[0]);

  // Format currency
  const formatBRL = (val: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(val);
  };

  return (
    <div className="space-y-6" id="dashboard-overview-container">
      {/* Executive Summary Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4" id="metrics-summary-grid">
        {/* Card 1: Taxa de Conversão */}
        <div className="glass-panel p-5 rounded-2xl flex items-start gap-4" id="metric-card-conversion">
          <div className="p-3 bg-emerald-500/15 text-emerald-400 rounded-xl border border-emerald-500/20">
            <Percent className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-semibold text-white/50 uppercase tracking-wider">Conversão Global</p>
            <h3 className="text-2xl font-bold text-white mt-1">{conversionRate.toFixed(2)}%</h3>
            <span className="text-xs font-medium text-emerald-400 flex items-center gap-1 mt-1">
              Saúde do Funil
            </span>
          </div>
        </div>

        {/* Card 2: Taxa de Desistência Geral */}
        <div className="glass-panel p-5 rounded-2xl flex items-start gap-4" id="metric-card-dropoff">
          <div className="p-3 bg-rose-500/15 text-rose-400 rounded-xl border border-rose-500/20">
            <TrendingDown className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-semibold text-white/50 uppercase tracking-wider">Desistência Acumulada</p>
            <h3 className="text-2xl font-bold text-white mt-1">{dropoffRate.toFixed(2)}%</h3>
            <p className="text-xs font-medium text-white/40 mt-1">Visitantes perdidos</p>
          </div>
        </div>

        {/* Card 3: Receita Mensal Perdida */}
        <div className="glass-panel p-5 rounded-2xl flex items-start gap-4" id="metric-card-revenue">
          <div className="p-3 bg-amber-500/15 text-amber-400 rounded-xl border border-amber-500/20">
            <Coins className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-semibold text-white/50 uppercase tracking-wider">Fuga de Receita Estimado</p>
            <h3 className="text-xl font-bold text-rose-400 mt-1 font-mono">{formatBRL(lostRevenue)}</h3>
            <p className="text-xs font-medium text-white/40 mt-1">Mensal se otimizado para ideal</p>
          </div>
        </div>

        {/* Card 4: Volume Mensal */}
        <div className="glass-panel p-5 rounded-2xl flex items-start gap-4" id="metric-card-volume">
          <div className="p-3 bg-indigo-500/15 text-indigo-300 rounded-xl border border-indigo-500/20">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-semibold text-white/50 uppercase tracking-wider">Tráfego Mensal</p>
            <h3 className="text-2xl font-bold text-white mt-1">{trafficVolume.toLocaleString('pt-BR')}</h3>
            <p className="text-xs font-medium text-white/40 mt-1">Visitas simuladas</p>
          </div>
        </div>
      </div>

      {/* Warning highlight explaining the critical funnel node */}
      <div className="bg-amber-500/10 border border-amber-500/20 rounded-2xl p-5 flex gap-4 text-amber-200/90 shadow-md" id="critical-alert-banner">
        <AlertCircle className="w-6 h-6 text-amber-400 shrink-0 mt-0.5" />
        <div>
          <h4 className="font-bold text-sm text-amber-300">Alerta de Ponto Crítico Identificado via Predição de Navegação</h4>
          <p className="text-xs mt-1.5 leading-relaxed">
            Seu principal vazamento de conversão ocorre atualmente na etapa de <span className="font-bold underline text-amber-400">{criticalStep.name}</span>, 
            onde <span className="font-bold text-white">{criticalStep.dropoffRate}%</span> dos usuários que chegam acabam desistindo antes de completar a ação. 
            Motivo detectado: <span className="italic text-white/80">"{criticalStep.primaryReason}"</span>
          </p>
        </div>
      </div>

      {/* Interactive Visual Funnel Progression Flow */}
      <div className="glass-panel p-6 rounded-2xl space-y-6" id="visual-funnel-card">
        <div>
          <h3 className="text-base font-bold text-white">Progressão Visual do Funil de Conversão</h3>
          <p className="text-xs text-white/40">Fluxo linear de tráfego, desistências e pontuação de atrito cognitivo em cada etapa</p>
        </div>

        {/* Custom Visual Funnel Progress Bars */}
        <div className="space-y-4" id="funnel-progression-bars">
          {funnelSteps.map((step, index) => {
            const isLast = index === funnelSteps.length - 1;
            const percentageOfTotal = (step.visitorCount / trafficVolume) * 100;
            
            return (
              <div key={step.id} className="relative group" id={`funnel-bar-step-${step.id}`}>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 rounded-xl hover:bg-white/5 border border-transparent hover:border-white/10 transition-all duration-200">
                  
                  {/* Step Title & Position */}
                  <div className="w-full md:w-64 shrink-0 flex items-center gap-3">
                    <span className="w-7 h-7 bg-white/10 text-white border border-white/15 rounded-full flex items-center justify-center font-mono text-xs font-bold leading-none">
                      {index + 1}
                    </span>
                    <div>
                      <h4 className="text-sm font-bold text-white">{step.name}</h4>
                      <div className="flex gap-2 mt-1">
                        <span className="text-xs font-mono text-white/40 flex items-center gap-1">
                          <Users className="w-3 h-3" /> {step.visitorCount.toLocaleString('pt-BR')}
                        </span>
                        {step.averageTime > 0 && (
                          <span className="text-xs text-white/40 flex items-center gap-0.5">
                            <Clock className="w-3 h-3" /> {step.averageTime}s méd.
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Horizontal Bar Graphic */}
                  <div className="flex-1 space-y-1">
                    <div className="w-full bg-white/5 h-3 rounded-full overflow-hidden flex border border-white/5">
                      {/* Active green/blue bar representing continuing visitors */}
                      <div 
                        className={`h-full rounded-full ${
                          step.id === '7_success' 
                            ? 'bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.5)]' 
                            : 'bg-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.5)]'
                        }`}
                        style={{ width: `${percentageOfTotal}%` }}
                      />
                    </div>
                    {/* Footprint annotations */}
                    <div className="flex items-center justify-between text-[11px] text-white/40">
                      <span>{percentageOfTotal.toFixed(1)}% do tráfego total</span>
                      {!isLast && (
                        <span className="text-rose-400 font-bold">
                          Desistência: {step.dropoffRate}% (-{step.dropoffCount.toLocaleString('pt-BR')} clientes)
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Friction cognitivo metrics indicator */}
                  {!isLast && (
                    <div className="w-28 shrink-0 flex flex-col items-start md:items-end text-left md:text-right">
                      <span className="text-xs text-white/40 uppercase tracking-widest leading-none">Atrito</span>
                      <div className="flex items-center gap-1.5 mt-1">
                        <span className={`text-sm font-bold px-2 py-0.5 rounded ${
                          step.frictionScore >= 7
                            ? 'text-rose-300 bg-rose-500/15 border border-rose-500/20'
                            : step.frictionScore >= 4
                            ? 'text-amber-300 bg-amber-500/15 border border-amber-500/20'
                            : 'text-white/80 bg-white/5 border border-white/10'
                        }`}>
                          {step.frictionScore} / 10
                        </span>
                      </div>
                    </div>
                  )}

                  {isLast && (
                    <div className="w-28 shrink-0 flex flex-col items-start md:items-end text-left md:text-right">
                      <span className="text-xs text-emerald-400 uppercase tracking-widest font-semibold">Concluído</span>
                      <span className="text-sm font-extrabold text-emerald-300 mt-1 bg-emerald-500/15 px-2 py-0.5 rounded border border-emerald-500/20">
                        {step.visitorCount.toLocaleString('pt-BR')} convertidos
                      </span>
                    </div>
                  )}

                </div>

                {/* Vertical Visual Line connector representing user drain towards next step */}
                {!isLast && (
                  <div className="hidden md:block absolute left-[18px] top-full h-4 w-0.5 bg-white/10 z-10" />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Grid: Extended analytical details using Recharts Area Map */}
      <div className="glass-panel p-6 rounded-2xl" id="analytical-recharts-chart-card">
        <div className="mb-4">
          <h3 className="text-base font-bold text-white">Análise Sequencial de Tráfego vs Fricção</h3>
          <p className="text-xs text-white/40">Visão geral do volume absoluto de reentradas por etapa e a correlação com a barreira de atrito comportamental</p>
        </div>
        <div className="h-72" id="recharts-funnel-area-wrapper">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorTraffic" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#818cf8" stopOpacity={0.25}/>
                  <stop offset="95%" stopColor="#818cf8" stopOpacity={0.01}/>
                </linearGradient>
                <linearGradient id="colorFriction" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.25}/>
                  <stop offset="95%" stopColor="#f43f5e" stopOpacity={0.01}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ffffff" strokeOpacity={0.05} />
              <XAxis dataKey="name" stroke="#94a3b8" strokeOpacity={0.4} fontSize={11} tickLine={false} />
              <YAxis stroke="#94a3b8" strokeOpacity={0.4} fontSize={11} tickLine={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.9)', borderColor: 'rgba(255, 255, 255, 0.15)', borderRadius: '12px' }}
                labelStyle={{ fontWeight: 'bold', color: '#ffffff', fontSize: '12px' }}
                itemStyle={{ fontSize: '11px', padding: '1px 0', color: '#cbd5e1' }}
              />
              <Area type="monotone" dataKey="Tráfego Ativo" stroke="#818cf8" strokeWidth={2} fillOpacity={1} fill="url(#colorTraffic)" />
              <Area type="monotone" dataKey="Fricção %" stroke="#f43f5e" strokeWidth={1.5} fillOpacity={1} fill="url(#colorFriction)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
