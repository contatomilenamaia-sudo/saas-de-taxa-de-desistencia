import { useState } from 'react';
import { SiteConfig } from '../types';
import { Globe, Lock, Mail, Store, ShieldCheck, ArrowRight, Sparkles, Building2 } from 'lucide-react';

interface LoginAreaProps {
  onLogin: (config: SiteConfig) => void;
}

export default function LoginArea({ onLogin }: LoginAreaProps) {
  const [tab, setTab] = useState<'demo' | 'custom'>('demo');
  
  // Custom store inputs
  const [storeName, setStoreName] = useState('');
  const [storeUrl, setStoreUrl] = useState('');
  const [platform, setPlatform] = useState<'shopify' | 'woocommerce' | 'vtex' | 'nuvemshop' | 'custom'>('shopify');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [agreeTerm, setAgreeTerm] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  // Pre-configured demo stores
  const demoStores = [
    {
      name: 'Lojas Renner S.A.',
      url: 'https://www.renner.com.br',
      platform: 'vtex' as const,
      email: 'cro@renner.com.br',
      traffic: '2.500.000',
      description: 'Maior varejista de moda do Brasil rodando sobre plataforma VTEX Enterprise.',
      avatarLetter: 'R',
      avatarBg: 'bg-red-500/20 text-red-400 border-red-500/35'
    },
    {
      name: 'Grupo Reserva',
      url: 'https://www.usereserva.com',
      platform: 'shopify' as const,
      email: 'cro@usereserva.com.br',
      traffic: '850.000',
      description: 'Líder em vestuário premium masculino utilizando Shopify Plus de alta performance.',
      avatarLetter: 'A',
      avatarBg: 'bg-amber-500/20 text-amber-400 border-amber-500/35'
    },
    {
      name: 'Natura &Co',
      url: 'https://www.natura.com.br',
      platform: 'vtex' as const,
      email: 'ux@natura.net',
      traffic: '4.200.000',
      description: 'Gigante global de cosméticos operando fluxos de checkout omnichannel híbridos.',
      avatarLetter: 'N',
      avatarBg: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/35'
    },
    {
      name: 'Inbound Footwear',
      url: 'https://loja.inboundfootwear.com.br',
      platform: 'woocommerce' as const,
      email: 'tecnologia@inboundstore.com.br',
      traffic: '180.000',
      description: 'E-commerce independente no WordPress / WooCommerce com checkout otimizado.',
      avatarLetter: 'I',
      avatarBg: 'bg-indigo-500/20 text-indigo-400 border-indigo-500/35'
    }
  ];

  const handleSelectDemo = (store: typeof demoStores[0]) => {
    onLogin({
      storeName: store.name,
      storeUrl: store.url,
      platform: store.platform,
      status: 'connected'
    });
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!storeName.trim() || !storeUrl.trim() || !email.trim() || !password.trim()) {
      setErrorMsg('Por favor, preencha todos os campos corporativos obrigatórios.');
      return;
    }
    if (!agreeTerm) {
      setErrorMsg('É necessário concordar com as diretrizes de privacidade e LGPD para continuar.');
      return;
    }

    let cleanUrl = storeUrl.trim();
    if (!/^https?:\/\//i.test(cleanUrl)) {
      cleanUrl = 'https://' + cleanUrl;
    }

    onLogin({
      storeName: storeName.trim(),
      storeUrl: cleanUrl,
      platform,
      status: 'pending' // pending until they verify target tag on the next screen
    });
  };

  return (
    <div className="min-h-screen radial-cosmos-bg flex flex-col justify-between text-white font-sans py-8 px-4" id="login-screen-wrapper">
      {/* Top Brand Tag */}
      <div className="max-w-7xl mx-auto w-full flex justify-between items-center px-4" id="login-top-navbar">
        <div className="flex items-center gap-2.5">
          <span className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center font-bold text-white text-lg leading-none shadow-[0_0_15px_rgba(99,102,241,0.4)]">
            D
          </span>
          <div>
            <h1 className="text-base font-black tracking-tight leading-none text-white">
              Drop<span className="text-indigo-400 font-extrabold">Off</span>
            </h1>
            <span className="text-[10px] font-mono font-medium text-white/40 leading-none">
              Behavior & CRO Platform
            </span>
          </div>
        </div>
        <span className="text-[10px] font-mono bg-white/5 border border-white/10 text-white/50 px-2.5 py-1 rounded-full uppercase tracking-wider">
          Acesso Seguro • SSL Ativo
        </span>
      </div>

      {/* Main Form Center Panel */}
      <div className="max-w-4xl mx-auto w-full my-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-center" id="login-panel-container">
        
        {/* Left column: copywriting value prop */}
        <div className="md:col-span-5 space-y-6 text-left" id="login-copywriting-side">
          <div className="inline-flex bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 font-mono text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full">
            <Sparkles className="w-3 h-3 mr-1" /> Inteligência de Checkout
          </div>
          <h2 className="text-2xl md:text-3xl font-black tracking-tight leading-tight">
            Descubra por que seus clientes desistem no funil final de conversão.
          </h2>
          <p className="text-xs text-white/50 leading-relaxed">
            Nossa plataforma analisa atritos cognitivos, layouts mobile quebrados, lentidão e erros silenciosos de validação para recuperar até 35% do faturamento abandonado.
          </p>
          <div className="border-t border-white/5 pt-4 space-y-3" id="feature-bullets">
            <div className="flex items-center gap-2.5 text-xs text-indigo-200">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Diagnóstico automatizado com IA (Gemini)</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs text-indigo-200">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Observador de telemetria de 1.8KB ultraleve</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs text-indigo-200">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Conformidade estrita com LGPD & GDPR</span>
            </div>
          </div>
        </div>

        {/* Right column: Login Card */}
        <div className="md:col-span-7" id="login-form-card-container">
          <div className="glass-panel-heavy rounded-2xl overflow-hidden shadow-2xl border border-white/10" id="login-form-card-box">
            
            {/* Tab switchers */}
            <div className="flex border-b border-white/5 bg-black/20" id="login-tab-headers">
              <button
                type="button"
                onClick={() => setTab('demo')}
                className={`flex-1 py-4 text-center text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  tab === 'demo'
                    ? 'text-indigo-400 border-b-2 border-indigo-500 bg-white/5'
                    : 'text-white/40 hover:text-white/70'
                }`}
              >
                Lojas de Demonstração
              </button>
              <button
                type="button"
                onClick={() => setTab('custom')}
                className={`flex-1 py-4 text-center text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  tab === 'custom'
                    ? 'text-indigo-400 border-b-2 border-indigo-500 bg-white/5'
                    : 'text-white/40 hover:text-white/70'
                }`}
              >
                Vincular Nova Empresa
              </button>
            </div>

            <div className="p-6 md:p-8" id="login-tab-body">
              {tab === 'demo' ? (
                /* Demo login panel */
                <div className="space-y-4" id="demo-stores-tab">
                  <div className="space-y-1 mb-2">
                    <h3 className="text-sm font-bold uppercase tracking-wider">Acesso Demonstrativo Rápido</h3>
                    <p className="text-xs text-white/40">Selecione uma empresa fictícia ou parceira para explorar o ambiente simulado com dados customizados.</p>
                  </div>

                  <div className="grid grid-cols-1 gap-3 max-h-80 overflow-y-auto pr-1 scrollbar-thin" id="demo-companies-list">
                    {demoStores.map((store) => (
                      <button
                        key={store.email}
                        type="button"
                        onClick={() => handleSelectDemo(store)}
                        className="w-full text-left p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/15 transition-all flex items-start gap-3.5 cursor-pointer group"
                      >
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm border shrink-0 ${store.avatarBg}`}>
                          {store.avatarLetter}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between">
                            <h4 className="text-xs font-bold text-white group-hover:text-indigo-300 transition-colors">{store.name}</h4>
                            <span className="text-[9px] font-mono font-medium text-emerald-400 uppercase bg-emerald-500/10 border border-emerald-500/15 px-1.5 py-0.5 rounded leading-none">
                              {store.platform.toUpperCase()}
                            </span>
                          </div>
                          <p className="text-[11px] text-white/40 mt-1 leading-normal break-words">{store.description}</p>
                          <div className="flex items-center gap-3 text-[10px] text-white/30 mt-2 font-mono">
                            <span>Tráfego estimado: ~{store.traffic} / mês</span>
                          </div>
                        </div>
                        <div className="shrink-0 self-center">
                          <ArrowRight className="w-4 h-4 text-white/30 group-hover:text-indigo-400 group-hover:translate-x-0.5 transition-all" />
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                /* Custom login/register panel */
                <form onSubmit={handleCustomSubmit} className="space-y-4" id="custom-store-register-form">
                  <div className="space-y-1">
                    <h3 className="text-sm font-bold uppercase tracking-wider">Criar Cadastro da Sua Loja</h3>
                    <p className="text-xs text-white/40">Cadastre as configurações primárias do seu e-commerce para gerar e monitorar seu checkout.</p>
                  </div>

                  {errorMsg && (
                    <div className="bg-rose-500/15 border border-rose-500/20 rounded-xl p-3 text-xs text-rose-300">
                      {errorMsg}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[9px] font-bold text-white/50 uppercase tracking-widest flex items-center gap-1">
                        <Store className="w-3.5 h-3.5 text-indigo-400" /> Nome do E-commerce
                      </label>
                      <input
                        type="text"
                        placeholder="Ex: Reserva Natural"
                        value={storeName}
                        onChange={(e) => { setStoreName(e.target.value); setErrorMsg(''); }}
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 px-3 text-xs text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 placeholder-white/20"
                        required
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[9px] font-bold text-white/50 uppercase tracking-widest flex items-center gap-1">
                        <Globe className="w-3.5 h-3.5 text-indigo-400" /> URL da Loja Virtual
                      </label>
                      <input
                        type="text"
                        placeholder="Ex: www.minhaloja.com.br"
                        value={storeUrl}
                        onChange={(e) => { setStoreUrl(e.target.value); setErrorMsg(''); }}
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 px-3 text-xs text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 placeholder-white/20"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[9px] font-bold text-white/50 uppercase tracking-widest">
                      Plataforma Tecnológica de Venda
                    </label>
                    <select
                      value={platform}
                      onChange={(e) => setPlatform(e.target.value as any)}
                      className="w-full bg-slate-900 border border-white/10 rounded-xl py-2.5 px-3 text-xs text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      <option value="shopify">Shopify Plus</option>
                      <option value="woocommerce">WooCommerce (WordPress)</option>
                      <option value="vtex">VTEX IO / Portal</option>
                      <option value="nuvemshop">Nuvemshop</option>
                      <option value="custom">Plataforma Nativa / API Própria</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[9px] font-bold text-white/50 uppercase tracking-widest flex items-center gap-1">
                      <Mail className="w-3.5 h-3.5 text-indigo-400" /> E-mail de Administrador
                    </label>
                    <input
                      type="email"
                      placeholder="Ex: voce@empresa.com.br"
                      value={email}
                      onChange={(e) => { setEmail(e.target.value); setErrorMsg(''); }}
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 px-3 text-xs text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 placeholder-white/20"
                      required
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[9px] font-bold text-white/50 uppercase tracking-widest flex items-center gap-1">
                      <Lock className="w-3.5 h-3.5 text-indigo-400" /> Senha Segura
                    </label>
                    <input
                      type="password"
                      placeholder="Ex: ••••••••••"
                      value={password}
                      onChange={(e) => { setPassword(e.target.value); setErrorMsg(''); }}
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 px-3 text-xs text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 placeholder-white/20"
                      required
                    />
                  </div>

                  {/* Agree Checkbox */}
                  <div className="flex items-start gap-2 pt-1">
                    <input
                      type="checkbox"
                      id="agree-checkbox"
                      checked={agreeTerm}
                      onChange={(e) => setAgreeTerm(e.target.checked)}
                      className="mt-0.5 w-3.5 h-3.5 text-indigo-500 bg-white/5 border-white/10 rounded focus:ring-indigo-500"
                    />
                    <label htmlFor="agree-checkbox" className="text-[10px] text-white/45 leading-relaxed select-none cursor-pointer">
                      Concordo com a coleta de dados anonimizados para fins de auditoria CRO e análise comportamental sob a regulação da LGPD (Lei Geral de Proteção de Dados).
                    </label>
                  </div>

                  {/* Custom login trigger */}
                  <button
                    type="submit"
                    className="w-full mt-4 bg-indigo-500 hover:bg-indigo-455 text-white font-bold text-xs py-3 px-4 rounded-xl flex items-center justify-center gap-1.5 transition-all shadow-[0_4px_15px_rgba(99,102,241,0.25)] hover:shadow-[0_4px_25px_rgba(99,102,241,0.4)] cursor-pointer"
                  >
                    <Building2 className="w-4 h-4 shrink-0" />
                    Criar Assinatura & Acessar Dashboard
                  </button>
                </form>
              )}
            </div>

          </div>
        </div>

      </div>

      {/* Footer credits bar */}
      <div className="max-w-7xl mx-auto w-full text-center text-[10px] text-white/25 mt-4" id="login-footer">
        <p>© 2026 DropOff Core Intelligence Inc. Todos os dados fictícios ou demo são de propriedade de ilustração educacional.</p>
      </div>
    </div>
  );
}
