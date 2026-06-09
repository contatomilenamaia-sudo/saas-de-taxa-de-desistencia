/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { runSimulation } from './utils/simulation';
import { SimulatorSettings, FunnelStep, FrictionPoint, SiteConfig } from './types';
import DashboardOverview from './components/DashboardOverview';
import SimulatorPanel from './components/SimulatorPanel';
import FrictionAudit from './components/FrictionAudit';
import AiInsights from './components/AiInsights';
import LiveTracker from './components/LiveTracker';
import ConnectSite from './components/ConnectSite';
import LoginArea from './components/LoginArea';
import { motion, AnimatePresence } from 'motion/react';
import { LayoutDashboard, AlertTriangle, Sparkles, Activity, Target, Globe, LogOut, Code, Play } from 'lucide-react';

export default function App() {
  const [currentCompany, setCurrentCompany] = useState<SiteConfig | null>(null);
  const [isAnalyzed, setIsAnalyzed] = useState(false);

  // 1. Initial State Definitions for our SaaS Simulator
  const [settings, setSettings] = useState<SimulatorSettings>({
    trafficVolume: 1200000, // starting with 1.2M monthly visitors as default
    averageTicket: 180, // R$ 180 average basket value
    behaviorType: 'balanced'
  });

  const [siteConfig, setSiteConfig] = useState<SiteConfig>({
    storeName: '',
    storeUrl: '',
    platform: 'shopify',
    status: 'pending'
  });

  const [activeTab, setActiveTab] = useState<'overview' | 'friction' | 'ai' | 'live' | 'site'>('overview');

  // Calculated analytics deliverables
  const [funnelSteps, setFunnelSteps] = useState<FunnelStep[]>([]);
  const [frictionPoints, setFrictionPoints] = useState<FrictionPoint[]>([]);
  const [lostRevenue, setLostRevenue] = useState(0);
  const [conversionRate, setConversionRate] = useState(0);

  // 2. Perform state calculation based on simulator settings
  const handleCalculateData = (newSettings: SimulatorSettings) => {
    setSettings(newSettings);
    const result = runSimulation(newSettings);
    setFunnelSteps(result.funnelSteps);
    setFrictionPoints(result.frictionPoints);
    setLostRevenue(result.lostRevenue);
    setConversionRate(result.conversionRate);
    setIsAnalyzed(true);
  };

  // When user logs in
  const handleLogin = (company: SiteConfig) => {
    setCurrentCompany(company);
    setSiteConfig(company);
    
    // Auto-update settings volume based on company for starting point
    let customTraffic = 1200000;
    let customTicket = 180;
    if (company.storeName.includes('Renner')) {
      customTraffic = 2500000;
      customTicket = 190;
    } else if (company.storeName.includes('Reserva')) {
      customTraffic = 850000;
      customTicket = 320;
    } else if (company.storeName.includes('Natura')) {
      customTraffic = 4200000;
      customTicket = 150;
    } else if (company.storeName.includes('Inbound')) {
      customTraffic = 180000;
      customTicket = 120;
    } else {
      customTraffic = 500000;
      customTicket = 200;
    }

    setSettings({
      trafficVolume: customTraffic,
      averageTicket: customTicket,
      behaviorType: 'balanced'
    });

    // Zero out data upon login
    setFunnelSteps([]);
    setFrictionPoints([]);
    setLostRevenue(0);
    setConversionRate(0);
    setIsAnalyzed(false);
  };

  const handleLogout = () => {
    setCurrentCompany(null);
    setIsAnalyzed(false);
    setFunnelSteps([]);
    setFrictionPoints([]);
    setLostRevenue(0);
    setConversionRate(0);
  };

  if (!currentCompany) {
    return <LoginArea onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen radial-cosmos-bg font-sans text-white" id="saas-app-root">
      {/* 3. Global Top Bar Navigation & Workspace Header */}
      <header className="glass-panel-heavy sticky top-0 z-40 bg-slate-950/40 border-b border-white/10" id="saas-global-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between" id="header-wrapper">
          
          {/* Logo Brand Title */}
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center font-bold text-white text-lg leading-none shadow-[0_0_15px_rgba(99,102,241,0.4)]">
              D
            </span>
            <div>
              <h1 className="text-base font-black tracking-tight leading-none text-white">
                Drop<span className="text-indigo-400 font-extrabold animate-pulse">Off</span>
              </h1>
              <span className="text-[10px] font-mono font-medium text-white/40 leading-none">
                Behavior & CRO Platform
              </span>
            </div>
          </div>

          {/* User Session Metadata Indicator */}
          <div className="flex items-center gap-4 text-xs" id="user-metadata-details">
            <div className="hidden sm:flex flex-col items-end leading-tight text-white/45">
              <span className="font-bold text-white">
                {siteConfig.storeName || 'Minha Loja Virtual'}
              </span>
              <span>
                {siteConfig.storeUrl.replace(/^https?:\/\//i, '') || 'minhaloja.com'}
              </span>
            </div>
            <div className="w-px h-8 bg-white/10 hidden sm:block" />
            <div className="flex items-center gap-1.5 bg-white/5 px-3 py-1.5 rounded-full border border-white/15 text-emerald-450 font-semibold" id="tracker-node-pill">
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
              <span className="font-mono text-[10px] uppercase font-bold tracking-wider">
                {isAnalyzed ? (siteConfig.status === 'connected' ? 'Monitorando Remoto' : 'Simulador Ativo') : 'Aguardando Análise'}
              </span>
            </div>
            <div className="w-px h-8 bg-white/10" />
            <button
              onClick={handleLogout}
              className="p-2 bg-white/5 hover:bg-rose-500/10 hover:text-rose-400 rounded-xl border border-white/10 hover:border-rose-500/20 transition-all text-white/60 cursor-pointer flex items-center gap-1.5 shadow-sm"
              title="Sair da Conta"
              id="logout-header-button"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden md:inline font-bold text-[10px] uppercase tracking-wider">Sair</span>
            </button>
          </div>

        </div>
      </header>

      {/* 4. Core SaaS Main Grid (Sidebar Simulator Controls + Workspace) */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" id="saas-main-layout">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="layout-grid">
          
          {/* Column A (Left 4 cols on lg): Simulation Config Panel */}
          <div className="lg:col-span-4 space-y-6" id="simulation-panel-container">
            <SimulatorPanel 
              settings={settings} 
              onRunSimulation={handleCalculateData} 
            />
            
            {/* Quick overview metric widget inside simulator */}
            <div className="glass-panel-heavy rounded-2xl p-5 text-white/90 space-y-3 shadow-xl" id="fast-report-box">
              <h4 className="text-xs font-bold uppercase tracking-wider text-white">Insight Rápido da Simulação</h4>
              <div className="space-y-2 text-xs" id="rapid-insight-specs">
                <div className="flex justify-between border-b border-white/5 pb-1.5">
                  <span className="text-white/40">Status dos Dados:</span>
                  <span className={`font-semibold uppercase tracking-wider font-mono ${isAnalyzed ? 'text-emerald-400 animate-pulse' : 'text-amber-400'}`}>
                    {isAnalyzed ? 'Análise Ativa' : 'Dados Zerados'}
                  </span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-1.5">
                  <span className="text-white/40">Comportamento Geral:</span>
                  <span className="font-semibold text-white">
                    {settings.behaviorType === 'balanced' && 'Equilibrado'}
                    {settings.behaviorType === 'high_shipping_cart' && 'Hipersensibilidade ao Frete'}
                    {settings.behaviorType === 'form_validation_issues' && 'Erro de Validação'}
                    {settings.behaviorType === 'slow_performance' && 'Lentidão de Infra (LCP)'}
                    {settings.behaviorType === 'mobile_friction' && 'Layout Mobile Quebrado'}
                  </span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-1.5">
                  <span className="text-white/40">Conversão de Entrada:</span>
                  <span className={`font-mono font-bold ${isAnalyzed ? (conversionRate >= 2.0 ? 'text-emerald-400' : 'text-rose-400') : 'text-white/30'}`}>
                    {isAnalyzed ? `${conversionRate.toFixed(2)}%` : '0.00%'}
                  </span>
                </div>
                <div className="flex justify-between text-[11px]">
                  <span className="text-amber-400 flex items-center gap-1">
                    <Target className="w-3.5 h-3.5 shrink-0" /> Recupere até:
                  </span>
                  <span className="font-bold text-white font-mono">
                    {isAnalyzed ? `R$ ${(lostRevenue * 0.35).toLocaleString('pt-BR', { maximumFractionDigits: 0 })} / mês` : 'R$ 0 / mês'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Column B (Right 8 cols on lg): Analytical Dashboard Area */}
          <div className="lg:col-span-8 space-y-6" id="analytical-workspace">
            
            {/* Workspace tabs dispatcher navigation */}
            <div className="glass-panel p-1.5 rounded-2xl border-white/10 flex flex-wrap gap-1.5 shadow-xl bg-slate-950/20" id="workspace-tabs-bar">
              {/* Tab 1: Overview */}
              <button
                onClick={() => setActiveTab('overview')}
                className={`flex-1 min-w-[120px] py-3 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer border ${
                  activeTab === 'overview'
                    ? 'bg-indigo-600/90 text-white border-indigo-400/30 shadow-[0_0_15px_rgba(99,102,241,0.25)]'
                    : 'text-white/60 hover:text-white hover:bg-white/5 border-transparent'
                }`}
                id="tab-dispatcher-overview"
              >
                <LayoutDashboard className="w-4 h-4 shrink-0" />
                DASHBOARD GERAL
              </button>

              {/* Tab 2: Map of Frictions */}
              <button
                onClick={() => setActiveTab('friction')}
                className={`flex-1 min-w-[120px] py-3 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer border ${
                  activeTab === 'friction'
                    ? 'bg-indigo-600/90 text-white border-indigo-400/30 shadow-[0_0_15px_rgba(99,102,241,0.25)]'
                    : 'text-white/60 hover:text-white hover:bg-white/5 border-transparent'
                }`}
                id="tab-dispatcher-friction"
              >
                <AlertTriangle className="w-4 h-4 shrink-0" />
                PONTOS DE ATRITO
              </button>

              {/* Tab 3: Streaming logs */}
              <button
                onClick={() => setActiveTab('live')}
                className={`flex-1 min-w-[120px] py-3 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer border ${
                  activeTab === 'live'
                    ? 'bg-indigo-600/90 text-white border-indigo-400/30 shadow-[0_0_15px_rgba(99,102,241,0.25)]'
                    : 'text-white/60 hover:text-white hover:bg-white/5 border-transparent'
                }`}
                id="tab-dispatcher-live"
              >
                <Activity className="w-4 h-4 shrink-0" />
                OBSERVADOR LIVE
              </button>

              {/* Tab 4: AI Intelligent Auditor */}
              <button
                onClick={() => setActiveTab('ai')}
                className={`flex-1 min-w-[120px] py-3 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer border ${
                  activeTab === 'ai'
                    ? 'bg-indigo-600/90 text-white border-indigo-400/30 shadow-[0_0_15px_rgba(99,102,241,0.25)]'
                    : 'text-white/60 hover:text-white hover:bg-white/5 border-transparent'
                }`}
                id="tab-dispatcher-ai"
              >
                <Sparkles className="w-4 h-4 shrink-0 text-emerald-400 fill-current" />
                AUDITORIA DE IA
              </button>

              {/* Tab 5: Connect Site */}
              <button
                onClick={() => setActiveTab('site')}
                className={`flex-1 min-w-[120px] py-3 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer border ${
                  activeTab === 'site'
                    ? 'bg-indigo-600/90 text-white border-indigo-400/30 shadow-[0_0_15px_rgba(99,102,241,0.25)]'
                    : 'text-white/60 hover:text-white hover:bg-white/5 border-transparent'
                }`}
                id="tab-dispatcher-site"
              >
                <Globe className="w-4 h-4 shrink-0" />
                CONECTAR SITE
              </button>
            </div>

            {/* Dynamic workspace wrapper rendering selected tab contents */}
            <div className="min-h-[400px]" id="dynamic-workspace-viewport">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.25, ease: 'easeOut' }}
                  id="tab-content-motion-wrapper"
                >
                  {/* If they are on the 'site' configuration tab, let them configure it anytime */}
                  {activeTab === 'site' && (
                    <ConnectSite 
                      siteConfig={siteConfig}
                      onUpdateConfig={(config) => setSiteConfig(config)}
                    />
                  )}

                  {/* Otherwise, if not analyzed, show waiting card, else print standard dashboard tabs */}
                  {activeTab !== 'site' && !isAnalyzed && (
                    <div className="glass-panel rounded-2xl p-8 text-center space-y-6" id="waiting-first-analysis-card">
                      <div className="w-16 h-16 bg-indigo-500/10 border border-indigo-500/20 rounded-full flex items-center justify-center mx-auto shadow-inner text-indigo-400">
                        <Activity className="w-8 h-8 animate-pulse" />
                      </div>
                      <div className="space-y-2 max-w-xl mx-auto">
                        <span className="text-[10px] uppercase font-bold text-indigo-400 tracking-widest font-mono">Status: Dados de Telemetria Zerados</span>
                        <h3 className="text-xl font-bold text-white">Aguardando Auditoria para {siteConfig.storeName}</h3>
                        <p className="text-xs text-white/50 leading-relaxed">
                          Os dados de tráfego, atrito cognitivo e perdas financeiras para <strong className="text-indigo-300 font-mono">{siteConfig.storeUrl.replace(/^https?:\/\//i, '')}</strong> estão atualmente zerados para evitar contaminação de tráfego de sessões anteriores.
                        </p>
                        <p className="text-xs text-white/45 leading-relaxed font-sans">
                          Ajuste as variáveis do simulador na barra lateral esquerda e clique em <strong className="text-indigo-300">Processar Simulação de Conversão</strong>, ou clique no botão abaixo para rodar a auditoria comportamental agora.
                        </p>
                      </div>

                      <div className="bg-white/5 border border-white/5 rounded-xl p-4.5 max-w-md mx-auto text-left flex gap-3 text-[11px] text-white/40" id="login-cookie-tip">
                        <Code className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                        <p className="leading-relaxed">
                          O motor analítico interpretará os padrões de compra clássicos do e-commerce utilizando as definições de checkout do plano corporativo <strong className="text-indigo-300 uppercase font-mono">{siteConfig.platform}</strong>.
                        </p>
                      </div>

                      <div className="flex justify-center pt-2">
                        <button
                          type="button"
                          onClick={() => handleCalculateData(settings)}
                          className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs py-3.5 px-8 rounded-xl flex items-center gap-2 transition-all shadow-[0_4px_20px_rgba(99,102,241,0.35)] hover:shadow-[0_4px_30px_rgba(99,102,241,0.5)] cursor-pointer"
                          id="btn-process-initial-analysis"
                        >
                          <Play className="w-3.5 h-3.5 fill-current text-white" />
                          Rodar Análise de Checkout & CRO
                        </button>
                      </div>
                    </div>
                  )}

                  {activeTab !== 'site' && isAnalyzed && (
                    <>
                      {activeTab === 'overview' && funnelSteps.length > 0 && (
                        <DashboardOverview 
                          funnelSteps={funnelSteps}
                          lostRevenue={lostRevenue}
                          conversionRate={conversionRate}
                          trafficVolume={settings.trafficVolume}
                        />
                      )}

                      {activeTab === 'friction' && (
                        <FrictionAudit 
                          frictionPoints={frictionPoints}
                        />
                      )}

                      {activeTab === 'live' && (
                        <LiveTracker 
                          behaviorType={settings.behaviorType}
                        />
                      )}

                      {activeTab === 'ai' && (
                        <AiInsights 
                          funnelSteps={funnelSteps}
                          frictionPoints={frictionPoints}
                          settings={settings}
                        />
                      )}
                    </>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

          </div>

        </div>
      </main>

      {/* 5. Minimalist Professional Footer */}
      <footer className="border-t border-white/5 mt-20 py-8 text-xs text-white/30" id="saas-footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>© 2026 DropOff Analytics SaaS. Todos os direitos reservados.</p>
          <div className="flex gap-4">
            <span className="hover:text-indigo-300 transition-colors cursor-pointer">Termos de Uso</span>
            <span>•</span>
            <span className="hover:text-indigo-300 transition-colors cursor-pointer">Privacidade de Dados de Clientes</span>
            <span>•</span>
            <span className="hover:text-indigo-300 transition-colors cursor-pointer">SLA de API (99.99%)</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

