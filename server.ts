import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route - CRO/Drop-off Predictive Analysis
  app.post("/api/analyze", async (req, res) => {
    try {
      const { funnelSteps, frictionPoints, settings } = req.body;

      if (!process.env.GEMINI_API_KEY) {
        return res.status(500).json({
          error: "O servidor precisará da chave GEMINI_API_KEY para gerar análises inteligentes. Adicione a chave no painel de Secrets no AI Studio (canto superior direito)."
        });
      }

      const ai = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });

      const behaviorTranslator: Record<string, string> = {
        balanced: "Equilibrado (tráfego padrão de e-commerce)",
        high_shipping_cart: "Sensibilidade ao Frete (altas desistências no Carrinho/Identificação por custos ocultos)",
        form_validation_issues: "Friction de Formulário (erros de validação e digitação de dados de pagamento)",
        slow_performance: "Servidor Lento (tempo de resposta do carrinho/checkout muito alto espantando clientes)",
        mobile_friction: "Layout Mobile Quebrado (dificuldade de toque, campos desalinhados em smartphones)"
      };

      const systemInstruction = 
        "Você é um especialista sênior em CRO (Conversion Rate Optimization), comportamento de usuário e marketing digital em e-commerces de alto volume. " +
        "Sua missão é realizar auditorias de atrito detalhadas, objetivas e acionáveis com base em dados de funil de vendas e relatórios de atrito de navegação. " +
        "Responda sempre em Português do Brasil com linguagem profissional, persuasiva e direta ao ponto (jargão de e-commerce apropriado como SLA, CAC, LTV, UX/UI, funis é bem-vindo, mas mantenha as sugestões práticas). " +
        "Use formatação Markdown extremamente rica com títulos claros, marcadores, tabelas, blocos de destaque para chamar atenção aos pontos críticos sugeridos.";

      const prompt = `
        Realize uma análise preditiva e estratégica para um e-commerce com os seguintes detalhes de simulação:
        - Volume de tráfego mensal: ${settings.trafficVolume.toLocaleString('pt-BR')} visitantes
        - Ticket Médio do E-commerce: R$ ${settings.averageTicket.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
        - Padrão Comportamental Simulado: ${behaviorTranslator[settings.behaviorType] || settings.behaviorType}

        Dados atuais do Funil de Conversão e Desistência:
        ${JSON.stringify(funnelSteps, null, 2)}

        Pontos Críticos de Atrito Identificados no Funil:
        ${JSON.stringify(frictionPoints, null, 2)}

        Estruture seu relatório nos seguintes tópicos:
        1. **Sumário Executivo**: Uma análise geral de dar inveja sobre a saúde do e-commerce, destacando a taxa de desistência global acumulada e um cálculo dramático sobre o faturamento perdido (vazamento de receita no funil).
        2. **Diagnóstico do Ponto Crítico**: Indique exatamente qual etapa do funil do cliente representa o maior atrito na simulação atual. Como o comportamento do usuário (ex: sensibilidade ao preço, frustração de checkout mobile, lentidão) se manifesta nesse ponto?
        3. **Recomendações de CRO e UX (Ação Direta)**: Apresente pelo menos 3 sugestões concretas baseadas nas melhores práticas de design de checkout (ex: checkout transparente, preenchimento inteligente de endereço via CEP, indicadores visuais de segurança, redução de formulários, ofertas de frete grátis inteligente, otimização de script de carregamento, compressão de imagens).
        4. **Projeção de Ganho Adicional**: Faça uma matemática estimativa realista: se o e-commerce reduzir a taxa de desistência crítica em apenas 25% com as medidas de CRO sugeridas, qual seria o ganho incremental de receita mensal estimado?
      `;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          systemInstruction,
          temperature: 0.7,
        }
      });

      res.json({ insights: response.text });
    } catch (error: any) {
      console.error("Erro na chamada do Gemini API:", error);
      res.status(500).json({ error: error.message || "Erro interno ao processar a auditoria de IA." });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
