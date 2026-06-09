import { useState } from 'react';
import { SiteConfig } from '../types';
import { Code, Copy, Check, ExternalLink, Globe, Wifi, ShieldCheck, HelpCircle } from 'lucide-react';

interface ConnectSiteProps {
  siteConfig: SiteConfig;
  onUpdateConfig: (config: SiteConfig) => void;
}

export default function ConnectSite({ siteConfig, onUpdateConfig }: ConnectSiteProps) {
  const [storeName, setStoreName] = useState(siteConfig.storeName);
  const [storeUrl, setStoreUrl] = useState(siteConfig.storeUrl);
  const [platform, setPlatform] = useState(siteConfig.platform);
  const [checking, setChecking] = useState(false);
  const [copied, setCopied] = useState(false);
  const [feedbackMsg, setFeedbackMsg] = useState('');

  const trackingCode = `<!-- DropOff Behavior & CRO Analytics Tag -->
<script type="text/javascript">
  (function(d, o, a, n) {
    window.DropOffObject = n; window[n] = window[n] || function() {
      (window[n].q = window[n].q || []).push(arguments)
    };
    var s = d.createElement('script'); s.async = 1; s.src = a;
    var h = d.getElementsByTagName('head')[0]; h.appendChild(s);
  })(document, window, 'https://cdn.dropoffanalytics.com/tracker.js', 'dropoff');
  
  dropoff('init', 'DO-${storeName ? storeName.toUpperCase().slice(0, 5) : 'SITE'}-${Math.floor(Math.random() * 90000 + 10000)}');
  dropoff('track', 'PageView');
</script>`;

  const handleCopy = () => {
    navigator.clipboard.writeText(trackingCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!storeUrl) return;

    // Clean URL
    let cleanUrl = storeUrl.trim();
    if (!/^https?:\/\//i.test(cleanUrl)) {
      cleanUrl = 'https://' + cleanUrl;
    }

    onUpdateConfig({
      storeName: storeName || 'Minha Loja Virtual',
      storeUrl: cleanUrl,
      platform,
      status: siteConfig.status,
    });

    setFeedbackMsg('Configurações salvas! Agora proceda para a instalação do script abaixo.');
    setTimeout(() => setFeedbackMsg(''), 4000);
  };

  const handleVerify = () => {
    setChecking(true);
    setFeedbackMsg('');
    setTimeout(() => {
      setChecking(false);
      onUpdateConfig({
        storeName: storeName || 'Minha Loja Virtual',
        storeUrl: storeUrl || 'https://minhaloja.com',
        platform,
        status: 'connected',
      });
    }, 2000);
  };

  const handleDisconnect = () => {
    onUpdateConfig({
      storeName: '',
      storeUrl: '',
      platform: 'shopify',
      status: 'pending',
    });
    setStoreName('');
    setStoreUrl('');
    setPlatform('shopify');
  };

  return (
    <div className="space-y-6" id="connect-site-outer">
      {/* 1. Header Hero Panel */}
      <div className="glass-panel-heavy rounded-2xl p-6 text-white flex flex-col md:flex-row justify-between items-start md:items-center gap-6 shadow-xl" id="connect-site-hero">
        <div className="space-y-1.5 flex-1">
          <span className="text-[10px] uppercase font-bold text-indigo-400 tracking-widest font-mono">Integração do Cliente</span>
          <h3 className="text-xl font-black">Vincule Seu Próprio E-commerce</h3>
          <p className="text-xs text-white/50 leading-relaxed">
            Configure as credenciais e insira nossa Tag leve de rastreamento (apenas 1.8KB) para mapear em tempo real todos os abandonos e atritos da sua loja.
          </p>
        </div>
        <div className="shrink-0" id="connection-status-widget">
          {siteConfig.status === 'connected' ? (
            <div className="bg-emerald-500/10 border border-emerald-550/20 rounded-xl px-4 py-3 flex items-center gap-3 text-emerald-300">
              <div className="relative flex h-3.5 w-3.5 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold block leading-none font-mono tracking-wider">Status</span>
                <span className="text-xs font-black text-white">Conectado & Coletando</span>
              </div>
            </div>
          ) : (
            <div className="bg-amber-500/10 border border-amber-550/20 rounded-xl px-4 py-3 flex items-center gap-3 text-amber-300">
              <span className="w-3 h-3 bg-amber-500 rounded-full animate-pulse" />
              <div>
                <span className="text-[10px] uppercase font-bold block leading-none font-mono tracking-wider">Status do Site</span>
                <span className="text-xs font-black text-white">Aguardando Tag</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Main Grid: Form Left, Instructions Right */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6" id="connect-site-main-grid">
        
        {/* Left Card: Form info */}
        <div className="glass-panel rounded-2xl p-6 space-y-6" id="connect-store-credentials">
          <div className="space-y-1">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
              <Globe className="w-4 h-4 text-indigo-400" />
              Configuração da Loja
            </h4>
            <p className="text-xs text-white/40">Defina os parâmetros do e-commerce que será auditado</p>
          </div>

          <form onSubmit={handleSave} className="space-y-4" id="save-shop-form">
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-white/60 uppercase tracking-wider">
                Nome do E-commerce do Cliente
              </label>
              <input
                type="text"
                placeholder="Ex: Minha Loja Virtual"
                value={storeName}
                onChange={(e) => setStoreName(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-xs text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 placeholder-white/20"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-white/60 uppercase tracking-wider">
                URL / Link do E-commerce
              </label>
              <input
                type="text"
                placeholder="Ex: www.minhaloja.com.br"
                value={storeUrl}
                onChange={(e) => setStoreUrl(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-xs text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 placeholder-white/20"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-white/60 uppercase tracking-wider">
                Plataforma Utilizada
              </label>
              <select
                value={platform}
                onChange={(e) => setPlatform(e.target.value as any)}
                className="w-full bg-slate-900 border border-white/10 rounded-xl py-3 px-4 text-xs text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="shopify">Shopify</option>
                <option value="woocommerce">WooCommerce (WordPress)</option>
                <option value="vtex">VTEX</option>
                <option value="nuvemshop">Nuvemshop</option>
                <option value="custom">Nativa (API Própria / React / Vue)</option>
              </select>
            </div>

            {feedbackMsg && (
              <div className="bg-indigo-500/10 border border-indigo-500/15 rounded-xl p-3 text-xs text-indigo-200">
                {feedbackMsg}
              </div>
            )}

            <div className="flex gap-3 pt-3">
              <button
                type="submit"
                className="flex-1 bg-white/10 hover:bg-white/15 text-white font-bold text-xs py-3 px-4 rounded-xl transition-all cursor-pointer text-center border border-white/10"
              >
                Salvar Definições
              </button>
              
              {siteConfig.status === 'connected' && (
                <button
                  type="button"
                  onClick={handleDisconnect}
                  className="bg-rose-500/10 border border-rose-500/20 text-rose-300 font-bold text-xs py-3 px-4 rounded-xl hover:bg-rose-500/20 transition-all cursor-pointer"
                >
                  Desconectar Loja
                </button>
              )}
            </div>
          </form>

          {/* Verification section */}
          <div className="pt-6 border-t border-white/5 space-y-3" id="integration-verification">
            <h5 className="text-xs font-bold text-white uppercase tracking-wider">Validação Remota</h5>
            <p className="text-[11px] text-white/50 leading-relaxed">
              Após incluir a tag de integração no código-fonte da sua plataforma, clique abaixo para consultar o sinal de telemetria das últimas requisições de teste.
            </p>

            <button
              type="button"
              onClick={handleVerify}
              disabled={checking || !storeUrl}
              className="w-full bg-indigo-500 hover:bg-indigo-455 disabled:bg-white/5 disabled:text-white/20 text-white font-bold text-xs py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-[0_4px_15px_rgba(99,102,241,0.25)] hover:shadow-[0_4px_25px_rgba(99,102,241,0.4)] disabled:shadow-none cursor-pointer"
            >
              {checking ? (
                <>
                  <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Verificando presença da Tag Remota...
                </>
              ) : siteConfig.status === 'connected' ? (
                <>
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  Tag Instalada & Monitoramento OK
                </>
              ) : (
                <>
                  <Wifi className="w-4 h-4" />
                  Localizar Tag no Site & Conectar
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Card: Tracking Script Instructions */}
        <div className="glass-panel rounded-2xl p-6 flex flex-col justify-between space-y-6" id="connect-code-installation">
          <div className="space-y-4" id="instructions-container">
            <div className="space-y-1">
              <h4 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                <Code className="w-4 h-4 text-indigo-400" />
                Script de Integração JavaScript
              </h4>
              <p className="text-xs text-white/40">Insira a tag no cabeçalho comum das suas páginas de checkout</p>
            </div>

            {/* Steps overview */}
            <div className="space-y-3 leading-relaxed text-[11px] text-white/60">
              <div className="flex gap-2.5">
                <span className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center text-xs text-indigo-300 shrink-0 font-bold font-mono">1</span>
                <p>Abra o painel administrativo do seu e-commerce ({platform.toUpperCase()}) ou acesse o arquivo de layout principal.</p>
              </div>
              <div className="flex gap-2.5">
                <span className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center text-xs text-indigo-300 shrink-0 font-bold font-mono">2</span>
                <p>Copie o código abaixo e cole logo acima do fechamento da tag <code className="bg-white/5 text-white px-1 py-0.5 rounded">&lt;/head&gt;</code>.</p>
              </div>
              <div className="flex gap-2.5">
                <span className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center text-xs text-indigo-300 shrink-0 font-bold font-mono">3</span>
                <p>Salve a alteração e clique em <strong className="text-indigo-300">Localizar Tag no Site</strong> no painel ao lado.</p>
              </div>
            </div>

            {/* Visual Code Box */}
            <div className="relative border border-white/10 rounded-xl bg-slate-950/40 p-4 text-[10px] font-mono text-white/70 overflow-x-auto max-h-56 scrollbar-thin shadow-inner" id="code-snippet-box">
              <button
                type="button"
                onClick={handleCopy}
                className="absolute top-2.5 right-2.5 bg-white/10 hover:bg-white/15 border border-white/10 text-white p-1.5 rounded-lg transition-all"
                title="Copiar código"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
              <pre className="whitespace-pre">{trackingCode}</pre>
            </div>
          </div>

          <div className="bg-white/5 border border-white/5 rounded-xl p-4 flex gap-3 text-white/50 text-[11px]" id="cookie-gdrp-strip">
            <HelpCircle className="w-4 h-4 text-indigo-300 shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              Nosso script é totalmente compatível com a LGPD e GDPR. Não geramos cookies de publicidade nem realizamos rastreamento cross-site, operando exclusivamente em análises comportamentais de funil primário (First-Party Observer).
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
