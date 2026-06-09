import { FrictionPoint } from '../types';
import { ShieldAlert, CheckCircle2, TrendingUp, HelpCircle, ArrowUpRight } from 'lucide-react';

interface FrictionAuditProps {
  frictionPoints: FrictionPoint[];
}

export default function FrictionAudit({ frictionPoints }: FrictionAuditProps) {
  const formatBRL = (val: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(val);
  };

  const riskBadgeStyles = {
    critical: {
      text: 'Crítico',
      classes: 'text-rose-300 bg-rose-500/15 border-rose-500/25'
    },
    medium: {
      text: 'Médio',
      classes: 'text-amber-300 bg-amber-500/15 border-amber-500/25'
    },
    low: {
      text: 'Baixo',
      classes: 'text-slate-300 bg-white/10 border-white/15'
    }
  };

  // Sum of total economic recovery potential
  const totalImpact = frictionPoints.reduce((acc, point) => acc + point.financialImpact, 0);

  return (
    <div className="space-y-6" id="friction-audit-outer">
      {/* Recovery potential header widget */}
      <div className="glass-panel-heavy rounded-2xl p-6 text-white flex flex-col md:flex-row justify-between items-start md:items-center gap-6 shadow-xl" id="recovery-potential-header">
        <div className="space-y-1">
          <span className="text-[10px] uppercase font-bold text-emerald-400 tracking-widest font-mono">Resgate Econômico</span>
          <h3 className="text-xl font-bold">Oportunidade Recuperável com Otimização de Atrito</h3>
          <p className="text-xs text-slate-300">A soma do impacto das barreiras ativas removíveis indica que seu e-commerce pode resgatar:</p>
        </div>
        <div className="text-left md:text-right" id="recovery-value">
          <div className="text-2xl md:text-3xl font-black text-emerald-400 font-mono tracking-tight shadow-sm">
            {formatBRL(totalImpact)}
          </div>
          <span className="text-[11px] text-slate-400 flex items-center justify-start md:justify-end gap-1 mt-1">
            Faturamento incremental potencial mensal <ArrowUpRight className="w-3.5 h-3.5 text-emerald-400" />
          </span>
        </div>
      </div>

      {/* Identified Points Listing */}
      <div className="space-y-4" id="friction-points-container">
        <div>
          <h3 className="text-base font-bold text-white">Pontos de Atrito Mapeados</h3>
          <p className="text-xs text-white/40">Varredura de comportamento e gargalos de código/integração gerando desmotivação ao pagar</p>
        </div>

        {frictionPoints.length === 0 ? (
          <div className="glass-panel rounded-2xl p-8 text-center" id="empty-friction-state">
            <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto mb-2" />
            <h4 className="font-bold text-white">Parabéns! Nenhum atrito crônico listado</h4>
            <p className="text-xs text-white/45 mt-1">Sua jornada de checkout possui uma navegação ideal de alta adesão.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4" id="friction-cards-list">
            {frictionPoints.map((point) => {
              const badge = riskBadgeStyles[point.risk] || riskBadgeStyles.low;
              
              return (
                <div 
                  key={point.id} 
                  className={`glass-panel rounded-2xl p-6 transition-all hover:bg-white/10 flex flex-col lg:flex-row gap-6 justify-between items-start border-white/10 ${
                    point.risk === 'critical' ? 'border-l-4 border-l-rose-500' : ''
                  }`}
                  id={`friction-card-${point.id}`}
                >
                  <div className="space-y-4 flex-1">
                    {/* Header line containing badge and title */}
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold font-mono border ${badge.classes}`}>
                        {badge.text}
                      </span>
                      <h4 className="text-base font-bold text-white">{point.name}</h4>
                    </div>

                    {/* Description body */}
                    <p className="text-xs text-white/70 leading-relaxed max-w-3xl">
                      {point.description}
                    </p>

                    {/* Suggested Fix Action */}
                    <div className="bg-emerald-500/10 border border-emerald-500/15 rounded-xl p-3.5 flex items-start gap-3 mt-2">
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                      <div>
                        <span className="text-[11px] font-bold text-emerald-300 block uppercase tracking-wider">Ação Recomendada (CRO)</span>
                        <p className="text-xs text-white/80 mt-0.5 leading-relaxed">{point.recommendedFix}</p>
                      </div>
                    </div>
                  </div>

                  {/* Financial leaking widget for this point */}
                  <div className="w-full lg:w-60 p-4 bg-white/5 rounded-xl border border-white/10 flex flex-col justify-between h-full shrink-0" id={`impact-box-${point.id}`}>
                    <div className="space-y-1">
                      <span className="text-[10px] uppercase font-bold text-white/40 tracking-wider flex items-center gap-1">
                        Vazamento Mensal <ShieldAlert className={`w-3.5 h-3.5 ${point.risk === 'critical' ? 'text-rose-450' : 'text-amber-450'}`} />
                      </span>
                      <h5 className={`text-lg font-bold font-mono ${point.risk === 'critical' ? 'text-rose-400' : 'text-amber-400'}`}>
                        {formatBRL(point.financialImpact)}
                      </h5>
                    </div>

                    <div className="border-t border-white/5 mt-3 pt-3 flex justify-between items-center text-[10px] text-white/40 font-mono">
                      <span>Visitante afetados:</span>
                      <span className="font-bold text-white">
                        ~{point.affectedUsersCount.toLocaleString('pt-BR')} / mês
                      </span>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Basic guidelines on CTR and dropping indicators */}
      <div className="glass-panel rounded-2xl p-5 grid grid-cols-1 md:grid-cols-3 gap-6 border-white/5" id="friction-educational-footer">
        <div className="space-y-1">
          <div className="flex items-center gap-1.5 text-white/90">
            <span className="w-2 h-2 rounded-full bg-rose-500" />
            <h4 className="text-xs font-bold uppercase tracking-wider">Atrito Cognitivo</h4>
          </div>
          <p className="text-[11px] text-white/50 leading-relaxed">
            Representa fadiga mental, desconfiança ou desmotivação ao deparar-se com formulários excessivos, falta de credibilidade visual ou informações escondidas.
          </p>
        </div>

        <div className="space-y-1">
          <div className="flex items-center gap-1.5 text-white/90">
            <span className="w-2 h-2 rounded-full bg-amber-500" />
            <h4 className="text-xs font-bold uppercase tracking-wider">Atrito de Interface</h4>
          </div>
          <p className="text-[11px] text-white/50 leading-relaxed">
            Dificuldades de layout que geram má interatividade: botões de compra muito pequenos, erros de preenchimento, menus confusos ou falta de responsividade em celulares.
          </p>
        </div>

        <div className="space-y-1">
          <div className="flex items-center gap-1.5 text-white/90">
            <span className="w-2 h-2 rounded-full bg-indigo-400" />
            <h4 className="text-xs font-bold uppercase tracking-wider">Atrito Tecnológico</h4>
          </div>
          <p className="text-[11px] text-white/50 leading-relaxed">
            Bugs, timeouts, servidores lentos, carregamento demorado e erros de validação silenciosos que barram a conclusão da compra no servidor.
          </p>
        </div>
      </div>
    </div>
  );
}
