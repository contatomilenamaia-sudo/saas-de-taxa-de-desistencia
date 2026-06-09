import { FunnelStep, FrictionPoint, LiveSessionLog, SimulatorSettings } from '../types';

// Helper to generate dynamic live-stream simulation logs based on behavior types
export function generateLiveLogs(behaviorType: string, count: number = 8): LiveSessionLog[] {
  const devices: ('Mobile' | 'Desktop')[] = ['Mobile', 'Desktop', 'Mobile', 'Mobile', 'Desktop'];
  const steps = [
    'Página Inicial',
    'Visualização de Produto',
    'Adicionar ao Carrinho',
    'Login / Cadastro',
    'Preenchimento de Frete',
    'Confirmação de Pagamento',
    'Pedido Concluido'
  ];

  const logs: LiveSessionLog[] = [];
  const current = new Date();

  const mockActions: Record<string, { desc: string; step: string; status: 'dropped' | 'converted' | 'navigating'; devWeight: number }[]> = {
    balanced: [
      { desc: 'Navegando: Adicionou tênis esportivo ao carrinho.', step: 'Adicionar ao Carrinho', status: 'navigating', devWeight: 0.5 },
      { desc: 'Desistência: Saiu após ver cálculo de frete de R$ 15.', step: 'Preenchimento de Frete', status: 'dropped', devWeight: 0.7 },
      { desc: 'Conversão: Compra finalizada via Pix com sucesso!', step: 'Pedido Concluido', status: 'converted', devWeight: 0.3 },
      { desc: 'Navegando: Iniciou preenchimento dos dados cadastrais.', step: 'Login / Cadastro', status: 'navigating', devWeight: 0.4 },
      { desc: 'Navegando: Analisando avaliações do produto principal.', step: 'Visualização de Produto', status: 'navigating', devWeight: 0.6 }
    ],
    high_shipping_cart: [
      { desc: 'Desistência: Abandonou carrinho. Custo do frete (R$ 56) excedeu 30% do valor do produto.', step: 'Preenchimento de Frete', status: 'dropped', devWeight: 0.8 },
      { desc: 'Desistência: Deixou o site ao notar que frete grátis exige valor mínimo de R$ 400.', step: 'Preenchimento de Frete', status: 'dropped', devWeight: 0.6 },
      { desc: 'Navegando: Simulando entrega para CEP região Nordeste.', step: 'Preenchimento de Frete', status: 'navigating', devWeight: 0.5 },
      { desc: 'Conversão: Comprou utilizando cupom de Frete Grátis.', step: 'Pedido Concluido', status: 'converted', devWeight: 0.2 }
    ],
    form_validation_issues: [
      { desc: 'Desistência: Formulário de CPF acusando "formato inválido" repetidas vezes.', step: 'Login / Cadastro', status: 'dropped', devWeight: 0.5 },
      { desc: 'Desistência: Erro "Dados de Cartão Incompletos" sem indicar qual campo falhou.', step: 'Confirmação de Pagamento', status: 'dropped', devWeight: 0.6 },
      { desc: 'Navegando: Tentando preencher senha pela terceira vez devido a restrições de caracteres.', step: 'Login / Cadastro', status: 'navigating', devWeight: 0.4 },
      { desc: 'Desistência: Tela de loader infinito após clicar em "Finalizar Compra".', step: 'Confirmação de Pagamento', status: 'dropped', devWeight: 0.8 }
    ],
    slow_performance: [
      { desc: 'Desistência: Página de detalhes demorou mais de 7s para carregar imagens.', step: 'Visualização de Produto', status: 'dropped', devWeight: 0.9 },
      { desc: 'Desistência: Erro de Gateway Timeout durante requisição de frete.', step: 'Preenchimento de Frete', status: 'dropped', devWeight: 0.7 },
      { desc: 'Navegando: Aguardando carregamento do formulário de pagamento.', step: 'Confirmação de Pagamento', status: 'navigating', devWeight: 0.5 }
    ],
    mobile_friction: [
      { desc: 'Desistência: Não conseguiu clicar no botão "Continuar" porque o teclado virtual cobriu o elemento.', step: 'Login / Cadastro', status: 'dropped', devWeight: 1.0 },
      { desc: 'Desistência: Layout distorcido na tabela de frete em iPhone SE.', step: 'Preenchimento de Frete', status: 'dropped', devWeight: 1.0 },
      { desc: 'Navegando: Dando zoom manual para preencher o formulário de endereço.', step: 'Preenchimento de Frete', status: 'navigating', devWeight: 0.9 }
    ]
  };

  const selectedActions = mockActions[behaviorType] || mockActions.balanced;

  for (let i = 0; i < count; i++) {
    const action = selectedActions[Math.floor(Math.random() * selectedActions.length)];
    const device = Math.random() < action.devWeight ? 'Mobile' : 'Desktop';
    const timeBack = new Date(current.getTime() - i * 45 * 1000); // 45s intervals
    
    logs.push({
      id: `session_${i}_${Math.floor(Math.random() * 100000)}`,
      timestamp: timeBack.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      stepName: action.step,
      device,
      status: action.status,
      description: action.desc
    });
  }

  return logs;
}

