'use client';

import { useState } from 'react';
import { AlertCircle, CheckCircle, Info, Search, FileText, ShieldAlert, Settings, TrendingUp } from 'lucide-react';

interface Issue {
  id: string;
  type: string;
  severity: 'critical' | 'warning' | 'info';
  description: string;
  solution: string;
  details: string[];
  examples?: string[];
}

const MERCHANT_CENTER_ISSUES: Issue[] = [
  {
    id: 'misrepresentation-identity',
    type: 'Deturpação de Identidade',
    severity: 'critical',
    description: 'Seu site ou produtos estão se fazendo passar por outra marca ou empresa.',
    solution: 'Verifique se todas as informações do seu site correspondem à sua marca real',
    details: [
      'Certifique-se de que o nome da empresa no site corresponde ao registrado no Merchant Center',
      'Remova qualquer menção ou logo de outras marcas sem autorização',
      'Verifique se os dados de contato (email, telefone, endereço) são da sua empresa',
      'Garanta que você tem autorização para vender os produtos listados',
      'Adicione uma página "Sobre Nós" clara com informações da sua empresa',
      'Inclua políticas de privacidade e termos de serviço próprios'
    ],
    examples: [
      '❌ Usar logo da Nike sem ser revendedor autorizado',
      '✅ Usar sua própria marca e especificar "Revendedor autorizado Nike"',
      '❌ Copiar descrições exatas do fabricante',
      '✅ Criar descrições únicas mantendo informações técnicas corretas'
    ]
  },
  {
    id: 'misrepresentation-product',
    type: 'Deturpação de Produto',
    severity: 'critical',
    description: 'Os produtos anunciados não correspondem ao que é realmente vendido.',
    solution: 'Garanta que imagens, descrições e preços reflitam exatamente o produto vendido',
    details: [
      'Use imagens reais e precisas dos produtos que você vende',
      'Evite imagens genéricas ou de bancos de imagens quando possível',
      'Descreva o produto exatamente como ele é (condição, modelo, características)',
      'Indique claramente se o produto é usado, recondicionado ou novo',
      'Especifique o que está incluído (acessórios, garantia, etc.)',
      'Não prometa recursos que o produto não possui',
      'Mantenha os preços atualizados e corretos'
    ],
    examples: [
      '❌ Anunciar iPhone 15 Pro mas vender iPhone 13',
      '✅ Anunciar exatamente o modelo que será entregue',
      '❌ Mostrar imagem de produto novo quando vende usado',
      '✅ Usar fotos reais e indicar "Produto Usado - Bom Estado"'
    ]
  },
  {
    id: 'misrepresentation-business',
    type: 'Deturpação de Negócio',
    severity: 'critical',
    description: 'Informações enganosas sobre seu modelo de negócio ou práticas comerciais.',
    solution: 'Seja transparente sobre prazos, condições de venda e políticas da loja',
    details: [
      'Informe claramente os prazos de entrega reais',
      'Descreva com precisão sua política de devolução e troca',
      'Especifique todos os custos (frete, taxas, impostos)',
      'Não oculte informações importantes sobre o processo de compra',
      'Seja claro sobre disponibilidade de estoque',
      'Informe sobre garantias oferecidas',
      'Mantenha dados de contato funcionais e acessíveis'
    ],
    examples: [
      '❌ "Entrega em 24h" quando leva 7 dias',
      '✅ "Entrega em 5-7 dias úteis" (prazo realista)',
      '❌ Ocultar taxa de entrega no anúncio',
      '✅ Mostrar preço total incluindo frete quando possível'
    ]
  },
  {
    id: 'unreliable-delivery',
    type: 'Entrega não Confiável',
    severity: 'warning',
    description: 'Histórico de problemas com prazos de entrega ou não cumprimento de pedidos.',
    solution: 'Melhore processos de logística e atualize informações de estoque',
    details: [
      'Mantenha informações de estoque sempre atualizadas',
      'Estabeleça prazos de entrega realistas e cumpra-os',
      'Configure alertas automáticos de falta de estoque',
      'Integre seu sistema de inventário com o feed do Merchant Center',
      'Tenha um processo claro de rastreamento de pedidos',
      'Comunique proativamente atrasos aos clientes',
      'Considere usar "availability" = "out of stock" para produtos indisponíveis'
    ],
    examples: [
      '❌ Anunciar produtos sem estoque',
      '✅ Remover ou marcar como indisponível produtos em falta',
      '❌ Ignorar pedidos ou cancelar frequentemente',
      '✅ Processar todos os pedidos ou informar impossibilidade rapidamente'
    ]
  },
  {
    id: 'feed-quality',
    type: 'Qualidade do Feed de Produtos',
    severity: 'warning',
    description: 'Feed com dados incompletos, incorretos ou mal formatados.',
    solution: 'Revise e corrija todos os campos obrigatórios e recomendados no feed',
    details: [
      'Preencha TODOS os campos obrigatórios: id, title, description, link, image_link, price, availability, condition',
      'Adicione campos recomendados: brand, gtin, mpn, google_product_category',
      'Use títulos descritivos com 50-150 caracteres',
      'Escreva descrições únicas com 500-5000 caracteres',
      'Forneça imagens de alta qualidade (mínimo 800x800px)',
      'Use URLs válidas e acessíveis',
      'Mantenha preços no formato correto com moeda',
      'Atualize o feed regularmente (recomendado: diariamente)'
    ],
    examples: [
      '❌ title: "Produto"',
      '✅ title: "Tênis Nike Air Max 270 Masculino Preto Tamanho 42"',
      '❌ description: "Tênis bom"',
      '✅ description: "Tênis Nike Air Max 270 com tecnologia Air para máximo conforto..."'
    ]
  },
  {
    id: 'website-quality',
    type: 'Qualidade do Website',
    severity: 'warning',
    description: 'Site com problemas de navegação, segurança ou experiência do usuário.',
    solution: 'Melhore a experiência do usuário e segurança do site',
    details: [
      'Certifique-se de que o site usa HTTPS (SSL/TLS)',
      'Garanta que todas as páginas carregam corretamente',
      'Otimize velocidade de carregamento (use Google PageSpeed Insights)',
      'Torne o site responsivo (mobile-friendly)',
      'Adicione navegação clara e intuitiva',
      'Inclua informações de contato visíveis',
      'Implemente uma busca funcional no site',
      'Corrija todos os links quebrados',
      'Remova pop-ups intrusivos ou conteúdo enganoso'
    ],
    examples: [
      '❌ Site sem certificado SSL (http://)',
      '✅ Site seguro com HTTPS (https://)',
      '❌ Páginas com erro 404 ou tempo de carregamento > 5s',
      '✅ Todas as páginas carregam rapidamente e funcionam'
    ]
  },
  {
    id: 'price-mismatch',
    type: 'Divergência de Preços',
    severity: 'critical',
    description: 'O preço no anúncio difere do preço no site de destino.',
    solution: 'Sincronize preços entre feed e website em tempo real',
    details: [
      'Implemente atualização automática de preços no feed',
      'Verifique se o preço no feed corresponde ao preço na landing page',
      'Mostre o preço total incluindo taxas obrigatórias',
      'Use o atributo "sale_price" para promoções temporárias',
      'Configure "sale_price_effective_date" para promoções programadas',
      'Considere usar a API Content para atualizações em tempo real',
      'Teste links de produtos regularmente para verificar preços'
    ],
    examples: [
      '❌ Feed: R$ 100 | Site: R$ 150',
      '✅ Feed: R$ 100 | Site: R$ 100',
      '❌ Mostrar preço sem frete obrigatório',
      '✅ Indicar "preço + frete" ou incluir no price'
    ]
  },
  {
    id: 'prohibited-content',
    type: 'Conteúdo Proibido',
    severity: 'critical',
    description: 'Anúncio de produtos proibidos ou restritos pelo Google.',
    solution: 'Remova imediatamente produtos que violam as políticas do Google',
    details: [
      'Revise a lista de produtos proibidos do Google Shopping',
      'Produtos comumente proibidos: réplicas, drogas, armas, documentos falsos',
      'Produtos restritos: álcool, suplementos, dispositivos médicos (requerem aprovação)',
      'Remova qualquer conteúdo adulto ou violento',
      'Não anuncie produtos que requerem receita médica',
      'Evite produtos que prometem resultados não comprovados',
      'Verifique restrições específicas do seu país'
    ],
    examples: [
      '❌ Réplicas de produtos de marca',
      '✅ Produtos originais ou genéricos legítimos',
      '❌ "Remédio milagroso para emagrecer"',
      '✅ "Suplemento alimentar [nome] - Registro ANVISA xxx"'
    ]
  },
  {
    id: 'landing-page',
    type: 'Página de Destino Inadequada',
    severity: 'warning',
    description: 'A página para qual o anúncio direciona tem problemas ou não é relevante.',
    solution: 'Direcione para páginas específicas do produto com todas as informações',
    details: [
      'Link deve levar direto para a página do produto específico',
      'Não direcione para homepage ou páginas de categoria',
      'A página deve exibir o produto exatamente como anunciado',
      'Inclua botão de compra visível e funcional',
      'Adicione todas as informações do produto (descrição, especificações, preço)',
      'Garanta que a página carrega rapidamente (< 3 segundos)',
      'Evite redirecionamentos desnecessários',
      'Remova pop-ups que bloqueiam conteúdo'
    ],
    examples: [
      '❌ Link para homepage do site',
      '✅ Link direto: www.loja.com/produto/tenis-nike-air-max-270',
      '❌ Página que pede cadastro antes de mostrar produto',
      '✅ Produto visível imediatamente com opção de comprar'
    ]
  },
  {
    id: 'return-policy',
    type: 'Política de Devolução Inadequada',
    severity: 'warning',
    description: 'Política de devolução ausente, confusa ou que não segue as leis locais.',
    solution: 'Crie uma política de devolução clara e em conformidade com a legislação',
    details: [
      'Crie uma página dedicada para "Política de Troca e Devolução"',
      'No Brasil: garanta no mínimo 7 dias para arrependimento (CDC)',
      'Especifique claramente: prazo, condições, processo passo a passo',
      'Indique quem paga o frete de devolução',
      'Explique como será o reembolso (estorno, crédito, etc.)',
      'Torne a página facilmente acessível (link no rodapé)',
      'Use linguagem clara e simples',
      'Configure o atributo "return_address" no feed'
    ],
    examples: [
      '❌ "Não aceitamos devoluções"',
      '✅ "Troca ou devolução em até 30 dias"',
      '❌ Política escondida ou em texto minúsculo',
      '✅ Link visível "Trocas e Devoluções" no menu/rodapé'
    ]
  }
];

