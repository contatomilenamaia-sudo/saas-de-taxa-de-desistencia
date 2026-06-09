import { useState, useEffect } from 'react';
import { LiveSessionLog } from '../types';
import { generateLiveLogs } from '../utils/simulation';
import { Radio, Monitor, Smartphone, Check, X, Navigation, RefreshCw } from 'lucide-react';

interface LiveTrackerProps {
  behaviorType: string;
}

export default function LiveTracker({ behaviorType }: LiveTrackerProps) {
  const [logs, setLogs] = useState<LiveSessionLog[]>([]);

  // Initialize logs on load or behavior change
  useEffect(() => {
    setLogs(generateLiveLogs(behaviorType, 7));
  }, [behaviorType]);

  // Handle manual mock transaction generation
  const handleAddNewEvent = () => {
    const singleLog = generateLiveLogs(behaviorType, 1)[0];
    setLogs((prev) => [singleLog, ...prev.slice(0, 9)]); // Cap at 10 items
  };

  return (
    <div className="glass-panel rounded-2xl overflow-hidden" id="live-tracker-card">
      <div className="p-6 border-b border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white/5" id="live-tracker-header">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-450 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
            </span>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Live behavioral observer (Friction Feed)</h3>
          </div>
          <p className="text-xs text-white/40">Atividades de navegação simuladas que estão sendo registradas no momento</p>
        </div>

        <button
          onClick={handleAddNewEvent}
          className="bg-white/5 hover:bg-white/10 text-white border border-white/15 font-semibold text-xs py-2 px-3 rounded-lg flex items-center justify-center gap-1.5 transition-all cursor-pointer"
          id="trigger-live-event-btn"
        >
          <RefreshCw className="w-3.5 h-3.5 text-indigo-400" />
          Gerar Novo Evento Live
        </button>
      </div>

      {/* Events Stream Feed */}
      <div className="divide-y divide-white/5" id="live-events-feed">
        {logs.map((log) => {
          return (
            <div 
              key={log.id} 
              className="p-4 hover:bg-white/5 transition-all flex items-start sm:items-center justify-between gap-4"
              id={`live-log-item-${log.id}`}
            >
              {/* Left Column: Device icon, text description */}
              <div className="flex items-start gap-3 flex-1 min-w-0">
                <div className="p-2 bg-white/10 border border-white/5 rounded-lg shrink-0 mt-0.5 sm:mt-0">
                  {log.device === 'Mobile' ? (
                    <Smartphone className="w-4 h-4 text-indigo-300" />
                  ) : (
                    <Monitor className="w-4 h-4 text-indigo-350" />
                  )}
                </div>
                <div className="min-w-0 space-y-0.5">
                  <p className="text-xs font-medium text-white/90 break-words leading-relaxed">
                    {log.description}
                  </p>
                  <div className="flex flex-wrap items-center gap-1.5 text-[10px] text-white/40 font-mono">
                    <span className="font-bold text-indigo-200 bg-white/10 px-1.5 py-0.5 rounded uppercase leading-none">
                      {log.stepName}
                    </span>
                    <span>•</span>
                    <span>Dispositivo: {log.device}</span>
                    <span>•</span>
                    <span>{log.timestamp}</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Event transaction outcome tag */}
              <div className="shrink-0" id={`outcome-badge-${log.id}`}>
                {log.status === 'converted' && (
                  <span className="flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold text-emerald-300 bg-emerald-500/15 border border-emerald-500/25 leading-none">
                    <Check className="w-3 h-3 text-emerald-400" /> Convertido
                  </span>
                )}
                {log.status === 'dropped' && (
                  <span className="flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold text-rose-300 bg-rose-500/15 border border-rose-500/25 leading-none">
                    <X className="w-3 h-3 text-rose-400" /> Desistência
                  </span>
                )}
                {log.status === 'navigating' && (
                  <span className="flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold text-indigo-300 bg-indigo-500/15 border border-indigo-500/25 leading-none animate-pulse">
                    <Navigation className="w-2.5 h-2.5 text-indigo-400 rotate-45" /> Navegando
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