export function runSimulation(settings: SimulatorSettings): {
  funnelSteps: FunnelStep[];
  frictionPoints: FrictionPoint[];
  lostRevenue: number;
  conversionRate: number;
} {
  const { trafficVolume, behaviorType, averageTicket } = settings;

  // Let's create localized configurations for e-commerce steps
  const funnelSteps: FunnelStep[] = [
    { id: '1_home', name: 'Página Inicial (Home)', visitorCount: 0, dropoffCount: 0, dropoffRate: 0, averageTime: 0, frictionScore: 0, primaryReason: '' },
    { id: '2_product', name: 'Visualização de Produto', visitorCount: 0, dropoffCount: 0, dropoffRate: 0, averageTime: 0, frictionScore: 0, primaryReason: '' },
    { id: '3_cart', name: 'Adição ao Carrinho', visitorCount: 0, dropoffCount: 0, dropoffRate: 0, averageTime: 0, frictionScore: 0, primaryReason: '' },
    { id: '4_login', name: 'Login / Identificação', visitorCount: 0, dropoffCount: 0, dropoffRate: 0, averageTime: 0, frictionScore: 0, primaryReason: '' },
    { id: '5_shipping', name: 'Preenchimento de Frete', visitorCount: 0, dropoffCount: 0, dropoffRate: 0, averageTime: 0, frictionScore: 0, primaryReason: '' },
    { id: '6_payment', name: 'Revisão e Pagamento', visitorCount: 0, dropoffCount: 0, dropoffRate: 0, averageTime: 0, frictionScore: 0, primaryReason: '' },
    { id: '7_success', name: 'Conversão (Pedido Pago)', visitorCount: 0, dropoffCount: 0, dropoffRate: 0, averageTime: 0, frictionScore: 0, primaryReason: '' }
  ];

  const frictionPoints: FrictionPoint[] = [];

  // Base transition multipliers
  let dropHome = 0.35; // 35% drop
  let dropProduct = 0.50; // 50% drop
  let dropCart = 0.40; // 40% drop
  let dropLogin = 0.30; // 30% drop
  let dropShipping = 0.25; // 25% drop
  let dropPayment = 0.20; // 20% drop

  // Base times
  let timeHome = 1.8;
  let timeProduct = 4.2;
  let timeCart = 2.1;
  let timeLogin = 25.0;
  let timeShipping = 18.0;
  let timePayment = 32.0;

  // Base friction scores
  let fHome = 1.2;
  let fProduct = 2.5;
  let fCart = 3.0;
  let fLogin = 4.5;
  let fShipping = 3.8;
  let fPayment = 4.0;

  let rHome = "Navegação exploratória comum.";
  let rProd = "Imagens carregando normalmente.";
  let rCart = "Comportamento de compra padrão.";
  let rLog = "Cadastro simplificado de email ativo.";
  let rShip = "CEP solicita preenchimento básico.";
  let rPay = "Opções de pagamento padrão ativas.";

  // Apply behaviors
  if (behaviorType === 'high_shipping_cart') {
    dropShipping = 0.82; // massive drop on shipping input!
    fShipping = 9.2;
    timeShipping = 35.0;
    rShip = "Estresse de postagem: preços de frete elevados para CEPs fora de SP/RJ.";
    
    frictionPoints.push({
      id: 'f_shipping_price',
      stepId: '5_shipping',
      name: 'Frete Abusivo e Inflexibilidade de Entrega',
      description: 'Mais de 80% dos clientes abandonam o checkout após simular o frete. O custo médio da entrega está representando 32% do valor do ticket, sem opções de frete lento/grátis ou retirada física.',
      risk: 'critical',
      financialImpact: trafficVolume * 0.15 * averageTicket * 0.45, // calculated potential loss
      affectedUsersCount: Math.round(trafficVolume * 0.15),
      recommendedFix: 'Oferecer Frete Grátis com valor mínimo progressivo (ex: Acima de R$ 199) e integrar operadoras alternativas (Melhor Envio/Loggi) para baratear fretes regionais.'
    });

    frictionPoints.push({
      id: 'f_shipping_speed',
      stepId: '5_shipping',
      name: 'Cálculo de Entrega Indisponível (Timeout)',
      description: 'A API dos correios retorna timeout em 12% das consultas para as regiões Norte e Nordeste, deixando o botão "Continuar" desabilitado.',
      risk: 'medium',
      financialImpact: trafficVolume * 0.03 * averageTicket * 0.35,
      affectedUsersCount: Math.round(trafficVolume * 0.03),
      recommendedFix: 'Ativar fallback de tabela de frete offline/estática para que o fluxo de checkout não seja interrompido em caso de instabilidade na API externa.'
    });

  } else if (behaviorType === 'form_validation_issues') {
    dropLogin = 0.65;
    dropPayment = 0.75; // high drops on registration and card details
    fLogin = 8.5;
    fPayment = 9.5;
    timeLogin = 55.0;
    timePayment = 92.0; // users taking so long to pay
    rLog = "O cadastro exige senha forte excessiva, recomeçando do zero em caso de erro.";
    rPay = "Muitas rejeições silenciosas de operadoras sem indicar o problema do cartão.";

    frictionPoints.push({
      id: 'f_payment_reject',
      stepId: '6_payment',
      name: 'Rejeição Silenciosa de Cartões de Crédito',
      description: 'O gateway de pagamento retorna erro genérico de "Transação recusada" sem detalhar se foi insuficiência de limite, erro no CVV ou bloqueio antifraude. Usuários tentam 3x e desistem.',
      risk: 'critical',
      financialImpact: trafficVolume * 0.08 * averageTicket * 0.8,
      affectedUsersCount: Math.round(trafficVolume * 0.05),
      recommendedFix: 'Melhorar o mapeamento de retornos do gateway no frontend para sugerir ações (ex: "CPF do cartão não confere" ou "Tente via Pix com 5% OFF").'
    });

    frictionPoints.push({
      id: 'f_login_complexity',
      stepId: '4_login',
      name: 'Excesso de campos e validação de senha severa',
      description: 'A etapa de login/cadastro exige preenchimento obrigatório de RG, telefone secundário e confirmação de senha com regras complexas (letras, números, símbolos), gerando 65% de Drop-off.',
      risk: 'critical',
      financialImpact: trafficVolume * 0.06 * averageTicket * 0.6,
      affectedUsersCount: Math.round(trafficVolume * 0.08),
      recommendedFix: 'Implementar Social Login (Google, Apple, Facebook) e adotar fluxo "Passwordless" (login via código único por WhatsApp ou E-mail).'
    });

  } else if (behaviorType === 'slow_performance') {
    dropHome = 0.55;
    dropProduct = 0.72; // users leaving because of slow page interactive
    timeHome = 5.8;
    timeProduct = 12.4; // 12 seconds!
    fHome = 6.2;
    fProduct = 8.9;
    rHome = "Imagens banner gigantes (pesando mais de 4MB) atrasando o First Contentful Paint.";
    rProd = "Requisições pesadas de scripts de rastreamento de terceiros bloqueando o carregamento.";

    frictionPoints.push({
      id: 'f_perf_first_paint',
      stepId: '1_home',
      name: 'Tempo de Carregamento Crítico na Home',
      description: 'O LCP (Largest Contentful Paint) na página inicial está em 5.8 segundos no desktop e 9.4 segundos no mobile. O excesso de tags de terceiros e imagens sem compressão causam bounce imediato.',
      risk: 'critical',
      financialImpact: trafficVolume * 0.12 * averageTicket * 0.5,
      affectedUsersCount: Math.round(trafficVolume * 0.25),
      recommendedFix: 'Habilitar compressão Next-Gen (WebP) para todos os banners, aplicar Lazy Loading e utilizar um gerenciador de tags assíncrono para reduzir o bloqueio do thread principal.'
    });

    frictionPoints.push({
      id: 'f_perf_recommendations',
      stepId: '2_product',
      name: 'API do Carrossel de Recomendados Lenta',
      description: 'A API que traz os recomendados relacionados na página de produto está demorando 4.5 segundos para responder, atrasando a interatividade da página e fazendo o usuário dar scroll sem carregamento completo.',
      risk: 'medium',
      financialImpact: trafficVolume * 0.04 * averageTicket * 0.45,
      affectedUsersCount: Math.round(trafficVolume * 0.18),
      recommendedFix: 'Armazenar em cache Redis os produtos recomendados por até 24h e renderizar o esqueleto de layout (Skeletons) para otimizar percepção de velocidade.'
    });

  } else if (behaviorType === 'mobile_friction') {
    dropCart = 0.68;
    dropLogin = 0.58;
    dropPayment = 0.52;
    fCart = 7.8;
    fLogin = 7.5;
    fPayment = 8.1;
    rCart = "O botão 'Adicionar ao Carrinho' fica em um popover de layout difícil de clicar no mobile.";
    rLog = "Inexistência de autocompletar e teclados de entrada errôneos (teclado de texto para CPF).";

    frictionPoints.push({
      id: 'f_mobile_click',
      stepId: '3_cart',
      name: 'Botão Adicionar Oculto no Mobile',
      description: 'Em telas menores (iPhone SE, Galaxy A-series), o CTA "Comprar" fica empurrado para baixo da dobra (below the fold) pelo carrossel gigante de imagens de produto. Clientes rolam e não localizam a ação rápida.',
      risk: 'critical',
      financialImpact: trafficVolume * 0.10 * averageTicket * 0.7,
      affectedUsersCount: Math.round(trafficVolume * 0.32),
      recommendedFix: 'Implementar um CTA fixo na parte inferior da tela (Sticky Buy Button) exclusivo para navegação celular, que acompanha a rolagem da página.'
    });

    frictionPoints.push({
      id: 'f_mobile_input_types',
      stepId: '4_login',
      name: 'Falta de Atributos Autocomplete e InputType no Mobile',
      description: 'Elementos de CPF, Telefone e CEP não utilizam "inputmode=numeric", forçando o usuário mobile a alternar manualmente para o teclado numérico, aumentando erros de digitação e gerando abandono.',
      risk: 'medium',
      financialImpact: trafficVolume * 0.03 * averageTicket * 0.4,
      affectedUsersCount: Math.round(trafficVolume * 0.22),
      recommendedFix: 'Atualizar os inputs do checkout com o inputmode="numeric" correto, autocomplete="tel" e autocomplete="postal-code" para permitir preenchimento biométrico.'
    });
  } else {
    // balanced standard
    frictionPoints.push({
      id: 'f_shipping_baseline',
      stepId: '5_shipping',
      name: 'Frete Promocional Não Ativo Automaticamente',
      description: 'Clientes adicionam R$ 250 no carrinho, esperam frete gratuito promocional mas desistem porque necessitam digitar o cupom "FRETEGRAV" manualmente no checkout em vez de ser aplicado na hora.',
      risk: 'medium',
      financialImpact: trafficVolume * 0.02 * averageTicket * 0.5,
      affectedUsersCount: Math.round(trafficVolume * 0.06),
      recommendedFix: 'Configurar aplicação automática de frete grátis assim que a soma dos itens do carrinho atingir o limite estipulado no painel administrativo.'
    });

    frictionPoints.push({
      id: 'f_payment_options',
      stepId: '6_payment',
      name: 'Opção de Parcelamento Oculta na Prévia',
      description: 'O valor parcelado sem juros está visível apenas na última tela de cartão após confirmar os dados, deixando os clientes inseguros se o desconto ou o parcelamento de fato foram computados.',
      risk: 'low',
      financialImpact: trafficVolume * 0.01 * averageTicket * 0.3,
      affectedUsersCount: Math.round(trafficVolume * 0.04),
      recommendedFix: 'Exibir a simulação completa de parcelamento direto na sacola lateral e na primeira tela de pagamento para aumentar o fator de transparência de preços.'
    });
  }

  // Calculate the conversions and drops step by step
  let currentTraffic = trafficVolume;

  // Step 1: Home
  funnelSteps[0].visitorCount = Math.round(currentTraffic);
  funnelSteps[0].dropoffCount = Math.round(currentTraffic * dropHome);
  funnelSteps[0].dropoffRate = Math.round(dropHome * 100);
  funnelSteps[0].averageTime = parseFloat(timeHome.toFixed(1));
  funnelSteps[0].frictionScore = parseFloat(fHome.toFixed(1));
  funnelSteps[0].primaryReason = rHome;

  currentTraffic = currentTraffic - funnelSteps[0].dropoffCount;

  // Step 2: Product Detail
  funnelSteps[1].visitorCount = Math.round(currentTraffic);
  funnelSteps[1].dropoffCount = Math.round(currentTraffic * dropProduct);
  funnelSteps[1].dropoffRate = Math.round(dropProduct * 100);
  funnelSteps[1].averageTime = parseFloat(timeProduct.toFixed(1));
  funnelSteps[1].frictionScore = parseFloat(fProduct.toFixed(1));
  funnelSteps[1].primaryReason = rProd;

  currentTraffic = currentTraffic - funnelSteps[1].dropoffCount;

  // Step 3: Cart
  funnelSteps[2].visitorCount = Math.round(currentTraffic);
  funnelSteps[2].dropoffCount = Math.round(currentTraffic * dropCart);
  funnelSteps[2].dropoffRate = Math.round(dropCart * 100);
  funnelSteps[2].averageTime = parseFloat(timeCart.toFixed(1));
  funnelSteps[2].frictionScore = parseFloat(fCart.toFixed(1));
  funnelSteps[2].primaryReason = rCart;

  currentTraffic = currentTraffic - funnelSteps[2].dropoffCount;

  // Step 4: Login
  funnelSteps[3].visitorCount = Math.round(currentTraffic);
  funnelSteps[3].dropoffCount = Math.round(currentTraffic * dropLogin);
  funnelSteps[3].dropoffRate = Math.round(dropLogin * 100);
  funnelSteps[3].averageTime = parseFloat(timeLogin.toFixed(1));
  funnelSteps[3].frictionScore = parseFloat(fLogin.toFixed(1));
  funnelSteps[3].primaryReason = rLog;

  currentTraffic = currentTraffic - funnelSteps[3].dropoffCount;

  // Step 5: Shipping
  funnelSteps[4].visitorCount = Math.round(currentTraffic);
  funnelSteps[4].dropoffCount = Math.round(currentTraffic * dropShipping);
  funnelSteps[4].dropoffRate = Math.round(dropShipping * 100);
  funnelSteps[4].averageTime = parseFloat(timeShipping.toFixed(1));
  funnelSteps[4].frictionScore = parseFloat(fShipping.toFixed(1));
  funnelSteps[4].primaryReason = rShip;

  currentTraffic = currentTraffic - funnelSteps[4].dropoffCount;

  // Step 6: Payment
  funnelSteps[5].visitorCount = Math.round(currentTraffic);
  funnelSteps[5].dropoffCount = Math.round(currentTraffic * dropPayment);
  funnelSteps[5].dropoffRate = Math.round(dropPayment * 100);
  funnelSteps[5].averageTime = parseFloat(timePayment.toFixed(1));
  funnelSteps[5].frictionScore = parseFloat(fPayment.toFixed(1));
  funnelSteps[5].primaryReason = rPay;

  currentTraffic = currentTraffic - funnelSteps[5].dropoffCount;

  // Step 7: Success / Final conversion
  funnelSteps[6].visitorCount = Math.round(currentTraffic);
  funnelSteps[6].dropoffCount = 0;
  funnelSteps[6].dropoffRate = 0;
  funnelSteps[6].averageTime = 0; // successfully purchased has 0 post purchase friction here
  funnelSteps[6].frictionScore = 1.0;
  funnelSteps[6].primaryReason = "Finalização segura e confiável.";

  // Global counts
  const finalConversions = funnelSteps[6].visitorCount;
  const overallConversionRate = (finalConversions / trafficVolume) * 100;
  
  // High volume dropoffs analysis
  // Potential maximum conversion in an ideal optimized standard is around 3.5%
  // Any conversion lost compared to optimized 3.5% is part of the leak
  const idealConversion = 0.035; 
  const potentialConversions = trafficVolume * idealConversion;
  const lostConversionsCount = Math.max(0, potentialConversions - finalConversions);
  const totalLostRevenue = lostConversionsCount * averageTicket;

  return {
    funnelSteps,
    frictionPoints,
    lostRevenue: totalLostRevenue,
    conversionRate: overallConversionRate
  };
}