export default function Home() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIssue, setSelectedIssue] = useState<Issue | null>(null);
  const [activeTab, setActiveTab] = useState<'diagnostic' | 'checklist'>('diagnostic');

  const filteredIssues = MERCHANT_CENTER_ISSUES.filter(issue =>
    issue.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
    issue.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'bg-red-100 text-red-800 border-red-300';
      case 'warning':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      default:
        return 'bg-blue-100 text-blue-800 border-blue-300';
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'critical':
        return <ShieldAlert className="w-5 h-5" />;
      case 'warning':
        return <AlertCircle className="w-5 h-5" />;
      default:
        return <Info className="w-5 h-5" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="flex items-center gap-3 mb-2">
            <Settings className="w-8 h-8 text-indigo-600" />
            <h1 className="text-3xl font-bold text-gray-800">Expert em Google Merchant Center</h1>
          </div>
          <p className="text-gray-600">Solução Completa para Problemas de Deturpação e Aprovação</p>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-lg mb-6">
          <div className="flex border-b">
            <button
              onClick={() => setActiveTab('diagnostic')}
              className={`flex-1 py-4 px-6 font-semibold transition-colors ${
                activeTab === 'diagnostic'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <div className="flex items-center justify-center gap-2">
                <Search className="w-5 h-5" />
                Diagnóstico de Problemas
              </div>
            </button>
            <button
              onClick={() => setActiveTab('checklist')}
              className={`flex-1 py-4 px-6 font-semibold transition-colors ${
                activeTab === 'checklist'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <div className="flex items-center justify-center gap-2">
                <CheckCircle className="w-5 h-5" />
                Checklist de Aprovação
              </div>
            </button>
          </div>
        </div>

        {activeTab === 'diagnostic' ? (
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Search and List */}
            <div className="lg:col-span-1 space-y-4">
              <div className="bg-white rounded-lg shadow-lg p-4">
                <div className="relative">
                  <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Buscar problema..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                <div className="p-4 bg-indigo-600 text-white font-semibold">
                  Problemas Comuns ({filteredIssues.length})
                </div>
                <div className="divide-y max-h-[600px] overflow-y-auto">
                  {filteredIssues.map((issue) => (
                    <button
                      key={issue.id}
                      onClick={() => setSelectedIssue(issue)}
                      className={`w-full text-left p-4 hover:bg-indigo-50 transition-colors ${
                        selectedIssue?.id === issue.id ? 'bg-indigo-100' : ''
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className={`p-2 rounded-lg ${getSeverityColor(issue.severity)}`}>
                          {getSeverityIcon(issue.severity)}
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-800 mb-1">{issue.type}</h3>
                          <p className="text-sm text-gray-600 line-clamp-2">{issue.description}</p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Details */}
            <div className="lg:col-span-2">
              {selectedIssue ? (
                <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                  <div className={`p-6 ${getSeverityColor(selectedIssue.severity)} border-b-4`}>
                    <div className="flex items-start gap-4">
                      {getSeverityIcon(selectedIssue.severity)}
                      <div className="flex-1">
                        <h2 className="text-2xl font-bold mb-2">{selectedIssue.type}</h2>
                        <p className="text-lg">{selectedIssue.description}</p>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 space-y-6">
                    {/* Solution */}
                    <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded">
                      <div className="flex items-start gap-3">
                        <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                        <div>
                          <h3 className="font-bold text-green-900 mb-2">✅ Solução Recomendada</h3>
                          <p className="text-green-800">{selectedIssue.solution}</p>
                        </div>
                      </div>
                    </div>

                    {/* Details */}
                    <div>
                      <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                        <FileText className="w-5 h-5 text-indigo-600" />
                        Passos Detalhados para Resolver
                      </h3>
                      <ul className="space-y-3">
                        {selectedIssue.details.map((detail, index) => (
                          <li key={index} className="flex items-start gap-3 bg-gray-50 p-3 rounded">
                            <span className="flex-shrink-0 w-6 h-6 bg-indigo-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                              {index + 1}
                            </span>
                            <span className="text-gray-700">{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Examples */}
                    {selectedIssue.examples && selectedIssue.examples.length > 0 && (
                      <div>
                        <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                          <TrendingUp className="w-5 h-5 text-indigo-600" />
                          Exemplos Práticos
                        </h3>
                        <div className="space-y-2">
                          {selectedIssue.examples.map((example, index) => (
                            <div
                              key={index}
                              className={`p-3 rounded ${
                                example.startsWith('❌') ? 'bg-red-50 border-l-4 border-red-500' : 'bg-green-50 border-l-4 border-green-500'
                              }`}
                            >
                              <p className={example.startsWith('❌') ? 'text-red-800' : 'text-green-800'}>
                                {example}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-lg shadow-lg p-12 text-center">
                  <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-600 mb-2">Selecione um Problema</h3>
                  <p className="text-gray-500">Escolha um problema da lista para ver detalhes e soluções</p>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Checklist Completo de Aprovação</h2>

            <div className="space-y-6">
              {/* Feed Quality */}
              <div className="border-l-4 border-indigo-500 pl-4">
                <h3 className="text-xl font-bold text-gray-800 mb-3">📋 Qualidade do Feed</h3>
                <div className="space-y-2">
                  {[
                    'Todos os campos obrigatórios preenchidos (id, title, description, link, image_link, price, availability, condition)',
                    'Títulos descritivos entre 50-150 caracteres',
                    'Descrições únicas com 500-5000 caracteres',
                    'Imagens de alta qualidade (mínimo 800x800px)',
                    'GTIN/MPN fornecidos quando disponíveis',
                    'Categoria do Google correta para cada produto',
                    'Preços corretos e atualizados',
                    'Links funcionando corretamente'
                  ].map((item, i) => (
                    <label key={i} className="flex items-start gap-3 p-2 hover:bg-gray-50 rounded cursor-pointer">
                      <input type="checkbox" className="mt-1 w-5 h-5 text-indigo-600" />
                      <span className="text-gray-700">{item}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Website Quality */}
              <div className="border-l-4 border-green-500 pl-4">
                <h3 className="text-xl font-bold text-gray-800 mb-3">🌐 Qualidade do Website</h3>
                <div className="space-y-2">
                  {[
                    'Site usa HTTPS (certificado SSL válido)',
                    'Todas as páginas carregam corretamente',
                    'Site é responsivo (mobile-friendly)',
                    'Velocidade de carregamento < 3 segundos',
                    'Sem links quebrados (404)',
                    'Informações de contato visíveis',
                    'Página "Sobre Nós" completa',
                    'Navegação clara e intuitiva',
                    'Sem pop-ups intrusivos'
                  ].map((item, i) => (
                    <label key={i} className="flex items-start gap-3 p-2 hover:bg-gray-50 rounded cursor-pointer">
                      <input type="checkbox" className="mt-1 w-5 h-5 text-green-600" />
                      <span className="text-gray-700">{item}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Policies */}
              <div className="border-l-4 border-purple-500 pl-4">
                <h3 className="text-xl font-bold text-gray-800 mb-3">📜 Políticas e Transparência</h3>
                <div className="space-y-2">
                  {[
                    'Política de Privacidade publicada e acessível',
                    'Termos de Serviço claros',
                    'Política de Troca e Devolução (mínimo 7 dias)',
                    'Prazos de entrega realistas especificados',
                    'Custos de frete transparentes',
                    'Informações de garantia claramente indicadas',
                    'Dados de CNPJ/CPF visíveis (quando aplicável)',
                    'Endereço físico da empresa',
                    'Formas de pagamento aceitas'
                  ].map((item, i) => (
                    <label key={i} className="flex items-start gap-3 p-2 hover:bg-gray-50 rounded cursor-pointer">
                      <input type="checkbox" className="mt-1 w-5 h-5 text-purple-600" />
                      <span className="text-gray-700">{item}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Product Accuracy */}
              <div className="border-l-4 border-orange-500 pl-4">
                <h3 className="text-xl font-bold text-gray-800 mb-3">✅ Precisão dos Produtos</h3>
                <div className="space-y-2">
                  {[
                    'Imagens reais dos produtos (não genéricas)',
                    'Descrições correspondem exatamente ao produto',
                    'Condição do produto claramente indicada (novo/usado)',
                    'Preço no feed = preço no site',
                    'Marca correta e autorizada',
                    'Disponibilidade de estoque precisa',
                    'Especificações técnicas corretas',
                    'Sem promessas exageradas ou falsas',
                    'Todos os acessórios incluídos mencionados'
                  ].map((item, i) => (
                    <label key={i} className="flex items-start gap-3 p-2 hover:bg-gray-50 rounded cursor-pointer">
                      <input type="checkbox" className="mt-1 w-5 h-5 text-orange-600" />
                      <span className="text-gray-700">{item}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Compliance */}
              <div className="border-l-4 border-red-500 pl-4">
                <h3 className="text-xl font-bold text-gray-800 mb-3">⚠️ Conformidade e Proibições</h3>
                <div className="space-y-2">
                  {[
                    'Nenhum produto proibido pelo Google',
                    'Sem réplicas ou produtos falsificados',
                    'Autorização para vender marcas de terceiros',
                    'Sem conteúdo adulto ou violento',
                    'Produtos médicos com aprovações necessárias',
                    'Sem alegações de saúde não comprovadas',
                    'Conformidade com leis locais de comércio',
                    'Respeito a direitos autorais e marcas registradas'
                  ].map((item, i) => (
                    <label key={i} className="flex items-start gap-3 p-2 hover:bg-gray-50 rounded cursor-pointer">
                      <input type="checkbox" className="mt-1 w-5 h-5 text-red-600" />
                      <span className="text-gray-700">{item}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 p-4 bg-indigo-50 border-2 border-indigo-200 rounded-lg">
              <h4 className="font-bold text-indigo-900 mb-2">💡 Dica Pro</h4>
              <p className="text-indigo-800">
                Mantenha este checklist e revise regularmente seu site e feed. A aprovação no Merchant Center é um processo contínuo -
                o que está aprovado hoje precisa continuar em conformidade amanhã. Configure alertas automáticos para monitorar
                seu feed e website constantemente.
              </p>
            </div>
          </div>
        )}

        {/* Footer Resources */}
        <div className="mt-8 bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">📚 Recursos Úteis</h3>
          <div className="grid md:grid-cols-3 gap-4">
            <a
              href="https://support.google.com/merchants/answer/6149970"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 border-2 border-indigo-200 rounded-lg hover:border-indigo-500 hover:bg-indigo-50 transition-colors"
            >
              <h4 className="font-semibold text-indigo-900 mb-2">Políticas do Shopping</h4>
              <p className="text-sm text-gray-600">Guia oficial das políticas do Google Merchant Center</p>
            </a>
            <a
              href="https://support.google.com/merchants/answer/7052112"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 border-2 border-green-200 rounded-lg hover:border-green-500 hover:bg-green-50 transition-colors"
            >
              <h4 className="font-semibold text-green-900 mb-2">Especificação do Feed</h4>
              <p className="text-sm text-gray-600">Todos os atributos e formatos aceitos no feed</p>
            </a>
            <a
              href="https://support.google.com/merchants/answer/6324448"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 border-2 border-purple-200 rounded-lg hover:border-purple-500 hover:bg-purple-50 transition-colors"
            >
              <h4 className="font-semibold text-purple-900 mb-2">Melhores Práticas</h4>
              <p className="text-sm text-gray-600">Dicas para otimizar seu desempenho no Shopping</p>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
